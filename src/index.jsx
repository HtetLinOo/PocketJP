import {Explainer} from './Explainer.jsx';
import {Ogikubo} from './ogikubo/Ogikubo.jsx';
import {ShinjukuV2} from './ShinjukuV2.jsx';
import {shinjuku1885,ShinjukuPlate} from './shinjuku1885.js';
import React, {useRef, useLayoutEffect} from 'react';
import {AbsoluteFill,Audio,Composition,registerRoot,Sequence,staticFile,useCurrentFrame,useVideoConfig} from 'remotion';
import demo from '../episodes/demo/episode.json';
import {railway} from './railway.js';
import {PocketJPWatermark,PocketJPOutro} from './PocketJPBranding.jsx';

import newyear from '../episodes/tokyo-newyear-2027/episode.json';
import {tokyoNight,midnight,routes,yamanote,lastTrains,homeward} from './newyear/scenes.js';
import {caption,transition} from './newyear/graphics.js';
const scenes={shinjuku1885,railway,tokyoNight,midnight,routes,yamanote,lastTrains,homeward};
const Shot=(props)=>props.shot.scene==='explainer' ? <Explainer {...props}/> :
  props.shot.scene==='ogikubo' ? <Ogikubo {...props}/> :
  props.shot.scene==='shinjukuV2' ? <ShinjukuV2 {...props}/> : <BasePocketShot {...props}/>;
const BasePocketShot=({shot})=>{
  const frame=useCurrentFrame(), ref=useRef(null);
  const {width,height,fps}=useVideoConfig();
  useLayoutEffect(()=>{
    const draw=scenes[shot.scene];
    if(!draw) throw Error('Missing scene: '+shot.scene);
    const ctx=ref.current.getContext('2d');
    ctx.save();
    ctx.scale(height/1000,height/1000);
    draw(ctx,{w:1000*width/height,h:1000,t:frame/fps,u:frame/(shot.frames-1),shot});
    ctx.restore();
  },[frame,width,height,fps,shot]);
  return <canvas width={width} height={height} ref={ref}/>;
};
const Overlay=({shots,captions})=>{
  const frame=useCurrentFrame(), ref=useRef(null);
  const {width,height}=useVideoConfig();
  useLayoutEffect(()=>{
    const c=ref.current.getContext('2d');
    c.setTransform(width/562.5,0,0,height/1000,0,0);
    c.clearRect(0,0,563,1000);
    let end=0;
    for(const shot of shots.slice(0,-1)){
      end+=shot.frames;
      if(Math.abs(frame-end)<10)transition(c,(frame-end)/10);
    }
    const cue=captions.find(([a,b])=>frame>=a&&frame<b);
    if(cue)caption(c,cue[2]);
  },[frame,width,height,captions,shots]);
  return <canvas width={width} height={height} ref={ref} style={{position:'absolute',inset:0}}/>;
};
const Film=({shots,voice,voiceTrimBefore,voiceVolume,captions,branding})=>{
  let offset=0;
  return <AbsoluteFill style={{backgroundColor:'#192f40'}}>
    {shots.map((shot,i)=>{
      const from=offset;offset+=shot.frames;
      return <Sequence key={i} from={from} durationInFrames={shot.frames} name={shot.scene}>
        {shot.scene==="shinjuku1885" ? <ShinjukuPlate shot={shot}><Shot shot={shot}/></ShinjukuPlate> : <Shot shot={shot}/>}
      </Sequence>;
    })}
    {branding?.banner && <PocketJPOutro banner={branding.banner} seconds={branding.outroSeconds}/>}
    {captions && <Overlay shots={shots} captions={captions}/>}
    {branding?.logo && <PocketJPWatermark logo={branding.logo}/>}
    {voice && <Audio src={staticFile(voice)} trimBefore={voiceTrimBefore} volume={voiceVolume}/>}
  </AbsoluteFill>;
};
const meta=({props:p})=>{
  const small=p.preview&&!p.fullSizePreview;
  const short=small?480:1080, long=small?854:1920;
  return {width:p.format==='portrait'?short:long,height:p.format==='portrait'?long:short,
    durationInFrames:p.shots.reduce((n,s)=>n+s.frames,0),fps:p.fps};
};
const Root=()=> <>
  <Composition id="PocketJP" component={Film} defaultProps={{...demo,preview:true}} calculateMetadata={meta} />
  <Composition id="TokyoNewYear2027" component={Film} defaultProps={{...newyear,preview:true}} calculateMetadata={meta} />
</>;
registerRoot(Root);
