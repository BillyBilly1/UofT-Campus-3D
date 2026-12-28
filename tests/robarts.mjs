// Fit the authored envelopes against the distributed navigation grid.
// Exercise player travel using production motion and collision handling.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { load } from './access-audit.mjs';
import { robartsViews, robartsStops, robartsFirst } from '../src/simulation/campus/robarts-views.js';
import { list, stillAt } from '../src/simulation/campus/locations.js';
import {
  terraceZ,
  onTerrace,
  robartsLevel,
  southStair,
  northStair,
  fisherStair,
  wrightStair,
  lectureStair,
  labStair,
  labRamp,
} from '../src/simulation/campus/robarts.js';
import { porchFlights } from '../src/simulation/campus/robarts-huron.js';
import { sussexFlights } from '../src/simulation/campus/robarts-sussex.js';
import { robartsLot } from '../src/world/campus/buildings/robarts/mask.js';
import { selectProject } from '../src/world/campus/buildings/survey/buildings.js';
import { robartsModels } from '../src/ui/robarts-names.js';
import { matches, placesFor } from '../src/ui/places.js';
import { modelNames } from '../src/ui/model-names.js';

const { meta, sim, pass, height } = load('Campus');
const places = placesFor('Campus', meta.stops);
const lots = JSON.parse(gunzipSync(readFileSync('assets/Campus/lots.json.gz'))).lots;
const walls = JSON.parse(readFileSync('assets/Campus/survey/facades.json'));
const models = JSON.parse(readFileSync('docs/world.json'));
assert.equal(meta.npcEnabled, false);
assert.equal(list.length, stillAt.length);
assert.equal(meta.stops.length, list.length);
assert.equal(robartsViews.length, robartsStops.size);
for (const [key, x, y, yaw, pitch, zh, en] of robartsViews) {
  const id = robartsStops.get(key);
  assert(pass(x, y), key + ' inaccessible');
  assert.deepEqual(meta.stops[id - 1].slice(0, 2), [x, y]);
  for (const word of [zh, en, 'M' + id])
    assert(
      matches(places, word).some((p) => p.index === id - 1),
      word,
    );
  assert(sim.jump(id - 1), key + ' jump');
  assert(Math.hypot(sim.player.p.x - x, sim.player.p.y - y) < 0.35, key + ' displaced');
  assert(!lots.some(([, , p]) => onTerrace(p, x, y)), key + ' is inside the survey');
}
for (const [name, zh, key] of robartsModels) {
  const found = models.filter((m) => m.name === name);
  assert.equal(found.length, 1, name);
  const model = found[0];
  assert.equal(model.stop, robartsStops.get(key), name);
  assert.equal(modelNames(name)[0], zh);
  assert(model.triangles > 0, name + ' empty');
}
const ids = new Set([...lots.map((p) => p[0]), ...walls.map((p) => p[8])].filter(robartsLot));
for (const oid of [138792, 138795, 138757, 138816, 138543, 139699, 138480, 137754, 138474])
  assert(ids.has(oid), String(oid));
for (const row of walls) if (robartsLot(row[8])) assert(!selectProject(row), 'duplicate project ' + row[8]);
assert(
  !models.some((m) =>
    /Bissell \/ covered south walk|Robarts Library \/ east stilt|Rotman School of Management \/ bronze entrance box|Innis College \/ red brick street wing|Newman Centre \/ St George turret/.test(
      m.name,
    ),
  ),
);
console.log(
  robartsModels.length,
  'model groups,',
  ids.size,
  'municipal objects,',
  robartsViews.length,
  'bilingual stops',
);

