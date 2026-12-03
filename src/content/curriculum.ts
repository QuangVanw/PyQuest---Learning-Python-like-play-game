import { lessons } from "./lessons";
import { worlds } from "./worlds";
import type { Lesson } from "../types/quest";
import { unlocked, type Progress } from "../features/game/progress";

export const worldsWithLessons = worlds.map((world,index)=>({world,index,lessons:lessons.filter(lesson=>lesson.world===index)}));
export function prerequisite(lesson: Lesson): string | undefined {
  // World 2 previously opened directly after the original World 1 sequence.
  if (lesson.id==="xin-chao") return undefined;
  if (lesson.id==="if") return "so-sanh";
  return lessons[lessons.indexOf(lesson)-1]?.id;
}
export function canStudy(lesson: Lesson, progress: Progress): boolean {
  return (lesson.id==="chi-so-unicode"&&Boolean(progress.awards["game-forest-ogre:code"])) || progress.freeStudy || Boolean(progress.awards[lesson.id+":code"]) || unlocked(progress,prerequisite(lesson));
}
export function nextLesson(current: Lesson, progress: Progress) {
  const index = lessons.indexOf(current);
  return lessons.slice(index+1).find(lesson=>canStudy(lesson,progress)&&!progress.awards[lesson.id+":code"]);
}