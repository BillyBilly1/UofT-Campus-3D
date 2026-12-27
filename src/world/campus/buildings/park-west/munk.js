// Devonshire House and Graham Library. The open U plan is retained.
// Three stepped brick stair bays on each long elevation rise through the
// slate. The 2000 insertion is a lower glazed gallery around the garden.
import {
  B,
  M,
  v,
  rod,
  quad,
  tri,
  pair,
  place,
  shift,
  segment,
  letters,
  metal,
  light,
  ash,
  pale,
  reveal,
  door,
  brass,
  emitter,
  lamp,
} from '../park-east/common.js';
import { chimney, hip } from '../park-east/heritage.js';
import { shrubs } from './music-yard.js';
import { block } from '../../../../engine/geometry/context.js';
const brick = new M(0x8e4a39, 0.0215),
  red = new M(0x9c4834, 0.0215),
  sandstone = new M(0x926852, 0.0216),
  base = new M(0x795746, 0.0216),
  roof = new M(0x837d77, 0.0216),
  bronze = new M(0x513220, 0.338),
  frit = new M(0xbdb8a8, 0.0214),
  steel = new M(0x564a40, 0.342),
  zinc = new M(0x6d8c80, 0.372),
  oak = new M(0x8f5530, 0.0218),
  galleryStone = new M(0xb89073, 0.0216),
  step = 10.812;