for (const stair of [southStair, northStair, fisherStair, wrightStair, lectureStair, labStair]) {
  for (const [a, b, z] of stair.steps) {
    const u = (a + b) / 2;
    const t = stair === southStair ? 0.9 : 0;
    const x = stair.x + stair.c * u - stair.s * t,
      y = stair.y + stair.s * u + stair.c * t;
    assert(Math.abs(robartsLevel(x, y) - z) < 0.001, 'riser ' + [x, y]);
    assert(Math.abs(height(x, y) - z) < 0.018, 'floor ' + [x, y]);
    assert(pass(x, y), 'step obstructed ' + [x, y]);
  }
}
for (let i = 0; i <= 28; i++) {
  const x = labRamp.start + ((labRamp.end - labRamp.start) * i) / 28;
  const y = (labRamp.south + labRamp.north) / 2;
  const z = 0.166 + ((labStair.top - 0.166) * i) / 28;
  assert(pass(x, y), 'RW143 ramp is obstructed at ' + [x, y]);
  assert(Math.abs(height(x, y) - z) < 0.018, 'RW143 ramp height ' + [x, y, height(x, y), z]);
}
const pos = (key) => (typeof key === 'string' ? robartsViews[robartsStops.get(key) - robartsFirst].slice(1, 3) : key);
let journeys = 0;
function walk(from, to, { hz = 60, limit = 0.73, grade, maxRatio = 2.6 } = {}) {
  const a = pos(from),
    b = pos(to);
  const key = from + ' → ' + to + ' @ ' + hz;
  assert(pass(...a), key + ' invalid start');
  sim.stop();
  sim.player.keys.clear();
  sim.player.jump({ x: a[0], y: a[1], yaw: 0, pitch: 0 });
  assert(sim.plan(...b) > 1, key + ' route');
  assert(sim.preview.length < Math.max(13, Math.hypot(a[0] - b[0], a[1] - b[1]) * maxRatio), key + ' detour');
  sim.follow();
  // Park live traffic for these tests, keeping all fixed obstacles.
  sim.sim.boxes.length = sim.sim.fixed;
  let previous = height(...a);
  for (let i = 0; sim.player.itinerary.active() && i < 480 * hz; i++) {
    sim.player.fast = true;
    sim.player.advance(1 / hz, sim.sim.boxes);
    const { x, y, floor } = sim.player.p;
    assert(Math.abs(floor - previous) < (hz < 30 ? 0.41 : 0.26), key + ' discontinuity ' + [x, y, previous, floor]);
    previous = floor;
    assert(sim.player.itinerary.waiting < 0.55, key + ' blocked ' + [x, y]);
  }
  const p = sim.player.p;
  assert(Math.hypot(b[0] - p.x, b[1] - p.y) < limit, key + ' missed destination ' + [p.x, p.y]);
  if (grade !== undefined) assert(Math.abs(p.floor - grade) < 0.055, key + ' landing ' + p.floor);
  journeys++;
}
const terraces = [
  [[397.6, 225.3], [400.42, 256.39], terraceZ],
  [[442, 256.6], [416.44, 264.1], terraceZ],
  [[445, 324.33], [416.68, 333.21], terraceZ],
  [[397, 191.38], [404.98, 191.38], 1.6],
  ['lecture', [419.584, 159.353], lectureStair.top],
  ['wright', [359.341, 157.527], labStair.top],
  [[377.732, 158.92], [360.126, 158.92], labStair.top],
];
for (const [a, b, grade] of terraces)
  for (const hz of [15, 30, 60, 120]) {
    walk(a, b, { hz, grade });
    walk(b, a, { hz });
  }

// Huron has a continuous entrance terrace behind some of the stairs.
// Check against the tread and the door side of each individual porch.
for (const [x, y, , n, , rise] of porchFlights) walk([310.1, y], [x - 0.49, y], { grade: 0.17 + n * rise });
for (const [key, f] of Object.entries(sussexFlights)) {
  const at = (d, u = 0) => [f.x + f.s * d + f.c * u, f.y - f.c * d + f.s * u];
  for (const shift of ['corner', 'pair'].includes(key) ? [-0.87, 0.87] : [0])
    walk(at(f.deck + f.run * f.count + 0.72, shift), at(0.86, shift), { grade: f.top });
}
for (const [a, b, grade] of [
  [[475.9, 265.38], [481.08, 265.38], 1.264],
  [[533.93, 255.78], [532.21, 255.78], 0.576],
  [[485.65, 315.18], [488.49, 315.18], 1.13],
  [[289.64, 380], [289.65, 375.33], 1.442],
  [[452, 144.5], [445.56, 144.5], 0.936],
  ['east', [436.8, 289.35]],
  [
    [445, 313],
    [436.79, 300.11],
  ],
  [
    [326.84, 244.89],
    [336.34, 253.22],
  ],
  [
    [326.8, 144.2],
    [331.1, 144.2],
  ],
  [
    [315, 149],
    [309.34, 149],
  ],
  [
    [376.7, 223.28],
    [384, 233],
  ],
  ['rotman', [484.63, 385.84]],
  [
    [470, 304.53],
    [478.84, 304.53],
  ],
  [
    [475.49, 333],
    [496.3, 331.8],
  ],
  [
    [471.43, 398.1],
    [490.4, 398.1],
  ],
  [
    [470.27, 434.08],
    [478.19, 434.01],
  ],
  [
    [390, 448.2],
    [445, 448.2],
  ],
  [
    [446.12, 410.43],
    [440.18, 410.144],
  ],
  [
    [312.84, 308.43],
    [304.61, 308.43],
  ],
  [
    [304.61, 308.43],
    [288.98, 310.01],
  ],
  [
    [336.34, 253.22],
    [331.74, 311.82],
  ],
  ['stacks', 'east'],
  ['food', 'shop'],
  ['shop', 'row'],
  ['banners', 'east'],
  ['stacks', 'food'],
  ['newman', 'rotman'],
  ['chapel', 'newman'],
  ['wolfond', 'steps'],
  ['benson', 'wright'],
  ['wright', 'lecture'],
  ['lecture', 'fisher'],
  ['innis', 'banners'],
  ['downey', 'auditorium'],
])
  walk(a, b, { grade });
for (const [key] of robartsViews) if (key !== 'stacks') walk('stacks', key, { limit: 0.85, maxRatio: 3.3 });
for (const [x, y] of [
  [386, 294],
  [420, 240],
  [424, 351],
  [281, 161],
  [419, 180],
  [348, 143],
  [480, 434],
  [484, 263],
  [522, 256],
  [497, 357],
]) {
  assert(!pass(x, y), 'walkable inside a closed volume ' + [x, y]);
}
console.log(journeys, 'guided walks, entrances, staircases and collision checks passed');
