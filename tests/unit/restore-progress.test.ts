import {expect,test} from "vitest";
import {initial,award,streak,xp} from "../../src/features/game/progress";
import {restoreProgress} from "../../src/features/game/restore-progress";

test("bỏ dữ liệu không hợp lệ và giữ phần tiến độ còn đọc được",()=>{
  const restored = restoreProgress({profile:{},dark:"false",awards:{"xin-chao:code":50,"bad:code":-2},drafts:{playground:"print(1)",boss:null},days:null,history:[null]});
  expect(restored).toEqual({...initial,awards:{"xin-chao:code":50},drafts:{playground:"print(1)"}});
});
test("giữ bản lưu cũ và không cộng thưởng lặp lại qua ngày",()=>{
  const saved = award(initial,"xin-chao:code",50,new Date(2026,0,31));
  const restored = restoreProgress(JSON.parse(JSON.stringify(saved)));
  expect(restored).toEqual(saved);
  const nextDay = new Date(2026,1,1);
  const updated = award(restored,"xin-chao:code",50,nextDay);
  expect(xp(updated)).toBe(50);
  expect(streak(updated,nextDay)).toBe(2);
});