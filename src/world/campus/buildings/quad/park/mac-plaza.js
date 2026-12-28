// The old continuous flight and hedge planters were removed when
// landscaping was renewed. The three groups of stairs share a south ramp.
import { block } from '../../../../../engine/geometry/context.js';
import { macdonaldFlight as p,landing,flightLength } from '../../../../../simulation/campus/civic-stairs.js';
import { M,v,Z,rod,quad,metal,aluminium,group } from '../../park-east/common.js';
import { lobbyFace as f,lobby900 } from './mac-lobby.js';
import { forecourtWalls } from './mac-terrace.js';
import { sculpture,directory } from './mac-wayfinding.js';
import { steel,wallRails,rampRails } from './mac-rails.js';

const stone=new M(0xb7b2a8,.0216), flamed=new M(0xcac7bd,.0214),joint=new M(0x79746c,.0216),
  black=new M(0x5b5550,.0216),dark=new M(0x736e67,.0216),pale=new M(0xc0bcb0,.0216),
  stripe=new M(0xbb181c,.39), off=new M(0xc3bdb3,.0214);
const r=p.width/2,h=landing(p);

function paved(a,b,d,e,z,m=stone,n=9){
  f.ledge(a,b,.089,z,d,e,m);
  for(let j=1;j<n;j++){
    const u=a+(b-a)*j/n;
    f.ledge(u-.007,u+.006,z-.012,z+.003,d+.009,e-.018,joint);
  }
  const N=Math.round((e-d)/1.458);
  for(let i=1;i<N;i++){
    const q=d+(e-d)*i/N;
    f.ledge(a+.01,b-.01,z-.021,z+.004,q-.006,q+.008,joint);
  }
}
function steps(){
  const d=p.tread;
  let last=-.059;
  p.runs.forEach(({start},i)=>{
    const z=h-i*p.rise*3;
    paved(-r,r,last,start,z,i===0?stone:flamed);
    f.ledge(-r,r,z-.061,z-.052,start-.284,start+.006,joint);
    for(let j=0;j<2;j++){
      const y=start+j*d,top=z-(j+1)*p.rise;
      f.ledge(-r,r,.111,top,y,y+d,pale);
      f.ledge(-r,r,top-.042,top+.003,y+d-.064,y+d+.012,flamed);
      for(let k=-4;k<=4;k++){
        const u=k*p.width/9;
        f.ledge(u-.006,u+.006,top-.038,top+.005,y,y+d,joint);
      }
    }
    last=start+2*d;
  });
  paved(-r,r,last,17.438,p.base);
  wallRails();
}
function ramp(){
  const {start,end,left,right}=p.ramp;
  const pt=(x,d,k)=>f.at(x,h-(h-p.base)*(d-start)/(end-start)+k,d);
  const slope=(a,b,k,m)=>quad(pt(a,start,k),pt(b,start,k),pt(b,end,k),pt(a,end,k),m);
  slope(left,right,0,off);
  slope(r,left,.093,dark);
  slope(right,right+.196,.104,stone);
  for(let j=1;j<15;j++){
    const d=start+j*(end-start)/15;
    quad(pt(left,d-.008,.005),pt(right,d-.008,.005),pt(right,d+.007,.005),pt(left,d+.007,.005),joint);
  }
  for(const [x,s,m,u] of [[r,1,black,.094],[left,-1,dark,.093],[right,1,pale,.105],[right+.196,-1,stone,.104]]){
    const a=s>0?start:end,b=s>0?end:start;
    quad(f.at(x,.114,a),f.at(x,.114,b),pt(x,b,u),pt(x,a,u),m);
    for(let k=0;k<=13;k++){
      const d=start+(end-start)*k/13;
      quad(f.at(x,.121,d),f.at(x+.006*s,.121,d+.016),pt(x+.006*s,d+.016,u),pt(x,d,u),joint);
    }
  }
  for(const [x,u] of [[r,left],[right,right+.196]]){
    quad(f.at(x,.121,end),f.at(u,.121,end),pt(u,end,.094),pt(x,end,.094),stone);
  }
  paved(r,right,-.01,start,h,stone,3);
  f.ledge(right,right+.211,.131,h+.112,-.032,start,stone);
  rampRails();
}
function sculptureWall(){
  const x=-r-.491;
  f.ledge(x-.498,x+.492,.133,h+.032,-.048,6.421,dark);
  f.ledge(x-.503,x+.507,h+.016,h+.126,-.063,6.428,dark);
  for(let j=1;j<=4;j++){
    const d=j*1.437;
    f.ledge(x+.484,x+.502,.197,h+.124,d-.01,d+.007,joint);
  }
  sculpture(x,5.123,h+.128);
  const a=f.at(x,0,.091),b=f.at(x,0,6.427);
  block(a.x-.216,a.y-.412,b.x+.091,b.y+.417);
}

function approach(){
  paved(-8.615,r,17.427,38.473,p.base,flamed,10);
  paved(-11.287,-8.615,1.596,23.718,p.base,stone,2);
  paved(-18.026,-8.615,23.718,38.477,p.base,flamed,6);
  paved(r,10.568,24.383,38.464,p.base,stone,2);
  for(const d of [18.832,28.168]){
    const a=d===18.832?-6.531:-8.193,b=d===18.832?6.511:8.026;
    f.ledge(a,b,.157,p.base+.007,d-.061,d+.061,metal);
    for(let j=0;j<8;j++) {
      const v=d-.056+j*.015;
      f.ledge(a,b,p.base+.005,p.base+.01,v,v+.007,aluminium);
    }
  }
  // Low removable bollards along the lower terrace.
  for(const x of [-6.413,-4.809,-3.193,-1.591,.007,1.614,3.219,4.817,6.419]){
    const d=23.06,q=f.at(x,p.base,d);
    rod(q,q.add(Z.scale(.973)),.094,steel,12);
    rod(q.add(Z.scale(.904)),q.add(Z.scale(.966)),.097,stripe,12);
    rod(q.add(Z.scale(.969)),q.add(Z.scale(.996)),.098,aluminium,12,.087);
    rod(q,q.add(Z.scale(.022)),.139,metal,10);
    block(q.x-.109,q.y-.102,q.x+.112,q.y+.105);
  }
  forecourtWalls();
  directory();
}
export function bayPlaza(){
  group('贝街九百号门厅与台阶 · 900 Bay entrance and forecourt');
  lobby900();
  steps();
  ramp();
  sculptureWall();
  approach();
}
