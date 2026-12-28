// 8, 6 Washington. U of T northwest plan p.173, viewed from Washington
// looking north. Tall paired lights, luminous central dormers and two
// very different kitchen roofs appear in the 2024 leaf-off orthophoto.
import { B, V, M, X, Y, Z, face, quad, line, group, turn, stroke, red, concrete } from '../../robarts/sussex-detail.js';
import { iron, zinc, brass, entry, sill, downlight, guard, intake } from '../../robarts/huron-detail.js';
import { houseWall as wall, directions, sash, cellar, meter, drip, pipe, segment, sheet, treads,
  sideGuard, oak, fir, ashlar, tar, vent, jack, hip } from './fabric.js';
import { cream, white, grey, slateB, sage, shade, umber, stone, rain, lintel, redBed, brickSide, hung,
  utility, bedroom, rearDoor, streetWall, serviceWall, frontDoor, numbered, gardenPaths } from './washington-parts.js';
import { crossRoof, stack } from './washington-roof.js';
import { westPorches, washingtonPaths } from '../../../../../simulation/campus/quad-west.js';

const apricot=red(0xb15b43), oxide=red(0x9b4e38), faded=red(0x95513b);
const head=new M(0xc9a880,0.0212), straw=new M(0xe2d1af,0.0218);
const olive=new M(0x515547,0.0218), fascia=new M(0x51524d,0.0218);
const gravel=new M(0x8c8580,0.0214), metal=new M(0xaaa5a1,0.335), lead=new M(0x787b79,0.315);
const eave=7.624, crest=10.738;

// The second floor has a pair of tall sash windows in the nearly flat
// brick plane. Below the porch light, their mullions align with the two
// lights behind the low spindle rail.
function paired(a,b,y,m,upper,lower,seed) {
  const lowerLights=lower.map(([x,w,d])=>hung(x,w,1.674,3.683,d,cream));
  const upperLights=upper.map(([x,w,d])=>hung(x,w,4.706,6.945,d,white));
  wall(a,b,0.061,eave,m,[...lowerLights,...upperLights],seed,y);
  for(const f of [...lowerLights,...upperLights]) {
    const x=f.x,r=f.r;
    const colour=f.low<3?straw:cream;
    B(x-r-0.092,y-0.109,f.low-0.123,x+r+0.092,y+0.032,f.low-0.048,head);
    for(const k of directions) {
      const u=x+k*(r-0.024);
      B(u-0.036,y+0.021,f.low,u+0.026,y+0.088,f.z,colour);
      B(u-0.048,y-0.067,f.low-0.191,u+0.048,y+0.024,f.low-0.111,redBed);
    }
    jack(x,y,f.z,r*2,brickSide,null,0.211);
    drip(x-r-0.11,x+r+0.107,y,f.z+0.206,0.046,0.041,m);
  }
  drip(a,b,y,eave-0.261,0.041,0.071,m);
  drip(a,b,y,eave-0.213,0.079,0.066,brickSide);
}
function facade(f) {
  streetWall(0,0.562,eave,oxide,[],820);
  segment(0.562,0,1.571,-0.653,w=>streetWall(0,w,eave,oxide,[
    hung(w/2,0.628,1.657,3.687,'reed'),hung(w/2,0.663,4.739,6.916,'curtain')],821));
  paired(1.571,3.969,-0.653,oxide,[[2.201,0.786,'parted'],[3.329,0.785,'slat']],
    [[2.211,0.767,'curtain'],[3.362,0.802,null]],822);
  segment(3.969,-0.653,4.848,0,w=>streetWall(0,w,eave,oxide,[
    hung(w/2,0.603,1.789,3.651,'slat'),hung(w/2,0.555,4.728,6.947,'slat')],824));
  const eight=frontDoor(5.62,1.134,f.top,olive,cream,false);
  const six=frontDoor(7.546,1.148,f.top,fir,white,false);
  streetWall(4.848,6.558,eave,oxide,[eight,hung(5.616,0.948,4.667,6.938,'curtain')],831);
  streetWall(6.558,8.29,eave,apricot,[six,hung(7.57,0.954,4.686,6.932,'parted')],633);
  numbered(eight,8,-1,1);
  numbered(six,6,1,1);
  // Tall doors in a narrow painted surround. The two sidelight bars
  // and the rail below the transom lie behind the deep outer casing.
  for(const [u,r] of [[5.62,0.414],[7.546,0.425]]) {
    for(const k of directions) {
      const x=u+k*r;
      B(x-0.022,0.041,f.top+0.819,x+0.022,0.118,f.top+2.111,straw);
      B(x-0.026,0.059,f.top+2.147,x+0.026,0.137,f.top+2.434,straw);
      B(u+0.592*k-0.046,-0.084,f.top+0.172,u+0.592*k+0.046,-0.041,f.top+2.462,cream);
    }
    B(u-0.522,0.063,f.top+0.804,u+0.522,0.133,f.top+0.889,cream);
    B(u-0.521,0.057,f.top+2.018,u+0.521,0.116,f.top+2.088,cream);
    B(u+0.261,0.013,f.top+1.015,u+0.304,0.048,f.top+1.202,brass);
  }
  B(6.489,-0.077,3.968,6.628,0.035,7.424,redBed);
  line(6.562,-0.088,4.361,6.562,-0.088,7.545,0.043,white,7);
  // The east light and angled return look down the narrow passage
  // between no. 6 and the unpaired corner of no. 4.
  segment(8.29,0,9.203,-0.631,w=>streetWall(0,w,eave,apricot,[
    hung(w/2,0.602,1.682,3.639,'reed'),hung(w/2,0.581,4.761,6.933,null)],634));
  paired(9.203,11.493,-0.631,apricot,[[9.813,0.769,null],[10.912,0.764,'parted']],
    [[9.788,0.784,'slat'],[10.915,0.785,'slat']],636);
  segment(11.493,-0.631,12.532,0,w=>streetWall(0,w,eave,apricot,[
    hung(w/2,0.671,1.699,3.631,'curtain'),hung(w/2,0.626,4.701,6.934,'slat')],638));
  streetWall(12.532,13.101,eave,apricot,[],639);
  for(const x of [0.164,12.899])pipe(x,0,0.251,eave-0.124,rain);
}

