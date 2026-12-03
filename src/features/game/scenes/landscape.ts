import type Phaser from "phaser";
import type {Mission,Scenario} from "../simulation/types";

export const TILE=32;
export const center=(n:number)=>n*TILE+TILE/2;
const colors={
  forest:["#284a3d","#345842","#507052","#9a875b","#73654b","#274778"],
  town:["#4b5140","#576047","#6c7050","#9a815f","#695449","#294b69"],
  cave:["#30364b","#454a60","#635775","#8a716f","#51465c","#2b4964"],
  castle:["#343945","#494b5f","#5c5871","#8a7676","#514959","#2a4563"],
};
const variations=[".","#","=","~","+"];
export function drawLandscape(scene:Phaser.Scene,scenario:Scenario,theme:Mission["theme"],arena:boolean) {
  const [grass,blade,light,path,edge,water]=colors[theme];
  const texture=scene.textures.createCanvas("ground",TILE*5,TILE);
  if (!texture) return;
  const c=texture.context;
  variations.forEach((tile,index)=>{
    const offset=index*TILE;
    c.fillStyle=tile==="~"?water:tile==="+"?edge:tile==="="?path:grass;
    c.fillRect(offset,0,TILE,TILE);
    if(tile==="+") {
      for(let y=0;y<TILE;y+=6) {
        c.fillStyle=path;c.fillRect(offset+1,y+1,30,4);
        c.fillStyle=edge;c.fillRect(offset+5+(y%8),y+2,3,1);
      }
    } else {
      for(let n=0;n<25;n++) {
        const x=(n*17+7)%29;
        const y=(n*13+index*7)%29;
        c.fillStyle=tile==="~"?"#3b648b":tile==="="?edge:n%5===0?light:blade;
        c.fillRect(offset+x,y,tile==="~"?4+n%4:n%3+1,tile==="~"?1:2);
      }
    }
  });
  texture.refresh();
  const data=scenario.map.map(row=>[...row].map(tile=>Math.max(0,variations.indexOf(tile))));
  const map=scene.make.tilemap({data,tileWidth:TILE,tileHeight:TILE});
  const tiles=map.addTilesetImage("ground","ground",TILE,TILE);
  if(tiles) map.createLayer(0,tiles,0,0);
  const details=scene.add.graphics().setDepth(1);
  scenario.map.forEach((row,y)=>[...row].forEach((tile,x)=>{
    const seed=x*37+y*53;
    const px=center(x),py=center(y);
    if(tile==="~"&&seed%3===0) {
      const ripple=scene.add.ellipse(px,py,14,2,0x83b8b4,.35);
      scene.tweens.add({targets:ripple,scaleX:1.5,alpha:.1,duration:1200+seed%500,repeat:-1,yoyo:true});
    }
    if(tile==="#") {
      const key=(theme==="forest"||theme==="town")&&seed%4!==0?"pine":"rock";
      const prop=scene.add.image(px+(seed%5)-2,py+7,key).setOrigin(.5,1).setDepth(py+2);
      prop.setScale(key==="pine"?(arena?1.35:1.55):.95);
      if(!arena&&theme==="forest"&&x>4&&x<12&&y===3&&seed%3===0) scene.add.image(px,py+5,"house").setOrigin(.5,1).setScale(1.4).setDepth(py+5);
    }
    if(tile==="."&&seed%4===0) {
      details.fillStyle(seed%3===0?0xd8c687:0x9ab47c,.85);
      details.fillRect(px-9,py+5,2,2);details.fillRect(px-5,py+2,2,2);
      details.fillStyle(0x314d3d);details.fillRect(px-8,py+7,1,3);
    }
    if(arena&&tile==="="&&x%4===0&&y%3===0) {
      const glow=scene.add.circle(px,py-4,13,0xf1a65c,.14).setDepth(2);
      scene.add.image(px,py,"torch").setDepth(py);
      scene.tweens.add({targets:glow,alpha:.33,scale:1.4,yoyo:true,repeat:-1,duration:520+x*20});
    }
  }));
  if(scenario.goal.exit) {
    const {x,y}=scenario.goal.exit;
    const aura=scene.add.ellipse(center(x),center(y)+5,29,14,0x77e5aa,.3);
    scene.tweens.add({targets:aura,alpha:.6,yoyo:true,repeat:-1,duration:1100});
    scene.add.image(center(x),center(y)-2,"gate").setScale(1.25).setDepth(center(y)+1);
  }
}