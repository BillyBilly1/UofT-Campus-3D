// Check the actual mesh at both edges of each southern weld. On an
// oblique approach, matching the two track centrelines alone is not enough.
import {scene} from '../../src/engine/geometry/context.js';
import {supply} from '../../src/engine/geometry/input.js';
import {beginDistrict} from '../../src/world/campus/core/district.js';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {collegeRail} from '../../src/world/campus/downtown/streets/college.js';
import {rails} from '../../src/world/campus/downtown/streets/rail.js';
import {routes} from '../../src/world/campus/downtown/streets/college-lines.js';
import {supports} from '../../src/world/campus/downtown/streets/college-masts.js';
import {railZ,contactZ} from '../../src/world/campus/downtown/streets/college-profile.js';
import {collegePole} from '../../src/simulation/campus/downtown/college.js';
for(const k of ['type.mesh','Campus/materials.txt','Campus/pbr/layers.tsv'])
  supply(k,readFileSync(new URL('../../assets/'+k,import.meta.url)));
beginDistrict();
collegeRail();
const cut=scene.v.length/3;
rails();
const joints=[690.9541,694.1682,1334.5716,1337.6007];
const line=-434.52,near=[[],[]],wires=[[],[]];
let tiny=0;
for(let i=0;i<scene.v.length;i+=3){
  const a=scene.v.at(i).p,b=scene.v.at(i+1).p,c=scene.v.at(i+2).p;
  const n=b.sub(a).cross(c.sub(a));
  assert(Number.isFinite(n.len()));
  if(i<cut*3&&n.len()<1e-6)tiny++;
  if(Math.min(a.y,b.y,c.y)>line+.12||Math.max(a.y,b.y,c.y)<line-.12)continue;
  const side=i<cut*3?1:0;
  if(a.z>5&&a.z<6.4)wires[side].push([a,b,c]);
  else if(Math.abs(n.z)>1e-10)near[side].push([a,b,c]);
}
assert.equal(tiny,0);
assert.equal(routes.length,10);
const heads=[...new Set(supports.flat().map(p=>p[0]))];
assert.equal(heads.length,60);
for(const [id,x,y] of supports.flat())assert(collegePole(x,y,.182),'post '+id);
function height(faces,x,y,ceiling=Infinity){
  let z=-Infinity;
  for(const [a,b,c] of faces){
    const u=b.sub(a),v=c.sub(a),d=u.x*v.y-u.y*v.x;
    if(Math.abs(d)<1e-12)continue;
    const s=((x-a.x)*v.y-(y-a.y)*v.x)/d;
    const t=((y-a.y)*u.x-(x-a.x)*u.y)/d;
    if(s>=-1e-6&&t>=-1e-6&&s+t<=1.000001){
      const h=a.z+u.z*s+v.z*t;
      if(h<=ceiling)z=Math.max(z,h);
    }
  }
  return z;
}
let checks=0,worst=0,gap=0;
for(const x of joints)for(const region of [0,1]){
  const side=region*2-1;
  for(const step of [.00035,.0017,.0066,.014,.024,.058,.099]){
    const y=line+step*side,top=railZ(x,line);
    for(const sign of [-1,1]){
      for(const mm of [-9,0,15,25,32]){
        const h=height(near[region],x+sign*(.7475+mm/1000),y);
        assert(Math.abs(h-top)<.0024,'rail '+[x,y,mm,sign,h,top]);
        worst=Math.max(worst,Math.abs(h-top));
        checks++;
      }
      const slot=height(near[region],x+sign*.698,y);
      assert(top-slot>.008&&top-slot<.019,'flange '+[x,y,slot]);
    }
    // Ignore the suspension strap over the conductor. Probe the
    // running wire independently of the bearer and clamp hardware.
    const z=contactZ(x,line),h=height(wires[region],x,y,z+.017);
    assert(Math.abs(h-z)<.024,'wire '+[x,y,h,z]);
    gap=Math.max(gap,Math.abs(h-z));
  }
}
console.log('506 College',cut,'triangles,',heads.length,'supports,',
  checks,'head probes, max error mm',+(worst*1000).toFixed(3),'wire crown mm',+(gap*1000).toFixed(3));
