import { expect,test } from "@playwright/test";

test("chạy Python thật, chấm, cộng XP một lần và mở khóa bài sau",async({page})=>{
  await page.goto("/");
  await page.getByRole("link",{name:"Bắt đầu hành trình"}).click();
  await expect(page.getByRole("heading",{name:"Xin chào, Python!"})).toBeVisible();
  const code = 'print("Chào nhà thám hiểm!")\nprint("Bắt đầu nhiệm vụ!")';
  const editor = page.locator(".editor");
  await expect(editor.locator("textarea").first()).toBeAttached();
  await editor.locator("textarea").first().focus();
  await page.keyboard.press("ControlOrMeta+A");
  await page.keyboard.insertText(code);
  await page.getByRole("button",{name:"Chạy mã",exact:true}).click();
  await expect(page.locator(".terminal pre").first()).toContainText("Chào nhà thám hiểm!",{timeout:55000});
  await page.getByRole("button",{name:"Nộp bài"}).click();
  await expect(page.getByRole("link",{name:"Bài học tiếp theo"})).toBeVisible({timeout:55000});
  await page.getByRole("button",{name:"Nộp bài"}).click();
  await expect(page.locator(".terminal summary")).toContainText("Đạt",{timeout:55000});
  await expect(page.getByRole("link",{name:"50 XP"})).toBeVisible();
  await page.getByRole("link",{name:"Bài học tiếp theo"}).click();
  await expect(page.getByRole("heading",{name:"Ghi chú với dấu #"})).toBeVisible();
  await page.reload();
  await expect(page.getByRole("button",{name:"Nộp bài"})).toBeVisible();
});

test("mở menu trên màn hình nhỏ và lưu giao diện",async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto("/");
  await page.getByRole("button",{name:"Mở menu"}).click();
  await page.getByRole("link",{name:"Cài đặt"}).click();
  await page.getByRole("checkbox",{name:"Giao diện tối"}).uncheck();
  await page.reload();
  await expect(page.locator(".app-shell")).toHaveAttribute("data-theme","light");
});