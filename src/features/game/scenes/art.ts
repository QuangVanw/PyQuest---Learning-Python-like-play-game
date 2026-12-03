import type Phaser from "phaser";
import type {Mission} from "../simulation/types";

const tiles:Record<Mission["theme"],string[]> = {
  forest:["#183e31","#204a37","#28583b","#48704c","#83a054"],
  cave:["#282940","#333450","#443d60","#645578","#ad93be"],
  town:["#3e352d","#4f4336","#645240","#9b7754","#c7a273"],
  castle:["#282e50","#303757","#45496e","#64658d","#a9a3c7"],
};
const adventurer = [
  ".....444....","....45554...","....45554...","...4466644..",
  "....6116....","....6666.7..","..333233.7..","..32222377..",
  "..322223.7..","...2222.....","...8..8.....","..88..88....",
];
const monster = [
  "..8......8..","..88333388..","...344443...","..34444443..",
  "..34144143..","..34444443..",".3345665433.",".3445555443.",
  "..33333333..","...33..33...","...88..88...",
];
const chest = [
  "............","............","............","..22222222..",
  ".2333333332.",".2444444442.",".2222662222.",".2444664442.",
  ".2444444442.","..22222222..","............",
];
const crystal = [
  "......4.....",".....344....","....35544...","...3555544..",
  "....36644...",".....34.....","......3.....","............",
];
const heroPalette = ["","#120f2c","#287691","#4cbac4","#303057","#8c72eb","#f4c69a","#ecddaa","#181d38"];
const slimePalette = ["","#f8eb9a","#284837","#386c44","#74aa5c","#9ed46b","#282336","#fcdf8b","#423c33"];
const ogrePalette = ["","#ffdd74","#38213a","#844357","#be6950","#d98957","#331b35","#e8b270","#e0cfaa"];
const itemPalette = ["","#172831","#533543","#a86743","#daa761","#77e3ed","#ffffba"];
function sheet(scene:Phaser.Scene,key:string,shape:string[],palette:string[]) {
  const texture = scene.textures.createCanvas(key,24,12);
  if (!texture) return;
  for(let frame=0;frame<2;frame++) {
    shape.forEach((row,y)=>[...row].forEach((pixel,x)=>{
      if (pixel===".") return;
      texture.context.fillStyle=palette[Number(pixel)];
      texture.context.fillRect(frame*12+x,y+(frame&&y<10?1:0),1,1);
    }));
    texture.add(frame,0,frame*12,0,12,12);
  }
  texture.refresh();
}
export function buildTextures(scene:Phaser.Scene,theme:Mission["theme"]) {
  const texture = scene.textures.createCanvas("terrain",96,32);
  if (texture) {
    const [floor,variation,wall,edge,shine]=tiles[theme];
    const c=texture.context;
    for(let i=0;i<3;i++) {
      const x=i*32;
      c.fillStyle=i===2?wall:floor;
      c.fillRect(x,0,32,32);
      c.fillStyle=i===2?edge:variation;
      for(let j=0;j<14;j++) c.fillRect(x+((j*7+i*3)%29),((j*11+i*5)%29),j%3+1,2);
      if (i===2) {
        c.fillStyle=edge;c.fillRect(x,2,32,5);c.fillRect(x,16,32,2);
        c.fillStyle=shine;c.fillRect(x+3,2,23,1);
        c.fillStyle=floor;c.fillRect(x+12,8,2,9);c.fillRect(x+24,18,2,12);
      }
    }
    texture.refresh();
  }
  sheet(scene,"hero",adventurer,heroPalette);
  sheet(scene,"npc",adventurer,["","#312f40","#806446","#c0915f","#312d52","#a6a3d8","#e5ba97","#cfa463","#292335"]);
  sheet(scene,"slime",monster,slimePalette);
  sheet(scene,"ogre",monster,ogrePalette);
  sheet(scene,"chest",chest,itemPalette);
  sheet(scene,"gem",crystal,itemPalette);
  sheet(scene,"potion",crystal,["","#322343","#734e7c","#9b4cbe","#d57bdf","#edbaf1","#efead7"]);
  scene.anims.create({key:"walk",frames:[{key:"hero",frame:0},{key:"hero",frame:1}],frameRate:9,repeat:-1});
}