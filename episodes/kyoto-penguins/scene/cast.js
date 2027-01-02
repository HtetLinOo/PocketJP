// The puppets face +Z, Y is up, local origin at the feet.
// No textures, browser globals or running clock. The cast can be constructed in Node.
import * as T from 'three';
const {sin,cos,PI}=Math;
const ink=0x202337, coal=0x181b2b, cream=0xfff2d7, snow=0xfffff8, gold=0xff9b19;
const rose=0xf85286, red=0xdb2034, grape=0x8f36bd, ocean=0x216ad7, gray=0x9396ae;
const skin=0xffbd8a, hair=0x322337, dark=0x261628, bronze=0xa36129;
const shapes={
  ball:new T.SphereGeometry(1,28,18),small:new T.SphereGeometry(1,14,10),
  cyl:new T.CylinderGeometry(1,1,1,18),tip:new T.ConeGeometry(1,1,16),
  box:new T.BoxGeometry(),rim:new T.TorusGeometry(1,.084,8,36)
};
const paints=new Map();
function paint(color){
  if(!paints.has(color))paints.set(color,new T.MeshStandardMaterial({
    color,roughness:[dark,bronze].includes(color)?.32:.78,metalness:color===bronze?.46:0
  }));
  return paints.get(color);
}
function place(parent,obj,x=0,y=0,z=0){
  parent.add(obj);obj.position.set(x,y,z);return obj;
}
function joint(parent,name,...pos){
  const g=place(parent,new T.Group(),...pos);g.name=name;return g;
}
function mesh(p,geo,col,x,y,z,a=1,b=a,c=a){
  const shape=typeof geo==='string'?shapes[geo]:geo;
  const m=place(p,new T.Mesh(shape,paint(col)),x,y,z);
  m.scale.set(a,b,c);return m;
}
const egg=(p,color,x,y,z,w,h=w,d=w)=>mesh(p,Math.max(w,h,d)<.26?'small':'ball',color,x,y,z,w,h,d);
const box=(p,...args)=>mesh(p,'box',...args);
const ring=(p,...args)=>mesh(p,'rim',...args);
const cyl=(p,...args)=>mesh(p,'cyl',...args);
function cord(p,color,r,...pts){
  const path=new T.CatmullRomCurve3(pts.map(pt=>new T.Vector3(...pt)));
  return mesh(p,new T.TubeGeometry(path,Math.max(8,pts.length*3),r,7,false),color,0,0,0);
}
function heartShape(){
  const h=new T.Shape();
  h.moveTo(0,-.9);h.bezierCurveTo(-.38,-.52,-1,.01,-1,.4);
  h.bezierCurveTo(-1,.99,-.37,1.06,0,.57);
  h.bezierCurveTo(.37,1.06,1,.99,1,.4);h.bezierCurveTo(1,.01,.38,-.52,0,-.9);
  return new T.ExtrudeGeometry(h,{depth:.05,bevelThickness:.025,bevelSize:.034,bevelSegments:2,curveSegments:12});
}
const heart=heartShape();
export const ids=['chie','shijo','ane','ushiwaka','keeper','daisy','jujo','kujo'];
function bow(parent,color,x,y,z,angle,scale){
  const g=joint(parent,'ribbon',x,y,z);g.rotation.z=angle;g.scale.setScalar(scale);
  for(const s of [-1,1]){
    const flap=mesh(g,'tip',color,s*.26,0,0,.29,.66,.22);
    flap.rotation.z=s*PI/2;
    egg(g,color,s*.565,0,0,.086,.292,.22);
    egg(g,color,s*.32,.02,.112,.212,.064,.061).rotation.z=.12*s;
  }
  egg(g,color,0,0,.107,.167,.21,.177);
}
function glasses(p,c,rx,y,z){
  for(const s of [-1,1]){
    const x=s*(rx+.046);
    ring(p,c,x,y,z,rx,rx*.93,rx);
    cord(p,c,.023,[x+s*rx,y,z],[1.05*s,y+.05,z*.66],[s*1.12,y,.06]);
  }
  cord(p,c,.034,[-.11,y,z],[0,y+.044,z+.03],[.11,y,z]);
}
function face(r,person=false){
  const {head:h,id}=r;
  const elder=id==='jujo',sleep=id==='kujo';
  const lashes=['chie','ane','kujo','daisy'].includes(id);
  r.eyes=[];r.brows=[];
  for(const s of [-1,1]){
    const eyeMount=joint(h,'eye'+s,s*.413,.025,person?.959:1.035);
    eyeMount.rotation.y=s*.26;
    const eye=joint(eyeMount,'lid'+s);
    egg(eye,dark,0,.02,-.02,.337,.375,.146);
    egg(eye,snow,0,0,.001,.323,.354,.157);
    const pupil=joint(eye,'pupil'+s,-s*.045,0,.145);
    egg(pupil,0x613423,0,0,0,.169,.214,.075);
    egg(pupil,dark,0,-.008,.037,.133,.176,.059);
    egg(pupil,snow,-.048,.088,.099,.047);
    egg(pupil,snow,.078,-.073,.088,.018);
    if(id==='daisy')mesh(pupil,heart,rose,0,.005,.099,.092,.092,.11);
    if(lashes)for(let n=0;n<3;n++)cord(eye,dark,.019,[s*.14,.264,.044],
      [s*(.266+.04*n),.329-n*.039,.066],[s*(.317+.06*n),.464-n*.056,.068]);
    const shut=cord(eyeMount,dark,.036,[-.276,-.08,.11],[0,.044,.159],[.276,-.08,.11]);
    const closed=sleep||(id==='ane'&&s===-1);
    eye.visible=!closed;shut.visible=closed;
    r.eyes.push({eye,pupil,shut,closed,s});
    const brow=joint(h,'brow'+s,s*.434,.468,.89);
    brow.rotation.y=s*.38;
    const color=elder?cream:hair;
    egg(brow,color,0,0,.026,.279,elder?.116:id==='shijo'||person?.084:.055,.072);
    if(elder)for(let k=0;k<4;k++)egg(brow,cream,s*(.12+k*.047),k*.015,.016,.135,.066,.059).rotation.z=.27*s;
    r.brows.push(brow);
    const cheek=egg(h,person?0xf99074:0xffab9f,s*.75,-.293,person?.727:.793,.202,.084,.054);
    cheek.rotation.y=s*.665;
  }
  if(person){
    egg(h,0xf49b72,0,-.205,1.063,.194,.148,.18);
    egg(h,dark,0,-.525,.893,.137,.174,.063);
    egg(h,0xee7c7e,0,-.599,.94,.09,.055,.029);
    glasses(h,ink,.426,.034,1.272);
  }else{
    const beak=joint(h,'beak',0,-.255,1.035);
    egg(beak,0x81362e,0,-.064,.09,.25,.089,.157);
    egg(beak,0xff7312,0,-.112,.122,.219,.082,.186);
    egg(beak,gold,0,0,.114,.279,.117,.231);
    egg(beak,0xffc35d,-.066,.082,.244,.052,.021,.036);
    r.beak=beak;
  }
  if(id==='shijo'||person){
    r.drop=joint(h,'sweat',-.988,.38,.641);
    egg(r.drop,0x73daf5,0,0,0,.092,.127,.078);
    mesh(r.drop,'tip',0x73daf5,0,.144,0,.088,.275,.076);
    egg(r.drop,snow,-.032,.038,.056,.027);
  }
}
function wardrobe(r){
  const {head:h,body:b,id}=r;
  if(id==='chie'){
    bow(h,rose,-.758,.818,.659,.473,.85);
    for(let j=-8;j<=8;j++){
      const a=j*.176;
      egg(b,snow,.897*sin(a),2.12-.19*cos(a),.796*cos(a),.086);
    }
  }
  if(id==='shijo'){
    bow(b,red,0,1.975,.863,0,.96);
    for(const n of [-1,0,1])cord(h,coal,.046,[0,1,.08],[n*.13,1.31,.14],[n*.343-.061,1.45-.103*Math.abs(n),.12]);
  }
  if(id==='ane'||id==='kujo'){
    const c=id==='ane'?0xba72e6:0xff8516;
    const scarf=joint(b,'scarf',0,2,.013);
    for(let k=0;k<3;k++)egg(scarf,c,0,.077*k,0,.971,.137,.898).rotation.z=.127*(k-1);
    egg(scarf,c,.42,-.027,.794,.206,.194,.197);
    if(id==='ane'){
      bow(h,grape,-.47,1,.432,.23,.87);
      for(const m of [-1,1])cord(scarf,c,.104,[.41,0,.77],[.875,-.09,.466],[1.253,.163,.114],[1.566,.11+m*.18,.043]);
      const shades=joint(h,'shades',0,-.17,1.175);
      shades.rotation.z=.101;
      for(const s of [-1,1]){
        const x=.53*s;
        mesh(shades,heart,grape,x,0,0,.47,.377,.36);
        mesh(shades,heart,0x412445,x,.005,.038,.405,.312,.29);
        egg(shades,0xfccffa,x-.17,.139,.076,.099,.033,.022).rotation.z=.42;
      }
      box(shades,grape,0,0,.029,.245,.062,.043);
    }else{
      for(let i=0;i<2;i++)egg(scarf,c,.47+.28*i,-.394,.786,.145,.509,.126).rotation.z=.20+i*.22;
      egg(h,cream,0,1.146,-.083,.489,.42,.454);
      for(let k=-2;k<=2;k++)egg(h,snow,k*.14,1.174,.232,.14,.318-k*k*.028,.164);
      glasses(h,0x6a391c,.415,.017,1.306);
    }
  }
  if(id==='ushiwaka'){
    const cap=joint(h,'cap',0,.813,0);
    cap.rotation.z=-.146;
    egg(cap,ocean,0,0,0,1.174,.642,.987);
    egg(cap,ocean,.612,-.135,-.83,.94,.116,.768);
    egg(cap,0x183d86,0,.043,.943,.417,.18,.087);
    box(cap,0x539bf8,0,-.023,1.028,.748,.148,.057);
    for(let k=-2;k<=2;k++)egg(cap,0x153669,k*.105,-.02,1.069,.025);
    egg(cap,ocean,0,.615,0,.123,.087,.119);
    const fish=joint(b,'sardine',0,1.411,1.045);
    egg(fish,0x3f86ab,0,0,0,.51,.168,.156);
    egg(fish,0xd5e9ec,0,-.054,.037,.482,.119,.141);
    egg(fish,snow,-.31,.025,.12,.066);egg(fish,coal,-.323,.029,.16,.043);
    for(const s of [-1,1])egg(fish,0x256fa2,.552,s*.092,0,.18,.078,.056).rotation.z=s*.63;
  }
  if(id==='daisy'){
    const bloom=joint(h,'daisy',.836,.765,.619);
    for(let k=0;k<12;k++){
      const a=PI*k/6;
      egg(bloom,0xffcb15,.348*cos(a),.348*sin(a),0,.214,.09,.084).rotation.z=a;
    }
    egg(bloom,0x9f4f19,0,0,.048,.216,.216,.12);
  }
  if(id==='jujo'){
    for(const s of [-1,1])for(let n=0;n<4;n++)egg(h,cream,s*1.156,.32-.089*n,.021,.251,.067,.15).rotation.z=s*(n*.132-.32);
    glasses(h,bronze,.317,-.144,1.249);
    egg(b,0x679b32,0,1.969,.838,.18,.185,.119);
    const tie=mesh(b,'tip',0x528027,0,1.39,.945,.255,1.116,.134);
    tie.rotation.y=PI/4;
    egg(b,0x528027,0,.876,.937,.245,.117,.231);
  }
}
function penguin(id){
  const root=new T.Group(),body=joint(root,'body'),head=joint(body,'head',0,2.937,.021);
  const chick=id==='ushiwaka',fluff=chick?gray:ink;
  const r={root,head,body,id,feet:[],wings:[]};
  const w=id==='ane'?.89:id==='daisy'||id==='shijo'?1.105:1;
  egg(body,fluff,0,1.345,-.07,1.074*w,1.297,.921);
  egg(body,chick?0xdddde6:cream,0,1.284,.242,.958*w,1.117,.769);
  egg(head,fluff,0,0,0,1.237,1.122,1.019);
  egg(head,cream,0,-.352,.279,1.103,.68,.757);
  for(const s of [-1,1]){
    egg(head,cream,s*.411,.006,.338,.683,.817,.709).rotation.z=s*.3;
    if(!chick)cord(body,fluff,.071,[s*.87*w,1.816,.478],[s*.736*w,1.615,.719],[s*.52*w,1.745,.811],[s*.397*w,1.959,.714]);
    const foot=joint(root,'foot'+s,.462*s,0,.179);
    egg(foot,gold,0,.158,.072,.356,.155,.406);
    for(const j of [-1,0,1])egg(foot,0xff9223,.17*j,.101,.299,.124,.095,.254).rotation.y=j*.146;
    r.feet.push(foot);
    const wing=joint(body,'flipper'+s,s*.911*w,1.83,.095);
    egg(wing,fluff,0,-.505,0,.222,.711,.246).rotation.z=-.09*s;
    r.wings.push(wing);
  }
  if(!chick)for(const [x,y] of [[-.25,1],[.248,.966],[.082,1.2]])egg(body,0x4c4651,x,y,.998-(1.26-y)*.089,.047,.066,.033);
  face(r);wardrobe(r);
  if(chick)body.scale.setScalar(.99);
  root.name=id;
  return r;
}
function keeper(){
  const root=new T.Group(),body=joint(root,'body'),head=joint(body,'head',0,3.869,0);
  const r={root,head,body,id:'keeper',feet:[],wings:[]};
  root.name=r.id;
  const shirt=0x65bafa, shorts=0x99582c;
  egg(body,shorts,0,1.642,0,.937,.482,.695);
  egg(body,shirt,0,2.273,0,1.044,.899,.808);
  box(body,0x428ac4,0,2.213,.778,.076,.966,.042);
  for(let k=0;k<3;k++)egg(body,snow,0,2.451-.204*k,.825,.038);
  egg(head,skin,0,0,0,1.283,1.205,1.037);
  egg(head,hair,0,.165,-.446,1.304,.897,.658);
  cord(head,hair,.023,[-.48,1.09,0],[-.263,1.404,0],[.067,1.436,0],[.249,1.324,0]);
  for(const s of [-1,1]){
    const foot=joint(root,'boot'+s,.464*s,0,.012);
    cyl(foot,skin,0,1.128,0,.237,.718,.237);
    cyl(foot,shorts,0,1.4,0,.398,.494,.423);
    cyl(foot,ink,0,.526,0,.308,.776,.312);
    cyl(foot,0x384c69,0,.91,0,.343,.101,.34);
    egg(foot,ink,0,.238,.165,.349,.233,.528);
    egg(foot,0xc78334,0,.071,.18,.36,.069,.529);
    r.feet.push(foot);
    egg(head,hair,s*1.114,.287,.01,.213,.526,.481);
    egg(head,skin,s*1.187,-.166,.048,.222,.29,.192);
    egg(head,0xf59467,s*1.245,-.181,.174,.111,.175,.074);
    box(body,0x559fe0,s*.52,2.38,.669,.408,.334,.066).rotation.y=s*.479;
    box(body,shirt,s*.518,2.53,.688,.425,.105,.063).rotation.y=s*.479;
    cord(body,ink,.041,[s*.42,2.964,.35],[s*.28,2.474,.829],[s*.18,2.182,.878]);
    const arm=joint(body,'arm'+s,s*.86,2.618,.039);
    egg(arm,shirt,s*.156,-.14,.09,.312,.408,.356);
    cord(arm,skin,.158,[s*.193,-.296,.07],[s*.334,-.594,.411],[s*.023,-.404,1.004]);
    const hand=joint(arm,'hand',s*.023,-.394,1.012);
    egg(hand,skin,0,0,0,.222,.228,.203);
    if(s===1){
      const page=joint(hand,'notebook',-.078,.228,.014);
      page.rotation.z=.187;
      box(page,0x8b532c,0,0,0,.646,.817,.079);
      box(page,cream,0,0,.057,.613,.788,.052);
      for(let i=-2;i<3;i++)ring(page,bronze,i*.104,.389,0,.062).rotation.y=PI/2;
    }else{
      const pencil=joint(hand,'pencil',.068,.11,.074);
      pencil.rotation.z=.73;
      cyl(pencil,0xffb900,0,.178,0,.061,.952,.061);
      cyl(pencil,0xff808f,0,.687,0,.06,.113,.06);
      mesh(pencil,'tip',0x674838,0,-.374,0,.059,.164,.059).rotation.z=PI;
    }
    for(let k=-1;k<2;k++)egg(hand,skin,s*.012,.094*k,.167,.179,.062,.069);
    r.wings.push(arm);
  }
  r.scoutArms=joint(body,'raised arms');
  for(const s of [-1,1]){
    egg(r.scoutArms,shirt,s*1.037,2.566,.257,.353,.35,.446);
    cord(r.scoutArms,skin,.167,[s*1.065,2.61,.28],[s*1.39,2.81,.906],[s*.81,3.756,1.756]);
    egg(r.scoutArms,skin,s*.78,3.779,1.81,.218,.251,.27);
    for(let k=-1;k<=1;k++)egg(r.scoutArms,skin,s*.724,3.851+.109*k,1.969,.169,.078,.101);
  }
  r.binoculars=joint(body,'binoculars',0,1.946,.946);
  box(r.binoculars,ink,0,0,0,.454,.187,.213);
  for(const s of [-1,1]){
    cyl(r.binoculars,ink,s*.18,0,0,.148,.591,.148);
    cyl(r.binoculars,0x344463,s*.18,-.269,0,.177,.12,.177);
    cyl(r.binoculars,0x4795be,s*.18,-.341,0,.123,.027,.123);
  }
  face(r,true);
  return r;
}
export function buildCast(){
  return Object.fromEntries(ids.map(id=>[id,id==='keeper'?keeper():penguin(id)]));
}
// Reset each joint on every seek so a backwards cut cannot inherit an earlier pose.
export function pose(r,mark,shot){
  const {name:id,x,size,yaw,tilt,feetY}=mark;
  const {dt:t,id:cut}=shot;
  const isKeeper=id==='keeper',alert=['sideeye','ex','crush','callback','punchline'].includes(cut);
  const resting=cut==='pillow', baby=id==='ushiwaka',interested=id==='daisy';
  r.root.position.set(x,feetY,0);
  r.root.scale.setScalar(size*(baby?.581:1));
  r.root.rotation.set(0,yaw,0);
  r.head.rotation.set(resting&&id==='kujo'?.19:0,0,tilt);
  r.body.rotation.z=resting&&id==='kujo'?.082:0;
  r.body.position.y=.019*sin(t*3.65+2*x);
  if(r.binoculars){
    const peek=cut==='stakeout';
    r.scoutArms.visible=peek;
    r.binoculars.position.set(0,peek?3.868:1.946,peek?1.868:.946);
    r.binoculars.scale.setScalar(peek?1.95:1);
    r.binoculars.rotation.x=peek?-PI/2:-.236;
    if(peek)r.head.rotation.set(0,0,0);
  }
  if(r.drop)r.drop.visible=alert;
  if(r.beak)r.beak.rotation.z=id==='chie'&&alert?-.136:id==='ane'?.121:0;
  const look=id==='chie'?.107:id==='shijo'&&cut==='sideeye'?-.119:interested?-.095:0;
  for(let k=0;k<2;k++){
    const {s,eye,pupil,shut,closed}=r.eyes[k];
    const blinking=(t+.12*x+3.47)%3.47>3.359;
    eye.visible=!(closed||blinking);shut.visible=!eye.visible;
    const px=look-s*(baby?.052:.017),py=baby?-.098:interested?.067:isKeeper&&alert?-.059:0;
    pupil.position.set(px,py,.151-.74*(px*px+py*py));
    r.brows[k].rotation.z=(id==='chie'&&alert?.44:alert?-.35:-.092)*s;
    r.brows[k].position.y=.469+(id==='chie'&&alert?.113*s:0);
    const wing=r.wings[k];
    if(isKeeper){
      wing.visible=cut!=='stakeout';
      wing.rotation.set(0,0,s*(cut==='notes'?.12:0));
    }else{
      const flap=interested?1.595+.38*sin(t*15+k*.28):.297;
      const reach=baby||(id==='shijo'&&alert);
      wing.rotation.set(reach?-1.02:id==='ane'&&k===0?-.635:-.092,0,
        reach?-s*.659:id==='ane'&&k===0?-2.22:s*flap);
    }
    r.feet[k].rotation.x=id==='chie'&&alert&&k===1?-.35*Math.max(0,sin(12*t)):0;
  }
}

