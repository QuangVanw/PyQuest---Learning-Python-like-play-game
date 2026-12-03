"use client";
import dynamic from "next/dynamic";
import {Editor,loader,type OnMount} from "@monaco-editor/react";
import type {editor,IDisposable} from "monaco-editor";
import {BookOpen,Check,CircleHelp,Expand,Flag,Heart,Minimize,Pause,Play,RotateCcw,Shield,SkipForward,Square,Terminal,Volume2,VolumeX,ZoomIn} from "lucide-react";
import {useCallback,useEffect,useRef,useState,type PointerEvent} from "react";
import {Button} from "../../../components/ui/button";
import {explainError,usePython} from "../../../hooks/use-python";
import type {Result} from "../../../types/quest";
import {initialState} from "../simulation/game";
import type {Mission} from "../simulation/types";
import {level} from "../progress";
import {missions} from "../missions/adventure";
import {heroReference} from "./hero-reference";
import {audioPreference,music,tone} from "./workspace-audio";

const Canvas=dynamic(()=>import("../scenes/adventure-canvas"),{ssr:false,loading:()=> <p>Đang tải bản đồ…</p>});
loader.config({paths:{vs:"/runtime/monaco"}});
const tabs=["Game","Code","Nhiệm vụ","Console"] as const;
const framespeed=365;
const assets="/game/assets/";

