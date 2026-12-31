import { entries } from '../tools/index.js';
import { parkStreetViews } from '../src/ui/park-names.js';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import assert from 'node:assert/strict';
import { Controller } from '../src/simulation/controller.js';
import { blocked } from '../src/simulation/campus/scene.js';
import { surface } from '../src/simulation/campus/grade.js';
import { parkStairs } from '../src/simulation/campus/quad-park.js';
import { list, stillAt } from '../src/simulation/campus/locations.js';
import { ground } from '../src/simulation/campus/trail-grade.js';
import { parkFirst, parkViews } from '../src/simulation/campus/park-east.js';
import { prattLevel, annesleyLevel, masonLevel } from '../src/simulation/campus/park-steps.js';
import { matches, placesFor } from '../src/ui/places.js';

const data = (k) => gunzipSync(Buffer.from(readFileSync('data/Campus/' + k + '.js', 'ascii').split('"')[1], 'base64'));
const w = new Controller('Campus'),
  boxes = data('sites');
w.colliders(new Float32Array(boxes.buffer, boxes.byteOffset + 4, boxes.readUInt32LE() * 4));
for (const k of ['paths', 'guide']) w.install(data(k), +(k === 'paths'));
const meta = JSON.parse(readFileSync('data/catalogue.js', 'utf8').trim().split(' = ')[1].slice(0, -1)).Campus;
const places = placesFor('Campus', meta.stops);
assert.equal(meta.npcEnabled, false);
assert.equal(list.length, stillAt.length);
const step = (dt = 0, keys = 0) => Array.from(w.step(dt, keys, 0));
const gap = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
function jump(n) {
  assert.equal(w.jump(n - 1), 1);
  assert(gap(step(), meta.stops[n - 1]) < 0.4, 'landing M' + n);
}
function walk(point) {
  let state = step();
  for (let i = 0; i < 800; i++) {
    const d = gap(point, state);
    if (d < 0.078) return state;
    const [x, y, z, yaw] = state;
    w.look((Math.atan2(point[1] - y, point[0] - x) * 180) / Math.PI - yaw, 0);
    state = step(Math.min(0.062, d / 1.68), 1);
    assert(Math.abs(state[2] - z) < 0.2, 'vertical step ' + state.slice(0, 3));
  }
  throw Error('blocked toward ' + point + ' from ' + state.slice(0, 3));
}

const stops = new Map(parkViews.map(([key], i) => [key, parkFirst + i]));
assert.equal(stops.size, parkViews.length);
const resolve = (key) => {
  if (typeof key === 'number') return key;
  assert(stops.has(key), 'unknown stop ' + key);
  return stops.get(key);
};
// A preset in an inaccessible void can seed a disconnected island in the
// floor fill. Check both surveyed footprints and real guided arrivals.
const lots = JSON.parse(gunzipSync(readFileSync('assets/Campus/lots.json.gz'))).lots;
function inside(x, y, ring) {
  let result = false;
  for (let i = 0; i < ring.length; i++) {
    const [a, b] = ring[i],
      [c, d] = ring[(i + 1) % ring.length];
    if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) result = !result;
  }
  return result;
}
for (const [key, x, y, yaw, pitch, zh, en] of parkViews) {
  const id = resolve(key);
  assert(ground(x, y) > 0, 'no walkable sample at ' + key);
  assert.deepEqual(meta.stops[id - 1].slice(0, 2), [x, y]);
  jump(id);
  for (const term of [zh, en, 'M' + id])
    assert(
      matches(places, term).some((p) => p.code === 'M' + id),
      'search ' + term,
    );
  for (const [lot, , p] of lots) {
    if (lot === 139164 || lot === 139165) continue; // replaced as four arms, four towers and a podium
    assert(!inside(x, y, p), key + ' inside lot ' + lot);
  }
}
assert.equal(resolve('mowatlobby'), 288);
assert.equal(resolve('rosemary'),286);
assert.deepEqual(meta.stops[285].slice(0,2),[1205.336,-8.15]);
for (const key of ['Mowat Bay Street Colonnade','莫厄特临湾街柱廊','Mowat Bay Street Entrance','莫厄特临湾街入口'])
  assert(matches(places,key).some(p=>p.code==='M288'), 'Mowat label or former alias '+key);