function lightwell(f, a, b, z, t, lo, hi, div = 2) {
  const c = (a + b) / 2,
    r = Math.min((b - a) * 0.316, div === 3 ? 1.122 : 0.839);
  const l = c - r,
    u = c + r;
  f.panel(a, l, z, t, 0, brick);
  f.panel(u, b, z, t, 0, brick);
  f.panel(l, u, z, lo, 0, brick);
  f.panel(l, u, hi, t, 0, brick);
  reveal(f, l, u, lo, hi, {
    divisions: div,
    frame: bronze,
    plane: -0.223,
    depth: 1.607,
    transom: 0.602,
    blind: true,
  });
  if (Math.abs(Math.round(f.at(c, 0).x * 9 + f.at(c, 0).y * 2.3 + lo * 3)) % 5 < 2) {
    f.panel(l + 0.032, u - 0.032, lo + 0.018, hi - 0.017, -1.773, new M(0x7a7063, 0.37965));
    f.ledge(l + 0.046, u - 0.046, hi - 0.16, hi - 0.111, -1.651, -1.409, new M(0xffd19c, 1.628));
  }
  for (let j = 0; j <= div; j++) {
    const x = l + (2 * r * j) / div;
    f.ledge(x - 0.065, x + 0.065, lo - 0.068, hi + 0.086, -0.198, 0.056, sandstone);
  }
  for (const s of pair)
    for (let h = lo; h < hi - 0.139; h += 0.441) {
      const x = c + s * (r + 0.101);
      f.panel(x - 0.085, x + 0.085, h, h + 0.237, 0.039, sandstone);
    }
  f.ledge(l - 0.156, u + 0.156, lo - 0.154, lo - 0.046, -0.178, 0.127, sandstone);
  f.ledge(l - 0.142, u + 0.142, hi, hi + 0.137, -0.017, 0.077, base);
  f.ledge(l, u, lo + 0.602 * (hi - lo) - 0.031, lo + 0.602 * (hi - lo) + 0.031, -0.233, -0.131, bronze);
  for (const x of [l + 0.092, u - 0.092]) f.ledge(x - 0.022, x + 0.022, lo, hi, -0.233, -0.122, bronze);
  for (let j = 0; j < Math.round((u - l) * 4); j++) {
    const x = l + (j * (u - l)) / Math.round((u - l) * 4);
    f.ledge(
      x,
      x + (u - l) / Math.round((u - l) * 4) - 0.013,
      hi + 0.141,
      hi + 0.332,
      -0.012,
      0.035,
      j % 3 ? brick : red,
    );
  }
}
function stairBay(f, a, b, lo, doorStation, major) {
  const g = shift(f, major ? 0.473 : 0.651),
    c = (a + b) / 2,
    r = (b - a) / 2;
  if (lo < 2) {
    if (doorStation) {
      g.panel(a, doorStation - 1.128, lo, 4.23, 0, brick);
      g.panel(doorStation + 1.128, b, lo, 4.23, 0, brick);
      door(g, doorStation, 0.146, 3.49, 1.128, oak);
      g.ledge(doorStation - 1.167, doorStation + 1.167, 3.48, 4.23, -0.064, 0.134, sandstone);
    } else
      for (const [l, u] of [
        [a, c],
        [c, b],
      ])
        lightwell(g, l, u, lo, 4.23, 1.449, 3.239);
  }
  const split = major
    ? [
        [a, c],
        [c, b],
      ]
    : [[a, b]];
  for (const [l, u] of split) {
    lightwell(g, l, u, 4.23, 7.124, 4.61, 6.341, major ? 2 : 3);
    lightwell(g, l, u, 7.124, 10.498, 7.47, major ? 9.426 : 10.031, major ? 2 : 3);
  }
  g.panel(a, b, 10.495, 10.918, 0, sandstone);
  if (!major) {
    for (const z of [6.445, 6.806, 7.15, 10.191, 10.527, 10.864])
      g.ledge(a + 0.225, b - 0.226, z, z + 0.272, -0.128, 0.081, sandstone);
    for (let j = 0; j < 4; j++) {
      const x = c + (j - 1.5) * 0.741;
      g.ledge(x - 0.079, x + 0.079, 6.117, 7.778, -0.24, 0.096, sandstone);
    }
  }
  for (const s of pair) {
    const x = c + s * (r - 0.229);
    g.ledge(x - 0.241, x + 0.241, lo, 10.712, -0.937, 0.109, brick);
    for (const z of [1.288, 4.27, 7.157, 10.266])
      if (z > lo) g.ledge(x - 0.258, x + 0.258, z - 0.08, z + 0.079, -0.401, 0.164, sandstone);
  }
  const head = major ? 12.223 : 11.703,
    tip = major ? 13.94 : 13.242;
  for (let i = 0; i < 3; i++) {
    const x = 0.192 + i * 0.282,
      t = 10.899 + ((head - 10.899) * i) / 3;
    g.ledge(a + x, b - x, t, t + (head - 10.899) / 3 + 0.009, -1.531, 0.014, i ? brick : sandstone);
    g.ledge(a + x - 0.053, b - x + 0.053, t - 0.059, t + 0.019, -1.622, 0.092, base);
  }
  // Keep the spring of each stepped gable proud of the gutter. Solid
  // returns carry it right back to the slate, even on the courtyard side.
  for (const s of pair) {
    const x = c + s * (r - 0.145);
    g.ledge(x - 0.152, x + 0.152, lo, head - 0.307, -1.142, 0.227, brick);
    g.ledge(x - 0.195, x + 0.195, head - 0.339, head - 0.221, -1.171, 0.251, sandstone);
    for (let j = 0; j < 8; j++)
      g.ledge(x - 0.145, x + 0.145, head - 0.771 + j * 0.057, head - 0.741 + j * 0.057, 0.214, 0.25, base);
  }
  const l = a + 0.757;
  const u = b - 0.757;
  const p = g.at(l, head, 0.016),
    q = g.at(u, head, 0.016),
    vtx = g.at(c, tip, 0.016),
    rear = g.n.scale(-2.166);
  tri(q, p, vtx, brick);
  tri(p.add(rear), q.add(rear), vtx.add(rear), brick);
  quad(q, vtx, vtx.add(rear), q.add(rear), roof);
  quad(vtx, p, p.add(rear), vtx.add(rear), roof);
  for (const r of [p, q]) rod(vtx, r, 0.064, base, 5);
  g.ledge(c - 0.113, c + 0.113, 10.765, head + 0.212, 0.025, 0.073, base);
  for (let z = 10.839; z < head + 0.16; z += 0.109) g.panel(c - 0.103, c + 0.103, z, z + 0.034, 0.081, steel);
}
function residence(f, court = false, doorStation = null) {
  const w = f.width,
    lo = court ? 4.23 : -0.15;
  const centre = doorStation ?? w * 0.5;
  const stations = [0, 6.923, centre - 2.549, centre + 2.549, w - 6.923, w];
  for (let j = 0; j < 5; j++) {
    const a = stations[j],
      b = stations[j + 1];
    if (j % 2 === 0) stairBay(f, a, b, lo, j === 2 ? doorStation : null, j !== 2);
    else {
      for (let i = 0; i < 4; i++) {
        const l = a + (i * (b - a)) / 4,
          u = a + ((i + 1) * (b - a)) / 4;
        if (!court) lightwell(f, l, u, lo, 4.23, 1.449, 3.232);
        lightwell(f, l, u, 4.23, 7.123, 4.611, 6.337);
        lightwell(f, l, u, 7.123, step, 7.632, 9.438);
      }
      for (const x of [(a + b) * 0.5]) rod(f.at(x, lo, 0.133), f.at(x, 10.677, 0.133), 0.068, steel, 6);
      f.ledge(a, b, 10.165, 10.397, -0.063, 0.19, sandstone);
      f.ledge(a, b, 10.392, step, -0.063, 0.271, zinc);
    }
  }
  if (!court) {
    for (const [a, b] of doorStation
      ? [
          [0, doorStation - 1.149],
          [doorStation + 1.149, w],
        ]
      : [[0, w]]) {
      f.ledge(a, b, -0.147, 0.953, -0.11, 0.213, base);
      f.ledge(a, b, 0.946, 1.117, -0.109, 0.246, sandstone);
    }
  }
}
function pointed(f, c, l, u, label) {
  const r = 1.132;
  f.panel(l, c - r, -0.144, 4.246, 0, red);
  f.panel(c + r, u, -0.144, 4.246, 0, red);
  f.panel(c - r, c + r, 2.958, 4.246, 0, red);
  reveal(f, c - r, c + r, 0.179, 2.956, {
    divisions: 4,
    plane: -0.311,
    frame: oak,
    transom: 0.862,
    depth: 2.641,
    blind: false,
    tint: 0x342c26,
  });
  for (let j = -2; j <= 2; j++) {
    const x = c + j * 0.566;
    f.ledge(x - 0.066, x + 0.066, 0.177, 2.947 - 0.551 * (Math.abs(j) / 2) ** 1.39, -0.338, -0.197, oak);
  }
  f.ledge(c - r, c + r, 0.167, 0.353, -0.353, -0.188, bronze);
  for (const z of [0.57, 1.041, 1.513, 1.991, 2.47])
    f.ledge(c - r, c + r, z - 0.05, z + 0.054, -0.341, -0.246, oak);
  for (const s of pair) {
    const q = (i) => f.at(c + (s * r * i) / 5, 2.963 - 0.551 * (i / 5) ** 1.39, 0.021);
    for (let i = 0; i < 5; i++) {
      const p = q(i),
        u = q(i + 1);
      const a = v(p.x, p.y, 3.081),
        b = v(u.x, u.y, 3.081);
      if (s > 0) quad(u, p, a, b, red);
      else quad(p, u, b, a, red);
      const deep = f.n.scale(-0.342),
        off = f.n.scale(0.091);
      if (s > 0) quad(p, u, u.add(deep), p.add(deep), sandstone);
      else quad(u, p, p.add(deep), u.add(deep), sandstone);
      rod(p, u, 0.091, base, 6);
      rod(p.add(deep), u.add(deep), 0.054, oak, 5);
      const k = p.add(v(0, 0, 0.236)),
        m = u.add(v(0, 0, 0.236));
      if (s > 0) quad(u.add(off), p.add(off), k.add(off), m.add(off), brick);
      else quad(p.add(off), u.add(off), m.add(off), k.add(off), brick);
      rod(k.add(off), m.add(off), 0.029, sandstone, 4);
    }
    for (const [offset, mat] of [
      [0.061, oak],
      [0.139, base],
      [0.243, brick],
    ]) {
      const x = c + s * (r + offset);
      f.ledge(x - 0.052, x + 0.052, 0.165, 2.466, -0.359, offset === 0.061 ? -0.093 : 0.105, mat);
    }
    rod(f.at(c + s * 0.132, 0.968, -0.125), f.at(c + s * 0.132, 1.466, -0.125), 0.036, brass, 8);
    for (const z of [1.01, 1.424])
      rod(f.at(c + s * 0.132, z, -0.125), f.at(c + s * 0.132, z, -0.336), 0.026, steel, 6);
    const x = c + s * (r + 0.51);
    f.ledge(x - 0.139, x + 0.139, 1.019, 1.511, -0.018, 0.113, steel);
    for (let j = 0; j < 5; j++)
      f.ledge(x - 0.079, x + 0.079, 1.22 + j * 0.044, 1.242 + j * 0.044, 0.1, 0.13, brass);
  }
  f.ledge(l - 0.093, u + 0.093, 3.472, 3.634, -0.056, 0.144, light);
  // A continuous narrow coping over the court opening. Put the
  // library name on the directory beside the approach.
  if (label) {
    const x = c + 1.54;
    f.ledge(x - 0.319, x + 0.319, 1.641, 1.916, 0.01, 0.086, bronze);
    letters(f, 'GRAHAM LIBRARY', x, 1.754, 0.598, 0.064, 0.092, brass);
  }
  emitter(f.at(c, 2.849, -0.951), 5.847, 14.291, 0xffd19a, 2);
}
function gallery(f, n, library = false) {
  const w = f.width,
    span = w / n;
  for (let i = 0; i < n; i++) {
    const c = (i + 0.5) * span,
      l = c - 0.315 * span,
      u = c + 0.315 * span;
    if (i === (n - 1) / 2) pointed(f, c, i * span, (i + 1) * span, library);
    else {
      reveal(f, l, u, 0.679, 3.406, {
        divisions: 2,
        transom: 0.269,
        plane: -0.349,
        frame: oak,
        depth: 2.094,
        blind: false,
        tint: 0x282627,
      });
      // Heavy oak surrounds and the low cross-bar sit in the reveal.
      for (const x of [l + 0.053, c, u - 0.053]) f.ledge(x - 0.062, x + 0.062, 0.623, 3.408, -0.368, -0.185, oak);
      f.ledge(l, u, 1.363, 1.448, -0.372, -0.17, oak);
      f.ledge(l, u, 3.221, 3.393, -0.367, -0.121, oak);
      for (const x of [l - 0.043, u + 0.043])
        f.ledge(x - 0.066, x + 0.066, 0.613, 3.442, -0.365, 0.113, sandstone);
      // A timber reading desk, its ledge and the back of the chair.
      f.ledge(l + 0.137, u - 0.137, 0.897, 0.969, -1.377, -0.778, oak);
      f.ledge(c - 0.236, c + 0.236, 0.661, 1.174, -1.697, -1.619, bronze);
      for (let j = 0; j < 5; j++)
        f.ledge(
          c + 0.193 + j * 0.088,
          c + 0.264 + j * 0.088,
          0.969,
          1.183 + (j % 3) * 0.046,
          -1.193,
          -1.024,
          [steel, red, oak][j % 3],
        );
      if (i % 3 !== 0) f.panel(l + 0.083, u - 0.083, 0.992, 3.371, -2.426, new M(0xb78e67, 0.37971));
      f.ledge(l, u, -0.156, 0.612, -0.271, 0.018, red);
      f.ledge(l - 0.046, u + 0.046, 0.48, 0.641, -0.418, 0.147, light);
      for (const [a, b] of [
        [i * span, l],
        [u, (i + 1) * span],
      ])
        f.ledge(a, b, -0.135, 3.417, -0.612, 0.061, red);
      f.ledge(l - 0.162, u + 0.163, 3.396, 3.551, -0.278, 0.084, galleryStone);
    }
    if (i > 0) {
      const x = i * span;
      f.ledge(x - 0.367, x + 0.367, 0.12, 3.421, -0.167, 0.198, galleryStone);
      for (let z = 0.514; z < 3.427; z += 0.46) f.panel(x - 0.361, x + 0.361, z, z + 0.021, 0.204, base);
      for (let j = 0; j < 7; j++) {
        const z = 1.384 + j * 0.234;
        for (const s of pair) rod(f.at(x, z, 0.26), f.at(x + s * 0.127, z + 0.201, 0.233), 0.021, steel, 5);
      }
      for (const s of pair) {
        const a = f.at(x + s * 0.222, 3.323, 0.287);
        rod(a, f.at(x, 3.019, 0.369), 0.049, bronze, 5);
        rod(a, f.at(x + s * 0.267, 3.367, 0.174), 0.064, brass, 6);
      }
      rod(f.at(x, 1.162, 0.334), f.at(x, 4.462, 0.334), 0.036, steel, 6);
      f.ledge(x - 0.129, x + 0.129, 1.095, 1.164, 0.217, 0.449, steel);
      f.ledge(x - 0.112, x + 0.112, 1.42, 1.508, 0.311, 0.451, bronze);
      if (i % 2 === 1) emitter(f.at(x, 1.578, 0.514), 3.23, 1.346, 0xffb564, 2);
      f.ledge(x - 0.089, x + 0.089, 1.126, 1.448, 0.196, 0.398, bronze);
      f.panel(x - 0.053, x + 0.053, 1.167, 1.407, 0.41, lamp);
    }
  }
  f.ledge(0, w, 3.529, 4.461, -0.129, 0.053, red);
  f.ledge(0, w, 4.41, 4.512, -2.283, 0.149, light);
  for (let j = 0; j < 2 * n; j++) {
    const x = (j * span) / 2;
    f.ledge(x, x + span / 2 - 0.019, 4.513, 4.553, -2.257, 0.136, coping);
  }
}
function extension(f) {
  const w = f.width,
    n = Math.round(w / 1.638);
  f.ledge(0, w, -0.135, 1.342, -0.219, 0.117, red);
  f.ledge(0, w, 1.337, 2.014, -0.173, 0.152, ash);
  f.ledge(0, w, 8.011, 9.411, -0.278, 0.059, red);
  for (let i = 0; i < n; i++) {
    const l = (w * i) / n,
      u = (w * (i + 1)) / n;
    reveal(f, l, u, 2.01, 8.015, {
      frame: oak,
      depth: 1.921,
      plane: -0.192,
      transom: 0.313,
      blind: false,
      tint: 0xb5b7a3,
    });
    f.ledge(l, u, 5.972, 6.121, -0.243, 0.016, oak);
    f.ledge(l, u, 3.838, 3.933, -0.21, 0.017, oak);
  }
  for (let i = 0; i <= n; i++)
    f.ledge((w * i) / n - 0.063, (w * i) / n + 0.063, 1.747, 10.146, -0.131, 0.428, new M(0xb7b2a6, 0.354));
  f.ledge(-0.009, w + 0.009, 9.404, 9.518, -0.213, 0.116, zinc);
}
export function munk(f, z, h, p, id) {
  // 138546 is the coarser, earlier perimeter. Only its exposed west
  // return is needed above 138544, which the survey also records twice.
  const x = f.o.x,
    y = f.o.y,
    w = f.width;
  if (id === 138546) {
    if (w < 15 && y > 318.9 && Math.min(x, f.at(w, 0).x) < 601) return extension(f);
    return;
  }
  if (id === 138544) return extension(f);
  if ((y > 329 && w > 40) || (y < 251 && w > 40)) return residence(f);
  if (x > 654 && w > 40) return residence(f, false, p[0] ?? 19.923);
  if (x < 609 && y < 263 && y > 251 && w > 6 && Math.min(x, f.at(w, 0).x) < 602) return extension(f);
  if (x > 639 && x < 643 && f.n.x < -0.941 && y > 269 && y < 291) return;
  if ((y > 316.9 && y < 318.8 && x < 642) || (x > 641 && x < 643 && w > 30 && y < 264)) return;
  if (f.n.x > 0.95 && w > 9) {
    for (let i = 0; i < 3; i++) {
      const a = (i * w) / 3,
        b = ((i + 1) * w) / 3;
      lightwell(f, a, b, -0.137, 4.23, 1.507, 3.441);
      lightwell(f, a, b, 4.23, 7.224, 4.611, 6.334);
      lightwell(f, a, b, 7.224, step, 7.673, 9.452);
    }
    f.ledge(0, w, 10.33, step, -0.12, 0.218, zinc);
    return;
  }
  if (w > 2)
    for (const [lo, hi, l, u] of [
      [-0.137, 4.19, 1.21, 3.142],
      [4.19, 7.18, 4.588, 6.243],
      [7.18, 10.82, 7.642, 9.276],
    ])
      lightwell(f, 0, w, lo, hi, l, u);
  else f.panel(0, w, -0.146, step, 0, brick);
}
const coping = new M(0xbcb8ad, 0.0214),
  water = new M(0x627678, 0.429),
  path = new M(0xa5a093, 0.0222),
  hedge = new M(0x41582d, 0.0217);
