import { expect,test } from "@playwright/test";

test("giới hạn đầu ra, tự dừng vòng lặp và báo lỗi bằng tiếng Việt",async({page})=>{
  await page.addInitScript(()=>localStorage.setItem("pyquest:progress:v1",JSON.stringify({
    drafts:{playground:"print('x' * 25000)"}
  })));
  await page.goto("/#playground");
  const run = page.getByRole("button",{name:"Chạy mã",exact:true});
  const terminal = page.locator(".terminal");
  const editor = page.getByRole("textbox",{name:"Trình soạn thảo Python"});
  async function changeCode(code:string) {
    await editor.focus();
    await page.keyboard.press("ControlOrMeta+A");
    await page.keyboard.insertText(code);
  }
  await run.click();
  await expect(terminal).toContainText("đầu ra đã bị giới hạn",{timeout:15000});
  expect((await terminal.locator("pre").first().innerText()).length).toBeLessThan(16500);
  await changeCode("while True: pass");
  await run.click();
  await expect(terminal).toContainText("quá 5 giây",{timeout:15000});
  await changeCode("print(1 / 0)");
  await run.click();
  await expect(terminal).toContainText("Mẫu số phải khác 0.",{timeout:15000});
});