// Edge elevations are shared by the generated paving and the walking
// controller. A clipped part can own holes for entrances and terraces.
import {setbacks} from './axis-setbacks.js';
export const apronZ={walk:.19,apron:.19,plant:.161,parking:.146,paint:.146,service:.112};
export function apronHeight(kind,x,y){
  if(kind!=='drive')return apronZ[kind];
  const end=1414.807-(x-960)*.0036;
  return .146-.034*Math.max(0,Math.min(1,(y-1413.2)/(end-1413.2)));
}
const cells=new Map();
const address=(x,y)=>Math.floor(x/32)+4096*Math.floor(y/32);
for(const [kind,rings] of setbacks.pieces){
  // Use the same Float32 shoreline as the vertex pages. Otherwise an
  // oblique 20 m kerb may switch sides of the controller's cut.
  const [ring,...holes]=rings.map(p=>p.map(([x,y])=>[Math.fround(x),Math.fround(y)]));
  let l=Infinity,b=Infinity,r=-Infinity,t=-Infinity;
  for(const [x,y] of ring){
    l=Math.min(l,x);b=Math.min(b,y);r=Math.max(r,x);t=Math.max(t,y);
  }
  const id=address((l+r)/2,(b+t)/2);
  if(!cells.has(id))cells.set(id,[]);
  cells.get(id).push({kind,ring,holes,l,b,r,t});
}
function within(x,y,ring){
  let inside=false;
  for(let i=0,j=ring.length-1;i<ring.length;j=i++){
    const a=ring[i], b=ring[j];
    if((a[1]>y)!==(b[1]>y)&&x<a[0]+(y-a[1])*(b[0]-a[0])/(b[1]-a[1]))inside=!inside;
  }
  return inside;
}
export function setbackGrade(x,y){
  if(y<703.56||y>=1418||x<810||x>1060)return;
  for(const p of cells.get(address(x,y))??[]){
    if(x<p.l||x>p.r||y<p.b||y>p.t)continue;
    if(within(x,y,p.ring)&&!p.holes.some(h=>within(x,y,h)))return apronHeight(p.kind,x,y);
  }
}
