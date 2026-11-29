'use strict';
const fs=require('node:fs');
const model=require('./model.cjs');
const file=process.argv[2];
if(!file){process.stderr.write('用法：node import-recipe.cjs 配方.recipe.json\n');process.exitCode=1}
else try{console.log('已导入 '+model.saveUser(JSON.parse(fs.readFileSync(file,'utf8'))).join('、'))}
catch(e){console.error(e.message);process.exitCode=1}
