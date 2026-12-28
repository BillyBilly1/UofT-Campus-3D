// The pale pair in the 2011 campus streetscape. The western half still
// has the deep front veranda, while no. 10 has only the narrow landing.
// The walk returns eastward around the projected bay before meeting no. 8.
import { B, V, M, X, Y, Z, face, quad, line, group, turn, stroke, red, concrete } from '../../robarts/sussex-detail.js';
import { guard, iron, zinc, sill, entry, intake, downlight } from '../../robarts/huron-detail.js';
import { houseWall as wall, directions, sash, cellar, segment, meter, drip, pipe, treads, sideGuard,
  hip, sheet, tar, ashlar, oak, vent, gableRoof, triangle, fir } from './fabric.js';
import { cream, white, shade, slate, slateB, sage, rain, umber, stone, hung, bedroom, utility, rearDoor,
  streetWall, serviceWall, numbered, frontDoor, gardenPaths, flankGable, redBed, brickSide, verandaPier } from './washington-parts.js';
import { stack, crossRoof, glassCap } from './washington-roof.js';
import { westPorches, washingtonPaths } from '../../../../../simulation/campus/quad-west.js';

const lime=new M(0xd5d3c8,0.0214), shell=new M(0xe3ded3,0.0214), wash=new M(0xb9bab2,0.0215);
const weatherboard=new M(0xcac7be,0.0218), paint=new M(0xeee9dc,0.0218), ash=new M(0x8a8781,0.0216);
const edge=new M(0xbcb2a0,0.0212), fascia=new M(0x6c6c65,0.0218), steel=new M(0x7a8281,0.294);
const roof=new M(0x85807c,0.0214), clinker=red(0x86432e), wood=new M(0x99846c,0.0218);
const eave=7.561, cap=10.661;

