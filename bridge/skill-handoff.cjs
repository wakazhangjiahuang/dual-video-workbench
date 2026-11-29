'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const model = require('../model.cjs');

function read(file) {
 if (fs.statSync(file).size > model.H.MAX_FILE) throw Error('交接文件超出大小限制');
 return JSON.parse(fs.readFileSync(file,'utf8'));
}
function writeJSON(file, value) {
 fs.writeFileSync(file, JSON.stringify(value,null,2) + '\n', {flag:'wx'});
}
function unpack(input, destination) {
 const body = read(input);
 const parsed = model.parseHandoff(body);
 const temporary = fs.mkdtempSync(path.join(path.dirname(path.resolve(destination)), '.handoff-'));
 try {
  const media = [];
  for (const [id, attachment] of parsed.assets) {
   const buffer = Buffer.from(attachment.data, 'base64');
   if (buffer.length !== attachment.size) throw Error('附件字节数不一致');
   const extensions = {'video/quicktime':'mov','video/x-m4v':'m4v','image/jpeg':'jpg'};
   const ext = extensions[attachment.type] || attachment.type.split('/')[1];
   const filename = 'media-' + (media.length + 1) + '.' + ext;
   fs.writeFileSync(path.join(temporary,filename), buffer,{flag:'wx'});
   media.push({id, name:attachment.name, filename, type:attachment.type, sha256:crypto.createHash('sha256').update(buffer).digest('hex')});
  }
  const task = parsed.kind === 'project'
   ? {kind:parsed.kind,project:parsed.project,instructions:model.C.projectText(parsed.project,Object.fromEntries(media.map(asset=>[asset.id,asset]))),media,missingLegacy:parsed.missingLegacy}
   : {kind:parsed.kind,recipes:parsed.recipes,media,sources:Object.fromEntries(parsed.sources),needsOriginal:parsed.legacy};
  writeJSON(path.join(temporary,'skill-input.json'),task);
  if (fs.existsSync(destination)) throw Error('解包目录已存在，请使用新的目录');
  fs.renameSync(temporary,destination);
  console.log(path.join(destination,'skill-input.json'));
 } finally {
  if (fs.existsSync(temporary)) fs.rmSync(temporary,{recursive:true});
 }
}
function revise(input, patch, destination) {
 const body = read(input);
 const before = model.parseHandoff(body);
 if (before.kind !== 'recipe') throw Error('此入口接收分段配方校正');
 const delta = read(patch);
 if (!delta || typeof delta !== 'object' || !Object.hasOwn(delta,'number')) throw Error('缺少配方编号');
 const row = body.recipes.find(item=>item.number===delta.number);
 if (!row) throw Error('找不到要校正的配方编号');
 for (const name of ['title','tax','start','end','observation','refs']) {
  if (Object.hasOwn(delta,name)) row[name]=delta[name];
 }
 row.fields = {...row.fields,...delta.fields};
 const oldVersion=Number(row.version || '1');
 row.version = String((Number.isSafeInteger(oldVersion)&&oldVersion>=1 ? oldVersion : 1)+1);
 const after=model.parseHandoff(body);
 if (after.kind !== 'recipe') throw Error('配方类型发生变化');
 const content=JSON.stringify(body);
 if (Buffer.byteLength(content)>model.H.MAX_FILE) throw Error('校正后超出交接包限制');
 fs.writeFileSync(destination,content,{flag:'wx'});
 console.log(destination);
}

try {
 const [action,input,third,fourth] = process.argv.slice(2);
 if (action === 'unpack' && input && third && !fourth) unpack(input,third);
 else if (action === 'revise' && input && third && fourth) revise(input,third,fourth);
 else throw Error('用法：skill-handoff.cjs unpack 输入.json 输出目录，或 revise 输入.json 修改.json 输出.json');
} catch (error) {
 console.error(error.message);
 process.exitCode = 1;
}
