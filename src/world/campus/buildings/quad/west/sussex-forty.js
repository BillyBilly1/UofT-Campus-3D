// 40 Sussex. Dark painted masonry and timber. The 2016 HPS view shows a
// bottom rail, a freestanding U of T board, two different doorways and
// a narrow return facing the front path. The UFH photograph is a second
// view from below the gable to the west, confirming the wall plaque.
import { B,M,V,X,Y,Z,group,turn,line,stroke,face,quad,arch,red } from '../../robarts/sussex-detail.js';
import { ivory,iron,cut,entry,zinc,sill,brass,sign,downlight,guard,bed,intake } from '../../robarts/huron-detail.js';
import { houseWall as wall,sash,drip,directions,segment,cellar,pipe,meter,sheet,treads,tar,
  vent,ashlar,sideGuard } from './fabric.js';
import { white,cream,shade,sage,slate,grey,rain,hung,utility,serviceWall,flankGable,
  valleyRoof,frontDoor,numbered,rearDoor } from './washington-parts.js';
import { stack,glassCap } from './washington-roof.js';
import { drive,woodFence } from './washington-lane.js';
import { straight,archRing,boxCooler } from './sussex-leads.js';
import { westPorches } from '../../../../../simulation/campus/quad-west.js';

const colour=red(0x424247),jamb=red(0x343538),joint=new M(0x5b5959,0.0214);
const wood=new M(0x48484b,0.0218),lead=new M(0x37393c,0.395);
const post=new M(0x534343,0.0218),indigo=new M(0x263049,0.346),almond=new M(0xe2ddd0,0.163);
const sashPaint=new M(0xe0d7bb,0.0218),trim=new M(0xdbd3bc,0.0212);
const back=red(0x874735),painted=red(0x635a59),weathered=red(0x91513d);
const concrete=new M(0xb0aaa3,0.0214),cap=new M(0x9e968d,0.0214),clay=new M(0x583831,0.0218);
const eave=8.239,roof=12.157,mid=4.223,bay=1.499;
const f=westPorches.sussex40,g=westPorches.sussex40side;

