// Exercise real motion with the offline packets, including the stacked
// road, concourse and platform. The platform is not a surface shortcut.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { currentPlace, matches, placesFor } from '../src/ui/places.js';
import { load } from './access-audit.mjs';
import { list } from '../src/simulation/campus/locations.js';
import { hall, island, benches, piers, stationBarrier, stationLevel } from '../src/simulation/campus/museum.js';

const { sim, height, meta } = load('Campus');
const stops = placesFor('Campus', meta.stops);
for (const [id, key] of [
  [210, '大学大道'],
  [211, 'Museum Station'],
  [215, 'Avenue Road'],
  [218, 'LV'],
  [219, '古驰'],
  [220, 'Prada'],
  [220, '卡地亚'],
  [221, 'Bay'],
  [222, '爱马仕'],
  [224, '地铁站'],
  [225, '站厅'],
]) {
  assert.ok(
    matches(stops, key).some((p) => p.code === 'M' + id),
    key,
  );
}
const pose = (id) => list[id - 1].pose;
const jump = (id) => assert.ok(sim.jump(id - 1), 'jump M' + id);
const plan = (id) => assert.ok(sim.plan(pose(id).x, pose(id).y) > 1, 'plan M' + id);
function landed(id, tolerance = 0.32) {
  const p = sim.player.p,
    q = pose(id);
  assert.ok(Math.hypot(p.x - q.x, p.y - q.y) < tolerance, 'position M' + id);
  assert.ok(Math.abs(p.floor - (q.floor ?? height(q.x, q.y))) < 0.18, 'deck M' + id);
}
for (let id = 210; id <= 225; id++) {
  jump(id);
  landed(id, 0.1);
}
for (const id of [224, 225]) {
  const { x, y, floor } = pose(id);
  assert.ok(height(x, y) > 0);
  assert.notEqual(
    currentPlace('Campus', meta.streets, { x, y, floor: height(x, y) }, id - 1, 0),
    stops[id - 1].title,
  );
  assert.equal(height(x, y, floor), floor);
  jump(215);
  plan(id);
  assert.equal(sim.jumpToPreview(), 1);
  landed(id);
}
assert.equal(stationBarrier(348.3, 23.9, -0.662), null);
assert.equal(stationLevel(348.3, 23.9, -0.662), null);
assert.equal(stationBarrier(940, benches[0], island), true);
assert.equal(stationBarrier(940, piers[0], island), true);
assert.equal(stationBarrier(946, 343, island), true);
assert.equal(stationBarrier(940, 343, island), false);
assert.equal(stationBarrier(940, 343, 0.18), null);
assert.equal(stationBarrier(940, 299, 0.18), true);
assert.equal(stationBarrier(940, 299, -2), false);

let metres = 0,
  trips = 0;
function walk(id) {
  plan(id);
  metres += sim.routeLength();
  sim.follow();
  let prev = sim.player.p.floor;
  for (let i = 0; i < 6000 && sim.step()[7]; i++) {
    sim.step(0.06, 256);
    const h = sim.player.p.floor;
    assert.ok(Math.abs(prev - h) < 0.46, 'discontinuous height to M' + id);
    prev = h;
  }
  assert.equal(sim.step()[7], 0, 'walk ended M' + id);
  landed(id);
  trips++;
}
for (const trip of [
  [210, 211, 224, 225, 212, 214, 215, 216, 217, 218, 219, 220, 221, 222],
  [223, 173, 215, 224, 211],
  [212, 224, 213, 225, 224, 212],
  [213, 224, 225, 213, 215],
]) {
  jump(trip[0]);
  for (const id of trip.slice(1)) walk(id);
}
// Direct keyboard walks, without the route planner.
for (const [id, heading] of [
  [211, 90],
  [212, -90],
  [213, 90],
  [210, 90],
  [221, 90],
]) {
  jump(id);
  sim.look(heading - sim.player.p.yaw, 0);
  for (let i = 0; i < 84; i++) sim.step(0.05, 257);
  assert.ok(sim.player.p.floor < (id === 211 ? island + 0.05 : hall + 0.5), 'descent M' + id);
  if (id === 221 || id === 210) walk(224);
}
console.log('Yorkville', { stops: 16, trips, metres: Math.round(metres), stairs: 5 });

// Read the rendered geometry independently of the height solver. A
// walk can pass through a slab if only the control surface was updated.
const samples = [
  [940, 297.4, 2, -1.724],
  [927.74, 461.8, 2, -1.884],
  [951.3, 445, 2, -2.044],
  [951.36, 426.56, 2, -1.884],
  [928.07, -370, 2, -1.884],
  [1108.61, 647.62, 2, -1.724],
  [940, 307, -1.2, -4.284],
  [940, 442, -1.2, -5.244],
  [939, 343, -4, island],
];
const lines = execFileSync(
  process.execPath,
  ['tools/probe.js', 'Campus', ...samples.map((s) => s.slice(0, 3).join(','))],
  { encoding: 'utf8' },
)
  .trim()
  .split('\n');
assert.equal(samples.length, lines.length);
for (const [i, line] of lines.entries()) {
  const top = parseFloat(line.split(' ')[2]);
  assert.ok(Math.abs(top - samples[i][3]) < 0.012, 'clear opening ' + line);
}
console.log('Verified streamed stair treads and platform', lines.length);
