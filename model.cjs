'use strict';
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const runtime=__dirname;
const frontend=path.join(runtime,'public');
const scripts=JSON.parse(fs.readFileSync(path.join(runtime,'public-data.json'),'utf8'));
const ctx=vm.createContext({URL,structuredClone});
for(const name of [...scripts,'data/990-local-assets.js','motion-engine.js','taxonomy.js','analysis.js','catalog.js','handoff.js']){
 vm.runInContext(fs.readFileSync(path.join(frontend,name),'utf8'),ctx,{filename:name});
}
const {DualCatalog:C,RecipeTaxonomy:T,RecipeAnalysis:A}=ctx;
const userDir=path.resolve(process.env.DUAL_LIBRARY_DATA_DIR||path.join(runtime,'user-data'));
const customFile=path.join(userDir,'recipes.json');
function readCustom(){
 try{return JSON.parse(fs.readFileSync(customFile,'utf8'))}
 catch(e){if(e.code==='ENOENT')return [];throw e;}
}
const validateEnvelope=envelope=>ctx.RecipeHandoff.recipes(envelope || {},T,A);
function saveUser(body){
 const incoming=validateEnvelope(body);
 const catalog=new Map(readCustom().map(x=>[x.number,x]));
 for(const row of incoming){
  const old=catalog.get(row.number);
  if(old&&Number(old.version)>Number(row.version))throw Error('版本过旧：'+row.number);
  catalog.set(row.number,row);
 }
 fs.mkdirSync(userDir,{recursive:true});
 const tmp=path.join(userDir,'recipes.'+process.pid+'.tmp');
 try{fs.writeFileSync(tmp,JSON.stringify([...catalog.values()],null,2),{mode:0o600});fs.renameSync(tmp,customFile)}
 finally{if(fs.existsSync(tmp))fs.unlinkSync(tmp)}
 return incoming.map(x=>x.number);
}
function removeUser(number){
 const orig=readCustom();
 const rest=orig.filter(x=>x.number!==number);
 if(rest.length===orig.length)return false;
 const tmp=path.join(userDir,'recipes.'+process.pid+'.tmp');
 try{fs.writeFileSync(tmp,JSON.stringify(rest,null,2),{mode:0o600});fs.renameSync(tmp,customFile)}
 finally{if(fs.existsSync(tmp))fs.unlinkSync(tmp)}
 return true;
}
const summarize=x=>({id:x.id,number:x.number,title:x.title,kind:x.kind,origin:x.origin,tax:T.leaf(x),category:T.path(T.leaf(x)),secondary:T.secondary(x),version:x.version,executable:!!x.executable,native:x.origin==='motion',summary:x.desc||''});
function all(){
 return [...C.cards.filter(x=>x.origin!=='own'),...readCustom().map(x=>({...x,id:x.number,kind:'segment',origin:'own',desc:x.observation}))];
}
function search(args={}){
 const {query='',origin='',tax='',kind=''}=args;
 const cap=Number.isFinite(args.limit)?Math.max(1,Math.min(45,Math.floor(args.limit))):20;
 const term=String(query).toLowerCase().trim();
 const list=all().filter(x=>{
  const t=T.leaf(x);
  return (!term||[x.id,x.number,x.title,x.key,x.desc,T.path(t),x.family].filter(Boolean).join(' ').toLowerCase().includes(term))
  &&(!origin||x.origin===origin)&&(!kind||x.kind===kind)
  &&T.matches(x,tax);
 });
 return {count:list.length,items:list.slice(0,cap).map(summarize)};
}
function recipe(itemId,style){
 const item=all().find(x=>x.id===itemId||x.number===itemId||x.key===itemId);
 if(!item)throw Error('没有找到指定的资源或编号');
 if(item.origin==='own')return {...summarize(item),sourceTitle:item.sourceTitle,time:{start:item.start,end:item.end},fields:item.fields,recipe:C.recipe(item),refs:item.refs};
 const variant=C.styleOf(item,style);
 return {...summarize(item),media:variant?.video||item.audio||null,source:item.originalSource||null,selectedStyle:variant?.key||null,recipe:C.recipe(item,style)};
}
const parseHandoff=body=>ctx.RecipeHandoff.parse(body,T,A,C);
module.exports={T,search,recipe,saveUser,removeUser,validateEnvelope,parseHandoff,H:ctx.RecipeHandoff,C};
