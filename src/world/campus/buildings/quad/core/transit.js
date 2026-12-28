// Chronometer and Transit House, T137810. Its meridian, the side entrance,
// the angle of the three gables and the two valleys belong to this house.
// See the University's 2009 SE photograph and the 2012 heritage statement.
import { M,B,v,tri,quad,rod,place,faces,group,plate,segment,emitter } from '../../park-east/common.js';
import { transit } from '../../../../../simulation/campus/quad-transit.js';
import { lead,zinc,iron,brass,teak,cutWall,runs,rail,sides } from './joinery.js';
import { boxSection } from './sport.js';
import { fit } from './fittings.js';

const plan=[[0,0],[0,10.34],[5.13,10.34],[5.13,7.67],[7.9,7.67],[7.9,1.64],[5.85,1.64],[5.85,0]];
const clay=new M(0xa2573b,.27),lip=new M(0xb66440,.26),bed=new M(0x653924,.18),
  trim=new M(0x96897b,.0214), sill=new M(0xa29885,.0212), lintel=new M(0x76695b,.0214),
  joint=new M(0x756254,.0214),inside=new M(0xc7a26a,.0231),red=new M(0x943f2e,.0231),
  char=new M(0x432c22,.0218),cream=new M(0xe8e3d8,.0218),
  seam=new M(0x968b78,.0218),birch=new M(0xe2c598,.0218),concrete=new M(0xb5ae9c,.0214),
  copper=new M(0x58645e,.38),ceramic=new M(0xe1dfd4,.21),glass=new M(0xc4d7da,-6),
  shell=new M(0xe6ddce,1.108),paper=new M(0xd9d6c9,.17),bulb=new M(0xffe6bd,1.69),
  pane=new M(0xb6c8ce,-7),tar=new M(0x867e74,.0213),felt=new M(0x483d39,.2);
const clinker=[0x754c3b,0x815641,0x734532,0x945b42,0x663e30,0x865745,0x7a4132,0x56362b,0x754739,
  0x60463d,0x88503c,0x81503e,0x90533f].map(t=>new M(t,.24));
const ridge=2.665,axis=4.655,high=5.176,eave=3.174;
const insideFace=(f,d)=>segment([f.at(f.width,0,d).x,f.at(f.width,0,d).y],[f.at(0,0,d).x,f.at(0,0,d).y]);

