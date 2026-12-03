import type {ActionEvent, GameRun, GameState, Point, Scenario} from "./types";

export const distance = (a:Point,b:Point) => Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
export function initialState(scenario:Scenario):GameState {
  return {
    position:{...scenario.start},health:scenario.health,maxHealth:scenario.health,mana:scenario.mana,turn:0,
    enemies:(scenario.enemies??[]).map(enemy=>({...enemy,maxHealth:enemy.health,windup:false,staggered:false})),
    items:(scenario.items??[]).map(item=>({...item})),inventory:{gem:0,potion:0,chest:0},status:"playing",blockedCharges:0,
  };
}
function direction(command:string): Point | undefined {
  switch(command) {
    case "move_up": return {x:0,y:-1};
    case "move_down": return {x:0,y:1};
    case "move_left": return {x:-1,y:0};
    case "move_right": return {x:1,y:0};
  }
}
export function createSimulation(scenario:Scenario) {
  const initial = initialState(scenario);
  const state = initialState(scenario);
  const events:ActionEvent[] = [];
  let dispatches = 0;
  const enemies = () => state.enemies.filter(enemy=>enemy.health>0);
  const enemyAt = (id:unknown) => enemies().find(enemy=>enemy.id===id);
  const targetAt = (id:unknown) => enemyAt(id) ?? state.items.find(item=>item.id===id);
  function finishTurn(kind:string,message:string,guard:boolean,line?:number) {
    state.turn++;
    for (const enemy of enemies()) {
      if (distance(state.position,enemy)!==1) {
        enemy.windup=false;
        continue;
      }
      if (enemy.kind==="ogre") {
        if (enemy.staggered) {
          enemy.staggered=false;
          continue;
        }
        if (!enemy.windup) {
          enemy.windup=true;
          message+=" · Ogre lấy đà";
          continue;
        }
        enemy.windup=false;
        if (guard) {
          state.blockedCharges++;
          enemy.staggered=true;
          message+=" · Đã chặn cú nện";
          continue;
        }
      }
      const damage = guard?Math.max(0,enemy.damage-2):enemy.damage;
      state.health=Math.max(0,state.health-damage);
      if (damage) message+=" · Mất "+damage+" HP";
    }
    const {goal} = scenario;
    const won = (!goal.exit || distance(state.position,goal.exit)===0) &&
      state.inventory.gem+state.inventory.chest >= (goal.collect??0) &&
      (!goal.defeat || enemies().length===0) && (!goal.blockCharge || state.blockedCharges>0);
    if (!state.health) state.status="lost";
    else if (won) state.status="won";
    else if (state.turn>=scenario.maxTurns) state.status="lost";
    events.push({kind,message,state:structuredClone(state),line});
  }
  function move(delta:Point,line?:number) {
    const next = {x:state.position.x+delta.x,y:state.position.y+delta.y};
    const tile = scenario.map[next.y]?.[next.x];
    if (!tile || (tile==="#" || tile==="~") || enemies().some(enemy=>distance(enemy,next)===0)) {
      finishTurn("blocked","Đường bị chặn",false,line);
      return false;
    }
    state.position=next;
    finishTurn("move","Đi tới ("+next.x+", "+next.y+")",false,line);
    return true;
  }
  function dispatch(command:string,args:unknown[],line?:number):unknown {
    if (++dispatches>1500) throw new Error("Đã vượt giới hạn 1.500 lệnh và truy vấn.");
    const [arg,second] = args;
    const enemy = enemyAt(arg);
    switch(command) {
      case "health": return state.health;
      case "max_health": return state.maxHealth;
      case "mana": return state.mana;
      case "position": return state.position;
      case "find_enemies": return enemies();
      case "find_nearest_enemy": return [...enemies()].sort((a,b)=>distance(state.position,a)-distance(state.position,b))[0]??null;
      case "find_items": return state.items;
      case "get_inventory": return state.inventory;
      case "distance_to": {
        const target = targetAt(arg);
        if (!target) throw new Error("Mục tiêu không còn tồn tại.");
        return distance(state.position,target);
      }
      case "can_attack": return Boolean(enemy&&distance(state.position,enemy)===1);
    }
    if (state.status!=="playing") return false;
    const step = direction(command);
    if (step) return move(step,line);
    switch(command) {
      case "move_to": {
        if (typeof arg!=="number"||typeof second!=="number"||!Number.isInteger(arg)||!Number.isInteger(second)||!scenario.map[second]?.[arg]) {
          throw new Error("move_to cần hai tọa độ nguyên nằm trong bản đồ.");
        }
        while (state.status==="playing"&&distance(state.position,{x:arg,y:second})) {
          const delta = state.position.x!==arg?{x:Math.sign(arg-state.position.x),y:0}:{x:0,y:Math.sign(second-state.position.y)};
          if (!move(delta,line)) return false;
        }
        return distance(state.position,{x:arg,y:second})===0;
      }
      case "attack":
      case "use_skill": {
        const target = command==="attack"?enemy:enemies().find(unit=>distance(state.position,unit)===1);
        if (command==="use_skill"&&arg!=="spark") throw new Error("Kỹ năng hỗ trợ: spark.");
        if (!target || distance(state.position,target)!==1 || (command==="use_skill"&&state.mana<3)) {
          finishTurn("blocked","Không thể tấn công từ vị trí hiện tại hoặc thiếu mana",false,line);
          return false;
        }
        if (command==="use_skill") state.mana-=3;
        target.health=Math.max(0,target.health-(command==="attack"?2:4));
        finishTurn(command,target.health?"Đánh trúng "+target.id:"Đã hạ "+target.id,false,line);
        return true;
      }
      case "collect": {
        const item = state.items.find(entry=>entry.id===arg);
        if (!item || distance(state.position,item)!==0) {
          finishTurn("blocked","Cần đứng trên ô có vật phẩm",false,line);
          return false;
        }
        state.inventory[item.kind]++;
        state.items=state.items.filter(entry=>entry.id!==item.id);
        finishTurn("collect","Nhặt "+item.id,false,line);
        return true;
      }
      case "heal":
        if (!state.inventory.potion) {
          finishTurn("blocked","Túi đồ không có bình hồi phục",false,line);
          return false;
        }
        state.inventory.potion--;
        state.health=Math.min(state.maxHealth,state.health+4);
        finishTurn("heal","Dùng bình hồi phục",false,line);
        return true;
      case "defend":
        finishTurn("defend","Giơ khiên",true,line);
        return true;
      case "wait":
        finishTurn("wait","Chờ một lượt",false,line);
        return true;
      default: throw new Error("Lệnh không hỗ trợ: "+command);
    }
  }
  function result():GameRun {
    return {initial,events,state:structuredClone(state)};
  }
  return {dispatch,result};
}