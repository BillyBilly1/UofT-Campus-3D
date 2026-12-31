import assert from 'node:assert/strict';
import {inputs} from '../tools/source.js';
import {supply} from '../src/engine/geometry/input.js';
import {gunzipSync} from 'node:zlib';
import {scene} from '../src/engine/geometry/context.js';
import {beginDistrict} from '../src/world/campus/core/district.js';
import {northAprons} from '../src/world/campus/streets/axis/setbacks.js';
import {setbacks} from '../src/simulation/campus/axis-setbacks.js';
import {axisHeight} from '../src/simulation/campus/axis-profile.js';
import {setbackGrade} from '../src/simulation/campus/setbacks.js';
for(const [k,v] of inputs('Campus'))supply(k,k.endsWith('.gz')?gunzipSync(v):v);
beginDistrict();
const start=scene.v.length;
northAprons();
const integral=ring=>ring.reduce((area,[x,y],i)=>{
  const [u,v]=ring[(i+1)%ring.length];
  return area+(x*v-y*u)/2;
},0);
const target=setbacks.pieces.reduce((s,[,rings])=>s+rings.reduce((a,p)=>a+integral(p),0),0);
let area=0,tests=0,walls=0,drives=0,peak=0;
for(let i=start;i<scene.v.length;i+=3){
  const [a,b,c]=[0,1,2].map(j=>scene.v[i+j].p);
  const d=((b.x-a.x)*(c.y-a.y)-(c.x-a.x)*(b.y-a.y))/2;
  if(Math.abs(d)<1e-8){
    assert(Math.max(a.z,b.z,c.z)-Math.min(a.z,b.z,c.z)>.001,'collapsed kerb '+[a.x,a.y]);
    walls++;continue;
  }
  assert(d>0,'flipped street surface');
  if(a.z<0)continue;
  area+=d;
  if(d<.0005)continue;
  for(const [u,v]of [[1/3,1/3],[.2,.18],[.18,.64],[.64,.18]]){
    const [x,y,z]=['x','y','z'].map(k=>a[k]+u*(b[k]-a[k])+v*(c[k]-a[k]));
    const h=axisHeight(x,y),raw=setbackGrade(x,y);
    assert(Number.isFinite(raw)&&Math.abs(h-z)<.0004&&Math.abs(raw-h)<1e-7,
      'Avenue grade '+[x,y,z,h,raw,d]);
    peak=Math.max(peak,Math.abs(h-z));
    if(z>.113&&z<.145)drives++;
    tests++;
  }
}
assert(walls>200&&tests>13000&&drives>3);
assert(target>15000&&Math.abs(area-target)<.15,'lost bay or service pavement '+[area,target]);
for (const [x,y] of [[869.9496,762.2682],[873.1611,762.1644],[873.17,762.51]])
  assert.equal(setbackGrade(x,y),undefined,'Bedford overlap at '+[x,y]);
console.log('Avenue court area, m²',area,{tests,drives,walls,peak});
