// Numbers 4 and 2 at the eastern path. No continuous veranda in the 2024
// ortho. The recessed entrance sits between two faceted bays. The east
// wall has two stacks. Both rear dormers face compact high terraces over
// the kitchens, with a single-storey extension north of both.
import { B, V, M, X, Y, Z, face, quad, line, stroke, group, turn, red, concrete } from '../../robarts/sussex-detail.js';
import { zinc, iron, entry, guard, intake, downlight, sill, cut } from '../../robarts/huron-detail.js';
import { houseWall as wall, directions, sash, cellar, meter, drip, pipe, segment, sheet, treads,
  sideGuard, oak, tar, ashlar, vent, gableRoof } from './fabric.js';
import { white, cream, umber, grey, sage, rain, shade, lintel, brickSide, redBed, stone,
  hung, bedroom, utility, rearDoor, numbered, gardenPaths, frontDoor,
  serviceWall, streetWall, valleyRoof, flankGable } from './washington-parts.js';
import { crossRoof, stack, glassCap } from './washington-roof.js';
import { westPorches, washingtonPaths } from '../../../../../simulation/campus/quad-west.js';

const west=new M(0xe2ddd1,0.0214), east=new M(0xdbd6c7,0.0214), kitchen=red(0x894633);
const gate = new M(0x424948, 0.0218), sageGrey=new M(0x797f73,0.0218), snow=new M(0xe5e0d1,0.0216);
const cladding = new M(0xdfd3c1,0.0218), warm = new M(0xa28771,0.0218);
const lead = new M(0x848482,0.328), felt=new M(0xaca99f,0.0214), panels = new M(0x676267,0.0218);
const eave=7.558, crest=10.642;
function rock(s,f,d) {
  B(s-f.r-0.129,-0.063,f.z,s+f.r+0.13,0.061,f.z+0.268,d);
  for(const k of directions) {
    B(s+k*(f.r-0.068)-0.025,0.071,f.low,s+k*(f.r-0.068)+0.025,0.119,f.z,white);
    B(s+k*(f.r+0.032)-0.067,-0.111,f.low-0.186,s+k*(f.r+0.032)+0.067,0.062,f.low-0.061,d);
  }
  drip(s-f.r-0.124,s+f.r+0.124,0,f.low-0.109,0.157,0.072,d);
}
// A squared dressed base, narrow basement windows and the wide central
// casement with its two weighted sashes. Side frames lie in their own
// wall plane so an oblique approach gives a view through the reveals.
function splay(origin,points,brick,lint,lights,code) {
  for(let j=0;j<3;j++)segment(...points[j],...points[j+1],w=>{
    const {lower,upper}=lights[j];
    const x=w/2;
    const a=hung(x,...lower), b=hung(x,...upper);
    const d=j===1?[cellar(x,0.989,0.299,0.527,2,gate)]:[];
    wall(0,w,0.065,0.938,stone,d,code+j);
    wall(0,w,0.938,eave,brick,[a,b],code+5+j);
    rock(x,a,lint);
    rock(x,b,lint);
    drip(0,w,0,0.873,0.083,0.109,lint);
    drip(0,w,0,eave-0.283,0.072,0.063,brickSide);
    drip(0,w,0,eave-0.189,0.082,0.103,brick);
    if(j===1) {
      for(const z of [a.z+0.274,b.z+0.274])
        B(0.014,-0.027,z,w-0.013,0.013,z+0.056,stone);
    }
  });
  const y=points[1][1];
  for(const x of [points[1][0]+0.094,points[2][0]-0.094]){
    for (const z of [1.266,1.461,4.244,4.403])
      B(x-0.068,y-0.043,z,x+0.068,y+0.033,z+0.079,stone);
  }
  B(origin-0.148,y-0.062,7.285,origin+0.148,y+0.036,7.458,lint);
  B(origin-0.176,y-0.083,7.425,origin+0.176,y+0.085,7.496,lint);
}
function street(f) {
  streetWall(0,0.365,eave,west,[],4020);
  splay(2.437,[[0.365,0],[1.425,-0.678],[3.392,-0.678],[4.459,0]],west,lintel,[
    {lower:[0.798,1.659,3.588,'curtain'],upper:[0.775,4.831,6.882,'slat']},
    {lower:[1.178,1.641,3.582,'parted'],upper:[1.105,4.828,6.886,'parted']},
    {lower:[0.785,1.666,3.587,'slat'],upper:[0.763,4.817,6.855,null]},
  ],4030);
  streetWall(4.459,4.873,eave,west,[],4039);
  const a=frontDoor(5.827,1.274,f.top,gate,white,false);
  const b=frontDoor(7.731,1.289,f.top,sageGrey,cream,false);
  streetWall(4.873,6.747,eave,west,[a,hung(5.865,0.873,4.686,6.669,'slat')],4041);
  streetWall(6.747,8.673,eave,east,[b,hung(7.673,0.919,4.717,6.726,'curtain')],2011,0,snow);
  numbered(a,4,-1,1);
  numbered(b,2,1,1);
  splay(10.657,[[8.673,0],[9.728,-0.553],[11.682,-0.553],[12.746,0]],east,snow,[
    {lower:[0.736,1.683,3.649,'parted'],upper:[0.722,4.814,6.869,'slat']},
    {lower:[1.189,1.664,3.644,null],upper:[1.148,4.831,6.866,null]},
    {lower:[0.721,1.682,3.631,'slat'],upper:[0.705,4.822,6.864,'curtain']},
  ],2021);
  streetWall(12.746,13.111,eave,east,[],2029);
  // Two separate flights rise to one landing. A shallow lead hood stops
  // well short of either bay. Steel brackets run back into the jambs.
  B(f.a,f.front,0.068,f.b,-0.013,f.top-0.112,ashlar);
  treads(f,iron,sill);
  for(const x of [4.948,6.761,8.596]) {
    sideGuard(x,f.front,-0.094,f.top,iron,0.876);
    B(x-0.051,-0.114,3.225,x+0.051,0.017,3.959,white);
    line(x,-0.087,3.301,x,-0.927,3.844,0.053,white,4);
  }
  B(4.666,-1.179,3.833,8.855,0.031,3.976,cream);
  B(4.597,-1.214,3.952,8.907,0.013,4.049,lead);
  for (const x of [4.753,5.434,6.12,6.768,7.447,8.131,8.819])
    B(x-0.012,-1.199,4.046,x+0.012,0.011,4.077,rain);
  // Keep the rectangular porch lights clear of the door's transom.
  for(const x of [5.827,7.731]) {
    const y=0.096;
    for(const k of directions) {
      const t=x+k*0.382;
      B(t-0.023,y-0.036,f.top+0.782,t+0.023,y+0.023,f.top+2.052,cream);
      B(t-0.02,y-0.009,f.top+2.167,t+0.02,y+0.037,f.top+2.433,cream);
    }
    B(x-0.481,y-0.014,f.top+1.442,x+0.481,y+0.01,f.top+1.481,cream);
  }
  for (const x of [5.828,7.729]) downlight(x,-0.44,3.828,3.156,3.731);
  for (const x of [4.61,8.49]){
    pipe(x,0,4.109,7.394,rain);
    line(x,-0.077,7.394,x,-0.256,7.554,0.041,rain,7);
  }
}
function sides() {
  turn(0,9.727,3,()=>{
    serviceWall(0,9.727,eave,kitchen,[
      cellar(1.843,0.862),hung(1.901,0.814,1.652,3.395,'reed'),
      bedroom(2.383,0.781,4.786,6.74),utility(5.098,0.817,1.582,3.506),
      hung(4.788,0.814,4.923,6.608,'slat'),bedroom(7.473,0.846,4.746,6.681),
    ],4050,[0.167]);
    meter(7.848,0,1.633);
    intake(8.63,0,0.616,0.516,0.384,zinc);
  });
  turn(13.11,0,1,()=>{
    wall(0,9.76,0.064,0.936,ashlar,[cellar(1.404,1.162),cellar(5.026,0.872),cellar(8.64,0.941)],2053);
    const lights=[
      hung(1.454,0.949,1.69,3.509,'parted'),hung(1.471,0.884,4.827,6.854,'curtain'),
      hung(4.624,0.804,1.781,3.437,null),hung(5.098,0.852,4.761,6.797,'parted'),
      hung(6.508,0.701,2.919,4.255,'reed'),hung(8.734,0.841,1.673,3.49,'slat'),
      hung(8.653,0.844,4.769,6.787,'slat')];
    wall(0,9.76,0.936,eave,new M(0xd3cbbd,0.0215),lights,2058);
    for(const f of lights)rock(f.x,f,snow);
    drip(0,9.76,0,0.911,0.076,0.084,snow);
    for(const z of [7.127,7.226,7.34])drip(0,9.76,0,z,0.078+0.24*(z-7.127),0.091,east);
    for(let i=0;i<14;i++) {
      const x=0.199+i*0.716;
      B(x-0.093,-0.142,7.195,x+0.093,0.041,7.453,snow);
    }
    pipe(0.201,0,0.297,7.51,white);
    pipe(9.537,0,0.232,7.513,zinc);
    meter(6.972,0,1.615);
    line(6.968,-0.074,1.591,6.968,-0.074,4.742,0.018,steel,5);
  });
}
const steel=new M(0x767577,0.31);
function attic() {
  const high2=entry(3.752,0.917,7.593,9.661,{trim:gate,wood:true,split:9.293,depth:0.19});
  const high4=entry(9.545,0.879,7.589,9.658,{trim:sageGrey,wood:true,split:9.354,depth:0.19});
  crossRoof({
    eave,cap:crest,a:-0.143,b:13.253,west:2.343,east:10.718,innerW:4.829,innerE:8.183,
    fore:-0.968,front:-0.266,y0:2.572,y1:7.502,back:9.968,slopes:grey,membrane:felt,
    gables:[
      [cladding,hung(2.364,0.867,8.038,9.584,'slat'),white,-0.683],
      [cream,hung(10.695,0.871,8.061,9.607,'parted'),white,-0.576],
    ],
    frontCuts:[
      [5.619,0.709,-0.337,10.13,hung(5.619,0.681,7.798,9.068,'parted'),white,cream,null,9.317],
      [7.456,0.678,-0.349,10.166,hung(7.456,0.637,7.811,9.071,'slat'),white,cream,null,9.324],
    ],
    rearCuts:[
      [3.752,1.156,-0.049,10.551,high2,brickSide,cream,null,9.892],
      [7.482,0.864,-0.073,10.328,hung(7.482,0.751,7.802,9.32,'curtain'),white,white,null,9.563],
      [9.545,0.956,-0.096,10.496,high4,white,white,null,9.861],
    ],seed:2092,trim:cream,
  });
  // Two pots on the path side and rectangular skylight on no. 4.
  stack(0.489,3.21,7.696,9.852,redBed,0.587,0.723);
  stack(0.563,7.331,7.766,10.063,brickSide,0.595,0.708);
  stack(12.505,3.349,7.678,9.811,kitchen,0.615,0.771);
  stack(12.531,7.282,7.811,10.037,brickSide,0.67,0.795,snow);
  glassCap(4.412,4.959,0.669,0.938,crest);
  vent(6.934,4.474,crest,0.291,0.084,zinc);
  vent(7.036,5.392,crest,0.321,0.083,zinc);
}
// The setback kitchen body forms two high brick cheeks. Behind the
// kitchens is one low gabled addition with a separate masonry back door.
function kitchenWalls() {
  turn(13.111,9.745,2,()=>{
    wall(0,1.384,0.068,eave,east,[utility(0.714,0.719),bedroom(0.708,0.658,4.889,6.748)],2098);
    wall(1.384,10.88,7.246,eave,brickSide);
    wall(10.88,13.111,0.066,eave,west,[cellar(11.999,1.041),utility(12.013,0.986,1.587,3.48),
      hung(11.998,0.891,4.941,6.868,'slat')],4098);
  });
  turn(2.231,14.084,3,()=>{
    serviceWall(0,4.339,7.327,kitchen,[cellar(2.226,0.918),utility(1.377,0.842,1.596,3.275),
      hung(1.415,0.836,4.743,6.718,'curtain'),hung(3.19,0.653,4.921,6.491,'reed')],4101,[0.19]);
    meter(3.503,0,1.598);
  });
  turn(11.727,9.745,1,()=>{
    serviceWall(0,4.657,7.333,brickSide,[utility(1.192,0.974,1.562,3.267),rearDoor(3.241,0.921,gate,2.586),
      bedroom(1.168,0.922,4.781,6.689),hung(3.246,0.794,4.781,6.657,'slat')],2103,[4.432]);
    meter(2.033,0,1.697);
    intake(2.152,0,3.651,0.476,0.386,zinc);
  });
  turn(11.727,14.402,2,()=>{
    serviceWall(0,4.918,7.317,kitchen,[bedroom(1.664,0.927,4.589,6.682),
      sash(3.718,1.472,4.956,1.798,2,cream,{drape:'slat'})],2121,[],3.254);
    wall(0,1.011,0.061,3.254,brickSide,[],2123);
  });
  turn(6.809,14.402,3,()=>wall(0,0.318,3.275,7.323,brickSide));
  turn(6.809,14.084,2,()=>{
    serviceWall(0,4.578,7.339,kitchen,[hung(1.204,0.898,4.699,6.587,'reed'),
      bedroom(3.441,0.962,4.731,6.643)],4121,[],3.196);
    wall(4.107,4.578,0.077,3.205,brickSide);
  });
  // The open part of the low roof, beyond the west kitchen.
  const y=18.654;
  turn(2.702,y,3,()=>serviceWall(0,4.582,3.198,west,[rearDoor(0.993,0.898,gate),
    sash(3.107,1.501,1.051,1.657,2,white,{drape:'slat'})],4131,[4.392]));
  turn(10.716,14.401,1,()=>serviceWall(0,4.253,3.191,east,[utility(1.19,1.292,1.147,2.566),
    utility(3.124,0.826,1.509,2.582)],2131,[4.092]));
  turn(10.716,y,2,()=>{
    serviceWall(0,4.08,3.213,east,[rearDoor(1.134,0.945,gate),
      sash(2.905,1.282,1.161,1.476,2,white,{drape:null})],2133);
    serviceWall(4.08,8.014,3.216,west,[sash(6.149,2.332,1.082,1.583,3,white,{drape:'slat'})],4134);
  });
  turn(2.702,y,3,()=>flankGable(-0.134,2.153,4.65,3.207,4.071,cladding));
  turn(10.716,14.085,1,()=>flankGable(-0.078,2.416,4.704,3.207,4.071,cladding));
  turn(2.498,16.501,3,()=>gableRoof(0,0,8.444,3.218,4.092,4.658,grey,zinc));
  vent(3.746,15.889,3.868,0.569,0.123,zinc);
  B(10.739,14.082,0.052,12.133,19.944,0.141,concrete);
  B(2.63,y,0.033,10.773,20.166,0.137,sill);
  B(0.981,14.213,0.033,2.744,20.013,0.144,concrete);
  B(11.698,10.632,0.041,13.316,14.177,0.145,concrete);
}
function highDecks() {
  // The caps stop either side of the tall divider and leave the central
  // chimney uncovered. The rear stairwell aligns with the narrow landing.
  sheet(2.101,6.781,9.664,14.188,7.423,tar,0.884,zinc);
  sheet(6.766,11.839,9.665,14.512,7.429,tar,1.026,zinc);
  sheet(2.457,6.594,10.081,13.784,7.579,warm,0.147,umber);
  sheet(6.998,11.476,10.09,14.014,7.583,oak,0.144,shade);
  for(const x of [2.553,4.648,6.492,7.064,9.262,11.337]) {
    const end=x<6.7?13.749:13.994;
    B(x-0.051,10.087,7.411,x+0.053,end+0.033,7.534,umber);
  }
  for(const [x,d] of [[2.499,13.761],[11.399,13.991]]) {
    sideGuard(x,10.131,d,7.589,gate,1.021);
    for(const y of [10.191,11.956,d])B(x-0.047,y-0.046,7.451,x+0.047,y+0.046,8.713,gate);
    B(x-0.051,10.076,8.622,x+0.052,d+0.073,8.701,warm);
  }
  guard(2.476,6.577,13.722,7.585,1.029,gate);
  guard(7.044,11.451,13.939,7.588,1.032,gate);
  for (const [u,v,t] of [[2.457,6.592,13.723],[7.013,11.489,13.943]])
    B(u,t-0.065,8.604,v,t+0.073,8.679,warm);
  B(6.694,10.116,7.388,6.904,14.195,8.987,panels);
  for(let y=10.146;y<14.181;y+=0.143)
    B(6.681,y,7.593,6.915,y+0.013,8.99,shade);
  B(6.647,10.105,8.944,6.937,14.271,9.058,warm);
  stack(6.756,14.341,6.934,9.036,kitchen,0.637,0.817);
  // A narrow bench along the eastern balustrade and a planter inside
  // its opposite corner. No furniture interferes with either door swing.
  B(10.734,11.122,7.973,11.204,12.629,8.078,oak);
  for (const y of [11.221,12.542])B(10.802,y-0.043,7.58,11.128,y+0.044,8.002,shade);
  B(2.738,12.911,7.58,3.76,13.453,8.019,warm);
  B(2.707,12.867,7.998,3.812,13.491,8.078,oak);
  B(2.809,12.971,8.078,3.739,13.398,8.084,shade);
}
export function washingtonTwo() {
  group('华盛顿大道二号与四号 · Washington Ave 2 and 4');
  const f=westPorches.washington24;
  turn(f.x,f.y,0,()=>{
    street(f);
    sides();
    attic();
    kitchenWalls();
    highDecks();
  });
  gardenPaths(washingtonPaths.slice(13,15));
}
