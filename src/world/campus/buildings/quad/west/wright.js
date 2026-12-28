// 703 Spadina. SimonP's 2009 close-up and Adam Wynne's February and
// April 2023 photographs distinguish the two bays, flush black canopy,
// keyed stone courses, exposed brick, barred basement and gas meters.
import {B,M,V,turn,group,red,quad,line,stroke} from '../../robarts/sussex-detail.js';
import {cut,entry,sign,downlight,guard,iron,zinc} from '../../robarts/huron-detail.js';
import {segment,sideGuard,treads,cellar,pipe,drip,directions,houseWall as wall} from './fabric.js';
import {white,rain} from './washington-parts.js';
import {drive} from './washington-lane.js';
import {boxCooler} from './sussex-leads.js';
import {wrightRoof} from './wright-roof.js';
import {westPorches} from '../../../../../simulation/campus/quad-west.js';

const f=westPorches.wright;
const whitewash=red(0xdedacf),fade=red(0xd4d0c4),brick=red(0x9d5039),brickFace=red(0xb5674b);
const base=new M(0xbeb7a7,0.0212),stone=new M(0xd7d3c7,0.0212),lintel=new M(0xc8c3b5,0.0212);
const steel=new M(0x353234,0.321),black=new M(0x282528,0.0218),grey=new M(0x827e79,0.0214);
const mail=new M(0xc1ad83,0.342),blue=new M(0x29334a,0.177),yellow=new M(0xe8b623,0.216);
const sidewalk=new M(0x9e9488,0.0216),board=new M(0xd2d3cf,0.173),reg=new M(0x7f8375,0.326);
const tall=(x,w,a,b,style,split)=>cut(x,w,a,b,{trim:black,drape:style,split:split??a+0.509*(b-a),use:'study',room:1.831});
const h=7.677,w=8.671;

