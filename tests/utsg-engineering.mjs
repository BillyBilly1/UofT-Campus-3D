import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Ray, ShapeUtils, Vector2, Vector3 } from 'three';
import { supply } from '../src/engine/geometry/input.js';
import { scene } from '../src/engine/geometry/context.js';
import { beginDistrict } from '../src/world/campus/core/district.js';
import { surveyedBuildings, selectProject } from '../src/world/campus/buildings/survey/buildings.js';
import { frontageIndex } from '../src/world/campus/buildings/trail-frontage.js';
import { collegeLabProjects, supersededMcCaulRoof } from '../src/world/campus/buildings/survey/college-labs.js';
import { engineeringEntrances } from '../src/world/campus/buildings/engineering.js';
import { activePlans, survey } from '../src/world/campus/buildings/context.js';

for (const f of ['type.mesh','autos.mesh','Campus/materials.txt','Campus/pbr/layers.tsv','Campus/context.txt'])
  supply(f,readFileSync('assets/'+f));
beginDistrict();
survey();
const owners = new Set();
for (const project of collegeLabProjects) for (const id of project[2]) {
  assert(!owners.has(id), 'duplicate laboratory project '+id);
  owners.add(id);
}
for (const {id} of activePlans()) {
  assert(!(id>=138640 && id<=138658) && !owners.has(id), 'second city solid '+id);
}
const data = name => JSON.parse(readFileSync('assets/Campus/survey/'+name+'.json'));
const rows = data('facades').map(row=>row.map(Math.fround)).filter(row=>owners.has(row[8]));
assert.deepEqual(new Set(rows.map(row=>row[8])), owners);
for (const row of rows) assert(collegeLabProjects.includes(selectProject(row)), 'lost survey owner '+row[8]);

// Exercise actual survey dispatch, including coincident station selection.
surveyedBuildings(rows,frontageIndex(rows));
engineeringEntrances();
for (const [name] of collegeLabProjects) assert.equal(scene.groups.filter(g=>g[0]===name).length,1,name);

// A ray through the middle of a glazed bay must see exactly one skin.
// Limit the ray to the thickness of the wall, excluding interior fixtures.
const probes = [
  ['Wallberg', [590.592,-380.2,3.491],[0,1,0],1.237],
  ['Pratt', [623.55,-318.97,1.68],[0,-1,0],1.48],
  ['Press', [574.66,-308.35,1.68],[-1,0,0],1.11],
  ['256 upper', [684.3,-460.35,8.133],[-1,0,0],1.19],
  ['256 entrance', [684.9,-475.60,1.59],[-1,0,0],1.9],
  ['Fleming walkway entrance', [590.373,-311.21,7.68],[0,-1,0],0.67],
].map(([name,origin,dir,len])=>({name,ray:new Ray(new Vector3(...origin),new Vector3(...dir)),len,hits:[]}));
const p = new Vector3(), a=new Vector3(), b=new Vector3(), c=new Vector3();
let clearance=Infinity;
for (let i=0;i<scene.v.length;i+=3) {
  const v=scene.v[i];
  a.copy(v.p); b.copy(scene.v[i+1].p); c.copy(scene.v[i+2].p);
  assert(Math.abs(v.n.len()-1)<1e-5 && v.p.sub(scene.v[i+1].p).cross(v.p.sub(scene.v[i+2].p)).len()>1e-9);
  if(a.x>588&&a.x<593&&a.y> -310&&a.y< -296)clearance=Math.min(clearance,a.z);
  for(const {ray,len,hits} of probes) {
    if(ray.intersectTriangle(a,b,c,false,p) && p.distanceTo(ray.origin)<len)hits.push(v.gloss);
  }
}
assert(clearance>5.8&&clearance<6);
for (const {name,hits} of probes) {
  assert(hits.length===1 && [-6,-7,-8].includes(hits[0]),name+' wall / glass hits '+hits);
}

const discarded = {};
for (const {surface,z,polygons} of data('surfaces')) {
  if (surface!==9 || ![11.08,15.60,14.56].some(h=>Math.abs(z-h)<0.001))continue;
  for (const [ring] of polygons) {
    const plan=ring.map(([x,y])=>new Vector2(x,y));
    for (const [i,j,k] of ShapeUtils.triangulateShape(plan,[])) {
      if (supersededMcCaulRoof(plan[i],plan[j],plan[k],z)) {
        const key=z.toFixed(2);
        discarded[key]=(discarded[key]??0)+1;
      }
    }
  }
}
assert.deepEqual(discarded,{'11.08':6,'15.60':10,'14.56':2});
console.log({frontages:rows.length,triangles:scene.v.length/3,clearance,discarded});
