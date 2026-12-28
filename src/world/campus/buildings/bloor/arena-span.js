// The four roof planes stop at two short, raised gables. Pitch from the
// 2023 point cloud, cuts and re-sheeted areas from 2015/24/25 orthophotos.
// North is +Y, height datum at the walkway under the west stand.
import { M, B, v, Z, pair, quad, tri, rod } from './detail.js';
import { iron, galv, porcelain, painted, black } from './arena-brick.js';
import { fit } from '../quad/core/fittings.js';
import { boxSection } from '../quad/core/sport.js';

const x0=710.196,x1=755.782,y0=456.13,y1=536.403,cx=(x0+x1)/2,
  width=(x1-x0)/2, shoulder=15.226,eave=9.051, pitch=.4488,cutS=11.413,cutN=11.336;
const level=d=>eave+pitch*d;
const cover=new M(0x8b8380,.343), fold=new M(0x6f6b6a,.422), zinc=new M(0xa09e9c,.413),
  recoat=new M(0xaba9a5,.381),brown=new M(0x665855,.34), edge=new M(0xb6b0a9,.463),
  bronze=new M(0x4b3f3b,.32),  array=new M(0x203047,.53),
  silicon=new M(0x2c3a56,.48), seam=new M(0x5c6580,.44), sun=new M(0x253849,.424),
  flat=new M(0xcac5bf,.362);
