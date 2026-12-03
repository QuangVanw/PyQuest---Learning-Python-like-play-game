import {expect,test} from "@playwright/test";
import {join} from "node:path";

const stage = process.env.PYQUEST_VISUAL_STAGE;
test.skip(!stage,"Capture only when PYQUEST_VISUAL_STAGE is set");
const sizes = [{width:1920,height:1080},{width:1366,height:768},{width:390,height:844}];
for(const {width,height} of sizes) {
  test("chụp game ở "+width+"×"+height,async({page})=>{
    await page.setViewportSize({width,height});
    for(const [name,hash] of [["gate","game-tutorial"],["ogre","game-forest-ogre"]]) {
      await page.goto("/#"+hash);
      await expect(page.locator("main")).toHaveAttribute("data-view",hash);
      await expect(page.locator(".adventure-canvas canvas")).toBeVisible();
      await page.locator(".adventure-canvas canvas").evaluate(canvas=>{
        if ((canvas as HTMLCanvasElement).width===0) throw new Error("Canvas trống");
      });
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      if(stage==="after") {
        await expect(page.locator(".adventure-canvas")).toHaveAttribute("data-loaded","true");
        if(width>760)await expect(page.locator(".monaco-editor")).toBeVisible();
      }
      await page.screenshot({path:join("docs","game-visual",stage ?? "",name+"-"+width+"x"+height+".png"),animations:"disabled"});
    }
  });
}