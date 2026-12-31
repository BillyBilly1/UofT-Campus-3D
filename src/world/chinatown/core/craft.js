import { Data } from '../../../engine/geometry/input.js';
import { scene, group, M } from '../../../engine/geometry/context.js';
import { V, clamp } from '../../../engine/geometry/math.js';
import { Vertex } from '../../../engine/geometry/buffer.js';
import { PI, tile, quad, rod, black, silver, iron } from './geometry.js';
import { patchMesh } from './shapes.js';
import { Z, X, Y } from '../../../simulation/chinatown/coordinates.js';

export function poleAsset(x, y) {
  const r = new Data(scene.sourceDir + '/pole.mesh');
  for (let l = 0; l < 2; l++) {
    let count = r.u32(),
      n = r.u32();
    const points = Array.from({ length: count }, () => {
      let p = new V(...r.floats(3)),
        normal = new V(r.i16() / 32767, r.i16() / 32767, r.i16() / 32767).unit();
      if (l && p.z < 0.334) {
        let t = clamp((0.334 - p.z) / 0.145, 0, 1);
        p.z -= 0.039 * t * t * (3 - 2 * t);
      }
      p.x += x;
      p.y += y;
      let rgb = 0xffffff;
      if (!l && p.z < 0.43) {
        let oxide = clamp((0.43 - p.z) * 3.8, 0, 1);
        rgb -= 0x010101 * Math.trunc(95 * oxide * (0.77 + 0.19 * Math.sin(94 * p.z + 62 * p.y)));
      }
      return new Vertex(
        p,
        normal,
        r.u16() / 65535,
        (r.u16() / 65535) * (l ? 1 : 3),
        rgb,
        scene.ids[l ? 'poleWest' : 'grit'],
      );
    });
    for (let j = 0; j < n; j++) scene.v.push(points[r.u16()]);
  }
}

// Common cast profile used for the instanced panels, damaged infills and
// embedded stones. The close mesh carries millimetre-scale ripples and pits.
export function castZ(x, y, lod) {
  let d = Math.min(x, 134.2 / 82 - 0.012 - x, y, 1.656 - y),
    r = scene.currentCity.detail.bevel;
  let s = clamp((r - d) / r, 0, 1),
    z = -r * (1 - Math.sqrt(Math.max(0, 1 - s * s)));
  let relief =
    0.0015 * Math.sin(3.1 * x) * Math.sin(4.3 * y) -
    0.0024 * Math.exp(-((x - 0.35) * (x - 0.35) * 35 + (y - 1.18) * (y - 1.18) * 14));
  if (lod < 2) {
    relief += 0.00063 * Math.cos(13 * x + 7 * y) * Math.sin(18 * y);
  }
  if (!lod) {
    let pit = Math.sin(93 * x + 163 * y) * Math.cos(143 * x - 71 * y);
    relief +=
      0.0007 * pit -
      0.0017 * Math.max(0, (pit - 0.73) * 3) +
      0.00058 * Math.cos(57 * x + 2 * y) * Math.sin(30 * x - 11 * y);
  }
  return z + Math.min(1, Math.max(0, d * 15)) * relief;
}

export function precast(lod) {
  let c = scene.currentCity.detail;
  let n = lod == 0 ? c.nearN : lod == 1 ? c.midN : c.farN;
  let w = 134.2 / 82 - 0.012,
    h = 1.656,
    r = c.bevel;
  let steps = lod == 0 ? 4 : lod == 1 ? 2 : 1;
  let profile = (u, size) => {
    let a = Math.min(u, 1 - u) * (n + 2 * steps);
    let q = a < steps ? r * (1 - Math.cos((a * PI * 0.5) / steps)) : r + ((a - steps) * (size - 2 * r)) / n;
    return u < 0.5 ? q : size - q;
  };
  let top = (u, t) => {
    let x = profile(u, w),
      y = profile(t, h);
    return new V(x, y, castZ(x, y, lod));
  };
  let mat = tile('sidewalk', 1.91);
  let start = scene.v.length;
  patchMesh(n + 2 * steps, n + 2 * steps, mat, top);
  for (let k = start; k < scene.v.length; k++) {
    let normal = scene.v[k].n;
    let len = normal.len();
    if (len < 0.9999) {
      normal = len > 1e-9 ? normal.scale(1 / len) : Z.clone();
    }
  }
  for (let [a, b] of [
    [new V(), X.scale(w)],
    [X.scale(w), X.scale(w).add(Y.scale(h))],
    [X.scale(w).add(Y.scale(h)), Y.scale(h)],
    [Y.scale(h), new V()],
  ]) {
    quad(a.sub(Z.scale(0.021)), b.sub(Z.scale(0.021)), b.sub(Z.scale(r)), a.sub(Z.scale(r)), mat);
  }
}

