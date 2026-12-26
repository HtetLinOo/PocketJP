// Orthographic stage in logical portrait pixels. X points right, Y up, Z toward the viewer.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export const ease=x=>{x=Math.max(0,Math.min(x,1));return x*x*(3-2*x)};
const {sin,cos,PI}=Math;
const V=(...a)=>new T.Vector3(...a);
function place(p,m,x=0,y=0,z=0){
  p.add(m);m.position.set(x,y,z);return m;
}
const group=(p,...a)=>place(p,new T.Group(),...a);
function mesh(p,geo,col,...xyz){
  const mat=typeof col==='string'?new T.MeshPhongMaterial({color:col,specular:0x151112,shininess:12}):col;
  return place(p,new T.Mesh(geo,mat),...xyz);
}
function egg(p,col,x,y,z,w,h,d){
  const a=mesh(p,new T.SphereGeometry(1,24,18),col,x,y,z);
  a.scale.set(w,h,d);return a;
}
function block(p,col,x,y,z,w,h,d,r){
  return mesh(p,new RoundedBoxGeometry(w,h,d,3,r),col,x,y,z);
}
const bar=(p,col,r,...points)=>mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>V(...a))),16,r,9,false),col);
function link(m,a,b){
  const delta=b.clone().sub(a);
  m.position.copy(a).lerp(b,.5);m.scale.y=delta.length()/2+7;
  m.quaternion.setFromUnitVectors(V(0,1,0),delta.normalize());
}
// Draw into cylindrical face coordinates. Eyelids clip pupils and cheeks follow the mouth pose.
function faceMap(zaw){
  const el=document.createElement('canvas');el.width=1024;el.height=512;
  const c=el.getContext('2d'),map=new T.CanvasTexture(el);
  map.colorSpace=T.SRGBColorSpace;map.generateMipmaps=false;map.minFilter=T.LinearFilter;
  const skin=zaw?'#d89362':'#e4a274';
  function oval(col,x,y,a,b){
    c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,0,0,PI*2);c.fill();
  }
  function curve(col,w,...pts){
    c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(...pts.slice(0,2));c.quadraticCurveTo(...pts.slice(2));c.stroke();
  }
  function paint({t,open,shock,brow,smile,look}){
    c.setTransform(1024/(180*PI),0,0,512/240,512,256);
    c.lineCap='round';c.fillStyle=skin;c.fillRect(-300,-121,600,242);
    if(zaw){
      const g=c.createLinearGradient(0,50,0,116);
      g.addColorStop(0,'#55332200');g.addColorStop(1,'#44312bc2');
      oval(g,0,90,126,42);
      for(let i=0;i<120;i++)oval('#351b152f',sin(i*4.7)*82,75+sin(i*193)*22,.8,1.1);
    }
    const blink=Math.pow(Math.max(0,cos(2*PI*(t+(zaw?.01:.78))/3.79)),100);
    for(const s of [-1,1]){
      c.save();c.scale(s,1);
      const g=c.createRadialGradient(57,29,0,57,29,28);
      g.addColorStop(0,'#cc4d3e63');g.addColorStop(1,'#c9443600');
      oval(g,57,29,28,23);
      const e=Math.max(.4,(13+shock*7-2*smile)*(1-blink)),x=36;
      c.save();c.translate(x,5);
      c.beginPath();c.moveTo(-21,1);c.bezierCurveTo(-16,-e*1.5,14,-e*1.6,22,-2);
      c.bezierCurveTo(18,e*1.46,-13,e*1.28,-21,1);c.closePath();
      c.fillStyle='#fff6e5';c.fill();c.strokeStyle='#592e22';c.lineWidth=1.2;c.stroke();c.clip();
      const v=s*look*7;
      oval('#402518',v,0,12.2,13.7);oval('#180f13',v,-1,9,10.5);
      oval('white',v-s*3,-5,3.25,3.25);oval('#ecb493',v+s*4,4,1.2,1.2);
      c.restore();
      curve('#40241d',2.7,16,5,36,4-2.3*e,58,2);
      const y=-23-10*shock-brow*s*6;
      curve('#271b1c',7.5,15,y+3,34,y-10,58,y-2);
      curve('#271b1c',3.1,43,y-5,57,y-5,65,y+1);
      c.restore();
    }
    oval('#a6553b5e',0,36,13,4);
    const w=24+8*smile-10*shock+3*cos(22*t)*open;
    const lip=57-7*smile+3*shock, gape=2+23*open+11*shock;
    if(zaw)for(const s of [-1,1])curve('#5e382dc5',3.6,s*3,45,s*14,41,s*25,49);
    c.beginPath();c.moveTo(-w,lip);
    c.quadraticCurveTo(0,lip+10*smile-6*open-9*shock,w,lip);
    c.quadraticCurveTo(0,lip+10*smile+gape*1.57,-w,lip);
    c.fillStyle='#501d22';c.fill();c.strokeStyle='#762f26';c.lineWidth=2;c.stroke();
    c.save();c.clip();
    if(open>.12){oval('#fff6e6',0,lip-5+4*smile,w,8+2*smile);oval('#e76f68',0,lip+gape*.86+7,w*.71,9)}
    c.restore();map.needsUpdate=true;
  }
  return {paint,skin,mat:new T.MeshPhongMaterial({map,shininess:8,specular:0x100c09})};
}
// Swept tapered locks. The silhouette changes from short side-swept hair to upright spikes.
function hair(head,zaw){
  const dark=zaw?'#311e1b':'#201c21';
  egg(head,dark,0,65,-15,96,66,92);
  egg(head,dark,0,26,-43,92,87,65);
  for(const s of [-1,1]) egg(head,dark,s*82,41,4,14,43,37);
  for(let i=0;i<27;i++){
    const a=(i%9-4)/4, row=Math.floor(i/9),r=16+3*sin(18*i);
    const x=a*76,y=76+row*16-a*a*13, z=63-row*32-28*a*a;
    const dx=zaw?a*21+11*sin(i*23):30;
    const dy=(zaw?62:37)+12*sin(i*5)-a*a*15;
    const curve=new T.CatmullRomCurve3([V(x,y,z),V(x+dx*.14,y+dy*.45,z+10),V(x+dx*.65,y+dy*.83,z+4),V(x+dx,y+dy,z-7)]);
    const strand=new T.TubeGeometry(curve,10,r,9,false),v=strand.attributes.position;
    for(let j=0;j<v.count;j++){
      const u=Math.floor(j/10)/10, p=curve.getPointAt(u);
      const pt=V().fromBufferAttribute(v,j).lerp(p,u**1.65);
      v.setXYZ(j,pt.x,pt.y,pt.z);
    }
    strand.computeVertexNormals();
    mesh(head,strand,i%3?dark:(zaw?'#503024':'#32292a'));
  }
}
function face(head,zaw){
  const {paint,skin,mat}=faceMap(zaw), geo=new T.SphereGeometry(1,64,48);
  const pos=geo.attributes.position, uv=geo.attributes.uv;
  for(let i=0;i<pos.count;i++){
    let x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
    uv.setXY(i,.5+Math.atan2(x,z)/(PI*2),.5+y*.48);
    const lower=Math.min(0,y);
    pos.setXYZ(i,x*(zaw?96:91)*(1+(zaw?.015:.085)*lower),115*y,z*93-17*lower);
  }
  geo.computeVertexNormals();mesh(head,geo,mat);
  for(const s of [-1,1]){
    egg(head,skin,s*93,-9,-3,16,25,13);
    egg(head,'#bd674e',s*99,-9,5,7,14,6);
  }
  egg(head,skin,0,-17,90,10,19,7);
  egg(head,skin,0,-27,94,13,9,10);
  for(const s of [-1,1])egg(head,'#995439',s*7,-32,100,2.8,1.6,1.4);
  hair(head,zaw);
  const shades=group(head,0,-5,103);
  if(zaw){
    for(const s of [-1,1]){
      const lens=group(shades,s*42,0,-6);
      lens.rotation.y=s*.32;lens.rotation.z=s*.065;
      // Rounded lenses and silver frames have their own curved rim.
      const shape=new T.Shape();
      shape.moveTo(-38,7);shape.quadraticCurveTo(-40,26,-22,26);shape.lineTo(23,26);
      shape.quadraticCurveTo(41,25,37,6);shape.quadraticCurveTo(33,-25,4,-26);
      shape.quadraticCurveTo(-32,-28,-38,7);
      mesh(lens,new T.ExtrudeGeometry(shape,{depth:2,bevelSegments:3,bevelSize:2,bevelThickness:1}),'#e8e2da');
      mesh(lens,new T.ShapeGeometry(shape),new T.MeshPhongMaterial({color:'#272531',specular:0x47405b,shininess:20}),0,0,3.2);
      bar(lens,'#666778',1.35,[-25,15,4],[-10,18,4],[4,19,4]);
      bar(shades,'#c5bcad',2,[s*77,9,-17],[s*94,11,-53],[s*96,8,-112]);
    }
    for(const y of [10,24])bar(shades,'#d1c6b6',2,[-12,y,4],[0,y+2,5],[12,y,4]);
  }
  return {paint,shades,skin};
}
function actor(scene,zaw){
  const root=group(scene),body=group(root),head=group(root);
  const {paint,shades,skin}=face(head,zaw);
  const cloth=zaw?'#ee711b':'#19716e', seam=zaw?'#b54413':'#0a4a4a';
  egg(body,cloth,0,-298,-15,zaw?127:111,173,78);
  block(body,cloth,0,-363,-10,zaw?210:178,147,112,47);
  for(const s of [-1,1])egg(body,zaw?'#253451':'#292937',s*47,-521,-19,52,154,55);
  egg(body,skin,0,-116,0,42,64,39);
  if(zaw){
    for(const s of [-1,1]){
      egg(body,'#df5d16',s*50,-133,-12,68,40,75).rotation.z=s*.2;
      bar(body,'#ffba69',3,[s*27,-145,52],[s*25,-177,61],[s*31,-226,67]);
      egg(body,'#b94418',s*31,-226,68,4,8,4);
    }
    block(body,'#332e32',0,-267,73,25,324,10,4).rotation.z=.64;
    block(body,'#25252f',38,-320,82,130,80,32,14).rotation.z=.42;
    block(body,'#6a5c55',-38,-216,82,31,27,6,3).rotation.z=.64;
  }else{
    egg(body,'#fff1d8',0,-284,37,54,153,30);
    for(const s of [-1,1]){
      egg(body,seam,s*54,-167,43,17,54,16).rotation.z=-s*.64;
      for(let i=0;i<4;i++)egg(body,'#d8b684',s*60,-220-i*45,54,3,3,3);
    }
  }
  const arms=[-1,1].map(s=>{
    const sleeve=egg(body,cloth,0,0,0,35,1,39),arm=egg(body,skin,0,0,0,22,1,22);
    const hand=group(body);
    const phone=group(hand);block(phone,'#13202e',0,13,-8,49,95,10,5);
    block(phone,'#415365',-11,42,-1,18,24,4,2);
    for(let k=0;k<2;k++)egg(phone,'#15131a',-11,37+10*k,2,4,4,1);
    egg(hand,skin,0,-14,5,24,28,17);
    const finger=egg(hand,skin,-s*14,9,7,7,22,8);
    for(let k=0;k<3;k++)egg(hand,skin,s*(k*10-3),-4,14,6,14,6);
    egg(hand,skin,-s*20,-16,18,10,15,9).rotation.z=-s*.7;
    return (gesture,call,grab)=>{
      const outer=(zaw?s===1:s===-1);
      const talk=outer?call:0,point=zaw&&!outer?gesture:0, reach=zaw&&outer?grab:0;
      const elbow=V(s*(128+35*(talk+point+reach)),-280+62*(talk+point+reach),5+40*(talk+point+reach));
      const palm=V(s*111,-407,31);
      palm.lerp(V(s*129,-92,105),point).lerp(V(s*107,-37,51),talk).lerp(V(s*85,-16-96*reach,140),reach);
      link(sleeve,V(s*86,-176,-8),elbow);link(arm,elbow,palm);
      hand.position.copy(palm);hand.rotation.set(.02,s*(-.64*talk),s*(-.22*point+.13*talk));
      finger.position.y=7+point*17;finger.scale.y=17+point*16;
      phone.visible=talk>.15;
    };
  });
  return ({t,x,y,scale,yaw,roll,open,shock,smile,brow,look,gesture=0,call=0,grab=0,drop=0})=>{
    root.visible=scale>0;
    if(!root.visible)return;
    root.position.set(x-281.25,500-y,0);root.scale.setScalar(scale);
    head.position.y=2*sin(4*t)+open*2;head.rotation.set(.04*sin(3*t)-shock*.16+.052*open,yaw,roll);
    body.rotation.y=yaw*.31;body.position.y=2.4*sin(3*t);
    shades.position.set(0,-5-74*drop,103+33*drop);
    shades.rotation.x=drop*.55;shades.visible=zaw&&drop<.99;
    arms.forEach(fn=>fn(gesture,call,grab));
    paint({t,open,shock,smile,brow,look});
  };
}
export function createStage(canvas){
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:true});
  renderer.setSize(canvas.width,canvas.height,false);
  const camera=new T.OrthographicCamera(-281.25,281.25,500,-500,1,3000);
  camera.position.z=1400;
  const scene=new T.Scene();
  scene.add(new T.HemisphereLight(0xfff7ef,0xf4c1a1,1.7));
  place(scene,new T.DirectionalLight(0xffefd7,1.88),-4,6,5);
  place(scene,new T.DirectionalLight(0xffbd6c,2.6),5,4,-4);
  const h=actor(scene,false),z=actor(scene,true);
  return {
    update(a,b){h(a);z(b);renderer.render(scene,camera)},
    dispose(){
      scene.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()});
      renderer.dispose();
    }
  };
}