function garden() {
  B(601.571, 288.302, 0.084, 609.117, 292.841, 0.177, path);
  for (const [x, u] of [
    [606.751, 608.131],
    [626.807, 629.934],
  ])
    B(x, 264.626, 0.078, u, 317.428, 0.178, path);
  for (const [y, t] of [
    [263.383, 266.938],
    [313.928, 318.707],
  ])
    B(599.909, y, 0.081, 642.119, t, 0.177, path);
  B(636.969, 266.177, 0.091, 642.565, 317.609, 0.174, path);
  B(626.514, 284.897, 0.085, 642.674, 296.277, 0.175, path);
  for (const [y, t] of [
    [274.772, 276.035],
    [305.074, 306.356],
  ])
    B(607.711, y, 0.079, 627.342, t, 0.177, path);
  // The legacy courtyard was a single paved surface. The planted
  // rectangles respect the axial walks on both sides of the pool.
  const lawn = new M(0x698347, 0.0217);
  for (const [x, u, y, t] of [
    [608.139, 626.791, 276.048, 288.127],
    [608.139, 626.791, 292.996, 305.061],
    [608.127, 626.816, 266.954, 274.768],
    [608.127, 626.816, 306.361, 313.924],
    [629.95, 636.946, 266.963, 284.896],
    [629.95, 636.946, 296.294, 313.937],
    [599.928, 606.737, 266.951, 285.498],
    [599.928, 606.737, 295.703, 313.938],
    [608.118, 609.137, 288.142, 292.989],
    [626.059, 626.794, 288.141, 292.991],
  ]) {
    B(x, y, 0.093, u, t, 0.182, lawn);
  }
  B(599.915, 285.431, 0.091, 606.742, 295.763, 0.179, path);
  // Formal reflecting basin, distinct from the circular fountain at
  // Graham Library. The walking routes pass outside its coping on all sides.
  B(609.161, 288.229, 0.084, 625.994, 292.881, 0.211, metal);
  B(609.248, 288.311, 0.209, 625.912, 292.812, 0.229, water);
  block(609.161, 288.229, 625.994, 292.881);
  for (const y of [288.165, 292.814]) B(609.111, y, 0.097, 626.042, y + 0.113, 0.273, steel);
  block(631.669, 289.109, 634.698, 292.102);
  const p = (z) => v(633.217, 290.626, z);
  rod(p(0.095), p(0.246), 2.166, ash, 28);
  rod(p(0.241), p(0.255), 2.018, water, 28);
  rod(p(0.249), p(1.493), 0.051, new M(0xaac0c5, 0.478), 7, 0.022);
  const spray = new M(0xd8ddd3, 0.422);
  for (let j = 0; j < 11; j++) {
    const a = j * 2.4,
      h = 1.274 + 0.281 * Math.cos(j * 1.5);
    const q = (t) =>
      p(0.274 + (h - 0.274) * 4 * t * (1 - t)).add(v(0.191 * t * Math.cos(a), 0.207 * t * Math.sin(a)));
    for (let k = 0; k < 5; k++) rod(q(k / 5), q((k + 1) / 5), 0.013, spray, 4);
  }
  for (const y of [284.579, 296.526])
    for (const x of [631.794, 636.193]) B(x - 1.224, y - 0.256, 0.166, x + 1.213, y + 0.214, 0.531, light);
  for (const x of [610.688, 617.619, 624.432])
    for (const y of [279.361, 301.712]) {
      const r = 0.463;
      rod(v(x, y, 0.159), v(x, y, 1.826), 0.584, hedge, 7, 0.469);
      rod(v(x, y, 1.821), v(x, y, 2.294), 0.473, hedge, 7, 0.164);
      for (const s of pair)
        for (const d of pair) {
          const a = v(x + s * r, y + d * r, 0.173),
            b = v(a.x, a.y, 1.797);
          rod(a, b, 0.024, metal, 5);
          rod(b, v(x, y, 2.36), 0.023, metal, 5);
          rod(a, v(x - s * r, y + d * r, 1.797), 0.017, metal, 4);
        }
    }
  for (const [a, b] of [
    [269.96, 288.447],
    [292.841, 311.27],
  ]) {
    place(v(639.733, a, 0.163), v(0, 1), () => shrubs(0, b - a, 0, 0, 0.423));
  }
  // The copper fountain is surrounded by radial joints and a recessed
  // channel. The existing circular obstacle and the walks remain clear.
  for (let j = 0; j < 32; j++) {
    const at = (i, r, z) =>
      v(633.217 + Math.cos((i * Math.PI) / 16) * r, 290.626 + Math.sin((i * Math.PI) / 16) * r, z);
    quad(
      at(j, 1.993, 0.291),
      at(j, 2.208, 0.291),
      at(j + 0.983, 2.208, 0.291),
      at(j + 0.983, 1.993, 0.291),
      coping,
    );
    quad(at(j, 2.208, 0.172), at(j + 0.983, 2.208, 0.172), at(j + 0.983, 2.208, 0.291), at(j, 2.208, 0.291), base);
  }
  for (let j = 0; j < 16; j++)
    for (const y of [288.135, 292.812]) {
      const x = 609.111 + j * 1.057;
      B(x, y, 0.247, x + 1.047, y + 0.166, 0.288, bronze);
    }
  const face = segment([600.658, 287.419], [600.603, 293.642]);
  block(600.564, 287.405, 601.174, 293.656);
  face.ledge(0.001, 6.213, 0.349, 1.22, -0.458, 0.003, pale);
  for (const x of [0.85, 5.33]) face.ledge(x - 0.123, x + 0.123, 0.097, 0.37, -0.372, -0.063, metal);
  letters(face, 'MUNK CENTRE', 3.117, 0.864, 2.176, 0.211, 0.026, brass);
  letters(face, 'FOR INTERNATIONAL STUDIES', 3.117, 0.536, 4.281, 0.187, 0.027, brass);
  shrubs(600.919, 604.239, 290.691, 0.162, 0.518);
}
export function munkRoof() {
  // Brick closure along the returned central bays and low service wings.
  const returnWall = segment([641.969, 311.415], [641.481, 318.468]);
  for (let i = 0; i < 2; i++) {
    const a = (i * returnWall.width) / 2,
      b = ((i + 1) * returnWall.width) / 2;
    for (const [z, t, l, u] of [
      [-0.127, 4.23, 1.441, 3.202],
      [4.23, 7.129, 4.632, 6.277],
      [7.129, 10.861, 7.616, 9.236],
    ])
      lightwell(returnWall, a, b, z, t, l, u);
  }
  for (const [a, b] of [
    [
      [642.534, 269.957],
      [640.462, 269.912],
    ],
    [
      [640.122, 311.421],
      [642.067, 311.427],
    ],
  ])
    segment(a, b).ledge(0, 2.132, -0.134, 4.485, -0.197, 0.021, brick);
  segment([641.883, 311.406], [642.061, 311.424]).panel(0, 0.186, 4.089, 10.887, 0, brick);
  const east = segment([642.605, 269.864], [642.043, 311.452]);
  residence(east, true);
  gallery(shift(east, 1.953), 11, true);
  const south = segment([607.911, 263.244], [642.532, 263.699]),
    north = segment([641.46, 318.46], [607.415, 317.548]);
  for (const f of [south, north]) {
    residence(f, true);
    gallery(f, 9);
  }
  for (const [x, y, w, d] of [
    [607.217, 317.332, 43.374, 13.779],
    [607.863, 249.539, 43.337, 14.08],
    [641.626, 269.012, 13.419, 43.28],
  ]) {
    B(x, y, 10.423, x + w, y + d, 10.821, brick);
    if (w > d) B(x + 3.801, y + d * 0.5 - 0.13, 13.248, x + w - 3.801, y + d * 0.5 + 0.13, 13.431, zinc);
    else B(x + w * 0.5 - 0.13, y + 3.797, 13.248, x + w * 0.5 + 0.13, y + d - 3.797, 13.431, zinc);
    hip(x + w * 0.5, y + d * 0.5, w + 0.447, d + 0.515, 10.781, 13.354, 3.84, roof);
  }
  for (const [x, y, u, t] of [
    [599.605, 319.091, 607.456, 330.201],
    [600.264, 251.042, 608.266, 262.211],
  ]) {
    B(x, y, 9.337, u, t, 9.517, ash);
    for (let i = 0; i < 5; i++)
      B(x + 1.364, y + 2.06 + i * 1.438, 9.516, u - 2.181, y + 3.136 + i * 1.438, 9.748, metal);
    segment([u, y - 1.151], [u - 0.17, t + 0.416]).panel(0, t - y + 1.568, -0.148, 10.811, 0, brick);
  }
  for (const [x, y] of [
    [642.251, 263.476],
    [641.531, 312.035],
  ]) {
    // Express the vertical fins of the two corner stairs against the
    // low flat link rather than carrying a pitched roof across the gap.
    for (let j = 0; j < 7; j++) {
      const u = x + 1.171 + j * 1.368;
      B(u, y + 0.113, 10.433, u + 0.135, y + 6.253, 11.207, zinc);
    }
    B(x, y, 10.583, x + 11.352, y + 6.417, 10.928, ash);
    B(x + 2.116, y + 0.429, 10.914, x + 7.677, y + 5.572, 11.783, metal);
    for (let i = 0; i < 4; i++)
      B(x + 2.601 + i * 1.231, y + 1.027, 11.767, x + 3.707 + i * 1.231, y + 4.296, 12.012, ash);
  }
  for (const [x, y] of [
    [626.131, 327.844],
    [632.327, 252.174],
    [651.737, 290.192],
  ])
    chimney(x, y, 11.071, 14.224, brick, 4, x > 650, 'low');
  for (const [a, b] of [
    [
      [597.573, 247.974],
      [650.982, 248.6],
    ],
  ]) {
    const f = segment(a, b),
      n = Math.round(f.width / 2.414);
    for (let i = 0; i <= n; i++) {
      const l = (i * f.width) / n;
      f.ledge(l - 0.047, l + 0.047, 0.096, 1.714, -0.069, 0.068, metal);
      if (i < n)
        for (let j = 1; j < 12; j++)
          f.panel(
            l + (j * f.width) / (12 * n) - 0.018,
            l + (j * f.width) / (12 * n) + 0.018,
            0.165,
            1.56,
            0.025,
            steel,
          );
    }
    for (const z of [0.251, 1.478]) f.ledge(0, f.width, z, z + 0.039, -0.039, 0.064, steel);
  }
  garden();
}
