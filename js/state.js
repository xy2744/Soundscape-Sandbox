// Shared session state; no persistence across reloads.
const $=id=>document.getElementById(id), C=$('scene'), ctx=C.getContext('2d'), W=C.width,H=C.height;
const states=data.map((d,i)=>({objects:[],history:[],vol:Object.fromEntries(['amb',...d.items].map(k=>[k,i===0?forestMixDefaults[k]:i===1?beachMixDefaults[k]:i===2?gardenMixDefaults[k]:meadowMixDefaults[k]])),mute:{}}));let current=0,selectedType=null,selectedId=null,drag=null,master=70,masterMute=false,uid=0;const state=()=>states[current];
function snapshot(){state().history.push(state().objects.map(o=>({...o})));if(state().history.length>40)state().history.shift()}
