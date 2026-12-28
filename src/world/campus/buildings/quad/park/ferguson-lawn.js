// North public entrance at 77 Wellesley West. The red-banded
// stainless posts, gate 2 stairs, side ramp and freestanding sign are
// visible in March street footage. Omit temporary mesh after handover.
import { M,B,v,Z,Front,rod,letters,quad,metal,light,aluminium,emitter } from '../../park-east/common.js';
import { block } from '../../../../../engine/geometry/context.js';
import { fergusonEntry as p } from '../../../../../simulation/campus/quad-park.js';
import { fit } from './manufactured.js';
import { hedge } from '../../design.js';
import { steel,tile } from './mac-rails.js';
import { pale,flank,cap,deep,joint,carbon,nickel,limestone,satin } from './mac-stone.js';
const f=new Front(v(p.x,p.y),v(p.x+p.c,p.y+p.s));
const top=p.base+p.rise*4;
const paving=new M(0xbdb6ab,.0216),path=new M(0xaba699,.0216),
  stone=new M(0xa09887,.0216),edge=new M(0x857f76,.0216),
  soil=new M(0x504639,.0217),grass=new M(0x697f43,.0217),red=new M(0xac3b2a,.44),
  slats=new M(0x986b4e,.0218),paint=new M(0xe4e5d8,.37),board=new M(0x27272a,.35),blue=new M(0x286289,.42);
const stairs=p.depth,low=stairs+3*p.tread;
const postXs=Array.from({length:10},(_,k)=>(k-4.5)*2.118);
const westMaples=[[-35.791,14.214,.56],[-34.293,4.188,.602],[-30.42,9.312,.456],
  [-26.292,14.363,.629],[-26.32,3.988,.51],[-22.236,9.396,.507],
  [-17.702,14.891,.56],[-17.791,4.334,.511],[-13.933,9.386,.551]];
const eastMaples=[[13.931,4.149,.525],[14.567,12.568,.461],[18.728,8.446,.636],
  [22.53,4.087,.424],[22.549,13.633,.619],[27.033,8.549,.551],
  [31.374,4.065,.513],[31.343,13.719,.602],[36.356,9.592,.493]];
