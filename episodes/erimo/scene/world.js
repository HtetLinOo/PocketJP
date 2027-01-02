// Miniature sets. One orthographic camera and a shared mesh/material palette.
// No simulation clock: waves, joints and wind all use the requested frame.
import * as T from 'three';
const {sin,cos,PI}=Math, tau=2*PI;
const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
const frac=x=>x-Math.floor(x);
const rand=i=>frac(sin(i*471.31+34)*14123);
const geo={
  egg:new T.SphereGeometry(1,22,14), block:new T.BoxGeometry(),
  trunk:new T.CylinderGeometry(1,1,1,12), cone:new T.ConeGeometry(1,1,10),
  rock:new T.DodecahedronGeometry(1),ring:new T.TorusGeometry(1,.067,7,42)
};
const paint=new Map();
function add(parent,obj,x=0,y=0,z=0){
  obj.position.set(x,y,z);parent.add(obj);return obj;
}
const group=(p,...xyz)=>add(p,new T.Group(),...xyz);
function part(p,type,color,x,y,z,a,b=a,d=a){
  if(!paint.has(color))paint.set(color,new T.MeshStandardMaterial({color,roughness:.8}));
  const mesh=add(p,new T.Mesh(geo[type],paint.get(color)),x,y,z);
  mesh.scale.set(a,b,d);return mesh;
}
const egg=(p,...v)=>part(p,'egg',...v),box=(p,...v)=>part(p,'block',...v);
const post=(p,...v)=>part(p,'trunk',...v),rock=(p,...v)=>part(p,'rock',...v);
const navy=0x18334b,coal=0x262038,cream=0xfff4d5,red=0xe64a2d,teal=0x007978,yellow=0xffbc21,wood=0x94452b;
function stick(p,c,a,b,r){
  const x=new T.Vector3(...a),y=new T.Vector3(...b),dist=x.distanceTo(y);
  const ob=post(p,c,...x.clone().lerp(y,.5).toArray(),r,dist,r);
  ob.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),y.sub(x).normalize());
  return ob;
}
function plant(p,x,y,z){
  const g=group(p,x,y,z);
  for(let i=-2;i<=2;i++){
    const leaf=group(g,0,0,0);
    leaf.rotation.z=i*.4;leaf.rotation.y=i*2.1;
    egg(leaf,[0x279843,0xa4cf29,0x68be39][Math.abs(i)],0,.39,0,.13,.48,.067);
  }
  return g;
}
function fisherman(parent,jacket,hat){
  const g=group(parent),torso=group(g,0,1.17,0),head=group(torso,0,2.13,0);
  egg(g,0x704327,0,.02,.02,1,.03,.54);
  egg(torso,jacket,0,.52,0,.81,1.01,.59);
  egg(torso,navy,0,.17,.15,.7,.63,.52);
  box(torso,navy,0,.63,.54,.95,.8,.18);
  box(torso,teal,0,.49,.65,.6,.32,.06);
  egg(torso,red,0,1.32,0,.77,.22,.65);
  egg(torso,red,.66,1.14,.53,.16,.38,.12).rotation.z=.65;
  egg(head,0xffb278,0,.14,0,1.25,1.12,1.03);
  egg(head,0xffc18b,0,-.04,.27,1.21,.92,.83);
  egg(head,0x53302b,0,.62,-.21,1.29,.83,1.05);
  egg(head,hat,0,.96,0,1.32,.83,1.15);
  egg(head,hat,0,.75,.48,1.38,.18,1.02);
  post(head,hat,0,1.75,0,.17,.15,.16);
  egg(head,cream,0,1.2,1.065,.285,.285,.065);
  egg(head,red,0,1.2,1.13,.14,.14,.04);
  egg(head,0xe57751,0,-.095,1.10,.15,.11,.115);
  const lips=egg(head,coal,0,-.40,1.04,.145,.13,.06);
  const grin=add(head,new T.Mesh(new T.TorusGeometry(.25,.043,6,19,PI),paint.get(coal)),0,-.27,1.04);
  grin.rotation.z=PI;
  const eyes=[],arms=[],brows=[];
  for(const side of [-1,1]){
    egg(head,0xf19e72,side*1.18,.02,0,.208,.3,.22);
    const eye=group(head,side*.46,.128,1.023);
    egg(eye,coal,0,0,0,.127,.199,.075);
    egg(eye,0xffffff,-.034,.08,.059,.038);
    eyes.push(eye);
    brows.push(egg(head,0x56332e,.48*side,.49,.965,.22,.053,.06));
    egg(head,0xf07459,.79*side,-.18,.86,.215,.082,.064).rotation.y=side*.54;
    post(g,navy,.388*side,.83,0,.255,1,.248);
    post(g,yellow,.388*side,.45,0,.303,.59,.30);
    egg(g,0xf99916,.388*side,.24,.14,.39,.25,.55);
    egg(g,navy,.388*side,.105,.16,.4,.097,.57);
    box(torso,navy,side*.399,1,.475,.165,.55,.125).rotation.z=-side*.225;
    egg(torso,yellow,.395*side,.895,.643,.079);
    const arm=group(torso,side*.65,1.035,0);
    egg(arm,jacket,0,-.47,0,.263,.645,.285);
    post(arm,cream,0,-.925,0,.266,.14,.274);
    const hand=group(arm,0,-1.18,.04);
    egg(hand,teal,0,0,0,.305,.334,.30);
    egg(hand,teal,-.215*side,.055,.115,.135,.194,.145);
    arms.push({arm,hand});
  }
  const tool=group(arms[1].hand,0,0,.22);
  const net=group(tool),hoe=group(tool);
  post(net,wood,0,.5,0,.071,2.4,.071);
  const hoop=group(net,0,2.54,0);
  part(hoop,'ring',cream,0,0,0,.92);
  for(let i=-3;i<=3;i++){
    const x=i*.24,y=Math.sqrt(.92**2-x*x);
    stick(hoop,cream,[x,-y,0],[x,y,0],.018);
    stick(hoop,cream,[-y,x,0],[y,x,0],.018);
  }
  post(hoe,wood,0,0,0,.095,3.21,.095);
  box(hoe,0x5b778b,0,-1.58,.271,.77,.134,.755).rotation.x=-.34;
  box(hoe,0xb6cfda,0,-1.47,.63,.773,.105,.139).rotation.x=-.34;
  post(hoe,cream,0,1.49,0,.103,.124,.106);
  return {g,pose(t,mode,smile=true,lift=0){
    const breathe=.038*sin(t*4);
    torso.position.y=1.17+breathe;
    head.rotation.set(.033*cos(t*3),.14*sin(t*2),smile?.07*sin(t*3):-.137);
    lips.visible=!smile;grin.visible=smile;
    eyes.forEach((eye,i)=>{
      eye.scale.y=.08+.92*ease(Math.abs(frac((t+.5)/3.27)-.5)*42);
      brows[i].rotation.z=(i?1:-1)*(smile?.09:-.31);
    });
    const a=arms[0].arm,b=arms[1].arm;
    a.rotation.z=-.42-lift*(1.63+.38*sin(12*t));
    a.rotation.x=-.29;
    b.rotation.z=mode?1.30+.09*sin(t*4):.43;
    b.rotation.x=-.32;
    tool.visible=!!mode;net.visible=mode==='net';hoe.visible=mode==='hoe';
    tool.rotation.z=-b.rotation.z+(net.visible?-.215:-.18)+.09*sin(t*3);
    tool.rotation.x=.13;
  }};
}

