import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import {createRequire} from 'node:module';
import path from 'node:path';
import {read} from './common.mjs';
const [mode,id='demo',...flags]=process.argv.slice(2);
if(!['preview','final'].includes(mode))throw Error('Invalid render mode');
const props={...read(id),preview:mode==='preview'};
fs.mkdirSync('out',{recursive:true});
const preview='out/'+id+'-preview.mp4';
const proof='out/'+id+'-preview.json';
if(!props.preview){
  if(!flags.includes('--approved')||!fs.existsSync(preview)||!fs.existsSync(proof)) throw Error('Review the preview first. Then use npm run final -- '+id+' --approved');
  if(fs.readFileSync(proof,'utf8')!==JSON.stringify({...props,preview:true}))throw Error('Episode has changed. Review a fresh preview.');
}
const req=createRequire(import.meta.url);
const pkg=req.resolve('@remotion/cli/package.json');
const cli=path.resolve(path.dirname(pkg),JSON.parse(fs.readFileSync(pkg)).bin.remotion);
const target='out/'+id+'-'+mode+'.mp4';
const file='out/'+id+'-'+mode+'-props.json';
fs.writeFileSync(file,JSON.stringify(props));
if(props.preview) fs.rmSync(proof,{force:true});
const concurrency=props.preview&&props.fullSizePreview?5:2;
const args=[cli,'render','src/index.jsx','PocketJP',target,'--props='+file,'--codec=h264','--crf='+(props.preview?17:16),'--concurrency='+concurrency,'--overwrite'];
if(process.env.CHROME_PATH)args.push('--browser-executable='+process.env.CHROME_PATH);
const result=spawnSync(process.execPath,args,{stdio:'inherit'});
if(result.error)throw result.error;
if(result.status!==0)process.exit(result.status??1);
if(props.preview)fs.writeFileSync(proof,JSON.stringify(props));
