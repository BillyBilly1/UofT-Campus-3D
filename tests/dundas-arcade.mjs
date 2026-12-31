// The Dundas West arcade has one uninterrupted step edge around its
// exposed shops. Inspect the emitted triangles, including the shared wall.
import assert from 'node:assert/strict';
import {prepare} from '../tools/source.js';
import {scene,group} from '../src/engine/geometry/context.js';
import {beginDistrict} from '../src/world/campus/core/district.js';
import {dundas250} from '../src/world/campus/buildings/axis-medical/dundas.js';

prepare('Campus');
beginDistrict();
dundas250();
group('end');
const line=new Map(),stone=new Map();
const point=p=>[p.x,p.y];
const side=([x,y],[u,v],[a,b])=>(u-x)*(b-y)-(v-y)*(a-x);
for(let i=scene.groups[0][1];i<scene.groups.at(-1)[1];i+=3){
  const {rgb}=scene.v.at(i);
  if(rgb!==0xe4b53b && rgb!==0xc2b8a5)continue;
  const yellow=rgb===0xe4b53b;
  const q=[0,1,2].map(k=>scene.v.at(i+k).p);
  if(q.some(p=>Math.abs(p.z-(yellow?.226:.215))>1e-6))continue;
  const tri=q.map(point), edges=yellow?line:stone;
  assert.ok(side(...tri)>1e-6,'inverted or collapsed arcade ledge');
  for(let j=0;j<3;j++){
    const a=tri[j],b=tri[(j+1)%3],key=[a.join(),b.join()].sort().join('/');
    const old=edges.get(key);
    if(old)assert.deepEqual(old,[b,a],'two ledges facing the same way');
    if(old)edges.delete(key);else edges.set(key,[a,b]);
  }
}
assert.equal(line.size,48,'23 exposed edges with two end caps at the main door');
assert.equal(stone.size,48,'stone has the same perimeter as the nosing');
let common=0;
for(const [key,[a,b]] of line){
  if(!stone.has(key))continue;
  assert.deepEqual(stone.get(key),[b,a]);
  common++;
}
assert.equal(common,23,'all stone landings meet the warning strip');
const boundaries=[...new Map([...line,...stone]).values()];
for(const [a,b] of boundaries)for(const [c,d] of boundaries){
  if(side(a,b,c)*side(a,b,d)<-1e-11 && side(c,d,a)*side(c,d,b)<-1e-11)
    assert.fail('intersecting landing edges at '+a+' / '+c);
}
console.log('250 Dundas W',common,'joined bays');
