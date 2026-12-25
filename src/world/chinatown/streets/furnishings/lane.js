// #164 at 164.4–166.1 s. The eye moves east along Dundas past the
// entrance to the lane. The poster, paint and delivery scooter are
// directly visible. Details deeper in the lane are inferred.
import { M, block, group } from '../../../../engine/geometry/context.js';
import { RandomStream, V } from '../../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../../simulation/chinatown/coordinates.js';
import { B, quad, face, pole, rod } from '../../core/geometry.js';
import { Panel } from '../../buildings/china-signs.js';
import { lamp, litSection } from './lighting.js';
import { parkedScooter } from './scooter.js';

const steel=new M(0x79766c,.39), zinc=new M(0x938e80,.47);
const iron=new M(0x403d37,.349);
const brick=new M(0x867255,.0215);
const red=new M(0x8c1824,.216);
const ink=new M(0x19181a,.17);
const paper=new M(0xd8c9aa,.176);
const pi=Math.PI;

// Ceramic plates, cutlery and different arrangements of food, painted
// as layered contours. The source picture is not sampled as a texture.
function dish(p,x,y,k) {
  const colour=[0x815138,0x57372d,0xf0dfcc,0x7f3522,0x9b3d2b,0x65241c];
  const rad=[.139,.126,.152,.138,.145,.126][k];
  const circle=(u,v,r,q,shade,d,n=12)=>
    p.disc(x+rad*u,y+.715*rad*v,2*rad*r,1.43*rad*q,new M(shade,.166),d,n);
  circle(.12,-.089,1.012,1.012,0x938374,.006,20);
  circle(0,0,1,1,0xece8dc,.008,24);
  circle(0,0,.89,.89,0xbfb7ac,.01,21);
  circle(0,0,.863,.863,0xf1e6cc,.011,21);
  circle(0,0,.792,.792,colour[k],.012,21);
  const rand=new RandomStream(1867+k);
  const meat=[0xf1d1ab,0x43291e,0xb65534,0xd65022,0xb63626,0x9c2818][k];
  // Crescent-shaped slices and finely cut green leaves.
  const cut=(cx,cy,angle,l,w,d,tint)=>{
    const pt=(a,b)=>p.pt(x+rad*(cx+a*Math.cos(angle)-b*Math.sin(angle)),
      y+.715*rad*(cy+a*Math.sin(angle)+b*Math.cos(angle)),d);
    quad(pt(-l,-w*.331),pt(l*.741,-w),pt(l,w*.365),pt(-l*.657,w),new M(tint,.16));
  };
  for(let i=0;i<(k===4?25:16);i++){
    const a=k===4?i*2*pi/25:i*2.4;
    const r=k===4?.494:.681*Math.sqrt(rand.fraction());
    const u=r*Math.cos(a),v=r*Math.sin(a);
    const length=k===4?.279:.119+rand.fraction()*.113;
    const direction=k===4?a:a-.574*rand.fraction();
    const d=.014+i*.00038;
    cut(u,v,direction,length,.124,d,k===2&&i%4===0?0x593322:meat);
    cut(u+.019,v+.034,direction,.078,.027,d+.00018,i%2?0xd4a175:0xe29e65);
  }
  for(let i=0;i<13;i++){
    const a=i*2.39+.13*k,t=.471*rand.fraction()+Math.abs(k-1)*.028;
    cut(Math.cos(a)*t,Math.sin(a)*t,a,.127,.054,.024+i*.00044,
      [0x36582c,0x778641,0x254d24,0x8c4f2a,0x7e884f][i%5]);
  }
  if(k%2===0)for(let j=0;j<4;j++)circle(-.37+j*.112,.35,.057,.064,
    j===0?0x712d1e:0xbf3828,.031+j*.0004,7);
}

