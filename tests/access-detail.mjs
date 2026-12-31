import { westOffset } from '../src/simulation/campus/grid.js';
// Refine misses independently against the exported free-walk surface and
// nearby wall cross-sections. The probes are *not* a replacement for a walk.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { PNG } from 'pngjs';
import { load } from './access-audit.mjs';
import { readPacket } from '../tools/read-packet.js';
const dir = process.env.EVIDENCE ?? 'qa/upgrade/build/final/ground';
const { pass, height, meta } = load('Campus');
const png = PNG.sync.read(fs.readFileSync(dir + '/Campus.png'));
const connected = (x, y) =>
  png.data.readUInt32BE(4 * ((png.height - 1 - (y + 460) * 2) * png.width + (x + westOffset) * 2)) === 0x82d9adff;
const points = fs
  .readFileSync(dir + '/current-points.tsv', 'utf8')
  .trimEnd()
  .split('\n')
  .slice(1)
  .map((l) => {
    const [way, kind, x, y, category, oid, , free] = l.split('\t');
    return { way, kind, x: +x, y: +y, category, oid, free: !!+free, z: height(+x, +y) };
  });
const round = (n) => Math.round(1000 * n) / 1000;
// Within a 10m square, refine from all main-component samples simultaneously.
// Every edge is verified at 17 intervals. No diagonal corner cutting.
function refine(r) {
  const w = 61,
    cx = Math.round(r.x * 6),
    cy = Math.round(r.y * 6);
  const X = (i) => ((i % w) - 30 + cx) / 6,
    Y = (i) => (Math.floor(i / w) - 30 + cy) / 6;
  const seen = new Uint8Array(w * w),
    queue = [],
    floor = new Float32Array(w * w);
  let open = Infinity,
    main = Infinity,
    best = null;
  for (let i = 0; i < seen.length; i++) {
    const x = X(i),
      y = Y(i);
    if (!pass(x, y)) {
      seen[i] = 2;
      continue;
    }
    floor[i] = height(x, y);
    open = Math.min(open, Math.hypot(x - r.x, y - r.y));
    if (Number.isInteger(x * 2) && Number.isInteger(y * 2) && connected(x, y)) {
      seen[i] = 1;
      queue.push(i);
    }
  }
  for (let k = 0; k < queue.length; k++) {
    const i = queue[k],
      x = X(i),
      y = Y(i),
      distance = Math.hypot(x - r.x, y - r.y);
    if (distance < main) {
      best = [round(x), round(y)];
      main = distance;
    }
    for (const d of [1, -1, w, -w]) {
      const j = i + d;
      if (j < 0 || j >= seen.length || seen[j] || Math.abs(floor[j] - floor[i]) > 0.34) continue;
      const u = X(j),
        v = Y(j);
      if (Math.abs(u - x) > 0.17) continue;
      let last = floor[i],
        clear = true;
      for (let s = 1; s <= 17; s++) {
        const a = x + ((u - x) * s) / 17,
          b = y + ((v - y) * s) / 17,
          z = height(a, b);
        if (!pass(a, b) || Math.abs(z - last) > 0.34) {
          clear = false;
          break;
        }
        last = z;
      }
      if (clear) {
        seen[j] = 1;
        queue.push(j);
      }
    }
  }
  return {
    open: Number.isFinite(open) ? round(open) : null,
    main: Number.isFinite(main) ? round(main) : null,
    best,
    within: main <= 1,
  };
}
const byTile = new Map();
for (const r of points) {
  r.refined = refine(r);
  for (let x = Math.floor((r.x - 3) / 8); x <= Math.floor((r.x + 3) / 8); x++)
    for (let y = Math.floor((r.y - 3) / 8); y <= Math.floor((r.y + 3) / 8); y++) {
      const key = x + y * 1024;
      if (!byTile.has(key)) byTile.set(key, []);
      byTile.get(key).push(r);
    }
}
const keys = [...meta.packs, ...meta.cells.map((p) => p.join('_'))];
for (const key of keys) {
  const data = readPacket(Buffer.from(fs.readFileSync('data/Campus/' + key + '.js', 'ascii').split('"')[1], 'base64'));
  let off = 4;
  for (let m = data.readUInt32LE(); m; m--) {
    const [joint, glass, count, n] = new Int32Array(data.buffer, data.byteOffset + off, 4);
    const start = data.byteOffset + off + 16;
    off += 16 + count * (joint === meta.firstWalker ? 28 : 24) + 4 * n;
    if (joint) continue;
    const p = new Float32Array(data.buffer, start, 3 * count),
      id = new Uint32Array(data.buffer, start + 24 * count, n);
    for (let i = 0; i < n; i += 3) {
      const a = id[i] * 3,
        b = id[i + 1] * 3,
        c = id[i + 2] * 3;
      const min = Math.min(p[a + 2], p[b + 2], p[c + 2]),
        max = Math.max(p[a + 2], p[b + 2], p[c + 2]);
      if (max < 0.15 || min > 8 || max - min < 0.15) continue;
      const l = Math.min(p[a], p[b], p[c]),
        right = Math.max(p[a], p[b], p[c]),
        bottom = Math.min(p[a + 1], p[b + 1], p[c + 1]),
        top = Math.max(p[a + 1], p[b + 1], p[c + 1]);
      for (let tx = Math.floor(l / 8); tx <= Math.floor(right / 8); tx++)
        for (let ty = Math.floor(bottom / 8); ty <= Math.floor(top / 8); ty++) {
          const bucket = byTile.get(tx + ty * 1024);
          if (!bucket) continue;
          for (const r of bucket) {
            if (r.x < l - 3 || r.x > right + 3 || r.y < bottom - 3 || r.y > top + 3) continue;
            for (const h of [0.45, 1.2]) {
              const z = r.z + h;
              if (z < min || z >= max) continue;
              const xy = [];
              for (const [j, k] of [
                [a, b],
                [b, c],
                [c, a],
              ]) {
                if (p[j + 2] > z === p[k + 2] > z) continue;
                const f = (z - p[j + 2]) / (p[k + 2] - p[j + 2]);
                xy.push(p[j] + (p[k] - p[j]) * f, p[j + 1] + (p[k + 1] - p[j + 1]) * f);
              }
              if (xy.length !== 4) continue;
              const [x, y, u, v] = xy,
                dx = u - x,
                dy = v - y;
              const t = Math.min(1, Math.max(0, ((r.x - x) * dx + (r.y - y) * dy) / (dx * dx + dy * dy || 1)));
              const dist = Math.hypot(x + t * dx - r.x, y + t * dy - r.y);
              const label = h < 1 ? 'lower' : 'upper';
              if (dist <= 3 && (!r[label] || r[label].distance > dist))
                r[label] = { distance: round(dist), key, glass, x: round(x + t * dx), y: round(y + t * dy) };
            }
          }
        }
    }
  }
  assert.equal(off, data.byteLength);
}
const summary = {};
for (const p of points) {
  const s = (summary[p.category] ??= { samples: 0, within: 0, nearSurface: 0 });
  s.samples++;
  if (p.refined.within) s.within++;
  if (Math.min(p.lower?.distance ?? 9, p.upper?.distance ?? 9) <= 0.4) s.nearSurface++;
}
fs.writeFileSync(dir + '/refined.json', JSON.stringify({ summary, points }, null, 2));
console.log(summary);
console.table(
  points
    .filter((p) => ['mesh-or-ground', 'free-off-grid'].includes(p.category))
    .map((p) => ({ x: p.x, y: p.y, lower: p.lower?.distance, upper: p.upper?.distance, walk: p.refined.main })),
);
