// Inspect the Graffiti Alley survey centre line at the Queen southbound
// island. Try both the supplied straight edge and a short detour on foot.
// Quarter-metre steps must have a free midpoint and a climb <= 27 cm.
import fs from 'node:fs';
import { join } from 'node:path';
import { load } from './access-audit.mjs';
import { east, north } from '../src/simulation/spadina-origin.js';
import { islands } from '../src/simulation/chinatown/queen-stops.js';
import { islandAt } from '../src/simulation/chinatown/spadina-stop.js';
const dir = process.env.EVIDENCE || 'qa/spadina-adversary/recheck';
const { pass, height, sim } = load('Campus');
const x = east - 9.5,
  y = north - 534.25,
  step = 0.25;
const round = (t) => +t.toFixed(3);
const node = (i, j) => [round(x + i * step), round(y + j * step)];
const stop = islands.find((s) => s.name === 'Queen' && !s.north);
const region = islandAt(stop.rows, y - north);
const near = sim.sim.boxes
  .filter((r) => r.left < x + 0.32 && r.right > x - 0.32 && r.bottom < y + 0.32 && r.top > y - 0.32)
  .map((r) => [r.left, r.right, r.bottom, r.top].map(round));
const key = (i, j) => i + j * 1024;
const path = [];
const queue = [[-16, 0]],
  back = new Map([[key(-16, 0), null]]),
  visited = new Set();
if (!pass(...node(-16, 0)) || !pass(...node(16, 0))) throw Error('End point obstructed');
const steps = [
  [1, 0],
  [0, 1],
  [0, -1],
  [-1, 0],
];
for (let n = 0; n < queue.length; n++) {
  const [i, j] = queue[n],
    p = node(i, j),
    z = height(...p);
  if (i === 16 && j === 0) {
    let index = [i, j];
    while (index) {
      const r = node(...index);
      path.unshift([...r, round(height(...r))]);
      index = back.get(key(...index));
    }
    break;
  }
  for (const [dx, dy] of steps) {
    const a = i + dx,
      b = j + dy,
      u = key(a, b);
    if (a < -30 || a > 30 || Math.abs(b) > 152 || back.has(u) || visited.has(u)) continue;
    const q = node(a, b);
    if (!pass(...q)) {
      visited.add(u);
      continue;
    }
    if (Math.abs(height(...q) - z) > 0.27 || !pass(...node(i + dx * 0.5, j + dy * 0.5))) continue;
    queue.push([a, b]);
    back.set(u, [i, j]);
  }
}
const corners = path.filter(
  (p, i, v) => !i || i === v.length - 1 || (v[i - 1][0] !== v[i + 1][0] && v[i - 1][1] !== v[i + 1][1]),
);
const report = {
  road: 'Graffiti Alley',
  site: [round(x), round(y)],
  centreOpen: pass(x, y),
  platform: [round(region[0] + east), round(region[1] + east), round(region[2])],
  near,
  reachable: !!path.length,
  walkMetres: path.length ? (path.length - 1) * step : null,
  maxAlong: path.length ? round(Math.max(...path.map((p) => Math.abs(p[1] - y)))) : null,
  corners,
  path,
};
fs.writeFileSync(join(dir, 'platform-detour.json'), JSON.stringify(report) + '\n');
console.log(
  'centre',
  report.centreOpen,
  'walkable',
  report.reachable,
  'distance',
  report.walkMetres,
  'offset',
  report.maxAlong,
  'turns',
  corners.length,
  JSON.stringify(corners.slice(0, 9)),
);
