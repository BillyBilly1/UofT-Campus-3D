// Beverley St. Sample the emitted faces so a raised cylinder, a hidden
// underside or the old Baldwin crossing overlap cannot pass as paint.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {supply} from '../src/engine/geometry/input.js';
import {beginDistrict} from '../src/world/campus/core/district.js';
import {scene} from '../src/engine/geometry/context.js';
import {beverleyGround} from '../src/world/spadina/beverley-verge.js';
import {sectionAt} from '../src/simulation/spadina.js';
import {linkRoads} from '../src/simulation/spadina-corridor.js';
for(const name of ['type.mesh','autos.mesh','Campus/context.txt','Campus/materials.txt','Campus/pbr/layers.tsv'])
  supply(name,fs.readFileSync('assets/'+name));
beginDistrict();
beverleyGround();
const ix=scene.groups.findIndex(([name])=>name.startsWith('Beverley · cycle lanes'));
assert(ix>=0);
const shapes=[];
for(const y of [-896.29,-867.38,-838.931,-800.131,-763.036,-724.016])
  for(const s of [-1,1])shapes.push({x:sectionAt(linkRoads[11],y)[0]+s*5.071,y,s,area:0});
let count=0;
for(let i=scene.groups[ix][1];i<(scene.groups[ix+1]?.[1]??scene.v.length);i+=3) {
  const {rgb}=scene.v.at(i);
  if(rgb!==0xeae4d4&&rgb!==0xe2b349)continue;
  const p=[0,1,2].map(j=>scene.v.at(i+j).p);
  if(p.every(a=>a.z>.3))continue; // boards on the temporary boundary fences
  const [a,b,c]=p,at=[a.x,a.y,a.z].join();
  const area=b.sub(a).cross(c.sub(a)).z/2;
  assert(area>1e-7,'inverted or degenerate paint at '+at);
  assert(p.every(a=>a.z>.0045&&a.z<.014),'paint off the road at '+at);
  if(Math.abs(a.z-.009)<1e-5) {
    const ys=p.map(t=>t.y);
    for(const y of [-745.763,-735.033])
      assert(Math.min(...ys)>y+1.327||Math.max(...ys)<y-1.327,'over Baldwin zebra at '+at);
    const x=(a.x+b.x+c.x)/3,t=(a.y+b.y+c.y)/3;
    for(const q of shapes)
      if(Math.abs(x-q.x)<.49&&(t-q.y)*q.s>-.09&&(t-q.y)*q.s<2.51)q.area+=area;
  }
  count++;
}
for(const {x,y,area} of shapes)assert(area>.264&&area<.276,'incomplete diamond or arrow at '+[x,y,area]);
console.log({count,markings:shapes.length});
