import assert from 'node:assert/strict';
import {prepare} from '../tools/source.js';
import {scene,group} from '../src/engine/geometry/context.js';
import {beginDistrict} from '../src/world/campus/core/district.js';
import {yongeRoad} from '../src/world/campus/streets/yonge/road.js';
import {victoria} from '../src/world/campus/buildings/yonge-square/victoria.js';
import {backStreets} from '../src/world/campus/buildings/yonge-returns/road.js';
prepare('Campus');
beginDistrict();
yongeRoad();
victoria();
backStreets();
group('end');
const side=(a,b,p)=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]);
function area(p) {
  let sum=0;
  for(let i=2;i<p.length;i++) sum+=side(p[0],p[i-1],p[i]);
  return sum/2;
}
// Independent half-plane intersection, including zero-width shared edges.
function intersect(triangle,clip) {
  let points=triangle;
  for(let k=0;k<3&&points.length;k++){
    const a=clip[k],b=clip[(k+1)%3],out=[];
    for(let i=0;i<points.length;i++){
      const p=points[i],q=points[(i+1)%points.length],u=side(a,b,p),v=side(a,b,q);
      if(u>=0)out.push(p);
      if(u*v<0)out.push([p[0]+(q[0]-p[0])*u/(u-v),p[1]+(q[1]-p[1])*u/(u-v)]);
    }
    points=out;
  }
  return points;
}
// Sweep the whole block rather than relying on a small number of
// coincident corner vertices. The step and phase are independent of
// the sidewalk module's three-bay spacing.
const left=1658.2247, bottom=-1071.9813, step=.117;
const width=Math.floor((1782.3-left)/step), height=Math.floor((-1005.3-bottom)/step);
const coverage=new Uint8Array(width*height);
const bed=[], foreground=[];
const upper=new Set([0x555457,0x464649,0x98928a,0x464648,0x525154]);
for(let i=0;i<scene.groups.length-1;i++){
  const [name,start]=scene.groups[i];
  for(let k=start;k<scene.groups[i+1][1];k+=3){
    const first=scene.v.at(k), a=first.p, b=scene.v.at(k+1).p, c=scene.v.at(k+2).p;
    if(Math.min(a.z,b.z,c.z)<=.05 || Math.max(a.z,b.z,c.z)>=.43)continue;
    const l=Math.min(a.x,b.x,c.x),r=Math.max(a.x,b.x,c.x);
    const low=Math.min(a.y,b.y,c.y),high=Math.max(a.y,b.y,c.y);
    if(l>=1782.3||r<=left||low>=-1005.3||high<=bottom)continue;
    const p=[a,b,c].map(t=>[t.x,t.y]);
    const base=name.startsWith('Yonge St / east walk')&&first.rgb===0x928c83;
    if(base)assert.ok(area(p)>1e-8,'reversed or degenerate sidewalk');
    if(area(p)<=1e-8)continue;
    const x0=Math.max(0,Math.ceil((l-left)/step)),x1=Math.min(width-1,Math.floor((r-left)/step));
    const y0=Math.max(0,Math.ceil((low-bottom)/step)),y1=Math.min(height-1,Math.floor((high-bottom)/step));
    for(let j=y0;j<=y1;j++)for(let u=x0;u<=x1;u++){
      const test=[left+u*step,bottom+j*step];
      if(side(p[0],p[1],test)>=0&&side(p[1],p[2],test)>=0&&side(p[2],p[0],test)>=0)
        coverage[j*width+u]=1;
    }
    const tile={l,r,low,high,p};
    if(base)bed.push(tile);
    if(upper.has(first.rgb))foreground.push(tile);
  }
}
let buried=0;
for(const a of bed)for(const b of foreground){
  if(a.l>=b.r||b.l>=a.r||a.low>=b.high||b.low>=a.high)continue;
  const p=intersect(a.p,b.p);
  const clip=(l,r,b,t)=>[[[l,b],[r,b],[r,t]],[[l,b],[r,t],[l,t]]];
  if(p.length>2)for(const q of clip(left,1782.3,bottom,-1005.3))
    buried+=Math.max(0,area(intersect(p,q)));
}
const missing=coverage.reduce((sum,n)=>sum+1-n,0);
assert.ok(missing<16,'open pavement at Victoria and Dundas: '+missing);
assert.ok(bed.length>300 && foreground.length>200 && buried<.02,'pavement through road: '+buried);
console.log('Victoria Street backing',{samples:coverage.length,missing,buried});
