import {expect,test} from "vitest";
import {lessons} from "../../src/content/lessons";
import {worldsWithLessons,canStudy,prerequisite} from "../../src/content/curriculum";
import {syllabus} from "../../src/content/syllabus";
import {challenges} from "../../src/content/challenges";
import {award,initial} from "../../src/features/game/progress";

test("kiểm tra ID, điều kiện mở, số bài và nội dung đã xuất bản",()=>{
  const ids = new Set(lessons.map(lesson=>lesson.id));
  expect(ids.size).toBe(lessons.length);
  for (const {world:[name,,planned],index,lessons:entries} of worldsWithLessons) {
    expect(entries.map(lesson=>lesson.title),name).toEqual(syllabus[index].slice(0,entries.length));
    expect(entries.length,name).toBeLessThanOrEqual(planned);
    console.info(name + " — " + entries.length + "/" + planned);
  }
  for (const lesson of lessons) {
    expect(lesson.id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    const previous = prerequisite(lesson);
    expect(!previous || (ids.has(previous)&&lessons.findIndex(entry=>entry.id===previous)<lessons.indexOf(lesson))).toBe(true);
    const content = [lesson.goal,lesson.theory,lesson.syntax,lesson.mechanism,lesson.simple,lesson.example,lesson.explanation,lesson.summary,lesson.hint,lesson.prompt,lesson.solution,...lesson.lines,...lesson.fill,...lesson.bug,lesson.quiz.question,lesson.quiz.why,lesson.prediction];
    expect(content.every(field=>field.trim().length>0),lesson.title).toBe(true);
    expect(content.join("\n"),lesson.title).not.toMatch(/\b(?:TODO|TBD|lorem ipsum|placeholder)\b|đang biên soạn/iu);
    expect(lesson.quiz.answer).toBeGreaterThanOrEqual(0);
    expect(lesson.quiz.answer).toBeLessThan(lesson.quiz.choices.length);
    expect(lesson.example.split("\n")).toHaveLength(lesson.lines.length);
  }
});

test("ca chấm có đầu ra rõ ràng và ca khác nhau trong từng nhiệm vụ",()=>{
  const tasks = [...lessons,...Object.values(challenges)];
  for (const task of tasks) {
    expect(task.cases.length,task.title).toBeGreaterThan(0);
    expect(task.cases.every(test=>typeof test.expected==="string"&&(test.input===undefined||typeof test.input==="string")),task.title).toBe(true);
    expect(new Set(task.cases.map(test=>test.input)).size,task.title).toBe(task.cases.length);
  }
  expect(challenges.boss.cases.length).toBeGreaterThan(1);
  expect(challenges["world-1-assessment"].cases.length).toBeGreaterThan(1);
  console.info("Bài học " + lessons.length + " · Bài tập học " + lessons.length*5 +
    " · Ca chấm trong bài " + lessons.reduce((total,lesson)=>total+lesson.cases.length,0) +
    " · Ca chấm nhiệm vụ tĩnh " + Object.values(challenges).reduce((total,task)=>total+task.cases.length,0));
});

test("giữ quyền mở World 2, quyền luyện lại và bật học tự do",()=>{
  const original = lessons.find(lesson=>lesson.id==="if")!;
  expect(canStudy(original,initial)).toBe(false);
  expect(canStudy(original,award(initial,"so-sanh:code",50))).toBe(true);
  expect(canStudy(original,award(initial,"if:code",50))).toBe(true);
  expect(canStudy(original,{...initial,freeStudy:true})).toBe(true);
});