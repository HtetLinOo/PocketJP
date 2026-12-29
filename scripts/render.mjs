import fs from 'node:fs';
import {plan} from './explainer/catalog.mjs';
import {prepareStage} from './explainer/stage.mjs';
import {spawn} from 'node:child_process';
import {createRequire} from 'node:module';
import path from 'node:path';
import {read} from './common.mjs';
const [mode,id='demo',...flags]=process.argv.slice(2);
if(!['preview','final'].includes(mode))throw Error('Invalid render mode');
const props={...read(id),preview:mode==='preview'};
const template=props.shots.some(s=>s.scene==='explainer')?plan(id,props):null;
if(template)props.templateFingerprint=template.fingerprint;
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

if(props.preview) fs.rmSync(proof,{force:true});
// Single-stage WebGL episodes may opt into a smaller browser pool.
const settings=template?props.shots[0].renderSettings:undefined;
const concurrency=settings?.concurrency??(props.preview&&props.fullSizePreview?5:2);
const args=[cli,'render','src/index.jsx','PocketJP',target,'--props='+file,'--codec=h264','--crf='+(props.preview?17:16),'--concurrency='+concurrency,'--overwrite'];
if(settings?.timeoutMs)args.push('--timeout='+settings.timeoutMs);
if(template||props.shots.some(s=>s.scene==='ogikubo'))args.push('--gl=swangle');
if(process.env.CHROME_PATH)args.push('--browser-executable='+process.env.CHROME_PATH);
const stage=template?prepareStage(template):null;
try{
  // Only the transient CLI props contain the staging directory. The approval file binds to the scene content.
  const input=stage?{...props,shots:[{...props.shots[0],stageFile:stage.file}]}:props;
  fs.writeFileSync(file,JSON.stringify(input));
  const code=await new Promise((resolve,reject)=>{
    const child=spawn(process.execPath,args,{stdio:'inherit'});
    child.once('error',reject);
    child.once('close',status=>resolve(status??1));
  });
  if(code!==0)process.exitCode=code;
  else if(props.preview)fs.writeFileSync(proof,JSON.stringify(props));
}finally{
  stage?.close();
}
