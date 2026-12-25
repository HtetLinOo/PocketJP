import {read} from './common.mjs';
import {railway} from '../src/railway.js';
import {VERSION} from 'remotion';
import {REVISION} from 'three';
const ep=read(process.argv[2]||'demo');
console.log({remotion:VERSION,three:REVISION,scene:typeof railway,episode:ep.title,seconds:ep.shots.reduce((n,x)=>n+x.frames,0)/ep.fps,voice:ep.voice||'silent'});