// Deep cast sills and wood cover boards. The lower portion of each bay
// is fluted separately. The narrower angled lights have a single sash.
function casement(f,flat=false) {
  const {x,r,z,low}=f;
  B(x-r-0.104,-0.089,z,x+r+0.107,0.043,z+0.176,edge);
  B(x-r-0.132,-0.126,z+0.147,x+r+0.129,0.035,z+0.207,paint);
  B(x-r-0.109,-0.163,low-0.159,x+r+0.109,0.093,low-0.068,white);
  for(const k of directions) {
    const a=x+k*(r+0.019);
    B(a-0.046,-0.031,low-0.057,a+0.046,0.128,z,paint);
    B(a-0.017,-0.056,low-0.044,a+0.018,0.023,z,cream);
    if (flat) {
      const u=x+k*r*0.531;
      B(u-0.017,0.089,f.split,u+0.017,0.136,z,paint);
    }
  }
  if (flat)B(x-r,0.084,z-0.441,x+r,0.114,z-0.407,paint);
}
function angled(points,material,upper,lower,code) {
  for (let j=0;j<3;j++)segment(...points[j],...points[j+1],w=>{
    const x=w/2;
    const set=(spec)=>{
      const [width,b,t,drape,n=1]=spec;
      return sash(x,width,b,t-b,n,paint,{split:b+(t-b)*0.556,drape,room:1.752,bar:0.041});
    };
    const a=set(lower[j]),b=set(upper[j]);
    wall(0,w,0.053,0.981,ashlar,j===1?[cellar(x,1.072,0.319,0.518,2,fascia)]:[],code+j);
    wall(0,w,0.981,eave,material,[a,b],code+5+j);
    casement(a,j===1);
    casement(b,j===1);
    for(const z of [0.908,3.863,4.173,7.286]) drip(0,w,0,z,0.079,0.111,edge);
    B(0,-0.031,3.957,w,0.01,4.166,weatherboard);
    if(j!==1)return;
    for(const x of [0.107,w-0.107])for(const z of [1.02,4.262]) {
      B(x-0.079,-0.053,z,x+0.078,0.011,z+0.332,paint);
      for(const k of [-0.032,0,0.032])B(x+k-0.008,-0.068,z+0.017,x+k+0.008,-0.042,z+0.31,weatherboard);
    }
  });
}
function south() {
  const a=westPorches.washington12,b=westPorches.washington10;
  wall(0,0.44,0.063,eave,lime);
  angled([[0.44,0],[1.371,-0.791],[3.397,-0.791],[4.386,0]],lime,[
    [0.649,4.808,6.922,'curtain'],[1.306,4.812,6.92,null],[0.653,4.796,6.926,'slat'],
  ],[
    [0.617,1.672,3.581,'slat'],[1.308,1.683,3.578,'parted'],[0.641,1.659,3.571,'slat'],
  ],1210);
  const door12=frontDoor(5.364,1.197,a.top,shade,white,false);
  const door10=frontDoor(7.429,1.232,b.top,fir,cream,false);
  const high12=sash(5.389,0.947,4.82,2.037,1,white,{drape:'slat',split:5.973});
  const high10=sash(7.416,0.956,4.786,2.083,1,white,{drape:'parted',split:5.946});
  wall(4.386,6.452,0.054,eave,lime,[door12,high12],1219);
  wall(6.452,8.43,0.064,eave,shell,[door10,high10],1011);
  casement(high12);casement(high10);
  numbered(door12,12,-1,1);
  numbered(door10,10,1,1);
  B(6.349,-0.064,3.74,6.557,0.021,7.544,weatherboard);
  line(6.449,-0.106,4.273,6.449,-0.106,7.47,0.049,white);
  angled([[8.43,0],[9.497,-0.728],[11.273,-0.728],[12.298,0]],shell,[
    [0.747,4.842,6.863,null],[1.107,4.831,6.874,'slat',2],[0.733,4.837,6.861,'reed'],
  ],[
    [0.744,1.578,3.55,'curtain'],[1.137,1.604,3.561,'parted',2],[0.694,1.601,3.557,'slat'],
  ],1016);
  wall(12.298,12.9,0.068,eave,shell);
  drip(0,0.458,0,0.948,0.112,0.113,sill);
  pipe(0.174,0,0.236,7.447,rain);
  pipe(12.711,0,0.246,7.472,cream);
  // Western veranda stops on the party line.
  treads(a,white,concrete);
  B(0.112,-2.831,0.055,a.b,-0.811,a.top-0.152,stone);
  B(a.a,-0.829,0.064,a.b,-0.013,a.top-0.152,stone);
  B(0.112,-2.826,a.top-0.161,a.a,-0.766,a.top,wood);
  for(let y=-2.681;y<-0.781;y+=0.137)
    face(new V(0.113,y,a.top+0.006),X.scale(4.169),Y.scale(0.015),shade);
  for(const x of [0.405,4.218,6.294])verandaPier(x,-2.572,a.top,3.744,white,true);
  guard(0.417,4.195,-2.527,a.top,0.845,white,0.138);
  sideGuard(0.371,-2.586,-0.438,a.top,cream,0.863);
  sideGuard(6.346,-2.537,-0.118,a.top,cream,0.852);
  B(0.11,-2.774,3.721,6.438,-2.41,4.091,cream);
  drip(0.079,6.478,-2.773,3.774,0.091,0.071,lime);
  for(const x of [0.226,2.293,4.245,6.346])B(x-0.07,-2.69,3.813,x+0.063,-0.017,4.022,white);
  hip(-0.077,6.516,-2.967,0.081,4.173,4.59,0.83,5.937,-0.324,-0.271,slateB,zinc,weatherboard);
  downlight(5.306,-1.282,4.025,3.402,3.427);
  // No. 10 has its own shallow landing, square stone cheeks, lead hood
  // and a single pair of black rails. No connecting stair to no. 12.
  treads(b,iron,ashlar);
  B(b.a,b.front,0.059,b.b,0.019,b.top-0.148,ash);
  for (const x of [6.553,8.32]) {
    sideGuard(x,b.front,-0.107,b.top,iron,0.865);
    B(x-0.052,-0.091,3.111,x+0.052,0.015,3.749,cream);
    line(x,-0.044,3.211,x,-0.721,3.674,0.043,white,4);
  }
  B(6.465,-0.906,3.636,8.396,0.062,3.714,white);
  B(6.427,-0.984,3.709,8.443,0.067,3.802,steel);
  downlight(7.421,-0.548,3.63,2.733,3.142);
}

