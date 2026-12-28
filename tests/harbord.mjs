// Independent mesh sections in world space. An intact municipal cap
// across the arcade would pass a simple facade or triangle count test.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { makeSkyData } from '../src/engine/renderer/horizon-data.js';
import { scene } from '../src/engine/geometry/context.js';
import { graduateHouse } from '../src/world/campus/buildings/quad/west/graduate-house.js';
import { glenCottage } from '../src/world/campus/buildings/quad/west/glen-cottage.js';
import { learning } from '../src/world/campus/buildings/quad/west/learning.js';
import { harbordSite } from '../src/world/campus/buildings/quad/west/harbord-site.js';
import { westPassage, westLevel } from '../src/simulation/campus/quad-west.js';
import { contextRoof, contextWall } from '../src/world/campus/buildings/quad/west/index.js';

scene.currentCity = { lights: [] };
graduateHouse();
glenCottage();
learning();
harbordSite();
const sections = [
  // x, y, lower and upper limits on the highest surface in metres
  [167.3, 209.2, 26, 26.4], [175.7, 225.3, 20.3, 20.5], [198, 228, 31, 31.3],
  [171.13, 253, 20, 26.5], [186.13, 253.07, 0.17, 0.2], [189, 274, 11.6, 11.8],
  [204.56, 254, 27.9, 28.1], [222.4, 280.8, 8.5, 8.8], [221.34, 286.13, 4.1, 4.8],
  [220.15, 271, 3.62, 3.8], [229.8, 278.1, 8, 8.3], [236, 276, 12, 12.3],
  [239.5, 285.36, 8.7, 9], [255.3, 282.75, 4.1, 4.2], [255.03, 273.24, 8, 8.3],
  [253.31, 266.33, 4.1, 4.3], [223.3, 258.62, 3.4, 3.6], [231.4, 221.96, 0.16, 0.19],
].map(([x,y,lo,hi])=>({x,y,lo,hi,z:-Infinity}));
for (let i=0; i<scene.v.length; i+=3) {
  const a=scene.v.at(i).p,b=scene.v.at(i+1).p,c=scene.v.at(i+2).p;
  const u=b.sub(a),v=c.sub(a),d=u.x*v.y-u.y*v.x;
  assert(Number.isFinite(d+a.z+b.z+c.z));
  if (Math.abs(d)<1e-8) continue;
  for (const p of sections) {
    const x=p.x-a.x,y=p.y-a.y,s=(x*v.y-y*v.x)/d,t=(u.x*y-u.y*x)/d;
    if (s>=0 && t>=0 && s+t<=1) p.z=Math.max(p.z,a.z+s*u.z+t*v.z);
  }
}
for (const p of sections) assert(p.z>=p.lo&&p.z<=p.hi, JSON.stringify(p));
for(const id of [137806,...Array.from({length:13},(_,i)=>138802+i)]){
  assert(contextWall(null,id) && contextRoof({id}));
}
for (const [x,y] of [[170,253],[186,253],[230,221],[241,285.63],[224.33,285.6]]) {
  assert.equal(westPassage(x,y),false,[x,y].join());
  assert(westLevel(x,y)>0);
}
for (const [x,y] of [[170,264],[222,258],[238,284.5],[224.33,284.98],[248.7,216],[258.4,226]]) {
  assert.equal(westPassage(x,y),true,[x,y].join());
}
// The background pass must use the new survey silhouette alone.
const sky = JSON.parse(readFileSync('assets/skyline.json', 'utf8')).Campus;
const rows = sky.rows.filter(([id]) => id >= 138806 && id <= 138814);
assert.equal(rows.length, 4);
const project = (rows) => makeSkyData('Campus', { Campus: { ...sky, rows } }).positions;
assert.deepEqual(project(rows), project([]));
console.log('Harbord',scene.groups.length,'groups,',sections.length,'sections and entrance checks passed');
