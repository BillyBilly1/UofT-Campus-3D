import {churchCourt} from '../../../simulation/darcy-church.js';
// First Baptist Church, 101 Huron. The city confirms the sanctuary and
// the former house at 106 D’Arcy (2016 TE, backgroundfile-95589, p.2).
// 2025 massing OID 140925 / Toronto orthophoto: longitudinal nave,
// west cross gable and low, flat entry. The west portal, south lancet
// and limestone surrounds follow the Gleaner exterior (25 Jan 2026).
// Pitch, tracery details, remaining side windows and pews are inferred.
import {B,v,panel,roofPanel,quad,rod,pole,iron,cream,zinc,tin,slate,oak,glass,daylight,bronze} from './kit.js';
import {paint,chamber} from './joinery.js';
const brick=paint(0xa74631,.0215), dark=paint(0x813626,.0215), stone=paint(0xcabba4,.0214),
  pale=paint(0xe7dac4,.0214), seal=paint(0x241e1e,.23), ash=paint(0x463633,.14),
  sky=paint(0x485d76,.36), indigo=paint(0x374364,.37), spice=paint(0x936148,.33),
  moss=paint(0x455f58,.35), ochre=paint(0xae8747,.34);
const palette=[indigo,sky,ash,moss,spice,ochre];
const rise=4.147,porch=5.103;
function peak(t){return Math.sqrt(Math.max(0,1-t*t))*(1-.297*Math.abs(t));}
function arch(x,a,s,r,y,m,q,n=14){
  let p;
  for(let i=0;i<=n;i++){
    const t=i*2/n-1,u=v(x+a*t,y,s+r*peak(t));
    if(i)rod(p,u,q,m,6);
    p=u;
  }
}
function entrance(x,l,r){
  const a=x-.917,c=x+.917;
  B(a,-.271,.125,c,.306,.162,stone);
  panel(a,c,.121,.161,2.575,seal);
  for(const d of [-1,1]){
    const u=x+d*.451;
    B(u-.435,.071,.193,u+.435,.119,2.539,seal);
    for(const z of [.327,1.319]){
      const t=z===.327?1.167:2.42;
      B(u-.318,.053,z,u+.318,.086,t,d<0?iron:ash);
      B(u-.281,.044,z+.051,u+.281,.064,t-.057,seal);
    }
    const p=x+d*.117;
    pole(p,-.048,.899,1.373,.019,bronze,8);
    for(const z of [.941,1.33])rod(v(p,-.047,z),v(p,.078,z),.018,bronze,6);
  }
  B(a-.016,-.051,2.535,c+.016,.137,2.627,pale);
  B(x-.296,-.029,2.109,x-.168,.051,2.286,cream);
  B(x-.281,-.036,2.136,x-.182,-.02,2.234,indigo);
  for(const p of [l,r]){
    panel(p-.129,p+.131,-.032,.907,1.287,stone);
    B(p-.117,-.134,.913,p+.118,.037,1.243,stone);
  }
  B(x-.135,-.247,4.481,x+.132,.042,4.616,iron);
  B(x-.116,-.254,4.463,x+.119,-.067,4.493,daylight);
}
// The opening, reveal and tracery have matching boundaries. No opaque
// wall behind the lights. Separate leaded panes admit views into the nave.
function masonry(a,b,c,d){
  quad(a,b,c,d,brick);
  // An inward-facing plaster skin at the end of each limestone reveal,
  // clipped identically to the coloured lights, including their curved heads.
  const inside=p=>v(p.x,.218,p.z);
  quad(inside(a),inside(d),inside(c),inside(b),stone);
}
function pier(l,r,b,t){
  masonry(v(l,0,b),v(r,0,b),v(r,0,t),v(l,0,t));
}
function lancet(x,a,b,s,r,t,n,entry=false){
  const l=x-a,h=x+a,k=entry?.136:a>.91?.145:.067;
  const m=a>.91?12:6;
  const y=.218;
  if(b>.01)pier(l,h,0,b);
  for(let i=0;i<m;i++){
    const u=i*2/m-1,w=(i+1)*2/m-1;
    const p=v(x+a*u,0,s+r*peak(u)),q=v(x+a*w,0,s+r*peak(w));
    masonry(p,q,v(q.x,0,t),v(p.x,0,t));
    quad(q,p,v(p.x,y,p.z),v(q.x,y,q.z),stone);
    if(i===0) quad(v(p.x,y,s),v(q.x,y,s),v(q.x,y,q.z),v(q.x,y,q.z),glass);
    else if(i===m-1) quad(v(p.x,y,s),v(q.x,y,s),v(p.x,y,p.z),v(p.x,y,p.z),glass);
    else quad(v(p.x,y,s),v(q.x,y,s),v(q.x,y,q.z),v(p.x,y,p.z),glass);
  }
  for(const p of [l,h]){
    const d=p===l?-1:1;
    B(p+(d<0?-k:0),-.083,b,p+(d<0?0:k),.244,s,stone);
    B(p-.024,-.122,s-.047,p+.026,.192,s+.046,pale);
    for(let z=b+.521;z<s-.12;z+=.616)B(p+(d<0?-k:0),-.089,z,p+(d<0?0:k),-.072,z+.011,slate);
  }
  arch(x,a+k*.48,s,r+k*.57,-.027,stone,k*.76,m);
  arch(x,a-.002,s,r,.067,pale,k*.249,m);
  if(entry)entrance(x,l-.321,h+.322);
  else{
    panel(l,h,y,b,s,glass);
    B(l-.149,-.167,b-.131,h+.149,.29,b,stone);
    // The coloured leadwork follows narrow vertical divisions rather
    // than a repeated full-width iron transom. Keep clear fields between
    // the small pieces. The colour distribution is an interpretation.
    const rows=Math.ceil((s-b)/(a>.91?.502:.405)),pitch=(s-b)/rows;
    for(let j=0;j<n;j++){
      const p=l+j*(h-l)/n,u=p+(h-l)/n,c=(p+u)*.5;
      const first=j===0,last=j===n-1,outer=first||last;
      const half=outer?.053:.035;
      const bias=(j===n-1||j===0)?0:1;
      for(const k of [p+half,u-half,c])
        B(k-.006,.189,b,k+.006,.223,s,ash);
      for(let i=0;i<rows;i++){
        const z=b+i*pitch,f=z+pitch;
        const color=palette[(2*i+Math.min(j,n-1-j)+bias)%palette.length];
        if(i)B(p+.006,.186,z-.006,u-.006,.221,z+.006,ash);
        if(first||i%3===1)panel(p+.011,p+half-.005,.203,z+.009,f-.009,color);
        if(last||i%3===1)panel(u-half+.005,u-.011,.203,z+.009,f-.009,color);
        if(i===0||i===rows-1){
          for(const [l0,r0]of [[p+half+.007,c-.007],[c+.007,u-half-.007]]){
            panel(l0,r0,.207,z+.011,z+.095,i===0?sky:ochre);
            panel(l0,r0,.205,f-.105,f-.007,i===0?moss:spice);
          }
        }else if((i+bias)%3===1){
          const l0=first?c+.012:p+half+.013,r0=first?u-half-.009:c-.012;
          panel(l0,r0,.208,z+.014,z+pitch*.469,color);
          B(l0-.013,.183,z+pitch*.469,r0+.012,.219,z+pitch*.493,ash);
        }
      }
    }
  }
  for(let j=1;j<n;j++){
    const u=j*2/n-1,p=x+a*u,z=s+r*peak(u)*.985;
    const half=n>2?.028:.018;
    B(p-half,.124,b,p+half,.229,z,entry?pale:stone);
  }
  for(let j=0;j<n;j++){
    const u=(j+.5)*2/n-1;
    arch(x+a*u,a/n,s,r*peak(Math.min(1,Math.abs(u)+.45/n))*.806,.108,pale,entry?.027:.019,6);
  }
  B(l,.083,s-.038,h,.237,s+.038,pale);
}
function wall(w,h,lights){
  let edge=0;
  for(const [x,a,b,s,r,n,door] of lights){
    pier(edge,x-a,0,h);
    lancet(x,a,b,s,r,h,n,door);
    edge=x+a;
  }
  pier(edge,w,0,h);
}
function westGable(l,r,h){
  const x=(l+r)/2, head=h+rise;
  const a=x-1.627,b=x+1.627,t=h+1.484;
  // Fill the shoulders of the gable from the eave to the raking verge.
  const peakZ=p=>head-Math.abs(x-p)*rise*2/(r-l);
  masonry(v(l,0,h),v(a,0,h),v(a,0,peakZ(a)),v(a,0,peakZ(a)));
  masonry(v(b,0,h),v(r,0,h),v(b,0,peakZ(b)),v(b,0,peakZ(b)));
  masonry(v(a,0,t),v(b,0,t),v(b,0,peakZ(b)),v(a,0,peakZ(a)));
  masonry(v(a,0,peakZ(a)),v(b,0,peakZ(b)),v(x,0,head),v(x,0,head));
  pier(l,a,0,h);
  pier(b,r,0,h);
  lancet(x,1.627,2.629,5.974,2.165,t,5);
  for(const p of [l,r])rod(v(p,-.069,h),v(x,-.069,head),.094,pale,6);
}
function stoneGable(l,r,h){
  const a=l+1.509,b=r-1.505;
  // Pierce the narrow sidelights separately to retain a common head
  // and the uninterrupted brick shoulder under each bargeboard.
  const x=(l+r)*.5,half=1.627;
  const k=[a,b];
  for(let i=0;i<2;i++){
    const p=k[i],j=i?x+half:l,m=i?r:x-half;
    pier(j,p-.337,0,h);
    lancet(p,.337,1.876,4.532,.575,h,1);
    pier(p+.337,m,0,h);
  }
  const head=h+rise,t=h+1.484,peakZ=p=>head-Math.abs(x-p)*rise*2/(r-l);
  const u=x-half,vv=x+half;
  lancet(x,half,1.891,5.974,2.165,t,5);
  masonry(v(l,0,h),v(u,0,h),v(u,0,peakZ(u)),v(u,0,peakZ(u)));
  masonry(v(vv,0,h),v(r,0,h),v(vv,0,peakZ(vv)),v(vv,0,peakZ(vv)));
  masonry(v(u,0,t),v(vv,0,t),v(vv,0,peakZ(vv)),v(u,0,peakZ(u)));
  masonry(v(u,0,peakZ(u)),v(vv,0,peakZ(vv)),v(x,0,head),v(x,0,head));
  for(const p of [l,r])rod(v(p,-.069,h),v(x,-.069,head),.094,pale,6);
}
export function churchWall(i,w,h){
  if(i===0){
    wall(w,porch,[[w*.481,.917,.161,2.584,1.412,4,true]]);
    B(0,-.096,porch-.172,w,.059,porch,stone);
    for(const p of [.238,.727,w-.788,w-.289])B(p-.073,-.042,porch-.628,p+.077,.036,porch-.172,dark);
    chamber(w*.481-1.026,w*.481+1.026,.183,4.309,.247,2.903,oak,ash,stone);
    B(.968,2.217,1.217,w-.97,2.891,1.32,oak);
  }else if(i===1){
    wall(3.949,porch,[[1.884,.244,2.133,3.118,.39,1]]);
    B(0,-.061,porch-.162,3.949,.077,porch,stone);
    stoneGable(3.949,w,h);
    for(const p of [4.042,w-.133])pole(p,-.104,.274,h,.069,zinc,8);
    // Repeated timber pews and a low lectern behind the coloured lights.
    for(let j=0;j<10;j++)for(const p of [5.039,9.966]){
      const y=3.956+j*1.223;
      B(p,y,.413,p+3.949,y+.432,.521,oak);
      B(p,y,.511,p+3.949,y+.109,1.063,ash);
      for(const u of [p,p+3.807])B(u,y,.109,u+.131,y+.452,.54,oak);
    }
    B(4.164,19.555,.111,w-.239,23.987,.526,oak);
    B(9.108,20.117,.524,9.968,20.701,1.76,ash);
    B(9.056,20.033,1.747,10.021,20.782,1.863,oak);
    for(const p of [7.019,12.125])for(const y of [4.556,9.077,13.685,18.657]){
      pole(p,y,6.049,h,.017,iron,6);
      rod(v(p,y,6.133),v(p,y,5.786),.104,cream,8,.344);
      pole(p,y,5.74,5.803,.306,daylight,9);
    }
  }else if(i===2){
    wall(w,h,[[2.131,.488,1.772,4.681,.822,2],[5.623,.593,2.177,4.986,.89,2],[9.16,.593,2.177,4.986,.89,2],[12.741,.593,2.177,4.986,.89,2],[16.252,.593,2.177,4.986,.89,2],[19.763,.593,2.177,4.986,.89,2],[23.165,.439,1.79,4.68,.688,2]]);
  }else if(i===3){
    wall(w,h,[[1.964,.484,2.361,4.246,.816,2],[5.36,.611,2.241,4.552,.879,2],[8.866,.49,2.353,4.199,.854,2],[12.664,.557,2.173,4.624,.848,2]]);
    const x=5.595;
    masonry(v(0,0,h),v(11.19,0,h),v(x,0,h+rise),v(x,0,h+rise));
    for(const p of [0,11.19])rod(v(p,-.036,h),v(x,-.036,h+rise),.083,stone,7);
  }else if(i===4)westGable(0,w,h);
  else if(i===5)wall(w,h,[[2.149,.399,2.117,4.136,.651,1]]);
  else if(i===6)wall(w,h,[[1.607,.517,2.125,4.724,.816,2],[4.499,.517,2.125,4.724,.816,2],[7.404,.517,2.125,4.724,.816,2]]);
  else{
    wall(w,porch,[[1.746,.294,2.096,3.273,.443,1]]);
    B(0,-.071,porch-.165,w,.071,porch,stone);
  }
  return true;
}
export function churchRoof(h,ring){
  // In the standalone author preview the old yard base is z=-.028.
  // This local support is BELOW the z=.137 Campus ground and the new
  // z=.144 turf. Never duplicate its visible path, sign or fences.
  const {l,r,b:bottom,t}=churchCourt;
  B(l,bottom,-.042,r,t,.133,stone);
  const [a,b,c,d,e,f,g,i]=ring.map(p=>v(p.x,p.y,h));
  const along=(p,q,t,z=h)=>v(p.x+t*(q.x-p.x),p.y+t*(q.y-p.y),z);
  const front=along(b,c,3.949/b.sub(c).len()),rear=along(d,e,11.19/e.sub(d).len());
  const x=along(front,c,.5,h+rise),y=along(d,rear,.5,h+rise),z=along(e,f,.5,h+rise);
  const join=along(x,y,.752,h+rise),shale=paint(0x846153,.14);
  // Floor below the window sills. Let the tall windows open into the
  // nave instead of cutting through an eaves-height slab.
  const floor=p=>v(p.x,p.y,.135);
  const deck=(a,b,c,d)=>quad(floor(a),floor(b),floor(c),floor(d),oak);
  deck(front,c,d,d);
  deck(front,d,g,g);
  deck(g,d,rear,rear);
  deck(f,g,rear,e);
  // Only the outer surfaces receive weathering. The reverse slopes
  // close the view from the nave up into the cross gable and its valley.
  function pitch(a,b,c,d,m){
    quad(a,b,c,d,m);
    const soffit=p=>v(p.x,p.y,p.z-.126);
    quad(soffit(a),soffit(d),soffit(c),soffit(b),cream);
  }
  pitch(front,x,join,i,shale);
  pitch(i,join,g,g,shale);
  pitch(x,c,d,y,ash);
  pitch(g,join,z,f,ash);
  pitch(z,join,rear,e,shale);
  pitch(join,y,rear,rear,ash);
  for(const q of [.144,.284,.424,.564,.704]){
    const l=along(front,g,q/.752),r=along(c,d,q),p=along(x,y,q,h+rise-.17);
    rod(l,p,.113,ash,4);rod(p,r,.113,ash,4);rod(l,r,.092,ash,4);
  }
  // The entry is much lower than the sanctuary. Continue the wall behind
  // its flat roof to the longitudinal eave.
  const low=p=>v(p.x,p.y,porch);
  pitch(low(a),low(b),low(front),low(i),slate);
  quad(low(i),low(front),front,i,brick);
  const back=p=>v(p.x+.21,p.y,p.z);
  quad(back(low(i)),back(i),back(front),back(low(front)),stone);
  for(const [p,q] of [[x,y],[z,join],[join,g],[join,rear]])rod(p,q,.072,ash,6);
  for(const [p,q] of [[front,i],[i,g],[f,e],[e,rear],[g,f],[c,d]])rod(p,q,.071,zinc,7);
  return true;
}
