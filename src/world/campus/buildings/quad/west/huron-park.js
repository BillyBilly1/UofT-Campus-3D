// Huron 402, 404 at the south boundary of the parkette. Video 161,
// 537.1–540.2 s, looking north-west. The long white porch has a
// transverse seven-rise flight, not a pair of east-facing doorsteps.
// The 2024 city image gives the valleys, porch limits and back house.
import { B, V, M, X, Y, Z, face, quad, line, group, turn, red, stroke } from '../../robarts/sussex-detail.js';
import { iron, zinc, brass, sill, entry, guard, intake, downlight, ivory } from '../../robarts/huron-detail.js';
import { housesPlace, Hosta, Yew, Box, Lily, Spirea } from '../../../landscape/house-flora.js';
import { houseWall as wall, directions, segment, sash, cellar, meter, drip, pipe, treads, jack, tar,
  sheet, vent, hip, ashlar, sideGuard, triangle } from './fabric.js';
import { white, cream, rain, shade, hung, utility, bedroom, rearDoor, serviceWall,
  numbered, flankGable, valleyRoof } from './washington-parts.js';
import { stack } from './washington-roof.js';
import { woodFence } from './washington-lane.js';
import { westPorches } from '../../../../../simulation/campus/quad-west.js';
import { roofSlate } from '../../../../../engine/materials/masonry.js';

