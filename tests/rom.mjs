// Verify the full width of the Weston steps and the routes through the garden.
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
import { load } from './access-audit.mjs';
import { list } from '../src/simulation/campus/locations.js';
import { queensPark as doors, threshold, bloorSteps } from '../src/simulation/campus/bloor.js';
const { sim, height, pass } = load('Campus');
const edge = doors.x + doors.landing + doors.n * doors.run;
const top = threshold(doors);
const point = (n) => [list[n - 1].pose.x, list[n - 1].pose.y];
let metres = 0,
  walks = 0;
function walk(start, end) {
  assert.ok(sim.jump(start - 1));
  const [x, y] = typeof end === 'number' ? point(end) : end;
  const id = 'M' + start + ' → ' + [x, y];
  assert.ok(sim.plan(x, y) > 1, id + ' not found');
  metres += sim.routeLength();
  sim.follow();
  let h = sim.player.p.floor;
  for (let i = 0; i < 4800 && sim.step()[7]; i++) {
    sim.step(0.055, 256);
    assert.ok(Math.abs(sim.player.p.floor - h) < 0.35, id + ' height discontinuity');
    h = sim.player.p.floor;
  }
  const p = sim.player.p;
  assert.ok(Math.hypot(p.x - x, p.y - y) < 0.58, id + ' stopped at ' + [p.x, p.y]);
  assert.ok(Math.abs(p.floor - height(x, y)) < 0.16, id + ' level');
  walks++;
}
for (const seq of [
  [212, 214],
  [214, 215],
  [215, 172],
  [172, 173],
  [173, 172],
  [173, 212],
  [213, 173],
  [215, 216],
  [217, 214],
  [173, [914.97, 531.61]],
  [172, [855.9, 598.88]],
  [214, [921.5, 532]],
  [215, [915, 611.5]],
  [172, [900, 615.5]],
])
  walk(...seq);
for (const s of [-7.65, -3.05, 0, 3.05, 7.65]) {
  const y = doors.y + s;
  assert.ok(sim.land({ x: edge + 0.86, y, yaw: 180, pitch: 0, floor: height(edge + 0.86, y) }, 1.655));
  assert.ok(Math.abs(sim.player.p.y - y) < 0.13);
  let prev = sim.player.p.floor;
  for (let j = 0; j < 72; j++) {
    sim.step(0.05, 1);
    const p = sim.player.p;
    assert.ok(p.floor >= prev - 0.03 && p.floor - prev < 0.19, 'step at ' + s);
    prev = p.floor;
  }
  const p = sim.player.p;
  assert.ok(p.x < doors.x + 1.03 && p.x > doors.x - 0.05, 'closed doors ' + s + ' ' + p.x);
  assert.ok(Math.abs(p.floor - top) < 0.018, 'landing ' + s);
  for (let i = 0; i < 78; i++) sim.step(0.05, 2);
  assert.ok(sim.player.p.x > edge + 0.3 && sim.player.p.floor < 0.26, 'return ' + s);
}
for (const s of [-1, 1]) assert.equal(bloorSteps(doors.x + 0.8, doors.y + s * (doors.width / 2 + 0.015)), null);
console.log('ROM', { walks, metres: Math.round(metres), stairLanes: 5, landing: top });

// A successful approach must not rely on walking through a planter or sign.
for (const [x, y] of [
  [919.55, 548],
  [919.5, 507],
  [920.536, 553.41],
  [913.04, 607.16],
  [843.41, 603.16],
  [doors.x, doors.y],
  [916, doors.y - 1.168],
  [916, doors.y + 4.723],
])
  assert.ok(!pass(x, y), 'Missing obstacle at ' + [x, y]);
for (const [x, y] of [
  [921, 532],
  [918, 546],
  [921.5, 545],
  [890, 617.33],
])
  assert.ok(pass(x, y), 'Blocked path at ' + [x, y]);

// Probe the rendered Bloor sidewalk at the former turf seam, below the canopy.
const seam = [
  '908,617.24',
  '901,617.29',
  '892,617.29',
  '909.7,603',
  '909.84,616.97',
  '883,617.32',
  '879,617.32',
  '873,617.4',
  '856,617.37',
  '852,617.22',
];
const lines = execFileSync(process.execPath, ['tools/probe.js', 'Campus', ...seam.map((p) => p + ',1')], {
  encoding: 'utf8',
})
  .trim()
  .split('\n');
assert.equal(lines.length, seam.length);
for (const line of lines)
  assert.ok(Math.abs(parseFloat(line.split(' ')[2]) - 0.169) < 0.018, 'Plaza paving ' + line);
console.log('Checked Bloor paving at', lines.length, 'points');
