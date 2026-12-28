// The private access drive south of UTS, and the rear service strip
// bounded on the south by the ten even-numbered Washington addresses.
// O127479396 appears in 2009, 2015 and 2024 but not in the city's
// building solids. Its roof axis is retained, including its small skew.
import { B, V, M, X, Y, Z, face, quad, line, group, turn, place, red } from '../../robarts/sussex-detail.js';
import { iron, zinc, brass, downlight, intake } from '../../robarts/huron-detail.js';
import { directions, drip, pipe, tar } from './fabric.js';
import { drive, woodFence, catchBasin } from './washington-lane.js';
import { northShed, northFence, northAprons } from '../../../../../simulation/campus/quad-west.js';

const ash=new M(0xa19c92,0.0214), concrete=new M(0xb6b0a6,0.0214);
const block=new M(0x928573,0.0216), slab=new M(0x9f907c,0.0216);
const roof=new M(0x4b4744,0.0214), lap=new M(0x625c56,0.0214);
const timber=new M(0x716353,0.0218), pine=new M(0x867760,0.0218);
const window=new M(0x89a1ab,-7), shadow=new M(0x2d2825,0.171);
const enamel=new M(0xb0aba0,0.26), strip=new M(0x746e63,0.293), hood=new M(0x97948b,0.321);
const opening=2.327;

