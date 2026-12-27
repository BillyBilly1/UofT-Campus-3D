// Regis, the Christie house (139174). The city envelope includes the
// carriageway and the single-storey conservatory at full attic height.
// Separate the two lower roofs and open the actual north/south drive.
import {
  B,
  M,
  v,
  tri,
  quad,
  rod,
  segment,
  pole,
  plate,
  place,
  reveal,
  light,
  ash,
  bronze,
  metal,
  lamp,
  letters,
} from './common.js';
import { hip, chimney } from './heritage.js';
import { arc, archHead } from '../victoria/stone.js';
import { landing } from '../victoria/landings.js';
import { Dice } from '../design.js';
import { objects, ObjectValue } from '../../../../simulation/campus/trail-grade.js';
const brick = new M(0x933f33, 0.0215),
  red = new M(0x7e3830, 0.0215),
  york = new M(0xb4a28d, 0.0216),
  limestone = new M(0xc2b4a1, 0.0216),
  grey = new M(0x908778, 0.0216),
  deep = new M(0x594e4a, 0.207),
  cream = new M(0xd5c8b3, 0.214),
  slate = new M(0x817d77, 0.243),
  glass = new M(0x536065, -6),
  putty = new M(0xa59379, 0.317),
  oak = new M(0x61402b, 0.201),
  lead = new M(0x302f2d, 0.316);
