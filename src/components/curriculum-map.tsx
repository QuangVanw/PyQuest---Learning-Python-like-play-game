import { Check, ChevronRight, Code2, LockKeyhole, Mountain, Shield, Target } from "lucide-react";
import { introLessons } from "../content/world-00";
import { worldsWithLessons, canStudy } from "../content/curriculum";
import type { Progress } from "../features/game/progress";

export function CurriculumMap({progress,openBoss}:{progress:Progress;openBoss:boolean}) {
  return <div className="stack">
    <section className="panel world"><h2><Mountain size={23}/> 0. Nhập môn lập trình</h2><p>Làm quen với máy tính, mã nguồn và cách chạy Python.</p>{introLessons.map(lesson=><a key={lesson.id} className="route-row" href={"#lesson-"+lesson.id}><span className="node">{progress.awards[lesson.id+":code"]?<Check size={18}/>:canStudy(lesson,progress)?<Code2 size={18}/>:<LockKeyhole size={18}/>}</span><strong>{lesson.title}</strong></a>)}</section>
    {worldsWithLessons.map(({world:[name,topics,planned],index,lessons})=>{
      const finished = lessons.filter(lesson=>progress.awards[lesson.id+":code"]).length;
      return <section className="panel world curriculum-world" key={name} style={{"--world-hue":[266,218,162,316,29,191,253,350,135,45][index]} as React.CSSProperties}>
        <h2><Mountain size={23}/> {index+1}. {name}</h2>
        <p>{topics}</p>
        <label>Mức hoàn thành {finished}/{planned}<progress value={finished} max={planned}/></label>
        {lessons.length<planned&&<p className="muted">{lessons.length} bài đã mở trên tổng số {planned} bài của khu vực.</p>}
        <ol className="mission-path">{lessons.map(lesson=>{
          const done = Boolean(progress.awards[lesson.id+":code"]);
          const open = canStudy(lesson,progress);
          const Icon = done?Check:open?(lesson.id==="boss-me-cung"?Shield:Code2):LockKeyhole;
          return <li key={lesson.id}><a href={"#lesson-"+lesson.id} className="route-row">
            <span className="node"><Icon size={18}/></span><div><strong>{lesson.title}</strong><small>{done?"Đã hoàn thành":open?(Object.hasOwn(progress.drafts,lesson.id)?"Đang học":"Sẵn sàng"):"Đang khóa"}</small></div><ChevronRight size={17}/>
          </a></li>;
        })}
        {index===1&&<li><a href="#game-forest-ogre" className="route-row"><span className="node"><Shield size={18}/></span><div><strong>Forest Ogre</strong><small>{progress.awards["game-forest-ogre:code"]?"Đã vượt qua":"Boss 2D · Phản đòn bằng khiên"}</small></div><ChevronRight size={17}/></a></li>}
        {index===1&&<li><a href="#world-2-assessment" className="route-row"><span className="node"><Target size={18}/></span><div><strong>Kiểm tra cuối chương</strong><small>{progress.awards["world-2-assessment:code"]?"Đã hoàn thành":"Trạm kiểm hàng"}</small></div><ChevronRight size={17}/></a></li>}
        {index===0&&<>
          <li><a href="#world-1-assessment" className="route-row"><span className="node"><Target size={18}/></span><div><strong>Kiểm tra cuối chương</strong><small>Phân tích kiện hàng và tính phí</small></div><ChevronRight size={17}/></a></li>
          <li><a href="#boss" className="route-row"><span className="node">{openBoss?<Shield size={18}/>:<LockKeyhole size={18}/>}</span><div><strong>Vệ binh Hổ phách</strong><small>{progress.awards["boss:code"]?"Đã vượt qua":openBoss?"Sẵn sàng":"Đang khóa"}</small></div><ChevronRight size={17}/></a></li>
        </>}
        </ol>
      </section>;
    })}
  </div>;
}