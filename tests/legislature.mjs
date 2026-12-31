// Run against the packed district so the mask includes trees, rails and
// street objects as well as the carved archways.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { Controller } from '../src/simulation/controller.js';
import { matches, placesFor } from '../src/ui/places.js';
import { angle, origin, south, north, landing } from '../src/simulation/campus/legislature.js';
const read = (k) => gunzipSync(Buffer.from(readFileSync('data/Campus/' + k + '.js', 'ascii').split('"')[1], 'base64'));
const w = new Controller('Campus'),
  sites = read('sites');
w.colliders(new Float32Array(sites.buffer, sites.byteOffset + 4, sites.readUInt32LE() * 4));
w.install(read('paths'), 1);
w.install(read('guide'), 0);
const data = JSON.parse(readFileSync('data/catalogue.js', 'utf8').split(' = ')[1].trim().slice(0, -1)).Campus;
const places = placesFor('Campus', data.stops);
for (const term of ['queenspark', '省议会', 'Ontario Legislative Building', 'parliament'])
  assert(
    matches(places, term).some((p) => p.code === 'M169'),
    term,
  );
const world = (x, y) => [
  origin[0] + x * Math.cos(angle) - y * Math.sin(angle),
  origin[1] + x * Math.sin(angle) + y * Math.cos(angle),
];
const step = (dt = 0, keys = 0) => Array.from(w.step(dt, keys, 0));
function walk(x, y) {
  let p = step();
  for (let i = 0; i < 730; i++) {
    const d = Math.hypot(x - p[0], y - p[1]);
    if (d < 0.072) return p;
    w.look((Math.atan2(y - p[1], x - p[0]) * 180) / Math.PI - p[3], 0);
    const q = step(Math.min(0.07, d / 1.68), 1);
    assert(Math.abs(p[2] - q[2]) < 0.18, 'step at ' + p.slice(0, 3) + ' to ' + q.slice(0, 3));
    p = q;
  }
  throw Error('blocked walking to ' + [x, y] + ' at ' + p.slice(0, 3));
}
for (const [stop, flight, point, street] of [
  [170, south, [0, 2.22], [0, -9]],
  [170, south, [-6.93, 1.47], [-6.93, -9]],
  [170, south, [6.93, 1.47], [6.93, -9]],
  [171, north, [-0.49, 119.13], [-0.49, 124.83]],
]) {
  assert(w.jump(stop - 1));
  walk(...world(...street));
  const target = world(...point);
  const top = walk(...target);
  assert(Math.abs(top[2] - landing(flight) - 1.655) < 0.05, 'landing ' + top[2]);
  // Continue toward the closed glazing. The porch is walkable right up
  // to the door, but the visitor must stay outside the building.
  const direction = flight === south ? 1 : -1;
  w.look(((angle + direction * Math.PI / 2) * 180) / Math.PI - top[3], 0);
  for (let i = 0; i < 32; ++i) step(0.07, 1);
  const [a, b] = step();
  const v = (b - origin[1]) * Math.cos(angle) - (a - origin[0]) * Math.sin(angle);
  assert((v - point[1]) * direction >= -0.08 && (flight.end - v) * direction > 0, 'closed door at ' + v);
  walk(...world(...street));
  console.log('Round trip', stop, point, top.slice(0, 3));
}
for (const [stop, x, y] of [
  [169, 0, 2],
  [170, 0, -73],
  [171, -0.49, 119.16],
  [170, 72.5, 36.79],
  [170, -70.5, 36.79],
]) {
  assert(w.jump(stop - 1));
  const target = world(x, y);
  assert(w.plan(...target) > 1);
  const length = w.routeLength();
  w.follow();
  for (let k = 0; k < 1200 && step()[7]; k++) step(0.08, 256);
  const p = step();
  assert(Math.hypot(p[0] - target[0], p[1] - target[1]) < 0.61, 'guide ' + stop + ' ' + p.slice(0, 3));
  console.log('Guide', stop, length.toFixed(1), 'm', p.slice(0, 3));
  if (y === 36.79) {
    walk(...world(x, y + 7));
    walk(...world(x, y - 7));
    console.log('Walked through carriage porch', x);
  }
}
