// T138524, east drum of the Dominion Meteorological Building. The long
// vertical cut on the southeast face is bracketed by the little lancets.
// South-east view at 823–828 s, 17 May 2026, and the ERA north photograph.
import { scene } from '../../../../engine/geometry/context.js';
import { M,B,v,quad,tri,panel,rod,place,glazing,perimeter,group,zinc,lead,iron,brass } from './fittings.js';
import { arch } from '../circle-north-stone.js';
import { miramichi } from './observatory-wall.js';
import { boxSection } from '../quad/core/sport.js';
const shell=new M(0xbcaa91,.0227),ochre=new M(0xb19e7b,.0212),
  smooth=new M(0xc5b193,.0212),shade=new M(0x70553d,.0212),bead=new M(0xded3bd,.0218),
  copper=new M(0x4c7269,.42),limb=new M(0x725244,.46),bronze=new M(0x513934,.41),
  worn=new M(0x72665c,.36),graphite=new M(0x37302f,.28),cover=new M(0xc2bdb4,.0213),
  skylight=glazing(-6),lamp=new M(0xffedcd,1.334),lining=new M(0xcbb084,.0231);
const cx=571.263,cy=594.384,R=3.872,pi=Math.PI;
const arc=(t,r,z)=>v(cx+r*Math.cos(t),cy+r*Math.sin(t),z);
const centre=z=>v(cx,cy,z),ring=(n,r)=>Array.from({length:n},(_,i)=>[cx+r*Math.cos(2*pi*i/n),cy+r*Math.sin(2*pi*i/n)]);
function band(r,h,a,b,m,n=64){
  for(let j=0;j<n;j++){
    const t=j*2*pi/n,u=(j+1)*2*pi/n;
    quad(arc(t,r,a),arc(u,r,a),arc(u,h,b),arc(t,h,b),m);
  }
}
// Roll the dressed reveals with the ashlar courses. A single, flat slab
// behind a pane would poke through the abutting curved wall. Segments
// in pane jambs, recesses and masonry never cross the drum's seam.
function wrap(start){
  for(let k=start;k<scene.v.length;k++){
    const q=scene.v[k],p=q.p,n=q.n,t=p.x/R,r=R-p.y;
    const u=Math.cos(t),w=Math.sin(t);
    q.p=arc(t,r,p.z);
    q.n=v(-w*n.x*R/r-u*n.y,u*n.x*R/r-w*n.y,n.z).unit();
  }
}
function lancet(c,s,h,half,archHeight){
  const a=c-half,b=c+half;
  const m=s>9?bronze:limb;
  B(a,.784,s,b,.803,h+.18,graphite);
  for(const sign of [-1,1]){
    const x=c+half*sign;
    B(x-sign*.039,.023,s,x+sign*.111,.518,h,m);
    B(x-sign*.026,.075,s,x-sign*.048,.196,h,bead);
  }
  panel(a+.021,b-.02,.17,s+.032,h,skylight);
  B(a-.12,-.121,s-.156,b+.129,.21,s+.028,bronze);
  B(a-.063,-.143,s-.062,b+.068,.359,s+.017,limb);
  for(const z of [s+.051,s+(h-s)*.531,h-.075])B(a,.044,z-.031,b,.169,z+.031,bead);
  const k=(j,d)=>v(c+half*Math.cos(j*pi/12),d,h+archHeight*Math.sin(j*pi/12));
  for(let j=0;j<12;j++){
    const A=k(j,0),D=k(j+1,0);
    tri(v(c,.166,h),k(j,.166),k(j+1,.166),skylight);
    quad(A,D,k(j+1,.169),k(j,.169),shade);
    quad(A,v(A.x,.003,h+archHeight+.087),v(D.x,.003,h+archHeight+.087),D,ochre);
  }
  arch(c,-.099,h,half,archHeight,.096,.274,m,13);
  arch(c,.003,h,half-.032,archHeight-.021,.042,.158,bead,12);
  B(c-.052,-.125,h+archHeight-.041,c+.052,.01,h+archHeight+.154,m);
}
function shaft(){
  const start=scene.v.length;
  const slit=R*-.887;
  const low=[-1.387,-.393,.642,1.298],upper=[-1.369,-.597,.188,.97,1.723];
  const holes=[[slit-.489,slit+.489,.402,10.218]];
  for(const t of low)holes.push([R*t-.312,R*t+.312,4.284,6.313]);
  for(const t of upper)holes.push([R*t-.295,R*t+.295,11.232,12.842]);
  // The old stone shaft is keyed into the wall on the west. Do not
  // double the small windows where the service corridor enters.
  miramichi(-pi*R,pi*R,0,.147,13.539,holes);
  for(const t of low)lancet(R*t,4.284,6.074,.312,.239);
  for(const t of upper)lancet(R*t,11.232,12.628,.295,.214);
  for(const x of [slit-.48,slit+.48]){
    B(x-.063,-.04,.381,x+.051,.329,10.219,bronze);
    B(x-.014,-.061,.412,x+.017,.087,10.191,graphite);
  }
  panel(slit-.423,slit+.423,.939,.37,10.264,lining);
  const z=[.408,3.376,6.619,10.087];
  for(let j=0;j<3;j++){
    const b=z[j],h=z[j+1];
    B(slit-.453,.037,b,slit+.451,.447,b+.332,bronze);
    B(slit-.457,.021,b+.304,slit+.454,.456,b+.389,graphite);
    panel(slit-.449,slit+.446,.187,b+.373,h,skylight);
    B(slit-.454,.043,h-.083,slit+.456,.418,h,graphite);
    B(slit-.339,.733,h-.377,slit+.341,.827,h-.294,j===1?lamp:worn);
    B(slit-.469,.106,b-.007,slit+.462,.951,b+.081,worn);
  }
  B(slit-.574,-.101,10.061,slit+.567,.414,10.292,bronze);
  wrap(start);
}
// The sandstone shelf is carried on two staggered orders of corbels.
// Neither of the curved copper steps is a solid cap in front of the lights.
function gallery(){
  band(3.902,3.997,13.142,13.666,ochre);
  band(3.996,4.241,13.66,14.024,shade);
  band(4.24,4.372,14.024,14.118,smooth);
  band(4.372,4.372,14.118,14.246,ochre);
  band(4.374,4.456,14.242,14.304,copper);
  band(4.452,4.452,14.302,14.407,graphite);
  band(4.454,3.645,14.402,14.417,copper);
  for(let j=0;j<62;j++){
    for(let k=0;k<2;k++){
      const a=(j+k*.5)*2*pi/62,t=k?13.712:13.363;
      const r=k?4.236:4.048;
      place(arc(a,r,0),v(-Math.sin(a),Math.cos(a)),()=>{
        B(-.086,-.117,t,.083,.153,t+.261,k?smooth:ochre);
        B(-.113,-.142,t+.198,.115,.16,t+.315,k?ochre:smooth);
        B(-.072,-.136,t+.041,.071,-.113,t+.179,shell);
      });
    }
  }
  const drum=ring(35,3.699);
  perimeter(drum,(w,i)=>{
    const c=w*.5;
    B(-.015,-.051,14.387,w+.012,.248,14.566,ochre);
    B(-.012,-.034,14.562,c-.21,.248,15.619,ochre);
    B(c+.21,-.031,14.562,w+.013,.248,15.619,ochre);
    B(c-.251,.108,15.297,c+.251,.316,15.649,smooth);
    B(c-.211,-.028,15.403,c+.211,.139,15.626,smooth);
    panel(c-.199,c+.196,.631,14.553,15.372,i>=26&&i<=28?lamp:lining);
    panel(c-.199,c+.199,.091,14.556,15.19,skylight);
    arch(c,-.084,15.164,.213,.213,.092,.319,limb,9);
    for(let j=0;j<10;j++){
      const p=k=>v(c+.209*Math.cos(k*pi/10),.094,15.164+.215*Math.sin(k*pi/10));
      tri(v(c,.094,15.164),p(j),p(j+1),skylight);
    }
    for(const x of [c-.215,c+.215])B(x-.047,-.091,14.515,x+.045,.11,15.182,limb);
    for(const z of [14.592,15.131])B(c-.172,.023,z,c+.172,.12,z+.033,bead);
    B(c-.283,-.113,14.513,c+.286,.219,14.575,limb);
    B(-.057,-.191,15.286,.069,.147,15.636,smooth);
    B(-.113,-.197,15.401,.108,.18,15.442,shade);
    B(-.134,-.239,15.558,.141,.134,15.681,ochre);
  });
  band(3.655,3.946,15.538,15.739,ochre);
  band(3.946,3.946,15.734,15.828,bronze);
  band(3.944,3.878,15.828,16.174,worn);
  band(3.879,3.925,16.167,16.255,lead);
  band(3.923,3.443,16.246,16.274,copper);
}
function deck(){
  // The rebuilt clerestory sits inside the old cylinder. The outer
  // guardrail projects past its mullions in the oblique evening walk.
  rod(centre(16.203),centre(16.277),3.688,graphite,48);
  rod(centre(16.272),centre(16.292),3.306,cover,48);
  perimeter(ring(28,3.304),(w,i)=>{
    B(-.029,-.034,16.232,.026,.101,17.818,lead);
    panel(.017,w-.016,.013,16.326,17.801,skylight);
    for(const z of [16.307,17.742])B(-.036,-.03,z,w+.037,.128,z+.063,zinc);
    if(i%3===0){
      B(-.27,.657,16.286,.256,1.185,16.737,bronze);
      B(-.24,.689,16.692,.284,1.211,16.804,smooth);
      B(-.276,.646,16.789,.279,.737,17.234,graphite);
    }
  });
  for(const h of [17.526,17.709])band(3.842,3.842,h,h+.046,zinc);
  for(let j=0;j<132;j++){
    const t=j*2*pi/132;
    rod(arc(t,3.836,16.243),arc(t,3.836,17.749),j%6?.012:.027,zinc,6);
    if(j%6===0)rod(arc(t,3.883,17.609),arc(t,3.328,17.611),.024,lead,6);
  }
  rod(centre(17.758),centre(17.894),3.434,worn,48);
  rod(centre(17.89),centre(17.977),3.491,bead,48,3.457);
  rod(centre(17.974),centre(17.982),3.307,cover,48);
  for(const y of [-1.873,-1.107,-.334,.426,1.203,1.959]){
    const w=Math.sqrt(3.218**2-y*y);
    B(cx-w,cy+y-.009,17.979,cx+w,cy+y+.011,17.993,smooth);
  }
  B(569.964,594.478,17.979,571.292,595.346,18.119,zinc);
  B(570.013,594.525,18.087,571.195,595.289,18.143,bead);
  for(const y of [592.375,593.32]){
    rod(v(572.641,y,17.974),v(572.641,y,18.167),.111,zinc,9);
    rod(v(572.641,y,18.162),v(572.641,y,18.207),.139,lead,9);
  }
}
export function drum(){
  group('旧气象局东塔石托与玻璃瞭望层 · Meteorological tower, corbels and clerestory');
  shaft();gallery();deck();
}