const cherry=red(0x913f31),rich=red(0x823831),soldier=red(0x743229),end=red(0x8b4434);
const field=red(0x764338),pale=new M(0xbbb0a2,0.0214),base=new M(0x827871,0.0216);
const jamb=new M(0xededeb,0.0218),rail=new M(0xccc9c1,0.0218),bottle=new M(0x304138,0.0218);
const plum=new M(0x412d2a,0.0218),oak=new M(0x604435,0.0218),shingle=new M(0x4b474a,roofSlate);
const pan=new M(0x565456,0.0214),copper=new M(0x697571,0.279),flashing=new M(0x8a8a88,0.302);
const tread=new M(0x777877,0.0214),soil=new M(0x554334,0.0217),snug=new M(0xb68e69,0.0214);
const eave=8.167,ridge=11.839;
const low=1.813,high=4.024,up=5.113,head=7.409;
const casement=(x,w,a,b,d,custom=false)=>hung(x,w,a,b,d,jamb,{split:a+(b-a)*0.541,bar:0.059,backed:!custom});
// At dusk in the film, the south leaf of the lower projecting bay has a
// warm blind below the meeting rail. The white bed is set in a brick sill.
function lampRoom(f) {
  const l=f.x-f.r-0.083,r=f.x+f.r+0.08,y=0.214;
  B(l,1.467,1.276,r,1.562,4.156,snug);
  B(l,y,1.353,l+0.044,1.498,4.152,pale);
  B(r-0.039,y,1.353,r,1.495,4.139,pale);
  B(l,y,1.267,r,1.518,1.372,oak);
  B(l,y,4.114,r,1.505,4.194,cream);
  const shade=new M(0xd17b3b,2.486);
  B(l+0.055,y+0.156,f.low,r-0.061,y+0.176,f.split-0.019,shade);
  for(let i=1;i<6;i++) {
    const x=l+(r-l)*i/6;
    B(x-0.009,y+0.151,f.low,x+0.009,y+0.161,f.split-0.031,snug);
  }
}
function moulding(f) {
  const {x,r,low,z}=f;
  for(const k of directions) {
    const p=x+k*(r-0.021);
    B(p-0.033,0.009,low,p+0.034,0.167,z,jamb);
    B(p-0.041,-0.019,low,p+0.042,0.022,z,white);
  }
  B(x-r-0.044,-0.022,z-0.081,x+r+0.043,0.176,z,jamb);
  B(x-r-0.073,-0.137,low-0.148,x+r+0.075,0.045,low-0.071,rich);
  B(x-r-0.084,-0.161,low-0.079,x+r+0.083,0.113,low,jamb);
  jack(x,0,z,2*r,rich,null,0.222);
  if(f.backed===false)lampRoom(f);
}
function bayFace(a,b,cladding,lights,key) {
  wall(a,b,0.058,1.172,base,[],key);
  wall(a,b,1.172,eave,cladding,lights,key);
  for(const f of lights)moulding(f);
  drip(a,b,0,1.181,0.061,0.072,soldier);
  drip(a,b,0,4.353,0.059,0.083,soldier);
  drip(a,b,0,4.436,0.081,0.062,rich);
  drip(a,b,0,7.916,0.083,0.079,rich);
}
function bays() {
  // Two faceted returns meet the unpainted deep red brick bay. On the
  // street side the lintel course continues around both outside corners.
  wall(0,0.166,0.069,eave,cherry,[],4020,0.568);
  segment(0.166,0.568,1.169,-0.062,w=>bayFace(0,w,cherry,[
    casement(0.591,0.831,low,high,null,true),casement(0.587,0.826,up,head,null),
  ],4021));
  turn(1.169,-0.062,0,()=>bayFace(0,1.258,cherry,[
    casement(0.629,0.856,1.817,4.024,'curtain'),casement(0.627,0.872,5.11,7.412,'slat'),
  ],4024));
  segment(2.427,-0.062,3.233,0.531,w=>bayFace(0,w,rich,[
    casement(w/2,0.637,1.827,4.032,'reed'),casement(w/2,0.636,5.123,7.406,'curtain'),
  ],4027));
  // The front outlet turns sharply beneath the eaves, then drops beside
  // the opening. The bends stay clear of the white sash and stone sill.
  line(1.109,-0.128,0.321,1.109,-0.128,3.504,0.055,jamb,8);
  line(1.109,-0.128,3.493,1.459,-0.314,3.938,0.058,jamb,8);
  line(1.443,-0.306,3.919,1.46,-0.317,4.453,0.06,jamb,8);
  for(const z of [0.981,2.334,3.357])B(1.036,-0.19,z,1.178,-0.041,z+0.047,rail);
  line(1.111,-0.123,0.327,1.104,-0.471,0.152,0.057,white,8);
  segment(8.124,0.525,8.952,-0.049,w=>bayFace(0,w,rich,[
    casement(w/2,0.665,1.822,4.037,'parted'),casement(w/2,0.665,5.133,7.438,null),
  ],4041));
  turn(8.952,-0.049,0,()=>bayFace(0,1.297,cherry,[
    casement(0.642,0.869,1.815,4.032,'parted'),casement(0.643,0.863,5.136,7.433,'reed'),
  ],4044));
  segment(10.249,-0.049,11.211,0.574,w=>bayFace(0,w,cherry,[
    casement(w/2,0.761,1.817,4.024,'slat'),casement(w/2,0.772,5.11,7.421,null),
  ],4047));
  wall(11.211,11.367,0.071,eave,cherry,[],4048,0.57);
  pipe(10.274,-0.014,0.288,4.336,rail);
}
function centre(f) {
  turn(0,0.526,0,()=>{
    const a=entry(4.401,1.198,f.top,3.879,{wood:true,depth:0.173,trim:oak,count:1,framePaint:rail,split:3.495});
    const b=entry(6.919,1.169,f.top,3.879,{wood:true,depth:0.185,trim:plum,count:1,framePaint:rail,split:3.488});
    const e=casement(4.403,0.86,5.132,7.358,'slat');
    const g=casement(6.924,0.874,5.137,7.364,null);
    wall(3.233,5.688,0.055,eave,rich,[a,e],4034);
    wall(5.688,8.124,0.055,eave,rich,[b,g],4052);
    moulding(e);
    moulding(g);
    B(g.x-g.r+0.043,0.321,g.low+0.052,g.x+g.r-0.044,0.346,g.z-0.13,new M(0xdc985c,2.073));
    B(g.x-g.r+0.039,0.284,g.low+0.059,g.x+g.r-0.037,0.341,g.low+0.096,snug);
    for(const [f,num,k] of [[a,402,-1],[b,404,1]]) {
      numbered(f,num,k,1);
      B(f.x-f.r+0.038,0.047,2.134,f.x+f.r-0.039,0.103,2.211,rail);
      B(f.x-0.019,0.036,2.224,f.x+0.018,0.115,3.489,rail);
      B(f.x-0.431,0.071,2.903,f.x+0.429,0.125,2.953,rail);
      const x=f.x-k*0.431;
      B(x-0.031,0.011,2.308,x+0.033,0.081,2.483,brass);
    }
    B(5.614,-0.097,3.977,5.756,0.092,eave-0.019,soldier);
    pipe(5.687,-0.102,4.499,8.039,rain);
  });
}

