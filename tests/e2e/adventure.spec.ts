import {expect,test} from "@playwright/test";

test("Python di chuyển nhân vật thật, phát lại và mở màn kế tiếp",async({page})=>{
  await page.addInitScript(()=>localStorage.setItem("pyquest:progress:v1",JSON.stringify({
    drafts:{"game-tutorial":"for _ in range(2):\n    hero.move_right()"}
  })));
  await page.goto("/#game-tutorial");
  await expect(page.locator(".adventure-canvas canvas")).toBeVisible();
  const adventure=page.locator(".adventure");
  await adventure.getByRole("button",{name:"Chạy Python",exact:true}).click();
  await expect(adventure.getByRole("status")).toContainText("Chiến thắng",{timeout:25000});
  await expect(page.getByRole("link",{name:"30 XP"})).toBeVisible();
  await expect(adventure.getByTestId("game-event")).toContainText("(3, 1)");
  await adventure.getByRole("button",{name:"Đặt lại bản đồ"}).click();
  await expect(adventure.getByText("Lượt 0/40")).toBeVisible();
  await adventure.getByRole("button",{name:"Từng bước"}).click();
  await expect(adventure.getByTestId("game-event")).toContainText("(2, 1)");
  await expect(adventure.getByText(/Dòng 2/)).toBeVisible();
  await adventure.getByRole("button",{name:"Phát lại"}).click();
  await expect(adventure.getByTestId("game-event")).toContainText("(3, 1)");
  await adventure.getByRole("button",{name:"Chạy Python",exact:true}).click();
  await expect(adventure.getByRole("status")).toContainText("Chiến thắng",{timeout:25000});
  await expect(page.getByRole("link",{name:"30 XP"})).toBeVisible();
  await page.getByRole("button",{name:"Mở menu",exact:true}).click();
  await page.getByRole("link",{name:"Mini Game",exact:true}).click();
  await page.getByRole("link",{name:/Tinh thể trong hang/}).click();
  await expect(page.locator(".adventure-canvas canvas")).toBeVisible();
});

test("Boss dùng truy vấn Python cập nhật qua hai kịch bản và mở World 3",async({page})=>{
  const code=[
    "enemy = hero.find_nearest_enemy()",
    "while enemy and hero.health > 0:",
    "    if not hero.can_attack(enemy):",
    "        hero.move_right()",
    "    elif enemy['windup']:",
    "        hero.defend()",
    "    else:",
    "        hero.attack(enemy)",
    "    enemy = hero.find_nearest_enemy()",
  ].join("\n");
  await page.addInitScript(source=>localStorage.setItem("pyquest:progress:v1",JSON.stringify({drafts:{"game-forest-ogre":source}})),code);
  await page.goto("/#game-forest-ogre");
  await page.getByRole("button",{name:"Chạy Python",exact:true}).click();
  await expect(page.locator(".adventure").getByRole("status")).toContainText("Chiến thắng",{timeout:25000});
  await expect(page.getByText(/Kịch bản 2 · .* · Đạt/)).toBeVisible();
  await expect(page.getByRole("link",{name:"200 XP"})).toBeVisible();
  await page.goto("/#lesson-chi-so-unicode");
  await expect(page.getByRole("button",{name:"Nộp bài"})).toBeVisible();
});

test("màn khóa và các tab mobile hoạt động",async({page})=>{
  await page.setViewportSize({width:390,height:840});
  await page.goto("/#game-crystals");
  await expect(page.getByRole("heading",{name:"Màn chơi đang khóa"})).toBeVisible();
  await page.getByRole("link",{name:"Đến màn trước"}).click();
  await expect(page.locator(".adventure-canvas canvas")).toBeVisible();
  await page.getByRole("button",{name:"Code",exact:true}).click();
  await expect(page.getByRole("button",{name:"Chạy Python",exact:true})).toBeVisible();
  await page.getByRole("button",{name:"Nhiệm vụ",exact:true}).click();
  await expect(page.locator(".rpg-mission").getByText(/Người gác cổng chỉ đường/)).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
test("mã chưa tới cổng không nhận XP hoặc mở màn sau",async({page})=>{
  await page.goto("/#game-tutorial");
  const adventure=page.locator(".adventure");
  await adventure.getByRole("button",{name:"Chạy Python",exact:true}).click();
  await expect(adventure.getByRole("status")).toContainText("Chưa đạt mục tiêu",{timeout:25000});
  await expect(page.getByRole("link",{name:"0 XP"})).toBeVisible();
  await page.goto("/#game-crystals");
  await expect(page.getByRole("heading",{name:"Màn chơi đang khóa"})).toBeVisible();
});
test("workspace lưu âm thanh và thao tác được qua NPC, console, vạch chia và tra cứu",async({page})=>{
  await page.setViewportSize({width:1366,height:768});
  await page.goto("/#game-tutorial");
  await expect(page.locator(".adventure-canvas")).toHaveAttribute("data-loaded","true");
  await expect(page.getByRole("complementary",{name:"Hội thoại NPC"})).toBeVisible();
  await page.getByRole("button",{name:"Tiếp lời"}).click();
  await expect(page.getByRole("complementary",{name:"Hội thoại NPC"}).getByText(/Cổng ở \(3, 1\)/)).toBeVisible();
  await page.getByRole("button",{name:"Bắt đầu",exact:true}).click();
  await page.getByRole("button",{name:"Hướng dẫn",exact:true}).click();
  await expect(page.getByRole("complementary",{name:"Hội thoại NPC"})).toBeVisible();
  const gutter=page.getByRole("button",{name:"Kéo để đổi chiều rộng bản đồ"});
  const before=await page.locator(".adventure-board").evaluate(node=>node.clientWidth);
  await gutter.press("ArrowRight");
  await expect.poll(()=>page.locator(".adventure-board").evaluate(node=>node.clientWidth)).toBeGreaterThan(before);
  await page.getByRole("button",{name:"Thu gọn",exact:true}).click();
  await expect(page.getByRole("button",{name:"Mở console"})).toBeVisible();
  await page.getByRole("combobox",{name:"Lệnh hero",exact:true}).selectOption({label:"hero.move_to(x, y)"});
  await expect(page.locator(".rpg-api").getByText("hero.move_to(3, 1)",{exact:true})).toBeVisible();
  await page.getByRole("button",{name:"Bật âm thanh",exact:true}).click();
  await expect(page.getByRole("button",{name:"Tắt âm thanh",exact:true})).toBeVisible();
  await page.reload();
  await expect(page.getByRole("button",{name:"Tắt âm thanh",exact:true})).toBeVisible();
});