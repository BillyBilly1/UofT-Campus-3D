// Small rear gardens of the Second Empire row and the east return.
import { B,V,M,group,turn,line,stroke } from '../../robarts/sussex-detail.js';
import { guard,iron,zinc,ivory,soil } from '../../robarts/huron-detail.js';
import { southParked } from '../../assets.js';
import { drive,woodFence,catchBasin } from './washington-lane.js';
import { directions } from './fabric.js';
import { sussexOldFences,sussexGrass,sussexOldDrives,sussexOldParked,sussexOldTrees } from '../../../../../simulation/campus/quad-west.js';

const lawns=new M(0x677747,0.0217),mulch=new M(0x584337,0.0216);
const gate=new M(0x857a69,0.0218),rust=new M(0x7b5944,0.0218);
const stone=new M(0x70665e,0.0214),bin=new M(0xba8b35,0.167),lid=new M(0xe0b643,0.193);
const blue=new M(0x94bcbc,0.26),canvas=new M(0xede1c9,0.251),orange=new M(0xb6734d,0.171);

// Pale pickets with open joints beneath a horizontal gravel board.
// Leave the gate clear on either side of the party fence.
function pickets(a,y,b,h){
  const n=Math.ceil((b-a)/0.164);
  for(const x of [a,b])B(x-0.06,y-0.054,0.127,x+0.061,y+0.055,h+0.145,gate);
  for(const z of [0.437,1.466])B(a,y+0.022,z,b,y+0.084,z+0.091,rust);
  for(let i=0;i<n;i++) {
    const x=a+(b-a)*(i+0.5)/n;
    B(x-0.057,y-0.018,0.218,x+0.055,y+0.032,h,gate);
    for(const z of [0.49,1.511])B(x-0.007,y-0.024,z,x+0.008,y-0.013,z+0.016,iron);
  }
}
function lattice(x,a,b,h){
  turn(x,a,1,()=>{
    const n=Math.floor((b-a)/0.181);
    B(0,-0.059,h+0.274,b-a,0.068,h+0.333,rust);
    for(let j=0;j<n;j++) {
      const p=j*(b-a)/n,q=(j+1)*(b-a)/n;
      stroke(p,-0.026,h+0.03,q,h+0.301,0.026,gate,0.024);
      stroke(p,0.012,h+0.297,q,h+0.027,0.022,gate,0.028);
    }
  });
}
function patio(){
  // Two pale circular objects and a short orange one in the summer
  // image at 31, shown as a table and two low garden seats.
  for(const [x,y,z,r,m] of [[251.923,353.662,0.808,0.441,blue],[253.178,353.608,0.549,0.346,canvas],[251.894,352.612,0.502,0.294,orange]]){
    line(x,y,z-0.058,x,y,z,r,m,16);
    line(x,y,z-0.087,x,y,z-0.048,r-0.047,zinc,12);
    for(const k of directions)for(const q of directions)
      line(x+k*r*0.509,y+q*r*0.521,0.105,x+k*r*0.355,y+q*r*0.351,z-0.064,0.019,zinc,5);
  }
}
function eastLane(){
  turn(265.693,377.907,1,()=>guard(0,2.693,0,0.11,0.819,iron,0.126));
  // The yellow cylindrical bin remains beside the sealed door in both
  // 2024 and 2025. The large black skip in the winter view has gone.
  const x=265.389,y=358.716;
  line(x,y,0.151,x,y,0.711,0.214,bin,12,0.246);
  line(x,y,0.697,x,y,0.77,0.267,lid,12);
  line(x,y,0.764,x,y,0.809,0.222,lid,12,0.168);
  for(const k of directions)B(x+k*0.214-0.061,y-0.068,0.567,x+k*0.214+0.058,y+0.062,0.653,bin);
  B(259.347,354.337,0.121,262.515,356.431,0.181,stone);
  catchBasin(267.436,378.434);
  catchBasin(269.734,358.762);
  for(const x of [265.873,271.091])for(const [a,b] of [[359.391,362.848],[364.137,369.751],[371.149,374.601]])
    B(x-0.044,a,0.126,x+0.057,b,0.197,stone);
}
export function sussexCourts(){
  group('苏塞克斯大街南排院落与东巷 · Sussex Avenue south gardens and east lane');
  for(const [a,b,c,d] of sussexGrass)B(a,b,0.081,c,d,0.174,lawns);
  // Planting at 33 against the lattice and under the two apple trees,
  // a circular cover and a short riprap bed visible in both HPS views.
  for(const [x,y,r] of [[244.372,376.174,1.072],[245.986,376.167,0.813],
    [237.828,377.813,0.723],[238.248,376.189,0.994],[241.092,377.528,0.68],
    [233.542,376.772,0.68],[232.831,375.973,0.817]])
    line(x,y,0.107,x,y,0.178,r,mulch,14);
  const u=246.061,v=378.135;
  line(u,v,0.112,u,v,0.197,0.361,iron,18);
  line(u,v,0.19,u,v,0.205,0.317,zinc,18);
  for(let i=-3;i<=3;++i){
    const d=0.079*i,a=Math.sqrt(0.285**2-d**2);
    B(u-a,v+d-0.016,0.203,u+a,v+d+0.016,0.212,iron);
  }
  for(const p of sussexOldDrives)drive(...p);
  for(const [a,b,c,d,h] of sussexOldFences) {
    if(b===d&&b>348)pickets(a,b,c,h);
    else woodFence(a,b,c,d,h);
    if(a===c&&a>257)lattice(a,b,d,h);
  }
  for(const [x,y,theta,paint] of sussexOldParked)southParked(new V(x,y,0.171),theta,paint);
  for(const [x,y,,,,,bed] of sussexOldTrees){
    if(bed)B(x-bed[0],y-bed[1],.083,x+bed[0],y+bed[2],.183,soil);
    else line(x,y,0.083,x,y,0.183,0.522,soil,16);
  }
  woodFence(212.983,377.541,212.983,380.742,1.159);
  woodFence(212.983,380.742,209.918,380.742,1.159);
  woodFence(199.817,377.524,199.817,381.492,1.09);
  woodFence(199.817,381.492,204.181,381.492,1.09);
  catchBasin(215.146,366.825);
  patio();
  eastLane();
}
