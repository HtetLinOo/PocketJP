// Run node episodes/erimo/prepare.mjs after retiming scene/story.js.
// Voice is set separately in episode.json once the matching local recording is available.
import fs from 'node:fs';
import {cuts,duration,locate} from './scene/story.js';
const file=name=>new URL(name,import.meta.url);
const ep=JSON.parse(fs.readFileSync(file('episode.json'),'utf8'));
const s=ep.shots[0];
ep.title='ငါးဖမ်းဖို့ သစ်ပင်စိုက်ခဲ့ကြတဲ့ တံငါသည်တွေ';
s.frames=duration*ep.fps+s.outroFrames;
s.renderSettings={concurrency:1,timeoutMs:90000};
for(let f=0;f<s.frames-s.outroFrames;f++){
  const {line,u}=locate(f/30);
  if(!line || u<0 || u>1 || !Number.isFinite(u))throw Error('Missing cue at '+f);
}
// The template paints its own yellow captions above the social UI.
fs.writeFileSync(file('episode.json'),JSON.stringify(ep,null,2)+'\n');
fs.writeFileSync(file('narration.txt'),cuts.map(c=>c.voice).join('\n\n')+'\n');
const time=f=>new Date(Math.round(f*1000/30)).toISOString().slice(11,23).replace('.',',');
fs.writeFileSync(file('erimo-draft.srt'),cuts.flatMap(s=>s.captions).map(([a,b,t],i)=>
  (i+1)+'\n'+time(a)+' --> '+time(b)+'\n'+t+'\n').join('\n')+'\n');
console.log(cuts.map(c=>c.id+' '+c.start/30).join(' / '),duration);
