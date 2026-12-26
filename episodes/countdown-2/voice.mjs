// Import only the original local take. Never overwrite a take or recalculate cue times.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../../',import.meta.url));
const target=path.join(root,'public','audio','local-countdown-2.m4a');
const supplied=process.argv[2] || path.join(os.homedir(),'Downloads','Recording (3).m4a');
const source=fs.existsSync(target)?target:supplied;
if(!fs.existsSync(source))throw Error('Pass the path to the original recording as the first argument, or put it at '+target);
const info=fs.statSync(source);
if(!info.isFile()||info.size!==1571968)throw Error('Unexpected file size. Check the original 61.55 s recording at '+source);
if(source!==target){
  fs.mkdirSync(path.dirname(target),{recursive:true});
  fs.copyFileSync(source,target,fs.constants.COPYFILE_EXCL);
}
console.log('Local narration ready. Run npm run preview -- countdown-2');
