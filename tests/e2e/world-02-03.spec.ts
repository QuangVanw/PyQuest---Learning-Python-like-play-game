import {expect,test} from "@playwright/test";
import {lessons} from "../../src/content/lessons";

test("vượt Boss World 2 và mở bài Unicode của World 3",async({page})=>{
  const boss = lessons.find(lesson=>lesson.id==="boss-me-cung")!;
  await page.addInitScript(code=>localStorage.setItem("pyquest:progress:v1",JSON.stringify({
    awards:{"bat-bien-vong-lap:code":50},drafts:{"boss-me-cung":code}
  })),boss.solution);
  await page.goto("/#lesson-boss-me-cung");
  await page.getByRole("button",{name:"Nộp bài"}).click();
  await expect(page.locator(".terminal summary")).toHaveCount(5,{timeout:45000});
  await expect(page.getByRole("link",{name:"250 XP"})).toBeVisible();
  await page.getByRole("link",{name:"Bài học tiếp theo"}).click();
  await expect(page.getByRole("heading",{name:"Chuỗi và chỉ số Unicode",exact:true})).toBeVisible();
});

test("ca slicing k bằng 0 chấm đúng hai dòng trống",async({page})=>{
  const lesson = lessons.find(lesson=>lesson.id==="cat-chuoi")!;
  await page.addInitScript(code=>localStorage.setItem("pyquest:progress:v1",JSON.stringify({
    freeStudy:true,drafts:{"cat-chuoi":code}
  })),lesson.solution);
  await page.goto("/#lesson-cat-chuoi");
  await page.getByRole("button",{name:"Nộp bài"}).click();
  await expect(page.locator(".terminal summary").nth(2)).toHaveText("Ca kiểm thử 3 · Đạt",{timeout:40000});
  await expect(page.getByRole("link",{name:"50 XP"})).toBeVisible();
});