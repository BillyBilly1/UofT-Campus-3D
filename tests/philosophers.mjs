// Both branches, full walk and Edward Johnson spur on the built guide/ground.
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import assert from 'node:assert/strict';
import { Controller } from '../src/simulation/controller.js';
import { list, stillAt } from '../src/simulation/campus/locations.js';
import { ground } from '../src/simulation/campus/trail-grade.js';
import { bridgeTop, bridgeY, theatreY, seatX, walkLevel } from '../src/simulation/campus/philosophers.js';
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
const features = JSON.parse(gunzipSync(readFileSync('assets/Campus/walks.json.gz'))).features;
const path = (id) => features.find(([n]) => n === id)[2];
const main = path(34106015).concat(path(281324107).slice(1));
const law = path(27765877);
for (const n of [126, 127, 128, 129, 207, 208, 209]) jump(n);
for (const [id, term] of [
  [207, '露天剧场'],
  [208, 'footbridge'],
  [209, '博物馆段'],
])
  assert(matches(places, term).some((p) => p.code === 'M' + id));
jump(129);
for (const p of [...main].reverse().concat(main, main.slice().reverse().slice(0, -4), law)) walk(p);
console.log('Both directions, Bennett and Alexandra thresholds and law fork OK');
jump(208);
for (const x of [786, 783.36, 796, 808, 814.85, 804, 785]) {
  const s = walk([x, bridgeY(x)]);
  assert(Math.abs(s[2] - list[207].eye - bridgeTop(x)) < 0.08, 'deck at ' + x);
}
console.log('Bridge span and both landings OK');
for (const sign of [1, -1]) {
  jump(207);
  walk([783.38, theatreY + sign * 5.84]);
  for (const r of [11.9, 13.98, 11.9, 10.5]) {
    const p = [seatX(r, 5.84), theatreY + sign * 5.84];
    const s = walk(p);
    assert(Math.abs(s[2] - list[206].eye - (walkLevel(...p) ?? 0.18)) < 0.1, 'steps ' + p);
  }
}
console.log('North and south stair access to two seating aisles OK');
for (const [x, y] of [
  [799, bridgeY(799) + 1.39],
  [799, bridgeY(799) - 1.39],
  [785.49, 399.64],
  [788.04, 508.82],
])
  assert(!ground(x, y), 'missing barrier at ' + [x, y]);
for (const [from, to] of [
  [126, 207],
  [207, 208],
  [208, 209],
  [209, 129],
  [129, 126],
  [128, 207],
]) {
  jump(from);
  const goal = meta.stops[to - 1];
  assert(w.plan(goal[0], goal[1]) > 1, 'no guide M' + from + ' to M' + to);
  w.follow();
  for (let i = 0; i < 5000 && step()[7]; i++) step(0.075, 256);
  console.log('Guide M' + from + ' → M' + to, 'error', gap(step(), goal).toFixed(2), 'm');
  assert(gap(step(), goal) < 0.65);
}
