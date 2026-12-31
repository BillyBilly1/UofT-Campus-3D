// Four overhead lines at the east end of the old Dundas survey.
// Match the contact and messenger endpoints, not just the road limits.
import assert from 'node:assert/strict';
import {prepare} from '../tools/source.js';
import {scene} from '../src/engine/geometry/context.js';
import {beginDistrict} from '../src/world/chinatown/core/district.js';
import {furniture} from '../src/world/chinatown/buildings/furniture.js';
import {cecilExtension} from '../src/world/spadina/corridor-lots.js';
import {east,north} from '../src/simulation/spadina-origin.js';
prepare('Chinatown');
beginDistrict();
furniture();
const ends=[];
for(let i=0;i<scene.v.length;i++){
  const t=scene.v.at(i);
  if(t.rgb===0x302b29 && t.p.x>197.95 && t.p.z<6.3)ends.push(t.p);
}
const boundary=cecilExtension?218:348;
assert.ok(ends.length>0&&ends.every(p=>p.x<boundary+.001));
const near=(x,y,z)=>ends.some(p=>Math.hypot(p.x-x,p.y-y,p.z-z)<.0001);
const tracks=cecilExtension?(await import('../src/world/campus/downtown/streets/rails.js')).tracks:[];
for(const s of [-1,1]){
  const y=-5.5+s*1.54;
  const stop=cecilExtension?198:348;
  for(const z of [5.74,6.14])assert.ok(near(stop,y,z));
  if(cecilExtension){
    const [x,q,,z]=tracks.find(([id])=>id===(s>0?'3345':'3346'))[2][0];
    for(const h of [z,z+.207])assert.ok(near(x-east,q-north,h),'gap at '+[x,q,h]);
  }
}
console.log('505 support/contact handoff',{boundary:boundary+east,ends:ends.length});
