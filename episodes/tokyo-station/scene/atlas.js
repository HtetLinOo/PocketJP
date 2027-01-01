// Adapted from the MIT Metro Line Growth demo (see ../STATUS.md).
// Station locations are schematic. The camera looks north over the page.
import {CatmullRomCurve3, PerspectiveCamera, Vector3} from 'three';
import {TAU, clamp, lerp, smoothstep, createRng, Easing} from '/core/runtime/motion.js';

const red='#c64a2c', blue='#125885', green='#087254', gold='#ba6414', ink='#122f38';
const at = {
  bay: [[702,525],[628,778],[548,964],[387,1110],[315,1335]],
  inbound: [[617,957],[648,870],[588,785],[450,672],[285,494]],
  south: [[444,1280],[396,1405],[337,1540],[217,1840]],
  north: [[646,525],[598,428],[481,377],[352,306],[156,201]],
  horse: [[444,1280],[548,1155],[641,1002],[658,840],[646,525]],
  plan: [[444,1280],[449,1151],[517,1010],[595,815],[613,641],[646,525]],
  west: [[752,945],[700,1080],[636,1235],[568,1380],[470,1390],[351,1292],[253,1146],
    [210,987],[234,835],[266,686],[335,534],[504,488],[627,521],[744,588],[785,672]],
  east: [[785,672],[795,774],[781,852],[752,945]]
};
const curves=Object.fromEntries(Object.entries(at).map(([key,points])=>{
  const route = new CatmullRomCurve3(points.map(([x,y])=>new Vector3(x,y,0)),false,'centripetal');
  return [key,route.getSpacedPoints(240)];
}));
function disc(c,x,y,r,fill,stroke,width) {
  c.beginPath();
  c.arc(x,y,r,0,TAU);
  if (fill) { c.fillStyle=fill; c.fill(); }
  if (stroke) { c.lineWidth=width; c.strokeStyle=stroke; c.stroke(); }
}

function ring(c,x,y,r,color,age,duration) {
  if (age < 0 || age >= duration) return;
  const u = age/duration;
  c.save();
  c.globalAlpha = 0.74*(1-u)**2;
  disc(c,x,y,r*(1.1+2.8*Easing.easeOutQuad(u)),null,color,r*0.35*(1-0.65*u));
  c.restore();
}

const camera = new PerspectiveCamera(39,1080/1920,1,5000);
const vec = new Vector3();
function project(x,y,z=0){
  vec.set(x-540,960-y,z).project(camera);
  return [540*(1+vec.x),860-960*vec.y];
}
function polygon(c,points,color) {
  c.beginPath();
  for(const [x,y,z] of points)c.lineTo(...project(x,y,z));
  c.closePath();c.fillStyle=color;c.fill();
}
function block(c,x,y,w,d,h,roof){
  const a=[x,y,h], b=[x+w,y,h], f=[x+w,y+d,h], g=[x,y+d,h];
  polygon(c, [g,f,[x+w,y+d],[x,y+d]],'#c2b291');
  if(x<540)polygon(c,[b,f,[x+w,y+d],[x+w,y]],'#aaad96');
  else polygon(c,[a,g,[x,y+d],[x,y]],'#b8b798');
  polygon(c,[a,b,f,g],roof);
}
// A seeded relief, not a survey of individual buildings.
const rng=createRng(1914), blocks=[];
for(let y=-460;y<2100;y+=84)for(let x=-340;x<1450;x+=94){
  const park=rng()<.09;
  blocks.push([x+5*rng(),y+5*rng(),66+rng()*12,56+rng()*14,park?1:5+rng()*26,
    park?'#b0c4a2':rng()<.7?'#e1d5b9':'#d8ceaf']);
}

