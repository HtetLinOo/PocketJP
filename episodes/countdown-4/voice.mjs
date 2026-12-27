// Verify the original private take before importing it for local preview.
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const target=fileURLToPath(new URL('../../public/audio/local-countdown-4.m4a',import.meta.url));
const original=process.argv[2] || path.join(os.homedir(),'Downloads','Recording (7).m4a');
const source=fs.existsSync(target)?target:original;
if(!fs.existsSync(source)){
  throw Error('Save Recording (7).m4a to Downloads or run node episodes/countdown-4/voice.mjs "C:\\Audio\\Recording (7).m4a"');
}
const hash='2989264acfcde8557505f8f3aefcd6be2a32b95c1d26dac0e5bc672303493eee';
if(!fs.statSync(source).isFile() || createHash('sha256').update(fs.readFileSync(source)).digest('hex')!==hash){
  throw Error('Expected the original 58.24 second recording. No files overwritten. Check '+source);
}
if(source!==target){
  fs.mkdirSync(path.dirname(target),{recursive:true});
  fs.copyFileSync(source,target,fs.constants.COPYFILE_EXCL);
}
console.log('Voice ready. Run npm run preview -- countdown-4');
