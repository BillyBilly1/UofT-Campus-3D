// 43 and 45 Sussex. The angled inner faces of the street bays are
// shallow on the municipal drawing but stand clear in the 2011 ortho.
// Figure 29 in the 2024 HPS shows the blank east gable end, profile
// of the white cornice, porch and oval glazing under winter branches.
import { B,V,M,X,Y,Z,group,turn,line,stroke,red,face,quad,arch } from '../../robarts/sussex-detail.js';
import { cut,entry,iron,zinc,sill,ivory,downlight,guard,sign,brass,intake } from '../../robarts/huron-detail.js';
import { houseWall as wall,segment,directions,drip,jack,treads,sideGuard,cellar,vent,pipe,tar,meter,sheet } from './fabric.js';
import { cream,hung,white,rain,utility,stone } from './washington-parts.js';
import { drive,woodFence,catchBasin } from './washington-lane.js';
import { westPorches } from '../../../../../simulation/campus/quad-west.js';
import { openPot } from '../../flues.js';
const brick=red(0x8f4735),deep=red(0x78372e),wash=red(0x964437),clay=red(0x995038),inner=red(0x804738);
const tan=new M(0x947c63,0.0216),jamb=new M(0xd7d0c3,0.0218),tile=new M(0xae9c7e,0.0216);
const lead=new M(0x73716e,0.331),chalk=new M(0xf0ebde,0.0218),lintel=new M(0xb8a88a,0.0212);
const metal=new M(0x423f3b,0.349),reed=new M(0x869198,0.0218),pale=new M(0xcdc2ab,0.0214);
const ochre=new M(0x9b724c,0.0218),oak=new M(0x5c3023,0.0218),cedar=new M(0x6e3930,0.0218);
const black=new M(0x292c32,0.239),grey=new M(0x504d50,0.0213);
const f=westPorches.sussex43,g=westPorches.sussex45;
const w=12.978,side=2.947,d=12.38,y=f.rear,h=9.146,left=0.762,right=12.239;

