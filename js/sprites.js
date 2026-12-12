// Load replaceable PNG assets into canvases so existing renderer and toolbar share the same sprite.
const sprites = {};
const spriteReady = Promise.all(Object.keys(defs).filter(k=>!data.slice(2).some(d=>d.items.includes(k))).map(k => new Promise((resolve,reject)=>{
  const img = new Image();
  img.onload = () => { const c = document.createElement("canvas"); c.width=img.naturalWidth; c.height=img.naturalHeight; c.getContext("2d").drawImage(img,0,0); sprites[k]=c; resolve(); };
  img.onerror = () => reject(new Error("Missing sprite: "+k));
  img.src = assetURL(spritePath(k));
})));
