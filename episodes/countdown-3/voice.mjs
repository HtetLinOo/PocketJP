// Verify the original private take before importing it for local preview.
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const target=fileURLToPath(new URL('../../public/audio/local-countdown-3.m4a',import.meta.url));
const original=process.argv[2] || path.join(os.homedir(),'Downloads','Recording (6).m4a');
const source=fs.existsSync(target)?target:original;
if(!fs.existsSync(source)){
  throw Error('Save Recording (6).m4a to Downloads or run node episodes/countdown-3/voice.mjs "C:\\Audio\\Recording (6).m4a"');
}
const hash='9b9c7f4c13ff5dd711d7b5d5ad994dbee2fe40cd428666187a6585b7eb571514';
if(!fs.statSync(source).isFile() || createHash('sha256').update(fs.readFileSync(source)).digest('hex')!==hash){
  throw Error('Expected the original 62.40 second recording. No files overwritten. Check '+source);
}
if(source!==target){
  fs.mkdirSync(path.dirname(target),{recursive:true});
  fs.copyFileSync(source,target,fs.constants.COPYFILE_EXCL);
}
console.log('Voice ready. Run npm run preview -- countdown-3');
