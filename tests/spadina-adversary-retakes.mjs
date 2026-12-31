// A second street-level angle for questionable views. Prefer a clear ray
// from a legal eye point; never move the main before/after camera.
import fs from 'node:fs';
import { join } from 'node:path';
import { load } from './access-audit.mjs';
import { east, north } from '../src/simulation/spadina-origin.js';
const dir = process.env.EVIDENCE || 'qa/spadina-adversary/after';
const read = (name) => JSON.parse(fs.readFileSync(join(dir, name + '.json')));
const { pass, height } = load('Campus');
const old = new Map(JSON.parse(fs.readFileSync('qa/spadina-adversary/before/review.json')).map((q) => [q.key, q]));
const items = read('inventory'),
  doors = new Map(read('doors').map((q) => [q.key, q]));
const landings = Object.groupBy(read('landings'), (r) => r.key);
const paths = read('paths');
const sites = read('landings').map((r, i) => ({ ...r, path: paths[i] }));
const poses = {},
  urgent = {},
  intro = [];
for (const q of items) {
  if (q.base > 0 || q.replaced || old.get(q.key)?.same) continue;
  const [dx, dy] = q.zone === 'Campus' ? [0, 0] : [east, north];
  for (const f of [q.face, ...q.pieces]) {
    const key = f.key || q.key,
      stage = old.get(key);
    const probe = doors.get(key);
    const priority =
      'PGCR'.includes(stage?.vote || '?') ||
      !probe?.cameraFree ||
      probe?.access.some((p) => !p.atEntry || p.threshold === false || p.inner);
    const northPath = !f.key && landings[key]?.[0],
      path = northPath ? sites.find((p) => p.key === key)?.path : null;
    const face = path
      ? { nx: -path.k.x, ny: -path.k.y, ux: path.k.y, uy: -path.k.x, w: path.width, x: path.entry.x, y: path.entry.y }
      : f;
    const { nx, ny, ux, uy } = face;
    const along = f.entries?.[0]?.offset ?? (f.door != null ? (f.door - 0.5) * f.w : 0);
    const x = face.x + dx + ux * along,
      y = face.y + dy + uy * along;
    const goal = path ? Math.max(5, (path.yStart || 0) + 3) : Math.min(9, Math.max(4, f.w * 0.35));
    let best = null;
    for (const radius of [goal, goal + 0.8, goal + 2, 4.1, 2.8, 9.5, 13, 18, 25])
      for (const skew of [-0.63, 0.63, 0.41, -0.41, -0.85, 0.85, 0.22, -0.22]) {
        const a = x + nx * radius + ux * radius * skew,
          b = y + ny * radius + uy * radius * skew;
        if (!pass(a, b)) continue;
        const z = height(a, b);
        if (!Number.isFinite(z) || z > 0.7) continue;
        let penalty = Math.abs(radius - goal) + Math.abs(Math.abs(skew) - 0.63) * 3;
        const edge = path ? Math.max(0.75, path.yStart + 0.4) : 0.95;
        for (let d = edge; d < radius; d += 0.42)
          if (!pass(x + ((a - x) * d) / radius, y + ((b - y) * d) / radius)) penalty += 0.7;
        if (best && penalty >= best.penalty) continue;
        best = {
          penalty,
          view: [a, b, 1.65 + z, x, y, 1.95 + Math.min(1.5, radius * 0.105)].map((v) => +v.toFixed(3)),
        };
      }
    if (!best) continue;
    const name = 'rake-' + key;
    poses[name] = best.view;
    if (priority && q.focus && best.penalty < 4) {
      urgent[name] = best.view;
      intro.push({ key: name, label: f.name || q.label });
    }
  }
}
for (const [file, data] of Object.entries({
  'side-views': { Campus: poses },
  'side-priority': { Campus: urgent },
  'side-index': intro,
}))
  fs.writeFileSync(join(dir, file + '.json'), JSON.stringify(data) + '\n');
console.log('alternate views', Object.keys(poses).length, 'priority', intro.length);