function fish(parent,i){
  const g=group(parent),color=[0xff7930,0x27bed1,0xffc333,0xf35d56][i%4];
  egg(g,color,0,0,0,.67,.39,.24);
  egg(g,cream,.075,-.153,.03,.53,.23,.225);
  const tail=group(g,-.52,0,0);
  for(const s of [-1,1]){
    egg(tail,color,-.19,s*.14,0,.34,.137,.068).rotation.z=-s*.66;
    egg(g,cream,.35,.098,s*.19,.116);
    egg(g,navy,.39,.11,s*.267,.064);
    egg(g,color,-.141,-.09,s*.235,.207,.112,.065).rotation.z=.4;
  }
  egg(g,color,-.128,.327,0,.218,.149,.071).rotation.z=-.32;
  for(let k=0;k<3;k++)egg(g,cream,-.36+k*.152,.139,.203,.039);
  return {g,tail};
}
function dock(scene){
  const g=group(scene);
  for(let i=0;i<13;i++){
    const z=-2+i*.73;
    box(g,[0xc98044,0xd69956,0xc77b3d][i%3],0,-.162,z,11,.3,.704);
    for(const x of [-3.7,3.7])post(g,navy,x,-.003,z,.05,.027,.05);
    for(let j=0;j<6;j++)egg(g,0xbb6b34,9*(rand(i*21+j)-.5),-.009,z+.21*sin(i+j),.4*rand(j+3*i),.008,.019);
  }
  for(const x of [-3.62,3.62]){
    post(g,wood,x,.06,-1.65,.33,2.06,.33);
    post(g,0xf0b879,x,1.10,-1.65,.315,.044,.315);
    for(let k=0;k<3;k++)part(g,'ring',cream,x,.52+.107*k,-1.65,.359).rotation.x=PI/2;
  }
  return g;
}
function littleBoat(scene){
  const g=group(scene);
  egg(g,red,0,0,0,1.97,.63,.82);
  egg(g,cream,0,.24,0,2.15,.48,.89);
  box(g,0xf4e9ce,.21,.899,0,1.77,1.04,1.12);
  for(const x of [-.32,.26,.84])box(g,navy,x,.985,.57,.417,.462,.069);
  box(g,teal,.25,1.465,0,2.21,.155,1.37);
  post(g,wood,-1,.95,0,.05,2.71,.05);
  box(g,red,-.59,2.069,0,.8,.399,.089);
  return g;
}
function terrain(scene){
  const g=group(scene),trees=[],fences=[];
  egg(g,0xca7041,0,-.69,0,5.11,1.51,6.4);
  const turf=egg(g,0x87bd39,0,-.61,0,5.15,1.52,6.42);
  const height=(x,z)=>-.69+1.51*Math.sqrt(Math.max(0,1-(x/5.11)**2-(z/6.4)**2));
  for(let i=0;i<67;i++){
    const a=i*2.39996,r=Math.sqrt((i+.6)/67),x=4.7*r*cos(a),z=5.7*r*sin(a);
    const tree=group(g,x,height(x,z),z);
    post(tree,wood,0,.48,0,.094,1,.09);
    for(let k=0;k<3;k++)part(tree,'cone',[0x146c48,0x16945a,0x56b744][k],0,.77+k*.43,0,.63-k*.109,1.18,.63-k*.109);
    const crown=group(tree);
    for(let k=0;k<3;k++)rock(crown,[0x187852,0x62a82d,0x98c237][k],.316*cos(k*2.2),1.24+.32*k,.24*sin(2*k),.58,.603,.59);
    trees.push({tree,crown,scale:.62+.55*rand(i)});
    if(i%3===0)rock(g,0x8e5237,x,height(x,z),z,.13,.08,.116);
  }
  for(let i=0;i<61;i++){
    const a=i*tau/61;
    rock(g,i%3===0?0x525a64:0x82756b,4.86*cos(a),-.61,6.04*sin(a),.49,.41+.34*rand(i),.54);
  }
  for(let j=0;j<3;j++){
    const z=2.3-j*2.1;
    for(let i=0;i<13;i++){
      const x=(i-6)*.36;
      const o=box(g,0xc18752,x,height(x,z)+.31,z,.22,.82,.07);
      fences.push(o);
    }
  }
  const sea=box(g,0x1396ae,0,-1.16,0,42,.7,34);
  for(let k=0;k<92;k++){
    const a=k*2.39996,r=1.02+rand(k)*.95;
    egg(g,0x83e5e1,5.1*r*cos(a),-.795,6.5*r*sin(a),.38,.02,.063);
  }
  return {g,update(id,u,t,since){
    const cleared=id==='clear'?ease((u-.08)/.84):id==='cape'?0:1;
    const restored=id==='grow'?ease((u-.04)/.76):0;
    const grass=1-cleared+restored;
    turf.scale.set(5.15*Math.sqrt(1-cleared+Math.min(1,restored*3)),1.52,6.42*Math.sqrt(1-cleared+Math.min(1,restored*3)));
    turf.visible=grass>.001;
    trees.forEach(({tree,crown,scale},i)=>{
      const v=id==='grow'?ease((restored-.52*rand(i)-.18)/.3):1-ease((cleared-.77*rand(i))/.23);
      tree.visible=v>.01;tree.scale.setScalar(v*scale);
      tree.rotation.z=.064*sin(t*2.6+i)+(id==='clear'?(1-v)*1.15:0);
      crown.visible=id!=='grow';
      for(let k=1;k<4;k++)tree.children[k].visible=!crown.visible;
    });
    fences.forEach(o=>{o.visible=id==='grow';if(o.visible)o.scale.y=.82*ease(since(1)*2.8)});
    sea.position.y=-1.16+.028*sin(t*2);
    g.rotation.y=.27*sin(t*.52);
  }};
}

