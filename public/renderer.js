'use strict';
(function(root){
const fps=30;
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
const easeOut=n=>1-(1-clamp(n))**5;
function dimensions(ratio,resolution=540){
 const [x,y]=ratio.split(':').map(Number);
 const biggest=Math.max(x,y);
 return [Math.round(resolution*x/biggest/2)*2,Math.round(resolution*y/biggest/2)*2];
}
function drawImage(ctx,img,x,y,w,h,fit='cover'){
 const iw=img.videoWidth||img.naturalWidth||img.width;
 const ih=img.videoHeight||img.naturalHeight||img.height;
 if(!iw||!ih)return;
 if(img.readyState!==undefined&&img.readyState<2)return;
 const k=(fit==='contain'?Math.min:Math.max)(w/iw,h/ih);
 ctx.save();
 ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
 ctx.drawImage(img,x+(w-iw*k)/2,y+(h-ih*k)/2,iw*k,ih*k);ctx.restore();
}
function round(ctx,x,y,w,h,r){
 ctx.beginPath();
 if(ctx.roundRect)ctx.roundRect(x,y,w,h,Math.max(0,Math.min(r,w/2,h/2)));
 else ctx.rect(x,y,w,h);
 ctx.clip();
}
function motion(ctx,clip,time,w,h,images){
 const engine=root.MotionUpstream;
 const id=clip.template;
 const t=engine.templates[id];
 if(!t||!images.length)return;
 const v={...engine.defaultsFor(id),...clip.params};
 const aspect=t.meta.cardAspect==='canvas'?w/h:(clip.cardAspect||t.meta.cardAspect||.8);
 const ease=engine.resolveEasing(t.meta.defaultEasing);
 const scene={fps,width:w,height:h,duration:clip.duration,totalFrames:Math.max(1,Math.round(clip.duration*fps)),cardAspect:aspect,coverage:1,ease,easedPhase:p=>Math.floor(p)+ease(p-Math.floor(p))};
 const layerCount=Math.min(180,Math.max(1,Math.round(engine.layerCountFor(id,v,scene))));
 const size=340;
 const cw=aspect<=1?size*aspect:size;
 const ch=aspect<=1?size:size/aspect;
 const f=Math.round(time*fps);
 const layers=Array.from({length:layerCount},(_,i)=>{
  const p=t.transform(f,i,layerCount,v,scene);
  return {p,i};
 }).filter(({p})=>p&&p.alpha>.004&&p.scale>0&&Number.isFinite(p.x+p.y+p.rotation)).sort((a,b)=>a.p.depth-b.p.depth);
 for(const {p,i} of layers){
  const index=t.mediaIndex?t.mediaIndex(i,layerCount,v,scene):i;
  const img=images[((index%images.length)+images.length)%images.length];
  if(!img)continue;
  ctx.save();ctx.translate(w/2+p.x,h/2+p.y);ctx.rotate(p.rotation);
  ctx.transform(p.scale*(p.scaleX??1),p.skewY?Math.tan(p.skewY)*p.scale:0,p.skewX?Math.tan(p.skewX)*p.scale:0,p.scale*(p.scaleY??1),0,0);
  ctx.globalAlpha=clamp(p.alpha);
  if(p.clip){const q=p.clip;ctx.beginPath();ctx.rect((q.x0-.5)*cw,(q.y0-.5)*ch,(q.x1-q.x0)*cw,(q.y1-q.y0)*ch);ctx.clip();}
  round(ctx,-cw/2,-ch/2,cw,ch,Number(v.cornerRadius)||0);
  if(p.taper){const {edge,ratio}=p.taper;const sx=(edge==='top'||edge==='bottom')?ratio:1,sy=(edge==='left'||edge==='right')?ratio:1;ctx.transform(1,(sy-1)*ch/cw*.23,(sx-1)*cw/ch*.23,1,0,0);}
  drawImage(ctx,img,-cw/2,-ch/2,cw,ch,clip.fit||'contain');
  if(p.dim){ctx.fillStyle='rgba(0,0,0,'+clamp(p.dim)+')';ctx.fillRect(-cw/2,-ch/2,cw,ch);}
  ctx.restore();
 }
}
function words(str){
 const s=String(str||'').trim();
 if(!s)return [];
 return s.includes('/')?s.split('/').map(x=>x.trim()).filter(Boolean):(/\s/.test(s)?s.split(/\s+/):s.match(/.{1,4}/gu)||[]);
}
function reveal(ctx,clip,w,h,images,time){
 if(images[0])drawImage(ctx,images[0],w*.57,h*.17,w*.36,h*.66,clip.fit||'contain');
 const p=clip.params||{},starter=Number(p.start??10),gap=Number(p.gap??4),rise=Number(p.rise??20),blur=Number(p.blur??18),span=Number(p.span??22);
 const color=clip.ink||'#16213b';
 const row=(text,y,scale,start,step,dy,b,frames)=>{
  const list=words(text);
  if(!list.length)return;
  ctx.font='700 '+Math.round(w*scale)+'px "Noto Sans CJK SC","Microsoft YaHei",sans-serif';
  const rowWidth=w*.51,space=ctx.measureText(' ').width;
  let x=w*.075;
  for(const [i,t] of list.entries()){
   const n=ctx.measureText(t).width;
   if(x+n>rowWidth&&x>w*.075){x=w*.075;y+=Math.round(w*scale*1.23)}
   const progress=easeOut((time*fps-start-i*step)/frames);
   if(progress>0){
    ctx.save();ctx.globalAlpha=progress;ctx.filter='blur('+((1-progress)*b).toFixed(2)+'px)';ctx.fillStyle=color;ctx.fillText(t,x,y+dy*(1-progress));ctx.restore();
   }
   x+=n+space;
  }
 };
 row(clip.text,h*.40,.062,starter,gap,rise,blur,span);
 row(clip.subtitle,h*.62,.031,Number(p.subStart??34),Number(p.subGap??2.4),rise*.5,blur*.5,20);
}
function title(ctx,clip,w,h){
 const size=Math.round(w*.047);
 ctx.fillStyle=clip.ink||'#182034';
 ctx.textAlign='center';
 ctx.font='700 '+size+'px "Noto Sans CJK SC","Microsoft YaHei",sans-serif';
 if(clip.text)ctx.fillText(clip.text,w/2,h*.14,w*.87);
 ctx.font='500 '+Math.round(size*.48)+'px "Noto Sans CJK SC","Microsoft YaHei",sans-serif';
 if(clip.subtitle)ctx.fillText(clip.subtitle,w/2,h*.9,w*.87);
}
function paint(canvas,clip,time,images){
 const ctx=canvas.getContext('2d');
 const w=canvas.width,h=canvas.height;
 const vw=1080,vh=h/w*vw;
 ctx.save();ctx.scale(w/vw,h/vh);
 ctx.fillStyle=clip.background||'#f2f4f8';ctx.fillRect(0,0,vw,vh);
 if(clip.engine==='motion'){motion(ctx,clip,time,vw,vh,images);title(ctx,clip,vw,vh);}
 if(clip.engine==='shot')reveal(ctx,clip,vw,vh,images,time);
 ctx.restore();
}
root.RecipeRender={fps,dimensions,paint,words,drawImage};
})(globalThis);