function courses(f, a, b, z, h, d = 0.032) {
  const rand = new Dice(Math.round(7583 * f.o.x + a * 816));
  const n = Math.ceil((h - z) / 0.225);
  f.panel(a, b, z, h, -0.018, grey);
  for (let i = 0; i < n; i++) {
    const low = z + ((h - z) * i) / n,
      high = z + ((h - z) * (i + 1)) / n;
    let x = a;
    while (x < b - 0.023) {
      const end = Math.min(b, x + rand.sample(0.271, 0.723));
      const depth = d + rand.sample(-0.013, 0.029);
      const m = rand.pick([york, limestone, ash, grey]);
      const l = f.at(x + 0.004, low + 0.006, depth),
        r = f.at(end - 0.005, low + 0.006, depth + 0.006);
      const u = f.at(x + 0.004, high - 0.006, depth + 0.004),
        t = f.at(end - 0.005, high - 0.006, depth);
      quad(r, l, u, t, m);
      if (end - x > 0.453) quad(t, u, f.at(x + 0.002, high, -0.023), f.at(end - 0.006, high, -0.023), limestone);
      x = end;
    }
  }
}
function basement(f, w, z, h, xs) {
  let a = 0;
  for (const [x, r] of xs) {
    courses(f, a, x - r, z, h);
    const hi = h - 0.281;
    f.ledge(x - r - 0.048, x + r + 0.052, 0.074, 0.146, -0.124, 0.061, grey);
    f.ledge(x - r - 0.048, x + r + 0.052, hi, h, -0.112, 0.093, limestone);
    reveal(f, x - r, x + r, 0.143, hi, {
      glass,
      frame: bronze,
      plane: -0.214,
      depth: 0.874,
      blind: false,
      sill: false,
    });
    const count = Math.ceil((r * 2) / 0.152);
    for (let j = 0; j <= count; j++) {
      const t = x - r + (j * r * 2) / count;
      f.ledge(t - 0.018, t + 0.018, 0.14, hi, -0.03, 0.019, lead);
    }
    f.ledge(x - r, x + r, h * 0.634, h * 0.634 + 0.031, -0.024, 0.038, lead);
    a = x + r;
  }
  courses(f, a, w, z, h);
  f.ledge(0, w, h - 0.093, h + 0.029, -0.116, 0.125, york);
}
function sash(f, x, r, lo, hi, n, principal = false, quoin = false) {
  const a = x - r,
    b = x + r,
    p = (2 * r) / n,
    m = principal ? putty : lead;
  reveal(f, a, b, lo, hi, {
    glass,
    frame: m,
    plane: -0.182,
    depth: 1.241,
    divisions: n,
    sill: false,
    transom: principal ? 0.683 : 0.531,
  });
  for (let j = 0; j <= n; j++) {
    const u = a + p * j,
      k = principal ? 0.073 : 0.047;
    f.ledge(u - k, u + k, lo - 0.102, hi + 0.091, -0.195, 0.052, j === n || j === 0 ? york : principal ? limestone : m);
    if (j !== n) {
      if (principal) {
        const t = lo + (hi - lo) * 0.683;
        for (let i = 1; i < 5; i++) f.panel(u + (p * i) / 5 - 0.012, u + (p * i) / 5 + 0.013, t, hi, -0.096, lead);
        for (let i = 1; i < 5; i++)
          f.panel(u, u + p, t + ((hi - t) * i) / 5 - 0.009, t + ((hi - t) * i) / 5 + 0.011, -0.092, lead);
      } else {
        f.panel(u + p * 0.5 - 0.014, u + p * 0.5 + 0.015, lo, hi, -0.121, lead);
        for (const k of [0.276, 0.748])
          f.panel(u, u + p, lo + (hi - lo) * k - 0.017, lo + (hi - lo) * k + 0.018, -0.123, lead);
      }
    }
  }
  for (const u of [a - 0.042, b + 0.041]) {
    const k = principal ? 0.121 : 0.073;
    f.ledge(u - k, u + k, lo - 0.074, hi + 0.046, -0.094, 0.097, limestone);
    if (quoin)
      for (let j = 0; j < 3; j++) {
        const t = lo + 0.077 + j * (hi - lo) * 0.354;
        f.ledge(u - k - 0.104, u + k + 0.089, t, t + 0.146, -0.072, 0.119, york);
      }
  }
  f.ledge(a - 0.187, b + 0.188, lo - 0.142, lo + 0.011, -0.212, 0.161, limestone);
  f.ledge(a - 0.177, b + 0.179, hi - 0.029, hi + 0.14, -0.122, 0.073, york);
  if (principal) {
    f.ledge(a - 0.216, b + 0.218, hi + 0.117, hi + 0.199, -0.071, 0.155, limestone);
    const t = lo + (hi - lo) * 0.683;
    f.ledge(a - 0.092, b + 0.091, t - 0.063, t + 0.064, -0.209, 0.056, limestone);
  }
}
function lights(f, z, h, lo, hi, xs, principal = false, quoin = false) {
  let a = 0;
  for (const [x, r, n = 1] of xs) {
    f.panel(a, x - r, z, h, 0, brick);
    f.panel(x - r, x + r, z, lo, 0, brick);
    f.panel(x - r, x + r, hi, h, 0, brick);
    sash(f, x, r, lo, hi, n, principal, quoin);
    a = x + r;
  }
  f.panel(a, f.width, z, h, 0, brick);
}
function cornice(f, pattern = false) {
  const w = f.width;
  if (pattern) {
    const n = Math.ceil(w / 0.631);
    for (let i = 0; i < n; i++) {
      const x = (w * (i + 0.5)) / n;
      const p = f.at(x - 0.303, 8.115, 0.031),
        q = f.at(x + 0.303, 8.115, 0.032);
      for (const z of [7.866, 8.364]) {
        rod(p, f.at(x, z, 0.042), 0.032, red, 4);
        rod(q, f.at(x, z, 0.039), 0.033, red, 4);
      }
      f.ledge(x - 0.107, x + 0.107, 8.044, 8.19, 0.008, 0.067, york);
    }
    f.ledge(0, w, 7.784, 7.873, -0.041, 0.087, grey);
  }
  for (const [z, h, d, m] of [
    [8.362, 8.484, 0.069, york],
    [8.517, 8.623, 0.149, limestone],
    [8.696, 8.867, 0.291, limestone],
    [8.855, 8.976, 0.336, cream],
    [8.973, 9.039, 0.359, lead],
  ])
    f.ledge(-0.018, w + 0.018, z, h, -0.081, d, m);
  const n = Math.floor(w / 0.412);
  for (let j = 0; j < n; j++) f.ledge(0.068 + j * 0.412, 0.189 + j * 0.412, 8.601, 8.727, -0.032, 0.256, york);
}
function pediment(f, z, h, depth) {
  const w = f.width,
    x = w * 0.5;
  f.wedge(0, w, z, h, 0.018, brick);
  for (const u of [0, w]) {
    const p = f.at(u, z, 0.122),
      q = f.at(x, h, 0.119),
      a = f.at(u, z, -depth),
      b = f.at(x, h, -depth);
    const roof = u > 0 ? [p, q, b, a] : [q, p, a, b];
    quad(...roof, slate);
    quad(
      ...roof
        .slice()
        .reverse()
        .map((p) => p.add(v(0, 0, -0.07))),
      grey,
    );
    rod(p, q, 0.119, york, 6);
    f.ledge(u - 0.083, u + 0.148, z - 0.939, z + 0.193, -0.24, 0.151, brick);
    f.ledge(u - 0.151, u + 0.211, z + 0.077, z + 0.192, -0.364, 0.209, york);
  }
  f.ledge(x - 0.157, x + 0.148, h - 0.217, h + 0.141, -0.19, 0.175, brick);
  f.ledge(x - 0.232, x + 0.224, h + 0.133, h + 0.233, -0.291, 0.227, limestone);
}
// Two depths of moulding and a round eyebrow above a square sash.
function eyebrow(f, x) {
  const r = 0.717,
    z = 9.007,
    t = 10.938;
  const a = x - r,
    b = x + r;
  f.ledge(a, b, z, z + 0.133, -1.517, 0.024, slate);
  reveal(f, x - 0.562, x + 0.562, z + 0.14, t, {
    glass,
    frame: lead,
    transom: 0.5,
    plane: -0.212,
    depth: 1.114,
    sill: false,
  });
  for (const u of [a, b]) {
    f.ledge(u - 0.086, u + 0.089, z, t, -0.249, 0.089, lead);
    const p = [f.at(u, z), f.at(u, t), f.at(u, t, -3.259), f.at(u, z, -3.259)];
    quad(...(u === a ? p : p.slice().reverse()), slate);
    for (let j = 1; j <= 8; j++) rod(f.at(u, z + j * 0.21, 0.023), f.at(u, z + j * 0.21, -3.242), 0.016, grey, 4);
  }
  f.ledge(a - 0.092, b + 0.095, t - 0.053, t + 0.063, -3.133, 0.114, limestone);
  f.ledge(a - 0.064, b + 0.062, t + 0.044, t + 0.105, -2.731, 0.167, york);
  place(f.at(x, 0), f.u.scale(-1), () => {
    const p = (i) => v(r * Math.cos((i * Math.PI) / 14), 0, t + 0.527 * Math.sin((i * Math.PI) / 14));
    for (let j = 0; j < 14; j++) tri(v(0, 0, t), p(j), p(j + 1), limestone);
    arc(0, -0.05, t, r, 0.527, 0.094, 0.107, york, 14);
  });
}
function projection(f, z) {
  const w = f.width,
    x = w * 0.5;
  basement(f, w, z, 1.482, [[x, 0.393]]);
  f.panel(0, 0.184, 1.47, 4.927, 0, york);
  f.panel(w - 0.184, w, 1.47, 4.927, 0, york);
  f.panel(0.184, w - 0.184, 1.475, 1.721, 0, limestone);
  f.panel(0.184, w - 0.184, 4.541, 4.927, 0, york);
  sash(f, x, x - 0.211, 1.727, 4.527, w > 2 ? 2 : 1, true);
  f.ledge(-0.026, w + 0.028, 4.738, 4.827, -0.046, 0.113, limestone);
  lights(f, 4.923, 8.933, 5.633, 7.476, [[x, x - 0.297, w > 2 ? 2 : 1]], false, true);
  f.ledge(-0.029, w + 0.051, 7.687, 7.834, -0.043, 0.171, lead);
  for (let i = 0; i < Math.floor(w / 0.428); i++) {
    f.ledge(0.079 + i * 0.428, 0.204 + i * 0.428, 7.813, 8.069, -0.016, 0.136, lead);
  }
  f.ledge(0, w, 8.834, 9.007, -0.087, 0.152, york);
}
function oriel(z) {
  const pts = [
    [1076.976, 27.441],
    [1075.58, 28.16],
    [1075.56, 30.38],
    [1076.932, 31.106],
  ];
  for (let i = 0; i < 3; i++) projection(segment(pts[i], pts[i + 1]), z);
  plate(pts, 8.972, slate);
  plate([...pts, [1077.041, 31.123], [1077.032, 27.424]], 9.019, slate);
}
function principal(f, z) {
  const w = f.width;
  const bay = 1.947;
  basement(f, w, z, 1.074, [
    [1.977, 0.443],
    [3.089, 0.718],
    [4.311, 0.408],
  ]);
  lights(f, 1.072, 4.877, 1.638, 4.369, [[3.074, bay, 4]], true, true);
  lights(
    f,
    4.877,
    8.906,
    5.431,
    7.452,
    [
      [0.796, 0.382],
      [2.363, 0.379],
      [3.994, 0.415],
      [5.568, 0.414],
    ],
    false,
    true,
  );
  cornice(f, true);
}
function portal(f, z) {
  const w = f.width,
    x = 0.5 * w;
  f.panel(0, x - 1.359, z, 4.901, 0, red);
  f.panel(x + 1.359, w, z, 4.901, 0, red);
  f.ledge(x - 1.363, x + 1.364, 0.322, 3.311, -0.453, -0.212, oak);
  for (const s of [-1, 1]) {
    const u = x + s * 1.423;
    f.ledge(u - 0.173, u + 0.169, 0.131, 3.482, -0.153, 0.212, york);
    f.ledge(u - 0.217, u + 0.221, 3.383, 3.557, -0.163, 0.251, limestone);
    const door = x + s * 0.652;
    f.ledge(door - 0.451, door + 0.461, 1.526, 3.009, -0.264, -0.168, lead);
    f.panel(door - 0.413, door + 0.413, 1.563, 2.969, -0.151, glass);
    for (let j = 0; j < 3; j++)
      f.ledge(door - 0.479, door + 0.474, 1.816 + j * 0.421, 1.849 + j * 0.421, -0.171, -0.134, bronze);
    rod(f.at(x + 0.114 * s, 1.427, -0.054), f.at(x + 0.114 * s, 1.859, -0.057), 0.029, bronze, 6);
  }
  f.ledge(x - 1.36, x + 1.36, 3.239, 4.998, -0.21, 0.145, red);
  f.ledge(x - 1.657, x + 1.66, 3.479, 3.68, -0.13, 0.314, york);
  f.ledge(x - 0.034, x + 0.037, 0.497, 3.331, -0.217, -0.07, bronze);
  lights(
    f,
    4.894,
    8.933,
    5.48,
    7.449,
    [
      [0.893, 0.379],
      [2.616, 0.377],
      [4.289, 0.404],
      [5.817, 0.426],
    ],
    false,
    true,
  );
  cornice(f, true);
  for (const u of [1.102, 3.914]) eyebrow(f, u);
}
function cartArch(f, north, z) {
  const w = f.width,
    x = north ? 3.013 : 2.791,
    r = 1.864,
    t = 2.821,
    rise = 1.791,
    h = 4.919;
  for (const [a, b] of [
    [0, x - r],
    [x + r, w],
  ]) {
    f.ledge(a, b, z, 1.159, -0.74, 0.091, grey);
    courses(f, a - 0.031, b + 0.028, 0.058, 1.104, 0.104);
    f.ledge(a - 0.064, b + 0.061, 1.064, 1.218, -0.816, 0.146, york);
    f.ledge(a, b, 1.21, h, -0.667, 0.012, brick);
    f.ledge(a - 0.041, b + 0.039, 2.669, 2.827, -0.689, 0.097, limestone);
    const m = (a + b) * 0.5;
    for (const u of [m - 0.233, m + 0.212]) {
      f.ledge(u - 0.116, u + 0.111, 1.206, 4.842, -0.116, 0.161, limestone);
      f.ledge(u - 0.151, u + 0.159, 1.17, 1.384, -0.112, 0.206, grey);
      f.ledge(u - 0.172, u + 0.177, 4.609, 4.833, -0.106, 0.229, limestone);
    }
  }
  place(f.at(x, 0), f.u.scale(-1), () => {
    archHead(0, r, t, rise, h, brick, 0.664, 24);
    arc(0, 0, t, r, rise, 0.164, 0.09, limestone, 24);
    arc(0, 0, t, r + 0.169, rise + 0.168, 0.067, 0.138, york, 24);
    const point = (i) => v(r * Math.cos((i * Math.PI) / 24), 0.666, t + rise * Math.sin((i * Math.PI) / 24));
    for (let i = 0; i < 24; i++) {
      const a = point(i),
        b = point(i + 1);
      quad(a, b, v(b.x, 0.666, h), v(a.x, 0.666, h), red);
    }
  });
  for (const [t, b, d, m] of [
    [4.794, 4.938, 0.127, york],
    [4.931, 5.258, 0.184, limestone],
    [5.257, 5.382, 0.247, grey],
    [5.373, 5.499, 0.292, limestone],
  ])
    f.ledge(-0.061, w + 0.061, t, b, -0.54, d, m);
}
function west(f, z) {
  const w = f.width;
  // The west face of the porte cochere is a carved lintel and paired
  // round stone shafts on the massive plinths of the two side walls.
  for (const s of [1, -1]) {
    const a = s > 0 ? 0.027 : w - 1.21,
      b = a + 1.192;
    f.ledge(a, b, z, 1.151, -0.582, 0.161, grey);
    f.ledge(a, b, 1.115, 4.849, -0.719, -0.239, brick);
    courses(f, a, b, 0.065, 1.162, 0.179);
    f.ledge(a - 0.055, b + 0.061, 1.119, 1.253, -0.713, 0.246, limestone);
    for (const x of [a + 0.259, b - 0.243]) {
      const p = (t) => f.at(x, t, 0.021);
      rod(p(1.157), p(1.436), 0.242, grey, 10);
      rod(p(1.312), p(4.419), 0.215, limestone, 12, 0.189);
      for (const h of [1.432, 4.428, 4.573]) rod(p(h - 0.061), p(h + 0.062), 0.237, york, 12);
      f.ledge(x - 0.268, x + 0.269, 4.613, 4.778, -0.253, 0.254, limestone);
    }
  }
  f.ledge(0, w, 4.731, 4.862, -0.344, 0.148, york);
  f.ledge(0, w, 4.858, 5.261, -0.431, 0.146, limestone);
  f.ledge(-0.037, w + 0.041, 5.254, 5.389, -0.436, 0.222, grey);
  f.ledge(-0.102, w + 0.108, 5.386, 5.503, -0.516, 0.269, limestone);
  for (let i = 0; i < 12; i++) {
    const x = ((i + 0.5) * w) / 12;
    const p = (j, d) => f.at(x + 0.155 * Math.sin((j * Math.PI) / 4), 5.06 + 0.153 * Math.cos((j * Math.PI) / 4), d);
    for (let j = 0; j < 8; j++) tri(p(j, 0.189), p(j + 1, 0.19), f.at(x, 5.064, 0.224), york);
  }
}
function westRange(z) {
  const f = segment([1076.932, 31.106], [1076.88, 37.52]);
  principal(f, z);
  const g = segment([1076.88, 37.52], [1077.64, 44.04]);
  portal(g, z);
  eyebrow(f, 3.79);
  oriel(z);
  const a = segment([1077, 25.25], [1076.976, 27.441]);
  basement(a, a.width, z, 1.069, []);
  a.panel(0, a.width, 1.064, 8.948, 0, brick);
  cornice(a);
  const rear = segment([1077.64, 44.04], [1077.58, 50.05]);
  basement(rear, rear.width, z, 0.982, [[2.998, 0.766]]);
  lights(rear, 0.981, 4.91, 1.67, 4.296, [[3.218, 1.249, 3]], true);
  lights(
    rear,
    4.902,
    8.516,
    5.489,
    7.433,
    [
      [2.098, 0.509],
      [3.439, 0.509],
    ],
    false,
    true,
  );
  lights(rear, 8.515, 10.281, 8.697, 9.939, [[3.056, 1.316, 3]]);
  pediment(rear, 10.279, 12.989, 4.646);
}
function gardenArc(f, x, span, z, h) {
  const r = span * 0.312,
    t = 4.219;
  f.panel(x - span / 2, x - r, z, h, 0, brick);
  f.panel(x + r, x + span / 2, z, h, 0, brick);
  f.panel(x - r, x + r, z, 1.614, 0, brick);
  reveal(f, x - r, x + r, 1.617, t, {
    glass,
    frame: cream,
    divisions: 3,
    plane: -0.177,
    depth: 1.784,
    sill: false,
    blind: false,
  });
  f.ledge(x - r - 0.101, x + r + 0.106, 1.561, 1.661, -0.218, 0.097, limestone);
  for (let j = 1; j < 6; j++) f.panel(x - r, x + r, 1.624 + j * 0.428, 1.654 + j * 0.428, -0.132, cream);
  place(f.at(x, 0), f.u.scale(-1), () => {
    archHead(0, r, t, r, h, brick, 0.174, 16);
    arc(0, -0.012, t, r, r, 0.124, 0.093, limestone, 16);
    arc(0, -0.026, t, r + 0.127, r + 0.125, 0.052, 0.093, grey, 16);
    const point = (j) => v(r * Math.cos((j * Math.PI) / 16), 0.179, t + r * Math.sin((j * Math.PI) / 16));
    for (let j = 0; j < 16; j++) {
      tri(v(0, 0.179, t), point(j), point(j + 1), glass);
      if (j % 4 === 0) rod(v(0, 0.139, t), point(j).sub(v(0, 0.042, 0)), 0.025, cream, 5);
    }
    B(-r, 0.178, t, r, 0.225, t + r, deep);
    B(-r - 0.042, -0.071, t - 0.046, r + 0.042, 0.198, t + 0.062, cream);
    B(-0.081, -0.192, t + r + 0.041, 0.084, 0.133, t + r + 0.316, york);
  });
}
// The south sunroom has three round heads continuing around its east
// corner, two rectangular skylights and a shallow, unbroken gable.
function winterGarden(f, z) {
  const w = f.width,
    front = f.n.y < -0.9;
  basement(f, w, z, 1.536, []);
  for (let i = 0; i < 3; i++) gardenArc(f, (w * (i + 0.5)) / 3, w / 3, 1.536, 6.015);
  f.ledge(0, w, 4.164, 4.254, -0.049, 0.052, lead);
  if (front) {
    pediment(f, 6.011, 7.747, 6.996);
    f.ledge(w * 0.5 - 0.423, w * 0.5 + 0.413, 6.372, 7.061, -0.126, 0.093, limestone);
    f.panel(w * 0.5 - 0.318, w * 0.5 + 0.311, 6.453, 6.989, 0.108, deep);
  } else {
    f.ledge(0, w, 5.831, 6.115, -0.146, 0.173, york);
    f.ledge(0, w, 6.071, 6.142, -0.154, 0.224, lead);
    if (f.n.x < 0) return;
    for (let j = 0; j < 2; j++) {
      const x = 1096.703 + j * 3.273;
      const p = v(x, 21.469, 6.518),
        q = v(x + 2.422, 21.463, 7.538);
      const a = j ? p.add(v(0, 0, 1.27)) : p;
      const b = j ? q.sub(v(0, 0, 0.808)) : q;
      const y = v(0, 4.072);
      quad(a, b, b.add(y), a.add(y), new M(0x525954, 0.262));
      for (let k = 0; k <= 7; k++) {
        const t = a.add(b.sub(a).scale(k / 7));
        rod(t, t.add(y), 0.027, lead, 5);
      }
    }
  }
}
function southRange(f, z) {
  const w = f.width,
    x = w * 0.5;
  if (w < 2) {
    f.panel(0, w, z, 9.032, 0, brick);
    return;
  }
  if (f.o.x > 1106) {
    // The low brick link on the right has a diamond patterned parapet.
    basement(f, w, z, 1.131, []);
    for (let i = 0; i < 2; i++) gardenArc(f, ((i + 0.5) * w) / 2, w / 2, 1.131, 7.777);
    for (let i = 0; i < 7; i++)
      for (let j = 0; j < 3; j++) {
        const p = f.at((w * i) / 7, 6.134 + j * 0.423, 0.039),
          q = f.at((w * (i + 1)) / 7, 6.134 + j * 0.423, 0.041);
        for (const s of [-1, 1]) {
          const a = f.at((w * (i + 0.5)) / 7, 6.134 + j * 0.423 + s * 0.216, 0.056);
          rod(p, a, 0.035, red, 5);
          rod(a, q, 0.032, red, 5);
        }
      }
    f.ledge(0, w, 5.742, 6.006, -0.141, 0.139, limestone);
    f.ledge(0, w, 7.638, 7.787, -0.266, 0.133, grey);
    return;
  }
  const projection = f.o.y < 25;
  const lower = projection
    ? [[x, 1.67, 4]]
    : f.o.x < 1084
      ? [
          [1.537, 0.551],
          [3.477, 0.549],
        ]
      : [
          [1.987, 0.539],
          [3.418, 0.535],
          [4.847, 0.523],
        ];
  basement(f, w, z, 1.279, [[x, 0.646]]);
  lights(f, 1.276, 4.856, 1.508, 4.362, lower, true);
  lights(
    f,
    4.855,
    8.583,
    5.565,
    7.436,
    projection
      ? [
          [1.111, 0.428],
          [x, 0.929, 2],
          [w - 1.128, 0.438],
        ]
      : lower,
    false,
    true,
  );
  if (projection) {
    lights(f, 8.581, 10.661, 8.902, 10.276, [[x, 1.354, 3]]);
    pediment(f, 10.654, 13.128, 4.198);
  } else {
    f.panel(0, w, 8.582, 8.943, 0, brick);
    cornice(f);
    eyebrow(f, f.o.x < 1084 ? 2.147 : 3.116);
  }
}
function rear(f, z) {
  const w = f.width;
  if (w < 2.5) {
    f.panel(0, w, z, 9.076, 0, brick);
    return;
  }
  const n = w < 6 ? 2 : w < 8 ? 3 : 4;
  const lights2 = Array.from({ length: n }, (_, i) => [(w * (i + 0.5)) / n, 0.423]);
  basement(f, w, z, 1.112, lights2);
  lights(f, 1.111, 4.73, 1.676, 4.139, [[w * 0.5, Math.min(1.716, w * 0.291), w > 7 ? 4 : 3]], true);
  lights(f, 4.727, 8.942, 5.47, 7.268, lights2, false, true);
  cornice(f);
}
export function christie(f, z) {
  const { x, y } = f.o,
    w = f.width;
  if (x < 1071.2 || f.at(w, 0).x < 1071.2) {
    if (f.n.x < -0.91) west(f, z);
    else cartArch(f, f.n.y > 0, z);
    return;
  }
  if ((x < 1077.74 && f.n.x < -0.925) || Math.min(x, f.at(w, 0).x) < 1075.79) return;
  if (y < 20.27 || (f.n.x > 0.9 && x < 1103.57 && x > 1103.14)) return winterGarden(f, z);
  if (f.n.x < -0.9 && x > 1095.31 && x < 1095.94) return winterGarden(f, z);
  if (f.n.y < -0.91) return southRange(f, z);
  if (f.n.x > 0.94 && w > 15) {
    f.panel(0, w, z, 8.996, 0, brick);
    return;
  }
  rear(f, z);
}
function drive() {
  const asphalt = new M(0x767373, 0.0213);
  // Curve from Queen's Park Crescent to the coach court, with a
  // narrow concrete curb on both sides. Preserve the service crossing.
  const control = [
    [1063.26, 22.334],
    [1065.74, 22.754],
    [1068.917, 23.892],
    [1071.328, 25.627],
    [1073.089, 28.413],
    [1073.744, 31.243],
    [1073.912, 35.383],
    [1074.071, 37.824],
    [1074.13, 43.786],
    [1074.072, 46.859],
    [1073.362, 49.825],
    [1072.071, 52.473],
    [1070.638, 55.667],
  ];
  const station = (i) => {
    const a = control[Math.max(0, i - 1)],
      b = control[Math.min(i + 1, control.length - 1)],
      p = v(...control[i], 0.196);
    const n = v(b[1] - a[1], a[0] - b[0]).unit();
    return [p.sub(n.scale(i < 2 ? 1.944 : 1.618)), p.add(n.scale(i < 2 ? 1.832 : 1.652))];
  };
  for (let i = 0; i < control.length - 1; i++) {
    const [l, r] = station(i),
      [s, t] = station(i + 1);
    quad(l, r, t, s, asphalt);
    for (const [a, b] of [
      [l, s],
      [r, t],
    ]) {
      if (i === 7 || i === 0) continue;
      const d = b.sub(a);
      place(a, d.unit(), () => {
        B(-0.076, -0.073, -0.083, d.len() + 0.076, 0.067, 0.064, ash);
      });
    }
  }
  for (const p of objects) {
    if (p.tag === 1 && Math.hypot(p.x - 1064.989, p.y - 40.417) < 0.176) {
      p.x = 1065.861;
      p.y = 46.291;
    }
    if (p.tag === 1 && Math.hypot(p.x - 1065.369, p.y - 23.218) < 0.168) {
      p.x = 1065.716;
      p.y = 27.517;
    }
  }
  for (const [x, y, r] of [
    [1069.021, 36.403, 0.827],
    [1069.991, 36.453, 1.018],
    [1070.316, 37.161, 0.938],
    [1069.809, 38.21, 0.717],
    [1069.291, 39.317, 0.681],
    [1069.803, 44.723, 1.1],
    [1068.791, 44.127, 0.971],
  ])
    objects.push(new ObjectValue(6, x, y, 0.097, 0, r, r * 1.979));
  const sign = segment([1107.513, 16.062], [1103.681, 16.013]);
  sign.ledge(0, sign.width, 0.4, 1.453, -0.213, 0.034, new M(0x38434b, 0.221));
  for (const p of [0.206, sign.width - 0.203]) sign.ledge(p - 0.056, p + 0.056, -0.112, 0.584, -0.174, 0.016, metal);
  letters(sign, 'REGIS COLLEGE', 1.915, 0.934, 3.283, 0.286, 0.081, cream);
  letters(sign, '100 WELLESLEY ST W', 1.916, 0.58, 2.918, 0.134, 0.08, cream);
  // Footage 25, 668–686 s shows lawn in front of the windows,
  // then the rounded stone return of the terrace next to the atrium.
  const pt = (i, r, z) => v(1104.12 + r * Math.cos((i * Math.PI) / 12), 20.262 + r * Math.sin((i * Math.PI) / 12), z);
  const rock = new M(0xa79885, 0.0216);
  for (let i = 6; i < 24; i++) {
    for (const [a, b, r, m] of [
      [0.068, 1.581, 2.625, rock],
      [1.566, 1.699, 2.704, grey],
    ]) {
      quad(pt(i, r, a), pt(i + 1, r, a), pt(i + 1, r, b), pt(i, r, b), m);
      if (b > 1.6) tri(pt(i, r, b), pt(i + 1, r, b), v(1104.12, 20.262, b), limestone);
    }
  }
  B(1103.298, 20.246, 0.028, 1107.877, 27.348, 1.483, grey);
  B(1103.265, 20.198, 1.466, 1107.913, 27.397, 1.651, limestone);
  for (let i = 0; i <= 9; i++) {
    const x = 1103.443 + 0.481 * i;
    pole(x, 20.328, 1.569, 2.562, 0.023, cream, 5);
  }
  B(1103.393, 20.299, 2.522, 1107.796, 20.36, 2.592, cream);
}
function lantern() {
  const x = 1089.251,
    y = 37.972;
  pole(x, y, 9.024, 11.941, 2.575, brick, 8);
  pole(x, y, 11.92, 12.136, 2.644, york, 8);
  pole(x, y, 12.134, 12.251, 2.284, lead, 12);
  const pt = (j, r, h) => v(x + r * Math.cos((j * Math.PI) / 8), y + r * Math.sin((j * Math.PI) / 8), h);
  for (let j = 0; j < 16; j++) {
    const u = pt(j, 2.058, 12.211),
      t = pt(j, 0.25, 13.094);
    quad(u, pt(j + 1, 2.058, 12.211), pt(j + 1, 0.25, 13.094), t, new M(0x73736a, 0.351));
    rod(u, t, 0.044, lead, 6);
  }
  pole(x, y, 13.047, 13.414, 0.261, grey, 12);
}
export function christieRoof() {
  westRange(-0.14);
  // Plaster ceiling, recessed coffer and a light above the steps.
  B(1071.096, 37.568, 4.886, 1077.487, 44.018, 5.417, grey);
  B(1071.266, 37.871, 5.412, 1077.348, 43.721, 5.539, slate);
  for (let i = 0; i < 4; i++) {
    const x = 1071.789 + i * 1.592;
    B(x, 37.8, 4.748, x + 0.118, 43.681, 4.895, deep);
  }
  B(1073.845, 40.166, 4.68, 1074.856, 41.224, 4.851, lead);
  B(1073.954, 40.27, 4.664, 1074.744, 41.099, 4.712, lamp);
  landing('christie');
  hip(1081.511, 37.787, 8.533, 24.779, 8.994, 12.058, 3.553, slate);
  hip(1099.837, 39.12, 14.433, 24.456, 8.973, 12.064, 3.51, slate);
  hip(1090.516, 30.233, 26.504, 8.964, 8.997, 11.883, 3.221, slate);
  B(1084.763, 33.129, 8.844, 1093.659, 40.974, 9.061, grey);
  B(1103.473, 27.063, 7.529, 1107.512, 30.544, 7.729, slate);
  const south = segment([1103.376, 26.079], [1095.682, 26.008]);
  south.panel(0, south.width, 4.928, 8.948, 0, brick);
  cornice(south);
  for (const x of [1.375, 5.416]) eyebrow(south, x);
  const east = segment([1106.244, 41.776], [1106.444, 30.371]);
  for (const x of [3.481, 6.621]) eyebrow(east, x);
  // The east gable rises behind the patterned brick screen beside the
  // metal atrium. The iron Juliet rail runs the width of its high sash.
  const screen = segment([1105.298, 32.157], [1105.391, 27.525]);
  lights(screen, 7.684, 10.871, 8.315, 10.391, [[2.366, 1.374, 3]]);
  pediment(screen, 10.853, 12.966, 3.69);
  screen.ledge(0.55, 4.151, 8.111, 8.236, -0.096, 0.51, lead);
  for (let j = 0; j < 24; j++) screen.ledge(0.591 + j * 0.152, 0.612 + j * 0.152, 8.173, 9.25, 0.415, 0.451, lead);
  screen.ledge(0.511, 4.172, 9.18, 9.267, 0.4, 0.478, lead);
  for (const [x, y, count, along] of [
    [1082.55, 26.887, 5, true],
    [1084.257, 47.834, 4, false],
    [1100.437, 47.713, 3, true],
    [1095.523, 30.951, 5, false],
  ])
    chimney(x, y, 9.728, 12.716, brick, count, along, 'octagon');
  lantern();
  drive();
}
