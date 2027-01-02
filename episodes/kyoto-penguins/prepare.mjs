import fs from 'node:fs';
import assert from 'node:assert/strict';
import {cuts,storyFrames,fps,locate} from './scene/story.js';
const url=name=>new URL(name,import.meta.url);
const episode=JSON.parse(fs.readFileSync(url('episode.json'),'utf8'));
assert.equal(new Set(cuts.map(c=>c.id)).size,cuts.length);
for(const c of cuts){
  assert(c.end>c.start && c.cast.length && c.caption && c.voice);
  for(const frame of [c.start,c.end-1])assert.equal(locate(frame/fps).id,c.id);
}
episode.title='ပင်ဂွင်းတွေရဲ့ အချစ်ရေးကို လိုက်မှတ်ရင်း…';
episode.fps=fps;
const stage=episode.shots[0];
stage.frames=storyFrames+stage.outroFrames;
stage.renderSettings={concurrency:1,timeoutMs:90000};
fs.writeFileSync(url('episode.json'),JSON.stringify(episode,null,2)+'\n');
fs.writeFileSync(url('narration.txt'),cuts.map(c=>c.voice).join('\n\n')+'\n');
console.log(cuts.length,'cuts, temporary seconds',storyFrames/fps,'+',stage.outroFrames/fps);
