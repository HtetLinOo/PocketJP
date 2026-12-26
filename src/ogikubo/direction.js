import {ease} from './actors.js';
const {sin}=Math;
const ramp=(t,start,end)=>ease((t-start)/(end-start));
const hold=(t,a,b,c,d)=>ramp(t,a,b)-ramp(t,c,d);
export function direction(shot,frame,fps){
  const t=frame/fps, p=t-19.5;
  const speaking=shot.turns.find(([a,b])=>frame>=a&&frame<b)?.[2];
  const open=parseInt(shot.lip[frame],16)/15;
  const pose=(id,side)=>({
    t,scale:0,x:281,y:430,yaw:side*.26+.03*sin(3*t),roll:side*.035*sin(t*3.2),
    open:speaking===id?open:0,shock:0,look:side*.74,brow:side*.65,smile:.58
  });
  const h=pose('H',1),z=pose('Z',-1);
  let title='中央特快',tag='CHŪŌ SPECIAL RAPID',pan=.47;
  z.gesture=hold(t,.34,.87,2.62,3.28)+hold(t,7,7.44,9.72,10.4);
  z.smile=.98;
  if(t<1.9||t>=9.47&&t<11.04){
    const k=ramp(t,0,1.9);
    h.x=138;z.x=424;h.y=423;z.y=459;
    h.scale=.93+.05*k;z.scale=.96+.05*k;
    h.brow=1.4;z.yaw=-.41;h.yaw=.4;
    if(t>9)z.gesture=0;
  }else if(t<3.7||t>=7.04&&t<9.47){
    pan=.74;z.scale=t<4?1.49:1.54+.16*ramp(t,7,8.36);
    z.x=313;z.roll=.11*sin(3*t);z.yaw=-.23+.07*sin(5*t);
  }else if(t<13.13){
    pan=.28;h.scale=1.54+.12*ramp(t,4,6.54);h.x=252;
    h.smile=t<7?.03:.95;h.roll=t<7?-.065:.12;
    h.brow=1.24;h.look=t>12?1:.46;
    if(t>11)h.yaw=.26+.15*sin(7*t);
  }else if(t<18.45){
    title='中央特快';tag='CHŪŌ SPECIAL RAPID';
    const stand=ramp(t,15.71,16.17);
    const surprise=ramp(t,16.33,16.65);
    z.x=t<14.54?281:373-86*surprise;
    z.y=t<14.54?459:626-112*stand+4*sin(20*t);
    z.scale=t<14.54?1.02:1.06+.53*surprise;
    z.smile=.8-1.1*surprise;
    z.yaw=-.12-.58*hold(t,15.07,15.6,16.27,16.75);
    z.roll=.04*sin(9*t);
    z.shock=surprise;z.look=-.7;
    z.grab=hold(t,16.32,16.9,17.08,17.54);
    z.drop=ramp(t,16.83,17.12);
    if(t>16.49){title='次は 三鷹';tag='NEXT   /   MITAKA'}
  }else if(t<38.82){
    const showH=p<1.93||(p>=4.13&&p<6.64)||(p>=9.04&&p<12.17)||(p>=13.89&&p<15.58)||t>=38.04;
    title=showH?'ငထက်':'ဇော်ကြီး';tag=showH?'ON CALL':'三鷹   /   MITAKA';
    const v=showH?h:z;
    pan=showH?.35:.84;
    v.x=showH?257:305;v.y=433;
    v.scale=1.5+.075*sin(p*1.39)+.15*ramp(p,15.82,17.55);
    v.call=ramp(t,18.58,19.35);
    v.yaw=showH?.13:-.14;v.look=showH?.38:-.4;
    v.roll=showH?.1:-.1;
    z.drop=1;
    z.smile=p<3.89?.04:-.34;
    z.brow=1.27;z.look=-.64+.29*sin(4*t);
    z.roll-=.1*sin(4*t);
    z.shock=hold(p,12.31,12.56,13.28,13.64)*.4;
    z.gesture=hold(p,15.84,16.14,17.08,17.35);
    h.shock=hold(p,4.33,4.66,5.03,5.44)*.86+hold(p,9.19,9.44,9.76,10)*.75;
    h.brow=1.12;
    if(t>=38.04){h.smile=1;h.open=.48+.31*sin(t*28);h.y+=6*sin(t*28);h.roll=.15}
  }
  return {h,z,t,title,tag,pan};
}
