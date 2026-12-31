// Trace horizontal sections through the assembled library, including all
// five groups. A second wing must not seal a first wing's window or soffit.
import assert from 'node:assert/strict';
import { scene } from '../src/engine/geometry/context.js';
import { gerstein } from '../src/world/campus/buildings/gerstein.js';
import { firstGerstein } from '../src/simulation/campus/traffic.js';

scene.currentCity = { lights: [] };
gerstein();
assert.equal(scene.groups.length, 5);
const probes = [];
// X along a west-facing sight line, Y for the south-facing ones.
function check(name, axis, direction, edge, at, z, reach = 8) {
  const p = { name, axis, direction, edge, at, z, reach, hits: [] };
  probes.push(p);
  return p;
}
const shutter = check('left moving leaf', 'x', 1, 735, -71.74, 2.432, 24);
const right = check('right moving leaf', 'x', 1, 735, -72.465, 2.434, 24);
const high = check('entrance fanlight', 'x', 1, 735, -72.68, 6.571, 16);
const west = check('west reading window', 'x', 1, 736, -52.658, 5.83, 8);
const north = check('north reading window', 'y', -1, -37, 760.379, 5.42, 8);
const basement = check('north basement', 'y', -1, -37, 760.378, 1.44, 6);
const cantilever = check('Morrison oriel', 'y', -1, -29.81, 789.179, 8.432, 8);
const underside = check('Morrison recess', 'y', -1, -29.81, 789.179, 2.048, 8);
const stacks = check('leaded stacks', 'y', -1, -108, 797.83, 4.687, 5);
const centre = check('through three arches', 'y', 1, -117, 756.586, 2.166, 28);
const doorA = check('link north mouth', 'y', -1, -110, 810.653, 2.263, 17);
const doorB = check('link south mouth', 'y', 1, -129, 800.976, 2.23, 12);

for (let i = 0; i < scene.v.length; i += 3) {
  const vertex = scene.v[i],
    a = vertex.p,
    b = scene.v[i + 1].p,
    c = scene.v[i + 2].p;
  const lo = Math.min(a.z, b.z, c.z),
    hi = Math.max(a.z, b.z, c.z);
  if (hi - lo < 1e-5) continue;
  for (const p of probes) {
    if (p.z < lo || p.z > hi) continue;
    const k = p.axis === 'x' ? 'y' : 'x';
    if (p.at < Math.min(a[k], b[k], c[k]) || p.at > Math.max(a[k], b[k], c[k])) continue;
    const u = b[k] - a[k],
      v = c[k] - a[k],
      h = b.z - a.z,
      g = c.z - a.z;
    const det = u * g - v * h;
    if (Math.abs(det) < 1e-9) continue;
    const s = ((p.at - a[k]) * g - (p.z - a.z) * v) / det,
      t = ((p.z - a.z) * u - (p.at - a[k]) * h) / det;
    if (s < 0 || t < 0 || s + t > 1) continue;
    const axis = p.axis,
      d = (a[axis] * (1 - s - t) + b[axis] * s + c[axis] * t - p.edge) * p.direction;
    if (d >= 0 && d < p.reach)
      p.hits.push({ depth: +d.toFixed(3), tag: +vertex.gloss.toFixed(3), joint: vertex.joint });
  }
}
for (const p of probes) {
  p.hits.sort((a, b) => a.depth - b.depth);
  console.log(
    p.name,
    p.hits.slice(0, 4).map((h) => [h.depth, h.tag, h.joint]),
  );
}
for (const [section, depth] of [
  [high, 12],
  [west, 5],
  [north, 5],
  [basement, 1.8],
  [cantilever, 5.7],
  [underside, 1.3],
  [stacks, 0.64],
]) {
  const [glass, back] = section.hits;
  assert(glass?.tag < -5, section.name + ' is occluded');
  assert(back && back.tag > -5 && back.depth - glass.depth > depth, section.name + ' room depth');
}
for (const [p, joint] of [
  [shutter, firstGerstein],
  [right, firstGerstein + 1],
]) {
  assert.equal(p.hits.length, 1, 'Blocked foyer behind ' + p.name);
  assert.equal(p.hits[0].joint, joint);
  assert.equal(p.hits[0].tag, -7.47);
}
assert(underside.hits[0].depth - cantilever.hits[0].depth > 4, 'Cantilever recess');
assert.equal(centre.hits.length, 0, 'Aisle sight line');
assert(doorA.hits[0]?.depth > 14 && doorA.hits[0]?.depth < 15, 'North opening or back wall');
assert(doorB.hits[0]?.depth > 8 && doorB.hits[0]?.depth < 10, 'South opening or back wall');
console.log(
  'Gerstein',
  probes.length,
  'sections including both hinged leaves, both passage openings and the clear reading aisle passed',
);
