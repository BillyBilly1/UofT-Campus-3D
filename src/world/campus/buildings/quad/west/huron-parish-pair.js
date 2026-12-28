// Pair next to St Thomas's, 379 and 381 Huron. The camera moving north
// at 525.4 s resolves the three small windows over the south entrance.
// Behind the high white rail the door is a full storey above them.
import { B,V,M,X,Y,Z,face,quad,line,stroke,turn,red } from '../../robarts/sussex-detail.js';
import { entry,cut,sign,sill,iron,zinc,brass,guard,intake,downlight } from '../../robarts/huron-detail.js';
import { directions,drip,sash,cellar,pipe,meter,ashlar,sideGuard,grey,tar,sheet,vent,jack,segment,hip,
  houseWall as wall } from './fabric.js';
import { hung,utility,serviceWall,rearDoor,flankGable } from './washington-parts.js';
import { parishYards } from '../../../../../simulation/campus/quad-west.js';
import { drive } from './washington-lane.js';
import { stack } from './washington-roof.js';

const w=14.587,end=12.912,front=0.024,top=7.844,ridge=12.442,pitch=7.285;
const gable=12.388,g=7.206,a=3.138,b=11.274;
const rose=red(0x74403a),sienna=red(0x764238),clay=red(0x805346),auburn=red(0x71392f),dark=red(0x573e38);
const shore=new M(0x745f54,0.0216),greyStone=new M(0xae9987,0.0216),smoke=new M(0x71675f,0.0214);
const white=new M(0xe4dbc9,0.0218),cream=new M(0xc6b6a7,0.0218),whitewash=new M(0xf5eee4,0.0218);
const black=new M(0x282c2b,0.0218),sashGrey=new M(0x91857b,0.0218),soffit=new M(0xb6aa99,0.0218);
const green=new M(0x294039,0.0218),pine=new M(0x9c6d49,0.0218),ironRed=new M(0x704e42,0.267);
const lead=new M(0x34343d,0.279),blind=new M(0xab9d8e,0.233),dusk=new M(0xc67f44,2.237);

