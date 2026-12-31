import { readPacket } from './read-packet.js';
// Report true mesh area per finish. Count static surfaces once. Prototypes
// and vehicles are excluded rather than measured in their rest poses.
import { readFileSync, writeFileSync } from 'node:fs';
import { Reader } from '../src/engine/streaming/packet.js';

const report = {};
for (const zone of ['Campus', 'Chinatown']) {
  const meta = JSON.parse(readFileSync('.cache/' + zone + '.json'));
  const totals = new Map();
  const keys = [...meta.packs, ...meta.cells.map((p) => p.join('_'))];
  for (const key of keys) {
    const line = readFileSync('data/' + zone + '/' + key + '.js', 'utf8');
    const bytes = readPacket(Buffer.from(line.split('"')[1], 'base64'));
    const r = new Reader(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length));
    for (let k = r.number(); k; --k) {
      const tag = r.number(),
        glass = r.number(),
        n = r.number(),
        count = r.number();
      const p = r.array(Float32Array, n * 3);
      r.array(Int8Array, n * 4);
      r.array(Uint32Array, n);
      const types = r.array(Float32Array, n);
      if (tag === meta.firstWalker) r.array(Uint32Array, n);
      const indices = r.array(Uint32Array, count);
      if (tag !== 0) continue;
      for (let i = 0; i < count; i += 3) {
        const a = 3 * indices[i],
          b = 3 * indices[i + 1],
          c = 3 * indices[i + 2];
        const u0 = p[b] - p[a],
          u1 = p[b + 1] - p[a + 1],
          u2 = p[b + 2] - p[a + 2];
        const v0 = p[c] - p[a],
          v1 = p[c + 1] - p[a + 1],
          v2 = p[c + 2] - p[a + 2];
        const z = u0 * v1 - u1 * v0;
        const area = Math.sqrt((u1 * v2 - u2 * v1) ** 2 + (u2 * v0 - u0 * v2) ** 2 + z ** 2) / 2;
        const id = Math.round(types[indices[i]] * 10000) / 10000;
        let t = totals.get(id);
        if (!t) {
          t = { finish: id, glass, area: 0, lowFlat: 0, walls: 0, triangles: 0 };
          totals.set(id, t);
        }
        t.triangles++;
        t.area += area;
        if (Math.abs(z) < area * 0.28) t.walls += area;
        if (p[a + 2] < 1 && Math.abs(z) > area * 1.9) t.lowFlat += area;
      }
    }
    r.check();
  }
  console.log(zone);
  const data = (report[zone] = [...totals.values()].sort((a, b) => b.area - a.area));
  for (const row of data) for (const key of ['area', 'walls', 'lowFlat']) row[key] = Math.round(row[key]);
  console.table(data.slice(0, 24));
}
if (process.argv[2]) writeFileSync(process.argv[2], JSON.stringify(report, null, 2));
