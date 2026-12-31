// Rerender only previously rejected fronts. Keep the old angle, and look
// for a new clear eye when opaque geometry intersects the old sightline.
import fs from 'node:fs';
import { join } from 'node:path';
import { addRanges, campusTriangles } from '../tools/campus-triangles.js';
import { load } from './access-audit.mjs';
const root = 'qa/spadina-adversary',
  prior = join(root, 'recheck'),
  dir = process.env.EVIDENCE || join(root, 'facades8');
const read = (p) => fs.readFileSync(p, 'utf8');
const json = (k, d = prior) => JSON.parse(read(join(d, k + '.json')));
const write = (k, o) => fs.writeFileSync(join(dir, k + '.json'), JSON.stringify(o, null, 2) + '\n');
const { pass, height } = load('Campus');
const rows = json('review').filter((q) => q.status === '退回' && q.road.startsWith('Spadina'));
const meta = JSON.parse(read('data/catalogue.js').split(' = ')[1].trim().slice(0, -1)).Campus;
const poses = new Map(
  read(join(prior, 'log.jsonl'))
    .trim()
    .split('\n')
    .map((l) => JSON.parse(l))
    .map((q) => [q.name, q.view.slice(0, 6)]),
);
const candidates = json('side-views').Campus;
const locked = process.argv.includes('--as-built') ? json('views', dir).Campus : null;
const sites = new Map(json('inventory').flatMap((q) => [q.face, ...q.pieces].map((f) => [f.key || q.key, f])));
const groups = [],
  spans = new Map(),
  cells = new Map();
