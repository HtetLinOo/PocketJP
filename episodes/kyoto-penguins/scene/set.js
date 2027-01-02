import * as T from 'three';
import {buildCast,pose,perform,ease} from './cast.js';

const aspect=16/9;
export function planView(cast,shot){
  // Reserve space for the watermark above and for captions below the actors.
  const bounds=new T.Box3();
  for(const mark of shot.cast){
    const puppet=cast[mark.name];
    pose(puppet,mark,{...shot,dt:0});
    bounds.expandByObject(puppet.root,true);
  }
  const span=bounds.getSize(new T.Vector3()),center=bounds.getCenter(new T.Vector3());
  const width=Math.max(span.x/.902,(span.y+.11)/(.495*aspect));
  const height=width*aspect;
  return {left:center.x-width/2,right:center.x+width/2,
    top:bounds.min.y+height*.706,bottom:bounds.min.y-height*.294};
}
export function setUp(cuts,reduced){
  const cast=buildCast();
  const views=new Map(cuts.map(s=>[s.id,planView(cast,s)]));
  const renderer=new T.WebGLRenderer({alpha:true,antialias:!reduced,preserveDrawingBuffer:true});
  renderer.setSize(reduced?540:1080,reduced?960:1920,false);
  renderer.setClearColor(0,0);
  const camera=new T.OrthographicCamera(-3,3,5,-5,.1,70);
  camera.position.z=19;
  const scene=new T.Scene();
  const key=new T.DirectionalLight(0xffedcf,2.14);
  const rim=new T.DirectionalLight(0xa7edff,2.96);
  key.position.set(-4,6,5);rim.position.set(3,4,-4);
  scene.add(new T.HemisphereLight(0xfffaff,0xffdbc6,1.72),key,rim);
  for(const r of Object.values(cast))scene.add(r.root);
  return (ctx,shot)=>{
    const view=focus(views.get(shot.id),shot);
    Object.assign(camera,view);camera.updateProjectionMatrix();
    for(const r of Object.values(cast))r.root.visible=false;
    for(const mark of shot.cast){
      const r=cast[mark.name];r.root.visible=true;perform(r,mark,shot);
      const sx=1080/(view.right-view.left);
      const scale=mark.size*sx*(mark.name==='ushiwaka'?.58:1);
      ctx.save();
      ctx.translate((r.root.position.x-view.left)*sx,(view.top-mark.feetY)*sx);
      ctx.scale(scale,.184*scale);
      const ink=ctx.createRadialGradient(0,0,0,0,0,1.46);
      ink.addColorStop(0,'#30131c99');ink.addColorStop(.5,'#4b261946');ink.addColorStop(1,'#78412900');
      ctx.fillStyle=ink;ctx.fillRect(-1.47,-1.47,2.94,2.94);
      ctx.restore();
    }
    renderer.render(scene,camera);
    ctx.drawImage(renderer.domElement,0,0,1080,1920);
  };
}

// Interpolate the orthographic crop, keeping the chosen point fixed on screen.
export function focus(v,q){
  const {id,dt:t,since}=q;
  let z=1+.034*q.u,x=.5,y=.45;
  if(id==='stakeout')z=1.13+.22*ease(since(2),.25);
  if(id==='notes')z+=.17*ease(since(3),.65);
  if(id==='couple'){x=.76-.52*ease(since(1),.48);z=1.18}
  if(id==='sideeye'){
    const snap=ease(since(2)+.09,.18);
    x=.9-.8*snap;
    z=1.08+.72*ease(since(1),.22)+.15*snap;
    y=.37;
  }
  if(id==='snack')z+=.23*ease(since(2),.15);
  if(id==='flutter')z+=.23*ease(since(4),1.5);
  if(id==='callback')z+=.26*ease(since(1),.3);
  if(id==='crush')z+=.15*(1-ease(t,.28));
  const dx=(v.right-v.left)*(1-1/z),dy=(v.top-v.bottom)*(1-1/z);
  return {left:v.left+dx*x,right:v.right-dx*(1-x),top:v.top-dy*y,bottom:v.bottom+dy*(1-y)};
}