function entrances(column, veranda) {
  const left=entry(1.741,1.244,1.078,3.633,{rise:0.207,trim:green,split:3.161,wood:true});
  const right=entry(12.941,1.161,1.078,3.592,{trim:black,wood:true,split:3.217,depth:0.207});
  wall(0,3.664,0.024,top,dark,[
    left,sash(1.766,1.517,4.962,1.732,2,white,{split:5.968,drape:'parted'}),
  ],38112);
  wall(10.965,w,0.044,top,sienna,[
    right,sash(12.732,1.33,5.278,1.021,3,white,{split:0,depth:0.154,drape:'reed'}),
  ],37912);
  // Short stone stool, three individual white sashes and a worn square
  // over the middle light, visible to the right of the cornice.
  B(11.929,-0.116,5.169,13.524,0.071,5.283,sill);
  for(const x of [12.059,12.504,12.961,13.402])B(x-0.034,-0.018,5.278,x+0.037,0.112,6.294,ashlar);
  B(12.536,-0.072,6.377,12.946,0.024,6.803,greyStone);
  B(12.583,-0.084,6.429,12.889,0.011,6.759,ashlar);
  jack(1.766,0,6.709,1.516,rose,sill,0.194);
  B(1.212,0.244,3.226,2.293,0.257,3.671,new M(0xe3a55b,2.347));
  B(1.252,0.279,2.09,2.252,0.291,3.122,dusk);
  for(const h of [2.492,2.938])B(1.194,0.037,h,2.287,0.174,h+0.052,green);
  for(const [x,num,k] of [[1.741,381,1],[12.941,379,-1]]) {
    sign(String(num),x,0.086,3.281,0.39,0.161,k===1?green:white);
    const p=x+k*0.924;
    B(p-0.189,-0.113,2.037,p+0.192,0.037,2.378,lead);
    B(p-0.218,-0.148,2.316,p+0.214,-0.069,2.405,black);
    B(p-0.049,-0.132,2.155,p+0.042,-0.086,2.214,brass);
  }
  for(const x of [1.766,12.882]) {
    const l=x-1.577,r=x+1.56;
    veranda(l,r,-1.938,3.877,white);
    for(const u of [l+0.127,r-0.138]) {
      column(u,-1.863,0.967,3.961,white,true);
      B(u-0.138,-2.016,3.759,u+0.142,-1.714,3.865,whitewash);
      B(u-0.201,-2.067,3.838,u+0.202,-1.693,3.916,cream);
      line(u,-1.863,1.887,u,-1.863,1.983,0.171,white,11,0.13);
      B(u-0.231,-2.118,0.111,u+0.233,-1.632,0.531,shore);
    }
    B(l-0.146,-2.173,3.946,r+0.141,-2.063,4.036,cream);
    if(x>10) {
      hip(l-0.176,r+0.177,-2.208,0.182,4.217,4.914,12.507,13.252,-0.712,-0.704,grey,tar,lead);
      B(l-0.147,-2.226,4.147,r+0.16,-2.134,4.229,black);
      B(r-0.189,-1.898,0.041,r+0.139,-0.012,1.846,dark);
      B(r-0.226,-1.956,1.825,r+0.178,0.109,1.925,greyStone);
      B(l-0.11,-1.91,0.098,l+0.169,0.031,1.894,rose);
      B(l-0.136,-1.974,1.861,l+0.191,0.071,1.966,ashlar);
    } else {
      hip(l-0.183,r+0.168,-2.219,0.114,4.201,4.847,1.224,2.321,-0.522,-0.518,grey,tar,lead);
      for(const k of directions)stroke(x+k*1.368,-2.172,3.893,x+k*1.046,3.568,0.083,white,0.118);
    }
    downlight(x,-0.719,3.872,3.136,3.592);
  }
}
function roomBow(x,lit) {
  const frame=lit?white:cream;
  const facets=[[x-1.371,-1.267],[x-0.829,-1.786],[x+0.831,-1.786],[x+1.374,-1.267]];
  for(let i=0;i<3;i++) {
    const p=facets[i],q=facets[i+1];
    segment(...p,...q,length=>{
      const cut=sash(length/2,length-(i===1?0.174:0.116),4.543,2.209,i===1?2:1,frame,{
        depth:0.131,bar:0.071,room:i===1?1.75:0.879,split:6.079,drape:i===1?(lit?'parted':'curtain'):'slat',
      });
      wall(0,length,4.047,7.088,frame,[cut],3816+Math.round(x*23)+i);
      for(const [z,d,h,c] of [[4.061,0.111,0.086,cream],[4.168,0.124,0.037,whitewash],
        [4.404,0.093,0.074,cream],[4.48,0.137,0.043,white],[6.756,0.118,0.071,white],
        [6.834,0.146,0.041,cream],[6.895,0.119,0.155,frame]])drip(0,length,0,z,d,h,c);
      for(const u of [0.045,length-0.045]) {
        B(u-0.058,-0.103,4.168,u+0.056,0.092,6.824,frame);
        B(u-0.029,-0.124,4.533,u+0.027,-0.071,6.743,whitewash);
      }
      B(0.117,-0.036,4.25,length-0.122,-0.012,4.365,soffit);
      if(i===1)for(const u of [0.172,length*0.5,length-0.168])B(u-0.042,-0.046,4.208,u+0.047,-0.009,4.401,frame);
    });
  }
  const P=facets.map(([p,q])=>new V(p,q,4.054));
  quad(P[3],P[2],P[1],P[0],cream);
  for(const k of directions) {
    const u=x+k*0.683;
    B(u-0.082,-1.727,3.887,u+0.082,-1.153,4.082,cream);
    line(u,-1.651,4.015,u,-1.291,3.674,0.09,white,6);
    B(u-0.08,-1.382,3.677,u+0.08,-1.265,4.072,white);
  }
}
function centre() {
  const l=3.663,r=10.968,y=-1.268;
  const hole=x=>cut(x,2.741,4.047,7.067,{empty:true});
  wall(l,7.316,0.024,7.207,dark,[
    sash(5.464,2.228,1.573,2.071,2,cream,{split:3.225,bar:0.074,depth:0.16,room:1.85}),
    cellar(5.464,1.574,0.337,0.661,2,black),hole(5.464),
  ],3819,y);
  wall(7.316,r,0.022,7.207,sienna,[
    sash(9.161,2.191,1.565,2.113,2,white,{split:3.216,drape:'slat',depth:0.155,room:1.85}),
    cellar(9.163,1.408,0.384,0.636,2,green),hole(9.166),
  ],3799,y);
  B(4.479,-0.919,1.634,6.461,-0.898,3.549,dusk);
  for(const u of [4.723,5.45,6.211])B(u-0.023,-0.977,1.629,u+0.018,-0.936,3.527,blind);
  for(const u of [5.464,9.166]) {
    jack(u,y,3.691,2.184,rose,ashlar,0.249);
    B(u-1.202,-1.423,1.458,u+1.207,-1.129,1.562,ashlar);
    roomBow(u,u<7);
  }
  B(7.21,-1.309,0.034,7.431,-1.18,7.056,rose);
  pipe(7.317,-1.311,0.219,7.027,ironRed);
  for(const [x,d,t] of [[l,0,3],[r,y,1]])turn(x,d,t,()=>{
    wall(0,-y,0.014,7.138,t===3?dark:sienna);
    drip(0,-y,0,1.191,0.082,0.051,shore);
    drip(0,-y,0,4.011,0.081,0.067,greyStone);
  });
  // Corbelled cornice over the two painted second-storey bays.
  B(3.145,-1.836,7.043,11.302,0.361,7.309,cream);
  B(3.076,-1.903,7.188,11.37,0.328,7.301,whitewash);
  B(3.136,-1.843,7.296,11.329,0.321,7.626,white);
  B(3.091,-1.918,7.536,11.361,0.368,7.644,cream);
  B(3.067,-1.949,7.648,11.373,0.161,7.753,lead);
  B(3.034,-1.997,7.733,11.405,0.131,7.859,white);
  for(let j=0;j<29;j++)B(3.433+0.272*j,-1.903,6.997,3.519+0.272*j,-1.482,7.176,white);
  for(const x of [3.391,7.348,11.066]) {
    for(let i=0;i<5;i++)B(x-0.143,-1.491-i*0.09,6.627+0.113*i,x+0.144,-1.102,6.743+i*0.113,cream);
    B(x-0.073,-1.531,6.718,x+0.072,-1.259,7.276,white);
  }
}

