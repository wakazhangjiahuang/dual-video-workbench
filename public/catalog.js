'use strict';
(function(root){
const D=root.RecipeData, T=root.RecipeTaxonomy, AN=root.RecipeAnalysis;
const map={effects:'光效与强调',typography:'文字与字幕','ui-entrance':'界面与布局',interaction:'数据与交互',camera:'运镜与空间',transition:'转场与节奏',rhythm:'转场与节奏',transitions:'转场与节奏',sound:'声音',opener:'片头与品牌',opening:'片头与品牌','opening-brand':'片头与品牌',outro:'片尾',data:'数据与交互','light-emphasis':'光效与强调'};
const motionGrouping={Runway:'画面与布局',Grid:'画面与布局',Frames:'画面与布局',Ticker:'文字与字幕',Sweep:'转场与节奏',Pulse:'转场与节奏',Shuffle:'转场与节奏',Spotlight:'光效与强调',Bloom:'光效与强调'};
const motionZh={Runway:'画卡轮播',Sweep:'扫入',Orbit:'轨道环绕',Shuffle:'画卡接力',Ferris:'弧形轮播',Pulse:'淡入切换',Grid:'网格',Frames:'画墙',Ticker:'滚动带',Deck:'叠放卡组'};
const motionNote={Runway:'画卡沿直线依次进入，支持方向、间距、速度与停留。',Sweep:'相邻图片依次推进，可调方向及停留。',Orbit:'沿轨道运动，模拟由远至近的画卡变化。',Shuffle:'叠放的画卡先后交接。',Grid:'按网格组织图片，可调整间距与节奏。',Ticker:'一条或多条滚动带。'};
const base='https://vincentwei1021.github.io/video-shotcraft/';
const favorite=['s:blur-slide','m:carousel','s:assemble-then-type-flyin','m:wipe-r01','s:before-after-slider-scrub','m:orbit-02','s:beat-step-list-theme-cycle','m:stack-01','s:aurora-bloom-bg-flip','m:grid-01','m:arc-01','m:deck-01'];
function category(s){return map[s]||'视觉表现'}
const shot=D.shot.map(c=>({
 id:'s:'+c.name,origin:'shot',kind:'module',title:D.shotZh[c.name]||c.name,key:c.name,category:category(c.category),upstreamCategory:c.category,
 desc:c.summary||c.use||'',use:c.use,duration:c.duration,energy:c.energy,tags:c.tags||[],
 version:D.versions.shot,example:base,
 executable:c.name==='blur-slide',
 originalSource:c.sourceUrl?new URL(c.sourceUrl,base).href:base,
 styles:c.styles.map(s=>{
  const good=s.media?.startsWith('./media/');
  const key=s.key, safeKey=/^[a-zA-Z0-9_-]+$/.test(key);
  return {key,label:D.styleZh[key]||key,desc:s.description,video:good?new URL(s.media,base).href:'',poster:safeKey?base+'media/poster/'+key+'.jpg':'',local:!!D.media['shot:'+key+'.mp4']};
 })
}));
const motion=D.motion.map(t=>({
 id:'m:'+t.meta.id,origin:'motion',kind:'module',title:[motionZh[t.meta.group],t.meta.name].filter(Boolean).join(' · '),key:t.meta.id,
 category:motionGrouping[t.meta.group]||'运镜与空间',family:t.meta.catalog3d?t.meta.group+' 3D':t.meta.group,
 executable:t.flat,version:D.versions.motion,
 desc:motionNote[t.meta.group]||t.meta.name+' · Motion Studio '+(t.flat?'2D 预设':'空间预设'),
 duration:'默认试听 4 秒',hasMovie:!!D.media['motion:'+t.meta.id+'.mp4'],previewFlat:!t.flat,
 params:t.controls
}));
const samples=[
 {id:'v:source',origin:'own',kind:'full',title:'插画作品循环展示',key:'source',category:'完整参考',desc:'原始参考视频。多张作品轮换，结尾回到首幅。',duration:12.399878,poster:'own:source.jpg',media:'own:source.mp4',ratio:'3:4',version:'1'},
 {id:'v:edit',origin:'own',kind:'full',title:'童趣插画画册',key:'edit',category:'完整参考',desc:'已有重剪稿。统一底色、给画稿留出停留时间。',duration:12,poster:'own:edit.jpg',media:'own:edit.mp4',ratio:'9:16',version:'1'},
 {id:'f:open',origin:'own',kind:'segment',title:'首幅画稿入场',key:'open',category:'片头',desc:'以首张角色画稿建立画面基调。',start:0,end:1.33,videoId:'v:source',poster:'own:open.jpg',refs:[],version:'1'},
 {id:'f:roll',origin:'own',kind:'segment',title:'作品接力轮播',key:'roll',category:'中间动态',desc:'观察作品切换与画卡移动，可尝试关联的轮播预设。',start:1.33,end:6.4,videoId:'v:source',poster:'own:middle.jpg',refs:['m:carousel','m:wipe-r01'],version:'1'},
 {id:'f:loop',origin:'own',kind:'segment',title:'循环收束',key:'loop',category:'片尾',desc:'尾段回到首幅画稿。',start:11.03,end:12.399878,videoId:'v:source',poster:'own:return.jpg',refs:[],version:'1'}
];
const order=new Map(favorite.map((id,i)=>[id,i]));
const audioRows=[
 ['A01','相机快门','sfx','https://assets.mixkit.co/active_storage/sfx/1133/1133-preview.mp3','click-camera.mp3'],
 ['A02','空气吸入过渡','trans','https://assets.mixkit.co/active_storage/sfx/2608/2608-preview.mp3','transition-soft.mp3'],
 ['A03','快速转场划过','trans','https://assets.mixkit.co/active_storage/sfx/3115/3115-preview.mp3','transition-snap.mp3'],
 ['A04','短促扫过','trans','https://assets.mixkit.co/active_storage/sfx/166/166-preview.mp3','swoosh-quick.mp3'],
 ['A05','快速呼啸','trans','https://assets.mixkit.co/active_storage/sfx/1490/1490-preview.mp3','whoosh-fast.mp3'],
 ['A06','电影低频冲击','trans','https://assets.mixkit.co/active_storage/sfx/1143/1143-preview.mp3','impact-cine.mp3'],
 ['A07','Cat Walk · Arulo','bgm','https://assets.mixkit.co/music/371/371.mp3','cat-walk.mp3'],
 ['A08','G Eazy NBA type · Arulo','bgm','https://assets.mixkit.co/music/403/403.mp3','g-eazy-nba-type.mp3'],
 ['A09','House Vibez · Lily J','bgm','https://assets.mixkit.co/music/745/745.mp3','house-vibez.mp3'],
 ['A10','Tonight · Michael Ramir C.','bgm','https://assets.mixkit.co/music/841/841.mp3','tonight-hiphop.mp3']
];
const originalAudio='https://github.com/Vincentwei1021/video-shotcraft/blob/main/';
const audios=audioRows.map(([number,title,sub,audio,key])=>({
 id:'a:'+number,number,origin:'shot',kind:'audio',key,title,audio,category:'声音',tax:'sound.'+sub,version:D.versions.shot,
 desc:sub==='bgm'?'Shotcraft BGM 备选曲目。可试听、复制素材引用。':'Shotcraft 模板历史音效。可试听、复制素材引用。',
 originalSource:originalAudio+(sub==='bgm'?'assets/audio/ATTRIBUTION.md':'template/public/audio/ATTRIBUTION.md')
}));
const cards=[...motion,...shot,...audios,...(D.noSamples?[]:samples)].sort((a,b)=>(order.get(a.id)??1000)-(order.get(b.id)??1000));
const sourceNames={motion:'Motion Studio',shot:'Video Shotcraft',own:'自有资源'};
const kinds={module:'模块与预设',full:'完整视频',segment:'分段参考',audio:'独立音频'};
const defaultCats=[...new Set([...Object.values(map),'画面与布局','完整参考','片头','中间动态','片尾','视觉表现'])];
for(const c of cards){c.tax=T.leaf(c);c.secondaryTax=T.secondary(c);c.taxLabel=T.path(c.tax);}
const lookup=new Map(cards.map(c=>[c.id,c]));
const styleOf=(item,key)=>item.styles?.find(s=>s.key===key)||item.styles?.[0];
function makeClip(item,styleKey){
 if(!item?.executable)throw Error('请选有可编辑状态的资源。');
 if(item.snapshot){const draft=structuredClone(item.snapshot);draft.key=item.id;draft.version=item.version+' · '+draft.version;return draft;}
 const selected=styleOf(item,styleKey);
 if(item.origin==='motion'){
  return {engine:'motion',key:item.id,title:item.title,template:item.key,version:item.version,duration:4,params:root.MotionUpstream.defaultsFor(item.key),assets:[],text:'',subtitle:'',fit:'contain',background:'#edf1fc',ink:'#172a52'};
 }
 return {engine:'shot',key:item.id,title:item.title,template:selected?.key||item.key,version:item.version+' · 2D 改编',duration:4,params:{start:10,gap:4,rise:20,blur:18,span:22,subStart:34,subGap:2.4},assets:[],text:'把想法 / 变成 / 作品',subtitle:'画面与文字 / 错峰入场',fit:'contain',background:'#f3ede1',ink:'#2c2731'};
}
function recipe(item,style,phase){
 const prefix='【'+item.title+'】\n来源：'+sourceNames[item.origin]+' · '+(item.sourceTitle||item.key||item.number)+'\n版本：'+item.version;
 if(item.fields)return [prefix,'编号：'+item.number,'资源分类：'+T.path(T.leaf(item)),AN.textFor(item.fields)].join('\n\n');
 if(item.kind==='audio')return [prefix,'音频：'+item.audio,'用途：'+item.desc,'来源与使用说明：'+item.originalSource].join('\n');
 if(item.snapshot)return projectText({name:item.title,ratio:item.ratio||'16:9',clips:[item.snapshot]},{});
 if(item.origin==='shot'){
  const st=styleOf(item,style);
  const original=D.recipes?.[item.key]||(item.key==='blur-slide'?D.blur:'');
  if(original)return [prefix,'所选样式：'+(st?.label||item.title),st?.desc,'',original.trim()].filter(x=>x!==undefined).join('\n');
  return [prefix,'样式：'+(st?.label||item.title),'执行：'+(st?.desc||item.desc),item.use?'适用：'+item.use:'',item.duration?'时长参考：'+item.duration:'',item.originalSource?'上游原配方：'+item.originalSource:''].filter(Boolean).join('\n');
 }
 if(item.origin==='motion'){
  const defaults=root.MotionUpstream.defaultsFor(item.key);
  return [prefix,'沿用此预设的 Motion Studio 运动规则与缓动。','输入：图片或视频，保持素材顺序。画幅、素材张数及最终时长由本次项目确定。','默认参数：'+JSON.stringify(defaults),'缓动：'+JSON.stringify(root.MotionUpstream.easingFor(item.key))].join('\n');
 }
 if(item.kind==='segment')return [prefix,'原片定位：'+item.start.toFixed(3)+'–'+item.end.toFixed(3)+' 秒。','观察：'+(item.desc||'待补充。'),'关联模板：'+(item.refs||[]).join('、'),'来源为成片观察，须按需求校正运动参数。'].join('\n');
 return prefix+'\n参考完整视频：'+item.desc;
}
function projectText(project,assets){
 const parts=['【'+project.name+'｜项目配方】','画幅：'+project.ratio+'。帧率：30 fps。按下列顺序制作。'];
 let frame=0;
 for(const [index,clip] of project.clips.entries()){
  const until=frame+Math.round(clip.duration*30);
  const files=clip.assets.length?clip.assets.map(id=>assets[id]?.name||'待绑定素材').join('、'):'使用演示素材，实际制作时替换图片或视频';
  parts.push('',(index+1)+'. '+clip.title+'（'+(frame/30).toFixed(2)+'–'+(until/30).toFixed(2)+' 秒，'+frame+'–'+until+' 帧，结束帧不含）','预设：'+clip.template+' · '+clip.version,'素材槽：'+files,'主标题：'+(clip.text||'空')+'｜副标题：'+(clip.subtitle||'空'),'适配：'+(clip.fit==='cover'?'填满并裁切':'完整显示')+'｜背景：'+clip.background+'｜文字：'+clip.ink,'当前参数：'+JSON.stringify(clip.params));
  frame=until;
 }
 return parts.join('\n');
}
root.DualCatalog={cards,lookup,ownSamples:samples,sourceNames,kinds,defaultCats,styleOf,makeClip,recipe,projectText,shotCount:shot.length,motionCount:motion.length};
})(globalThis);
