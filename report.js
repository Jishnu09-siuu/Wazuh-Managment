'use strict';
const fs=require('node:fs');
const {analyze}=require('./engine');
try{
  const path=process.argv[2];
  const input=path?JSON.parse(fs.readFileSync(path,'utf8')):require('./examples/demo.json');
  console.log(JSON.stringify({source:path?'LOCAL IMPORT':'SYNTHETIC DEMO',...analyze(input)},null,2));
}catch(error){console.error(error.message);process.exitCode=1}