export function MissionPlayer({mission,code,save,dark,earned,points,onWin,onResetCode}:{
  mission:Mission;code:string;save:(code:string)=>void;dark:boolean;earned:boolean;points:number;onWin:()=>void;onResetCode:()=>void;
}) {
  const [result,setResult]=useState<Result>();
  const [scenarioIndex,setScenarioIndex]=useState(0);
  const [cursor,setCursor]=useState(0);
  const [playing,setPlaying]=useState(false);
  const [speed,setSpeed]=useState(1);
  const [canvasWidth,setCanvasWidth]=useState(60);
  const [cameraKey,setCameraKey]=useState(0);
  const [zoom,setZoom]=useState(1);
  const [tab,setTab]=useState<typeof tabs[number]>("Game");
  const [editorReady,setEditorReady]=useState(false);
  const [sound,setSound]=useState(audioPreference);
  const [audioReady,setAudioReady]=useState(false);
  const [expanded,setExpanded]=useState(false);
  const [source,setSource]=useState("");
  const [dialog,setDialog]=useState(0);
  const [fontSize,setFontSize]=useState(15);
  const [consoleOpen,setConsoleOpen]=useState(true);
  const [api,setApi]=useState(0);
  const [reportOpen,setReportOpen]=useState(true);
  const audio=useRef<AudioContext|null>(null);
  const shell=useRef<HTMLElement>(null);
  const split=useRef<HTMLDivElement>(null);
  const editorRef=useRef<editor.IStandaloneCodeEditor|null>(null);
  const decoration=useRef<editor.IEditorDecorationsCollection|null>(null);
  const tools=useRef<IDisposable[]>([]);
  const scenario=mission.scenarios[scenarioIndex];
  const run=result?.games?.[scenarioIndex];
  const events=run?.events;
  const current=events?.[cursor-1];
  const frame=current?.state??run?.initial??initialState(scenario);
  const interval=framespeed/speed;
  const isBoss=Boolean(scenario.enemies?.some(unit=>unit.kind==="ogre"));
  const boss=frame.enemies.find(unit=>unit.kind==="ogre");
  const goal=scenario.goal;
  const victory=Boolean(result?.games?.length===mission.scenarios.length&&result.games.every(game=>!game.error&&game.state.status==="won"));
  const fullyPlayed=Boolean(result&&cursor>=(events?.length??0));
  const next=missions[missions.findIndex(item=>item.id===mission.id)+1];
  const error=result?.error||run?.error;
  const [wonAtStart,setWonAtStart]=useState(earned);
  const python=usePython(value=>{
    setResult(value);setCursor(0);setScenarioIndex(0);setReportOpen(true);
    setPlaying(Boolean(value.games?.[0]?.events.length));
    if(value.games?.length===mission.scenarios.length&&value.games.every(game=>!game.error&&game.state.status==="won")) onWin();
  });
  const busy=python.status!=="idle";
  const failure=error?explainError(error)??error:run?.state.health===0?"Nhân vật đã hết HP.":run&&run.state.turn>=scenario.maxTurns?"Đã hết số lượt của kịch bản.":"Mã đã dừng trước khi đủ mục tiêu hoặc một kịch bản chưa đạt.";
  const selectedApi=heroReference[api];
  const chapters=[
    {name:isBoss?"Giám hộ rừng · Elara":"Người gác cổng · Elara",text:mission.story},
    {name:"Elara · Hướng dẫn",text:mission.hint},
  ];
  const quests=[
    ...(goal.exit?[{text:"Đến cổng ("+goal.exit.x+", "+goal.exit.y+")",done:frame.position.x===goal.exit.x&&frame.position.y===goal.exit.y}]:[]),
    ...(goal.collect?[{text:"Nhặt vật phẩm "+(frame.inventory.gem+frame.inventory.chest)+"/"+goal.collect,done:frame.inventory.gem+frame.inventory.chest>=goal.collect}]:[]),
    ...(goal.defeat?[{text:"Hạ đối thủ "+frame.enemies.filter(unit=>unit.health===0).length+"/"+frame.enemies.length,done:frame.enemies.every(unit=>unit.health===0)}]:[]),
    ...(goal.blockCharge?[{text:"Chặn ít nhất một cú nện",done:frame.blockedCharges>0}]:[]),
    {text:"Về đích với HP còn lại",done:frame.status==="won"&&frame.health>0},
  ];

  useEffect(()=>{
    if(!playing||!events||cursor>=events.length)return;
    const timer=setTimeout(()=>setCursor(cursor+1),interval);
    return ()=>clearTimeout(timer);
  },[playing,events,cursor,interval]);
  useEffect(()=>{
    if(!sound||!audioReady||!audio.current)return;
    return music(audio.current,isBoss?"boss":mission.theme);
  },[audioReady,isBoss,mission.theme,sound]);
  useEffect(()=>{
    const context=audio.current;
    if(!sound||!current||!context)return;
    const pitch=current.state.status==="won"?784:current.kind==="collect"?660:current.kind==="blocked"?140:current.kind==="attack"?220:current.kind==="defend"?273:340;
    tone(context,pitch,.18,.055);
    if(current.state.status==="won")tone(context,523,.56,.035);
  },[current,sound]);
  useEffect(()=>()=>{tools.current.forEach(item=>item.dispose());void audio.current?.close();},[]);
  useEffect(()=>{
    const instance=editorRef.current, collection=decoration.current;
    if(!instance||!collection||!editorReady)return;
    const matches=source===code;
    const parsed=error?.match(/File "<nhiem-vu>", line (\d+)/g)?.at(-1)?.match(/\d+$/)?.[0];
    const errorLine=parsed?Number(parsed):0;
    const line=matches?(errorLine||current?.line):undefined;
    if(!line||line>(instance.getModel()?.getLineCount()??0)){collection.clear();return;}
    collection.set([{range:{startLineNumber:line,startColumn:1,endLineNumber:line,endColumn:1},options:{isWholeLine:true,className:errorLine?"game-editor-error":"game-editor-line"}}]);
    instance.revealLineInCenterIfOutsideViewport(line);
  },[code,current?.line,editorReady,error,source]);
  const unlockAudio=useCallback(async()=>{
    if(!sound||audio.current?.state==="running")return;
    try {audio.current??=new AudioContext();await audio.current.resume();setAudioReady(true);} catch {setAudioReady(false);}
  },[sound]);
  const reset=useCallback((clearResult=false)=>{
    setPlaying(false);setCursor(0);
    if(clearResult){setResult(undefined);setScenarioIndex(0);}
  },[]);
  const start=useCallback(()=>{
    if(busy)return;
    void unlockAudio();
    setWonAtStart(earned);
    reset(true);setSource(code);setTab("Game");setDialog(2);setConsoleOpen(true);setReportOpen(true);
    python.run(code,"",undefined,false,mission.scenarios);
  },[busy,code,earned,mission.scenarios,python,reset,unlockAudio]);
  const toggleGuide=useCallback(()=>setDialog(0),[]);
  useEffect(()=>{
    const handle=(event:KeyboardEvent)=>{
      if((event.ctrlKey||event.metaKey)&&event.key==="Enter"){event.preventDefault();start();}
      if(event.key==="Escape"){setExpanded(false);setDialog(2);}
    };
    const fullscreenChanged=()=>{if(!document.fullscreenElement)setExpanded(false);};
    document.addEventListener("fullscreenchange",fullscreenChanged);
    window.addEventListener("keydown",handle);
    return ()=>{window.removeEventListener("keydown",handle);document.removeEventListener("fullscreenchange",fullscreenChanged);};
  },[start]);

  const mountEditor:OnMount=(instance,monaco)=>{
    editorRef.current=instance;
    decoration.current=instance.createDecorationsCollection();
    const model=instance.getModel();
    tools.current.forEach(item=>item.dispose());
    tools.current=[
      monaco.languages.registerCompletionItemProvider("python",{
        triggerCharacters:["."],
        provideCompletionItems(currentModel,position) {
          const before=currentModel.getLineContent(position.lineNumber).slice(0,position.column-1);
          const prefix=before.match(/\bhero\.([a-z_]*)$/i)?.[1];
          if(model!==currentModel||prefix===undefined)return {suggestions:[]};
          const range={startLineNumber:position.lineNumber,endLineNumber:position.lineNumber,startColumn:position.column-prefix.length,endColumn:position.column};
          return {suggestions:heroReference.map(([signature,description])=>({
            label:signature,kind:monaco.languages.CompletionItemKind.Method,insertText:signature,detail:description,range,
          }))};
        },
      }),
      monaco.languages.registerHoverProvider("python",{
        provideHover(currentModel,position) {
          if(currentModel!==model)return;
          const word=currentModel.getWordAtPosition(position)?.word;
          const entry=heroReference.find(([signature])=>signature.split("(")[0]===word);
          if(entry)return {contents:[{value:"`hero."+entry[0]+"`"},{value:entry[1]}]};
        },
      }),
    ];
    instance.addCommand(monaco.KeyMod.CtrlCmd|monaco.KeyCode.Enter,()=>window.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",ctrlKey:true})));
    setEditorReady(true);
  };
  async function toggleSound() {
    try {
      if(sound){setSound(false);setAudioReady(false);await audio.current?.suspend();localStorage.setItem("pyquest:game-sound","off");return;}
      audio.current??=new AudioContext();
      await audio.current.resume();setSound(true);setAudioReady(true);localStorage.setItem("pyquest:game-sound","on");
    } catch {setAudioReady(false);}
  }
  async function fullscreen() {
    if(document.fullscreenElement===shell.current){await document.exitFullscreen();setExpanded(false);return;}
    if(expanded){setExpanded(false);return;}
    setExpanded(true);
    try {await shell.current?.requestFullscreen?.();} catch { /* Expanded layout also works without the Fullscreen API. */ }
  }
  function drag(event:PointerEvent<HTMLButtonElement>) {
    const bounds=split.current?.getBoundingClientRect();
    if(!bounds)return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setCanvasWidth(Math.max(40,Math.min(72,100*(event.clientX-bounds.left)/bounds.width)));
  }
  const stars=run?Math.max(1,3-Number(run.state.health<run.initial.health)-Number(run.state.turn>scenario.maxTurns/2)):0;
  return <section ref={shell} className={expanded?"adventure expanded":"adventure"} onPointerDown={()=>void unlockAudio()}>
    <header className="rpg-hud">
      <div className="rpg-identity"><span className="rpg-portrait" aria-hidden="true"/><div><strong>Lữ khách Python</strong><small>Cấp {level(points)} · {points} XP</small><progress aria-label="Tiến độ XP" value={points%250} max={250}/></div></div>
      <div className="rpg-vitals"><label><Heart size={15}/> HP {frame.health}/{frame.maxHealth}<span className="rpg-gauge hp"><i style={{width:100*frame.health/frame.maxHealth+"%"}}/></span></label><label>Mana {frame.mana}/{scenario.mana}<span className="rpg-gauge mana"><i style={{width:100*frame.mana/Math.max(1,scenario.mana)+"%"}}/></span></label></div>
      <div className="rpg-inventory" aria-label="Túi đồ">{(["gem","chest","potion"] as const).map((item,index)=><span key={item} title={["Pha lê","Rương","Bình máu"][index]}><i style={{backgroundImage:"url("+assets+"items/"+item+".svg)"}}/>{frame.inventory[item]}</span>)}</div>
      <div className="rpg-round"><strong>{scenario.maxTurns-frame.turn}</strong><small>Lượt còn lại</small></div>
    </header>
    <div className="rpg-toolbar" aria-label="Điều khiển game">
      <Button onClick={start} disabled={busy} title="Chạy Python (Ctrl/⌘ + Enter)"><Play size={16}/> Chạy Python</Button>
      <Button variant="ghost" onClick={python.stop} disabled={!busy} title="Dừng tiến trình Python"><Square size={16}/><span>Dừng Python</span></Button>
      <Button variant="ghost" disabled={!events?.length||cursor>=events.length} onClick={()=>setPlaying(!playing)} title={playing?"Tạm dừng phát lại":"Tiếp tục phát lại"}>{playing&&cursor<(events?.length??0)?<Pause size={16}/>:<Play size={16}/>}<span>{playing&&cursor<(events?.length??0)?"Tạm dừng":"Tiếp tục"}</span></Button>
      <Button variant="ghost" disabled={!events?.length||cursor>=events.length} onClick={()=>{setPlaying(false);setCursor(cursor+1);}} aria-label="Từng bước" title="Phát thêm một hành động"><SkipForward size={16}/><span>Từng bước</span></Button>
      <Button variant="ghost" disabled={!events?.length} onClick={()=>{setCursor(0);setPlaying(true);setReportOpen(false);}} aria-label="Phát lại" title="Phát lại kết quả vừa chạy"><RotateCcw size={16}/><span>Phát lại</span></Button>
      <Button variant="ghost" disabled={busy} onClick={()=>{reset();setReportOpen(false);}} aria-label="Đặt lại bản đồ" title="Về trạng thái đầu màn"><Flag size={16}/><span>Đặt lại bản đồ</span></Button>
      <label>Tốc độ <select value={speed} onChange={event=>setSpeed(Number(event.target.value))}>{[.5,1,2,4].map(rate=><option key={rate} value={rate}>{rate}×</option>)}</select></label>
      {mission.scenarios.length>1&&<label>Kịch bản <select value={scenarioIndex} disabled={busy} onChange={event=>{setScenarioIndex(Number(event.target.value));reset();setReportOpen(false);}}>{mission.scenarios.map((_,index)=><option key={index} value={index}>{index+1}</option>)}</select></label>}
      <div className="rpg-utility">
        <Button variant="ghost" onClick={()=>void toggleSound()} aria-label={sound?"Tắt âm thanh":"Bật âm thanh"} title={sound?"Tắt âm thanh":"Bật âm thanh"} aria-pressed={sound}>{sound?<Volume2 size={18}/>:<VolumeX size={18}/>}</Button>
        <Button variant="ghost" onClick={()=>setZoom(zoom===1?1.55:1)} aria-label="Đổi mức zoom camera" title="Đổi mức zoom camera"><ZoomIn size={18}/></Button>
        <Button variant="ghost" onClick={()=>{setZoom(1);setCameraKey(cameraKey+1);}} aria-label="Đặt lại camera" title="Đặt lại camera"><RotateCcw size={16}/></Button>
        <Button variant="ghost" onClick={()=>void fullscreen()} aria-label={expanded?"Thoát toàn màn hình":"Toàn màn hình"} title="Toàn màn hình (Escape để thoát)">{expanded?<Minimize size={18}/>:<Expand size={18}/>}</Button>
      </div>
    </div>
    <nav className="adventure-tabs" aria-label="Khu vực chơi">{tabs.map(value=><Button key={value} variant={tab===value?"default":"ghost"} aria-pressed={tab===value} onClick={()=>setTab(value)}>{value}</Button>)}</nav>
    <div ref={split} className="adventure-grid" style={{"--canvas-width":canvasWidth+"%"} as React.CSSProperties}>
      <section className="panel adventure-board" data-mobile-open={tab==="Game"}>
        <div className="rpg-panel-title"><h1>{mission.title}</h1><Button variant="ghost" onClick={toggleGuide} title="Xem lại lời hướng dẫn"><CircleHelp size={16}/> Hướng dẫn</Button></div>
        <div className="rpg-map-frame" data-boss={Boolean(boss)}>
          <Canvas scenario={scenario} theme={mission.theme} event={current} state={frame} interval={interval} cameraKey={cameraKey} zoom={zoom} onGuide={toggleGuide}/>
          {boss&&<div className="rpg-boss"><Shield size={17}/><div><strong>Forest Ogre</strong><small>{boss.windup?"Đang lấy đà":boss.health?"Canh giữ đấu trường":"Đã bị hạ"}</small><span className="rpg-gauge hp"><i style={{width:100*boss.health/boss.maxHealth+"%"}}/></span></div><span>{boss.health}/{boss.maxHealth}</span></div>}
          {dialog<chapters.length&&<aside className="rpg-dialog" aria-label="Hội thoại NPC"><span className="rpg-guide-portrait" aria-hidden="true"/><div><strong>{chapters[dialog].name}</strong><p>{chapters[dialog].text}</p></div><Button variant="secondary" onClick={()=>setDialog(dialog+1)}>{dialog===0?"Tiếp lời":"Bắt đầu"}</Button></aside>}
          {fullyPlayed&&result&&!busy&&reportOpen&&<aside className="rpg-report" aria-label={victory?"Kết quả chiến thắng":"Kết quả nhiệm vụ"}>
            <div><strong>{victory?"Hoàn thành nhiệm vụ":"Thử lại nhiệm vụ"}</strong><h3>{mission.title}</h3>
              {victory?<p>{stars}/3 sao · {wonAtStart?"XP đã nhận trước đó":"+"+mission.xp+" XP"} · {run?.state.turn} lượt</p>:<p>{failure.split("\n").at(-1)}</p>}
              <p>{victory?"Đạt "+mission.scenarios.length+"/"+mission.scenarios.length+" kịch bản. "+mission.skill:mission.hint}</p>{victory&&run&&run.state.inventory.gem+run.state.inventory.chest>0&&<p>Đã thu thập {run.state.inventory.gem+run.state.inventory.chest} vật phẩm mục tiêu.</p>}
            </div>
            <div className="tools">
              <Button variant="secondary" onClick={()=>{setReportOpen(false);reset();}}>Chơi lại</Button>
              {victory&&next&&<a className="button primary" href={"#"+next.id}>Nhiệm vụ tiếp theo</a>}
              <Button variant="ghost" onClick={()=>setReportOpen(false)}>Đóng kết quả</Button>
            </div>
          </aside>}
        </div>
        <div className="adventure-status"><span>Lượt {frame.turn}/{scenario.maxTurns}</span><span>{current?.message??"Chờ lệnh Python"}</span></div>
      </section>
      <button className="rpg-splitter" type="button" aria-label="Kéo để đổi chiều rộng bản đồ" title="Kéo hoặc dùng phím trái, phải để đổi chiều rộng" onPointerDown={drag} onPointerMove={event=>{if(event.buttons===1&&event.currentTarget.hasPointerCapture(event.pointerId))drag(event);}} onKeyDown={event=>{if(event.key==="ArrowLeft"||event.key==="ArrowRight"){event.preventDefault();setCanvasWidth(width=>Math.max(40,Math.min(72,width+(event.key==="ArrowLeft"?-2:2))));}}}/>
      <section className="panel adventure-editor" data-mobile-open={tab==="Code"}>
        <div className="rpg-panel-title"><strong>nhiem_vu.py</strong><label>Cỡ chữ <select aria-label="Cỡ chữ mã" value={fontSize} onChange={event=>setFontSize(Number(event.target.value))}>{[13,15,17,20].map(size=><option key={size}>{size}</option>)}</select></label></div>
        <div className="editor rpg-editor-area">
          {!editorReady&&<textarea className="code-fallback" aria-label="Mã nhiệm vụ" value={code} onChange={event=>save(event.target.value)} spellCheck={false}/>}
          <Editor height="100%" path={"pyquest-game/"+mission.id+".py"} language="python" theme={dark?"vs-dark":"light"} value={code} onChange={value=>save(value??"")} onMount={mountEditor} loading={null} options={{fontSize,minimap:{enabled:false},automaticLayout:true,scrollBeyondLastLine:false,tabSize:4,ariaLabel:"Trình soạn thảo nhiệm vụ"}}/>
        </div>
        <div className="rpg-editor-footer"><span>PYTHON 3 · Tự lưu</span><Button variant="ghost" disabled={busy} onClick={()=>{reset(true);onResetCode();}}>Khôi phục mã mẫu</Button></div>
      </section>
    </div>
    <div className="adventure-footer">
      <section className="panel world rpg-mission" data-mobile-open={tab==="Nhiệm vụ"}>
        <h2><Flag size={16}/> Nhiệm vụ</h2><p>{mission.story}</p><p>{mission.skill}</p>
        <ul className="rpg-quests">{quests.map(item=><li key={item.text} data-complete={item.done}><span>{item.done?<Check size={14}/>:"·"}</span>{item.text}</li>)}</ul>
        <details><summary><BookOpen size={14}/> Tra cứu Game API</summary><select aria-label="Lệnh Game API" value={api} onChange={event=>setApi(Number(event.target.value))}>{heroReference.map(([signature],index)=><option key={signature} value={index}>hero.{signature}</option>)}</select><p>{selectedApi[1]}</p><pre>{selectedApi[2]}</pre></details>
      </section>
      <section className="panel world rpg-console" data-mobile-open={tab==="Console"}>
        <div className="rpg-panel-title"><h2><Terminal size={16}/> Terminal và sự kiện</h2><Button variant="ghost" aria-expanded={consoleOpen} onClick={()=>setConsoleOpen(!consoleOpen)}>{consoleOpen?"Thu gọn":"Mở console"}</Button></div>
        <p role="status">{busy?"Đang thực thi Python…":victory?"Chiến thắng · "+(earned?"Đã ghi nhận "+mission.xp+" XP":mission.xp+" XP"):result?"Chưa đạt mục tiêu ở mọi kịch bản.":"Chưa chạy."}</p>
        {consoleOpen&&<>
          {result?.games?.map((game,index)=><p key={index}>Kịch bản {index+1} · {game.state.turn} lượt · {!game.error&&game.state.status==="won"?"Đạt":"Chưa đạt"}</p>)}
          {current&&<p data-testid="game-event">{current.message}</p>}
          {current?.line&&<pre>Dòng {current.line}: {source.split("\n")[current.line-1]}</pre>}
          {result?.output&&<pre>{result.output}</pre>}
          {error&&<><pre className="error">{error}</pre><p>{explainError(error)}</p></>}
        </>}
      </section>
      <section className="panel world rpg-api" data-mobile-open={tab==="Code"}>
        <h2><BookOpen size={16}/> Game API</h2>
        <label>Lệnh hero <select value={api} onChange={event=>setApi(Number(event.target.value))}>{heroReference.map(([signature],index)=><option key={signature} value={index}>hero.{signature}</option>)}</select></label>
        <p>{selectedApi[1]}</p><pre>{selectedApi[2]}</pre>
      </section>    </div>
  </section>;
}