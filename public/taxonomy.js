'use strict';
(function(root){
const outline=[
 ['shot','镜头与叙事',[['opener','片头与品牌'],['establish','环境与主体建立'],['feature','主体与产品演示'],['broll','细节与补充镜头'],['ending','片尾与收束']]],
 ['picture','画面与构图',[['single','单图与全幅'],['cards','画卡、层叠与画册'],['grid','拼贴、网格与分屏'],['interface','界面排版与信息布局'],['mask','遮罩与画中画']]],
 ['type','字轨与字幕',[['headline','主副标题'],['card','字卡与标签'],['captions','口播字幕与逐词高亮'],['data','数字、图表与强调'],['kinetic','逐词、打字与动态排版']]],
 ['move','运镜与空间',[['push','推拉、变焦与对焦'],['pan','平移、跟随与巡航'],['orbit','轨道、环绕与旋转'],['depth','景深、视差与 3D']]],
 ['anim','元素动画',[['reveal','入场、揭示与组装'],['loop','循环、呼吸与波动'],['spring','弹性、翻转与错峰'],['interaction','交互反馈与数据推进']]],
 ['cut','转场与剪辑节奏',[['wipe','推移、擦除与翻页'],['dissolve','淡入淡出与叠化'],['match','匹配切、蒙太奇与快切'],['beat','卡点、停帧与变速']]],
 ['effect','后期特效',[['light','光效、发光与光影'],['color','色彩、氛围、纹理'],['warp','模糊、抖动与形变']]],
 ['sound','音轨与声音设计',[['voice','旁白与现场声'],['bgm','背景音乐'],['sfx','动作与界面音效'],['trans','转场动势与重音']]]
];
const motion={
 Runway:'picture.cards',Grid:'picture.grid',Frames:'picture.grid',Canvas:'picture.grid',Sweep:'cut.wipe',Pulse:'cut.dissolve',Shuffle:'picture.cards',
 Spotlight:'shot.feature',Bloom:'anim.reveal',Stickers:'anim.spring',Deck:'picture.cards',Orbit:'move.orbit',Spinner:'move.orbit',Ferris:'move.orbit',
 Drift:'move.pan',Parallax:'move.depth',Ticker:'type.kinetic',Box:'move.depth',Flip:'anim.spring','Helix & Spiral':'move.orbit',
 Dive:'move.push',Coverflow:'move.depth',Proximity:'move.depth',Bounce:'anim.spring',Isometric:'move.depth',Voyage:'move.pan',
 Revolve:'move.orbit','Interactive Cards':'anim.interaction'
};
const category={
 effects:'effect.light',interaction:'anim.interaction','ui-entrance':'anim.reveal',camera:'move.depth',rhythm:'cut.beat',data:'type.data',
 typography:'type.kinetic',transition:'cut.wipe',opening:'shot.opener',outro:'shot.ending'
};
const overrides=[
 [/caption|subtitle|word-highlight|karaoke|bilingual/,'type.captions'],[/blur-slide|typewriter|type-fly|text-roll|letter|character/,'type.kinetic'],
 [/title|headline|lower-third|credit-text/,'type.headline'],[/tag|label|badge|quote-card/,'type.card'],[/chart|counter|number|metric/,'type.data'],
 [/before-after|comparison|split-screen|autolayout|mosaic|grid|collage/,'picture.grid'],
 [/letterbox|mask-window|picture-in-picture|spotlight-window/,'picture.mask'],[/crash-zoom|dolly|rack-focus|focus-pull|push-in/,'move.push'],
 [/flyover|fly-over|pan-across|cursor-tour|feature-tour/,'move.pan'],[/orbit|turntable|rotation/,'move.orbit'],
 [/dissolve|crossfade|cross-fade/,'cut.dissolve'],[/match-cut|montage|jump-cut/,'cut.match'],
 [/grain|gradient|day-night|color-grade|duotone/,'effect.color'],[/shake|glitch|distort|motion-blur/,'effect.warp']
];
const facets=outline.flatMap(([key,title,children])=>children.map(([sub,name])=>[key+'.'+sub,{key,sub,title,name}]));
const entries=Object.fromEntries(facets);
function path(id){const x=entries[id];return x?x.title+' / '+x.name:''}
function normalize(id){return entries[id]?id:'picture.single'}
function classify(item){
 if(item.tax)return normalize(item.tax);
 if(item.kind==='full')return 'shot.establish';
 if(item.kind==='segment')return item.category==='片头'?'shot.opener':item.category==='片尾'?'shot.ending':'shot.feature';
 if(item.origin==='motion')return normalize(motion[(item.family||'').replace(/ 3D$/,'')]||'move.depth');
 if(item.origin==='shot'){
  const name=item.key||'';
  const found=overrides.find(([r])=>r.test(name));
  return normalize(found?.[1]||category[item.upstreamCategory]||'picture.interface');
 }
 return 'picture.single';
}
function secondary(item){
 const p=classify(item);
 const upstream=category[item.upstreamCategory];
 return [upstream,...(item.extraTax||[])].filter((x,i,a)=>x&&x!==p&&entries[x]&&a.indexOf(x)===i);
}
const granular={
 'shot.opener':[
  ['logo','标志与品牌揭示',/brand|logo|wordmark|ink/],['frame','主视觉首镜',/spotlight|hero|crane|photograph/],['statement','标题或关键概念起势',/title|text|letter|statement/],['data','数据场景开场',/dataviz|map|data/],['other','开场叙事与定调']],
 'shot.establish':[
  ['full','完整视频参考',/complete|^source$|^edit$|local-video/],['environment','环境和空间交代',/space|landscape|environment/],['other','主体建立与空间总览']],
 'shot.feature':[
  ['demo','产品操作与界面演示',/product|demo|showcase|ui[-_]/],['hero','主体聚焦与高光镜头',/spotlight|stories|hero|focus/],['other','正文展示与系列轮换']],
 'shot.broll':[['detail','细节特写与证据',/detail|macro|closeup|crop/],['other','补充说明与过渡镜头']],
 'shot.ending':[
  ['logo','品牌落版与标志锁定',/brand|logo|wordmark/],['cta','行动引导与最后一句',/cta|action|copy/],['loop','回到首帧与循环收束',/loop|repeat/],['dissolve','解构、消散或群像收束',/dissolve|strip-away|group-photo|outro/],['other','片尾收束']],
 'picture.single':[['full','单图铺满与封面构图',/cover|full|poster/],['other','单图画框与留白']],
 'picture.cards':[
  ['runway','直线画卡轮播',/^carousel/],['stack','层叠与洗牌',/^stack|card-stack|depth-echo/],['deck','卡组扇展与发牌',/deck|deal|fan/],['waterfall','纵向列表与瀑布墙',/waterfall|research|list-stack/],['other','卡片展示与画册构图']],
 'picture.grid':[
  ['comparison','前后对比与滑杆揭示',/before-after|comparison/],['gap','网格间距与拨盘布局',/autolayout|gap/],['parallel','分屏、并列与多镜同屏',/split|quad|parallel/],['wall','画墙、格阵与瓷砖墙',/grid|wall|mosaic|canvas-gallery/],['other','网格拼贴与画面重组']],
 'picture.interface':[['elements','模组、卡片与信息面板',/ui|panel|card|interface/],['network','关系图与资料流布局',/converge|map|hub/],['other','界面层次和信息组织']],
 'picture.mask':[['iris','孔径、擦拭与形状切口',/iris|wipe|circle/],['pip','画中画和局部窗口',/picture-in-picture|window/],['other','遮罩、边框与取景窗口']],
 'type.headline':[['underline','标题标注、划线与强调',/marker|underline/],['paper','纸底标题和出版版式',/paper|print/],['demote','主标题转标签',/demote/],['other','主副标题与版式']],
 'type.card':[['pill','胶囊、标签和切槽轮换',/pill|chip|tag|label|badge/],['quote','引语、署名与说明卡',/quote|credit|name/],['other','信息字卡与短句标签']],
 'type.captions':[['sync','逐词标亮和口播节拍',/word|karaoke|sync/],['other','逐句字幕、口播及双语']],
 'type.data':[['count','数字计数与仪表',/counter|gauge|numeric|countdown|readout/],['chart','图表、刻度和走势',/chart|chartline|timeline|dataviz/],['other','数值强调和数据字卡']],
 'type.kinetic':[
  ['blur','逐词模糊与滚动',/blur-slide|word-roll/],['typewriter','打字、听写与文档揭示',/typewriter|dictation/],['assembly','字符拼装与文字汇聚',/type-assembly|type-fly|type-entrance|letter|converge|brace/],
  ['relay','词语接力与动态排版',/word-relay|flying-words|gradient-word|outline-word|lead-word/],['ticker','横纵滚动带与字流',/ticker/],['other','文字入场、错峰及其他字形运动']],
 'move.push':[['impact','冲击变焦和弹停',/crash|punch/],['zoom','缓推、远离与深潜',/dolly|zoom|scale|dive/],['focus','对焦切换与景别推进',/focus/],['other','推拉、拉焦和景别变化']],
 'move.pan':[['tour','定点巡览与游历镜头',/tour|voyage|flyover|fly-over/],['drift','匀速平移与漂移',/drift|pan|parallax-0/],['tilt','高低机位与俯仰',/overhead|tilt|graze/],['other','摇移、追踪和空间扫视']],
 'move.orbit':[
  ['ferris','弧面、扇形和摩天轮',/^arc|^wheel|^fan/],['spinner','平面旋转和圈盘',/^spinner|^revolve/],['orbit3','三维环绕、转盘与轨道',/orbit-3d|orbit-spin|^ring-r/],
  ['spiral','螺旋、线圈和阶梯环绕',/^spiral|^coil/],['hinge','铰链摆动与翻转轨道',/^hinge/],['other','环绕与轨道运动']],
 'move.depth':[['3d','三维空间、盒体和等距布局',/3d|^box|^iso/],['parallax','视差、前后层与深度回声',/parallax|depth|echo/],['cover','前后叠放与空间透视',/coverflow|field|proximity/],['other','景深、空间与透视运动']],
 'anim.reveal':[
  ['assemble','结构装配与聚合入场',/assemble|materialize|converge|build|deal/],['list','列表、卡片和组件依次入场',/list|row-embed|card-progressive/],
  ['line','描边绘制、线条与路径入场',/draw|line|trace|bezier/],['grow','放大、绽开与形状展开',/bloom|wave|expand|radial/],['other','元素揭示与入场']],
 'anim.loop':[['breath','呼吸、波纹和循环漂浮',/breathe|pulse|wave|loop/],['other','循环动势']],
 'anim.spring':[['flip','翻转、折叠和回弹',/flip|gravity|bounce/],['peel','贴纸剥离、卷边与海报翻卷',/sticker|poster/],['offset','连锁动作与错峰节奏',/stagger|delay/],['other','弹性动作及逐项触发']],
 'anim.interaction':[
  ['input','光标、输入与协作动效',/cursor|type-and-filter|picker|dictation|filtered/],['select','选中、主题和状态切换',/select|segmented|theme|feedback/],
  ['wave','波形、流线和交互反馈',/waveform|wave|chip|glass/],['cards','交互卡片、排序与可点区域',/interactive-cards/],['other','数据推进及交互反馈']],
 'cut.wipe':[
  ['page','翻页与折叠过渡',/page-turn|card-flip|tumble/],['push','推拉和卡片位移过渡',/bottom-push|^wipe|travel/],
  ['track','线条、纹理和撕裂擦除',/line-carry|print|tear|streak/],['iris','形态过渡与圆孔切换',/circle|iris/],['other','推移、擦除与视觉过门']],
 'cut.dissolve':[['fade','透明度交叠与淡出',/flicker|crossfade|dissolve/],['light','光感渐变与溶解',/gradient|light/],['other','相邻画面柔性叠化']],
 'cut.match':[['smooth','隐切与匹配动作',/hidden|match/],['rapid','快切、并切与蒙太奇',/montage|trailer|white-flash|cut/],['other','候选镜头变化与连续性']],
 'cut.beat':[['speed','变速、冻结、节奏打断',/speed|freeze|interrupt|sakuga/],['sync','卡拍换序与节拍切点',/beat|rhythm|sync/],['other','剪辑节奏与停顿']],
 'effect.light':[['accent','光线、描边与高光追踪',/neon|glow|light|spotlight|flyline/],['scan','扫描线、全息与 HUD',/scan|hud/],['flash','闪光、发光与冲击强调',/flash|impact|flare/],['other','光影和视觉强调']],
 'effect.color':[['grade','调色、背景过渡与色相',/gradient|color|aurora|theme|shift/],['texture','印刷纹理和颗粒',/riso|grain|paper|print|texture/],['other','色彩与氛围处理']],
 'effect.warp':[['glitch','故障、抖动与失真',/glitch|shake|distort/],['blur','径向模糊与冲击变形',/blur|ripple|slam|warp/],['other','模糊、波纹与画面形变']],
 'sound.voice':[['speech','旁白、采访与口播',/voice|speech|dialogue/],['other','现场声、环境底噪与同期声']],
 'sound.bgm':[['beat','电子、嘻哈与节奏配乐',/house|hiphop|cat-walk|nba|vibez/],['other','氛围与其它背景配乐']],
 'sound.sfx':[['action','操作、按键与相机动作',/click|camera|keyboard/],['other','界面反馈与物件音效']],
 'sound.trans':[['impact','重音、低频冲击和落点',/impact|punch/],['whoosh','扫过、吸入和转场风声',/whoosh|transition|swoosh/],['other','动势与连接音效']]
};
const manual={
 'assemble-then-type-flyin':['anim.reveal','assemble','type.kinetic'],
 'aurora-bloom-bg-flip':['effect.color','grade','effect.light'],
 'before-after-slider-scrub':['picture.grid','comparison','anim.interaction'],
 'blur-slide':['type.kinetic','blur','anim.reveal'],
 'voice-waveform-live':['anim.interaction','wave','sound.voice'],
 'motion-blur':['effect.warp','blur'],
 'paper-title-card':['type.headline','paper'], 'title-demote-to-label':['type.headline','demote','type.card'],
 'marker-underline-title':['type.headline','underline'], 'icon-field-colorize':['shot.opener','other','effect.color'],
 'white-flash-logo-simplify-cut':['cut.match','rapid','shot.opener'], 'transition-hidden-cut':['cut.match','smooth'],
 'speed-ramp-freeze':['cut.beat','speed'], 'riso-print-hits':['effect.color','texture'], 'glitch-cycle':['effect.warp','glitch','type.kinetic'],
 'orbit-ring-title-open':['shot.opener','statement','move.orbit'], 'grain-dissolve':['shot.ending','dissolve','effect.color'],
 'bracket-roll':['type.kinetic','relay'], 'basic-3d-scene':['move.depth','3d'],
 'autolayout-gap-dial':['picture.grid','gap','anim.interaction']
};
for(const [id,defs] of Object.entries(granular)){
 const parent=entries[id];
 for(const [sub,label] of defs)entries[id+'.'+sub]={...parent,tertiary:sub,label,parent:id};
}
const baseClassify=classify,baseSecondary=secondary;
function primary(item){
 if(item.tax&&entries[item.tax])return entries[item.tax].parent||item.tax;
 const override=item.origin==='shot'?manual[item.key]:null;
 return override?override[0]:baseClassify(item);
}
function leaf(item){
 if(item.tax&&entries[item.tax]?.tertiary)return item.tax;
 const base=primary(item), defs=granular[base]||[['other','其他']];
 const override=item.origin==='shot'?manual[item.key]:null;
 const key=item.key||item.id||'';
 const chosen=override?.[1]||defs.find(([, ,test])=>test?.test(key))?.[0]||defs.at(-1)[0];
 return base+'.'+chosen;
}
function alt(item){
 const override=item.origin==='shot'?manual[item.key]:null;
 return [...new Set([...baseSecondary(item),...override?.slice(2)||[]])].filter(p=>p!==primary(item));
}
function hierarchy(){
 return outline.map(([key,name,subs])=>({id:key,name,children:subs.map(([sub,label])=>{
  const id=key+'.'+sub;
  return {id,name:label,children:(granular[id]||[]).map(([part,display])=>({id:id+'.'+part,name:display}))}
 })}));
}
function matches(item,tax){
 if(!tax)return true;
 return [leaf(item),...alt(item)].some(assigned=>assigned===tax||assigned.startsWith(tax+'.'));
}
function label(id){const e=entries[id];return e?[e.title,e.name,e.label].filter(Boolean).join(' / '):''}
root.RecipeTaxonomy={outline,entries,normalize,classify:primary,secondary:alt,path:label,leaf,matches,hierarchy};
})(globalThis);
