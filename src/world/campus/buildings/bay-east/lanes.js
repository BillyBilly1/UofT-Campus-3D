// The east edge of the near-field model. Municipal outlines and exposed
// party walls retain their measured offsets. The four roofs on Irwin and
// the St Joseph turret extend above the eaves, not above a flat tower cap.
import {
  M,
  B,
  v,
  metal,
  bronze,
  pale,
  ash,
  flat,
  letters,
  shop,
  door,
  shift,
  rod,
  segment,
  plate,
  quad,
  tri,
  light,
  reveal,
  sash,
  clear,
  porcelain,
  aluminium,
  smoked,
  graphite,
  storeys,
  windowRun,
  equipment,
} from './frame.js';
import { archBand } from '../park-east/heritage.js';
import { hedge } from '../design.js';
const brick = new M(0x955039, 0.0215),
  clay = new M(0x995438, 0.0215),
  red = new M(0x874230, 0.0215),
  buff = new M(0xb49462, 0.0215),
  iron = new M(0x2f403e, 0.32),
  stone = new M(0xaaa290, 0.0216),
  shingle = new M(0x534e48, 0.19),
  maroon = new M(0x653431, 0.35),
  copper = new M(0x3c605b, 0.27),
  rust = new M(0x9b543f, 0.31);
