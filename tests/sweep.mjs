import assert from 'node:assert/strict';
import { bodyRadius, indexBarriers, sweep, collides } from '../src/simulation/barriers.js';
import { Controller } from '../src/simulation/controller.js';
import { list } from '../src/simulation/chinatown/locations.js';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
const w = new Controller('Chinatown'),
  a = gunzipSync(Buffer.from(readFileSync('data/Chinatown/sites.js', 'ascii').split('"')[1], 'base64'));
w.colliders(new Float32Array(a.buffer, a.byteOffset + 4, a.readUInt32LE() * 4));
const start = { x: 79.56, y: -19.22 },
  end = { x: 86.5, y: -8.75 };
assert(sweep(start, end, w.guide.boxes));
for (let [from, n] of [
  [33, 4],
  [33, 25],
  [34, 32],
  [35, 8],
]) {
  w.jump(from - 1);
  const p = list[n - 1].pose;
  assert(w.plan(p.x, p.y));
  const points = w.preview.points;
  for (let i = 1; i < points.length; i++) assert(!sweep(points[i - 1], points[i], w.guide.boxes));
  console.log('M' + from, 'to', n, points.length, w.routeLength());
}
// Independent dense sampling, dynamic tail, zero-width poles, diagonals,
// neighbouring buckets. Extra tests touch a corner at two sides.
let random = 756631;
const next = () => ((random = (Math.imul(random, 1664525) + 1013904223) >>> 0) / 0x100000000) * 32 - 16;
const boxes = [];
for (let i = 0; i < 50; i++) {
  const x = next(),
    y = next();
  boxes.push({ left: x, bottom: y, right: x + (i % 5) * 0.23, top: y + (i % 4) * 0.28 });
}
const flat = boxes.slice();
indexBarriers(boxes, 49);
for (let i = 0; i < 6000; i++) {
  const x = next(),
    y = next(),
    u = next() * 0.29,
    v = next() * 0.29;
  const a = { x, y },
    b = { x: x + u, y: y + v };
  const result = sweep(a, b, boxes);
  assert.equal(result, sweep(b, a, boxes));
  assert.equal(result, sweep(a, b, flat));
  let hit = false;
  for (let j = 0; j <= 2400; j++)
    if (collides(x + (u * j) / 2400, y + (v * j) / 2400, boxes)) {
      hit = true;
      break;
    }
  assert.equal(result, hit);
}
const rail = [{ left: 0, bottom: 1, right: 0, top: 2 }];
for (const gap of [-0.00001, 0.00001]) {
  const y = 1 - bodyRadius - gap;
  assert.equal(sweep({ x: -11, y }, { x: 3, y }, rail), gap < 0);
}
console.log('Continuous sweeps passed');
