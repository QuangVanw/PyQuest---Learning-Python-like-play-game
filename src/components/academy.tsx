"use client";
import { motion, MotionConfig } from "motion/react";
import { BookOpen, Braces, ChevronRight, CircleHelp, Code2, Compass, Flame, Gamepad2, LayoutDashboard, LockKeyhole, Menu, Moon, Mountain, Play, Route, Settings, Shield, Sparkles, Sun, Swords, Target, Terminal, Trophy, UserRound, X, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import { challenges, daily } from "../content/challenges";
import { debugLabs,problemTask } from "../content/learning-labs";
import { DebugIndex,ProblemGuide } from "./learning-labs";
import { lessons } from "../content/lessons";
import { canStudy,nextLesson } from "../content/curriculum";
import { CalculatorGuide } from "./calculator-guide";
import { CurriculumMap } from "./curriculum-map";
import { worlds } from "../content/worlds";
import { award, badges, dateKey, level, streak, xp } from "../features/game/progress";
import { useProgress } from "../stores/progress";
import { LessonNotes } from "./lesson-notes";
import { missions,missionForLesson } from "../features/game/missions/adventure";
import { MissionPlayer } from "../features/game/components/mission-player";
import { MissionScene } from "./mission-scene";
import { Workbench } from "./workbench";
import { Button } from "./ui/button";

const navigation = [
  {label:"Hành trình",items:[
    {id:"dashboard",label:"Tổng quan",icon:LayoutDashboard},
    {id:"map",label:"Bản đồ học tập",icon:Route},
    {id:"daily",label:"Thử thách hôm nay",icon:Target},
    {id:"boss",label:"Thử thách Boss",icon:Shield},
  ]},
  {label:"Luyện tập",items:[
    {id:"debug-lab",label:"Phòng sửa lỗi",icon:Code2},
    {id:"problem-lab",label:"Phòng giải bài toán",icon:Target},
    {id:"playground",label:"Python Playground",icon:Terminal},
    {id:"algorithms",label:"Phòng thuật toán",icon:Braces},
    {id:"games",label:"Mini Game",icon:Gamepad2},
    {id:"projects",label:"Dự án thực tế",icon:Code2},
    {id:"dictionary",label:"Từ điển Python",icon:BookOpen},
  ]},
  {label:"Cá nhân",items:[
    {id:"badges",label:"Thành tích",icon:Trophy},
    {id:"profile",label:"Hồ sơ",icon:UserRound},
    {id:"settings",label:"Cài đặt",icon:Settings},
    {id:"about",label:"Giới thiệu",icon:CircleHelp},
  ]},
];
const dictionary = [
  ["print","Ghi các giá trị ra đầu ra chuẩn.","print('Xin chào')"],
  ["input","Đọc một dòng và trả về chuỗi.","ten = input()"],
  ["int","Chuyển một giá trị hợp lệ thành số nguyên.","int('42')"],
  ["if","Chạy một khối khi điều kiện đúng.","if mau > 0:\n    print(mau)"],
  ["range","Biểu diễn dãy số nguyên với giới hạn cuối không bao gồm.","range(1, 4)"],
  ["list","Danh sách có thứ tự và có thể thay đổi.","[1, 2, 3]"],
  ["dict","Ánh xạ khóa đến giá trị.","{'vang': 10}"],
  ["def","Định nghĩa hàm với tên và tham số.","def gap_doi(n):\n    return 2 * n"],
  ["try / except","Xử lý ngoại lệ từ khối lệnh có thể thất bại.","try:\n    n = int('abc')\nexcept ValueError:\n    n = 0"],
  ["yield","Tạm dừng hàm để sinh một giá trị và tiếp tục ở lần duyệt sau.","def mot():\n    yield 1"],
];
const defaultCode = 'vang = [5, 8, 13]\ntong = 0\nfor so in vang:\n    tong += so\nprint("Tổng vàng:", tong)';

function Mascot() {
  return <div className="hero-art" aria-hidden="true">
    <div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit orbit-c"/>
    <Sparkles className="star star-a" size={28}/><Sparkles className="star star-b" size={20}/>
    <span className="floating-code opening">{"{ }"}</span><span className="floating-code closing">{"</>"}</span>
    <div className="robot">
      <div className="antenna"/><div className="robot-face"><i/><i/></div>
      <div className="robot-chin"/>
    </div><div className="robot-shadow"/>
  </div>;
}

export function Academy() {
  const {progress,setProgress,ready,storageError} = useProgress();
  const [view,setView] = useState("dashboard");
  const [mobile,setMobile] = useState(false);
  const [search,setSearch] = useState("");
  const [hint,setHint] = useState(0);
  const [notice,setNotice] = useState("");
  const [today,setToday] = useState("");
  useEffect(() => {
    const sync = () => {
      setView(location.hash.slice(1) || "dashboard");
      setHint(0);
      setNotice("");
      setMobile(false);
    };
    const updateDate = () => setToday(dateKey());
    sync();
    updateDate();
    const clock = setInterval(updateDate,30000);
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setMobile(false); };
    window.addEventListener("keydown",closeOnEscape);
    window.addEventListener("hashchange",sync);
    return () => {clearInterval(clock);window.removeEventListener("keydown",closeOnEscape);window.removeEventListener("hashchange",sync);};
  },[]);
  const completed = lessons.filter(lesson=>progress.awards[lesson.id+":code"]).length;
  const points = xp(progress);
  const next = lessons.find(lesson=>lesson.world>=0&&canStudy(lesson,progress)&&!progress.awards[lesson.id+":code"]);
  const lessonIndex = lessons.findIndex(lesson=>"lesson-"+lesson.id===view);
  const lesson = lessons[lessonIndex];
  const allowed = !lesson || canStudy(lesson,progress);
  const following = lesson && nextLesson(lesson,progress);
  const openBoss = progress.freeStudy || Boolean(progress.awards["boss:code"] || progress.awards["world-1-assessment:code"]) || lessons.filter(entry=>entry.world===0).slice(0,8).every(lesson=>progress.awards[lesson.id+":code"]);
  const lab = view==="problem-lab"?problemTask:Object.hasOwn(debugLabs,view)?debugLabs[view]:undefined;
  const task = lesson ?? lab ?? (view==="daily"?daily(today ? new Date(...dateParts(today)) : new Date()):Object.hasOwn(challenges,view)?challenges[view]:undefined);
  const mission = missions.find(entry=>entry.id===view);
  const missionKey = mission?.id+":code";
  const missionAllowed = !mission?.requires || progress.freeStudy || Boolean(progress.awards[missionKey] || progress.awards[mission.requires+":code"]) || Object.entries(missionForLesson).some(([id,link])=>link===view&&progress.awards[id+":code"]);
  const taskId = lesson?.id ?? (view==="daily"?"daily-"+today:view);
  const active = mission ? "games" : lesson ? "map" : ["battle","hunter","dungeon","arena","robot","puzzle","output","memory-lab","oop-adventure"].includes(view) ? "games" : view.startsWith("project-") ? "projects" : view;
  const title = view==="problem-lab"?"Phòng giải bài toán":mission?.title ?? lesson?.title ?? task?.title ?? navigation.flatMap(group=>group.items).find(item=>item.id===view)?.label ?? "Nhiệm vụ";
  function earn(key:string,value:number) {
    setProgress(old=>award(old,key,value));
  }
  function graded(passed:boolean) {
    setProgress(old => {
      const update = passed && task ? award(old,taskId+":code",task.xp) : old;
      return {...update,history:[{id:taskId,passed,date:new Date().toISOString()},...update.history].slice(0,100)};
    });
    setNotice(passed?(progress.awards[taskId+":code"]?"Bạn đã đạt tất cả ca kiểm thử.":"Hoàn thành nhiệm vụ! +"+task?.xp+" XP"):"Hãy mở từng ca kiểm thử để xem chỗ cần sửa.");
  }
  const showWorkbench = (task&&(!lesson||allowed)&&(view!=="boss"||openBoss))||view==="playground";
  const attempts = Boolean(progress.awards[taskId+":code"]) || progress.history.some(entry=>entry.id===taskId);
  const inputExample = lab?.cases[0]?.input ?? (lesson?.id==="input"?"Linh":lesson?.id==="ep-kieu"?"4":undefined);
  return <MotionConfig reducedMotion="user"><div className="app-shell" data-game={Boolean(mission)} data-theme={progress.dark?"dark":"light"}>
    {mobile&&<button aria-label="Đóng bảng điều hướng" className="overlay" onClick={()=>setMobile(false)}/>}
    <aside className={mobile?"sidebar mobile-open":"sidebar"}>
      <a className="brand" href="#dashboard"><div className="brand-icon"><Terminal size={23}/></div><div>Py<span>Quest</span><small>HỌC PYTHON QUA NHIỆM VỤ</small></div></a>
      <nav aria-label="Điều hướng chính">{navigation.map(group=><div className="nav-group" key={group.label}>
        <div className="nav-label">{group.label}</div>
        {group.items.map(({id,label,icon:Icon})=><a key={id} href={"#"+id} className={active===id?"nav-link active":"nav-link"} aria-current={active===id?"page":undefined}><Icon size={18}/>{label}</a>)}
      </div>)}</nav>
      <a href="#profile" className="sidebar-profile"><span className="avatar"><UserRound size={19}/></span><span><strong>{progress.profile}</strong><small>Cấp {level(points)}</small></span><ChevronRight size={16}/></a>
    </aside>
    <div className="main">
      <header className="topbar"><div><button type="button" className="icon-button mobile-toggle" aria-label={mobile?"Đóng menu":"Mở menu"} onClick={()=>setMobile(!mobile)}>{mobile?<X/>:<Menu/>}</button><Compass size={18} className="top-compass"/><span>{title}</span></div>
      <div className="top-actions"><a href="#profile" className="top-score"><Flame size={18}/>{streak(progress)} <span>ngày</span></a><a href="#badges" className="top-score violet"><Zap size={17}/>{points} XP</a><button type="button" className="icon-button" onClick={()=>setProgress(old=>({...old,dark:!old.dark}))} aria-label={progress.dark?"Bật giao diện sáng":"Bật giao diện tối"}>{progress.dark?<Sun size={19}/>:<Moon size={19}/>}</button></div></header>
      <main className="body-content" data-view={view} data-ready={ready}>
      {storageError&&<p role="status" className="error">Trình duyệt không lưu được tiến độ. Hãy kiểm tra dung lượng và cài đặt lưu trữ.</p>}
      <motion.div key={view} initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{duration:.2}}>
      {view==="dashboard" ? <>
        <section className="hero">
          <div className="hero-copy"><span className="hero-world"><Mountain size={16}/> {next?"Thế giới "+(next.world+1)+" · "+worlds[next.world][0]:"Đã hoàn thành các bài có thể học"}</span>
          <h1>Học Python<br/><em>như chơi game.</em></h1>
          <p>Vượt qua các nhiệm vụ, viết Python thật và tích lũy kinh nghiệm qua từng bài học.</p>
          <a className="button primary" href={next?"#lesson-"+next.id:"#map"}><Play size={17} fill="currentColor"/>{completed===0?"Bắt đầu hành trình":next?"Tiếp tục học":"Xem bản đồ"}</a> <a href="#lesson-may-tinh-va-chuong-trinh" className="button secondary">Mới học? Vào World 0</a></div>
          <Mascot/>
        </section>
        <div className="stats">
          <Stat icon={<Zap/>} label="Kinh nghiệm" value={points+" XP"} detail={(250-points%250)+" XP tới cấp tiếp theo"} tone="purple" bar={points%250/2.5}/>
          <Stat icon={<Flame/>} label="Chuỗi ngày học" value={streak(progress)+" ngày"} detail={progress.days.includes(today)?"Bạn đã học hôm nay":"Hoàn thành một nhiệm vụ hôm nay"} tone="orange"/>
          <Stat icon={<Trophy/>} label="Huy hiệu" value={badges.filter(badge=>badge.earned(progress)).length+" / "+badges.length} detail="Thành tích đã mở khóa" tone="green"/>
        </div>
        <div className="dashboard-bottom">
          <section className="panel featured"><div className="section-title"><h2><Route size={21}/> Hành trình của bạn</h2><a href="#map">Xem bản đồ <ChevronRight size={15}/></a></div>
          {lessons.filter(entry=>entry.world===0).slice(0,4).map(entry=>{
            const open=canStudy(entry,progress);
            return <a className="route-row" key={entry.id} href={"#lesson-"+entry.id}><span className={open?"node node-open":"node"}>{open?<Code2 size={19}/>:<LockKeyhole size={17}/>}</span><div><strong>{entry.title}</strong><small>{progress.awards[entry.id+":code"]?"Đã hoàn thành":open?"Sẵn sàng":"Đang khóa"}</small></div><ChevronRight size={17}/></a>;
          })}</section>
          <section className="panel daily-card"><span className="stat-icon orange"><Target size={21}/></span><h2>Thử thách hôm nay</h2><p>{progress.awards["daily-"+today+":code"]?"Bạn đã hoàn thành thử thách hôm nay.":"Luyện tập phép chia nguyên và nhận 75 XP."}</p><a href="#daily" className="button secondary">Mở thử thách</a></section>
        </div>
      </> : !mission&&<div className="page-heading"><h1>{title}</h1>{lesson&&<p>Thế giới {lesson.world+1} · {lesson.world===-1?"Nhập môn lập trình":worlds[lesson.world][0]}</p>}{lesson&&allowed&&missionForLesson[lesson.id]&&<a className="button secondary" href={"#"+missionForLesson[lesson.id]}>Thực chiến trong game</a>}</div>}
      {view==="debug-lab"&&<DebugIndex/>}
      {view==="problem-lab"&&<div style={{marginBottom:16}}><ProblemGuide/></div>}
      {view==="map"&&<CurriculumMap progress={progress} openBoss={openBoss}/> }
      {view==="about"&&<section className="panel world"><h2>PyQuest</h2><p>Học Python từ những câu lệnh đầu tiên. Chạy ví dụ, quan sát các bước thực thi và vượt thử thách để mở khóa bài tiếp theo.</p><p>Hiện có {lessons.length} bài học, một trình thực hành tự do và thử thách có chấm tự động.</p><a href="#map" className="button primary">Chọn bài học</a></section>}
      {view==="badges"&&<div className="cards">{badges.map(badge=><section key={badge.name} className="panel mini-card"><span className="stat-icon green">{badge.earned(progress)?<Trophy/>:<LockKeyhole/>}</span><h2>{badge.name}</h2><p>{badge.description}</p><small>{badge.earned(progress)?"Đã nhận":"Chưa nhận"}</small></section>)}</div>}
      {view==="profile"&&<section className="panel world"><label>Tên hiển thị <input maxLength={36} value={progress.profile} onChange={event=>setProgress(old=>({...old,profile:event.target.value}))}/></label><p>Cấp {level(points)} · {points} XP · {completed}/{lessons.length} bài · Chuỗi {streak(progress)} ngày</p><h2>Lịch sử nộp bài</h2>{progress.history.length===0?<p>Chưa có lượt nộp bài.</p>:<ul>{progress.history.map((row,index)=><li key={row.date+index}>{lessons.find(entry=>entry.id===row.id)?.title??challenges[row.id]?.title??debugLabs[row.id]?.title??(row.id==="problem-lab"?problemTask.title:undefined)??(row.id.startsWith("daily-")?"Thử thách hôm nay":row.id)} · {row.passed?"Đạt":"Chưa đạt"} · {new Date(row.date).toLocaleString("vi-VN")}</li>)}</ul>}</section>}
      {view==="settings"&&<section className="panel world"><h2>Giao diện</h2><label><input type="checkbox" checked={progress.dark} onChange={event=>setProgress(old=>({...old,dark:event.target.checked}))}/> Giao diện tối</label><p>Tiến độ và mã đang viết được lưu trong trình duyệt này.</p><h2>Lộ trình</h2><label><input type="checkbox" checked={progress.freeStudy} onChange={event=>setProgress(old=>({...old,freeStudy:event.target.checked}))}/> Học tự do</label><p>Mở các bài đã xuất bản mà không cần hoàn thành bài trước.</p></section>}
      {view==="dictionary"&&<><label className="search">Tìm thuật ngữ <input placeholder="Ví dụ: range" value={search} onChange={event=>setSearch(event.target.value)}/></label><div className="cards">{dictionary.filter(item=>item.join(" ").toLowerCase().includes(search.toLowerCase().trim())).map(([term,description,code])=><section className="panel mini-card" key={term}><h2>{term}</h2><p>{description}</p><pre>{code}</pre></section>)}</div>{!dictionary.some(item=>item.join(" ").toLowerCase().includes(search.toLowerCase().trim()))&&<p>Không tìm thấy thuật ngữ.</p>}</>}
      {view==="games"&&<section className="stack"><h2>Phiêu lưu Python 2D</h2><div className="cards">{missions.map(entry=><a className="panel mini-card link-card" key={entry.id} href={"#"+entry.id}><span className="stat-icon green"><Gamepad2/></span><h2>{entry.title}</h2><p>{entry.skill}</p><small>{progress.awards[entry.id+":code"]?"Đã hoàn thành":entry.xp+" XP"}</small></a>)}</div><h2>Thử thách luyện tập</h2><div className="cards">{["battle","hunter","puzzle","output","dungeon","arena","robot","memory-lab","oop-adventure"].map(id=><a className="panel mini-card link-card" key={id} href={"#"+id}><span className="stat-icon purple"><Gamepad2/></span><h2>{challenges[id]?.title??(id==="puzzle"?"Code Puzzle":"Output Master")}</h2><p>{challenges[id]?.goal??(id==="puzzle"?"Sắp xếp lệnh theo đúng luồng thực thi.":"Đọc mã và dự đoán đầu ra.")}</p></a>)}</div></section>}
      {mission&&ready&&(missionAllowed?<MissionPlayer key={mission.id} mission={mission} code={progress.drafts[mission.id]??mission.starter} dark={progress.dark} points={points} earned={Boolean(progress.awards[missionKey])} save={code=>setProgress(old=>({...old,drafts:{...old.drafts,[mission.id]:code}}))} onResetCode={()=>setProgress(old=>({...old,drafts:{...old.drafts,[mission.id]:mission.starter}}))} onWin={()=>earn(missionKey,mission.xp)}/>:<section className="panel world"><h2>Màn chơi đang khóa</h2><p>Hoàn thành màn trước hoặc bật Học tự do.</p><a className="button secondary" href={"#"+mission.requires}>Đến màn trước</a></section>)}
      {view==="puzzle"&&<Puzzle key={view} onWin={()=>earn("puzzle:code",50)}/>}
      {view==="output"&&<OutputGame key={view} onWin={()=>earn("output:code",50)}/>}
      {view==="algorithms"&&<div className="cards"><a className="panel mini-card link-card" href="#arena"><span className="stat-icon purple"><Braces/></span><h2>Tìm kiếm tuyến tính</h2><p>Trả về vị trí đầu tiên của mục tiêu trong dãy. Thời gian tệ nhất là O(n).</p></a></div>}
      {view==="projects"&&<div className="cards">{Object.entries(challenges).filter(([id])=>id.startsWith("project-")).map(([id,project])=><a className="panel mini-card link-card" key={id} href={"#"+id}><span className="stat-icon green"><Code2/></span><h2>{project.title}</h2><p>{project.goal} · {project.xp} XP</p></a>)}</div>}
      {lesson&&!allowed&&ready&&<section className="panel world"><LockKeyhole/><h2>Bài học đang khóa</h2><p>Hoàn thành bài thực hành trước đó để mở khóa.</p><a className="button primary" href={"#lesson-"+(next?.id??lessons[0].id)}>Đi đến bài đang học</a></section>}
      {view==="boss"&&!openBoss&&ready&&<section className="panel world"><Shield/><h2>Thử thách cuối Thế giới 1</h2><p>Vượt bài kiểm tra cuối chương hoặc hoàn thành 8 bài nhập môn đầu để gặp Vệ binh Hổ phách.</p><a className="button primary" href="#map">Xem tiến độ trên bản đồ</a></section>}
      {showWorkbench&&ready&&<div className={lesson?"lesson-grid":"practice-grid"}>
        {lesson&&<LessonNotes key={lesson.id} lesson={lesson} award={earn}/>}
        <div className="stack">{task&&<section className="panel world mission">
          <h2><Swords size={20}/> Nhiệm vụ thực hành {lesson?.difficulty&&<small>{lesson.difficulty}</small>} <span className="reward">+{task.xp} XP</span></h2>
          <MissionScene id={view} passed={Boolean(progress.awards[taskId+":code"])}/><p>{task.prompt}</p>{view==="project-calculator"&&<CalculatorGuide/>}
          {notice&&<p className={progress.awards[taskId+":code"]?"success":"muted"} role="status">{notice}</p>}
          {progress.awards[taskId+":code"]&&following&&<a className="button primary" href={"#lesson-"+following.id}>Bài học tiếp theo</a>}
          <Button variant="ghost" onClick={()=>setHint(Math.min(3,hint+1))} disabled={hint===3}>{hint<3?"Gợi ý cấp "+(hint+1):"Đã mở gợi ý"}</Button>
          {(lab?.hints??lesson?.study?.hints??[task.hint,"Đối chiếu định dạng đầu vào và đầu ra trong ví dụ bên dưới.","Viết từng bước đọc, xử lý và in trên các dòng riêng; kiểm tra với một ca biên."]).slice(0,hint).map((tip,index)=><p key={tip}><strong>Cấp {index+1}.</strong> {tip}</p>)}
          {hint>1&&<p>Ví dụ: {task.cases[0]?.input ? "đầu vào "+JSON.stringify(task.cases[0].input)+" → " : ""}{JSON.stringify(task.cases[0]?.expected)}</p>}
          {attempts&&<details><summary>Lời giải tham khảo</summary><pre>{task.solution}</pre>{lesson&&<p>{lesson.explanation}</p>}</details>}{lab&&<details><summary>Cách phòng tránh và bài liên quan</summary><p>{lab.prevent}</p><a className="button secondary" href={"#lesson-"+lab.lessonId}>Ôn kiến thức</a></details>}
        </section>}
        <Workbench key={taskId} code={progress.drafts[taskId]??task?.starter??defaultCode} save={code=>setProgress(old=>({...old,drafts:{...old.drafts,[taskId]:code}}))} task={task} dark={progress.dark} onGraded={graded} example={lesson?.example??(view==="playground"?defaultCode:undefined)} inputExample={inputExample}/>
        </div>
      </div>}
      {!mission&&!task&&!["dashboard","map","about","badges","profile","settings","dictionary","games","puzzle","output","algorithms","projects","playground","debug-lab"].includes(view)&&<a href="#dashboard" className="button primary">Về tổng quan</a>}
      </motion.div></main>
    </div>
  </div></MotionConfig>;
}