function poster() {
  const l=-1.571,r=1.583;
  B(l-.022,-.038,1.872,r+.022,.009,6.414,iron);
  B(l,-.051,1.9,r,-.038,6.391,red);
  const p=new Panel(new V(0,-.057,4.145),X.scale(r-l),Z.scale(4.48));
  p.slab(.5,.546,.88,.692,paper);
  for(let i=0;i<3;i++)for(let j=0;j<2;j++){
    const x=.297+.41*j+.045*Math.sin(i*4+j);
    const y=.301+.242*i+.014*Math.cos(i*3+j);
    dish(p,x,y,2*i+j);
  }
  p.disc(.508,.434,.086,.063,new M(0x882a1d),.018);
  p.disc(.42,.447,.053,.041,iron,.019);
  const gold=new M(0xd5ab68,.19);
  p.print('满 庭 芳 鲜 烧 腊 粉 面',.5,.947,.784,.047,gold,.012,.009);
  p.print('HOUSE OF GOURMET B.B.Q. NOODLE RESTAURANT',.5,.093,.839,.023,gold,.012,.007);
  // Fine lines in the street view are too soft to read. Suggest the
  // print density without publishing an address or phone number.
  for(let i=0;i<3;i++)for(let j=0;j<17;j++){
    if(i===1||(j+5*i)%7===0)continue;
    p.slab(.175+j*.041,.046+.049*i,.029,.006,gold,.004,.009);
  }
  for(const a of [.043,.956])for(const b of [.032,.966]){
    p.slab(a,b,.057,.005,gold,.004,.009);
    p.slab(a,b,.007,.043,gold,.004,.009);
    rod(p.pt(a,b,.005),p.pt(a,b,.02),.014,zinc,6);
  }
}

// Abstract broad strokes with a dark outline and a cool offset shadow.
// Never sample a frame or store a hidden image texture.
function spray() {
  const seed=new RandomStream(164415);
  const tones=[0x426e38,0x497336,0x4b763b,0x48733b,0x537b3a];
  for(let j=0;j<16;j++) {
    const h=.196+j*.111;
    for(let i=0;i<8;i++) {
      const a=-2.083+(j%2)*.251+i*.528;
      const l=Math.max(a,-1.775),r=Math.min(a+.522,1.662);
      if(r>l)face(new V(l,-.012,h),X.scale(r-l),Z.scale(.106),new M(tones[seed.sample()%5],.0215));
    }
  }
  const base=new Panel(new V(0,-.035,.932),X.scale(3.239),Z.scale(1.404));
  const silver=new M(0x9a9a93,.0219), shadow=new M(0x565465,.0219);
  // Offset duplicate contours, shaded corners and broken glints identify
  // a painted surface rather than a row of bolted-on 3D letters.
  for(let j=0;j<7;j++) {
    const x=.079+j*.13, y=.497+.076*Math.cos(j*1.74);
    const variation=.185+.047*Math.sin(j*1.28);
    const swept=(s,t,f)=>{
      const a=t*2*pi;
      const r=variation*(1+.253*Math.sin(3*a+j)+.12*Math.cos(5*a));
      const u=f*r*Math.cos(a);
      return [x+.392*u+.044*Math.sin(3*a)+.023*s,y+1.53*f*r*Math.sin(a)-s*.185];
    };
    for(const [offset,scale,col,d] of [[1,1.122,ink,.012],[1,.959,shadow,.014],
      [0,1.14,ink,.021],[0,.94,silver,.024]]){
      const center=base.pt(x+.023*offset,y-.185*offset,d);
      for(let k=0;k<28;k++){
        const pt=i=>base.pt(...swept(offset,i/28,scale),d);
        quad(center,pt(k),pt(k+1),center,col);
      }
    }
    base.disc(x+.009,y+.031,.031,.224,ink,.027,7);
    base.disc(x-.026,y+.151,.052,.036,paper,.028,7);
  }
  for(let i=0;i<68;i++){
    const u=seed.fraction(),v=seed.fraction();
    base.disc(u,v,.003+seed.fraction()*.011,.008+seed.fraction()*.021,i%2?paper:ink,.031,5);
    if (i%9===1)base.slab(u,.349,.003,.277,ink,.004,.026);
  }
}

