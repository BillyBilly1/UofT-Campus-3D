// The entrance and its two returns follow the Parks Canada views. The small
// Dutch gables rise through the eaves. Keep the north projection asymmetric.
import {
  M,
  Front,
  v,
  quad,
  rod,
  segment,
  shift,
  letters,
  sash,
  reveal,
  light,
  ash,
  metal,
  bronze,
  slate,
  brass,
  lamp,
} from './common.js';
import { hip, chimney, rooms, band, eaves } from './heritage.js';
import { annesleyLanding as steps } from '../../../../simulation/campus/park-steps.js';

const clinker = new M(0x763d34, 0.0215),
  weathered = new M(0x744237, 0.0215),
  roof = new M(0x646166, 0.26);
const oak = new M(0x613923, 0.263),
  paint = new M(0xe4dcca, 0.0212),
  brickEdge = new M(0x93503b, 0.0215);
function curvedGable(f, c, r, z, height) {
  const profile = [
    [0, 1],
    [0.12, 0.987],
    [0.24, 0.938],
    [0.32, 0.873],
    [0.35, 0.749],
    [0.39, 0.693],
    [0.481, 0.6],
    [0.65, 0.525],
    [0.81, 0.51],
    [0.81, 0.35],
    [0.905, 0.327],
    [0.927, 0.165],
    [1, 0.151],
    [1, 0],
  ];
  for (const s of [-1, 1]) {
    const at = (i, d, bottom = false) =>
      f.at(c + profile[i][0] * r * s, bottom ? z - 0.033 : z + height * profile[i][1], d);
    for (let j = 0; j < profile.length - 1; j++) {
      const a = at(j, 0.12),
        b = at(j + 1, 0.12);
      if (s > 0) {
        quad(a, b, at(j + 1, 0.12, true), at(j, 0.12, true), weathered);
        quad(b, a, at(j, -0.38), at(j + 1, -0.38), ash);
      } else {
        quad(b, a, at(j, 0.12, true), at(j + 1, 0.12, true), weathered);
        quad(a, b, at(j + 1, -0.38), at(j, -0.38), ash);
      }
      rod(a, b, 0.103, light, 6);
      rod(at(j, 0.022), at(j + 1, 0.022), 0.195, brickEdge, 6);
    }
  }
  const q = Math.min(0.21, 0.2 * r);
  f.ledge(c - q, c + q, z + 0.196 * height, z + 0.446 * height, 0.1, 0.158, light);
  f.panel(c - q + 0.065, c + q - 0.065, z + 0.196 * height + 0.064, z + 0.446 * height - 0.062, 0.17, metal);
}
function canopy(f, c, z) {
  // Paired oak leaves, sidelights and fanlight behind a segmental metal hood.
  f.panel(c - 2.08, c + 2.08, -0.14, z, 0, ash);
  f.panel(c - 2.08, c + 2.08, z + 3.04, 4.59, 0, clinker);
  reveal(f, c - 2.08, c + 2.08, z, z + 3.04, {
    frame: paint,
    divisions: 4,
    transom: 0.81,
    depth: 1.72,
    plane: -0.2,
    blind: false,
  });
  for (const s of [-1, 1]) {
    const a = c + 0.525 * s;
    f.ledge(a - 0.51, a + 0.51, z, z + 2.42, -0.23, -0.143, oak);
    for (const v of [0.59, 1.68]) {
      f.ledge(a - 0.363, a + 0.363, z + v - 0.385, z + v + 0.385, -0.16, -0.095, bronze);
      f.panel(a - 0.33, a + 0.33, z + v - 0.344, z + v + 0.344, -0.083, v > 1 ? metal : oak);
    }
    for (let j = 0; j < 12; j++) {
      const pt = (i) =>
        f.at(a + 0.307 * Math.cos((i * Math.PI) / 6), z + 1.68 + 0.307 * Math.sin((i * Math.PI) / 6), -0.041);
      rod(pt(j), pt(j + 1), 0.021, oak, 5);
    }
    f.ledge(c + 0.139 * s - 0.033, c + 0.139 * s + 0.033, z + 0.83, z + 1.24, -0.177, 0.032, brass);
    const side = c + 1.671 * s;
    for (const j of [-1, 1]) {
      const x = side + 0.134 * j;
      f.ledge(x - 0.161, x + 0.161, z, z + 0.53, 1.32, 1.73, light);
      rod(f.at(x, z + 0.48, 1.54), f.at(x, 4.16, 1.54), 0.119, bronze, 12);
      f.ledge(x - 0.14, x + 0.14, 3.89, 4.16, 1.39, 1.73, metal);
    }
    f.ledge(side - 0.32, side + 0.32, 0.08, z + 0.042, 0, 1.91, ash);
  }
  f.ledge(c - 1.11, c + 1.11, z + 2.44, z + 3.068, -0.29, 0.026, paint);
  f.panel(c - 1.026, c + 1.026, z + 2.515, z + 2.989, 0.041, bronze);
  letters(f, 'ANNESLEY HALL', c, z + 2.75, 1.78, 0.185, 0.064, brass);
  const pt = (j, d, offset = 0) =>
    f.at(
      c + (2.13 * Math.sin((j / 16 - 0.5) * 1.76)) / 0.771,
      4.116 + offset + 2.46 * (Math.cos((j / 16 - 0.5) * 1.76) - 0.637),
      d,
    );
  for (let i = 0; i < 16; i++) {
    quad(pt(i, 0.017), pt(i, 2.07), pt(i + 1, 2.07), pt(i + 1, 0.017), bronze);
    quad(pt(i, 2.07, -0.16), pt(i, 0.017, -0.16), pt(i + 1, 0.017, -0.16), pt(i + 1, 2.07, -0.16), light);
    quad(pt(i, 2.07), pt(i, 2.07, -0.16), pt(i + 1, 2.07, -0.16), pt(i + 1, 2.07), metal);
    rod(pt(i, 2.08), pt(i + 1, 2.08), 0.063, metal, 5);
  }
  rod(f.at(c, 4.79, 1.17), f.at(c, 4.21, 1.17), 0.023, bronze, 5);
  f.ledge(c - 0.127, c + 0.127, 3.95, 4.26, 1.04, 1.3, lamp);
  for (const h of [3.94, 4.24]) f.ledge(c - 0.17, c + 0.17, h, h + 0.064, 0.99, 1.34, bronze);
}
function attic(f, c, y, w) {
  const g = shift(f, 0.52, c - w * 0.5, c + w * 0.5);
  sash(g, 0, w, y - 0.21, y + 1.89, y + 0.041, y + 1.62, clinker, light, {
    ratio: 0.631,
    frame: paint,
    head: true,
    divisions: 2,
    depth: 1.16,
    blind: false,
  });
  for (const x of [0, w]) g.ledge(x - 0.145, x + 0.145, y - 0.12, y + 1.95, -2.29, 0.056, clinker);
  g.ledge(0, w, y + 1.81, y + 1.94, -3.08, 0.043, slate);
  curvedGable(g, w * 0.5, w * 0.55, y + 1.87, 1.547);
}
// Two unlike projections enclose the entrance court. On the south the
// red parapet is directly above a canted four-light bay. On the north
// a shallow polygonal bow carries both principal floors.
function endBay(f, z, h, south) {
  const w = f.width,
    c = w * 0.5;
  const cap = south ? 4.877 : 8.461;
  const k = south ? 1.473 : 0.793;
  const points = south
    ? [
        [k, 0],
        [k + 0.692, 0.92],
        [w - k - 0.692, 0.92],
        [w - k, 0],
      ]
    : [
        [k, 0],
        [k + 0.912, 0.723],
        [k + 1.783, 0.969],
        [w - k - 1.783, 0.969],
        [w - k - 0.912, 0.723],
        [w - k, 0],
      ];
  for (const a of [0, w - k]) {
    if (south)
      sash(f, a, a + k, z, cap, 1.271, 3.645, clinker, light, {
        ratio: 0.693,
        divisions: 1,
        frame: paint,
        transom: 0.729,
        head: true,
      });
    else f.panel(a, a + k, z, cap, 0, clinker);
  }
  for (let j = 0; j < points.length - 1; j++) {
    const [a, d] = points[j],
      [u, t] = points[j + 1];
    const face = new Front(f.at(a, 0, d), f.at(u, 0, t)),
      l = face.width;
    const bays = south && j === 1 ? 4 : !south && j === 2 ? 3 : 1;
    face.panel(0, l, z, 0.931, 0, ash);
    for (const [s, b, lo, hi] of south
      ? [[0.931, 3.909, 1.077, 3.732]]
      : [
          [0.931, 4.083, 1.119, 3.711],
          [4.083, 7.587, 4.531, 7.391],
        ]) {
      face.panel(0, l, s, lo, 0, clinker);
      face.panel(0, l, hi, b, 0, clinker);
      reveal(face, 0, l, lo, hi, { plane: -0.186, depth: 1.462, divisions: bays, transom: 0.724, frame: paint });
      for (let i = 0; i <= bays; i++) {
        const x = (i * l) / bays;
        face.ledge(x - 0.053, x + 0.056, lo - 0.061, hi, -0.286, 0.068, paint);
      }
      face.ledge(-0.06, l + 0.06, lo - 0.135, lo + 0.015, -0.039, 0.148, light);
      face.ledge(-0.035, l + 0.035, hi - 0.055, hi + 0.142, -0.159, 0.091, paint);
    }
    const base = south ? 3.895 : 7.56;
    face.ledge(-0.007, l + 0.007, base, cap, -0.188, 0.081, south ? brickEdge : clinker);
    for (const t of [base, cap - 0.064])
      face.ledge(-0.074, l + 0.074, t - 0.036, t + 0.096, -0.223, 0.179, south ? bronze : light);
    face.ledge(0, l, cap - 0.152, cap - 0.122, -1.132, 0.015, roof);
  }
  if (south) {
    for (const [a, b, n, r] of [
      [0, w * 0.301, 1, 0.364],
      [w * 0.301, w * 0.699, 2, 0.671],
      [w * 0.699, w, 1, 0.364],
    ])
      sash(f, a, b, cap, 8.541, 5.36, 7.701, clinker, light, {
        ratio: r,
        frame: paint,
        divisions: n,
        head: true,
        transom: 0.603,
      });
  } else f.panel(0, w, cap, 8.541, 0, clinker);
  sash(f, 0, w, 8.541, h, 9.374, 11.217, clinker, light, {
    ratio: 0.513,
    frame: paint,
    divisions: 4,
    transom: 0.676,
    head: true,
  });
  curvedGable(shift(f, 0.047), c, w * 0.493, h - 0.052, 3.744);
  for (const t of [0.386, 0.667, 8.322]) band(f, t, 0.121, t < 1 ? ash : brickEdge, 0.089);
}
function cupola() {
  // At the southeast re-entrant: a red octagon with white oriel and
  // leaded cap, visible in TOBuilt photo 2 and the south aerial.
  const x = 1001.384,
    y = 484.431;
  const p = (i, r, z = 0) =>
    v(x + r * Math.cos(((i + 0.5) * Math.PI) / 4), y + r * Math.sin(((i + 0.5) * Math.PI) / 4), z);
  for (let i = 0; i < 8; i++) {
    const f = new Front(p(i + 1, 2.171), p(i, 2.171)),
      w = f.width;
    if (i >= 3 && i <= 6) {
      for (const [z, h, lo, hi] of [
        [0.026, 4.019, 1.33, 3.591],
        [4.019, 8.437, 4.895, 7.707],
        [8.437, 12.596, 9.144, 11.642],
      ]) {
        if (i === 5 && z > 4 && z < 8) {
          const g = shift(f, 0.493);
          f.panel(0, w, z, lo, 0, clinker);
          f.panel(0, w, hi, h, 0, clinker);
          reveal(g, 0, w, lo, hi, { frame: paint, transom: 0.721, divisions: 1, depth: 1.619 });
          for (const x of [0, w]) f.ledge(x - 0.081, x + 0.081, lo, hi, 0, 0.603, paint);
          for (let j = 0; j < 4; j++)
            f.ledge(0, w, lo - 0.15 - j * 0.136, lo - j * 0.136, -0.041, 0.728 - 0.168 * j, light);
          f.ledge(-0.139, w + 0.123, hi - 0.079, hi + 0.255, -0.036, 0.685, bronze);
        } else
          sash(f, 0, w, z, h, lo, hi, clinker, light, {
            ratio: i === 5 ? 0.776 : 0.573,
            frame: paint,
            transom: 0.681,
            head: true,
            divisions: i === 5 ? 2 : 1,
          });
      }
    } else f.panel(0, w, 0, 12.596, 0, clinker);
    band(f, 12.376, 0.269, brickEdge, 0.123);
    const section = (a, r, b, s, m) => quad(p(i, r, a), p(i + 1, r, a), p(i + 1, s, b), p(i, s, b), m);
    section(12.586, 2.372, 13.329, 1.721, roof);
    section(13.329, 1.721, 15.126, 1.721, clinker);
    section(15.113, 1.918, 15.456, 1.918, metal);
    const center = p(i + 0.5, 1.606, 14.351);
    const ray = p(i + 0.5, 1).sub(v(x, y));
    rod(center, center.add(ray.scale(0.071)), 0.188, light, 12);
    rod(center.add(ray.scale(0.067)), center.add(ray.scale(0.08)), 0.112, bronze, 10);
    section(15.446, 1.996, 16.578, 1.449, roof);
    section(16.578, 1.449, 17.362, 0.622, roof);
    section(17.362, 0.622, 17.593, 0.071, metal);
    rod(p(i, 1.996, 15.437), p(i, 1.449, 16.598), 0.048, bronze, 6);
  }
  rod(v(x, y, 17.37), v(x, y, 18.057), 0.055, bronze, 8);
}

