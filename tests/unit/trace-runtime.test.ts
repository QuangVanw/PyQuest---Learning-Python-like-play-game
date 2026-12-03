import {expect,test} from "vitest";
import {loadPyodide} from "pyodide";
import {traceCode} from "../../src/workers/trace";
import type {Step} from "../../src/types/quest";

test("trace giữ định danh object, snapshot trước và sau sửa, cùng ngoại lệ thật",async()=>{
  const python=await loadPyodide();
  const globals=python.toPy({source:"a = []\nb = a\nb.append(7)\nc = b.copy()\nprint(1 / 0)"});
  try {
    const result=JSON.parse(String(await python.runPythonAsync(traceCode,{globals}))) as {steps:Step[];error:string};
    const before=result.steps.find(step=>step.line===3&&step.event==="line")!;
    const after=result.steps.find(step=>step.line===5&&step.event==="line")!;
    expect(before.variables.a).toBe("[]");
    expect(after.variables.a).toBe("[7]");
    expect(before.types.a).toEqual({type:"list",ref:after.types.b.ref});
    expect(after.types.c.ref).not.toBe(after.types.b.ref);
    expect(result.error).toContain("ZeroDivisionError");
    expect(result.steps.some(step=>step.line===5&&step.event==="exception")).toBe(true);
  } finally {
    globals.destroy();
  }
},20000);