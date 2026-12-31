import fs from 'node:fs';
import assert from 'node:assert/strict';
import { unpack } from '../src/engine/streaming/packet.js';
import { orderStreet, streetDraw, streetReset } from '../src/engine/streaming/street-range.js';
// Reordering must preserve the original set of oriented triangles exactly,
// including duplicate indices. Exercise both element formats, not just
// the one used in the current snapshot.
for (const Type of [Uint16Array, Uint32Array]) {
  const points = [],
    idx = [];
  for (let j = 0; j < 800; j++) {
    const x = j % 5,
      y = (j % 419) - 210,
      z = j % 8;
    points.push(x, y, z, x + 2, y, z, x, y + 0.33, z + 1);
    idx.push(3 * j, 3 * j + (j % 2 ? 1 : 2), 3 * j + (j % 2 ? 2 : 1));
  }
  const part = { positions: new Float32Array(points), indices: new Type(idx), bounds: [0, -210, 0, 7, 210, 9] };
  for (const mode of [{ tag: 1 }, { pane: true }]) {
    const copy = { ...part, ...mode };
    orderStreet(copy, false);
    assert(!copy.street);
  }
  orderStreet(part, false);
  assert(part.street);
  const tuples = (a) =>
    Array.from({ length: a.length / 3 }, (_, k) => a.slice(k * 3, k * 3 + 3).join('/')).sort();
  assert.deepEqual(tuples(part.indices), tuples(idx));
  const mesh = { userData: part },
    matrixWorld = { elements: new Float64Array(16) };
  const cam = { matrixWorld, isPerspectiveCamera: true };
  const geo = {
    setDrawRange() {
      assert.fail('narrowed a non-street draw');
    },
  };
  for (let [x, y, z] of [
    [21.1, 0, 1],
    [0, -300, 1],
    [0, 0, 4.51],
    [0, 0, -0.9],
  ]) {
    matrixWorld.elements.set([x, y, z], 12);
    streetDraw.call(mesh, {}, {}, cam, geo, { side: 0 });
  }
  matrixWorld.elements.set([0, 0, 1.7], 12);
  for (const m of [{ side: 1 }, { side: 2 }, { side: 0, transparent: true }, { side: 0, positionNode: {} }])
    streetDraw.call(mesh, {}, {}, cam, geo, m);
  streetDraw.call(mesh, {}, { overrideMaterial: {} }, cam, geo, { side: 0 });
  streetDraw.call(mesh, {}, {}, { isPerspectiveCamera: false }, geo, { side: 0 });
}
// For every omitted triangle in each sampled packet, check the corner
// of the entire possible eye volume that lies closest to its front.
let counts = [0, 0, 0, 0, 0, 0, 0, 0, 0],
  total = 0,
  updates = 0,
  parts = 0,
  check = 0;
let lawnChecked=0, lawnParts=0;
for (const [zone,xmin,xmax,ymin,ymax] of [
  ['Campus',-1,5,-24,-13],['Chinatown',-3,2,-8,1],['Campus',6,13,-5,3]
]) {
  const campus = zone === 'Campus';
  const matrixWorld = { elements: new Float64Array(16) },
    camera = { matrixWorld, isPerspectiveCamera: true };
  const g = {
    setDrawRange(start, count) {
      this.from = start;
      this.to = start + count;
    },
  };
  for (let x = xmin; x <= xmax; x++)
    for (let y = ymin; y <= ymax; y++) {
      const file = 'data/' + zone + '/' + x + '_' + y + '.js';
      if (!fs.existsSync(file)) continue;
      let loose = await unpack({
        encoded: fs.readFileSync(file, 'utf8').split('"')[1],
        layout: { firstWalker: 999999, stride: 0, campus },
      });
      for (let mesh of loose) {
        let { positions: p, indices: i, tag, pane } = mesh;
        if (tag || pane) continue;
        total += i.length / 3;
        const t = performance.now();
        orderStreet(mesh, campus);
        updates += performance.now() - t;
        if (!mesh.street) continue;
        parts++;
        const { y0, x0 } = mesh.street;
        if(x0===640)lawnParts++;
        let obj = { userData: mesh };
        for (let idx = 0; idx < counts.length; idx++) {
          const cy = y0 + 256 + 48 * (idx - 4);
          matrixWorld.elements.set([x0, cy, 1.78], 12);
          streetDraw.call(obj, {}, {}, camera, g, { side: 0 });
          assert(g.from >= 0 && g.to <= i.length && g.to >= g.from);
          counts[idx] += (i.length - g.to + g.from) / 3;
          streetReset.call(obj, {}, {}, camera, g);
          assert(g.from === 0 && g.to === Infinity);
        }
        const heads = mesh.street.heads;
        let bin = 0;
        for (let q = 0; q < i.length; q += 3) {
          while (q >= heads[bin]) bin++;
          if (bin === 65) continue;
          let j = i[q] * 3,
            k = i[q + 1] * 3,
            l = i[q + 2] * 3,
            X = p[k] - p[j],
            Y = p[k + 1] - p[j + 1],
            Z = p[k + 2] - p[j + 2],
            U = p[l] - p[j],
            V = p[l + 1] - p[j + 1],
            W = p[l + 2] - p[j + 2];
          let m = Y * W - V * Z,
            n = Z * U - X * W,
            o = X * V - Y * U;
          const yc = y0 + (bin < 65 ? 64 - bin : 130 - bin) * 8;
          const c =
            m * (x0 + (m > 0 ? 21 : -21) - p[j]) + n * (yc - p[j + 1]) + o * ((o > 0 ? 4.5 : -0.82) - p[j + 2]);
          assert(c < 0 && ((bin < 65 && n >= 0) || (bin > 65 && n < 0)), [c, bin, n]);
          check++;
          if(x0===640)lawnChecked++;
        }
      }
    }
}
assert(lawnParts>0 && lawnChecked>0);
console.log('University College',lawnParts,'parts,',lawnChecked,'omitted triangles verified over full eye volume');
assert(parts > 0 && check > 0 && counts.every((n) => n > 0));
console.log({
  total,
  parts,
  check,
  decodeMs: Math.round(updates),
  omittedPercent: counts.map((c) => +((100 * c) / total).toFixed(2)),
});
