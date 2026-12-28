// 699 Spadina Avenue, looking east from the Washington crossing.
// The west and north loggia arches are open. The third one holds a
// large sash. Upper timber bays with sunbursts project on both streets.
import {B,M,V,turn,group,red,quad,arch,line,stroke} from '../../robarts/sussex-detail.js';
import {cut,entry,sign,downlight,iron,zinc} from '../../robarts/huron-detail.js';
import {houseWall as wall,drip,pipe,directions,triangle} from './fabric.js';
import {hung,white,utility,bedroom,rearDoor} from './washington-parts.js';
import {drive} from './washington-lane.js';
import {westPorches} from '../../../../../simulation/campus/quad-west.js';
import {huggardRoof} from './huggard-roof.js';

const f=westPorches.huggard;
const dove=red(0xc7cbcc),chalk=red(0xd1d4d4),clay=red(0x80514a);
const block=new M(0xb1b3b0,0.0216),chip=new M(0xc8c9c8,0.0216),stone=new M(0xdadad6,0.0212);
const dull=new M(0xb5b5ae,0.0218),pearl=new M(0xdaddd9,0.0218),pale=new M(0xe2e1db,0.0218);
const oak=new M(0x4c3e37,0.0218),glaze=new M(0x5b7564,0.169);
const w=6.827, rear=20.854, h=7.678, setback=2.862;
function courses(a,b,y,bot,high,n){
  for(let j=0;j<n;j++){
    const t=bot+j*(high-bot)/n,u=bot+(j+1)*(high-bot)/n;
    let x=a;
    for(let i=0;x<b-0.002;i++){
      let end=x+(j%2&&i===0?0.247:0.432+((3*i+7*j)%9)*0.027);
      if(end>b-0.177)end=b;
      const shade=(j+i*11)%13;
      const m=shade<2?block:shade<6?chip:stone;
      B(x+0.005,y-0.041-(shade%4)*0.009,t+0.005,end-0.004,y+0.031,u-0.005,m);
      x=end;
    }
  }
}
function portal(light,depth,open){
  const {x,r,z,rise,low}=light;
  arch(x,-0.054,z,r-0.009,rise-0.009,0.32,depth+0.063,chip,false,16,block);
  for(let i=0;i<16;i++){
    const p=i*Math.PI/16;
    const q=(i+1)*Math.PI/16;
    const v=(a,d)=>new V(x+(r+d)*Math.cos(a),-0.087-(i%3)*0.008,z+(rise+d)*Math.sin(a));
    quad(v(p,0),v(p,0.348),v(q,0.348),v(q,0),i%3?stone:chip);
  }
  for(const k of directions){
    const u=x+k*r;
    if(open)B(Math.min(u,u+k*0.24),0,low,Math.max(u,u+k*0.24),depth,z,chip);
    courses(Math.min(u,u+0.307*k),Math.max(u,u+0.307*k),-0.018,low,z,Math.round((z-low)/0.24));
  }
}
function steps(){
  const {top,front,rear,count,rise,flights}=f,[,u,span,going]=flights[0];
  B(f.a,front,0.058,f.b,rear,top,block);
  B(f.a,front-0.035,top-0.096,f.b,rear,top,stone);
  for(let i=1;i<count;i++){
    const z=top-i*rise,y=front-i*going;
    B(u-span/2,y,0.047,u+span/2,y+going+0.014,z,chip);
    B(u-span/2-0.021,y-0.024,z-0.048,u+span/2+0.024,y+going,z,stone);
  }
  for(const k of directions){
    const x=u+(span/2+0.197)*k;
    B(x-0.193,front-1.371,0.063,x+0.191,front+0.236,top-0.066,block);
    courses(x-0.189,x+0.187,front-1.371,0.066,top-0.113,4);
    B(x-0.223,front-1.403,top-0.112,x+0.221,front+0.16,top+0.018,stone);
  }
  drive(u-0.892,-5.684,u+0.898,front-(count-1)*going+0.042,f.pad,1);
}
function vestibule(){
  const door=entry(1.056,1.215,f.top,3.72,{trim:oak,wood:true,split:3.134,depth:0.187});
  const light=hung(2.714,0.716,2.019,3.613,'slat',white);
  wall(0,3.433,0.046,4.221,chalk,[door,light],6990,setback);
  for(let i=0;i<3;i++)sign('699'[i],2.076,setback-0.03,2.839-i*0.159,0.09,0.127,oak);
  for(let i=0;i<2;i++){
    const x=1.76+i*0.195;
    B(x-0.088,setback-0.156,2.163,x+0.088,setback,2.47,iron);
    B(x-0.071,setback-0.168,2.394,x+0.071,setback-0.11,2.422,zinc);
  }
  B(3.291,0.091,0.033,3.417,setback,4.318,dove);
  B(0.037,0.152,4.168,3.419,setback,4.278,pearl);
  downlight(1.698,1.621,4.163,2.548,3.613);
  steps();
}
function shell(x,y,z,r){
  B(x-r-0.046,y,z-0.039,x+r+0.043,y+0.116,z+0.479,dull);
  for(let i=0;i<=20;i++){
    const p=i*Math.PI/20;
    stroke(x,y-0.024,z,x+Math.cos(p)*r,z+Math.sin(p)*0.427,0.021,pale,0.046);
  }
  arch(x,y-0.041,z,r,0.426,0.031,0.058,pale,false,16,pearl);
  line(x,y-0.056,z+0.014,x,y-0.024,z+0.014,0.07,pale,8);
}
function oriel(center,r,d,z,front){
  const a=center-r,b=center+r;
  B(a,-d,4.065,b,0.043,4.191,dull);
  for(let i=0;i<8;i++){
    const x=a+(2*i+1)*r/8;
    B(x-0.056,-d+0.063,3.963,x+0.057,0.008,4.076,pearl);
    turn(x,0,1,()=>stroke(-d+0.069,0,4.052,0,3.839,0.056,pearl,0.058));
  }
  turn(0,-d,0,()=>{
    const lights=directions.map(k=>hung(center+k*r*0.417,r*0.729,4.829,front?6.179:6.651,
      front?'slat':'parted',white,{split:front?5.452:5.731,room:1.819}));
    if(front)lights.push(hung(center,2*r-0.396,6.232,6.478,null,pearl,{count:7,split:6.361,bar:0.021,tint:glaze}));
    wall(a,b,4.126,z,pearl,lights,front?6991:6992);
    for(const k of directions){
      const x=center+k*0.461*r;
      shell(x,-0.029,4.237,r*0.408);
      for(const s of directions)B(x+s*0.432*r-0.028,-0.091,4.183,x+s*0.432*r+0.028,0.021,4.801,pale);
    }
    for(const t of [4.123,4.741,front?6.492:6.67,z-0.099])drip(a-0.062,b+0.06,0,t,0.103,0.073,pale);
    if(front)for(let j=0;j<3;j++)for(let i=0;i<8;i++){
      const x=a+(i+0.5)*r/4,v=6.609+0.282*j,k=i<4?1:-1;
      B(x-0.106,-0.021,v,x+0.106,0.02,v+0.203,dull);
      stroke(x-k*0.102,-0.044,v+0.004,x+k*0.103,v+0.201,0.027,pale,0.031);
    }
  });
  for(const k of directions){
    const x=k<0?a:b;
    turn(x,k<0?0:-d,k<0?3:1,()=>{
      const light=hung(d/2,d*0.518,4.904,6.193,'reed',pearl);
      wall(0,d,4.151,z,pearl,front?[light]:[],6995);
      for(const t of [4.162,4.714,6.481,z-0.095])drip(0,d,0,t,0.043,0.058,pale);
    });
    B(x-0.039,-d-0.051,4.122,x+0.041,-d+0.091,z,white);
  }
}
function west(){
  const gate=cut(1.624,2.303,f.top,2.971,{empty:true,rise:1.137});
  const light=cut(4.989,2.126,1.857,2.971,{trim:pale,rise:1.072,drape:'closed',split:0,depth:0.209,arch:chip});
  wall(0,w,0.048,4.222,block,[gate,light],6993);
  portal(gate,0.323,true);
  portal(light,0.147,false);
  courses(0,w,0,0.068,1.058,4);
  courses(3.16,w,0,1.054,1.738,3);
  courses(w-0.469,w,0,1.738,4.203,10);
  const bay=cut(w/2,2.796,4.222,h,{empty:true});
  const windows=directions.map(k=>hung(w/2+k*2.242,0.771,5.473,6.191,'reed',pearl,{split:0}));
  wall(0,w,4.222,h,chalk,[bay,...windows],6994);
  for(const k of directions){
    const u=w/2+k*(w/2-0.121);
    courses(u-0.114,u+0.117,0,4.176,h,14);
  }
  oriel(w/2,1.407,0.537,h,true);
  pipe(w-0.375,0,0.084,h,pale,0.064);
  vestibule();
}
function north(){
  // The north loggia opening is fenced by a low stone wall.
  const gate=cut(1.499,1.691,1.782,2.973,{empty:true,rise:1.079});
  turn(0,rear,3,()=>{
    const side=x=>rear-x;
    const win=(d,width,upper,glaze)=>hung(side(d),width,upper?4.569:1.438,
      upper?6.51:3.452,glaze,white,{head:stone,split:upper?5.636:2.459});
    const windows=[win(7.428,0.826,true,'parted'),win(9.489,0.71,true,'reed'),
      win(11.491,1.069,true,'slat'),win(14.529,1.048,true,'parted'),
      win(16.843,0.757,true,'slat'),win(18.861,0.833,true,'reed'),
      win(18.798,0.821,false,'parted'),win(14.511,0.917,false,'slat'),
      win(11.462,0.928,false,'reed'),win(7.451,0.796,false,'slat'),
      hung(side(7.478),0.772,0.459,1.134,'reed',pearl,{split:0,count:2})];
    const g={...gate,x:side(gate.x)};
    wall(0,rear,0.071,h,dove,[g,...windows,cut(side(4.079),2.061,4.065,6.826,{empty:true})],6997);
    portal(g,0.292,true);
    drip(g.x-g.r-0.102,g.x+g.r+0.117,0,1.673,0.09,0.109,stone);
    B(g.x-g.r,-0.032,1.677,g.x+g.r,0.322,1.784,chip);
    B(g.x-g.r,0.001,0.059,g.x+g.r,0.296,1.683,chip);
    courses(rear-0.386,rear,0,0.174,h,28);
    for(const [l,r] of [[0,g.x-g.r-0.281],[g.x+g.r+0.281,rear]]){
      drip(l,r,0,1.281,0.034,0.073,stone);
      drip(l,r,0,4.461,0.027,0.059,chip);
    }
    const x=side(4.079);
    oriel(x,1.033,0.429,6.826,false);
    triangle(x,-0.421,6.826,1.127,0.644,dull);
    for(const k of directions){
      const e=x+1.118*k;
      stroke(e,-0.481,6.814,x,7.509,0.134,pearl,0.587);
      stroke(e,-0.498,6.866,x,7.566,0.042,white,0.594);
      stroke(x,-0.456,7.029,x+k*0.264,7.183,0.023,dull,0.059);
    }
    for(const x of [0.176,side(6.201),side(10.714)])pipe(x,0,0.159,h,pearl,0.056);
    const mark=side(12.872);
    for(let i=0;i<8;i++){
      const n=i<4?i+1:8-i;
      for(let j=0;j<n;j++){
        const u=mark+(j-0.5*n)*0.197,t=2.391+i*0.083;
        B(u,-0.021,t,u+0.188,0.006,t+0.074,i===7||i===0?chip:clay);
      }
    }
    line(0,-0.103,4.019,side(7.148),-0.103,4.262,0.019,iron,5);
    line(side(7.148),-0.103,4.262,side(4.926),-0.103,4.271,0.019,iron,5);
  });
}
function kitchens(){
  turn(w,rear,2,()=>{
    const slots=[rearDoor(1.793,1.111,oak),utility(4.255,0.87),utility(5.698,0.93),
      bedroom(1.752,0.783),bedroom(4.785,0.947)];
    wall(0,w,0.059,h,dove,slots,6998);
    pipe(0.379,0,0.094,h,pearl);
    downlight(1.774,-0.068,2.947,1.682,1.757);
    drive(1.193,-3.911,2.385,0.136,0.145,2);
    B(1.169,-0.487,0.074,2.436,0.041,0.211,stone);
    drip(0,1.162,0,1.287,0.034,0.068,stone);
    drip(2.417,w,0,1.287,0.034,0.068,stone);
    drip(0,w,0,4.461,0.034,0.068,stone);
  });
  turn(w,0,1,()=>wall(0,rear,0.061,h,dove,[],6999));
}
export function huggard(){
  group('史巴丹拿道六九九号拱廊 · 699 Spadina Huggard House');
  turn(f.x,f.y,3,()=>{
    west();
    north();
    kitchens();
    huggardRoof(w,h,rear);
  });
}
