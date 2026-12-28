// 697/695 and 693/691 Spadina. Looking east: Nov 2022 photographs
// and the 1972 Toronto Archives view (fonds 2032 series 841 file 55
// item 9) for the arches, 2026-05-17 walk for present finishes.
import {B,V,M,turn,group,red,quad,arch,stroke} from '../../robarts/sussex-detail.js';
import {cut,entry,guard,downlight,sign,iron} from '../../robarts/huron-detail.js';
import {houseWall as wall,treads,directions,drip,pipe,cellar,sideGuard,segment} from './fabric.js';
import {frontDoor,numbered,hung,white,cream,verandaPier} from './washington-parts.js';
import {boxCooler} from './sussex-leads.js';
import {drive} from './washington-lane.js';
import {westPorches} from '../../../../../simulation/campus/quad-west.js';
import {rowBack,rowRoof} from './spadina-row-roof.js';
const brown=red(0x723631),porch=red(0x854034),warm=red(0x95513f),deep=red(0x653731);
const stone=new M(0xc3bab0,0.0216),cutStone=new M(0xb8aa97,0.0216),pale=new M(0xd1cbc1,0.0212);
const ash=new M(0x948a81,0.0218),pitch=new M(0x39383c,0.0218),paint=new M(0xe5ddd6,0.0218);
const pine=new M(0x6d5041,0.0218),sage=new M(0x393d39,0.0218),mail=new M(0x9c8662,0.32);
const steel=new M(0x373233,0.299);
function border(x,r,z,rise,low,open){
  const a=x-r,b=x+r;
  arch(x,-0.059,z,r-0.009,rise-0.009,0.247,open?0.327:0.196,stone,false,16,pale);
  for(let i=0;i<16;i++){
    const pt=(t,d)=>new V(x+Math.cos(t)*(r+d),-0.091-0.009*(i%2),z+Math.sin(t)*(rise+d));
    const p=i*Math.PI/16+0.004,q=(i+1)*Math.PI/16-0.004;
    quad(pt(p,0.007),pt(p,0.237),pt(q,0.237),pt(q,0.007),i%3===0?cutStone:pale);
  }
  for(const k of directions){
    const u=k<0?a:b;
    const l=k<0?u-0.256:u;
    B(l,-0.034,low,l+0.256,open?0.297:0.117,z,stone);
    const n=Math.round((z-low)/0.236);
    for(let i=0;i<n;i++){
      const t=low+(z-low)*i/n;
      B(l-0.013,-0.073-(i%3)*0.011,t,l+0.261,0.026,low+(z-low)*(i+1)/n-0.008,i%3?stone:cutStone);
    }
  }
}
function recessed(f,number){
  const [,x,width,run]=f.flights[0],left=number===697,k=left?-1:1;
  const c=x+k*0.299;
  const door=entry(c,1.014,f.top,3.643,{trim:left?pitch:sage,wood:true,split:3.144,room:1.573});
  const narrow=hung(x-k*0.641,0.536,1.734,3.295,'slat',paint,{depth:0.11});
  turn(0,f.rear,0,()=>{
    wall(x-1.119,x+1.112,0.069,4.193,deep,[door,narrow],number);
    B(c-0.267,-0.083,3.656,c+0.259,0.047,3.881,pale);
    sign(String(number),c,-0.097,3.712,0.367,0.119,steel);
    B(c-0.183,0.064,2.034,c+0.184,0.114,2.124,mail);
    B(c-0.142,0.051,2.063,c+0.141,0.092,2.083,iron);
  });
  B(x-1.148,0.113,0.094,x-1.079,f.rear+0.03,4.137,deep);
  B(x+1.079,0.093,0.089,x+1.147,f.rear+0.027,4.137,porch);
  B(x-1.128,0.064,4.059,x+1.128,f.rear+0.029,4.129,ash);
  downlight(x,1.022,4.052,2.517,3.26);
  B(f.a,f.front,0.071,f.b,f.rear,f.top,stone);
  for(let i=1;i<f.count;i++){
    const y=f.front-i*run,t=f.top-i*f.rise;
    B(x-width/2,y,0.068,x+width/2,y+run+0.012,t,stone);
    B(x-width/2-0.023,y-0.021,t-0.054,x+width/2+0.021,y+run,t,pale);
  }
  for(const u of [x-1.043,x+1.043]){
    B(u-0.122,f.front-(f.count-1)*run,0.047,u+0.122,0.035,f.top-0.112,cutStone);
    B(u-0.137,f.front-(f.count-1)*run-0.017,f.top-0.112,u+0.137,0.044,f.top-0.047,pale);
  }
  drive(x-0.793,-5.891,x+0.791,f.front-run*4+0.032,f.pad,1);
}
function archHouses(w,h){
  const a=westPorches.spadina697,b=westPorches.spadina695;
  const mid=w/2,projection=-0.397,span=2.913;
  for(const [f,i,lo,hi,s] of [[a,697,0,mid-span,1],[b,695,mid+span,w,-1]]){
    const x=f.flights[0][1],u=x+s*0.034;
    const gate=cut(x,2.116,f.top,2.958,{rise:1.033,empty:true});
    const top=hung(u,1.076,4.849,6.652,'reed',cream,{split:5.814});
    wall(lo,hi,0.066,h,i===697?brown:porch,[gate,top],i*10+1);
    border(x,1.058,2.958,1.033,f.top,true);
    recessed(f,i);
    if(i===697)boxCooler(u,4.923,0.607,0.407);
    drip(u-0.625,u+0.618,0,4.708,0.148,0.146,pale);
    drip(lo,hi,0,h-0.184,0.173,0.143,ash);
  }
  turn(0,projection,0,()=>{
    for(const k of directions){
      const x=mid+k*1.431,l=k<0?mid-span:mid,r=k<0?mid:mid+span;
      const archLight=cut(x,1.916,1.774,2.898,{rise:0.931,depth:0.194,trim:paint,
        split:0,drape:k<0?'closed':'slat',room:1.689,arch:stone});
      const bedroom=hung(x,1.808,4.679,6.697,k<0?'parted':'reed',cream,{count:2});
      wall(l,r,0.086,1.47,stone,[cellar(x,1.074,0.371,0.643,2,iron)],6963+k);
      wall(l,r,1.469,h,k<0?brown:porch,[archLight,bedroom],6967+k);
      border(x,0.958,2.898,0.931,1.774,false);
      for(const u of [1.517,1.621])drip(l,r,0,u,0.093,0.081,stone);
      drip(x-1.078,x+1.076,0,4.521,0.118,0.153,pale);
      for(const q of directions)B(x+q*0.961-0.061,-0.023,4.667,x+q*0.961+0.052,0.147,6.703,paint);
      B(x-1.056,-0.027,6.704,x+1.058,0.093,6.912,deep);
    }
    for(const x of [mid-span,mid+span])B(x-0.015,0,0.054,x+0.016,-projection+0.081,h,deep);
    drip(mid-span,mid+span,0,h-0.194,0.134,0.176,ash);
  });
  for(const u of [0.083,w-0.092])pipe(u,0,0.118,h,ash,0.046);
}
function galleries(f,w,h){
  const l=4.991,r=6.814,base=f.front;
  const doors=[frontDoor(l,1.062,f.top,sage,paint,false),frontDoor(r,1.027,f.top,pine,paint,false)];
  const upper=(x,m)=>hung(x,1.084,4.535,6.532,m,white);
  wall(3.961,7.859,0.052,h,porch,[...doors,upper(l,'parted'),upper(r,'slat')],6931);
  for(const [i,door] of doors.entries()){
    numbered(door,i===0?693:691,i===0?-1:1,1);
    downlight(door.x,-0.848,3.843,2.726,3.427);
  }
  for(const [a,b,brick,id] of [[0,3.961,warm,693],[7.859,w,deep,691]]){
    const x=(a+b)/2;
    const reach=id===693?-0.572:-0.659;
    const points=[[a,0],[a+0.873,reach],[b-0.876,reach],[b,0]];
    for(let i=0;i<3;i++)segment(...points[i],...points[i+1],span=>{
      const c=span*0.5,count=i===1?2:1,width=span*(count===2?0.815:0.654);
      const bottom=hung(c,width,1.602,3.412,i===1?'parted':'slat',cream,{count});
      const top=hung(c,width,4.537,6.474,id===691?'reed':'parted',paint,{count,split:5.626});
      wall(0,span,0.075,h,brick,[bottom,top],id*10+i);
      for(const z of [1.511,4.397])drip(c-width/2-0.084,c+width/2+0.089,0,z,0.117,0.134,pale);
    });
    B(a,reach,h-0.073,b,0.042,h,ash);
    if(id===691)turn(0,reach,0,()=>boxCooler(x+0.385,4.623,0.536,0.337));
  }
  treads(f,white,pine);
  B(f.a,base,0.077,f.b,0.086,f.top-0.137,brown);
  for(const x of [0.312,4.015,5.897,7.798,11.513]){
    const half=x===5.897?0.081:0.164;
    B(x-half,base+0.037,f.top,x+half,base+0.033+half*2,1.47,paint);
    verandaPier(x,base+0.176,1.453,3.875,cream,false);
    for(const k of directions)stroke(x,base+0.146,3.487,x+k*0.351,3.798,0.078,white,0.112);
  }
  for(const [a,b] of [[0.281,4.011],[7.818,11.528]]){
    guard(a,b,base+0.133,f.top,0.904,paint,0.107);
    drip(a,b,base+0.118,f.top+0.892,0.067,0.046,white);
  }
  for(const x of [0.277,11.518])sideGuard(x,base+0.133,0,f.top,paint);
  B(-0.061,base-0.186,3.849,w+0.079,0.037,4.062,pine);
  B(-0.092,base-0.208,4.045,w+0.086,0.041,4.124,pitch);
  for(let j=0;j<55;j++){
    const x=0.093+0.216*j;
    B(x-0.034,base-0.231,3.797,x+0.032,0.023,3.895,ash);
  }
  drive(l-0.749,-6.013,r+0.728,base-1.109,f.pad,1);
}
export function spadinaRow(){
  for(const [north,f,w,h] of [[true,westPorches.spadina697,11.529,7.487],[false,westPorches.spadina693,11.815,7.254]]){
    group(north?'史巴丹拿道双拱窗 · 695 and 697 Spadina':'史巴丹拿道南木廊 · 691 and 693 Spadina');
    turn(f.x,f.y,3,()=>{
      if(north)archHouses(w,h);else galleries(f,w,h);
      rowBack(north,w,h);
      rowRoof(north,w,h);
    });
  }
}
