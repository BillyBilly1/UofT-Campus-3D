import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { scene, M } from '../src/engine/geometry/context.js';
import { V } from '../src/engine/geometry/math.js';
import { footprint, addExtensions, triangulate, interior } from '../src/world/chinatown/buildings/laneway-envelope.js';
import { lanewayBlock } from '../src/world/chinatown/buildings/laneway.js';
import { extensions } from '../src/world/chinatown/buildings/laneway-sites.js';
import { dragonParcel } from '../src/world/chinatown/buildings/dragon-city.js';

scene.currentCity = { lights: [] };
const source = readFileSync('assets/Chinatown/context.txt', 'utf8').trim().split('\n');
const sites = source.map((line) => {
  const [id, h, n, ...p] = line.trim().split(/\s+/).map(Number);
  assert.equal(p.length, 2 * n);
  return footprint(
    id,
    h,
    Array.from({ length: n }, (_, i) => new V(p[i * 2], p[i * 2 + 1])),
    new M(0x57676a, -1),
  );
});
addExtensions(sites);
const totals = {
  original: source.length,
  clippedOutlines: extensions.length,
  extraIds: new Set(extensions.map((e) => e[0])).size,
  sites: sites.length,
  roofs: 0,
  extensionArea: 0,
  roofArea: 0,
  maxAreaError: 0,
  contextTriangles: 0,
  glassTriangles: 0,
  sitesWithGlass: 0,
};
for (const site of sites) {
  const p = site.ring;
  const expected = p.reduce((s, v, i) => s + p.at(i - 1).cross(v).z, 0) / 2;
  assert.ok(expected > 0, 'Invalid perimeter winding or area ' + site.id);
  const triangles = triangulate(site);
  let area = 0;
  for (const [i, j, k] of triangles) {
    const twice = p[j].sub(p[i]).cross(p[k].sub(p[i])).z;
    assert.ok(twice >= -1e-7, 'Reversed triangle ' + site.id);
    const centroid = p[i]
      .add(p[j])
      .add(p[k])
      .scale(1 / 3);
    if (twice > 0.002) assert.ok(interior(site, centroid.x, centroid.y), 'Roof outside perimeter ' + site.id);
    area += twice * 0.5;
  }
  const error = Math.abs(expected - area);
  assert.ok(error < 0.01, 'Mismatch between roof and survey area ' + site.id + ' ' + error);
  totals.maxAreaError = Math.max(totals.maxAreaError, error);
  totals.roofArea += area;
  if (!site.paint) totals.extensionArea += area;
  totals.roofs++;
  scene.v.length = 0;
  lanewayBlock(site, sites);
  let panes = 0;
  for (let i = 0; i < scene.v.length; i += 3) {
    if (scene.v[i].gloss <= -6) panes++;
    assert.ok(Number.isFinite(scene.v[i].p.len()), 'Nonfinite position ' + site.id);
  }
  if (panes) totals.sitesWithGlass++;
  totals.glassTriangles += panes;
  totals.contextTriangles += scene.v.length / 3;
}
assert.equal(totals.roofs, totals.sites);
assert.ok(totals.glassTriangles > 1500);
for (let x = 52; x < 144; x += 0.17)
  assert.ok(!sites.some((s) => interior(s, x, 50.8)), 'North service lane obstructed');
for (let y = 4; y < 70; y += 0.17) assert.ok(!sites.some((s) => interior(s, 60.57, y)), 'Alley interrupted');
for (const [x, y] of [
  [142, -49],
  [25, 58],
])
  assert.ok(sites.some((s) => interior(s, x, y)));
scene.v.length = 0;
dragonParcel({ a: -33.5, b: -25, h: 8.3 });
let upper = 0,
  ground = 0;
for (let i = 0; i < scene.v.length; i += 3) {
  const p = scene.v[i].p;
  if (scene.v[i].gloss <= -6 && Math.abs(Math.hypot(p.x + 28.756, p.y + 22.128) - 3.716) < 0.02) {
    if (p.z > 4) upper++;
    else ground++;
  }
}
assert.equal(ground, 46);
assert.equal(upper, 48);
totals.cylinderGlassTriangles = { ground, upper };
console.log(JSON.stringify(totals, null, 2));
