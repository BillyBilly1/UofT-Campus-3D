// North section = the actual College survey, including both curb courses.
// South section = common normal at Y -456 of EOR 34921 / 56334 / 56258
// and their sidewalk polygons 12222–25,12217. Henry's east footway turns
// into lane 31642. It does not continue across the mouth.
import {M,quad,v} from '../buildings/bloor/detail.js';
import {tri} from '../buildings/botany.js';
export const returns=[
 {x:398.35,name:'Ross',y:-440,from:[390.60368,393.96881,394.14381,402.54393,402.71894,406.08397],
  to:[393.945,395.313,395.493,402.081,402.261,403.59]},
 {x:494,name:'Beverley',y:-443.5,from:[484.4208,487.78675,487.96184,499.72526,499.90027,503.2663],
  to:[487.182,488.859,489.039,501.210,501.39,503.334]},
 {x:592.8,name:'Henry',y:-449,from:[585.11515,588.48022,588.65522,596.93531,597.11032,600.47530],
  to:[588.420,589.827,590.007,596.481,596.481,596.95]}
];
const road=new M(0x666568,.0213),walk=new M(0xb0a99f,.0214),kerb=new M(0xaea9a0,.0214);
const edge=new M(0x918a7e,.0214),yard=new M(0xa79e91,.0214),lane=new M(0x52504f,.0213);
const unit=x=>Math.max(0,Math.min(1,x));
const smooth=x=>unit(x)**2*(3-2*unit(x));
const mix=(a,b,s)=>a+(b-a)*s;
const hLip=-453.3641,hEnd=-459.105;
export function returnSection(r,y){
  const t=unit((r.y-y)/(456+r.y)),s=smooth(t);
  const [l,m,u,b,c,d]=r.from.map((x,i)=>mix(x,r.to[i],s));
  const z=mix(.021,.105,t),w=mix(.156,.215,t),k=mix(.161,.215,t);
  const side=mix(.156,.139,t);
  const left=[v(r.from[0],y,side),v(l,y,side),v(l,y,w),v(m,y,w),v(m,y,k),v(u,y,k),v(u,y,z)];
  let right;
  if(r.name==='Henry'){
    if(y<=hLip){
      // The lane and the crown meet along this skew edge. The two
      // terminal corners are surveyed independently of the gutter.
      const a=unit((hLip-y)/(456+hLip)),x=mix(596.95,r.to[3],a);
      const p=v(x,y,mix(.116,.105,a)),q=v(596.95,y,.116);
      right=[p,q,q,q,q,q,q];
    }else{
      const a=unit((r.y-y)/(r.y-hLip)),x=mix(r.from[3],596.95,a);
      const m=mix(r.from[4],597.125,a),d=mix(r.from[5],600.525,a);
      const p=px=>y+a*(px-596.95)*.0125665;
      const floor=mix(.021,.116,a),top=mix(.161,.116,smooth(a)),walkZ=mix(.156,.116,smooth(a));
      right=[v(x,y,floor),v(x,y,top),v(m,p(m),top),v(m,p(m),walkZ),
        v(d,p(d),walkZ),v(d,p(d),walkZ),v(d,p(d),walkZ)];
    }
  }else{
    // Lower the east curb at the gap to T141703's western loading
    // apron. Both sides of the driveway keep full-height curbs.
    const ramp=r.name==='Beverley'?smooth((y+452)/1.4)*smooth((-y-444.1)/1.7):0;
    const toe=mix(k,z+.016,ramp),lip=mix(w,z+.015,ramp);
    const outer=r.name==='Ross'?r.from[5]:d;
    right=[v(b,y,z),v(b,y,toe),v(c,y,toe),v(c,y,lip),
           v(d,y,mix(w,.156,ramp)),v(d,y,side),v(outer,y,side)];
  }
  return [...left,...right];
}
function stitch(a,b,opening){
  const finishes=[yard,edge,walk,edge,kerb,edge,road,edge,kerb,edge,walk,edge,yard];
  const same=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)<.00001;
  for(let i=0;i<13;i++){
    if(opening&&i>7)break;
    const m=opening&&i===7?lane:finishes[i];
    const p=a[i],q=b[i],r=b[i+1],s=a[i+1];
    if(same(p,s)&&same(q,r))continue;
    if(same(p,s))tri(p,q,r,m);
    else if(same(q,r))tri(p,q,s,m);
    else quad(p,q,r,s,m);
  }
}
function halfHenry(r,y){
  const left=returnSection(r,y).slice(0,7);
  const east=returnSection(r,hLip+.000001).slice(7);
  return [...left,...east.map(p=>v(p.x,y+(p.x-596.95)*(y===hLip?.0125665:.00933),.116))];
}
export function linkApproach(a,b,half,at){
  const r=returns.find(q=>q.x===a.x);
  const henry=r.name==='Henry';
  const cuts=[r.y,-456];
  for(let y=Math.ceil(r.y)-.75;y> -456;y-=1)if(y<r.y)cuts.push(y);
  if(henry)cuts.push(hLip);
  if(r.name==='Beverley')cuts.push(-444.1,-445.8,-450.6,-452);
  const lines=[...new Set(cuts)].sort((a,b)=>b-a);
  let old=returnSection(r,r.y);
  for(const y of lines.slice(1)){
    const end=returnSection(r,y);
    stitch(old,henry&&y===hLip?halfHenry(r,y):end,henry&&y<hLip);
    old=end;
  }
  if(b.y>=-457)return null;
  // In the smaller map only, join to the original lower horizon section
  // without moving the far end or adding a second terminal surface.
  const j=(a.y+468)/Math.abs(at(1,0,0).y-a.y),outer=half+4.12;
  const end=[[-outer,.114],[-outer,.114],[-outer,.114],[-half-.175,.114],[-half-.175,.116],
    [-half,.116],[-half,.012],[half,.012],[half,.116],[half+.175,.116],[half+.175,.114],
    [outer,.114],[outer,.114],[outer,.114]].map(([x,z])=>at(j,x,z));
  if(henry){
    const lower=halfHenry(r,hEnd);
    const p=v(596.481,hEnd,.105),q=v(596.95,hEnd,.116);
    lower[7]=v(596.95,hEnd,.116);
    stitch(old,[...lower.slice(0,7),p,q],true);
    // Preserve the narrow lane corner. The south edge of 31642 has a
    // different bearing from the north edge.
    lower[7]=p;lower[8]=v(p.x,p.y,.116);lower[9]=q;lower[10]=q;
    old=lower;
  }
  stitch(old,end,false);
  return j;
}
