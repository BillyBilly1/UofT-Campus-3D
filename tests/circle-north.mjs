// Run from the project root following a Campus build. Check both the
// procedural architecture and the controller driven from the offline data.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { load } from './access-audit.mjs';
import { prepare } from '../tools/source.js';
import { scene } from '../src/engine/geometry/context.js';
import { beginDistrict } from '../src/world/campus/core/district.js';
import { universityCollege } from '../src/world/campus/buildings/trail-college.js';
import { soldiers } from '../src/world/campus/buildings/trail-hart.js';
import { belfryTower } from '../src/world/campus/buildings/clock.js';
import { northWall, northRoof } from '../src/world/campus/buildings/circle-north-mask.js';
import { upperPane } from '../src/world/campus/buildings/interiors.js';
import { firstCollege } from '../src/simulation/campus/traffic.js';

const near = (actual, expected, error, message = '') =>
  assert(Math.abs(actual - expected) <= error, message + ' ' + actual + ' vs ' + expected);

const survey = JSON.parse(readFileSync('assets/Campus/survey/facades.json', 'utf8'));
const filtered = new Set();
for (const [x, y, u, v, , , , , oid] of survey) {
  if (northWall(oid, { x, y }, { x: u, y: v })) {
    assert(x > 568 && x < 690 && y > -13 && y < 89, 'mask outside University College');
    filtered.add(oid);
  }
}
assert.deepEqual([...filtered].sort(), [138597, 138598, 138607, 138608, 138609]);
const corner = [
  { x: 578.29, y: 15.8 },
  { x: 593.1, y: 16.11 },
  { x: 578.37, y: 11.54 },
];
assert(northRoof(...corner, 13.47), 'aggregate roof would cover the lantern');
assert(!northRoof(...corner, 9.02), 'preserve surveyed kitchen eave');
assert(!northWall(138609, { x: 635.85, y: 18.11 }, { x: 606.01, y: 17.54 }), 'unmodified stretches need their backing');

prepare('Campus');
const mesh = beginDistrict();
universityCollege();
soldiers();
belfryTower();
const { pages, words, length, size } = scene.v.raw;
let tower = 0,
  croft = 0,
  centre = 0,
  glass = 0;
const dial = Array.from({ length: 2 }, () => new Set());
for (let i = 0; i < length; i++) {
  const p = Math.floor(i / size),
    a = (i % size) * 12,
    f = pages[p];
  const x = f[a],
    y = f[a + 1],
    z = f[a + 2];
  if (Math.hypot(x - 578.58, y + 1.488) < 1.3) croft = Math.max(croft, z);
  if (Math.hypot(x - 641.72, y - 5.124) < 7.82) centre = Math.max(centre, z);
  if (Math.hypot(x - 693.264, y - 101.229) < 7.21) tower = Math.max(tower, z);
  if (f[a + 10] === upperPane) glass++;
  if (words[p][a + 8] === 0xf9d382) {
    const dx = x - 693.264,
      dz = z - 21.347;
    if (Math.hypot(dx, dz) > 1.25 && Math.hypot(dx, dz) < 1.71) {
      const n = Math.round((Math.atan2(dx, dz) * 6) / Math.PI);
      dial[+(y > 101)].add((12 + n) % 12);
    }
  }
}
near(tower, 43.5, 0.12, 'Soldiers’ Tower pinnacles');
near(croft, 19.6, 0.4, 'Croft lantern');
assert(centre > 32 && centre < 38, 'single northeast stair turret');
assert(glass > 4000, 'optical glazing in the ranges');
assert.deepEqual(
  dial.map((q) => q.size),
  [12, 12],
  'hour markers on both faces',
);
assert(
  mesh.lights.filter((l) => l.bulb.z < 0.6 && l.bulb.y < 4 && l.bulb.x > 596 && l.bulb.x < 687).length >= 15,
  'south floodlights',
);

