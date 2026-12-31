// Inspect packed Campus triangles, including the narrow concrete loading
// ramps excluded by asphalt-only masks. Compare the actual two planes
// over their intersection, not just their vertices or bounding boxes.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {addRanges,campusTriangles} from '../tools/campus-triangles.js';
import {collegeBays} from '../src/simulation/spadina-college-lane.js';

const read=p=>fs.readFileSync(p,'utf8');
const load=k=>JSON.parse(read('.cache/'+k+'.json'));
const spans=new Map(), groups=load('Campus-groups'), ground=[], decks=[];
const asphalt=new Set([0x565658,0x535456,0x555356,0x525253]);
const concrete=0xb3a99c, service=0x585a5c;
for (const [i,{name,bounds}] of groups.entries()) {
  if(bounds[1]>-408 || bounds[4]<-594)continue;
  if(name.includes('UTSG / public path network') ||
    (name.startsWith('Kensington / ') && (name.includes('block ground') || name.includes('road & walk'))))
    addRanges(spans,groups[i],i);
}
const side=([x,y],[u,v],[a,b])=>(u-x)*(b-y)-(v-y)*(a-x);
const area=p=>p.slice(2).reduce((sum,q,j)=>sum+side(p[0],p[j+1],q),0)/2;
for(const {p,indices,rgb,runs} of campusTriangles(read,load('Campus'),spans)) {
  for(const [id,start,end] of runs) {
    const terrain=groups[id].name.includes('UTSG / public path network');
    for(let j=start;j<end;j+=3){
      const color=rgb[indices[j]]&0xffffff;
      if(!terrain && !asphalt.has(color) && color!==concrete && color!==service)continue;
      const points=[0,1,2].map(k=>{
        const n=3*indices[j+k];
        return [p[n],p[n+1],p[n+2]];
      });
      const xs=points.map(a=>a[0]),ys=points.map(a=>a[1]);
      if(Math.min(...ys)>-408 || Math.max(...ys)<-594 || area(points)<1e-8)continue;
      const [a,b,c]=points,det=side(a,b,c);
      const z=q=>a[2]+((b[2]-a[2])*side(c,a,q)+(c[2]-a[2])*side(a,b,q))/det;
      (terrain?ground:decks).push({points,z,color,id,l:Math.min(...xs),r:Math.max(...xs),b:Math.min(...ys),t:Math.max(...ys)});
    }
  }
}
function clip(poly,test){
  const result=[];
  for(const [i,p] of poly.entries()){
    const q=poly[(i+1)%poly.length],a=test(p),b=test(q);
    if(a>=0)result.push(p);
    if(a*b<0)result.push([p[0]+(q[0]-p[0])*a/(a-b),p[1]+(q[1]-p[1])*a/(a-b)]);
  }
  return result;
}
for(const [apron,color] of [[true,concrete],[false,service]]){
  const drawn=decks.filter(d=>d.color===color).reduce((sum,d)=>sum+area(d.points),0);
  const required=collegeBays.filter(b=>b.apron===apron).reduce((sum,b)=>sum+area(b.ring),0);
  assert(Math.abs(drawn-required)<.005,'Missing or repeated approach '+[apron,drawn,required]);
}
let pairs=0,covered=0,worst=0,issue;
for(const d of decks)for(const g of ground){
  if(d.l>=g.r || d.r<=g.l || d.b>=g.t || d.t<=g.b)continue;
  pairs++;
  let polygon=d.points;
  for(const [i,p] of g.points.entries())polygon=clip(polygon,q=>side(p,g.points[(i+1)%3],q));
  polygon=clip(polygon,q=>g.z(q)-d.z(q)+.0008);
  const size=area(polygon);
  if(size<=0)continue;
  covered+=size;
  if(size>worst){
    worst=size;
    const [x,y]=polygon[0];
    issue={severity:'error',type:'terrain-over-approach',name:groups[d.id].name,
      other:groups[g.id].name,x,y,color:g.color.toString(16),
      above:Math.max(...polygon.map(q=>g.z(q)-d.z(q)))};
  }
}
assert(decks.length>100 && ground.length>100 && pairs>100);
if (issue && covered<.01 && worst<.002) issue.severity='rounding';
console.log({ground:ground.length,decks:decks.length,pairs,covered,worst,issue});
assert(covered<.01 && worst<.002,'Campus terrain crosses a south-side approach');
