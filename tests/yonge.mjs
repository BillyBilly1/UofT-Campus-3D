// Full-speed unassisted simulation clock. Use actual route planning, guide
// movement and collision rules in each direction. No special spawn hooks.
import assert from 'node:assert/strict';
import { load } from './access-audit.mjs';
import { list, yongeBase } from '../src/simulation/campus/locations.js';
import { profile, rise, intersections, armY } from '../src/simulation/campus/yonge-profile.js';
import { yongeStops, yongeRings } from '../src/simulation/campus/yonge.js';
import { matches, placesFor } from '../src/ui/places.js';
import { gunzipSync } from 'node:zlib';
import { readFileSync } from 'node:fs';
const { sim: w, pass, height, meta } = load('Campus');
const places = placesFor('Campus', meta.stops);
const step = (dt = 0, keys = 0) => Array.from(w.step(dt, keys, 0));
const gap = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
assert.equal(meta.npcEnabled, false);
assert.equal(meta.stops.length, list.length);
const first = yongeBase + 1,
  last = yongeBase + yongeStops.length;
const errors = [];
function check(ok, label) {
  if (!ok) errors.push(label);
}
function jump(n) {
  const q = meta.stops[n - 1];
  check(w.jump(n - 1) === 1 && gap(step(), q) < 0.3, 'landing M' + n);
  check(pass(...q.slice(0, 2)), 'blocked M' + n);
}
for (let n = first; n <= last; n++) jump(n);
for (const term of ['Sankofa', 'Dundas', 'Summerhill Station', '宜家', 'College Park', 'Rosedale Station']) {
  check(
    matches(places, term).some((p) => p.index >= yongeBase),
    'search ' + term,
  );
}
for (let y = -1443; y < 1987; y += 0.53) {
  const [x, r] = profile(y);
  check(
    [-1, 1].some((d) => [0.63, 1.11, 1.63, 2.27, 2.91].some((u) => pass(x + d * (r + u), y))),
    'both walks blocked at ' + y,
  );
}
function route(n, walk = false) {
  const q = meta.stops[n - 1];
  const start = step();
  const plan = w.plan(q[0], q[1]);
  if (plan < 2) {
    errors.push('missing route ' + start.slice(0, 2) + ' to M' + n);
    return;
  }
  if (!walk) return;
  const length = w.routeLength();
  w.follow();
  let p = step(),
    distance = 0,
    i = 0,
    slope = 0,
    faults = 0;
  for (; p[7] && i < 110000; i++) {
    const u = step(1 / 30);
    const d = gap(p, u);
    distance += d;
    slope = Math.max(slope, Math.abs(height(p[0], p[1]) - height(u[0], u[1])));
    if (d > 0.28 || !pass(u[0], u[1])) faults++;
    p = u;
  }
  check(gap(p, q) < 0.65, 'premature stop ' + p.slice(0, 2) + ' to M' + n);
  check(distance > 3300 && faults === 0, 'continuity to M' + n + ' faults ' + faults);
  console.log({ to: n, steps: i, length, distance, slope, faults, remaining: gap(p, q) });
}
jump(first);
route(last, true);
jump(last);
route(first, true);
jump(first);
route(107);
jump(107);
route(last);
for (let n = first + 1; n <= last; n++) {
  jump(n - 1);
  route(n);
  jump(n);
  route(n - 1);
}
const raw = gunzipSync(Buffer.from(readFileSync('data/Campus/outline.js', 'ascii').split('"')[1], 'base64'));
const a = new Int16Array(raw.buffer, raw.byteOffset, raw.byteLength / 2);
assert.deepEqual([...a.slice(0, 2)], [-32768, 2]);
assert.equal((a.length - 2) % 11, 0);
let north = 0,
  south = 0,
  aura = 0;
for (let k = 2; k < a.length; k += 11) {
  const b = a[k + 10],
    x = a[k] / 40 + ((b << 24) >> 24) * 1024,
    y = a[k + 1] / 40 + (b >> 8) * 1024,
    z = a[k + 2] / 40;
  if (x < 1450 || x > 1720) continue;
  if (y > 1800) north++;
  if (y < -1000) south++;
  if (x > 1500 && x < 1552 && y > -660 && y < -596 && z > 247) aura++;
}
console.log(
  {
    first,
    last,
    north,
    south,
    aura,
    obstacles: yongeRings.length,
    junctions: intersections.length,
    errors: errors.length,
  },
  errors.slice(0, 18),
);
assert(north > 100 && south > 100 && aura > 10);
assert.equal(errors.length, 0);

// Down and up the first flight beside the square's Green P elevator.
// Sample real walking steps independently on both sides of the centre rail.
for (const x of [1603.5, 1606.1]) {
  assert.equal(w.land({ x, y: -1008.52, yaw: 90, pitch: -17 }, 1.655), 1);
  const elevations = new Set();
  for (const key of [1, 2]) {
    let z;
    for (let j = 0; j < 88; j++) {
      const [a, b] = step(1 / 30, key);
      const h = height(a, b);
      assert(pass(a, b));
      if (z != null) assert(Math.abs(h - z) < 0.157);
      elevations.add(h);
      z = h;
    }
    assert(Math.abs(z - (key === 1 ? -1.526 : 0.19)) < 0.001);
  }
  assert.equal(elevations.size, 12);
}
console.log('TMU both stair lanes, down and back, 11 risers');
