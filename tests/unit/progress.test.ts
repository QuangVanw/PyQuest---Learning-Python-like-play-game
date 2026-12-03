import { describe, expect, it } from "vitest";
import { award, initial, level, streak, unlocked, xp } from "../../src/features/game/progress";
import { lessons } from "../../src/content/lessons";
import { syllabus } from "../../src/content/syllabus";
import { worlds } from "../../src/content/worlds";

describe("Tiến độ PyQuest",()=>{
  it("mở khóa bài tiếp theo và không phát XP hai lần",()=>{
    expect(unlocked(initial,"xin-chao")).toBe(false);
    const earned = award(initial,"xin-chao:code",50);
    expect(unlocked(earned,"xin-chao")).toBe(true);
    expect(xp(award(earned,"xin-chao:code",50))).toBe(50);
    expect(level(250)).toBe(2);
  });
  it("tính chuỗi ngày qua tháng mới và cho phép học vào hôm nay",()=>{
    const p = award(award(initial,"a",10,new Date(2025,0,31)),"b",10,new Date(2025,1,1));
    expect(streak(p,new Date(2025,1,2))).toBe(2);
    expect(streak(p,new Date(2025,1,3))).toBe(0);
  });
  it("có 45 bài với mã mẫu, ca chấm và 165 bài trong kế hoạch",()=>{
    expect(new Set(lessons.map(lesson=>lesson.id)).size).toBe(45);
    expect(lessons.every(lesson=>lesson.cases.length&&lesson.solution&&lesson.quiz.why)).toBe(true);
    expect(syllabus.map(world=>world.length)).toEqual(worlds.map(world=>world[2]));
    expect(worlds.reduce((sum,world)=>sum+world[2],0)).toBe(165);
  });
});