const key = (x, y) => Math.floor(x / 4) + Math.floor(y / 4) * 1024;
const add = (view) => {
  const [x, y, , u, v] = view,
    t = Math.ceil(Math.hypot(x - u, y - v));
  for (let j = 0; j <= t; j++) {
    const at = key(u + ((x - u) * j) / t, v + ((y - v) * j) / t);
    for (const a of [-1, 0, 1]) for (const b of [-1024, 0, 1024]) if (!cells.has(at + a + b)) cells.set(at + a + b, []);
  }
};
const round = (v) => +v.toFixed(3);
// Municipal polygons can refer to the upper mass behind a podium. For a
// second view aim at the exposed wall. The first shot remains untouched.
const exposed = {
  a139670: [125.91, 529.0],
  a139672: [125.97, 534.8],
  a139673: [125.92, 540.15],
  a138448: [111.86, 602.0],
  a138451: [117.52, 574.64],
  a138452: [113.74, 592.77],
  a139588: [125.69, -330.13],
  a139598: [125.46, 267.1],
};
const tasks = rows.map((q) => {
  const { key: id } = q,
    eye = poses.get(id),
    label = 'rake-' + id,
    side = locked?.[label] || poses.get(label) || candidates[label],
    f = sites.get(id);
  const { nx, ny, ux, uy } = f;
  const views = [eye, side];
  if (locked?.['clear-' + id]) views.push(locked['clear-' + id]);
  const [x, y] = exposed[id] || side.slice(3, 5);
  for (const d of locked ? [] : [4.1, 5.5, 7.4, 3.2, 9.3, 12])
    for (const k of [0, 0.16, -0.16, 0.43, -0.43, 0.73, -0.73]) {
      const a = x + nx * d + ux * d * k,
        b = y + ny * d + uy * d * k;
      if (!pass(a, b) || height(a, b) > 0.68) continue;
      views.push([a, b, height(a, b) + 1.65, x, y, 1.87 + d * 0.098].map(round));
    }
  views.forEach(add);
  return { id, label, eye, side, views, f, q };
});
const boxes = tasks.map((t) => {
  const v = t.views.flatMap((a) => [a.slice(0, 2), a.slice(3, 5)]);
  return [
    Math.min(...v.map((p) => p[0])) - 1.25,
    Math.min(...v.map((p) => p[1])) - 1.25,
    Math.max(...v.map((p) => p[0])) + 1.25,
    Math.max(...v.map((p) => p[1])) + 1.25,
  ];
});
for (const zone of ['Campus', 'Campus-market']) {
  const lines = JSON.parse(read('.cache/' + zone + '-groups.json'));
  for (const [i, g] of lines.entries()) {
    if (!g.spans?.length || !g.bounds?.every(Number.isFinite) || g.file?.match(/\/(cast|vehicles)\//)) continue;
    const [x, y, z, u, v, h] = g.bounds;
    if (z > 4.55 || h < 0.77 || !boxes.some(([a, b, c, d]) => c >= x && d >= y && a <= u && b <= v)) continue;
    addRanges(spans, g, groups.push((zone === 'Campus' ? 'A' : 'H') + (i + 1) + ' ' + g.name) - 1);
  }
}
for (const { p, pane, indices, runs } of campusTriangles(read, meta, spans)) {
  if (pane) continue;
  for (const [owner, start, end] of runs)
    for (let q = start; q < end; q += 3) {
      const a = 3 * indices[q],
        b = 3 * indices[q + 1],
        c = 3 * indices[q + 2],
        z = p[a + 2],
        r = p[b + 2],
        s = p[c + 2];
      if (Math.min(z, r, s) > 4.55 || Math.max(z, r, s) < 0.77) continue;
      const x = p[a],
        y = p[a + 1],
        u = p[b],
        v = p[b + 1],
        w = p[c],
        h = p[c + 1];
      const l = Math.floor(Math.min(x, u, w) / 4),
        k = Math.floor(Math.min(y, v, h) / 4);
      for (let i = l; i <= Math.max(x, u, w) / 4; i++)
        for (let j = k; j <= Math.max(y, v, h) / 4; j++) {
          const cell = cells.get(i + 1024 * j);
          if (cell) cell.push(x, y, z, u - x, v - y, r - z, w - x, h - y, s - z, owner);
        }
    }
}
function hit(view, f, across, z) {
  const [x, y, h, u, v] = view;
  const dx = u + f.ux * across - x,
    dy = v + f.uy * across - y,
    dz = z - h,
    dist = Math.hypot(dx, dy);
  if (dist < 2) return { owner: 'close' };
  let near = 1 - Math.min(1.2 / dist, 0.32),
    owner;
  const tested = new Set();
  for (let t = 0; t < near; t += 0.37 / dist) {
    const k = key(x + t * dx, y + t * dy);
    if (tested.has(k)) continue;
    tested.add(k);
    const arr = cells.get(k);
    if (!arr) continue;
    for (let i = 0; i < arr.length; i += 10) {
      const a = arr[i + 3],
        b = arr[i + 4],
        c = arr[i + 5],
        d = arr[i + 6],
        e = arr[i + 7],
        g = arr[i + 8];
      const px = dy * g - dz * e,
        py = dz * d - dx * g,
        pz = dx * e - dy * d,
        det = a * px + b * py + c * pz;
      if (Math.abs(det) < 1e-9) continue;
      const vx = x - arr[i],
        vy = y - arr[i + 1],
        vz = h - arr[i + 2];
      const m = (vx * px + vy * py + vz * pz) / det;
      if (m < 0 || m > 1) continue;
      const qx = vy * c - vz * b,
        qy = vz * a - vx * c,
        qz = vx * b - vy * a,
        n = (dx * qx + dy * qy + dz * qz) / det;
      if (n < 0 || m + n > 1) continue;
      const depth = (d * qx + e * qy + g * qz) / det;
      if (depth > 0.055 / dist && depth < near) {
        near = depth;
        owner = arr[i + 9];
      }
    }
  }
  return owner === undefined ? null : { owner: groups[owner], distance: round(near * dist) };
}
const all = {},
  extra = {},
  proof = [];
const manual = new Set(
  'a138815 a138818 a138448 a138451 a138452 a139598 a139599 a139600 a139578 h140696s18u0 h140793s4u2 alink140466s6u0 alink140466s6u1 alink141156 alink141255s0u4 a357676 a138155 a138944'.split(
    ' ',
  ),
);
for (const t of tasks) {
  const { id, label, eye, side, views, f, q } = t;
  const inspect = (v) => {
    const width = Math.min(f.w * 0.34, 1.26);
    const hits = [-width, 0, width].flatMap((a) => [1.01, 1.75, 2.52, 3.43].map((z) => hit(v, f, a, z)));
    const [x, y, , u, w] = v;
    const angle = Math.abs((x - u) * f.ux + (y - w) * f.uy) / Math.max(0.01, Math.hypot(x - u, y - w));
    return {
      view: v,
      free: pass(x, y),
      angle: round(angle),
      blocked: hits.filter(Boolean).length,
      centre: !!(hits[5] || hits[6]),
      first: hits.filter(Boolean).sort((a, b) => a.distance - b.distance)[0],
    };
  };
  const base = inspect(eye);
  let rake = inspect(side);
  all[id] = eye;
  all[label] = side;
  const flag = (b) => !b.free || b.centre || b.blocked >= 3;
  let replacement;
  if (locked) {
    if (views[2]) {
      replacement = inspect(views[2]);
      extra['clear-' + id] = replacement.view;
    }
  } else if (flag(base) || flag(rake) || manual.has(id) || q.reason.includes('视线')) {
    const list = views.slice(2).map(inspect);
    if (!poses.has(label) && (flag(rake) || exposed[id])) {
      const sideScore = (s) =>
        s.blocked * 7 +
        Number(s.centre) * 15 +
        Math.abs(s.angle - 0.62) +
        Math.abs(Math.hypot(s.view[0] - s.view[3], s.view[1] - s.view[4]) - 7.8) * 0.062;
      rake = list.filter((q) => q.angle >= 0.35).sort((a, b) => sideScore(a) - sideScore(b))[0] || rake;
      all[label] = rake.view;
    }
    const score = (s) =>
      s.blocked * 5 +
      Number(s.centre) * 12 +
      Math.abs(s.angle - (flag(rake) ? 0.45 : 0.16)) +
      Math.abs(Math.hypot(s.view[0] - s.view[3], s.view[1] - s.view[4]) - 5.5) * 0.08;
    replacement = list.filter((s) => s !== rake).sort((a, b) => score(a) - score(b))[0];
    if (replacement) extra['clear-' + id] = replacement.view;
  }
  proof.push({
    key: id,
    label: q.label,
    road: q.road,
    source: q.source,
    prior: q.status,
    reason: q.reason,
    base,
    rake,
    replacement,
  });
}
Object.assign(all, extra);
if (locked) write('as-built-sightlines', proof);
else {
  write('views', { Campus: all });
  write('extra', { Campus: extra });
  write('sightlines', proof);
}
console.log(
  'all',
  Object.keys(all).length,
  'target',
  tasks.length,
  'supplement',
  Object.keys(extra).length,
  'remaining unclear',
  proof.filter((p) => p.replacement?.blocked > 2).map((p) => p.key),
);