// In the arch photograph the dark, distorted headers are only one third
// of the stretchers. Shallow projecting joints return round the reveals.
// Keep the two leaves of the hollow wall separate where the roof opens.
function brickwork(f,g,door){
  const c=g?.[0],spring=2.171,r=.595,z=1.043;
  const w=f.width;
  const holes=g?[[c-r,c+r,z,spring+r]]:door?[[.243,1.395,.299,2.542]]:[];
  cutWall(f,0,w,.378,eave,holes,joint);
  const inner=insideFace(f,-.254);
  const inv=holes.map(([a,b,z,h])=>[w-b,w-a,z,h]);
  cutWall(inner,0,w,.31,.627,inv,red);
  cutWall(inner,0,w,.627,eave,inv,inside);
  runs(0,w,.134,.389,holes,(a,b)=>{
    f.ledge(a,b,.08,.372,-.241,.028,sill);
    f.ledge(a,b,.36,.407,-.253,.044,trim);
  });
  if(g){
    const l=g[1],h=g[2];
    tri(f.at(l,eave),f.at(0,eave),f.at(c,high-.024),joint);
    tri(inner.at(w-l,eave),inner.at(w-c,high-.064),inner.at(w,eave),inside);
    if(h!==0){
      // Offset of the ridge from the middle of the front or back wall.
      f.ledge(0,w,eave-.055,eave+.001,-.265,.019,trim);
    }
  }
  for(let k=0;k<(g?57:33);k++){
    const low=.398+.083*k,t=low+.074;
    let a=0,b=w;
    if(t>eave){
      if(!g||t>high-.043)break;
      const shrink=(t-eave)/(high-eave);
      a=shrink*c;b=w-(w-c)*shrink;
    }
    const exc=holes.map(([l,r0,z0,h0])=>{
      if(!g)return [l,r0,z0,h0];
      const v=Math.max(0,low-spring),d=Math.sqrt(Math.max(0,(r+.012)**2-v*v));
      return [c-d,c+d,z0,h0];
    });
    runs(a,b,low,t,exc,(l,end)=>{
      let i=0;
      for(let x=l;x<end-.021;i++){
        const header=(i+k*2)%4===0;
        const last=Math.min(end,x+(header||!i&&k%2?.104:.223));
        const index=(k*7+i+Math.floor((i+k)/4)*6+(i%5)*9)%clinker.length;
        const m=clinker[index],d=header?.034:index===7?.048:.022;
        const x0=x+.004,x1=last-.005;
        // Only exposed edges need a transverse face. Header and clinker
        // distortion are kept in relief at eye height and at each arris.
        if(x1-x0>.005){
          if(header||x===l||last===end||index===7)f.ledge(x0,x1,low,t,-.009,d,m);
          else f.panel(x0,x1,low,t,d,m);
        }
        x=last;
      }
    });
  }
  if(g)archSash(f,c,spring,r,z);
  else if(!door)f.ledge(-.014,w+.014,3.012,3.17,-.254,.013,cream);
}
// A continuous, 22-piece lining behind the radiating grey brick arches.
// Each curved light has a real opening with a wood stop inside and out.
function archSash(f,c,s,r,z){
  const n=22,A=(i,R,d)=>f.at(c-R*Math.cos(i*Math.PI/n),s+R*Math.sin(i*Math.PI/n),d);
  for(let j=0;j<n;j++){
    const a=j+.034,b=j+.956;
    const p=A(j,r,0),q=A(j+1,r,0);
    const up=j=>f.at(c-r*Math.cos(j*Math.PI/n),s+r+.002,0);
    if(j===10)tri(p,up(j),q,joint);
    else if(j===11)tri(q,p,up(j+1),joint);
    else quad(p,up(j),up(j+1),q,joint);
    quad(A(j+1,r,-.248),A(j,r,-.248),A(j,r,.043),A(j+1,r,.043),trim);
    quad(A(j,r,.036),A(j,r+.196,.036),A(j+1,r+.196,.036),A(j+1,r,.036),lintel);
    quad(A(a,r,.058),A(a,r+.192,.058),A(b,r+.192,.058),A(b,r,.058),j%4?trim:sill);
    quad(A(b,r+.192,.058),A(a,r+.192,.058),A(a,r+.192,.019),A(b,r+.192,.019),lintel);
    for(const d of [-.069,-.193])quad(A(j,r-.089,d),A(j,r,d),A(j+1,r,d),A(j+1,r-.089,d),cream);
    quad(A(j,r-.084,-.192),A(j+1,r-.084,-.192),A(j+1,r-.084,-.069),A(j,r-.084,-.069),cream);
    tri(f.at(c,s,-.149),A(j,r-.062,-.149),A(j+1,r-.062,-.149),glass);
  }
  for(const t of sides){
    const x=c+r*t;
    f.ledge(x-.022,x+.022,z,s,-.257,.048,trim);
    f.ledge(x-.041-t*.048,x+.041-t*.048,z,s+.002,-.199,-.068,cream);
    f.ledge(x-.013-t*.082,x+.013-t*.082,z+.046,s+.012,-.086,-.046,paper);
    for(let i=0;i<14;i++){
      const a=z+(s-z)*i/14;
      f.ledge(x-.056+t*.066,x+.056+t*.066,a,a+.074,-.047,.059,trim);
    }
    const bar=c+.169*t;
    f.ledge(bar-.013,bar+.013,z+.034,s+.472,-.16,-.083,cream);
  }
  f.panel(c-r+.046,c+r-.046,z+.013,s,-.134,glass);
  for(const h of [z+.029,1.515,1.985])f.ledge(c-r,c+r,h-.021,h+.021,-.184,-.069,cream);
  f.ledge(c-r,c+r,1.931,1.954,-.179,-.04,seam);
  f.ledge(c-r-.105,c+r+.105,z-.136,z-.027,-.268,.118,sill);
  f.ledge(c-r-.124,c+r+.124,z-.044,z+.011,-.331,.151,trim);
  for(const x of [c-.061,c+.061])rail(f,x,1.922,x,1.957,-.033,.01,brass);
}

