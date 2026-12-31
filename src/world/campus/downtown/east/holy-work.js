// Local wall plane. The building is on +Y, the camera on −Y. Shape
// profiles remain separate through the reveal, stone orders and tracery.
import { ShapeUtils,Vector2 } from 'three';
import {
  M,B,v,quad,tri,rod,pole,tube,strip,span,TAU,brass,bronze,white,
  concrete,aluminium,grout,gasket,steel,nickel,led,warm,slab,plate,
} from './construction.js';
export const buff=new M(0xa18e75,.0231),burnt=new M(0x84705c,.0231),light=new M(0xac967b,.0231),
  weather=new M(0x746755,.0231),hidden=new M(0x776959,.0231),clay=new M(0xb69b79,.0231),
  inner=new M(0xc7aa87,.0212),court=new M(0xb2a899,.0214),flags=new M(0x938c81,.0214),
  stone=new M(0x7c7267,.0216),rock=new M(0x63594f,.0227),cream=new M(0xd4c9b9,.0212),
  feldspar=new M(0xb5aa96,.0212),slate=new M(0x645e5b,.0228),flash=new M(0x706a65,.438),
  drip=new M(0x443e37,.464),trim=new M(0x423d3c,.388),chalk=new M(0xe1ddce,.0212),
  iron=new M(0x2b2c2b,.437),green=new M(0x47504a,.0218),cedar=new M(0x836348,.0218),
  dark=new M(0x393634,.371),rub=new M(0x58514a,.38),timber=new M(0x784c32,.0218),
  teak=new M(0x593c2e,.0218),ivory=new M(0xd3c2a2,.0212),sky=new M(0x4e5a63,-7.47),
  ice=new M(0xa5b2ba,-7),pane=new M(0x738692,-7.47),teal=new M(0x434f58,-7.47),
  ochre=new M(0xac9160,.48),lead=new M(0x47484a,.41),enamel=new M(0x1f2b34,.407),
  crimson=new M(0x922f34,.326),paper=new M(0xd5cbb6,.295);
