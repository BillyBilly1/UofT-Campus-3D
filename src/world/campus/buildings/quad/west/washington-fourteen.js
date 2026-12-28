// Washington 14 / 16. The north panorama shows the light column on a
// brick pier between the two separate flights, white timber balusters,
// thin window pairs and the wide rake returning over the west eaves.
import { B, V, M, X, Y, Z, face, quad, line, group, turn, stroke, red, concrete } from '../../robarts/sussex-detail.js';
import { iron, zinc, brass, sill, downlight, intake, guard } from '../../robarts/huron-detail.js';
import { houseWall as wall, sash, directions, cellar, meter, drip, pipe, segment, sheet, treads,
  sideGuard, oak, fir, ashlar, tar, vent, jack, hip, triangle, gableRoof } from './fabric.js';
import { cream, white, grey, slate, slateB, shade, umber, stone, rain, redBed, brickSide, hung,
  utility, bedroom, rearDoor, streetWall, serviceWall, frontDoor, numbered, gardenPaths, verandaPier } from './washington-parts.js';
import { crossRoof, stack } from './washington-roof.js';
import { westPorches, washingtonPaths } from '../../../../../simulation/campus/quad-west.js';

const russet=red(0x984833), browns=red(0x884636), rose=red(0xa65239);
const frame=new M(0xe5dfcb,0.0218), leaf=new M(0x5d5d50,0.0218), seed=new M(0xafa483,0.0218);
const ecru=new M(0xddd1ac,0.0218), chestnut=new M(0x634d43,0.0218), plank=new M(0x7a7366,0.0218);
const belt=new M(0xb2a083,0.0212), block=new M(0x9c8d76,0.0216), capping=new M(0x8d8680,0.28);
const rolled=new M(0x7e7871,0.0214), silver=new M(0xbebdb5,0.314);
const eave=7.514, cap=10.511;
function pairs(l,r,y,m,low,high,s) {
  const mullion=high.map(([x,w,d])=>hung(x,w,4.707,6.838,d,white,{split:5.934}));
  const main=low.map(([x,w,d])=>hung(x,w,1.587,3.618,d,frame,{split:2.701}));
  wall(l,r,0.054,eave,m,[...mullion,...main],s,y);
  // Low heads are under the veranda. The upper lintels are in the
  // same brick as the soldier course, and the stone sills stand proud.
  for(const light of [...mullion,...main]) {
    const {x,z,low,r,trim}=light;
    const u=x-r-0.101,v=x+r+0.101;
    drip(u,v,y,low-0.158,0.169,0.106,belt);
    jack(x,y,z,2*r,browns,null,0.179);
    for(const k of directions) {
      const p=x+k*(r-0.015);
      B(p-0.049,y+0.006,low-0.027,p+0.049,y+0.074,z,trim);
      B(p-0.03,y-0.019,low-0.027,p+0.03,y+0.008,z,trim);
    }
    B(x-r-0.074,y-0.065,z,x+r+0.079,y+0.016,z+0.045,trim);
  }
  B(l,y-0.063,eave-0.276,r,y+0.098,eave-0.196,m);
  drip(l,r,y,eave-0.182,0.116,0.058,seed);
}
function south(f) {
  streetWall(0,0.536,eave,russet,[],1610);
  segment(0.536,0,1.397,-0.642,w=>streetWall(0,w,eave,russet,[
    hung(0.525,0.562,1.65,3.559,'parted',frame),hung(0.526,0.548,4.72,6.837,'slat')],1612));
  pairs(1.397,3.742,-0.642,russet,[[2.054,0.761,'slat'],[3.086,0.771,null]],
    [[2.027,0.789,'curtain'],[3.101,0.777,'curtain']],1618);
  segment(3.742,-0.642,4.577,0,w=>streetWall(0,w,eave,russet,[
    hung(0.533,0.551,1.654,3.574,null),hung(0.535,0.552,4.772,6.852,'slat')],1622));
  const sixteen=frontDoor(5.436,1.167,f.top,leaf,frame,false);
  const fourteen=frontDoor(7.431,1.178,f.top,chestnut,ecru,false);
  streetWall(4.577,6.412,eave,russet,[
    sixteen,hung(5.436,0.93,4.641,6.922,'slat',white,{split:5.918}),
  ],1624,0,belt);
  streetWall(6.412,8.325,eave,rose,[
    fourteen,hung(7.415,0.958,4.687,6.903,'parted',frame),
  ],1412,0,belt);
  numbered(sixteen,16,-1,1);
  numbered(fourteen,14,1,1);
  for(const [x,w,paint] of [[5.436,1.17,frame],[7.431,1.179,ecru]]) {
    for(const k of directions) {
      const a=x+k*0.356;
      B(a-0.024,0.049,1.766,a+0.025,0.111,3.089,paint);
      B(a-0.024,0.055,3.124,a+0.025,0.119,3.415,paint);
    }
    B(x-w*0.402,0.061,2.453,x+w*0.402,0.103,2.491,paint);
    B(x-w*0.421,0.063,1.772,x+w*0.421,0.128,1.831,paint);
  }
  B(6.341,-0.052,4.176,6.506,0.022,eave-0.064,browns);
  line(6.423,-0.077,4.356,6.423,-0.077,eave-0.097,0.041,rain);
  segment(8.325,0,9.232,-0.718,w=>streetWall(0,w,eave,rose,[
    hung(0.572,0.636,1.679,3.635,'reed',frame),hung(0.584,0.641,4.664,6.827,'reed')],1416));
  pairs(9.232,11.44,-0.718,rose,[[9.809,0.762,'curtain'],[10.842,0.755,'parted']],
    [[9.818,0.756,'parted'],[10.839,0.762,null]],1419);
  segment(11.44,-0.718,12.293,0,w=>streetWall(0,w,eave,rose,[
    hung(0.548,0.593,1.678,3.606,null),hung(0.546,0.596,4.747,6.811,'curtain')],1422));
  streetWall(12.293,12.913,eave,rose,[],1424);
  pipe(0.172,0,0.298,eave-0.087,rain);
  pipe(12.69,0,0.297,eave-0.092,silver);
}
// Spindle rail along the west run. Four turned beads on each post are
// separate from the rectangular bottom shoe, sloping cap and head.
function spindles(a,b,y,z) {
  const n=Math.ceil((b-a)/0.148);
  B(a,y-0.048,z+0.063,b,y+0.048,z+0.148,frame);
  B(a,y-0.061,z+0.777,b,y+0.061,z+0.842,frame);
  B(a-0.018,y-0.078,z+0.835,b+0.022,y+0.077,z+0.883,ecru);
  for (let i=0;i<n;i++) {
    const x=a+(i+0.5)*(b-a)/n;
    B(x-0.026,y-0.029,z+0.145,x+0.026,y+0.028,z+0.787,frame);
    for(const [h,w] of [[0.178,0.045],[0.231,0.04],[0.656,0.038],[0.72,0.048]])
      B(x-w,y-w,z+h,x+w,y+w,z+h+0.047,frame);
  }
}
function veranda(f) {
  const h=f.top;
  B(1.421,-2.841,0.058,11.418,-0.751,h-0.134,block);
  B(4.511,-1.182,0.069,8.311,0.022,h-0.114,block);
  treads(f,ecru,concrete);
  B(1.407,-2.834,h-0.157,4.567,-0.627,h-0.004,plank);
  B(8.264,-2.837,h-0.161,11.415,-0.702,h-0.004,plank);
  for(const [a,b] of [[1.435,4.567],[8.272,11.393]]) {
    for(let i=0;i<15;i++) face(new V(a,-2.785+i*0.146,h),X.scale(b-a),Y.scale(0.011),shade);
    drip(a,b,-2.831,h-0.187,0.053,0.098,seed);
    intake((a+b)/2,-2.842,0.482,0.748,0.321,zinc);
  }
  for(const x of [1.693,6.423,11.173]) {
    const y=-2.624,r=x===6.423?0.209:0.218;
    B(x-r,y-r,h-0.127,x+r,y+r,1.681,russet);
    B(x-r-0.04,y-r-0.043,1.659,x+r+0.04,y+r+0.041,1.763,ashlar);
    verandaPier(x,y,1.762,3.781,ecru);
  }
  spindles(1.837,4.589,-2.664,h);
  guard(8.239,11.16,-2.627,h,0.856,frame,0.144);
  for(const x of [4.569,8.272]) {
    B(x-0.078,-2.789,h-0.05,x+0.076,-2.624,h+0.88,ecru);
    B(x-0.101,-2.812,h+0.861,x+0.096,-2.607,h+0.919,frame);
  }
  sideGuard(1.66,-2.587,-0.607,h,frame,0.872);
  sideGuard(11.218,-2.601,-0.669,h,ecru,0.868);
  B(1.236,-2.871,3.776,11.543,-2.511,4.136,leaf);
  for(const [z,a] of [[3.779,0.069],[3.839,0.048],[4.037,0.052],[4.114,0.105]])
    drip(1.228,11.561,-2.872,z,a,0.045,z<3.862?seed:leaf);
  B(1.268,-2.861,4.132,11.579,0.019,4.161,frame);
  for (const x of [1.543,3.611,6.448,9.269,11.296])B(x-0.093,-2.684,3.923,x+0.093,-0.073,4.147,ecru);
  hip(1.147,11.708,-3.043,0.076,4.197,4.46,2.354,10.696,-0.622,-0.384,slateB,capping,leaf,0.118);
  for (const x of [5.447,7.393])downlight(x,-1.414,4.108,2.927,3.858);
  pipe(1.301,-2.817,0.312,4.17,leaf);
}

