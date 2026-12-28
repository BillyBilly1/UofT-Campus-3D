// The twin sandstone arches of the former chapel. The 2017 Varsity
// image records the stones, wood leaves and divided transoms. The 2026
// Spadina pass still shows both door pairs and the recessed side lights.
import {B,V,M,X,Y,Z,quad,line,face,arch,turn,stroke,skin,pane} from '../../robarts/sussex-detail.js';
import {cut,zinc,sign,downlight} from '../../robarts/huron-detail.js';
import {splitFace} from '../../../../../engine/materials/masonry.js';
import {westPorches} from '../../../../../simulation/campus/quad-west.js';
import {houseWall as wall,directions} from './fabric.js';
import {drive} from './washington-lane.js';

export const clay=new M(0x90705d,splitFace),biscuit=new M(0xa1866e,splitFace);
export const pink=new M(0x977763,0.0216),voussoir=new M(0xa78570,0.0212);
export const russet=new M(0x906b58,0.0212),coping=new M(0x947f6c,0.0212);
export const ash=new M(0xb4a184,0.0216),pale=new M(0xe3d9c5,0.0214);
export const white=new M(0xece9e1,0.196),sash=new M(0xdedbd1,0.174);
export const base=new M(0x796853,0.0214),black=new M(0x393738,0.252);
const brown=new M(0x623a25,0.0218),wood=new M(0x825339,0.0218),oak=new M(0x9c7556,0.0218);
const shadow=new M(0x513e33,0.0212),grout=new M(0x7b6356,0.0212),joint=new M(0x826a5a,0.0214);
const navy=new M(0x1d324b,0.217),steel=new M(0x7d8384,0.315),slate=new M(0x464743,0.167);
const render=new M(0xc8bda9,0.0214),stair=new M(0xa69c8a,0.0214),nosing=new M(0xc2bdb0,0.0214);
const darkGlass=new M(0x61727c,-8.365),brightGlass=new M(0x99a8ae,-6);
const f=westPorches.daniels,centre=13.442,spring=3.377,rise=1.225,radius=1.272;
const left=11.977,right=14.907;
export const north=7.246,south=19.638,ledge=5.036;