function canopy(a,b){
  const len=b-a;
  // A continuous folded rim. Block modillions sit below two narrow
  // boards and an outward leaning drip at the lower face of the apron.
  B(a,-0.065,h-0.789,b,0.103,h-0.532,deep);
  drip(a,b,0,h-0.577,0.102,0.164,cream);
  B(a,-0.141,h-0.472,b,0.1,h-0.262,jamb);
  const n=Math.ceil(len/0.307);
  for(let i=0;i<n;i++){
    const x=a+(i+0.5)*len/n;
    B(x-0.077,-0.24,h-0.481,x+0.067,0.087,h-0.231,white);
    B(x-0.082,-0.252,h-0.279,x+0.091,0.068,h-0.201,chalk);
  }
  B(a-0.039,-0.287,h-0.229,b+0.031,0.319,h-0.062,chalk);
  B(a-0.071,-0.325,h-0.138,b+0.059,0.401,h+0.043,white);
  B(a-0.058,-0.352,h+0.041,b+0.057,0.517,h+0.129,rain);
  B(a-0.039,-0.289,h+0.131,b+0.041,0.484,h+0.189,white);
}
function plinth(len,paint){
  B(0,-0.049,0.056,len,0.066,0.299,tan);
  drip(0,len,0,4.487,0.051,0.061,paint);
  for(const z of [1.414,5.426])drip(0,len,0,z,0.059,0.048,deep);
}
function trim(p,m) {
  const x=p.x,r=p.r,a=x-r,b=x+r;
  jack(x,0,p.z,p.r*2,m,null,0.289);
  B(a-0.16,-0.117,p.low-0.174,b+0.16,0.059,p.low-0.057,lintel);
  drip(a-0.137,b+0.129,0,p.low-0.106,0.139,0.066,pale);
  B(a-0.069,-0.079,p.z-0.036,b+0.069,0.087,p.z+0.117,jamb);
  B(a,-0.132,p.z+0.064,b,-0.023,p.z+0.147,white);
  for(const u of [a,b]){
    B(u-0.046,-0.029,p.low+0.018,u+0.047,0.117,p.z+0.092,white);
    B(u-0.029,0.055,p.low,u+0.029,0.143,p.z,chalk);
  }
  B(a,0.056,p.split-0.039,b,0.185,p.split+0.033,white);
}
function streetBays(){
  // Each broad front carries a pair of white sashes above a lower
  // vent. The splayed walls between them are narrower than the fronts.
  const lower=hung(2.063,1.728,1.724,3.924,'curtain',white,{count:2,split:2.839,depth:0.192});
  const upper=hung(2.057,1.695,5.722,7.767,'parted',white,{count:2,split:6.748});
  wall(0,3.963,0.074,h,brick,[lower,upper,cellar(2.047,1.357,0.395,0.641)],4301);
  plinth(3.963,brick);
  trim(lower,brick);trim(upper,brick);canopy(0,3.963);
  segment(3.963,0,4.637,y,len=>{
    const q=hung(0.882,0.743,1.735,3.936,'slat',white,{split:2.859});
    const r=hung(0.883,0.751,5.722,7.735,'curtain',white,{split:6.741});
    wall(0,len,0.072,h,wash,[q,r],4302);plinth(len,wash);
    trim(q,wash);trim(r,wash);canopy(0,len);
  });
  segment(8.632,y,9.237,0.04,len=>{
    const q=hung(0.91,0.748,1.739,3.955,'reed',white,{split:2.807});
    const r=hung(0.909,0.741,5.719,7.714,'parted',white,{split:6.712});
    wall(0,len,0.075,h,clay,[q,r],4501);plinth(len,clay);
    trim(q,wash);trim(r,clay);canopy(0,len);
  });
  turn(9.237,0.04,0,()=>{
    const lo=hung(1.836,1.645,1.719,3.93,'reed',chalk,{count:2,split:2.835});
    const hi=hung(1.837,1.656,5.72,7.762,'slat',white,{count:2,split:6.71});
    const len=w-9.237;
    wall(0,len,0.068,h,clay,[lo,hi,cellar(1.855,1.364,0.394,0.647)],4502);
    plinth(len,clay);trim(lo,clay);trim(hi,clay);canopy(0,len);
  });
}
function oval(paint,x,z) {
  const u=0.231,v=0.383;
  const points=(i,r,d)=>new V(x+u*r*Math.cos(i*Math.PI/16),d,z+v*r*Math.sin(i*Math.PI/16));
  // Carve out the centre of the painted panel. The clear oval looks into
  // the same glazed vestibule as the small transom directly overhead.
  for(let j=0;j<32;j++){
    const ext=i=>points(i,1/Math.max(Math.abs(Math.cos(i*Math.PI/16)),Math.abs(Math.sin(i*Math.PI/16))),0.117);
    quad(ext(j),ext(j+1),points(j+1,0.95,0.117),points(j,0.95,0.117),paint);
    quad(points(j,1.094,0.096),points(j+1,1.094,0.096),points(j+1,0.879,0.093),points(j,0.879,0.093),jamb);
    quad(points(j,0.878,0.091),points(j+1,0.878,0.091),points(j+1,0.891,0.218),points(j,0.891,0.218),chalk);
  }
  for(const k of directions){
    const a=x+k*0.342;
    B(a-0.114,0.119,z-v,a+0.113,0.193,z+v,paint);
  }
  B(x-0.447,0.118,z+v,x+0.447,0.195,z+0.648,paint);
  B(x-0.448,0.117,z-0.67,x+0.449,0.192,z-v,paint);
  B(x-0.137,0.093,z-0.499,x+0.154,0.123,z-0.456,brass);
}
function door(f,x,id,paint){
  const z=f.top;
  const p=entry(x,1.027,z,z+2.563,{trim:paint,wood:true,depth:0.211,split:z+2.143});
  const t=hung(x,1.038,5.76,7.744,id===43?'reed':'parted',white);
  wall(f===g?6.559:4.637,f===g?8.632:6.559,0.066,h,id===43?brick:clay,[p,t],id*100+3);
  trim(t,brick);oval(paint,x,z+1.476);
  for(const k of directions){
    const u=x+k*0.583;
    B(u-0.063,-0.07,z,u+0.061,0.093,z+2.624,paint);
    B(u-0.084,-0.102,z+2.423,u+0.088,0.06,z+2.627,cedar);
  }
  B(x-0.69,-0.107,z+2.577,x+0.697,0.082,z+2.706,oak);
  B(x-0.745,-0.162,z+2.671,x+0.742,-0.061,z+2.773,cedar);
  B(x-0.243,0.117,z+2.194,x+0.241,0.181,z+2.482,oak);
  sign(''+id,x,0.086,z+2.254,0.187,0.157,chalk);
  downlight(x,-0.258,4.207,2.481,2.891);
  B(x-0.766,-0.731,4.244,x+0.748,0.049,4.327,lead);
}
function approach(){
  turn(0,y,0,()=>{
    door(f,5.528,43,oak);door(g,7.507,45,cedar);
    canopy(4.637,8.632);
    B(6.525,-0.092,0.069,6.622,0.023,h-0.51,deep);
  });
  for(const p of [f,g]){
    treads(p,metal,stone,true);
    B(p.a,p.front,0.087,p.b,p.rear,p.top-0.086,inner);
    for(const x of [p.a+0.034,p.b-0.036])sideGuard(x,p.front,p.rear,p.top,metal,0.837);
  }
  drive(4.861,-4.659,6.129,-1.024,0.187,1);
  drive(6.947,-4.637,8.092,-1.116,0.182,2);
  drive(3.423,-2.191,4.901,0.023,0.181,1);
  drive(0.935,-2.308,3.493,-0.607,0.178,3);
  drive(8.154,-2.689,11.92,-0.273,0.179,3);
}
function ends(){
  // Long east wall, lone raised conductor visible beneath the blank
  // field of brick. Only two low vents open on to the lane.
  turn(left,d,3,()=>{
    const len=d-side;
    wall(0,len,0.082,h,brick,[],4305);
    B(0,-0.044,0.084,len,0.127,0.88,tan);
    line(0.061,-0.076,4.767,len-0.029,-0.076,4.764,0.034,lead,6);
    for(const u of [0.398,2.137,4.141,6.169,8.312])
      B(u-0.025,-0.113,4.677,u+0.029,0.009,4.864,metal);
    B(5.851,-0.128,2.026,6.171,0.106,2.819,white);
    for(const u of [1.182,6.601])intake(u,0,0.716,0.682,0.257,metal);
    pipe(0.185,0,0.247,h,lead);
    B(3.935,-0.039,0.862,4.812,0.074,h,deep);
    meter(8.972,0,1.29);
  });
  turn(0,side,3,()=>{
    wall(0,side,0.066,h,wash,[],4306);
    plinth(side,wash);canopy(0,side);
  });
  turn(left,side,2,()=>wall(0,left,0.076,h,brick,[],4307));
  turn(right,side,1,()=>{
    const len=d-side;
    wall(0,len,0.073,h,inner,[cellar(2.972,0.817),utility(2.968,0.852,2.131,3.769),
      hung(2.911,0.87,5.847,7.722,'curtain',jamb),utility(7.328,0.992,2.06,3.961),
      hung(7.347,0.982,5.788,7.832,'slat',white)],4505);
    B(4.575,-0.064,0.207,5.426,0.158,h,clay);
    pipe(len-0.116,0,0.257,h,rain);
    for(const u of [2.946,7.312])drip(u-0.594,u+0.592,0,3.978,0.046,0.123,clay);
    intake(5.968,0,1.609,0.631,0.271,lead);
    meter(8.605,0,1.224);
  });
  turn(w,0.039,1,()=>{
    wall(0,side-0.039,0.069,h,clay,[],4506);plinth(side-0.039,clay);canopy(0,side-0.039);
  });
  turn(w,side,2,()=>wall(0,w-right,0.073,h,inner,[],4507));
}
function laundry(){
  // LR3 is specifically listed as a keyed rear basement entrance. The
  // door here leads to an interior descent. No stairs cut into the lane.
  const x=4.531;
  const p=entry(x,1.143,0.231,2.559,{wood:true,depth:0.219,trim:reed,split:2.19});
  wall(0,5.892,0.061,h,inner,[
    cellar(1.272,1.102,0.457,0.697),utility(1.263,1.184,1.73,3.978),p,
    hung(1.281,1.189,5.644,7.784,'parted',white),hung(3.455,0.904,5.798,7.651,'curtain',jamb),
    hung(x,0.977,3.107,4.432,'slat',white,{split:3.795})],4508);
  B(x-0.791,-0.514,0.095,x+0.827,0.061,0.231,pale);
  B(x-0.845,-0.893,2.821,x+0.868,0.057,2.948,lead);
  B(x-0.859,-0.921,2.796,x+0.874,-0.836,2.88,metal);
  for(const u of [x-0.745,x+0.743]){
    line(u,-0.781,2.815,u,-0.064,2.141,0.032,lead);
    B(u-0.046,-0.123,2.083,u+0.057,0.063,2.339,lead);
  }
  downlight(x,-0.454,2.831,3.113,3.172);
  // Small facility identifier on the jamb, using UFH's room code.
  B(3.334,-0.082,1.516,3.845,0.082,1.831,metal);
  sign('LR3',3.596,-0.091,1.609,0.269,0.104,chalk);
  B(3.577,-0.096,1.124,3.728,0.095,1.363,black);
  B(3.591,-0.108,1.179,3.708,-0.084,1.308,zinc);
  intake(2.431,0,0.869,0.411,0.423,lead);
  for(const u of [2.613,2.938]){
    line(u,-0.177,0.165,u,-0.172,2.354,0.077,rain);
    line(u,-0.172,2.354,u,0.145,2.583,0.073,lead);
    B(u-0.097,-0.286,1.43,u+0.096,0.147,1.503,lead);
  }
  intake(0.617,0,4.772,0.493,0.383,metal);
  drive(3.707,-6.628,5.291,-0.35,0.185,1);
}
function back(){
  turn(right,d,2,()=>{
    laundry();
    const p=entry(7.334,1.017,0.228,2.522,{wood:true,depth:0.225,trim:cedar,split:2.148});
    const a=hung(10.195,1.255,1.771,3.937,'reed',jamb);
    const b=hung(10.176,1.249,5.726,7.755,'slat',white);
    wall(5.892,right-left,0.063,h,brick,[p,a,b,cellar(10.18,1.141,0.328,0.723),
      hung(7.317,1.048,3.051,4.441,'slat',white),hung(7.329,1.021,5.83,7.676,'parted',cream)],4308);
    trim(a,brick);trim(b,brick);
    B(6.637,-0.504,0.102,8.037,0.053,0.228,stone);
    B(6.394,-0.813,2.753,8.314,0.021,2.863,lead);
    for(const u of [6.546,8.196])line(u,-0.735,2.752,u,-0.064,2.164,0.037,lead);
    downlight(7.306,-0.371,2.751,2.316,2.537);
    pipe(0.126,0,0.209,h,metal);
    pipe(5.813,0,0.217,h,lead);
    B(5.872,-0.031,0.069,5.956,0.037,h,deep);
    for(const u of [0.38,11.115]){
      B(u-0.221,-0.151,0.374,u+0.225,-0.036,0.929,lead);
      line(u,-0.084,0.915,u,-0.083,5.233,0.026,metal);
    }
    drive(6.652,-5.134,7.975,-0.385,0.19,2);
  });
}
function antenna(){
  // The western aerial is visible in 2011/12, 2021 and leaf-off 2024.
  // The mast sits just inboard, clear of the three clay pots and
  // their bores. Two stand-off brackets fasten it to the west stack.
  const x=11.41,v=4.934,z=10.681;
  for(const t of [9.295,9.706]){
    B(x-0.049,v-0.039,t-0.021,12.004,v+0.039,t+0.021,zinc);
    B(11.927,v-0.066,t-0.062,11.979,v+0.088,t+0.062,lead);
    line(x,v,t-0.044,x,v,t+0.044,0.043,lead,8);
  }
  line(x,v,8.936,x,v,z+0.282,0.023,zinc,6);
  for(const u of [v-0.511,v+0.522])line(x,u,9.154,x,v,10.217,0.014,lead,5);
  const pt=(a,b,t)=>new V(x+a*0.391+b*0.921,v-a*0.921+b*0.391,t);
  const rod=(p,q,r)=>line(p.x,p.y,p.z,q.x,q.y,q.z,r,rain,5);
  rod(pt(-1.379,0,z),pt(1.856,0,z),0.024);
  for(const [a,r] of [[-1.268,0.44],[-1.081,0.467],[-0.875,0.511],[-0.442,0.57],[0.071,0.635],[0.451,0.763],[1.341,1.042],[1.723,1.183]])
    rod(pt(a,-r,z+0.018),pt(a,r,z+0.018),0.011);
  line(x+0.041,v,10.728,x+0.077,v+0.218,9.356,0.008,black,5);
}
function tripleStack(x,v,m){
  B(x-0.251,v-0.551,8.796,x+0.251,v+0.567,9.895,m);
  B(x-0.275,v-0.59,9.743,x+0.276,v+0.593,9.849,m);
  B(x-0.313,v-0.636,9.867,x+0.311,v+0.639,9.977,lintel);
  for(const u of [v-0.404,v,v+0.402])openPot(x,u,9.966,0.244,0.131,0.124,deep,tile);
}
function cap(){
  sheet(left-0.043,right+0.045,y-0.057,d+0.083,9.074,grey,1.766,tar);
  sheet(0,3.963,0,side,9.079,grey,2.062,tar);
  sheet(9.237,w,0.039,side,9.081,grey,1.917,tar);
  for(const [a,b,c,v] of [[3.963,0,4.637,y],[8.632,y,9.237,0.039]]){
    const p=new V(a,b,9.079),q=new V(c,v,9.079),r=new V(v>1?a:c,y+0.13,9.079);
    quad(p,q,r,r,grey);
  }
  for(const x of [left,right]){
    B(x-0.119,side-0.289,h-0.128,x+0.119,d+0.078,h+0.195,white);
    B(x-0.149,side-0.175,h+0.191,x+0.147,d+0.088,h+0.227,rain);
  }
  B(left-0.034,d-0.171,h-0.144,right+0.038,d+0.013,h+0.016,rain);
  B(6.428,y+0.393,9.061,6.542,d-0.061,9.153,tar);
  B(5.321,3.11,9.076,6.282,3.931,9.117,deep);
  B(5.434,3.263,9.108,6.173,3.811,9.132,lead);
  for(const x of [4.574,8.43])vent(x,8.345,9.074,0.423,0.093,lead);
  tripleStack(0.798,5.721,brick);
  tripleStack(12.209,5.416,clay);
  antenna();
}
export function sussexFortyThree(){
  group('苏塞克斯大街四十三与四十五号 · 43 and 45 Sussex Avenue');
  turn(f.x,f.y,2,()=>{
    streetBays();approach();ends();back();cap();
  });
}
