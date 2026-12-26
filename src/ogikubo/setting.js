import {rect,grad,line,dot,group,text} from '../newyear/graphics.js';
import {ease} from './actors.js';
const W=562.5,M=W/2,ink='#102534',paper='#fff7e2',gold='#ffb446',jade='#69ede0';
const jp='"Yu Gothic","Meiryo","Noto Sans CJK JP",sans-serif';
const my='"Myanmar Text","Noto Sans Myanmar",sans-serif';
const label=(c,s,x,y,size,col=paper,font=jp,max=480)=>text(c,s,x,y,size,col,'center',font,800,max);
function sign(c,x,y){
  group(c,x,y,1,()=>{
    rect(c,-189,-76,378,152,ink,10);
    rect(c,-183,-70,366,140,'#fffdfa',7);
    label(c,'荻 窪',0,-32,46,ink);
    rect(c,-183,1,366,12,'#f77523');
    label(c,'OGIKUBO',0,40,26,ink);
  });
}
function door(c,t){
  // Two train door leaves accelerate into the centre. Each pane remains transparent.
  const gap=255*(1-ease((t-13.13)/.54));
  for(const s of [-1,1]){
    c.save();c.translate(M+s*gap,0);c.scale(s,1);
    c.fillStyle=grad(c,0,1000,'#a8b3bf','#f5f9f4','#b5c5cc','#8997a1');
    c.beginPath();c.rect(0,0,300,1000);c.roundRect(19,221,238,429,28);c.fill('evenodd');
    c.lineWidth=9;c.strokeStyle='#3b4a54';c.beginPath();c.roundRect(19,221,238,429,28);c.stroke();
    rect(c,20,222,236,427,'#8bd0ef28',26);
    rect(c,0,694,300,75,'#ed611e');rect(c,0,779,300,18,'#ed611e');
    rect(c,0,0,6,1000,ink);c.restore();
  }
  rect(c,0,0,W,184,'#17313c');
  rect(c,0,171,W,13,'#ffc54b');
}
function interior(c,t){
  const v=t-14.54;
  rect(c,0,0,W,1000,'#e8e3d6');
  rect(c,16,197,531,467,ink,30);
  c.save();c.beginPath();c.roundRect(29,210,505,440,22);c.clip();
  rect(c,0,200,W,450,grad(c,200,650,'#609fc7','#fddca7','#e2c59e'));
  for(let layer=0;layer<3;layer++){
    const dx=v*[57,142,325][layer];
    for(let i=-2;i<20;i++){
      const x=i*135-dx, y=291+layer*86+Math.sin(53*i)*66;
      rect(c,x,y,131,425,['#92aaba','#777d8a','#485963'][layer]);
      for(let a=0;a<4;a++)for(let j=0;j<6;j++)rect(c,x+10+a*29,y+12+32*j,16,19,(i+a+j)%3?'#ffffff50':'#ffdd92');
    }
  }
  for(let i=0;i<8;i++)rect(c,375+i*550-v*865,198,19,508,'#393e49');
  // A fixed platform sign sweeps past the window as Zaw stands.
  const sx=632-(t-14.54)*382;
  rect(c,sx-7,352,14,335,'#444c54');sign(c,sx,331);
  rect(c,0,210,W,440,'#e4efff12');c.restore();
  rect(c,0,690,W,310,'#62869b');
  for(let k=0;k<7;k++)rect(c,k*98,703,94,272,grad(c,703,940,'#85a3b7','#345f75'),15);
  rect(c,0,152,W,16,'#697680');rect(c,0,154,W,4,'#e8f9fa');
  for(let i=0;i<4;i++){
    group(c,61+i*147,157,1,()=>{
      rect(c,-5,0,10,63,'#efe9da');c.strokeStyle='#fffbee';c.lineWidth=9;
      c.beginPath();c.roundRect(-23,58,46,42,13);c.stroke();
    },.067*Math.sin(9*t+i*.34));
  }
}
export function setting(c,d){
  const {t}=d;c.clearRect(0,0,563,1000);
  if(t>=13.13&&t<14.54){
    rect(c,0,0,W,1000,grad(c,50,990,'#879897','#e7ded0','#718e9f'));
    for(let i=0;i<4;i++)rect(c,13+i*152,246,108,380,'#557584',19);
  }else if(t>=14.54&&t<18.45)interior(c,t);
}
function tip(c,t){
  rect(c,0,0,W,1000,'#fceddc');
  rect(c,0,0,W,121,ink);
  label(c,'ငထက်နဲ့ ဇော်ကြီး',M+32,64,29,paper,my);
  rect(c,0,113,W,8,'#f47d24');
  rect(c,0,566,W,434,ink);
  label(c,'荻窪  /  OGIKUBO',M,610,28,paper);
  const rows=[['快速','ရပ်တယ်',jade],['中央特快','မရပ်ဘူး',gold]];
  rows.forEach(([service,answer,color],i)=>{
    const k=ease((t-38.82-i*.89)/.28);
    group(c,M,692+i*100+16*(1-k),1,()=>{
      rect(c,-230,-40,460,80,'#213d4c',12);
      rect(c,-230,-40,9,80,color,5);
      label(c,service,-105,0,31,paper);
      label(c,answer,105,2,28,color,my);
    },0,k);
  });
  label(c,'JR   /   CHŪŌ LINE',M,901,16,'#a9c2c9');
}
export function overlay(c,d){
  const {t,title,tag}=d;c.clearRect(0,0,563,1000);
  if(t>=38.82){
    tip(c,t);
    // Cut out the stage for the approved still, shown undistorted at its natural aspect.
    c.clearRect(0,121,W,445);return;
  }
  if(t>=13.13&&t<14.54)door(c,t);
  rect(c,0,0,W,197,grad(c,0,197,'#041829da','#04182900'));
  rect(c,0,651,W,349,grad(c,651,1000,'#05162000','#051620ce','#051620'));
  const call=t>=18.45;
  rect(c,120,40,405,62,'#102534f5',15);
  rect(c,120,40,6,62,call&&title==='ငထက်'?jade:gold,3);
  label(c,title,217,71,24,paper,call?my:jp,166);
  label(c,tag,411,71,16,call&&title==='ငထက်'?jade:gold,jp,197);
  if(t<1.76){
    rect(c,70,147,422,75,ink,15);label(c,'ရပ်ပါတယ်ဆိုကွာ！',M,186,31,gold,my);
  }
  if(t>=16.59&&t<18.45){
    const k=ease((t-16.59)/.18);
    group(c,95,284,1.1*k,()=>label(c,'?!',0,0,77,ink),-.21);
    rect(c,59,741,444,97,ink,13);
    label(c,'荻窪',166,783,31,paper);label(c,'→',M,784,36,gold);label(c,'三鷹',393,783,31,jade);
    line(c,'#ff805c',4,[122,802],[209,764]);
  }
  if(t>=18.45&&t<19.47){
    group(c,M+Math.sin(123*t)*3,782,1,()=>{
      rect(c,-178,-40,356,80,ink,33);dot(c,-125,0,14,jade);label(c,'ဇော်ကြီး',12,2,26,paper,my);
    });
  }
  if(t>=38.04){
    for(const s of [-1,1])for(let i=0;i<3;i++)
      line(c,gold,7,[M+s*195,310+i*30],[M+s*227,294+i*45]);
  }
  rect(c,42,902,466,3,'#ffffff44');rect(c,42,902,466*t/38.82,3,gold);
}