// Diamond lattice is limited to the skirt either side of the seven
// treads. End the cut strips at the wooden frames of each panel.
function lattice(a,b,y,h) {
  const l=0.247,t=h-0.214;
  B(a,y+0.081,l,b,y+0.131,t,shade);
  for(const x of [a,b])B(x-0.027,y-0.019,l-0.047,x+0.029,y+0.068,t+0.052,rail);
  for(const z of [l,t])B(a,y-0.012,z-0.036,b,y+0.067,z+0.036,rail);
  for(const k of directions) {
    for(let x=a-(t-l);x<b;x+=0.132) {
      const u=Math.max(x,a),v=Math.min(b,x+t-l);
      if(v-u>0.033)stroke(u,y+0.016*k,(k>0?l:t)+k*(u-x),v,(k>0?l:t)+k*(v-x),0.03,rail,0.024);
    }
  }
}
function columns() {
  for(const [x,y] of [[2.886,-2.334],[5.671,-2.336],[8.47,-2.323]]) {
    const r=x===5.671?0.189:0.216;
    B(x-r,y-r,0.121,x+r,y+r,1.895,field);
    B(x-r-0.042,y-r-0.049,0.084,x+r+0.041,y+r+0.051,0.323,base);
    B(x-r-0.024,y-r-0.026,1.784,x+r+0.022,y+r+0.029,1.927,rich);
    B(x-r-0.047,y-r-0.047,1.911,x+r+0.047,y+r+0.042,2.014,sill);
    B(x-0.176,y-0.172,2.006,x+0.171,y+0.175,2.064,rail);
    line(x,y,2.041,x,y,2.126,0.167,jamb,12,0.126);
    line(x,y,2.116,x,y,3.871,0.129,white,12,0.105);
    line(x,y,3.831,x,y,3.891,0.124,jamb,10);
    line(x,y,3.887,x,y,3.941,0.126,rail,12,0.169);
    B(x-0.193,y-0.187,3.936,x+0.193,y+0.185,4.001,jamb);
  }
}
function veranda(f) {
  const h=f.top;
  treads(f,rail,tread);
  B(f.a+0.124,-2.383,0.056,f.b-0.124,0.39,h-0.128,shade);
  for(let y=-2.439;y<-0.008;y+=0.149)face(new V(2.678,y,h+0.006),X.scale(5.974),Y.scale(0.011),shade);
  for(const [a,b] of [[2.947,5.673],[5.68,8.44]]) {
    lattice(a,b,-2.547,h);
    guard(a,b,-2.417,h,0.796,rail,0.123);
  }
  for (const [x,c] of [[2.648,-1.107],[8.672,-1.092]]) {
    turn(x,c,1,()=>lattice(0,1.238,0,h));
    sideGuard(x,c,0.174,h,rail,0.827);
    B(x-0.057,c-0.064,h,x+0.056,c+0.063,h+0.863,rail);
    B(x-0.072,c-0.087,h+0.858,x+0.075,c+0.078,h+0.934,white);
  }
  // Two painted open dividing frames above the lower balustrade in
  // the video. The taller unit is against the wall next to the doors.
  for(const [u,h,w] of [[0.139,2.72,0.427],[-0.452,2.483,0.584]]) {
    for(const y of [u,u+w/2,u+w])B(5.657,y-0.014,1.33,5.69,y+0.015,h,ivory);
    for(const z of [1.536,1.952,2.27,h])B(5.661,u,z-0.018,5.693,u+w,z+0.018,ivory);
  }
  columns();
  B(2.549,-2.545,3.984,8.793,-2.228,4.283,rail);
  for(const x of [2.66,5.692,8.643])B(x-0.111,-2.42,3.994,x+0.119,0.449,4.297,rail);
  for(const x of [2.522,8.85])B(x-0.076,-2.61,4.161,x+0.077,-0.008,4.352,jamb);
  for(let y=-2.514;y<0.151;y+=0.447) {
    B(2.464,y,4.153,2.884,y+0.073,4.316,jamb);
    B(8.519,y,4.165,8.937,y+0.071,4.318,jamb);
  }
  B(2.493,-2.621,4.301,8.9,0.568,4.387,rail);
  B(2.417,-2.714,4.374,8.939,0.587,4.451,white);
  sheet(2.38,8.958,-2.766,0.604,4.553,pan,1.141,copper);
  B(2.368,-2.794,4.469,8.973,-2.691,4.609,plum);
  for(const x of [2.41,8.923])B(x-0.052,-2.78,4.483,x+0.054,0.536,4.593,plum);
  line(1.455,-0.314,4.442,2.43,-0.311,4.538,0.054,rain,7);
  for(const x of [4.354,6.887])downlight(x,-0.732,4.298,3.246,3.752);
}
// The paired white arch braces return along all four short eaves.
// A narrow hollow between the ribs reads against the darker brickwork.
function curved(x,y,k) {
  const t=eave-0.088;
  for(let i=0;i<8;i++) {
    const a=i*Math.PI/16,b=(i+1)*Math.PI/16;
    const u=x+k*0.432*(1-Math.cos(a)),z=t-0.634+0.617*Math.sin(a);
    const v=x+k*0.432*(1-Math.cos(b)),h=t-0.634+0.617*Math.sin(b);
    stroke(u,y-0.048,z,v,h,0.065,white,0.097);
    const A=new V(u,y,z),B=new V(v,y,h);
    if(k>0)quad(A,B,new V(v,y,t),new V(u,y,t),rail);
    else quad(B,A,new V(u,y,t),new V(v,y,t),rail);
  }
  B(x-0.046,y-0.051,t-0.681,x+0.039,y+0.059,t+0.021,jamb);
}
function roofs() {
  const front=0.394,peak=4.583,back=10.085;
  const a=0.061,b=11.323;
  const A=hung(1.743,0.694,8.402,9.922,'slat');
  const B1=hung(9.633,0.72,8.396,9.901,'curtain');
  valleyRoof(-0.201,11.571,front,peak,back,eave,ridge,shingle,[
    [1.747,1.873,-0.078,10.829,A,cherry,rail,null],
    [9.638,1.859,-0.06,10.868,B1,cherry,rail,null],
  ],4070,white);
  for(const [x,d,p] of [[1.747,-0.078,10.829],[9.638,-0.06,10.868]]) {
    for(const k of directions) {
      stroke(x+k*1.819,d-0.248,eave-0.127,x,p-0.09,0.065,bottle,0.11);
      curved(x+k*1.611,d-0.149,-k);
    }
    B(x-1.883,d-0.105,eave-0.117,x+1.879,0.71,eave-0.013,bottle);
    B(x-1.889,d-0.121,eave-0.141,x+1.881,d+0.006,eave-0.089,rail);
  }
  for(const [x,k] of [[3.695,1],[7.689,-1]])curved(x,0.371,k);
  // The north-side valley returning into the back slope is visible as
  // a tapered dark streak in the leaf-off aerial. Keep it below the roll.
  const tip=new V(7.125,9.969,eave+0.095),foot=new V(7.928,9.969,eave+0.095);
  const knuckle=new V(7.133,5.894,ridge-0.862);
  quad(tip,foot,knuckle,knuckle,shingle);
  line(tip.x,tip.y,tip.z,knuckle.x,knuckle.y,knuckle.z,0.038,zinc,6);
  line(foot.x,foot.y,foot.z,knuckle.x,knuckle.y,knuckle.z,0.035,rain,5);
  B(3.494,0.295,eave-0.159,7.766,0.709,eave-0.065,white);
  line(3.457,0.269,eave-0.021,7.806,0.269,eave-0.021,0.057,rain,7);
  for(const [x,s] of [[a,1],[b,-1]]) {
    turn(x,s>0?10.086:0.394,s>0?3:1,()=>{
      const dx=s>0?back-peak:peak-front;
      const m=s>0?field:end;
      const cut=s>0?hung(dx-0.711,0.861,8.457,10.381,'reed'):hung(dx+0.632,0.989,8.48,10.52,'slat');
      flankGable(0,dx,back-front,eave,ridge,m,rail,cut,4081+s);
      for(const u of [-0.069,back-front+0.062]) {
        stroke(u,-0.089,eave-0.064,dx,ridge-0.052,0.139,cream,0.244);
        stroke(u,-0.173,eave-0.023,dx,ridge-0.026,0.052,zinc,0.077);
      }
      drip(0,back-front,0,eave-0.183,0.109,0.084,rich);
    });
  }
  stack(0.462,4.141,10.844,12.581,rich,0.591,0.884);
  stack(10.871,4.045,10.762,12.363,cherry,0.633,0.846);
}

