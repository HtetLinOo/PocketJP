import {PerspectiveCamera,Vector3} from 'three';
import {W,rect,dot,glow,grad,hash,poly,line,num,text,green,group} from './graphics.js';
const steel='#95aec0', ink='#071021';
// Metres. Camera tracks parallel to the rails. Project both trucks of every car
// at its own depth, keeping the spacing and foreshortening through the pass.
export function railwayView(c,t,follow=false){
  const f=790, angle=follow?.409+.064*Math.sin(t*.53):.335+.016*t;
  const cam=new PerspectiveCamera(2*Math.atan(500/f)*180/Math.PI,W/1000,.1,950);
  const h=follow?3.25+.48*Math.cos(t*.71):4.84-.164*t;
  const horizon=follow?496:473, lateral=follow?6.45-.17*t:6.8;
  cam.position.set(lateral,h,0);cam.rotation.y=angle;cam.updateMatrixWorld();
  const v=new Vector3();
  function p(x,y,d){
    v.set(x,y,-d).project(cam);
    return [(1+v.x)*W*.5,horizon-v.y*500];
  }
  const near=2.2, far=380, travel=follow?14*t:2.4*t;
  function side(col,x,y,Y,a,b){
    poly(c,col,p(x,y,a),p(x,y,b),p(x,Y,b),p(x,Y,a))
  }
  function flat(col,y,x,X,a,b){
    poly(c,col,p(x,y,a),p(X,y,a),p(X,y,b),p(x,y,b))
  }
  function span(col,w,a,b){line(c,col,w,p(...a),p(...b))}
  for(let z=250-travel%16;z>near;z-=16){
    side('#070e1b',1.64,-14,-1,z,z+2.2);side('#2e3c54',1.69,-14,-1,z,z+.25);
    poly(c,'#142036',p(-4,-1,z),p(1.65,-1,z),p(1.65,-14,z),p(-4,-14,z))
  }
  side('#081021',2.64,-1.55,-.18,near,far);side('#364460',2.66,-1.39,-.43,near,far);
  side('#83aec5',2.67,-.53,-.49,near,far);
  flat('#111829',-.19,-6.9,2.69,near,far);
  for(let z=99-travel%.75;z>near;z-=.75)flat('#293247',-.16,-6.6,2.2,z,z+.29);
  for(const x of [-5.2,-4.1,-.54,.54]){
    side('#020719',x+.05,-.19,.02,near,far);flat('#d8e8ee',.02,x-.05,x+.05,near,far);
    flat('#7f9bc4',-.02,x+.06,x+.08,near,far)
  }
  for(let z=192-travel%24;z>near;z-=24){
    side('#12192b',-6.4,-.17,6.5,z,z+.22);
    span('#0f1b34',Math.max(1,125/z),[-6.45,6.24,z],[1,6.24,z]);
    span('#243957',77/z,[-6.4,5,z],[-4,6.24,z]);
    for(const x of [-4.6,0])span('#10213d',42/z,[x,6.24,z],[x,5.18,z]);
    glow(c,...p(.88,6.24,z),440/z,'#b4daff',.48);
    dot(c,...p(.88,6.24,z),50/z,'#f9ffff')
  }
  for(const x of [-4.6,0]){
    span('#060f23',1.2,[x,5.18,near],[x,5.18,far]);
    span('#19213e',.82,[x,5.92,near],[x,5.92,far])
  }
  // Opposing service on the second track.
  for(let i=0;i<9;i++){
    const z=21+(follow?26:14)*t-20*i,a=Math.max(near,z-19.6);
    if(a>=z)continue;
    side('#91a5ba',-3.22,.49,3.56,a,z);side('#458cdb',-3.21,1.14,1.52,a,z);
    for(let j=0;j<12;j++){
      const d=z-.48-1.56*j;if(d<a)break;
      side('#ffe5b3',-3.21,1.94,3,Math.max(a,d-1.14),d)
    }
  }
  const head=follow?16.3-6.5*Math.sin(t*.26):70-t*13.7;
  for(let i=9;i>=0;i--){
    const z=head+20*i, b=z+19.62,a=Math.max(near,z);
    if(b<=a)continue;
    const wall=(color,lo,hi,l=0,r=19.62,x=1.46)=>{
      if(z+r>a)side(color,x,lo,hi,Math.max(a,z+l),z+r)
    };
    flat('#030918b0',.05,-1.6,2.15,a,b);
    wall(ink,.28,.99,0,19.62,1.25);wall('#445469',.42,.79,4,15,1.27);
    for(const truck of [2,16]){
      wall('#111926',.08,.76,truck-1,truck+2.5,1.32);
      for(let j=0;j<2;j++){
        const depth=z+truck+j*1.65;if(depth<a)continue;
        const [x,y]=p(1.34,.39,depth);
        dot(c,x,y,225/depth,'#141a29');dot(c,x,y,91/depth,'#62768b')
      }
    }
    wall(steel,.78,3.59);wall('#566c85',.78,1);wall('#e4eff4',3.31,3.5);
    wall('#597492',3.53,3.71);wall('#8ea5c1',3.7,3.76);
    if(h>3.7)flat('#94a5bb',3.74,-1.41,1.46,a,b);
    wall('#485a71',3.76,4.02,5,14,1.07);
    for(let j=0;j<17;j++)wall('#233245',3.81,3.94,5.1+.51*j,5.45+.51*j,1.08);
    wall('#28374d',.88,3.65,19.38,19.62);wall('#111a2c',1.1,3.48,19.6,20.01,1.3);
    wall('#6d9a27',1.16,1.59);wall(green,1.25,1.56);wall('#b1ed53',3.13,3.31);
    for(let j=0;j<4;j++){
      const d=1.7+4.7*j;
      wall('#344851',.83,3.38,d,d+1.51);wall('#99cd37',.9,3.34,d+.05,d+1.46);
      wall('#38502f',.92,3.35,d+.72,d+.77);
      for(const k of [d+.13,d+.85]){
        wall(ink,1.63,3.04,k,k+.51);wall('#f7dbad',1.72,2.96,k+.05,k+.46)
      }
      const left=d+1.76,right=j===3?19.18:d+4.42;
      wall('#11233a',1.7,3.09,left,right);wall('#fee9bb',1.81,3,left+.08,right-.08);
      wall('#fffef0',2.87,2.96,left+.12,right-.1);wall('#6d91a0',1.84,2.18,left+.1,right-.12);
      for(let k=0;k<3;k++){
        const l=left+.14+k*.75;
        if(l+.36>right)break;
        wall('#4c5157',1.82,2.32,l,l+.39);wall('#393b45',2.28,2.51+hash(i+j+k)*.17,l+.08,l+.31)
      }
      wall('#263441',1.72,3.04,(left+right)*.5,(left+right)*.5+.06)
    }
    for(let j=0;j<14;j++){
      const d=(j*1.37+travel+z+200)%19;
      wall(j%4?'#10316225':'#fffdea47',.8,3.62,d,d+.19+hash(j)*.48)
    }
    if(i===0&&a===z){
      const left=p(-1.46,.76,z),right=p(1.46,.76,z),up=p(-1.46,3.76,z);
      // Local cab elevation. Map the face onto the projected corner axes.
      c.save();c.transform((right[0]-left[0])/292,(right[1]-left[1])/292,0,(left[1]-up[1])/300,...up);
      rect(c,0,0,292,300,'#657888',22);rect(c,3,2,285,292,grad(c,0,297,'#e6ff66','#8dd31e','#497e16'),20);
      rect(c,10,9,271,258,'#0b1621',16);rect(c,19,57,253,149,grad(c,55,198,'#4a6685','#16354c','#081526'),7);
      rect(c,143,56,5,153,'#0c1426');
      for(let j=0;j<7;j++)poly(c,'#92e3ff1a',[30+j*33,61],[57+j*33,61],[30+j*33,167],[19+j*33,167]);
      for(const x of [65,190]){
        line(c,'#060e1d',4,[x,201],[x+30,139]);line(c,'#070e19',3,[x+6,184],[x+50,101])
      }
      text(c,'山手線',146,27,22,'#efffb0');num(c,'YAMANOTE LINE',146,46,9,'#f0ffc6');
      rect(c,16,219,259,37,'#8bca25',5);
      for(let j=0;j<5;j++)rect(c,27,224+j*6,236,2,'#c6f14798');
      rect(c,87,267,117,31,'#34404c',4);rect(c,111,274,69,23,ink,4);
      poly(c,'#56687e',[10,296],[277,296],[262,337],[203,337],[183,314],[107,314],[85,337],[27,337]);
      for(const x of [34,255]){
        glow(c,x,34,90,'#7cdaff',.62);rect(c,x-15,27,30,12,'#ffffff',4);
        glow(c,x,34,32,'#ffffde',.92);rect(c,x-42,33,84,1,'#d2f8ffad')
      }
      c.restore();
      for(const x of [-1,1])glow(c,...p(x,0,z-1),640/z,'#8fc5ff',.64)
    }
  }
  for(let d=100-travel%2;d>near;d-=2)side('#131f37',2.58,-.41,.32,d,d+.08);
  side('#6a839b',2.61,.27,.33,near,far);
}
