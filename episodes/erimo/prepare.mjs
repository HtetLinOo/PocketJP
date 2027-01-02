// Run node episodes/erimo/prepare.mjs after retiming scene/story.js.
// Copy the finished mix to public/audio/local-erimo.wav. Never commit the WAV.
import fs from 'node:fs';
import {cuts,duration,locate,storyFrames,fps} from './scene/story.js';
const file=name=>new URL(name,import.meta.url);
const ep=JSON.parse(fs.readFileSync(file('episode.json'),'utf8'));
const s=ep.shots[0];
ep.title='ငါးဖမ်းဖို့ သစ်ပင်စိုက်ခဲ့ကြတဲ့ တံငါသည်တွေ';
ep.fps=fps;
ep.voice='audio/local-erimo.wav';
s.frames=storyFrames+s.outroFrames;
let expected=0;
for(const [a,b,text] of cuts.flatMap(c=>c.captions)){
  if(a!==expected||b<=a||!text||!Number.isInteger(b))throw Error('Check caption at '+a);
  expected=b;
}
if(expected!==storyFrames)throw Error('Missing last line');
s.renderSettings={concurrency:1,timeoutMs:90000};
for(let f=0;f<s.frames-s.outroFrames;f++){
  const {line,u}=locate(f/30);
  if(!line || u<0 || u>1 || !Number.isFinite(u))throw Error('Missing cue at '+f);
}
// The template paints its own yellow captions above the social UI.
fs.writeFileSync(file('episode.json'),JSON.stringify(ep,null,2)+'\n');
fs.writeFileSync(file('narration.txt'),cuts.map(c=>c.voice).join('\n\n')+'\n');
const time=f=>new Date(Math.round(f*1000/30)).toISOString().slice(11,23).replace('.',',');
fs.writeFileSync(file('erimo.srt'),cuts.flatMap(s=>s.captions).map(([a,b,t],i)=>
  (i+1)+'\n'+time(a)+' --> '+time(b)+'\n'+t+'\n').join('\n')+'\n');
console.log(cuts.map(c=>c.id+' '+c.start/30).join(' / '),duration);
