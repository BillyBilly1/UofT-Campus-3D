// The upper roof is not flat. Laser returns give +34.14 at the dining
// court, +35.40 on the timber mat, +37.73 under the pergola, +39.34
// around the sedum, +40.61 at the metal enclosure. The 2025 image is
// offset south at the height of the penthouse. Do not trace it onto
// the municipal ground registration without correcting that lean.
import {B,v,M,X,Y,Z,div,rod,rodZ,beam,quad,plate,span,slab,rim,rect,panel,frame,alloy,pi,tau,tube} from './craft.js';
import {skyPlate,penthouse} from './degree-plan.js';
import * as c from './degree-kit.js';
const coping=new M(0xe4dfd7,.0212),ceramic=new M(0xbdb8ae,.0213),lightWood=new M(0xaf8060,.0218);
const drain=new M(0x242424,.32),aqua=new M(0x6bcdd4,-8.31),poolBlue=new M(0x70c1c5,.36);
const red=new M(0xd5381c,.37),whiteLed=new M(0xf3fcff,1.69),soil=new M(0x786748,.0213);
const sedge=[0x81864e,0x6e783b,0x888750,0x778043,0x757b41,0x748547].map(col=>new M(col,.0217));
const deck=35.392,low=34.15;
const wet=[16.414,3.927,28.336,7.074];
const boards=[0x79432c,0x743b28,0x80482d,0x68402f,0x57372f,0x774933,0x8d6247,0x713a29,0x694331].map(t=>new M(t,.0218));
const grille=new M(0x484851,.38);
function band(l,r,t,d,across=false){
  const along0=across?t:l,along1=across?d:r,from=across?l:t,to=across?r:d,n=Math.round((to-from)/.145);
  for(let i=0;i<n;i++){
    const y=div(i,n,from,to)+.0031,e=div(i+1,n,from,to)-.0031;
    let x=along0,k=0;
    while(x<along1-.023){
      const b=Math.min(along1,x+(k===0?.57+.57*((i+3)%5):3.625));
      const wood=boards[(i*4+Math.floor(x*.4)+k*3)%9];
      if(across)B(y,x+.002,deck-.054,e,b-.002,deck,wood);
      else B(x+.002,y,deck-.054,b-.002,e,deck,wood);
      x=b;k++;
    }
  }
}
function ring(l,r,t,b,d,z,h,m){
  B(l-d,t-d,z,r+d,t,h,m);B(l-d,b,z,r+d,b+d,h,m);
  B(l-d,t,z,l,b,h,m);B(r,t,z,r+d,b,h,m);
}
function grates(){
  const [l,t,r,d]=wet;
  ring(l,r,t,d,.239,deck-.221,deck+.004,coping);
  ring(l-.234,r+.234,t-.234,d+.234,.297,deck-.105,deck-.029,c.boot);
  for(const x of [l-.389,r+.389]){
    for(let k=0;k<95;k++){
      const y=div(k,95,t-.517,d+.518);
      B(x-.142,y,deck-.021,x+.142,y+.017,deck-.003,grille);
      if(k%7===0)B(x-.142,y+.019,deck-.033,x+.142,y+.025,deck-.008,c.oxide);
    }
  }
  for(const y of [t-.392,d+.392]){
    for(let k=0;k<266;k++){
      const x=div(k,266,l-.242,r+.242);
      B(x,y-.139,deck-.019,x+.017,y+.139,deck-.003,grille);
      if(k%7===0)B(x+.019,y-.139,deck-.033,x+.025,y+.139,deck-.008,c.oxide);
    }
  }
}
function railCurve(y){
  const q=[[28.889,deck+.007],[28.889,deck+.784]];
  for(let i=1;i<=8;i++){
    const a=pi/2*i/8;
    q.push([28.72+.169*Math.cos(a),deck+.784+.169*Math.sin(a)]);
  }
  q.push([28.047,deck+.953],[27.961,deck+.922],[26.654,deck+.122],[26.603,deck+.083],[26.581,deck+.032],[26.581,deck-1.103]);
  tube(q.map(([x,z])=>v(x,y,z)),.024,alloy,10);
  rodZ(28.889,y,deck-.022,deck+.028,.083,c.bevel,12);
  rodZ(26.581,y,deck-1.22,deck-1.1,.066,c.bevel);
}
function swimming(){
  const [l,t,r,d]=wet;
  const z0=low+.031;
  B(l,t,low-.012,r,d,z0,poolBlue);
  ring(l,r,t,d,.081,z0-.006,deck-.157,poolBlue);
  // The water is suspended over an open tiled basin, with the stair
  // treads and the vertical return of both rails continuing below it.
  plate(rect(l-.003,t-.003,r+.003,d+.003),deck-.092,aqua);
  for(let j=0;j<6;j++){
    const x=r-(j+1)*.251,z=deck-.171*(j+1);
    B(x,d-1.254,z0-.001,x+.252,d,z,coping);
    B(x-.006,d-1.251,z-.019,x+.051,d,z+.007,c.boot);
    B(x+.067,d-1.251,z-.003,x+.075,d,z+.006,drain);
  }
  railCurve(d-.154);railCurve(d-1.101);
  for(let j=0;j<3;j++){
    const x=l+2+j*3.81;
    rod(v(x,d+.026,deck-.413),v(x,d-.042,deck-.413),.09,whiteLed,12);
    rod(v(x,t-.026,deck-.413),v(x,t+.042,deck-.413),.09,whiteLed,12);
  }
  const p=12.604,q=30.871,lo=1.027,hi=9.575;
  ring(l,r,t,d,.543,low-.004,deck-.201,c.oxide);
  for(const [x0,x1,y0,y1]of [[p,q,lo,t-.528],[p,q,d+.527,hi],[p,l-.53,t-.528,d+.527],[r+.531,q,t-.528,d+.527]]){
    B(x0,y0,low-.007,x1,y1,deck-.041,c.graphite);
    band(x0,x1,y0,y1,x0>r||x1<l);
  }
  grates();
  c.rail([p+.031,lo+.028],[q-.032,lo+.028],deck,1.09,13);
  c.rail([p+.031,lo+.028],[p+.031,hi],deck,1.091,7);
  c.rail([q-.032,lo+.028],[q-.032,9.552],deck,1.083,7);
  for(let i=0;i<5;i++){
    const x=14.881+i*3.42;
    rodZ(x,1.081,deck+.103,deck+1.23,.034,c.shadow);
    rod(v(x,1.081,deck+1.228),v(x,1.239,deck+1.228),.025,c.bevel);
    B(x-.109,1.204,deck+1.156,x+.109,1.292,deck+1.283,c.graphite);
    B(x-.092,1.227,deck+1.151,x+.092,1.287,deck+1.165,c.point);
  }
  // Transition behind the south coping to the lower seating terrace.
  for(let k=0;k<8;k++){
    const z=deck-(k+1)*(deck-low)/8;
    if(k<7)B(28.154,hi+k*.283,low-.004,29.874,hi+(k+1)*.283,z,c.oxide);
    if(k<7)B(28.161,hi+k*.283,z-.034,29.866,hi+(k+1)*.283,z+.002,c.wood[(k+5)%9]);
  }
  for(const x of [28.183,29.844]){
    beam(v(x,hi-.031,deck+.914),v(x,hi+2.047,low+.924),.048,.051,c.bevel,X);
    for(const [y,z]of [[hi,deck],[hi+2.018,low]])rodZ(x,y,z-.17,z+.938,.021,c.bevel);
  }
  c.rail([25.272,hi-.03],[28.133,hi-.03],deck,1.071,3);
  c.rail([29.903,hi-.03],[30.837,hi-.03],deck,1.071,1);
  c.rail([12.632,hi-.03],[14.199,hi-.03],deck);
}
function shed(){
  slab(penthouse,low-.017,39.108,c.oxide,soil);
  rim(penthouse,39.062,39.348,.162,coping);
  const ext=[14.395,25.013,9.811,23.539];
  for(const [x0,x1,y0,y1]of [[14.403,17.878,10.387,23.441],[17.878,24.959,13.186,23.443],[18.087,24.968,23.443,26.857]]){
    const n=Math.ceil((x1-x0)/.928),k=Math.ceil((y1-y0)/.92);
    for(let i=0;i<n;i++)for(let j=0;j<k;j++){
      const z=39.158+.011*((i*7+j*13)%5),index=(i+3*j+i*j)%6;
      B(div(i,n,x0,x1),div(j,k,y0,y1),39.105,div(i+1,n,x0,x1),div(j+1,k,y0,y1),z,sedge[index]);
    }
  }
  for(const [x,y]of [[16.846,21.556],[16.496,17.942],[16.124,16.851],[22.709,17.946],[23.423,18.015],[19.757,24.379]]){
    rodZ(x,y,39.163,39.261,.306,alloy,12);
    rodZ(x,y,39.253,40.325,.103,c.bevel,10);
    rodZ(x,y,40.303,40.41,.194,coping,12);
  }
  B(19.146,22.221,39.171,22.971,24.27,40.486,c.bevel);
  B(19.101,22.169,40.455,23.016,24.328,40.615,alloy);
  for(let i=0;i<4;i++)B(19.128+i*.958,22.188,40.613,19.15+i*.958,24.303,40.644,c.oxide);
  for(let j=0;j<2;j++)for(let i=0;i<10;i++)B(19.249+j*1.814,22.192,39.432+i*.09,20.904+j*1.814,22.225,39.464+i*.09,c.graphite);
  B(17.9,9.78,39.097,25.039,13.173,39.242,c.grey);
  for(let i=0;i<7;i++)B(18.182+i*1.04,9.791,39.24,18.203+i*1.04,13.159,39.256,c.bevel);
  for(let j=0;j<5;j++){
    const x=15.318+j*2.146;
    B(x-.136,9.466,37.461,x+.136,9.607,37.622,c.shadow);
    B(x-.11,9.48,37.433,x+.111,9.546,37.477,c.point);
  }
  for(const z of [36.304,37.598,38.749])B(14.192,9.552,z,25.231,9.594,z+.029,c.shadow);
  for(const x of [14.433,16.471,18.423,20.683,22.521,24.961])
    B(x,9.551,35.401,x+.026,9.59,39.084,c.graphite);
  // Rescue ring on the pool-side wall.
  const u=23.925,z=36.469;
  for(let i=0;i<28;i++){
    const pt=j=>v(u+.249*Math.cos(tau*j/28),9.419,z+.249*Math.sin(tau*j/28));
    rod(pt(i),pt(i+1),.065,i%7<2?c.white:red,8);
  }
  B(u-.033,9.445,z+.117,u+.033,9.598,z+.317,c.graphite);
  frame(19.701,20.823,9.523,deck,deck+2.25,.057,.079,alloy);
  B(19.758,9.532,deck+.035,20.768,9.581,deck+2.196,c.wood[1]);
  B(19.841,9.485,deck+.918,19.885,9.561,deck+1.338,c.white);
}
function cook(x){
  B(x-.543,14.286,34.183,x+.547,15.037,35.058,alloy);
  for(let i=0;i<2;i++){
    const a=x-.514+.524*i;
    panel(a,a+.503,14.273,34.231,35.006,c.grey);
    B(a+.02,14.207,34.927,a+.442,14.294,34.953,c.bevel);
  }
  B(x-.552,14.243,35.03,x+.551,15.071,35.209,c.graphite);
  for(let i=0;i<4;i++){
    const a=x-.369+.242*i;
    rod(v(a,14.25,35.13),v(a,14.188,35.13),.03,alloy,8);
  }
  for(let i=0;i<6;i++){
    const a=pi*i/6,b=pi*(i+1)/6;
    const p=(x,t)=>v(x,14.679+.36*Math.cos(t),35.21+.31*Math.sin(t));
    quad(p(x+.537,a),p(x+.537,b),p(x-.537,b),p(x-.537,a),alloy);
    for(const x0 of [x-.537,x+.537])quad(v(x0,14.679,35.205),p(x0,a),p(x0,b),v(x0,14.679,35.205),c.grey);
  }
  rod(v(x-.359,14.201,35.32),v(x+.36,14.201,35.32),.018,alloy);
}
function terrace(){
  // South wall slatted canopy, worktop and gas grills, as photographed.
  span([25.221,0],[25.221,1],()=>{
    for(let j=0;j<23;j++){
      B(11.551,-.086,low+.156*j,24.174,.041,low+.156*j+.148,c.wood[(5*j+1)%9]);
    }
    B(11.563,-2.245,37.597,24.223,-2.121,37.874,c.wood[3]);
    for(let i=0;i<=60;i++){
      const t=div(i,60,11.584,24.195);
      B(t-.031,-2.181,37.587,t+.031,.102,37.731,c.wood[(2*i+1)%9]);
    }
    for(let j=0;j<3;j++)B(11.536,-.423-.655*j,37.679,24.213,-.359-.655*j,37.769,c.wood[6]);
    for(let i=0;i<8;i++){
      const t=div(i,7,11.588,24.17);
      B(t-.043,-2.174,37.438,t+.044,.047,37.609,lightWood);
      if(i>0&&i<7)B(t-.061,-.168,37.168,t+.061,-.066,37.441,c.shadow);
    }
    // The three grills are modelled facing the dining tables.
    for(const t of [15.31,18.141,20.295]){
      span([t,-15.16],[t+1,-15.16],()=>cook(0));
    }
    for(const [l,r]of [[13.794,14.716],[15.91,17.554],[18.731,19.719],[20.874,22.427]]){
      B(l,-.839,34.171,r,-.069,35.024,c.bevel);
      B(l-.013,-.875,35.013,r+.014,-.052,35.111,drain);
    }
    // Gate, split away from the wall, the low stool and the last open panel
    // beside the grille can be seen from the corner of the dining terrace.
    for(const [a,b]of [[24.18,24.709],[24.728,25.903],[25.928,27.763],[27.773,29.53]]){
      for(let j=0;j<16;j++)B(a,-.109,low+.083+.133*j,b,-.047,low+.181+.133*j,boards[(3*j+1)%9]);
      B(a+.017,-.048,low,b-.025,.042,low+.082,c.graphite);
      B(a+.019,-.053,low+.043,a+.085,.039,low+2.175,c.oxide);
    }
    B(29.46,-.052,low,29.53,.041,low+2.182,c.jamb);
    B(24.751,-.151,low+.918,24.875,-.083,low+1.125,c.boot);
    B(24.779,-.204,low+1.012,24.924,-.14,low+1.054,c.shadow);
    for(const h of [.35,1.79])B(25.839,-.138,low+h,26.026,-.084,low+h+.084,c.oxide);
    B(24.232,-.141,low+2.146,24.623,-.022,low+2.36,c.white);
    for(let i=0;i<4;i++)B(24.292+i*.073,-.147,low+2.193,24.331+i*.073,-.136,low+2.307,red);
    for(const x of [22.747,23.229])for(const y of [-.84,-.398])B(x-.015,y-.016,low,x+.015,y+.017,low+.411,c.white);
    B(22.718,-.869,low+.389,23.263,-.363,low+.439,c.white);
  });
  for(let j=0;j<3;j++){
    const t=13.709+j*2.441;
    B(28.195,t-.459,34.871,29.261,t+.469,34.93,c.white);
    for(const x of [28.255,29.192])for(const y of [t-.391,t+.391])B(x-.024,y-.024,34.15,x+.023,y+.023,34.886,lightWood);
    for(const [u,y,a]of [[27.677,t,pi/2],[29.741,t,-pi/2],[28.688,t-.808,0],[28.688,t+.803,pi]])c.chair(u,y,low,a,c.white,true);
  }
  for(let k=0;k<5;k++){
    const t=20.503+k*1.553;
    B(27.783,t-.362,34.151,29.851,t+.374,34.301,c.oxide);
    B(27.792,t-.353,34.293,29.847,t+.362,34.426,c.white);
  }
  for(let i=0;i<6;i++)c.gardenBox(30.824,13.482+i*2.363,34.15,31.335,15.149+i*2.363,7);
}
export function rooftop(){
  c.degreeGroup('raised pool, slotted drain and submerged stairs',()=>{
    slab(skyPlate,33.968,low,c.oxide,ceramic,c.jamb);
    B(12,29.737,34.037,31.997,29.856,34.135,c.jamb);
    B(11.991,29.835,34.007,32.008,29.876,34.117,c.bevel);
    for(let j=0;j<4;j++)c.rail(skyPlate[j],skyPlate[(j+1)%4],low,1.146,0,true);
    for(let i=0;i<22;i++)B(25.219,10.051+.881*i,34.148,31.952,10.064+.881*i,34.154,c.bevel);
    for(let i=0;i<8;i++)B(25.414+.936*i,10.103,34.147,25.424+.936*i,29.682,34.155,c.grey);
    swimming();
  });
  c.degreeGroup('split green roof, pergola and dining court',()=>{shed();terrace();});
}
