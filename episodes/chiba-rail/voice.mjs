// Verify the original private take before importing it for local preview.
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const target=fileURLToPath(new URL('../../public/audio/local-chiba-rail.m4a',import.meta.url));
const original=process.argv[2] || path.join(os.homedir(),'Downloads','Recording (8).m4a');
const source=fs.existsSync(target)?target:original;
if(!fs.existsSync(source)){
  throw Error('Save Recording (8).m4a to Downloads or run node episodes/chiba-rail/voice.mjs "C:\\Audio\\Recording (8).m4a"');
}
const hash='fb0ed40823fadbb3d30953ae84a118060da2b0821060ae24bae31c1180853251';
if(!fs.statSync(source).isFile() || createHash('sha256').update(fs.readFileSync(source)).digest('hex')!==hash){
  throw Error('Expected the original 73.64 second recording. No files overwritten. Check '+source);
}
if(source!==target){
  fs.mkdirSync(path.dirname(target),{recursive:true});
  fs.copyFileSync(source,target,fs.constants.COPYFILE_EXCL);
}
console.log('Voice ready. Run npm run preview -- chiba-rail');
