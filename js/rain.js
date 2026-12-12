// Animate original supplied rain streak artwork and ripple frames.
const rainTexture=new Image();rainTexture.src=assetURL('assets/rain/streaks.png');
const rippleFrames=[1,2,3].map(n=>{const im=new Image();im.src=assetURL(`assets/rain/ripple_0${n}.png`);return im});
const rainHash=n=>{const a=Math.sin(n*127.1+311.7)*43758.5453;return a-Math.floor(a)};
function drawForestRain(t){
 ctx.save();ctx.imageSmoothingEnabled=false;
 // Independent fast-moving streaks, snapped to the background pixel grid.
 const grid= Math.max(2,Math.round(W/550));
 for(let i=0;i<150;i++){
  const near=i>=100, speed=H*(near?1.25:.85)*(0.85+rainHash(i+500)*.3);
  const travel=H+80, phase=(t*speed+rainHash(i+100)*travel)%travel;
  const cycle=Math.floor((t*speed+rainHash(i+100)*travel)/travel);
  const x0=rainHash(i*31+cycle*197)*W;
  const y0=phase-40, x=((x0-y0*.23)%W+W)%W;
  const steps=near?5+Math.floor(rainHash(i+700)*3):3+Math.floor(rainHash(i+700)*2);
  ctx.fillStyle=near?'#d1eff0':'#a9d7e1';
  for(let j=0;j<steps;j++){
   ctx.globalAlpha=(near?.53:.29)*(0.4+0.6*(j+1)/steps);
   const xx=Math.round((x-Math.floor(j/2)*grid)/grid)*grid;
   const yy=Math.round(y0/grid)*grid+j*grid*2;
   ctx.fillRect(xx,yy,grid,grid*2);
  }
 }
 // Positions taken from supplied pond ripple overlay, away from the bridge.
 const pools=[[.031,.568],[.064,.518],[.145,.480],[.232,.639],[.405,.686],[.460,.615],[.759,.480],[.861,.521],[.943,.584]];
 pools.forEach(([x,y],i)=>{
 const phase=(t*(.65+rainHash(i+80)*.25)+rainHash(i+9))%1;
 if(phase>.72)return;
 const frame=rippleFrames[Math.min(2,Math.floor(phase/.72*3))];
 if(!frame.complete||!frame.naturalWidth)return;
 const w=W*(.025+rainHash(i+42)*.012),h=w*frame.naturalHeight/frame.naturalWidth;
 ctx.globalAlpha=.78*(phase>.52?(.72-phase)/.20:1);
 ctx.drawImage(frame,Math.round(x*W-w/2),Math.round(y*H-h/2),Math.round(w),Math.round(h));
 });ctx.restore();
}
