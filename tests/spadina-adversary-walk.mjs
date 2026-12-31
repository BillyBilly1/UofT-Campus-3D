// Diagnose walk barriers without clipping the road samples to the play region.
// The campus walk asset includes surveyed centre lines of both carriageways.
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { join } from 'node:path';
import { load } from './access-audit.mjs';
import { northRoads, southRoads, sectionAt } from '../src/simulation/spadina.js';
const out = process.env.EVIDENCE || 'qa/spadina-adversary/current';
const offset = process.env.OFFSET?.split(',').map(Number);
const linkRoads = offset ? (await import('../src/simulation/spadina-corridor.js')).linkRoads : [];
fs.mkdirSync(out, { recursive: true });
const { features } = JSON.parse(gunzipSync(fs.readFileSync('assets/Campus/walks.json.gz')));
const axis = features.filter(
  ([, t, p]) =>
    /^Spadina (Avenue|Road|Crescent)$/.test(t.name) &&
    t.highway &&
    p.some(([x, y]) => x < 270 && x > 0 && y < 800 && y > -700),
);
const rows = [];
function spans(fn, start, end) {
  const runs = [];
  let s;
  for (let i = 0; i * 0.25 < end - start; i++) {
    const at = start + i * 0.25,
      ok = fn(at);
    if (!ok && s === undefined) s = at;
    if (ok && s !== undefined) {
      runs.push([s, at]);
      s = undefined;
    }
  }
  if (s !== undefined) runs.push([s, end]);
  return runs.map((p) => p.map((v) => +v.toFixed(2)));
}
function test(zone, road, { name, start, end, at }, pass) {
  const blocked = spans((t) => [-0.7, -0.4, -0.15, 0, 0.15, 0.4, 0.7].some((f) => pass(...at(t, f))), start, end);
  const walk = spans((t) => pass(...at(t, 0)), start, end);
  const cuts = blocked.map(([a, b]) => at((a + b) / 2, 0).map((x) => +x.toFixed(2)));
  rows.push({ zone, road, name, start, end, allBlocked: blocked, centreBlocked: walk, centres: cuts });
}
const { pass, height } = load('Campus');
for (const [id, t, p] of axis) {
  const E = [];
  for (let i = 1; i < p.length; i++) {
    const [x, y] = p[i - 1],
      [u, v] = p[i],
      d = Math.hypot(u - x, v - y),
      start = E.at(-1)?.end || 0;
    if (!d) continue;
    E.push({ x, y, cos: (u - x) / d, sin: (v - y) / d, start, end: start + d });
  }
  const at = (t, f) => {
    const e = E.find((w) => w.end >= t) || E.at(-1);
    return [e.x + e.cos * (t - e.start) - e.sin * f * 5, e.y + e.sin * (t - e.start) + e.cos * f * 5];
  };
  test('Campus', id, { name: t.name, start: 0, end: +E.at(-1).end.toFixed(3), at }, pass);
}
const china = offset ? (x, y) => pass(x + offset[0], y + offset[1]) : load('Chinatown').pass;
for (const [zone, roads, walk] of [
  ['Campus', northRoads, pass],
  ['Link', linkRoads, pass],
  ['Chinatown', southRoads, china],
]) {
  for (const r of roads) {
    const at = (t, f) => {
      const [c, w] = sectionAt(r, t);
      return r.north ? [c + w * f, t] : [t, c + w * f];
    };
    test(zone, 'extension', { ...r, at }, walk);
    if (offset && r.points.some((p) => p[3] > 0.01)) {
      for (const side of [-1, 1]) {
        const at = (t, f) => {
          const [c, w, s] = sectionAt(r, t),
            v = c + side * (w + s * (0.5 + 0.5 * f));
          return r.north ? [v, t] : [t, v];
        };
        test(
          zone,
          'sidewalk',
          { ...r, name: r.name + (r.north ? (side < 0 ? ' W' : ' E') : side < 0 ? ' S' : ' N'), at },
          walk,
        );
      }
    }
  }
}
for (const [name, x, y, c, w] of [
  ['Avenue', -5, -75, 160, 14],
  ['Dundas', -5, -124, 208, 8],
])
  test(
    'Chinatown',
    'core',
    { name, start: y, end: c, at: (t, f) => (name === 'Avenue' ? [x + w * f, t] : [t, x + w * f]) },
    china,
  );