export const wellesleyTrees=[...westMaples,...eastMaples].map(([u,d,h])=>[f.at(u,.628,d),h]);
function guard(a,b,k,t){
  const x=f.at(a,0,k),y=f.at(b,0,t);
  block(x.x-.031,x.y-.041,y.x+.028,y.y+.017);
}
function stairRail(fine){
  const detail=fine?7:4;
  for(const [y,z] of [[-.419,0],[.608,-.288],[1.742,-.576]]){
    const h=y<0?.936:y<1?.641:.36;
    rod(v(0,y,z-.011),v(0,y,h),.024,steel,detail);
    if(fine)rod(v(0,y,z+.006),v(0,y,z+.046),.066,nickel,9);
    rod(v(-.119,y,h),v(.119,y,h),.021,steel,detail);
  }
  for(const z of fine?[.636,.936]:[.936]){
    const path=[[-.668,z],[-.037,z],[.062,z-.019],[1.38,z-.554],[1.478,z-.576],[2.031,z-.576]];
    for(const x of [-.106,.106])for(let i=1;i<path.length;i++){
      rod(v(x,...path[i-1]),v(x,...path[i]),.023,steel,detail);
    }
    for(const [y,h] of [path[0],path.at(-1)]){
      const end=a=>v(.106*Math.cos(a),y+.106*Math.sign(y)*Math.sin(a),h);
      const n=fine?5:2;
      for(let i=0;i<n;i++)rod(end(i*Math.PI/n),end((i+1)*Math.PI/n),.023,steel,detail);
    }
  }
}
function bollard(fine){
  const k=fine?14:6;
  rod(v(0,0,0),v(0,0,.053),.15,deep,k);
  rod(v(0,0,.031),v(0,0,.944),.121,steel,k);
  rod(v(0,0,.791),v(0,0,.856),.124,red,k);
  rod(v(0,0,.931),v(0,0,.972),.125,satin,k,.098);
  if(fine)rod(v(0,0,.967),v(0,0,.981),.099,metal,10);
}
export function portalOrders(){
  const angle=Math.atan2(f.u.y,f.u.x);
  for(let j=0;j<8;j++)fit(stairRail,f.at((j-3.5)*p.rail,top,stairs),angle,1,1,42);
  for(let j=-8;j<=8;j++)fit(tile,f.at(j*.912,top,stairs-.538),angle,1,1,17);
  for(const x of postXs)fit(bollard,f.at(x,p.base,p.post),angle,1,1,42);
}
function flight(){
  f.ledge(-p.half,p.half,.11,top,p.back,stairs,paving);
  f.ledge(-9.376,-p.half,.077,top,p.back,17.477,stone);
  f.ledge(p.half,9.842,.081,top,p.back,4.721,paving);
  for(let j=0;j<4;j++){
    const h=top-p.rise*(j+1),d=stairs+p.tread*j;
    f.ledge(-p.half,p.half,.081,h,d,d+p.tread,flank);
    f.ledge(-p.half,p.half,h-.04,h+.003,d+p.tread-.083,d+p.tread+.009,cap);
    for(let k=-3;k<=3;k++){
      const x=k*p.rail;
      f.ledge(x-.008,x+.009,h-.042,h+.009,d,d+p.tread,joint);
    }
  }
  for(let j=0;j<=10;j++){
    const d=stairs-1.581*j;
    f.ledge(-p.half,p.half,top-.013,top+.004,d-.009,d+.009,joint);
  }
  for(let j=-5;j<=5;j++){
    const a=j*p.rail*2/3;
    f.ledge(a-.008,a+.007,top-.026,top+.007,p.back,stairs,joint);
  }
  // Long trench across the upper landing, with narrow slip strips.
  for(const d of [1.329,13.263]){
    f.ledge(-p.half,p.half,top-.037,top+.011,d-.052,d+.046,deep);
    for(let i=-4;i<=4;i++)f.ledge(-p.half,p.half,top+.004,top+.016,d+i*.011,d+i*.011+.004,satin);
  }
  for(const q of [-8.164,7.906]){
    f.ledge(q-.121,q+.119,.165,top+.283,4.693,17.904,stone);
    f.ledge(q-.142,q+.137,top+.216,top+.328,4.672,17.936,cap);
  }
}
function ramp(){
  const a=8.014,b=9.68,d=4.711,t=17.518;
  const high=v=>f.at(v,top,d),low=v=>f.at(v,p.base,t);
  quad(high(a),high(b),low(b),low(a),paving);
  for(const u of [a,b]){
    quad(f.at(u,.101,d),high(u),low(u),f.at(u,.101,t),flank);
    const x=u===a?u+.169:u-.192;
    for(let k=0;k<=8;k++){
      const y=d+(t-d)*k/8,z=top-(top-p.base)*k/8;
      rod(f.at(x,z,y),f.at(x,z+.902,y),.024,steel,7);
      rod(f.at(x,z+.006,y),f.at(x,z+.037,y),.061,nickel,8);
    }
    for(const h of [.626,.907]){
      rod(f.at(x,top+h,d),f.at(x,p.base+h,t),.023,steel,7);
      for(const [y,z,q] of [[d,top,-.33],[t,p.base,.358]]){
        rod(f.at(x,z+h,y),f.at(x,z+h,y+q),.024,steel,7);
        rod(f.at(x,z+h,y+q),f.at(x,z+h-.154,y+q),.024,steel,7);
      }
    }
  }
  f.ledge(9.643,9.982,.077,top+.344,4.723,17.928,stone);
  f.ledge(9.631,9.998,top+.239,top+.407,4.71,17.952,cap);
}
function plaque(){
  const u=12.679,d=18.664;
  f.ledge(u-2.618,u+3.984,.124,.724,d-.837,d+.07,flank);
  f.ledge(u-2.62,u+4.015,.704,.811,d-.876,d+.094,cap);
  f.ledge(u-1.635,u+1.678,.784,1.888,d-.432,d+.06,board);
  quad(f.at(u-1.635,.788,d-.433),f.at(u+1.678,.788,d-.433),f.at(u+1.678,1.888,d-.433),f.at(u-1.635,1.888,d-.433),board);
  const sign=(txt,x,z,w,h)=>letters(f,txt,u+x,z,w,h,d+.071,paint);
  sign('MACDONALD BLOCK',.608,1.621,1.233,.104);
  sign('FERGUSON BLOCK',.643,1.437,1.17,.104);
  sign('EDIFICES',-.493,1.621,.693,.101);
  sign('MACDONALD',-.544,1.437,.801,.101);
  sign('FERGUSON',-.514,1.273,.743,.101);
  sign('77 WELLESLEY STREET WEST',.382,1.098,1.669,.091);
  sign('ONTARIO GOVERNMENT BUILDING',.527,.911,1.386,.062);
  sign('GOUVERNEMENT DE L ONTARIO',-.913,.911,1.247,.062);
  sign('ONTARIO',1.441,1.481,.247,.041);
  for(let i=0;i<3;i++){
    const t=i*Math.PI*2/3+.522;
    const x=u+1.443+Math.cos(t)*.058,z=1.686+Math.sin(t)*.058;
    const point=a=>f.at(x+.059*Math.cos(a),z+.059*Math.sin(a),d+.083);
    for(let j=0;j<8;j++)rod(point(j*.786),point((j+1)*.786),.009,paint,4);
  }
  guard(u-2.652,u+3.995,d-.831,d+.105);
}