export function rolled(lo, hi, radius, mat, detail = 3) {
  let mid = lo.add(hi).scale(0.5),
    d = hi.sub(lo).scale(0.5);
  let r = Math.min(radius, d.x * 0.94, d.y * 0.94, d.z * 0.94);
  for (let [a, b, c, da, db, dc] of [
    [X, Y, Z, d.x, d.y, d.z],
    [Y, Z, X, d.y, d.z, d.x],
    [Z, X, Y, d.z, d.x, d.y],
  ]) {
    for (let sign of [1, -1]) {
      let edge = (f, scale) => {
        let g = Math.min(f, 1 - f) * (2 * detail + 1);
        return (f > 0.5 ? 1 : -1) * (scale - r + Math.max(0, 1 - g / detail) * r);
      };
      patchMesh(2 * detail + 1, 2 * detail + 1, mat, (u, t) => {
        let x = edge(u, da),
          y = edge(t, db);
        let q = clamp(x, r - da, da - r),
          w = clamp(y, r - db, db - r);
        return mid
          .add(a.scale(q))
          .add(b.scale(w))
          .add(c.scale(sign * (dc - r)))
          .add(
            a
              .scale(x - q)
              .add(b.scale(y - w))
              .add(c.scale(sign * r))
              .unit()
              .scale(r),
          );
      });
    }
  }
}

export class Board {
  constructor(x = 0, y = 0, label = null) {
    this.x = x;
    this.y = y;
    this.label = label;
  }
}

export const boards = [
  new Board(51.66, 4.14, 'matCoupons'),
  new Board(71.04, 4.05, 'matAd'),
  new Board(73.7, 4.05, 'matPot'),
  new Board(81.352, 4.033, 'matSpicy'),
  new Board(84.72, 4.05, 'massage'),
  new Board(85.992, 3.948, 'matClinic'),
  new Board(93.68, 3.79, 'barber'),
  new Board(102.79, 3.89, 'matChalk'),
];

export function workmanship() {
  group('Street / folded poster boards');
  for (let { x: x, y: y, label: label } of boards) {
    for (let s of [1, -1]) {
      for (let q of [-0.275, 0.275]) {
        let a = new V(x + 0.26 * s, y + q, 0.152),
          b = new V(x, y + q, 1.095);
        rod(a.clone(), b.clone(), 0.022, new M(0x332b28, 0.48), 24);
        rod(a.sub(Z.scale(0.004)), a.add(Z.scale(0.038)), 0.027, new M(black, 0.06), 20);
        for (let f of [0.18, 0.83, 0.94]) {
          let p = a.scale(1 - f).add(b.scale(f));
          rod(p.sub(Y.scale(0.026)), p.add(Y.scale(0.026)), 0.006, new M(silver, 0.72), 10);
        }
      }
      for (let f of [0.0, 1]) {
        let z = 0.18 + 0.91 * f;
        rod(
          new V(x + s * (0.266 - 0.26 * f), y - 0.272, z),
          new V(x + s * (0.266 - 0.26 * f), y + 0.272, z),
          0.016,
          new M(iron, 0.39),
          16,
        );
      }
    }
  }
}