function threshold(f){
  f.ledge(.168,1.481,2.539,2.755,-.259,.072,trim);
  for(let h=.244;h<1.36;h+=.094)f.ledge(h,h+.087,2.56,2.747,.036,.078,sill);
  for(const x of [.239,1.399]){
    f.ledge(x-.061,x+.062,.327,2.545,-.254,.033,char);
    f.ledge(x-.028,x+.029,.327,2.559,-.233,.051,teak);
  }
  f.ledge(.278,1.367,.312,2.541,-.195,-.155,char);
  f.ledge(.302,1.341,2.339,2.48,-.156,-.058,copper);
  for(const x of [.345,.879]){
    f.ledge(x,x+.423,.453,1.071,-.158,-.113,teak);
    f.ledge(x+.037,x+.385,.496,1.018,-.123,-.096,char);
    f.ledge(x,x+.423,1.207,2.272,-.157,-.123,teak);
    f.ledge(x+.036,x+.386,1.268,2.213,-.142,-.112,iron);
  }
  for(const z of [.621,1.231,2.146])f.ledge(.258,.343,z,z+.078,-.154,-.089,brass);
  f.ledge(1.168,1.254,1.099,1.426,-.172,-.053,brass);
  rail(f,1.217,1.214,1.078,1.214,.006,.021,brass);
  f.ledge(.187,1.443,.164,.331,-.258,.397,concrete);
  f.ledge(.173,1.456,.29,.332,.379,.408,trim);
  f.ledge(.696,.923,2.79,2.989,.039,.143,lead);
  f.ledge(.731,.888,2.824,2.959,.118,.153,bulb);
  emitter(f.at(.819,2.876,.258),3.036,13,0xffe6cd);
}
function walls(){
  faces(plan,(f,i)=>{
    const g=i===1?[ridge,5.13,1]:i===4?[7.67-axis,6.03,0]:i===7?[5.85-ridge,5.85,-1]:null;
    brickwork(f,g,i===6);
    if(i===6)threshold(f);
  });
  plate(plan,.329,teak);
  // Fascia tails and a short return below each rake run past the brick
  // rather than stopping at the gable. There are no projecting barges
  // on the two inner valleys.
  for(const [x,y] of [[-.121,-.139],[6.014,-.139],[-.121,10.492],[5.298,10.492],[8.091,1.466],[8.091,7.854]]){
    B(x-.116,y-.092,2.983,x+.114,y+.093,3.219,cream);
    B(x-.124,y-.101,2.968,x+.119,y+.101,3.006,ceramic);
    for(const t of sides)rod(v(x+t*.06,y-.112,3.108),v(x+t*.06,y+.117,3.108),.008,copper,6);
  }
  for(const [x,y] of [[-.073,.222],[-.073,10.072],[5.224,10.092],[5.946,.279],[7.589,1.556],[7.598,7.771]]){
    const at=z=>v(x,y,z);
    rod(at(.286),at(3.184),.051,copper,9);
    for(const h of [.396,1.808,2.914]){
      rod(at(h),at(h+.042),.065,lead,10);
      B(x-.048,y-.044,h,x+.058,y+.049,h+.019,zinc);
    }
    const q=v(x+.039,y<6?y-.111:y+.111,.212);
    rod(at(.321),q,.051,copper,8);
  }
}