// The neighbouring painted area suggests hills and a pagoda. Model
// an original muted landscape fading out into exposed brick at the top.
function landscape() {
  const random=new RandomStream(21771);
  const low=-10.324;
  const ridge=new M(0x616365,.0215),blue=new M(0x797e85,.0215);
  const at=(x,d,z)=>new V(x,-d,z);
  for(let i=0;i<37;i++){
    const x=low+i*.23;
    const h=3.922+.339*Math.sin(i*.183)+random.fraction()*.397;
    face(at(x,.019,.168),X.scale(.231),Z.scale(h),blue);
    const peak=h*.699+.456*Math.sin(i*.71);
    quad(at(x,.023,.214),at(x+.23,.023,.214),at(x+.23,.023,peak+.241),at(x,.023,peak),ridge);
    const f=x+.054;
    const leaf=new M(i%3?0x3d4746:0x4b4c43,.0215);
    const z=.521+random.fraction()*1.337;
    const point=at(f,.036,z);
    quad(at(f-.268,.036,.191),at(f+.23,.036,.191),point,point,leaf);
    for(let j=0;j<10;j++){
      const z1=.303+random.fraction()*h;
      face(at(x,.072,z1),X.scale(.013+random.fraction()*.205),Z.scale(.036),j%2?brick:ridge);
    }
  }
  for(const x of [-7.964,-5.863,-3.288]){
    const h=1.721+.21*Math.abs(x%3);
    for(let j=0;j<4;j++) {
      const z=h+j*.411,w=.672-.103*j,d=.046+.005*j;
      face(at(x-w*.784,d,z-.321),X.scale(w*1.568),Z.scale(.372),new M(0x735449,.0215));
      for(let k=-1;k<=1;k++)face(at(x+.373*k*w-.036,d+.001,z-.219),X.scale(.072),Z.scale(.17),iron);
      for(let s of [-1,1]) {
        const l=s<0?-w:0,r=s<0?0:w;
        quad(at(x+l,d+.002,z+.046),at(x+r,d+.002,z+.046),
          at(x+r,d+.002,z+(s>0?.211:.348)),at(x+l,d+.002,z+(s<0?.211:.348)),ink);
      }
    }
    face(at(x-.036,.069,h+1.536),X.scale(.072),Z.scale(.311),ink);
  }
}

function downPipe(x,h,diameter) {
  const p=(y,z)=>new V(x,y,z);
  const r=diameter*.5;
  const metal=new M(0x625c53,.346);
  pole(x,-.137,.501,h-.031,r,metal,9);
  rod(p(-.137,.521),p(-.286,.319),r,metal,9);
  rod(p(-.286,.322),p(-.339,.265),r+.009,steel,9);
  rod(p(-.339,.265),p(-.341,.263),r-.012,ink,9);
  rod(p(-.137,h-.04),p(.019,h+.051),r,metal,9);
  for(let z=.586;z<h;z+=1.633){
    pole(x,-.137,z,z+.037,r+.013,zinc,9);
    B(x-.029,-.131,z-.007,x+.029,.012,z+.048,iron);
  }
}

function conduit(a,b,z) {
  for(let j=0;j<2;j++){
    const h=z+j*.077;
    rod(new V(a,-.058,h),new V(b,-.058,h),.023,j?iron:steel,6);
  }
  for(let x=a+.21;x<b;x+=1.295) {
    B(x,-.088,z-.041,x+.024,.01,z+.117,zinc);
    rod(new V(x+.012,-.085,z+.031),new V(x+.012,-.091,z+.031),.009,iron,5);
  }
}

function service(x,phase) {
  const metal=phase?steel:iron;
  B(x-.246,-.121,.837,x+.244,.017,1.643,metal);
  B(x-.223,-.128,.893,x+.22,-.118,1.624,zinc);
  for(const u of [-.122,.119]) {
    pole(x+u,-.071,.133,.872,.037,steel,7);
    pole(x+u,-.071,1.619,2.944,.029,iron,7);
    for(const z of [.301,.765,1.881,2.664])
      B(x+u-.061,-.128,z,x+u+.061,.006,z+.048,steel);
    const pt=d=>new V(x+u,d,1.23);
    rod(pt(-.122),pt(-.185),.109,iron,10);
    rod(pt(-.18),pt(-.215),.087,new M(0xb5b9b4,.78),10,.064);
    B(x+u-.037,-.217,1.208,x+u+.037,-.214,1.251,ink);
  }
  for (let j=0;j<4;j++)
    B(x-.179,-.132,1.458+.029*j,x-.047,-.128,1.473+.029*j,iron);
  B(x+.037,-.133,1.467,x+.174,-.128,1.534,new M(0xb89038,.32));
}

function wallLamp(x,z) {
  B(x-.221,-.214,z+.032,x+.221,.037,z+.179,iron);
  B(x-.207,-.219,z,x+.207,-.104,z+.06,new M(0xffd5a1,1.812));
  B(x-.229,-.254,z+.102,x+.229,-.019,z+.16,steel);
  lamp(x,-.279,z-.073,6.25,6.81,0xffdcaf,1);
}

