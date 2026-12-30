import {W,X,grad,dot,group,glow,hash,rect,line,poly,tau,ease,gold,ice} from './graphics.js';
const {sin,cos,pow}=Math;
const layers=new Map();
// Prepaint each depth plane once per renderer tab. Camera shifts are independent of the cache.
function district(n){
  if(layers.has(n))return layers.get(n);
  const canvas=document.createElement('canvas');canvas.width=2000;canvas.height=840;
  const c=canvas.getContext('2d');c.scale(2,2);
  let x=-8;
  for(let i=n*137;x<1000;i++){
    const b=13+n*9+hash(i)*34,h=40+hash(i+1)**3*141+36*n,y=365-h;
    const side=b*.74,light=hash(7*i)>0.47?'#ffd79c':'#a3ebff';
    const base=['#27405b','#162943','#0a192f'][n];
    rect(c,x,y,b,410,grad(c,y,y+h,base,'#060c20'));
    rect(c,x+side,y,b-side,h,'#02092288');
    rect(c,x+3,y-5,b*.46,5,base);rect(c,x+b*.32,y-11,1,7,base);
    if(i%2)rect(c,x,y,b,1,i%3?'#48b8cd':'#f05c65');
    if(h>143){
      line(c,'#0b1f3f',1.4,[x+5,y],[x+5,y-22]);dot(c,x+5,y-22,1,'#ff5d50');glow(c,x+5,y-22,7,'#fc2633',.9);
      if(n>0)rect(c,x+side-2,y,1,h,i%3?'#5bf0ffbb':'#ffd589cc')
    }
    const step=3+n*1.6;
    for(let Y=y+5;Y<365;Y+=step){
      const power=hash(Y+x);
      if(power<.16)continue;
      for(let j=0;j<(b-3)/step;j++){
        const k=hash(Y*13.3+j);
        if(k<.34)continue;
        c.globalAlpha=(.22+k*.72)*power*(j*step>side?.42:1);
        rect(c,x+2+j*step,Y,step*.66,step*(.31+.35*hash(i)),j%6?light:'#fffaf0')
      }
    }
    c.globalAlpha=1;
    if(n===2&&i%2){
      const neon=['#ff6065','#4eb4ff','#ff9843'][i%3];
      rect(c,x+side,y+24,7,42,neon);glow(c,x+side+4,y+44,42,neon,.48);
      for(let j=0;j<5;j++)rect(c,x+side+2,y+27+j*8,3,4,whiteLight)
    }
    x+=b-1;
  }
  layers.set(n,canvas);return canvas;
}
const whiteLight='#fff3ce';
function tower(c,x,y,s,t){
  group(c,x,y,s,()=>{
    glow(c,0,-199,134,'#f45114',.27);
    const width=z=>5+z*7+68*z**5;
    for(const side of [-1,1]){
      for(let i=0;i<25;i++){
        const z=i/25, a=side*width(z),b=side*width(z+.04),Y=-317+i*12.68;
        const d=side*(2+7*z+6*z**3),color=i%3?'#ff9434':'#ffd278';
        poly(c,'#e23b14',[a,Y],[b,Y+13],[b-d,Y+13],[a-d,Y]);
        line(c,color,1.4,[a,Y],[b-d,Y+13]);line(c,whiteLight,1.2,[a-d,Y],[b,Y+13]);
        line(c,'#ffb346',1.6,[a,Y],[b,Y+13]);
        if(i<20){
          line(c,'#e85426',1,[a,Y],[-b,Y+13]);line(c,'#ffc86e',1,[a,Y],[-a,Y]);
        }
        if(i%3===0)glow(c,a,Y,22,'#ff6013',.46)
      }
    }
    line(c,'#ff802c',6,[-54,-22],[-35,-52],[0,-62],[35,-52],[54,-22]);
    for(const [a,b] of [[-142,36],[-295,13]]){
      rect(c,-b,a,b*2,17,grad(c,a,a+17,'#fff8ba','#ff5d0d','#942617','#ffbe59'),2);
      for(let i=-b+2;i<b-2;i+=4)rect(c,i,a+6,3,4,'#16213b');
      glow(c,0,a,44,'#ff5b24',.58)
    }
    for(let i=0;i<13;i++){
      let r=5-.31*i;
      rect(c,-r,-324-i*8,2*r,8,i%2?'#ff5228':'#ffe9c6')
    }
    dot(c,0,-422,2,whiteLight);glow(c,0,-422,19,'#ff2621',.65+.35*sin(4*t))
  })
}
function burst(c,x,y,r,t,col,id){
  if(t<-.64||t>2.28)return;
  if(t<0){
    const Y=y+t*t*780;
    line(c,col,1.6,[x,Y],[x,Y+32]);glow(c,x,Y,18,col);return
  }
  const k=1-ease((t-.75)/1.5);
  glow(c,x,y,r*1.4,col,.24*k);glow(c,x,y,45,col,Math.max(0,1-t*3));
  for(let i=0;i<167;i++){
    const a=i*2.4+id,d=r*(.33+.72*Math.sqrt(hash(i+id))),f=hash(i*8+2);
    const p=u=>{
      const v=d*(1-Math.exp(-2*u));
      return [x+cos(a)*v,y+sin(a)*v+28*u*u]
    };
    const end=p(t);
    c.globalAlpha=k*(.45+.55*f)*(.74+.26*cos(t*18+i));
    line(c,col,1.15,p(t*.77),p(t*.89),end);
    dot(c,...end,f*1.4+.6,i%4?whiteLight:col);
    if(i%7===0)glow(c,...end,7,col,.83);
  }
  c.globalAlpha=1
}
export function city(c,t,festival=false,drift=t){
  rect(c,0,0,W,1000,grad(c,0,700,'#040c21','#12254c','#444578','#e16b63','#142a49'));
  glow(c,130,410,325,'#455eee',.32);
  for(let i=0;i<190;i++)dot(c,W*hash(i),hash(i+527)*464,.4+hash(i+70)*.68,'#b8e6ff70');
  if(festival){
    for(const [i,[x,y,r,s,col]] of [
      [160,270,133,-.29,gold],[478,190,93,.68,'#ff719b'],[86,182,76,1.68,ice],
      [240,250,148,2.68,'#ff9762'],[495,303,109,3.55,gold],[169,176,123,4.68,'#ff7293'],
      [394,202,156,5.82,ice],[90,308,110,6.5,gold],[293,233,154,7.35,'#ff8373'],
      [90,221,115,11.32,gold],[459,195,131,11.48,'#ff7c83'],[280,221,157,12.1,ice],
      [102,340,106,14.03,'#ff8187'],[395,234,150,15.36,gold]
    ].entries())burst(c,x,y,r,t-s,col,i*92);
  }
  const move=drift*2.6;
  for(let n=0;n<3;n++){
    if(n===1)tower(c,399-move,603,.99+drift*.004,t);
    const x=-70-move*(n+1), y=200+n*71;
    c.drawImage(district(n),x,y,1000,420);
    if(n<2)rect(c,0,y+60,W,374,grad(c,y+60,y+434,'#4e87ef00','#34549d5e'));
    for(let i=0;i<9;i++)glow(c,x+hash(i+n*50)*820,y+256+hash(i+2)*60,24,i%2?'#ff822e':'#52cbff',.5+.2*sin(i+4*t))
  }
  rect(c,0,689,W,312,grad(c,689,974,'#081127','#101f39','#050d20'));
  for(let i=0;i<300;i++){
    const x=hash(i)*W,y=698+hash(i+80)*300;
    rect(c,x,y,hash(i+1)*29,1,i%3?'#4176a446':'#fbab5f50')
  }
}
export function shade(c){
  rect(c,0,680,W,321,grad(c,680,990,'#050b1c00','#030b20b0','#030c1b'));
  const g=c.createRadialGradient(X,460,180,X,460,575);
  g.addColorStop(0,'#00142c00');g.addColorStop(1,'#01071792');rect(c,0,0,W,1000,g)
}