function planter(u,v,a,b){
  f.ledge(u,v,.098,.543,a,b,flank);
  f.ledge(u-.007,v+.008,.498,.624,a-.009,b+.017,cap);
  f.ledge(u+.309,v-.308,.594,.629,a+.314,b-.302,grass);
  for(const x of [u+.793,v-.788]){
    hedge(f.at(x,.613,a+.721),f.at(x,.614,b-.806),.713,.618,0x617144,14);
  }
  for(let x=u+1.467;x<v-.041;x+=1.467)
    f.ledge(x-.008,x+.009,.171,.629,b-.314,b+.021,edge);
  for(let y=a+.381;y<b-.48;y+=1.601){
    for(const x of [u+.126,v-.398])f.ledge(x,x+.271,.611,.63,y-.013,y+.008,joint);
  }
  guard(u,v,a,b);
}
function lightPost(x,y){
  const base=f.at(x,p.base,y);
  rod(base,f.at(x,.536,y),.121,nickel,9);
  rod(f.at(x,.529,y),f.at(x,4.318,y),.059,deep,8);
  rod(f.at(x,4.209,y),f.at(x,4.334,y),.272,carbon,11,.428);
  rod(f.at(x,4.308,y),f.at(x,4.355,y),.441,metal,11);
  rod(f.at(x,4.198,y),f.at(x,4.215,y),.264,new M(0xffe1b6,1.086),12);
  emitter(f.at(x,4.099,y),5.741,25,0xffdeb7);
  block(base.x-.094,base.y-.096,base.x+.109,base.y+.103);
}
function bin(){
  const x=10.364,d=18.408;
  f.ledge(x-.293,x+.293,.166,.949,d-.263,d+.244,deep);
  for(let j=0;j<8;j++){
    const s=x-.27+j*.069;
    f.ledge(s,s+.04,.229,.936,d+.222,d+.263,carbon);
  }
  f.ledge(x-.317,x+.326,.943,.999,d-.275,d+.259,nickel);
  f.ledge(x-.203,x+.196,.995,1.007,d-.089,d+.101,carbon);
  f.ledge(x-.147,x+.143,.998,1.824,d-.238,d-.176,metal);
  f.panel(x-.138,x+.134,1.512,1.799,d-.17,blue);
  const loop=a=>f.at(x+.075*Math.cos(a),1.623+.073*Math.sin(a),d-.158);
  for(let i=0;i<12;i++)rod(loop(i*Math.PI/6),loop((i+1)*Math.PI/6),.009,paint,4);
  rod(f.at(x+.036,1.668,d-.155),f.at(x+.036,1.756,d-.155),.013,paint,4);
  rod(f.at(x+.031,1.668,d-.155),f.at(x-.073,1.668,d-.155),.009,paint,5);
  guard(x-.286,x+.287,d-.26,d+.251);
}
export function northPlaza(){
  f.ledge(-39.817,44.231,.113,p.base,.017,21.942,paving);
  for(let d=1.913;d<21.816;d+=1.621)f.ledge(-39.815,44.237,p.base-.046,p.base+.004,d,d+.018,stone);
  for(let u=-39.35;u<44.111;u+=1.787)f.ledge(u,u+.014,p.base-.041,p.base+.005,1.818,21.938,stone);
  flight();
  ramp();
  plaque();
  bin();
  planter(-38.742,-10.432,.423,17.811);
  planter(10.079,39.111,.497,17.793);
  for(const [x,y,z] of [[-31.741,19.331,.16],[-12.088,18.611,.155],[16.93,18.414,.178],[35.616,18.936,.187]])lightPost(x,y);
  for(const u of postXs)guard(u-.129,u+.131,p.post-.113,p.post+.139);
}