function back(f, z, h, wall, count, frame = bronze) {
  if (f.width < 2.3 || h - z < 2.18) {
    f.panel(0, f.width, z, h, 0, wall);
    return;
  }
  const n = Math.max(1, Math.round(f.width / 4.1));
  for (let k = 0; k < count; k++)
    for (let i = 0; i < n; i++) {
      const a = z + ((h - z) * k) / count,
        b = z + ((h - z) * (k + 1)) / count;
      sash(f, (f.width * i) / n, (f.width * (i + 1)) / n, a, b, a + 0.762, b - 0.582, wall, stone, {
        ratio: 0.446,
        frame,
        divisions: 2,
        depth: 1.34,
      });
    }
}
function gable(f, x, z, h, r, depth, m) {
  const apex = f.at(x, h, 0.178),
    l = f.at(x - r, z, 0.178),
    u = f.at(x + r, z, 0.178);
  tri(u, l, apex, brick);
  const ridge = f.at(x, h, -depth),
    end = f.at(x, z, -depth);
  for (const p of [l, u]) {
    const q = p.sub(f.n.scale(depth + 0.178));
    quad(p, apex, ridge, q, m);
    quad(q, ridge, apex, p, m);
    rod(p, apex, 0.142, m, 6);
    rod(p.sub(v(0, 0, 0.184)), apex.sub(v(0, 0, 0.184)), 0.059, pale, 5);
    tri(q, end, ridge, brick);
    tri(end, q, ridge, brick);
  }
}
function bow(f, c, r, lo, hi, frame, sill) {
  // A three-light oriel with two canted sides and a separate metal cap.
  const eye = [
    [-r, 0],
    [-r * 0.618, 0.752],
    [r * 0.618, 0.752],
    [r, 0],
  ];
  for (let j = 1; j < 4; j++) {
    const a = f.at(c + eye[j - 1][0], 0, eye[j - 1][1]),
      b = f.at(c + eye[j][0], 0, eye[j][1]),
      side = segment([a.x, a.y], [b.x, b.y]);
    windowRun(side, 0, side.width, lo, hi, clear, frame, 1.277, 0.093, 0.761);
    side.ledge(0, side.width, lo - 0.247, lo, -0.184, 0.096, sill);
    side.ledge(0, side.width, hi, hi + 0.147, -0.155, 0.123, frame);
  }
  f.ledge(c - r, c + r, lo - 0.312, lo - 0.212, -0.042, 0.761, sill);
  f.ledge(c - r, c + r, hi + 0.128, hi + 0.197, -0.098, 0.772, sill);
}
function stair(f, x, width, n, d = 0.334) {
  for (let j = 0; j < n; j++)
    f.ledge(x - width / 2, x + width / 2, 0.095, 0.16 + 0.154 * (n - j), j * d, (j + 1) * d, stone);
  for (const s of [-1, 1]) {
    const t = x + (s * width) / 2;
    rod(f.at(t, 1.145 + n * 0.154, 0.13), f.at(t, 1.256, d * n), 0.031, metal, 5);
    for (const k of [0, n - 1])
      rod(
        f.at(t, 0.178 + (n - k) * 0.154, k * d + 0.145),
        f.at(t, 1.12 + (n - k) * 0.154, k * d + 0.145),
        0.031,
        metal,
        5,
      );
  }
}
function inkerman(f, z, h, pts, id) {
  const w = f.width;
  if (f.n.y < 0.97) {
    back(f, z, h, brick, 3);
    return flat(f, h, light);
  }
  const n = 2;
  for (let j = 0; j < n; j++) {
    const a = (j * w) / n,
      b = ((j + 1) * w) / n,
      c = (a + b) / 2;
    f.panel(c - 1.743, c + 1.743, 3.38, h, 0, brick);
    f.panel(c - 1.743, c + 1.743, z, 3.384, 0, brick);
    const inset = shift(f, 0.271);
    door(inset, c, 0.14, 2.889, 1.263, iron);
    archBand(f, c, 2.53, 1.239, 0.222, 0.303, red);
    for (let k = 0; k < 12; k++) {
      const p = (i) =>
        f.at(c + 1.223 * Math.cos((i * Math.PI) / 12), 2.53 + 1.223 * Math.sin((i * Math.PI) / 12), 0.094);
      tri(f.at(c, 2.528, 0.093), p(k + 1), p(k), smoked);
    }
    for (const s of [-1, 1]) {
      const l = s < 0 ? a : c + 1.741,
        r = s < 0 ? c - 1.741 : b;
      for (let i = 0; i < 3; i++) {
        const t = (i * (h - z)) / 3 + z,
          top = t + (h - z) / 3;
        sash(f, l, r, t, top, t + 0.859, top - 0.486, brick, null, { ratio: 0.335, divisions: 2, frame: iron });
        if (i < 2) bow(f, (l + r) / 2, 1.522, t + 0.852, top - 0.443, iron, brick);
      }
      for (const u of [1.066, 6.61]) f.ledge(l, r, u, u + 0.261, 0, 0.21, light);
      f.ledge(l, r, 0.183, 0.654, 0.91, 1.462, brick);
      f.ledge(l, r, 0.634, 0.726, 0.88, 1.493, light);
      hedge(f.at(l + 0.24, 0.654, 1.16), f.at(r - 0.24, 0.654, 1.16), 0.464, 0.297, 0x4d6141, 8);
    }
  }
  flat(f, h, light, 0.59);
}
function irwinCourt(f, z, h) {
  const w = f.width;
  if (f.n.y > -0.94 || w < 3.2) {
    back(f, z, h, red, 3);
    return flat(f, h, ash);
  }
  const c = w * 0.637,
    x = w * 0.272;
  f.panel(0, c - 0.839, z, 3.27, 0, brick);
  f.panel(c + 0.839, w, z, 3.27, 0, brick);
  f.panel(c - 0.839, c + 0.839, 3.018, 3.271, 0, brick);
  door(f, c, 0.617, 3.031, 0.839, metal);
  stair(f, c, 1.796, 3);
  for (let j = 0; j < 2; j++) {
    const l = 3.268 + ((h - 3.268) * j) / 2,
      t = 3.268 + ((h - 3.268) * (j + 1)) / 2;
    sash(f, 0, w * 0.483, l, t, l + 0.512, t - 0.71, brick, pale, {
      ratio: 0.478,
      frame: light,
      divisions: 1,
      head: true,
    });
    sash(f, w * 0.483, w, l, t, l + 0.542, t - 0.69, brick, light, { ratio: 0.78, frame: light, divisions: 3 });
  }
  bow(f, x, 1.035, 1.171, 2.821, light, brick);
  bow(f, x, 1.112, 3.811, 5.715, light, brick);
  f.ledge(x - 1.147, x + 1.146, 5.89, 6.521, -0.098, 0.849, pale);
  f.ledge(c - 1.627, c + 1.487, 3.077, 3.316, -0.136, 1.882, pale);
  for (const t of [c - 1.376, c + 1.319]) {
    rod(f.at(t, 0.457, 1.59), f.at(t, 3.135, 1.59), 0.116, light, 8);
    f.ledge(t - 0.256, t + 0.256, 0.124, 0.571, 1.31, 1.885, red);
  }
  flat(f, h, light, 0.611);
}
function irwinGables(f, z, h) {
  h = Math.min(h, 8.193);
  const w = f.width;
  if (f.n.y < 0.94 || w < 3.28) {
    back(f, z, h, brick, 3);
    return flat(f, h, iron);
  }
  const x = w * 0.665,
    r = w * 0.305,
    d = w * 0.155;
  f.panel(0, w, z, h, 0, brick);
  f.ledge(x - r, x + r, 0.13, 2.136, -0.157, 0.214, copper);
  for (let i = 1; i < 8; i++) f.panel(x - r, x + r, 0.14 + 0.247 * i, 0.178 + 0.247 * i, 0.227, iron);
  f.ledge(d - 0.676, d + 0.676, 1.874, 4.571, 0, 0.164, bronze);
  archBand(f, d, 4.211, 0.65, 0.153, 0.213, light);
  stair(f, d, 1.353, 11);
  bow(f, x, r, 2.94, 4.741, pale, iron);
  f.ledge(x - r, x + r, 2.123, 2.896, -0.181, 0.76, copper);
  f.ledge(x - r - 0.079, x + r + 0.079, 5.012, 5.259, -0.067, 0.916, iron);
  const g = shift(f, 0.238);
  for (const c of [x - 0.583, x + 0.583, d]) {
    windowRun(g, c - 0.448, c + 0.448, 5.851, 7.436, clear, porcelain, 0.921, 0.103, 0.76);
    archBand(f, c, 7.166, 0.48, 0.106, 0.239, light);
  }
  gable(f, x, 8.167, 11.459, r + 0.183, 4.649, copper);
  windowRun(shift(f, 0.449), x - 0.481, x + 0.481, 8.534, 9.929, clear, light, 0.53, 0.126);
}
function cloverhill(f, z, h, pts, id) {
  const w = f.width;
  if (id === 139394) return equipment(f, Math.max(z, 16.78), h, buff);
  const entry = f.n.y < -0.969 && w > 16;
  if (w < 1.98) {
    f.panel(0, w, z, h, 0, buff);
    return;
  }
  const n = entry ? 7 : Math.round(w / 3.186) || 1;
  const x = w / 2;
  for (let k = 0; k < 5; k++)
    for (let i = 0; i < n; i++) {
      const t = 3.143 + (k * (h - 3.143)) / 5,
        hi = t + (h - 3.143) / 5;
      const a = (w * i) / n,
        b = (w * (i + 1)) / n;
      if (entry && i === 3) {
        windowRun(f, a + 0.727, b - 0.727, t, hi, clear, aluminium, 0.327, 0.181, 0.442);
        f.panel(a, a + 0.728, t, hi, 0, buff);
        f.panel(b - 0.728, b, t, hi, 0, buff);
      } else
        sash(f, a, b, t, hi, t + 0.719, hi - 0.436, buff, null, {
          ratio: i % 3 ? 0.394 : 0.668,
          divisions: i % 3 ? 1 : 2,
          frame: aluminium,
        });
    }
  if (entry) {
    for (const [start, end] of [
      [0, x - 1.57],
      [x + 1.57, w],
    ]) {
      for (let i = 0; i < 3; i++) {
        const a = start + (i * (end - start)) / 3,
          b = a + (end - start) / 3;
        sash(f, a, b, z, 3.146, 0.564, 1.743, stone, null, {
          ratio: i === 1 ? 0.474 : 0.55,
          divisions: 2,
          frame: metal,
        });
        f.ledge(a + 0.326, b - 0.326, 0.427, 0.57, -0.061, 0.217, light);
        for (let j = 0; j < 6; j++)
          f.ledge(
            a + 0.437 + (j * (b - a - 0.874)) / 5,
            a + 0.46 + (j * (b - a - 0.874)) / 5,
            0.554,
            1.746,
            0.071,
            0.106,
            graphite,
          );
      }
    }
    shop(shift(f, -0.349, x - 1.57, x + 1.57), 0.135, 3.142, [1.57], bronze);
    for (const s of [-1, 1]) {
      const c = x + s * 1.862;
      f.ledge(c - 0.391, c + 0.391, 0.101, h, -0.579, 0.362, buff);
      for (let i = 0; i < 32; i++)
        f.ledge(c - 0.429, c + 0.429, 0.785 + i * 0.466, 0.923 + i * 0.466, 0.179, 0.417, buff);
    }
    f.ledge(x - 2.493, x + 2.493, 2.741, 3.158, -0.42, 2.645, maroon);
    letters(f, '26', x, 2.782, 0.611, 0.282, 2.681, porcelain);
  } else
    sash(f, 0, w, z, 3.143, 0.431, 1.769, stone, null, {
      ratio: 0.821,
      frame: bronze,
      divisions: Math.max(2, Math.round(w / 1.377)),
    });
  flat(f, h, stone, 0.292);
}
function rose(f, z, h, pts, id) {
  const w = f.width,
    p = f.at(w / 2, 0);
  if (h - z < 2.287 || w < 0.6) {
    f.panel(0, w, z, h, 0, clay);
    return;
  }
  const entry = f.n.y > 0.75 && p.y > 138 && p.x > 1438.491 && p.x < 1441 && w > 2.15;
  if (entry) {
    door(f, w / 2, 0.162, 3.22, w * 0.491, iron);
    for (const x of [0.068, w - 0.068]) f.ledge(x - 0.123, x + 0.123, 3.19, h + 0.123, -0.21, 1.319, copper);
    f.ledge(0, w, 3.17, 4.737, -0.09, 0.443, copper);
    for (let j = 0; j < 3; j++) {
      const a = 4.735 + (j * (h - 4.735)) / 3,
        b = a + (h - 4.735) / 3;
      windowRun(f, 0, w, a, b, smoked, metal, 1.242, 1.091);
      f.ledge(0, w, a, a + 0.344, -1.214, 1.27, copper);
      f.panel(0, w, a + 0.341, a + 1.22, 1.221, clear);
    }
    return;
  }
  if (p.y > 138 && p.x < 1437) {
    windowRun(f, 0, w, 0.833, 2.96, iceGlass, aluminium, 0.31, 0.1);
    for (let k = 0; k < 8; k++) f.panel(0, w, 0.94 + k * 0.265, 0.967 + k * 0.265, -0.046, aluminium);
    f.panel(0, w, z, 0.84, 0, light);
  } else windowRun(f, 0, w, 0.81, 3.11, clear, bronze, 1.47, 0.24);
  f.panel(0, w, z, 0.821, 0, stone);
  f.ledge(0, w, 2.971, 4.423, -0.421, 0.08, stone);
  const n = Math.max(1, Math.round(w / 3.48));
  for (let k = 0; k < 4; k++)
    for (let i = 0; i < n; i++) {
      const a = 4.406 + (k * (h - 4.406)) / 4,
        b = 4.406 + ((k + 1) * (h - 4.406)) / 4;
      sash(f, (i * w) / n, ((i + 1) * w) / n, a, b, a + 0.363, b - 0.437, clay, null, {
        ratio: 0.742,
        frame: bronze,
        divisions: 2,
      });
    }
  flat(f, h, graphite);
}
const iceGlass = new M(0x83a09f, -6);
function turret(f, z, h) {
  h = Math.min(8.731, h);
  // A projecting round stair bay and the paired pitched roof beyond it.
  const w = f.width,
    p = f.at(w / 2, 0);
  if (f.n.y < -0.9 && p.y < 170 && p.x > 1452 && w > 5.4) {
    f.panel(0, w, z, h, 0, red);
    bow(f, w * 0.366, 1.536, 2.713, 5.023, bronze, clay);
    bow(f, w * 0.366, 1.249, 6.136, 8.124, bronze, red);
    gable(f, w * 0.52, 8.71, 12.78, w * 0.487, 6.413, rust);
    rod(f.at(w - 0.638, 4.353, 0.011), f.at(w - 0.638, 4.353, 0.256), 0.437, stone, 12);
    rod(f.at(w - 0.638, 4.353, 0.259), f.at(w - 0.638, 4.353, 0.29), 0.334, metal, 12);
  } else if (w < 2.84 || p.y < 171) f.panel(0, w, z, h, 0, red);
  else back(f, z, h, red, 4);
  flat(f, h, clay);
}
function turretRoof() {
  const x = 1447.619,
    y = 170.401,
    r = 2.343;
  B(1445.936, 170.52, 8.52, 1458.644, 187.134, 8.811, shingle);
  B(1449.323, 186.61, 8.573, 1452.22, 191.92, 8.848, shingle);
  const ridge = v(1451.72, 177.52, 12.596),
    end = v(1451.72, 186.781, 12.596);
  for (const s of [-1, 1]) {
    const a = v(1451.72 + s * 6.279, 169.46, 8.761),
      b = v(1451.72 + s * 6.279, 187.293, 8.761);
    quad(a, b, end, ridge, rust);
    quad(b, a, ridge, end, rust);
  }
  tri(v(1445.44, 169.46, 8.761), v(1458, 169.46, 8.761), ridge, rust);
  tri(v(1458, 187.293, 8.761), v(1445.44, 187.293, 8.761), end, rust);

  const pt = (i, z, d = 0) =>
    v(x + Math.cos((i * Math.PI) / 10) * (r + d), y + Math.sin((i * Math.PI) / 10) * (r + d), z);
  for (let i = 0; i < 20; i++) {
    const a = pt(i, 0),
      b = pt(i - 1, 0);
    const f = segment([a.x, a.y], [b.x, b.y]);
    f.panel(0, f.width, -0.021, 10.011, 0, red);
    for (const base of [2.312, 5.237, 8.209]) {
      f.ledge(0, f.width, base - 0.431, base, -0.143, 0.161, clay);
      if (i % 3 !== 1) windowRun(shift(f, 0.159), 0, f.width, base, base + 1.841, smoked, bronze, 1, 0.11, 0.739);
    }
    tri(pt(i - 1, 10.25, 0.18), pt(i, 10.25, 0.18), v(x, y, 14.61), rust);
  }
  rod(v(x, y, 10.038), v(x, y, 10.326), 2.37, iron, 20);
  rod(v(x, y, 14.49), v(x, y, 15.097), 0.105, bronze, 6, 0.023);
  const gate = segment([1452.87, 167.214], [1449.89, 167.214]);
  gate.ledge(0, gate.width, 0.011, 9.231, -3, 0.04, red);
  door(shift(gate, 0.332), 1.472, 2.149, 5.066, 0.787, iron);
  stair(gate, 1.424, 2.358, 13);
  B(1451.81, 171.39, 9.4, 1452.51, 172.47, 13.744, red);
}
function joseph22(f, z, h) {
  h = Math.min(h, 8.264);
  const w = f.width;
  if (f.n.y > -0.94) {
    back(f, z, h, brick, 3);
    return;
  }
  const entry = 1.242,
    c = w * 0.668;
  // Keep a recess behind the fanlight and below the projecting bay.
  const l = entry - 0.731,
    r = entry + 0.731;
  f.panel(0, l, z, 5.735, 0, brick);
  f.panel(l, r, z, 1.767, 0, light);
  reveal(f, l, r, 1.752, 4.212, { frame: iron, glass: clear, plane: -0.204, depth: 2.76, divisions: 2, blind: false });
  f.ledge(l, r, 3.756, 3.878, -0.222, 0.119, iron);
  for (const x of [entry - 0.103, entry + 0.103]) rod(f.at(x, 2.633, 0.081), f.at(x, 3.094, 0.081), 0.021, pale, 6);
  f.panel(l, r, 4.202, 5.735, 0, brick);
  archBand(f, entry, 3.785, 0.777, 0.163, 0.294, light);
  stair(f, entry, 1.831, 10);
  f.panel(r, c - 1.51, z, 5.735, 0, brick);
  f.panel(c + 1.51, w, z, 5.735, 0, brick);
  f.panel(c - 1.51, c + 1.51, 4.52, 5.735, 0, brick);
  const out = shift(f, 0.747);
  sash(out, c - 1.51, c + 1.51, z, 2.101, 0.434, 1.372, light, stone, { ratio: 0.672, frame: iron, divisions: 3 });
  bow(f, c, 1.521, 2.397, 4.542, pale, light);
  for (let i = 0; i < 3; i++) {
    const u = [
        [-1.58, 0.09],
        [-0.947, 0.884],
        [0.947, 0.884],
        [1.58, 0.09],
      ],
      loc = (j) => f.at(c + u[j][0], 4.78, u[j][1]);
    const t = f.at(c, 5.66, 0.039);
    tri(loc(i + 1), loc(i), t, copper);
    rod(loc(i), t, 0.038, iron, 5);
  }
  f.ledge(c - 1.562, c + 1.562, 4.691, 4.842, -0.154, 0.829, copper);
  for (const [a, b] of [
    [0, 2.58],
    [2.58, 4.72],
    [4.72, w],
  ]) {
    sash(f, a, b, 5.735, h, 5.884, 7.657, brick, light, { ratio: 0.479, divisions: 1, frame: pale, transom: 0.693 });
    f.ledge(a + 0.389, b - 0.389, 7.671, 7.836, -0.043, 0.197, light);
  }
  const g = shift(f, 0.321);
  gable(f, w / 2, 8.263, 11.784, w / 2 + 0.123, 7.788, shingle);
  windowRun(g, w * 0.5 - 0.99, w * 0.5 + 0.99, 8.821, 10.139, clear, pale, 0.859, 0.061);
}
function irwinCaps() {
  for (const [x, y, u, t] of [
    [1437.2, 204.81, 1443.54, 220.11],
    [1443.53, 203.98, 1448.57, 217.93],
    [1448.55, 202.11, 1453.94, 215.89],
    [1453.83, 202.09, 1458.44, 213.07],
  ]) {
    B(x, y, 8.07, u, t, 8.226, iron);
    const a = (x + u) / 2;
    B(a - 0.628, y + 3.14, 8.211, a + 0.706, y + 4.589, 8.437, ash);
    B(a - 0.58, y + 3.18, 8.44, a + 0.655, y + 4.51, 8.471, clear);
  }
}
function josephCap() {
  B(1436.985, 170.711, 8.096, 1444.106, 186.01, 8.331, shingle);
  B(1438.104, 179.482, 8.257, 1438.721, 180.555, 11.079, brick);
  const u = v(1440.536, 176.721, 11.788),
    t = v(1440.536, 182.631, 11.788);
  for (const x of [1436.775, 1444.359]) {
    const a = v(x, 176.757, 8.288),
      b = v(x, 186.169, 8.288);
    quad(a, b, t, u, shingle);
    quad(b, a, u, t, shingle);
  }
  tri(v(1444.359, 186.169, 8.288), v(1436.775, 186.169, 8.288), t, shingle);
}
// The curved entrance on St Mary is split between five segments shorter
// than a balcony. Its two folded canopies meet the glass on the chord.
function marieGarden() {
  const f = segment([1432.33, 330.438], [1443.1, 330.438]);
  const ecru = new M(0xd2c7a6, 0.0214);
  for (const [c, r, d] of [
    [2.694, 2.813, 5.727],
    [8.184, 2.831, 4.896],
  ]) {
    const a = f.at(c, 3.937, d),
      b = f.at(c, 3.937, -0.433);
    for (const sign of [-1, 1]) {
      const l = c + sign * r,
        p = f.at(l, 3.212, d),
        q = f.at(l, 3.212, -0.433);
      quad(a, b, q, p, ecru);
      quad(p, q, b, a, pale);
      rod(p, a, 0.117, porcelain, 6);
      rod(q, p, 0.097, porcelain, 6);
      const t = c + sign * 2.429;
      rod(f.at(t, 0.123, d - 0.72), f.at(t, 3.32, d - 0.72), 0.118, porcelain, 8);
      rod(f.at(t, 2.86, d - 0.72), f.at(t - sign * 0.694, 3.456, d - 0.72), 0.089, pale, 6);
      f.ledge(t - sign * 0.66 - 0.153, t - sign * 0.66 + 0.153, 3.213, 3.347, d - 0.882, d - 0.548, aluminium);
    }
  }
  B(1431.07, 329.91, 0.031, 1444.8, 340.55, 0.152, stone);
  B(1426.39, 339.96, 0.064, 1449.38, 345.96, 0.142, graphite);
  for (const x of [1431.82, 1444.06]) {
    B(x - 1.445, 336.477, 0.091, x + 1.445, 339.964, 0.261, light);
    hedge(v(x - 1.047, 338.386, 0.266), v(x + 1.047, 338.386, 0.266), 0.713, 0.814, 0x697741, 7);
    rod(v(x, 337.42, 0.26), v(x, 337.42, 2.426), 0.092, stone, 6);
    for (let j = 0; j < 3; j++)
      hedge(
        v(x - 0.302, 337.42, 0.451 + j * 0.577),
        v(x + 0.302, 337.42, 0.451 + j * 0.577),
        0.714,
        0.752 - 0.178 * j,
        0x456641,
        5,
      );
  }
}
function marie(f, z, h, pts, id) {
  if (id === 139383) return equipment(f, Math.max(62.1, z), h, pale);
  const w = f.width,
    p = f.at(w / 2, 0);
  const centre = p.y > 329.7 && p.y < 331.12 && p.x > 1433 && p.x < 1442.48;
  if (centre) {
    if (w > 2.83) door(f, w * 0.5, 0.154, 3.244, w * 0.486, metal);
    else windowRun(f, 0, w, 0.13, 3.287, clear, bronze, 1.462, 0.146, 0.662);
    z = 3.268;
  } else if ((Math.abs(f.n.x) > 0.752 && w > 12) || w < 3.1) {
    f.panel(0, w, z, h, 0, light);
    for (const x of [0.126, w - 0.21]) f.ledge(x, x + 0.113, z, h, -0.249, 0.204, ash);
    return flat(f, h, porcelain);
  }
  if (z < 0.5) {
    shop(f, 0.072, 3.268, p.y > 329 && w > 10 ? [w * 0.47] : pts, bronze);
    z = 3.268;
  }
  storeys(z, h, 3.268, (h - 3.268) / 19, (a, b) => {
    windowRun(f, 0, w, a + 0.224, b, blueGlass, aluminium, 1.856, 0.418, 0.217);
    f.ledge(0, w, a, a + 0.238, -0.515, 1.326, porcelain);
    f.panel(0, w, a + 0.236, a + 1.168, 1.253, iceGlass);
    f.ledge(0, w, a + 1.124, a + 1.26, 1.207, 1.33, aluminium);
  });
  for (const x of [0, w * 0.532, w]) f.ledge(x - 0.207, x + 0.207, z, h, -0.533, 0.481, porcelain);
}
const blueGlass = new M(0x698597, -6);
export const lanes = [
  ['贝街东侧克洛弗希尔公寓 · Cloverhill Apartments / 26 St Joseph', cloverhill, [137709, 139394]],
  ['圣约瑟夫街二十一号 · 21 St Joseph / curved west corner and gallery', rose, [139411, 139412]],
  ['圣约瑟夫街十八至二十号 · 18–20 St Joseph / turret and terrace', turret, [137728], turretRoof],
  ['圣约瑟夫街二十二号 · 22 St Joseph / brick gable and oriel', joseph22, [137738], josephCap],
  ['欧文大道北侧 · Irwin Avenue / stepped townhouses', irwinCourt, [137716]],
  ['欧文大道南侧 · 23–29 Irwin / gables over garages', irwinGables, [137725], irwinCaps],
  ['英克曼街五至七号 · 5–7 Inkerman Street / arched entries', inkerman, [137711]],
  ['圣玛丽街二十五号 · La Place Marie / two balcony wings', marie, [139383, 139384], marieGarden],
];