console.log(parkViews.length, 'park stops, surveyed lots, bilingual search and landings OK');
const models = entries('Campus');
for (const [prefix, id] of parkStreetViews) {
  const g = models.filter(({ name }) => name.startsWith(prefix));
  assert.equal(g.length, 1, prefix);
  assert.equal(g[0].stop, id, prefix + ' studio mismatch');
  assert(Number.isInteger(id) && id >= parkFirst && id < parkFirst + parkViews.length);
}
console.log(parkStreetViews.length, 'studio links match street views');
// Brennan Hall. Both flights beside the handrail climb ten stone risers.
for (const x of [1189.25, 1190.8]) {
  jump(151);
  walk([x, 250.84]);
  const top = walk([x, 255.69]);
  assert(Math.abs(top[2] - 1.625 - 1.72) < 0.055, 'Brennan top ' + top.slice(0, 3));
  walk([x, 250.84]);
}
console.log('Brennan south stair, both sides of the central rail OK');
// M286 starts on level paving in front of the new stairs. The previous
// landing lies between the centre rails on the first upper tread.
jump(286);
assert(!blocked(1206,-10,w.sim.boxes,.614),'old Ferguson stop');
assert(blocked(1206.47,-10,w.sim.boxes,.614),'Ferguson centre rail');
const oldStop=walk([1206,-10]);
assert(Math.abs(surface(oldStop[0],oldStop[1],.614)-.614)<.003,'first tread down from landing');
walk([1205.662,-16]);
const foyer=walk([1205.569,-31.378]);
assert(Math.abs(surface(foyer[0],foyer[1],.758)-.758)<.003,'Ferguson upper plaza');
assert(Math.abs(foyer[2]-1.625-.758)<.058,'Ferguson eye height');
assert(blocked(1205.568,-31.767,w.sim.boxes,.758),'Ferguson vestibule');
walk([1205.336,-8.15]);
const walks = {
  mason: [
    [1069.42, 109.41],
    [1073.41, 109.45],
    [1074.42, 109.47],
    [1075.36, 109.48],
    [1072.35, 109.42],
  ],
  stones: [
    [982, 503.08],
    [985, 503.08],
    [987.5, 503.08],
    [989.37, 503.08],
    [985, 503.08],
  ],
  pratt: [
    [1085.41, 333],
    [1085.41, 329],
    [1085.41, 328.52],
    [1085.41, 333],
  ],
  porch: [
    [1072.59, 41.02],
    [1072.59, 49.34],
    [1072.59, 31.3],
    [1074.12, 34.84],
    [1074.16, 46.2],
    [1074.13, 34.89],
  ],
  bridge: [
    [1150, -97],
    [1150, -72],
    [1150, -55],
  ],
  eastgates: [
    [1158, -75],
    [1158, -95],
  ],
  north: [
    [parkStairs.frostNorth.x, -215],
    [parkStairs.frostNorth.x, -227],
    [parkStairs.frostNorth.x, -229.45],
  ],
  fryegate: [
    [1027.68, 359],
    [1027.68, 352.34],
  ],
  whitneywest: [
    [1064, -52.5],
    // Cross the west apron to the south of the centre rail. Rejoin
    // the old landing centre only after the last upright.
    [1070.693, -53.204],
    [1075.537, -53.204],
    [1075.39, -52.5],
  ],
  pilotis: [
    [1184.5, -192],
    [1184.5, -190.2],
  ],
};
for (const [key, points] of Object.entries(walks)) {
  jump(resolve(key));
  for (const p of points) {
    const state = walk(p);
    if (key === 'stones' && p[0] > 986) assert(Math.abs(state[2] - 1.625 - annesleyLevel(...p)) < 0.09);
    if (key === 'mason' && p[0] > 1073) assert(Math.abs(state[2] - 1.625 - masonLevel(...p)) < 0.09);
    if (key === 'pratt' && p[1] < 331) assert(Math.abs(state[2] - 1.625 - prattLevel(...p)) < 0.09);
    if (key === 'north' && p[1] < -229) assert(Math.abs(state[2] - 1.625 - .798) < .09);
  }
}
for (const [x, y] of [
  [1077.3, 41],
  [1071.26, 44.06], // northwest ashlar pier of the single carriage arch
  [1076.98, 44.06],
  [1077.4, 28],
  [1110.5, -230.15], // sealed survey mask, opened only by the live step function below
  [1110.5, -230.919],
  [1076.71, -52.6], // the number 23 leaves are recessed behind the outer jamb
  [1077.02, -52.6],
  [1028.2, 351.03],
  [1086.69, 327.82],
  [1114, -81],
])
  assert(!ground(x, y), 'absent glass, pier or masonry at ' + [x, y]);