function stained(x,z,r,h){
  const glass=new M(0x643733,-1.145);
  const n=16,a=new V(x,0.23,z);
  const node=i=>new V(x+(r-0.079)*Math.cos(i*Math.PI/n),0.23,z+(h-0.07)*Math.sin(i*Math.PI/n));
  for(let j=0;j<n;j++){
    const l=node(j),q=node(j+1);
    if(j===4||j===11)quad(a,l,q,q,glass);
    if(j>0&&j%2===0)stroke(l.x,0.151,l.z,x+(l.x-x)*0.146,z+0.052,0.009,lead);
  }
  line(x,0.23,z+0.122,x,0.138,z+0.122,0.094,lead,14);
  line(x,0.137,z+0.122,x,0.132,z+0.122,0.079,new M(0x32576b,-1.162),14);
}
function parlor(x,t){
  const z=t?5.251:1.73,high=t?7.241:3.881;
  const win=cut(x,2.135,z,high,{rise:0.376,trim:sashPaint,split:high-0.009,depth:0.177,drape:t?'parted':'reed',use:'office'});
  const holes=[win];
  if(!t)holes.push(cellar(x,1.456,0.413,0.654,2,wood));
  wall(x-bay,x+bay,t?4.665:0.064,t?eave:4.668,colour,holes,4001+t);
  B(x-1.192,-0.123,z-0.146,x+1.193,0.065,z,trim);
  archRing(x,1.0675,high,0.376,0.312,jamb,joint);
  B(x-1.131,0.056,high-0.042,x+1.132,0.195,high+0.018,sashPaint);
  for(const k of directions){
    const u=x+0.622*k;
    B(u-0.047,0.049,z,u+0.048,0.159,high,sashPaint);
    B(u-0.069,0.024,high-0.116,u+0.072,0.087,high,white);
    B(u-0.064,0.028,z,u+0.064,0.096,z+0.083,cream);
    const a=k<0?x-0.996:u+0.038,b=k<0?u-0.041:x+0.994;
    B(a,0.087,z+1.026,b,0.173,z+1.091,sashPaint);
  }
  if(t)B(x-0.593,0.084,6.258,x+0.589,0.163,6.311,sashPaint);
  stained(x,high,1.067,0.376);
  drip(x-bay,x+bay,0,4.637,0.167,0.086,wood);
  drip(x-bay,x+bay,0,4.714,0.113,0.063,lead);
}
function broadBay(){
  parlor(mid,0);parlor(mid,1);
  for(const k of directions){
    const u=mid+k*bay,p=mid+2.412*k;
    const seg=k<0?[p,1.068,u,0]:[u,0,p,1.068];
    segment(...seg,w=>{
      // The lower bay is solid brick on both returns.
      const x=w*0.5;
      wall(0,w,0.053,eave,colour,[cut(x,0.789,5.286,7.261,{rise:0.412,split:6.237,trim:sashPaint,
        drape:k>0?'reed':null,depth:0.186,use:'office'})],4010+k);
      archRing(x,0.394,7.261,0.412,0.192,jamb,joint);
      B(x-0.41,0.078,7.221,x+0.414,0.197,7.278,sashPaint);
      B(x-0.478,-0.102,5.171,x+0.484,0.081,5.289,trim);
      if(k>0)boxCooler(x,5.327,0.698,0.49);
      for(const [z,d] of [[1.23,0.098],[3.822,0.078],[3.908,0.109],[4.637,0.131],[4.714,0.15]])
        drip(-0.031,w+0.031,0,z,d,0.084,z<4?jamb:wood);
      if(k<0) {
        B(0.197,-0.109,2.332,w-0.192,0.021,3.057,almond);
        sign('CENTRE FOR',x,-0.118,2.761,0.611,0.093,indigo);
        sign('SPORT POLICY STUDIES',x,-0.118,2.563,0.922,0.085,indigo);
        sign('40',0.187,-0.092,3.096,0.211,0.135,brass);
      }
    });
    B(u-0.112,-0.091,4.292,u+0.107,0.074,eave,jamb);
    for(let i=0;i<4;i++)B(u-0.067-i*0.017,-0.084-i*0.023,4.208+i*0.081,u+0.068+i*0.017,
      0.027,4.281+i*0.081,jamb);
  }
  for(const [a,b] of [[mid-bay,mid-1.068],[mid+1.068,mid+bay]]){
    drip(a,b,0,3.818,0.083,0.076,jamb);
    drip(a,b,0,3.903,0.11,0.082,jamb);
  }
  drip(mid-bay,mid+bay,0,1.234,0.108,0.087,jamb);
}
function entrances(){
  const c=0.959;
  // Brick arcade opens all the way to the set-back storm door.
  turn(0,1.062,0,()=>{
    const upper=cut(c,0.991,5.328,7.144,{rise:0.471,trim:sashPaint,depth:0.164,split:6.181,drape:'slat'});
    wall(0,1.836,0.073,eave,colour,[cut(c,1.455,1.112,3.559,{rise:0.798,empty:true}),upper],4003);
    archRing(c,0.728,3.559,0.798,0.205,jamb,joint);
    arch(c,0.041,3.559,0.727,0.798,0.116,1.48,jamb,false,26,jamb);
    archRing(c,0.496,7.144,0.471,0.169,colour,joint);
    B(0.363,-0.116,5.209,1.559,0.11,5.331,trim);
    B(0.455,0.076,7.108,1.475,0.194,7.164,sashPaint);
    stained(c,7.144,0.5,0.471);
    for(const u of [0.177,1.75])B(u-0.058,0,1.291,u+0.061,1.58,3.597,jamb);
    for(const t of [3.481,3.547,4.662,4.747])drip(0,t>4?1.864:0.241,0,t,0.117,0.074,jamb);
    drip(0,1.924,0,4.724,0.26,0.049,lead);
    pipe(0.171,-0.039,4.862,eave,rain);
  });
  turn(0,f.rear,0,()=>{
    const door=frontDoor(0.977,1.357,f.top,clay,wood,false);
    wall(0.033,1.808,0.072,4.496,jamb,[door],4004);
    numbered(door,40,-1,0);
    for(const k of directions) {
      const x=0.978+k*0.439;
      B(x-0.032,0.024,f.top,x+0.041,0.162,3.827,wood);
      B(x-0.061,0.013,3.317,x+0.061,0.087,3.401,wood);
    }
    downlight(0.969,-0.493,4.276,2.202,2.706);
  });
  const edge=mid+2.41;
  turn(0,g.rear,0,()=>{
    const door=entry(7.228,0.947,g.top,3.192,{split:2.817,trim:white,wood:true});
    wall(edge,g.b,0.047,7.201,jamb,[door,hung(7.236,0.961,4.421,6.593,'reed',cream)],4011);
    B(6.67,-0.049,4.336,7.792,0.023,4.418,wood);
    B(6.571,-0.158,7.169,7.916,0.611,7.336,lead);
    B(edge,-0.476,0.049,edge+0.1,0.146,eave,colour);
    pipe(6.679,-0.451,0.283,eave,rain);
    downlight(7.24,-0.138,3.529,1.376,1.856);
  });
  treads(f,iron,concrete);
  treads(g,wood,post,false);
  B(f.a,f.front,0.067,f.b,f.rear,f.top-0.142,cap);
  B(g.a+0.029,g.front+0.016,0.076,g.b-0.051,g.rear,g.top-0.126,post);
  guard(0.037,0.218,f.front,f.top,0.873,iron);
  sideGuard(0.083,0.136,1.131,f.top,iron);
  for(const k of directions){
    const a=0.999+0.863*k;
    line(a,f.front-1.742,1.079,a,f.front,2.085,0.022,iron,5);
    for(let i=0;i<6;i++){
      const p=f.front-i*0.291-0.137,z=f.top-i*f.rise;
      line(a,p,z-0.2,a,p,z+0.786,0.014,iron,5);
    }
  }
  drive(0.219,-8.464,1.741,-1.461,0.143,1);
  drive(6.717,-8.445,7.849,-0.039,0.144,1);
  drive(7.866,-8.441,8.79,19.776,0.137,1);
  bed(2.333,-0.923,3.509,-0.337,0.18,1.298,41);
  bed(5.212,-0.926,6.507,-0.331,0.18,1.502,45);
}
// From HPS Figure 27, the curbside board stood to the east of the walk.
function tablet(){
  const x=3.092,y=-6.197;
  for(const k of directions){
    const c=x+k*0.791;
    line(c,y,0.124,c,y,0.237,0.131,lead,10);
    line(c,y,0.231,c,y,0.369,0.089,lead,10,0.064);
    B(c-0.049,y-0.064,0.351,c+0.049,y+0.065,2.365,indigo);
    B(c-0.063,y-0.081,2.334,c+0.064,y+0.082,2.379,lead);
  }
  for(const [a,b] of [[0.487,0.703],[0.736,1.936],[1.97,2.316]]){
    B(x-0.767,y-0.028,a,x+0.767,y+0.043,b,almond);
    B(x-0.773,y-0.036,a-0.027,x+0.77,y+0.052,a,indigo);
  }
  sign('UNIVERSITY OF',x,y-0.042,2.192,0.644,0.074,indigo);
  sign('TORONTO',x,y-0.042,2.042,0.732,0.119,indigo);
  sign('40 SUSSEX AVE',x,y-0.042,1.471,1.212,0.121,indigo);
  sign('FACULTY OF KINESIOLOGY AND',x,y-0.042,1.216,1.344,0.084,indigo);
  sign('PHYSICAL EDUCATION',x,y-0.042,1.079,1.093,0.092,indigo);
  sign('40 SUSSEX AVE',x,y-0.042,0.534,0.908,0.091,indigo);
}
function streetRoof(){
  const ridge=4.923,end=10.754,x=mid;
  const light=sash(x,1.708,8.532,1.356,2,cream,{split:9.243,drape:'parted'});
  valleyRoof(-0.133,6.824,0.827,ridge,null,eave,roof,slate,[
    [x,2.382,-0.091,11.714,light,colour,cream,null],
  ],4061,cream);
  const capRear=7.113;
  sheet(-0.133,6.824,ridge,capRear,roof,concrete,1.176,rain);
  turn(6.691,end,2,()=>{
    const q=1.573;
    valleyRoof(-0.133,6.824,0,end-capRear,null,eave,roof,slate,[
      [q,1.606,-0.107,11.406,sash(q,1.603,8.694,1.475,2,cream,{drape:'reed'}),weathered,
        cream,null,10.357],
    ],4081,shade);
  });
  B(mid-2.367,-0.192,eave-0.107,mid+2.364,1.13,eave-0.019,wood);
  // A pair of thin pendants frame the painted timber under the gable.
  for(const k of directions){
    const u=x+k*1.379;
    B(u-0.062,-0.183,7.742,u+0.061,0.112,9.631,cream);
    stroke(u,-0.207,8.162,x+k*2.294,8.353,0.353,sashPaint,0.219);
    stroke(x+k*2.348,-0.369,8.157,x,11.608,0.32,cream,0.214);
    stroke(x+k*2.269,-0.403,8.107,x,11.483,0.077,sashPaint,0.089);
    stroke(x+k*2.42,-0.414,8.293,x,11.804,0.068,rain,0.09);
    B(u-0.097,-0.191,7.949,u+0.091,0.05,8.042,white);
    B(u-0.128,-0.189,8.029,u+0.137,0.041,8.083,sashPaint);
  }
  B(x-1.175,-0.203,8.373,x+1.175,0.051,8.512,sashPaint);
  for(let i=0;i<32;i++) {
    const v=q=>new V(x-1.134+q*0.071,-0.19,8.384-0.095*(1-Math.cos(q*Math.PI/8)));
    const a=v(i),b=v(i+1);
    quad(a,b,new V(b.x,b.y,8.429),new V(a.x,a.y,8.429),cream);
  }
  boxCooler(x-0.417,8.585,0.712,0.511);
  function wallTop(s){
    const r=s<0?end-capRear:ridge-0.827;
    const t=r+capRear-ridge;
    const a=new V(0,0,eave),b=new V(end-0.827,0,eave);
    const p=new V(r,0,roof),q=new V(t,0,roof);
    quad(a,b,q,p,s<0?painted:back);
    stroke(0,-0.081,eave-0.113,r,roof-0.1,0.193,shade,0.128);
    B(r,-0.096,roof-0.181,t,0.089,roof,flashing);
    stroke(t,-0.096,roof-0.083,end-0.827,eave-0.079,0.161,shade,0.118);
  }
  const flashing=new M(0x73605a,0.347);
  turn(0,end,3,()=>wallTop(-1));
  turn(6.638,0.827,1,()=>wallTop(1));
  stack(0.439,3.733,9.229,12.156,weathered,0.573,0.891);
  stack(5.925,3.46,9.454,12.526,weathered,0.629,0.956);
  vent(3.014,6.357,roof,0.468,0.142,flashing);
  vent(2.458,6.354,roof,0.291,0.087,rain);
  B(0.01,10.568,7.986,6.663,10.778,8.267,back);
}
function side(){
  const d=10.771;
  turn(0,d,3,()=>{
    serviceWall(0,d-1.048,eave,painted,[
      hung(1.85,0.843,5.314,7.114,'reed',cream),utility(1.857,0.832,1.794,3.551),
      hung(4.663,0.831,3.172,5.662,'reed',cream),utility(7.546,0.762),
    ],4041,[0.219,9.397]);
  });
  turn(6.637,1.513,1,()=>{
    wall(0,d-1.51,7.082,eave,back,[],4042);
  });
  turn(7.77,1.528,1,()=>{
    serviceWall(0,d-1.53,7.208,painted,[
      utility(1.617,0.751,1.672,3.23),hung(1.608,0.761,4.553,6.474,'slat',cream),
      utility(4.488,0.827,1.687,3.436),hung(4.503,0.852,4.538,6.519,'parted',cream),
      utility(7.482,0.971,2.618,4.659),cellar(7.479,0.864),cellar(1.622,0.823),
    ],4043,[0.151,8.992]);
    meter(3.012,0,1.588);
    intake(8.269,0,1.441,0.412,0.281);
  });
  sheet(6.598,7.93,1.453,d+0.102,7.245,tar,0.678,rain);
  for(const z of [7.095,7.243])B(7.756,1.481,z,7.899,d+0.054,z+0.082,lead);
  turn(7.776,d,2,()=>{
    serviceWall(0,1.149,7.222,painted,[utility(0.586,0.683,1.913,3.673)],4045,[0.139]);
    serviceWall(1.149,2.55,eave,weathered,[utility(1.792,0.816,1.987,3.732),hung(1.788,0.846,5.17,7.053,'reed')],4046,[2.374]);
    wall(2.541,7.772,7.318,eave,weathered,[],4047);
  });
}
function kitchen(){
  const p=10.756,q=16.548,d=20.604,a=5.217,b=4.314,h=7.507;
  turn(a,p,1,()=>{
    serviceWall(0,q-p,h,back,[
      utility(1.315,0.916,1.738,3.379),hung(1.326,0.911,4.819,6.757,'reed'),
      utility(3.915,0.822,1.691,3.398),hung(3.891,0.846,4.74,6.788,'slat'),
    ],4049,[0.234,5.603]);
    meter(2.625,0,1.582);intake(4.71,0,0.846,0.441,0.303);
  });
  turn(a,q,2,()=>serviceWall(0,a-b,h,weathered,[],4050,[0.443]));
  turn(b,q,1,()=>{
    serviceWall(0,d-q,h,weathered,[
      utility(0.949,0.869,1.817,3.409),
      hung(0.942,0.849,4.897,6.627,'slat',cream),hung(2.981,0.841,5.103,6.679,null,cream),
    ],4051,[3.801]);
  });
  turn(0,d,3,()=>{
    serviceWall(0,d-p,h,back,[
      hung(1.136,0.976,4.738,6.441,'reed',cream),utility(1.167,0.954),
      hung(4.567,0.823,3.04,4.761,'reed'),
      utility(7.846,0.96),hung(7.828,0.933,4.951,6.652,'parted',cream),
    ],4052,[0.244,8.951]);
  });
  turn(b,d,2,()=>{
    serviceWall(0,b,h,weathered,[
      rearDoor(1.042,0.951,wood,2.79),utility(3.147,1.121,1.603,3.246),
      hung(1.042,0.896,4.576,6.492,'parted'),hung(3.149,0.951,4.576,6.504,'reed'),cellar(3.147,0.969),
    ],4053,[0.187,4.105]);
    meter(2.139,0,1.312);
    intake(2.208,0,2.926,0.437,0.302);
  });
  sheet(-0.034,a+0.111,p-0.063,q+0.022,h,gravel,1.227,rain);
  sheet(-0.035,b+0.084,q+0.023,d+0.114,h,gravel,1.227,rain);
  for(const [x,u,v] of [[0,p,d],[a,p,q],[b,q,d]]){
    B(x-0.082,u,h-0.172,x+0.083,v,h+0.237,back);
    B(x-0.106,u,h+0.213,x+0.106,v,h+0.29,rain);
  }
  for(const [x,u,v] of [[0,b,d],[b,a,q]]){
    B(x,v-0.072,h-0.161,u,v+0.092,h+0.225,weathered);
    B(x,v-0.13,h+0.219,u,v+0.125,h+0.29,zinc);
  }
  stack(2.328,14.89,h,8.764,back,0.782,1.417);
  B(1.915,10.781,h,2.811,14.51,8.234,back);
  B(1.872,10.785,8.193,2.866,14.581,8.309,rain);
  glassCap(3.873,13.064,0.739,1.194,h);
  vent(1.26,18.192,h,0.678,0.153,zinc);
  vent(3.688,18.249,h,0.342,0.117,iron);
  drive(2.493,d-0.083,4.498,26.097,0.142,1);
  drive(4.472,q-0.047,7.864,d+1.311,0.141,0);
  woodFence(4.638,d+1.441,4.637,25.696,1.734);
}
const gravel=new M(0x817b74,0.0214);
export function sussexSport(){
  group('苏塞克斯大街四十号运动政策研究中心 · 40 Sussex Avenue Centre for Sport Policy Studies');
  turn(f.x,f.y,0,()=>{
    broadBay();entrances();tablet();streetRoof();side();kitchen();
  });
}
