// Service extension at 673A Spadina. The long blue-grey return is
// partially visible through the canopy in film 163 at 1500.9 s. Its
// height beneath the tree and all the openings in the rear are estimates.
import {B,M,turn,line} from '../../robarts/sussex-detail.js';
import {cut,entry,sign,iron,zinc,downlight,intake} from '../../robarts/huron-detail.js';
import {houseWall as wall,drip,sheet,vent,pipe,tar,meter} from './fabric.js';
import {drive} from './washington-lane.js';

const render=new M(0xaba9a3,0.0214),grey=new M(0x838280,0.0214);
const joint=new M(0x585758,0.0214),apron=new M(0x686665,0.0216);
const flashing=new M(0x4a4a4c,0.324),dark=new M(0x303136,0.288),strip=new M(0x84888b,0.318);
const drain=new M(0x878989,0.337),zebra=new M(0x9c9d9d,0.219);
const x=0.328,d=15.501,w=6.923,old=10.454,h=9.424;
function narrow(c,low,high,drape,v=0.885){
  return cut(c,v,low,high,{trim:dark,depth:0.19,count:1,split:low+0.713,room:1.316,drape});
}
function eastDoor(){
  turn(w,d,2,()=>{
    const l=w-x;
    const openings=[entry(1.227,1.104,0.193,2.55,{wood:true,trim:dark,depth:0.272}),
      cut(3.711,1.261,1.143,2.425,{count:2,split:0,drape:'reed',trim:dark,depth:0.202}),
      narrow(2.457,3.994,5.775,'slat',1.14),narrow(4.951,3.955,5.789,'parted',1.002),
      narrow(2.433,7.113,8.848,'parted',1.11),narrow(4.999,7.116,8.893,'closed',0.981)];
    wall(0,l,0.09,h,grey,openings,6739);
    for(const f of openings.slice(1))drip(f.x-f.r-0.056,f.x+f.r+0.057,0,f.low-0.061,0.092,0.069,flashing);
    for(const z of [3.217,6.187])drip(0,l,0,z,0.046,0.071,joint);
    B(0,-0.029,0.092,0.59,0.007,0.328,apron);
    B(1.871,-0.034,0.085,l,0.018,0.343,apron);
    B(0.459,-0.597,0.083,1.959,0.053,0.193,render);
    B(0.427,-0.719,2.718,1.994,0.211,2.843,flashing);
    downlight(1.205,-0.398,2.708,2.564,2.32);
    pipe(5.814,0,0.504,h,drain);
    intake(5.032,0,1.927,0.71,0.554,flashing);
    meter(2.612,-0.059,1.587);
    B(5.918,-0.226,0.521,6.326,0.036,1.834,strip);
    B(5.959,-0.241,0.587,6.271,-0.171,1.793,zebra);
    for(const m of [6.043,6.123])line(m,-0.092,1.804,m,-0.092,4.161,0.023,strip);
  });
}
function northWall(){
  turn(x,d,3,()=>{
    const u=d-old;
    const glass=cut(1.246,1.238,0.826,2.492,{count:2,drape:'reed',split:2.103,trim:dark,depth:0.215});
    const door=entry(3.802,1.102,0.218,2.539,{trim:dark,wood:true,depth:0.201});
    const f=[glass,door,narrow(1.186,3.789,5.663,'parted',1.193),narrow(3.967,3.826,5.723,'slat'),
      narrow(1.172,7.064,8.842,'curtain',1.198),narrow(3.989,7.043,8.844,'parted')];
    wall(0,u,0.077,h,render,f,6741);
    B(0,-0.069,0.064,3.203,0.016,0.415,apron);
    B(4.414,-0.069,0.068,u,0.022,0.411,apron);
    for(const z of [3.191,6.188])B(0,-0.051,z,u,0.154,z+0.089,joint);
    B(3.036,-0.683,0.072,4.561,0.088,0.218,grey);
    B(2.979,-0.824,2.728,4.632,0.083,2.856,flashing);
    B(2.998,-0.142,1.408,3.217,0.016,1.859,flashing);
    B(2.578,-0.038,2.199,3.102,0.012,2.444,iron);
    sign('673A',2.844,-0.052,2.249,0.401,0.133,zebra);
    downlight(3.792,-0.416,2.719,2.787,2.311);
    pipe(0.325,0,0.273,h,drain);
  });
}
function lid(){
  sheet(x-0.018,w+0.026,old-0.017,d+0.048,h,tar,0.943,flashing);
  for(const a of [x,w]){
    B(a-0.082,old,h-0.082,a+0.088,d,h+0.148,grey);
    B(a-0.118,old-0.042,h+0.109,a+0.134,d+0.053,h+0.197,flashing);
  }
  for(const a of [d,old]){
    B(x,a-0.088,h-0.094,w,a+0.094,h+0.148,render);
    B(x-0.132,a-0.112,h+0.13,w+0.133,a+0.12,h+0.208,flashing);
  }
  vent(5.856,11.763,h+0.002,0.572,0.145,zinc);
  B(1.011,11.053,h-0.037,2.224,12.158,h+0.423,strip);
  B(0.962,10.986,h+0.383,2.288,12.226,h+0.482,flashing);
  B(1.028,11.024,h+0.449,2.238,12.169,h+0.514,drain);
  // Short duct rising beside the older, lower membrane.
  B(2.412,9.373,8.166,3.29,10.453,h+0.119,drain);
  B(2.448,9.402,h+0.043,3.242,10.498,h+0.237,strip);
  for(const z of [8.418,8.927,9.318])B(2.396,9.357,z,3.301,10.469,z+0.062,flashing);
  intake(2.871,9.361,8.584,0.633,0.408,flashing);
}
export function kitchenWing(){
  northWall();eastDoor();lid();
  turn(w,old,1,()=>wall(0,d-old,0.073,h,grey,[
    narrow(3.986,7.971,8.919,'reed',0.561)],6742));
  turn(x,old,0,()=>{
    wall(0,w-x,8.209,h,grey,[],6743);
    drip(0,w-x,0,8.344,0.171,0.069,flashing);
  });
  B(-0.011,old-0.043,0.086,x+0.006,old+0.197,8.399,render);
  B(w-0.006,old-0.039,0.098,w+0.255,old+0.214,8.369,grey);
  drive(-4.985,old,-0.041,16.307,0.168,1);
  drive(-0.085,old,x,15.594,0.171,2);
  drive(0.006,d-0.026,6.912,16.336,0.168,3);
}