function flanks() {
  turn(0,9.987,3,()=>{
    serviceWall(0,9.993,eave,browns,[
      cellar(1.841,0.923),utility(1.831,0.779,1.659,3.512),bedroom(1.807,0.762,4.727,6.816),
      hung(4.374,0.738,2.879,4.647,'reed'),hung(4.359,0.727,5.492,6.803,null),
      utility(7.743,0.893,1.617,3.512),hung(7.721,0.92,4.859,6.881,'slat'),
    ],1633,[0.187]);
    meter(5.464,0,1.528);
    intake(8.371,0,0.608,0.742,0.378,capping);
    B(6.165,-0.055,0.059,6.407,0.032,eave-0.103,redBed);
  });
  turn(12.913,0,1,()=>{
    serviceWall(0,10.117,eave,brickSide,[
      cellar(2.561,0.845),utility(2.518,0.919,1.686,3.532),bedroom(2.509,0.948,4.745,6.821),
      utility(5.612,0.82,1.768,3.511),hung(5.74,0.736,4.511,6.418,'reed'),
      cellar(8.114,0.927),utility(8.197,0.896,1.663,3.48),bedroom(8.348,0.86,4.747,6.882),
    ],1433,[9.916]);
    meter(6.631,0,1.637);
  });
  turn(12.913,10.117,2,()=>{
    wall(0,2.03,0.056,eave,brickSide,[utility(1.001,0.812,1.641,3.498),bedroom(1.017,0.863)],1445);
    wall(2.03,6.516,7.189,eave,brickSide);
    intake(0.937,0,0.684,0.681,0.318,zinc);
  });
  turn(6.399,9.987,2,()=>{
    wall(0,4.531,7.234,eave,browns);
    wall(4.531,6.405,0.055,eave,browns,[hung(5.514,0.856,4.58,6.655,'slat')],1643);
  });
}
// One pale patch remains on this pitch through both 2015 and 2024.
// Sink the eye of the skylight below the lead curb on the actual rake.
function roofWindow(a,b,c,d) {
  const light=new M(0x8e9b9f,-7);
  const lip=new V(0.072,0,0.057), pane=new V(0.038,0,0.029);
  const floor=Z.scale(0.883);
  for(const [u,v] of [[a,b],[b,c],[c,d],[d,a]]) {
    quad(u.add(lip),v.add(lip),v.sub(floor),u.sub(floor),seed);
    const x=u.add(lip),y=v.add(lip);
    line(x.x,x.y,x.z,y.x,y.y,y.z,0.056,silver,6);
  }
  quad(a.sub(floor),b.sub(floor),c.sub(floor),d.sub(floor),shade);
  quad(a.add(pane),b.add(pane),c.add(pane),d.add(pane),light);
  line(a.x+0.051,(a.y+d.y)*0.5,a.z+0.036,b.x+0.051,(b.y+c.y)*0.5,b.z+0.036,0.026,frame,5);
}
function attic() {
  const g16=sash(2.468,1.089,8.148,1.376,2,frame,{drape:'curtain',room:1.263});
  const g14=sash(10.377,1.048,8.063,1.447,2,cream,{drape:'slat',room:1.196});
  crossRoof({
    eave,cap,a:-0.166,b:13.071,west:2.386,east:10.481,innerW:4.938,innerE:7.891,
    fore:-0.944,front:-0.206,y0:2.449,y1:7.435,back:10.269,slopes:grey,membrane:rolled,
    gables:[[russet,g16,frame,-0.651],[rose,g14,frame,-0.723]],
    frontCuts:[
      [5.607,0.609,-0.332,10.149,hung(5.607,0.751,7.945,9.194,null,white),frame,cream,null,9.402],
      [7.243,0.611,-0.345,10.173,hung(7.243,0.737,7.976,9.205,'slat'),frame,cream,null,9.411],
    ],
    rearCuts:[
      [3.359,0.882,-0.047,10.288,hung(3.359,0.937,7.856,9.239,'slat'),browns,frame,null,9.411],
      [6.452,0.948,-0.091,10.411,hung(6.452,0.91,7.895,9.284,'parted'),frame,white,null,9.47],
      [9.424,0.914,-0.121,10.307,hung(9.424,0.944,7.841,9.178,'reed'),browns,frame,null,9.362],
    ],seed:1467,web:false,trim:frame,eastLight:[12.176,12.831,2.048,3.303,roofWindow],
  });
  stack(0.713,2.752,7.721,9.908,russet,0.566,0.861);
  stack(0.667,6.926,7.734,9.949,browns,0.572,0.847);
  stack(12.421,7.029,7.701,9.867,rose,0.544,0.907);
}

