// 4 Devonshire Place, Ron Thom. The 84-vertex inner ring runs
// counterclockwise on the map and forms a hole in the common roof.
// Keep all the original offsets of the study windows around that hole.
import { cutNorthWest, northWestWalls, masseyDeck } from './massey-deck.js';
import { ShapeUtils, Vector2 } from 'three';
import { site, survey } from '../context.js';
import {
  M,
  B,
  group,
  segment,
  tri,
  quad,
  reveal,
  rod,
  ring,
  v,
  Z,
  X,
  Y,
  pole,
  bronze,
  ash,
  light,
  letters,
  emitter,
} from '../park-east/common.js';
import { block } from '../../../../engine/geometry/context.js';
import { shrubs } from './music-yard.js';

const clay = new M(0xb0744f, 0.0215),
  honey = new M(0xbb815c, 0.0215),
  deep = new M(0x905c41, 0.0215),
  stone = new M(0xc3b799, 0.0214),
  concrete = new M(0xaba08b, 0.0216),
  cap = new M(0x716a60, 0.36),
  oak = new M(0x623a27, 0.26),
  iron = new M(0x302c28, 0.42),
  roof = new M(0x817d75, 0.0214),
  base = new M(0x736756, 0.0216);
const eave = 9.51;
function bay(f, a, b, wall, mode) {
  const count = mode === 'study' ? Math.max(1, Math.round((b - a) / 1.25)) : 1;
  const margin = mode === 'study' ? 0.17 : (b - a) * 0.31,
    l = a + margin,
    r = b - margin;
  f.panel(a, l, -0.06, eave, 0, wall);
  f.panel(r, b, -0.06, eave, 0, wall);
  f.panel(l, r, -0.06, 0.34, 0, base);
  for (let i = 0; i < 3; i++) {
    const z = 0.34 + i * 3.018,
      h = z + 2.285;
    reveal(f, l, r, z, h, {
      plane: -0.312,
      depth: 1.126,
      divisions: count,
      frame: iron,
      sill: false,
      tint: 0x584639,
    });
    f.ledge(l, r, h, z + 3.018, -0.34, -0.04, mode === 'study' ? concrete : oak);
    f.ledge(l - 0.036, r + 0.036, z - 0.06, z + 0.03, -0.346, 0.044, cap);
    if (mode === 'study')
      for (let j = 0; j < count; j++) {
        const x = l + ((j + 0.5) * (r - l)) / count;
        f.ledge(x - 0.059, x + 0.059, h + 0.105, h + 0.637, -0.063, 0.021, stone);
        f.ledge(x - 0.032, x + 0.032, z + 0.011, h, -0.327, -0.255, bronze);
      }
  }
  for (let j = 0; j <= count; j++) {
    const x = l + ((r - l) * j) / count;
    f.ledge(x - 0.081, x + 0.081, 0.2, eave - 0.073, -0.35, 0.096, mode === 'study' ? stone : deep);
  }
  f.panel(l, r, 9.394, eave, 0, wall);
}
// South of the gate on Devonshire. Behind the deep drive is a
// sectional door, not a second connection to the Fellows' garden.
function drive(f) {
  const w = f.width,
    l = 2.703,
    r = 7.386;
  f.panel(0, l, -0.16, 5.842, 0, honey);
  f.panel(r, w, -0.16, 5.842, 0, honey);
  f.ledge(l, r, 3.683, 5.842, -0.613, 0, honey);
  f.ledge(l - 0.093, r + 0.104, 3.537, 3.689, -5.12, 0.142, concrete);
  f.ledge(l - 0.21, l, 0.121, 3.611, -5.081, 0.062, clay);
  f.ledge(r, r + 0.21, 0.13, 3.612, -5.062, 0.062, clay);
  f.ledge(l, r, 0.082, 0.181, -5.11, 3.228, concrete);
  f.ledge(l, r, 0.145, 3.589, -5.171, -5.034, iron);
  for (let i = 0; i < 10; i++)
    f.ledge(l + 0.052, r - 0.054, 0.227 + i * 0.326, 0.531 + i * 0.326, -5.04, -4.989, bronze);
  for (const a of [l + 0.33, r - 0.33]) {
    rod(f.at(a, 0.18, -0.31), f.at(a, 0.991, -0.31), 0.065, iron, 7);
    rod(f.at(a, 0.84, -0.31), f.at(a, 0.931, -0.31), 0.072, stone, 7);
  }
  f.panel(0, w, 8.397, eave, 0, clay);
  const start = 2.136,
    step = 1.348;
  f.panel(0, start, 5.842, 8.397, 0, honey);
  f.panel(start + step * 8, w, 5.842, 8.397, 0, honey);
  for (let j = 0; j < 8; j++) {
    const a = start + j * step;
    f.panel(a, a + 0.466, 5.842, 8.397, 0, honey);
    f.panel(a + 0.881, a + step, 5.842, 8.397, 0, honey);
    reveal(f, a + 0.466, a + 0.881, 5.842, 8.397, { plane: -0.321, blind: false, frame: bronze });
    f.ledge(a + 0.406, a + 0.931, 8.394, 8.47, -0.151, 0.138, bronze);
  }
  for (let j = 0; j < 7; j++) {
    const a = r + 0.922 + j * 0.804;
    f.ledge(a, a + 0.262, 0.132, 4.683, 0.002, 0.354, deep);
    f.ledge(a - 0.03, a + 0.293, 4.665, 4.774, -0.032, 0.411, cap);
  }
  f.ledge(r + 0.861, w, 4.814, 4.939, -0.063, 0.251, concrete);
  shrubs(578.768, 580.634, 267.641, 0.141, 0.433);
}
function elevation(f, i, court) {
  const w = f.width,
    wall = [clay, honey, clay, clay, deep, honey, clay][i % 7];
  // The two sides of the gate are on different planes, with a single
  // clear axis across the whole wing from the sidewalk to the pools.
  if ((court && i === 55) || (!court && i === 18)) {
    const a = (268.49 - f.o.y) / f.u.y,
      b = (273.49 - f.o.y) / f.u.y;
    const l = Math.min(a, b),
      r = Math.max(a, b);
    if (court) f.panel(0, l, -0.14, eave, 0, clay);
    if (!court || w - r <= 2.2) f.panel(r, w, -0.14, eave, 0, clay);
    if (!court) {
      f.ledge(l - 4.19, l, -0.16, 10.5, -0.22, 0.51, honey);
      f.ledge(l - 4.23, l + 0.025, 10.46, 10.56, -0.26, 0.555, cap);
      f.ledge(l - 3.054, l - 0.654, 1.652, 1.978, 0.491, 0.556, bronze);
      letters(f, 'MASSEY COLLEGE', l - 1.86, 1.822, 2.094, 0.121, 0.574, stone);
      for (let k = 0; k < 3; k++) bay(f, (k * (l - 4.19)) / 3, ((k + 1) * (l - 4.19)) / 3, clay, 'slot');
    } else {
      f.panel(l, r, 3.45, 5.88, 0, concrete);
      windowScreen(f, l, r, 5.88, 9.154, 5);
      f.panel(l, r, 9.154, eave, 0, clay);
      if (w - r > 2.2) bay(f, r, w, honey, 'study');
    }
  } else if (!court && i === 20) drive(f);
  else if (court && i === 54) {
    // Glazed common room behind the low open concrete pergola.
    windowScreen(f, 0, w, 0.28, 3.057, 12);
    f.panel(0, w, -0.16, 0.28, 0, base);
    f.panel(0, w, 3.057, eave, 0, clay);
    // Low planters and the stone threshold share the full-length window.
    for (let j = 0; j < 12; j++) {
      const a = (w * j) / 12;
      f.ledge(a + 0.211, a + 1.22, 0.855, 0.933, -1.18, -0.746, oak);
      if (j % 3) f.panel(a + 0.031, a + w / 12 - 0.041, 0.36, 2.88, -1.37, new M(0x947455, 0.37963));
    }
  } else if (court && (i === 53 || i === 48)) {
    // Open return behind the clock stair. Daylight reaches the second
    // entrance beneath the projecting southern wing.
    f.panel(0, w, 3.241, eave, 0, clay);
    f.ledge(0, w, 3.163, 3.311, -0.21, 0.424, concrete);
  } else if (court && i >= 48 && i <= 53) {
    f.panel(0, w, -0.16, eave, 0, clay);
  } else if (!court && [24, 26, 31].includes(i)) {
    // South elevation: raised blind walls, small library lights below.
    f.panel(0, w, -0.16, 1.1, 0, deep);
    f.panel(0, w, 2.33, eave, 0, wall);
    let n = Math.ceil(w / 1.6);
    for (let j = 0; j < n; j++) {
      const a = (w * j) / n,
        b = (w * (j + 1)) / n;
      f.panel(a, a + 0.27, 1.1, 2.33, 0, wall);
      f.panel(b - 0.27, b, 1.1, 2.33, 0, wall);
      reveal(f, a + 0.27, b - 0.27, 1.1, 2.33, { plane: -0.28, frame: bronze });
    }
    for (let j = 1; j < n; j += 3)
      f.ledge((w * j) / n - 0.14, (w * j) / n + 0.14, 0.19, eave + 0.11, -0.035, 0.31, honey);
  } else if (
    w > 1.99 &&
    !(court && [18, 29, 43, 61, 79].includes(i)) &&
    !(!court && [23, 27, 28, 32, 34].includes(i))
  ) {
    const n = court ? 1 : Math.max(1, Math.round(w / 4.77));
    for (let j = 0; j < n; j++) bay(f, (w * j) / n, (w * (j + 1)) / n, wall, court ? 'study' : 'slot');
  } else f.panel(0, w, -0.16, eave, 0, wall);
  if (w < 0.05) return;
  f.ledge(-0.02, w + 0.02, eave - 0.11, eave + 0.17, -0.164, 0.016, clay);
  f.ledge(-0.024, w + 0.024, eave + 0.165, eave + 0.23, -0.182, 0.052, cap);
}
function windowScreen(f, a, b, z, h, n) {
  reveal(f, a, b, z, h, { plane: -0.238, divisions: n, frame: iron, depth: 1.18, sill: false });
  for (let j = 0; j <= n; j++) {
    let x = a + ((b - a) * j) / n;
    f.ledge(x - 0.051, x + 0.051, z - 0.032, h + 0.05, -0.253, 0.063, bronze);
  }
  f.ledge(a, b, h - 0.417, h - 0.34, -0.28, -0.122, bronze);
}
function lantern(f, bottom, high, n, open = false) {
  const w = f.width;
  windowScreen(f, 0, w, bottom, high - 1.41, n);
  f.ledge(0, w, high - 1.43, high - 1.18, -0.36, 0.075, stone);
  f.ledge(0, w, high - 0.19, high, -0.5, 0.065, concrete);
  if (!open) {
    f.panel(0, w, high - 1.18, high - 0.19, -0.28, iron);
    f.ledge(0, w, high - 0.766, high - 0.648, -0.258, 0.069, concrete);
    f.ledge(0, w, high - 2.39, high - 2.283, -0.269, 0.081, stone);
  }
  for (let j = 0; j <= n; j++) {
    const c = (w * j) / n;
    f.ledge(c - 0.082, c + 0.082, bottom - 0.29, high + 0.26, -0.328, 0.238, stone);
    f.ledge(c - 0.096, c + 0.096, high + 0.26, high + 0.314, -0.319, 0.243, cap);
    if (j === n) break;
    if (!open) continue;
    const a = c + 0.065,
      b = c + w / n - 0.065;
    for (const k of [0, 1]) {
      const z = high - 1.18 + k * 0.49;
      for (const s of [1, -1])
        rod(f.at(a, s === 1 ? z : z + 0.49, -0.086), f.at(b, s === 1 ? z + 0.49 : z, -0.086), 0.026, iron, 4);
    }
  }
}
function crest(f) {
  const c = f.width / 2;
  const points = [
    [-0.55, 0.326],
    [0, 0.594],
    [0.55, 0.326],
    [0.49, -0.39],
    [0, -0.728],
    [-0.49, -0.39],
  ];
  const pt = ([x, z], d) => f.at(c + x, 5.329 + z, d);
  for (let i = 0; i < 6; i++) {
    const a = points[i],
      b = points[(i + 1) % 6];
    tri(pt(b, 0.228), pt(a, 0.228), pt([0, 0], 0.31), stone);
    quad(pt(a, 0.091), pt(b, 0.091), pt(b, 0.228), pt(a, 0.228), concrete);
    rod(pt(a, 0.239), pt(b, 0.239), 0.043, light, 6);
  }
  for (const s of [-1, 1]) {
    for (let j = 0; j < 10; j++) {
      const a = (j - 5) * 0.227,
        p = [s * (0.399 + 0.38 * Math.cos(a)), 0.952 * Math.sin(a)];
      rod(pt(p, 0.153), pt([p[0] + s * 0.136, p[1] + 0.113], 0.239), 0.084, stone, 5, 0.01);
    }
    rod(pt([s * 0.72, -0.75], 0.2), pt([0, -0.91], 0.21), 0.074, stone, 5);
    rod(pt([s * 0.287, 0.2], 0.314), pt([s * 0.287, 0.2], 0.38), 0.098, light, 7);
  }
  for (let i = -2; i <= 2; i++)
    rod(pt([i * 0.131, 0.704], 0.22), pt([i * 0.162, 0.896 + 0.06 * (i % 2)], 0.26), 0.059, stone, 5);
  ring(pt([0, -0.245], 0.316), f.u, Z, 0.121, 0.038, concrete, 9);
}

