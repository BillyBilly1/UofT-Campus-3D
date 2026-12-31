// Use the final Campus guide and wall packets, plus the independent geometry.
// Run after node tools/build.js --zone Campus.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { scene } from '../src/engine/geometry/context.js';
import { supply } from '../src/engine/geometry/input.js';
import { beginDistrict } from '../src/world/campus/core/district.js';
import { convocation } from '../src/world/campus/buildings/trail-hall.js';
import { plazas } from '../src/world/campus/buildings/trail-plaza.js';
import { welcome } from '../src/world/campus/buildings/trail-welcome.js';
import { temerty, terraceEnd, terraceProfile } from '../src/simulation/campus/circle-south.js';
import { list } from '../src/simulation/campus/locations.js';
import { load } from './access-audit.mjs';

for (const file of ['type.mesh', 'Campus/context.txt', 'Campus/materials.txt', 'Campus/pbr/layers.tsv'])
  supply(file, readFileSync('assets/' + file));
beginDistrict();
convocation();
plazas();
welcome();
const panes = [];
for (let i = 0; i < scene.v.length; i += 3) {
  const a = scene.v[i],
    b = scene.v[i + 1],
    c = scene.v[i + 2];
  const area = b.p.sub(a.p).cross(c.p.sub(a.p)).len();
  assert.ok(Number.isFinite(area) && area > 1e-9, 'Triangle at ' + i);
  assert.ok(Math.abs(a.n.len() - 1) < 0.0001, 'Normal at ' + i);
  if (a.gloss === -6 || a.gloss === -7) {
    const p = a.p
      .add(b.p)
      .add(c.p)
      .scale(1 / 3);
    panes.push({ x: p.x, y: p.y, z: p.z, nx: a.n.x, ny: a.n.y, nz: a.n.z, pane: a.gloss });
  }
}
// The door sashes face both curved porches. Eight pairs of triangles lie
// on the two sets of flat returns, the other twelve pairs on the drum.
const doors = panes.filter((p) => p.pane === -6 && p.x > 590.22 && p.x < 618 && p.z > 2 && p.z < 3.6);
assert.equal(doors.length, 40);
assert.equal(doors.filter((p) => Math.abs(p.nx * p.ny) < 0.0001).length, 16);
assert.ok(panes.filter((p) => p.z > 26 && p.nz > 0.7 && p.x < 601).length >= 64, 'Skylight');
assert.ok(
  panes.some((p) => p.x > 617 && p.x < 619 && p.nx > 0.95 && p.z > 9),
  'East apse',
);
assert.ok(panes.filter((p) => p.x > 808 && p.x < 810 && p.nx > 0.99 && p.z > 5).length > 100, 'McMurrich east');
assert.ok(
  panes.some((p) => p.x > 789 && p.x < 790 && p.nx < -0.99 && p.z > 5),
  'McMurrich courtyard',
);
assert.ok(
  panes.some((p) => p.x > 838 && p.nx > 0.99 && p.z > 16),
  'East projection',
);
const slots = panes.filter((p) => p.y > -188.5 && p.y < -188 && p.x > 756 && p.x < 774 && p.ny < -0.99 && p.z < 9);
assert.equal(slots.length, 2 * 2 * 14, 'Two rows of fourteen Macleod lights');

