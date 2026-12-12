

// Recorded forest audio; beach retains prototype synthesis.
const updateAudio = (() => {

let ac=null, bus=null, active=new Map, soundOn=false;
const recordedCache=new Map();
function loadRecording(key){if(!recordedCache.has(key)){const url=typeof PREVIEW_AUDIO!=="undefined"?PREVIEW_AUDIO[key]:"assets/audio/"+key+".mp3";const pending=(async()=>{let bytes;if(url.startsWith("data:")){const raw=atob(url.split(",")[1]);bytes=Uint8Array.from(raw,c=>c.charCodeAt(0)).buffer}else{const response=await fetch(url);if(!response.ok)throw new Error("Audio unavailable: "+key);bytes=await response.arrayBuffer()}return ac.decodeAudioData(bytes)})();recordedCache.set(key,pending);pending.catch(()=>recordedCache.delete(key))}return recordedCache.get(key)}
function noiseBuffer(){let b=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate),d=b.getChannelData(0),last=0;for(let i=0;i<d.length;i++){last=(last+Math.random()*.08-.04)*.97;d[i]=last*3}return b}
function makeTrack(id,k){let gain=ac.createGain();gain.gain.value=0;gain.connect(bus);let rec={gain,source:null,timer:null};if(id.startsWith("0:")||id.startsWith("1:")||id.startsWith("2:")||id.startsWith("3:")){let key=id.startsWith("0:")?(k==="amb"?"forest_ambience":k):id.startsWith("1:")?(k==="amb"?"beach_ambience":"beach_"+k):id.startsWith("2:")?(k==="amb"?"garden_ambience":"garden_"+k.replace("garden_","")):(k==="amb"?"meadow_ambience":"meadow_"+k.replace("meadow_","")); loadRecording(key).then(buffer=>{if(active.get(id)!==rec||!soundOn)return;let n=ac.createBufferSource();n.buffer=buffer;n.loop=true;n.connect(gain);rec.source=n;n.start()}).catch(e=>{if(active.get(id)===rec){active.delete(id);gain.disconnect();tell("Could not load "+key+" audio.");console.error(e)}})}else if(['bird','seagull','owl','chime'].includes(k)){const play=()=>{if(!active.has(id)||!soundOn)return;let o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;let f=k==='owl'?420:k==='chime'?900:k==='seagull'?850:1550;f*=.85+Math.random()*.3;o.type='sine';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*(k==='chime'?1.02:1.5),t+.14);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.035);g.gain.exponentialRampToValueAtTime(.001,t+.45);o.connect(g);g.connect(gain);o.start(t);o.stop(t+.5);rec.timer=setTimeout(play,2000+Math.random()*3500)};rec.timer=setTimeout(play,100)}else{let n=ac.createBufferSource();n.buffer=noiseBuffer();n.loop=true;let f=ac.createBiquadFilter();f.type=k==='rain'?'highpass':'lowpass';f.frequency.value=k==='rain'?1600:k==='fire'?2300:id==='1:amb'?550:1000;n.connect(f);f.connect(gain);n.start();rec.source=n}return rec}
function updateAudio(){if(!ac||!soundOn)return;let desired=new Map;for(let k of ['amb',...data[current].items]){let n=k==='amb'?1:state().objects.filter(o=>o.k===k).length;if(n)desired.set(current+':'+k,{k,v:state().mute[k]?0:(state().vol[k]/100)*0.70*(k==='amb'?.55:.48)*(current===0?(forestSourceGain[k]??1):current===1?(beachSourceGain[k]??1):current===2?(gardenSourceGain[k]??1):(meadowSourceGain[k]??1))})}for(let [id,r] of active){if(!desired.has(id)){active.delete(id);clearTimeout(r.timer);r.gain.gain.setTargetAtTime(0,ac.currentTime,.15);if(r.source)try{r.source.stop(ac.currentTime+.8)}catch{}setTimeout(()=>r.gain.disconnect(),1000)}}for(let [id,d] of desired){if(!active.has(id))active.set(id,makeTrack(id,d.k));active.get(id).gain.gain.setTargetAtTime(d.v,ac.currentTime,.12)}bus.gain.setTargetAtTime(masterMute?0:master/100,ac.currentTime,.1)}
// Start audio from the first user gesture; respect explicit pause thereafter.
let starting=null, manuallyPaused=false;
async function enableSound(){
 if(soundOn && ac?.state==='running')return;
 if(starting)return starting;
 starting=(async()=>{try{
  if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();bus=ac.createGain();let comp=ac.createDynamicsCompressor();bus.connect(comp);comp.connect(ac.destination)}
  await ac.resume();if(ac.state!=='running')throw new Error('Audio context is '+ac.state);
  soundOn=true;$('audioToggle').textContent='Pause sound';updateAudio();
 }catch(e){soundOn=false;$('audioToggle').textContent='Enable sound';tell('Click Enable sound to start audio.');console.error(e)}finally{starting=null}})();
 return starting;
}
function firstGesture(e){if(!e.isTrusted||manuallyPaused||soundOn||e.target.closest?.('#audioToggle'))return;enableSound()}
document.addEventListener('pointerdown',firstGesture,true);
document.addEventListener('keydown',firstGesture,true);
$('audioToggle').onclick=async()=>{
 if(starting)await starting;
 if(!soundOn){manuallyPaused=false;await enableSound()}
 else{manuallyPaused=true;soundOn=false;for(let [id,r] of active){clearTimeout(r.timer);if(r.source)try{r.source.stop()}catch{}r.gain.disconnect()}active.clear();await ac.suspend();$('audioToggle').textContent='Enable sound'}
};

return updateAudio;
})();
