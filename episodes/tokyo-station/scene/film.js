import {ExplainerStage} from '/core/runtime/stage.js';
import {clamp, lerp, smoothstep, TAU, createRng} from '/core/runtime/motion.js';
import {atlas} from './atlas.js';
import {cues, storyTime} from './timing.js';

// Relative to public/pocketjp-stage-*/styles/metro-line-growth/demo/.
const base=new URL('../../../../images/tokyo-station/',import.meta.url);
const mm=new FontFace('PocketMyanmar','url(./NotoSansMyanmar-Bold.ttf)',{weight:'700'});
document.fonts.add(await mm.load());
const art={};
await Promise.all(['tram','train','build','station','cover'].map(async name=>{
  const im=new Image();
  im.src=new URL(name+'.webp',base).href;
  await im.decode();
  art[name]=im;
}));

// In each art sheet: TL, TR, BL, BR. A change of shot doesn't restart a caption.
const shots=[
  [0,'tram',1], [1.5,'tram',0], [4.15,'cover',0],
  [7.5,'train',0],[10.1,'train',1],[13,'map','bay'],
  [17,'train',3],[18.9,'train',2],[21.7,'map','inbound'],
  [25,'map','gap'],[30.7,'map','tram'],[34,'tram',3],[37.4,'tram',2],
  [41,'map','plan'],[45.2,'build',0],[48.4,'build',1],
  [51,'build',2],[53.65,'build',3],[56.05,'station',0],[58.8,'cover',0],
  [62,'station',1],[64.95,'map','loop'],[70.5,'station',3],
  [72.9,'tram',0],[74.5,'station',3],[76.6,'station',2]
];
const captions=[
  [0,'MEIJI   /   TOKYO','ရထားပြောင်းစီးဖို့','မြင်းလှည်းစီးရတယ်?'],
  [4.15,'TOKYO STATION','တိုကျိုဘူတာကြီး','ဘယ်လိုဖြစ်ပေါ်လာခဲ့သလဲ?'],
  [7.5,'1872','ဂျပန်ရဲ့ ပထမဆုံး ရထားလမ်း'],
  [13,'1872','Shimbashi  –  Yokohama'],
  [17,'1883','အုအဲနိုဘူတာ ဖွင့်လှစ်'],
  [21.7,'1883','Ueno  –  Kumagaya'],
  [25,'SHIMBASHI   /   UENO','မြို့လယ်ကို ဖြတ်ပြီး','တိုက်ရိုက်သွားလို့ မရသေးဘူး'],
  [30.7,'HORSE TRAM','သံလမ်းပေါ်က မြင်းလှည်း'],
  [37.4,'GINZA   /   TOKYO','မြင်းလှည်းနဲ့ ဘူတာပြောင်း'],
  [41,'1890   /   PLAN','ဗဟိုဘူတာ တည်ဆောက်မယ့်နေရာ'],
  [45.2,'MARUNOUCHI','မာရုနိုအုချိ'],
  [51,'1908','ဘူတာကြီး စတင်တည်ဆောက်'],
  [56.05,'20   DEC   1914','တိုကျိုဘူတာ ဖွင့်လှစ်'],
  [62,'1925','Tokyo  –  Ueno'],
  [66.8,'YAMANOTE LINE','မြို့တစ်ပတ် ပြည့်သွားပြီ'],
  [72.9,'THEN','အရင်က မြင်းလှည်းနဲ့'],
  [74.5,'TODAY','အခုတော့ ရထားတစ်စီးတည်းနဲ့'],
  [76.6,'TOKYO STATION','တိုကျိုဘူတာကြီးရဲ့ အစ']
];
const stage=new ExplainerStage({id:'tokyo-station',title:document.title,
  duration:cues.at(-1),fps:30,aspect:'9:16',capture:true});
const W=1080,H=1920;
const rng=createRng(1872);
const motes=Array.from({length:43},()=>[rng()*W,rng()*H,rng()*3+1,rng()*1.6+.6]);
const indexAt=(list,t)=>list.findLastIndex(([at])=>t>=at);

