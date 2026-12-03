"use client";
import { useState } from "react";
import { BookOpen, Check, Lightbulb } from "lucide-react";
import type { Lesson } from "../types/quest";
import { Button } from "./ui/button";

export function LessonNotes({lesson,award}: {lesson:Lesson;award:(key:string,xp:number)=>void}) {
  const [choice,setChoice] = useState<number>();
  const [fix,setFix] = useState(lesson.bug[0]);
  const [fill,setFill] = useState("");
  const [prediction,setPrediction] = useState("");
  const [checked,setChecked] = useState<string[]>([]);
  const verify = (key:string) => setChecked(previous=>previous.includes(key)?previous:[...previous,key]);
  return <section className="panel notes">
    <h2><BookOpen size={20}/> Nội dung bài học</h2>
    {lesson.study&&<><h3>Tình huống</h3><p>{lesson.study.context}</p><details><summary>Chuẩn bị trước khi học</summary><p>{lesson.study.prior}</p></details></>}
    <h3>Mục tiêu</h3><p>{lesson.goal}</p>
    <h3>Lý thuyết</h3><p>{lesson.theory}</p>
    <details><summary>Hiểu sâu cách Python thực thi</summary><p>{lesson.mechanism}</p>{lesson.study&&<p>{lesson.study.comparison}</p>}</details>
    <h3>Cú pháp</h3><pre>{lesson.syntax}</pre>
    <h3>Ví dụ đơn giản</h3><pre>{lesson.simple}</pre>
    <h3>Ví dụ trong nhiệm vụ</h3><pre>{lesson.example}</pre>
    <ol>{lesson.lines.map((line,i)=><li key={i}>{line}</li>)}</ol>
    {lesson.study&&<><details><summary>Thực hành có hướng dẫn</summary><p>{lesson.study.guided}</p></details><details><summary>Bài nâng cao tự kiểm tra</summary><p>{lesson.study.challenge}</p></details></>}
    {lesson.id==="chay-python-tren-may"&&<details><summary>Cài đặt và tải tệp mẫu</summary><p>Cài Python 3 theo hướng dẫn chính thức. Trên Windows kiểm tra py --version hoặc python --version. Trên macOS/Linux dùng python3 --version. Mở lại Terminal nếu vừa cài phần mềm.</p><p><a href="https://www.python.org/downloads/">Tải Python</a> · <a href="https://code.visualstudio.com/docs/python/python-tutorial">Hướng dẫn VS Code</a></p><a className="button secondary" href="/learning/hello.py" download>Tải hello.py</a></details>}
    <h3>Ghi nhớ</h3><p>{lesson.summary}</p>
    <Button variant="secondary" onClick={()=>{award(lesson.id+":theory",10);verify("theory");}}><Check size={16}/>{checked.includes("theory")?"Đã đọc lý thuyết":"Đánh dấu đã đọc · 10 XP"}</Button>
    <details><summary>Trắc nghiệm · 20 XP</summary>
      <p>{lesson.quiz.question}</p>
      <div className="stack">{lesson.quiz.choices.map((option,i)=><Button key={option} variant="secondary" onClick={()=>{setChoice(i);if(i===lesson.quiz.answer)award(lesson.id+":quiz",20);}}>{option}</Button>)}</div>
      {choice!==undefined&&<p aria-live="polite">{choice===lesson.quiz.answer?lesson.quiz.why:"Thử xét lại cách Python đọc biểu thức."}</p>}
    </details>
    <details><summary>Điền phần còn thiếu</summary><pre>{lesson.fill[0]}</pre><label>Câu trả lời <input value={fill} onChange={event=>setFill(event.target.value)}/></label>
      <Button variant="secondary" onClick={()=>{if(fill.trim())verify("fill");}}>Kiểm tra</Button>
      {checked.includes("fill")&&<p aria-live="polite">{fill.trim()===lesson.fill[1]?"Chính xác.":lesson.fill[2]}</p>}
    </details>
    <details><summary>Tìm và sửa lỗi</summary><label>Đoạn mã cần sửa <textarea spellCheck={false} value={fix} onChange={event=>setFix(event.target.value)} rows={3}/></label>
      <p>Thử sửa đoạn mã trong trình soạn thảo và chạy thử trước khi đối chiếu.</p>
      <Button variant="secondary" disabled={!fix.trim()||fix.trim()===lesson.bug[0].trim()} onClick={()=>verify("bug")}>Đối chiếu sau khi thử</Button>
      {checked.includes("bug")&&<p>{lesson.bug[1]}</p>}
    </details>
    <details><summary>Dự đoán kết quả</summary><p>Dự đoán đầu ra của ví dụ. Với bài đọc dữ liệu, dùng đầu vào mẫu trong trình thực hành.</p>
      <label>Kết quả dự đoán <textarea value={prediction} onChange={event=>setPrediction(event.target.value)} rows={2}/></label>
      <Button variant="secondary" onClick={()=>{if(prediction.trim())verify("prediction");}}>Kiểm tra</Button>
      {checked.includes("prediction")&&<p aria-live="polite">{prediction.trim()===lesson.prediction?"Chính xác.":"Chưa đúng. Hãy chạy ví dụ bằng chế độ trực quan hóa."}</p>}
    </details>
    <div className="tip"><Lightbulb size={18}/><p>Nạp ví dụ và chọn Trực quan hóa để quan sát biến và dòng lệnh sau từng bước.</p></div>
  </section>;
}