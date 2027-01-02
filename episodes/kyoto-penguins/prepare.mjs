import fs from 'node:fs';
import assert from 'node:assert/strict';
import {cuts,captions,storyFrames,fps,locate} from './scene/story.js';
const url=name=>new URL(name,import.meta.url);
const episode=JSON.parse(fs.readFileSync(url('episode.json'),'utf8'));
assert.equal(new Set(cuts.map(c=>c.id)).size,18);
for(const c of cuts){
  assert(c.end>c.start && c.cast.length && c.lines.length);
  for(const frame of [c.start,c.end-1])assert.equal(locate(frame/fps).id,c.id);
}
episode.fps=fps;
episode.voice='audio/local-kyoto-penguins.wav';
const stage=episode.shots[0];
stage.frames=storyFrames+stage.outroFrames;
const time=f=>new Date(Math.round(f*1000/fps)).toISOString().slice(11,23).replace('.',',');
const srt=captions.map(({start,end,text},i)=>{
  assert(end>start && text && start===(captions[i-1]?.end??0));
  return (i+1)+'\n'+time(start)+' --> '+time(end)+'\n'+text+'\n';
}).join('\n');
fs.writeFileSync(url('kyoto-penguins.srt'),srt+'\n');
fs.writeFileSync(url('episode.json'),JSON.stringify(episode,null,2)+'\n');
console.log(cuts.length,'cuts',captions.length,'captions',stage.frames,'frames',stage.frames/fps,'s');
