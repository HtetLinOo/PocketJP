import {city} from './city.js';
import {rect,grad,group,dot,line,poly,glow,text,ease} from './graphics.js';

const ink='#08152b',sky='#d9faff',yellow='#ffcc49';
function trainCar(c,x,door){
  group(c,x,0,1,()=>{
    rect(c,0,490,1410,540,grad(c,490,1030,'#7d98b2','#ecf6fc','#8095af','#4d6373'),34);
    rect(c,6,584,1398,246,'#12263e');
    rect(c,7,847,1395,62,'#ffbd22');
    rect(c,7,916,1395,10,'#fcee9d');
    rect(c,7,979,1395,36,'#253b52');
    for(let j=0;j<4;j++){
      const x=35+j*340;
      rect(c,x,607,301,195,grad(c,607,802,'#ffedbd','#99bdc6','#496074'),15);
      rect(c,x+8,621,282,11,'#fff8dc',4);
      for(let k=0;k<4;k++){
        rect(c,x+39+k*67,635,4,37,'#647778');
        dot(c,x+41+k*67,675,11,'#e7f7ff');
      }
      rect(c,x+145,601,9,204,ink);
    }
    rect(c,515,551,352,448,'#132642',9);
    for(const d of [-1,1]){
      const x=691+(d<0?-172:0)+d*door;
      rect(c,x,554,170,440,grad(c,554,994,'#809fb9','#d7e8f3','#93aeca'),7);
      rect(c,x+17,605,136,200,ink,18);
      rect(c,x+24,612,122,183,grad(c,612,795,'#fbe6af','#91aabd','#3e5774'),16);
      rect(c,x,847,170,62,'#ffbd22');
    }
    for(const y of [680,892]){dot(c,26,y,12,'#ff5942');glow(c,26,y,44,'#ff532d',.44)}
  });
}
function traveller(c,t,glasses){
  const coat=glasses?'#ef742a':'#08847e',trim=glasses?'#ffae4b':'#35c4b3';
  const start=glasses ? 0.28:0;
  const u=ease((t-start)/1.16);
  const x=(glasses?684:309)-(1-u)*480;
  const step=Math.sin((t-start)*15)*(1-u);
  const surprise=ease((t-1.2-start)/.65);
  group(c,x,952+step*18-15*surprise,glasses ? 0.93:1,()=>{
    // Bent arms counter-swing until the two friends stop.
    for(const s of [-1,1]){
      const reach=s*158+step*61;
      const lift=s>0?surprise*176:0;
      c.lineCap='round';c.lineJoin='round';
      line(c,coat,76,[s*85,104],[s*146,192+step*25],[reach,246-lift]);
      dot(c,reach,246-lift,35,'#e5a178');
    }
    rect(c,-119,54,238,310,coat,79);
    rect(c,-98,61,196,110,trim,46);
    rect(c,-45,16,90,101,'#c47b56',26);
    line(c,ink,7,[0,172],[0,355]);
    line(c,'#102343',24,[-95,97],[-55,209],[-50,348]);
    group(c,9+surprise*12,-28,1,()=>{
      const skin=grad(c,-136,117,'#ffd4aa','#f4b982','#d8895f');
      dot(c,-105,15,27,'#d38c69');
      rect(c,-108,-131,220,239,skin,96);
      rect(c,-120,-149,226,112,ink,57);
      poly(c,ink,[-119,-62],[-121,-153],[-69,-138],[-35,-177],[-17,-150],[71,-178],[53,-141],[119,-124],[100,-68],[61,-85],[-4,-55],[-48,-64],[-96,15]);
      for(const px of [-25,65]){
        line(c,ink,10,[px-22,-33-17*surprise],[px+15,-39-17*surprise]);
        if(glasses){
          rect(c,px-43,-18,85,59,ink,19);
          line(c,'#5c7896',5,[px-23,12],[px+2,-5]);
        }else{
          dot(c,px,5,15+surprise*4,'#fff4df');dot(c,px+6,4,11,ink);dot(c,px+8,0,3,'white');
        }
      }
      if(glasses)line(c,ink,10,[-98,-8],[-60,2],[92,2]);
      if(surprise<.3)line(c,'#803c32',6,[8,61],[39,61],[49,54]);
      else dot(c,29,66,9+surprise*9,'#60342f');
      if(surprise>.4){
        text(c,'!',158,-112-14*surprise,93,yellow,'center','Arial',900,100);
      }
    },-.12*surprise);
  });
}
export function platform(c,t){
  c.save();c.scale(1.92,1.92);city(c,t+1,false);c.restore();
  rect(c,0,992,1080,928,grad(c,992,1700,'#7889a0','#1c3550',ink));
  rect(c,0,1023,1080,55,yellow);
  for(let x=0;x<1080;x+=21)rect(c,x,1032,8,38,'#cc8b29');
  const move=520*Math.max(0,t-.28)**2;
  for(let i=-1;i<=0;i++)trainCar(c,-340+move+i*1420,113*(1-ease(t/.42)));
  rect(c,0,0,1080,250,'#091629');
  rect(c,0,208,1080,12,sky);
  rect(c,82,256,906,220,ink,17);
  rect(c,110,284,7,155,yellow);
  text(c,'LAST TRAIN',161,319,37,sky,'left','Arial');
  text(c,'終電',784,371,91,'#ff735c','center','Meiryo, sans-serif');
  text(c,t<.6?'DEPARTING':'DEPARTED',163,403,66,t<.6?yellow:'#ff735c','left','Arial',900,451);
  traveller(c,t,false);traveller(c,t,true);
}