// Independent checks on the offline packet. Unobstructed walking lanes and
// the metal rails must remain separate at the 1/6 m collision resolution.
const { sim, pass, height } = load('Campus');
const stops = [100, 101, 102, 103, 104, 105, 106, 186, 187, 188, 195, 196, 197, 198, 204, 205];
for (const id of stops) {
  assert.ok(sim.jump(id - 1), 'M' + id);
  const pose = list[id - 1].pose;
  assert.ok(Math.hypot(sim.player.p.x - pose.x, sim.player.p.y - pose.y) < 0.1, 'M' + id + ' snap');
}
const { x, y, sx, sy, length } = temerty;
const lane = (u, d) => [x - sy * u + sx * d, y + sx * u + sy * d];
for (const u of [-3.8, -1.265, 1.265, 3.8]) {
  for (let i = 0; i < 7; ++i)
    assert.ok(Math.abs(height(...lane(u, ((i + 0.5) * length) / 7)) - (0.17 + (i + 1) * 0.142)) < 0.001);
  for (let d = 0.045; d < terraceEnd(u) - 0.69; d += 0.121) {
    const p = lane(u, d);
    assert.ok(pass(...p), 'Blocked Temerty lane ' + p);
    assert.ok(Math.abs(height(...p) - terraceProfile(d, u)) < 0.011, 'Temerty grade ' + p);
  }
}
for (let j = -2; j <= 2; j++) assert.ok(!pass(...lane(j * 2.531, 1.55)), 'Walked through rail ' + j);
for (const u of [-9, -7, -6, 6, 8, 9, 11]) {
  assert.ok(pass(...lane(u, -1.3)), 'Obstructed plaza side at ' + u);
  for (const d of [-0.09, 0.2, 0.5, 0.8, 1.2]) {
    assert.ok(!pass(...lane(u, d)), 'Walked through granite seat at ' + [u, d]);
  }
}
for (const side of [-1, 1]) {
  for (let i = 0; i < 5; ++i) {
    const radius = (26.84 - 0.327 * (i + 0.5)) * Math.SQRT1_2;
    const p = [590.22 + radius, -189.55 + side * radius];
    assert.ok(pass(...p), 'Blocked loggia ' + p);
    assert.ok(Math.abs(height(...p) - (0.294 + i * 0.128)) < 0.001, 'Loggia grade ' + p);
  }
}
assert.ok(pass(810.62, -213.64) && !pass(809.23, -213.64), 'McMurrich threshold');
for (let i = 0; i <= 100; ++i) {
  const t = i / 100;
  const p = [815.75 - t * 16.56, -231.08 + t * 1.73];
  assert.ok(pass(...p), 'Blocked Welcome Path ' + p);
  assert.ok(Math.abs(height(...p) - (0.173 + 0.091 * t)) < 0.023, 'Welcome Path grade ' + p);
}

let metres = 0,
  walks = 0;
function walk(from, to, max = Infinity) {
  sim.stop();
  sim.player.keys.clear();
  if (typeof from === 'number') assert.ok(sim.jump(from - 1));
  else sim.player.jump({ x: from[0], y: from[1], yaw: 0, pitch: 0, floor: height(...from) });
  const id = JSON.stringify([from, to]);
  assert.ok(sim.plan(...to) > 1, 'No route ' + id);
  const end = sim.preview.points.at(-1);
  assert.ok(Math.hypot(end.x - to[0], end.y - to[1]) < 0.3, 'Snapped ' + id);
  const d = sim.routeLength();
  // A closed east portal still permits a long way around the building.
  // Check that both route directions actually use the covered walk.
  assert.ok(d < max, 'Detour ' + id);
  metres += d;
  walks++;
  sim.follow();
  sim.sim.boxes.length = sim.sim.fixed;
  for (let n = 0; n < 60 * (d + 20) && sim.player.itinerary.active(); ++n) {
    sim.player.fast = true;
    sim.player.advance(1 / 60, sim.sim.boxes);
    assert.ok(sim.player.itinerary.waiting < 0.5, 'Stalled ' + id);
  }
  assert.ok(Math.hypot(sim.player.p.x - end.x, sim.player.p.y - end.y) < 0.04, 'Stopped short ' + id);
}
walk(103, [745, -194]);
walk(102, [709, -159]);
walk(101, [822, -214]);
walk(104, [604, -172]);
walk(106, [604, -172]);
walk(100, [768, -197]);
walk(101, [789, -196]);
walk(105, [612, -214]);
walk([815.75, -231.08], [783, -226], 40);
walk([783, -226], [815.75, -231.08], 40);
walk(204, [796, -228], 25);
walk(205, [815, -230], 25);
walk(195, [800, -152], 110);
walk(197, [847, -225], 110);
walk(197, [768, -197], 78);
walk(195, [796, -228], 65);
console.log(
  'South Front Campus',
  scene.v.length / 3,
  'raw triangles,',
  panes.length,
  'glass triangles,',
  stops.length,
  'landings, four stair lanes and',
  walks,
  'walks,',
  metres.toFixed(1),
  'm',
);
