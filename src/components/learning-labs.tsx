"use client";
import {useState} from "react";
import {debugLabs} from "../content/learning-labs";
import {Button} from "./ui/button";

export function DebugIndex(){
  return <div className="cards">{Object.entries(debugLabs).map(([id,task])=>
    <a className="panel mini-card link-card" key={id} href={"#"+id}><h2>{task.title}</h2><p>{task.focus}</p></a>
  )}</div>;
}
const stages=[
  ["Phân tích yêu cầu","Chỉ đếm những thùng đủ sách. Phần dư không tạo thêm một thùng đầy."],
  ["Đầu vào","Hai số nguyên, số sách không âm và sức chứa phải dương."],
  ["Đầu ra","Hai số trên một dòng. Ghi rõ thứ tự trước khi viết lệnh in."],
  ["Ca biên","Tự tính khi không có sách, khi có ít hơn một thùng và khi chia hết."],
  ["Chia nhỏ","Đọc dữ liệu, tính số nhóm đầy, tính phần dư, xuất báo cáo."],
  ["Thuật toán","Mô tả quy tắc mỗi bước bằng lời. Kiểm tra các bước có áp dụng được với mọi ca biên."],
  ["Pseudocode","Viết nháp các bước đọc, tính, in trước khi dùng cú pháp Python."],
  ["Viết Python","Chuyển từng bước sang mã trong trình thực hành."],
  ["Kiểm thử","Tạo một ví dụ của riêng bạn và đoán đầu ra trước khi bấm chạy."],
  ["Tối ưu","So sánh nhóm bằng vòng lặp với phép chia nguyên trực tiếp. Xem lựa chọn nào rõ và ít bước hơn."],
] as const;
export function ProblemGuide(){
  const [step,setStep]=useState(0);
  const [draft,setDraft]=useState("");
  return <section className="panel world">
    <progress value={step+1} max={stages.length} aria-label="Tiến độ phân tích"/>
    <h2>{step+1}/{stages.length} · {stages[step][0]}</h2><p>{stages[step][1]}</p>
    {step>=6&&<><label>Nháp thuật toán hoặc ca kiểm thử<textarea rows={3} value={draft} onChange={event=>setDraft(event.target.value)} /></label><details><summary>Tự đánh giá bản nháp</summary><ul><li>Đã viết rõ thứ tự hai giá trị đầu ra?</li><li>Đã tính thử ca có sách lẻ và ca chia hết?</li><li>Có thể giải thích vì sao sách còn lại ít hơn sức chứa?</li></ul></details></>}
    <div className="tools"><Button variant="secondary" disabled={!step} onClick={()=>setStep(step-1)}>Bước trước</Button><Button disabled={step===stages.length-1} onClick={()=>setStep(step+1)}>Bước tiếp theo</Button></div>
  </section>;
}