function dateParts(key:string):[number,number,number] {
  const [year,month,day] = key.split("-").map(Number);
  return [year,month-1,day];
}
function Stat({icon,label,value,detail,tone,bar}:{icon:React.ReactNode;label:string;value:string;detail:string;tone:string;bar?:number}) {
  return <section className="panel stat"><span className={"stat-icon "+tone}>{icon}</span><div><span className="muted">{label}</span><strong>{value}</strong><small>{detail}</small>{bar!==undefined&&<progress value={bar} max={100} aria-label="Tiến độ lên cấp"/>}</div></section>;
}

const puzzleLines = ["print(tong)","    tong += n","tong = 0","for n in range(1, 4):"];
function Puzzle({onWin}:{onWin:()=>void}) {
  const [picked,setPicked] = useState<number[]>([]);
  const [message,setMessage] = useState("");
  return <section className="panel world"><h2>Code Puzzle</h2><p>Chọn các dòng theo thứ tự để tính tổng từ 1 đến 3.</p>
    <div className="stack">{puzzleLines.map((line,i)=><Button disabled={picked.includes(i)} variant="secondary" key={line} onClick={()=>setPicked([...picked,i])}><code className="whitespace-pre">{line}</code></Button>)}</div>
    <pre>{picked.map(i=>puzzleLines[i]).join("\n")||"Chưa chọn dòng nào."}</pre>
    <div className="tools"><Button disabled={picked.length!==4} onClick={()=>{const passed=picked.join(",")==="2,3,1,0";setMessage(passed?"Đúng. Khởi tạo, tích lũy rồi in tổng.":"Kiểm tra vị trí của lệnh khởi tạo và lệnh in.");if(passed)onWin();}}>Kiểm tra</Button>
    <Button variant="ghost" onClick={()=>{setPicked([]);setMessage("");}}>Làm lại</Button></div><p role="status">{message}</p>
  </section>;
}
function OutputGame({onWin}:{onWin:()=>void}) {
  const [answer,setAnswer] = useState("");
  const [message,setMessage] = useState("");
  return <section className="panel world"><h2>Output Master</h2><p>Dự đoán giá trị được in sau vòng lặp.</p><pre>{"x = 1\nfor i in range(3):\n    x *= 2\nprint(x)"}</pre>
    <label>Kết quả <input value={answer} onChange={event=>setAnswer(event.target.value)}/></label>
    <div><Button disabled={!answer.trim()} onClick={()=>{const passed=answer.trim()==="8";setMessage(passed?"Đúng. x lần lượt là 2, 4 và 8.":"Hãy nhân đôi x sau mỗi lượt và thử lại.");if(passed)onWin();}}>Kiểm tra</Button></div>
    <p role="status">{message}</p></section>;
}