function covered(f) {
  const h=f.top,t=3.827;
  const x0=1.557,x1=11.622;
  B(x0,-2.862,0.055,x1,-0.674,h-0.162,redBed);
  B(x0,-2.831,h-0.172,4.743,-0.612,h-0.008,oak);
  B(8.366,-2.831,h-0.172,x1,-0.614,h-0.008,oak);
  B(4.715,f.front,0.086,8.389,0.041,h-0.145,brickSide);
  treads(f,cream,concrete);
  for(let y=-2.772;y<-0.678;y+=0.162) {
    for(const [a,b] of [[1.561,4.724],[8.375,11.614]])
      face(new V(a,y,h-0.003),X.scale(b-a),Y.scale(0.013),shade);
  }
  // The three white columns share square brick plinths and a projecting
  // stone cap. Only the two outer bays carry a low painted rail.
  for(const [x,r] of [[1.827,0.248],[6.547,0.18],[11.294,0.249]]) {
    const y=-2.597;
    B(x-r,y-r,h-0.026,x+r,y+r,h+0.624,oxide);
    B(x-r-0.036,y-r-0.035,h+0.613,x+r+0.036,y+r+0.041,h+0.731,sill);
    B(x-0.148,y-0.148,h+0.732,x+0.148,y+0.148,h+0.877,white);
    line(x,y,h+0.85,x,y,t-0.161,0.121,cream,9,0.096);
    for(const [z,b] of [[h+0.858,0.151],[t-0.217,0.134],[t-0.144,0.178]])
      line(x,y,z,x,y,z+0.077,b,cream,10);
    B(x-0.182,y-0.197,t-0.077,x+0.182,y+0.187,t,cream);
    B(x-0.214,y-0.206,t-0.042,x+0.214,y+0.206,t+0.063,straw);
  }
  for(const [a,b,c] of [[1.901,4.843,1.783],[8.251,11.294,11.29]]) {
    guard(a,b,-2.638,h,0.773,cream,0.134);
    B(a-0.04,-2.723,h+0.757,b+0.047,-2.571,h+0.835,straw);
    sideGuard(c,-2.627,-0.691,h,cream,0.789);
  }
  B(1.449,-2.876,t,11.658,-2.468,4.127,fascia);
  for (const [z,r] of [[3.847,0.043],[4.045,0.079],[4.124,0.113]]) drip(1.396,11.69,-2.867,z,r,0.063,olive);
  B(1.413,-2.865,4.111,11.712,0.021,4.172,cream);
  hip(1.262,11.811,-3.041,0.091,4.241,4.517,2.375,10.744,-0.491,-0.364,grey,lead,fascia,0.146);
  for(const x of [5.672,7.491])downlight(x,-1.217,4.093,3.094,3.792);
  for(const x of [1.524,6.576,11.542])B(x-0.116,-2.683,3.903,x+0.116,-0.083,4.141,cream);
  pipe(11.62,-2.773,0.333,4.182,rain);
}
function flanks() {
  turn(0,10.072,3,()=>{
    serviceWall(0,10.072,eave,faded,[
      cellar(2.313,0.841),utility(2.335,0.991,1.673,3.473),bedroom(2.31,0.889,4.701,6.749),
      utility(4.79,0.772,2.621,4.311),hung(5.422,0.734,5.013,6.658,'reed'),
      utility(8.146,0.894,1.675,3.496),bedroom(8.321,0.914,4.761,6.825),
    ],844,[0.188]);
    meter(6.28,0,1.589);
    B(9.345,-0.109,0.076,9.609,0.031,7.411,redBed);
  });
  turn(13.101,0,1,()=>{
    serviceWall(0,10.084,eave,brickSide,[
      cellar(1.918,0.93),cellar(5.129,0.845),utility(1.946,0.847,1.73,3.471),
      bedroom(1.944,0.823,4.883,6.896),utility(4.96,0.947,1.607,3.613),
      hung(5.173,0.839,4.344,6.103,'slat'),utility(7.695,0.688,2.403,3.674),
      bedroom(8.323,0.935,4.818,6.769),
    ],645,[9.913]);
    intake(8.435,0,0.639,0.741,0.367,zinc);
    meter(6.358,0,1.551);
  });
  turn(13.101,10.076,2,()=>{
    wall(0,1.196,0.066,eave,brickSide,[utility(0.578,0.584,1.454,3.136)],657);
    wall(1.196,6.51,6.433,eave,brickSide);
    wall(6.51,10.893,7.192,eave,faded);
    wall(10.893,13.101,0.078,eave,faded,[bedroom(11.966,0.861,4.736,6.764)],859);
    meter(12.616,0,1.43);
  });
}
function roof() {
  const upperSix=sash(10.648,1.028,8.143,1.479,2,white,{drape:'closed',room:1.191});
  const upperEight=sash(2.477,0.951,8.013,1.659,2,white,{drape:'parted',room:1.013});
  crossRoof({
    eave,cap:crest,a:-0.173,b:13.267,west:2.414,east:10.681,innerW:5.001,innerE:8.095,
    fore:-0.927,front:-0.203,y0:2.491,y1:7.672,back:10.298,slopes:grey,membrane:gravel,
    gables:[[oxide,upperEight,white,-0.667],[apricot,upperSix,white,-0.643]],
    frontCuts:[
      [5.779,0.675,-0.344,10.273,hung(5.779,0.679,7.969,9.248,null),white,cream,null,9.484],
      [7.358,0.677,-0.356,10.295,hung(7.358,0.653,7.966,9.274,'parted'),white,cream,null,9.492],
    ],
    rearCuts:[
      [4.08,1.156,-0.067,10.456,hung(4.08,0.916,7.892,9.372,'slat'),faded,cream,null,9.571],
      [6.508,0.782,-0.113,10.521,hung(6.508,0.743,7.841,9.211,'reed'),white,white,null,9.47],
      [9.153,1.267,-0.068,10.506,hung(9.153,0.941,7.851,9.347,'parted'),apricot,white,null,9.536],
    ],seed:689,web:false,
  });
  stack(0.642,3.145,7.728,9.988,oxide,0.573,0.859);
  stack(12.579,3.181,7.711,9.956,apricot,0.579,0.852);
  vent(6.905,3.164,crest,0.366,0.093,lead);
  vent(7.547,3.319,crest,0.326,0.086,lead);
}
function eastKitchen() {
  // Leaded offset connection. The small east step leaves part of the
  // original corner pier visible at ground level. The much longer roof
  // beyond is above the broad northern casement and the side entrance.
  turn(11.91,10.069,1,()=>{
    serviceWall(0,3.952,6.558,faded,[
      utility(1.243,0.914),bedroom(1.223,0.961,4.295,5.958),
      utility(2.962,0.776),hung(2.866,0.79,4.283,6.014,'slat'),
    ],671,[3.75]);
    meter(2.016,0,1.579);
  });
  turn(11.91,14.021,2,()=>wall(0,0.588,0.067,6.555,faded));
  turn(11.322,14.021,1,()=>{
    serviceWall(0,6.851,6.337,brickSide,[
      utility(1.244),hung(1.213,0.729,4.408,5.742,'slat'),rearDoor(3.281,0.969,olive),
      utility(5.591,1.083),bedroom(5.487,0.983,4.031,5.753),
    ],674,[6.645]);
    intake(4.175,0,0.689,0.528,0.364);
  });
  turn(11.322,20.872,2,()=>{
    serviceWall(0,4.734,6.328,brickSide,[
      sash(1.378,1.508,1.055,1.837,2,cream,{drape:'parted'}),rearDoor(3.68,0.963,fir),
      hung(1.353,0.924,3.931,5.718,'slat'),hung(3.593,0.917,3.949,5.734,'curtain'),
    ],681,[4.541]);
    B(0.021,-1.578,0.048,4.782,0.032,0.132,concrete);
  });
  turn(6.588,20.872,3,()=>serviceWall(0,6.846,6.328,faded,[
    hung(0.983,0.779,4.035,5.678,'reed'),bedroom(3.762,0.897,4.078,5.711),
  ],683,[],3.393));
  turn(6.588,20.872,3,()=>wall(0,1.908,0.078,3.394,brickSide,[utility(0.972,0.889)],685));
  sheet(6.55,11.991,10.036,14.122,6.653,gravel,0.991,metal);
  sheet(6.482,11.427,13.967,21.006,6.421,capRoof,1.217,metal);
  B(6.633,13.989,6.397,11.435,14.123,6.785,lead);
  B(6.518,14.104,6.364,6.633,20.843,6.542,lead);
  B(6.525,20.794,6.339,11.446,20.971,6.526,lead);
  vent(7.119,11.837,6.646,0.834,0.286,cream);
  // A square penetration with a removable louvred top.
  B(7.606,14.881,6.416,8.353,15.496,6.812,metal);
  for(let j=0;j<6;j++) B(7.681,14.987+j*0.067,6.813,8.268,15.029+j*0.067,6.819,lead);
  B(11.291,14.042,0.044,12.541,20.888,0.131,concrete);
}
const capRoof=new M(0x989493,0.0214);
function westKitchen() {
  turn(2.215,14.216,3,()=>serviceWall(0,4.139,7.364,kitchenBrick,[
    utility(1.22,0.946,1.485,3.171),bedroom(1.241,0.942,4.749,6.686),
    hung(3.043,0.738,3.48,4.98,'reed'),
  ],876,[0.204]));
  turn(6.588,14.215,2,()=>{
    serviceWall(0,4.373,7.341,kitchenBrick,[
      hung(1.163,0.859,4.832,6.705,null),bedroom(3.101,0.878,4.757,6.69),
    ],878,[],3.31);
    wall(4.019,4.373,0.065,3.311,kitchenBrick);
  });
  B(6.49,10.116,6.423,6.693,14.251,7.952,kitchenBrick);
  B(6.466,10.156,7.934,6.72,14.316,8.027,lead);
  // Four diagonal seams converge on the eccentric cricket under the
  // chimney. A shallow hipped rear roof replaces the flat survey slab.
  hip(2.117,6.58,10.018,14.381,7.442,7.92,3.812,4.273,12.036,12.747,slateB,lead,zinc,0.143);
  stack(6.56,14.187,6.469,8.448,kitchenBrick,0.718,0.576);
  turn(2.577,18.975,3,()=>serviceWall(0,4.761,3.279,faded,[rearDoor(1.323,0.939,sage),
    utility(3.346,1.438,1.119,2.743)],885,[4.574]));
  turn(6.589,18.975,2,()=>serviceWall(0,4.012,3.284,faded,[utility(1.051,0.957,1.173,2.697),
    rearDoor(2.992,1.036,olive)],887,[0.198]));
  sheet(2.463,6.655,14.179,19.112,3.385,capRoof,1.081,metal);
  B(2.452,14.233,3.367,2.607,19.147,3.518,zinc);
  B(2.453,19.027,3.361,6.672,19.137,3.541,zinc);
  B(1.335,14.296,0.062,2.641,20.539,0.124,concrete);
  B(2.598,18.997,0.059,6.653,20.537,0.129,concrete);
}
const kitchenBrick=red(0x8b4936);
export function washingtonSix() {
  group('华盛顿大道六号与八号 · Washington Ave 6 and 8');
  const f=westPorches.washington68;
  turn(f.x,f.y,0,()=>{
    facade(f);
    covered(f);
    flanks();
    roof();
    eastKitchen();
    westKitchen();
  });
  gardenPaths(washingtonPaths.slice(15,19));
}
