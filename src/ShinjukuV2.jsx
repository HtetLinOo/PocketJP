import React from 'react';
import {AbsoluteFill,Img,staticFile,useCurrentFrame,useVideoConfig} from 'remotion';

const smooth=x=>{x=Math.min(1,Math.max(0,x)); return x*x*(3-2*x)};
const gold='#ffcb72',mint='#8af0e0',white='#fff9e9';
const family='"Myanmar Text","Noto Sans Myanmar","Padauk",sans-serif';
const japan='Arial,"Yu Gothic","Meiryo","Noto Sans CJK JP",sans-serif';


// Each sheet is decoded once per mounted Img. Only one portrait is visible per layer.
function Plate({art,u=0,opacity=1,clipPath}){
  const key=art.slice(0,-1), panel=Number(art.slice(-1));
  const rows=['meiji','city','tokyo'].includes(key)?1:2;
  const sheetDir=rows===1?'images/shinjuku-1885/':'images/shinjuku-1885-v2/';
  const p=panel%2 ? 1-u : u;
  const w=211+13*p, h=rows===1?w*9/16:w*1672/941*9/16;
  const left=50-w*(.25+(panel%2)*.5)+(p-.5)*2;
  const top=50-h*((Math.floor(panel/2)+.5)/rows)+(u-.5)*2;
  return <AbsoluteFill style={{overflow:'hidden',opacity,clipPath}}>
    <Img src={staticFile(sheetDir+key+'.png')} style={{position:'absolute',maxWidth:'none',
       width:w+'%',height:h+'%',left:left+'%',top:top+'%'}}/>
  </AbsoluteFill>;
}
const numeric=(size=58,color=white)=>({fontFamily:japan,fontWeight:800,fontSize:size,lineHeight:1.08,color,whiteSpace:'nowrap'});
function Card({large,small,top=552,size=56,children}){
  return <div style={{position:'absolute',top,left:35,right:35,textAlign:'center',padding:'18px 12px',
    background:'rgba(4,25,39,.88)',borderRadius:15,boxShadow:'0 6px 20px #04122022'}}>
    {large && <div style={numeric(size)}>{large}</div>}
    {small && <div style={{fontFamily:family,fontWeight:700,fontSize:22,color:gold,lineHeight:'41px',marginTop:5}}>{small}</div>}
    {children}
  </div>
}
function Route({west,p}){
  const fraction=smooth((p-.08)/.78);
  return <Card top={557}>
    <div style={numeric(20,gold)}>{west?'1923   /   TOKYO':'1889   /   甲武鉄道'}</div>
    <div style={{position:'relative',height:6,margin:'23px 65px 16px',background:'#536679',borderRadius:5}}>
      <div style={{position:'absolute',right:0,width:fraction*100+'%',height:6,background:mint}}/>
      {[0,1,fraction].map((v,i)=><div key={i} style={{position:'absolute',right:v*100+'%',top:3,
        transform:'translate(50%,-50%)',width:17,height:17,borderRadius:'50%',background:i===2?gold:white}}/>)}
    </div>
    <div style={{display:'flex',justifyContent:'space-between',padding:'0 18px',...numeric(20)}}>
      <span>{west?'WEST':'Tachikawa'}</span><span style={{color:mint}}>←</span><span>{west?'EAST':'Shinjuku'}</span>
    </div>
  </Card>
}
function Graphic({fx,p,t,sec,reveal}){
  switch(fx){
    case 'hook':return <Card large="SHINJUKU" small="ကမ္ဘာ့အစည်ကားဆုံးဘူတာ" size={61}/>;
    case 'fifty':return <Card top={554}>
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-evenly'}}>
        <div style={numeric(50,gold)}>≈ 50</div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(10, 11px)',gap:8}}>
          {Array.from({length:50},(_,i)=><div key={i} style={{height:11,borderRadius:'50%',background:i<Math.floor(smooth(t/2.1)*50)?mint:'#3e5868'}}/>)}
        </div>
      </div>
      <div style={{fontFamily:family,fontWeight:700,fontSize:21,marginTop:7}}>တစ်နေ့လုံးမှ လူ ၅၀ လား။</div>
    </Card>;
    case 'station':return <Card large="新宿駅" small="Shinjuku Station" size={53}/>;
    case 'clock':return <Card top={535} large={String(Math.round(2026-141*smooth((p-.06)/.78)))} small="နှစ်ပေါင်း ၁၄၀ ကျော် နောက်ပြန်" size={66}/>;
    case 'date':return <Card large="1885.03.01" small="ဘူတာစဖွင့်တဲ့နေ့"/>;
    case 'year':return <Card large="1889" small="လေးနှစ်အကြာ"/>;
    case 'route':case 'west':return <Route west={fx==='west'} p={p}/>;
    case 'taisho':return <Card large="1923" small="တိုကျိုမြို့" top={147}/>;
    case 'quake':return <Card large="関東大震災" small="ကန်တိုငလျင်ကြီး" size={44} top={146}/>;
    case 'guinness':return <Card large="2022" small="Guinness World Records"/>;
    case 'count':case 'record':return sec<76.7?null:<Card large="2,704,703" small="တစ်နေ့ ပျမ်းမျှ ခရီးသည်အတက်အဆင်း" size={60}/>;
    case 'compare':return <Card top={572}>
      <div style={{display:'flex',justifyContent:'space-around'}}>
       <div><div style={numeric(22,gold)}>1885</div><div style={numeric(39)}>≈ 50</div></div>
       <div style={{opacity:reveal}}><div style={numeric(22,mint)}>2022</div><div style={numeric(39)}>2,704,703</div></div>
      </div>
      <div style={{fontFamily:family,fontWeight:700,fontSize:19,marginTop:7}}>တစ်နေ့တာ ခရီးသည်အတက်အဆင်း</div>
    </Card>;
    case 'history':return <Card large="1885 → 2022" small="ရှင်ဂျုကုဘူတာရဲ့ အပြောင်းအလဲ" size={46}/>;
    case 'question':return <Card top={588} large="SHINJUKU  /  新宿" small="လမ်းပျောက်ဖူးလား။" size={27}/>;
    default:return null;
  }
}
export function ShinjukuV2({shot}){
  const frame=useCurrentFrame(),{width,fps}=useVideoConfig();
  const i=shot.cuts.findIndex(c=>frame<c.at+c.frames);
  const c=shot.cuts[i],prev=shot.cuts[i-1],local=frame-c.at;
  const p=local/Math.max(1,c.frames-1),t=local/fps,fade=c.blend?smooth((local+1)/9):1;
  const reveal=c.effect==='compare'?smooth((t-2.05)/.68):0;
  const tail=c.effect==='outro', sec=(shot.start+frame)/fps;
  const label=tail?prev.tag:c.tag;
  return <AbsoluteFill style={{background:'#102635',overflow:'hidden'}}>
    {prev && fade<1 && <Plate art={prev.art} u={1}/>}
    <Plate art={c.art} u={tail?1:smooth(p)} opacity={fade}/>
    {reveal>0 && <Plate art="tokyo1" u={p} clipPath={'inset(0 0 0 '+(100-reveal*50)+'%)'}/>}
    {reveal>0 && <div style={{position:'absolute',left:(100-reveal*50)+'%',height:'100%',width:3,background:white}}/>}
    <AbsoluteFill style={{background:'linear-gradient(#071928ee,transparent 23%,transparent 52%,#041827bf 88%,#041827ed)'}}/>
    <div style={{position:'absolute',width:562.5,height:1000,transformOrigin:'left top',transform:'scale('+width/562.5+')',color:white}}>
      <div style={{position:'absolute',left:118,right:49,top:54,display:'flex',alignItems:'center',justifyContent:'space-between',
        borderLeft:'4px solid '+gold,paddingLeft:12,height:24}}>
        <span style={numeric(16)}>{label}</span>
        <span style={{fontFamily:family,fontWeight:700,fontSize:15}}>AI ပုံဖော်ချက်</span>
      </div>
      <div style={{position:'absolute',top:93,left:118,width:395,height:2,background:'#ffffff66'}}>
        <div style={{background:gold,height:2,width:Math.min(100,100*sec/99.57)+'%'}}/>
      </div>
      <div style={{position:'absolute',inset:0,opacity:tail?1-smooth(t/.28):['count','record','station'].includes(c.effect)?1:smooth((local+1)/10)}}>
        <Graphic fx={tail?'question':c.effect} p={p} t={t} sec={sec} reveal={reveal}/>
      </div>
    </div>
  </AbsoluteFill>
}
