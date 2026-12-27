// Import the local take associated with this timeline. Never overwrite a recording.
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../../',import.meta.url));
const target=path.join(root,'public','audio','local-yokohama-2027.m4a');
const supplied=process.argv[2]||path.join(os.homedir(),'Downloads','Recording (5).m4a');
const src=fs.existsSync(target)?target:supplied;
if(!fs.existsSync(src))throw Error('Pass the original M4A path, e.g. node episodes/yokohama-2027/voice.mjs "C:\\Audio\\Recording (5).m4a"');
if(!fs.statSync(src).isFile()||createHash('sha256').update(fs.readFileSync(src)).digest('hex')!=='f1ff4464252ce0f4b15a6676c57d85f902de41acb7e1a0a2b532313c14bfd8ac'){
  throw Error('This file does not match the 56.28 s take: '+src+'. No files overwritten. Use the original Recording (5).m4a.');
}
if(src!==target){
  fs.mkdirSync(path.dirname(target),{recursive:true});
  fs.copyFileSync(src,target,fs.constants.COPYFILE_EXCL);
}
console.log('Local voice ready. Run npm run preview -- yokohama-2027');
