import {PerspectiveCamera,Vector3,MathUtils} from 'three';

// A travel-poster landscape. All motion is a pure function of the frame.
export function railway(c,{w,h,t,u}){
  const {sin,cos,PI}=Math;
  const ease=(1-cos(PI*u))/2;
  const hash=i=>MathUtils.euclideanModulo(Math.sin(436.1*i+32)*23872.22,1);
  function gradient(a,b,stops){
    const grad=c.createLinearGradient(0,a,0,b);
    stops.forEach(([stop,color])=>grad.addColorStop(stop,color));
    return grad;
  }
  function poly(fill,pts,stroke,lw=1){
    c.beginPath();
    pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
    if(fill){c.closePath();c.fillStyle=fill;c.fill()}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}
  }
  function box(col,x,y,a,b){c.fillStyle=col;c.fillRect(x,y,a,b)}
  function oval(col,x,y,a,b){c.beginPath();c.ellipse(x,y,a,b,0,0,2*PI);c.fillStyle=col;c.fill()}
  c.lineJoin='round';
  const sun=w*.5+85-14*ease, peak=w*.5-42-26*ease;
  box(gradient(0,560,[[0,'#2a758b'],[.48,'#98c5bf'],[.83,'#fcdca2'],[1,'#f5a374']]),0,0,w,h);
  oval('#ffe3a8',sun,216-20*ease,102,102);
  oval(gradient(90,330,[[0,'#ffb641'],[1,'#ed5933']]),sun,216-20*ease,98,98);
  for(let i=0;i<28;i++){
    const x=hash(i+6)*(w+500)-250+t*(1+i%3),y=54+hash(i+27)*324;
    const l=26+hash(i+62)*164;
    oval('#fff3cd92',x,y,l,1+hash(i)*3);
    if(i%3===1)oval('#fff2ce88',x-33,y-7,l*.6,2);
  }
  // Snowfields, a shadowed face and long volcanic foothills.
  c.save();c.translate(peak,235-5*ease);c.scale(1+.035*ease,1+.035*ease);
  const ridge=[[-610,269],[-358,203],[-256,161],[-173,127],[-93,74],[-30,2],[-16,5],[-6,0],[10,4],[27,3],[74,60],[150,122],[232,163],[312,196],[570,263]];
  poly(gradient(0,255,[[0,'#2b5067'],[.6,'#51778a'],[1,'#b1a3a0']]),[...ridge,[570,340],[-610,340]]);
  poly('#527f91',[[5,8],[70,61],[150,122],[232,163],[348,212],[80,160],[-24,154],[32,76]]);
  poly('#fff0d1',[...ridge.slice(3,12),[113,109],[85,85],[113,122],[51,65],[69,101],[31,63],[54,128],[9,51],[-19,92],[-7,55],[-61,124],[-37,70],[-108,130],[-67,80],[-135,119],[-116,95]]);
  poly('#a6bfca',[[-173,127],[-93,74],[-30,2],[-16,5],[-6,0],[-9,31],[-53,88],[-37,70],[-108,130],[-67,80],[-135,119],[-116,95]]);
  for(let i=0;i<38;i++){
    let a=(hash(i)-.5)*340, b=80+Math.abs(a)*.47+hash(71+i)*50;
    poly(i%3?'#19395d30':'#ffe8b733',[[a,b],[a*1.72,b+48],[a*2.45,b+75],[a*1.4,b+36]]);
  }
  c.restore();
  for(let j=0;j<3;j++){
    let pts=[[0,540]];
    for(let i=0;i<w+6;i+=4){
      let x=i+30*j*ease;
      pts.push([i,430+j*31+23*sin(.012*x+1.8*j)+10*sin(.041*x+j)+hash(i)*6]);
    }
    poly(['#426876','#295565','#1b4352'][j],[...pts,[w+6,540]]);
  }
  const water=gradient(515,1000,[[0,'#eab985'],[.15,'#87aaa8'],[.6,'#467c86'],[1,'#204b61']]);
  box(water,0,516,w,484);
  for(let i=0;i<440;i++){
    const y=518+hash(i+2)*482,x=w*hash(i+192)+sin(3*t+i)*4;
    const light=Math.abs(x-sun)<20+hash(i)*60;
    box(light?'#ffda91ad':'#c9e8dd57',x,y,4+hash(i+72)*36,1+hash(i+4));
  }
  // Rice field village on the distant shore.
  for(let i=-2;i<w/16+4;i++){
    const x=i*16-ease*24, y=507-hash(17+i)*14,a=9+hash(9+i)*14;
    box(i%3?'#d8ad83':'#fae3bb',x,y,a,516-y);
    poly('#203d4e',[[x-3,y+2],[x+2,y-4],[x+a-4,y-4],[x+a+3,y+2]]);
    box('#75473d',x+2,y+4,3,5);
  }
  for(let i=0;i<6;i++){
    const x=w*.75+80-34*t+i*28, y=98+sin(i*2)*15+4*sin(t+i),v=4*sin(4*t+i);
    poly(null,[[x-8,y-v],[x-4,y-2],[x,y+1],[x+4,y-2],[x+8,y-v]],'#204557',1.7);
  }
  // Three.js camera projects real-world track, bridge, train and overhead line coordinates.
  const cam=new PerspectiveCamera(49,w/h,.1,900);
  cam.position.set(0,5.1-.55*ease,0);
  cam.rotation.order='YXZ';cam.rotation.y=.231+.073*ease;cam.rotation.x=-.035;
  cam.updateMatrixWorld();
  const v=new Vector3();
  const p=(x,y,d)=>{
    v.set(x,y,-d).project(cam);
    return [(v.x+1)*w*.5,(1-v.y)*h*.5];
  };
  const quad=(color,...points)=>poly(color,points.map(a=>p(...a)),color,.55);
  const side=(color,x,y,Y,d,D)=>quad(color,[x,y,d],[x,y,D],[x,Y,D],[x,Y,d]);
  const flat=(color,y,x,X,d,D)=>quad(color,[x,y,d],[x,y,D],[X,y,D],[X,y,d]);
  const span=(color,a,b,r)=>poly(null,[p(...a),p(...b)],color,r);
  const near=1.65,far=440;
  const offset=t*2.7;
  for(let i=32;i>=0;i--){
    const d=i*14+4-offset;if(d<near)continue;
    side('#183544',-4.7,-13,-1,d,d+1.6);
    quad('#52747a',[-4.7,-13,d],[-4.7,-1,d],[-7.4,-1,d],[-7.4,-13,d]);
    side('#172f40',-4.32,-2.3,-1,d-.45,d+2.1);
  }
  side('#193547',-4.1,-1.7,-.28,near,far);
  side('#577e83',-4.08,-1.5,-.65,near,far);
  side('#efb67f',-4.07,-.65,-.59,near,far);
  flat('#394658',-.26,-8.2,-4.08,near,far);
  for(let i=178;i>=0;i--){
    const d=i*.95-offset;if(d<near) continue;
    flat('#7e7165',-.22,-7.55,-4.7,d,d+.24);
  }
  for(const x of [-6.97,-5.43]){
    side('#132b38',x,-.22,-.05,near,far);
    flat('#fad2a2',-.05,x-.09,x+.09,near,far);
  }
  // Catenary masts are behind the cars.
  for(let i=12;i>=0;i--){
    const d=27*i+16-offset;if(d<3) continue;
    side('#25404c',-8.1,-.2,6.2,d,d+.19);
    span('#243c4c',[-8.1,6,d],[-5.4,6,d],Math.max(.6,165/d));
    span('#243c4c',[-8.1,4.8,d],[-6.9,6,d],Math.max(.5,70/d));
    span('#243c4c',[-6.2,6,d],[-6.2,5.4,d],Math.max(.5,60/d));
  }
  span('#254454',[-6.2,5.4,near],[-6.2,5.4,far],1.3);
  const front=72-17*t, cars=6,len=15.4;
  function nose(start,sign){
    const ring=(z,r,lo,hi)=>[[-r,lo+.17],[-r,.95*hi],[-.78*r,hi],[.78*r,hi],[r,.95*hi],[r,lo+.17],[.74*r,lo],[-.74*r,lo]].map(([x,y])=>[x-6.2,y,Math.max(near,start+sign*z)]);
    const arr=[[0,.27,.79,1.13],[.38,.82,.67,1.38],[1.6,1.23,.55,1.75],[3,1.39,.52,2.24],[4.6,1.45,.52,3.04],[5.3,1.45,.52,3.27],[6.6,1.45,.52,3.31]];
    const rings=arr.map(a=>ring(...a));
    const colors=['#bac7bf','#faf3d9','#fff7dd','#fff7dd','#f7ebd4','#bdc5bc','#526472','#b0bdb1'];
    const body=(i)=>{
      const a=rings[i],b=rings[i+1];
      for(const j of [0,7,6,5,1,2,3,4]){
        let color=colors[j];
        if(i===3&&[1,2,3].includes(j))color='#163b50';
        const k=(j+1)%8;
        quad(color,a[j],a[k],b[k],b[j]);
      }
      const stripe=(r,y)=>[r[4][0]+.016,y,r[4][2]];
      quad('#cf3b2e',stripe(a,1),stripe(b,1),stripe(b,1.17),stripe(a,1.17));
    };
    for(let i=0;i<6;i++)body(sign>0?5-i:i);
    if(sign>0){
      poly('#ead5b8',rings[0].map(pt=>p(...pt)));
      for(const x of [-.73,.73]){
        const [a,b]=p(x-6.2,1.43,Math.max(near,start+1.3)),d=Math.max(2,start+1);
        oval('#d69448',a,b,137/d,70/d);oval('#fff9bc',a,b,105/d,49/d);
      }
    }
  }
  if(front+len*cars+6.6>near) nose(front+len*cars+6.6,-1);
  for(let i=cars-1;i>=0;i--){
    const d=front+len*i+(i===0?6.6:0),D=front+len*(i+1);
    if(D<near)continue;
    const A=Math.max(near,d);
    flat('#faf4de',3.31,-7.35,-5.05,A,D);
    quad('#fff9e5',[-5.05,3.31,A],[-5.05,3.31,D],[-4.75,3.12,D],[-4.75,3.12,A]);
    side('#253b4d',-4.96,.06,.76,A,D);
    side('#faf1d9',-4.75,.52,3.14,A,D);
    side('#bdc6c2',-4.74,.52,.82,A,D);
    side('#d33827',-4.74,1,1.17,A,D);
    side('#154056',-4.74,1.67,2.58,A,D);
    for(let j=0;j<11;j++){
      const z=d+.9+j*1.27;if(z<near)continue;
      side('#538394',-4.72,1.82,2.45,z,z+.94);
      side('#ffc883',-4.7,1.82,1.9,z,z+.94);
      side('#26445a',-4.71,1.82,2.1,z+.47,z+.75);
    }
    if(i<cars-1)side('#334957',-4.72,.54,3.14,D-.18,D);
  }
  if(front+6.6>near)nose(front,1);
  for(let i=100;i>=0;i--){
    const d=2.2*i-offset;if(d<near)continue;
    side('#142d3c',-4.09,-.5,.29,d,d+.065);
  }
  side('#203b47',-4.06,.23,.3,near,far);
  // Foreground reeds and autumn leaves framing the water.
  for(let i=0;i<94;i++){
    const x=w-102+hash(i)*215+sin(t+i)*6,y=835+hash(i+80)*185;
    const color=['#183c45','#266062','#133843','#c76235'][i%4];
    poly(color,[[x,y],[x-22,y+78],[x-66,y+220],[x+1,y+76]]);
  }
  for(let i=0;i<11;i++){
    const x=MathUtils.euclideanModulo(hash(i+5)*(w+150)-t*(52+hash(i)*40),w+150)-75,y=hash(i+66)*1000+12*t+20*sin(2*t+i);
    c.save();c.translate(x,y);c.rotate(1.4*t+i);
    oval(i%2?'#c84427':'#ed8c3b',0,0,6+3*sin(t+i),2.7);
    c.restore();
  }
}
