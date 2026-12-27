import { drums, parked, beds, junctions, profile, crossY, queenCar } from '../src/simulation/campus/axis-profile.js';
import { load } from './access-audit.mjs';
import assert from 'node:assert/strict';
import { list, stillAt, axisBase } from '../src/simulation/campus/locations.js';
import { axisStops, axisRings } from '../src/simulation/campus/axis.js';
import { matches, placesFor } from '../src/ui/places.js';
import { frontageKeywords } from '../src/ui/axis-search.js';
const { sim: w, meta, pass, height } = load('Campus');
const base = axisBase,
  first = base + 1,
  last = base + axisStops.length;
assert.equal(list.length, stillAt.length);
assert.equal(meta.npcEnabled, false);
assert.equal(meta.stops.length, list.length);
const places = placesFor('Campus', meta.stops);
assert.equal(frontageKeywords.length, axisStops.length);
for (const [term, id] of [
  ['Whole Foods', 8],
  ['SickKids', 19],
  ['Osgoode Station', 36],
  ['Duke of Cornwall', 25],
  ['花店', 4],
]) {
  assert(
    matches(places, term).some((p) => p.index === base + id - 1),
    term,
  );
}
const step = (dt = 0, keys = 0) => Array.from(w.step(dt, keys, 0));
const gap = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
function jump(n) {
  assert.equal(w.jump(n - 1), 1, 'M' + n);
  const q = list[n - 1].pose;
  assert(gap(step(), [q.x, q.y]) < 0.3, 'landing M' + n);
}
function route(n, walk = false) {
  const goal = list[n - 1].pose;
  const label =
    step()
      .slice(0, 2)
      .map((v) => v.toFixed(2)) +
    ' to M' +
    n;
  assert(w.plan(goal.x, goal.y) > 1, 'no route ' + label);
  const length = w.routeLength();
  if (!walk) return length;
  w.follow();
  for (let i = 0; i < 22000 && step()[7]; i++) step(0.071, 256);
  const d = gap(step(), [goal.x, goal.y]);
  assert(d < 0.65, 'stopped ' + label + ' at ' + step().slice(0, 3) + ' remaining ' + d);
  return length;
}
for (let i = first; i <= last; i++) {
  jump(i);
  assert(gap(step(), meta.stops[i - 1]) < 0.31, 'rebuild stale stop M' + i);
}
for (const [x, y] of [...drums, ...parked, ...beds.map((q) => q.slice(1)), [queenCar.x - 12, queenCar.y]]) {
  assert(!pass(x, y), 'street furniture ' + [x, y]);
}
for (const [street, d, y] of [
  ['ELM ST', -89.22, -794.41],
  ['ORDE ST', -26, -532.19],
]) {
  const j = junctions.find((q) => q[1] === street);
  const x = profile(j[0])[0] + d;
  assert(Math.abs(crossY(j, d) - y) < 0.01, 'street bend ' + street);
  assert(pass(x, y), 'blocked street bend ' + street);
}
for (const j of junctions)
  for (const s of [-1, 1]) {
    if (!j[1] || !j[s < 0 ? 2 : 3] || j[0] < -1525) continue;
    const x = profile(j[0])[0] + s * 53,
      y = crossY(j, s * 53);
    assert(Number.isFinite(height(x, y)));
    assert(
      [0, -1.8, 1.8, -3.1, 3.1, -4.7, 4.7].some((d) => pass(x, y + d)),
      'street cutoff ' + [j[1], x, y],
    );
  }
for (const [x, y] of [
  [924.36, 699],
  [928, 702],
  [928, 703.56],
  [928, -457],
  [939, -459],
])
  assert(pass(x, y), 'join ' + [x, y]);
console.log('landings', first, last, 'rings', axisRings.length);
const runs = [
  [first, last],
  [last, first],
];
for (const [a, b] of runs) {
  jump(a);
  const d = route(b);
  console.log('direct', a, b, d);
  assert(d > 2800 && d < 3300);
}
// One spawn for the whole round trip. Both arcs of Queen's Park, including
// a visit to the Prince Arthur court and a walk beneath the hotel arcade.
const stops = (...ids) => ids.map((i) => base + i);
jump(first);
let meters = 0;
for (const leg of [
  stops(2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 12),
  [217, 213, 241, 239, 229, 226, 389],
  stops(14, 15, 16, 17, 19, 18, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 35, 32, 33, 30, 31, 34, 36),
  stops(31, 30, 27, 25, 22, 20, 17, 15),
  [210, 357, 161, 349, 212, 215],
  stops(13, 9, 7, 5, 2, 1),
]) {
  const d = leg.reduce((m, n) => m + route(n, true), 0);
  console.log('walk', leg.at(-1), d.toFixed(1));
  meters += d;
}
console.log('round trip', meters.toFixed(1));
