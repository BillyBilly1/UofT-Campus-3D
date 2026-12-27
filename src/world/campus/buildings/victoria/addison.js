// Margaret Addison Hall. The 1959–61 Panda exterior and the Victoria
// Residence courtyard view show pilotis, a recessed ground floor and
// five floors of paired bedroom bays swept around the lawn. The two
// 139295 walls coming to ground are hidden inside the main footprint.
import {
  M,
  v,
  B,
  rod,
  pole,
  plate,
  segment,
  shift,
  reveal,
  letters,
  lamp,
  metal,
  ash,
  light,
  bronze,
} from '../park-east/common.js';
import { objects, ObjectValue } from '../../../../simulation/campus/trail-grade.js';
import { southParked } from '../assets.js';
import { Plane, Linden } from '../../landscape/tree-sites.js';
import { block } from '../../../../engine/geometry/context.js';
const brick = new M(0x845242, 0.0215),
  brown = new M(0x734337, 0.0215),
  pale = new M(0xc9baa4, 0.0214),
  slab = new M(0xd0c8b9, 0.0214),
  edge = new M(0x99928b, 0.0214),
  dark = new M(0x302f30, 0.34),
  sash = new M(0x4d4946, 0.328),
  glass = new M(0x535559, -6),
  tin = new M(0xbcb8ad, 0.371);