if (offset) {
  for (const row of rows)
    if (row.zone === 'Chinatown') {
      row.centres = row.centres.map(([x, y]) => [x + offset[0], y + offset[1]].map((v) => +v.toFixed(2)));
    }
  // Check a connected northbound route in BOTH carriageways. A clear
  // cross-section alone can miss a staggered wall or a sudden grade step.
  const ladder = [];
  const h = 0.25;
  for (const side of [-1, 1]) {
    const segments = axis.filter(
      ([, t, p]) => t.name === 'Spadina Road' || (side > 0 ? p[0][1] < p.at(-1)[1] : p[0][1] > p.at(-1)[1]),
    );
    function surveyed(y) {
      const results = [];
      for (const [, , line] of segments)
        for (let i = 1; i < line.length; i++) {
          const [a, b] = line[i - 1],
            [c, d] = line[i];
          if (y >= Math.min(b, d) && y <= Math.max(b, d) && Math.abs(b - d) > 0.0001)
            results.push(a + ((c - a) * (y - b)) / (d - b));
        }
      if (!results.length) return null;
      return side < 0 ? Math.min(...results) : Math.max(...results);
    }
    const blend = (a, b, t) => a + (b - a) * Math.min(1, Math.max(0, t));
    function centre(y) {
      if (y >= 762) {
        const [c, w] = sectionAt(northRoads[0], y);
        return c + w * 0.47 * side;
      }
      if (y >= 584) {
        const x = surveyed(y) ?? blend(133.73, 124.36, (y - 573.53) / 56.23);
        return x + side * 3.6 + blend(0, 2.2, (y - 731) / 31);
      }
      if (y > 552) {
        const x = surveyed(552) ?? 133.73;
        return blend(x, centre(584), (y - 552) / 32);
      }
      if (y >= -439) {
        const x = surveyed(y);
        if (x === null) throw Error('Missing road survey at ' + y);
        return x;
      }
      if (y >= -883) {
        const [c, w] = sectionAt(linkRoads[0], y);
        return c + w * 0.625 * side;
      }
      if (y >= offset[1] - 75) return offset[0] - 4.6 + 8.9 * side;
      const [c, w] = sectionAt(southRoads[0], y - offset[1]);
      return offset[0] + c + w * 0.615 * side;
    }
    const samples = [],
      width = 3.25,
      n = Math.ceil((2 * width) / h) + 1;
    let reach = null,
      lastX = null,
      priorH = null,
      misses = 0,
      worstShift = 0;
    const discontinuities = [];
    for (let y = Math.ceil((southRoads[0].start + offset[1]) / h) * h; y <= northRoads[0].end; y += h) {
      const x = centre(y),
        left = Math.round((x - width) / h) * h;
      const levels = Array.from({ length: n }, (_, k) => (pass(left + h * k, y) ? height(left + h * k, y) : NaN));
      const gap = lastX == null ? 0 : Math.round((left - lastX) / h);
      worstShift = Math.max(worstShift, Math.abs(gap) * h);
      const ok = levels.map(
        (z, k) =>
          Number.isFinite(z) &&
          (!reach || (reach[k + gap] && Math.abs(z - priorH[k + gap]) <= 0.27 && pass(left + h * k, y - h * 0.5))),
      );
      // A north move is followed by zero or more quarter-metre side steps.
      if (!ok.some(Boolean)) {
        if (reach) {
          const reason = levels.some(Number.isFinite) ? 'line/level' : 'closed';
          discontinuities.push({ x: +x.toFixed(2), y, reason, gap });
        }
        reach = null;
        misses++;
        continue;
      }
      for (const direction of [-1, 1]) {
        for (let k = direction > 0 ? 1 : n - 2; k >= 0 && k < n; k += direction) {
          const i = k - direction;
          if (!ok[k] && ok[i] && Math.abs(levels[i] - levels[k]) <= 0.27 && pass(left + h * (k - 0.5 * direction), y))
            ok[k] = true;
        }
      }
      reach = ok;
      priorH = levels;
      lastX = left;
      if (Number.isInteger(y) && y % 10 === 0) samples.push([y, +x.toFixed(3), ok.filter(Boolean).length]);
    }
    ladder.push({ side: side < 0 ? 'W' : 'E', misses, worstShift, discontinuities, samples });
    console.log('Connected route', side, 'resets', misses, 'events', JSON.stringify(discontinuities.slice(0, 12)));
  }
  fs.writeFileSync(join(out, 'route.json'), JSON.stringify(ladder) + '\n');
}
fs.writeFileSync(join(out, 'walk.json'), JSON.stringify(rows, null, 2) + '\n');
for (const row of rows)
  if (row.allBlocked.length || (typeof row.road === 'number' && row.centreBlocked.length))
    console.log(
      row.zone,
      row.road,
      row.name,
      JSON.stringify(row.allBlocked),
      JSON.stringify(row.centres),
      JSON.stringify(row.centreBlocked).slice(0, 140),
    );