function attic() {
  const y=-1.691,r=1.721;
  const at=x=>new V(x,y,gable-Math.abs(x-g)*(gable-top)/(g-a));
  const cap=at(g-r).z;
  // Two attic lights, each under an independent shelf. The field between
  // is solid timber with a pair of small recessed panels.
  wall(g-r,g+r,top,cap,white,[
    hung(g-0.979,0.842,8.107,9.668,null,cream),
    hung(g+0.979,0.833,8.116,9.652,'curtain',white),
  ],37980,y);
  quad(at(a),new V(g-r,y,top),at(g-r),at(g-r),white);
  quad(new V(g+r,y,top),at(b),at(g+r),at(g+r),white);
  quad(at(g-r),at(g+r),at(g),at(g),white);
  for(const k of directions) {
    const x=g+0.979*k;
    B(x-0.551,y-0.083,7.956,x+0.553,y+0.041,8.107,cream);
    B(x-0.642,y-0.148,9.675,x+0.646,y+0.034,9.792,sashGrey);
    B(x-0.677,y-0.168,9.781,x+0.691,y+0.071,9.849,whitewash);
    B(x-0.726,y-0.062,9.861,x+0.721,y+0.041,10.013,cream);
    B(x-0.789,y-0.194,10.006,x+0.791,y+0.063,10.102,black);
    B(x-0.447,y+0.083,8.947,x+0.451,y+0.164,9.005,white);
    for(const d of directions)B(x-0.054+0.461*d,y-0.043,8.032,x+0.054+0.461*d,y+0.091,9.694,cream);
    const u=g+k*0.183;
    B(u-0.152,y-0.038,8.098,u+0.154,y+0.024,9.434,soffit);
    B(u-0.127,y-0.046,8.164,u+0.128,y-0.024,9.337,whitewash);
    B(u-0.163,y-0.087,9.418,u+0.179,y-0.033,9.52,cream);
    for(const u of [1.622,1.986,2.36,2.733,3.107,3.471]) {
      const x=g+k*u;
      const h=at(x).z-0.124;
      B(x-0.027,y-0.074,7.94,x+0.027,y+0.049,h,cream);
    }
    for(const dx of [0.268,0.642,1.024])B(g+k*dx-0.041,y-0.067,10.089,g+k*dx+0.051,y+0.024,at(g+dx).z-0.233,cream);
    // Fit the return of the verge tight to the boarding. From above the
    // porch both roof planes are back-facing, so a separate soffit closes
    // the whole projection as far as the outside face of the bargeboard.
    stroke(g+k*4.065,y-0.124,top-0.047,g,gable-0.037,0.246,cream,0.176);
    stroke(g+k*4.081,y-0.318,top+0.003,g,gable+0.041,0.172,soffit,0.209);
    stroke(g+k*3.934,y-0.174,top-0.019,g,gable-0.271,0.076,soffit,0.093);
    stroke(g+k*4.118,y-0.324,top+0.061,g,gable+0.117,0.182,white,0.221);
    stroke(g+k*4.209,y-0.338,top+0.101,g,gable+0.206,0.057,lead,0.235);
  }
  B(g-0.076,y-0.127,10.18,g+0.078,y-0.02,12.191,white);
  B(g-0.293,y-0.161,10.637,g+0.287,y-0.09,10.761,cream);
  B(g-0.116,y-0.201,10.548,g+0.119,y-0.13,10.843,sashGrey);
  B(g-0.086,y-0.208,10.597,g+0.089,y-0.176,10.798,white);
}
function mainGable() {
  attic();
  const slope=(gable-top)/(g-a),at=(x,y)=>new V(x,y,gable-Math.abs(x-g)*slope);
  const join=front+(pitch-front)*(gable-top)/(ridge-top);
  const out=-2.003;
  for(const k of directions) {
    const u=k<0?a:b;
    const p=at(u,out),q=at(g,out),r=at(g,join),s=at(u,front);
    const seam=new V(u,pitch,ridge),high=new V(g,pitch,ridge);
    if(k<0) {
      quad(p,q,r,s,grey);quad(s,r,high,seam,grey);
    }else {
      quad(q,p,s,r,grey);quad(r,s,seam,high,grey);
    }
    const off=Z.scale(-0.144);
    if(k<0)quad(p.add(off),p,s,s.add(off),white);
    else quad(p,s,s.add(off),p.add(off),white);
    line(p.x,p.y,p.z,s.x,s.y,s.z,0.061,lead,5);
    line(s.x,s.y,s.z,r.x,r.y,r.z,0.045,zinc,6);
  }
  line(g,out,gable,g,join,gable,0.058,lead,7);
  line(-0.186,pitch,ridge,w+0.184,pitch,ridge,0.077,lead,7);
  stack(7.23,1.761,11.451,13.726,sienna,0.724,0.919);
  for(const y of [-0.348,3.352,5.302]) {
    const z=gable-0.51*slope;
    B(g+0.431,y-0.12,z-0.144,g+0.622,y+0.121,z+0.113,lead);
    B(g+0.402,y-0.153,z+0.089,g+0.647,y+0.154,z+0.153,iron);
  }
}
// Side dormers meet the front roof between the ridge and the two porch
// walls. At 379 the rail is on the THIRD floor, not the column capitals.
function inset(left,right,start,stop,faceAt,h,door) {
  const cross=front+(pitch-front)*(h-top)/(ridge-top);
  const point=(x,y)=>new V(x,y,top+(ridge-top)*(y-front)/(pitch-front));
  const pane=(a,b,o,t)=>quad(point(a,o),point(b,o),point(b,t),point(a,t),grey);
  pane(left,start,front,cross);
  pane(stop,right,front,cross);
  pane(left,right,cross,pitch);
  const m=door?dark:rose;
  for(const x of [start,stop]) {
    const p=new V(x,faceAt,top),q=point(x,front),r=point(x,cross),s=new V(x,faceAt,h);
    const t=point(x,faceAt);
    if(x===start) {
      quad(q,p,t,t,m);
      quad(t,s,r,r,m);
    } else {
      quad(p,q,t,t,m);
      quad(s,t,r,r,m);
    }
    line(r.x,r.y,r.z,q.x,q.y,q.z,0.037,zinc,6);
  }
  const lights=door?[
    entry(start+0.876,0.982,7.991,h-0.272,{trim:black,wood:true,split:h-0.638}),
    hung(stop-0.597,0.729,8.636,h-0.295,'reed',white),
  ]:[sash((start+stop)/2,1.431,8.355,1.674,2,white,{drape:'slat'})];
  wall(start,stop,top,h,m,lights,door?37974:38174,faceAt);
  sheet(start-0.117,stop+0.122,faceAt-0.237,cross+0.039,h+0.069,tar,0.657,lead);
  B(start-0.109,faceAt-0.238,h-0.157,stop+0.113,faceAt-0.074,h+0.044,white);
  B(start-0.153,faceAt-0.302,h+0.036,stop+0.166,faceAt-0.177,h+0.109,lead);
  const deck=door?7.987:7.899;
  const y=door?-0.179:-0.056;
  B(start-0.158,y,top-0.217,stop+0.165,faceAt+0.14,deck,greyStone);
  B(start-0.144,y-0.017,deck-0.291,stop+0.171,0.079,deck-0.185,white);
  B(start-0.174,y-0.071,deck-0.129,stop+0.199,y+0.034,deck-0.036,lead);
  B(start-0.201,y-0.08,deck-0.025,stop+0.226,y+0.011,deck+0.038,white);
  for(const x of [start+0.037,stop-0.042]) {
    B(x-0.067,y,deck-0.038,x+0.071,y+0.133,deck+1.157,whitewash);
    sideGuard(x,y+0.054,faceAt,deck,white,1.093);
  }
  guard(start+0.029,stop-0.014,y+0.067,deck,1.081,white,0.081);
  B(start-0.059,y-0.031,deck+1.066,stop+0.043,y+0.156,deck+1.184,whitewash);
}
function roof() {
  mainGable();
  inset(-0.157,a,0.462,2.718,2.219,10.304,false);
  inset(b,w+0.166,11.609,14.117,2.414,10.587,true);
  for(const [u,v] of [[-0.128,3.178],[11.217,14.683]]) {
    B(u,-0.081,7.681,v,0.264,7.873,cream);
    B(u,-0.166,7.771,v,0.049,7.833,lead);
  }
}

