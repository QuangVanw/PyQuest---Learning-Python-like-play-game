export type Progress = {
  profile: string;
  dark: boolean;
  freeStudy: boolean;
  awards: Record<string, number>;
  days: string[];
  drafts: Record<string,string>;
  history: {id: string; passed: boolean; date: string}[];
};
export const initial: Progress = {profile:"Nhà thám hiểm", dark:true, freeStudy:false, awards:{},days:[],drafts:{},history:[]};
export const dateKey = (date = new Date()) => [date.getFullYear(), date.getMonth()+1, date.getDate()].join("-");
export const xp = (p: Progress) => Object.values(p.awards).reduce((sum,n) => sum+n,0);
export const level = (points: number) => 1 + Math.floor(points / 250);
export const unlocked = (p: Progress, previousId?: string) => !previousId || Boolean(p.awards[previousId + ":code"]);
export function award(p: Progress,id: string,points: number,date = new Date()): Progress {
  const today = dateKey(date);
  return {...p,awards:p.awards[id] ? p.awards : {...p.awards,[id]:points},days:p.days.includes(today)?p.days:[...p.days,today]};
}
export function streak(p: Progress, date = new Date()) {
  const day = new Date(date);
  const days = new Set(p.days);
  if (!days.has(dateKey(day))) day.setDate(day.getDate()-1);
  let count = 0;
  while (days.has(dateKey(day))) {
    count++;
    day.setDate(day.getDate()-1);
  }
  return count;
}
export const badges = [
  {name:"Bước chân đầu tiên",description:"Vượt qua bài thực hành đầu tiên.",earned:(p: Progress) => Boolean(p.awards["xin-chao:code"])},
  {name:"Học giả Python",description:"Đạt 250 XP.",earned:(p: Progress) => xp(p)>=250},
  {name:"Chiến binh bền bỉ",description:"Học 3 ngày liên tiếp.",earned:(p: Progress) => streak(p)>=3},
  {name:"Người hạ Boss",description:"Vượt qua Vệ binh Hổ phách.",earned:(p: Progress) => Boolean(p.awards["boss:code"])},
  {name:"Kỹ sư tập sự",description:"Hoàn thành dự án đầu tiên.",earned:(p: Progress) => Object.keys(p.awards).some(key => key.startsWith("project-"))},
];