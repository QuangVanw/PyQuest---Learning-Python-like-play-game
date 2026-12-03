import {expect,test} from "@playwright/test";

test("World 0 chạy mã, mở bài kế và vẫn vào được World 1",async({page})=>{
  await page.addInitScript(()=>localStorage.setItem("pyquest:progress:v1",JSON.stringify({
    drafts:{"may-tinh-va-chuong-trinh":"print('Tủ sách')\nprint(3)"}
  })));
  await page.goto("/#lesson-may-tinh-va-chuong-trinh");
  await expect(page.getByRole("heading",{name:"Máy tính và chương trình"})).toBeVisible();
  await page.getByRole("button",{name:"Nộp bài"}).click();
  await expect(page.getByRole("link",{name:"Bài học tiếp theo"})).toBeVisible({timeout:20000});
  await page.getByRole("link",{name:"Bài học tiếp theo"}).click();
  await expect(page.getByRole("heading",{name:"Thuật toán và luồng nhập – xử lý – xuất"})).toBeVisible();
  await page.goto("/#lesson-xin-chao");
  await expect(page.getByRole("button",{name:"Nộp bài"})).toBeVisible();
});

test("Debug Lab chạy lỗi thật và có ba cấp gợi ý trước lời giải",async({page})=>{
  await page.goto("/#debug-lab");
  await page.getByRole("link",{name:/SyntaxError/}).click();
  for(let level=1;level<=3;level++) await page.getByRole("button",{name:"Gợi ý cấp "+level}).click();
  await expect(page.getByText("Đóng chuỗi ngay trước dấu ngoặc đóng.")).toBeVisible();
  await expect(page.getByText("Lời giải tham khảo")).toHaveCount(0);
  await page.getByRole("button",{name:"Chạy mã",exact:true}).click();
  await expect(page.locator(".terminal")).toContainText("SyntaxError",{timeout:20000});
  await page.getByRole("button",{name:"Nộp bài"}).click();
  await expect(page.locator(".terminal")).toContainText("Chưa đạt",{timeout:20000});
  await expect(page.getByText("Lời giải tham khảo")).toBeVisible();
  await page.goto("/#problem-lab");
  await page.getByRole("button",{name:"Bước tiếp theo"}).click();
  await expect(page.getByRole("heading",{name:"2/10 · Đầu vào"})).toBeVisible();
});