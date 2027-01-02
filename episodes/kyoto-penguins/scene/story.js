import {phrases,lead,fps,storyFrames} from './cues.js';
export {fps,storyFrames};
export const duration=storyFrames/fps;
const actor=(name,x,size=1,yaw=0,tilt=0,feetY=0)=>({name,x,size,yaw,tilt,feetY});
const marks={
  stakeout:[actor('keeper',0,1.35,-0.15,0.1,0)],
  notes:[actor('keeper',0,1.16,0.18,-0.09,0)],
  reveal:[actor('chie',-1.19,0.94,0.33,0,0),actor('shijo',1.13,0.93,-0.32,0,0)],
  chart:[actor('keeper',-1.24,0.86,0.19,0,0),actor('shijo',1.1,0.84,-0.17,0,0)],
  count:[actor('keeper',0,0.96,0,0.08,0)],
  couple:[actor('chie',-1.08,0.9,0.18,-0.09,0),actor('shijo',1.05,0.9,-0.21,0.09,0)],
  child:[actor('ushiwaka',0,1.94,0.07,0.07,0)],
  entrance:[actor('ane',0,1.17,-0.2,0.06,0)],
  ex:[actor('shijo',-1.17,0.88,0.15,-0.08,0),actor('ane',1.14,0.9,-0.24,0,0)],
  sideeye:[actor('chie',-1.11,0.91,0.15,-0.1,0),actor('shijo',1.13,0.87,-0.22,-0.07,0)],
  friends:[actor('ane',-1.03,0.93,0.19,0,0),actor('ushiwaka',1.35,1.02,-0.22,0.08,0)],
  snack:[actor('ushiwaka',0,2.05,-0.03,-0.07,0)],
  flutter:[actor('daisy',0,1.14,-0.18,0.09,0)],
  crush:[actor('keeper',-1.18,0.85,0.22,-0.13,0),actor('daisy',1.24,0.81,-0.25,0.14,0)],
  oldpair:[actor('jujo',-1,0.89,0.12,-0.08,0),actor('kujo',1,0.87,-0.12,0.18,0)],
  pillow:[actor('jujo',-0.94,0.88,0.05,-0.04,0),actor('kujo',0.97,0.86,-0.14,0.3,-0.27)],
  callback:[actor('keeper',-0.18,1.02,0.16,-0.18,0)],
  punchline:[actor('keeper',-1.15,0.8,0.15,-0.12,0),actor('daisy',1.1,0.77,-0.21,0.18,0)]
};
const all=Object.entries(phrases).flatMap(([id,lines])=>lines.map(([seconds,text])=>({
  id,start:seconds===0?0:lead+Math.round(seconds*fps),text
})));
export const captions=all.map((l,i)=>({...l,end:all[i+1]?.start??storyFrames}));
export const cuts=Object.keys(phrases).map(id=>{
  const lines=captions.filter(l=>l.id===id);
  return {id,start:lines[0].start,end:lines.at(-1).end,cast:marks[id],lines};
});
export function locate(t){
  const frame=Math.max(0,Math.min(storyFrames-1,Math.round(t*fps)));
  const shot=cuts.find(c=>frame<c.end);
  const line=shot.lines.find(c=>frame<c.end);
  const since=k=>(frame-shot.lines[k].start)/fps;
  return {...shot,frame,dt:since(0),since,caption:line.text,u:(frame-shot.start)/(shot.end-shot.start-1)};
}
