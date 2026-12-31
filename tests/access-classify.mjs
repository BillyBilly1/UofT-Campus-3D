import { westOffset, cols, rows } from '../src/simulation/campus/grid.js';
// Historical comparison of the first accessibility pass and a later capture.
// Run after tests/access-audit.mjs with the same EVIDENCE directory.
// Green is the largest *four-way* 0.5 m component, not a navigability oracle.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { PNG } from 'pngjs';
import { collides, bodyRadius } from '../src/simulation/barriers.js';
import { inventory, load } from './access-audit.mjs';
const first = 'qa/upgrade/access/after';
const dir = process.env.EVIDENCE ?? 'qa/upgrade/access/second';
const { pass, height, sim } = load('Campus');
const round = (x) => Math.round(x * 1000) / 1000;
function snapshot(at) {
  const im = PNG.sync.read(fs.readFileSync(at + '/Campus.png'));
  const report = JSON.parse(fs.readFileSync(at + '/Campus.json'));
  assert.equal(im.width, cols);
  assert.equal(im.height, rows);
  const green = (x, y) =>
    im.data.readUInt32BE(4 * ((im.height - 1 - Math.round((y + 460) * 2)) * im.width + Math.round((x + westOffset) * 2))) ===
    0x82d9adff;
  return { report, green };
}
// Reproduce the original 13 probes before separately testing the complete
// one-metre disc. At a cell corner, a diagonal might elude those probes.
function near(green, x, y, r = 1, legacy = true) {
  let d2 = r * r,
    result = null;
  for (let i = Math.ceil(2 * (x - r)); i <= 2 * (x + r); ++i)
    for (let j = Math.ceil(2 * (y - r)); j <= 2 * (y + r); ++j) {
      if (legacy && (i - Math.round(2 * x)) ** 2 + (j - Math.round(2 * y)) ** 2 > 4) continue;
      const a = i / 2,
        b = j / 2,
        q = (a - x) ** 2 + (b - y) ** 2;
      if (q <= d2 && green(a, b)) {
        d2 = q;
        result = [a, b, round(Math.sqrt(q))];
      }
    }
  return result;
}
const prior = snapshot(first),
  now = snapshot(dir);
assert.equal(now.report.staticBoxes, sim.sim.boxes.length, 'Refresh the current collision map');
const { lots } = JSON.parse(gunzipSync(fs.readFileSync('assets/Campus/lots.json.gz')));
const parcels = lots.map(([id, , p]) => {
  const X = p.map((a) => a[0]),
    Y = p.map((a) => a[1]);
  return {
    id,
    p,
    l: Math.min(...X) - bodyRadius,
    b: Math.min(...Y) - bodyRadius,
    r: Math.max(...X) + bodyRadius,
    t: Math.max(...Y) + bodyRadius,
  };
});
function parcel(x, y) {
  let beside = null;
  for (const { id, p, l, b, r, t } of parcels) {
    if (x < l || y < b || x > r || y > t) continue;
    let inside = false,
      a = p.at(-1);
    for (const c of p) {
      if (a[1] > y !== c[1] > y && x < ((c[0] - a[0]) * (y - a[1])) / (c[1] - a[1]) + a[0]) inside = !inside;
      const dx = c[0] - a[0],
        dy = c[1] - a[1];
      const k = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1)));
      if ((x - a[0] - k * dx) ** 2 + (y - a[1] - k * dy) ** 2 < bodyRadius ** 2) beside = { id, tag: 'parcel-edge' };
      a = c;
    }
    if (inside) return { id, tag: 'parcel-inside' };
  }
  return beside;
}
const samples = ['osm\tkind\tx\ty\tcategory\tmunicipal_oid\tbox\tfree\tnearest_main_x\tnearest_main_y\tdistance_m'];
const count = {},
  newMisses = [];
for (const [id, kind, points] of inventory())
  for (const [x, y] of points) {
    const at = near(now.green, x, y);
    if (near(prior.green, x, y)) {
      if (!at) newMisses.push([id, round(x), round(y)]);
      continue;
    }
    const exact = near(now.green, x, y, 1, false),
      nearest = exact ?? near(now.green, x, y, 12, false),
      lot = parcel(x, y);
    const free = pass(x, y),
      box = collides(x, y, sim.sim.boxes);
    const category = at
      ? 'now-connected'
      : exact
        ? 'grid-corner'
        : free
          ? 'free-off-grid'
          : (lot?.tag ?? (box ? 'static-box' : 'mesh-or-ground'));
    count[category] = (count[category] ?? 0) + 1;
    samples.push(
      [
        id,
        kind,
        round(x),
        round(y),
        category,
        lot?.id ?? '',
        Number(box),
        Number(free),
        ...(nearest ?? ['', '', '']),
      ].join('\t'),
    );
  }
