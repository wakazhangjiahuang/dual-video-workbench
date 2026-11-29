'use strict';
(() => {
const D=RecipeData, C=DualCatalog, R=RecipeRender, STORE=RecipeStore, T=RecipeTaxonomy, AN=RecipeAnalysis, H=RecipeHandoff;
const $=id=>document.getElementById(id);
const E=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
const join=(parent,...contents)=>{parent.append(...contents.filter(Boolean));return parent};
const B=(text,fn,cls)=>{const e=E('button',text,cls);e.type='button';e.onclick=fn;return e};
const A=(text,href,cls)=>{const e=E('a',text,cls);e.href=href;return e};
const row=(...items)=>join(E('div',undefined,'row'),...items);
const actions=(...items)=>join(E('div',undefined,'actions'),...items);
const small=text=>E('p',text,'small');
const chip=(text,cls='')=>E('span',text,'chip '+cls);
const panel=(...items)=>join(E('section',undefined,'panel'),...items);
const stack=(...items)=>join(E('div',undefined,'stack'),...items);
const sep=()=>E('hr',undefined,'divider');
const id=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
const enc=encodeURIComponent;
const url=(p,k)=>'#'+p+(k?'/'+enc(k):'');
const routes={library:'资源库',favorites:'我的收藏',projects:'我的项目',studio:'图文制作'};
const $screen=$('screen');
let state=STORE.initial(),page='library',key='',shown=18,filter={kind:'',origin:'',cat:'',tax:'',q:'',edit:false,hidden:false},selectedClip=0,stamp=0,cleanup=()=>{},saveQueue=Promise.resolve(),time=0,toastTimer=0,recording=false,storageOK=false,nativeReady=false,serverReady=false,stopInline=null;
const sessionFiles=new Map(),objects=new Map();
function allItems(){return [...C.cards,...state.custom]}
const get=k=>C.lookup.get(k)||state.custom.find(v=>v.id===k);
const cat=item=>state.overrides[item.id]||item.category;
const totalCats=()=>[...new Set([...C.defaultCats,...state.categories])];
const isHidden=item=>state.hidden.includes(item.id);
const activeProject=()=>state.projects.find(p=>p.id===key);
const fmt=seconds=>{
 if(!Number.isFinite(seconds))return '—';
 const cs=Math.max(0,Math.round(seconds*100));
 return String(Math.floor(cs/6000)).padStart(2,'0')+':'+String(Math.floor(cs/100)%60).padStart(2,'0')+'.'+String(cs%100).padStart(2,'0');
};
function toast(text){
 const box=$('status');box.textContent=text;box.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>box.hidden=true,4100);
}
function persist(){
 const snapshot=structuredClone(state);
 saveQueue=saveQueue.then(()=>STORE.save(snapshot)).then(ok=>{storageOK=ok;return ok}).catch(()=>false);
 return saveQueue;
}
function persistAndDraw(msg){draw();return persist().then(ok=>toast(ok?msg:msg+'。当前浏览器未保存，仅本次会话可用。'))}
function go(p,k){
 const next=url(p,k);
 if(location.hash===next)draw();else location.hash=next;
}
function field(label,control){
 if(!control.hasAttribute('aria-label'))control.setAttribute('aria-label',label);
 return join(E('label',undefined,'field'),E('span',label),control);
}
function input(type,value){const e=E('input');e.type=type;e.value=value??'';return e}
function select(options,value){
 const e=E('select');
 for(const option of options){
  const [val,label]=Array.isArray(option)?option:[option,option];
  const o=E('option',label);o.value=val;e.append(o);
 }
 e.value=value??'';return e;
}
function drop(label,choices,value,onchange){const p=select(choices,value);p.onchange=()=>onchange(p.value);return field(label,p);}
function number(label,value,min,max,step,onchange){
 const v=input('number',value);v.min=min;v.max=max;v.step=step;
 v.onchange=()=>{const n=v.value===''?value:Number(v.value);if(Number.isFinite(n)){const x=Math.max(min,Math.min(max,n));v.value=x;onchange(x)}};
 return field(label,v);
}
function textField(label,value,onchange,max=160){
 const v=input('text',value);v.maxLength=max;v.onchange=()=>onchange(v.value);
 return field(label,v);
}
function color(label,value,onchange){const v=input('color',value);v.oninput=()=>onchange(v.value);return field(label,v);}
function dialog(title,...nodes){
 $('dialog-content').replaceChildren(E('h2',title),...nodes);
 if(!$('dialog').open)$('dialog').showModal();
}
function close(){$('dialog').close()}
function ask(label,placeholder,fn){
 const form=E('form'),v=input('text','');v.required=true;v.maxLength=40;v.placeholder=placeholder;
 const ok=E('button','保存','primary');ok.type='submit';
 join(form,field(label,v),sep(),actions(B('取消',close),ok));
 form.onsubmit=async e=>{e.preventDefault();const name=v.value.trim();if(!name)return;try{await fn(name);close()}catch(err){toast(err.message)}};
 dialog(label,form);v.focus();
}
function copy(text,message='已复制配方'){
 if(navigator.clipboard?.writeText)navigator.clipboard.writeText(text).then(()=>toast(message),()=>showText(text));
 else showText(text);
}
function showText(text){
 const a=E('textarea');a.value=text;a.readOnly=true;
 a.setAttribute('aria-label','可复制的配方');
 dialog('复制配方卡',a,sep(),actions(B('保存 TXT',()=>saveFile('剪辑配方.txt',new Blob([text],{type:'text/plain;charset=utf-8'}))),B('关闭',close)));
 a.focus();a.select();
}
function saveFile(name,file){
 const a=E('a');a.download=name;const uri=URL.createObjectURL(file);a.href=uri;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(uri),4000);
}
function embedded(name){return D.media[name]||''}
function mediaObject(name){
 if(!name||!D.media[name])return '';
 if(objects.has(name))return objects.get(name);
 const data=embedded(name);
 if(!data.startsWith('data:'))return data;
 const raw=atob(data.slice(data.indexOf(',')+1)), bytes=Uint8Array.from(raw,c=>c.charCodeAt(0));
 const uri=URL.createObjectURL(new Blob([bytes],{type:data.slice(5,data.indexOf(';'))}));
 objects.set(name,uri);return uri;
}
async function assetURL(k){
 if(objects.has(k))return objects.get(k);
 let f=sessionFiles.get(k);
 if(!f)try{f=await STORE.assetRead(k)}catch{}
 if(!f)return '';
 const u=URL.createObjectURL(f);objects.set(k,u);return u;
}
async function rememberFile(file,kind){
 const k='asset:'+id();
 sessionFiles.set(k,file);
 let saved=true;
 try{await STORE.assetWrite(k,file)}catch{saved=false}
 state.assets[k]={name:file.name||'素材',kind,size:file.size};
 return {k,saved};
}
function head(title,description,stats){
 const group=join(E('div'),E('h1',title),description?E('p',description):null);
 return join(E('section',undefined,'hero'),group,stats);
}
function detailHead(title,desc,back,badges){
 return join(E('section',undefined,'detailTitle'),back?row(back):null,badges?row(...badges):null,E('h1',title),desc?E('p',desc):null);
}
function empty(title,desc,...extra){return join(E('section',undefined,'empty'),E('strong',title),small(desc),...extra);}
function libraryStatus(item){
 if(item.kind==='audio')return '音频试听';
 if(item.kind!=='module')return '视频参考';
 if(item.origin==='motion')return item.executable?'可在线编辑':nativeReady?'原生可编辑':'成品预览 · 需 3D 编辑器';
 if(item.executable)return '可在线编辑';
 return '成品预览与配方';
}
function editorURL(q=''){
 const onWeb=location.protocol==='http:'||location.protocol==='https:';
 return (onWeb?'':'http://127.0.0.1:8787')+'/editor/library'+q;
}
function launcherNotice(intent=null){
 const link=A('打开本机原生制作',editorURL(),'editorLaunch');
 dialog('打开 Motion Studio 原生制作',small('请用完整体验包的「启动工作台」启动服务，再从本机资源库进入。这里会保留分类浏览、预览、收藏与配方。'),actions(link,B('关闭',close)),intent?small('在本机资源库中点击同一资源的「制作」，即可把这次选择带入编辑器。'):null);
}
function enterMainEditor(e){
 if(nativeReady)return;
 if(location.protocol==='http:'||location.protocol==='https:'){
  e?.preventDefault?.();
  fetch('/api/health',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(info=>{
   if(info?.native){nativeReady=true;serverReady=true;location.assign(editorURL())}
   else launcherNotice();
  }).catch(()=>launcherNotice());
 }else{e?.preventDefault?.();launcherNotice()}
}

function navigateDraw(){
 if(recording){location.hash=url('studio',key);return}
 const [name,...rest]=location.hash.slice(1).split('/');
 const prev=page,prevKey=key;
 page=routes[name]||['card','split'].includes(name)?name:'library';key='';
 try{key=decodeURIComponent(rest.join('/'))}catch{}
 if(page==='studio'&&(prev!=='studio'||prevKey!==key)){selectedClip=0;time=0}
 draw();if(page!==prev||key!==prevKey)window.scrollTo(0,0);
}
function draw(){
 stopPreview();cleanup();cleanup=()=>{};const token=++stamp;
 const nav=$('nav');nav.replaceChildren();
 for(const [p,label] of Object.entries(routes)){
  const a=A(label,url(p,p==='studio'&&state.projects[0]?.id?state.projects[0].id:null));
  if(p==='studio'&&nativeReady){a.href=editorURL();a.onclick=enterMainEditor;a.dataset.editor='native';}
  if(page===p||(p==='library'&&['card','split'].includes(page)))a.setAttribute('aria-current','page');
  nav.append(a);
 }
 $screen.replaceChildren();
 if(page==='library')return renderLibrary();
 if(page==='favorites')return renderFavorites();
 if(page==='projects')return renderProjects();
 if(page==='studio'){const project=activeProject();
  if(project)return renderStudio(project,token);
  if(nativeReady){location.replace(editorURL());return;}
  $screen.append(head('图文制作'),empty('开始图文制作','新建项目后，可在浏览器里替换素材、文字和动效参数。',B('＋ 新建项目',()=>newProject(),'primary'),A('选择其他预设',url('library'))));return;
 }
 const item=get(key.split('~')[0]);
 if(!item)return $screen.append(empty('找不到此资源','从资源库重新选择。',A('回资源库',url('library'))));
 if(page==='split'){if(item.kind!=='full')return go('card',item.id);return renderSplit(item,token);}
 return renderCard(item,token);
}
function countstat(title,value){return join(E('div'),E('span',title),E('b',String(value),'num'));}
function artPoster(item,key){
 if(item.origin==='shot'&&item.kind==='module'){const style=C.styleOf(item,key);return embedded('shot:'+style?.key+'.jpg')||style?.poster;}
 if(item.origin==='motion')return embedded('motion:'+item.key+'.jpg');
 return embedded(item.poster)||item.thumbnail||get(item.videoId)?.thumbnail||embedded(get(item.videoId)?.poster);
}
function card(item,opts={}){
 let chosen=opts.style||C.styleOf(item)?.key||'';
 const targetKey=()=>item.id+(chosen?'~'+chosen:'');
 const cover=B('',()=>{},'poster'+(item.origin==='motion'?' light':' dark'));
 cover.setAttribute('aria-label','原地预览 '+item.title);
 const p=artPoster(item,chosen);
 if(p){
  const img=E('img');img.src=p;img.loading='lazy';img.alt='';img.onerror=()=>{img.hidden=true};
  cover.append(img);
 }else cover.append(E('strong',item.kind==='audio'?'♫ 音频试听':'预览文件不可用','hintName'));
 cover.append(E('span',item.kind==='audio'?'♫':'▶','playmark'));
 cover.append(E('span',item.kind==='full'?fmt(item.duration):item.kind==='segment'?fmt(item.start)+'–'+fmt(item.end):libraryStatus(item),'corner'));
 const footer=actions(B('详情',()=>go('card',targetKey())),B('收藏',()=>collect(item,chosen)),canProduce(item)?B('制作',()=>production(item,chosen),'secondary'):null,B('配方卡',()=>quickRecipe(item,chosen)),B('复制',()=>copy(C.recipe(item,chosen))));
 if(chosen)cover.dataset.style=chosen;
 cardPreview(item,cover);
 const variants=item.styles?.length>1?select(item.styles.map(x=>[x.key,x.label]),chosen):null;
 if(variants){
  variants.className='inlineSelect preview-variant';variants.setAttribute('aria-label','预览样式 '+item.title);
  variants.onchange=()=>{
   stopPreview();chosen=variants.value;cover.dataset.style=chosen;
   const img=cover.querySelector('img');const value=artPoster(item,chosen);
   if(img&&value){img.hidden=false;img.src=value;}
  };
 }
 const body=join(E('div',undefined,'body'),row(chip(C.sourceNames[item.origin],item.origin==='motion'?'active':''),isHidden(item)?chip('已隐藏','warn'):null),E('h3',item.title),E('p',item.desc||item.key),small(T.path(T.leaf(item))),variants,footer,opts.extra?.length?actions(...opts.extra):null);
 return join(E('article',undefined,'card'),cover,body);
}
function stopPreview(){
 if(stopInline){stopInline();stopInline=null}
}
function cardPreview(item,cover){
 let timer,sequence=0,active=false,manual=false;
 const mark=cover.querySelector('.playmark');
 const reset=()=>{
  sequence++;clearTimeout(timer);active=false;manual=false;
  cover.classList.remove('is-playing');
  if(mark)mark.textContent='▶';
  cover.setAttribute('aria-label','原地预览 '+item.title);
  cover.querySelector('.preview-state')?.remove();
 };
 const begin=async isManual=>{
  if(active){if(isManual){if(manual)stopPreview();else manual=true}return}
  stopPreview();
  const n=++sequence;active=true;manual=isManual;cover.classList.add('is-playing');
  if(mark)mark.textContent='Ⅱ';
  const label=E('span','加载…','preview-state');cover.append(label);
  const stage=E('div',undefined,'inline-preview');
  let element,raf=0;
  function halt(){
   cancelAnimationFrame(raf);
   if(element?.pause){element.pause();element.removeAttribute('src');element.load();element.remove();}
   stage.remove();reset();
  }
  stopInline=halt;
  const whole=item.kind==='segment'?get(item.videoId):item;
  const shotStyle=C.styleOf(item,cover.dataset.style);
  let uri='';
  try{
   if(item.kind==='audio')uri=item.audio;
   else if(item.kind==='full'||item.kind==='segment')uri=whole?await source(whole):'';
   else if(item.origin==='shot')uri=mediaObject('shot:'+shotStyle?.key+'.mp4')||shotStyle?.video||'';
   else if(item.origin==='motion')uri=mediaObject('motion:'+item.key+'.mp4');
   if(n!==sequence||!cover.isConnected)return;
   if(!uri&&item.snapshot){
    const original=item.snapshot||(item.executable?C.makeClip(item):{engine:'motion',template:item.key,duration:4,params:{},fit:'contain',background:'#e9efff'});
    const can=E('canvas');[can.width,can.height]=R.dimensions(item.ratio||'16:9',390);
    stage.append(can);cover.prepend(stage);
    const images=await demos();if(n!==sequence||!cover.isConnected)return;
    const from=performance.now();label.textContent=item.previewFlat?'实时 · 2D 投影':'实时预览';
    const animate=ms=>{if(n!==sequence||!cover.isConnected)return;try{R.paint(can,original,((ms-from)/1000)%original.duration,images);raf=requestAnimationFrame(animate)}catch{label.textContent='此预设暂不可试播'}};
    raf=requestAnimationFrame(animate);return;
   }
   if(!uri){label.textContent=item.origin==='motion'?'请从完整体验包打开样片':'暂时没有可播放样片';return}
   const media=element=E(item.kind==='audio'?'audio':'video');
   media.muted=item.kind!=='audio'||!isManual;
   media.playsInline=true;media.preload='metadata';media.loop=item.kind!=='segment';
   const start=item.kind==='segment'?item.start:0,end=item.kind==='segment'?item.end:0;
   const goStart=()=>{if(start&&start<media.duration)media.currentTime=start};
   media.onended=()=>{if(end){goStart();media.play().catch(()=>{})}};
   const tick=()=>{if(n!==sequence)return;if(end&&media.currentTime>=end-.02)goStart();raf=requestAnimationFrame(tick)};
   media.onloadedmetadata=goStart;
   media.onerror=()=>label.textContent='样片未能加载，请重试';
   media.onplaying=()=>{label.textContent=item.kind==='audio'?(media.muted?'点击试听声音':'正在试听'):'卡片内播放';cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);};
   if(item.kind!=='audio'){stage.append(media);cover.prepend(stage);}
   else cover.append(media);
   media.src=uri;
   media.play().catch(()=>{if(n===sequence)label.textContent='请点击播放';});
   if(item.kind==='audio')cover.onclick=()=>{if(active&&!manual){manual=true;media.muted=false;media.play().catch(()=>{});label.textContent='正在试听';}else begin(true);};
  }catch{if(n===sequence)label.textContent='暂时无法预览';}
 }
 cover.onclick=()=>begin(true);
 if(item.kind!=='audio'){
  cover.onpointerenter=e=>{if(e.pointerType==='touch')return;clearTimeout(timer);timer=setTimeout(()=>begin(false),190)};
  cover.onpointerleave=()=>{clearTimeout(timer);if(active&&!manual)stopPreview();};
 }
}
function quickRecipe(item,style){
 const value=C.recipe(item,style), field=E('textarea');field.value=value;field.readOnly=true;
 field.setAttribute('aria-label','配方卡正文');
 dialog('配方卡 · '+item.title,small((item.number||item.key)+' · '+T.path(T.leaf(item))),field,sep(),actions(B('复制配方',()=>copy(value),'primary'),B('关闭',close)));
}
function readNativeProjects(){
 try{return JSON.parse(localStorage.getItem('dual-native-receipts')||'[]')}catch{return []}
}
function openNative(refs=[],name='',existing=null){
 if(!nativeReady){launcherNotice(refs[0]);return}
 const selected=refs.map(r=>({item:get(r.id),style:r.style})).filter(o=>o.item);
 const token=id();
 const notes=selected.filter(r=>r.item.origin!=='motion').map(r=>({title:r.item.title,recipe:C.recipe(r.item,r.style)}));
 const clips=existing?.clips.filter(c=>c.engine==='motion')||selected.filter(r=>r.item.origin==='motion').map(r=>({template:r.item.key,title:r.item.title,duration:4,assets:[]}));
 if(existing)for(const c of existing.clips.filter(c=>c.engine!=='motion'))notes.push({title:c.title,recipe:C.projectText({...existing,clips:[c]},state.assets)});
 const payload={name:name||existing?.name||selected[0]?.item.title||'图文制作项目',ratio:existing?.ratio,clips,refs:notes,assets:state.assets};
 try{localStorage.setItem('dual-native:'+token,JSON.stringify(payload));location.href=editorURL('?transfer='+enc(token));}
 catch{toast('当前浏览器未能传递项目');}
}
function canProduce(item){return item.executable || (nativeReady&&item.origin==='motion');}
function production(item,style){
 if(item.executable&&!nativeReady){newProject([{id:item.id,style}]);return}
 if(!nativeReady)return;
 if(item.origin==='shot'&&item.executable){
  dialog('制作 · '+item.title,small('原生编辑器可带入原配方作为参考；专用逐词文字编辑独立打开。'),
   actions(B('打开原生制作',()=>{close();openNative([{id:item.id,style}])},'primary'),B('打开逐词文字编辑',()=>{close();newProject([{id:item.id,style}])}),B('取消',close)));
  return;
 }
 openNative([{id:item.id,style}]);
}

