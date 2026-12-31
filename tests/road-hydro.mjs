// Check the simplified 700 University entrance using the actual emitted
// triangle positions and collision boxes. The downtown version has its
// own two-level foyer and step traversal suite.
import assert from 'node:assert/strict';
import {gunzipSync} from 'node:zlib';
import {inputs} from '../tools/source.js';
import {supply} from '../src/engine/geometry/input.js';
import {scene} from '../src/engine/geometry/context.js';
import * as locations from '../src/simulation/campus/locations.js';
for(const [name,data] of inputs('Campus'))supply(name,name.endsWith('.gz')?gunzipSync(data):data);
const {beginDistrict}=await import('../src/world/campus/core/district.js');
const {intact}=await import('../src/world/campus/buildings/charles/hydro.js');
const joined=Number.isInteger(locations.cityBase);
beginDistrict();
intact();
const triangles=[];
for(let i=0;i<scene.v.length;i+=3){
  const p=[scene.v.at(i).p,scene.v.at(i+1).p,scene.v.at(i+2).p];
  if(p.every(v=>v.x<886)||p.every(v=>v.y>-458)||p.every(v=>v.z<.10)||p.every(v=>v.z>4.4))continue;
  triangles.push(p);
}
function support(x,y){
  const hits=[];
  for(const [a,b,c] of triangles){
    const u=b.x-a.x,v=b.y-a.y,r=c.x-a.x,s=c.y-a.y,d=u*s-v*r;
    if(Math.abs(d)<1e-7)continue;
    const i=((x-a.x)*s-(y-a.y)*r)/d,j=((y-a.y)*u-(x-a.x)*v)/d;
    if(i>=-1e-5&&j>=-1e-5&&i+j<=1.00001)hits.push(a.z+i*(b.z-a.z)+j*(c.z-a.z));
  }
  return hits;
}
const axes=[[891.126,-464.2],[894.674,-469.893],[898.765,-475.21],[903.358,-480.099],[908.409,-484.513]];
const posts=triangles.filter(t=>t.some(v=>Math.abs(v.z-.207)<.001)&&t.some(v=>Math.abs(v.z-4.023)<.001));
if(!joined){
  assert.equal(posts.length,axes.length*16,'unexpected supports on the entrance path');
  for(const [x,y] of axes){
    const hits=support(x,y);
    assert(hits.some(z=>Math.abs(z-.214)<.001),'footing at '+[x,y]);
    assert(hits.some(z=>z>3.95&&z<3.98),'header at '+[x,y]);
    assert.equal(posts.filter(p=>p.every(v=>Math.abs(Math.hypot(v.x-x,v.y-y)-.092)<.0001)).length,16);
    assert(scene.obstacles.some(q=>q.left<x&&q.right>x&&q.bottom<y&&q.top>y),'collision at '+[x,y]);
  }
}
// The OSM 941031562 approach intersects the original pair of posts.
// Check all faces, including vertical poles with no plan area.
let samples=0;
for(let j=0;j<=100;j++){
  const x=893.04+4.6*j/100,y=-464.83+.64*(x-887.52)/10.66;
  // The older profile lies between a 166 mm plaza and 214 mm sill.
  const floor=joined?1.923:.19;
  assert(support(x,y).some(z=>Math.abs(z-floor)<.025),'footway at '+[x,y]);
  for(const p of triangles){
    if(p.every(a=>a.z<floor+.27)||p.every(a=>a.z>floor+1.84))continue;
    for(let i=0;i<3;i++){
      const a=p[i],b=p[(i+1)%3],u=b.x-a.x,v=b.y-a.y;
      const dz=b.z-a.z,lo=floor+.27,hi=floor+1.84;
      if(Math.max(a.z,b.z)<lo||Math.min(a.z,b.z)>hi)continue;
      const first=dz?Math.max(0,((dz>0?lo:hi)-a.z)/dz):0;
      const last=dz?Math.min(1,((dz>0?hi:lo)-a.z)/dz):1;
      const t=Math.max(first,Math.min(last,((x-a.x)*u+(y-a.y)*v)/(u*u+v*v||1)));
      const z=a.z+t*(b.z-a.z);
      assert(Math.hypot(x-a.x-t*u,y-a.y-t*v)>.24,'portal obstructed at '+[x,y,z]);
    }
  }
  samples++;
}
console.log('Intact Centre entrance', {joined,samples,supportFaces:posts.length});
