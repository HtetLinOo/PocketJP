import {createElement as el} from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';

// Remotion Img holds each frame for decoding. The bleed protects both sides of the seam.
const smooth = v => {const x=Math.max(0,Math.min(1,v));return x*x*(3-2*x)};
export function ShinjukuPlate({shot,children}){
  const p=smooth(useCurrentFrame()/(shot.frames-1));
  function plate(art,side,clipPath='none'){
    const drift=shot.id==='clock'?1-p:p;
    const ww=205+drift*12;
    return el(AbsoluteFill,{style:{overflow:'hidden',clipPath}},
      el(Img,{src:staticFile('images/shinjuku-1885/'+art+'.png'),
        style:{position:'absolute',width:ww+'%',height:'auto',maxWidth:'none',
          left:(50-ww*(side ? .75 : .25))+'%', top:(-5-drift*6)+'%'}}));
  }
  const compare=shot.id==='compare', seam=100*(1-smooth(p*2.6)*.5);
  return el(AbsoluteFill,{style:{overflow:'hidden',backgroundColor:'#112a37'}},
    plate(shot.art,shot.side),
    compare && plate('tokyo',1,'inset(0 0 0 '+seam+'%)'),
    el(AbsoluteFill,null,children));
}

const ink='#102935',cream='#fff3d9',orange='#ffc460',aqua='#80ead9';
const my='"Myanmar Text","Noto Sans Myanmar","Padauk",sans-serif';
const jp='"Yu Gothic","Meiryo","Noto Sans JP",sans-serif';
const en='Arial,sans-serif';
export function shinjuku1885(c,{w,h,t,u,shot:s}){
  const mid=w/2, id=s.id, p=smooth(u), enter=smooth(t/.6);
  c.clearRect(0,0,w,h);
  function box(x,y,W,H,color,r=0){
    c.beginPath();c.roundRect(x,y,W,H,r);c.fillStyle=color;c.fill();
  }
  function dot(x,y,r,color){
    c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fillStyle=color;c.fill();
  }
  function txt(str,x,y,size,color=cream,font=en,W=465,align='center'){
    c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;
    c.font='bold '+size+'px '+font;c.fillText(str,x,y,W);
  }
  function line(x,y,X,Y,width,col){
    c.strokeStyle=col;c.lineWidth=width;c.lineCap='round';
    c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();
  }
  function wash(y,Y,a,b){
    const g=c.createLinearGradient(0,y,0,Y);g.addColorStop(0,a);g.addColorStop(1,b);
    box(0,y,w,Y-y,g);
  }
  wash(0,260,'#061624e8','#06162400');
  wash(505,1000,'#03152000','#031520f8');
  if(id==='compare'){
    let seam=w*(1-.5*smooth(p*2.6));line(seam,0,seam,1000,3,cream);
  }
  // Top left is reserved for the project's watermark.
  box(118,54,4,23,orange);
  txt(s.tag,135,66,16,cream,jp,207,'left');
  txt('AI ပုံဖော်ချက်',512,68,15,cream,my,150,'right');
  line(119,92,512,92,1,'#ffffff6e');
  line(119,92,119+393*p,92,2,orange);
  c.save();c.globalAlpha=enter;c.translate(0,15*(1-enter));
  if(id==='route' || id==='west'){
    const west=id==='west';
    box(36,478,w-72,260,'#072432ef',18);
    txt(west?'1923':s.value,mid,525,35,orange);
    txt(s.label,mid,578,23,cream,my);
    const x1=102,x2=w-102,y=638;
    line(x1,y,x2,y,7,'#426273');
    const q=smooth((u-.11)/.65), x=x2-q*(x2-x1);
    line(x2,y,x,y,7,west?aqua:orange);
    for(const X of [x1,x2]){dot(X,y,12,cream);dot(X,y,7,ink)}
    dot(x,y,17,'#fff5cc66');dot(x,y,7,orange);
    txt(west?'WEST':'立川',x1,684,22,cream,jp);
    txt(west?'EAST':'新宿',x2,684,22,cream,jp);
    txt(west?'←':'←  1889',mid,685,19,aqua,jp);
  }else if(id==='visits'){
    box(46,148,w-92,178,'#0b2333e8',12);
    txt(s.value,154,219,48,orange);
    txt(s.label,154,272,17,cream,my,185);
    for(let i=0;i<50;i++){
      dot(273+(i%10)*21,192+Math.floor(i/10)*22,5.2,i<Math.floor(smooth(u*1.65)*50)?orange:'#58717c');
    }
  }else if(id==='compare'){
    box(35,565,w-70,176,'#051d2de6',15);
    txt('1885',147,601,18,orange);txt('2022',411,601,18,aqua);
    txt('≈ 50',147,648,39,cream);txt('→',mid,647,29,orange,jp);
    txt('2,704,703',411,648,35,cream,en,187);
    txt(s.label,mid,706,19,cream,my);
  }else if(id==='opening'){
    box(40,505,w-80,221,'#071f2de0',16);
    txt('SHINJUKU',mid,553,23,aqua);
    txt(t<2.7?'世界一':'၅၀',mid,626,66,cream,t<2.7?jp:my);
    txt(t<2.7?'ကမ္ဘာ့အစည်ကားဆုံးဘူတာ':s.label,mid,692,26,orange,my);
  }else if(id==='clock'){
    box(52,375,w-104,190,'#062132eb',12);
    txt(String(Math.round(2026-141*smooth(u*1.25))),mid,440,78,cream);
    txt(s.label,mid,520,22,orange,my);
  }else if(id==='engine'){
    if(u>.47){c.globalAlpha*=smooth((u-.47)*5);box(68,654,w-136,70,ink,15);txt('ရထားတွဲ  ၂  တွဲ',mid,694,25,cream,my);}
  }else if(id==='outro'){
    if(t<5){box(50,594,w-100,127,'#061e30ee',14);txt('SHINJUKU  /  新宿',mid,630,18,orange,jp);
      txt(s.label,mid,677,32,cream,my);}
  }else{
    const record=id==='record', top=id==='village'||id==='quake';
    const y=top?135:552;
    box(35,y,w-70,172,'#071f2de5',16);
    txt(record && t<3?'2022':s.value,mid,y+64,record?65:57,cream,jp,440);
    txt(record && t<3?'Guinness World Records':s.label,mid,y+132,24,orange,record&&t<3?en:my);
  }
  c.restore();
}
