import { expect,test } from "@playwright/test";

test("đọc stdin, theo dõi lời gọi hàm và phục hồi sau chương trình bị dừng",async({page})=>{
  const traceCode = "def gap_doi(n):\n    return n * 2\nprint(gap_doi(int(input())))";
  await page.addInitScript(code=>localStorage.setItem("pyquest:progress:v1",JSON.stringify({drafts:{playground:code}})),traceCode);
  await page.goto("/#playground");
  const editor = page.getByRole("textbox",{name:"Trình soạn thảo Python"});
  const input = page.getByRole("textbox",{name:"Dữ liệu đầu vào"});
  const terminal = page.locator(".terminal");
  async function setCode(code: string) {
    await expect(editor).toBeAttached({timeout:20000});
    await editor.focus();
    await page.keyboard.press("ControlOrMeta+A");
    await page.keyboard.insertText(code);
    await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem("pyquest:progress:v1")??"{}").drafts?.playground)).toBe(code);
  }
  await input.fill("21");
  await page.getByRole("button",{name:"Trực quan hóa"}).click();
  await expect(terminal).toContainText("42",{timeout:15000});
  await page.getByRole("button",{name:"Bước sau"}).click();
  await page.getByRole("button",{name:"Bước sau"}).click();
  await expect(page.locator(".trace dl")).toContainText("21");
  await expect(page.locator(".trace")).toContainText("Chương trình → gap_doi");
  await setCode("while True: pass");
  await page.getByRole("button",{name:"Chạy mã",exact:true}).click();
  await expect(terminal).toContainText("Đang chạy…",{timeout:15000});
  await page.getByRole("button",{name:"Dừng",exact:true}).click();
  await expect(terminal).toContainText("Đã dừng chương trình.");
  await setCode('print("Python đã chạy lại")');
  await page.getByRole("button",{name:"Chạy mã",exact:true}).click();
  await expect(terminal).toContainText("Python đã chạy lại",{timeout:15000});
});