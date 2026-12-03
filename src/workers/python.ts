import {createSimulation} from "../features/game/simulation/game";
import {heroPython} from "../features/game/commands/hero";
import type {Scenario, GameRun} from "../features/game/simulation/types";
import { traceCode } from "./trace";
import type { Result, Step } from "../types/quest";

type Globals = {set(key: string, value: unknown): void; destroy(): void};
type Python = {
  toPy(data: object): Globals;
  runPythonAsync(code: string, options: {globals: Globals}): Promise<unknown>;
  setStdout(options: {write(data: Uint8Array): number}): void;
  setStderr(options: {write(data: Uint8Array): number}): void;
  setStdin(options: {stdin(): string | null}): void;
};
type Request = {code: string; input: string; trace?: boolean; scenarios?: Scenario[]};
const runtimeUrl = new URL("/runtime/pyodide/", self.location.href).href;
const context = self as unknown as {
  importScripts(url: string): void;
  postMessage(message: {ready: true} | Result): void;
  onmessage: ((event: MessageEvent<Request>) => void) | null;
  loadPyodide(settings: {indexURL: string}): Promise<Python>;
};
async function execute(python: Python, code: string, input: string, trace?: boolean, bind?: (globals: Globals)=>void): Promise<Result> {
  const lines = input ? input.replace(/\r\n/g,"\n").split("\n") : [];
  const decoder = new TextDecoder();
  const diagnostics = new TextDecoder();
  let stderr = "";
  let diagnosticBudget = 4000;
  let output = "";
  let remaining = 16000;
  const write = (data: Uint8Array) => {
    const accepted = data.subarray(0, remaining);
    output += decoder.decode(accepted, {stream: true});
    remaining -= accepted.length;
    return data.length;
  };
  python.setStdin({stdin: () => lines.shift() ?? null});
  python.setStdout({write});
  python.setStderr({write(data) {
    const accepted = data.subarray(0,diagnosticBudget);
    stderr += diagnostics.decode(accepted,{stream:true});
    diagnosticBudget -= accepted.length;
    return data.length;
  }});
  const globals = python.toPy(trace ? {source: code} : {__name__: "__main__"});
  const finish = () => output + decoder.decode() + (remaining ? "" : "\n[… đầu ra đã bị giới hạn …]");
  try {
    bind?.(globals);
    const value = await python.runPythonAsync(trace ? traceCode : code, {globals});
    const snapshot = trace ? JSON.parse(String(value)) as {steps:Step[];error:string|null} : undefined;
    if (!trace && value && typeof value === "object" && "destroy" in value && typeof value.destroy === "function") value.destroy();
    return {output: finish(), stderr: stderr + diagnostics.decode(), steps:snapshot?.steps, error:snapshot?.error??undefined};
  } catch (error) {
    return {output: finish(), stderr: stderr + diagnostics.decode(), error: String(error).slice(-4000)};
  } finally {
    globals.destroy();
  }
}

context.onmessage = async ({data,ports}) => {
  const reply = ports[0];
  if (!reply) return;
  context.onmessage = null;
  try {
    context.importScripts(runtimeUrl + "pyodide.js");
    const python = await context.loadPyodide({indexURL: runtimeUrl});
    reply.postMessage({ready:true});
    if (!data.scenarios) {
      reply.postMessage(await execute(python,data.code,data.input,data.trace));
      return;
    }
    const games:GameRun[] = [];
    const output:string[] = [];
    for (const scenario of data.scenarios) {
      const simulation = createSimulation(scenario);
      const result = await execute(python, heroPython + "\nexec(compile(_game_source, '<nhiem-vu>', 'exec'))", "", false, globals=>{
        globals.set("_game_source",data.code);
        globals.set("_game_command",(command:string,args:string,line:number)=>JSON.stringify(simulation.dispatch(command,JSON.parse(args),line)));
      });
      games.push({...simulation.result(),error:result.error});
      output.push(result.output + (result.stderr??""));
    }
    reply.postMessage({output:output.join("\n").slice(0,16000),games});
  } catch (error) {
    reply.postMessage({output:"",error:"Không khởi tạo được môi trường Python.\n" + String(error),runtimeFailed:true});
  }
};