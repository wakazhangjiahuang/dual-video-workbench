'use strict';
const readline=require('node:readline');
const model=require('./model.cjs');
const protocol='2025-11-25';
const strings={type:'string'};
const schemas=[
 {name:'list_recipe_categories',description:'返回剪辑职责分类树，包含末级。',inputSchema:{type:'object',additionalProperties:false},annotations:{readOnlyHint:true}},
 {name:'search_video_resources',description:'按关键词、来源、分类检索两库与自有配方。来源 motion / shot / own。',inputSchema:{type:'object',properties:{query:strings,origin:{enum:['motion','shot','own']},tax:strings,kind:{enum:['module','audio','segment']},limit:{type:'integer',minimum:1,maximum:45}},additionalProperties:false},annotations:{readOnlyHint:true}},
 {name:'get_video_recipe',description:'按资源 ID 或自有配方编号读取当前版本、来源、字段与中文配方。',inputSchema:{type:'object',properties:{id:strings,style:strings},required:['id'],additionalProperties:false},annotations:{readOnlyHint:true}}
];
const send=x=>process.stdout.write(JSON.stringify(x)+'\n');
const result=(id,value)=>send({jsonrpc:'2.0',id,result:value});
const error=(id,code,message)=>send({jsonrpc:'2.0',id,error:{code,message}});
let ready=false;
function handle(m){
 if(!m||m.jsonrpc!=='2.0'||typeof m.method!=='string')return error(m?.id??null,-32600,'Invalid Request');
 if(!Object.hasOwn(m,'id'))return;
 const {id,method,params={}}=m;
 if(method==='initialize'){
  if(typeof params?.protocolVersion!=='string')return error(id,-32602,'Missing protocolVersion');
  ready=true;
  return result(id,{protocolVersion:['2025-11-25','2025-06-18'].includes(params.protocolVersion)?params.protocolVersion:protocol,capabilities:{tools:{}},serverInfo:{name:'dual-video-library',version:'3.0.0'}});
 }
 if(method==='ping')return result(id,{});
 if(!ready)return error(id,-32002,'Server not initialized');
 if(method==='tools/list')return result(id,{tools:schemas});
 if(method!=='tools/call')return error(id,-32601,'Method not found');
 const args=params.arguments||{};
 try{
  let value;
  if(params.name==='list_recipe_categories')value=model.T.hierarchy();
  else if(params.name==='search_video_resources')value=model.search(args);
  else if(params.name==='get_video_recipe'){
   if(typeof args.id!=='string'||!args.id.trim())throw Error('需要资源 ID 或编号');
   value=model.recipe(args.id,args.style);
  }else return error(id,-32602,'未知工具');
  return result(id,{content:[{type:'text',text:JSON.stringify(value)}]});
 }catch(e){return result(id,{content:[{type:'text',text:e.message}],isError:true});}
}
readline.createInterface({input:process.stdin,crlfDelay:Infinity}).on('line',line=>{
 let m;try{m=JSON.parse(line)}catch{return error(null,-32700,'Parse error')}
 try{handle(m)}catch{return error(m?.id??null,-32603,'Internal error')}
});