function undersea(scene){
  const g=group(scene);
  const school=Array.from({length:17},(_,i)=>fish(g,i));
  const kelp=[];
  for(let i=0;i<26;i++){
    const x=(rand(i)-.5)*12,z=6*rand(i+57)-3;
    const stem=group(g,x,-3.8,z);
    for(let j=0;j<7;j++){
      egg(stem,j%2?0x318256:0x80b92c,.154*(j%2?1:-1),j*.46,0,.209,.488,.126).rotation.z=j%2?-.5:.5;
    }
    kelp.push(stem);
    rock(g,[0x546074,0x697273,0x444350][i%3],x,-3.86,z,.78,.53,.68);
  }
  return {g,update(id,u,t,since){
    const murk=id==='mud'?ease(u*2.7):1-ease(1.65*u);
    // Hold back the shoal through the narrator's pause before the return.
    const away=id==='mud'?ease((since(1)-.9)/1.6):1-ease((since(2)+.3)/1.02);
    school.forEach(({g:f,tail},i)=>{
      const k=i===0?1.76:.37+rand(i)*.66;
      const x=i===0?-1.88+u*3.31:frac(.113*i+t*.087)*14-7;
      f.position.set(x+(id==='mud'?15:-15)*ease(away*1.47-rand(i+11)*.45),i===0?.81+sin(t*3)*.21:5.23*rand(i+92)-1.59+.32*sin(2*t+i),i===0?2.7:-3+3.9*rand(i+1));
      f.scale.setScalar(k);
      f.rotation.y=.27*sin(t*5+i);f.rotation.z=.141*cos(t*2.6+i);
      tail.rotation.y=.71*sin(t*12+i);
    });
    kelp.forEach((s,i)=>{
      s.rotation.z=.14*sin(t*2+i)+murk*(i%2?1:-1)*1.19;
      s.scale.y=(1-murk*.63)*(.44+rand(i+75)*.69);
    });
  }};
}
function earth(scene){
  const g=group(scene),seeds=[],wrack=[],grass=[];
  box(g,0xc57d43,0,-3.56,-2,16,7,8);
  box(g,0x7c3927,0,-4.32,-1.94,16,6.11,8);
  for(let i=0;i<67;i++){
    const x=rand(i)*12-6,y=-.32-rand(i+9)*5;
    rock(g,[0x993f20,0xc66936,0xffae5c,0x632c22][i%4],x,y,2.074,.08+.14*rand(i+70),.089,.046);
  }
  for(let i=0;i<25;i++){
    seeds.push(egg(g,0xffcf56,0,0,0,.135,.083,.089));
    const frond=group(g,0,0,0);
    for(let j=0;j<4;j++)egg(frond,[0x26634a,0x80a52e,0x388445][(i+j)%3],.36*j-.54,0,.06*cos(j*3),.41,.098,.24).rotation.y=.252*sin(j*3);
    wrack.push(frond);
    grass.push(plant(g,(i%9-4)*1.15,0,1.79-Math.floor(i/9)*.67));
  }
  // Rootlets sit just in front of the soil cut face at z=2.06.
  const roots=[];
  for(let j=-3;j<=3;j++){
    const root=group(g,j*1.15,-.05,2.115);
    let a=[0,0,0];
    for(let n=1;n<=7;n++){
      const dx=.135*sin(n*1.66+j*4);
      const b=[dx,-n*(.27+.09*cos(j*3)),.01];
      stick(root,0xffe497,a,b,.048-.0044*n);
      if(n>1){
        const side=n%2===0?-1:1;
        const tip=[dx+side*(.22+rand(j+n)*.23),b[1]-.36,0];
        stick(root,0xffdd8c,b,tip,.027);
        stick(root,0xffdd8c,tip,[tip[0]+side*.07,tip[1]-.21,0],.016);
      }
      a=b;
    }
    roots.push(root);
  }
  const sprout=plant(g,0,0,1.6);
  return {g,update(id,u,t,since){
    const germ=id==='roots'?ease((u-.04)*1.57):0;
    const gust=id==='gust'?ease((since(3)-.06)/.94):0;
    const close=id==='cover'||id==='roots';
    roots.forEach((o,i)=>{
      o.visible=id==='roots'&&germ>.02;
      o.scale.set(germ,.001+germ*(1+.15*sin(i)),1);
    });
    sprout.visible=id==='gust';
    if(sprout.visible)sprout.scale.setScalar(1.65*ease(since(2)*2.35));
    sprout.position.set(7*gust,2*gust+sin(PI*gust),1.6);
    sprout.rotation.z=-4.56*gust;
    grass.forEach((o,i)=>{
      o.visible=id==='roots';
      o.scale.setScalar(ease((germ-.54*rand(i))/.45)*(.85+1.38*rand(i+11)));
      o.rotation.z=.11*sin(4*t+i);
    });
    wrack.forEach((o,i)=>{
      o.visible=close||id==='beach';
      const x=(i%9-4)*1.11,z=1.67-Math.floor(i/9)*.701;
      const land=id==='cover'?ease((since(1)-rand(i)*.51)*.98):1;
      o.position.set(x,.19+7*(1-land)+.03*sin(i*4+t),z);
      o.rotation.y=.48*sin(i*7);
      o.scale.setScalar((.92-.7*germ)*(.8+.46*rand(i)));
    });
    seeds.forEach((o,i)=>{
      const fly=id==='gust'?ease((since(1)+.09-.20*rand(i))/.93):0;
      const fall=id==='sow'?ease((u-.6*rand(i))/.34):1;
      o.visible=id!=='beach' && germ<.84;
      o.position.set(close?(i%9-4)*1.11:-.45+(rand(i)-.5)*5.6*fall+11*fly,
        .046+2.23*(1-fall)+sin(fall*PI)*.43+fly*(.68+3*rand(51+i)),
        close?1.9-Math.floor(i/9)*.69:1.15+.734*rand(i+1));
      o.rotation.z=i+fall*5+fly*8;
    });
  }};
}

