// Toronto street light 129190, parking lot 12129. The former service
// driveway covered the edge of both the lot and the Baldwin lane.
import assert from 'node:assert/strict';
import {prepare} from '../../tools/source.js';
import {scene} from '../../src/engine/geometry/context.js';
import {beginDistrict} from '../../src/world/campus/core/district.js';
import {beverleyGround} from '../../src/world/spadina/beverley-verge.js';
import {stations} from '../../src/world/campus/downtown/streets/stations.js';
import {fabric,streetSurface} from '../../src/simulation/campus/downtown/surfaces.js';
import {streetBlocked} from '../../src/simulation/campus/downtown/street-objects.js';
import {fixtureFoot} from '../../src/simulation/campus/downtown/fixtures.js';
const hits=stations.filter(([role,[x,y]])=>role==='light'&&Math.hypot(x-547.205,y+791.502)<1);
assert.equal(hits.length,1);
const [x,y]=hits[0][1];
assert(Math.hypot(x-547.205,y+791.502)<=.601);
assert.equal(fixtureFoot(x,y),.125);
assert(streetBlocked(x,y,.125));
const points=[[x,y],[546.805,-791.505],[547.205,-791.502]];
for(let i=0;i<128;i++){
 const a=Math.PI*i/64,u=x+.188*Math.cos(a),v=y+.188*Math.sin(a);
 assert.equal(fabric(u,v),'parking');
 assert.equal(streetSurface(u,v),.125);
 points.push([u,v]);
}
for(let i=-28;i<=29;i++){
 const u=549.112-i*.002,v=y+i*.082;
 assert.equal(fabric(u,v),'lane');
 assert(!streetBlocked(u,v,.116));
 points.push([u,v]);
}
prepare('Campus');
beginDistrict();beverleyGround();
const f=Math.fround;
let faces=0;
for(const [k,[name,lo]]of scene.groups.entries()){
 if(!name.startsWith('Beverley · school-side'))continue;
 for(let i=lo;i<(scene.groups[k+1]?.[1]??scene.v.length);i+=3){
  const [[l,b,h],[r,t],[a,d]]=[0,1,2].map(j=>{const p=scene.v.at(i+j).p;return [f(p.x),f(p.y),p.z]});
  if(h<.106||h>.221)continue;
  const area=(r-l)*(d-b)-(t-b)*(a-l);
  if(area<1e-9)continue;
  faces++;
  for(const [p,q]of points){
   const s=((p-l)*(d-b)-(q-b)*(a-l))/area;
   const u=((r-l)*(q-b)-(t-b)*(p-l))/area;
   assert(s<0||u<0||s+u>1,'Uncut apron '+[p,q,h]);
  }
 }
}
assert(faces>1);
console.log('Beverley lane and lamp',points.length,'probes',faces,'legacy faces');
