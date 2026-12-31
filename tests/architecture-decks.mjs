// Check the delivered winding of each Robarts Common slab from both sides.
// A ray through the furniture alone must not count as a ceiling.
import { readFileSync } from 'node:fs';
import { readPacket } from '../tools/read-packet.js';
import assert from 'node:assert/strict';

const data = JSON.parse(readFileSync('data/catalogue.js', 'utf8').split(' = ')[1].trim().slice(0, -1)).Campus;
const levels = [4.853, 9.432, 14.02, 18.611, 23.28];
const groups = levels.flatMap((h) =>
  [1, -1].map((sign) => ({ height: sign > 0 ? h : h - 0.349, sign, triangles: [] })),
);
const cells = data.cells.filter(
  ([x, y]) =>
    x === Math.floor(334 / data.width) && y >= Math.floor(258 / data.width) && y <= Math.floor(327 / data.width),
);
for (const name of [...data.packs, ...cells.map((xy) => xy.join('_'))]) {
  const b = readPacket(Buffer.from(readFileSync('data/Campus/' + name + '.js', 'ascii').split('"')[1], 'base64'));
  let off = 4;
  for (let m = b.readUInt32LE(); m; m--) {
    const [joint, glass, nv, nt] = new Int32Array(b.buffer, b.byteOffset + off, 4);
    const base = b.byteOffset + off + 16;
    off += 16 + nv * 24 + nt * 4;
    if (joint || glass) continue;
    const v = new Float32Array(b.buffer, base, nv * 3),
      t = new Uint32Array(b.buffer, base + nv * 24, nt);
    for (let n = 0; n < t.length; n += 3) {
      const i = t[n] * 3,
        j = t[n + 1] * 3,
        k = t[n + 2] * 3;
      if (v[i] < 329 || v[i] > 349 || v[i + 1] < 254 || v[i + 1] > 329) continue;
      if (Math.abs(v[i + 2] - v[j + 2]) > 0.002 || Math.abs(v[i + 2] - v[k + 2]) > 0.002) continue;
      const x = v[i],
        y = v[i + 1];
      const dx = v[j] - x,
        dy = v[j + 1] - y,
        ex = v[k] - x,
        ey = v[k + 1] - y;
      const det = dx * ey - ex * dy;
      const plane = groups.find((q) => q.sign * det > 0 && Math.abs(q.height - v[i + 2]) < 0.002);
      if (!plane) continue;
      plane.triangles.push((a, b) => {
        const p = ((a - x) * ey - (b - y) * ex) / det;
        const q = ((b - y) * dx - (a - x) * dy) / det;
        return p >= -1e-6 && q >= -1e-6 && p + q <= 1.000001;
      });
    }
  }
}
const probes = [
  [331.542, 287.072],
  [331.559, 287.547],
];
for (let x = 331.95; x < 347.6; x += 0.37) for (let y = 277.8; y < 310.1; y += 0.41) probes.push([x, y]);
for (let x = 335; x < 347.6; x += 0.49)
  for (const y of [261.25, 267.23, 272.18, 316.68, 321.97]) probes.push([x, y]);
// The south stair now passes through the three intermediate floors.
// A second, much wider opening takes the stepped reading forum up to
// the fourth floor. Require the underside to follow the same cut line.
// Probe both sides of the opening, independent of the modelling helper.
const south = [336.421, 261.872, 338.765, 270.226];
const forum = [337.764, 305.464, 345.436, 312.821];
const within = ([a, b, c, d], x, y) => x > a && x < c && y > b && y < d;
for (const [a, b, c, d] of [south, forum]) {
  for (let i = 1; i < 12; i++) {
    const x = a + ((c - a) * i) / 12,
      y = b + ((d - b) * i) / 12;
    probes.push([a - 0.105, y], [c + 0.105, y], [x, b - 0.107], [x, d + 0.107]);
    // Clear of the final tread, which meets the floor flush.
    probes.push([a + 0.146, y], [c - 0.636, y], [x, b + 0.16], [x, d - 0.437]);
  }
}
for (const [index, { height, sign, triangles }] of groups.entries()) {
  const level = Math.floor(index / 2);
  const holes = level === 3 ? [south, forum] : level === 1 || level === 2 ? [south] : [];
  let solid = 0,
    clear = 0;
  for (const [x, y] of probes) {
    const voidAt = holes.find((rect) => within(rect, x, y));
    const contact = triangles.some((contains) => contains(x, y));
    const info = (sign > 0 ? 'floor' : 'ceiling') + ' at ' + [x, y, height];
    if (!voidAt) {
      assert(contact, 'Missing ' + info);
      solid++;
    } else {
      // A flush stair nosing or the top writing ledge is solid in the
      // finish plane. No slab is permitted in the body of either well.
      const last = voidAt === south ? y > south[3] - 0.34 : x > forum[2] - 0.54;
      if (sign > 0 && last) continue;
      assert(!contact, 'Blocked stair or forum ' + info);
      clear++;
    }
  }
  assert(holes.length === 0 || clear > 30);
  console.log(sign > 0 ? 'floor' : 'ceiling', height.toFixed(3), solid, 'oriented hits', clear, 'open well probes');
}
