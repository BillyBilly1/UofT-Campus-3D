import {
  M, v, group, B, bay, quad, tri, strip, beam, near, between, slab, curtain, inset, course, span,
  pole, plate, rod, tube, aluminium, steel, brass, white, bronze, concrete, soffit, sand,
  porcelain, led, warm, nickel, gasket, teak, bitumen, vision, pane, guard, grout,
} from './construction.js';
import { plaza, northStairs, northBallast, northLanding, northBalcony, northRail, northRise, hagermanRails, galleryPiers, terrace, bridgeLevel } from './civic-plan.js';

const whiteStone=new M(0xd4cfc3,.0214), stepStone=new M(0xb7b0a1,.0214),
  deck=new M(0x9f998c,.0214), seal=new M(0x615e58,.0214), caution=new M(0xc99938,.26);
function rake(a,b,m) {
  const w=.034;
  tube(a,b,w,m,7);
}
export function flight([a,b,width,count,z,Z],metal=false,rails=true,cut=false) {
  const {n,p,box,bed,jamb,front}=bay(a,b);
  const run=n/count,rise=(Z-z)/count,h=width*.5;
  const tread=metal?nickel:stepStone;
  // A sloped soffit lets the public route pass under only the high end.
  strip([a,b],h,-h,[z-.412,Z-.412],[z,Z],deck,grout,soffit);
  for(let k=0;k<count;k++) {
    const l=run*k,r=run*(k+1),u=z+k*rise,t=u+rise;
    jamb(l,h,-h,u,t,metal?steel:concrete);
    bed(l,r,-h,h,t,tread);
    for(const d of [-1,1]) {
      const A=p(l,d*h,u),B=p(r,d*h,t),C=p(l,d*h,t);
      if(d===1)tri(A,C,B,stepStone);else tri(A,B,C,stepStone);
    }
    bed(l,l+.051,-h+.02,h-.02,t+.003,k===0||k===count-1?caution:seal);
    if(metal)for(let j=1;j<=4;j++){
      const u=l+j*run/5;
      bed(u,u+.014,-h+.025,h-.025,t+.003,gasket);
    }
  }
  if(!rails)return;
  for(const s of [-1,1]){
    const y=s*(h-.091);
    const at=(x,k)=>p(x,y,z+(Z-z)*x/n+k);
    const num=Math.ceil(n/1.48);
    for(let j=0;j<=num;j++){
      const x=n*j/num;
      tube(at(x,-.066),at(x,1.075),.034,steel,6);
    }
    for(const u of [.46,.897,1.08])rake(at(0,u),at(n,u),u>.89?aluminium:steel);
    if(!metal){
      const outer=s*(h+.025),inner=s*(h-.107);
      strip([a,b],Math.max(outer,inner),Math.min(outer,inner),[z-.411,Z-.411],[z+.241,Z+.241],concrete);
    }
    if(cut){
      const u=s*(h+.071),d=s*(h+.161);
      box(0,Math.min(u,d),z-.14,n,Math.max(u,d),Z+.212,grout);
      for(let j=0;j<=num;j++) {
        const x=n*j/num;
        tube(p(x,u,Z+.16),p(x,u,Z+1.12),.033,nickel,6);
      }
      for(const h of [.444,.724,1.117])tube(p(0,u,Z+h),p(n,u,Z+h),.032,nickel,7);
    }
  }
}
export function guardWall(a,b,z,side=1,h=1.046) {
  const {n,box,p,front}=bay(a,b), o=side*.14;
  box(0,-.11,z-.16,n,.11,z+h-.052,concrete);
  box(0,-.123,z+h-.058,n,.123,z+h,whiteStone);
  const count=Math.max(1,Math.ceil(n/2.36));
  for(let i=1;i<count;i++){
    const x=n*i/count;
    front(x-.011,x+.011,-.114,z,z+h-.058,grout);
    front(x+.011,x-.011,.114,z,z+h-.058,grout);
  }
  rake(p(0,o,z+.841),p(n,o,z+.841),nickel);
}
export function openRail(a,b,z) {
  const {n,p}=bay(a,b),count=Math.max(1,Math.ceil(n/1.57));
  for(let i=0;i<=count;i++) {
    const x=n*i/count;
    tube(p(x,0,z),p(x,0,z+1.082),.032,steel,6);
    if(i<count)for(let j=1;j<9;j++){
      const t=(i+j/9)*n/count;
      tube(p(t,0,z+.171),p(t,0,z+1.018),.012,nickel,4);
    }
  }
  for(const q of [.17,1.019,1.096])tube(p(0,0,z+q),p(n,0,z+q),.029,nickel,7);
}
function elevated(a,b,width,z) {
  const {n,p,box,bed}=bay(a,b),h=width*.5;
  box(0,-h,z-.604,n,h,z,deck);
  box(0,-h-.016,z-.635,n,h+.016,z-.561,seal);
  for(let i=1;i<n-1;i+=2.32){
    bed(i,i+.019,-h,h,z+.004,grout);
  }
  for(let i=4;i<n-1;i+=9.14) {
    const point=p(i,0,plaza);
    pole(point.x,point.y,plaza,z-.54,.298,concrete,18);
    pole(point.x,point.y,z-.94,z-.63,.482,whiteStone,18);
    box(i-.227,-h+.127,z-.894,i+.227,h-.127,z-.622,grout);
  }
}
function galleryEnd() {
  const south=northBallast[0];
  const [a,b,c,d]=south;
  const body=(p,z=0)=>v(...p,northRise(p[1])+z);
  // Follow the surveyed splay all the way to the existing roof cut.
  quad(body(a),body(b),body(c),body(d),deck);
  quad(body(d,-.581),body(c,-.581),body(b,-.581),body(a,-.581),soffit);
  for(let i=0;i<4;i++){
    const p=south[i],q=south[(i+1)%4];
    quad(body(p,-.581),body(q,-.581),body(q),body(p),concrete);
  }
  for(let i=1;i<7;i++) {
    const l=between(a,d,i/7),r=between(b,c,i/7);
    const L=between(a,d,i/7+.001),R=between(b,c,i/7+.001);
    quad(body(l,.003),body(r,.003),body(R,.003),body(L,.003),grout);
  }
  for(const seg of hagermanRails.slice(0,2)){
    const h=seg.map(p=>northRise(p[1]));
    strip(seg,.104,-.104,h.map(z=>z-.136),h.map(z=>z+.993),concrete);
    strip(seg,.117,-.117,h.map(z=>z+.992),h.map(z=>z+1.053),whiteStone);
    const face=inset(seg,-.141);
    tube(body(face[0],.811),body(face[1],.811),.026,nickel,7);
    for(let j=1;j<6;j++){
      const f=between(...face,j/6),g=between(...seg,j/6);
      tube(body(f,.811),body(g,.811),.018,steel,6);
    }
  }
}
export function northLinks() {
  group('100 Queen West • Hagerman steps and Chestnut Residence bridge');
  northStairs.forEach((s,i)=>flight(s,i===0));
  northBallast.forEach((p,i)=>{
    if(i===0)return;
    const z=northLanding[i];
    slab(p,z-.58,i===2?z+.006:z,deck,concrete,soffit);
  });
  galleryEnd();
  for(const [a,b] of hagermanRails.slice(2))guardWall(a,b,bridgeLevel);
  const west=northBallast[2];
  guardWall(west[0],west[1],terrace);
  guardWall(west[0],west[3],terrace);
  // No balustrade against the residence itself. This pavement follows
  // each measured wall recess and broadens beside the old pool wing.
  slab(northBalcony,bridgeLevel-.58,bridgeLevel,deck,concrete,soffit);
  const line=inset(northRail,.107),p=inset(northRail,.246);
  strip(line,.091,-.093,bridgeLevel-.08,bridgeLevel+.977,concrete);
  strip(line,.103,-.103,bridgeLevel+.976,bridgeLevel+1.041,porcelain,grout,null);
  const length=p.length;
  for(let i=1;i<length;i++){
    const a=p[i-1],b=p[i],count=Math.max(1,Math.round(near(a,b)/2.472));
    const support=(point,h)=>v(...point,bridgeLevel+h);
    tube(support(a,.862),support(b,.862),.026,nickel,8);
    for(let j=0;j<count;j++){
      const t=(j+.5)/count,r=between(a,b,t),s=between(line[i-1],line[i],t);
      tube(support(r,.862),support(s,.862),.015,nickel,6);
    }
  }
  for(const [i,[x,y]] of galleryPiers.entries()) {
    const r=i<2?.317:.244;
    pole(x,y,.155,bridgeLevel-.557,r,concrete,17);
    pole(x,y,bridgeLevel-.808,bridgeLevel-.546,r+.119,grout,17);
    pole(x,y,bridgeLevel-.936,bridgeLevel-.769,r+.037,concrete,17);
  }
}