assert.equal(samples.length - 1, prior.report.osm.samples - prior.report.osm.nearMain);
assert.equal(
  samples.length - 1 - (count['now-connected'] ?? 0) + newMisses.length,
  now.report.osm.samples - now.report.osm.nearMain,
);
// Resolve coarse-grid ambiguities on the same 1/6 m lattice as free walking.
// Never jump an occupied midpoint, ledge or a diagonal. Record the shortest
// successful trace, compressed only where consecutive steps are collinear.
function escape({ point: [x, y], area }) {
  const info = { point: [x, y], area };
  if (!pass(x, y)) return { ...info, state: 'closed' };
  const queue = [[x, y, -1]],
    seen = new Set([x * 6 + 20000 * y * 6]);
  for (let j = 0; j < queue.length && j < 120000; ++j) {
    const [a, b] = queue[j];
    if (Number.isInteger(a * 2) && Number.isInteger(b * 2) && now.green(a, b)) {
      const trace = [];
      let len = 0,
        dir = 0;
      for (let k = j; k >= 0; ) {
        const [u, v, p] = queue[k];
        const d = p < 0 ? 0 : Math.round(6 * (u - queue[p][0] + 3 * (v - queue[p][1])));
        if (d !== dir || !trace.length) trace.push([round(u), round(v)]);
        dir = d;
        k = p;
        ++len;
      }
      return { ...info, state: 'exit', length: round((len - 1) / 6), route: trace.reverse() };
    }
    const z = height(a, b);
    for (const [u, v] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      const i = Math.round(a * 6) + u,
        k = Math.round(b * 6) + v,
        key = i + 20000 * k;
      if (seen.has(key)) continue;
      const m = i / 6,
        n = k / 6;
      if (!pass(m, n) || !pass((a + m) / 2, (b + n) / 2) || Math.abs(z - height(m, n)) > 0.34) continue;
      seen.add(key);
      queue.push([m, n, j]);
    }
  }
  return { ...info, state: 'no-exit-found', visited: queue.length };
}
const large = (g) => g.area >= 10;
const result = {
  samples: samples.length - 1,
  count,
  newMisses,
  firstIslands: prior.report.largestIslands.filter(large).map(escape),
  currentIslands: now.report.largestIslands.filter(large).map(escape),
};
fs.writeFileSync(dir + '/first-points.tsv', samples.join('\n') + '\n');
fs.writeFileSync(dir + '/classification.json', JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify(result));

// Keep the historical subset above intact. A present-day audit needs *all*
// remaining samples, including any newly occluded by architecture changes.
// Test each of the four-way exits at 5 mm resolution using unrounded points.
const current = [],
  breakdown = {};
for (const [id, kind, points] of inventory())
  for (const [x, y] of points) {
    if (near(now.green, x, y)) continue;
    const exact = near(now.green, x, y, 1, false);
    const nearest = exact ?? near(now.green, x, y, 12, false);
    const lot = parcel(x, y),
      free = pass(x, y),
      box = collides(x, y, sim.sim.boxes);
    const reason = exact
      ? 'grid-corner'
      : free
        ? 'free-off-grid'
        : (lot?.tag ?? (box ? 'static-box' : 'mesh-or-ground'));
    breakdown[reason] = (breakdown[reason] ?? 0) + 1;
    current.push(
      [
        id,
        kind,
        round(x),
        round(y),
        reason,
        lot?.id ?? '',
        Number(box),
        Number(free),
        ...(nearest ?? ['', '', '']),
      ].join('\t'),
    );
  }
assert.equal(current.length, now.report.osm.samples - now.report.osm.nearMain);
fs.writeFileSync(dir + '/current-points.tsv', [samples[0], ...current].join('\n') + '\n');
const exits = result.currentIslands.map(({ point, route, length }) => {
  if (!route) return { point, exit: false };
  let samples = 0,
    blocked = 0,
    peak = 0;
  const exact = route.map((pair) => pair.map((v) => Math.round(v * 6) / 6));
  let floor = height(...point);
  for (let i = 1; i < exact.length; i++) {
    const [a, b] = exact[i - 1],
      [x, y] = exact[i];
    const count = Math.ceil(Math.hypot(x - a, y - b) * 200);
    for (let k = 0; k <= count; k++) {
      const t = k / count,
        p = a + (x - a) * t,
        q = b + (y - b) * t;
      if (!pass(p, q)) blocked++;
      const h = height(p, q);
      peak = Math.max(peak, Math.abs(floor - h));
      floor = h;
      samples++;
    }
  }
  return { point, length, samples, blocked, peak: round(peak), exit: !blocked && peak <= 0.34 };
});
const full = { missed: current.length, breakdown, exits };
fs.writeFileSync(dir + '/current-summary.json', JSON.stringify(full, null, 2) + '\n');
console.log(JSON.stringify(full));
