import { expect,test } from "@playwright/test";
import { lessons } from "../../src/content/lessons";

const views = [
  "dashboard","map","daily","boss","playground","algorithms","games","projects",
  "dictionary","badges","profile","settings","about","puzzle","output",
  "battle","hunter","dungeon","arena","robot","memory-lab","oop-adventure","project-expenses","project-library","project-students","project-calculator","world-1-assessment","world-2-assessment",
  ...lessons.map(lesson=>"lesson-"+lesson.id),
];

for (const width of [390,1280]) {
  test("mở mọi màn hình ở chiều rộng " + width,async({page})=>{
    await page.setViewportSize({width,height:850});
    const errors:string[] = [];
    page.on("pageerror",error=>errors.push(error.message));
    await page.addInitScript(ids=>{
      localStorage.setItem("pyquest:progress:v1",JSON.stringify({
        awards:Object.fromEntries(ids.map(id=>[id+":code",50])),
      }));
    },lessons.map(lesson=>lesson.id));
    await page.goto("/");
    await expect(page.locator("main")).toHaveAttribute("data-ready","true");
    for (const view of views) {
      await page.evaluate(hash=>location.hash=hash,view);
      await expect(page.locator("main")).toHaveAttribute("data-view",view);
      await expect(page.locator("main h1")).toBeVisible();
      await expect.poll(()=>page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }
    expect(errors).toEqual([]);
  });
}

test("khôi phục dữ liệu hỏng và lưu thông tin hợp lệ",async({page})=>{
  await page.goto("/");
  await page.evaluate(()=>localStorage.setItem("pyquest:progress:v1",JSON.stringify({
    days:null,drafts:[],history:[null,{date:"x"}],profile:{name:"x"},awards:{"xin-chao:code":50,wrong:"100"},
  })));
  await page.goto("/#profile");
  await page.reload();
  await expect(page.getByRole("textbox",{name:"Tên hiển thị"})).toHaveValue("Nhà thám hiểm");
  await expect(page.getByRole("link",{name:"50 XP"})).toBeVisible();
  await page.getByRole("textbox",{name:"Tên hiển thị"}).fill("Linh");
  await page.reload();
  await expect(page.getByRole("textbox",{name:"Tên hiển thị"})).toHaveValue("Linh");
});

test("ca lỗi vẫn hiển thị các ca còn lại và không cấp XP",async({page})=>{
  await page.addInitScript(()=>{
    localStorage.setItem("pyquest:progress:v1",JSON.stringify({
      awards:{"kieu-du-lieu:code":50},
      drafts:{input:"import sys\nten = input()\nprint('Chào', ten)\nprint('debug', file=sys.stderr)\nif ten == 'An Nhiên': raise ValueError('kiểm thử')"}
    }));
  });
  await page.goto("/#lesson-input");
  await page.getByRole("button",{name:"Nộp bài"}).click();
  await expect(page.locator(".terminal summary")).toHaveCount(3,{timeout:40000});
  await expect(page.locator(".terminal summary").nth(1)).toContainText("Chưa đạt");
  await expect(page.locator(".terminal summary").nth(2)).toHaveText("Ca kiểm thử 3 · Đạt");
  await expect(page.getByRole("link",{name:"50 XP"})).toBeVisible();
});

test("lọc từ điển và hoàn thành hai trò chơi tương tác",async({page})=>{
  await page.goto("/#dictionary");
  const search = page.getByRole("textbox",{name:"Tìm thuật ngữ"});
  await search.fill("range");
  await expect(page.getByRole("heading",{name:"range",exact:true})).toBeVisible();
  await search.fill("không có");
  await expect(page.getByText("Không tìm thấy thuật ngữ.")).toBeVisible();
  await page.getByRole("link",{name:"Mini Game",exact:true}).click();
  await page.getByRole("link",{name:/Code Puzzle/}).click();
  for (const name of ["tong = 0","for n in range(1, 4):","tong += n","print(tong)"]) {
    await page.getByRole("button",{name,exact:true}).click();
  }
  await page.getByRole("button",{name:"Kiểm tra",exact:true}).click();
  await expect(page.getByRole("link",{name:"50 XP"})).toBeVisible();
  await page.getByRole("button",{name:"Làm lại"}).click();
  await expect(page.getByRole("button",{name:"Kiểm tra",exact:true})).toBeDisabled();
  await page.getByRole("link",{name:"Mini Game",exact:true}).click();
  await page.getByRole("link",{name:/Output Master/}).click();
  await page.getByRole("textbox",{name:"Kết quả"}).fill("8");
  await page.getByRole("button",{name:"Kiểm tra",exact:true}).click();
  await expect(page.getByRole("link",{name:"100 XP"})).toBeVisible();
});