function sides() {
  turn(0,10.111,3,()=>{
    serviceWall(0,10.111,eave,wash,[
      cellar(1.494,0.759),utility(1.481,0.821,1.748,3.457),bedroom(1.482,0.863,4.843,6.753),
      hung(4.213,0.72,3.373,5.105,'reed',paint),cellar(7.22,0.796),
      utility(7.269,0.981,1.676,3.528),bedroom(7.248,0.979,4.737,6.791),
    ],1241,[0.214]);
    meter(2.451,0,1.538);
    intake(5.331,0,0.698,0.747,0.292,steel);
    drip(0,10.111,0,0.965,0.075,0.081,ash);
  });
  turn(12.9,0,1,()=>{
    serviceWall(0,10.111,eave,shell,[
      utility(2.011,0.753,1.878,3.532),bedroom(1.956,0.773,4.79,6.811,paint),
      utility(4.881,0.691,1.839,3.389),hung(5.704,0.793,4.523,6.412,'slat'),
      utility(8.477,0.786,1.698,3.573),bedroom(8.503,0.836,4.842,6.776,paint),
    ],1041,[9.924]);
    meter(7.095,0,1.579);
    B(3.341,-0.067,0.051,3.619,0.027,7.564,wash);
    drip(0,10.111,0,0.913,0.096,0.072,edge);
  });
  turn(12.9,10.111,2,()=>{
    wall(0,1.851,0.052,eave,wash,[utility(0.972,0.893,1.677,3.501),bedroom(0.962,0.881,4.881,6.791)],1051);
    wall(1.851,10.981,7.216,eave,wash);
    wall(10.981,12.9,0.052,eave,wash,[hung(11.934,0.724,4.892,6.766,'reed')],1251);
    intake(11.926,0,0.811,0.818,0.442,steel);
  });
}

function attic() {
  const west=sash(2.368,1.081,8.156,1.401,2,paint,{drape:'slat',room:1.217});
  const east=sash(10.397,0.939,8.024,1.591,2,white,{drape:'parted',room:1.173});
  crossRoof({
    eave,cap,a:-0.161,b:13.088,west:2.367,east:10.497,innerW:4.895,innerE:7.906,
    fore:-1.008,front:-0.238,y0:2.431,y1:7.584,back:10.291,slopes:slateB,membrane:roof,
    gables:[[weatherboard,west,paint,-0.791],[shell,east,white,-0.728]],
    frontCuts:[
      [5.639,0.589,-0.371,10.234,hung(5.639,0.693,7.997,9.275,null),paint,cream,null,9.476],
      [7.271,0.591,-0.382,10.238,hung(7.271,0.695,8.005,9.264,'parted'),white,white,null,9.489],
    ],
    rearCuts:[
      [2.976,0.599,-0.153,10.471,hung(2.976,0.721,7.925,9.344,'reed'),weatherboard,cream,null,9.591],
      [6.338,0.886,-0.064,10.562,hung(6.338,0.875,7.887,9.326,null),lime,white,null,9.603],
      [8.415,0.914,-0.071,10.487,hung(8.415,0.906,8.058,9.459,'slat'),lime,paint,null,9.715],
    ],seed:1029,web:false,
  });
  // The 2025 air view retains one white apron on the west pitch,
  // two on the east and two separate narrow vent caps on the flat.
  stack(0.807,3.013,7.76,10.105,clinker,0.546,0.864,cream);
  stack(12.493,2.935,7.764,10.119,clinker,0.562,0.912,cream);
  stack(12.525,7.113,7.741,10.141,clinker,0.588,0.877,cream);
  vent(7.042,2.899,cap,0.316,0.107,steel);
  vent(7.041,4.538,cap,0.412,0.083,rain);
  B(5.865,2.416,cap-0.04,5.967,7.585,cap+0.073,steel);
}
function roofTerrace() {
  const h=7.456;
  sheet(6.476,11.143,10.055,14.771,h,roof,1.073,steel);
  B(6.519,14.558,h-0.08,11.123,14.743,h+0.209,clinker);
  B(6.476,14.538,h+0.205,11.152,14.772,h+0.273,steel);
  // The light rectangular inset on the old dark roof has an offset
  // rim on all sides. It is represented as a timber platform. Preserve
  // the strip of exposed rolled roofing next to the two parapets.
  B(6.948,10.271,h,10.299,13.516,h+0.148,umber);
  for (let i=0;i<23;i++) {
    const y=10.27+0.141*i;
    B(6.935,y,h+0.148,10.317,y+0.13,h+0.193,wood);
  }
  guard(6.977,10.279,13.452,h+0.185,0.868,fascia,0.144);
  for(const x of [6.981,10.274])sideGuard(x,10.332,13.478,h+0.175,fascia,0.88);
  for (const x of [6.968,10.271])B(x-0.063,10.318,h+0.936,x+0.064,13.586,h+1.066,wood);
}
function highWing() {
  // Two-storey kitchens. The extra room to the south of no. 12 has
  // a separate hipped roof and the roof deck of no. 10 sits to its east.
  turn(1.918,14.666,3,()=>serviceWall(0,4.556,7.341,wash,[
    utility(1.196,0.853,1.432,3.134),hung(1.203,0.895,4.588,6.632,'parted'),
    hung(3.187,0.784,3.079,4.894,'reed',cream),
  ],1262,[0.192]));
  turn(11.049,10.107,1,()=>{
    serviceWall(0,4.559,7.391,lime,[
      utility(1.179,0.773),bedroom(1.19,0.932,4.722,6.785),
      utility(3.312,0.991),bedroom(3.326,0.971,4.701,6.771),
    ],1061,[4.365]);
    meter(2.238,0,1.456);
  });
  turn(11.049,14.666,2,()=>{
    wall(0,0.711,0.056,3.478,lime);
    wall(8.474,9.131,0.062,3.478,wash);
    wall(0,4.549,3.457,7.391,lime,[
      hung(0.964,0.85,4.672,6.616,'reed'),hung(3.297,0.823,5.316,6.728,'slat'),
    ],1066);
    wall(4.549,9.131,3.457,7.341,wash,[
      bedroom(5.737,0.945,5.351,6.649),hung(8.067,0.903,4.725,6.615,'parted'),
    ],1266);
  });
  hip(1.778,6.495,10.086,14.804,7.438,7.939,3.917,4.374,12.282,12.712,slate,steel,fascia,0.172);
  B(6.349,10.134,7.201,6.637,14.682,7.945,clinker);
  B(6.311,10.105,7.942,6.676,14.719,8.007,zinc);
  roofTerrace();
  stack(6.436,14.466,7.328,8.457,clinker,0.728,0.591);
}

