// Back Campus: topmost surface under the two fenced playing fields.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { readPacket } from '../tools/read-packet.js';
import { hockey, hockeySurface } from '../src/simulation/campus/site-levels.js';
import { surface } from '../src/simulation/campus/grade.js';
const data = (process.argv[2] ?? '.') + '/data/';
const meta = JSON.parse(
  fs
    .readFileSync(data + 'catalogue.js', 'utf8')
    .split(' = ')[1]
    .trim()
    .slice(0, -1),
).Campus;
const bytes = (key) =>
  readPacket(Buffer.from(fs.readFileSync(data + 'Campus/' + key + '.js', 'ascii').split('"')[1], 'base64'));
const sites = bytes('sites');
const rows = new Float32Array(sites.buffer, sites.byteOffset + 8 + sites.readUInt32LE() * 16, meta.instances * 9);
const intruders = [];
for (let i = 0; i < rows.length; i += 9)
  if (rows[i + 7] < 22 && hockey(rows[i], rows[i + 1])) intruders.push([rows[i], rows[i + 1]]);
const L = 558,
  S = 101,
  R = 682,
  N = 200,
  scale = 5,
  w = (R - L) * scale + 1,
  len = w * ((N - S) * scale + 1);
const heights = new Float32Array(len);
const finishes = new Int32Array(len);
for (const key of [
  ...meta.packs,
  ...meta.cells.filter(([x, y]) => x >= 8 && x <= 10 && y >= 1 && y <= 3).map((p) => p.join('_')),
]) {
  const data = bytes(key);
  let off = 4;
  for (let m = data.readUInt32LE(); m; m--) {
    const [joint, glass, count, n] = new Int32Array(data.buffer, data.byteOffset + off, 4);
    const start = data.byteOffset + off + 16;
    off += 16 + count * (joint === meta.firstWalker ? 28 : 24) + 4 * n;
    if (joint || glass) continue;
    const p = new Float32Array(data.buffer, start, 3 * count),
      type = new Float32Array(data.buffer, start + 20 * count, count),
      id = new Uint32Array(data.buffer, start + 24 * count, n);
    for (let i = 0; i < n; i += 3) {
      const a = id[i] * 3,
        b = id[i + 1] * 3,
        c = id[i + 2] * 3;
      const x = p[a],
        y = p[a + 1],
        z = p[a + 2];
      if (z < 0.06 || z > 0.3) continue;
      const minX = Math.max(0, Math.ceil((Math.min(x, p[b], p[c]) - L) * scale)),
        maxX = Math.min(w - 1, Math.floor((Math.max(x, p[b], p[c]) - L) * scale));
      if (maxX < minX) continue;
      const minY = Math.max(0, Math.ceil((Math.min(y, p[b + 1], p[c + 1]) - S) * scale)),
        maxY = Math.min((N - S) * scale, Math.floor((Math.max(y, p[b + 1], p[c + 1]) - S) * scale));
      if (maxY < minY) continue;
      const dx = p[b] - x,
        dy = p[b + 1] - y,
        ex = p[c] - x,
        ey = p[c + 1] - y,
        d = dx * ey - dy * ex;
      if (d < 1e-8) continue;
      for (let j = minY; j <= maxY; ++j)
        for (let k = minX; k <= maxX; ++k) {
          const t = L + k / scale - x,
            s = S + j / scale - y;
          const u = (t * ey - s * ex) / d,
            v = (s * dx - t * dy) / d;
          if (u < -1e-6 || v < -1e-6 || u + v > 1.000001) continue;
          const h = z + (p[b + 2] - z) * u + (p[c + 2] - z) * v;
          const index = j * w + k;
          if (h <= 0.23 && h > heights[index]) {
            heights[index] = h;
            finishes[index] = Math.round(type[id[i]] * 10000);
          }
        }
    }
  }
}
const errors = {},
  detected = [];
let badGrade = 0;
for (let i = 0; i < len; ++i) {
  const x = L + (i % w) / scale,
    y = S + Math.floor(i / w) / scale;
  if (Math.abs(surface(x, y) - heights[i]) > 0.02) badGrade++;
  if ([-6930, -6960].includes(finishes[i])) continue;
  const k = finishes[i] / 10000;
  errors[k] = (errors[k] ?? 0) + 1;
  if (detected.length < 4) detected.push([x, y, heights[i], k]);
}
console.log({ intruders: intruders.length, samples: len, badGrade, errors, detected });
assert.equal(intruders.length, 0);
assert(!errors[0.0222] && !errors[0], 'Check paving or unmodelled holes');
assert.equal(badGrade, 0);
