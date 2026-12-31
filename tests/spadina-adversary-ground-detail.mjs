// Follow up low-plane disagreements with full-height rays. A road plane
// below a stair, ramp or stop is not the surface the player stands on.
// Query only the previously identified clusters and restrict slopes.
import fs from 'node:fs';
import { join } from 'node:path';
import { addRanges, campusTriangles } from '../tools/campus-triangles.js';
const dir = process.env.EVIDENCE || 'qa/spadina-adversary/final';
const read = (p) => fs.readFileSync(p, 'utf8');
const meta = JSON.parse(read('data/catalogue.js').split(' = ')[1].trim().slice(0, -1)).Campus;
const groups = [];
const spans = new Map(),
  cells = new Map();
const grade = JSON.parse(read(join(dir, 'grade.json')));
const targets = grade.clusters.flatMap((g, index) =>
  [-0.112, 0, 0.112].flatMap((dx) =>
    [-0.112, 0, 0.112].map((dy) => ({ index, x: g.x + dx, y: g.y + dy, z: g.player, hits: [] })),
  ),
);
const cell = (x, y) => Math.floor(x / 8) + Math.floor(y / 8) * 1024;
for (const t of targets) {
  const key = cell(t.x, t.y);
  if (!cells.has(key)) cells.set(key, []);
  cells.get(key).push(t);
}
for (const zone of ['Campus', 'Campus-market']) {
  const lines = JSON.parse(read('.cache/' + zone + '-groups.json'));
  for (const [i, g] of lines.entries()) {
    if (!g.spans?.length || !g.bounds?.every(Number.isFinite) || g.file?.match(/\/(cast|vehicles)\//)) continue;
    const [x, y, z, u, v, h] = g.bounds;
    if (!targets.some((t) => t.x >= x && t.x <= u && t.y >= y && t.y <= v && t.z + 0.5 >= z && t.z - 0.8 <= h))
      continue;
    addRanges(spans, g, groups.push((zone === 'Campus' ? 'A' : 'H') + (i + 1) + ' ' + g.name) - 1);
  }
}
for (const { p, pane, indices, runs, material } of campusTriangles(read, meta, spans)) {
  if (pane) continue;
  for (const [owner, start, end] of runs)
    for (let q = start; q < end; q += 3) {
      const a = 3 * indices[q],
        b = 3 * indices[q + 1],
        c = 3 * indices[q + 2];
      const z = p[a + 2],
        r = p[b + 2],
        s = p[c + 2];
      if (Math.min(z, r, s) > 1.5 || Math.max(z, r, s) < -0.9) continue;
      const x = p[a],
        y = p[a + 1],
        u = p[b],
        v = p[b + 1],
        w = p[c],
        h = p[c + 1];
      const ax = u - x,
        ay = v - y,
        bx = w - x,
        by = h - y,
        det = ax * by - ay * bx;
      if (
        Math.abs(det) < 1e-7 ||
        Math.hypot(ay * (s - z) - (r - z) * by, (r - z) * bx - ax * (s - z)) > Math.abs(det) * 0.65
      )
        continue;
      const l = Math.floor(Math.min(x, u, w) / 8),
        k = Math.floor(Math.min(y, v, h) / 8);
      for (let i = l; i <= Math.max(x, u, w) / 8; i++)
        for (let j = k; j <= Math.max(y, v, h) / 8; j++) {
          const batch = cells.get(i + 1024 * j);
          if (!batch) continue;
          for (const t of batch) {
            const m = ((t.x - x) * by - (t.y - y) * bx) / det,
              n = ((t.y - y) * ax - (t.x - x) * ay) / det;
            if (m < -0.00001 || n < -0.00001 || m + n > 1.00001) continue;
            const level = z + (r - z) * m + (s - z) * n;
            if (level < t.z - 0.8 || level > t.z + 0.5) continue;
            t.hits.push({ z: +level.toFixed(4), owner: groups[owner], material: +material[indices[q]].toFixed(5) });
          }
        }
    }
}
const records = grade.clusters.map((g, index) => {
  const group = targets.filter((t) => t.index === index);
  for (const p of group) p.hits.sort((a, b) => b.z - a.z);
  const nearest = group.map((t) => t.hits.find((q) => Math.abs(q.z - g.player) <= 0.047)).filter(Boolean);
  const top = group.map((t) => t.hits.find((q) => q.z < g.player + 0.38)).filter(Boolean);
  const lower = top.filter((q) => q.z < g.player - 0.115).length;
  const higher = top.filter((q) => q.z > g.player + 0.115).length;
  return { index, ...g, matching: nearest.length, lower, higher, centre: group[4].hits.slice(0, 8) };
});
fs.writeFileSync(join(dir, 'ground-detail.json'), JSON.stringify(records, null, 2) + '\n');
console.log(
  'surface probes',
  records.length,
  'low',
  records.filter((q) => q.lower >= 7).length,
  'high',
  records.filter((q) => q.higher >= 7).length,
  'nearest',
  records.filter((q) => q.matching >= 7).length,
);
console.log(records.slice(0, 9).map((r) => [r.x, r.y, r.matching, r.lower, r.higher, r.centre[0]?.z]));