function rear() {
  // A narrowing low wing. Two separate entrances look out from below a
  // shared gable. A small pair of stores extend beyond the north wall.
  const h=3.313,r=5.089;
  turn(2.574,19.182,3,()=>{
    serviceWall(0,4.528,h,wash,[rearDoor(1.279,0.973,umber),
      utility(3.322,0.973,1.194,2.761)],1275,[4.301]);
    meter(2.344,0,1.471);
  });
  turn(10.343,14.651,1,()=>serviceWall(0,4.531,h,shell,[
    sash(1.27,1.519,1.042,1.644,2,white,{drape:'reed'}),rearDoor(3.341,0.952,fir),
  ],1074,[0.186]));
  turn(10.343,19.182,2,()=>{
    serviceWall(0,2.478,h,shell,[utility(1.257,1.161,1.254,2.683)],1082,[0.198]);
    wall(2.478,5.032,2.944,h,wash);
    serviceWall(5.032,7.769,h,wash,[utility(6.423,1.047,1.321,2.787)],1282,[7.581]);
    triangle(3.87,0,h-0.015,4.093,r-h+0.023,weatherboard);
    intake(3.897,-0.029,4.204,0.814,0.518,white);
    for (const k of directions)stroke(3.872+4.086*k,-0.133,h-0.037,3.872,r-0.024,0.143,cream,0.172);
  });
  gableRoof(6.471,14.549,19.325,h,r,8.164,slateB,steel,0.232);
  B(5.314,19.173,0.052,7.865,20.779,3.021,weatherboard);
  // Flush service shutters and a stepped continuation of the party wall.
  turn(6.543,20.779,2,()=>{
    B(0.082,-0.068,0.216,1.157,0.009,2.483,paint);
    for(let i=0;i<17;i++)B(0.109,-0.086,0.246+i*0.128,1.124,-0.051,0.266+i*0.128,weatherboard);
    B(0.191,-0.134,1.251,0.346,-0.082,1.309,iron);
  });
  B(6.543,20.747,0.055,7.865,21.136,3.054,shell);
  turn(7.865,21.136,2,()=>intake(0.664,-0.009,1.748,0.838,0.647,zinc));
  sheet(5.208,6.557,19.098,20.868,3.106,roof,0.748,steel);
  sheet(6.557,7.951,19.091,21.216,3.145,slate,0.85,steel);
  B(6.461,19.164,3.109,6.627,21.189,3.354,cream);
  B(1.048,14.776,0.053,2.646,20.921,0.128,concrete);
  B(10.277,14.768,0.056,11.779,20.927,0.134,concrete);
  B(2.637,19.214,0.058,5.333,20.915,0.127,concrete);
  B(7.849,19.218,0.057,10.306,21.202,0.131,ash);
}
export function washingtonTen() {
  group('华盛顿大道十号与十二号 · Washington Ave 10 and 12');
  const f=westPorches.washington10;
  turn(f.x,f.y,0,()=>{
    south();
    sides();
    attic();
    highWing();
    rear();
  });
  gardenPaths(washingtonPaths.slice(19,24));
}
