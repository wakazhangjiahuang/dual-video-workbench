'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {T,C,H,parseHandoff} = require('../model.cjs');
const vm = require('node:vm');

const context = vm.createContext({});
for (const file of ['000-core.js','990-local-assets.js']) {
 vm.runInContext(fs.readFileSync(path.join(__dirname,'../public/data',file),'utf8'), context);
}
const files=Object.values(context.RecipeData.media);
assert.equal(C.motionCount,248);
assert.equal(C.shotCount,124);
assert.equal(files.filter(name=>name.endsWith('.mp4')).length,398);
assert.equal(C.lookup.size,C.cards.length);
for (const file of new Set(files)) {
 assert.match(file,/^\.\/previews\/(motion|shot)\/[a-z0-9_-]+\.(jpg|mp4)$/i);
 assert(fs.statSync(path.join(__dirname,'../_site',file)).size>0,file);
}
for (const item of C.cards.filter(card=>card.executable)) {
 const clip=C.makeClip(item);
 const project={id:'CHECK-001',name:'默认参数兼容',ratio:'16:9',clips:[clip]};
 const recovered=parseHandoff(H.envelope('project',{project},[]));
 assert.equal(JSON.stringify(recovered.project.clips[0].params),JSON.stringify(clip.params),item.id);
}
assert(T.entries['type.kinetic.blur']);
assert(C.recipe(C.lookup.get('s:blur-slide')).includes('错峰'));
assert(!fs.existsSync(path.join(__dirname,'../_site/previews/own')));
console.log('398 个 MP4、卡片 ID、渲染默认值与公开目录校验通过。');