function categoryInput(){
 ask('新增资源分类','例如 博物馆展陈',async name=>{
  if(totalCats().includes(name))throw Error('分类已存在');
  state.categories.push(name);filter.cat=name;filter.hidden=false;await persistAndDraw('已新增资源分类');
 });
}
function renderLibrary(){
 const sidebar=E('aside',undefined,'rail'),main=E('main'),refreshCount=[];
 const types=[['','全部资源'],...Object.entries(C.kinds)];
 const origins=[['','全部来源'],...Object.entries(C.sourceNames)];
 function complies(x,except){
  return (filter.hidden?isHidden(x):!isHidden(x))&&(!filter.edit||x.executable||(nativeReady&&x.origin==='motion'))
  &&(except==='kind'||!filter.kind||x.kind===filter.kind)&&(except==='origin'||!filter.origin||x.origin===filter.origin)
  &&(except==='cat'||!filter.cat||cat(x)===filter.cat)
  &&(except==='tax'||T.matches(x,filter.tax))
  &&(!filter.q||[x.title,x.desc,x.key,x.number,T.path(T.leaf(x)),cat(x),x.family,C.sourceNames[x.origin],...(x.tags||[])].filter(Boolean).join(' ').toLowerCase().includes(filter.q.toLowerCase().trim()));
 }
 function navset(heading,fieldKey,values){
  const line=E('div',undefined,'railline');line.append(E('h2',heading));
  if(fieldKey==='cat')line.append(B('＋',categoryInput,'plain'));
  const list=E('div',undefined,'railset');
  for(const [value,label] of values){
   const n=B('',()=>{filter[fieldKey]=value;shown=18;draw()},'filter');
   const qty=E('span');
   refreshCount.push(()=>{
    qty.textContent=String(allItems().filter(x=>complies(x,fieldKey)&&(!value||(fieldKey==='cat'?cat(x):x[fieldKey])===value)).length);
   });
   n.setAttribute('aria-pressed',String(filter[fieldKey]===value));
   join(n,E('span',label),qty);list.append(n);
  }
  sidebar.append(line,list);
 }
 navset('浏览方式','kind',types);
 const treeHeading=join(E('div',undefined,'railline'),E('h2','剪辑分类目录'),B('＋ 自定义',categoryInput,'plain'));
 sidebar.append(treeHeading);
 const clear=B('全部剪辑分类',()=>{filter.tax='';filter.cat='';shown=18;draw()},'filter');
 clear.setAttribute('aria-pressed',String(!filter.tax&&!filter.cat));sidebar.append(clear);
 const countFor=id=>allItems().filter(x=>complies(x,'tax')&&T.matches(x,id)).length;
 function selectionButton(label,id,mark=''){
  const button=B('',()=>{filter.tax=id;filter.cat='';shown=18;draw()},'filter '+mark),qty=E('span');
  button.setAttribute('aria-pressed',String(filter.tax===id));button.dataset.tax=id;
  refreshCount.push(()=>{const size=countFor(id);qty.textContent=String(size);button.disabled=size===0;button.title=size?'':'在当前筛选范围内没有资源';});
  return join(button,E('span',label),qty);
 }
 for(const family of T.hierarchy()){
  const block=E('details',undefined,'tax-group');
  block.open=filter.tax===family.id||filter.tax.startsWith(family.id+'.')||(!filter.tax&&family.id==='type');
  const familyCount=E('small');
  refreshCount.push(()=>familyCount.textContent=String(countFor(family.id)));
  const groupTitle=join(E('summary'),E('strong',family.name),familyCount);
  block.append(groupTitle,selectionButton('全部'+family.name,family.id,'tax-all'));
  const tree=E('div',undefined,'tax-leaves');
  for(const branch of family.children){
   const details=E('details',undefined,'tax-branch');
   details.open=filter.tax===branch.id||filter.tax.startsWith(branch.id+'.');
   const branchCount=E('small');refreshCount.push(()=>branchCount.textContent=String(countFor(branch.id)));
   details.append(join(E('summary'),E('span',branch.name),branchCount));
   details.append(selectionButton('查看该分组全部',branch.id,'tax-all'));
   const children=E('div',undefined,'tax-terminal');
   for(const node of branch.children)children.append(selectionButton(node.name,node.id,'tax-final'));
   details.append(children);tree.append(details);
  }
  block.append(tree);sidebar.append(block);
 }
 if(state.categories.length)navset('我的分类','cat',[['','全部我的分类'],...state.categories.map(x=>[x,x])]);
 navset('资源来源','origin',origins);
 sidebar.append(sep(),B(filter.hidden?'返回常用资源':'查看已隐藏资源',()=>{filter.hidden=!filter.hidden;shown=18;draw()},'plain'));
 const stats=join(E('div',undefined,'counts'),countstat('剪辑主类',T.outline.length),countstat('末级分类',Object.values(T.entries).filter(x=>x.tertiary).length),countstat('库内总量',allItems().length));
 const lead=head('视频资源库',null,stats);
 const search=input('search',filter.q);search.placeholder='搜索名称、效果、分类或来源';search.setAttribute('aria-label','搜索资源');
 const results=E('div');
 const searchLine=join(E('label',undefined,'search'),E('span','⌕'),search,E('kbd','/'));
 function dataGrid(){
  stopPreview();refreshCount.forEach(update=>update());const entries=allItems().filter(x=>complies(x));
  const toggles=E('div',undefined,'toggle');
  for(const [v,txt] of [[false,'全部'],[true,'可编辑']]){
   const b=B(txt,()=>{filter.edit=v;shown=18;draw()});b.setAttribute('aria-pressed',String(filter.edit===v));toggles.append(b);
  }
  const tags=[['kind',C.kinds[filter.kind]],['origin',C.sourceNames[filter.origin]],['tax',T.path(filter.tax)||T.hierarchy().find(x=>x.id===filter.tax)?.name],['cat',filter.cat],['q',filter.q],['edit',filter.edit?'可编辑':''],['hidden',filter.hidden?'已隐藏':'']].filter(([k,v])=>!!filter[k]&&!!v);
  const reset=()=>{filter={kind:'',origin:'',cat:'',tax:'',q:'',edit:false,hidden:false};shown=18;draw()};
  const info=join(E('div',undefined,'toolbar'),small(entries.length+' 个资源'),toggles);
  results.replaceChildren(info);
  if(tags.length)results.append(join(E('div',undefined,'active-facets'),...tags.map(([k,label])=>B(label+' ×',()=>{filter[k]=['edit','hidden'].includes(k)?false:'';shown=18;draw()},'secondary')),B('清除筛选',reset,'plain')));
  if(!entries.length){results.append(empty('当前筛选没有资源','',B('返回全部资源',reset,'primary')));return}
  results.append(join(E('div',undefined,'grid'),...entries.slice(0,shown).map(x=>card(x))));
  if(entries.length>shown)results.append(join(E('div',undefined,'more'),B('加载更多 '+(entries.length-shown)+' 项',()=>{shown+=24;dataGrid()})));
 }
 search.oninput=()=>{filter.q=search.value;shown=18;dataGrid()};
 const shortcut=e=>{if(e.key==='/'&&e.target===document.body&&!$('dialog').open){e.preventDefault();search.focus()}};
 window.addEventListener('keydown',shortcut);cleanup=()=>window.removeEventListener('keydown',shortcut);
 dataGrid();
 const license=E('details',undefined,'foot');
 license.append(E('summary','上游来源、版本与许可证'));
 const foot=small('Motion Studio '+D.versions.motion+' / Video Shotcraft '+D.versions.shot+'。Motion 样片经上游 PixiJS / Three.js 原生引擎渲染。Shotcraft 样片按原版视频转码。');
 for(const [name,txt] of Object.entries(D.licenses)){const e=E('details');e.append(E('summary',name),E('pre',txt,'license'));license.append(e)}
 license.append(foot);
 main.append(lead,searchLine,results,license);$screen.append(join(E('div',undefined,'layout'),sidebar,main));
}
function collect(item,style){
 const pinned=style||C.styleOf(item)?.key||'';
 function put(folder){
  if(!folder.items.some(r=>r.id===item.id&&r.style===pinned))folder.items.push({id:item.id,style:pinned,group:'未分组'});
  close();persist().then(ok=>toast(ok?'已加入「'+folder.name+'」':'本次会话已加入收藏'));
 }
 const buttons=state.folders.map(f=>B(f.name,()=>put(f),'secondary'));
 dialog('收藏「'+item.title+'」',actions(...buttons),sep(),B('新建收藏夹',()=>newFolder(put),'primary'),B('取消',close,'plain'));
}
function newFolder(after){
 ask('新建收藏夹','例如 插画赛道',async name=>{
  if(state.folders.some(f=>f.name===name))throw Error('已有同名收藏夹');
  const folder={id:id(),name,groups:[],items:[]};
  state.folders.push(folder);
  if(after)after(folder);else{await persist();go('favorites',folder.id)}
 });
}
function renderFavorites(){
 const folder=state.folders.find(x=>x.id===key)||state.folders[0];
 const sidebar=E('aside',undefined,'rail');
 sidebar.append(E('h2','收藏夹'),B('＋ 新建收藏夹',()=>newFolder(),'secondary'));
 for(const f of state.folders){
  const b=B('',()=>go('favorites',f.id),'filter');b.setAttribute('aria-pressed',String(f===folder));
  b.append(E('span',f.name),E('span',String(f.items.length)));sidebar.append(b);
 }
 const main=E('main');main.append(head('我的收藏','把常用片段和模板整理成可以反复使用的清单。'));
 $screen.append(join(E('div',undefined,'layout'),sidebar,main));
 if(!folder){main.append(empty('还没有收藏夹','从资源库收藏一个配方，或先建一个空文件夹。',B('新建收藏夹',()=>newFolder(),'primary')));return}
 const chosen=new Set();
 const top=join(E('div',undefined,'section-head'),E('h2',folder.name),actions(
  B('＋ 分组',()=>ask('新增收藏分组','例如 片头',async name=>{if(folder.groups.includes(name)||name==='未分组')throw Error('分组已存在');folder.groups.push(name);await persistAndDraw('已新增分组');})),
  B('从所选新建项目',()=>{const refs=['未分组',...folder.groups].flatMap(g=>folder.items.filter((r,i)=>r.group===g&&chosen.has(i)&&get(r.id)));if(!refs.length){toast('请勾选至少一张卡片');return} if(nativeReady)openNative(refs,folder.name+' · 新项目');else launcherNotice(refs[0])},'primary'),
  B('管理文件夹',()=>dialog('管理「'+folder.name+'」',actions(B('重命名',()=>ask('重命名收藏夹',folder.name,async name=>{if(state.folders.some(f=>f!==folder&&f.name===name))throw Error('已有同名收藏夹');folder.name=name;await persistAndDraw('已重命名')})),B('删除收藏夹',()=>confirmAction('移除此收藏夹？','文件夹中的资源与项目仍可从各自入口访问。',async()=>{state.folders=state.folders.filter(f=>f!==folder);await persist();go('favorites')}),'danger'),B('关闭',close))))));
 main.append(top);
 if(!folder.items.length)main.append(empty('这个收藏夹是空的','从资源库收藏资源后，可在这里分组和调整顺序。',A('去资源库',url('library'))));
 for(const group of ['未分组',...folder.groups]){
  const entries=folder.items.map((r,i)=>({r,i})).filter(x=>x.r.group===group);
  if(!entries.length&&group==='未分组')continue;
  const section=E('section',undefined,'taggroup');
  section.append(join(E('div',undefined,'section-head'),E('h2',group),group==='未分组'?null:B('移除分组',()=>{
   for(const r of folder.items)if(r.group===group)r.group='未分组';
   folder.groups=folder.groups.filter(g=>g!==group);persistAndDraw('分组已移除，卡片已移到未分组');
  },'plain')));
  const grid=E('div',undefined,'grid');
  entries.forEach(({r,i},n)=>{
   const item=get(r.id);if(!item){grid.append(empty('资源已移除','可以移除此收藏引用。',B('移除',()=>{folder.items.splice(i,1);persistAndDraw('已移除收藏引用')})));return}
   const check=input('checkbox','yes');check.checked=false;check.disabled=false;check.onchange=()=>check.checked?chosen.add(i):chosen.delete(i);
   const dropdown=select(['未分组',...folder.groups],r.group);dropdown.className='inlineSelect';dropdown.setAttribute('aria-label','移动到收藏分组');dropdown.onchange=()=>{r.group=dropdown.value;persistAndDraw('已移动到「'+r.group+'」')};
   const shift=n2=>{const j=entries[n2]?.i;if(j===undefined)return;[folder.items[i],folder.items[j]]=[folder.items[j],folder.items[i]];persistAndDraw('已调序')};
   const up=B('↑',()=>shift(n-1)),down=B('↓',()=>shift(n+1));up.disabled=n===0;down.disabled=n===entries.length-1;
   const c=card(item,{style:r.style,extra:[up,down,B('移除',()=>{folder.items.splice(i,1);persistAndDraw('已从收藏移除')},'plain')]});
   c.lastElementChild.insertBefore(join(E('label'),check,E('span',item.executable?' 带入项目':' 参考条目','small')),c.lastElementChild.lastElementChild);
   c.lastElementChild.insertBefore(dropdown,c.lastElementChild.lastElementChild);grid.append(c);
  });
  section.append(grid);main.append(section);
 }
}
function confirmAction(title,desc,onYes){
 dialog(title,small(desc),sep(),actions(B('取消',close),B('确认',async()=>{close();try{await onYes()}catch(e){toast(e.message)}},'danger')));
}
function newProject(ids=[],name='',references=[]){
 const list=ids.map(x=>typeof x==='string'?{id:x}:x).filter(x=>get(x.id)?.executable);
 const clips=(list.length?list:[{id:'m:carousel'}]).slice(0,24).map(x=>C.makeClip(get(x.id),x.style));
 const p={id:id(),name:name||clips[0].title+' · 新项目',ratio:'16:9',clips,references:references.map(x=>({...x,recipe:get(x.id)?C.recipe(get(x.id),x.style):''})),updated:Date.now()};
 state.projects.unshift(p);
 persist().then(ok=>{if(!ok)toast('本次会话已创建，浏览器未保存项目')});
 go('studio',p.id);
}
function copyProject(p){
 const clone=structuredClone(p);clone.id=id();clone.name=p.name+' · 副本';clone.updated=Date.now();
 state.projects.unshift(clone);persist();go('studio',clone.id);toast('已建立独立副本');
}
function renderProjects(){
 const main=E('main');main.append(head('我的项目','重开调整、独立复制，或直接提取实际使用的配方。'));
 main.append(actions(B('＋ 新建项目',()=>nativeReady?openNative():newProject(),'primary')));
 if(!state.projects.length)main.append(empty('还没有项目','选择任一可编辑预设，就能保存成自己的项目。',A('挑一个预设',url('library'))));
 const list=E('div',undefined,'stack taggroup');
 for(const p of readNativeProjects()){
  list.append(join(E('article',undefined,'rowitem'),join(E('div',undefined,'left'),E('h3',p.name),small('原生图文制作项目')),actions(nativeReady?A('继续原生制作','/editor/library?project='+enc(p.id)):null,B('复制项目配方卡',()=>copy(p.recipe)))));
 }
 for(const p of [...state.projects].sort((a,b)=>b.updated-a.updated)){
  const seconds=p.clips.reduce((n,c)=>n+c.duration,0);
  const desc=(p.ratio||'16:9')+' · '+p.clips.length+' 段 · '+seconds.toFixed(1)+' 秒';
  const line=join(E('div',undefined,'left'),E('h3',p.name),small(desc));
  const buttons=actions(B('继续编辑',()=>go('studio',p.id),'secondary'),nativeReady&&p.clips.some(c=>c.engine==='motion')?B('转至原生制作',()=>openNative([],p.name,p)):null,B('复制项目配方卡',()=>copy(C.projectText(p,state.assets))),B('复制项目',()=>copyProject(p)),B('导出项目交接包',()=>exportHandoff('project',p)),B('删除项目',()=>confirmAction('删除「'+p.name+'」？','若需要继续留存剪辑参数，请先导出项目交接包。其他项目引用的素材仍保留。',async()=>{state.projects=state.projects.filter(x=>x!==p);await persistAndDraw('已移除项目')}),'danger'));
  list.append(join(E('article',undefined,'rowitem'),line,buttons));
 }
 main.append(list);$screen.append(main);
}
function detailsControls(item){
 const assign=drop('资源分类',totalCats(),cat(item),v=>{state.overrides[item.id]=v;persist().then(ok=>toast(ok?'已更新分类':'本次会话已更新分类'))});
 const hide=B(isHidden(item)?'恢复显示':'从常用资源隐藏',()=>{
  state.hidden=isHidden(item)?state.hidden.filter(x=>x!==item.id):[...state.hidden,item.id];
  persistAndDraw(isHidden(item)?'已隐藏，可在资源库恢复':'已恢复显示');
 });
 const remove=state.custom.includes(item)?B('移除自有资源',()=>{
  const child=state.custom.filter(x=>x.videoId===item.id);
  const text=child.length?'该原片仍有 '+child.length+' 段拆分引用。移除后这些分段会同步移除。':'移除后，收藏中的此条引用将一并清理。';
  confirmAction('移除「'+item.title+'」？',text,async()=>{
   const removed=new Set([item.id,...child.map(x=>x.id)]);
   state.custom=state.custom.filter(x=>!removed.has(x.id));
   for(const f of state.folders)f.items=f.items.filter(x=>!removed.has(x.id));
   state.hidden=state.hidden.filter(x=>!removed.has(x));
   for(const k of removed)delete state.overrides[k];
   if(serverReady&&item.number){try{await fetch('/api/recipes?number='+enc(item.number),{method:'DELETE'})}catch{}}
   const asset=item.asset;
   if(asset&&!state.custom.some(x=>x.asset===asset)&&!state.projects.some(p=>p.clips.some(c=>c.assets.includes(asset)))){
    delete state.assets[asset];sessionFiles.delete(asset);
    if(objects.has(asset)){URL.revokeObjectURL(objects.get(asset));objects.delete(asset)}
    try{await STORE.assetDelete(asset)}catch{}
   }
   await persist();go('library');toast('已移除资源');
  });
 },'danger'):null;
 return [assign,actions(hide,remove)];
}
function player(box,src,poster,{start=0,end=0,loop=false,remote=false}={}){
 const v=E('video');v.controls=true;v.playsInline=true;v.preload='metadata';
 if(poster)v.poster=poster;
 if(loop&&!end)v.loop=true;
 let frame=0,stopped=false;
 const constrain=()=>{
  if(stopped||v.paused)return;
  if(end&&v.currentTime<start-.05){v.currentTime=start;}
  else if(end&&v.currentTime>=end-.018){if(loop){v.currentTime=start}else{v.pause();v.currentTime=end}}
  frame=requestAnimationFrame(constrain);
 };
 v.onloadedmetadata=()=>{if(start>=0&&start<v.duration)v.currentTime=start};
 v.onplay=()=>{if(v.currentTime<start-.04||(end&&v.currentTime>=end))v.currentTime=start;cancelAnimationFrame(frame);frame=requestAnimationFrame(constrain)};
 v.onpause=()=>cancelAnimationFrame(frame);
 v.onended=()=>{if(loop&&end){v.currentTime=start;v.play().catch(()=>{})}};
 v.onerror=()=>{if(!stopped)box.replaceChildren(E('p',remote?'上游样片暂时无法加载，请检查网络后重试。':'当前浏览器无法读取此视频。优先尝试 H.264 MP4 或 WebM。'));};
 const replay=B('重播',()=>{v.currentTime=start;v.play().catch(()=>{})});
 const enlarge=B('放大预览',()=>{if(v.requestFullscreen)v.requestFullscreen().catch(()=>toast('浏览器未允许全屏，可使用播放器全屏'));else v.webkitEnterFullscreen?.()});
 box.replaceChildren(v,actions(replay,v.requestFullscreen||v.webkitEnterFullscreen?enlarge:null));v.src=src;
 return {video:v,stop(){stopped=true;cancelAnimationFrame(frame);v.pause();v.onended=null;v.onerror=null;v.removeAttribute('src');v.load()}};
}
function measuredWidthRatio(v){const a=v.videoWidth,b=v.videoHeight;const gcd=(x,y)=>y?gcd(y,x%y):x;const d=gcd(a,b);const u=a/d,c=b/d;return u>30||c>30?a+'×'+b:u+':'+c;}
async function source(item){return item.media?mediaObject(item.media):item.asset?assetURL(item.asset):''}
const DEMOS=Array.from({length:6},(_,i)=>'demo:type-0'+(i+1)+'.jpg');
function loadPicture(src){
 return new Promise(resolve=>{const img=new Image();if(/^https:\/\//.test(src))img.crossOrigin='anonymous';img.onload=()=>resolve(img);img.onerror=()=>resolve(null);img.src=src});
}
let demoPictures;
const demos=()=>demoPictures??=Promise.all(DEMOS.map(p=>loadPicture(embedded(p))));
function playTemplate(box,item,token){
 const can=E('canvas');[can.width,can.height]=R.dimensions('16:9');
 box.replaceChildren(can);
 let frame=0,active=true;
 const clip=item.executable?C.makeClip(item):{engine:'motion',template:item.key,duration:4,params:{},fit:'contain',background:'#e9efff'};
 demos().then(images=>{
  if(stamp!==token||!active)return;
  const base=performance.now();
  const animate=ms=>{if(!active)return;R.paint(can,clip,((ms-base)/1000)%clip.duration,images);frame=requestAnimationFrame(animate)};
  frame=requestAnimationFrame(animate);
 });
 return ()=>{active=false;cancelAnimationFrame(frame)};
}
function renderCard(item,token){
 const t=detailHead(item.title,item.desc,A('‹ 返回资源库',url('library')),[
  chip(C.sourceNames[item.origin],'active'),chip(libraryStatus(item),item.previewFlat?'active':''),
  item.kind==='segment'?chip(fmt(item.start)+'–'+fmt(item.end)):null
 ].filter(Boolean));
 const box=E('div',undefined,'mediaBox');
 const view=panel(box);
 const prop=panel();
 const area=join(E('div',undefined,'detail'),view,prop);
 $screen.append(t,area);
 let stop=()=>{},activeStyle,playingVideo=null;
 cleanup=()=>stop();
 if(item.kind==='audio'){
  const audio=E('audio');audio.controls=true;audio.preload='none';audio.src=item.audio;
  box.append(audio);stop=()=>{audio.pause();audio.removeAttribute('src');audio.load()};
  prop.append(E('h2','音效来源'),A('上游归属和使用说明',item.originalSource,'ref'),small('可从卡片直接试听；制作时请使用你具备权限的音频文件。'));
 }else if(item.origin==='shot'){
  activeStyle=C.styleOf(item,key.split('~')[1])?.key;
  const setStyle=key=>{
   activeStyle=key;stop();
   if(key)history.replaceState(null,'',url('card',item.id+'~'+key));
   const st=C.styleOf(item,key),here=mediaObject('shot:'+st.key+'.mp4');
   if(!here&&!st.video){box.replaceChildren(E('p','这张卡暂未有可播放样片。'));return;}
   const out=player(box,here||st.video,embedded('shot:'+st.key+'.jpg')||st.poster,{remote:!here,loop:true});stop=out.stop;
   note.textContent=here?'成品预览 · 上游样片 MP4':'成品预览 · 上游样片，需联网';
  };
  const note=small('');
  view.append(note);
  const style=drop('样式',item.styles.map(x=>[x.key,x.label]),activeStyle,setStyle);
  join(prop,E('h2','原版配方'),style,small(item.use||item.desc),item.duration?small(item.duration):null);
  const src=A('上游配方出处 ↗',item.originalSource,'ref');src.target='_blank';src.rel='noopener';
  prop.append(actions(D.recipes?.[item.key]?B('查看完整原配方',()=>showText(C.recipe(item,activeStyle))):null,src));
  setStyle(activeStyle);
 }else if(item.origin==='motion'){
  const movie=mediaObject('motion:'+item.key+'.mp4');
   const note=small('');
  view.append(note);
  if(movie){const out=player(box,movie,embedded('motion:'+item.key+'.jpg'),{loop:true});stop=out.stop;note.textContent='成品预览 · Motion Studio 原生渲染'}
  else box.append(E('p','缺少此预设的 MP4 样片。'));
  prop.append(E('h2','预设配方'),small('预设 ID：'+item.key+' · '+item.version),small('默认参数及缓动随配方导出。'));
  prop.append(A('Motion Studio 上游与许可 ↗','https://github.com/appariciojunior/motion-studio-open','ref'));
  if(item.previewFlat)prop.append(small('空间预设需要 Motion Studio 原生 3D 运行器。'));
  else prop.append(small('编辑将打开浏览器 Canvas 预览，可替换文字、素材与运动参数。'));
 }else if(item.snapshot){
  const can=E('canvas');[can.width,can.height]=R.dimensions(item.ratio||'16:9');box.replaceChildren(can);
  demos().then(images=>{if(stamp===token)R.paint(can,item.snapshot,Math.min(1.75,item.snapshot.duration*.5),images)});
  prop.append(E('h2','自有配方'),small('复用保存时的运动与文字设置，创建项目后可替换自己的素材。'));
 }else{
  const original=item.kind==='segment'?get(item.videoId):item;
  box.append(E('p','加载参考视频…'));
  (original?source(original):Promise.resolve('')).then(uri=>{
   if(stamp!==token)return;
   if(!uri){box.replaceChildren(E('p','原片未找到，可能需要重新上传。'));return}
   const jump=Number(key.split('~')[1]);
   const out=player(box,uri,artPoster(item),item.kind==='segment'?{start:item.start,end:item.end,loop:true}:{start:Number.isFinite(jump)?Math.max(0,jump):0});stop=out.stop;playingVideo=out.video;
  });
  prop.append(E('h2',item.kind==='segment'?'时间码与关联配方':'视频与分段'));
  if(item.kind==='full'){
   const quality=allItems().filter(x=>x.videoId===item.id).sort((a,b)=>a.start-b.start);
   const list=stack();
   for(const s of quality)list.append(join(E('div',undefined,'rowitem'),A(s.title+' '+fmt(s.start),url('card',s.id)),B('定位',()=>{if(playingVideo){playingVideo.pause();playingVideo.currentTime=s.start}})));
   prop.append(quality.length?list:small('还没有确认的分段。'),B('拆分与风格入库',()=>go('split',item.id),'primary'));
  }else{
   if(original){
    const back=A('返回原片时间点',url('card',original.id+'~'+item.start),'ref');
    back.onclick=()=>{const t=playingVideo?.currentTime;if(Number.isFinite(t))back.href=url('card',original.id+'~'+Math.max(item.start,Math.min(item.end,t)))};
    prop.append(back,small('保存的是原片区间及人工校正后的观察。'));
   }else prop.append(small('这份配方包含时间码和文字。需要剪辑或取证时，请补充原视频。'));
   for(const k of item.refs||[]){const m=get(k);if(m)prop.append(row(A(m.title,url('card',m.id),'ref')))}
   if(original&&state.custom.includes(item))prop.append(B('修改区间与配方',()=>go('split',original.id+'~'+item.id),'plain'));
   if(item.fields)prop.append(small('配方编号 '+item.number),actions(B('查看配方卡',()=>quickRecipe(item)),B(serverReady?'同步本机 MCP':'导出配方 JSON',()=>sendMcp(item),'secondary'),original?B('导出含原片的交接包',()=>exportHandoff('recipe',item),'primary'):null));
  }
 }
 const share=()=>copy(new URL(url('card',item.id+(activeStyle?'~'+activeStyle:'')),location.href).href,'已复制条目链接');
 prop.append(sep(),actions(
  B('复制配方卡',()=>copy(C.recipe(item,activeStyle)),'secondary'),
  C.lookup.has(item.id)&&item.origin!=='own'?B('复制条目链接',share):null,
  B('加入收藏夹',()=>collect(item,activeStyle)),
  canProduce(item)?B('用此资源制作',()=>production(item,activeStyle),'primary'):null
 ),sep(),...detailsControls(item));
}
function readClip(url){
 return new Promise((resolve,reject)=>{
  const v=E('video');v.muted=true;v.playsInline=true;v.preload='auto';
  let properties;
  const finish=(fn,value)=>{
   clearTimeout(timer);v.onloadedmetadata=null;v.onloadeddata=null;v.onerror=null;
   v.removeAttribute('src');v.load();fn(value);
  };
  const timer=setTimeout(()=>properties?finish(resolve,properties):finish(reject,Error('视频读取超时')),7000);
  v.onloadedmetadata=()=>{
   if(!Number.isFinite(v.duration)||v.duration<.04||!v.videoWidth){finish(reject,Error('无法识别有效视频画面'));return;}
   properties={duration:v.duration,ratio:measuredWidthRatio(v),width:v.videoWidth,height:v.videoHeight};
  };
  v.onloadeddata=()=>{
   if(!properties)return;
   try{const c=E('canvas');c.width=310;c.height=Math.max(80,Math.round(310*v.videoHeight/v.videoWidth));c.getContext('2d').drawImage(v,0,0,c.width,c.height);properties.thumbnail=c.toDataURL('image/jpeg',.78)}catch{}
   finish(resolve,properties);
  };
  v.onerror=()=>finish(reject,Error('浏览器无法解码此视频。优先使用 H.264 MP4 或 WebM。'));
  v.src=url;
 });
}
$('upload-target').onclick=()=>$('target-file').click();
$('target-file').onchange=async e=>{
 const file=e.currentTarget.files[0];e.currentTarget.value='';if(!file)return;
 if(!file.type.startsWith('video/')&&!/\.(mp4|webm|mov|m4v)$/i.test(file.name)){toast('请选择视频文件');return;}
 const trigger=$('upload-target');trigger.disabled=true;
 const uri=URL.createObjectURL(file);
 try{
  const info=await readClip(uri),result=await rememberFile(file,'video');
  objects.set(result.k,uri);
  const item={id:'v:'+id(),origin:'own',kind:'full',category:'完整参考',title:file.name.replace(/\.[^.]+$/,''),key:'local-video',desc:'本机导入的参考视频。',version:'1',asset:result.k,...info};
  state.custom.unshift(item);const ok=await persist();go('split',item.id);if(!ok||!result.saved)toast('浏览器无法持久保存此原片，本次会话仍可用');
 }catch(error){URL.revokeObjectURL(uri);toast(error.message)}
 finally{trigger.disabled=false}
};
function waitVideo(video,event,mutation){
 return new Promise((resolve,reject)=>{
  const t=setTimeout(()=>finish(reject,Error('视频取样超时，仍可手工拆分')),10000);
  function finish(cb,val){clearTimeout(t);video.removeEventListener(event,success);video.removeEventListener('error',error);cb(val)}
  const success=()=>finish(resolve);
  const error=()=>finish(reject,Error('当前视频无法取样'));
  video.addEventListener(event,success);video.addEventListener('error',error);
  if(mutation)mutation();
 });
}
function candidates(scores,duration,step){
 const ordered=scores.map(x=>x.d).sort((a,b)=>a-b);
 if(!ordered.length)return [];
 const threshold=Math.max(.13,ordered[Math.floor(ordered.length*.63)]*1.47);
 const found=[];
 for(const x of [...scores].sort((a,b)=>b.d-a.d)){
  if(x.d<threshold||found.length===12)break;
  if(x.t<.23||duration-x.t<.23||found.some(t=>Math.abs(t-x.t)<Math.max(.52,step*1.55)))continue;
  found.push(+x.t.toFixed(3));
 }
 return found.sort((a,b)=>a-b);
}
async function scan(uri,duration,alive){
 const v=E('video');v.preload='auto';v.muted=true;
 const c=E('canvas');c.width=36;c.height=24;
 const ctx=c.getContext('2d',{willReadFrequently:true});
 const step=Math.max(.20,duration/105),scores=[];
 let previous=null;
 try{
  await waitVideo(v,'loadedmetadata',()=>{v.src=uri});
  for(let t=.04;t<duration-.04;t+=step){
   if(!alive())return [];
   await waitVideo(v,'seeked',()=>{v.currentTime=t});
   ctx.drawImage(v,0,0,c.width,c.height);
   const pixels=ctx.getImageData(0,0,c.width,c.height).data;
   if(previous){
    let d=0;for(let j=0;j<pixels.length;j+=4)for(let ch=0;ch<3;ch++)d+=Math.abs(pixels[j+ch]-previous[j+ch]);
    scores.push({t,d:d/(c.width*c.height*765)});
   }
   previous=pixels;
  }
  return candidates(scores,duration,step);
 }finally{v.removeAttribute('src');v.load()}
}
async function collectAnalysis(uri,meta,alive){
 const v=E('video');v.preload='auto';v.muted=true;v.playsInline=true;
 const sampleWidth=48,sampleHeight=32;
 const c=E('canvas');c.width=sampleWidth;c.height=sampleHeight;
 const ctx=c.getContext('2d',{willReadFrequently:true});
 const samples=[];
 try{
  await waitVideo(v,'loadedmetadata',()=>{v.src=uri});
  const step=Math.max(.12,(meta.end-meta.start)/81);
  for(let t=Math.max(.035,meta.start+.018);t<Math.min(meta.end-.012,v.duration-.011);t+=step){
   if(!alive())throw Error('已离开分析页面');
   if(Math.abs(v.currentTime-t)>.004)await waitVideo(v,'seeked',()=>{v.currentTime=t});
   if(v.readyState<2)await waitVideo(v,'loadeddata');
   ctx.drawImage(v,0,0,sampleWidth,sampleHeight);
   samples.push({t,rgba:ctx.getImageData(0,0,sampleWidth,sampleHeight).data});
  }
  if(!samples.length)throw Error('选段太短，无法生成分析草稿。');
  let audio='音轨状态待确认。可在原片播放器试听，并记录旁白、配乐、音效触发点。';
  if(v.audioTracks?.length)audio='浏览器报告 '+v.audioTracks.length+' 条音轨。请复听并分别填写旁白、配乐和音效。';
  else if(v.mozHasAudio===true||v.webkitAudioDecodedByteCount>0)audio='检测到可解码声音。旁白、配乐和音效需在试听后确认。';
  return AN.summarize(samples,{...meta,sampleWidth,sampleHeight,width:v.videoWidth||meta.width,height:v.videoHeight||meta.height,audio});
 }finally{v.removeAttribute('src');v.load()}
}
function recipeNumber(){
 const date=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()).replace(/-/g,'');
 const prefix='USR-'+date+'-';
 const used=new Set(state.custom.map(x=>x.number));
 for(let seq=1;seq<10000;seq++){const n=prefix+String(seq).padStart(3,'0');if(!used.has(n))return n}
 return prefix+id().slice(0,6).toUpperCase();
}
function mcpExport(item){
 return {schema:1,recipes:[{number:item.number,title:item.title,tax:T.leaf(item),start:item.start,end:item.end,sourceTitle:get(item.videoId)?.title||item.sourceTitle||'',version:item.version,observation:item.desc,fields:item.fields,refs:item.refs||[]}]};
}
function portableMime(file){
 if(H.safeType.test(file.type))return file.type;
 return {mp4:'video/mp4',webm:'video/webm',mov:'video/quicktime',m4v:'video/x-m4v'}[file.name?.split('.').pop().toLowerCase()];
}
async function attachment(assetId, file, name){
 if(!file)throw Error('素材未找到：'+name);
 const type=portableMime(file);
 if(!type)throw Error('交接不支持此素材格式：'+name);
 const bytes=await new Promise((resolve,reject)=>{
  const reader=new FileReader();
  reader.onerror=()=>reject(Error('无法读取素材：'+name));
  reader.onload=()=>resolve(reader.result.split(',')[1]);
  reader.readAsDataURL(file);
 });
 return {id:assetId,name,type,size:file.size,data:bytes};
}
async function exportHandoff(kind,item){
 try{
  let data,files;
  if(kind==='project'){
   const project=structuredClone(item);
   project.id=project.sourceProjectId||project.id;
   const assetIds=[...new Set(project.clips.flatMap(clip=>clip.assets))];
   files=await Promise.all(assetIds.map(async assetId=>[assetId,sessionFiles.get(assetId)||await STORE.assetRead(assetId),state.assets[assetId]?.name||assetId]));
   data={project,instructions:C.projectText(project,state.assets)};
  }else{
   const whole=get(item.videoId);
   if(!whole)throw Error('配方缺少原片');
   let file=whole.asset&&(sessionFiles.get(whole.asset)||await STORE.assetRead(whole.asset));
   if(!file&&whole.media){
    const result=await fetch(mediaObject(whole.media));
    if(result.ok)file=await result.blob();
   }
   files=[[whole.id,file,whole.asset?state.assets[whole.asset]?.name||whole.title:whole.title+'.mp4']];
   data=mcpExport(item);
   data.recipes[0].sourceId=whole.id;
   data.sources={[whole.id]:{duration:whole.duration,ratio:whole.ratio}};
  }
  if(files.reduce((sum,[,file])=>sum+(file?.size||0),0)>H.MAX_MEDIA)throw Error('交接素材合计超过 80 MiB。可先缩小视频或拆分项目。');
  const assets=[];
  for(const [assetId,file,name] of files)assets.push(await attachment(assetId,file,name));
  const payload=H.envelope(kind,data,assets);
  H.parse(payload,T,AN,C);
  saveFile((item.number||item.name)+'.workbench.json',new Blob([JSON.stringify(payload)],{type:'application/json'}));
  toast('已导出交接包');
 }catch(error){toast('无法导出：'+error.message)}
}
function fileFromAttachment(value){
 const decoded=atob(value.data);
 const bytes=Uint8Array.from(decoded,char=>char.charCodeAt(0));
 return new File([bytes],value.name,{type:value.type});
}
async function applyImport(parsed){
 const next=structuredClone(state);
 const staged=new Map();
 const assetMap=new Map();
 for(const remote of parsed.assets.values()){
  const file=fileFromAttachment(remote), local='asset:'+id();
  staged.set(local,file);
  assetMap.set(remote.id,local);
  next.assets[local]={name:file.name,kind:file.type.startsWith('image/')?'image':'video',size:file.size};
 }
 let dest,destKey;
 const importedAt=Date.now();
 if(parsed.kind==='project'){
  const project=parsed.project;
  for(const clip of project.clips)clip.assets=clip.assets.map(assetId=>assetMap.get(assetId));
  // The handoff ID identifies the source project. Use a fresh local ID to keep drafts independent.
  const localProject={...project,sourceProjectId:project.id,id:id(),updated:importedAt};
  next.projects.unshift(localProject);
  dest='studio';destKey=localProject.id;
 }else{
  const originals=new Map();
  for(const value of parsed.recipes){
   const old=next.custom.find(entry=>entry.number===value.number);
   if(old&&Number(old.version)>Number(value.version))throw Error('导入版本比已有配方早：'+value.number);
   let videoId=old?.videoId;
   if(value.sourceId){
    if(!originals.has(value.sourceId)){
     const asset=assetMap.get(value.sourceId), file=staged.get(asset);
     const sourceInfo=parsed.sources.get(value.sourceId);
     const video={id:'v:'+id(),asset,key:'local-video',kind:'full',origin:'own',category:'完整参考',
      title:value.sourceTitle||file.name,duration:sourceInfo.duration,ratio:sourceInfo.ratio,desc:'从交接包恢复的原片',version:'1'};
     originals.set(value.sourceId,video.id);
     next.custom.unshift(video);
    }
    videoId=originals.get(value.sourceId);
   }
   const item={...value,id:old?.id||'f:'+id(),videoId,key:'local-segment',kind:'segment',origin:'own',
    category:'分段参考',desc:value.observation||value.fields.visual||'导入的剪辑配方'};
   if(old)next.custom[next.custom.indexOf(old)]=item;else next.custom.unshift(item);
   dest='card';destKey=destKey||item.id;
  }
 }
 await saveQueue;
 if(staged.size){
  if(!STORE.available())throw Error('当前浏览器无法保存附件，请使用允许本地存储的窗口');
  await STORE.saveWithAssets(next,staged);
 }else if(!await STORE.save(next))throw Error('当前浏览器无法保存导入内容');
 state=next;
 go(dest,destKey);
 toast(parsed.missingLegacy?'已导入旧工程参数。原附件需重新绑定。':'已导入交接内容');
}
async function selectHandoff(file){
 if(!file)return;
 try{
  if(file.size>H.MAX_FILE)throw Error('交接包超出大小限制');
  const parsed=H.parse(JSON.parse(await file.text()),T,AN,C);
  const duplicates=parsed.recipes?.filter(r=>state.custom.some(entry=>entry.number===r.number))||[];
  if(duplicates.length){
   confirmAction('更新已有配方？','将更新编号 '+duplicates.map(r=>r.number).join('、')+' 的配方。低于已有版本的交接包会被拒绝。',()=>applyImport(parsed));
  }else await applyImport(parsed);
 }catch(error){toast('导入未完成：'+error.message)}
}
function sendMcp(item){
 const data=mcpExport(item);
 if(!serverReady){saveFile(item.number+'.recipe.json',new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));return;}
 fetch('/api/recipes',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data)})
 .then(async r=>{if(!r.ok)throw Error((await r.json()).error||'同步失败');toast('已同步到本机 MCP · '+item.number)})
 .catch(e=>toast(e.message));
}

