// Run from the root after building Campus. The first checks exercise raw
// authored geometry, the last section loads the game's actual path packet.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { scene } from '../src/engine/geometry/context.js';
import { circleWest, circleWestRoof } from '../src/world/campus/buildings/circle-west.js';
import { southElevation } from '../src/world/campus/buildings/circle-west-daniel.js';
import {
  simcoe,
  alumni,
  approach,
  knoxWest,
  knoxEast,
  landing,
  circleWestSteps,
} from '../src/simulation/campus/circle-west.js';
import { npcEnabled } from '../src/simulation/config.js';
import { load } from './access-audit.mjs';

assert.equal(npcEnabled, false);
scene.currentCity = { lights: [] };
circleWest();
const ranges = scene.groups.slice();
ranges.push(['Wilson south', scene.v.length]);
southElevation();
assert.equal(ranges.length, 5);

// Orthographic ray in facade coordinates. Return the actual distances to
// stone, frame, glass and the interior. Reject a painted wall behind a pane.
function scan(label, f, probes) {
  const index = ranges.findIndex(([name]) => name.includes(label));
  assert.notEqual(index, -1, label);
  const n = ranges[index + 1]?.[1] ?? scene.v.length;
  const hits = probes.map(() => []);
  const u = (p) => (p.x - f.x) * f.c + (p.y - f.y) * f.s;
  const v = (p) => (p.y - f.y) * f.c - (p.x - f.x) * f.s;
  for (let i = ranges[index][1]; i < n; i += 3) {
    const vertex = scene.v[i],
      a = vertex.p,
      b = scene.v[i + 1].p,
      c = scene.v[i + 2].p;
    const x = u(a),
      l = u(b) - x,
      r = u(c) - x;
    const lo = b.z - a.z,
      hi = c.z - a.z;
    const area = l * hi - r * lo;
    if (Math.abs(area) < 1e-8) continue;
    for (let j = 0; j < probes.length; j++) {
      const [at, height] = probes[j],
        du = at - x,
        dh = height - a.z;
      const s = (du * hi - r * dh) / area,
        t = (l * dh - du * lo) / area;
      if (s < 0 || t < 0 || s + t > 1) continue;
      const depth = v(a) * (1 - s - t) + v(b) * s + v(c) * t;
      if (depth >= -1 && depth < 6) hits[j].push([+depth.toFixed(4), vertex.gloss < -5]);
    }
  }
  for (const row of hits) row.sort((a, b) => a[0] - b[0]);
  return hits;
}
const alongX = (x, y) => ({ x, y, c: 1, s: 0 });
const portal = scan('east portal', knoxEast, [
  [0.417, 2.731],
  [0.194, 5.265],
  [6.284, 3.047],
]);
const hall = scan('Simcoe', simcoe, [
  [0.423, 4.755],
  [0.627, 8.633],
  [0.441, 2.474],
]);
const house = scan('Prichard', alumni, [
  [0.266, 2.397],
  [0.276, 6.416],
]);
const west = scan('tower and cloister', knoxWest, [
  [0.158, 2.928],
  [0.118, 8.226],
]);
const wing = scan('Wilson', alongX(482.364, -2.014), [[(61.804 * 16.5) / 18 + 0.173, 6.17]]);
const cloister = scan('tower and cloister', alongX(0, -94.45), [
  [499.954, 1.654],
  [523.257, 1.654],
  [511.751, 0.431],
]);
const visitor = scan('tower and cloister', alongX(538.19, -131.69), [
  [0, 1.652],
  [0.374, 7.642],
]);

for (const hit of [portal[1], portal[2], hall[0], hall[1], ...house, ...west, wing[0], visitor[1]]) {
  assert.equal(hit[0]?.[1], true, 'First intersection should be glazing');
  assert.ok(
    hit.some(([depth, glazed]) => !glazed && depth - hit[0][0] > 1.6),
    'Missing room behind the window',
  );
}
assert.equal(portal[0][0][1], false);
assert.equal(hall[2][0][1], false);
assert.equal(visitor[0].length, 0, 'Visitor Centre opening covered');
assert.deepEqual(cloister.slice(0, 2), [[], []]);
assert.ok(cloister[2].length > 0, 'Missing cloister apron');

