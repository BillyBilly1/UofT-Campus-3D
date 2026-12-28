// The ROM south service passage is below the Queen's Park walk. The two
// bays share a steel centre handrail visible between the scaffold piers.
// Lower landing depth, riser count and closures are reconstructed.
import { M, B, v, rod, emitter, place } from '../../park-east/common.js';
import { cutShaft } from "../../site-ground.js";
import { southStair as f, servicePoint } from '../../../../../simulation/campus/quad-planetarium.js';
import { silver, nickel, black, guardGlass, strip, ivory, grip } from './sport.js';
import { zinc, iron, lead } from './joinery.js';
const floor=new M(0x77736f,.023),riser=new M(0xa19b8f,.0214),cheek=new M(0x918a7b,.0229),
  cap=new M(0xbfb8aa,.023),damp=new M(0x69645c,.0214),seal=new M(0x635e57,.0213),
  tread=new M(0x8e8577,.023), edge=new M(0xb4aa98,.0214),work=new M(0xaf854e,.0218),
  board=new M(0x927552,.0218),white=new M(0xffeedd,1.36);
const bottom=f.top-f.rise*f.count,toe=f.start-f.run*f.count;
const s=f.south,n=f.north;
export function apronSlabs(x,a,m){
  const p=v(x,455.481,.202),q=v(a,455.481,.202),
    r=v(a,461.154,.202),t=v(x,461.154,.202);
  cutShaft(p,q,r,m);
  cutShaft(p,r,t,m);
}
function pipe(y,start,end,r=.026,m=silver){
  rod(v(start[0],y,start[1]),v(end[0],y,end[1]),r,m,9);
}
function handrail(y,centre){
  const profile=[
    [toe-.312,bottom+.16],[toe-.312,bottom+.798],[toe-.296,bottom+.865],
    [toe-.246,bottom+.919],[toe-.175,bottom+.943],[toe,bottom+.943],
    [f.start,f.top+.943],[f.start+.19,f.top+.943],[f.start+.25,f.top+.919],
    [f.start+.295,f.top+.876],[f.start+.313,f.top+.804],[f.start+.313,f.top+.151],
  ];
  for(let i=1;i<profile.length;i++)pipe(y,profile[i-1],profile[i],.027,centre?silver:nickel);
  for(const [x,z] of [[toe-.312,bottom],[f.start+.313,f.top]]){
    pipe(y,[x,z],[x,z+.184],.029,nickel);
    pipe(y,[x,z],[x,z+.031],.069,iron);
    pipe(y,[x,z+.03],[x,z+.046],.055,zinc);
  }
  for(const i of [1,6]){
    const x=f.start-(i+.5)*f.run,z=f.top-(i+1)*f.rise;
    pipe(y,[x,z+.006],[x,z+1.018],.026,nickel);
    pipe(y,[x,z],[x,z+.018],.062,lead);
    if(!centre){
      const q=y<f.rail?s+.048:n-.031;
      rod(v(x,y,z+.77),v(x,q,z+.77),.016,iron,7);
    }
  }
}
function wall(south){
  const sign=south?1:-1,y=south?s:n;
  const block=(x,a,lo,hi,k,t,m)=>{
    B(x,y+(sign===1?k:-t),lo,a,y+(sign===1?t:-k),hi,m);
  };
  // Seat the wall against the edge of the ground cut. The plywood piers
  // are set on the upper parapet, clear of the three handrail returns.
  block(f.west-.092,f.start+.127,bottom-.24,.212,-.204,.06,cheek);
  block(f.west-.02,toe+.016,bottom,bottom+.178,.053,.078,damp);
  for(let j=0;j<8;j++){
    const x=f.west+j*1.191;
    block(x,x+1.184,bottom+.179,.045,.055,.069,cheek);
    block(x,x+.012,bottom+.18,.046,.068,.071,seal);
    for(const z of [bottom+.439,-.373])for(const a of [x+.114,x+.93])
      rod(v(a,y+sign*.069,z),v(a,y+sign*.073,z),.028,seal,8);
  }
  block(f.west-.018,-1.673,.035,.412,-.163,.097,damp);
  block(f.west+.052,-1.688,.413,3.27,-.158,.052,board);
  for(let j=0;j<10;j++){
    const x=f.west+.06+j*1.054;
    block(x,x+1.045,.422,2.472,.05,.078,work);
    block(x,x+1.047,2.487,3.292,.051,.077,work);
    block(x,x+.057,.364,3.301,.068,.108,board);
    for(const z of [.623,1.419,2.307,2.594,3.188])
      rod(v(x+.034,y+sign*.108,z),v(x+.034,y+sign*.113,z),.009,zinc,5);
  }
  block(-1.716,.555,.178,.35,-.206,.044,cheek);
  block(-1.715,.563,.348,.406,-.214,.057,cap);
  block(.426,.651,.189,1.227,-.223,.047,cap);
  for(let i=0;i<3;i++){
    const x=-1.653+i*.699;
    block(x,x+.691,.4,1.187,-.104,-.086,guardGlass);
    block(x-.021,x+.026,.369,1.217,-.127,-.067,nickel);
    for(const z of [.456,1.103])block(x-.052,x+.066,z,z+.047,-.161,-.049,silver);
  }
  block(-1.68,.449,1.173,1.226,-.149,-.051,nickel);
  // Light conduit and a protected hose, held off the damp sill.
  if(south)for(const z of [-.592,-.719]){
    pipe(y+.128,[f.west+.25,z],[toe+.36,z],.033,lead);
    for(const x of [-11.469,-9.616,-7.639,-5.941,-4.175,-2.501])block(x,x+.059,z-.073,z+.063,.068,.161,iron);
  }
}
function lowerCourt(){
  B(f.west-.085,s-.113,bottom-.274,toe+.16,n+.173,bottom-.04,seal);
  for(let i=0;i<5;i++){
    const x=f.west+(toe-f.west)*i/5;
    for(let k=0;k<2;k++){
      const y=k?f.rail+.004:s;
      B(x,y,bottom-.041,x+(toe-f.west)/5-.012,k?n:f.rail-.004,bottom,floor);
    }
  }
  B(toe-.466,s+.079,bottom-.021,toe-.218,n-.082,bottom+.011,grip);
  for(let j=0;j<68;j++){
    const y=s+.092+j*.061;
    B(toe-.451,y,bottom+.008,toe-.234,y+.022,bottom+.022,nickel);
  }
  // Temporary louvred steel closure. Nothing beyond it is navigable.
  B(f.west-.122,s-.114,bottom-.102,f.west+.153,n+.114,3.451,lead);
  for(const d of [s+.096,s+3.189]){
    B(f.west+.152,d,bottom+.068,f.west+.194,d+1.022,1.884,work);
    for(const u of [d+.025,d+.953])B(f.west+.188,u,bottom+.062,f.west+.221,u+.061,1.903,board);
    for(const z of [bottom+.274,.556,1.665])B(f.west+.193,d+.034,z,f.west+.253,d+.996,z+.066,board);
  }
  for(let j=0;j<2;j++){
    const y=s+1.146+1.017*j,x=f.west+.148;
    B(x,y,bottom+.019,x+.096,y+1.007,bottom+2.843,strip);
    B(x+.092,y+.112,bottom+.216,x+.111,y+.927,bottom+2.61,black);
    for(let i=0;i<25;i++){
      const z=bottom+.238+i*.094;
      B(x+.105,y+.124,z,x+.156,y+.922,z+.053,iron);
      B(x+.131,y+.124,z+.051,x+.16,y+.922,z+.067,zinc);
    }
    for(const z of [bottom+.125,bottom+1.34,bottom+2.702]){
      const a=y+(j?.906:-.05);
      B(x+.075,a,z,x+.135,a+.186,z+.099,lead);
      rod(v(x+.116,a+.089,z-.015),v(x+.116,a+.089,z+.121),.026,nickel,7);
    }
  }
  B(f.west+.14,s+.056,1.773,f.west+.219,n-.053,3.438,board);
  for(let j=0;j<5;j++){
    const y=s+.059+j*.838;
    B(f.west+.207,y,1.796,f.west+.252,y+.833,3.392,work);
  }
  for(const y of [f.rail-.148,f.rail+.152]){
    rod(v(f.west+.398,y,bottom+.906),v(f.west+.398,y,bottom+1.325),.021,nickel,7);
    for(const z of [bottom+.906,bottom+1.325])
      rod(v(f.west+.221,y,z),v(f.west+.401,y,z),.024,iron,6);
  }
  for(const y of [0,2.08])for(const x of [-10.271,-5.532]){
    B(x-.085,y-.816,3.184,x+.089,y+.817,3.783,lead);
    B(x-.118,y-.865,3.11,x+.121,y+.865,3.194,ivory);
    B(x-.089,y-.831,3.064,x+.096,y+.837,3.118,white);
    emitter(v(x,y,2.964),5.364,32,0xffebce);
  }
}
function steps(){
  lowerCourt();wall(false);wall(true);
  B(f.start-.019,s-.051,bottom-.04,f.east+.007,n+.047,f.top,riser);
  B(f.east,s-.043,.175,2.497,n+.043,f.top,floor);
  for(let i=0;i<f.count;i++){
    const x=f.start-(i+1)*f.run,z=f.top-(i+1)*f.rise;
    B(x,s+.031,bottom-.143,x+f.run+.004,n-.017,z-.037,riser);
    B(x-.017,s+.034,z-.04,x+f.run+.002,n-.026,z,tread);
    B(x-.027,s+.037,z-.053,x+.006,n-.025,z+.002,edge);
    for(let j=0;j<3;j++)B(x+.021+j*.017,s+.076,z-.002,x+.03+j*.017,n-.068,z+.004,grip);
  }
  for(const y of [s+.183,f.rail,n-.183])handrail(y,y===f.rail);
}

export function southFlight(){
  place(v(...servicePoint(0,0)),v(f.c,f.b),steps);
}
