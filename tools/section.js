// Y-facing elevation probes through the opaque and translucent layers.
// X and heights are absolute world metres separated by commas.
// node tools/section.js Campus 538.2 -137 -127 1,2.5,3.2
import { readFileSync } from 'node:fs';
import { unpack } from '../src/engine/streaming/packet.js';
const [zone, xs, from, to, heights] = process.argv.slice(2);
const alongX = process.argv.includes('--x');
const y0 = Number(from),
  y1 = Number(to);
const meta = JSON.parse(readFileSync('.cache/' + zone + '.json', 'utf8'));
const layout = { firstWalker: meta.firstWalker, stride: meta.stride, campus: zone === 'Campus' };
const queries = xs.split(',').flatMap((x) => heights.split(',').map((z) => ({ x: +x, z: +z, hits: [] })));
const cells = meta.cells.filter(([i, j]) => {
  const [a, b] = alongX ? [j, i] : [i, j];
  return queries.some(
    ({ x }) =>
      Math.abs(Math.floor(x / meta.width) - a) < 2 &&
      b >= Math.floor(y0 / meta.width) - 1 &&
      b <= Math.floor(y1 / meta.width) + 1,
  );
});
for (const key of [...meta.packs, ...cells.map((p) => p.join('_'))]) {
  const encoded = readFileSync('data/' + zone + '/' + key + '.js', 'ascii').split('"')[1];
  for (const { positions: p, indices: t, finish: f, tag, pane, sphere } of await unpack({ layout, encoded })) {
    if (alongX) {
      [sphere[0], sphere[1]] = [sphere[1], sphere[0]];
      for (let i = 0; i < p.length; i += 3) {
        let x = p[i];
        p[i] = p[i + 1];
        p[i + 1] = x;
      }
    }
    if (tag !== 0 || sphere[1] + sphere[3] < y0 || sphere[1] - sphere[3] > y1) continue;
    const list = queries.filter(({ x, z }) => Math.hypot(sphere[0] - x, sphere[2] - z) <= sphere[3]);
    if (!list.length) continue;
    for (let j = 0; j < t.length; j += 3) {
      const a = t[j] * 3,
        b = t[j + 1] * 3,
        c = t[j + 2] * 3;
      if (Math.min(p[a + 1], p[b + 1], p[c + 1]) > y1 || Math.max(p[a + 1], p[b + 1], p[c + 1]) < y0) continue;
      const x1 = p[b] - p[a],
        z1 = p[b + 2] - p[a + 2],
        x2 = p[c] - p[a],
        z2 = p[c + 2] - p[a + 2],
        det = x1 * z2 - x2 * z1;
      if (Math.abs(det) < 1e-8) continue;
      for (const q of list) {
        const dx = q.x - p[a],
          dz = q.z - p[a + 2];
        const u = (dx * z2 - dz * x2) / det,
          v = (x1 * dz - z1 * dx) / det;
        if (u < 0 || v < 0 || u + v > 1) continue;
        const y = p[a + 1] + u * (p[b + 1] - p[a + 1]) + v * (p[c + 1] - p[a + 1]);
        if (y > y1 || y < y0) continue;
        q.hits.push({ y: +y.toFixed(3), tag: +f[t[j]].toFixed(4), pane: !!pane, front: alongX ? det < 0 : det > 0 });
      }
    }
  }
}
for (const q of queries) {
  q.hits.sort((a, b) => a.y - b.y);
  console.log(
    q.x,
    q.z,
    q.hits.map((h) => (h.front ? '+' : '-') + (h.pane ? 'G' : 'S') + '(' + h.y + ',' + h.tag + ')').join(' '),
  );
}