// Frost North is open at the old survey line. The live grade and collision
// routines admit the top tread yet stop at the actual set-back glass.
assert(!blocked(1110.882,-224.872,w.sim.boxes,.195),'approach east of Frost planter');
assert(blocked(1110.399,-224.872,w.sim.boxes,.195),'Frost planter edge');
assert(blocked(1110.18,-224.88,w.sim.boxes,.195),'Frost planter');
assert(!blocked(1110.5,-230.15,w.sim.boxes,.798),'Frost landing');
assert(!blocked(1110.5,-230.62,w.sim.boxes,.798),'outside Frost threshold');
assert(blocked(1110.5,-230.751,w.sim.boxes,.798),'Frost door');
assert(blocked(1110.5,-230.919,w.sim.boxes,.798),'inside Frost vestibule');
assert(blocked(1073.616,-52.535,w.sim.boxes,1.84),'Whitney middle rail');
assert(!blocked(1075.39,-52.5,w.sim.boxes,1.89),'Whitney centre on landing');
assert(ground(1076.22,-52.6)>0,'Whitney old survey line now under the arch');
assert(!blocked(1076.22,-52.6,w.sim.boxes,1.89),'Whitney recess');
assert(blocked(1076.22,-51.595,w.sim.boxes,1.89),'Whitney jamb');
assert(blocked(1076.469,-52.6,w.sim.boxes,1.89),'Whitney bronze door handles');
assert(blocked(1076.71,-52.6,w.sim.boxes,1.89),'Whitney glass');
for (const [x, y] of [
  [1074.16, 44.11], // unobstructed centre of the north arch
  [1072.59, 44.06],
  [1072.59, 37.48],
  [1150, -86],
  [1156.6, -85],
])
  assert(ground(x, y), 'blocked clear span at ' + [x, y]);
console.log(
  'Carriage arch, skybridge, stone and glass thresholds, Pratt, Mason and Annesley stairs and column clearances OK',
);
// The two obsolete Clover Hill solids once obstructed this court. Approach
// from the Odette lawn using the guide and then cross on foot in both directions.
jump(resolve('odette'));
assert(w.plan(1297, 217) > 1);
w.follow();
for (let i = 0; i < 4100 && step()[7]; i++) step(0.071, 256);
assert(gap(step(), [1297, 217]) < 0.31);
walk([1324, 217]);
walk([1297, 217]);
console.log('Clover Hill Park former footprint crossed both ways');
let routes = 0,
  maxError = 0;
function connect(a, b) {
  const goal = meta.stops[resolve(b) - 1];
  jump(resolve(a));
  const route = a + ' to ' + b;
  assert(w.plan(goal[0], goal[1]) > 1, 'no guide ' + route);
  w.follow();
  for (let i = 0; i < 9000 && step()[7]; i++) step(0.071, 256);
  const error = gap(step(), goal);
  assert(error < 0.65, route + ' residual ' + error);
  // The walk graph uses a 0.5 m grid. Its nearest vertex is still
  // in the middle gap, clear of both handrails.
  if(resolve(b)===286){
    assert(gap(step(),[1205.5,-8])<.042,'Ferguson guide misses the rail pair');
    assert(error<.252,'Ferguson guide residual');
  }
  maxError = Math.max(maxError, error);
  routes++;
}
for (let i = 1; i < parkViews.length; i++) connect(parkViews[i - 1][0], parkViews[i][0]);
for (const [a, b] of [
  [160, 'frost'],
  [169, 'whitney'],
  ['frost', 'north'],
  ['north', 'surrey'],
  ['surrey', 'pilotis'],
  ['pilotis', 'bridge'],
  ['bridge', 'eastbridge'],
  ['eastbridge', 'ramp'],
  ['ramp', 'regis'],
  ['regis', 'porch'],
  ['porch', 'jesuit'],
  ['jesuit', 'mason'],
  ['mason', 'tst'],
  ['tst', 'carr'],
  ['carr', 'teefy'],
  ['teefy', 'pims'],
  ['pims', 'pratt'],
  ['pratt', 'fryegate'],
  ['fryegate', 'victoria'],
  ['birgenorth', 'goldring'],
  ['goldring', 'stones'],
  ['front', 'whitneywest'],
  ['whitneywest', 'ferguson'],
  ['quadrangle', 'burwash'],
  ['pims', 'elmsley'],
  ['hepburn', 'ferguson'],
  ['ramp', 'rosemary'],
  ['rosemary', 'ramp'],
  ['charles', 'terraces'],
])
  connect(a, b);
console.log(routes, 'guided arrivals, maximum residual', maxError.toFixed(3), 'm');
