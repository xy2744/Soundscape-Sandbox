// App navigation, shared refresh and initialization.
function tell(t){$('hint').textContent=t;clearTimeout(tell.timer);tell.timer=setTimeout(()=>{$('hint').textContent=''},2600)}
function changeScene(step){current=(current+step+data.length)%data.length;selectedType=selectedId=null;drag=null;render();updateAudio()};$('prev').onclick=()=>changeScene(-1);$('next').onclick=()=>changeScene(1);
function render(){let d=data[current];$('sceneName').textContent=d.name;$('sceneNumber').textContent=`0${current+1} / 0${data.length}`;$('sceneIcon').innerHTML=current===3?'<path d="M3 26h26M8 26V13M8 17l-4-4M8 20l5-5M19 26V7M19 13l-5-5M19 17l6-6M26 26V17"/>' :current===2?'<path d="M3 12h26L16 4 3 12ZM7 12v15M25 12v15M3 27h26M12 17h8v10"/>':current?'<path d="M2 8q7-7 14 0t14 0M2 16q7-7 14 0t14 0M2 24q7-7 14 0t14 0"/>':'<path d="M11 3 3 14h5l-7 9h20l-7-9h5L11 3ZM11 23v6M24 10l-5 8h3l-5 6h14l-5-6h3l-5-8ZM24 24v5"/>';renderObjects();updateSelection();renderMixer();changed()}
function changed(){if(current>=2)renderObjects();$('undo').disabled=!state().history.length;$('reset').disabled=!state().objects.length;renderMixer();updateAudio()}

spriteReady.then(()=>{render();requestAnimationFrame(loop)}).catch(error=>{console.error(error);tell(error.message)});
