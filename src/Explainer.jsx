import React, {useLayoutEffect,useRef} from 'react';
import {cancelRender,continueRender,delayRender,useCurrentFrame,useVideoConfig} from 'remotion';

export function Explainer({shot}){
  const ref=useRef(null),count=useRef(0),frame=useCurrentFrame();
  const {width,height,fps}=useVideoConfig();
  const portrait=height>width;
  const w=portrait?1080:1920,h=portrait?1920:1080;
  if(!shot.stageUrl)throw Error('Use npm run preview -- <episode> to start the local template server.');
  const url=shot.stageUrl+'&aspect='+(portrait?'9:16':'16:9');
  useLayoutEffect(()=>{
    const handle=delayRender('Seeking '+shot.style+' at frame '+frame);
    const origin=new URL(url).origin,win=ref.current.contentWindow;
    const id=++count.current;
    const time=Math.min(frame,shot.frames-1-(shot.outroFrames||0))/fps;
    let done=false;
    const seek=()=>win.postMessage({type:'pocket-seek',id,time},origin);
    const receive=e=>{
      if(e.source!==win||e.origin!==origin||e.data?.type!=='pocket-result'||e.data.id!==id||done)return;
      done=true;clearInterval(retry);
      if(e.data.error)cancelRender(new Error(shot.style+' • '+e.data.error));
      else continueRender(handle);
    };
    window.addEventListener('message',receive);
    const retry=setInterval(seek,150);
    seek();
    return ()=>{
      clearInterval(retry);window.removeEventListener('message',receive);
      if(!done)continueRender(handle);
    };
  },[frame,fps,url,shot.frames,shot.outroFrames,shot.style]);
  // The native capture stage is always full size, even for a reduced preview.
  return <iframe title={shot.style} ref={ref} src={url} width={w} height={h}
    style={{position:'absolute',border:0,left:0,top:0,pointerEvents:'none',
      transformOrigin:'top left',transform:'scale('+width/w+','+height/h+')'}}/>;
}