function gate() {
  const f = segment([576.98, 273.49], [576.98, 268.49]);
  B(569.79, 268.49, 3.428, 578.14, 273.49, 3.669, concrete);
  for (let s of [-1, 1]) {
    const a = 270.99 + s * 2.5;
    B(569.73, a - 0.066, 0.072, 578.1, a + 0.066, 3.455, deep);
    B(577.02, a - 0.067, 3.659, 578.111, a + 0.067, eave, clay);
    B(575.121, a - 0.093, 9.49, 577.07, a + 0.093, 10.72, clay);
    B(577.63, a - 0.1, 0.037, 578.35, a + 0.1, 3.42, honey);
  }
  B(576.94, 268.48, 3.676, 577.166, 273.49, 3.923, stone);
  for (const [a, b] of [
    [0, 0.43],
    [4.57, 5],
  ])
    windowScreen(f, a, b, 3.91, 6.96, 1);
  f.ledge(0.43, 4.57, 3.91, 6.96, -0.662, 0.117, stone);
  f.ledge(0.43, 4.57, 4.101, 4.194, 0.065, 0.197, concrete);
  crest(f);
  lantern(f, 6.96, 9.56, 8);
  const lattice = (x, a, b) => {
    for (let y = a; y <= b + 0.01; y += (b - a) / 5) {
      B(x - 0.029, y - 0.025, 0.213, x + 0.029, y + 0.025, 3.37, iron);
      for (let i = 0; i < 6; i++)
        B(x - 0.071, y - 0.051, 0.424 + i * 0.497, x + 0.071, y + 0.051, 0.534 + i * 0.497, bronze);
    }
    for (let i = 0; i < 19; i++) B(x - 0.046, a, 0.254 + i * 0.168, x + 0.047, b, 0.293 + i * 0.168, iron);
  };
  lattice(573.41, 268.52, 269.92);
  lattice(573.41, 272.06, 273.46);
  for (const y of [269.92, 272.06]) {
    pole(573.41, y, 0.175, 3.41, 0.072, bronze, 8);
    for (let i = 0; i < 11; i++) {
      const x = 571.38 + i * 0.192;
      B(x - 0.023, y - 0.035, 0.26, x + 0.023, y + 0.035, 3.189, iron);
    }
    for (let i = 0; i < 11; i++)
      B(571.33, y - 0.041, 0.248 + i * 0.282, 573.431, y + 0.041, 0.295 + i * 0.282, bronze);
  }
  for (let i = 0; i < 14; i++) B(573.361, 269.92 + 0.157 * i, 3.092, 573.48, 269.994 + 0.157 * i, 3.441, iron);
  emitter(v(574.047, 270.992, 3.011), 4.854, 3.79, 0xffda9c, 2);
  for (const x of [571.03, 575.88]) {
    pole(x, 270.99, 3.218, 3.44, 0.24, bronze, 12);
    pole(x, 270.99, 3.125, 3.223, 0.193, new M(0xffdca1, 1.36), 10);
  }
  // Porter's sliding sash and timber-lined reveal.
  B(574.25, 268.54, 1.09, 576.29, 268.598, 2.55, oak);
  B(574.38, 268.59, 1.184, 576.16, 268.608, 2.447, new M(0x434542, 0.482));
  for (let j = 0; j < 3; j++) B(574.37 + j * 0.89, 268.584, 1.168, 574.415 + j * 0.89, 268.632, 2.473, bronze);
  B(574.173, 268.541, 1.03, 576.383, 268.807, 1.118, oak);
  for (const y of [268.92, 273.05]) {
    for (const x of [578.76, 580.04, 581.32]) pole(x, y, 0.165, 0.864, 0.038, iron, 6);
    for (let i = 0; i < 12; i++) {
      let p = (k) => v(578.76 + k * 0.21333, y, 0.752 - 0.154 * Math.abs(Math.sin((k * Math.PI) / 6)));
      rod(p(i), p(i + 1), 0.016, iron, 4);
    }
  }
}
// The clock projects above the stair enclosure, with offset blades
// continuing past the bell. Keep the void around the bell open to the sky.
function clock() {
  const x = 552.31,
    y = 276.76;
  B(550.58, 274.31, 9.44, 553.992, 278.22, 9.91, honey);
  B(551.154, 275.653, 9.91, 553.35, 277.93, 16.06, clay);
  for (const side of [-1, 1]) {
    const a = x + side * 1.128;
    B(a - 0.155, 275.529, 9.59, a + 0.154, 278.126, side > 0 ? 20.36 : 19.07, honey);
    B(a - 0.096, 276.76, 16.028, a + 0.093, 278.172, side > 0 ? 20.526 : 19.25, concrete);
  }
  B(551.016, 275.551, 15.984, 553.54, 278.048, 16.157, stone);
  B(551.03, 276.659, 18.043, 553.562, 276.976, 18.31, bronze);
  pole(x, y, 17.241, 18.129, 0.092, iron, 8);
  for (const [z, r, t] of [
    [16.755, 0.532, 0.391],
    [16.872, 0.391, 0.313],
    [17.11, 0.313, 0.27],
    [17.276, 0.27, 0.13],
  ])
    rod(v(x, y, z), v(x, y, z + (z < 16.84 ? 0.117 : z < 17 ? 0.238 : 0.166)), r, bronze, 12, t);
  pole(x, y, 16.546, 16.886, 0.096, iron, 8);
  for (const s of [-1, 1]) {
    const c = v(x, s === 1 ? 277.976 : 275.61, 14.484);
    ring(c, X, Z, 0.807, 0.022, bronze, 28);
    const p = (j, r) => c.add(X.scale(Math.sin(j) * r)).add(Z.scale(Math.cos(j) * r));
    for (let i = 0; i < 12; i++) rod(p((i * Math.PI) / 6, 0.573), p((i * Math.PI) / 6, 0.743), 0.034, stone, 4);
    for (const [t, r] of [
      [-1.04, 0.442],
      [1.02, 0.676],
    ])
      rod(c, p(t * s, r), 0.053, iron, 5, 0.034);
    const a = x + s * 0.654;
    B(a - 0.107, c.y - 0.023, 9.974, a + 0.107, c.y + 0.024, 13.437, iron);
  }
}
function dining() {
  const l = 545.83,
    r = 566.01,
    b = 254.889,
    t = 263.94;
  B(l, b, 9.484, r, t, 10.011, honey);
  B(l, b, 14.301, r, t, 14.447, roof);
  for (const [a, u, n] of [
    [[l, t], [r, t], 24],
    [[r, b], [l, b], 24],
    [[l, b], [l, t], 11],
    [[r, t], [r, b], 11],
  ]) {
    const f = segment(a, u);
    lantern(f, 10.011, 14.54, n);
    for (let j = 0; j <= n; j += 4)
      f.ledge((f.width * j) / n - 0.129, (f.width * j) / n + 0.129, 9.512, 14.89, -0.14, 0.292, stone);
  }
  for (let i = 0; i < 5; i++) B(l + 1, b + 0.66 + i * 1.81, 14.438, r - 1, b + 0.731 + i * 1.81, 14.479, cap);
  const corners = [
    [571.45, 268.48],
    [571.61, 273.59],
    [577.23, 273.42],
    [577.06, 268.44],
  ];
  for (let i = 0; i < 4; i++) lantern(segment(corners[i], corners[(i + 1) % 4]), 9.51, 12.337, 8, true);
  B(571.75, 268.69, 10.995, 576.94, 273.33, 11.143, roof);
  pole(574.32, 271.05, 11.01, 16.448, 0.046, cap, 8);
}
function quadGarden() {
  const slab = [0xb1a692, 0xa89f90, 0xaaa08f, 0xb6ab99, 0xbab09f].map((x) => new M(x, 0.0216));
  const grass = new M(0x6c833e, 0.0217),
    water = new M(0x49615c, 0.53),
    spray = new M(0xc4dcda, 0.431);
  B(540, 268, 0.026, 571, 329, 0.15, grass);
  B(544.98, 267.59, 0.096, 569.92, 282.31, 0.161, base);
  B(569.78, 268.512, 0.046, 582.38, 273.466, 0.159, base);
  function flags(x, y, w, d, m, n) {
    for (let i = 0; i < m; i++)
      for (let j = 0; j < n; j++) {
        const a = x + (w * i) / m,
          b = y + (d * j) / n;
        B(a, b, 0.138, a + w / m - 0.013, b + d / n - 0.012, 0.172, slab[(i * 7 + j * 17 + ((i * j) % 3)) % 5]);
      }
  }
  flags(554.22, 269.88, 28, 2.28, 25, 3);
  flags(560.88, 272.16, 2.178, 9.41, 3, 9);
  flags(553.42, 280.36, 1.733, 43.369, 2, 34);
  flags(563.584, 280.36, 1.563, 43.68, 2, 34);
  flags(546.64, 313.637, 6.78, 1.431, 6, 2);
  for (const [x, y, w, d] of [
    [554.47, 268.28, 14.76, 1.372],
    [554.17, 272.41, 6.363, 4.936],
    [554.17, 277.346, 4.97, 1.151],
    [560.522, 272.41, 0.861, 2.861],
  ]) {
    B(x, y, 0.162, x + w, y + d, 0.195, water);
    block(x + 0.076, y + 0.072, x + w - 0.076, y + d - 0.072);
  }
  for (const [x, y, h] of [
    [557.4, 268.97, 0.492],
    [561.97, 268.97, 0.427],
    [566.11, 268.97, 0.543],
    [557.54, 275.823, 0.33],
  ]) {
    pole(x, y, 0.194, 0.236, 0.147, ash, 10);
    rod(v(x, y, 0.22), v(x, y, 0.21 + h), 0.06, spray, 7, 0.024);
    for (let i = 0; i < 6; i++) {
      const d = v(Math.cos(i * 1.0472), Math.sin(i * 1.0472));
      rod(v(x, y, 0.18 + h), v(x, y, 0.199).add(d.scale(0.132 + 0.041 * (i % 3))), 0.012, spray, 4);
      ring(v(x, y, 0.199), X, Y, 0.184 + 0.062 * i, 0.005, new M(0x708b81, 0.48), 14);
    }
  }
  for (let i = 0; i < 15; i++) B(551.84 + 1.271 * i, 267.634, 3.168, 552.012 + 1.271 * i, 269.887, 3.412, stone);
  for (let j = 0; j < 3; j++) B(551.807, 267.817 + j * 0.946, 3.144, 569.966, 267.985 + j * 0.946, 3.425, concrete);
  for (let i = 0; i < 5; i++) B(552.911 + i * 3.815, 269.636, 0.152, 553.071 + i * 3.815, 269.854, 3.168, concrete);
  shrubs(554.37, 569.41, 268.162, 0.16, 0.529);
  for (const y of [287.919, 296.217, 307.413]) {
    for (const x of [553.09, 563.339]) {
      for (const t of [0.3, 1.57]) B(x - 0.174, y + t, 0.148, x + 0.164, y + t + 0.139, 0.574, concrete);
      for (let i = 0; i < 4; i++) B(x - 0.224 + i * 0.119, y, 0.563, x - 0.122 + i * 0.119, y + 1.994, 0.625, oak);
    }
  }
}
export function masseyCollege() {
  group('Massey College / 4 Devonshire, gate, bell and pools');
  if (!site.length) survey(); // Standalone preview has no district prepass.
  const rings = site
    .filter((p) => p.id === 138542)
    .sort((a, b) => a.p.length - b.p.length)
    .map((p) => p.p.map((t) => new Vector2(t.x, t.y)));
  const outer = cutNorthWest(rings[0]),
    inner = rings[1];
  const vertices = [outer, inner].flat().map((p) => v(p.x, p.y, eave));
  for (const [a, b, c] of ShapeUtils.triangulateShape(outer, [inner]))
    tri(vertices[a], vertices[b], vertices[c], roof);
  rings.forEach((ring, k) =>
    ring.forEach((p, i) => {
      const next = ring[(i + 1) % ring.length];
      const f = segment([p.x, p.y], [next.x, next.y]);
      if (!k && i === 50) northWestWalls(f, elevation);
      else if (k || i !== 51) elevation(f, i, !!k);
    }),
  );
  for (const x of [538.89, 573.211])
    for (const y of [283.14, 303.63, 317.514]) {
      B(x - 1.344, y - 0.519, eave, x + 1.34, y + 0.519, 9.723, cap);
      for (let i = 0; i < 4; i++) {
        B(x - 1.27 + i * 0.64, y - 0.438, 9.723, x - 0.701 + i * 0.64, y + 0.438, 9.921, concrete);
        B(x - 1.225 + i * 0.64, y - 0.39, 9.92, x - 0.746 + i * 0.64, y + 0.39, 9.956, bronze);
      }
    }
  const returnWall = segment([545.16, 277.47], [545.16, 267.03]);
  windowScreen(returnWall, 0, returnWall.width, 0.235, 3.198, 7);
  B(545.13, 267, 0.063, 552.1, 277.53, 0.167, concrete);
  B(545.11, 267, 3.141, 552.23, 277.54, 3.267, concrete);
  B(545.07, 267.01, 0.147, 552.11, 267.56, 3.161, deep);
  B(550.211, 272.693, 0.13, 551.59, 277.616, 3.219, clay);
  for (let x = 545.7; x < 551.42; x += 1.16) B(x, 267.574, 3.086, x + 0.088, 277.353, 3.169, stone);
  for (const x of [546.84, 548.3, 549.76]) {
    pole(x, 271, 3.017, 3.168, 0.136, bronze, 8);
    pole(x, 271, 2.957, 3.032, 0.111, new M(0xffd293, 1.43), 8);
  }
  gate();
  dining();
  clock();
  masseyDeck();
  quadGarden();
}