const breakAt=10.146, rear=18.931, back=22.211, eave=8.414;
function northSide() {
  turn(0,rear,3,()=>{
    serviceWall(0,8.796,eave,clay,[
      cellar(1.589,0.946),sash(1.58,1.264,1.523,1.789,2,white,{drape:'parted'}),
      hung(1.602,0.933,4.81,6.637,'slat',white),
      utility(3.825,0.944,1.53,3.127,cream),hung(3.816,0.913,4.786,6.621,'reed',white),
      hung(6.532,0.891,3.033,5.041,null,black),cellar(7.836,0.981),
    ],38166,[0.182,8.616]);
    meter(5.119,0,1.513);
    intake(7.798,0,2.073,0.523,0.359,lead);
    drip(0,8.811,0,7.147,0.061,0.113,dark);
  });
  turn(0,breakAt,3,()=>{
    serviceWall(0,breakAt,top,dark,[
      utility(1.019,0.844,1.599,3.52,cream),hung(1.024,1.091,4.719,6.661,'curtain',white),
      cellar(3.29,0.951),hung(3.23,0.967,3.027,5.133,'reed',white),
      hung(5.716,0.911,1.672,3.579,'slat',cream),hung(5.716,1.113,4.726,6.304,null,white),
      hung(8.391,0.884,1.696,3.544,'parted',white),hung(8.395,0.889,4.894,6.662,null,white),
    ],38161,[9.937]);
    B(2.109,-0.071,0.09,2.697,0.059,top,sienna);
    drip(0,breakAt,0,1.149,0.076,0.099,greyStone);
    drip(0,breakAt,0,4.142,0.067,0.061,rose);
  });
}
function southSide() {
  turn(w,0,1,()=>{
    serviceWall(0,breakAt,top,sienna,[
      utility(1.129,0.711,1.834,3.541,green),cellar(2.38,0.846),
      hung(2.413,0.801,4.537,6.454,'curtain',white),
      hung(4.431,0.911,1.672,3.579,'reed',cream),hung(4.431,1.113,4.726,6.304,'parted',white),
      utility(7.317,0.847,1.693,3.558,cream),hung(7.307,0.956,4.716,6.482,'slat',white),
      hung(9.122,0.734,3.222,4.964,null,green),
    ],37961,[0.179,9.928]);
    B(5.763,-0.089,0.046,6.472,0.032,top,rose);
    drip(0,breakAt,0,1.172,0.102,0.146,shore);
    meter(3.279,0,1.716);
  });
  turn(w,breakAt,1,()=>{
    serviceWall(0,rear-breakAt,eave,rose,[
      hung(1.411,1.142,4.759,6.273,'parted',green),cellar(1.466,0.934),
      hung(1.458,0.768,1.556,3.486,'reed',white),
      hung(3.716,0.871,3.067,4.828,null,white),utility(6.363,0.917,1.444,3.241,cream),
      hung(6.371,0.968,4.678,6.693,'slat',white),
    ],37966,[8.538]);
    intake(4.771,0,0.779,0.491,0.381,zinc);
    meter(7.629,0,1.768);
  });
}
function flank(x,sign) {
  const r=(pitch-front), t=(breakAt-pitch)*(ridge-top)/(ridge-eave);
  const left=sign===3;
  turn(x,left?breakAt:front,sign,()=>{
    const delta=t-(breakAt-pitch);
    const a=left?-delta:0,b=left?breakAt-front:breakAt-front+delta;
    const c=left?breakAt-pitch:r;
    const win=hung(c+(left?0.815:-0.886),0.891,8.187,9.859,left?'slat':'reed',white);
    flankGable(a,c,b,top,ridge,left?dark:rose,white,win,38070+sign);
    for(const [u,h] of [[left?0:a,left?eave:top],[left?b:breakAt-front,left?top:eave]]) {
      stroke(u,-0.079,h-0.092,c,ridge-0.071,0.117,cream,0.214);
      stroke(u,-0.157,h+0.014,c,ridge+0.008,0.053,lead,0.082);
    }
    drip(0,breakAt-front,0,7.639,0.101,0.137,cream);
  });
}
const folds=[[-0.158,eave],[4.501,10.381],[7.904,10.669],[11.986,10.247],[14.748,eave]];
function roofLight(x,y,h,slope,m) {
  const point=(dx,dy,z)=>new V(x+dx,y+dy,h+dx*slope+z);
  const plane=(r,z)=>[point(-r,-r,z),point(r,-r,z),point(r,r,z),point(-r,r,z)];
  const curb=plane(0.683,0.188),low=plane(0.688,-0.043);
  for(let i=0;i<4;i++) {
    const j=(i+1)%4;
    quad(low[i],low[j],curb[j],curb[i],lead);
    line(curb[i].x,curb[i].y,curb[i].z,curb[j].x,curb[j].y,curb[j].z,0.066,zinc,6);
  }
  quad(...plane(0.649,0.042),m);
  quad(...plane(0.681,0.202),new M(0x879ca7,-7));
}
function eastRoof() {
  const p=(i,y)=>new V(folds[i][0],y,folds[i][1]);
  // The tall central gable returns above two square rooflights, then
  // steps down to a three-facet roof on the very end of the east wing.
  for(let i=0;i<4;i++) {
    const r=new V(folds[i][0],pitch,ridge),s=new V(folds[i+1][0],pitch,ridge);
    const a=p(i,breakAt),b=p(i+1,breakAt),d=p(i,rear),c=p(i+1,rear);
    const m=i===1?new M(0x88817b,0.0214):i===2?new M(0x454346,0.0214):grey;
    quad(r,s,b,b,grey);quad(r,b,a,a,grey);
    quad(a,b,c,d,m);
    line(a.x,a.y,a.z,d.x,d.y,d.z,0.034,lead,5);
    line(a.x,a.y,a.z,r.x,r.y,r.z,0.027,zinc,4);
    line(d.x,d.y,d.z,c.x,c.y,c.z,0.056,lead,6);
    const low=i===0||i===3?7.783:7.91;
    quad(d,c,new V(c.x,c.y,low),new V(d.x,d.y,low),i===0?clay:rose);
    if(i===1||i===2) {
      const slope=(b.z-a.z)/(b.x-a.x);
      const x=i===1?7.019:9.23;
      roofLight(x,10.866,a.z+(x-a.x)*slope,slope,i===1?white:black);
      for(const y of [12.938,14.512])vent(a.x+1.927,y,a.z+slope*1.927,0.49,0.092,lead);
    }
  }
  line(14.744,breakAt,eave,14.744,rear,eave,0.069,zinc,6);
  line(w+0.144,pitch,ridge,w+0.158,breakAt,eave,0.061,zinc,6);
  stack(0.861,10.431,8.272,10.289,rose,0.654,0.714);
  stack(13.641,10.479,8.217,10.741,sienna,0.689,0.899);
  for(const [x,y,z] of [[12.512,15.543,9.891],[12.757,14.017,9.741],[3.884,18.048,10.092]])
    vent(x,y,z,0.614,0.094,zinc);
}
function kitchen() {
  turn(4.546,rear,2,()=>{
    serviceWall(0,4.544,7.951,clay,[
      rearDoor(1.098,1.046,green),hung(1.116,0.954,4.778,6.603,'reed',white),
      cellar(3.267,0.844),utility(3.116,1.013,1.448,3.382,cream),
      hung(3.122,1.113,4.665,6.642,'curtain',white),
    ],38121,[4.36]);
    meter(2.114,0,1.603);
  });
  turn(w,rear,2,()=>{
    serviceWall(0,2.604,7.962,sienna,[
      rearDoor(1.501,1.023,black),hung(1.417,1.189,4.513,6.378,'slat',white),
    ],37921,[0.173]);
    meter(0.676,0,1.604);
  });
  turn(4.534,back,3,()=>{
    serviceWall(0,back-rear,7.648,rose,[
      hung(1.37,0.807,1.618,3.236,'slat',cream),hung(1.389,0.796,4.862,6.645,null,white),
    ],38129,[0.161]);
  });
  turn(11.993,rear,1,()=>{
    serviceWall(0,back-rear,7.658,dark,[
      utility(0.971,0.854,1.562,3.256,white),hung(0.971,0.883,4.755,6.537,'slat',cream),
      hung(2.408,0.642,2.478,4.041,'reed',white),
    ],37929,[3.114]);
    intake(2.311,0,0.487,0.531,0.386,zinc);
  });
  turn(11.993,back,2,()=>{
    serviceWall(0,7.46,7.693,auburn,[
      cellar(1.441,0.915),utility(1.311,0.983,1.556,3.291,cream),
      sash(1.432,1.441,4.644,1.768,2,cream,{drape:'parted'}),
      rearDoor(3.935,1.078,green),hung(3.912,0.882,4.67,6.512,'slat',white),
      utility(6.118,0.949,1.437,3.381,cream),hung(6.132,0.893,4.811,6.726,'curtain',white),
    ],38137,[0.194,7.236]);
    drip(0,7.461,0,3.968,0.076,0.086,rose);
    meter(4.851,0,1.633);
    intake(2.565,0,0.859,0.636,0.484,lead);
  });
  const A=new V(4.411,rear,8.267),B1=new V(7.604,rear,9.029),C=new V(12.097,rear,7.94);
  const step=Y.scale(back+0.095-rear);
  for(const [p,q,m] of [[A,B1,smoke],[B1,C,grey]]) {
    const i=p.add(step),j=q.add(step);
    quad(p,q,j,i,m);
    quad(i,j,new V(j.x,j.y,7.639),new V(i.x,i.y,7.639),rose);
    line(i.x,i.y,i.z,j.x,j.y,j.z,0.064,lead,6);
  }
  for(const p of [A,B1,C])line(p.x,p.y,p.z,p.x,back+0.095,p.z,0.061,lead,6);
  B(4.419,rear-0.063,7.509,4.673,back+0.043,8.244,rose);
  B(11.817,rear-0.054,7.561,12.09,back+0.041,7.931,dark);
  vent(5.23,20.33,8.461,0.479,0.121,zinc);
}

export function parishPair(column, veranda) {
  entrances(column,veranda);
  centre();
  roof();
  northSide();
  southSide();
  flank(0,3);
  flank(w,1);
  eastRoof();
  kitchen();
}

export function parishYardsGround() {
  for (const p of parishYards) drive(...p);
}
