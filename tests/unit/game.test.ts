import {expect,test} from "vitest";
import {createSimulation,distance} from "../../src/features/game/simulation/game";
import {missions} from "../../src/features/game/missions/adventure";
import {award,initial,xp} from "../../src/features/game/progress";

test("va chạm, dịch chuyển từng lượt và ván mới độc lập",()=>{
  const mission=missions[0];
  const sim=createSimulation(mission.scenarios[0]);
  expect(sim.dispatch("move_up",[])).toBe(false);
  expect(sim.dispatch("position",[])).toEqual({x:1,y:1});
  sim.dispatch("move_right",[],4);
  sim.dispatch("move_right",[],5);
  const run=sim.result();
  expect(run.events.map(event=>event.kind)).toEqual(["blocked","move","move"]);
  expect(run.events[1]).toMatchObject({line:4,state:{position:{x:2,y:1},status:"playing"}});
  expect(run.state.status).toBe("won");
  expect(createSimulation(mission.scenarios[0]).result().state.turn).toBe(0);
});

test("nhặt vật phẩm cần đứng đúng ô và cập nhật túi đồ",()=>{
  const sim=createSimulation(missions[1].scenarios[0]);
  expect(sim.dispatch("collect",["Tinh thể 1"])).toBe(false);
  sim.dispatch("move_right",[]);
  expect(sim.dispatch("collect",["Tinh thể 1"])).toBe(true);
  expect(sim.dispatch("get_inventory",[])).toMatchObject({gem:1});
  expect(sim.dispatch("find_items",[])).toHaveLength(2);
});

test("Boss đổi trạng thái theo lượt, chống đòn và bị hạ ở mọi kịch bản",()=>{
  const mission=missions.find(entry=>entry.id==="game-forest-ogre")!;
  for(const scenario of mission.scenarios) {
    const sim=createSimulation(scenario);
    const enemy=scenario.enemies![0];
    expect(sim.dispatch("find_nearest_enemy",[])).toMatchObject({id:enemy.id});
    expect(sim.dispatch("distance_to",[enemy.id])).toBe(distance(scenario.start,enemy));
    sim.dispatch("move_to",[enemy.x-1,enemy.y]);
    expect(sim.dispatch("can_attack",[enemy.id])).toBe(true);
    expect(sim.dispatch("find_nearest_enemy",[])).toMatchObject({windup:true});
    for(let i=0;i<20&&sim.result().state.status==="playing";i++) {
      const target=sim.result().state.enemies[0];
      if(target.windup) sim.dispatch("defend",[]);
      else sim.dispatch("attack",[target.id]);
    }
    expect(sim.result().state).toMatchObject({health:scenario.health,status:"won"});
    expect(sim.result().state.blockedCharges).toBeGreaterThan(0);
    expect(sim.dispatch("find_nearest_enemy",[])).toBeNull();
  }
});

test("hết máu, giới hạn lượt và XP chỉ cấp một lần",()=>{
  const mission=missions.at(-1)!;
  const sim=createSimulation({...mission.scenarios[0],health:2});
  sim.dispatch("move_to",[3,1]);sim.dispatch("wait",[]);
  expect(sim.result().state.status).toBe("lost");
  const timeout=createSimulation({...missions[0].scenarios[0],maxTurns:1});
  timeout.dispatch("wait",[]);
  expect(timeout.result().state.status).toBe("lost");
  const key=mission.id+":code";
  expect(xp(award(award(initial,key,mission.xp),key,mission.xp))).toBe(mission.xp);
});