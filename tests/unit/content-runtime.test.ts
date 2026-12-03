import { beforeAll,expect,test } from "vitest";
import { loadPyodide } from "pyodide";
import { debugLabs,problemTask } from "../../src/content/learning-labs";
import { lessons } from "../../src/content/lessons";
import { challenges,daily } from "../../src/content/challenges";

let python: Awaited<ReturnType<typeof loadPyodide>>;
beforeAll(async()=>{python=await loadPyodide();},20000);

async function output(code:string,input?:string) {
  const lines = input?.split("\n") ?? [];
  const result:string[] = [];
  python.setStdin({stdin:()=>lines.shift()??null});
  python.setStdout({batched:line=>result.push(line)});
  const globals = python.toPy({__name__:"__main__"});
  try {
    await python.runPythonAsync(code,{globals});
    return result.join("\n");
  } finally {
    globals.destroy();
  }
}
const tasks = [...lessons,...Object.values(debugLabs),problemTask,...Object.values(challenges),...Array.from({length:31},(_,day)=>daily(new Date(2026,0,day+1)))];
test("mọi lời giải mẫu đạt toàn bộ ca kiểm thử bằng Pyodide",async()=>{
  for (const task of tasks) {
    for (const [index,fixture] of task.cases.entries()) {
      expect(await output(task.solution,fixture.input),task.title+" / "+(index+1)).toBe(fixture.expected);
    }
  }
},20000);
test("đầu ra của ví dụ trong bài khớp phần dự đoán",async()=>{
  for (const lesson of lessons) {
    const input = lesson.id==="input"?"Linh":lesson.id==="ep-kieu"?"4":undefined;
    expect(await output(lesson.example,input),lesson.title).toBe(lesson.prediction);
  }
});
test("starter Debug Lab tạo lỗi đúng loại bằng Pyodide",async()=>{
  const errorNames:Record<string,string> = {
    syntax:"SyntaxError",name:"NameError",type:"TypeError",index:"IndexError",
    indent:"IndentationError",value:"ValueError",key:"KeyError",attribute:"AttributeError",
    zero:"ZeroDivisionError",recursion:"RecursionError",import:"ImportError",
    module:"ModuleNotFoundError",file:"FileNotFoundError",
  };
  for(const [id,error] of Object.entries(errorNames)) {
    const task = debugLabs["debug-"+id];
    await expect(output(task.starter,task.cases[0].input),task.title).rejects.toThrow(error);
  }
  const logic=debugLabs["debug-logic"];
  expect(await output(logic.starter,logic.cases[0].input)).not.toBe(logic.cases[0].expected);
});