// Inspect the actual streamed static triangles below points in local metres.
// This deliberately doesn't include mobile actors or instanced placements.
import { readFileSync } from 'node:fs';
import { unpack } from '../src/engine/streaming/packet.js';
const [zone, ...coords] = process.argv.slice(2);
if (!coords.length) throw Error('node tools/probe.js Campus 625,-174 590,-190');
const meta = JSON.parse(readFileSync('.cache/' + zone + '.json'));
const layout = { firstWalker: meta.firstWalker, stride: meta.stride, campus: zone === 'Campus' };
const sites = coords.map((c) => {
  const [x, y, z = 2] = c.split(',').map(Number);
  return { x, y, z, hits: [] };
});
const nearby = (x, y, key) => {
  const [a, b] = key.split('_').map(Number);
  return Math.abs(a - Math.floor(x / meta.width)) <= 1 && Math.abs(b - Math.floor(y / meta.width)) <= 1;
};
const keys = meta.cells.map((v) => v.join('_')).filter((k) => sites.some((p) => nearby(p.x, p.y, k)));
for (const key of [...meta.packs, ...keys]) {
  const encoded = readFileSync('data/' + zone + '/' + key + '.js', 'utf8').split('"')[1];
  const parts = await unpack({ encoded, layout });
  for (const { tag, positions: p, colors, finish, indices: ids, sphere } of parts) {
    if (tag !== 0) continue;
    const points = sites.filter((q) => Math.hypot(q.x - sphere[0], q.y - sphere[1]) <= sphere[3]);
    if (!points.length) continue;
    for (let i = 0; i < ids.length; i += 3) {
      const a = 3 * ids[i],
        b = 3 * ids[i + 1],
        c = 3 * ids[i + 2];
      const ux = p[b] - p[a],
        uy = p[b + 1] - p[a + 1],
        vx = p[c] - p[a],
        vy = p[c + 1] - p[a + 1];
      const den = ux * vy - uy * vx;
      if (den < 1e-8) continue;
      for (const q of points) {
        const dx = q.x - p[a],
          dy = q.y - p[a + 1];
        const u = (dx * vy - dy * vx) / den,
          v = (dy * ux - dx * uy) / den;
        if (u < -1e-6 || v < -1e-6 || u + v > 1.000001) continue;
        const z = p[a + 2] + u * (p[b + 2] - p[a + 2]) + v * (p[c + 2] - p[a + 2]);
        if (z > q.z) continue;
        const k = 4 * ids[i];
        const rgb = Array.from(colors.subarray(k, k + 3), (v) =>
          Math.max(0, Math.round(255 * (1.055 * (v / 255) ** (1 / 2.4) - 0.055)))
            .toString(16)
            .padStart(2, '0'),
        ).join('');
        q.hits.push({ key, z: +z.toFixed(5), tag: +finish[ids[i]].toFixed(5), rgb });
      }
    }
  }
}
for (const q of sites) {
  q.hits.sort((a, b) => b.z - a.z);
  console.log(
    q.x,
    q.y,
    q.hits
      .slice(0, 4)
      .map((h) => h.z + 'm ' + h.tag + ' #' + h.rgb + ' (' + h.key + ')')
      .join('  '),
  );
}
