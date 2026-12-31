import { Controller } from '../src/simulation/controller.js';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
const unpack = (k) =>
  gunzipSync(Buffer.from(readFileSync('data/Campus/' + k + '.js', 'ascii').split('"')[1], 'base64'));
const b = unpack('sites'),
  w = new Controller('Campus');
w.colliders(new Float32Array(b.buffer, b.byteOffset + 4, b.readUInt32LE() * 4));
w.install(unpack('paths'), 1);
w.install(unpack('guide'), 0);
const both = (pts) => [...pts, ...pts.slice(0, -1).reverse()];
for (const [stop, path] of [
  [
    121,
    both([
      [331.4, 283],
      [331.542, 287.072],
      [331.559, 287.547],
      [331.54, 293.7],
      [331.474, 304.161],
      [331.65, 312.48],
    ]),
  ],
  [
    80,
    both([
      [325.08, -195.93],
      [326.27, -187.1],
      [326.25, -181.4],
      [326.47, -171.3],
      [326.04, -166.99],
      [326.69, -151],
    ]),
  ],
]) {
  w.jump(stop - 1);
  for (const [x, y] of path) {
    for (let i = 0; i < 220; i++) {
      const [u, v, h, yaw] = w.step(0, 0, 0);
      const d = Math.hypot(x - u, y - v);
      if (d < 0.069) {
        console.log(stop, 'reached', u.toFixed(3), v.toFixed(3), h.toFixed(3));
        break;
      }
      if (i === 219) throw Error('Blocked ' + stop + ' ' + [u, v, h] + ' ' + [x, y]);
      w.look((Math.atan2(y - v, x - u) * 180) / Math.PI - yaw, 0);
      w.step(Math.min(0.067, d / 1.681), 1, 0);
    }
  }
}
