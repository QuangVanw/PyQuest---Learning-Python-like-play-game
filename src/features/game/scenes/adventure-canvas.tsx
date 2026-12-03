"use client";
import * as Phaser from "phaser";
import {useEffect,useRef} from "react";
import {initialState} from "../simulation/game";
import type {ActionEvent,GameState,Mission,Scenario} from "../simulation/types";
import {center,drawLandscape,TILE} from "./landscape";

type Props={scenario:Scenario;theme:Mission["theme"];event?:ActionEvent;state:GameState;interval:number;cameraKey:number;zoom:number;onGuide:()=>void};
const root="/game/assets/";
export default function AdventureCanvas({scenario,theme,event,state,interval,cameraKey,zoom,onGuide}:Props) {
  const host=useRef<HTMLDivElement>(null);
  const game=useRef<Phaser.Game|null>(null);
  const config=useRef({state,event,interval,onGuide,zoom});
  useEffect(()=>{config.current={state,event,interval,onGuide,zoom};game.current?.events.emit("frame");},[state,event,interval,onGuide,zoom]);
  useEffect(()=>{game.current?.events.emit("camera-reset");},[cameraKey]);
  useEffect(()=>{
    if(!host.current) return;
    let previous=initialState(scenario);
    const width=scenario.map[0].length*TILE,height=scenario.map.length*TILE;
    const arena=scenario.enemies?.some(enemy=>enemy.kind==="ogre")??false;
    const assets:Record<string,string>={
      hero:"characters/hero.svg",guide:"characters/guide.svg",pine:"terrain/pine.svg",rock:"terrain/rock.svg",
      house:"terrain/house.svg",gate:"terrain/gate.svg",torch:"terrain/torch.svg",
    };
    for(const item of scenario.items??[]) assets[item.kind]="items/"+item.kind+".svg";
    for(const enemy of scenario.enemies??[]) assets[enemy.kind]="characters/"+enemy.kind+".svg";
    const instance=new Phaser.Game({
      type:Phaser.CANVAS,parent:host.current,width,height,backgroundColor:"#101b23",pixelArt:true,
      scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},
      scene:{
        preload(this:Phaser.Scene) {for(const [key,path] of Object.entries(assets)) this.load.svg(key,root+path);},
        create(this:Phaser.Scene) {
          if (!this.textures.exists("hero")) return;
          drawLandscape(this,scenario,theme,arena);
          const atlas=this.textures.get("hero");
          for(let i=0;i<8;i++) atlas.add(i,0,i*32,0,32,32);
          for(let i=0;i<6;i+=2) this.anims.create({key:"walk"+i,frames:[{key:"hero",frame:i},{key:"hero",frame:i+1}],frameRate:10,repeat:-1});
          this.anims.create({key:"idle",frames:[{key:"hero",frame:0},{key:"hero",frame:1}],frameRate:2,repeat:-1});
          const guide=this.add.image(center(Math.min(2,scenario.start.x+1)),center(scenario.start.y+1),"guide").setScale(1.1).setDepth(center(scenario.start.y+1)+8);
          guide.setInteractive({useHandCursor:true}).on("pointerdown",()=>config.current.onGuide());
          const hero=this.add.sprite(center(previous.position.x),center(previous.position.y),"hero",0).setScale(1.05).play("idle");
          const shadow=this.add.ellipse(hero.x,hero.y+10,20,8,0x0b1723,.54).setDepth(2);
          const objects=new Map<string,Phaser.GameObjects.Image>();
          this.cameras.main.setBounds(0,0,width,height).startFollow(hero,true,.11,.11);
          const render=()=>{
            const {state:frame,event,interval,zoom}=config.current;
            const advanced=frame.turn>previous.turn;
            this.cameras.main.setZoom(zoom);
            const alive=new Set<string>();
            for(const object of [...frame.items,...frame.enemies.filter(unit=>unit.health>0)]) {
              alive.add(object.id);
              let sprite=objects.get(object.id);
              if(!sprite) {
                sprite=this.add.image(center(object.x),center(object.y),object.kind);
                objects.set(object.id,sprite);
              }
              sprite.setScale(object.kind==="ogre"?1.55:.95).setDepth(center(object.y)+7).setTint("windup" in object&&object.windup?0xffb270:0xffffff);
              if("windup" in object&&object.windup&&advanced) {
                this.tweens.killTweensOf(sprite);
                sprite.y=center(object.y);
                this.tweens.add({targets:sprite,y:sprite.y-5,yoyo:true,duration:Math.max(70,interval*.34)});
              }
            }
            for(const [id,sprite] of objects) if(!alive.has(id)){sprite.destroy();objects.delete(id);}
            if(frame.turn!==previous.turn||frame.position.x!==previous.position.x||frame.position.y!==previous.position.y) {
              this.tweens.killTweensOf(hero);this.tweens.killTweensOf(shadow);
              const hx=center(frame.position.x),hy=center(frame.position.y);
              if(advanced&&event?.kind==="move") {
                const horizontal=frame.position.x!==previous.position.x;
                const direction=horizontal?4:frame.position.y<previous.position.y?2:0;
                hero.setFlipX(horizontal&&frame.position.x<previous.position.x).play("walk"+direction,true);
                this.tweens.add({targets:hero,x:hx,y:hy,duration:interval*.78,onUpdate:()=>{shadow.setPosition(hero.x,hero.y+10);hero.setDepth(hero.y+9);},onComplete:()=>hero.stop().setFrame(direction)});
              } else {
                hero.stop().setFrame(frame.health===0?7:0).setPosition(hx,hy).setDepth(hy+9).setAngle(frame.health===0?-70:0);
                shadow.setPosition(hx,hy+10);
                if(!frame.turn)hero.clearTint().setFlipX(false).play("idle");
              }
            }
            if(advanced&&event) {
              const kind=event.kind;
              const acting=kind==="attack"||kind==="use_skill";
              const wounded=frame.health<previous.health;
              const tint=wounded?0xf58898:kind==="defend"?0x9ee9ff:kind==="collect"?0xffd889:0xaad9f1;
              if(kind!=="move"||wounded) {
                const ring=this.add.circle(hero.x,hero.y+4,9,tint,.14).setStrokeStyle(2,tint).setDepth(200);
                this.tweens.add({targets:ring,scale:2,alpha:0,duration:interval,onComplete:()=>ring.destroy()});
              }
              if(acting) {
                hero.setFrame(6);
                const slash=this.add.arc(hero.x+7,hero.y-3,14,225,345,false,kind==="use_skill"?0x87d7ff:0xffe2aa,.8).setDepth(200);
                this.tweens.add({targets:slash,alpha:0,scale:1.5,duration:interval,onComplete:()=>slash.destroy()});
              }
              for(const enemy of frame.enemies) {
                const hp=previous.enemies.find(unit=>unit.id===enemy.id)?.health??enemy.health;
                if(hp>enemy.health) floatNumber(this,center(enemy.x),center(enemy.y),hp-enemy.health,"#ffe7ad",interval);
              }
              if(wounded) {
                floatNumber(this,hero.x,hero.y,previous.health-frame.health,"#ff9caf",interval);
                hero.setTint(0xffadb8);
                this.time.delayedCall(Math.min(interval,140),()=>hero.clearTint());
              }
            }
            if(frame.status==="won"&&previous.status!=="won") {
              hero.setFrame(6);this.cameras.main.flash(320,88,185,151,false);
              for(let i=0;i<10;i++) {
                const spark=this.add.circle(hero.x,hero.y,2,0xffdf99).setDepth(230);
                this.tweens.add({targets:spark,x:hero.x+Math.cos(i)*30,y:hero.y+Math.sin(i)*30,alpha:0,duration:550,onComplete:()=>spark.destroy()});
              }
            }
            previous=frame;
          };
          const reset=()=>{this.cameras.main.resetFX().setZoom(1);this.scale.refresh();};
          this.game.events.on("frame",render);
          this.game.events.on("camera-reset",reset);
          this.events.once("shutdown",()=>{this.game.events.off("frame",render);this.game.events.off("camera-reset",reset);});
          if(host.current)host.current.dataset.loaded="true";
          hero.setDepth(hero.y+9);
          render();
        },
      },
    });
    game.current=instance;
    const target=host.current;
    const observer=new ResizeObserver(()=>instance.scale?.refresh());
    observer.observe(host.current);
    return ()=>{observer.disconnect();delete target.dataset.loaded;game.current=null;instance.destroy(true);};
  },[scenario,theme]);
  return <div ref={host} className="adventure-canvas" role="img" aria-label="Bản đồ nhiệm vụ 2D"/>;
}
function floatNumber(scene:Phaser.Scene,x:number,y:number,damage:number,color:string,interval:number) {
  const number=scene.add.text(x,y-10,"-"+damage,{fontFamily:"monospace",fontSize:"12px",fontStyle:"bold",color,stroke:"#182230",strokeThickness:3}).setOrigin(.5).setDepth(230);
  scene.tweens.add({targets:number,y:y-28,alpha:0,duration:Math.max(170,interval),onComplete:()=>number.destroy()});
}