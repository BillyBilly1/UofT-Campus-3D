// 36 Sussex has the red hip, a pentagonal upper dormer, two green
// casements over the porch, and an open roof terrace behind the ridge.
// Distinct bare deck and sail layers in the 2024 and 2025 orthophotos.
import { roofSlate } from '../../../../../engine/materials/masonry.js';
import { B,V,M,X,Y,Z,turn,group,red,quad,stroke,line,face } from '../../robarts/sussex-detail.js';
import { cut,entry,iron,zinc,sill,ivory,guard,intake,downlight,bed } from '../../robarts/huron-detail.js';
import { houseWall as wall,sash,cellar,drip,pipe,directions,segment,sideGuard,meter,
  vent,sheet,treads,ashlar,tar } from './fabric.js';
import { white,cream,slate,hung,serviceWall,frontDoor,numbered,utility,rearDoor,grey } from './washington-parts.js';
import { stack } from './washington-roof.js';
import { squareTransom } from './sussex-leads.js';
import { westPorches } from '../../../../../simulation/campus/quad-west.js';
import { drive,woodFence } from './washington-lane.js';
const f=westPorches.sussex36;
const rose=red(0x98543b),fire=red(0x914831),brown=red(0x894334),weathered=red(0x805142);
const rock=new M(0x795547,0.0216),quarry=new M(0x87695b,0.0216);
const green=new M(0x426254,0.0218),oak=new M(0x6f5642,0.0218),celadon=new M(0x718775,0.0218);
const moss=new M(0x42534b,0.0218),wine=new M(0x633d37,0.0218),straw=new M(0xc2b6a8,0.0214);
const slateRed=new M(0x90483e,roofSlate),roll=new M(0x74483d,0.344),shale=new M(0x855047,0.278);
const birch=new M(0x9a744e,0.0218),creamFelt=new M(0xbdb7a5,0.0214),metal=new M(0x7b7a77,0.291);
const eave=8.037,top=11.437,width=5.694,deck=8.286;
// A subtly battered base. Alternate rows turn a half-stone through the corner.
function foundation(a,b,d,z){
  B(a,d-0.054,0.074,b,d+0.184,z-0.013,rock);
  const v=(z-0.102)/5;
  for(let i=0;i<5;i++) {
    const low=0.102+i*v;
    for(let x=a-0.358*(i%2);x<b;x+=0.729) {
      const l=Math.max(a,x+0.013),r=Math.min(b,x+0.714);
      if(l<r)B(l,d-0.073-(5-i)*0.009,low,r,d,low+v-0.015,quarry);
    }
  }
  B(a-0.028,d-0.151,z-0.081,b+0.021,d+0.143,z+0.048,rock);
}
function bowWindow(){
  // Timber pressure strips continue up over the windows of the upper
  // bay. The lower, brick-framed sash is square rather than splayed.
  const foot=4.527;
  const sashA=cut(1.484,1.958,1.829,4.152,{trim:green,split:3.708,depth:0.172,drape:'slat'});
  wall(0,2.897,0.068,foot,rose,[sashA],3601,0.087);
  foundation(0,2.904,0.087,1.746);
  turn(0,0.087,0,()=>{
    squareTransom(sashA.x,0.578,2.394,3.743,0.354,7);
    B(0.447,-0.107,4.154,2.533,0.045,4.26,green);
    B(0.394,-0.146,1.723,2.578,0.013,1.835,moss);
    B(0.604,0.145,2.991,2.386,0.168,3.68,new M(0xb8b098,0.15));
    B(0.598,0.113,2.971,2.394,0.166,3.003,oak);
  });
  turn(2.893,0.086,1,()=>wall(0,f.rear-0.073,0.062,foot,fire,[],3602));
  turn(0,f.rear,0,()=>{
    const door=frontDoor(4.094,1.197,f.top,green,green,false);
    wall(2.89,width,0.071,foot,rose,[door,hung(5.181,0.411,1.845,3.83,'reed',green)],3603);
    numbered(door,36,1,0);
    B(2.913,-1.929,4.136,width+0.103,0.101,4.303,moss);
    for(let i=0;i<13;i++)B(2.953,-1.863+0.143*i,4.115,width,0.112-1.881+0.143*i,4.139,celadon);
    downlight(4.089,-0.823,4.11,2.591,3.852);
  });
  const field=4.473;
  for(const [x,d,u,v,kind] of [[0,0.216,1.392,0.216,0],[1.392,0.216,1.926,-0.339,1],
    [1.926,-0.339,3.689,-0.339,2],[3.689,-0.339,4.388,0.216,3],[4.388,0.216,width,0.216,4]]) {
    segment(x,d,u,v,w=>{
      if(!kind||kind===4) {
        wall(0,w,field,eave,fire,[],3609+kind);
        drip(0,w,0,field,0.082,0.088,green);
        return;
      }
      const span=w-0.144;
      const pane=cut(w/2,span,5.311,7.301,{trim:green,depth:0.14,split:6.921,drape:kind===2?'parted':'reed'});
      wall(0,w,field,eave,celadon,[pane],3615+kind);
      for(const l of [0.036,w-0.036])B(l-0.049,-0.059,field,l+0.046,0.061,eave,green);
      for(const z of [field,field+0.112,5.177,5.255,7.303,7.449])
        B(-0.027,-0.076,z,w+0.026,0.083,z+0.073,green);
      B(0.113,-0.023,field+0.209,w-0.102,0.036,5.111,moss);
      B(0.164,-0.033,field+0.256,w-0.163,0.021,5.052,celadon);
      squareTransom(w/2,0.103,w-0.095,6.97,0.28,kind===2?6:3);
    });
  }
  // Masonry column at the southeast corner, opening at the stair and a
  // short rail on the porch return. The stone base supports both piers.
  for(const x of [2.862,5.378]) {
    foundation(x-0.237,x+0.237,-0.211,1.986);
    B(x-0.221,-0.17,1.944,x+0.225,0.261,4.321,rose);
    B(x-0.263,-0.201,1.916,x+0.263,0.272,2.019,rock);
    B(x-0.259,-0.215,4.083,x+0.268,0.271,4.177,brown);
  }
  B(2.736,-0.367,4.16,width+0.17,0.297,4.518,green);
  B(2.729,-0.416,4.478,width+0.201,0.265,4.565,moss);
  B(0.002,-0.129,4.326,2.85,0.261,4.483,green);
  B(0.012,-0.174,4.449,2.855,0.233,4.544,moss);
  B(5.45,-0.361,4.147,width+0.141,1.774,4.532,green);
  B(-0.043,-0.351,4.495,width+0.019,0.337,4.561,green);
  pipe(0.094,-0.061,0.277,eave,white);
  for(const z of [1.318,3.676,5.333,7.127])B(0.057,-0.181,z,0.132,0.248,z+0.028,metal);
  treads(f,railPaint,concrete);
  B(f.a,f.front,0.094,f.b,f.rear,f.top-0.11,rock);
  guard(4.937,5.207,-0.187,f.top,0.917,railPaint,0.127);
  sideGuard(5.441,0.181,1.65,f.top,railPaint);
  foundation(5.393,width,0.311,f.top);
  drive(5.755,0.172,7.169,26.497,0.132,3);
  drive(3.356,-8.047,4.796,-1.903,0.143,1);
  bed(0.204,-1.401,2.938,-0.381,0.184,1.279,36);
}
const railPaint=new M(0x918a7e,0.0218);
const concrete=new M(0xaba498,0.0214);
function redDormer(){
  const c=2.822,a=-0.036,b=5.779,front=-0.43,q=3.31;
  const low=8.651,plate=10.213,high=11.48;
  const at=z=>front+(z-eave)*(q-front)/(top-eave);
  const l=1.42,r=4.217,v=at(low),rear=at(plate);
  const A=new V(a,front,eave),B1=new V(b,front,eave);
  const L=new V(l,v,low),R=new V(r,v,low);
  const p=new V(c,0.435,high),t=new V(c,q,top);
  const ends=[new V(a,q,top),new V(b,q,top)];
  const corner=[new V(l,rear,plate),new V(r,rear,plate)];
  // Front slope interrupted by the green bow. The hipped roof above
  // continues just to the level section, leaving the terrace uncovered.
  quad(A,B1,new V(b,v,low),new V(a,v,low),slateRed);
  quad(new V(a,v,low),L,corner[0],new V(a,rear,plate),slateRed);
  quad(R,new V(b,v,low),new V(b,rear,plate),corner[1],slateRed);
  quad(new V(a,rear,plate),corner[0],t,ends[0],slateRed);
  quad(corner[1],new V(b,rear,plate),ends[1],t,slateRed);
  const path=[[l,v],[l,0.047],[2.051,-0.47],[3.596,-0.47],[r,0.052],[r,v]];
  for(let i=0;i<path.length-1;i++){
    const [x,y]=path[i],[u,d]=path[i+1];
    const start=new V(x,y,plate),end=new V(u,d,plate);
    if(i===0||i===4) {
      const k=i===0?l:r;
      const bottom=new V(k,v,low),apex=new V(k,rear,plate);
      if(i===0){
        quad(bottom,new V(k,0.047,low),end,apex,green);
        quad(apex,end,p,t,slateRed);
      }else{
        quad(new V(k,0.052,low),bottom,apex,start,green);
        quad(start,apex,t,p,slateRed);
      }
      line(k,rear,plate+0.022,c,q,top+0.017,0.042,roll,6);
      continue;
    }
    segment(x,y,u,d,w=>{
      wall(0,w,low,plate,celadon,[cut(w/2,w-0.137,8.771,10.081,{trim:green,split:9.469,
        drape:i===2?'parted':'slat',depth:0.127})],3640+i);
      B(-0.058,-0.083,8.56,w+0.046,0.143,low+0.041,moss);
      B(-0.071,-0.081,plate-0.129,w+0.063,0.091,plate-0.024,green);
      B(-0.073,-0.146,plate-0.082,w+0.072,0.099,plate+0.027,roll);
      B(-0.024,-0.037,eave,w+0.022,0.051,low-0.041,slateRed);
      if(i===2)for(let j=1;j<=3;j++)B(0.014,-0.062,eave+j*0.157,w-0.012,-0.033,eave+j*0.157+0.017,roll);
    });
    quad(start,end,p,p,slateRed);
    line(x,y,plate,c,0.435,high,0.046,roll,5);
    if(i===3)line(u,d,plate,c,0.435,high,0.046,roll,5);
  }
  for(const [v,k,u] of [[l,0.047,2.051],[r,0.052,3.596]]){
    const a=new V(v,k,eave),b=new V(v,at(low),low),c=new V(v,k,low);
    if(v===l)quad(b,a,c,c,roll);else quad(a,b,c,c,roll);
    B(v-0.041,0.012,eave,v+0.041,0.081,plate,green);
    B(u-0.039,-0.507,low-0.059,u+0.035,-0.411,plate,green);
  }
  line(c,0.412,high+0.019,c,q,top+0.021,0.062,roll,8);
  B(a,-0.467,eave-0.133,b,0.524,eave-0.014,moss);
  B(a-0.041,-0.538,eave-0.067,b+0.053,-0.402,eave+0.026,white);
  for(const k of directions){
    turn(k<0?0:width,k<0?10.293:front,k<0?3:1,()=>{
      const a=k<0?10.293-q:q-front,b=10.293-front;
      const point=u=>new V(u,0,eave);
      const x=new V(k<0?0:b,0,top),y=new V(a,0,top);
      quad(point(0),point(b),k<0?y:x,k<0?x:y,brown);
      stroke(k<0?b:0,-0.102,eave-0.075,a,top-0.064,0.187,fire,0.167);
      stroke(k<0?b:0,-0.102,eave+0.024,a,top+0.131,0.151,rose,0.157);
      stroke(k<0?b:0,-0.12,eave+0.132,a,top+0.254,0.055,shale,0.187);
    });
  }
  const end=10.301;
  sheet(-0.041,5.768,q,end,top,creamFelt,1.202,metal);
  for(const x of [0.007,width]){
    B(x-0.083,q-0.038,top-0.12,x+0.086,end+0.077,top+0.201,fire);
    B(x-0.126,q-0.063,top+0.191,x+0.13,end+0.102,top+0.266,shale);
  }
  B(-0.062,end-0.063,top-0.072,width+0.058,end+0.054,top+0.093,brown);
  B(-0.097,end-0.088,top+0.081,width+0.099,end+0.088,top+0.138,metal);
  stack(0.343,3.899,10.251,12.411,rose,0.496,0.95);
  stack(5.272,4.957,11.038,12.146,weathered,0.587,0.793);
  vent(4.927,8.553,top,0.411,0.128,metal);
}
function service() {
  const d=10.289,b=15.513,end=19.713,h=7.677;
  turn(0,d,3,()=>{
    wall(0,d,0.031,eave,oldBrick,[],3641);
    wall(d,d+0.068,eave-0.201,eave,rose,[],3642);
  });
  turn(width,0.217,1,()=>{
    serviceWall(0,d-0.217,eave,brown,[
      hung(1.51,0.802,5.319,7.299,'slat',celadon),
      hung(3.827,0.823,3.463,5.694,'reed',green),cellar(4.156,0.854),
      utility(6.449,0.888,1.835,3.647),hung(6.444,0.854,5.227,7.139,'parted',cream),
      utility(8.558,0.829,1.861,3.501),hung(8.559,0.829,5.126,7.152,'reed',cream),
    ],3643,[2.57,9.873]);
    B(4.323,-0.074,0.073,4.968,0.091,eave,fire);
    meter(5.571,0,1.437);intake(7.6,0,1.052,0.427,0.266,metal);
  });
  turn(width,d,2,()=>{
    const upper=entry(1.443,1.224,deck,10.733,{split:10.42,trim:green,wood:true});
    wall(0,width,eave-0.19,top,brown,[upper,sash(3.925,1.691,8.814,1.803,2,green,{drape:'slat'})],3644);
    B(0.611,-0.431,10.857,2.174,0.091,10.929,metal);
    downlight(1.466,-0.216,10.843,1.911,2.329);
    drip(0.028,width,0,11.194,0.111,0.095,weathered);
  });
  turn(0.003,b,3,()=>{
    wall(0,b-d,0.078,eave,oldBrick,[utility(1.824,0.755,2.443,4.045)],3645);
  });
  turn(width,d,1,()=>{
    const x=0.857,y=4.31;
    serviceWall(0,x,eave,fire,[],3646,[0.271]);
    serviceWall(y,b-d,eave,fire,[],3647,[4.935]);
    for(const [p,q,u,w] of [[x,0,x+0.698,-0.603],[x+0.698,-0.603,y-0.709,-0.603],[y-0.709,-0.603,y,0]])
      segment(p,q,u,w,l=>{
        const r=l>1?1.232:0.543,c=l/2;
        wall(0,l,0.068,eave,weathered,[utility(c,r,1.761,3.373),hung(c,r,4.889,6.765,'slat',cream)],3655+l);
        B(0,-0.031,7.877,l,0.13,8.051,fire);
      });
    // Two small hips protect the oriel without crossing the rail.
    const at=(x,y,z)=>new V(x,y,z);
    quad(at(x,0,8.649),at(x+0.698,-0.717,8.076),at(y-0.709,-0.717,8.076),at(y,0,8.649),slateRed);
    quad(at(x,0,8.059),at(x+0.698,-0.717,8.076),at(x,0,8.649),at(x,0,8.649),slateRed);
    quad(at(y-0.709,-0.717,8.076),at(y,0,8.035),at(y,0,8.649),at(y,0,8.649),slateRed);
    line(x+0.683,-0.698,8.048,y-0.686,-0.697,8.048,0.061,shale,6);
  });
  turn(width,b,2,()=>{
    wall(0,width,h-0.241,eave,oldBrick,[],3651);
    wall(0,0.253,0.072,h,oldBrick,[],3652);
  });
  const w=5.443;
  for(const [x,t] of [[0,3],[w,1]])turn(x,t===3?end:b,t,()=>{
    serviceWall(0,end-b,h,oldBrick,t===3?[utility(1.116,0.786),hung(1.121,0.796,4.834,6.647,'reed')]:
      [hung(0.966,0.84,3.014,5.139,'reed'),hung(2.892,0.856,4.832,6.572,'parted'),utility(2.875,0.861)],
      3653+t,[t===3?0.254:3.87]);
    intake(2.073,0,1.029,0.556,0.263);
  });
  turn(w,end,2,()=>{
    serviceWall(0,w,h,weathered,[
      utility(1.455,1.184,1.791,3.426),rearDoor(3.782,0.957,green,2.631),
      hung(1.435,1.131,4.92,6.625,'parted'),hung(3.694,1.139,4.901,6.631,'slat',cream),cellar(1.455,1.131),
    ],3661,[0.276,5.176]);
    meter(4.705,0,1.573);
  });
  sheet(-0.068,w+0.051,b-0.141,end+0.116,h,creamFelt,1.218,metal);
  for(const x of [0.071,w-0.077]){
    B(x-0.081,b,h-0.079,x+0.077,end+0.097,h+0.151,weathered);
    B(x-0.102,b,h+0.131,x+0.113,end+0.142,h+0.206,metal);
  }
  B(-0.017,end-0.076,h-0.085,w+0.023,end+0.095,h+0.146,weathered);
  B(-0.069,end-0.092,h+0.133,w+0.072,end+0.145,h+0.194,metal);
  vent(3.967,16.49,h,0.442,0.147,metal);
  drive(0.069,end-0.04,w,end+1.537,0.143,2);
  drive(1.067,end+1.521,2.395,end+7.874,0.141,2);
  woodFence(-0.046,17.274,-0.046,25.363,1.674);
}
const oldBrick=red(0x803f31);
function roofGarden() {
  const y=10.276,d=15.544;
  sheet(-0.058,width+0.065,y-0.081,d+0.061,8.114,tar,1.163,zinc);
  for(const x of [0.228,1.273,2.258,3.477,4.648,5.291])
    B(x-0.041,y,8.092,x+0.039,d-0.091,8.24,oak);
  for(let i=0;i<35;i++){
    const u=y+i*0.146;
    B(0.119,u,8.226,5.573,u+0.139,deck,birch);
  }
  for(const x of [0.114,width-0.126]){
    B(x-0.093,y,8.017,x+0.101,d,8.365,brown);
    B(x-0.119,y,8.339,x+0.134,d+0.064,8.396,metal);
    sideGuard(x,y,d-0.091,deck,green,1.103);
    B(x-0.056,y,9.356,x+0.061,d,9.437,oak);
  }
  B(0.03,d-0.113,8.013,width-0.027,d+0.041,8.348,oldBrick);
  guard(0.127,5.541,d-0.116,deck,1.083,green,0.139);
  B(0.071,d-0.159,9.342,5.625,d-0.069,9.412,oak);
  // A round table appears in the 2024 image. The white sail in the
  // summer image has four taut corners and concave, rope-filled hems.
  line(2.68,12.73,deck,2.68,12.73,8.942,0.072,metal,8);
  line(2.68,12.73,8.923,2.68,12.73,9.003,0.661,straw,20);
  line(2.68,12.73,deck,2.68,12.73,deck+0.069,0.338,moss,12);
  for(const [x,y] of [[1.124,13.208],[4.644,12.144],[4.679,13.876]]) {
    line(x,y,deck,x,y,deck+0.41,0.183,oak,9,0.284);
    line(x,y,deck+0.411,x,y,deck+0.437,0.256,rock,9);
  }
  const cloth=new M(0xe2d9b9,0.142),bottom=new M(0xc4b898,0.137);
  const point=(u,v)=>new V(0.382+3.806*u+0.231*(1-2*u)*Math.sin(v*Math.PI),
    10.855+3.936*v+0.284*(1-2*v)*Math.sin(u*Math.PI),
    10.511+0.246*(1-2*v)*(1-2*u)-0.197*Math.sin(v*Math.PI)*Math.sin(u*Math.PI));
  const n=7;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++) {
    const a=point(i/n,j/n),b=point((i+1)/n,j/n),c=point((i+1)/n,(j+1)/n),d=point(i/n,(j+1)/n);
    quad(a,b,c,d,cloth);
    const t=Z.scale(-0.018);
    quad(b.add(t),a.add(t),d.add(t),c.add(t),bottom);
    for(const [l,r,edge] of [[a,b,j===0],[b,c,i===n-1],[c,d,j===n-1],[d,a,i===0]])
      if(edge)line(l.x,l.y,l.z,r.x,r.y,r.z,0.024,straw,5);
  }
  for(const u of [0,1])for(const v of [0,1]) {
    const q=point(u,v);
    const x=u?5.213:0.16,p=v?15.103:10.562;
    line(x,p,deck,x,p,q.z+0.175,0.033,metal,7);
    line(x,p,q.z+0.114,q.x,q.y,q.z,0.014,straw,5);
  }
}
export function sussexThirtySix(){
  group('苏塞克斯大街三十六号 · 36 Sussex Avenue');
  turn(f.x,f.y,0,()=>{
    bowWindow();redDormer();service();roofGarden();
  });
}
