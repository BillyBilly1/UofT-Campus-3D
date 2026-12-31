// Four finite crossing roofs. At each valley only the visible slope
// continues. The major north/south and east/west roofs have different
// ridge and pitch measurements in the LiDAR survey.
import {
  v,M,B,quad,tri,slab,strip,rod,pole,tube,span,plate,ccw,near,group,
  steel,bronze,brass,nickel,white,grout,TAU,
} from './construction.js';
import { flash,slate,trim,burnt,weather,ivory,inner,teak,iron,drip } from './holy-work.js';
import {
  naveWidth as R,ridge,edge,westShoulder as W,crossMid as C,crossEast as E,
  crossWest as L,front,south,north,chancelEnd as D,plaza,cafeSteps,
} from './holy-plan.js';
const lowRidge=16.348;
const pitch=(ridge-edge)/R,banks=(lowRidge-12.514)/(C-L);
const high=y=>ridge-pitch*Math.abs(y);
const across=x=>lowRidge-banks*Math.abs(x-C);
const mainStone=new M(0x736f70,.0228),shade=new M(0x685f59,.0228),
  arm=new M(0x6e6965,.0228),crest=new M(0x797574,.449);
const p=(x,y)=>v(x,y,high(y)),q=(x,y)=>v(x,y,across(x));
function face(a,b,c,d,m) {
  const upright=b.sub(a).cross(c.sub(a)).z>0;
  if(upright)quad(a,b,c,d,m);else quad(d,c,b,a,m);
  const sink=v(0,0,.169);
  if(upright)quad(d.sub(sink),c.sub(sink),b.sub(sink),a.sub(sink),teak);
  else quad(a.sub(sink),b.sub(sink),c.sub(sink),d.sub(sink),teak);
}
function fascia(a,b,h=.179,m=trim) {
  const d=v(0,0,h);
  quad(a.sub(d),b.sub(d),b,a,m);
  quad(b.sub(d),a.sub(d),a,b,m);
}
function capped(a,b,r,m=crest) {
  const g=b.sub(a),n=Math.ceil(g.len()/.731);
  tube(a,b,r,m,7);
  for(let i=1;i<n;i++){
    const t=i/n;
    tube(a.add(g.scale(t-.007/n)),a.add(g.scale(t+.007/n)),r+.009,drip,7);
  }
}
function courseJoint(a,b,n,m=trim) {
  const d=v(0,0,.008);
  tube(a.add(d),b.add(d),n,m,4);
}
function mainRoof(){
  group('Holy Trinity • slate, transept valleys and lead cappings');
  const xs=[front-.029,W-.127,L,C,E,40.164,D+.103];
  const seam=x=>(ridge-across(x))/pitch;
  for(const s of [-1,1]){
    // A drip projects just beyond the brick gable, including its ridge cap.
    const h=(s<0?south:north)+s*.041;
    const full=R+.391;
    for(let k=0;k<xs.length-1;k++){
      const x=xs[k],y=xs[k+1];
      const route=k===2||k===3;
      const w=k===0?5.764:k===5?4.968:full;
      const low=u=>s*(route?seam(u):w);
      const a=p(x,0),b=p(y,0),c=p(y,low(y)),d=p(x,low(x));
      face(a,b,c,d,s<0?mainStone:shade);
      if(route){
        const u=q(y,h),t=q(x,h);
        face(d,c,u,t,arm);
        capped(d,c,.058,flash);
        fascia(u,t,.224);
        courseJoint(u,t,.05,flash);
        for(let j=1;j<=8;j++){
          const k=x+(y-x)*j/9;
          courseJoint(q(k,h),p(k,s*seam(k)),.008,flash);
        }
      }else{
        fascia(c,d);
        courseJoint(c,d,.034,drip);
        const n=Math.max(2,Math.floor((y-x)/.951));
        for(let j=1;j<n;j++){
          const u=x+j*(y-x)/n;
          courseJoint(p(u,0),p(u,s*w),.007,flash);
        }
        if(k===0||k===1||k===5)fascia(a,d);
        if(k===0||k===4||k===5)fascia(b,c);
      }
    }
    const end=q(C,h),source=q(C,s*seam(C));
    capped(end,source,.072);
    // Above the side arms the slate edge stands clear of the principal
    // cornice. Seal only the triangular gap at the two inside valleys.
    for(const U of [L,E]) {
      const a=q(U,h),b=q(U,s*seam(U)),c=p(U,s*(R+.393));
      fascia(a,q(U,s*R),.473,burnt);
      tri(b,c,q(U,s*(R+.393)),burnt);
      tri(c,b,q(U,s*(R+.393)),weather);
    }
    const x=s>0?W+.094:W+.162;
    for(const X of [x,40.169]){
      tube(p(X,s*5.923),p(X,s*(R+.326)),.058,flash,6);
    }
  }
  capped(p(front-.049,0),p(D+.112,0),.082);
}
function lowerRoof(){
  const x0=E-.089,x1=44.217,ctr=40.546,y0=-20.691,y1=-10.862,
    east=46.979,north=-7.492,cf=12.338,top=12.468;
  const along=x=>cf-1.315*Math.abs(x-ctr);
  const across=y=>top-1.392*Math.abs(y-y1);
  const toY=x=>y1-(top-along(x))/1.392;
  const n=(x,y)=>v(x,y,across(y)),m=(x,y)=>v(x,y,along(x));
  for(const s of [-1,1]) {
    const e=s>0?x1:x0;
    const a=m(ctr,y0),b=m(e,y0),c=m(e,toY(e)),d=m(ctr,toY(ctr));
    face(a,b,c,d,slate);
    face(c,d,n(ctr,y1),n(e,y1),mainStone);
    fascia(a,b);fascia(b,c);
    capped(c,d,.059,flash);
    courseJoint(b,c,.037,flash);
    for(let j=1;j<5;j++) {
      const x=ctr+(e-ctr)*j/5;
      courseJoint(m(x,y0),m(x,toY(x)),.011,flash);
    }
  }
  face(n(x1,toY(x1)),n(east,toY(x1)),n(east,y1),n(x1,y1),slate);
  face(n(x0,y1),n(east,y1),n(east,north),n(x0,north),shade);
  fascia(n(east,north),n(east,y1));
  fascia(n(east,y1),n(east,toY(x1)));
  fascia(n(east,toY(x1)),n(x1,toY(x1)));
  const wall=[n(x0,north),n(east,north)];
  fascia(...wall,.232);
  // Sloping service return north of the chapel and below the choir.
  const l=40.167,r=44.99,b=-7.641,t=-4.714;
  const a=v(l,b,9.724),u=v(r,b,7.526),d=v(0,t-b,-.127);
  face(a,u,u.add(d),a.add(d),shade);
  fascia(u,u.add(d),.304);fascia(u.add(d),a.add(d),.351);
  const b0=v(x1,y0,cf-1.315*(x1-ctr)),v1=v(44.979,y0,7.896),v2=v(44.979,-14.101,7.918);
  face(b0,v1,v2,m(x1,-14.101),slate);
  fascia(v1,v2,.222);
  // The narrow new roof interfaces with the high brick gable at its neck.
  quad(v(E-.02,-7.578,7.742),v(l,-7.578,7.742),a,v(E-.02,-7.578,11.841),burnt);
  capped(m(ctr,y0),m(ctr,toY(ctr)),.068);
  capped(n(x0,y1),n(east,y1),.076);
  for(const [p,q]of [[m(x1,y0),m(x1,toY(x1))],[n(east,toY(x1)),n(x1,toY(x1))]]) {
    tube(p,q,.055,drip,6);
    for(let i=0;i<4;i++){
      const u=p.add(q.sub(p).scale((i+.538)/4));
      tube(u.add(v(-.232,0,-.086)),u,.022,steel,5);
    }
  }
}
// The high glazing is transparent at some oblique angles. Complete the
// timber roof frame and a shallow interior behind those recesses.
function naveReturn() {
  group('Holy Trinity • high timber roof and pendants inside the window line');
  const floor=plaza+.663;
  const wood=new M(0x815d3f,.0218),shade=new M(0x554536,.0218),
    board=new M(0x8d735c,.0218),gold=new M(0xd6b97d,1.147);
  const floorLine=[[.532,-5.62],[W,-5.62],[W,-R],[L,-R],[L,south],[E,south],
    [E,-R],[40.161,-R],[40.161,-4.794],[D,-4.794],[D,4.865],[E,4.865],[E,north],
    [L,north],[L,R],[W,R],[W,5.62],[.532,5.62]];
  slab(floorLine,.108,floor,board,wood,null);
  for(const s of [-1,1]){
    const y=s*(R-.521);
    B(W+.204,y-.068,floor,L-.249,y+.068,3.783,teak);
    B(W+.174,y-.139,3.701,L-.17,y+.139,3.873,wood);
    B(W+.274,y-.158,10.767,L-.216,y+.163,10.916,wood);
    for(let j=0;j<26;j++) {
      const u=W+.453+(L-W-.911)*j/25;
      B(u-.027,y-.124,floor,u+.028,y+.114,3.718,shade);
    }
  }
  for(let i=0;i<8;i++){
    const X=4.16+i*4.478;
    const top=t=>v(X,7.707*Math.cos(t),10.579+3.718*Math.sin(t));
    for(let j=0;j<16;j++){
      const a=top(j*Math.PI/16),b=top((j+1)*Math.PI/16);
      tube(a,b,.108,teak,6);
      if(i<7){
        const u=v(4.481,0,0);
        quad(a,a.add(u),b.add(u),b,ivory);
        if(j%2===1)tube(a,a.add(u),.058,wood,6);
      }
    }
    if(i%2)continue;
    for(const y of [-2.591,2.591]){
      const h=8.314;
      tube(v(X,y,13.933),v(X,y,h+.642),.027,iron,6);
      pole(X,y,h,h+.633,.222,gold,8);
      for(const t of [h-.055,h+.637])pole(X,y,t,t+.048,.273,brass,8);
      for(let k=0;k<6;k++){
        const a=k*TAU/6;
        pole(X+.222*Math.sin(a),y+.222*Math.cos(a),h,h+.641,.019,bronze,5);
      }
    }
  }
}
export function holyRoof(){mainRoof();lowerRoof();naveReturn()}
