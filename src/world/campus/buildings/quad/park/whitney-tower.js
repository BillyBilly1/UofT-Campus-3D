// Whitney's setback tower. The shaft is centred on the first southern
// court, not over the long roof spine. Both LiDAR dates show the stack
// outlet directly above the centre of a shallow green hipped cover.
import { M,group,tri,quad,rod,v,segment,faces,plate,pair } from '../../park-east/common.js';
import { shell,edge,bed,jamb,pilaster,band,hood,florets,mould,lancet,shaft,soot,
  cap,black,groove,lead,ornament } from './whitney-stone.js';
import { adamsonPair,cornerCarving } from './whitney-carvings.js';
const cx=1109.219,cy=-100.974;
const copper=new M(0x889d8d,.48),patina=new M(0x7a9386,.46),seam=new M(0x63796e,.49),
  pale=new M(0xb2b8ad,.49),inner=new M(0x35363a,.39);
function octagon(r,c){
  const k=r-c;
  return [[-r,-k],[-r,k],[-k,r],[k,r],[r,k],[r,-k],[k,-r],[-k,-r]].map(([x,y])=>[cx+x,cy+y]);
}
function slot(f,x,w,z,h,kind){
  const r=w*.5-.184;
  f.panel(x-w*.5,x+w*.5,z,z+.469,0,shell);
  const rise=kind===2?.989:kind?.427:0,spring=h-.45-rise;
  lancet(f,x,r,z+.469,spring,rise,h+.022);
  if(kind===1)hood(f,x,spring,r+.096,rise+.094,.077,.116);
  if(kind===2)mould(f,x,spring,r+.087,rise+.102,.118,.282);
}
function slots(f,x,z,h,width,centres,span,arches=0) {
  let a=-width;
  for(const u of centres){
    f.panel(x+a,x+u-span/2,z,h,0,shell);
    slot(f,x+u,span,z,h,arches);
    a=u+span/2;
  }
  f.panel(x+a,x+width,z,h,0,shell);
}
function canopy(f,x,w,z,h,n){
  f.ledge(x-w*.5,x+w*.5,z,h,.006,.037,bed);
  const t=w/n;
  for(let j=0;j<n;j++){
    const u=x+(j+.5)*t-w*.5;
    hood(f,u,h-.368,t*.397,.233,.151,.058,.157,3);
    f.ledge(u-t*.472,u-t*.329,z+.038,h-.339,.029,.149,cap);
  }
}
function diamonds(f,x,z,b){
  // The recessed lattice over the tall pointed windows is cut off by
  // the rising hood below. Only draw a facet if it clears the arch.
  for(let j=0;j<7;j++)for(let k=-4;k<=4;k++){
    const u=(k+(j%2)*.5)*.588,h=z+j*.29;
    if(Math.abs(u)>b-.256||h<z+1.083-.541*Math.abs(u))continue;
    const p=(a,r,d)=>f.at(x+u+a,h+r,d);
    const rim=[p(0,.272,.081),p(.271,0,.081),p(0,-.272,.081),p(-.27,0,.081)];
    for(let i=0;i<4;i++)tri(rim[i],rim[(i+1)%4],p(0,0,.002),i===1||i===2?cap:jamb);
  }
}
function lower(f,i,z,h){
  const x=f.width*.5;
  const first=i===0||i===2?z:Math.max(27.192,z);
  const wide=h<40;
  const end=wide?5.974:5.938;
  const stations=[-3.694,-1.071,1.071,3.694];
  const levels=wide?[27.113,31.197,35.131]:[35.131,39.271];
  if(first>levels[0])f.panel(0,f.width,levels[0],first,.009,shell);
  for(let j=1;j<levels.length;j++){
    const t=levels[j-1],r=levels[j];
    slots(f,x,t,r,end,stations,1.992,j===levels.length-1&&!wide?1:0);
    for(const s of pair){
      const u=s*(end+x)*.5;
      slots(f,x+u,t,r,(x-end)*.5,[0],1.439);
    }
  }
  for(const s of pair){
    for(const u of [s*2.214,s*5.626])shaft(f,x+u,z,h+.137,.311,.242);
    const j=x+s*(x-.197);
    shaft(f,j,z,h,.151,.126);
    const a=s<0?0:x+end,b=s<0?x-end:2*x;
    if(wide){
      band(f,a-.086,b+.081,h-.263,.237,.256);
      f.ledge(a,b,h-.914,h-.503,-.078,.058,pilaster);
    }else{
      f.panel(a,b,39.271,h,0,pilaster);
      band(f,a-.071,b+.071,h-.267,.276,.459);
    }
  }
  if(!wide){
    f.panel(x-end,x+end,39.271,h,0,shell);
    for(const s of [-1,0,1]){
      const u=x+s*3.726,w=s?2.69:3.856;
      canopy(f,u,w,39.265,40.753,s?5:8);
    }
    band(f,x-end,x+end,40.85,.318,.356);
    adamsonPair(f,x,i);
  }
}
function lantern(f,z,h){
  const x=f.width/2;
  for(const [a,b,k] of [[z,45.418,0],[45.418,49.537,0],[49.537,53.792,2]]){
    slots(f,x,a,b,5.991,[-3.652,0,3.652],2.058,k);
    for(const s of pair)slots(f,x+s*(x+5.991)*.5,a,b,(x-5.991)*.5,[0],1.371);
  }
  f.panel(0,f.width,53.792,h,0,shell);
  for(const s of [-1,0,1]){
    const u=x+s*3.652,w=s?2.612:3.881;
    diamonds(f,u,52.985,w*.5);
    florets(f,u-w*.5,u+w*.5,55.482,.085,s?4:6,.487,true);
    canopy(f,u,w,55.043,56.665,s?5:8);
  }
  for(const s of pair){
    const k=x+s*(x-.243);
    f.ledge(k-.206,k+.206,z,h+.171,-.037,.154,pilaster);
    f.ledge(k-.139,k+.139,z+.627,h+.257,.127,.293,shell);
    band(f,k-.281,k+.281,h-.072,.351);
    for(const t of [2.214,5.435]){
      const a=x+s*t;
      shaft(f,a,z,h+.331,.384,.324);
      f.ledge(a-.197,a+.197,51.684,h+.386,.364,.518,pilaster);
      f.ledge(a-.132,a+.132,52.024,h-.238,.507,.54,jamb);
      hood(f,a,h-.293,.181,.171,.603,.096);
    }
    band(f,s<0?0:x+5.89,s<0?x-5.89:f.width,49.515,.251,.398);
  }
  band(f,-.119,f.width+.125,h-.191,.273,.224);
}
function third(f,z,h){
  const x=f.width/2;
  slots(f,x,z,60.068,x,[-3.745,0,3.745],1.911,1);
  f.panel(0,f.width,60.068,h,0,shell);
  for(const s of [-1,0,1]){
    const u=x+s*3.736,w=s?2.481:3.911;
    f.ledge(u-w/2,u+w/2,60.355,h-.382,-.031,.043,bed);
    florets(f,u-w/2,u+w/2,61.253,.051,s?3:5,.796);
    for(const t of [60.375,61.998])band(f,u-w/2,u+w/2,t,.137,.187);
  }
  for(const s of pair)for(const d of [2.214,x-.223])shaft(f,x+s*d,z-.066,h+.129,.355,.271);
  band(f,-.097,f.width+.095,h-.155,.311,.317);
}
function shield(f,x,z,d){
  const a=f.at(x-.226,z+.315,d),b=f.at(x+.226,z+.315,d),
    c=f.at(x+.214,z-.118,d),e=f.at(x-.202,z-.12,d),p=f.at(x,z-.317,d);
  quad(a,b,c,e,cap);
  tri(e,c,p,pilaster);
}
function corbel(f,a,t,h){
  f.ledge(a-t*.326,a+t*.326,h-1.518,h-.273,-.019,.099,bed);
  f.ledge(a-t*.346,a+t*.344,h-1.32,h-.265,.099,.172,pilaster);
  f.ledge(a-t*.367,a+t*.369,h-1.076,h-.272,.172,.251,cap);
}
function crown(f,z,h){
  const x=f.width/2;
  slots(f,x,z,66.251,x,[-3.636,0,3.636],1.882);
  f.panel(0,f.width,66.251,h,0,shell);
  for(const s of [-1,0,1]){
    const u=x+s*3.645,n=s?5:7,w=s?2.691:3.697;
    for(let i=0;i<n;i++)corbel(f,u+(i+.5)*w/n-w/2,w/n,h);
    f.ledge(u-1.038,u+1.036,65.801,65.973,-.066,.146,cap);
  }
  for(const s of pair)for(const d of [2.157,x-.282]){
    const u=x+s*d;
    f.ledge(u-.344,u+.344,z,h+.246,-.07,.281,pilaster);
    shield(f,u,h-.83,.291);
    f.ledge(u-.361,u+.363,h+.154,h+.365,-.32,.318,lead);
  }
  band(f,-.266,f.width+.266,h-.297,.272,.321);
  f.ledge(-.046,f.width+.046,h-.105,h+.036,-.344,.31,lead);
}
function hip(){
  const z=68.231,k=5.991,p=octagon(k,.433);
  const centre=v(cx,cy,70.311);
  for(let j=0;j<8;j++){
    const a=v(...p[j],z),b=v(...p[(j+1)%8],z);
    tri(b,a,centre,j===2||j===4?patina:copper);
    rod(a,centre,.055,seam,6,.036);
    if(j%2)continue;
    for(let n=1;n<18;n++){
      const u=n/18,r=1-Math.abs(2*u-1);
      const t=a.scale(1-u).add(b.scale(u));
      const e=t.add(v(0,0,.028)),d=r*.798;
      const jn=e.add(v(0,0,0));
      const start=j===0?v(e.x+d*k,e.y,e.z+2.08*d):
        j===2?v(e.x,e.y-d*k,e.z+2.08*d):
        j===4?v(e.x-d*k,e.y,e.z+2.08*d):v(e.x,e.y+d*k,e.z+2.08*d);
      rod(jn,start,.022,pale,5);
    }
  }
  const ring=(r,t,i)=>v(cx+r*Math.cos(i*Math.PI/14),cy+r*Math.sin(i*Math.PI/14),t);
  for(let j=0;j<28;j++){
    const strip=(a,b,z,h,m)=>quad(ring(a,z,j),ring(a,z,j+1),ring(b,h,j+1),ring(b,h,j),m);
    strip(1.189,1.179,69.731,70.549,pale);
    strip(1.216,1.216,70.383,70.594,lead);
    strip(1.219,.995,70.595,70.595,pale);
    strip(.995,1.021,70.595,69.962,inner);
  }
  rod(v(cx,cy,70.271),v(cx,cy,70.371),1.031,inner,28);
}
export function tower(){
  group('惠特尼石塔、雕花窗带与铜顶 · Whitney limestone tower and copper stack hood');
  const rings=[
    [26.798,35.131,9.76,.367,lower],
    [35.131,41.082,9.043,.453,lower],
    [41.082,57.029,8.527,.427,lantern],
    [57.029,62.499,7.414,1.421,third],
    [62.499,68.231,6.643,.642,crown],
  ];
  for(const [z,h,r,c,fn] of rings){
    const p=octagon(r,c);
    if(z<27)plate(p,z,bed,true);
    plate(p,h,new M(0x817e78,.0219));
    faces(p,(f,i)=>{
      if(i%2){
        f.panel(0,f.width,z,h,0,pilaster);
        if(fn===third)cornerCarving(f,i>>1);
        if(fn===crown)for(let k=0;k<2;k++)corbel(f,(k+.5)*f.width*.5,f.width*.5,h);
        band(f,-.051,f.width+.049,h-.196,.196);
      }else if(fn===lower)lower(f,i>>1,z,h);
      else fn(f,z,h);
      if(z<27)f.ledge(-.022,f.width+.022,z,27.171,-.283,.15,pilaster);
    });
  }
  hip();
}