function illustration(c,name,part,u,i,t){
  const img=art[name],split=name!=='cover';
  const w=img.naturalWidth/(split?2:1),h=img.naturalHeight/(split?2:1);
  const scale=(split?1.045:1.002)+.072*(i%2?u:1-u);
  const dw=w/scale,dh=h/scale;
  const sx=part%2*w+(w-dw)*lerp(.36,.64,u);
  const sy=Math.floor(part/2)*h+(h-dh)*lerp(.59,.41,u);
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
  c.drawImage(img,sx,sy,dw,dh,0,0,W,H);
  // Steam drifts independently of the engine, flecks catch the light over the masonry.
  if(name==='train' && part===0){
    for(let k=0;k<9;k++){
      const p=(u+k/9)%1,x=604+Math.sin(k*4+p)*130*p,y=545-580*p;
      const cloud=c.createRadialGradient(x,y,0,x,y,60+180*p);
      cloud.addColorStop(0,'rgba(253,248,221,'+.15*Math.sin(Math.PI*p)+')');
      cloud.addColorStop(1,'#fff8e000');c.fillStyle=cloud;c.fillRect(0,0,W,720);
    }
  }
  if(name==='build'||name==='cover'){
    for(const [x,y,r,v] of motes){
      c.fillStyle='rgba(255,224,161,.52)';c.beginPath();
      c.arc(x+24*Math.sin(t*v),(y+4*H-t*v*36)%H,r,0,TAU);c.fill();
    }
  }
}
function shot(c,i,t){
  const [start,name,part]=shots[i],end=shots[i+1]?.[0]??80;
  const u=clamp((t-start)/(end-start));
  c.save();
  if(name==='map')atlas(c,part,u);
  else illustration(c,name,part,u,i,t);
  c.restore();
}

function text(c,value,y,px,color,limit=895){
  const family=/[က-၏]/u.test(value)?'PocketMyanmar, sans-serif':'Georgia, serif';
  c.font='700 '+px+'px '+family;
  const size=Math.min(px,px*limit/Math.max(1,c.measureText(value).width));
  c.font='700 '+size+'px '+family;
  c.textAlign='center';c.fillStyle=color;c.fillText(value,526,y);
}
function overlay(c,t,isMap){
  const [from,kicker,first,second]=captions[indexAt(captions,t)];
  const a=smoothstep(0,.32,t-from);
  const shade=c.createLinearGradient(0,0,0,H);
  for(const [stop,col] of [[0,'#061c2a99'],[.18,'#071c2400'],[.54,'#071c2400'],
    [.67,second?'#061924bd':'#06192455'],[.76,'#041820eb'],[1,'#041820ff']])shade.addColorStop(stop,col);
  c.fillStyle=shade;c.fillRect(0,0,W,H);
  c.save();
  c.font='700 30px PocketMyanmar, Arial';c.textAlign='right';
  c.fillStyle='rgba(1,23,33,.76)';
  c.beginPath();c.roundRect(1080-92-318,99,318,76,13);c.fill();
  c.fillStyle='#ffefd3';c.fillText(isMap?'လမ်းကြောင်းပုံကြမ်း':'AI သရုပ်ဖော်ပုံ',943,149,255);
  c.translate(0,22*(1-a));c.shadowColor='#03151a';c.shadowBlur=12;
  const top=second?1308:1402;
  c.fillStyle='#ffba64';c.fillRect(526-64*a,top-83,128*a,5);
  text(c,kicker,top,/^[0-9]{4}$/.test(kicker)?80:44,'#ffca81');
  text(c,first,top+117,second?81:69,'#fff8e9');
  if(second)text(c,second,top+238,73,'#fff8e9');
  c.restore();
}

const buffer=document.createElement('canvas');
buffer.width=W;buffer.height=H;
const layer=buffer.getContext('2d');
stage.start((seconds,{ctx:c})=>{
  const t=storyTime(seconds), i=indexAt(shots,t);
  const [start,name]=shots[i];
  // Seekable optical dissolves. Repaint both layers from known times at each cut.
  const mix=smoothstep(0,i===22?.09:.23,t-start);
  if(i>0 && mix<1){
    shot(c,i-1,start);
    layer.clearRect(0,0,W,H);shot(layer,i,t);
    c.save();c.globalAlpha=mix;c.drawImage(buffer,0,0);c.restore();
  }else shot(c,i,t);
  overlay(c,t,name==='map');
});