const { sim, height, pass, meta } = load('Campus');
assert.equal(meta.npcEnabled, false);
let maxStep = 0;
function walk(name, points) {
  const [[x, y]] = points;
  assert.equal(sim.land({ x, y, yaw: 0, pitch: 0 }, 1.625), 1, name);
  let state = sim.step(0, 0, 0);
  near(Math.hypot(x - state[0], y - state[1]), 0, 0.065, name + ' start');
  for (const [a, b] of points.slice(1)) {
    let d;
    for (let j = 0; j < 600; j++) {
      const [u, v, h, yaw] = state;
      d = Math.hypot(a - u, b - v);
      if (d < 0.052) break;
      sim.look((Math.atan2(b - v, a - u) * 180) / Math.PI - yaw, 0);
      state = sim.step(Math.min(0.067, d / 1.68), 1, 0);
      const rise = Math.abs(h - state[2]);
      assert(rise < 0.17, name + ' uneven at ' + [u, v] + ': ' + rise);
      maxStep = Math.max(rise, maxStep);
    }
    near(d, 0, 0.052, name + ' stopped near ' + state.slice(0, 2));
  }
}
function both(name, points) {
  walk(name, [...points, ...points.slice(0, -1).reverse()]);
}
both('west passage', [
  [587, 35.079],
  [598, 35.079],
  [610, 35.079],
]);
both('covered walk', [
  [605.48, 30],
  [605.48, 62],
]);
both('west stair to terrace', [
  [609, 64],
  [620, 64],
  [654, 64],
]);
both('central stair to terrace', [
  [637, 56],
  [637, 64],
]);
both('under the arcade', [
  [617, 66.75],
  [657, 66.75],
]);
both('Senate approach', [
  [694, 50.437],
  [685.43, 50.437],
]);
both('Senate southern lane', [
  [694, 49.09],
  [685.43, 49.09],
]);
both('octagonal tower north door', [
  [698.09, 22.55],
  [686.09, 22.55],
  [686.09, 20.32],
]);
both('Soldiers’ Tower', [
  [693.26, 90],
  [693.26, 110],
]);
both('main door and lobby', [
  [641.72, -12],
  [641.72, 13.72],
]);
for (let i = 0; i < 30; i++) sim.step(0.12, 0, 0);
assert(sim.matrices()[firstCollege * 16] > 0.999, 'UC doors should close');
for (const [x, y] of [
  [642.409, -8],
  [637.52, -5],
  [645.93, -5],
  [598, 33.447],
  [598, 36.701],
  [685, 48.16],
  [689.35, 49.78],
  [694.22, 21.4],
  [693.26 + 2.412, 101.28],
])
  assert(!pass(x, y), 'unblocked pier or rail ' + [x, y]);
for (let i = 0; i < 5; i++) near(height(641.72, -8.6 + i * 0.408), 0.166 + 0.124 * (i + 1), 0.002);
for (let i = 0; i < 5; i++) near(height(694.74 - i * 0.384, 22.55), 0.166 + 0.124 * (i + 1), 0.002);
for (let i = 0; i < 6; i++) {
  near(height(690 - i * 0.427, 50.437), 0.166 + 0.147 * (i + 1), 0.002);
  near(height(637, 59.32 + i * 0.343), 0.099 + 0.142 * (i + 1), 0.002);
}
// Short grid margins used to inherit an unrelated 364 mm surface.
for (const [x, y] of [
  [637, 59.107],
  [610.422, 64.029],
  [690.225, 49.773],
  [689.897, 55.39],
])
  assert(height(x, y) < 0.19, 'grade margin ' + [x, y]);
// Sample the whole fringe of the new banks, not just the player path.
let samples = 0;
for (const [left, bottom, right, top] of [
  [610, 58.8, 665, 69],
  [681, 16, 696, 81],
  [636, -10, 648, 17.6],
]) {
  for (let x = left; x < right; x += 0.041)
    for (let y = bottom; y < top; y += 0.041) {
      if (!pass(x, y)) continue;
      for (const [a, b] of [
        [x + 0.05, y],
        [x, y + 0.05],
      ]) {
        if (!pass(a, b)) continue;
        ++samples;
        if (Math.abs(height(x, y) - height(a, b)) > 0.179) assert.fail('step discontinuity at ' + [x, y]);
      }
    }
}
console.log('UC / Soldiers’ Tower', { tower, croft, centre, glass, lights: mesh.lights.length, maxStep, samples });
