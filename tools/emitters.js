// Inspect lamp candidates by their *actual* emissive surfaces. A triangle
// which represents a bright sign or a traffic signal is not a downlight.
import { readFileSync } from 'node:fs';
import { readPacket } from './read-packet.js';
import { Reader } from '../src/engine/streaming/packet.js';
function diagnose(zone, x, y, r) {
  const meta = JSON.parse(readFileSync('.cache/' + zone + '.json'));
  const keys = meta.cells
    .filter(
      ([a, b]) =>
        Math.abs((a + 0.5) * meta.width - x) < meta.width + r && Math.abs((b + 0.5) * meta.width - y) < meta.width + r,
    )
    .map((a) => a.join('_'));
  const surfaces = new Map();
  console.log(zone, x, y, meta.lights.filter(([a, b]) => Math.hypot(a - x, b - y) < r).length, 'lights');
  for (let key of keys) {
    const bytes = readPacket(
      Buffer.from(readFileSync('data/' + zone + '/' + key + '.js', 'ascii').split('"')[1], 'base64'),
    );
    const input = new Reader(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length));
    for (let m = input.number(); m; m--) {
      const tag = input.number(),
        pane = input.number(),
        count = input.number(),
        size = input.number();
      const p = input.array(Float32Array, count * 3),
        n = input.array(Int8Array, count * 4),
        colors = input.array(Uint32Array, count),
        t = input.array(Float32Array, count);
      if (tag === meta.firstWalker) input.array(Uint32Array, count);
      const ids = input.array(Uint32Array, size);
      if (tag || pane) continue;
      for (let i = 0; i < size; i += 3) {
        const a = ids[i],
          b = ids[i + 1],
          c = ids[i + 2];
        if (t[a] < 1.012 || p[3 * a + 2] > 13 || Math.hypot(p[3 * a] - x, p[3 * a + 1] - y) > r) continue;
        const key = [t[a].toFixed(3), colors[a].toString(16), Math.sign(n[a * 4 + 2])].join('/');
        if (!surfaces.has(key))
          surfaces.set(key, { key, area: 0, min: [1e8, 1e8, 1e8], max: [-1e8, -1e8, -1e8], count: 0 });
        const f = surfaces.get(key);
        f.count++;
        f.area +=
          Math.abs(
            (p[3 * b] - p[3 * a]) * (p[3 * c + 1] - p[3 * a + 1]) -
              (p[3 * c] - p[3 * a]) * (p[3 * b + 1] - p[3 * a + 1]),
          ) * 0.5;
        for (const j of [a, b, c])
          for (let k = 0; k < 3; k++) {
            const v = p[j * 3 + k];
            f.min[k] = Math.min(f.min[k], v);
            f.max[k] = Math.max(f.max[k], v);
          }
      }
    }
  }
  for (const f of [...surfaces.values()].sort((a, b) => b.area - a.area).slice(0, 12))
    console.log(
      f.key,
      'm²',
      f.area.toFixed(3),
      f.count,
      f.min.map((x) => x.toFixed(2)).join(','),
      f.max.map((x) => x.toFixed(2)).join(','),
    );
}
for (let entry of process.argv.slice(2)) {
  const [zone, ...coords] = entry.split(',');
  diagnose(zone, ...coords.map(Number));
}
