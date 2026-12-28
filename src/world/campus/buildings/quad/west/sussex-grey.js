// 28/30 Sussex Avenue. The grey, pierced bargeboards, sash pairs, long
// hip porch, centre pediment and plumbing at the east wall are visible
// together in Toronto HPS 30. The municipal 16.64 m figure resolves to
// tree canopy. The unobstructed side of the two roofs is near 10.5 m.
import { B,V,M,X,Y,Z,turn,group,red,line,stroke,face,quad } from '../../robarts/sussex-detail.js';
import { cut,entry,iron,zinc,ivory,guard,downlight,sign,brass,intake,bed } from '../../robarts/huron-detail.js';
import { houseWall as wall,sash,directions,drip,meter,pipe,sheet,sideGuard,cellar,
  vent,jack,tar,ashlar,segment } from './fabric.js';
import { hung,utility,frontDoor,numbered,verandaPier,rearDoor,serviceWall,
  stone,white,cream,rain,slate,grey,shade } from './washington-parts.js';
import { crossRoof,stack } from './washington-roof.js';
import { maple,oak,graphite,alum,balcony,openSteps,boxDormer } from './sussex-timber.js';
import { drive,woodFence,catchBasin } from './washington-lane.js';
import { westPorches } from '../../../../../simulation/campus/quad-west.js';
const f=westPorches.sussex2830;
const redWall=red(0xa14f37),light=red(0xaf563a),side=red(0x994732),rear=red(0x8c4938),tawny=red(0x92543e);
const greyBoard=new M(0x66666a,0.0218),shadow=new M(0x45454a,0.0218),dark=new M(0x36393f,0.0218);
const gunmetal=new M(0x69696b,0.313),nickel=new M(0x878884,0.337),sand=new M(0xc4b39c,0.0212);
const brickAsh=new M(0x918175,0.0216),clay=new M(0x7e5945,0.0218);
const membrane=new M(0x67625e,0.0214),storey=7.172,apex=10.592,w=11.763,end=9.995;
function porch(){
  const l=f.a,r=f.b,front=f.front+0.131;
  openSteps(f,oak,maple);
  for(const [a,b] of [[0.507,3.767],[8.002,11.139]]){
    guard(a,b,front,f.top,0.828,maple,0.121);
    B(a,front-0.061,f.top+0.823,b,front+0.071,f.top+0.884,oak);
  }
  sideGuard(0.466,front,-0.055,f.top,maple,0.854);
  sideGuard(11.187,front,-0.055,f.top,maple,0.854);
  for(const x of [0.536,3.799,5.919,7.958,11.104]){
    const a=x-0.231,b=x+0.231,d=front-0.232;
    B(a,d,0.081,b,front+0.231,1.617,side);
    B(a-0.047,d-0.061,1.594,b+0.059,front+0.288,1.736,sand);
    B(a-0.022,d-0.022,1.721,b+0.028,front+0.259,1.774,ashlar);
    verandaPier(x,front,1.767,3.554,greyBoard,true);
    B(a,d,3.477,b,front+0.212,3.577,greyBoard);
  }
  // The raised apron conceals the low ends of the joists at street level.
  for(const [a,b] of [[0.166,3.924],[7.832,11.493]])for(let i=0;i<4;i++)
    B(a,f.front-0.036,0.122+i*0.16,b,f.front+0.012,0.267+i*0.16,i%2?maple:oak);
  for(const x of [0.442,11.239])for(let i=0;i<5;i++)
    B(x-0.062,front,0.121+i*0.123,x+0.073,0.039,0.231+i*0.123,maple);
  B(l-0.17,-2.661,3.539,r+0.17,0.094,3.627,greyBoard);
  for(let i=0;i<17;i++){
    const y=-2.615+0.158*i;
    B(l-0.151,y,3.525,r+0.151,y+0.027,3.554,shadow);
  }
  for(const x of [4.886,6.799]){
    B(x-0.106,-1.288,3.411,x+0.105,-1.069,3.531,dark);
    B(x-0.078,-1.267,3.391,x+0.079,-1.09,3.417,new M(0xffc46a,1.811));
    downlight(x,-1.151,3.359,2.393,3.509);
  }
  const a=-0.047,b=11.731,y=-2.948,z=3.826,t=4.251;
  const A=new V(a,y,z),C=new V(b,y,z),L=new V(1.019,0.078,t),R=new V(10.584,0.078,t);
  quad(A,C,R,L,slate);
  quad(A,L,new V(a,0.078,z),new V(a,0.078,z),slate);
  quad(C,new V(b,0.078,z),R,R,slate);
  for(const [x,u] of [[a,L.x],[b,R.x]]){
    line(x,y,z+0.02,u,0.087,t+0.02,0.047,zinc,5);
    B(x-0.071,y,3.643,x+0.072,0.117,z+0.017,greyBoard);
    B(x-0.147,y-0.074,z-0.038,x+0.133,0.094,z+0.043,gunmetal);
    B(x-0.031,y+0.092,3.613,x+0.047,0.141,3.677,shadow);
  }
  B(a-0.056,y,3.643,b+0.057,-2.478,z,greyBoard);
  B(a-0.122,y-0.135,z-0.043,b+0.128,y+0.077,z+0.053,gunmetal);
  B(a-0.053,y+0.207,3.605,b+0.049,y+0.28,3.711,shadow);
  for(let i=0;i<82;i++) {
    const x=a+0.041+i*0.143;
    B(x,y-0.019,3.586,x+0.063,y+0.12,3.662,greyBoard);
  }
  // Return the low central tympanum into the hip, over the shared pier.
  const x=5.883,p=new V(x,y-0.135,4.219),q=new V(x,-0.093,4.219);
  for(const k of directions){
    const v=new V(x+1.911*k,y-0.136,3.834);
    const u=new V(x+1.789*k,y-0.061,3.832);
    if(k<0)quad(q,v,p,p,grey);else quad(p,v,q,q,grey);
    stroke(v.x,y-0.184,v.z,x,p.z,0.121,greyBoard,0.194);
    stroke(v.x,y-0.198,v.z+0.054,x,p.z+0.053,0.035,nickel,0.104);
    const m=new V(x,u.y,u.z);
    if(k<0)quad(u,m,p,p,shadow);else quad(m,u,p,p,shadow);
  }
  B(3.922,y-0.154,3.767,7.841,y+0.053,3.852,greyBoard);
  // Separate concrete tracks in the grass, clear of a young maple.
  drive(4.438,-9.235,5.423,-3.415,0.143,1);
  drive(6.31,-9.239,7.311,-3.416,0.143,1);
}
function facade(){
  const a=frontDoor(4.964,1.137,f.top,dark,greyBoard,false);
  const b=frontDoor(6.826,1.161,f.top,dark,greyBoard,false);
  const lower=[
    hung(1.466,0.914,1.435,3.324,'slat'),hung(3.041,0.916,1.446,3.324,'parted'),a,b,
    hung(8.704,0.904,1.431,3.333,'reed'),hung(10.228,0.909,1.429,3.33,'curtain'),
  ];
  const upper=[
    hung(1.461,0.867,4.454,6.487,'parted'),hung(3.049,0.881,4.452,6.488,'reed'),
    hung(8.72,0.886,4.461,6.476,'slat'),hung(10.231,0.874,4.46,6.477,'reed'),
  ];
  wall(0,w,0.053,4.212,redWall,lower,2807);
  wall(0,4.123,4.207,storey,redWall,upper.slice(0,2),3011);
  wall(7.635,w,4.206,storey,light,upper.slice(2),2811);
  const triple=sash(5.892,3.007,4.447,2.31,3,white,{split:5.741,drape:'parted'});
  wall(4.122,7.639,4.208,storey,greyBoard,[triple],3014,-0.061);
  for(const g of [...lower,...upper]){
    if(g.door)continue;
    jack(g.x,0,g.z,2*g.r,side,null,0.214);
    B(g.x-g.r-0.075,-0.125,g.low-0.103,g.x+g.r+0.078,0.104,g.low,white);
    B(g.x-g.r-0.021,0.126,g.z-0.629,g.x+g.r+0.023,0.164,g.z-0.598,cream);
  }
  for(const x of [4.147,4.331,5.341,6.397,7.53,7.646])
    B(x-0.031,-0.134,4.331,x+0.031,0.047,6.847,shadow);
  B(4.06,-0.145,6.749,7.682,0.086,6.859,dark);
  B(4.021,-0.183,4.354,7.701,0.04,4.437,greyBoard);
  numbered(a,30,-1,1);numbered(b,28,1,1);
  for(const [x,label] of [[4.014,'30'],[7.847,'28']]){
    B(x-0.121,-0.031,1.903,x+0.12,0.02,2.101,iron);
    sign(label,x,-0.044,1.941,0.157,0.098,brass);
  }
  for(const [l,r] of [[0,4.138],[7.602,w]])for(const z of [6.874,6.991])
    drip(l,r,0,z,0.081,0.085,side);
}
// Tall lancet cutouts and drilled rosettes under the two gables. Short
// pendant strips hang from an open row of spindles over each attic light.
function lace(x,y,r,z,t,m){
  const h=t-z,foot=t-1.259;
  const stud=(u,v,d,a)=>{
    const p=(i,q)=>new V(u+q*Math.cos(i*Math.PI/6),y-0.137,v+q*Math.sin(i*Math.PI/6));
    for(let i=0;i<12;i++){
      const l=p(i,d),b=p(i+1,d),c=p(i+1,a),e=p(i,a);
      quad(l,b,c,e,m);quad(e,c,c.add(Y.scale(0.053)),e.add(Y.scale(0.053)),shadow);
    }
  };
  for(const k of directions){
    const a=x+k*r;
    stroke(a,y-0.072,z-0.122,x,t-0.046,0.165,m,0.201);
    stroke(a,y-0.092,z-0.183,x,t-0.139,0.047,shadow,0.076);
    stroke(a,y-0.073,z+0.011,x,t+0.051,0.046,nickel,0.059);
    const u=x+k*0.833;
    stroke(u,y-0.115,foot,x,t-0.153,0.083,m,0.118);
    stroke(u,y-0.124,foot,x,foot,0.068,m,0.117);
    for(const [d,s] of [[0.113,0.738],[0.138,0.436],[0.361,0.419],[0.21,0.131],[0.549,0.141]])
      stud(x+k*d,foot+s,0.131,0.068);
    stroke(x+0.13*k,y-0.129,foot+0.839,x+0.153*k,foot+0.548,0.051,m,0.052);
    stroke(x+0.112*k,y-0.128,foot+0.336,x+0.194*k,foot+0.218,0.049,m,0.057);
    stroke(x+0.551*k,y-0.127,foot+0.247,x+0.429*k,foot+0.349,0.041,m,0.061);
    const inner=a-k*0.791;
    stroke(a,y-0.059,z+0.003,inner,z+0.003,0.083,m,0.124);
    stroke(inner,y-0.067,z-0.854,inner,z+h*0.761/r,0.091,m,0.097);
    for(let j=1;j<=5;j++){
      const v=inner+k*j*0.122;
      stroke(v,y-0.068,z+0.013,v,t-h*Math.abs(v-x)/r-0.082,0.049,m,0.061);
    }
    let prev=[inner,z-0.76];
    for(let j=1;j<=10;j++){
      const v=[inner+k*0.735*(1-Math.cos(j*Math.PI/20)),z-0.76+0.684*Math.sin(j*Math.PI/20)];
      stroke(prev[0],y-0.054,prev[1],v[0],v[1],0.057,m,0.091);
      prev=v;
    }
    stud(inner+k*0.204,z-0.183,0.144,0.079);
    stud(inner+k*0.126,z-0.382,0.089,0.042);
  }
  B(x-0.039,y-0.161,foot-0.317,x+0.043,y-0.044,t-0.193,m);
  for(let j=-6;j<=6;j++){
    const u=x+j*0.124;
    B(u-0.024,y-0.139,foot-0.281,u+0.024,y-0.056,foot,m);
    for(const z of [foot-0.063,foot-0.218])B(u-0.039,y-0.151,z,u+0.039,y-0.058,z+0.04,m);
  }
  B(x-0.869,y-0.158,foot-0.322,x+0.871,y-0.029,foot-0.263,m);
}
function mainRoof(){
  const l=2.038,r=9.759;
  const west=hung(l,0.978,7.388,8.986,'parted');
  const east=hung(r,0.974,7.389,8.971,'slat');
  crossRoof({
    eave:storey,cap:apex,a:-0.231,b:11.968,west:l,east:r,innerW:4.307,innerE:7.55,
    fore:-0.374,front:-0.233,y0:2.516,y1:6.712,back:10.137,slopes:slate,membrane,
    gables:[[redWall,west,greyBoard,0],[light,east,greyBoard,0]],
    frontCuts:[[5.899,1.214,-0.311,10.317,sash(5.899,1.716,7.509,1.532,2,white,
      {split:8.263,drape:'slat'}),greyBoard,greyBoard,null,9.269]],
    fascia:lace,trim:shadow,seed:2830,
    rearProfile:(a,b,front,ridge)=>boxDormer({a,b,front,ridge,left:3.797,right:8.007,h:storey,
      top:apex,base:0,cap:10.268,low:storey,eave:9.997,slope:slate,trim:greyBoard,cheek:rear,
      lights:[entry(4.671,0.981,7.385,9.665,{split:9.227,wood:true,trim:dark}),
        sash(6.641,1.414,7.861,1.611,2,cream,{drape:'reed'})],seed:2817,nose:-0.178}),
  });
  for(const u of [l,r]){
    B(u-0.592,-0.083,7.281,u+0.588,0.048,7.386,white);
    B(u-0.591,-0.081,8.975,u+0.577,0.063,9.074,white);
  }
  B(4.306,-0.287,storey-0.123,7.553,0.066,storey-0.042,shadow);
  for(const x of [0.509,11.233]) {
    const n=x<5?10.693:10.915;
    const r=0.286;
    B(x-r,2.519,storey-0.23,x+r,3.387,n-0.088,side);
    for(let i=0;i<3;i++)B(x-r-0.018*i,2.501-i*0.022,n-0.307+i*0.081,
      x+r+0.018*i,3.417+i*0.022,n-0.236+i*0.081,redWall);
    B(x-r-0.032,2.467,n-0.096,x+r+0.042,3.473,n,redWall);
    line(x,2.976,n,x,2.976,n+0.227,0.129,gunmetal,10);
    line(x,2.976,n+0.222,x,2.976,n+0.261,0.157,iron,10);
    line(x,2.976,n+0.263,x,2.976,n+0.396,0.211,rain,10,0.179);
  }
  vent(8.141,5.586,apex,0.263,0.09,zinc);
  vent(4.221,5.937,apex,0.319,0.105,gunmetal);
}
function flanks(){
  turn(0,end,3,()=>{
    serviceWall(0,end,storey,side,[
      hung(1.311,0.837,4.493,6.285,'slat'),utility(1.324,0.831,1.539,3.201),
      hung(3.857,0.783,2.873,4.791,'reed',cream),cellar(3.849,0.825),
      utility(5.819,0.724),hung(5.813,0.726,4.515,6.366,'curtain'),
    ],3024,[0.331,9.786]);
    meter(4.967,0,1.653);
    B(6.681,-0.089,0.117,7.374,0.069,storey,redWall);
    B(0.064,-0.027,0.041,end-0.086,0.018,0.33,brickAsh);
  });
  turn(w,0,1,()=>{
    // Blank side elevation with the low blocked vents, service heads
    // and folded downpipe seen beside the alley in 2024.
    wall(0,end,0.053,storey,side,[],2816);
    B(0,-0.059,0.053,end,0.087,0.638,brickAsh);
    for(const z of [0.644,4.073,6.915,7.048])drip(0,end,0,z,0.046,0.052,side);
    pipe(0.394,-0.031,0.246,storey,rain);
    meter(0.179,-0.103,1.694);
    B(0.024,-0.175,1.446,0.418,0.047,1.911,alum);
    line(0.243,-0.199,1.706,0.243,-0.265,1.706,0.118,rain,8);
    B(0.19,-0.189,1.345,0.249,-0.128,4.088,gunmetal);
    line(0.217,-0.152,4.034,0.766,-0.133,4.437,0.035,zinc,6);
    for(const x of [0.385,0.774]){
      line(x,-0.126,1.771,x,-0.133,4.627,0.019,iron,5);
      B(x-0.059,-0.141,4.584,x+0.071,0.018,4.73,gunmetal);
    }
    line(0.771,-0.131,1.774,0.441,-0.141,1.646,0.023,iron,6);
    line(0.441,-0.143,1.646,0.395,0.041,1.645,0.028,iron,6);
    line(-0.057,-0.077,3.84,-1.373,-0.077,3.864,0.056,rain,6);
    line(-0.057,-0.078,3.837,0.384,-0.082,3.491,0.055,rain,6);
    // Paired dark metal enclosures sit low in the narrow service way.
    for(const x of [6.788,7.986]){
      B(x-0.297,-0.209,0.421,x+0.302,0.087,2.728,dark);
      B(x-0.331,-0.264,2.722,x+0.333,0.051,2.792,graphite);
      intake(x,-0.202,2.238,0.46,0.712,iron);
      intake(x,-0.203,0.912,0.447,0.452,iron);
      line(x-0.183,-0.216,1.346,x-0.182,-0.267,1.347,0.036,zinc,6);
    }
    pipe(end-0.278,0,0.151,storey,gunmetal);
  });
}
// The UFH photograph for No.28 shows dark brown wall cabinets, a white
// counter, black stove and a metal hood. The particular side window and
// length of this room are estimates.
function cabinets(x){
  const darkWood=new M(0x594238,0.0218),tile=new M(0xd8d4c5,0.196);
  const steel=new M(0x999590,0.377),hob=new M(0x202125,0.313);
  const l=x-1.079,r=x+1.018;
  B(l,0.225,0.841,r,1.801,0.925,oak);
  B(l,0.276,3.131,r,1.827,3.237,tile);
  B(l,1.766,0.862,r,1.819,3.17,tile);
  for(const x of [l,r])B(x-0.051,0.215,0.88,x+0.064,1.811,3.224,tile);
  for(let j=0;j<5;j++) {
    const z=1.721+j*0.184;
    B(l,1.738,z,r,1.767,z+0.012,alum);
  }
  for(let j=0;j<9;j++)B(l+j*0.25,1.748,1.562,l+j*0.25+0.008,1.763,2.417,alum);
  for(const k of directions) {
    const c=x+0.656*k;
    B(c-0.261,1.103,0.933,c+0.264,1.772,1.725,darkWood);
    B(c-0.279,1.021,1.721,c+0.269,1.794,1.799,tile);
    B(c-0.279,1.436,2.238,c+0.271,1.754,3.144,darkWood);
    B(c-0.229,1.411,2.286,c+0.235,1.457,3.081,clay);
    B(c-k*0.187,1.388,2.35,c-k*0.187+0.031,1.442,2.686,steel);
    for(let j=0;j<3;j++){
      const z=1.006+j*0.231;
      B(c-0.235,1.073,z,c+0.239,1.142,z+0.219,clay);
      B(c-0.126,1.037,z+0.146,c+0.107,1.079,z+0.169,steel);
    }
  }
  B(x-0.384,1.014,0.937,x+0.382,1.717,1.802,hob);
  B(x-0.361,0.962,1.097,x+0.341,1.067,1.553,graphite);
  B(x-0.331,0.922,1.528,x+0.322,0.991,1.572,steel);
  B(x-0.384,1.636,1.788,x+0.382,1.747,1.99,hob);
  B(x-0.429,1.253,2.476,x+0.423,1.754,2.581,steel);
  B(x-0.388,1.43,2.57,x+0.396,1.731,3.134,darkWood);
  for(const u of [x-0.173,x+0.172])for(const v of [1.181,1.486])
    line(u,v,1.802,u,v,1.817,0.125,graphite,10);
  downlight(x,1.399,2.47,1.49,1.443);
}
function north(){
  const p=1.692,q=10.271,d=18.038,h=6.659;
  turn(w,end,2,()=>{
    for(const [a,b,key] of [[0,w-q,2801],[w-p,w,3001]]){
      const x=(a+b)/2;
      serviceWall(a,b,storey,rear,[utility(x,0.744,1.344,3.143),hung(x,0.817,4.377,6.145,'slat')],key,[a+0.192]);
    }
    wall(w-q,w-p,h-0.193,storey,rear,[],2815);
  });
  turn(p,d,3,()=>{
    serviceWall(0,d-end,h,tawny,[cellar(1.197,0.858),utility(1.195,0.859),
      hung(1.196,0.853,4.056,5.808,'reed'),hung(3.333,0.898,2.394,4.529,'slat'),
      utility(6.547,0.947),hung(6.543,0.933,4.017,5.826,'parted')],3035,[0.19,7.741]);
    intake(5.581,0,0.822,0.538,0.266,zinc);
  });
  turn(q,end,1,()=>{
    serviceWall(0,d-end,h,rear,[
      utility(1.487,0.829),hung(1.478,0.865,4.109,5.747,'reed'),
      hung(3.869,0.827,2.834,4.729,'slat'),cellar(3.876,0.849),
      hung(6.477,0.961,4.104,5.773,'curtain'),utility(6.482,0.965),
    ],2835,[0.224,7.794]);
    meter(4.779,0,1.423);intake(5.167,0,0.869,0.421,0.263);
  });
  turn(q,d,2,()=>{
    const kitchen=cut(1.288,1.347,1.482,3.037,{trim:white,depth:0.159,split:2.309,backed:false});
    serviceWall(0,q-p,h,side,[kitchen,rearDoor(3.186,0.962,greyBoard,2.427),
      rearDoor(5.364,0.966,dark,2.43),utility(7.362,1.076,1.427,3.069),
      hung(1.273,1.157,4.037,5.788,'parted'),hung(3.164,0.918,4.061,5.779,'slat'),
      hung(5.373,0.916,4.049,5.756,'reed'),hung(7.339,1.063,4.037,5.784,'curtain'),
    ],2837,[0.191,4.267,8.407]);
    cabinets(kitchen.x);
    meter(2.263,0,1.593);meter(6.389,0,1.568);
    drip(0,q-p,0,3.514,0.098,0.11,rear);
  });
  sheet(p-0.074,q+0.094,end-0.092,d+0.125,h,membrane,1.27,gunmetal);
  for(const x of [p,q]){
    B(x-0.076,end,h-0.079,x+0.077,d+0.079,h+0.153,rear);
    B(x-0.096,end,h+0.129,x+0.091,d+0.118,h+0.202,gunmetal);
  }
  B(p,d-0.076,h-0.097,q,d+0.077,h+0.176,rear);
  B(p-0.058,d-0.119,h+0.155,q+0.072,d+0.117,h+0.209,gunmetal);
  for(const x of [3.774,5.831,8.761])B(x-0.068,end,6.663,x+0.061,end+2.274,7.286,oak);
  balcony(3.379,8.501,end+0.224,7.385,2.041,maple,greyBoard);
  vent(9.181,12.956,h,0.392,0.132,rain);vent(2.68,15.361,h,0.29,0.098,zinc);
  drive(p-0.117,d-0.071,q+0.155,d+1.361,0.147,1);
  drive(4.151,d+1.348,5.481,d+6.389,0.14,1);
  drive(6.582,d+1.387,7.754,d+5.633,0.14,1);
  woodFence(5.949,d+0.088,5.949,d+5.993,1.638);
  woodFence(10.566,d+0.737,10.566,d+6.294,1.526);
}
export function sussexGrey(){
  group('苏塞克斯大街二十八与三十号 · 28 and 30 Sussex Avenue');
  turn(f.x,f.y,0,()=>{
    facade();porch();mainRoof();flanks();north();
  });
}