export function ease(t,span=.3){
  const u=Math.max(0,Math.min(1,t/span));
  return u*u*(3-2*u);
}
const bounce=(t,d=.45)=>t<=0||t>=d?0:4*t*(d-t)/(d*d);
export function perform(r,mark,q){
  pose(r,mark,q);
  const {id:cut,dt:t,since}=q;
  const {root,body,head,wings,feet,id}=r;
  head.rotation.y+=.032*sin(t*2.8+mark.x);
  if(id==='keeper'){
    const writing=cut==='notes'||cut==='callback';
    const scribble=writing?1-ease(t-(cut==='callback'?.74:4.77),.27):0;
    const pencil=body.getObjectByName('pencil');
    pencil.rotation.z=.73+.14*sin(29*t)*scribble;
    wings[0].rotation.y=.65*scribble;
    wings[1].rotation.y=-.56*scribble;
    wings[0].rotation.x=(.24+.07*sin(22*t))*scribble;
    head.rotation.x=.22*scribble;
    if(cut==='stakeout'){
      root.rotation.y+=.31*ease(t-.38,.64)-.41*ease(since(1),.59)+.27*ease(since(2));
      body.rotation.z=.047*sin(3*t);
    }
    if(cut==='notes')head.rotation.x-=.16*ease(since(3));
    if(cut==='crush'||cut==='punchline'){
      const shock=cut==='crush'?t:since(1);
      root.position.y+=.19*bounce(shock);
      head.rotation.y+=.27*ease(shock);
      head.rotation.z-=.11*bounce(shock,.62);
    }
    if(cut==='callback'){
      wings[0].rotation.x+=.56*ease(t-.7);
      head.rotation.z+=.2*ease(since(1));
    }
  }
  if(id==='ane'){
    const shades=head.getObjectByName('shades');
    shades.position.y=-.17+(cut==='ex'?.89*ease(t-.8):0);
    if(cut==='entrance'){
      const step=t*PI*3.3,walk=1-ease(t-1.07,.43);
      root.position.x+=4.3*(1-ease(t+.14,1.61));
      body.rotation.z+=.091*sin(step)*walk;
      for(const [i,foot] of feet.entries())foot.rotation.x=-.51*Math.max(0,sin(step+i*PI))*walk;
      head.rotation.z-=.17*ease(t-1.37);
    }
    if(cut==='ex'){
      const close=ease(since(2),.76);
      root.position.x-=.29*close;
      head.rotation.z+=.22*close;
    }
    if(cut==='friends')head.rotation.x+=.33*ease(since(1))+.12*bounce(since(2));
  }
  if(id==='ushiwaka'){
    const happy=cut==='snack'?since(2):cut==='friends'?since(2):t;
    const lift=cut==='snack'?ease(happy,.22):0;
    const fish=body.getObjectByName('sardine');
    fish.position.y=1.411+.53*lift;
    fish.rotation.z=.09*sin(t*5)+.24*lift;
    for(const w of wings)w.rotation.x-=.46*lift;
    head.rotation.x+=cut==='friends'?-.24*ease(since(1)):.18*lift;
    root.position.y+=.2*bounce(happy,.4)+.092*bounce(happy-.41,.26);
    if(cut==='child')head.rotation.y+=.41*ease(since(2),.62);
  }
  if(cut==='couple'||cut==='reveal'){
    const cue=cut==='reveal'?t+(id==='chie'?-.15:0):id==='chie'?since(1):t;
    head.rotation.x+=.15*bounce(cue,.53);
    root.position.y+=.087*bounce(cue,.38);
  }
  if(id==='shijo'&&cut==='ex')head.rotation.y-=.43*ease(since(2));
  if(cut==='sideeye'){
    const glare=ease(since(2),.19);
    if(id==='chie'){
      head.rotation.z+=.23*glare;
      head.rotation.y+=.26*glare;
      feet[1].rotation.x*=glare;
    }else head.rotation.y-=.32*ease(since(1),.24);
  }
  if(id==='daisy'){
    const solo=cut==='flutter',a=solo?since(3):t;
    const open=solo?ease(since(2),.62):1;
    const flap=solo?ease(a,.13)*(1-.82*ease(since(4),.54)):.73;
    wings.forEach((w,i)=>{
      w.rotation.z=(2*i-1)*(.30+1.26*open+.61*flap*sin(a*TAU*4.65+i*.16));
    });
    body.position.y+=.047*flap*sin(a*TAU*4.65-.8);
    head.rotation.z+=solo?.22*ease(since(4)):.06*sin(t*5);
  }
  if(cut==='pillow'&&id==='kujo'){
    const settle=ease(since(1),.82);
    body.rotation.z=.084*settle;
    root.position.y=mark.feetY*settle;
    head.rotation.z=.13+.35*settle;
    head.rotation.x=.19*settle;
  }
}
const TAU=PI*2;
