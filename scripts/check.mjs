import {plan} from './explainer/catalog.mjs';
import {read} from './common.mjs';
import {railway} from '../src/railway.js';
import {VERSION} from 'remotion';
import {REVISION} from 'three';
const ep=read(process.argv[2]||'demo');
if(ep.shots.some(s=>s.scene==='explainer')){
  const info=plan(process.argv[2],ep);
  console.log('Explainer template',info.style,'source',ep.shots[0].source,'format',ep.format);
}
console.log({remotion:VERSION,three:REVISION,scene:typeof railway,episode:ep.title,seconds:ep.shots.reduce((n,x)=>n+x.frames,0)/ep.fps,voice:ep.voice||'silent'});
