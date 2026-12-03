"use client";
import { Editor, loader } from "@monaco-editor/react";
import { Braces, CircleStop, Code2, Play, RotateCcw, Send, Terminal } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { explainError, usePython } from "../hooks/use-python";
import type { editor } from "monaco-editor";
import type { Result, Task } from "../types/quest";
import { Button } from "./ui/button";

loader.config({paths:{vs:"/runtime/monaco"}});

export function Workbench({code,save,task,dark,onGraded,example,inputExample}:{
  code:string; save:(code:string)=>void; task?:Task; dark:boolean;
  onGraded:(passed:boolean)=>void; example?:string; inputExample?:string;
}) {
  const [input,setInput] = useState(inputExample ?? "");
  const [result,setResult] = useState<Result>();
  const [ready,setReady] = useState(false);
  const [tracedCode,setTracedCode] = useState("");
  const [step,setStep] = useState(0);
  const [playing,setPlaying] = useState(false);
  const [delay,setDelay] = useState(650);
  const marks = useRef<editor.IEditorDecorationsCollection|null>(null);
  const python = usePython((value,graded) => {
    setResult(value);
    setStep(0);
    if (graded && value.tests) onGraded(value.tests.every(test=>test.passed));
  });
  const steps = result?.steps;
  const current = steps?.[step];
  const running = python.status !== "idle";
  useEffect(() => {
    if (!playing || !steps || step >= steps.length - 1) return;
    const timer = setTimeout(()=>setStep(step+1),delay);
    return () => clearTimeout(timer);
  },[playing,steps,step,delay]);
  useEffect(()=>{
    if (!ready||!current||code!==tracedCode) {marks.current?.clear();return;}
    marks.current?.set([{range:{startLineNumber:current.line,startColumn:1,endLineNumber:current.line,endColumn:1},options:{isWholeLine:true,className:"game-editor-line"}}]);
  },[code,current,ready,tracedCode]);
  function run(mode:"run"|"submit"|"trace") {
    setPlaying(false);
    setResult(undefined);
    if (mode==="trace") setTracedCode(code);
    python.run(code,input,mode==="submit"?task?.cases:undefined,mode==="trace");
  }
  return <section className="panel workbench">
    <div className="editor-top"><span><Code2 size={17}/> main.py</span><span>PYTHON 3</span></div>
    <div className="editor">
      {!ready && <textarea aria-label="Mã Python" spellCheck={false} className="code-fallback" value={code} onChange={event=>save(event.target.value)}/>}
      <Editor height="290px" language="python" theme={dark?"vs-dark":"light"} value={code} onMount={instance=>{marks.current=instance.createDecorationsCollection();setReady(true);}} onChange={value=>save(value??"")} loading={null} options={{minimap:{enabled:false},fontSize:15,scrollBeyondLastLine:false,automaticLayout:true,ariaLabel:"Trình soạn thảo Python"}}/>
    </div>
    <div className="tools">
      <Button onClick={()=>run("run")} disabled={running}><Play size={16}/> Chạy mã</Button>
      {task && <Button variant="secondary" onClick={()=>run("submit")} disabled={running}><Send size={16}/> Nộp bài</Button>}
      {running && <Button variant="secondary" onClick={python.stop}><CircleStop size={16}/> Dừng</Button>}
      <Button variant="ghost" onClick={()=>run("trace")} disabled={running}><Braces size={16}/> Trực quan hóa</Button>
      <Button variant="ghost" onClick={()=>{save(task?.starter ?? example ?? "");setResult(undefined);setPlaying(false);}} disabled={running}><RotateCcw size={16}/> Đặt lại mã</Button>
      {example && task && <Button variant="ghost" onClick={()=>{save(example);setInput(inputExample??"");setResult(undefined);setPlaying(false);}} disabled={running}>Nạp ví dụ</Button>}
    </div>
    <label className="input-label">Dữ liệu đầu vào <textarea value={input} onChange={event=>setInput(event.target.value)} placeholder="Mỗi lần gọi input() đọc một dòng" rows={2}/></label>
    <div className="terminal" aria-live="polite">
      <span><Terminal size={16}/> Đầu ra</span>
      <pre>{running ? python.status==="loading"?"Đang tải Python…":"Đang chạy…" : result ? (result.output || (result.error ? "" : "(Không có đầu ra)")) : "Chạy mã để xem kết quả ở đây."}</pre>
      {result?.stderr && <pre className="error">{result.stderr}</pre>}
      {result?.error && <><pre className="error">{result.error}</pre><p>{explainError(result.error)}</p></>}
      {result?.tests?.map((test,index)=><details key={index}><summary className={test.passed?"success":"error"}>Ca kiểm thử {index+1} · {test.passed?"Đạt":"Chưa đạt"}</summary>
        <pre>{test.output || "(trống)"}{test.stderr && "\n"+test.stderr}{test.error && "\n"+test.error}</pre>
        {test.error && <p>{explainError(test.error)}</p>}
        {!test.passed && <pre>Kỳ vọng: {task?.cases[index].expected}</pre>}
      </details>)}
    </div>
    {current && <div className="trace">
      <h3>Bước {step+1}/{steps?.length} · Dòng {current.line} · {current.event==="return"?"Trả về":current.event==="exception"?"Ngoại lệ":"Trước khi thực thi"}</h3>
      <pre>{tracedCode.split("\n")[current.line-1]}</pre>
      <p>Ngăn xếp: {current.stack.map(name=>name==="<module>"?"Chương trình":name).join(" → ")}</p>
      <dl>{Object.entries(current.variables).map(([name,value])=><div key={name}><dt>{name} <small>· {current.types[name]?.type}</small></dt><dd>{value}</dd>{current.types[name]?.ref&&<small>Đối tượng #{current.types[name].ref}</small>}</div>)}</dl>
      <div className="tools">
        <Button variant="secondary" disabled={step===0} onClick={()=>{setPlaying(false);setStep(step-1);}}>Bước trước</Button>
        <Button variant="secondary" disabled={step===(steps?.length??0)-1} onClick={()=>{setPlaying(false);setStep(step+1);}}>Bước sau</Button>
        <Button variant="secondary" onClick={()=>{if(step===(steps?.length??0)-1){setStep(0);setPlaying(true);}else setPlaying(!playing);}}>{playing&&step!==(steps?.length??0)-1?"Tạm dừng":"Phát"}</Button>
        <Button variant="ghost" onClick={()=>{setPlaying(false);setStep(0);}}>Về đầu</Button><label>Tốc độ <select aria-label="Tốc độ trực quan hóa" value={delay} onChange={event=>setDelay(Number(event.target.value))}><option value={1200}>Chậm</option><option value={650}>Vừa</option><option value={250}>Nhanh</option></select></label>
      </div>
      <p className="muted">Đây là trace thực tế. Hai tên có cùng số đối tượng trong một lần chạy đang tham chiếu cùng đối tượng. Số này được gán cho tối đa 512 đối tượng. Tối đa 300 bước. Công cụ theo dõi mã Python trong tệp bài tập. Luồng bất đồng bộ, thư viện bên ngoài và mã gốc có thể không hiện đầy đủ.</p>
    </div>}
  </section>;
}