import {W,X,green,gold,ice,white,rect,dot,line,arc,poly,grad,glow,group,text,num,bur,tau,ease,strip,hash} from './graphics.js';
import {city,shade} from './city.js';

function commuter(c,t,lift){
  const ink='#09142a',skin='#efae89';
  function shape(fill,d,stroke,width=2){
    const p=new Path2D(d);c.fillStyle=fill;c.fill(p);
    if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke(p)}
  }
  shape('#163960','M-80 986 L-21 548 Q-8 476 111 443 L188 439 Q274 474 283 589 L309 945Z',ink,5);
  shape('#244f73','M-50 672 Q2 410 163 475 L234 505 L130 574 Q55 566 41 711Z');
  shape('#091e39','M117 611 L262 622 L276 949 L89 913Z');
  shape('#102745','M242 559 Q284 551 308 602 L376 718 L308 802 L215 744Z',ink,4);
  shape('#b87263','M92 324 L204 373 L185 484 L74 479Z');
  group(c,137,387,1,()=>{
    c.translate(-137,-387);
    shape(grad(c,249,445,'#996058','#ecae84','#ffdbb4'),
      'M104 355 Q54 306 112 242 Q176 178 243 244 Q261 263 264 308 L257 328 L281 355 Q281 360 263 363 L260 379 L255 384 L254 400 Q252 416 237 416 L178 407 L141 383 L111 389Z',ink,3);
    shape('#c77d66','M125 340 L202 315 L181 368 L218 410 L171 403 L125 372Z');
    shape('#0c1730','M90 397 L73 369 L65 382 L51 343 L33 349 L28 311 L19 324 Q8 276 33 254 L12 256 Q33 212 87 205 L74 196 Q128 174 171 187 L161 165 L210 191 Q261 193 273 236 L289 246 L271 249 Q282 274 250 304 L247 272 Q232 310 190 327 L200 295 L163 347 L143 345 L123 362 L112 403Z','#43769e',2);
    shape('#223c61','M28 263 Q85 181 211 208 L160 208 L193 227 Q98 214 53 295 L57 257Z');
    shape('#182d51','M63 335 Q94 211 246 240 L197 244 L239 251 Q175 258 135 322 L148 268Z');
    shape(skin,'M156 343 Q120 302 116 341 Q117 376 153 373','#834545');
    shape('#be7461','M130 349 Q126 327 146 346 L139 350 L146 362Z');
    shape(ink,'M215 313 Q237 303 251 318 L248 321 L226 316Z');
    const blink=Math.abs(t-1.53)<.075;
    if(!blink){
      shape('#fff7da','M218 331 Q236 323 247 332 Q243 346 218 331');
      dot(c,239,333,6.4,ink);dot(c,241,330,1.7,white)
    }
    shape(ink,'M216 331 Q233 321 250 331 L247 334 Q231 329 216 331');
    line(c,'#7c4949',2.2,[237,376],[249,379],[258,377]);
    line(c,'#fff2db',2.5,[259,332],[279,355],[266,359]);
    glow(c,252,379,108,'#64d8ff',.3)
  },.07+.21*lift+.018*Math.sin(t*3));
  // Wool scarf, jacket and shoulder strap.
  shape('#9b3929','M21 413 L50 379 Q129 426 213 423 L254 450 L243 511 L174 548 L29 484Z',ink,4);
  shape('#ec6938','M29 412 L52 391 Q135 434 223 435 L244 452 L190 480 L77 458 L181 500 Q64 483 28 437Z');
  shape('#ffab51','M52 393 Q140 433 220 434 L200 444 Q104 433 52 393');
  shape('#0c1b32','M-68 502 Q37 390 113 518 L151 556 L123 584 Q59 479 8 553 L-36 738Z','#2d4969',4);
  const yy=632-lift*86;
  group(c,398,yy,1,()=>{
    shape('#c58263','M-52 122 Q-80 51 -45 20 L-32 -17 L5 13 L26 81 L8 146Z');
    rect(c,-38,-102,76,160,ink,11);rect(c,-33,-99,67,149,'#477491',9);
    rect(c,-29,-93,21,34,ink,6);dot(c,-18,-85,6,'#37496b');dot(c,-18,-68,6,'#37496b');
    for(let i=0;i<3;i++)rect(c,11-i*2,4+i*19,39,17,skin,9);
    shape(skin,'M-40 88 Q-69 35 -55 4 Q-52 -17 -41 -14 Q-34 -8 -36 15 L-16 45 L-2 83Z','#af6053');
    glow(c,-46,-26,133,'#66dfff',.29)
  },.46);
  group(c,91,606,1,()=>{
    const y=yy-606+62;
    shape(grad(c,-55,208,'#326185','#142b48'),'M-105 228 Q-101 -88 -8 -76 Q56 -81 73 -11 L101 91 L238 '+(y-14)+' L283 '+(y+66)+' L109 240 Q-19 300 -105 228Z',ink,5);
    shape('#426d89','M-71 34 Q-28 -121 45 -28 L59 11 Q14 -56 -71 34');
    line(c,'#6c98af',2,[107,98],[231,y-5]);
    line(c,ink,14,[239,y-12],[274,y+58])
  })
}
function phone(c,t){
  const search=ease((t-4.2)/.56),share=ease((t-7.52)/.47);
  const ink='#08172e';
  rect(c,-147,-261,294,532,'#7896b2',39);rect(c,-144,-259,288,526,ink,37);
  rect(c,-135,-249,270,506,grad(c,-249,253,'#0c3250','#0e1d37'),31);
  rect(c,-39,-239,78,15,'#02081a',11);
  text(c,'乗換案内',0,-184,26);num(c,'2027   /   01   /   01',0,-148,17,ice);
  rect(c,-116,-119,232,135,'#f3f9ff',13);
  rect(c,-89,-79,3,56,'#7f94a8');dot(c,-88,-81,8,'#70b52a');dot(c,-88,-22,8,'#df7039');
  text(c,'横浜',-62,-84,23,ink,'left');text(c,'逗子',-62,-24,23,ink,'left');rect(c,-57,-53,152,1,'#b0c1d7');
  group(c,0,0,1,()=>{
    rect(c,-115,51,230,59,ice,11);text(c,'時刻を検索',0,78,22,ink);
  },0,1-search);
  group(c,0,0,1,()=>{
    text(c,'横須賀線    臨時列車',0,54,19);
    text(c,'横浜発  /  目安',0,87,16,ice);
    num(c,'02:30   04:00',0,124,31);
    rect(c,-116,164,232,58,share?green:'#1b496a',10);
    text(c,share?'共有しました':'友達にシェア',0,191,20,share?ink:white)
  },0,search);
  for(const [s,y] of [[4.1,79],[7.42,194]]){
    let v=(t-s+.1)/.65;
    if(v>0&&v<1)group(c,65,y,1,()=>arc(c,0,0,8+ease(v)*61,white,4),0,1-v)
  }
  rect(c,-40,238,80,4,white,4)
}
export function homeward(c,{t}){
  t=Math.min(t,11.1);
  const zoom=ease((t-2.27)/1.13),lift=ease((t-.38)/1.2),share=ease((t-6.67)/.58);
  city(c,t,false,2*t);
  for(let i=0;i<60;i++){
    const x=hash(i)*650-t*4,y=210+hash(i+61)*487;
    glow(c,x,y,10+hash(i+53)*28,i%3?'#ffa947':'#79dcff',.4)
  }
  rect(c,0,707,W,303,grad(c,707,1000,'#476482','#152740'));
  rect(c,0,718,W,16,gold);rect(c,0,806,W,5,'#a7bdd4');
  const pos=446-13*t;
  rect(c,pos,0,53,713,'#112846');rect(c,pos+3,0,4,713,'#7f9db7');
  rect(c,0,0,W,137,'#07162a');rect(c,0,123,W,5,'#d6ffff');
  group(c,-177*zoom,24-263*zoom,1.13+.37*zoom,()=>commuter(c,t,lift),0,1-zoom);
  rect(c,0,0,W,1000,'rgba(0,11,33,'+zoom*.72+')');
  if(zoom>0)group(c,X+169*(1-zoom),477+160*(1-zoom),.45+.55*zoom,()=>{
    glow(c,0,0,372,'#065490',.6);
    phone(c,t)
  },(1-zoom)*.5-.025*Math.sin(t*1.6),zoom);
  shade(c);strip(c,'帰りの電車    /    TOKYO',zoom>.2?'出典  JR東日本':'2027.01.01',gold);
  group(c,0,0,1,()=>bur(c,'အိမ်အပြန် ရထားချိန် ကြိုစစ်ပါ။',X,168,28,gold),0,zoom*(1-share));
  group(c,0,0,1,()=>bur(c,'သူငယ်ချင်းတွေကို မျှဝေလိုက်ပါဦး။',X,168,27,gold),0,share);
}
