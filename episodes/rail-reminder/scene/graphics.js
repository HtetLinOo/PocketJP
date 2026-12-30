export const X=281.25, W=X*2, white='#f7fcff', ice='#68ecff', gold='#ffcd62', green='#a6e741', red='#ff675b';
export const jp='"Noto Sans JP", Meiryo', my='"Myanmar Text"', latin='"Arial", "Noto Sans JP"';
export const tau=Math.PI*2, hash=i=>(Math.sin(i*739.8+8)*9867.14%1+1)%1;
export function ease(n){const k=Math.min(1,Math.max(0,n));return k*k*(3-2*k)}
export function group(c,x,y,s,fn,r=0,alpha=1){
  c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);c.globalAlpha*=alpha;fn();c.restore();
}
export function rect(c,x,y,w,h,col,r=0){
  c.fillStyle=col;
  if(!r)c.fillRect(x,y,w,h);
  else{c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
}
export function grad(c,y,Y,...cols){
  const g=c.createLinearGradient(0,y,0,Y);
  cols.forEach((color,i)=>g.addColorStop(i/(cols.length-1),color));return g;
}
export function dot(c,x,y,r,col){
  c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=col;c.fill()
}
export function glow(c,x,y,r,col,a=1){
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,col);g.addColorStop(.32,col+'60');g.addColorStop(1,col+'00');
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha*=a;rect(c,x-r,y-r,2*r,2*r,g);c.restore();
}
export function line(c,col,width,...pts){
  c.beginPath();for(const [x,y] of pts)c.lineTo(x,y);
  c.strokeStyle=col;c.lineWidth=width;c.stroke()
}
export function poly(c,col,...pts){
  c.beginPath();for(const [x,y] of pts)c.lineTo(x,y);
  c.closePath();c.fillStyle=col;c.fill()
}
export function arc(c,x,y,r,color,width,end=tau,start=0){
  c.beginPath();c.arc(x,y,r,start-Math.PI/2,end-Math.PI/2);c.strokeStyle=color;c.lineWidth=width;c.stroke()
}
export function text(c,txt,x,y,size,color=white,align='center',font=jp,weight=800,max=470){
  c.font=weight+' '+size+'px '+font;c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';
  c.fillText(txt,x,y,max)
}
export function num(c,txt,x,y,size,color=white,align='center',max=470){
  text(c,txt,x,y,size,color,align,latin,700,max)
}
export function bur(c,txt,x,y,size,color=white,max=455){
  text(c,txt,x,y+size*.16,size,color,'center',my,700,max)
}
export function caption(c,txt){
  const lines=txt.split('\n'), y=lines.length===1?814:795;
  c.font='700 25px '+my;
  const w=Math.min(468,Math.max(...lines.map(l=>c.measureText(l).width))+38);
  rect(c,X-w/2,y-33,w,66+(lines.length-1)*39,'#030c1af5',10);
  lines.forEach((l,i)=>bur(c,l,X,y+39*i,25,white,434));
}
export function transition(c,v){
  // Diagonal bands fully cover each cut on its boundary frame.
  const x=1320*v;
  group(c,x,0,1,()=>{
    c.transform(1,0,-.19,1,0,0);
    rect(c,-265,0,1300,1000,'#0b1c35');
    rect(c,-210,0,1140,1000,grad(c,0,1000,'#285580','#102745'));
    rect(c,-248,0,8,1000,ice);rect(c,950,0,60,1000,gold);
    rect(c,-80,0,240,1000,'#ffffff0c')
  })
}
export function strip(c,label,source='',color=ice){
  rect(c,0,0,W,140,grad(c,0,140,'#02091cde','#02091c00'));
  // Reserve the left end of the header for the circular PocketJP watermark.
  rect(c,117,60,5,19,color);
  text(c,label,132,68,15,white,'left',jp,750,176);
  text(c,source,514,68,13,'#c7daea','right',jp,600,194);
  rect(c,117,91,397,1,'#c1ecff59')
}
export function dial(c,x,y,r,hour,col){
  dot(c,x,y,r,'#041027eb');arc(c,x,y,r,col,3);
  for(let i=0;i<60;i++)group(c,x,y,1,()=>rect(c,-1,-r+6,i%5?1:3,i%5?4:10,i%5?'#7093ac':white),i*tau/60);
  for(const [f,len,w,color] of [[hour/12,.48,6,white],[hour,.74,4,col]]){
    group(c,x,y,1,()=>rect(c,-w/2,-r*len,w,r*len+8,color,w/2),tau*f)
  }
  dot(c,x,y,6,col);dot(c,x,y,2,'#051229')
}
