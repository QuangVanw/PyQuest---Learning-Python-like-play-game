import { expect,test } from "@playwright/test";
import { lessons } from "../../src/content/lessons";

test("lưu chế độ học tự do và bảo toàn quyền học của hồ sơ cũ",async({page})=>{
  await page.addInitScript(()=>{
    const key = "pyquest:progress:v1";
    if (!localStorage.getItem(key)) localStorage.setItem(key,JSON.stringify({
      awards:{"so-sanh:code":50},drafts:{if:"# bản nháp cũ"}
    }));
  });
  await page.goto("/#lesson-if");
  await expect(page.getByRole("button",{name:"Nộp bài"})).toBeVisible();
  await expect(page.getByRole("link",{name:"50 XP"})).toBeVisible();
  await page.goto("/#lesson-continue");
  await expect(page.getByRole("heading",{name:"Bài học đang khóa"})).toBeVisible();
  await page.goto("/#settings");
  await page.getByRole("checkbox",{name:"Học tự do"}).check();
  await page.reload();
  await expect(page.getByRole("checkbox",{name:"Học tự do"})).toBeChecked();
  await page.goto("/#lesson-continue");
  await expect(page.getByRole("button",{name:"Nộp bài"})).toBeVisible();
});

test("chấm bài f-string và mở node kế tiếp",async({page})=>{
  const lesson = lessons.find(entry=>entry.id==="f-string")!;
  await page.addInitScript(({id,code})=>localStorage.setItem("pyquest:progress:v1",JSON.stringify({
    awards:{"so-sanh:code":50},drafts:{[id]:code}
  })),{id:lesson.id,code:lesson.solution});
  await page.goto("/#lesson-f-string");
  await page.getByRole("button",{name:"Nộp bài"}).click();
  await expect(page.locator(".terminal summary")).toHaveCount(3,{timeout:40000});
  await expect(page.getByRole("link",{name:"100 XP"})).toBeVisible();
  await page.getByRole("link",{name:"Bài học tiếp theo"}).click();
  await expect(page.getByRole("heading",{name:"Cách print ghép đối số",exact:true})).toBeVisible();
});