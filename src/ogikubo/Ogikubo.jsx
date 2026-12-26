import React,{useLayoutEffect,useRef} from 'react';
import {AbsoluteFill,Img,staticFile,useCurrentFrame,useVideoConfig} from 'remotion';
import {createStage} from './actors.js';
import {direction} from './direction.js';
import {setting,overlay} from './setting.js';

const fill={position:'absolute',inset:0,width:'100%',height:'100%'};
export function Ogikubo({shot}){
  const {width,height,fps}=useVideoConfig();
  const frame=useCurrentFrame(),stage=useRef(),actors=useRef(),environment=useRef(),hud=useRef();
  const pose=direction(shot,frame,fps),end=pose.t>=38.82;
  useLayoutEffect(()=>{
    const renderer=createStage(actors.current);
    stage.current=renderer;
    return ()=>{renderer.dispose();stage.current=null};
  },[width,height]);
  useLayoutEffect(()=>{
    const draw=(ref,fn)=>{
      const c=ref.current.getContext('2d');
      c.setTransform(width/562.5,0,0,height/1000,0,0);
      fn(c,pose);
    };
    draw(environment,setting);
    if(!end)stage.current.update(pose.h,pose.z);
    draw(hud,overlay);
  },[frame,width,height,shot]);
  const x=(pose.pan-.47)*-7;
  return <AbsoluteFill style={{overflow:'hidden',backgroundColor:'#fceddc'}}>
    {end?<Img src={staticFile('images/characters/nga-htet-zaw-gyi/duo.png')}
      style={{position:'absolute',top:'11.9%',width:'100%'}}/>:
      <Img src={staticFile('images/ogikubo-comedy/platform.png')}
      style={{...fill,objectFit:'cover',objectPosition:pose.pan*100+'% center',
        transform:'translateX('+x+'%) scale(1.09)',filter:'blur('+(width/259)+'px) brightness(.88)'}}/>}
    <canvas width={width} height={height} ref={environment} style={fill}/>
    <canvas width={width} height={height} ref={actors} style={{...fill,visibility:end?'hidden':'visible'}}/>
    <canvas width={width} height={height} ref={hud} style={fill}/>
  </AbsoluteFill>
}