export function atlas(c,kind,u){
  const lift = smoothstep(0,1,u);
  camera.position.set(-95+lift*120, -880+170*lift, 2510-105*lift);
  camera.lookAt(0,0,0);camera.updateMatrixWorld();
  c.fillStyle='#f7edd4';c.fillRect(0,0,1080,1920);
  for (const b of blocks)block(c,...b);
  const coast = kind==='bay' ? [[860,180],[850,554],[752,880],[522,1115],[505,1291],[318,1741]]
    : [[1550,230],[1300,902],[978,1134],[880,1310],[785,1550],[681,1920]];
  polygon(c,[...coast,[750,2400],[2000,2400],[2000,140]],'#8fbcc0');
  if(kind==='bay'){
    c.save();c.fillStyle='#215968';c.font='italic 42px Georgia, serif';c.textAlign='center';
    c.fillText('Tokyo Bay',780,1230);c.restore();
  }
  function rail(key,color,amount=1,dotted=false,moving=false) {
    const pts=curves[key], n=clamp(amount)*240, end=Math.floor(n);
    const pt=(k,z=20)=>{
      const i=Math.floor(k),a=pts[i],b=pts[Math.min(i+1,240)];
      return project(lerp(a.x,b.x,k-i),lerp(a.y,b.y,k-i),z);
    };
    c.save();c.lineCap='round';c.lineJoin='round';
    c.beginPath();
    for(let i=0;i<=end;i+=2)c.lineTo(...pt(i));
    c.lineTo(...pt(n));
    if(dotted)c.setLineDash([5,25]);
    c.strokeStyle='#fffaf0';c.lineWidth=dotted?17:31;c.stroke();
    c.strokeStyle=color;c.lineWidth=dotted?10:19;c.stroke();
    if(moving && n>3) {
      // Articulated cars follow the same measured curve as the construction front.
      const step=key==='west'?3.6:key==='inbound'?15:9;
      for(let j=2;j>=0;j--){
        const k=n-step*j;
        if(k<step)continue;
        const a=pt(k-step*.87,32),b=pt(k,32);
        c.save(); c.translate(...a);c.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]));
        const length=Math.hypot(b[1]-a[1],b[0]-a[0]);
        c.fillStyle=ink;c.fillRect(0,-14,length,28);
        c.fillStyle='#fff6d8';c.fillRect(3,-10,length-6,20);
        c.fillStyle=j===0?'#ef973b':color;c.fillRect(4,-7,length-8,14);
        c.restore();
      }
    }
    if(n>1 && n<240)disc(c,...pt(n),13,'white',color,6);
    c.restore();
  }
  function station(p,name,color,side=1,born=0){
    if(u<born)return;
    const [x,y]=project(...p,20);
    disc(c,x,y,21,'white',color,10);ring(c,x,y,24,color,u-born,.32);
    c.save();c.textAlign=side===1?'left':'right';c.textBaseline='middle';
    c.font='bold 43px Arial, sans-serif';
    const w=c.measureText(name).width,tx=Math.min(1010-(side===1?w:0),Math.max((side===1?0:w)+48,x+side*40));
    c.strokeStyle='#fff9e7';c.lineWidth=12;c.lineJoin='round';c.strokeText(name,tx,y);
    c.fillStyle=ink;c.fillText(name,tx,y);c.restore();
  }
  const travel = smoothstep(.03,.8,u);
  if(kind==='bay'||kind==='inbound'){
    const down=kind==='bay',line=down?'bay':'inbound',col=down?red:blue;
    rail(line,col,travel,false,true);
    station(at[line][0],down?'Shimbashi':'Ueno',col,-1);
    station(at[line].at(-1),down?'Yokohama':'Kumagaya',col,1,.77);
  }else if(kind==='loop'){
    rail('west',green,1);
    const close=smoothstep(.08,.47,u);
    rail('east',green,close);
    if(u>.47)rail('west',green,smoothstep(.47,1,u),false,true);
    station(at.west[0],'Tokyo',green,-1,.01);
    station(at.east[0],'Ueno',green,-1,.01);
    station(at.west[8],'Shinjuku',green,1,.29);
    station(at.west[3],'Shinagawa',green,-1,.39);
    if(u>.47)ring(c,...project(752,945,20),48,green,u-.47,.36);
  }else{
    rail('south',red);rail('north',blue);
    if(kind==='tram')rail('horse',gold,travel,true);
    if(kind==='plan'){
      rail('plan',ink,travel,true);
      station(at.plan[2],'Marunouchi',gold,-1,.4);
    }
    station(at.south[0],'Shimbashi',red,1);
    station(at.north[0],'Ueno',blue,-1);
    if(kind==='gap'){
      const [x,y]=project(536,872,25);
      disc(c,x,y,62+3*Math.sin(u*TAU),ink,'#fcf0cc',6);
      c.save();c.font='bold 82px Georgia';c.fillStyle='#ffd397';c.textAlign='center';c.fillText('?',x,y+28);c.restore();
    }
  }
}