function sideService() {
  // The open strip of the lane is 6.58 m wide. Attach to the side
  // façades, never generate a transverse wall behind the player.
  litSection(new V(64,6.62),new V(64,5.62),()=>{
    poster();
    spray();
    landscape();
    wallLamp(-10.926,3.164);
    for(const x of [-15.962,-10.687])downPipe(x,7.95,.123);
    conduit(-15.843,-10.425,2.904);
    service(-12.991,false);
    for(const x of [-14.89,-13.989]){
      B(x-.36,-.138,3.814,x+.36,-.028,4.124,iron);
      for(let j=0;j<5;j++){
        const z=3.823+.061*j;
        B(x-.342,-.159,z,x+.342,-.137,z+.035,steel);
      }
    }
    // Painted conduits on the upper wall and brackets casting real
    // shadows beyond the end of the picture.
    for(let x=-10.094;x< -1.944;x+=3.966) {
      pole(x,-.117,.218,7.91,.022,iron,6);
      for(let z=.424;z<7.88;z+=1.325)
        B(x-.036,-.146,z,x+.036,.018,z+.032,steel);
    }
  });
  litSection(new V(57.42,4.65),new V(57.42,5.65),()=>{
    for(const x of [.358,7.98,17.797])downPipe(x,15.722,.147);
    // Patched strips of parged brick break up the long return.
    const rand=new RandomStream(57142);
    const repair=[0x927158,0x886548,0x946c50,0x866347,0x8a6b52];
    for(let j=0;j<23;j++){
      const z=.17+j*.124;
      const n=4+Math.round(7*rand.fraction()+9*Math.cos(j*.035));
      for(let i=0;i<n;i++) {
        const u=.529+i*.273+(j%2)*.136;
        face(new V(u,-.019,z),X.scale(.269),Z.scale(.12),new M(repair[rand.sample()%5],.0215));
      }
    }
    for(let u=.281;u<17.73;u+=.854)
      B(u,-.051,.124,u+.841,.032,.314,new M(0x6c5e51,.0214));
    conduit(.301,17.831,2.931);
    conduit(7.884,17.831,7.434);
    service(2.095,true);
    service(2.776,false);
    wallLamp(4.546,3.458);
    wallLamp(15.832,3.458);
    // Service hatch with metal frame and security bars. Opaque infill
    // keeps sealed façades legible from the opposite end of the lane.
    const a=10.312;
    B(a,-.092,.125,a+2.214,.018,3.006,iron);
    B(a+.081,-.106,.193,a+2.136,-.09,2.813,new M(0x546158,.0219));
    for(let j=1;j<=2;j++){
      const u=a-1.453+j*1.026;
      const x=u+1.021;
      B(x-.431,-.137,1.643,x+.433,-.091,2.595,steel);
      B(x-.394,-.139,1.687,x+.399,-.128,2.551,ink);
      for(let k=-2;k<=2;k++)pole(x+k*.138,-.171,1.688,2.551,.014,zinc,6);
      B(x-.391,-.126,.289,x+.394,-.109,1.268,iron);
      for(let k=0;k<3;k++){
        const z=.312+k*1.018;
        B(x+(j===1?-.496:.452),-.16,z,x+(j===1?-.457:.491),-.131,z+.125,zinc);
      }
    }
    B(a+1.094,-.189,.19,a+1.123,-.11,2.836,zinc);
  });
  // Low gas inlet at the corner. The original meter on the frontage at
  // x65.38 is a separate fitting and remains untouched.
  for (const x of [63.734,63.846]){
    pole(x,5.084,.119,.57,.029,steel,8);
    rod(new V(x,5.084,.56),new V(64.03,5.084,.56),.027,steel,8);
  }
  rod(new V(63.732,5.083,.528),new V(63.732,5.083,.562),.065,zinc,9);
  block(63.698,5.049,64,5.121);
  block(57.42,6.505,57.605,7.664);
  block(63.814,19.374,64,19.852);
}

export function dundasLane() {
  group('Dundas / painted lane, restaurant menu and attached services');
  sideService();
  group('Dundas / parked scooter and delivery box');
  parkedScooter();
}
