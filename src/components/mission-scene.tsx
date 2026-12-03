"use client";
import { motion } from "motion/react";
import { Bot, DoorClosed, DoorOpen, Ghost, ShieldCheck, Sparkles } from "lucide-react";

const scene = {
  "memory-lab":{before:"Chuẩn bị thử nghiệm bản sao",after:"Bản sao vẫn giữ nguyên",Icon:Bot,Victory:ShieldCheck},
  "oop-adventure":{before:"Hai nhân vật đang chờ giao đấu",after:"Hai nhân vật giữ đúng trạng thái",Icon:Ghost,Victory:ShieldCheck},
  boss:{before:"Vệ binh đang canh cổng",after:"Cổng Hổ phách đã mở",Icon:DoorClosed,Victory:DoorOpen},
  battle:{before:"Quái vật đang chờ giao đấu",after:"Quái vật đã bị đánh bại",Icon:Ghost,Victory:ShieldCheck},
  hunter:{before:"Đoạn mã gặp lỗi",after:"Chương trình đã được sửa",Icon:Ghost,Victory:ShieldCheck},
  dungeon:{before:"Bạn đang ở cửa vào mê cung",after:"Bạn đã thoát khỏi mê cung",Icon:DoorClosed,Victory:DoorOpen},
  robot:{before:"Robot chờ lệnh",after:"Robot đã tới đúng đích",Icon:Bot,Victory:Bot},
};
export function MissionScene({id,passed}:{id:string;passed:boolean}) {
  if (!Object.hasOwn(scene,id)) return null;
  const current = scene[id as keyof typeof scene];
  const Icon = passed ? current.Victory : current.Icon;
  return <div className="mission-scene" data-passed={passed}>
    <motion.span key={String(passed)} initial={{scale:.85,opacity:.6}} animate={{scale:1,opacity:1}}><Icon size={33}/></motion.span>
    <strong>{passed?current.after:current.before}</strong>
    {passed&&<Sparkles size={20} aria-hidden="true"/>}
  </div>;
}