const chars={
  D:'09 00 40 61 72 77 68 49 09',A:'00 39 49 70/14 54',C:'77 68 49 29 18 07 02 11 20 50 61 72',
  a:'15 26 46 55 50/54 23 12 11 20 40 51',n:'10 16/15 36 46 55 50',
  i:'10 16/18 19',e:'13 53 55 46 26 15 11 20 40 51',l:'19 11 20',
  s:'55 46 26 15 14 23 43 52 51 40 20 11',r:'10 16/14 26 46 55',
  c:'55 46 26 15 11 20 40 51',h:'10 19/15 36 46 55 50',t:'04 54/28 21 30 50',
  u:'16 11 20 30 51/56 50',o:'15 26 46 55 51 40 20 11 15',
  m:'10 16/15 36 45 40/45 66 75 70',
};
function wordmark(name,x,y,z,w,h){
  const units=c=>c===' '?4:c==='i'?2.754:c==='l'?3.391:'DACm'.includes(c)?8.9:6.217;
  const ratio=w/[...name].reduce((v,c)=>v+units(c),0);
  let l=x-w/2;
  for(const c of name){
    if(c!==' ')for(const run of chars[c].split('/')){
      const points=run.split(' ').map(t=>[l+Number(t[0])*ratio,z+Number(t[1])*h/9]);
      for(let i=1;i<points.length;++i){
        const [u,v]=points[i-1],[s,t]=points[i];
        const len=Math.hypot(s-u,t-v);
        const a=(s-u)/len*h*0.031,b=(t-v)/len*h*0.031;
        stroke(u-a,y,v-b,s+a,t+b,h*0.095,navy);
      }
    }
    l+=units(c)*ratio;
  }
}
function crest(x,y,z,h){
  const p=(u,v)=>new V(x+u*h,y,z+v*h);
  const a=p(-0.279,0.644),b=p(0.279,0.644);
  const c=p(0.251,0.25),d=p(-0.251,0.25),m=p(0.001,0.081);
  quad(d,c,b,a,navy);quad(m,c,d,d,navy);
  for(const k of directions){
    stroke(x,y-0.005,z+h*0.351,x+k*h*0.187,z+0.296*h,h*0.051,white);
    stroke(x,y-0.005,z+h*0.326,x+k*h*0.192,z+0.481*h,h*0.047,white);
    for(const j of [0.772,0.863])
      stroke(x,y,z+j*h,x+k*h*0.157,z+(j+0.086)*h,h*0.049,navy);
  }
  stroke(x,y,z+0.607*h,x,z+h,h*0.067,navy);
  B(x-0.148*h,y-0.009,z+h*0.501,x+0.148*h,y+0.003,z+h*0.571,white);
}
function signs(){
  B(10.501,-0.131,4.988,16.427,0.106,5.481,white);
  for(const z of [4.971,5.462])B(10.488,-0.145,z,16.433,0.091,z+0.022,steel);
  wordmark('Daniels Architecture Commons',13.321,-0.156,5.113,3.064,0.228);
  crest(15.244,-0.156,5.075,0.322);
  sign('UNIVERSITY OF',15.721,-0.161,5.26,0.532,0.061,navy);
  sign('TORONTO',15.735,-0.163,5.129,0.661,0.105,navy);
  for(const x of [8.493,9.692])B(x-0.039,-1.809,0.116,x+0.042,-1.714,2.309,black);
  B(8.491,-1.816,0.681,9.702,-1.718,2.274,black);
  B(8.562,-1.835,0.746,9.637,-1.793,2.199,white);
  crest(8.776,-1.853,1.913,0.213);
  sign('TORONTO',9.183,-1.854,1.948,0.543,0.106,navy);
  B(8.562,-1.847,1.792,9.638,-1.823,1.823,navy);
  sign('665 669',9.118,-1.854,1.441,0.486,0.091,navy);
  sign('SPADINA AVENUE',9.117,-1.854,1.291,0.766,0.076,navy);
  B(8.56,-1.856,0.941,9.641,-1.828,0.966,navy);
  sign('665',8.793,-1.861,0.811,0.167,0.071,navy);
}
// Projecting wedge ends, mortar reveals and a thin sloped outer roll.
export function stoneArch(x,y,z,r,h,w,depth,n){
  arch(x,y-0.024,z,r,h,w,depth+0.024,grout,false,n,shadow);
  const p=(i,d,v)=>new V(x+(r+d)*Math.cos(i*Math.PI/n),y+v,z+(h+d)*Math.sin(i*Math.PI/n));
  for(let i=0;i<n;++i){
    const a=i+0.019,b=i+0.981,m=i===Math.floor(n/2)?voussoir:russet;
    const t=i===Math.floor(n/2)?-0.138:-0.097;
    const u=p(a,0,t),v=p(a,w,t),l=p(b,0,t),q=p(b,w,t),back=Y.scale(-t+0.016);
    quad(u,v,q,l,m);
    quad(u,l,l.add(back),u.add(back),shadow);
    quad(q,v,v.add(back),q.add(back),m);
    quad(u,u.add(back),v.add(back),v,m);
    quad(l,q,q.add(back),l.add(back),m);
    quad(p(a,0.017,t-0.017),p(a,w-0.024,t-0.017),p(b,w-0.024,t-0.017),p(b,0.017,t-0.017),
      i===Math.floor(n/2)?biscuit:clay);
  }
  arch(x,y-0.149,z,r+w,h+w,0.043,0.18,coping,false,n,shadow);
}
function courses(x,width,top){
  const a=x-width/2,b=x+width/2;
  let z=0.091;
  for(const [dz,s] of [[0.302,0],[0.229,0],[0.292,0.714],[0.349,0.29],[0.203,0],
    [0.234,0.413],[0.263,0.656],[0.192,0],[0.31,0.266],[0.256,0],[0.23,0.578],[0.213,0]]){
    const h=Math.min(top,z+dz);
    if(h-z<0.027)break;
    B(a,-0.061,z+0.007,b,0.051,h-0.007,clay);
    if(s)B(a+s*width-0.011,-0.067,z,a+s*width+0.011,-0.025,h,joint);
    z=h;
  }
  B(a-0.042,-0.083,top-0.253,b+0.048,0.643,top-0.106,clay);
  B(a-0.061,-0.124,top-0.112,b+0.056,0.681,top,biscuit);
}
function westEnd(x){
  const f=cut(x,1.797,2.214,3.336,{trim:white,split:0,rise:0.893,arch:coping,depth:0.233,
    count:1,room:2.056,drape:'parted',sill:biscuit,use:'study'});
  wall(x-1.627,x+1.627,0.069,ledge,clay,[f],6651);
  stoneArch(x,0,3.336,0.919,0.913,0.292,0.294,15);
  for(const k of directions){
    const u=k*0.533+x;
    B(u-0.031,0.121,2.238,u+0.031,0.236,3.349,white);
    B(x+k*0.744-0.013,0.154,2.279,x+k*0.744+0.013,0.189,3.326,sash);
    B(u-0.073,0.071,3.328,u+0.073,0.192,3.407,white);
    line(x+0.399*k,0.132,3.676,x+0.565*k,0.132,3.932,0.029,white,5);
  }
  for(const dx of [-0.333,0,0.333]){
    B(x+dx-0.019,0.136,2.252,x+dx+0.019,0.194,dx===0?3.882:3.713,sash);
  }
  for(const h of [2.519,2.861,3.158])B(x-0.852,0.129,h-0.011,x+0.852,0.178,h+0.012,sash);
  for(const [r,h,m] of [[0.144,0.197,white],[0.506,0.514,white],[0.741,0.729,sash]])
    arch(x,0.114,3.338,r,h,0.032,0.074,m,false,14,white);
  for(const u of [x-0.151,x+0.151])B(u-0.017,0.112,3.173,u+0.017,0.148,3.343,white);
  B(x-1.017,-0.164,2.084,x+1.029,0.26,2.21,coping);
  B(x-1.064,-0.201,2.071,x+1.08,0.165,2.112,biscuit);
}
function woodLeaf(x,u){
  const a=x-0.56,b=x+0.56;
  // Each pair has two full round-headed lights above the wooden kick.
  const cuts=[x-0.274,x+0.274].map(q=>cut(q,0.337,1.704,2.906,{rise:0.166}));
  skin(a,b,f.top,3.159,wood,cuts,0.177);
  for(const c of cuts){
    pane(c,0.242,darkGlass);
    arch(c.x,0.134,c.z,c.r,c.rise,0.042,0.115,brown,false,14,wood);
    B(c.x-0.192,0.132,1.671,c.x+0.191,0.262,1.707,brown);
    for(const k of directions)B(c.x+k*0.187-0.021,0.138,1.703,c.x+k*0.187+0.021,0.261,c.z,brown);
  }
  B(x-0.009,0.141,f.top,x+0.009,0.195,3.159,brown);
  for(const q of [a-0.063,b+0.065])B(q-0.047,-0.051,f.top,q+0.045,0.267,3.649,white);
  B(a-0.13,0.077,3.128,b+0.134,0.208,3.208,white);
  B(a-0.134,0.059,3.582,b+0.134,0.211,3.664,sash);
  face(new V(a-0.032,0.192,3.193),X.scale(1.187),Z.scale(0.4),brightGlass);
  for(let i=1;i<6;i++){
    const q=a+1.12*i/6;
    B(q-0.014,0.12,3.191,q+0.015,0.185,3.613,sash);
  }
  B(a,0.113,3.381,b,0.182,3.407,white);
  B(x-0.168,0.041,3.104,x+0.164,0.122,3.239,black);
  const q=x+u*0.493;
  B(q-0.029,0.131,2.106,q+0.041,0.182,2.295,black);
  line(q,0.149,2.147,q,0.039,2.147,0.022,zinc,6);
  line(q,0.041,2.147,q-u*0.128,0.041,2.147,0.024,zinc,6);
  B(a-0.167,-0.147,f.top-0.047,b+0.168,0.313,f.top,nosing);
}
function inside(){
  const v=f.rear,a=10.624,b=16.26;
  const windows=[10.941,15.943].map(x=>cut(x,0.559,1.807,3.161,{trim:white,depth:0.179,
    split:2.483,drape:'slat',use:'study',room:1.404,sill:ash}));
  const doors=[12.47,14.417].map(x=>cut(x,1.246,f.top,3.617,{empty:true}));
  wall(a-0.191,b+0.19,0.114,ledge,pale,[...windows,...doors],6654,v);
  for(const f of windows){
    B(f.x-0.011,v+0.09,2.469,f.x+0.012,v+0.172,3.105,sash);
    B(f.x-0.253,v+0.079,2.773,f.x+0.258,v+0.164,2.802,sash);
  }
  turn(0,v,0,()=>{
    woodLeaf(12.47,-1);
    woodLeaf(14.417,1);
    B(11.358,0.177,f.top-0.091,15.497,3.986,f.top,oak);
    B(11.361,3.903,1.08,15.509,4.113,4.139,render);
    B(11.36,0.179,3.741,15.511,4.125,3.963,pale);
    for(const u of [11.393,15.464])B(u-0.046,0.177,1.128,u+0.043,4.084,3.942,render);
    B(12.206,3.221,1.114,14.639,3.866,2.112,brown);
    B(12.114,3.161,2.073,14.725,3.922,2.202,wood);
    B(14.22,3.356,2.184,14.637,3.678,2.586,black);
    B(12.499,3.81,2.671,14.256,3.943,3.371,navy);
    sign('DANIELS',13.369,3.781,2.909,1.296,0.25,white);
    downlight(13.421,1.691,3.736,3.611,3.131);
  });
  B(a-0.114,0.529,f.top,a+0.042,v,4.682,pale);
  B(b-0.043,0.529,f.top,b+0.119,v,4.684,pale);
  B(a-0.122,0.34,4.662,b+0.117,v+0.147,4.871,pale);
  B(13.252,0.593,f.top,13.633,0.713,spring,clay);
  for(const q of [left,right])downlight(q,0.961,4.641,2.91,2.143);
}
function stairs(){
  const {a,b,front,rear,count,rise,top,pad}=f;
  const run=f.flights[0][3];
  B(a,front,0.073,b,rear,top-0.057,base);
  B(a-0.025,front,top-0.089,b+0.023,rear,top,stair);
  for(let i=1;i<count;i++){
    const z=top-i*rise,y=front-i*run;
    B(a+0.056,y,0.146,b-0.055,y+run,z,stair);
    B(a+0.047,y-0.034,z-0.049,b-0.043,y+0.082,z,nosing);
    B(centre-0.016,y-0.046,z-0.161,centre+0.014,y-0.036,z-0.013,joint);
  }
  drive(a-0.169,-3.143,b+0.169,front-run*(count-1)+0.057,pad,1);
  for(const [x,k] of [[a,-1],[b,1]]){
    const t=x-k*0.022;
    const d=front-run*(count-1);
    line(t,d,top+0.847-rise*(count-1),t,front+0.071,top+0.874,0.037,black,6);
    for(let i=0;i<count;++i){
      const y=front-i*run,z=top-i*rise;
      B(t-0.018,y-0.022,z-0.033,t+0.019,y+0.021,z+0.857,black);
    }
  }
}
function entryBay(){
  const openings=[left,right].map(x=>cut(x,2*radius,f.top,spring,{rise,empty:true}));
  skin(10.5,16.384,0.085,ledge,clay,openings);
  for(const x of [left,right]){
    stoneArch(x,0,spring,radius,rise,0.277,0.624,17);
    for(const k of directions){
      const u=x+k*radius;
      B(Math.min(u,u+k*0.111),0,f.top,Math.max(u,u+k*0.111),0.633,spring,biscuit);
    }
  }
  courses(centre,0.368,spring);
  courses(10.521,0.367,spring);
  courses(16.368,0.365,spring);
  inside();
  stairs();
}
export function danielsDoors(){
  westEnd(8.873);
  westEnd(18.011);
  entryBay();
  signs();
}
