import assert from 'node:assert/strict';
import { wallGrid } from '../tools/light-rays.js';
import { downlights } from '../tools/lamp-survey.js';
import { VertexBuffer } from '../src/engine/geometry/buffer.js';
import { V } from '../src/engine/geometry/math.js';
const buf = new VertexBuffer(4);
const tri = (points, finish = 0.0214, joint = 0) => {
  for (const p of points) buf.put(new V(...p), new V(0, 0, 0), 0, 0, 0xffeca1, 0, finish, joint);
};
tri([
  [2, -1, 0],
  [2, 1, 0],
  [2, -1, 2],
]);
tri([
  [2, 1, 2],
  [2, 1, 0],
  [2, -1, 2],
]);
tri(
  [
    [-1, 0, 2],
    [1, 0, 2],
    [0, 0, 3],
  ],
  -8,
);
tri(
  [
    [-2, -1, 0],
    [-2, 1, 0],
    [-2, -1, 2],
  ],
  0.0214,
  1,
);
const lamp = [0, 0.1, 1, 8];
const blocked = wallGrid(buf.raw, [lamp])(lamp);
for (let a = -1; a <= 1; a += 0.25)
  for (let b = 0; b < 2; b += 0.25) {
    const dy = 2 * (a - 0.1),
      dz = 2 * (b - 1);
    assert(blocked(4, dy, dz, Math.hypot(4, dy, dz)), 'miss ' + [a, b]);
    assert(!blocked(-4, dy, dz, Math.hypot(4, dy, dz)));
    assert(!blocked(1, dy, dz, Math.hypot(1, dy, dz)));
  }
assert(!blocked(4, 2.62, 0.6, 5));
assert(!blocked(0, -0.2, 3, 3));
tri(
  [
    [1, 1, 4],
    [1, 2, 4],
    [2, 2, 4],
  ],
  2.1,
);
assert.equal(downlights(buf.raw, []).length, 1);
assert.equal(downlights(buf.raw, [[1.2, 1.55, 3.9]]).length, 0);
console.log('Lighting occluders and fixture survey OK');
