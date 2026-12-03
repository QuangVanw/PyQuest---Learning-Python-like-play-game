export type Point = {x:number;y:number};
export type Enemy = Point & {id:string;health:number;maxHealth:number;damage:number;kind:"slime"|"ogre";windup:boolean;staggered:boolean};
export type Item = Point & {id:string;kind:"gem"|"potion"|"chest"};
export type Goal = {exit?:Point;collect?:number;defeat?:boolean;blockCharge?:boolean};
export type Scenario = {
  map:string[]; start:Point; health:number; mana:number; maxTurns:number;
  enemies?: (Point & {id:string;health:number;damage:number;kind:Enemy["kind"]})[];
  items?: Item[]; goal:Goal;
};
export type Mission = {id:string;title:string;story:string;skill:string;hint:string;starter:string;xp:number;theme:"forest"|"cave"|"town"|"castle";scenarios:Scenario[];requires?:string};
export type GameState = {
  position:Point;health:number;maxHealth:number;mana:number;turn:number;
  enemies:Enemy[];items:Item[];inventory:Record<Item["kind"],number>;
  status:"playing"|"won"|"lost";blockedCharges:number;
};
export type ActionEvent = {kind:string;message:string;state:GameState;line?:number};
export type GameRun = {initial:GameState;events:ActionEvent[];state:GameState;error?:string};
