// The former common ridge was set half way between street wall and the
// end of the rear extension, leaving a flat shelf facing the street.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {supply} from '../src/engine/geometry/input.js';
import {scene} from '../src/engine/geometry/context.js';
import {beginDistrict} from '../src/world/campus/core/district.js';
import {spadinaLink} from '../src/world/campus/spadina-link/index.js';

for(const name of ['Campus/materials.txt','Campus/pbr/layers.tsv'])
  supply(name,readFileSync('assets/'+name));
beginDistrict();
const cases=[
  [140914,-840.4,9.28,[244.6,255.08,259.64,267.07]],
  [140916,-727.59,10.37,[255.9,264,268.25,275.31]],
];
for(const [id,front,minZ,expected]of cases){
  const start=scene.v.length;
  spadinaLink('Link / '+id);
  const facets=[];
  for(let k=start;k<scene.v.length;k+=3){
    const [a,b,c]=[0,1,2].map(i=>scene.v.at(k+i).p);
    const n=b.sub(a).cross(c.sub(a));
    assert(Number.isFinite(n.len())&&n.len()>1e-9,'invalid triangle');
    if(n.z<1.2||Math.abs(n.x)<1.1)continue;
    const high=[a,b,c].filter(p=>p.z>=minZ&&p.y<front);
    if(high.length===1)facets.push([high[0],n.x]);
  }
  for(const x of expected)for(const side of [-1,1]){
    assert(facets.some(([p,n])=>Math.abs(p.x-x)<.12&&n*side>0),
      id+' missing upward face on side '+side+' around '+x);
  }
  console.log(id,'checked both slopes at',expected.length,'front ridges');
}
const start=scene.v.length;
spadinaLink('Link / 140895');
let atStreet=0;
for(let k=start;k<scene.v.length;k+=3) {
  const [a,b,c]=[0,1,2].map(i=>scene.v.at(k+i).p);
  const n=b.sub(a).cross(c.sub(a));
  if(n.z>0&&n.x>.28*n.z&&Math.max(a.x,b.x,c.x)>222&&Math.max(a.z,b.z,c.z)>6.6)
    atStreet+=n.z*.5;
}
console.log('Glasgow street slope projected area of outer panels',atStreet);
assert(atStreet>25,'missing street roof slope over Glasgow');
