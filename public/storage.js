'use strict';
(function(root){
const DB='dual-video-library-v1';
const fallback=DB+':fallback';
let db;
let durable=false;
function call(store,mode,execute){
 return new Promise((resolve,reject)=>{
  if(!db){reject(Error('浏览器本地数据库不可用'));return}
  const tx=db.transaction(store,mode);const req=execute(tx.objectStore(store));
  tx.oncomplete=()=>resolve(req.result);tx.onabort=tx.onerror=()=>reject(tx.error||req.error);
 });
}
function initial(){
 return {folders:[],projects:[],custom:[],categories:[],overrides:{},hidden:[],assets:{}};
}
const valid=x=>x&&typeof x==='object'&&!Array.isArray(x);
function normalize(candidate){
 const baseline=initial(),src=valid(candidate?.data)?candidate.data:candidate;
 if(!valid(src))return baseline;
 for(const k of Object.keys(baseline)){
  const v=src[k];if(Array.isArray(baseline[k])?Array.isArray(v):valid(v))baseline[k]=v;
 }
 return baseline;
}
function rev(x){return valid(x)&&Number.isFinite(x.updated)?x.updated:0}
async function open(){
 let state,backup;
 try{
  db=await new Promise((resolve,reject)=>{
   const r=indexedDB.open(DB,1);
   r.onupgradeneeded=()=>{r.result.createObjectStore('settings');r.result.createObjectStore('assets')};
   r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('本地数据库正在升级'));
  });
  state=await call('settings','readonly',s=>s.get('main'));
  durable=true;
 }catch{}
 try{backup=JSON.parse(localStorage.getItem(fallback)||'null')}catch{}
 return normalize(backup&&(!state||rev(backup)>rev(state))?backup:state);
}
async function save(state){
 const envelope={updated:Date.now(),data:state};
 if(durable){
  try{await call('settings','readwrite',s=>s.put(envelope,'main'));return true}catch{}
 }
 try{localStorage.setItem(fallback,JSON.stringify(envelope));return true}catch{return false}
}
function saveWithAssets(state,files){
 return new Promise((resolve,reject)=>{
  const tx=db.transaction(['settings','assets'],'readwrite');
  tx.oncomplete=()=>resolve(true);
  tx.onabort=tx.onerror=()=>reject(tx.error||Error('附件和项目未保存'));
  const assets=tx.objectStore('assets');
  for(const [id,file] of files)assets.put(file,id);
  tx.objectStore('settings').put({updated:Date.now(),data:state},'main');
 });
}
const assetRead=id=>call('assets','readonly',s=>s.get(id));
const assetWrite=(id,file)=>call('assets','readwrite',s=>s.put(file,id));
const assetDelete=id=>call('assets','readwrite',s=>s.delete(id));
root.RecipeStore={open,save,saveWithAssets,assetRead,assetWrite,assetDelete,initial,available:()=>durable};
})(globalThis);