export function annesley(f, z, h, p) {
  const w = f.width,
    west = f.n.x < -0.94,
    entry = west && w > 14;
  if (z > 0 || w < 1.28) return f.panel(0, w, z, h, 0, clinker);
  const c = entry ? (steps.y - f.o.y) / f.u.y : w * 0.5;
  const window = (a, b, z, h, l, t, count = 2, r = 0.53) =>
    sash(f, a, b, z, h, l, t, clinker, light, { ratio: r, frame: paint, divisions: count, head: true, transom: 0.701 });
  if (entry) {
    canopy(f, c, steps.base + steps.rise * steps.count);
    for (const [a, b] of [
      [0, c - 2.08],
      [c + 2.08, w],
    ]) {
      window(a, (a + b) * 0.5, z, 4.59, 1.24, 3.782, 2, 0.63);
      window((a + b) * 0.5, b, z, 4.59, 1.24, 3.782, 2, 0.63);
      f.ledge(a, b, 0.18, 0.76, -0.03, 0.1, ash);
    }
    for (let i = 0; i < 4; i++) window((w * i) / 4, (w * (i + 1)) / 4, 4.59, 8.73, 5.37, 7.75, 2, 0.571);
    const eave = 8.96;
    band(f, 8.73, 0.24, clinker, 0.449);
    for (let i = 0; i < 4; i++) {
      const x = (w * (i + 0.5)) / 4;
      const lo = (w * i) / 4,
        hi = (w * (i + 1)) / 4;
      for (const [a, b] of [
        [lo, x - 1.19],
        [x + 1.19, hi],
      ]) {
        quad(f.at(b, eave, 0.43), f.at(a, eave, 0.43), f.at(a, h, -0.03), f.at(b, h, -0.03), roof);
      }
      f.panel(x - 1.19, x + 1.19, 10.806, h, -0.03, roof);
      attic(f, x, eave, 2.44);
    }
    return;
  } else {
    if (west && w > 7.9) return endBay(f, z, h, f.o.y < 500);
    rooms(
      f,
      z,
      h,
      p,
      clinker,
      [
        [4.59, 1.14, 3.83, 3.54, 0.563, 2, 1],
        [8.79, 5.38, 7.72, 3.65, 0.55, 2, 1],
        [0, 9.27, 11.42, 3.65, 0.495, 2, 1],
      ],
      light,
      paint,
    );
    if (!p.length) band(f, 0.17, 0.63, ash, 0.114);
  }
  for (const z of [4.151, 8.324]) band(f, z, 0.146, brickEdge, 0.102);
  eaves(f, h, clinker, 0.206);
}
export function annesleyRoof() {
  cupola();
  const { x, y, half, depth, count, tread, rise, base, slope } = steps;
  const front = segment([x, y], [x - slope, y + 1]);
  for (let i = 0; i <= count; i++) {
    const d = depth + i * tread,
      t = base + rise * (count - Math.max(0, i - 1));
    front.ledge(-half, half, 0.052, t, i === 0 ? -0.21 : d - tread, d, light);
    for (const s of [-1, 1])
      front.ledge(s * half - 0.17, s * half + 0.17, 0.03, t + 0.298, i === 0 ? 0 : d - tread, d, ash);
  }
  hip(999.03, 503.64, 18.39, 34.59, 12.166, 17.63, 6.19, roof);
  hip(987.66, 519.75, 9.94, 16.6, 12.16, 16.673, 3.99, roof);
  hip(994.01, 490.624, 11.723, 9.77, 12.132, 16.69, 4.51, roof);
  hip(1014.81, 520.067, 16.12, 11.34, 12.16, 16.61, 4.41, roof);
  hip(1007.26, 484.6, 8.08, 12.78, 12.127, 15.56, 3.26, roof);
  for (const [a, b] of [
    [993, 496.1],
    [994, 511.5],
    [988, 520],
    [1006, 488.1],
    [1006, 515],
  ])
    chimney(a, b, 12.15, 18.023, clinker, 4, true, 'low');
}
