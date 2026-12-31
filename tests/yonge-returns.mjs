import assert from 'node:assert/strict';
import { load } from './access-audit.mjs';
import { civic } from '../src/simulation/campus/yonge-addresses.js';
import { armY, intersections } from '../src/simulation/campus/yonge-profile.js';
import { inside } from '../src/simulation/campus/axis.js';
import { placesFor, matches } from '../src/ui/places.js';
import { lots } from '../src/world/campus/buildings/yonge-returns/lots.js';
import { paving, city, wood, trees } from '../src/world/campus/buildings/yonge-returns/streets.js';
import { yongeBase } from '../src/simulation/campus/locations.js';
const { pass, height, meta, sim } = load('Campus');
const places = placesFor('Campus', meta.stops);
const failures = [];
let seen = 0;
for (const [number, y, s] of civic) {
  assert(s === 1 || s === -1);
  if (y < -1443.39) continue;
  seen++;
  for (const query of [number + ' Yonge St', '央街' + number]) {
    if (!matches(places, query).some((p) => p.index >= yongeBase)) failures.push(query);
  }
}
assert.equal(civic.length, 114);
assert.equal(seen, 111);
// A camera can see over Victoria St without a pedestrian being able to
// reach its pavement. Require genuine landings at both theatres and parks.
for (const [x, y] of [
  [1685, -1143.83],
  [1685.3, -1357],
  [1445, -32],
  [1446, -7],
  [1442, -510],
]) {
  assert(pass(x, y), 'Blocked pavement at ' + [x, y]);
  assert.equal(sim.land({ x, y, yaw: 182, pitch: 4 }, 1.655), 1, 'Landing at ' + [x, y]);
}
const ids = new Set();
for (const [oid, p, h, n, k, face, exposed, [x, y, r]] of lots) {
  ids.add(oid);
  assert(h > 0 && n >= 0 && p.length >= 3 && exposed.length === p.length && face < p.length && r > 1, oid);
  assert(inside(x, y, p), oid);
  let area = 0;
  for (const [j, [a, b]] of p.entries()) {
    const [u, v] = p[(j + 1) % p.length];
    area += a * v - b * u;
  }
  assert(area > 40, oid);
}
for (const [, p] of paving) assert(p.length > 2);
import { yongeRings } from '../src/simulation/campus/yonge.js';
const footprints = yongeRings.map((r) => [
  Math.min(...r.map((t) => t[0])),
  Math.max(...r.map((t) => t[0])),
  Math.min(...r.map((t) => t[1])),
  Math.max(...r.map((t) => t[1])),
  r,
]);
let total = 0,
  arms = 0;
// Each step must have a connected predecessor on the same street. A
// different free pixel in every cross section alone would not suffice.
for (const j of intersections)
  for (const a of j.arms) {
    const id = 'S' + String(++arms).padStart(2, '0');
    const limit = Math.floor((a.r + 1.63) * 4);
    let prev = new Map();
    let d = 0;
    for (; d < a.length; d += 0.5) {
      const x = j.x + d * a.s,
        y = armY(j, a, d * a.s);
      const next = new Map();
      if (
        d > j.w &&
        footprints.some(([l, r, b, t, p]) => x > l && x < r && y > b && y < t && inside(x, y, p))
      )
        failures.push([id, 'wall', d]);
      for (let k = -limit; k <= limit; k++) {
        const t = y + k * 0.25;
        if (!pass(x, t)) continue;
        const z = height(x, t);
        if (!d || [-1, 0, 1].some((u) => prev.has(k + u) && Math.abs(prev.get(k + u) - z) < 0.185))
          next.set(k, z);
      }
      if (!next.size) break;
      prev = next;
    }
    if (d < a.length) failures.push([id, a.name, d, a.length]);
    total += d;
  }
console.log({
  sites: seen,
  arms,
  total,
  massRecords: ids.size,
  sections: lots.length,
  paving: paving.length,
  osmTrees: trees.length,
  cityTrees: city.length,
  woodCandidates: wood.length,
  failures,
});
assert.equal(arms, 63);
assert.deepEqual(failures, []);
// Query the public street numbers separately from the 114-point sample.
import { civicByName } from '../src/ui/yonge-civic.js';
import { yongeStops } from '../src/simulation/campus/yonge.js';
assert.equal(civicByName.size, 626);
for (const [number, y] of civicByName) {
  const gap = Math.min(...yongeStops.map((row) => Math.abs(row[3] - y)));
  for (const query of [number + ' Yonge Street', '央街' + number + '号']) {
    const result = matches(places, query);
    assert.equal(result.length, 1, query);
    const stop = yongeStops[result[0].index - yongeBase];
    assert.equal(Math.abs(stop[3] - y), gap, query);
  }
}
console.log('Exact address search in both languages', civicByName.size);
assert.equal(matches(places, '234 Yonge Street').length, 0);
assert.equal(matches(places, '762A Yonge St').length, 1);
assert.equal(matches(places, '央街1234').length, 1);

// Test the continuation beyond the old Gould boundary in both directions.
// Stay on the paved apron and verify the pond, lamp and fixtures stay solid.
const approaches = [
  [
    [1576, -864],
    [1682, -864],
    [1682, -889],
    [1682, -931],
  ],
  [
    [1682, -864],
    [1682, -861],
    [1770, -861],
  ],
  [
    [1682, -864],
    [1682, -880],
    [1688, -880],
  ],
];
for (const path of approaches)
  for (const route of [path, path.slice().reverse()]) {
    let last;
    for (let i = 1; i < route.length; i++) {
      const [a, b] = route[i - 1],
        [u, v] = route[i],
        n = Math.ceil(Math.hypot(u - a, v - b) * 10);
      for (let k = 0; k <= n; k++) {
        const x = a + ((u - a) * k) / n,
          y = b + ((v - b) * k) / n;
        assert(pass(x, y), 'Gould / Victoria blocked ' + [x, y]);
        const z = height(x, y);
        if (last != null) assert(Math.abs(z - last) < 0.186, 'Step ' + [x, y, z, last]);
        last = z;
      }
    }
  }
for (const [x, y] of [
  [1710, -884],
  [1690, -866.5],
  [1704.04, -864.77],
  [1693.7, -867.59],
  [1676.12, -921.47],
])
  assert(!pass(x, y), 'Missing pool or fixture at ' + [x, y]);
console.log('Gould / Bond and Victoria approaches, 10 cm intervals in both directions');
