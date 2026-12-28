// 35 and 37 Sussex. HPS 2016 Figure 24 plus HPS 2024 Figure 29 show the
// same three gables from opposed angles, before and after porch repairs.
// The street-facing windows have white transoms, not segmental arches.
import { B,V,M,X,Y,Z,group,turn,face,line,quad,stroke,red } from '../../robarts/sussex-detail.js';
import { cut,entry,sill,iron,zinc,ivory,guard,sign,downlight,intake } from '../../robarts/huron-detail.js';
import { houseWall as wall,directions,sash,segment,drip,pipe,sideGuard,cellar,sheet,
  vent,treads,meter,tar } from './fabric.js';
import { white,cream,hung,frontDoor,numbered,utility,rearDoor,valleyRoof,flankGable,serviceWall,rain } from './washington-parts.js';
import { stack } from './washington-roof.js';
import { drive,woodFence } from './washington-lane.js';
import { roofSlate } from '../../../../../engine/materials/masonry.js';
import { westPorches } from '../../../../../simulation/campus/quad-west.js';

const f=westPorches.sussex3537,backWest=westPorches.sussex37Kitchen;
const width=11.704,depth=9.273,y=1.481,h=7.364,top=10.913,ridge=5.302;
const brick=red(0x9d4934),end=red(0x85402d),redder=red(0x9d4730),redBrown=red(0x88402e);
const plum=red(0x713125),old=red(0x8a5740),base=new M(0xb1a593,0.0216);
const blueGrey=new M(0x859599,0.0218),sage=new M(0x587672,0.0218),join=new M(0xa3937e,0.0218);
const drift=new M(0xc7c2b9,0.0218),pearl=new M(0xf1e9d6,0.0218),clay=new M(0xb47150,0.0218);
const slate=new M(0x625149,roofSlate),metal=new M(0x423b3a,0.314),grey=new M(0xbbb6ac,0.0214);
const wood=new M(0xb18057,0.0218),steel=new M(0x484343,0.317),brown=new M(0x705b48,0.0218);
function apron(a,b,z,m,n) {
  B(a,-0.035,z-0.462,b,0.009,z-0.079,plum);
  const dx=(b-a)/n;
  for(let j=0;j<n;j++){
    const x=a+j*dx;
    B(x+0.007,-0.066,z-0.476,x+dx-0.015,0.019,z-0.108,m);
  }
  B(a-0.015,-0.099,z-0.111,b+0.012,0.076,z-0.037,cream);
}
function whiteTransom(g) {
  for(const k of directions) {
    const x=g.x+k*g.r;
    B(x-0.043,-0.019,g.low,x+0.042,0.108,g.z+0.063,white);
    B(x-0.027,0.012,g.low,x+0.025,0.144,g.z,drift);
  }
  B(g.x-g.r-0.052,-0.051,g.z,g.x+g.r+0.051,0.137,g.z+0.093,pearl);
  B(g.x-g.r-0.017,0.057,g.split-0.041,g.x+g.r+0.019,0.166,g.split+0.049,white);
  B(g.x-g.r,0.101,g.low+0.919,g.x+g.r,0.145,g.low+0.974,white);
}
function frontPanel(len,x,wid,windows,seed,m,triple){
  wall(0,len,0.064,h,m,windows,seed);
  for(const g of windows)whiteTransom(g);
  B(0,-0.039,0.087,len,0.09,0.701,base);
  drip(0,len,0,0.678,0.078,0.093,old);
  const wide=triple?0.081:0.034;
  apron(x-wid/2-wide,x+wid/2+wide,windows[1].low,m,triple?9:6);
}
function brickReturn(x,y,u,v,a,b,seed,m){
  segment(x,y,u,v,len=>{
    const p=len/2;
    frontPanel(len,p,0.699,[
      hung(p,0.701,1.269,3.59,a,white,{split:3.056,depth:0.135}),
      hung(p,0.716,4.664,6.693,b,cream,{split:6.198,depth:0.144}),
    ],seed,m,false);
  });
}
function thirtyFive(){
  // The outer window turns toward the east lane and the inner one faces
  // the fretwork. Neither is parallel with the large central light.
  brickReturn(0,0.966,1.167,0,'parted','slat',3501,brick);
  turn(1.167,0,0,()=>{
    const low=hung(1.282,1.164,1.228,3.606,'parted',white,{split:3.048,depth:0.199});
    const high=hung(1.282,1.141,4.637,6.723,'curtain',white,{split:6.217,depth:0.193});
    frontPanel(2.524,1.282,1.157,[low,high],3502,brick,true);
    B(1.263,0.066,1.238,1.313,0.134,3.031,white);
    B(1.261,0.065,4.648,1.316,0.132,6.201,white);
  });
  brickReturn(3.691,0,4.786,0.91,'slat','parted',3503,brick);
  turn(4.786,0.91,1,()=>wall(0,y-0.91,0.073,h,brick,[],3504));
  turn(0,depth,3,()=>{
    const len=depth-0.966;
    serviceWall(0,len,h,end,[
      utility(1.89,0.921,1.493,3.295),cellar(1.891,0.828),
      hung(2.06,0.939,4.734,6.436,'slat',drift),
    ],3505,[0.212]);
    flankGable(0,depth-ridge,len,h,top,end,white,null,3506);
    pipe(len-0.387,0,0.35,h-0.121,metal);
    B(4.567,-0.075,6.32,4.822,0.024,6.507,steel);
    line(0.046,-0.087,0.884,len-0.218,-0.087,0.884,0.022,metal);
  });
}
function thirtySeven(){
  brickReturn(7.844,0.974,8.792,0.069,'parted','reed',3701,redder);
  turn(8.792,0.069,0,()=>{
    frontPanel(1.912,0.965,1.119,[
      hung(0.965,1.124,1.246,3.644,'reed',white,{split:3.094}),
      hung(0.965,1.119,4.627,6.716,'slat',white,{split:6.21}),
    ],3702,redder,true);
    for(const [a,b] of [[1.344,3.119],[4.694,6.201]])B(0.948,0.098,a,0.986,0.183,b,pearl);
    for(const u of [0.353,1.447])B(u,-0.026,0.781,u+0.126,0.059,1.052,base);
  });
  brickReturn(10.704,0.069,width,0.916,'parted','slat',3703,redder);
  turn(7.844,y,3,()=>wall(0,y-0.974,0.071,h,redder,[],3704));
  turn(width,0.916,1,()=>{
    const len=depth-0.916;
    serviceWall(0,len,h,redBrown,[utility(5.867,0.918),cellar(5.867,0.761),
      hung(5.946,0.894,4.721,6.432,'curtain',drift)],3705,[0.207]);
    flankGable(0,ridge-0.916,len,h,top,redBrown,white,null,3706);
    meter(7.839,0,1.487);
    intake(2.936,0,1.148,0.362,0.217,metal);
    B(len-0.047,-0.071,0.157,len+0.082,0.112,7.326,redBrown);
  });
}
// The fringe and brackets are sawn separately and leave sky visible
// through the pierced strip. Three turned posts under the two arches.
function post(x,b,h) {
  const u=f.front+0.123;
  B(x-0.084,u-0.086,b,x+0.081,u+0.085,b+0.721,white);
  B(x-0.102,u-0.119,b,x+0.107,u+0.124,b+0.101,drift);
  line(x,u,b+0.724,x,u,h-0.598,0.073,pearl,8,0.061);
  for(const z of [b+0.716,b+0.816,b+1.101,b+1.235,h-0.761,h-0.66,h-0.527])
    line(x,u,z,x,u,z+0.064,0.105,white,8);
  B(x-0.076,u-0.091,h-0.629,x+0.079,u+0.091,h,white);
  B(x-0.106,u-0.114,h-0.101,x+0.107,u+0.117,h,pearl);
}
function fret(a,b,z){
  const y=f.front+0.054;
  const n=Math.round((b-a)/0.112);
  for(let i=0;i<=n;i++){
    const x=a+i*(b-a)/n;
    B(x-0.017,y-0.018,z-0.271,x+0.016,y+0.031,z,pearl);
    B(x-0.029,y-0.026,z-0.236,x+0.029,y+0.047,z-0.177,white);
    B(x-0.029,y-0.023,z-0.092,x+0.03,y+0.037,z-0.031,white);
  }
  B(a,y-0.06,z-0.296,b,y+0.108,z-0.224,white);
  for(const k of directions){
    const x=k>0?a:b;
    const pts=[[0.009,-0.894],[0.101,-0.812],[0.12,-0.692],[0.207,-0.68],
      [0.217,-0.549],[0.321,-0.551],[0.372,-0.417],[0.483,-0.4],[0.596,-0.273]];
    for(let i=1;i<pts.length;i++){
      const p=pts[i-1],q=pts[i];
      stroke(x+p[0]*k,y-0.049,z+p[1],x+q[0]*k,z+q[1],0.071,white,0.14);
    }
    for(const [p,r] of [[0.093,0.721],[0.166,0.64],[0.246,0.529],[0.334,0.467],[0.419,0.383]])
      B(x+p*k-0.017,y-0.019,z-r,x+p*k+0.017,y+0.091,z-0.268,pearl);
    line(x+0.132*k,y+0.018,z-0.44,x+0.132*k,y-0.082,z-0.44,0.063,white,8);
    line(x+0.132*k,y-0.082,z-0.44,x+0.132*k,y-0.089,z-0.44,0.022,drift,8);
  }
}
function gallery(){
  const a=f.a,b=f.b,r=f.front,t=f.top;
  turn(0,y,0,()=>{
    const left=frontDoor(5.491,1.121,t,sage,white),right=frontDoor(7.089,1.083,t,blueGrey,pearl);
    const topLeft=hung(5.498,0.938,4.642,6.711,'slat',white,{split:6.189});
    const topRight=hung(7.152,0.972,4.672,6.727,'parted',white,{split:6.204});
    wall(4.783,7.846,0.057,h,brick,[left,right,topLeft,topRight],3571);
    numbered(left,35,1,1);numbered(right,37,-1,0);
    whiteTransom(topLeft);whiteTransom(topRight);
    downlight(5.466,-0.341,3.891,2.71,4.323);downlight(7.118,-0.363,3.889,2.256,3.171);
  });
  B(a,r,0.083,b,0.872,t-0.121,join);
  for(let i=0;i<13;i++){
    const u=r+(y-r)*i/13;
    B(a-0.041,u,t-0.112,b+0.011,u+(y-r)/13-0.007,t,drift);
  }
  const wid=3.187,run=f.flights[0][3],c=6.324,out=r-(f.count-1)*run;
  B(c-wid/2-0.108,out-run-0.473,0.084,c+wid/2+0.112,r-0.119,f.pad,grey);
  for(let j=1;j<f.count;j++) {
    const z=t-j*f.rise,u=r-j*run;
    B(c-wid/2,u,0.126,c+wid/2,u+run,z-0.042,wood);
    B(c-wid/2-0.027,u-0.041,z-0.049,c+wid/2+0.028,u+run,z,wood);
  }
  for(const k of directions){
    const x=c+k*(wid/2-0.053);
    line(x,out-0.137,t-(f.count-1)*f.rise+0.832,x,r+0.102,t+0.912,0.048,pearl,4);
    line(x,out-0.038,0.314,x,r,t+0.128,0.038,drift,4);
    for(let j=1;j<f.count;j++){
      const u=r-j*run,z=t-j*f.rise;
      B(x-0.043,u-0.051,z-0.138,x+0.047,u+0.055,z+0.876,white);
      B(x-0.058,u-0.058,z+0.584,x+0.06,u+0.062,z+0.637,white);
    }
    sideGuard(x,r+0.113,0.994,t,white,0.828);
  }
  for(const x of [4.684,6.319,7.932])post(x,t,3.972);
  for(const [x,u] of [[4.704,6.334],[6.329,7.923]])fret(x,u,3.961);
  B(4.512,r-0.051,3.917,8.068,y+0.041,4.094,cream);
  B(4.363,r-0.121,4.021,8.131,y+0.02,4.152,join);
  B(4.334,r-0.181,4.122,8.204,y+0.049,4.224,metal);
  B(4.424,r-0.08,4.187,8.102,y,4.257,grey);
  for(const x of [4.722,7.922]){
    line(x,y-0.092,5.952,x,0.069,6.778,0.071,white,4);
    B(x-0.093,0.046,6.707,x+0.102,y,6.812,white);
  }
  const base=new V(4.451,-0.417,6.908),u=X.scale(3.619),v=new V(0,1.919,0.612);
  face(base,u,v,slate);
  face(base.sub(Z.scale(0.074)),v,u,white);
  for(let i=1;i<9;i++)face(base.add(v.scale(i/9)).add(Z.scale(0.009)),u,Y.scale(0.022),tar);
  B(4.351,-0.49,6.781,8.136,-0.322,6.932,metal);
  for(const x of [4.451,8.075]){
    line(x,-0.457,6.862,x,y,7.464,0.058,pearl,4);
    B(x-0.046,0.733,6.851,x+0.055,y,7.299,brick);
  }
  drive(5.656,-7.361,6.959,out-0.383,0.187,1);
  // The open diagonal rail around the large tree in the east garden.
  for(const [x,u,v,d,n] of [[0.012,-1.859,0.012,-6.097,2],[0.012,-6.097,3.037,-6.097,2]])
    segment(x,u,v,d,len=>{
      for(let i=0;i<=n;i++){
        const q=len*i/n;
        line(q,0,0.116,q,0,1.212,0.023,metal,6);
        if(i){
          const a=len*(i-1)/n;
          line(a,0,1.14,q,0,1.14,0.022,metal,6);
          line(a,0,1.09,q,0,0.206,0.011,metal,5);
          line(a,0,0.201,q,0,1.104,0.011,metal,5);
        }
      }
    });
}
// Deep white bargeboards, a broad tie with cut diamonds, then arched
// shoulders that pass in front of the attic lights at the two large bays.
function verge(x,y,half,peak,light,side){
  const base=side?h:8.963,ratio=(peak-base)/half;
  for(const k of directions) {
    const p=x+k*half;
    stroke(p,y-0.056,base-0.121,x,peak-0.118,0.241,white,0.177);
    stroke(p,y-0.112,base-0.036,x,peak-0.03,0.068,pearl,0.046);
    stroke(p,y-0.127,base+0.021,x,peak+0.031,0.039,rain,0.057);
    const u=x+k*(half-0.272);
    const a=base+0.621;
    B(u-0.052,y-0.102,base-0.094,u+0.06,y+0.087,base+0.372,white);
    line(u,y-0.003,base-0.082,u,y-0.003,base-0.268,0.076,white,6,0.021);
    for(let j=0;j<6;j++){
      const r=(j+0.6)/6;
      const v=x+k*(half-0.28-r*0.504);
      const top=peak-Math.abs(x-v)*ratio-0.189;
      B(v-0.018,y-0.066,a-0.618+0.411*Math.sqrt(r),v+0.016,y+0.034,top,pearl);
    }
    stroke(u,y-0.107,base+0.013,x+k*(half-0.765),base+0.423,0.062,white,0.127);
  }
  const z=light.z+0.262,r=(peak-z)/ratio;
  const p=new V(x-r,y-0.019,z),q=new V(x+r,y-0.018,z),u=new V(x,y-0.019,peak-0.067);
  quad(p,q,u,u,pearl);
  B(x-r-0.089,y-0.069,z-0.251,x+r+0.089,y+0.046,z-0.176,white);
  B(x-r-0.066,y-0.07,z-0.034,x+r+0.066,y+0.042,z+0.043,cream);
  const count=side?11:8;
  for(let j=0;j<=count;j++){
    const s=x-r+j*2*r/count;
    B(s-0.012,y-0.041,z-0.216,s+0.016,y+0.019,z-0.029,white);
    B(s-0.027,y-0.063,z-0.168,s+0.031,y+0.043,z-0.097,pearl);
  }
  B(x-0.046,y-0.083,z+0.048,x+0.043,y+0.019,peak-0.167,white);
  if(side)for(const k of directions)stroke(x,y-0.074,z+0.084,x+k*r*0.529,z+0.456,0.053,white,0.073);
}
function roof(){
  const left=hung(2.446,0.963,7.68,9.281,'curtain',pearl,{split:8.52});
  const right=hung(9.756,0.865,7.691,9.338,'reed',white,{split:8.527});
  const mid=hung(6.226,0.941,7.683,8.816,'parted',white,{split:8.218});
  valleyRoof(-0.178,width+0.171,1.116,ridge,depth+0.08,h,top,slate,[
    [2.446,2.279,0,10.908,left,brick,cream,null],
    [6.226,1.354,0.877,9.982,mid,white,pearl,null,8.963],
    [9.756,2.069,0.069,10.889,right,redder,cream,null],
  ],3581,white,true,true);
  verge(2.446,-0.261,2.278,10.907,left,true);
  verge(9.756,-0.196,2.069,10.889,right,true);
  verge(6.226,0.628,1.356,9.984,mid,false);
  for(const [a,b,v] of [[0,1.158,0.976],[3.681,4.799,0.917],[7.833,8.804,0.974],[10.696,width,0.922]]){
    const k=a<1||a>7&&a<8;
    const x=k?b:a;
    const q=k?a:b;
    const p=new V(x,0.037,h-0.046),t=new V(q,0.038,h-0.048),s=new V(q,v,h-0.049);
    if(k)quad(p,t,s,s,pearl);else quad(t,p,s,s,pearl);
    B(a-0.039,-0.091,h-0.186,b+0.049,0.069,h-0.056,cream);
    B(a-0.057,-0.132,h-0.094,b+0.067,0.141,h-0.017,metal);
  }
  stack(0.423,ridge-0.031,9.41,11.914,redder,0.591,0.842,base);
  stack(11.216,ridge+0.022,9.361,11.601,redBrown,0.549,0.776);
}
function kitchen(){
  const l=1.606,r=10.471,a=6.224,b=18.09;
  const cap=7.087,q=20.671;
  turn(width,depth,2,()=>{
    const start=width-r,end=width-l;
    wall(0,start,0.082,h,redBrown,[hung(0.659,0.77,4.648,6.405,'slat',cream),cellar(0.671,0.73)],3572);
    wall(end,width,0.075,h,redBrown,[utility(11.001,0.69),hung(10.936,0.711,4.744,6.28,'reed')],3573);
    wall(start,end,cap-0.179,h,redder,[],3574);
    pipe(0.19,0,0.273,h-0.046,metal);
    pipe(11.504,0,0.216,h-0.045,metal);
  });
  turn(l,b,3,()=>{
    const len=b-depth;
    serviceWall(0,len,cap,old,[utility(2.33,0.89),utility(5.778,0.977),cellar(5.711,0.826),
      hung(2.356,0.941,4.304,6.043,'parted'),hung(5.742,0.959,4.31,6.027,'slat')],3576,[0.219]);
    line(0.108,-0.14,3.545,7.791,-0.14,3.545,0.026,steel,5);
  });
  turn(r,depth,1,()=>{
    const len=b-depth;
    serviceWall(0,len,cap,redBrown,[utility(2.941),cellar(2.971,0.784),
      hung(2.901,0.921,4.302,6.083,'closed'),hung(6.379,0.977,4.327,6.07,'parted')],3577,[0.624]);
    intake(4.642,0,1.092,0.648,0.364,zinc);meter(6.331,0,1.381);
  });
  turn(r,b,2,()=>{
    const len=r-l,span=r-a;
    const door=entry(5.412,1.087,0.226,2.543,{trim:sage,depth:0.216,wood:true,split:2.259});
    serviceWall(span,len,cap,brick,[door,utility(7.431,1.133,1.437,3.153),cellar(7.463,1.104),
      hung(5.46,0.928,4.256,5.996,'reed'),hung(7.477,1.129,4.265,6.042,'parted')],3578,[len-0.124]);
    serviceWall(0,span,cap,redder,[
      hung(1.148,1.053,4.263,6.021,'slat'),hung(3.183,0.921,4.254,6.05,'curtain'),
    ],3579,[0.238]);
    B(span-0.031,-0.117,0.131,span+0.024,0.044,cap-0.074,brick);
    B(4.685,-0.415,0.138,6.147,0.061,0.226,base);
    B(4.461,-1.092,2.783,6.604,0.08,2.869,metal);
    for(const x of [4.588,6.401])line(x,-0.985,2.781,x,0.02,2.069,0.039,metal,5);
    downlight(5.424,-0.391,2.746,2.914,2.989);
    drive(4.729,-5.787,6.073,-0.054,0.183,2);
    drive(6.064,-4.311,8.681,-2.633,0.185,3);
  });
  // Lower white membrane over the shallow shed at 37 is absent from
  // the city roof ring but visible both summer and winter.
  turn(r,q,2,()=>{
    const door=entry(1.511,1.076,backWest.top,3.15,{trim:blueGrey,wood:true,split:2.851});
    serviceWall(0,r-a,4.237,old,[door,hung(3.165,1.103,1.519,3.201,'slat',drift)],3713,[0.184]);
    treads(backWest,metal,brown,false);
    for(const x of [0.772,2.171])B(x-0.079,-0.827,0.15,x+0.078,-0.667,backWest.top,wood);
    for(const x of [0.799,2.164])sideGuard(x,backWest.front,0,backWest.top,metal,0.784);
    drive(0.586,-4.159,3.635,0.044,0.181,1);
    downlight(1.522,-0.136,3.752,2.411,2.997);
    B(0.773,-0.47,3.798,2.234,0.046,3.869,steel);
    pipe(4.054,0,0.221,4.252,white);
  });
  turn(a,q,3,()=>serviceWall(0,q-b,4.247,old,[utility(1.298,0.944)],3714));
  turn(r,b,1,()=>wall(0,q-b,0.089,4.239,redBrown,[],3715));
  sheet(a-0.126,r+0.123,b-0.061,q+0.147,4.335,grey,1.121,rain);
  B(a-0.169,q+0.068,4.133,r+0.162,q+0.182,4.351,rain);
  sheet(l-0.147,r+0.143,depth-0.068,b+0.155,7.177,grey,1.063,rain);
  for(const x of [l-0.128,r+0.106]){
    B(x-0.039,depth,6.998,x+0.056,b+0.117,7.24,metal);
    B(x-0.051,depth,7.23,x+0.073,b+0.13,7.26,rain);
  }
  B(l-0.161,b+0.03,7.014,r+0.16,b+0.185,7.223,rain);
  for(const [x,v] of [[3.317,13.767],[7.565,13.767],[7.049,15.19]])
    vent(x,v,7.174,0.287,0.083,zinc);
  woodFence(6.114,q+0.13,6.114,24.29,1.659);
  woodFence(l+0.016,b+0.268,l+0.016,24.361,1.412);
}
export function sussexThirtyFive(){
  group('苏塞克斯大街三十五与三十七号 · 35 and 37 Sussex Avenue');
  turn(f.x,f.y,2,()=>{
    thirtyFive();thirtySeven();
    gallery();roof();kitchen();
  });
}