function flanks() {
  turn(0,10.074,3,()=>{
    serviceWall(0,9.513,eave,field,[
      utility(1.702,0.696,1.934,3.797),hung(1.712,0.683,5.205,7.131,'reed'),
      hung(4.892,0.764,3.353,5.486,'slat'),cellar(7.687,0.844),
      utility(7.772,0.764,1.911,3.883),bedroom(7.776,0.781,5.232,7.322),
    ],4029,[0.182]);
    meter(6.114,0,1.745);
    B(5.397,-0.096,0.058,5.785,0.032,8.156,soldier);
  });
  turn(11.364,0.571,1,()=>{
    serviceWall(0,9.498,eave,end,[
      cellar(1.667,0.816),hung(1.857,0.824,1.828,3.984,'slat'),
      bedroom(1.854,0.831,5.117,7.343),hung(4.877,0.714,3.363,5.549,'reed'),
      utility(7.478,0.896,1.779,3.824),hung(7.427,0.894,5.137,7.229,'parted'),
    ],4058,[9.288]);
    intake(6.473,0,0.877,0.648,0.395,copper);
    meter(8.343,0,1.622);
    drip(0,9.48,0,1.188,0.074,0.11,rich);
    B(3.491,-0.094,0.058,3.983,0.024,eave-0.112,soldier);
  });
  turn(11.364,10.061,2,()=>{
    wall(0,0.294,0.063,8.174,end);
    wall(0.292,11.364,7.398,eave,end);
  });
}
function rear() {
  const high=7.508;
  turn(0,17.86,3,()=>{
    serviceWall(0,7.812,high,field,[
      cellar(1.891,0.776),utility(1.892,0.832,1.691,3.354),bedroom(1.863,0.746,4.775,6.82),
      utility(4.454,1.154,1.677,3.378),hung(4.388,0.913,4.781,6.762,'slat'),
      hung(6.589,0.611,3.138,4.819,'reed'),
    ],4064,[0.177]);
    B(3.03,-0.081,0.084,3.451,0.028,7.42,end);
  });
  turn(11.072,10.059,1,()=>{
    serviceWall(0,7.813,high,field,[
      hung(1.348,0.733,3.386,5.043,'reed'),cellar(3.488,0.886),
      utility(3.492,0.937,1.647,3.406),bedroom(3.477,0.93,4.763,6.836),
      utility(6.063,0.949,1.615,3.381),hung(6.126,0.927,4.734,6.785,'curtain'),
    ],4068,[7.585]);
    meter(2.307,0,1.691);
    drip(0,7.823,0,0.939,0.071,0.1,pale);
    drip(0,7.823,0,7.116,0.097,0.067,rich);
  });
  turn(11.072,17.867,2,()=>{
    serviceWall(0,11.072,high,field,[
      utility(1.241,0.886,1.453,3.243),bedroom(1.196,0.905,4.817,6.752),
      rearDoor(3.609,0.969,bottle),hung(3.575,0.891,4.832,6.837,'slat'),
      sash(5.544,1.464,1.281,1.683,2,white,{drape:'reed'}),
      rearDoor(7.647,0.97,oak),hung(7.608,0.941,4.814,6.836,null),
      utility(9.831,0.953,1.451,3.281),bedroom(9.842,0.982,4.817,6.768),
    ],4073,[0.201,10.911]);
    // Four posts beneath the flat cover visible west of the high roof.
    for(const x of [2.637,4.434,6.68,8.479]) {
      B(x-0.062,-2.17,0.12,x+0.062,-2.012,3.417,rail);
      B(x-0.111,-2.204,0.089,x+0.114,-1.979,0.381,base);
      for (const k of directions)stroke(x,-2.071,2.862,x+k*0.358,3.247,0.086,rail,0.104);
      B(x-0.058,-2.229,3.281,x+0.065,0.072,3.477,rail);
    }
    B(2.522,-2.249,3.231,8.684,-2.006,3.461,rail);
    sheet(2.422,8.748,-2.382,0.098,3.539,pan,0.776,flashing);
    pipe(2.431,-2.12,0.283,3.516,flashing);
    B(0,-2.323,0.061,11.078,0.016,0.157,pale);
  });
  sheet(-0.077,11.166,10.017,17.977,7.613,pan,1.183,flashing);
  for(const x of [0,11.084]) {
    B(x-0.071,10.062,7.44,x+0.077,17.964,7.791,field);
    B(x-0.094,10.071,7.772,x+0.098,17.977,7.835,flashing);
  }
  B(-0.052,10.007,7.443,11.126,10.167,8.123,end);
  B(-0.107,10.036,8.101,11.179,10.184,8.211,rain);
  B(-0.034,17.824,7.534,11.107,17.973,7.707,flashing);
  stack(5.051,17.364,7.534,8.718,end,0.932,0.53);
  for(const [x,y,r,h] of [[6.891,17.289,0.094,0.452],[6.35,16.041,0.127,0.641],
    [4.787,16.072,0.079,0.344],[4.202,15.132,0.123,0.486],[1.645,13.006,0.127,0.628]])
    vent(x,y,7.618,h,r,rain);
}
// The leaf-on orthophoto shows a faded orange parasol inside the
// enclosure behind 402. A tapered pole and ribs support the eight faces.
function parasol() {
  const x=281.834,y=456.89;
  const canvas=new M(0xc96f4f,0.0218),seam=new M(0xead1a9,0.0218);
  line(x,y,0.146,x,y,0.263,0.266,base,10,0.244);
  line(x,y,0.184,x,y,2.692,0.039,oak,8);
  line(x,y,0.206,x,y,0.812,0.105,iron,8);
  line(x,y,0.806,x,y,0.877,0.714,oak,12);
  const p=new V(x,y,2.764);
  const edge=(i,r,h)=>new V(x+r*Math.cos(0.158+i*Math.PI/4),y+r*Math.sin(0.158+i*Math.PI/4),h);
  for(let i=0;i<8;i++) {
    const a=edge(i,1.491,2.106),b=edge(i+1,1.491,2.106);
    const c=edge(i,0.64,2.574),d=edge(i+1,0.64,2.574);
    quad(a,b,d,c,canvas);
    quad(c,d,p,p,canvas);
    quad(c,d,b,a,canvas);
    quad(d,c,p,p,canvas);
    line(a.x,a.y,a.z+0.011,c.x,c.y,c.z+0.015,0.018,seam,4);
    line(c.x,c.y,c.z+0.009,p.x,p.y,p.z+0.012,0.018,seam,4);
    line(a.x,a.y,a.z,x,y,2.088,0.016,oak,5);
    const low=Z.scale(-0.108);
    quad(a.add(low),b.add(low),b,a,canvas);
  }
  line(x,y,2.754,x,y,2.846,0.071,oak,7);
}
function borders() {
  B(305.197,454.068,0.048,309.109,455.237,0.149,pale);
  B(305.488,464.164,0.055,309.103,465.331,0.153,pale);
  B(284.916,465.187,0.062,286.897,466.472,0.147,pale);
  B(284.921,454.486,0.061,286.825,455.129,0.146,pale);
  woodFence(280.025,460.282,284.309,460.282,1.644);
  B(307.349,455.213,0.073,308.811,464.199,0.129,soil);
  B(304.922,455.242,0.073,305.726,456.56,0.131,soil);
  for(const [x,y,m,a,w,h] of [
    [305.154,455.776,Hosta,0.253,0.904,0.851],[305.551,456.213,Lily,0.625,0.977,1.057],
    [307.857,455.754,Spirea,-0.67,0.684,0.729],[308.129,456.751,Box,3.616,0.917,1.021],
    [307.965,457.884,Yew,1.473,0.789,0.946],[308.158,459.73,Box,1.732,0.654,1.323],
    [308.104,460.663,Yew,1.659,0.942,0.977],[307.926,462.576,Spirea,3.187,0.877,1.062],
    [308.353,463.643,Hosta,0.988,0.979,0.893],
  ])housesPlace(m,new V(x,y,0.117),a,w,h);
  parasol();
}
export function huronPark() {
  group('休伦街四零二号与四零四号 · Huron Street 402 and 404');
  const f=westPorches.parkPair;
  turn(f.x,f.y,1,()=>{
    bays();
    centre(f);
    veranda(f);
    roofs();
    flanks();
    rear();
  });
  borders();
}
