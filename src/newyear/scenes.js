import {W,X,green,gold,ice,white,red,jp,rect,dot,line,arc,poly,grad,glow,group,text,num,bur,tau,ease,strip,dial,transition} from './graphics.js';
import {city,shade} from './city.js';
import {railwayView} from './train.js';
export {homeward} from './passenger.js';

const jr='出典  JR東日本', blue='#46bfff', orange='#ff793f', yellow='#ffda26';
const entries=[
  ['山手線','Yamanote Line','内回り','外回り',green],
  ['京浜東北・根岸線','Keihin-Tōhoku / Negishi','桜木町','大宮',blue],
  ['中央・総武線各駅停車','Chūō–Sōbu Local','三鷹','千葉',yellow],
  ['中央線快速','Chūō Rapid','三鷹','高尾',orange],
  ['横須賀線','Yokosuka Line','横浜','逗子','#4f86e7'],
  ['総武本線・成田線','Sōbu Main / Narita','千葉','成田','#56be87']
];
function backdrop(c,t){
  city(c,t,false,t*.41);
  rect(c,0,0,W,1000,grad(c,0,1000,'#04112be6','#07182df0','#061127db','#061328e8'));
  glow(c,418,276,364,'#1462a9',.23);
  for(let i=-8;i<20;i++)line(c,'#94c5ff0e',1,[i*53+t*3,0],[i*53-410+t*3,1000]);
  for(let j=0;j<23;j++)rect(c,0,j*48,W,1,'#9cdbff09')
}
function intro(c,t){
  const a=ease((t-.34)/.7);
  group(c,49,336+(1-a)*29,1,()=>{
    rect(c,-49,-88,W,231,grad(c,-88,143,'#030c2400','#04112bbf','#04112ba8','#030c2400'));
    num(c,'2026    /    12    /    31',3,-36,17,gold,'left');
    text(c,'東京',0,17,80,white,'left',jp,900);
    text(c,'大晦日',177,28,40,gold,'left');
    rect(c,3,77,87,4,gold);rect(c,90,77,197,1,'#ffcf6788');
    bur(c,'နှစ်ကူးည ရထားအချိန်',147,106,26,white,297)
  },0,a*(1-ease((t-4.2)/1.05)))
}
export function tokyoNight(c,{u}){
  // Keep the entire original train pass and fireworks before the countdown.
  const t=8.2*u;
  city(c,t,true);railwayView(c,t);shade(c);intro(c,t);
  strip(c,'東京    /    TOKYO','大晦日   •   2026',gold)
}
export function midnight(c,{t,shot}){
  // Align the date reveal with the third sentence, then run at normal speed.
  t+=Math.min(1,t/3.45)*(9.5-shot.frames/30);
  city(c,t+8.2,true);railwayView(c,t+8.2);shade(c);
  rect(c,0,0,W,1000,grad(c,0,850,'#020d20a8','#020d20bd','#020d2020'));
  const done=ease((t-3.22)/.6);
  strip(c,'首都圏    /    TOKYO',t<4?'日本時間   JST':jr,gold);
  group(c,X,329-103*done,1-.16*done,()=>{
    const fade=1-ease((t-3.58)/.55);
    group(c,0,0,1,()=>{
      dot(c,0,0,178,'#04132892');
      for(let i=0;i<60;i++)group(c,0,0,1,()=>rect(c,-1,-168,2,i%5?8:16,i<20*(t-.27)?gold:'#d1ebffd1'),i*tau/60);
      arc(c,0,0,181,gold,3,Math.min(1,Math.max(0,(t-.27)/3))*tau);
      const phase=Math.max(0,t-.27);
      if(phase<3)num(c,String(3-Math.floor(phase)),0,-70,60+16*(1-phase%1),gold);
      else glow(c,0,-74,190,'#ffaf49',.9)
    },0,fade);
    const roll=ease((t-3.04)/.38);
    c.save();c.beginPath();c.rect(-180,-49,360,149);c.clip();
    num(c,'202',-36,25,124);num(c,'6',102,25-155*roll,124);
    num(c,'7',102,180-155*roll,124,gold);c.restore();
    num(c,t<3.28?'23   :   59   :   '+(57+Math.min(2,Math.floor(Math.max(0,t-.27)))):'00   :   00   :   00',0,112,22,gold,'center');
  });
  const a=ease((t-3.63)/.52),b=ease((t-6.3)/.63);
  group(c,0,360+(1-a)*32,1,()=>{
    rect(c,47,-28,468,65,'#061328f0',8);
    num(c,'2026.12.31',153,4,28);num(c,'2027.01.01',409,4,28,gold);
    text(c,'→',X,0,30,ice);
    group(c,0,95+(1-b)*20,1,()=>{
      rect(c,47,-47,468,152,'#051023f5',10);rect(c,47,-47,6,152,green);
      text(c,'JR東日本',X,-4,41);text(c,'首都圏  6 路線の臨時列車',X,56,27,green)
    },0,b)
  },0,a)
}
export function routes(c,{t}){
  backdrop(c,t);strip(c,'年末年始   /   鉄道情報',jr,green);
  text(c,'JR東日本',48,139,37,white,'left');
  text(c,'臨時列車  ｜  6 路線',511,143,21,green,'right');
  text(c,'路線名',72,194,14,'#adcae5','left');text(c,'運転区間',420,194,14,'#adcae5');
  for(const [i,[name,en,start,end,col]] of entries.entries()){
    const a=ease((t-.19-.51*i)/.5),y=244+83*i;
    group(c,0,y+(1-a)*19,1,()=>{
      rect(c,47,-34,468,75,i%2?'#102540f0':'#153153f0',6);
      rect(c,47,-34,6,75,col,2);
      if(i===4)rect(c,47,-34,2,75,'#f7e7b9');
      if(i===5)rect(c,47,-34,2,75,'#ffe36c');
      text(c,name,67,-10,22,white,'left',jp,780,226);
      num(c,en,68,18,15,'#b6cde3','left',227);
      const left=352,right=470;
      const d=ease((t-.25-.51*i)/.65);
      if(i===0){
        arc(c,411,-10,14,col,3,d*tau);
        group(c,411,-10,1,()=>dot(c,0,-14,3.4,white),t*1.6)
      }else{
        rect(c,left,-11,(right-left)*d,4,col);
        dot(c,left,-9,6,col);dot(c,left,-9,3,white);
        dot(c,left+(right-left)*d,-9,6,col);dot(c,left+(right-left)*d,-9,3,white);
        const dx=411+53*Math.sin(2*t+i);
        if(d===1){glow(c,dx,-9,14,col,.55);dot(c,dx,-9,3,white)}
      }
      text(c,start,left,17,18);text(c,end,right,17,18);
    },0,a)
  }
  text(c,'※ 総武本線・成田線の臨時列車は東千葉駅を通過',X,730,14,'#b6cde3');
}
export function yamanote(c,{t}){
  city(c,t,false,t*1.6);railwayView(c,t,true);shade(c);
  rect(c,0,0,W,490,grad(c,0,490,'#071328','#071328c9','#050d2114'));
  strip(c,'JR東日本   /   臨時列車',jr,green);
  text(c,'山手線',48,148,52,white,'left');num(c,'YAMANOTE LINE',50,197,17,green,'left');
  text(c,'内回り・外回り',510,161,20,green,'right');
  const a=ease((t-3.06)/.63),b=ease((t-6.22)/.62);
  const h=1+(3+50/60)*ease((t-3.65)/2.32);
  group(c,142,322,1,()=>{
    arc(c,0,0,94,green,3);arc(c,0,0,84,'#b1e967a1',2);
    for(let i=0;i<30;i++)group(c,0,0,1,()=>dot(c,0,-94,i%5?2.1:4.5,white),i*tau/30);
    for(const j of [-1,1])group(c,0,0,1,()=>{
      const y=j===1?-94:-84;
      poly(c,white,[j*11,y],[-j*8,y-7],[-j*8,y+7]);glow(c,0,y,17,green,.6)
    },j*(1.1*t+.7));
    dial(c,0,0,71,h,green)
  });
  group(c,383,321,1,()=>{
    rect(c,-125,-83,256,170,'#061229e8',12);
    text(c,'1 月 1 日    運転時間の目安',2,-57,16,'#c1dfeb');
    group(c,0,0,1,()=>{
      text(c,'元日',0,-5,34,white);
      text(c,'臨時列車',0,42,25,green)
    },0,1-a);
    group(c,0,0,1,()=>{
      num(c,'01:00 – 04:50',2,-12,35,white,'center',233);
      bur(c,'ခန့်',1,39,23,green)
    },0,a*(1-b));
    group(c,0,0,1,()=>{
      num(c,'01:00 – 04:50',2,-12,35,white,'center',233);
      text(c,'約 10～30 分間隔',3,43,23,green)
    },0,b)
  });
}
function warning(c,x,y,s){
  group(c,x,y,s,()=>{
    c.lineJoin='round';line(c,gold,7,[0,-24],[27,23],[-27,23],[0,-24],[5,-16]);
    rect(c,-3,-9,6,17,gold,3);dot(c,0,15,3.5,gold)
  })
}
function trainIcon(c,x,y,r,col){
  group(c,x,y,r,()=>{
    rect(c,-18,-20,36,37,col,6);rect(c,-14,-14,28,16,'#0a1b34',3);
    rect(c,-1,-14,2,16,col);dot(c,-10,10,3,white);dot(c,10,10,3,white);
    for(const s of [-1,1])line(c,col,3,[s*8,16],[s*16,24]);rect(c,-11,19,22,2,col)
  })
}
function limited(c,t){
  strip(c,'JR東日本   /   臨時列車',jr,gold);
  warning(c,84,156,.98+.07*Math.sin(t*4));text(c,'運転本数に注意',135,154,38,gold,'left');
  bur(c,'အထူးရထားရှိတိုင်း',X,230,29);
  bur(c,'ညလုံးပေါက် မပြေးပါဘူး။',X,280,31,gold);
  const s=ease((t-2.23)/.56),d=ease((t-6.72)/.45);
  group(c,X,502,1,()=>{
    arc(c,0,0,115,'#365071',6);
    arc(c,0,0,115,gold,6,tau*(.18+.05*t));
    dial(c,0,0,96,23+t*.5,gold);glow(c,0,0,166,'#faa434',.11)
  },0,1-s);
  group(c,0,0,1,()=>{
    text(c,'片道の例   /   発車時刻の目安',X,351,17,'#aecadf');
    for(const [i,[name,route,col,times]] of [
      ['横須賀線','横浜 → 逗子','#78aaff',['02:30','04:00']],
      ['中央線快速','三鷹 → 高尾',orange,['01:30','02:20','03:00']]
    ].entries()){
      const a=ease((t-2.46-i*.58)/.48);
      group(c,48,417+i*167+(1-a)*34,1,()=>{
        rect(c,0,-37,466,151,'#173453',10);rect(c,0,-37,6,151,col,3);
        text(c,name,21,-3,23,col,'left');text(c,route,157,-3,19,white,'left');
        rect(c,27,53,409,2,'#577391');
        times.forEach((time,j)=>{
          const k=ease((t-3.75-i*.92-j*.31)/.4);
          const x=230+(j-(times.length-1)/2)*132;
          group(c,x,54,.6+.4*k,()=>{
            dot(c,0,0,21,'#0a1b34');trainIcon(c,0,0,.68,col);num(c,time,0,38,21)
          },0,k)
        });
        group(c,409,-4,1,()=>{
          rect(c,-41,-24,82,48,gold,7);text(c,times.length+' 本',0,-1,25,'#0a1c34')
        },0,ease((t-6.96-.49*i)/.42))
      },0,a)
    }
    group(c,0,0,1,()=>bur(c,'တစ်ဖက်အသွား အထူးရထား ဥပမာ',X,735,22,gold),0,d)
  },0,s)
}
function subway(c,t){
  strip(c,'地下鉄   /   年末年始','出典  東京メトロ・東京都交通局',red);
  text(c,'大晦日  →  元日',X,151,31);
  for(const [i,[ja,en,col]] of [['東京メトロ','Tokyo Metro',ice],['都営地下鉄','Toei Subway','#79e1b8']].entries()){
    const a=ease((t-.3-1.65*i)/.54);
    group(c,48-(1-a)*57,238+i*105,1,()=>{
      rect(c,0,-43,466,91,'#153453',9);trainIcon(c,53,0,1.08,col);
      text(c,ja,100,-14,24,white,'left');num(c,en,101,17,20,col,'left');
      rect(c,303,-2,124*a,4,col);dot(c,303,0,7,col);dot(c,427,0,7,col);
      dot(c,365+57*Math.sin(t*1.7+i),0,4,white)
    },0,a)
  }
  const a=ease((t-4.94)/.58),b=ease((t-8.05)/.5);
  group(c,0,0,1,()=>{
    rect(c,48,422,466,290,'#391c31ed',12);rect(c,48,422,466,5,red);
    dot(c,X,480,31,red);rect(c,X-20,475,40,10,white,1);
    text(c,'終夜運転なし',X,547,32);
    bur(c,'ညလုံးပေါက် မပြေးပါ။',X,590,25,gold);
    group(c,0,0,1,()=>{
      rect(c,78,621,406,1,'#ffa39388');
      text(c,'終電の繰り下げなし',X,648,21);
      bur(c,'နောက်ဆုံးရထားချိန် တိုးမပေးပါ။',X,683,23,gold)
    },0,b)
  },0,a);
  group(c,X,551,1,()=>{
    glow(c,0,0,140,'#ffaf45',.17);warning(c,0,0,2.14+.09*Math.sin(5*t))
  },0,1-a)
}
export function lastTrains(c,{t}){
  backdrop(c,t);
  if(t<12.2)limited(c,t);else subway(c,t-12.2);
  if(Math.abs(t-12.2)<.33)transition(c,(t-12.2)*3)
}