function barred(x,d){
  const z=0.271,t=1.047;
  for(const y of [0.371,0.913])B(x-d/2-0.058,0.026,y,x+d/2+0.058,0.059,y+0.037,iron);
  const n=Math.max(3,Math.round(d/0.137));
  for(let i=0;i<n;i++){
    const u=x-d/2+(i+0.5)*d/n;
    B(u-0.014,0.011,z,u+0.014,0.041,t,iron);
  }
}
function quoin(x,k){
  for(let i=0;i<22;i++){
    const u=x+k*(i%2?0.462:0.239),z=0.099+i*0.343;
    B(Math.min(x,u),-0.034,z,Math.max(x,u),0.024,z+0.334,i%3?stone:lintel);
  }
}
// Losses in the coating measured against individual brick courses.
// Coordinates deliberately follow the stepped patches in the rear view.
function chipped(x,z,pattern){
  for(const [i,row] of pattern.entries()){
    const [dx,n]=row;
    for(let j=0;j<n;j++){
      const a=x+dx*0.109+j*0.218,b=z+i*0.079;
      const start=a+(j===0&&i%2?0.069:0);
      B(start,-0.017,b,a+0.206,0.005,b+0.07,(i+j)%3?brickFace:brick);
    }
  }
}
function bay(points,angled,isWest) {
  for(let i=0;i<3;i++)segment(...points[i],...points[i+1],span=>{
    const x=span/2,mid=i===1,opening=mid?isWest?1.372:1.262:angled;
    const d=mid?1.048:angled*0.919;
    wall(0,span,0.069,1.273,base,[cellar(x,d,0.274,0.752,1,black)],703+i);
    barred(x,d);
    for(const k of directions)for(let j=0;j<3;j++){
      const z=0.146+j*0.367,u=x+k*d/2,v=x+k*span/2;
      B(Math.min(u,v)+0.007,-0.033,z,Math.max(u,v)-0.007,0.035,z+0.355,j===1?lintel:stone);
    }
    const holes=[tall(x,opening,1.798,3.924,mid?'slat':'reed',2.316),
      tall(x,opening-0.032,5.039,6.97,i===2?'parted':'slat',5.723)];
    wall(0,span,1.273,h,isWest?whitewash:fade,holes,isWest?7031+i:7041+i);
    for(const [z,t] of [[1.239,0.132],[1.632,0.146],[4.875,0.144],[7.501,0.14]])
      drip(0,span,0,z,0.047,t,stone);
    if(!isWest&&i===1){
      B(x-0.303,-0.054,1.409,x+0.299,0.026,1.584,grey);
      for(let j=0;j<8;j++)B(x-0.224+j*0.063,-0.063,1.489,x-0.197+j*0.063,-0.052,1.551,mail);
      chipped(0.057,1.413,[[0,1],[0,1],[1,1]]);
    }
    if(isWest&&i===1)chipped(0.009,3.32,[[0,1],[1,1],[0,1],[0,1]]);
  });
}
function portal(){
  const door=entry(1.635,1.409,f.top,3.836,{wood:true,trim:black,split:3.534,depth:0.161,room:1.433});
  const stair=tall(1.676,1.553,4.282,6.128,null,4.905);
  wall(0,3.166,0.082,h,whitewash,[door,stair],7030);
  for(const x of [0.319,3.004])pipe(x,0,0.129,4.09,black,0.038);
  line(3.004,-0.082,0.153,3.004,-1.806,0.078,0.049,black,6);
  for(let j=0;j<2;j++){
    B(0.91,0.079,4.485+j*0.278,2.449,0.108,4.505+j*0.278,rain);
    for(let k=0;k<4;k++){
      const a=1.03+j*0.194+k*0.351;
      B(a,0.079,4.226+j*0.278,a+0.019,0.108,4.492+j*0.278,rain);
    }
  }
  treads(f,black,base);
  B(f.a,f.front,0.058,f.b,0,f.top-0.141,red(0x907657));
  for(const x of [0.378,2.894]){
    for(const u of [x-0.031,x+0.031])B(u-0.019,-1.652,f.top,u+0.018,-1.612,4.04,black);
    sideGuard(x,-1.656,-0.081,f.top,black,0.957);
  }
  guard(0.316,0.677,-1.654,f.top,0.948,black,0.187);
  guard(2.573,3.103,-1.654,f.top,0.948,black,0.187);
  B(0.184,-1.898,3.996,3.236,0.079,4.192,black);
  B(0.297,-1.775,3.973,3.138,-0.041,4.008,grey);
  downlight(1.627,-0.791,3.966,2.709,3.821);
  B(2.414,-0.062,2.961,2.881,0.064,3.247,board);
  B(2.427,-0.071,3.168,2.87,0.061,3.361,black);
  sign('703',2.652,-0.081,3.199,0.346,0.123,white);
  B(2.537,-0.096,2.566,2.724,0.017,2.879,rain);
  for(let i=0;i<5;i++)B(2.552,-0.103,2.587+i*0.046,2.651,-0.095,2.612+i*0.046,steel);
  B(1.443,0.064,1.981,1.817,0.109,2.045,mail);
  for(const x of [1.443,1.801])B(x-0.127,0.101,2.318,x+0.124,0.117,2.632,board);
  line(1.12,0.061,2.173,1.12,0.059,2.434,0.026,mail,6);
  drive(0.708,-8.833,2.574,-3.333,0.153,1);
  turn(2.887,-3.667,0,()=>{
    for(const x of [-0.431,0.431]){
      line(x,0,0.073,x,0,1.682,0.027,steel,7);
      line(x,0,0.091,x,0,0.174,0.101,sidewalk,8);
    }
    B(-0.421,-0.037,0.466,0.421,0.047,1.723,board);
    for(const z of [0.598,1.478])B(-0.417,-0.05,z,0.416,0.041,z+0.024,steel);
    sign('TORONTO',0,-0.053,1.521,0.418,0.083,blue);
    sign('703 SPADINA AVENUE',0,-0.059,0.962,0.733,0.071,blue);
    sign('703',-0.283,-0.057,0.492,0.164,0.067,blue);
  });
}
function front(){
  portal();
  bay([[3.166,0],[4.422,-1.339],[6.488,-1.339],[7.88,0]],0.921,true);
  wall(7.88,w,0.067,h,fade,[],7037);
  pipe(7.941,0,0.137,h,black);
  quoin(w-0.013,-1);
  B(3.164,-1.372,h-0.071,7.903,0.109,h+0.008,grey);
}
function washington(){
  // The black leader runs from the base of the bay down to the street.
  const narrow=tall(4.742,0.688,1.802,3.7,'reed',3.261);
  wall(0,5.482,0.063,h,whitewash,[cellar(4.693,0.991,0.31,0.731,1,iron),narrow],7038);
  quoin(0,1);
  for(const z of [1.239,1.632,4.875,7.501])drip(0,5.482,0,z,0.047,0.141,stone);
  barred(4.693,0.991);
  boxCooler(4.667,0.569,0.663,0.372);
  boxCooler(4.748,3.262,0.573,0.312);
  line(5.438,-0.168,7.501,5.438,-0.168,1.45,0.071,black,8);
  line(5.438,-0.168,1.45,0.068,-0.168,0.197,0.071,black,8);
  for(const x of [3.039,3.661]){
    line(x,-0.437,0.117,x,-0.437,1.033,0.042,yellow,8);
    line(x+0.191,-0.224,0.147,x+0.191,-0.224,0.527,0.027,reg,6);
  }
  B(3.218,-0.373,0.388,3.554,-0.054,0.812,reg);
  line(3.381,-0.336,0.667,3.381,-0.398,0.667,0.088,zinc,10);
  bay([[5.482,0],[6.761,-1.169],[9.156,-1.169],[10.484,0]],0.91,false);
  B(5.477,-1.169,h-0.093,10.489,0.018,h-0.019,stone);
  const holes=[cellar(11.471,1.045,0.249,0.73,1,iron),
    tall(11.471,1.021,1.796,3.737,'slat',2.673),tall(12.769,0.868,1.803,3.74,'reed',2.673),
    tall(11.542,1.012,4.887,6.759,'reed'),tall(12.868,0.771,4.915,6.759,'slat'),
    entry(14.949,1.209,0.326,2.739,{trim:black,split:2.442,wood:true,room:1.381}),
    tall(15.156,1.141,4.774,6.789,'parted')];
  wall(10.484,16.587,0.076,h,fade,holes,7039);
  barred(11.471,1.045);
  B(13.757,-1.134,0.091,16.133,0.173,0.219,base);
  B(13.892,-0.648,0.216,16.057,0.149,0.326,lintel);
  B(13.691,-0.958,2.922,16.018,0.037,3.09,black);
  for(const x of [13.835,15.832])line(x,-0.127,2.293,x,-0.831,2.934,0.026,iron,6);
  downlight(14.893,-0.54,2.905,2.187,2.84);
  pipe(16.211,0,0.266,h,black);
  chipped(16.324,0.423,[[0,1],[0,1],[-1,1],[0,1]]);
  for(const z of [1.294,1.374]){
    line(11.268,-0.231,z,13.493,-0.231,z,0.028,white,6);
    line(13.493,-0.231,z,13.494,-0.231,2.078,0.029,white,6);
  }
}
function lowWing(){
  // A lower, shallow-pitched return at the edge of the parking strip.
  const a=16.587,b=21.371,l=0.456,r=8.118,t=4.171;
  turn(a,l,0,()=>{
    wall(0,b-a,0.053,t,whitewash,[cellar(1.148,1.051,0.281,0.617,1,steel),
      tall(1.418,0.893,1.624,3.481,'slat'),tall(2.836,0.982,1.592,3.497,'reed')],7042);
    boxCooler(1.431,1.661,0.731,0.443);
    pipe(0.142,0,0.244,t,black);
    chipped(1.927,1.158,[[0,2],[0,3],[-1,3],[-2,4],[-1,3],[1,4],[1,2]]);
    chipped(4.121,0.678,[[0,3],[0,2],[1,2],[1,1]]);
    chipped(2.154,0.54,[[0,2],[2,1],[1,2]]);
  });
  turn(b,l,1,()=>wall(0,r-l,0.066,t,whitewash,
    [tall(1.675,0.871,1.535,3.399,'reed'),tall(3.248,1.003,1.563,3.336,'slat'),
      tall(5.921,1.207,1.571,3.411,'slat')],7045));
  turn(b,r,2,()=>wall(0,b-a,0.071,t,fade,[],7046));
  B(a-0.027,l-0.089,t-0.081,b+0.049,r+0.1,t+0.039,rain);
  B(a+0.031,l,t+0.042,b,r,t+0.086,grey);
  for(const x of [a+1.432,a+2.842,a+4.221])B(x-0.019,l,t+0.069,x+0.019,r,t+0.127,zinc);
}
export function wright(){
  group('史巴丹拿道七零三号 · R. Ramsay Wright House');
  turn(f.x,f.y,3,()=>{
    front();
    turn(0,16.587,3,()=>wall(0,16.587,0.059,h,fade,
      [tall(4.214,0.892,1.88,3.574,'slat'),tall(7.144,0.779,4.921,6.673,'parted')],7048));
    turn(w,16.587,2,()=>wall(0,w,0.069,h,whitewash,
      [tall(2.512,0.948,4.93,6.674,'slat'),tall(5.707,1.035,4.896,6.7,'parted')],7049));
    turn(w,0,1,()=>{washington();lowWing();});
    wrightRoof(w,h,whitewash);
  });
  drive(169.803,493.241,193.891,498.682,0.144,0);
  drive(191.969,498.688,193.882,506.867,0.145,0);
}