const roofs = JSON.parse(readFileSync('assets/Campus/survey/surfaces.json', 'utf8'));
const replaced = [];
for (const { surface, z, polygons } of roofs) {
  if (surface !== 9) continue;
  for (const p of polygons) {
    const tests = p.flat().map(([x, y]) => {
      const v = { x, y };
      return circleWestRoof(v, v, v, z);
    });
    if (!tests.some(Boolean)) continue;
    assert.ok(tests.every(Boolean), 'Partial overlap with adjacent roof');
    replaced.push(Math.round(z * 100));
  }
}
assert.deepEqual(
  replaced.sort((a, b) => a - b),
  [481, 481, 481, 818, 1035, 1311, 1445, 1506, 1921],
);

const { sim, pass, height } = load('Campus');
function walk(start, end) {
  sim.stop();
  sim.player.keys.clear();
  sim.player.jump({ x: start[0], y: start[1], floor: height(...start), yaw: 0, pitch: 0 });
  assert.ok(sim.plan(...end) > 1, 'No route to ' + end);
  const target = sim.preview.points.at(-1);
  assert.ok(Math.hypot(target.x - end[0], target.y - end[1]) < 0.72, 'Guide snapped away from ' + end);
  const length = sim.routeLength();
  sim.follow();
  sim.sim.boxes.length = sim.sim.fixed;
  for (let i = 0; sim.player.itinerary.active() && i < Math.ceil((length + 6) * 60); i++) {
    sim.player.fast = true;
    sim.player.advance(1 / 60, sim.sim.boxes);
  }
  assert.ok(Math.hypot(sim.player.p.x - target.x, sim.player.p.y - target.y) < 0.05, 'Could not finish ' + end);
  return length;
}
function spot(f, u, v) {
  return [f.x + u * f.c - v * f.s, f.y + u * f.s + v * f.c];
}
let total = 0;
for (const [stop, f] of [
  [181, knoxEast],
  [182, simcoe],
  [183, alumni],
  [184, knoxWest],
]) {
  assert.equal(sim.jump(stop - 1), 1, 'M' + stop);
  const eye = sim.player.p;
  const distance = Math.hypot(eye.x - f.x, eye.y - f.y);
  assert.ok(distance > 10 && distance < 25, 'Wrong arrival point M' + stop);
  const edge = f === knoxWest ? approach.edge : f.edge;
  for (const u of [-0.78, 0.78]) {
    let prev = 0;
    for (let v = edge + 0.015; v < -0.65; v += 0.061) {
      const p = spot(f, u, v);
      assert.ok(pass(...p), 'Obstruction at ' + p);
      const level = circleWestSteps(...p);
      assert.ok(level >= prev && Math.abs(level - height(...p)) < 1e-5, 'Uneven step at ' + p);
      prev = level;
    }
    assert.ok(landing(f) - prev < 0.055, 'Failed to reach the top landing');
    const start = spot(f, u, edge - 0.92),
      end = spot(f, u, -0.64);
    assert.ok(pass(...start) && pass(...end), 'No room for approach M' + stop);
    total += walk(start, end);
  }
  assert.equal(pass(...spot(f, 0.55, 0.155)), false, 'Door should be closed M' + stop);
}
assert.ok(pass(538.19, -132.49), 'Visitor Centre should remain approachable');
assert.equal(pass(510.25, -106.79), false, 'Courtyard fountain missing');
for (const x of [500, 523]) total += walk([x, -87], [x, -97]);
// From the public eastern walk reach the court through the actual arcade.
total += walk([562.62, -90.81], [508, -108]);
for (const p of [
  [507.62, -126],
  [488, -90],
  [537, -53],
  [547, -161],
  [526, -18],
  [522, 4],
])
  assert.equal(pass(...p), false, 'Closed interior should be outside the guide at ' + p);
console.log(
  'West campus',
  scene.v.length / 3,
  'triangles, 10 window sections, 9 obsolete roofs and 11 guided walks totalling',
  total.toFixed(1),
  'm.',
);