function renderSplit(item,token){
 const splitKey=key.split('~')[1];
 const editing=splitKey?get(splitKey):null;
 const t=detailHead('拆分与风格入库',item.title+' · '+fmt(item.duration)+' · '+item.ratio,A('‹ 返回整片',url('card',item.id)));
 const box=E('div',undefined,'mediaBox');
 const left=panel(box);
 let active=null, uri='',stop=()=>{};
 cleanup=()=>stop();
 source(item).then(value=>{
  if(stamp!==token)return;
  uri=value;
  if(!value){box.append(E('p','源视频未找到，请重新上传。'));return;}
  const out=player(box,value,artPoster(item),{start:editing?.start||0});active=out.video;stop=out.stop;
 });
 const msg=small('可先扫描画面变化候选，再确认要保存的区间。');
 const points=stack();
 const section=panel(E('h2','定位变化'),actions(B('扫描候选切点',async e=>{
  if(!uri){toast('视频还在加载');return;}
  const b=e.currentTarget;b.disabled=true;msg.textContent='取样中…';points.replaceChildren();
  try{
   const list=await scan(uri,item.duration,()=>stamp===token);if(stamp!==token)return;
   msg.textContent=list.length?'找到 '+list.length+' 个候选点。请按画面确认。':'未发现明显画面变化，可使用手动时间码。';
   for(const cut of list)points.append(join(E('div',undefined,'rowitem'),E('strong',fmt(cut),'num'),actions(B('定位',()=>seek(cut)),B('设为起点',()=>from.value=cut),B('设为终点',()=>to.value=cut))));
  }catch(err){if(stamp===token)msg.textContent=err.message}finally{b.disabled=false}
 })),msg,points);
 function seek(value){if(active){active.pause();active.currentTime=Math.min(value,item.duration)}}
 const name=input('text',editing?.title||'');name.placeholder='例如 标题错峰入场';name.maxLength=80;
 const description=E('textarea');description.value=editing?.desc||'';description.placeholder='写下观察到的运动、节奏或构图';
 const from=input('number',editing?.start??0),to=input('number',editing?.end??Math.min(3,item.duration));
 for(const n of [from,to]){n.min='0';n.max=String(item.duration);n.step='any'}
 const choices=select(Object.keys(T.entries).filter(k=>T.entries[k].tertiary).map(k=>[k,T.path(k)]),editing?T.leaf(editing):'shot.feature.other');
 const code=input('text',editing?.number||recipeNumber());code.maxLength=42;code.setAttribute('spellcheck','false');
 const draftBox=E('div',undefined,'recipe-editor');
 const fields=Object.fromEntries(AN.sections.map(([k,title])=>{
  const a=E('textarea');a.value=editing?.fields?.[k]||'';a.maxLength=k==='prompt'?5000:1600;
  a.setAttribute('aria-label',title);return [k,a]
 }));
 const draft=E('details',undefined,'recipe-draft');
 draft.open=!!editing?.fields;
 draft.append(E('summary','编辑完整配方信息'),draftBox);
 for(const [k,label] of AN.sections)draftBox.append(field(label,fields[k]));
 const draftStatus=small(editing?.fields?'修改后确认保存。':'点击分析可从所选区间生成草稿，也可逐项手填。');
 const analyze=B('分析视频并生成配方卡',async e=>{
  const b=e.currentTarget;
  try{
   if(!uri)throw Error('视频还在加载');
   const [start,end]=times();b.disabled=true;draftStatus.textContent='正在抽帧分析所选区间…';
   const res=await collectAnalysis(uri,{start,end,ratio:item.ratio,width:item.width,height:item.height},()=>stamp===token);
   if(stamp!==token)return;
   for(const [k,value] of Object.entries(res.description)){if(!fields[k].value.trim())fields[k].value=value}
   if(!fields.prompt.value.trim())fields.prompt.value='在 '+start.toFixed(3)+'–'+end.toFixed(3)+' 秒范围内核对画面、字轨、动效与声音。按上方已确认字段重建；待确认字段先查原片。';
   if(!name.value.trim())name.value=item.title+' · '+fmt(start)+'–'+fmt(end);
   const inferred=res.cuts.length>=2?'cut.match.other':'shot.feature.other';if(!editing&&choices.value==='shot.feature.other')choices.value=inferred;
   draft.open=true;draftStatus.textContent='生成 '+res.count+' 帧取样的草稿。已手填的字段保留，请复听声音并核对推断。';
  }catch(err){if(stamp===token)draftStatus.textContent=err.message}
  finally{b.disabled=false}
 },'secondary');
 const ref=select([['','暂不关联'],...allItems().filter(x=>x.kind==='module'&&x.executable&&!isHidden(x)).map(x=>[x.id,x.title])],editing?.refs?.[0]||'');
 function times(){
  if(from.value===''||to.value==='')throw Error('请输入完整的起止时间');
  const a=Number(from.value),b=Math.min(Number(to.value),item.duration);
  if(!Number.isFinite(a)||!Number.isFinite(b)||a<0||b-a<.10||Number(to.value)>item.duration+.005)throw Error('请输入有效区间，至少 0.10 秒且不超出原片');
  return [a,b];
 }
 const form=panel(E('h2',editing?'修改已入库分段':'保存风格分段'),field('配方名称',name),field('配方编号',code),field('风格观察',description),
  join(E('div',undefined,'formgrid'),field('起点 秒',from),field('终点 秒',to)),
  actions(B('当前帧设起点',()=>{if(active)from.value=active.currentTime.toFixed(3)}),B('当前帧设终点',()=>{if(active)to.value=active.currentTime.toFixed(3)})),
  join(E('div',undefined,'formgrid'),field('剪辑职责',choices),field('关联已有配方',ref)),sep(),actions(analyze),draftStatus,draft,sep(),
  actions(B('循环试播选段',()=>{
   try{
    if(!uri)throw Error('视频还在加载');
    const [a,b]=times();stop();
    const out=player(box,uri,artPoster(item),{start:a,end:b,loop:true});active=out.video;stop=out.stop;
    active.play().catch(()=>{});
   }catch(err){toast(err.message)}
  }),B('确认入库',async()=>{
   try{
    if(!name.value.trim())throw Error('请填写配方名称');
    const [a,b]=times();
    const number=code.value.trim().toUpperCase();
    if(!/^[A-Z0-9][A-Z0-9._-]{2,41}$/.test(number))throw Error('编号需要 3–42 位英文字母、数字或连字符');
    if(state.custom.some(x=>x!==editing&&x.number===number))throw Error('编号已存在，请改用其他编号');
    const recipe=Object.fromEntries(Object.entries(fields).map(([k,n])=>[k,n.value.trim()]));
    if(!recipe.prompt&&!recipe.visual&&!recipe.shot&&!description.value.trim())throw Error('请先生成配方草稿，或写下镜头与执行要点。');
    if(!recipe.evidence)recipe.evidence='人工确认选段 '+fmt(a)+'–'+fmt(b)+'。';
    if(!recipe.uncertain)recipe.uncertain='源工程图层、字体与缓动曲线需另行确认。';
    const x={id:editing?.id||'f:'+id(),origin:'own',kind:'segment',category:'分段参考',tax:choices.value,title:name.value.trim(),key:'local-segment',number,fields:recipe,desc:description.value.trim()||recipe.visual||'按原片时间码保存的参考风格。',version:String(Number(editing?.version||0)+1),start:a,end:b,videoId:item.id,refs:ref.value?[ref.value]:[]};
    if(editing){state.custom=state.custom.map(o=>o===editing?x:o);delete state.overrides[x.id]}else state.custom.unshift(x);
    const ok=await persist();go('card',x.id);toast(ok?'已入库，可从分段参考检索':'已加入本次会话，浏览器未能保存');
   }catch(err){toast(err.message)}
  },'primary')));
 const known=allItems().filter(x=>x.videoId===item.id);
 if(known.length)left.append(E('h3','已入库分段'),...known.map(x=>join(E('div',undefined,'rowitem'),A(x.title,url('card',x.id)),small(fmt(x.start)+'–'+fmt(x.end)))));
 $screen.append(t,join(E('div',undefined,'detail'),left,stack(section,form)));
}
const controlNames={direction:'方向',count:'画卡数量',cardSize:'画卡尺寸',cornerRadius:'圆角',gap:'间距',speed:'动效速度',hold:'停留',seconds:'轮换间隔',stagger:'错峰',offset:'位置偏移',bigScale:'突出比例',perspective:'透视强度',radiusX:'水平半径',radiusY:'垂直半径',fit:'模板适配',flow:'流向',start:'主标题起始帧',span:'单词进入帧数',rise:'文字位移',blur:'模糊量',subStart:'副标题起始帧',subGap:'副标题词间帧数'};
function renderStudio(p,token){
 if(!p){
  $screen.append(head('图文制作','从一个预设开始，替换素材和文字。'),empty('打开一个制作项目',nativeReady?'可进入完整原生编辑器。':'单文件预览提供轻量制作。完整原生编辑器随本机工作台启动。',actions(B('＋ 新建项目',()=>nativeReady?openNative():launcherNotice(),'primary'),A('浏览资源',url('library')))));return;
 }
 selectedClip=Math.max(0,Math.min(selectedClip,p.clips.length-1));
 const clip=p.clips[selectedClip];
 const hasOldRenderer=c=>!String(c.version).includes(c.engine==='motion'?D.versions.motion:D.versions.shot);
 const mediaBank=new Map(),missing=new Set();
 let live=true,raf=0,playing=false,activeInStage=-1,cacheLoad=Promise.resolve(),playButton=null,recordButton=null;
 const panelLayer=E('div',undefined,'stage-area'),can=E('canvas');
 [can.width,can.height]=R.dimensions(p.ratio,720);
 panelLayer.append(can);
 const timeline=E('div',undefined,'timeline');
 const range=input('range',time);
 range.className='range';range.min='0';range.step='0.0333333';range.setAttribute('aria-label','项目播放进度');
 const clock=E('output');
 const alerts=E('p','','notice');
 const duration=()=>p.clips.reduce((sum,c)=>sum+c.duration,0);
 const startOf=i=>p.clips.slice(0,i).reduce((sum,c)=>sum+c.duration,0);
 function rebuildTimeline(){
  timeline.replaceChildren();
  for(const [i,c] of p.clips.entries()){
   const b=B(c.title+' · '+c.duration.toFixed(1)+'s',()=>{
    selectedClip=i;time=startOf(i);pause();draw();
   },'clip');
   b.style.flexBasis=Math.min(280,Math.max(105,c.duration*31))+'px';
   b.setAttribute('aria-pressed',String(i===selectedClip));timeline.append(b);
  }
  range.max=String(duration());
 }
 const banner=join(E('div',undefined,'section-head'),E('h2',p.name),actions(A('‹ 我的项目',url('projects')),B('复制项目配方',()=>copy(C.projectText(p,state.assets)),'secondary'),B('导出项目交接包',()=>exportHandoff('project',p))));
 const canvasPanel=panel(banner,panelLayer,actions(),range,clock,alerts,sep(),E('h2','项目顺序'),timeline);
 const buttons=canvasPanel.children[2];
 const props=panel(E('h2','片段设置'));
 const left=panel(E('h2','项目素材'));
 if(p.references?.length){left.append(E('h3','关联配方'));for(const r of p.references){const item=get(r.id);left.append(actions(item?A(item.title,url('card',item.id)):small('历史参考'),B('复制',()=>copy(r.recipe))))}}
 const panes=join(E('div',undefined,'studio'),left,canvasPanel,props);
 canvasPanel.classList.add('canvas-panel');
 $screen.append(panes);
 function update(fn,withDraw=false,redrawClip=false){
  fn();p.updated=Date.now();const saved=persist();
  if(withDraw){pause();draw();return saved;}
  if(redrawClip)rebuildTimeline();
  paintAt(time);return saved;
 }
 function bindMediaFile(file){
  return rememberFile(file,file.type.startsWith('video/')?'video':'image');
 }
 function loadLocal(k){
  if(mediaBank.has(k))return mediaBank.get(k);
  const task=assetURL(k).then(uri=>{
   if(!uri){missing.add(k);return null}
   if(state.assets[k]?.kind!=='video')return loadPicture(uri).then(img=>{if(!img)missing.add(k);return img;});
   return new Promise(resolve=>{
    const v=E('video');v.preload='auto';v.muted=true;v.playsInline=true;
    const finish=x=>{clearTimeout(timer);v.onloadeddata=null;v.onerror=null;if(!x)missing.add(k);resolve(x)};
    const timer=setTimeout(()=>finish(null),8000);
    v.onerror=()=>finish(null);v.onloadeddata=()=>finish(v);v.src=uri;
   });
  });
  mediaBank.set(k,task);return task;
 }
 let sources=[],demoList=[];
 function reloadMedia(){
  cacheLoad=Promise.all([demos(),Promise.all(p.clips.map(c=>Promise.all(c.assets.map(loadLocal))))]).then(([d,s])=>{
   if(stamp!==token||!live)return;
   demoList=d;sources=s;
   if(missing.size)alerts.textContent='部分本地素材无法读取。请重新导入并移除失效的槽位。';
   if(!playing)paintAt(time);
  }).catch(error=>{if(live)alerts.textContent=error.message});
  return cacheLoad;
 }
 function pause(){
  playing=false;cancelAnimationFrame(raf);for(const group of sources)for(const x of group||[])x?.pause?.();
  if(playButton)playButton.textContent='▶ 播放';
 }
 function paintAt(position){
  if(!live)return;
  const t=Math.max(0,Math.min(position,Math.max(0,duration()-.001)));
  let i=0,start=0;
  for(;i<p.clips.length-1&&t>=start+p.clips[i].duration;i++)start+=p.clips[i].duration;
  if(activeInStage!==i){for(const v of sources[activeInStage]||[])v?.pause?.();activeInStage=i;}
  const c=p.clips[i],local=t-start;
  const imgs=c.assets.length?(sources[i]||[]):demoList;
  for(const v of imgs){
   if(v?.tagName!=='VIDEO'||v.readyState<2)continue;
   const target=Number.isFinite(v.duration)&&v.duration>.01?local%v.duration:local;
   if(Math.abs(v.currentTime-target)>(playing?.16:.065)){try{v.currentTime=target}catch{}}
   if(playing&&v.paused)v.play().catch(()=>{});
   if(!playing&&!v.paused)v.pause();
   v.onseeked=()=>{if(!playing&&live)paintAt(time)};
  }
  if(hasOldRenderer(c)){
   const context=can.getContext('2d');context.fillStyle='#e5e9f2';context.fillRect(0,0,can.width,can.height);
   alerts.textContent='此片段使用其他版本的预设，请用对应版工作台打开。已保存的配方仍可复制。';
  }else try{R.paint(can,c,local,imgs)}catch(e){alerts.textContent='此参数组合无法绘制：'+e.message}
  range.value=String(t);clock.textContent=fmt(t)+' / '+fmt(duration());
 }
 function playFrom(position){
  pause();time=position;const base=performance.now()-time*1000;playing=true;playButton.textContent='暂停';
  const drawFrame=ms=>{
   if(!live||!playing)return;
   time=(ms-base)/1000;
   if(time>=duration()){
    if(recording){paintAt(duration());pause();return}
    time=duration();paintAt(time);pause();return;
   }
   paintAt(time);raf=requestAnimationFrame(drawFrame);
  };
  raf=requestAnimationFrame(drawFrame);
 }
 playButton=B('▶ 播放',()=>playing?pause():playFrom(time>=duration()-.03?0:time),'primary');
 range.oninput=()=>{if(recording)return;pause();time=Number(range.value);paintAt(time)};
 const stageRatio=drop('画幅',['16:9','9:16','1:1','4:5','3:4'],p.ratio,v=>update(()=>{p.ratio=v},true));
 buttons.append(playButton,B('回到开头',()=>{pause();time=0;paintAt(0)}));
 recordButton=B('导出预览视频',()=>exportPreview(),'secondary');
 buttons.append(recordButton);
 function canRecord(){return typeof MediaRecorder==='function'&&typeof can.captureStream==='function'}
 if(!canRecord())recordButton.disabled=true;
 async function exportPreview(){
  if(recording||!canRecord())return;
  await cacheLoad;
  if(!live)return;
  if(missing.size){toast('请先补齐本地素材');return}
  if(p.clips.some(hasOldRenderer)){toast('此项目包含其他版本的预设，请用对应版工作台打开');return}
  if(duration()>60){toast('预览导出最多 60 秒，请缩短项目时长');return}
  const type=['video/mp4;codecs=avc1.42001f','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'].find(t=>MediaRecorder.isTypeSupported(t));
  if(!type){toast('当前浏览器没有可用的视频编码器');return}
  const parts=[];let stream,recorder;
  try{
   stream=can.captureStream(30);recorder=new MediaRecorder(stream,{mimeType:type,videoBitsPerSecond:2500000});
  }catch(e){stream?.getTracks().forEach(t=>t.stop());toast('无法启动编码：'+e.message);return}
  recording=true;recordButton.disabled=true;playButton.disabled=true;range.disabled=true;
  for(const b of $screen.querySelectorAll('button,input,select,textarea'))if(!b.disabled){b.disabled=true;b.dataset.recordLock='yes'}
  const release=()=>{
   recording=false;stream.getTracks().forEach(t=>t.stop());recordButton.disabled=false;playButton.disabled=false;range.disabled=false;
   for(const b of $screen.querySelectorAll('[data-record-lock]')){b.disabled=false;delete b.dataset.recordLock}
  };
  recorder.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};
  recorder.onerror=()=>{release();toast('导出中断')};
  recorder.onstop=()=>{release();if(!parts.length){toast('没有生成可保存的数据');return}const ext=type.startsWith('video/mp4')?'mp4':'webm';saveFile(p.name+'.'+ext,new Blob(parts,{type}));toast('已导出 '+ext.toUpperCase()+' 预览')};
  try{
   time=0;paintAt(0);recorder.start();playFrom(0);
   setTimeout(()=>{if(recorder.state==='recording')recorder.stop()},Math.ceil(duration()*1000)+170);
   toast('正在按时间轴录制预览');
  }catch(e){release();toast('导出失败：'+e.message)}
 }
 const mediaInput=input('file','');mediaInput.accept='image/png,image/jpeg,image/webp,image/gif,video/*,.mp4,.webm,.mov';mediaInput.multiple=true;mediaInput.hidden=true;
 mediaInput.onchange=async()=>{
  const fileList=Array.from(mediaInput.files);mediaInput.value='';
  if(!fileList.length)return;
  for(const file of fileList){
   if(clip.assets.length>=16){toast('单段最多 16 个素材');break}
   if(file.size>80*1024*1024||!(/^(image\/(png|jpeg|webp|gif)|video\/)/.test(file.type)||/\.(mp4|webm|mov)$/i.test(file.name))){toast('跳过超 80 MB 或无法识别的素材：'+file.name);continue}
   const result=await bindMediaFile(file);clip.assets.push(result.k);
   if(!result.saved)toast('该素材当前会话可用，浏览器未能持久保存：'+file.name);
  }
  await persist();if(stamp===token)draw();
 };
 left.append(B('＋ 导入图片或视频',()=>mediaInput.click(),'primary'),mediaInput,
  small('素材添加到当前片段，可按顺序替换演示内容。'));
 if(!clip.assets.length)left.append(small('当前使用内置演示素材。'));
 for(const [i,k] of clip.assets.entries()){
  const image=E('img');image.alt='';
  assetURL(k).then(uri=>{if(uri&&state.assets[k]?.kind==='image')image.src=uri;else image.hidden=true});
  const remove=B('移除',()=>update(()=>{clip.assets.splice(i,1)},true));
  left.append(join(E('div',undefined,'assetrow'),image,E('span',state.assets[k]?.name||'未绑定素材'),remove));
 }
 left.append(sep(),E('h3','添加一个片段'),B('选择内置预设或配方',()=>{
  const avail=allItems().filter(x=>x.executable&&!isHidden(x));
  const picker=select(avail.map(x=>[x.id,C.sourceNames[x.origin]+' · '+x.title]),'m:carousel');picker.className='inlineSelect';
  const addScene=B('添加到项目',()=>{
   if(!picker.value||p.clips.length>=24){toast('请选择可编辑资源，项目最多 24 段');return}
   const add=C.makeClip(get(picker.value));close();
   update(()=>{p.clips.push(add);selectedClip=p.clips.length-1;time=startOf(selectedClip)},true);
  },'primary');
  dialog('添加片段',field('预设或配方',picker),sep(),actions(addScene,B('取消',close)));
 }));
 const name=textField('项目名称',p.name,value=>update(()=>{p.name=value.trim()||'未命名项目';banner.querySelector('h2').textContent=p.name},false),80);
 const txtFile=input('file','');txtFile.accept='.txt,text/plain';txtFile.hidden=true;
 txtFile.onchange=async()=>{
  const file=txtFile.files[0];txtFile.value='';if(!file)return;
  if(file.size>150000){toast('文字文件最大 150 KB');return}
  try{
   const lines=(await file.text()).split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
   if(!lines.length){toast('文字文件没有可导入内容');return}
   update(()=>{clip.text=lines[0].slice(0,160);clip.subtitle=lines.slice(1).join(' ').slice(0,160);},true);
  }catch(e){toast('文字文件读取失败：'+e.message)}
 };
 props.append(name,stageRatio,sep(),
  E('h3',clip.title),
  number('时长 秒',clip.duration,.6,25,.1,value=>update(()=>{clip.duration=Math.round(value*30)/30;time=Math.min(time,duration()-.003)},false,true)),
  textField('主标题',clip.text,v=>update(()=>{clip.text=v})),
  textField('副标题',clip.subtitle,v=>update(()=>{clip.subtitle=v})),
  actions(B('导入文案 TXT',()=>txtFile.click(),'plain')),txtFile,
  drop('素材适配',[['contain','完整显示'],['cover','填满裁切']],clip.fit,v=>update(()=>{clip.fit=v})),
  join(E('div',undefined,'formgrid'),color('背景色',clip.background,v=>update(()=>{clip.background=v})),color('文字颜色',clip.ink,v=>update(()=>{clip.ink=v}))));
 const definitions=clip.engine==='motion'?MotionUpstream.templates[clip.template]?.controls||[]:[
  ['start',0,180,1],['gap',0,20,1],['span',6,60,1],['rise',0,60,1],['blur',0,40,1],['subStart',0,180,1],['subGap',0,20,.1],
 ].map(([key,min,max,step])=>({type:'slider',key,label:controlNames[key],min,max,step}));
 const parameterList=E('div',undefined,'params');
 const refreshControls=()=>{
  parameterList.replaceChildren(E('h3','动效参数'));
  for(const z of definitions){
   const v=clip.params[z.key];const name=controlNames[z.key]||z.label;
   if(z.visibleWhen){const {key,equals,not}=z.visibleWhen;if(equals!==undefined&&clip.params[key]!==equals||not!==undefined&&clip.params[key]===not)continue}
   const edit=(value,refresh=false)=>{update(()=>{clip.params[z.key]=value});if(refresh)refreshControls()};
   if(z.type==='slider'&&typeof v==='number')parameterList.append(number(name+(z.unit?' '+z.unit:''),v,z.min??-1000,z.max??1000,z.step??1,edit));
   else if(z.options?.length)parameterList.append(drop(name,z.options,String(v),value=>edit(value,true)));
   else if(z.type==='xypad'&&v&&typeof v==='object'){
    parameterList.append(number(name+' X',v.x??0,z.min??-999,z.max??999,z.step??1,x=>edit({...clip.params[z.key],x})),number(name+' Y',v.y??0,z.min??-999,z.max??999,z.step??1,y=>edit({...clip.params[z.key],y})));
   }else if(typeof v==='boolean')parameterList.append(drop(name,[['true','开'],['false','关']],String(v),v=>edit(v==='true',true)));
   else if(z.type==='color')parameterList.append(color(name,v,edit));
  }
 };
 refreshControls();props.append(sep(),parameterList);
 const shift=delta=>{const j=selectedClip+delta;if(j<0||j>=p.clips.length)return;update(()=>{[p.clips[selectedClip],p.clips[j]]=[p.clips[j],p.clips[selectedClip]];selectedClip=j;time=startOf(j)},true)};
 const up=B('片段前移',()=>shift(-1)),down=B('片段后移',()=>shift(1));up.disabled=selectedClip===0;down.disabled=selectedClip===p.clips.length-1;
 const remove=B('移除片段',()=>update(()=>{p.clips.splice(selectedClip,1);selectedClip=Math.min(selectedClip,p.clips.length-1);time=startOf(selectedClip)},true),'danger');
 remove.disabled=p.clips.length===1;
 props.append(sep(),actions(up,down,remove),sep(),actions(
  B('保存项目',()=>persist().then(ok=>toast(ok?'项目已保存':'只保留在本次会话，浏览器保存失败')),'primary'),
  B('另存为自有配方',()=>ask('另存自有配方','输入配方名称',async name=>{
   const snapshot=structuredClone(clip);
   snapshot.assets=[];snapshot.title=name;
   state.custom.unshift({id:'r:'+id(),origin:'own',kind:'module',title:name,key:snapshot.template,category:'视觉表现',ratio:p.ratio,desc:'来自项目「'+p.name+'」的参数快照，可换素材制作。',version:'自有 1.0',snapshot,executable:true});
   await persist();toast('已加入资源库');
  }),'secondary')
 ),small(canRecord()?'预览视频仅导出合成画面，视频素材的音轨静音。':'当前浏览器不可录制预览，请改用支持 Canvas 录制的浏览器。'));
 rebuildTimeline();reloadMedia();
 cleanup=()=>{live=false;pause();for(const group of sources)for(const v of group||[])if(v?.tagName==='VIDEO'){v.removeAttribute('src');v.load()}};
}
window.addEventListener('hashchange',navigateDraw);
async function boot(){
 const browserState=STORE.open();
 if(!D.standalone&&(location.protocol==='http:'||location.protocol==='https:')){
  try{
   const response=await fetch('/api/health',{cache:'no-store',signal:AbortSignal.timeout(3500)});
   if(response.ok){
    const info=await response.json();serverReady=!!info.mcp;nativeReady=!!info.native;
    if(info.previews){
     const media=await fetch('/api/library-assets',{cache:'no-store',signal:AbortSignal.timeout(3500)});
     if(media.ok){
      Object.assign(D.media,await media.json());
      if(D.media['own:source.mp4']){
       for(const sample of C.ownSamples)if(!C.lookup.has(sample.id)){C.cards.push(sample);C.lookup.set(sample.id,sample);}
      }
     }
    }
   }
  }catch{}
 }
 state=await browserState;navigateDraw();
 $('import-handoff')?.addEventListener('click',()=>$('handoff-file').click());
 $('handoff-file')?.addEventListener('change',event=>{
  const file=event.target.files[0];event.target.value='';void selectHandoff(file);
 });
 if(!STORE.available())toast('当前浏览器存储受限，关闭页面前请导出配方或工程 JSON。');
}
void boot();
})();
