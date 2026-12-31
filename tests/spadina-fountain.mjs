// 44 Walmer, collision follows the raised wall, not the flush paving apron.
// Extract the rendered vertices independently, including Float32 rounding.
import assert from 'node:assert/strict';
import {scene} from '../src/engine/geometry/context.js';
import {bodyRadius,collides} from '../src/simulation/barriers.js';
import {flowerTower} from '../src/world/campus/spadina-north/walmer-towers.js';
import {edgeLots} from '../src/world/campus/spadina-north/edge-plan.js';
import {routeEdges} from '../src/simulation/campus/flower-route.js';

const [,height,,,ring]=edgeLots.find(([id])=>id===360436);
scene.currentCity={lights:[]};
flowerTower(ring,height);
const cx=-16.366,cy=954.794,limit=.024;
const points=new Map();
for(let i=0;i<scene.v.length;i++){
  const {x,y,z}=scene.v.at(i).p;
  if(Math.abs(z-.453)<.00001&&Math.abs(x-cx)<3.2&&Math.abs(y-cy)<5)
    points.set(x+','+y,{x,y,angle:Math.atan2(y-cy,x-cx)});
}
const rim=[...points.values()].sort((a,b)=>a.angle-b.angle);
assert.equal(rim.length,64);
const sides=rim.map((p,i)=>[p,rim[(i+1)%rim.length]]);
const rows=scene.obstacles.filter(a=>a.left<cx&&a.right>cx).map(a=>{
  const {left,right,bottom,top}=a;
  return {left:Math.fround(left),right:Math.fround(right),bottom:Math.fround(bottom),top:Math.fround(top)};
});
assert.equal(rows.length,164,'adaptive row count');
function distance(x,y){
  let best=Infinity;
  for(const [a,b]of sides){
    const dx=b.x-a.x,dy=b.y-a.y;
    const t=Math.min(1,Math.max(0,((x-a.x)*dx+(y-a.y)*dy)/(dx*dx+dy*dy)));
    best=Math.min(best,Math.hypot(x-a.x-t*dx,y-a.y-t*dy));
  }
  return best;
}
// Every horizontal slice of each face must be fully covered. Within
// each interval the face endpoints vary linearly and active rows stay
// fixed. Testing both limits also covers narrow cracks between rows.
const cuts=[...new Set([...rim.map(p=>p.y),...rows.flatMap(r=>[r.bottom,r.top])])].sort((a,b)=>a-b);
for(let i=1;i<cuts.length;i++){
  const y0=cuts[i-1],y1=cuts[i],mid=(y0+y1)/2;
  const active=rows.filter(r=>r.bottom<mid&&mid<r.top);
  const l=Math.min(...active.map(r=>r.left)),r=Math.max(...active.map(r=>r.right));
  for(const [a,b]of sides){
    if(Math.min(a.y,b.y)>=mid||Math.max(a.y,b.y)<=mid)continue;
    for(const y of [y0,y1]){
      const x=a.x+(b.x-a.x)*(y-a.y)/(b.y-a.y);
      assert(x>=l&&x<=r,'uncovered rim at '+[x,y]);
    }
  }
}
// All row corners lie outside the convex polygon or at its rim.
// Bounding all corners also bounds the entire union of rectangular rows.
let outer=0;
for(const r of rows)for(const x of [r.left,r.right])for(const y of [r.top,r.bottom]){
  const error=distance(x,y);
  assert(error<=limit,'premature corner stop at '+[x,y,error]);
  outer=Math.max(outer,error);
}
const count=2880;
let min=Infinity,max=-Infinity;
for(let i=0;i<count;i++){
  const angle=i*2*Math.PI/count,u=Math.cos(angle),v=Math.sin(angle);
  let lo=0,hi=6;
  for(let j=0;j<32;j++){
    const d=(lo+hi)/2;
    if(collides(cx+u*d,cy+v*d,rows))lo=d;
    else hi=d;
  }
  const gap=distance(cx+u*hi,cy+v*hi)-bodyRadius;
  assert(gap>=0&&gap<=limit,'radial contact '+[i,gap]);
  min=Math.min(min,gap);
  max=Math.max(max,gap);
}
let clear=0;
for(let i=1;i<routeEdges.length;i++)for(let k=-16;k<=16;k++){
  const [x,y]=routeEdges[i-1](k*.05),[u,v]=routeEdges[i](k*.05);
  for(let j=0;j<=80;j++){
    assert(!collides(x+(u-x)*j/80,y+(v-y)*j/80,rows),'pool intrudes into walk');
    clear++;
  }
}
console.log('44 Walmer pool',{rows:rows.length,outer,count,min,max,clear});

// Under the perforated canopy, both side beams must meet the slab.
// Test the soffit actually emitted, with negative-Z faces only. Preserve
// the 20 intentional roof apertures as well as the concrete around them.
const soffit=[];
for(let i=0;i<scene.v.length;i+=3){
 const [a,b,c]=[0,1,2].map(j=>scene.v.at(i+j).p);
 if(![a,b,c].every(q=>Math.abs(q.z-2.779)<.00001))continue;
 const u=b.x-a.x,v=b.y-a.y,s=c.x-a.x,t=c.y-a.y,k=u*t-v*s;
 if(k<0)soffit.push((x,y)=>{
  const r=((x-a.x)*t-(y-a.y)*s)/k,h=(u*(y-a.y)-v*(x-a.x))/k;
  return r>=-1e-9&&h>=-1e-9&&r+h<=1+1e-9;
 });
}
let seals=0,apertures=0;
for(const sign of [-1,1])for(let x=-22.215;x< -18.87;x+=.019){
 for(const d of [1.839,1.865,1.866,1.891,1.919,1.943]){
  assert(soffit.some(covers=>covers(x,954.418+sign*d)),'open beam edge '+[x,d,sign]);
  seals++;
 }
}
for(let j=0;j<4;j++)for(let k=-2;k<=2;k++){
 assert(!soffit.some(covers=>covers(-21.466+.746*j,954.418+.746*k)));
 apertures++;
}
console.log('44 Walmer canopy',{seals,apertures});
