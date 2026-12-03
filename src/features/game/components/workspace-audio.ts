const melodies = {
  forest:[196,247,294,330,294,247,220,196],
  cave:[110,131,165,147,110,98,131,110],
  town:[220,277,330,277,247,294,330,392],
  castle:[147,175,196,220,196,175,131,147],
  boss:[98,117,98,131,87,104,87,123],
};
export type MusicTheme=keyof typeof melodies;
export function audioPreference() {
  try {return typeof window!=="undefined"&&localStorage.getItem("pyquest:game-sound")==="on";} catch {return false;}
}
export function tone(context:AudioContext,frequency:number,length:number,volume:number,type:OscillatorType="triangle") {
  if (context.state!=="running") return;
  const voice=context.createOscillator(),gain=context.createGain();
  const start=context.currentTime;
  voice.type=type;voice.frequency.value=frequency;
  gain.gain.setValueAtTime(.001,start);
  gain.gain.exponentialRampToValueAtTime(volume,start+.025);
  gain.gain.exponentialRampToValueAtTime(.001,start+length);
  voice.connect(gain).connect(context.destination);
  voice.onended=()=>{voice.disconnect();gain.disconnect();};
  voice.start(start);voice.stop(start+length+.015);
}
export function music(context:AudioContext,theme:MusicTheme) {
  let index=0;
  const melody=melodies[theme];
  const play=()=>{const note=melody[index++%melody.length];tone(context,note,.76,.026,"sine");tone(context,note/2,.92,.019,"sine");};
  play();
  const timer=setInterval(play,theme==="boss"?690:990);
  return ()=>clearInterval(timer);
}