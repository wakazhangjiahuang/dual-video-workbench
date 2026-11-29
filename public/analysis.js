'use strict';
(function(root){
const rounded=(n,d=3)=>Number(n.toFixed(d));
function delta(a,b){
 let distance=0;
 for(let i=0;i<a.length;i+=4)for(let j=0;j<3;j++)distance+=Math.abs(a[i+j]-b[i+j]);
 return distance/(a.length/4*765);
}
function edges(p,w,h){
 let transitions=0, top=0,bottom=0,center=0,n=0;
 for(let y=0;y<h;y++)for(let x=1;x<w;x++){
  const i=(y*w+x)*4, j=i-4;
  if(Math.abs((p[i]+p[i+1]+p[i+2])-(p[j]+p[j+1]+p[j+2]))>117){
   transitions++;
   if(y<h*.34)top++;else if(y>h*.68)bottom++;else center++;
  }
  n++;
 }
 return {top,center,bottom,rate:transitions/n};
}
function shift(a,b,w,h){
 const cost=(dx,dy)=>{
  let n=0,d=0;
  for(let y=2;y<h-2;y+=2)for(let x=2;x<w-2;x+=2){
   const i=(y*w+x)*4,j=((y+dy)*w+x+dx)*4;
   d+=Math.abs(a[i]-b[j])+Math.abs(a[i+1]-b[j+1])+Math.abs(a[i+2]-b[j+2]);n+=765;
  }
  return d/n;
 };
 const still=cost(0,0);
 let best={x:0,y:0,d:still};
 for(const [x,y] of [[-2,0],[-1,0],[1,0],[2,0],[0,-2],[0,-1],[0,1],[0,2]]){
  const d=cost(x,y);if(d<best.d)best={x,y,d};
 }
 return still>.024&&best.d<still*.83?best:null;
}
function selectCuts(checks,step){
 const base=checks.map(x=>x.d).sort((a,b)=>a-b);
 if(base.length<2)return [];
 const gate=Math.max(.135,base[Math.floor(base.length*.6)]*1.62);
 const chosen=[];
 for(const x of [...checks].sort((a,b)=>b.d-a.d)){
  if(x.d<gate||chosen.length>=12)break;
  if(chosen.every(k=>Math.abs(k.t-x.t)>Math.max(.36,step*1.35)))chosen.push(x);
 }
 return chosen.sort((a,b)=>a.t-b.t);
}
function summarize(samples,meta){
 const w=meta.sampleWidth,h=meta.sampleHeight;
 const regions={top:0,center:0,bottom:0},checks=[],directions={},rates=[];
 for(const [i,f] of samples.entries()){
  const e=edges(f.rgba,w,h);rates.push(e.rate);
  for(const k of Object.keys(regions))regions[k]+=e[k];
  if(i){
   const prior=samples[i-1].rgba;
   const d=delta(prior,f.rgba);checks.push({t:f.t,d});
   if(d<.26){
    const p=shift(prior,f.rgba,w,h);
    if(p){const k=p.x<0?'左移':p.x>0?'右移':p.y<0?'上移':'下移';directions[k]=(directions[k]||0)+1;}
   }
  }
 }
 const edgeLabel={top:'上部',center:'中部',bottom:'下部'};
 const rough=Object.keys(regions).sort((a,b)=>regions[b]-regions[a])[0];
 const motion=Object.entries(directions).sort((a,b)=>b[1]-a[1])[0];
 const step=samples[1]?samples[1].t-samples[0].t:.25;
 const cuts=selectCuts(checks,step);
 const duration=rounded(meta.end-meta.start);
 const edgeRate=rates.reduce((a,b)=>a+b,0)/Math.max(1,rates.length);
 const shot=cuts.length?cuts.map(x=>rounded(x.t)+' 秒（帧差 '+rounded(x.d*100,1)+'%）').join('、'):'抽样未见明显突变';
 const uncertain=['压平的视频无法还原独立图层、字体原文件、真实运镜轨或缓动曲线。','本轮未做文字识别或语音转写。'];
 const description={
  visual: '观测画幅 '+(meta.ratio||'待确认')+'，源分辨率 '+(meta.width||'未知')+' × '+(meta.height||'未知')+'。边缘集中在画面'+edgeLabel[rough]+'，边缘比例约 '+rounded(edgeRate*100,1)+'%。主体、裁切与留白请人工核对。',
  shot:'候选变点：'+shot+'。用于核对硬切、快速转场或色彩突变，按原片确认具体镜头边界。',
  camera:motion?'在 '+motion[1]+' 个采样区间中检测到画面整体'+motion[0]+'的迹象。可能来自摄影机、素材位移或主体运动，需人工确认。':'没有一致的整体移动方向。需人工确认是固定镜头还是局部动效。',
  typography:'记录标题、字幕、数字、字的位置与入退场。'+(edgeRate>.065?'画面有一处高边缘密度区域，可优先检查'+edgeLabel[rough]+'。':'优先复看关键帧。')+'文字原句、字号与字体待人工核对。',
  animation:cuts.length?'变化大的区间可优先检查擦切、闪切或画卡动画。':'可从帧间连续性检查轻微入场、缓动、停留和循环。',
  sound:meta.audio||'音轨状态待确认。请手动复听旁白、背景音乐和音效触发点。',
  params:'起止 '+rounded(meta.start)+'–'+rounded(meta.end)+' 秒；选段 '+duration+' 秒；取样间隔约 '+rounded(step)+' 秒。帧率、实际关键帧、层级和混音参数待补。',
  evidence:'观察范围 '+rounded(meta.start)+'–'+rounded(meta.end)+' 秒；'+samples.length+' 帧图像取样；'+shot+'。',
  uncertain:uncertain.join(' ')
 };
 return {description,cuts:cuts.map(x=>({t:rounded(x.t),difference:rounded(x.d,4)})),count:samples.length};
}
const sections=[['visual','画面与构图'],['shot','镜头与剪辑'],['camera','运镜与空间'],['typography','字轨与字幕'],['animation','动效与动画'],['sound','音轨与音效'],['params','时间和制作参数'],['evidence','可观察证据'],['uncertain','推断与待确认'],['prompt','剪辑执行指令']];
function textFor(fields){
 return sections.filter(([k])=>String(fields[k]||'').trim()).map(([k,n])=>'【'+n+'】\n'+fields[k].trim()).join('\n\n');
}
root.RecipeAnalysis={summarize,sections,textFor};
})(globalThis);
