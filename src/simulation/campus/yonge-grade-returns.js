// The continuation beyond the last measured Yonge normal is a short
// graded transition into a separate street survey. Share its stations
// with the collision floor as well as both edges of each pavement cut.
import {intersections,armTaper,armY,roadHeight} from './yonge-profile.js';
import {crossingGrade,victoriaLine,victoriaHalf} from '../../world/campus/streets/yonge/dundas.js';

export const continuations = [
  [-989,-988.73,-1,6.31,[[1353.83,-989.66],[1341.92,-989.62],[1266,-989.82]]],
  [-1445,-1443.39,-1,6.64,[[1464.38,-1443.96],[1378,-1444.76],[1317.27,-1444.74],[1267,-1445.48]]],
  [-1443,-1443.39,1,6.62,[[1764.97,-1442.43],[1840,-1442.04]]],
  [-910,-909.9,-1,3.67,[[1444,-909.37],[1371.27,-908.1],[1353,-906.85]]],
].map(([section,y,s,r,points])=>{
  const j=intersections.find(o=>o.y===y);
  const arm=j.arms.find(a=>a.s===s), length=arm.length+armTaper(j,arm);
  const x=j.x+s*length, centre=armY(j,arm,s*length);
  const h=roadHeight(centre), entry=crossingGrade(j,arm,length,h);
  // Joined downtown has its own three west legs and terminal grades.
  const active=s>0||entry==null, start=entry??h+.136;
  const axis=[[x,centre],...points];
  const runs=points.map(([u,t],i)=>{
    const [l,b]=axis[i], n=Math.ceil(Math.abs(u-l)/2);
    const at=k=>l+((u-l)*k)/n;
    const weights=Array.from({length:n+1},(_,k)=>Math.max(0,1-Math.abs(at(k)-x)/9));
    return {l,b,u,t,n,weights};
  });
  return {section,j,arm,r,start,active,closed:y===-1443.39,runs};
});

const queen=continuations.find(c=>c.section===-1443);
const [vx,vy]=victoriaLine.at(-2), [ex,ey]=victoriaLine.at(-1);
const span=Math.hypot(ex-vx,ey-vy), dx=(ex-vx)/span, dy=(ey-vy)/span;
const end=queen.j.x+2*Math.floor((ex-victoriaHalf-queen.j.x)/2);

// The last kerbs on Victoria end seven metres short of the intersection.
// They are higher than the open asphalt but lower than the raised walk.
export function victoriaKerb(x,y){
  if(y<ey+6||y>vy-5||x<vx-5||x>ex+5)return;
  const along=(x-vx)*dx+(y-vy)*dy, side=Math.abs((x-vx)*dy-(y-vy)*dx);
  if(along>=6&&along<=span-7&&Math.abs(side-victoriaHalf)<.1)return .251;
}

export function continuationLevel(x,y){
  if(y< -1455||y> -902||(x>1485&&x<end-8))return;
  if(x>=end-8&&x<queen.runs[0].l&&Math.abs(y-queen.j.y)<11){
    const {j,arm}=queen,d=x-j.x;
    const edge=Math.abs(y-armY(j,arm,d))-arm.r;
    if(edge<=0||edge>2.91)return;
    return crossingGrade(j,arm,d,roadHeight(y))+(edge<.18?.131:.129);
  }
  for(const {arm,j,r,active,start,runs} of continuations){
    if(!active||Math.abs(y-j.y)>11)continue;
    for(const {l,b,u,t,n,weights} of runs){
      const f=(x-l)/(u-l);
      if(f<0||f>1)continue;
      const pos=f*n, k=Math.min(n-1,Math.floor(pos));
      const w=weights[k]+(weights[k+1]-weights[k])*(pos-k);
      const edge=Math.abs(y-b-(t-b)*f)-r-(arm.r-r)*w;
      if(edge>2.56)continue;
      const z=edge<=0?.312:edge<.19?.448:.443;
      return z+(start-.312)*w;
    }
  }
}