// The half valleys finish at two different distances from the ridge.
// Parameter t runs from the ridge to the edge, u follows a clay course.
// Intersect every course with the valleys before laying its projecting lip.
function tilted(a,b,c,d,m,down=false){
  if((b.sub(a).cross(c.sub(a)).z<0)!==down)quad(a,d,c,b,m);
  else quad(a,b,c,d,m);
}
function pitch(P,l,r){
  const edge=(u,t,d)=>P(u(t),t,d);
  tilted(edge(l,0,-.134),edge(r,0,-.134),edge(r,1,-.134),edge(l,1,-.134),cream,true);
  const count=20;
  for(let k=0;k<count;k++){
    const lo=k/count,hi=(k+1)/count;
    const a=edge(l,lo,.014),b=edge(r,lo,.014),c=edge(r,hi,.053),d=edge(l,hi,.053);
    tilted(a,b,c,d,clay);
    const C=edge(r,hi,-.009),D=edge(l,hi,-.009);
    quad(d,c,C,D,bed);quad(D,C,c,d,bed);
    boxSection(d,c,.017,.019,lip);
    // Butt joints are offset by a half tile in successive courses.
    for(let u=.243*(Math.ceil(l(lo)/.243)+(k%2)*.5);u<r(lo);u+=.243){
      const x=Math.max(l(hi)+.007,l(lo)+.007),y=Math.min(r(hi)-.003,r(lo)-.003);
      if(u<x||u>=y)continue;
      tilted(P(u-.004,lo,.017),P(u+.004,lo,.017),P(u+.004,hi,.055),P(u-.004,hi,.055),bed);
    }
  }
  for(const u of [l,r]){
    const a=edge(u,0,-.051),b=edge(u,1,-.051);
    boxSection(a,b,.202,.146,cream);
    boxSection(edge(u,0,-.145),edge(u,1,-.145),.056,.187,ceramic);
  }
  const a=edge(l,1,-.102),b=edge(r,1,-.102);
  boxSection(a,b,.2,.144,cream);
  rod(edge(l,1,.016),edge(r,1,.016),.081,copper,9);
}
function cover(){
  const H=(t,d)=>high+(eave-high)*t+d;
  const W=(y,t,d)=>v(ridge-(ridge+.255)*t,y,H(t,d));
  const E=(x,y,t,d)=>v(ridge+(x-ridge)*t,y,H(t,d));
  const valley=(x,y,t,d)=>E(x,axis+(y-axis)*t,t,d);
  const lower=1.372,outer=7.923;
  pitch(W,()=>-.241,()=>10.571);
  for(const [i,x,y] of [[-1,6.102,lower],[1,5.396,outer]]){
    const border=t=>axis+(y-axis)*t,side=t=>ridge+(x-ridge)*t;
    const p=(u,t,d)=>E(x,u,t,d),q=(u,t,d)=>v(u,border(t),H(t,d));
    pitch(p,i<0?()=>-.241:border,i<0?border:()=>10.571);
    pitch(q,side,()=>6.226);
    pitch(q,()=>7.071,()=>8.165);
    // A glazed slot straddles the east ridge. Both leaves are transparent
    // from inside, with a timber curb, folded caps and a real opening.
    const a=6.224,b=7.072;
    for(const u of [a,b]){
      boxSection(q(u,0,.042),q(u,1,.042),.19,.08,lead);
      boxSection(q(u,0,.148),q(u,1,.148),.028,.112,zinc);
    }
    for(let j=0;j<5;j++){
      const t=j/5,h=(j+1)/5;
      tilted(q(a,t,.126),q(b,t,.126),q(b,h,.126),q(a,h,.126),pane);
      boxSection(q(a,h,.131),q(b,h,.131),.052,.038,lead);
    }
    boxSection(q(a,1,-.05),q(b,1,-.05),.234,.131,cream);
    rod(q(a,1,.026),q(b,1,.026),.083,copper,10);
    const A=valley(x,y,0,.084),B0=valley(x,y,1,.084);
    boxSection(A,B0,.036,.287,copper);
    boxSection(A,B0,.044,.046,zinc);
  }
  for(const [p,q,n] of [[v(ridge,-.313,high),v(ridge,10.641,high),27],
    [v(ridge,axis,high),v(6.216,axis,high),9],[v(7.092,axis,high),v(8.234,axis,high),3]]){
    const step=q.sub(p).scale(1/n);
    for(let k=0;k<n;k++){
      const a=p.add(step.scale(k)),b=a.add(step.scale(1.039));
      rod(a,b,.106,lip,10,.073);
      rod(a,a.add(step.scale(.072)),.115,bed,10,.109);
    }
  }
  boxSection(v(6.186,axis,high+.128),v(7.128,axis,high+.128),.084,.127,lead);
  for(const y of [2.431,8.677]){
    B(3.032,y-.221,4.636,3.412,y+.221,4.979,copper);
    rod(v(3.211,y,4.869),v(3.211,y,5.279),.089,lead,10);
    rod(v(3.211,y,5.258),v(3.211,y,5.343),.156,zinc,10,.043);
  }
  // Eave closures span the overhang. The west roof wraps both ends;
  // the overhang itself is boxed white wood in the southeast photograph.
  for(const [a,b] of [[[-.258,0],[0,10.32]],[[5.118,7.668],[5.398,10.552]],[[5.842,-.16],[6.104,1.639]],
    [[5.176,7.663],[8.067,7.921]],[[5.876,1.374],[8.057,1.657]]]){
    B(...a,3.022,...b,3.175,cream);
  }
}
function seat(fine){
  B(-.239,-.251,.411,.241,.214,.506,felt);
  B(-.24,.186,.468,.241,.253,.912,iron);
  if(!fine)return;
  B(-.22,.191,.585,.22,.266,.897,lead);
  for(const s of sides)for(const t of sides){
    rod(v(.206*s,.201*t,.01),v(.181*s,.181*t,.448),.015,zinc,7);
    rod(v(.206*s,.201*t,.003),v(.206*s,.201*t,.036),.023,iron,6);
  }
}
function room(){
  // The school shows a raked white ceiling, dark ties, buff brick with
  // red skirting, and a projector screen across the end wall.
  for(const y of [1.733,4.641,7.824]){
    const tie=v(ridge,y,4.925);
    for(const x of [.221,y===1.733?5.79:5.009]){
      const b=v(x,y,3.138);
      boxSection(b,tie,.123,.134,iron);
      boxSection(v(x,y,2.789),b,.142,.179,lead);
    }
    boxSection(v(.151,y,3.234),v(y===1.733?5.812:5.042,y,3.234),.122,.134,iron);
    rod(v(ridge,y,3.239),tie,.028,iron,7);
    for(const x of [1.666,3.589]){
      rod(v(x,y,3.818),v(x,y,2.91),.008,zinc,5);
      B(x-.049,y-.521,2.883,x+.053,y+.525,2.949,paper);
      B(x-.041,y-.503,2.874,x+.046,y+.509,2.891,bulb);
    }
    emitter(v(2.761,y,2.799),3.981,23,0xffebc6);
  }
  B(1.745,1.879,1.052,3.673,8.612,1.146,birch);
  B(1.734,1.862,1.122,3.68,8.621,1.153,shell);
  for(const y of [2.273,4.653,7.966]){
    B(1.901,y-.05,.328,3.512,y+.045,1.093,lead);
    B(2.513,y+.227,1.149,2.941,y+.391,1.163,zinc);
  }
  for(const t of sides)for(let k=0;k<8;k++){
    const p=v(2.702+t*1.286,2.374+.809*k,.331);
    const c=transit.c,s=transit.s;
    fit(seat,v(transit.x+c*p.x+s*p.y,transit.y-s*p.x+c*p.y,p.z),-Math.atan2(s,c)-t*Math.PI/2,1,1,24);
  }
  B(.383,2.023,.331,.795,8.174,1.096,birch);
  for(let i=0;i<8;i++){
    const y=2.037+.764*i;
    B(.761,y,.373,.819,y+.749,1.048,teak);
    B(.812,y+.274,.934,.845,y+.459,.956,brass);
  }
  B(.371,2.018,1.091,.83,8.202,1.129,paper);
  B(.321,3.983,1.679,.387,6.281,3.132,char);
  B(.383,4.046,1.751,.404,6.216,3.055,shell);
  rod(v(.385,3.911,3.154),v(.385,6.341,3.154),.078,lead,10);
}
function approach(){
  // The old escape stair is absent from post-restoration imagery. A
  // pale flat roof now runs out from the notch towards the stone office.
  const link=[[5.863,-.342],[5.863,1.577],[11.76,1.577],[11.133,-.342]];
  plate(link,2.972,tar);
  plate(link,2.762,paper,true);
  faces(link,f=>{
    f.ledge(-.006,f.width+.006,2.751,3.018,-.106,.011,cream);
    f.ledge(-.013,f.width+.013,3.006,3.042,-.126,.022,zinc);
    f.ledge(.018,f.width-.018,2.712,2.76,-.132,.007,lead);
  });
  for(const x of [6.532,8.875,10.894]){
    B(x-.101,.719,2.706,x+.104,.917,2.769,lead);
    B(x-.073,.746,2.689,x+.079,.889,2.714,bulb);
  }
  for(const x of [7.791,10.122])for(const y of [-.192,1.441]){
    B(x-.051,y-.051,.154,x+.051,y+.051,2.759,iron);
    B(x-.105,y-.108,.125,x+.107,y+.109,.247,zinc);
  }
  const pave=[[5.86,-1.332],[5.86,.021],[5.86,1.635],[7.935,1.635],[7.935,7.711],
    [9.908,7.711],[12.042,1.468],[10.987,-1.45]];
  // Narrow run of stone flags in the lane, with the threshold sitting
  // on the same datum as the west return of the old meteorological office.
  plate(pave,.181,concrete);
  B(-.852,-1.576,.11,5.865,.026,.167,concrete);
  for(let i=0;i<12;i++){
    const x=-.769+i*.571;
    B(x,-1.554,.165,x+.01,0,.169,trim);
  }
  for(const y of [-1.024,-.525])B(-.839,y,.166,5.849,y+.011,.169,trim);
  B(-.704,-.512,.167,.863,.082,.254,trim);
  B(-.643,-.452,.252,.789,.019,.263,felt);
  for(let i=0;i<6;i++){
    const y=-1.274+i*.488;
    B(5.894,y,.179,10.812,y+.009,.184,trim);
  }
  for(let j=0;j<9;j++){
    const x=6.283+j*.498;
    B(x,-1.281,.179,x+.009,1.673,.184,trim);
  }
  B(7.92,1.571,.13,8.28,7.716,.179,sill);
  for(let j=0;j<16;j++){
    const y=1.803+j*.376;
    B(7.975,y,.175,8.171,y+.013,.188,lead);
  }
}
export function transitHouse(){
  place(v(transit.x,transit.y),v(transit.c,-transit.s),()=>{
    group('旧子午仪室焦砖山墙和圆拱窗 · Transit House clinker gables and round-headed sashes');
    walls();
    group('旧子午仪室交叉瓦顶与天窗 · Meridian roof, skylight and valleys');
    cover();
    group('子午仪室室内与入口雨棚 · Transit House interior and south passage');
    room();approach();
  });
}
