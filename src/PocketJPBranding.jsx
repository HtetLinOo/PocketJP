import React from 'react';
import {AbsoluteFill,Img,staticFile,useCurrentFrame,useVideoConfig} from 'remotion';

const smooth=x=>{
  const k=Math.min(1,Math.max(0,x));
  return k*k*(3-2*k);
};

export function PocketJPWatermark({logo='images/pocketjp-logo.jpg'}){
  const frame=useCurrentFrame();
  const {width,fps}=useVideoConfig();
  const s=width/1080;
  return <div style={{
    position:'absolute',left:90*s,top:84*s,width:110*s,height:110*s,
    overflow:'hidden',borderRadius:'50%',opacity:.9*smooth((frame+1)/(.55*fps)),
    boxShadow:`0 ${4*s}px ${14*s}px #00133173`
  }}>
    {/* The printed circle sits slightly above the JPEG's geometric centre. */}
    <Img src={staticFile(logo)} style={{position:'absolute',width:'105.5%',left:'-2.75%',top:'-1.8%'}}/>
  </div>;
}

export function PocketJPOutro({banner='images/pocketjp-banner.jpg',seconds=3}){
  const frame=useCurrentFrame();
  const {fps,width,durationInFrames}=useVideoConfig();
  const length=Math.min(durationInFrames,Math.round(seconds*fps));
  const local=frame-(durationInFrames-length);
  if(local<0)return null;
  const s=width/1080, time=local/fps;
  const zoom=smooth(local/Math.max(1,length-1));
  const enter=smooth((time-.32)/.48);
  const src=staticFile(banner);
  return <AbsoluteFill style={{overflow:'hidden',opacity:smooth((local+1)/(.36*fps)),background:'#061c45'}}>
    <Img src={src} style={{position:'absolute',width:'116%',height:'116%',left:'-8%',top:'-8%',
      filter:`blur(${54*s}px)`,transform:`scale(${1+.055*zoom})`}}/>
    <AbsoluteFill style={{background:'linear-gradient(#02143466,transparent 32%,#06275033 48%,#031c47d9 73%,#02132bf5)'}}/>
    <Img src={src} style={{
      position:'absolute',top:'41%',left:'50%',width:'100%',
      transform:`translate(-50%,-50%) scale(${1.035+.047*zoom})`,
      maskImage:'linear-gradient(transparent,black 6%,black 88%,transparent)'
    }}/>
    <div style={{
      position:'absolute',top:'63%',left:'50%',display:'flex',alignItems:'center',justifyContent:'center',
      width:360*s,height:110*s,gap:22*s,borderRadius:60*s,background:'#fff',color:'#092958',
      font:`700 ${54*s}px Arial, sans-serif`,boxShadow:`0 ${12*s}px ${38*s}px #00103555`,
      opacity:enter,transform:`translate(-50%, ${(1-enter)*36*s}px) scale(${.9+.1*enter})`
    }}>
      <svg width={46*s} height={46*s} viewBox="0 0 48 48" style={{transform:`rotate(${(enter-1)*90}deg)`}}>
        <path d="M6 24H42M24 6V42" stroke="#008be0" strokeWidth="7" strokeLinecap="round"/>
      </svg>
      Follow
    </div>
  </AbsoluteFill>;
}