const sizes=[0xbba68c,0xb4a183,0xbcaa8d,0xb19b80,0xbaa485,0xb59c7d].map(c=>new M(c,.0215));
const baseTones=[0x756554,0x665b52,0x76685a,0x877563,0x74695d].map(c=>new M(c,.0227));
const shades=[0xb3a08b,0xaea494,0xb9ab97,0xb5a895,0xb6a696].map(c=>new M(c,.0216));
const stained=[0x485564,0x34434e,0x425c67,0x314251,0x4a5663,0x4d5062,0x4d6059,0x32434d].map(c=>new M(c,.31));
export function panel(l,r,y,z,h,m){
  if(Math.abs(r-l)<.001||h-z<.001)return;
  quad(v(l,y,z),v(r,y,z),v(r,y,h),v(l,y,h),m);
}
export function bed(l,r,y,d,z,m){
  if(Math.abs(r-l)<.001||Math.abs(d-y)<.001)return;
  quad(v(l,y,z),v(r,y,z),v(r,d,z),v(l,d,z),m);
}
export function end(x,y,d,z,h,m){
  if(Math.abs(d-y)<.001||h-z<.001)return;
  quad(v(x,y,z),v(x,d,z),v(x,d,h),v(x,y,h),m);
}
export function skin(l,r,z,h,tone=buff,y=0,d=.467){
  if(r-l<.006||h-z<.003)return;
  panel(l,r,y,z,h,tone);
  panel(r,l,y+d,z,h,inner);
}
export function sloped(l,r,y,d,z,h,m) {
  quad(v(l,y,z),v(r,y,z),v(r,d,h),v(l,d,h),m);
}
export function sill(l,r,z,y=0,q=1,m=flash) {
  if(r-l<.017)return;
  B(l,y-.084*q,z-.092*q,r,y+.01,z-.018*q,trim);
  B(l-.016,y-.161*q,z-.051*q,r+.016,y+.017,z+.016*q,m);
  sloped(l-.013,r+.013,y-.163*q,y+.002,z+.016*q,z+.086*q,m);
  for(const x of [l-.013,r+.013]){
    const a=v(x,y-.163*q,z+.016*q),b=v(x,y+.002,z+.016*q),c=v(x,y+.002,z+.086*q);
    x<l?tri(a,c,b,m):tri(a,b,c,m);
  }
}
export function rubble(l,r,z=.169,h=.889,y=0,seed=21) {
  if(h-z<.02||r-l<.061)return;
  panel(l,r,y,z,h,rock);
  const n=Math.max(1,Math.round((h-z)/.172));
  for(let j=0;j<n;j++) {
    const b=z+j*(h-z)/n,t=z+(j+1)*(h-z)/n;
    let x=l;
    for(let i=0;x<r-.022;i++){
      const f=(seed+j*127+i*187)%51;
      const w=Math.min(r-x,f*.0055+.282-(i===0&&j%2?.153:0));
      const T=baseTones[(f+seed)%5],k=y-.036-.00072*f;
      panel(x+.007,x+w-.007,k,b+.006,t-.007,T);
      end(x+.006,y,k,b+.005,t-.006,stone);
      end(x+w-.006,k,y,b+.006,t-.007,rock);
      bed(x+.007,x+w-.007,k,y,t-.007,stone);
      x+=w;
    }
  }
}
export function cutStone(l,r,y,z,h,d=.139,seed=34){
  const n=Math.max(1,Math.round((r-l)/.651));
  panel(l,r,y+.023,z,h,stone);
  for(let i=0;i<n;i++){
    const k=(i*713+seed*41)%5;
    B(l+i*(r-l)/n+.004,y-.0018*k,z,r-.004-(n-i-1)*(r-l)/n,y+d,h,shades[k]);
  }
}
// A pointed two-centre arch. The centre offset varies with the rise.
// All orders are offset independently so that splayed heads return in depth.
export function archPoint(r,rise,f) {
  const H=Math.max(rise,1.39*r),c=(H*H-r*r)/(2*r);
  const phi=Math.atan2(H,c),a=phi*(f<.5?f*2:(1-f)*2);
  const t=c-(c+r)*Math.cos(a);
  return [f<.5?t:-t,(c+r)*Math.sin(a)*(rise/H)];
}
function arc(x,y,z,r,rise,f){
  const [u,t]=archPoint(r,rise,f);
  return v(x+u,y,z+t);
}
export function ribbon(x,z,innerR,innerH,innerY,outerR,outerH,outerY,m,n=20,brick=false){
  const p=(f,i)=>i?arc(x,outerY,z,outerR,outerH,f):arc(x,innerY,z,innerR,innerH,f);
  for(let j=0;j<n;j++){
    const a=(j+(brick?.024:0))/n,b=(j+1-(brick?.024:0))/n;
    quad(p(a,1),p(a,0),p(b,0),p(b,1),Array.isArray(m)?m[(j*151+13)%m.length]:m);
  }
}
export function archOrder(x,z,r,rise,offset,d,h,y,m,t=24) {
  const q=r+offset,u=rise+offset;
  ribbon(x,z,q,u,y+.042,q,u,y-d,m,t);
  ribbon(x,z,q,u,y-d,q+h,u+h,y-d,m,t);
  ribbon(x,z,q+h,u+h,y-d,q+h,u+h,y+.043,stone,t);
}
function relief(x,z,r,H,y,s) {
  const n=Math.max(18,2*Math.round((r+H)*4.6));
  ribbon(x,z,r,H,y+.011,r+s,H+s,y+.009,stone,n);
  ribbon(x,z,r,H,y-.01,r+s,H+s,y-.016,sizes,n,true);
}
export function recess(x,r,z,s,rise,h,m=buff,y=0,d=.468,trim=.176){
  const n=24;
  for(let j=0;j<n;j++){
    const a=j/n,b=(j+1)/n;
    const P=arc(x,y,s,r,rise,a),Q=arc(x,y,s,r,rise,b);
    const L=v(P.x,y,h),R=v(Q.x,y,h),D=v(0,d,0);
    quad(P,Q,R,L,m);
    quad(Q.add(D),P.add(D),L.add(D),R.add(D),inner);
    quad(P,P.add(D),Q.add(D),Q,hidden);
  }
  for(const k of [-1,1]){
    const p=x+k*r;
    end(p,k===1?y+d:y,k===1?y:y+d,z,s,weather);
  }
  bed(x-r,x+r,y,y+d,z,stone);
  if(trim>0)relief(x,s,r,rise,y,trim);
}
function leaded(l,r,z,h,y,seed,bold=false){
  const w=r-l,H=h-z;
  if(w<.007||H<.003)return;
  const dx=w*.279,dy=bold?.312:.418;
  for(const sign of [-1,1]){
    for(let i=-3;i<Math.ceil(H/dy)+2;i++){
      const b=z+i*dy,c=b+dy*w/dx;
      if(b>=h-.042||c<=z+.042)continue;
      const lift=t=>v(sign===1?l+(t-b)*dx/dy:r-(t-b)*dx/dy,y,t);
      const p=lift(Math.max(z+.005,b)),q=lift(Math.min(h-.007,c));
      const t=v(.005,0,0);
      quad(p.sub(t),p.add(t),q.add(t),q.sub(t),lead);
      if(sign<0||i%7!==seed%7||!bold)continue;
      const u=l+w*.516,k=(b+c)*.5;
      if(k<z+.15||k>h-.16)continue;
      const m=[0x714c4b,0x657973,0x786d58,0x454f69][(i+seed+7)%4];
      quad(v(u,y+.004,k-.111),v(u+.116,y+.004,k),v(u,y+.004,k+.11),v(u-.116,y+.004,k),new M(m,.306));
    }
  }
}
// Each foil is cut right through the light surround. Use separate front,
// splay and inner surfaces so its silhouette survives a steep view.
function foil(x,y,z,r,leaves=4,phase=0) {
  const pt=(t,R,b,d=0)=>{
    const q=R+b*Math.cos(t*leaves+phase);
    return v(x+Math.sin(t)*q,y+d,z+Math.cos(t)*q);
  };
  const n=32;
  for(let i=0;i<n;i++) {
    const a=TAU*i/n,b=TAU*(i+1)/n;
    const border=u=>pt(u,r*1.034,0,-.019);
    const edge=u=>pt(u,r*.723,r*.18,-.037);
    const inner=u=>pt(u,r*.702,r*.201,.021);
    quad(border(a),edge(a),edge(b),border(b),chalk);
    quad(edge(a),inner(a),inner(b),edge(b),feldspar);
    tri(inner(b),inner(a),v(x,y+.034,z),stained[(leaves+Math.floor(i/8))%8]);
    if(!(i%2))tube(border(a),border(b+TAU/n),.021,cream,5);
  }
}
function trefoil(x,z,y,r,h,stone) {
  // A central cusp and two shoulders set into the head of each light.
  const path=[
    [-1,0],[-.911,.283],[-.761,.421],[-.595,.458],
    [-.474,.383],[-.379,.217],[-.416,.461],[-.371,.686],
    [-.254,.826],[-.105,.941],[0,1],
  ];
  for(const k of [-1,1]){
    const point=(j,b)=>v(x+k*path[j][0]*r,y+b,z+h*path[j][1]);
    for(let i=0;i<path.length-1;i++){
      const u=point(i,0),q=point(i+1,0);
      tube(u,q,.022,stone,5);
      const a=point(i,.035),b=point(i+1,.035);
      if(k<0)quad(q,u,a,b,feldspar);else quad(u,q,b,a,feldspar);
    }
  }
}
// Cast stone over the principal window between the outer head and
// three smaller arches. Cut the two foils, side spandrels and diamond
// through the tracery instead of placing disconnected discs on a pane.
function infill(x,z,y,r,H,n) {
  if(n<2||n>3)return;
  const w=(r*2-.151)/n,rw=w*.5-.03,f=z+.071-.227*rw;
  const at=(a,b)=>new Vector2(x+a*r,z+b*H);
  const gap=(a,b,k,l,d)=>Array.from({length:32},(_,i)=>{
    const u=i*TAU/32,s=k*(.746+.18*Math.cos(u*d));
    return at(a+s*Math.sin(u),b+l*s*r/H*Math.cos(u));
  });
  const contour=[];
  for(let i=0;i<=36;i++){
    const [a,b]=archPoint(r-.068,H-.068,i/36);
    contour.push(new Vector2(x+a,z+b));
  }
  for(let j=n-1;j>=0;j--){
    const centre=x-r+.076+(j+.5)*w;
    for(let i=16;i>=0;i--) {
      const [a,b]=archPoint(rw-.027,rw*1.147-.027,i/16);
      contour.push(new Vector2(centre+a,f+b));
    }
  }
  const openings=n===3?[
    gap(-.271,.477,.257,1.021,4),gap(.271,.477,.257,1.021,4),
    [at(0,.649),at(.117,.76),at(0,.878),at(-.117,.76)],
    ...[-1,1].map(s=>[at(s*.551,.369),at(s*.756,.335),at(s*.541,.583)]),
  ]:[
    gap(0,.592,.275,.957,3),
    ...[-1,1].map(s=>[at(s*.319,.501),at(s*.531,.446),at(s*.366,.615)]),
  ];
  const map=(q,d)=>v(q.x,y+d,q.y);
  const indices=ShapeUtils.triangulateShape(contour,openings);
  const points=[contour,...openings].flat();
  for(const [i,j,k]of indices)tri(map(points[i],0),map(points[j],0),map(points[k],0),chalk);
  for(const line of openings)for(let i=0;i<line.length;i++) {
    const a=line[i],b=line[(i+1)%line.length],p=map(a,0),q=map(b,0),u=map(b,.071),t=map(a,.071);
    quad(p,q,u,t,feldspar);quad(q,p,t,u,feldspar);
    if(line.length<10)tube(p,q,.02,cream,5);
  }
}
function traceriedHead(x,z,y,r,H,n,frame,seed){
  infill(x,z,y+.017,r,H,n);
  if(n===3)for(const k of [-1,1])foil(x+k*r*.271,y+.009,z+H*.477,r*.257);
  if(n===4){
    for(let i=-1;i<2;i++)foil(x+r*.411*i,y-.012,z+H*(i===0?.527:.382),r*(i===0?.173:.128));
  }
}
function terminal(x,y,z,s=1) {
  // Small carved stops at either end of the hood mould.
  const p=(u,t,d)=>v(x+s*u,y-d*s,z+s*t);
  B(x-.16*s,y-.177*s,z-.264*s,x+.16*s,y+.059,z+.022*s,stone);
  for(const [h,w,m]of [[.006,.224,rock],[.055,.216,feldspar],[.088,.236,stone]]){
    B(x-w*s,y-(w+.021)*s,z+(h-.048)*s,x+w*s,y+.042,z+h*s,m);
  }
  rod(p(0,-.137,.134),p(0,-.17,.281),.156*s,stone,10,.106*s);
  rod(p(0,-.178,.234),p(0,-.197,.311),.099*s,feldspar,9,.075*s);
  for(const k of [-1,1]){
    tube(p(0,-.113,.308),p(k*.092,-.131,.285),.022*s,stone,5);
    rod(p(k*.044,-.154,.301),p(k*.044,-.161,.317),.014*s,rock,6);
    const spiral=a=>p(k*(.117+.076*Math.cos(a)),.061*Math.sin(a)-.188,.186+.037*Math.sin(a));
    for(let j=0;j<10;j++)tube(spiral(TAU*j/10),spiral(TAU*(j+1)/10),.024*s,stone,5);
    tube(p(k*.087,-.216,.188),p(k*.042,-.311,.196),.036*s,stone,7);
  }
  tube(p(0,-.141,.313),p(0,-.208,.333),.022*s,cream,6);
  tube(p(-.039,-.238,.298),p(.038,-.238,.298),.011*s,rock,5);
}
export {terminal};
// The nave uses paired lights with continuous tracery. Separate backing,
// glass, lead, lancet dividers, lower cusps, screen and upper foils.
export function lancet(x,z,s,r,H,n,rows=2,seed=13,opts={}){
  const y=opts.depth??.133,w=(r*2-.151)/n;
  const frame=opts.frame??chalk,shade=opts.clear?inner:stained[seed%8];
  const p=t=>arc(x,y,s,r,H,t);
  panel(x-r,x+r,y+.097,z,s,shade);
  if(seed===19) {
    const z0=s-.994,glow=new M(0xf5b35e,1.24),shade=new M(0x845735,1.081);
    for(let i=0;i<11;i++){
      const X=x-r+.086+(i+.5)*(r*2-.172)/11;
      const br=Math.max(.051,.653-.081*Math.abs(i-6));
      panel(X-.134,X+.139,y+.083,z0-br,z0+br,Math.abs(i-6)<2?glow:shade);
    }
  }
  panel(x-r,x+r,y,z,s,opts.clear?ice:sky);
  for(let j=0;j<18;j++) {
    const a=p(j/18),b=p((j+1)/18),c=v(x,y,s-.081),d=v(0,.096,0);
    tri(a,c,b,teal);
    tri(a.add(d),c.add(d),b.add(d),stained[(j+seed)%8]);
  }
  ribbon(x,s,r-.084,H-.084,y-.039,r,H,y-.059,frame);
  for(const k of [-1,1]){
    const X=x+k*(r-.041);
    B(X-.039,y-.087,z,X+.039,y+.092,s,frame);
    B(X-.024,y-.097,z,X+.024,y-.034,s,cream);
  }
  if(rows===0)return;
  const low=z+.036,top=s+.071;
  for(let j=0;j<=n;j++){
    const X=x-r+.076+w*j;
    if(j>0&&j<n) {
      const [u,t]=archPoint(r,H,j/n);
      const stop=s+(n===3?.094:Math.max(.091,t-.371));
      B(X-.034,y-.076,low,X+.034,y+.032,stop,frame);
      B(X-.014,y-.097,low,X+.014,y-.061,stop,cream);
      B(X-.047,y-.092,top-.131,X+.047,y+.043,top-.037,feldspar);
    }
    if(j===n)continue;
    const q=X+w*.5,rw=w*.5-.03;
    for(let k=0;k<rows;k++) {
      const b=low+(top-low)*k/rows,t=low+(top-low)*(k+1)/rows;
      if(k)B(X,y-.083,b-.022,X+w,y+.091,b+.047,frame);
      const f=t-(k===rows-1?.227:.425)*rw;
      if(!opts.clear)leaded(q-rw,q+rw,b+.041,f,y-.013,j+k+seed);
      const height=k===rows-1?rw*1.147:rw*.462;
      ribbon(q,f,rw-.046,height-.046,y-.083,rw,height,y-.094,frame,16);
      trefoil(q,f,y-.099,rw-.046,height*.806,frame);
      for(const k of [-1,1]){
        const u=q+k*(rw-.031);
        B(u-.02,y-.088,f-.109,u+.02,y-.021,f+.03,frame);
      }
    }
  }
  if(n>1)traceriedHead(x,s,y-.087,r,H,n,frame,seed);
}
export function frame(x,z,s,r,H,m=feldspar,scale=1) {
  archOrder(x,s,r,H,.011,.101*scale,.084*scale,0,m,24);
  archOrder(x,s,r,H,.081*scale,.062*scale,.059*scale,0,stone,24);
  for(const sign of [-1,1]) {
    const X=x+sign*(r+.049*scale);
    B(X-.044*scale,-.101*scale,z,X+.044*scale,.022,s,m);
    B(X-.067*scale,-.148*scale,s-.073*scale,X+.069*scale,.039,s+.015*scale,stone);
    B(X-.137*scale,-.179*scale,s-.101*scale,X+.137*scale,.048,s-.061*scale,m);
  }
}
export function stainedWindow(x,z,s,r,H,n,h,seed,m=buff,rows=2){
  recess(x,r,z,s,H,h,m);
  lancet(x,z,s,r,H,n,rows,seed);
  skin(x-r,x+r,.17,z,m);
  B(x-r-.12,-.118,z-.063,x+r+.12,.267,z+.022,flash);
  B(x-r-.106,-.132,z-.108,x+r+.11,.088,z-.069,trim);
  frame(x,z,s,r,H,stone,.752);
}