export function makeWorld(reduced){
  const renderer=new T.WebGLRenderer({alpha:true,antialias:!reduced,preserveDrawingBuffer:true});
  renderer.setSize(reduced?540:1080,reduced?960:1920,false);
  renderer.setClearColor(0,0);
  const camera=new T.OrthographicCamera(-4.5,4.5,8,-8,.1,100),scene=new T.Scene();
  scene.add(new T.HemisphereLight(0xfffef6,0xffdfbe,1.95));
  add(scene,new T.DirectionalLight(0xfff3d5,2.21),-7,9,6);
  add(scene,new T.DirectionalLight(0xbceaff,1.35),4,6,-6);
  const main=fisherman(scene,yellow,red),friend=fisherman(scene,0x4da5b6,navy);
  const pier=dock(scene),boat=littleBoat(scene),land=terrain(scene),water=undersea(scene),soil=earth(scene);
  const hero=fish(scene,0),pile=group(scene);
  for(let i=0;i<7;i++) {
    const frond=egg(pile,i%2?0x6eae34:0x247550,.16*cos(i),.17*i,0,.22,.62,.11);
    frond.rotation.z=1.21*sin(i*5);
  }
  const item=plant(scene,0,0,0);
  return (t,{id,u,dt,since})=>{
    const port=['net','bigger','spade','why','home'].includes(id);
    const field=['sow','gust','beach','cover','roots'].includes(id);
    const sub=id==='mud'||id==='return';
    const wide=!field&&!port&&!sub;
    const reveal=id==='home', big=id==='bigger',close=id==='cover'||id==='roots';
    const showBoat=big&&since(1)>=0;
    const showHoe=id==='spade'&&since(2)>=0;
    pier.visible=port;boat.visible=showBoat;
    soil.g.visible=field;water.g.visible=sub;land.g.visible=wide;
    main.g.visible=port||field&&!close;friend.g.visible=id==='sow'||id==='spade';
    item.visible=showHoe;hero.g.visible=reveal;pile.visible=id==='beach'&&since(1)>=0;
    if(showHoe)item.scale.setScalar(ease((since(2)-.48)*3));
    if(pile.visible)pile.scale.setScalar(ease(since(1)*2));
    let aim=2.49,angle=.237,yaw=.119*sin(t*.95),zoom=1.18;
    if(wide){
      aim=.1;angle=.61+.10*cos(u*PI);zoom=.72+.083*sin(PI*u);
      land.update(id,u,t,since);
    }else if(sub){
      aim=.12;angle=.085;zoom=1+.11*u;
      water.update(id,u,t,since);
    }else{
      if(field)soil.update(id,u,t,since);
      if(close){aim=.35;angle=id==='cover'?.48-.39*ease(u):.09-.087*ease(u);
        yaw=0;zoom=1.01+.19*sin(PI*u);
      }
      const active=id==='net'||(big&&!showBoat);
      const x=id==='spade'||id==='sow'?-1.54:id==='gust'?-1.65:big?-.52-1.25*ease(2.6*since(1)):reveal?-.74:-.52;
      main.g.position.set(x,0,id==='sow'||id==='gust'?-.52:0);
      main.g.rotation.y=.13*sin(t*2.3)+.21;
      main.pose(t,active?'net':(showHoe||id==='why'||reveal)?'hoe':null,id!=='net'&&id!=='why'&&!(id==='gust'&&since(3)>=0),reveal||id==='gust'||id==='why'?1:id==='sow'?.5+.5*sin(t*5):0);
      friend.g.position.set(2.16,0,-1.18);
      friend.g.rotation.y=-.52;
      friend.g.scale.setScalar(.819);
      friend.pose(t,null,true,.50+.41*sin(6*t));
      boat.position.set(1.79,1.02+.09*sin(5*t),.62);
      boat.rotation.set(.05,.26,.09*sin(4*t));
      if(showBoat)boat.scale.setScalar(.96*ease(since(1)*2.85));
      hero.g.position.set(1.89+.69*sin(dt*2),2.93+1.28*Math.abs(sin(3*dt)),1.01);
      hero.g.rotation.set(0,PI,.41*sin(dt*6));
      hero.tail.rotation.y=.64*sin(dt*13);
      hero.g.scale.setScalar(1.32);
      item.position.set(-2.73,1.14+.04*sin(t*4),.48);
      pile.position.set(.85,1.16+.061*sin(t*4),.52);
      if(id==='why'){aim=3.32;zoom=1.48+.12*sin(PI*u)}
      if(id==='net')zoom=1.05+.18*u;
      if(id==='spade'||big)zoom=1.015;
      if(id==='gust'){zoom=1+.16*sin(PI*u);angle=.28;aim=1.84;}
      if(reveal)zoom=1.1+.15*u;
    }
    camera.position.set(20*sin(yaw)*cos(angle),aim+20*sin(angle),20*cos(yaw)*cos(angle));
    camera.lookAt(0,aim,0);camera.zoom=zoom;camera.updateProjectionMatrix();
    renderer.render(scene,camera);
    return renderer.domElement;
  };
}