function upper(a,b,c,d,m){
  const ccw=b.sub(a).cross(d.sub(a)).z>0;
  if(c.sub(b).len()<.0001)tri(a,ccw?b:d,ccw?d:b,m);
  else if(d.sub(c).len()<.0001)tri(a,ccw?b:c,ccw?c:b,m);
  else if(ccw)quad(a,b,c,d,m);
  else quad(b,a,d,c,m);
}
// A steel standing seam with a rolled top and a shadow on the down side.
function crimp(a,b,across,cap=fold) {
  const h=Z.scale(.0345),w=across.scale(.0155);
  quad(a.sub(w),b.sub(w),b.add(h),a.add(h),cap);
  quad(a.add(h),b.add(h),b.add(w),a.add(w),cap);
}
function side(s){
  const x=d=>s<0?x0+d:x1-d;
  const pt=(d,y)=>v(x(d),y,level(d));
  const south=d=>y0+d,north=d=>y1-d;
  // The seams perpendicular to the ridge run through the two zones of
  // new galvanized sheet. The change of finish follows the patch edges.
  for(const [l,r,lower,upperEdge] of [
    [0,6.429,south,north],[6.429,9.434,south,north],[9.434,shoulder,south,north],
    [shoulder,19.776,()=>y0+cutS,()=>y1-cutN],[19.776,width,()=>y0+cutS,()=>y1-cutN]]){
    const a=(l+r)/2;
    const patch=s<0?(a>19.77?525.1:a>6.43?508.423:0):(a>19.77?524.93:a>9.435?490.735:a>6.43?497.182:0);
    const spans=!patch||patch>524?[[lower,upperEdge,patch?recoat:cover]]:
      [[lower,()=>patch,recoat],[()=>patch,upperEdge,cover]];
    for(const [start,end,m] of spans)
      upper(pt(l,start(l)),pt(r,start(r)),pt(r,end(r)),pt(l,end(l)),m);
  }
  const seamAt=(y,k,limit,colour)=>{
    let a=pt(0,y),b=pt(limit,y);
    crimp(a,b,v(0,1),colour);
    if(k%7===0){
      const t=Z.scale(.022);
      boxSection(a.add(t),b.add(t),.029,.044,zinc);
    }
  };
  for(let j=1;j<225;j++){
    const y=y0+(y1-y0)*j/225;
    const d=Math.min(y-y0,y1-y),k=d>=shoulder?width:d;
    seamAt(y,j,k,fold);
    if(d<shoulder&&y>y0+cutS&&y<y1-cutN)
      crimp(pt(shoulder,y),pt(width,y),v(0,1),zinc);
  }
  for(const [d,l,r] of [[6.429,0,0],[13.993,0,0],[19.776,cutS,cutN]]){
    const a=pt(d,y0+(l||d)),b=pt(d,y1-(r||d));
    boxSection(a,b,.044,.059,fold);
  }
  // Deep brown eaves trough with an open mouth and pressed outer nose.
  const a=x(0),b=a+s*.112;
  B(a,y0,eave-.148,b,y1,eave-.106,bronze);
  B(b,y0,eave-.127,b+.035*s,y1,eave+.028,iron);
  B(a-s*.218,y0,eave-.184,a,y1,eave,painted);
  for(let j=0;j<57;j++){
    const y=y0+.288+j*1.423;
    B(a-s*.217,y,eave-.164,b+s*.047,y+.041,eave-.107,iron);
  }
}
function gable(n) {
  const sign=n?-1:1,yp=n?y1:y0,y=d=>yp+sign*d,cut=n?cutN:cutS,
    pt=(x,d)=>v(x,y(d),level(d)),l=x0+shoulder,r=x1-shoulder;
  upper(pt(x0,0),pt(x1,0),pt(x1-cut,cut),pt(x0+cut,cut),cover);
  upper(pt(x0+cut,cut),pt(l,cut),pt(l,shoulder),pt(l,shoulder),cover);
  upper(pt(r,cut),pt(x1-cut,cut),pt(r,shoulder),pt(r,shoulder),cover);
  for(let j=1;j<128;j++){
    const dx=j*(x1-x0)/128,x=x0+dx,dist=Math.min(dx,x1-x);
    crimp(pt(x,0),pt(x,dist<shoulder?dist:cut),v(1,0),fold);
  }
  const z=level(cut),h=level(shoulder),peak=level(width),wall=y(cut);
  const point=(x,t,d=0)=>v(x,wall-sign*d,t);
  const outer=(a,b,d,c,m)=>n?quad(b,a,c,d,m):quad(a,b,d,c,m);
  outer(point(l,z),point(r,z),point(r,h),point(l,h),brown);
  tri(point(n?r:l,h),point(n?l:r,h),point(cx,peak),brown);
  const top=x=>peak-Math.abs(cx-x)*pitch;
  for(let i=1;i<48;i++) {
    const x=l+(r-l)*i/48;
    B(x-.017,wall,z,x+.017,wall-sign*.042,top(x),bronze);
  }
  B(l-.081,wall+sign*.174,z-.031,r+.081,wall-sign*.088,z+.127,edge);
  for(const s of pair){
    const a=s<0?x0:x1,b=s<0?l:r;
    const p=pt(a,0),q=pt(b,shoulder),c=point(b,z);
    // Triangular hip return on either side of the raised end.
    if(sign*s>0)tri(c,q,point(b,h),brown);else tri(q,c,point(b,h),brown);
    boxSection(p.add(Z.scale(.041)),q.add(Z.scale(.041)),.12,.264,edge);
    boxSection(c.add(Z.scale(.042)),q.add(Z.scale(.042)),.104,.143,edge);
    boxSection(point(b,h,.032),point(cx,peak,.032),.147,.236,galv);
    B(b-.07,wall+sign*.088,z,b+.07,wall-sign*.072,h,edge);
    for(let j=1;j<11;j++){
      const d=cut+(shoulder-cut)*j/11;
      B(b-.018,y(d)-.022,level(d),b+.018,y(d)+.021,h,bronze);
    }
    const x=n?cx+s*1.092:cx+s*5.265;
    const a0=z+.174,b0=z+(n?1.401:1.055);
    B(x-.479,wall-sign*.038,a0,x+.479,wall-sign*.166,b0,flat);
    B(x-.39,wall-sign*.151,a0+.093,x+.39,wall-sign*.175,b0-.093,bronze);
    for(let j=0;j<9;j++){
      const low=a0+.12+j*(b0-a0-.229)/9,high=low+.038;
      B(x-.401,wall-sign*.169,low,x+.401,wall-sign*.213,high,flat);
    }
  }
  B(x0,yp,eave-.14,x1,yp+sign*.42,eave,painted);
  B(x0,yp,eave-.107,x1,yp-sign*.13,eave-.071,bronze);
  B(x0,yp-sign*.115,eave-.091,x1,yp-sign*.143,eave+.037,iron);
  const d=6.218;
  boxSection(pt(x0+d,d),pt(x1-d,d),.045,.06,fold);
}
const southZ=y=>level(y-y0);
const onRoof=(x,y,h)=>v(x,y,southZ(y)+h);
// The original 51 mounts on the west follow the rake of the hip. The
// larger solar hot-water collectors are on a different bearing and rack.
function photovoltaic(fine){
  const w=.493,h=.864;
  const loc=(x,y,t=0)=>v(x,y,pitch*y+t);
  const cell=(x,y,u,k,t,m)=>quad(loc(x,y,t),loc(u,y,t),loc(u,k,t),loc(x,k,t),m);
  cell(-w,-h,w,h,0,array);
  if(fine){
    for(let i=-3;i<3;i++)for(let j=-5;j<5;j++){
      const l=i*.155,r=l+.151,a=j*.165,b=a+.159;
      const a0=loc(l+.011,a,.007),a1=loc(r-.011,a,.007);
      const c=loc(r,b-.01,.007),d=loc(l,b-.01,.007);
      quad(a0,a1,c,d,silicon);
      cell(l,b-.01,r,b,.007,silicon);
    }
    for(let i=0;i<6;i++){
      const x=(i-2.5)*.155;
      cell(x-.005,-.828,x+.005,.825,.014,seam);
    }
  }
  for(const s of pair){
    cell(s*w-.012,-h,s*w+.013,h,.026,edge);
    cell(-w,s*h-.013,w,s*h+.013,.022,edge);
    if(fine){
      boxSection(loc(-w,s*h),loc(w,s*h),.072,.034,edge);
      boxSection(loc(s*w,-h),loc(s*w,h),.072,.034,edge);
    }
  }
}
const angle=.2147,co=Math.cos(angle),si=Math.sin(angle);
function thermal(fine){
  const w=1.137,h=.774;
  const local=(x,y,t=0)=>v(x,y,pitch*(si*x+co*y)+t+.143*y);
  const rect=(x,y,u,k,t,m)=>quad(local(x,y,t),local(u,y,t),local(u,k,t),local(x,k,t),m);
  rect(-w,-h,w,h,0,sun);
  if(fine) {
    for(let i=-7;i<=7;i++)rect(-w,.097*i-.012,w,.097*i+.012,.013,seam);
    rect(-w,-h,w,h,.039,new M(0x869db5,-7));
  }
  for(const s of pair){
    boxSection(local(s*w,-h),local(s*w,h),.123,.079,flat);
    boxSection(local(-w,s*h),local(w,s*h),.126,.066,flat);
    if(fine){
      rod(local(-w,s*h*.943,-.034),local(w,s*h*.943,-.034),.046,black,7);
      for(const i of pair){
        const a=local(s*w*.777,i*h*.786,-.053);
        const b=local(s*w*.777,i*h*.786,-.365-i*h*.786*.143);
        boxSection(a,b,.059,.059,galv);
        boxSection(local(s*w*.374,i*h*.786,-.071),b,.036,.036,galv);
      }
    }
  }
}
function energy(){
  const west=[14,12,10,8,7],stop=728.779;
  for(const [i,n] of west.entries()){
    const y=457.786+1.793*i;
    for(let j=0;j<n;j++){
      // November 2025 overhead from the stands. The east end of
      // the first row now has exposed rails and five vacant positions.
      if(i===0&&j<5)continue;
      const x=stop-1.019*(j+.5);
      fit(photovoltaic,onRoof(x,y,.203),0,1,1,68);
    }
    for(const s of pair){
      const start=stop-1.019*n,t=y+s*.533;
      boxSection(onRoof(start,t,.147),onRoof(stop,t,.147),.058,.055,galv);
      for(let j=0;j<n;j+=2){
        const x=start+.374+j*1.019;
        B(x-.081,t-.035,southZ(t),x+.081,t+.043,southZ(t)+.153,iron);
      }
    }
  }
  for(let i=0;i<3;i++){
    const x0=731.146,y0=458.301+2.191*i;
    for(let j=0;j<6;j++){
      const x=x0+co*2.396*j,y=y0+si*2.396*j;
      fit(thermal,onRoof(x,y,.365),angle,1,1,66);
    }
    const a=onRoof(x0-1.349,y0-.303,.212),b=onRoof(x0+13.096,y0+2.898,.212);
    for(const s of pair){
      const z=v(0,.823*s,.823*s*pitch);
      boxSection(a.add(z),b.add(z),.094,.087,porcelain);
    }
  }
  // Bent insulated risers run across the south service wing to the
  // two ends of the collector field. Each has elbows and saddle clips.
  const spine=[v(736.663,446.822,8.962),v(736.663,456.004,8.962),onRoof(736.663,456.291,.246),
    onRoof(736.663,457.689,.246),onRoof(744.232,459.4,.246),onRoof(745.367,460.78,.246),
    onRoof(744.396,465.968,.246),onRoof(729.601,462.742,.246),onRoof(729.427,457.617,.246),
    onRoof(729.928,456.314,.246),v(730.011,455.983,8.977),v(736.481,446.884,8.977)];
  for(let j=1;j<spine.length;j++){
    const a=spine[j-1],b=spine[j],u=b.sub(a).unit();
    rod(a,b,.089,flat,8);
    rod(a,a.add(u.scale(.163)),.113,galv,9);
    if(b.sub(a).len()>2)for(let d=.73;d<b.sub(a).len()-.25;d+=1.616){
      const p=a.add(u.scale(d));
      rod(p,p.add(u.scale(.05)),.101,iron,7);
      B(p.x-.04,p.y-.037,p.z-.324,p.x+.044,p.y+.042,p.z-.055,galv);
    }
  }
  for(let i=0;i<7;i++){
    const x=723.296+i*2.87,y=466.427,t=southZ(y);
    B(x-.201,y-.21,t-.086,x+.201,y+.205,t+.227,edge);
    B(x-.215,y-.212,t+.216,x+.216,y+.219,t+.298,flat);
    B(x-.129,y-.118,t+.295,x+.129,y+.122,t+.326,iron);
  }
}
export function spanRoof(){
  side(-1);side(1);
  gable(false);gable(true);
  const peak=level(width);
  for(const sign of pair){
    const a=v(cx,y0+cutS-.123,peak+.103),b=v(cx+sign*.338,a.y,peak-.073);
    const t=v(0,y1-y0-cutS-cutN+.246,0);
    upper(a,b,b.add(t),a.add(t),edge);
    boxSection(b,b.add(t),.106,.034,galv);
    tri(a,b,v(cx,a.y,peak-.118),zinc);
    tri(b.add(t),a.add(t),v(cx,a.y,peak-.118).add(t),zinc);
  }
  for(let j=1;j<41;j++){
    const y=y0+cutS+1.391*j;
    for(const s of pair)boxSection(v(cx,y,peak+.114),v(cx+s*.338,y,peak-.062),.029,.033,galv);
  }
  energy();
}
