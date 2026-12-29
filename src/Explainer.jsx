import React, {useLayoutEffect,useRef} from 'react';
import {cancelRender,continueRender,delayRender,staticFile,useCurrentFrame,useVideoConfig} from 'remotion';

import {seekExplainer} from './seekExplainer.js';

export function Explainer({shot}){
  const ref=useRef(null),frame=useCurrentFrame();
  const {width,height,fps}=useVideoConfig();
  const portrait=height>width;
  const w=portrait?1080:1920,h=portrait?1920:1080;
  if(!shot.stageFile)throw Error('Use npm run preview -- <episode> to prepare the template assets.');
  const timeout=shot.renderSettings?.timeoutMs;
  const url=staticFile(shot.stageFile)+'?capture=1&hud=0&aspect='+(portrait?'9:16':'16:9')
    +(shot.renderSettings&&width<w?'&reduced=1':'');
  useLayoutEffect(()=>{
    const handle=delayRender('Seeking '+shot.style+' at frame '+frame);
    const time=Math.min(frame,shot.frames-1-(shot.outroFrames||0))/fps;
    let done=false,stop;
    // Register the delay immediately, but let Chromium acknowledge setFrame
    // before the heavy WebGL seek. Keep the iframe deadline inside Remotion's.
    const begin=()=>{
      stop=seekExplainer(ref.current,time,()=>{
        done=true;
        continueRender(handle);
      },error=>{
        done=true;
        cancelRender(new Error(shot.style+' at frame '+frame+' — '+error.message));
      },timeout?Math.max(1000,timeout-8000):undefined);
    };
    let pending;
    if(timeout)pending=setTimeout(begin,0);
    else begin();
    return ()=>{
      clearTimeout(pending);
      stop?.();
      if(!done)continueRender(handle);
    };
  },[frame,fps,url,shot.frames,shot.outroFrames,shot.style,timeout]);
  // The iframe keeps its logical size even if a stage uses smaller preview buffers.
  return <iframe title={shot.style} ref={ref} src={url} width={w} height={h}
    style={{position:'absolute',border:0,left:0,top:0,pointerEvents:'none',
      transformOrigin:'top left',transform:'scale('+width/w+','+height/h+')'}}/>;
}
