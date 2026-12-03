import {expect,test} from "vitest";
import {loadPyodide} from "pyodide";
import {heroPython} from "../../src/features/game/commands/hero";
import {missions} from "../../src/features/game/missions/adventure";
import {createSimulation} from "../../src/features/game/simulation/game";

const solutions:Record<string,string> = {
  "game-tutorial":"for _ in range(2):\n    hero.move_right()",
  "game-crystals":"for item in hero.find_items():\n    hero.move_to(item['x'], item['y'])\n    hero.collect(item)",
  "game-battle":"enemy = hero.find_nearest_enemy()\nwhile enemy and not hero.can_attack(enemy):\n    hero.move_right()\nwhile enemy:\n    hero.attack(enemy)\n    enemy = hero.find_nearest_enemy()",
  "game-maze":"for action, count in [(hero.move_right, 2), (hero.move_down, 3), (hero.move_right, 2), (hero.move_up, 3), (hero.move_right, 2), (hero.move_down, 3)]:\n    for _ in range(count):\n        action()",
  "game-treasure":"for item in hero.find_items():\n    if item['kind'] == 'chest':\n        hero.move_to(item['x'], item['y'])\n        hero.collect(item)",
  "game-forest-ogre":"enemy = hero.find_nearest_enemy()\nwhile enemy and hero.health > 0:\n    if not hero.can_attack(enemy):\n        hero.move_right()\n    elif enemy['windup']:\n        hero.defend()\n    else:\n        hero.attack(enemy)\n    enemy = hero.find_nearest_enemy()",
};

test("Pyodide thực thi lời giải của cả sáu màn và mọi kịch bản",async()=>{
  const python=await loadPyodide();
  for (const mission of missions) {
    for (const scenario of mission.scenarios) {
      const sim=createSimulation(scenario);
      const globals=python.toPy({_game_source:solutions[mission.id]});
      try {
        globals.set("_game_command",(command:string,args:string,line:number)=>JSON.stringify(sim.dispatch(command,JSON.parse(args),line)));
        await python.runPythonAsync(heroPython+"\nexec(compile(_game_source, '<nhiem-vu>', 'exec'))",{globals});
        expect(sim.result().state.status,mission.title).toBe("won");
        expect(sim.result().events.every(event=>event.line&&event.line>0)).toBe(true);
      } finally {
        globals.destroy();
      }
    }
  }
},20000);