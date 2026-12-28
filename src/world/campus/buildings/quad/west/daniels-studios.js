// Northern chapel wing and the former service court. The rounded front
// corner, a narrow vertical light and the stone arch are visible in
// winter at 671 and in the May crossing sequence. Interior and service
// equipment are reconstructed from the roof and loading area, with
// no assumption that the former operator is still in the building.
import {B,V,M,X,Y,Z,face,quad,arch,line,turn,red} from '../../robarts/sussex-detail.js';
import {cut,entry,iron,brass,zinc,intake,sign,downlight} from '../../robarts/huron-detail.js';
import {splitFace} from '../../../../../engine/materials/masonry.js';
import {houseWall as wall,drip,segment,pipe,sheet,tar,vent,meter,directions} from './fabric.js';
import {ash,pale,pink,clay,coping,black,white,sash,biscuit,north,stoneArch} from './daniels-arches.js';
import {muntins} from './daniels-upper.js';
import {drive,catchBasin} from './washington-lane.js';

const buff=new M(0xab8b72,splitFace),grout=new M(0x866c59,0.0212);
const brick=red(0x7e4438),grey=new M(0x686668,0.0214),steel=new M(0x646769,0.317);
const eaves=new M(0x474143,0.321),chrome=new M(0x9b9c9c,0.363),stone=new M(0xa39482,0.0214);
const paleGrey=new M(0xb5b3a7,0.0213),cooler=new M(0x86878a,0.278),dark=new M(0x312e2c,0.175);
const wood=new M(0x55302a,0.0218),stud=new M(0x584337,0.0218),plate=new M(0x403a3b,0.317);
const h=5.845,back=27.628,notch=26.862,step=8.422,rear=12.71;
function copingBand(w,z=h){
  B(0,-0.037,z-0.119,w,0.327,z+0.111,buff);
  B(-0.042,-0.081,z+0.075,w+0.039,0.366,z+0.257,eaves);
  B(-0.051,-0.113,z+0.249,w+0.042,0.378,z+0.284,steel);
  for(let x=1.926;x<w-0.021;x+=1.932)B(x-0.022,-0.094,z+0.082,x+0.019,0.387,z+0.273,black);
}
function chapel(){
  const a=0.733,x=3.724;
  const reveal=cut(x,2.238,0.228,3.306,{rise:1.072,empty:true});
  const side=cut(6.393,0.442,2.096,3.776,{trim:white,count:1,depth:0.219,split:2.852,
    room:1.817,grid:4,sill:coping,drape:'slat',use:'study'});
  wall(a,north,0.064,h,buff,[reveal,side],6691);
  stoneArch(x,0,reveal.z,reveal.r,reveal.rise,0.378,0.583,17);
  for(const u of [x-1.121,x+1.121]){
    B(u-0.048,-0.057,0.119,u+0.057,0.678,3.309,buff);
    B(u-0.109,-0.094,3.148,u+0.124,0.722,3.309,clay);
    B(u-0.102,-0.131,0.087,u+0.112,0.769,0.437,pink);
  }
  // One recessed pair facing Spadina, separate from the 665 portico.
  turn(0,1.175,0,()=>{
    const door=entry(x,1.641,0.228,3.104,{trim:wood,wood:true,count:2,
      split:2.634,depth:0.209,rise:0.682,arch:stud,room:2.233});
    wall(2.507,4.925,0.159,4.419,stud,[door],6692);
    B(x-0.42,0.046,3.037,x+0.414,0.177,3.408,black);
    sign('669',x,0.029,3.103,0.478,0.217,sash);
    for(const k of directions){
      const u=x+0.935*k;
      B(u-0.073,-0.014,0.144,u+0.076,0.149,3.211,wood);
      line(u,-0.041,1.816,u,-0.104,1.816,0.036,brass,7);
    }
  });
  for(const u of [2.561,4.878])B(u-0.057,0.431,0.147,u+0.064,1.194,4.397,stud);
  B(2.573,0.417,4.368,4.899,1.22,4.482,stud);
  B(2.475,-0.611,0.074,4.966,1.424,0.228,stone);
  downlight(x,0.831,4.352,2.468,2.517);
  for(const u of [1.119,2.034,2.419,5.337,5.876,6.89]){
    const q=u===1.119||u===5.876;
    B(u-0.023,-0.036,q?0.261:3.809,u+0.014,0.023,q?1.895:5.731,grout);
  }
  B(6.091,-0.091,3.809,6.697,0.117,4.029,pink);
  drip(6.074,6.731,0,2.021,0.125,0.071,coping);
  B(a,-0.083,0.113,2.511,0.127,0.483,clay);
  B(4.934,-0.077,0.113,north,0.124,0.489,clay);
  for(const [p,q,r,s] of [[0,0.658,0.176,0.348],[0.176,0.348,0.387,0.123],[0.387,0.123,a,0]]){
    segment(p,q,r,s,w=>{
      wall(0,w,0.076,h,buff,[],6693);
      copingBand(w);
      B(0,-0.076,0.089,w,0.126,0.439,clay);
    });
  }
  turn(a,0,0,()=>copingBand(north-a));
  drive(-0.117,-3.115,north+0.019,0.142,0.158,1);
}
function northReturn(){
  turn(0,back,3,()=>{
    const w=back-0.658;
    const u=back-22.911;
    const side=[cut(1.516,1.132,1.431,3.442,{count:2,trim:ash,depth:0.183,split:2.775,
      drape:'reed',use:'study'}),entry(u,1.287,0.216,2.964,{trim:black,depth:0.219,split:2.418}),
      cut(7.364,1.053,1.469,3.475,{trim:ash,depth:0.184,split:2.721,drape:'slat',use:'study'}),
      cut(10.378,0.551,1.617,3.214,{trim:white,grid:3,depth:0.185,split:2.493,use:'study'})];
    wall(0,w,0.063,h,pink,side,6694);
    for(const f of side)if(!f.door){
      B(f.x-f.r-0.121,-0.061,f.z,f.x+f.r+0.115,0.116,f.z+0.215,buff);
      drip(f.x-f.r-0.107,f.x+f.r+0.111,0,f.low-0.152,0.112,0.091,coping);
    }
    for(const t of [0.377,11.447])pipe(t,0,0.249,h,eaves);
    B(u-0.911,-0.607,0.056,u+0.931,0.132,0.216,stone);
    B(u-0.883,-0.779,3.188,u+0.928,0.112,3.343,eaves);
    downlight(u,-0.489,3.176,2.882,2.336);
    B(u+0.765,-0.063,1.101,u+0.961,0.014,1.543,steel);
    intake(2.943,0,3.987,0.777,0.891,steel);
    meter(10.962,-0.063,1.256);
    copingBand(w);
  });
  drive(-1.741,14.878,-0.021,back+0.096,0.163,1);
}
function studio(x,w,depth,seed){
  turn(x,depth,2,()=>{
    const windows=[];
    for(const q of [1.143,3.167,5.238])windows.push(cut(q,1.566,1.162,3.976,{trim:sash,
      count:2,depth:0.228,split:3.211,drape:q>5?'reed':'parted',room:2.318,use:'study',sill:coping}));
    wall(0,w,0.071,h,brick,windows,seed);
    for(const f of windows){
      muntins(f,4,2);
      B(f.x-0.903,-0.059,f.z+0.012,f.x+0.911,0.1,f.z+0.253,clay);
      drip(f.x-0.951,f.x+0.943,0,f.low-0.139,0.171,0.062,stone);
    }
    B(0,-0.099,0.086,w,0.055,0.466,grey);
    pipe(7.913,0,0.324,h,steel);
    intake(6.972,0,3.151,1.093,0.631,steel);
    B(6.031,-0.162,0.711,7.249,0.031,2.627,stone);
    for(const u of [6.411,6.877])B(u-0.027,-0.22,0.812,u+0.027,-0.123,2.522,black);
    copingBand(w);
  });
}
function serviceBay(){
  const u=rear-step;
  turn(rear,notch,2,()=>{
    const a=rear-10.608;
    const door=entry(a,1.925,0.214,2.879,{trim:steel,wood:true,count:2,split:2.497,depth:0.231});
    const top=cut(a,2.558,3.999,5.257,{trim:steel,count:4,split:0,drape:'reed',depth:0.228});
    wall(0,u,0.077,h,brick,[door,top],6697);
    B(a-1.132,-0.629,0.067,a+1.146,0.147,0.214,stone);
    B(a-1.236,-0.774,3.104,a+1.25,0.142,3.242,eaves);
    B(a-1.227,-0.919,3.207,a+1.241,-0.619,3.291,steel);
    for(const t of [a-1.141,a+1.12])line(t,-0.723,3.211,t,-0.046,3.792,0.024,steel,6);
    downlight(a,-0.406,3.081,3.017,2.734);
    meter(0.663,-0.049,1.234);
    pipe(u-0.276,0,0.317,h,eaves);
    copingBand(u);
  });
  turn(step,notch,1,()=>{
    wall(0,back-notch,0.097,h,brick,[],6699);
    copingBand(back-notch);
  });
  turn(rear,21.739,1,()=>{
    const u=notch-21.739;
    wall(0,u,0.082,h,brick,[
      cut(1.087,1.252,1.624,3.039,{trim:steel,split:2.409,drape:'slat',depth:0.159}),
      cut(2.939,1.187,1.632,3.002,{trim:steel,split:2.318,drape:'reed',depth:0.181})],6698);
    intake(4.264,0,1.844,0.974,0.729,zinc);
    copingBand(u);
  });
}
function skylight(){
  // Low roof and its dogleg beside the upper rear studio.
  sheet(0.063,north-0.017,0.062,back-0.045,h,paleGrey,1.328,grey);
  sheet(north-0.029,step,21.62,back-0.031,h,paleGrey,1.316,grey);
  sheet(step-0.013,rear,21.618,notch-0.043,h,grey,1.366,steel);
  B(0.136,0.212,5.628,7.203,27.586,5.783,pink);
  for(const [x,y,r,z] of [[2.696,5.141,0.204,0.545],[1.042,11.301,0.109,0.408],[4.239,7.545,0.079,0.373]])
    vent(x,y,h+0.014,z,r,steel);
  // Paired metal elbows and the visible pale exhaust unit.
  const q=5.109,t=5.083;
  B(q-0.611,t-0.287,h-0.077,q+0.678,t+0.472,h+0.511,chrome);
  B(q-0.664,t-0.356,h+0.487,q+0.742,t+0.549,h+0.628,sash);
  intake(q,t-0.295,h+0.073,1.014,0.337,steel);
  line(q+0.51,t+0.073,h+0.286,q+1.68,t+0.073,h+0.286,0.143,steel,8);
  line(q+1.659,t+0.073,h+0.293,q+1.659,t+0.073,h+1.219,0.159,chrome,8);
  for(const y of [24.767,25.499])for(const x of [6.771,7.599]){
    B(x-0.267,y-0.287,h+0.028,x+0.271,y+0.291,h+0.518,cooler);
    B(x-0.303,y-0.312,h+0.444,x+0.312,y+0.334,h+0.554,sash);
    line(x,y,h+0.547,x,y,h+0.589,0.223,dark,12);
    for(const v of [-0.109,0,0.109])B(x-0.171,y+v-0.024,h+0.589,x+0.172,y+v+0.013,h+0.619,chrome);
  }
  for(const y of [6.724,15.144,21.117])for(const x of [0.671,6.541]){
    B(x-0.113,y-0.083,h-0.014,x+0.107,y+0.098,h+0.032,grey);
    for(let j=-1;j<=1;j++)B(x-0.092,y+j*0.051-0.014,h+0.018,x+0.093,y+j*0.051+0.011,h+0.056,dark);
  }
}
export function danielsStudios(){
  chapel();northReturn();studio(step,step,back,6695);serviceBay();skylight();
  drive(0.052,back,step+0.102,31.47,0.161,0);
  drive(step,notch,rear,31.502,0.161,0);
  drive(rear,21.656,19.614,31.524,0.161,0);
}