function kitchens() {
  // Broad rolled roof. Unlike the next pair this has one straight north
  // coping with the side entry projecting to the east below the second
  // floor. Leave both corners of the taller building visible.
  turn(1.858,14.157,3,()=>{
    serviceWall(0,4.18,7.284,browns,[utility(1.161,0.792,1.518,3.244),
      hung(1.186,0.907,4.795,6.619,'slat'),hung(3.074,0.74,3.026,4.983,'reed')],1647,[0.195]);
    meter(2.247,0,1.56);
  });
  turn(10.904,10.107,1,()=>{
    serviceWall(0,4.61,7.293,brickSide,[
      utility(1.184,0.859,1.461,3.323),hung(1.209,0.904,4.644,6.613,'curtain'),
      utility(3.384,0.892,1.451,3.342),bedroom(3.419,0.928,4.719,6.574),
    ],1451,[0.195]);
    meter(2.276,0,1.672);
  });
  turn(10.904,14.717,2,()=>{
    serviceWall(0,4.526,7.295,brickSide,[hung(1.286,0.953,4.691,6.678,'parted'),
      bedroom(3.239,0.931,4.682,6.669)],1457,[],3.442);
  });
  turn(6.379,14.157,2,()=>{
    serviceWall(0,4.522,7.288,browns,[bedroom(1.238,0.938,4.602,6.547),
      hung(3.424,0.92,4.676,6.627,'reed')],1652,[],3.387);
    wall(3.731,4.526,0.053,3.402,browns);
  });
  turn(6.375,14.718,3,()=>wall(0,0.575,3.337,7.293,brickSide));
  sheet(1.714,6.408,9.932,14.301,7.352,rolled,1.081,capping);
  sheet(6.394,11.017,10.104,14.861,7.369,rolled,1.095,capping);
  for(const [x,y] of [[1.786,14.302],[10.944,14.867]]) {
    B(x-0.079,10.072,7.174,x+0.077,y,7.463,brickSide);
    B(x-0.102,10.081,7.445,x+0.101,y+0.016,7.522,silver);
  }
  B(6.297,10.085,7.235,6.48,14.864,7.503,russet);
  B(6.273,10.092,7.488,6.499,14.886,7.564,silver);
  B(1.811,14.119,7.291,6.461,14.294,7.51,silver);
  B(6.364,14.673,7.287,11.004,14.864,7.529,silver);
  vent(2.031,12.94,7.36,0.477,0.133,zinc);
  vent(4.511,13.918,7.353,0.313,0.124,rain);
}
function servicePorch() {
  // This side entrance projects 1.5 m beyond the line of the kitchen.
  // There is a shallow window return on the short northern face.
  wall(10.891,12.399,0.067,3.411,plank,[utility(11.668,0.678,1.473,2.76)],1460,14.71);
  turn(12.398,14.707,1,()=>serviceWall(0,1.804,3.409,plank,[rearDoor(0.909,0.962,fir)],1463));
  turn(12.398,16.511,2,()=>{
    wall(0,2.253,0.058,3.41,plank,[hung(1.237,1.078,1.201,2.721,'reed')],1465);
    pipe(0.176,0,0.287,3.427,rain);
  });
  sheet(10.066,12.506,14.636,16.632,3.487,capping,0.612,iron);
  B(12.39,14.626,3.334,12.519,16.657,3.467,frame);
  B(12.394,14.357,0.057,13.708,17.111,0.131,concrete);
}
function lowBack() {
  servicePorch();
  turn(10.154,16.505,1,()=>serviceWall(0,4.376,3.422,brickSide,[
    utility(1.463,0.889,1.169,2.726),utility(3.127,0.793,1.19,2.728),
  ],1471,[4.179]));
  turn(10.154,20.881,2,()=>{
    serviceWall(0,3.796,3.429,brickSide,[rearDoor(0.969,0.961,chestnut),
      sash(2.647,1.523,1.062,1.721,2,cream,{drape:'parted'})],1476,[3.584]);
    B(-0.007,-1.114,0.062,3.836,0.031,0.123,concrete);
  });
  sheet(6.339,10.267,14.673,20.989,3.503,rolled,0.938,capping);
  B(10.136,16.572,3.349,10.263,20.991,3.665,brickSide);
  B(10.116,16.554,3.649,10.289,21.016,3.716,silver);
  B(6.369,20.926,3.438,10.191,21.016,3.558,zinc);
  vent(8.933,18.474,3.505,0.372,0.097,capping);
  turn(2.617,16.968,3,()=>serviceWall(0,2.82,3.365,browns,[
    hung(1.491,1.176,1.233,2.757,'reed'),
  ],1662,[2.596]));
  sheet(2.507,6.383,14.127,16.971,3.434,rolled,1.106,capping);
  turn(2.615,21.234,3,()=>{
    serviceWall(0,4.292,3.343,browns,[
      hung(1.213,0.858,1.156,2.704,'reed'),rearDoor(3.004,0.971,leaf),
    ],1666,[0.186]);
    triangle(2.13,0,3.336,2.327,0.822,plank);
    intake(2.136,-0.04,3.674,0.675,0.292,rain);
  });
  turn(6.371,16.935,1,()=>{
    wall(0,4.305,3.282,3.443,browns);
    wall(3.943,4.305,0.062,3.326,browns);
    triangle(2.162,0,3.349,2.324,0.809,plank);
  });
  turn(6.371,21.234,2,()=>{
    serviceWall(0,3.757,3.34,browns,[hung(0.979,0.898,1.187,2.849,'slat'),
      hung(2.748,0.929,1.174,2.842,'curtain')],1672,[0.188]);
  });
  turn(2.452,19.103,3,()=>gableRoof(0,0,4.044,3.342,4.161,4.639,slate,zinc,0.188));
  B(1.286,16.436,0.052,2.661,21.28,0.134,concrete);
  B(2.63,21.253,0.052,6.428,22.326,0.128,ashlar);
}
export function washingtonFourteen() {
  group('华盛顿大道十四号与十六号 · Washington Ave 14 and 16');
  const f=westPorches.washington1416;
  turn(f.x,f.y,0,()=>{
    south(f);
    veranda(f);
    flanks();
    attic();
    kitchens();
    lowBack();
  });
  gardenPaths(washingtonPaths.slice(24,26));
}
