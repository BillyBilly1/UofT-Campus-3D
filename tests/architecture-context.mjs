import { roofSlate } from '../src/engine/materials/masonry.js';
// Local context and rear wings can be checked without a build.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { supply } from '../src/engine/geometry/input.js';
import { scene } from '../src/engine/geometry/context.js';
import { beginDistrict } from '../src/world/campus/core/district.js';
import { Plan, mass, survey, context } from '../src/world/campus/buildings/context.js';
import { V } from '../src/engine/geometry/math.js';
import { lots } from '../src/world/campus/buildings/house-lots.js';
import { palette, rearWing } from '../src/world/campus/buildings/house-facades.js';
for (const name of ['type.mesh', 'autos.mesh', 'Campus/materials.txt', 'Campus/pbr/layers.tsv', 'Campus/context.txt'])
  supply(name, readFileSync('assets/' + name));
beginDistrict();
const houses = { sites: 0, windows: 0, doors: 0, triangles: 0 };
for (const p of lots) {
  const w = p.facing();
  scene.v.length = scene.obstacles.length = 0;
  rearWing(p, w, palette(p));
  assert.equal(scene.obstacles.length, 2, p.no + ' false side obstruction');
  const depths = [];
  let count = 0;
  for (let i = 0; i < scene.v.length; i += 3) {
    const a = scene.v[i],
      b = scene.v[i + 1],
      c = scene.v[i + 2];
    const area = b.p.sub(a.p).cross(c.p.sub(a.p)).len();
    assert.ok(area > 1e-9, 'Zero area on ' + p.no);
    if (a.gloss !== -6 && a.gloss !== -7) continue;
    const q = a.p.sub(w.root);
    const d = q.x * w.out.x + q.y * w.out.y;
    if (d < 0.22 - p.length()) depths.push(d + p.length());
    count++;
  }
  assert.equal(depths.length, 10, 'Four windows and one glazed door ' + p.no);
  assert.equal(count % 2, 0);
  assert.ok(depths.every((d) => d > 0.106 && d < 0.126));
  houses.doors++;
  houses.windows += count / 2 - 1;
  houses.triangles += scene.v.length / 3;
  houses.sites++;
}
scene.v.length = scene.obstacles.length = 0;
survey();
context();
// A missing drawing must never fall back to generated windows. Verify
// the replacements in the built geometry, including the shop entrances.
const unknown = new Plan(-10, 12, -999, -985, 0, 9, [new V(-999,0),new V(-999,9),new V(-985,9),new V(-985,0)]);
assert.throws(()=>mass(unknown, [unknown], {view:()=>0}), /No elevation for Campus parcel -10/);
const nearby = {windows:0,shops:0};
// The continuous lower aprons have been replaced with full-height
// mansards. Check both triangles in every long strip between dormers,
// on all three garden elevations. Also require actual upper glazing.
const courtFaces = [0,0,0], atticPanes=[0,0,0];
for (let i = 0; i < scene.v.length; i += 3) {
  const a = scene.v[i].p, b = scene.v[i + 1].p, c = scene.v[i + 2].p;
  if (a.x > -52 && a.x < 89 && a.y > 190 && a.y < 222) {
    if (scene.v[i].gloss === -7 && a.z>3.7) nearby.windows++;
    if (scene.v[i].gloss === -6 && a.z<3.3) nearby.shops++;
  }
  if (a.x < 485 || a.x > 518 || a.y < 162 || a.y > 210) continue;
  const p = a.add(b).add(c).scale(1/3);
  const wall = p.y < 167.4 && p.x > 491 ? 0 : p.y > 205.51 && p.x > 491 ? 2 :
    p.x < 491.48 && p.x > 488 && p.y > 166.98 && p.y < 205.97 ? 1 : -1;
  if (wall < 0) continue;
  if (p.z > 9.31 && p.z < 11.28 && scene.v[i].gloss === -7) ++atticPanes[wall];
  if (Math.abs(scene.v[i].gloss-roofSlate) > 1e-6) continue;
  if (Math.abs(Math.min(a.z, b.z, c.z) - 8.98) > 0.001) continue;
  if (Math.abs(Math.max(a.z, b.z, c.z) - 13.197) > 0.001) continue;
  const n = b.sub(a).cross(c.sub(a)).unit();
  assert.ok(n.z > 0.45 && n.x*(504-p.x)+n.y*(187-p.y)>7, 'Whitney courtyard roof normal');
  ++courtFaces[wall];
}
for (let i=0;i<3;i++) {
  assert.ok(courtFaces[i] >= 16, 'Missing pitched roof over court '+i+' '+courtFaces);
  assert.ok(atticPanes[i] >= 32, 'Missing dormers over court '+i+' '+atticPanes);
}
assert.ok(nearby.windows > 80 && nearby.shops > 12,JSON.stringify(nearby));
console.log(JSON.stringify({ houses, nearby, courtFaces, atticPanes }, null, 2));