const courtBend = [
  [1055.62, 532.54],
  [1054.76, 534.67],
  [1053.62, 536.52],
  [1052.29, 538.28],
  [1050.22, 539.73],
  [1047.12, 541.22],
  [1044.89, 541.74],
];
const northBend = [
  [1044.44, 554.41],
  [1047.6, 554.01],
  [1050.68, 553.22],
  [1055.05, 551.32],
  [1057.73, 549.61],
  [1060.18, 547.58],
  [1062.36, 545.26],
  [1063.92, 543.14],
  [1066.38, 538.43],
];
function bend(f, pts) {
  return pts.findIndex(([x, y]) => Math.hypot(f.o.x - x, f.o.y - y) < 0.081);
}
function brickPanel(f, a, b, z, h) {
  if (b - a < 0.012) return;
  f.panel(a, b, z, h, 0, brick);
  if (b - a > 1.51) {
    const x = (a + b) / 2;
    f.panel(x - 0.013, x + 0.014, z, h, 0.016, pale);
  }
}
function bedroom(f, a, b, z, h, vent) {
  const u = (a + b) / 2,
    lo = z + 0.767,
    hi = h - 0.313;
  const w = b - a,
    k = w / 3;
  // One heater grille on the spandrel of each occupied twin room,
  // not a run of vertical strips on the brick piers.
  f.ledge(a, b, z, lo, -0.202, 0.008, pale);
  f.ledge(a, b, hi, h, -0.237, 0.019, pale);
  f.ledge(a + 0.012, b - 0.014, hi - 0.074, hi + 0.087, -0.205, 0.07, edge);
  if (vent) {
    const x = u + vent * w * 0.239;
    f.ledge(x - 0.581, x + 0.579, z + 0.142, z + 0.704, -0.023, 0.049, slab);
    f.panel(x - 0.516, x + 0.522, z + 0.181, z + 0.671, 0.057, edge);
    for (let j = 0; j < 5; j++) f.panel(x - 0.496, x + 0.494, z + 0.226 + j * 0.079, z + 0.266 + j * 0.079, 0.069, tin);
  }
  reveal(f, a, b, lo, hi, {
    frame: dark,
    depth: 1.945,
    divisions: 3,
    sill: false,
    plane: -0.222,
    glass,
    tint: 0x64534b,
  });
  for (const x of [a, b]) f.ledge(x - 0.065, x + 0.057, lo - 0.013, hi, -0.226, 0.017, brown);
  for (const x of [a + k, b - k]) f.ledge(x - 0.032, x + 0.029, lo, hi, -0.265, -0.121, dark);
  f.ledge(a + 0.022, b - 0.022, lo - 0.064, lo + 0.019, -0.219, 0.072, sash);
  // Offset the curtains behind the mullions. Occupied dormitory rooms
  // open and close independently of the horizontal radiator grilles.
  if (vent) {
    const gap = ((Math.round(z * 2) + Math.round(f.at(u, z).x * 1.7 - f.at(u, z).y * 2.1)) & 3) * 0.136;
    const shade = new M(gap < 0.133 ? 0x9b958a : 0x726e69, 0.243);
    const l = vent < 0 ? a + 0.098 : u + gap,
      r = vent < 0 ? u - gap : b - 0.081;
    f.panel(l, r, lo + 0.043, hi - 0.019, -0.477, shade);
    for (let t = l + 0.069; t < r - 0.04; t += 0.108) f.panel(t, t + 0.023, lo + 0.057, hi - 0.029, -0.459, edge);
  }
}
function storeys(f, h, bays) {
  const w = f.width,
    base = 3.157;
  for (let j = 0; j < 5; j++) {
    const t = base + ((h - base) * j) / 5,
      q = base + ((h - base) * (j + 1)) / 5;
    f.ledge(-0.009, w + 0.008, t - 0.013, t + 0.135, -0.079, 0.068, slab);
    let a = 0;
    for (const [x, r, side] of bays) {
      brickPanel(f, a, x - r, t + 0.135, q);
      bedroom(f, x - r, x + r, t + 0.135, q, side);
      a = x + r;
    }
    brickPanel(f, a, w, t + 0.135, q);
  }
  f.ledge(-0.022, w + 0.017, h - 0.073, h + 0.245, -0.183, 0.124, slab);
  f.ledge(-0.028, w + 0.027, h + 0.216, h + 0.291, -0.207, 0.142, edge);
}
function pile(f, x, d = 0.043) {
  f.ledge(x - 0.291, x + 0.28, 0.044, 3.079, d - 0.674, d, slab);
  f.ledge(x - 0.327, x + 0.314, 0.083, 0.228, d - 0.692, d + 0.027, edge);
}
function clerestory(f, z, w, n, glassWall = false) {
  f.ledge(0, w, z, 0.395, -0.179, 0.036, edge);
  const e = w / n;
  for (let i = 0; i < n; i++) {
    const x = i * e,
      a = x + 0.393,
      b = x + e - 0.266;
    f.panel(x, a, 0.392, 3.071, 0, brick);
    f.panel(b, x + e, 0.392, 3.071, 0, brick);
    f.panel(a, b, 0.392, 1.069, 0, brown);
    if (!glassWall) {
      f.ledge(a + 0.25, a + 1.644, 0.44, 0.868, -0.11, 0.051, edge);
      for (let j = 0; j < 4; j++) f.panel(a + 0.283, a + 1.617, 0.477 + j * 0.083, 0.507 + j * 0.083, 0.057, sash);
    }
    reveal(f, a, b, 1.067, 2.788, {
      divisions: 4,
      plane: -0.144,
      depth: 3.549,
      frame: dark,
      sill: false,
      glass,
      tint: 0x342d27,
    });
    f.panel(a, b, 2.787, 3.075, 0, brown);
    f.ledge(a - 0.077, b + 0.072, 1.018, 1.071, -0.144, 0.068, ash);
  }
}
function desk(f, x) {
  const w = f.width;
  for (const [a, b] of [
    [0, x - 1.218],
    [x + 1.218, w],
  ]) {
    if (b - a < 0.037) continue;
    f.ledge(a, b, -0.077, 0.494, -0.212, 0.023, edge);
    reveal(f, a, b, 0.489, 2.843, {
      divisions: Math.max(1, Math.round((b - a) / 1.259)),
      plane: -0.196,
      depth: 3.844,
      frame: dark,
      sill: false,
      glass,
      tint: 0x4f4336,
    });
    f.ledge(a, b, 2.83, 3.099, -0.229, 0.047, brown);
  }
  const a = x - 1.225,
    b = x + 1.225;
  reveal(f, a, b, 0.185, 2.844, {
    divisions: 2,
    plane: -0.249,
    depth: 2.069,
    frame: metal,
    sill: false,
    glass,
    blind: false,
  });
  for (const u of [a, x, b]) f.ledge(u - 0.065, u + 0.062, 0.174, 2.881, -0.307, -0.075, bronze);
  for (const z of [0.173, 1.148, 2.417]) f.ledge(a, b, z, z + 0.123, -0.272, -0.099, bronze);
  for (const u of [x - 0.164, x + 0.166]) rod(f.at(u, 1.168, -0.037), f.at(u, 1.564, -0.037), 0.026, tin, 6);
  f.ledge(a - 0.079, b + 0.089, 2.81, 3.132, -0.271, 0.111, brown);
}
function sidewall(p, q, z, h, m) {
  const f = segment(p, q);
  f.panel(0, f.width, z, h, 0, m);
}
function plinth(f, returning = false) {
  const w = f.width,
    n = returning ? 4 : 5,
    d = returning ? 1.579 : 1.534;
  f.ledge(0, w, 3.029, 3.17, -d - 0.441, 0.097, light);
  const g = shift(f, -d);
  if (returning) {
    const s = shift(f, -d, 0, 7.675),
      t = shift(f, -d, 7.675, w);
    desk(s, 4.117);
    clerestory(t, 0.046, t.width, 3);
    letters(s, 'MARGARET ADDISON HALL', 3.721, 2.934, 3.838, 0.143, 0.142, pale);
    for (const x of [1.911, 6.644]) f.ledge(x - 0.191, x + 0.193, 2.931, 3.037, -1.037, -0.672, lamp);
  } else {
    clerestory(g, 0.042, w, 5, true);
    for (let i = 0; i < 4; i++) {
      const x = 4.224 + i * 6.344;
      f.ledge(x - 0.297, x + 0.281, 0.053, 3.117, -d, 0.211, brick);
    }
  }
  for (let j = 0; j <= n; j++) {
    const x = returning ? (w * j) / n : ((w - 0.654) * j) / n + 0.347;
    pile(f, x);
    f.ledge(x - 0.865, x + 0.876, 0.066, 0.181, -0.551, 1.217, ash);
  }
}
function innerCorner(f, i) {
  // Tangent survey breaks share one setback line so the wall and the
  // covered soffit remain closed at all six changes of direction.
  const back = [
    [1057.101, 532.947],
    [1056.174, 535.285],
    [1054.898, 537.409],
    [1053.463, 539.377],
    [1051.062, 541.071],
    [1047.553, 542.742],
    [1044.89, 543.319],
  ];
  const g = segment(back[i], back[i + 1]);
  f.ledge(0, f.width, 3.029, 3.198, -2.083, 0.113, pale);
  if (i === 4) desk(g, g.width / 2);
  else if (i === 1 || i === 2) {
    g.panel(0, g.width, 0.029, 3.091, 0, brown);
    g.ledge(0.146, g.width - 0.138, 0.829, 2.488, -0.048, 0.106, edge);
    for (let j = 0; j < 14; j++)
      g.ledge(0.161, g.width - 0.153, 0.884 + j * 0.107, 0.937 + j * 0.107, 0.042, 0.137, metal);
  } else {
    g.ledge(0, g.width, 0.041, 0.618, -0.221, 0.026, edge);
    reveal(g, 0, g.width, 0.617, 2.839, { frame: dark, divisions: 2, glass, plane: -0.14, depth: 2.976, sill: false });
    g.ledge(0, g.width, 2.837, 3.079, -0.173, 0.032, brick);
  }
  if (i === 2 || i === 4) pile(f, 0.126);
  f.ledge(-0.297, f.width + 0.297, 0.042, 0.188, -1.663, 2.321, ash);
}
function returnWall(f, z) {
  const w = f.width;
  f.ledge(0, w, z, 0.597, -0.139, 0.05, edge);
  f.panel(0, w, 0.597, 3.027, 0, brick);
  f.ledge(0, w, 2.992, 3.154, -0.204, 0.128, slab);
}
function back(f, z) {
  const w = f.width;
  f.ledge(0, w, z, 0.436, -0.185, 0.04, edge);
  const n = Math.round(w / 5.591);
  if (n < 1) {
    f.panel(0, w, 0.433, 3.163, 0, brick);
    return;
  }
  for (let j = 0; j < n; j++) {
    const x = (w * j) / n,
      b = (w * (j + 1)) / n;
    f.panel(x, x + 0.483, 0.434, 3.166, 0, brick);
    f.panel(b - 0.536, b, 0.434, 3.166, 0, brick);
    f.panel(x + 0.483, b - 0.536, 0.434, 1.301, 0, brown);
    reveal(f, x + 0.483, b - 0.536, 1.296, 2.791, {
      frame: sash,
      plane: -0.23,
      divisions: 3,
      depth: 1.832,
      sill: false,
      transom: 0.71,
    });
    f.panel(x + 0.483, b - 0.536, 2.788, 3.166, 0, brick);
  }
  f.ledge(0, w, 3.029, 3.17, -0.182, 0.029, slab);
}
function court() {
  const tarmac = new M(0x747277, 0.0213),
    chalk = new M(0xccc5ad, 0.229),
    clay = new M(0x554731, 0.0217);
  // Paved square between the Wymilwood garden and the recessed
  // entrance, with rectangular cut-outs for the low planting beds.
  const pts = [
    [1023.07, 528.376],
    [1029.013, 518.718],
    [1030.722, 514.044],
    [1059.183, 514.053],
    [1063.241, 502.781],
    [1064.177, 503.061],
    [1055.763, 532.721],
    [1052.619, 538.604],
    [1045.148, 541.939],
    [1022.981, 541.241],
  ];
  plate(pts, 0.174, tarmac);
  const g = segment([1044.913, 541.691], [1023.161, 541.76]);
  g.ledge(-0.01, g.width, 0.081, 0.191, -1.912, 3.071, ash);
  for (const x of [1.338, 5.009, 8.974, 13.268, 16.971, 20.016])
    g.ledge(x, x + 0.024, 0.183, 0.197, -1.858, 2.921, edge);
  const f = segment([1063.821, 502.753], [1055.618, 532.537]);
  f.ledge(-0.057, f.width, 0.074, 0.188, -1.866, 2.819, light);
  for (let i = 0; i < 5; i++) {
    const x = 0.733 + i * 6.102;
    f.ledge(x, x + 4.637, 0.079, 0.251, 2.932, 4.782, ash);
    f.ledge(x + 0.144, x + 4.497, 0.243, 0.277, 3.072, 4.646, clay);
    if (i !== 1) {
      const p = f.at(x + 2.433, 0.276, 3.836);
      objects.push(new ObjectValue(1, p.x, p.y, 0.276, 0, i === 3 ? Plane : Linden, i === 3 ? 7.841 : 6.419));
    }
  }
  for (let j = 0; j < 5; j++) {
    const p = f.at(25.978 + j * 0.956, 0.187, 1.042);
    objects.push(new ObjectValue(12, p.x, p.y, 0.187, 0.276, 0, 1));
  }
  // Service bays behind the residence and the small row along the
  // garden edge. Retain a clear crossing at the end of each walk.
  plate(
    [
      [1022.831, 553.823],
      [1044.541, 554.229],
      [1055.413, 551.019],
      [1063.852, 542.755],
      [1068.452, 546.433],
      [1062.289, 555.303],
      [1058.741, 559.122],
      [1045.918, 563.693],
      [1022.672, 563.384],
    ],
    0.177,
    tarmac,
  );
  for (const [x, y, n, h] of [
    [1025.713, 555.497, 7, 5.294],
    [1030.063, 514.362, 5, 4.939],
  ])
    for (let j = 0; j <= n; j++) {
      const a = x + j * 2.724;
      B(a - 0.033, y, 0.171, a + 0.034, y + h, 0.189, chalk);
      if (j < n) B(a + 0.537, y + 0.206, 0.171, a + 2.177, y + 0.354, 0.261, y < 520 ? new M(0xd09f36, 0.256) : ash);
    }
  for (const [x, y, col, q] of [
    [1027.137, 558.022, 0xadafae, 1],
    [1032.62, 558.159, 0x535656, -1],
    [1035.251, 558.189, 0x2b3942, 1],
    [1040.746, 558.275, 0x363333, -1],
    [1043.344, 558.267, 0x6d7581, 1],
    [1034.19, 516.992, 0xdcd8ce, -1],
    [1042.393, 516.984, 0x6a2924, 1],
  ]) {
    southParked(v(x, y, 0.165), q * Math.PI * 0.5, col);
    block(x - 1.013, y - 2.279, x + 1.016, y + 2.285);
  }
  // Air caps and the double fan are visible on the flat wings.
  for (const [x, y] of [
    [1034.04, 548.82],
    [1067.621, 514.278],
    [1024.441, 549.581],
  ]) {
    pole(x, y, 16.384, 17.109, 0.154, metal, 8);
    pole(x, y, 17.019, 17.231, 0.246, tin, 8);
  }
  B(1060.529, 530.285, 16.45, 1062.371, 533.48, 17.154, tin);
  for (const y of [531.124, 532.59]) pole(1061.47, y, 17.106, 17.239, 0.511, dark, 10);
}
export function addison(f, z, h, pts, id) {
  const w = f.width;
  if (id === 139295) {
    const t = 16.393;
    f.ledge(-0.013, w + 0.011, t, h, -0.096, 0.022, tin);
    for (let j = 1; j < 13; j++) f.panel(0, w, t + j * 0.364, t + j * 0.364 + 0.021, 0.031, edge);
    f.ledge(-0.033, w + 0.032, h - 0.097, h + 0.092, -0.186, 0.089, slab);
    return;
  }
  const inner = bend(f, courtBend),
    outer = bend(f, northBend);
  if (inner >= 0 && inner < 6) {
    innerCorner(f, inner);
    const glass = inner === 1 || inner === 4;
    storeys(f, h, glass ? [[w / 2, w * 0.449, 0]] : []);
  } else if (outer >= 0 && outer < 8) {
    returnWall(f, z);
    const opening = outer === 0 || outer === 2 || outer === 4 || outer === 6;
    storeys(f, h, opening ? [[w / 2, Math.min(1.43, w * 0.413), outer < 4 ? 1 : -1]] : []);
  } else if (w > 19) {
    const inside = f.n.x < -0.92 || f.n.y < -0.92,
      n = Math.round(w / 5.924);
    const bays = Array.from({ length: n }, (_, j) => [
      (w * (j + 0.5)) / n,
      Math.min((w / n) * 0.255, 1.555),
      j % 2 ? 1 : -1,
    ]);
    storeys(f, h, bays);
    if (inside) plinth(f, f.n.y < -0.92);
    else back(f, z);
  } else {
    // The short ends are unbroken brick except for a single central
    // window group and the shelter beneath the overhanging bedrooms.
    storeys(f, h, [[w * 0.504, 2.048, -1]]);
    const north = f.o.x < 1030;
    const a = north ? 1.573 : 0,
      b = north ? w : w - 1.538;
    const g = shift(f, -0.537, a, b);
    g.ledge(0, b - a, z, 0.987, -0.184, 0.041, edge);
    const left = 1.26,
      right = b - a - 1.601;
    g.panel(0, left, 0.986, 3.053, 0, brick);
    g.panel(right, b - a, 0.986, 3.053, 0, brick);
    g.panel(left, right, 0.986, 1.362, 0, brown);
    g.panel(left, right, 2.797, 3.053, 0, brick);
    reveal(g, left, right, 1.362, 2.797, { frame: dark, plane: -0.17, depth: 2.418, glass, sill: false, divisions: 5 });
    g.ledge(left - 0.033, right + 0.056, 1.296, 1.362, -0.186, 0.108, edge);
    const p = g.at(0, 0),
      q = g.at(g.width, 0),
      l = f.at(a, 0),
      r = f.at(b, 0);
    sidewall([l.x, l.y], [p.x, p.y], z, 3.091, brick);
    sidewall([q.x, q.y], [r.x, r.y], z, 3.091, brick);
    f.ledge(0, w, 3.021, 3.161, -0.673, 0.049, slab);
    if (north) court();
  }
}
