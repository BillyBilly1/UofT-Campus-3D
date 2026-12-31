// 2023 plane intersections, 10 Trinity Square. The main north–south
// ridge passes to the west of both brick stacks. Its west-facing pitch
// contains two dormers. The lower transverse ridge carries a third stack.
import {
  M,B,v,quad,tri,group,span,slab,strip,tube,rod,
} from './construction.js';
import {
  sash,panel,bed,end,slate,soot,char,brick,cream,overcast,darken,
  lead,drip,putty,wood,sky,shadow,dressed,
} from './house-craft.js';
import { W0,W1,W2,T0,T1,T2 } from './heritage-plan.js';
export const leftRidge=2.524,top=13.179,edge=8.312,crossTop=11.951,across=4.604;
const seam=new M(0x616462,.43),soffit=new M(0x4a433c,.0218),
  dark=new M(0x424448,.0228),metal=new M(0x475259,.454);
const left=-.426,right=W0+.026,bottom=-.257,north=T2+.079,
  south0=T0-.206,north0=T1+.123,rake=(top-edge)/(right-leftRidge);
function slope(a,b,c,d,m=slate,thickness=.115) {
  const s=b.sub(a).cross(c.sub(a)).z>0;
  const t=v(0,0,thickness);
  if(s){quad(a,b,c,d,m);quad(d.sub(t),c.sub(t),b.sub(t),a.sub(t),soffit)}
  else {quad(d,c,b,a,m);quad(a.sub(t),b.sub(t),c.sub(t),d.sub(t),soffit)}
}
function rakeBoard(a,b,w=.107) {
  const t=v(0,0,w);
  quad(a,b,b.sub(t),a.sub(t),lead);
  quad(b,a,a.sub(t),b.sub(t),lead);
  tube(a,b,.032,seam,6);
}
const roof=t=>crossTop-(crossTop-edge)*Math.abs(t-across)/(t>across?north0-across:across-south0);
const p=(x,t)=>v(x,t,top-rake*(x-leftRidge));
function cross(){
  const r=W2+.108;
  const line=t=>v(leftRidge+(top-roof(t))/rake,t,roof(t));
  const e=t=>v(r,t,roof(t));
  let P=line(south0);
  for(const t of [across,north0]) {
    const Q=line(t);
    slope(v(leftRidge,P.y,top),P,Q,v(leftRidge,Q.y,top));
    slope(P,e(P.y),e(t),Q);
    tube(P,Q,.056,seam,7);
    rakeBoard(e(t),e(P.y),.16);
    for(let j=1;j<=3;j++){
      const u=P.y+(Q.y-P.y)*.25*j;
      const a=line(u),b=e(u);
      tube(a,b,.009,metal,4);
    }
    P=Q;
  }
  tube(line(across),e(across),.068,lead,7);
  for(const t of [south0,north0]) {
    rakeBoard(line(t),e(t));
    const u=t===south0?bottom:north;
    slope(p(leftRidge,t),p(right,t),p(right,u),p(leftRidge,u));
    tube(p(right,t),p(right,u),.048,lead,6);
  }
  // Rear flat return. In the survey this is recessed one chimney bay
  // beyond the north side of the transverse arm.
  B(right-.013,north0-.041,edge-.128,W1+.082,T2+.104,edge+.055,dark);
  for(let j=0;j<6;j++)B(right+.123+j*.411,north0-.048,edge+.047,right+.144+j*.411,T2+.101,edge+.081,lead);
  B(right,north-.054,edge-.057,W1+.089,north+.042,edge+.111,metal);
  B(W1-.029,north0-.126,edge-.018,W1+.081,T2+.106,edge+.139,metal);
}
function dormer(w,peak,rise,run,shade) {
  const S=peak-rise,l=0,r=w,x=w/2,z=9.237;
  panel(l,r,.071,z-.568,z,soot);
  sash([.118,z,w-.118,S-.09],{cols:2,rows:1,depth:1.099,blind:shade,frame:wood,glassTint:sky});
  B(-.041,-.13,z-.152,w+.041,.145,z+.01,lead);
  for(const a of [l+.043,r-.043])B(a-.079,-.026,z-.043,a+.079,.061,S,putty);
  B(0,-.037,S-.104,w,.059,S,wood);
  tri(v(0,.022,S),v(w,.022,S),v(x,.022,peak),char);
  const apex=v(x,-.142,peak+.047);
  for(const u of [l,r]) {
    const a=v(u,0,z-.473),b=v(u,0,S),c=v(u,run,S);
    if(u===0)tri(a,b,c,lead);else tri(a,c,b,lead);
    const e=v(u+(u===0?-.086:.086),-.146,S-.017);
    const t=v(0,run+.229,.04);
    slope(apex,e,e.add(t),apex.add(t),dark,.091);
    rakeBoard(apex,e,.11);
    tube(e,e.add(t),.049,seam,6);
  }
  tube(apex,v(x,run+.064,peak+.042),.046,lead,6);
}
function west(){
  const a=(x,t)=>v(x,t,edge+(top-edge)*(x-left)/(leftRidge-left));
  const gaps=[[1.814,3.268,11.76],[7.95,9.402,11.65]];
  const Z=.014,U=1.211;
  const panel=(l,r,b,t)=>slope(a(l,b),a(r,b),a(r,t),a(l,t),dark);
  panel(left,Z,bottom,north);
  panel(U,leftRidge,bottom,north);
  let b=bottom;
  for(const [y,z,H]of gaps){
    panel(Z,U,b,y);
    span([-.092,z],[-.092,y],w=>dormer(w,H,.617,1.856,.217+(b<0?0:.29)));
    b=z;
  }
  panel(Z,U,b,north);
  rakeBoard(a(left,bottom),a(left,north),.159);
  tube(a(left,bottom),a(left,north),.063,lead,7);
  for(const y of [bottom,north]){
    rakeBoard(a(left,y),a(leftRidge,y),.192);
    rakeBoard(p(leftRidge,y),p(right,y),.192);
  }
  tube(p(leftRidge,bottom),p(leftRidge,north),.084,lead,8);
}
function verge() {
  const peak=v(leftRidge,bottom-.047,top-.178);
  for(const x of [left,right]){
    const low=v(x,bottom-.047,edge-.173),axis=low.sub(peak),n=axis.len();
    const t=axis.unit(),o=v(-t.z*(x>0?1:-1),0,t.x*(x>0?1:-1));
    const q=(u,d,b=0)=>peak.add(t.scale(n*u)).sub(o.scale(d)).add(v(0,b,0));
    tube(peak,low,.054,wood,7);
    tube(q(0,.087),q(1,.087),.041,trimEdge,7);
    for(let j=0;j<19;j++){
      const c=j+.5;
      for(let k=0;k<8;k++) {
        const arc=a=>q((c+.439*Math.cos(Math.PI*a/8))/19,.091+.109*Math.sin(Math.PI*a/8));
        tube(arc(k),arc(k+1),.019,trimEdge,5);
      }
      const f=q(c/19,.214);
      rod(f,f.add(v(0,-.049,0)),.026,wood,7);
    }
    const u=q(.975,.096);
    rod(u.add(v(0,0,-.268)),u.add(v(0,0,.087)),.041,trimEdge,7,.069);
  }
  rod(peak.add(v(0,0,-.477)),peak.add(v(0,0,.581)),.051,trimEdge,8);
  rod(peak.add(v(0,0,.47)),peak.add(v(0,0,.656)),.094,wood,8,.018);
}
const trimEdge=new M(0x6a5d4e,.0218);
function stack(x,y,h,w,d,b) {
  const a=(dx=0,dy=dx)=>[[x-w-dx,y-d-dy],[x+w+dx,y-d-dy],[x+w+dx,y+d+dy],[x-w-dx,y+d+dy]];
  slab(a(),b,h-.468,soot,char);
  for(const [Z,offset,T,m]of [[-.472,.042,-.372,brick],[-.372,.014,-.27,char],
    [-.271,.067,-.193,brick],[-.194,.09,-.068,soot]])slab(a(offset),h+Z,h+T,m,m,null);
  const chimneys=[];
  const n=d>.68?4:3;
  for(let j=0;j<n;j++){
    const u=y+(2*(j+.5)/n-1)*d,r=d/n-.057;
    chimneys.push([[x-w+.054,u-r],[x+w-.056,u-r],[x+w-.056,u+r],[x-w+.054,u+r]]);
  }
  slab(a(.119),h-.073,h,dressed,lead,trimEdge,chimneys);
  for(const p of chimneys)slab(p,h-.099,h-.053,shadow,soot,null);
  strip(a(.085),.021,-.033,b+.947,b+1.133,metal,lead,null,true);
}
export function rectoryRoof(){
  group('10 Trinity Square • slate valleys, west dormers, bargeboard and flues');
  west();
  cross();
  verge();
  stack(5.028,3.122,14.327,.334,.871,9.996);
  stack(5.116,9.429,14.284,.31,.729,8.164);
  stack(12.839,4.903,14.773,.269,.883,10.412);
}