// Four recessed panel assemblies below the lintel. Door division and
// the service grilles are estimated from the width between the returns.
// Jambs, rails and seals remain legible when viewed from the drive.
function shutters(a,b) {
  const x=(a+b)*0.5;
  B(a,-0.011,0.172,a+0.058,0.199,opening,zinc);
  B(b-0.057,-0.018,0.173,b,0.211,opening,zinc);
  B(a,0.045,opening-0.071,b,0.17,opening+0.009,strip);
  B(a+0.041,0.131,0.161,b-0.041,0.202,opening-0.03,shadow);
  B(a+0.057,0.071,0.162,b-0.057,0.145,0.238,iron);
  for(let i=0;i<5;i++) {
    const z=0.221+i*0.406;
    B(a+0.064,0.073,z,b-0.064,0.141,z+0.397,enamel);
    for(let j=0;j<4;j++) {
      const u=a+0.114+(b-a-0.184)*j/4,v=a+0.074+(b-a-0.184)*(j+1)/4;
      B(u,0.062,z+0.064,v,0.079,z+0.319,ash);
      B(u-0.019,0.05,z+0.054,v+0.015,0.083,z+0.089,enamel);
      B(u-0.019,0.046,z+0.311,v+0.013,0.078,z+0.335,enamel);
      for(const l of [u,v]) B(l-0.012,0.051,z+0.068,l+0.012,0.082,z+0.323,enamel);
    }
  }
  B(x-0.137,0.042,1.025,x+0.137,0.074,1.08,strip);
  B(x-0.027,0.037,1.092,x+0.031,0.057,1.151,iron);
  line(x,0.039,1.121,x,0.022,1.121,0.014,brass,6);
  B(x-0.084,0.011,1.037,x+0.083,0.053,1.062,zinc);
  B(a+0.037,-0.382,0.119,b-0.037,0.138,0.164,concrete);
}
function mainFace(w) {
  let u=0;
  for(const [a,b] of [[0.331,2.921],[3.121,5.721],[5.993,8.589],[8.805,11.407]]) {
    B(u,0,0.161,a,0.292,opening,block);
    for(let z=0.321;z<opening;z+=0.217)drip(u,a,0,z,0.011,0.009,slab);
    shutters(a,b);
    u=b;
  }
  B(u,0,0.166,w,0.291,opening,block);
  B(0,0,opening,w,0.32,2.64,block);
  B(0,-0.036,opening-0.029,w,0.117,opening+0.117,ash);
  B(0,0.013,2.611,w,0.297,2.835,timber);
  for(let x=0.08;x<w;x+=0.571)B(x-0.033,-0.161,2.633,x+0.033,0.069,2.77,pine);
  B(-0.142,-0.218,2.714,w+0.146,-0.113,2.849,strip);
  B(-0.147,-0.26,2.798,w+0.148,-0.094,2.866,hood);
  for(const x of [3.021,8.708]) {
    B(x-0.086,-0.114,2.449,x+0.086,0.012,2.649,zinc);
    B(x-0.179,-0.286,2.613,x+0.179,-0.051,2.663,strip);
    downlight(x,-0.173,2.602,1.846,1.499);
  }
}
function shortEnd(d,reverse) {
  const t=reverse?2.677:2.816,end=reverse?2.816:2.677;
  B(0,0,0.057,d,0.207,0.358,ash);
  B(0,0,0.332,d,0.195,2.497,block);
  quad(new V(0,0,2.492),new V(d,0,2.492),new V(d,0,end),new V(0,0,t),slab);
  for(let z=0.576;z<2.469;z+=0.218)drip(0,d,0,z,0.011,0.013,slab);
  for(let i=0;i<9;i++)for(let x=(i%2?0.211:0.489);x<d;x+=0.533)
    face(new V(x-0.006,-0.014,0.369+i*0.218),X.scale(0.012),Z.scale(0.213),slab);
  intake(reverse?1.217:2.823,-0.009,2.087,0.822,0.427,strip);
  line(-0.157,-0.143,t-0.017,d+0.154,-0.143,end-0.023,0.079,strip,4);
  line(-0.163,-0.139,t+0.043,d+0.169,-0.139,end+0.041,0.034,hood,5);
}
function gardenFace(w) {
  B(0,0,0.064,w,0.202,0.408,ash);
  B(0,0,0.397,w,0.181,2.672,timber);
  for(let x=0.105;x<w;x+=0.189)
    B(x-0.016,-0.021,0.403,x+0.016,0.042,2.608,pine);
  for(const x of [0.151,3.751,7.843,11.581]) B(x-0.061,-0.055,0.284,x+0.063,0.078,2.665,timber);
  for(const x of [1.837,8.733]) {
    B(x-0.577,-0.071,1.834,x+0.579,0.026,2.354,shadow);
    face(new V(x-0.526,-0.097,1.871),X.scale(1.048),Z.scale(0.432),window);
    for(const u of [x-0.557,x,x+0.556])B(u-0.029,-0.137,1.855,u+0.024,-0.066,2.341,strip);
    B(x-0.592,-0.164,1.814,x+0.596,-0.053,1.873,hood);
    B(x-0.59,-0.151,2.296,x+0.59,-0.061,2.361,hood);
  }
  B(-0.142,-0.184,2.487,w+0.155,0.03,2.671,timber);
  B(-0.182,-0.217,2.602,w+0.166,-0.009,2.733,strip);
  line(0,-0.241,2.556,w,-0.241,2.585,0.063,hood,7);
  pipe(0.239,-0.074,0.248,2.583,strip);
  pipe(11.519,-0.066,0.265,2.631,strip);
}
function capping(w,d) {
  const a=new V(-0.158,-0.202,2.863),u=X.scale(w+0.326),v=new V(0,d+0.408,-0.146);
  face(a,u,v,roof);
  face(a.sub(Z.scale(0.047)),v,u,timber);
  for(let j=1;j<=12;j++) {
    const q=a.add(u.scale(j/13)).add(Z.scale(0.008));
    face(q,X.scale(0.018),v,lap);
  }
  for(const x of [0.398,w-0.292,7.884]) {
    const q=new V(x,-0.213,2.882);
    face(q,X.scale(x===7.884?0.117:0.083),v,tar);
  }
  // Stub of the vent that casts a shadow just north of the front edge.
  const x=6.737,y=0.178;
  B(x-0.191,y-0.173,2.835,x+0.203,y+0.176,2.923,strip);
  line(x,y,2.889,x,y,3.867,0.089,hood,7);
  line(x,y,3.808,x,y,3.875,0.138,zinc,7);
  line(x,y,3.871,x,y,3.94,0.148,hood,7,0.057);
}

function shed() {
  const f=northShed,w=f.width,d=f.depth;
  place(new V(f.x,f.y),new V(f.c,f.s),()=>{
    B(0,0,0.043,w,d,0.16,ash);
    B(0.166,0.304,0.154,w-0.173,d-0.171,2.574,shadow);
    mainFace(w);
    turn(0,d,3,()=>shortEnd(d,true));
    turn(w,0,1,()=>shortEnd(d,false));
    turn(w,d,2,()=>gardenFace(w));
    capping(w,d);
  });
}
export function washingtonNorth() {
  group('华盛顿大道北院巷屋 · Washington Ave north lane outbuilding');
  shed();
  group('华盛顿大道北院与学校车道 · Washington Ave back gardens and school drive');
  for(const p of northAprons)drive(...p);
  for(const p of northFence)woodFence(...p);
  for(const [x,y] of [[197.43,534.342],[225.165,534.488],[238.591,532.291]])catchBasin(x,y);
}
