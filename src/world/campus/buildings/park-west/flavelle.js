// Holwood / Flavelle House, 78 Queen's Park. The two tetrastyle porches are
// inside the massing outline. Return each portico to the recessed brick wall
// instead of mounting the columns on the face of a three-storey brick box.
import { openPot } from '../flues.js';
import {
  B,
  M,
  v,
  rod,
  tri,
  quad,
  place,
  bronze,
  ash,
  pale,
  light,
  metal,
  slate,
  reveal,
  segment,
  shift,
  plate,
  lamp,
  emitter,
} from '../park-east/common.js';
import { quarryHip } from '../trail-stone.js';
import { archBand } from '../park-east/heritage.js';
import { glazing } from '../interiors.js';
import { entrance, splayedHead, stairBalcony, porticoColumn, upperOriel } from './flavelle-carving.js';
import { shrubs } from './music-yard.js';

const wall = new M(0x8c4837, 0.0215),
  northBrick = new M(0x794030, 0.0215),
  mortar = new M(0x9c5643, 0.0215),
  trim = new M(0xd4b88c, 0.0216),
  cream = new M(0xe2dbcd, 0.0212),
  base = new M(0x62403a, 0.0215),
  patina = new M(0x829e8b, 0.36),
  leaf = new M(0x9b815d, 0.37),
  iron = new M(0x323031, 0.34);
function sash(f, x, r, lo, hi, m = cream, n = 3, back = 0.156) {
  reveal(f, x - r, x + r, lo, hi, {
    plane: -back,
    depth: 1.73,
    divisions: n,
    transom: 0.5,
    frame: m,
    tint: 0x493d34,
    sill: false,
  });
  for (const fraction of [1 / 6, 2 / 6, 4 / 6, 5 / 6]) {
    const y = lo + (hi - lo) * fraction;
    f.panel(x - r, x + r, y - 0.014, y + 0.014, 0.014 - back, m);
  }
  for (const u of [x - r, x + r]) f.ledge(u - 0.055, u + 0.055, lo - 0.088, hi + 0.066, -back - 0.03, 0.066, m);
  f.ledge(x - r - 0.105, x + r + 0.105, lo - 0.146, lo - 0.048, -back - 0.03, 0.168, trim);
  f.ledge(x - r - 0.08, x + r + 0.08, hi, hi + 0.094, -back - 0.03, 0.093, m);
}
// Rolled brick arches and a recessed semicircular glazed fanlight with
// radial glazing bars. Solid spandrel between the arch and the cornice.
function fan(f, x, r, y, m = trim, glass = true, d = 0, top = null) {
  const p = (t, radius, depth) => f.at(x + radius * Math.cos(t), y + radius * Math.sin(t), depth + d);
  const center = f.at(x, y, d - 0.087);
  for (let i = 0; i < 18; i++) {
    const a = (i * Math.PI) / 18,
      b = ((i + 1) * Math.PI) / 18;
    const u = p(a, r, -0.087),
      w = p(b, r, -0.087);
    if (top !== null) {
      const l = p(a, r, 0),
        s = p(b, r, 0);
      quad(l, s, f.at(x + r * Math.cos(b), top, d), f.at(x + r * Math.cos(a), top, d), wall);
      quad(l, u, w, s, m);
    }
    if (glass) {
      tri(center, w, u, glazing(-7));
      tri(center.sub(f.n.scale(0.69)), w.sub(f.n.scale(0.69)), u.sub(f.n.scale(0.69)), iron);
      if (i % 3 === 0) rod(center, p(a, r, -0.04), 0.021, cream, 4);
    }
  }
  if (glass) archBand(f, x, y, r * 0.53, 0.026, 0.07, cream, d - 0.073);
  archBand(f, x, y, r, 0.133, 0.165, m, d);
  f.ledge(x - r - 0.161, x + r + 0.161, y - 0.11, y + 0.034, d - 0.13, d + 0.173, m);
  f.ledge(x - 0.106, x + 0.106, y + r - 0.027, y + r + 0.23, d + 0.071, d + 0.221, m);
}
function cornice(f, h, d = 0.205, m = trim) {
  const w = f.width;
  f.ledge(-0.062, w + 0.062, h - 0.317, h - 0.176, -0.052, d, m);
  f.ledge(-0.129, w + 0.129, h - 0.176, h - 0.068, -0.057, d + 0.142, cream);
  f.ledge(-0.142, w + 0.142, h - 0.067, h + 0.067, -0.068, d + 0.183, slate);
}
function dentils(f, a, b, y, d, m) {
  const n = Math.ceil((b - a) / 0.306);
  for (let j = 0; j < n; j++) {
    const x = a + ((j + 0.5) * (b - a)) / n;
    f.ledge(x - 0.065, x + 0.065, y - 0.13, y + 0.003, d - 0.041, d + 0.135, m);
  }
}
function pediment(f, a, b, z, rise, depth, main = false) {
  const x = (a + b) * 0.5,
    r = (b - a) * 0.5;
  const peak = f.at(x, z + rise, 0.16),
    back = f.at(x, z + rise, -depth);
  tri(f.at(a, z, -depth), f.at(b, z, -depth), back, wall);
  if (main === 'north') {
    const head = z + 1.508,
      half = 0.687,
      flank = z + rise * (1 - half / r);
    tri(f.at(x - half, z), f.at(a, z), f.at(x - half, flank), wall);
    tri(f.at(b, z), f.at(x + half, z), f.at(x + half, flank), wall);
    f.panel(x - half, x + half, z, z + 0.693, 0, wall);
    f.panel(x - half, x + half, head, flank, 0, wall);
    tri(f.at(x + half, flank), f.at(x - half, flank), f.at(x, z + rise), wall);
    sash(f, x, half, z + 0.693, head, cream, 4);
  } else if (main) {
    // Leave a semicircular aperture below the pitched edges.
    const radius = r * 0.181,
      y = z + 0.487;
    const roof = (u) => z + rise * (1 - Math.abs(u - x) / r);
    const l = x - radius,
      b1 = x + radius;
    tri(f.at(l, z), f.at(a, z), f.at(l, roof(l)), wall);
    tri(f.at(b, z), f.at(b1, z), f.at(b1, roof(b1)), wall);
    f.panel(l, b1, z, y, 0, wall);
    tri(f.at(b1, roof(b1)), f.at(l, roof(l)), f.at(x, z + rise), wall);
    fan(f, x, radius, y, cream, true, 0, roof(l));
  } else f.wedge(a, b, z, z + rise, 0, wall);
  for (const s of [-1, 1]) {
    const u = x + s * r,
      e = f.at(u, z, 0.16),
      far = f.at(u, z, -depth);
    if (s < 0) quad(peak, e, far, back, slate);
    else quad(e, peak, back, far, slate);
    for (const [d, h, w, m] of [
      [0.18, 0, 0.125, cream],
      [0.126, -0.18, 0.071, trim],
      [0.12, 0.142, 0.045, slate],
    ])
      rod(f.at(u, z + h, d), f.at(x, z + rise + h, d), w, m, 5);
    if (main !== 'north')
      for (let i = 1, n = Math.floor(r / 0.304); i < n; i++) {
        const p = i / n;
        const t = x + s * r * p,
          y = z + (1 - p) * rise - 0.323;
        f.ledge(t - 0.058, t + 0.058, y - 0.083, y + 0.072, -0.123, 0.163, cream);
      }
  }
  rod(peak, back, 0.083, slate, 6);
  if (!main) {
    f.ledge(x - 0.57, x + 0.57, z + 0.17, z + 0.82, 0.03, 0.16, trim);
    f.ledge(x - 0.49, x + 0.49, z + 0.25, z + 0.76, 0.147, 0.189, iron);
    for (const s of [-1, 1])
      rod(f.at(x + s * 0.66, z + 0.35, 0.15), f.at(x + s * 0.92, z + 0.623, 0.15), 0.085, trim, 6);
  }
}
function hallDoor(f, l, r, y, east, i) {
  const x = (l + r) * 0.5,
    radius = east && i === 1 ? 1.022 : 0.766;
  f.panel(l, x - radius, y, 5.27, 0, wall);
  f.panel(x + radius, r, y, 5.27, 0, wall);
  if (east) f.panel(x - radius, x + radius, 3.064, 5.27, 0, wall);
  else fan(f, x, radius, 3.096, trim, true, 0, 5.27);
  if (east && i === 1) {
    entrance(f, x, y);
    for (const s of [-1, 1]) {
      const side = x + s * 0.883;
      f.ledge(side - 0.169, side + 0.169, y, 3.07, -0.143, 0.081, cream);
      f.ledge(side - 0.125, side + 0.125, y + 0.29, 2.781, 0.062, 0.111, trim);
      f.ledge(side - 0.081, side + 0.081, y + 0.382, 2.71, 0.096, 0.125, cream);
    }
    f.ledge(x - 1.079, x + 1.079, 2.876, 3.08, -0.067, 0.158, cream);
    f.ledge(x - 1.362, x + 1.362, 3.081, 3.284, -0.081, 0.253, cream);
    for (const s of [-1, 1]) {
      for (let j = 0; j < 7; j++) {
        const a = x + s * (radius + 0.13);
        f.ledge(a - 0.168, a + 0.168, y + 0.415 * j, y + 0.415 * j + 0.399, -0.123, 0.176, trim);
      }
      const a = x + s * 1.474;
      f.ledge(a - 0.107, a + 0.107, 2.23, 2.671, 0.018, 0.279, bronze);
      f.ledge(a - 0.074, a + 0.074, 2.286, 2.619, 0.276, 0.29, lamp);
    }
  } else {
    sash(f, x, radius, y + 0.069, 3.064, cream, 4);
    f.ledge(x - 0.033, x + 0.033, y, 3.059, -0.213, 0.079, cream);
  }
  if (east && i !== 1) splayedHead(f, x, 3.073, radius, 0.373);
  if (!east && i !== 1) {
    f.panel(l, r, 5.27, 9.52, 0, wall);
  } else {
    const t = east ? 0.583 : 0.714;
    f.panel(l, x - t, 5.27, 9.52, 0, wall);
    f.panel(x + t, r, 5.27, 9.52, 0, wall);
    f.panel(x - t, x + t, 5.27, 5.96, 0, wall);
    f.panel(x - t, x + t, 8.13, 9.52, 0, wall);
    sash(f, x, t, 5.96, 8.13);
  }
}
function portico(f, east) {
  const w = f.width,
    depth = east ? 3.556 : 4.523,
    rear = shift(f, -depth),
    e = 10.69,
    floor = east ? 0.213 : 0.379;
  f.ledge(0, w, -0.137, floor, -depth - 0.095, 0.356, ash);
  f.ledge(-0.129, w + 0.129, 0.071, east ? 0.195 : 0.277, 0.26, 0.754, pale);
  for (let i = 1; i < 9; i++) {
    const x = (w * i) / 9;
    f.ledge(x - 0.006, x + 0.006, floor - 0.003, floor + 0.003, -depth, 0.356, ash);
  }
  for (let j = 1; j < 4; j++) {
    const d = (-depth * j) / 4;
    f.ledge(0, w, floor - 0.004, floor + 0.004, d - 0.007, d + 0.007, metal);
  }
  rear.panel(0, w, -0.15, floor, 0, wall);
  for (let i = 0; i < 3; i++) hallDoor(rear, (w * i) / 3, (w * (i + 1)) / 3, floor, east, i);
  // The side returns stop at the back wall, leaving a real passage
  // between the outer piers and the doors.
  for (let j = 0; j < 4; j++) porticoColumn(f, 0.68 + ((w - 1.36) * j) / 3, floor, 9.141, -0.455, false);
  for (const u of [0.587, w - 0.587]) porticoColumn(f, u, floor, 9.141, -depth + 0.182, true);
  for (const [s, t, a, b, m] of [
    [9.14, 9.31, 0.07, 0.171, trim],
    [9.31, 9.47, 0.16, 0.254, cream],
    [9.47, 10.23, 0.011, 0.089, cream],
    [10.23, 10.42, 0.139, 0.213, trim],
    [10.42, 10.69, 0.228, 0.318, cream],
  ]) {
    f.ledge(-a, w + a, s, t, -depth - 0.23, b, m);
  }
  dentils(f, -0.123, w + 0.123, 10.419, 0.194, cream);
  pediment(shift(f, 0.062), -0.312, w + 0.312, e, 3.28, depth + 6.16, true);
  for (const x of [w * 0.25, w * 0.75]) {
    rod(f.at(x, 9.081, -2.14), f.at(x, 9.146, -2.14), 0.153, lamp, 10);
    emitter(f.at(x, 6.79, -2.26), 6.4, 12.3, 0xffd4a7, 2);
  }
}
function greatSash(f) {
  const w = f.width,
    x = w * 0.5,
    r = 1.198;
  f.panel(0, w, -0.14, 0.73, 0, base);
  f.panel(0, w, 0.73, 3.75, 0, wall);
  stairBalcony(f, x, 3.75);
  for (const [l, b] of [
    [0, x - r],
    [x + r, w],
  ])
    f.panel(l, b, 3.75, 10.73, 0, wall);
  sash(f, x, r, 3.75, 7.42, cream, 3);
  f.ledge(x - r, x + r, 4.867, 5.041, -0.069, 0.13, cream);
  fan(f, x, r, 7.42, trim, true, 0, 10.73);
  for (const a of [0.34, 1.016, w - 1.016, w - 0.34]) {
    f.ledge(a - 0.231, a + 0.231, 0.055, 9.953, -0.082, 0.223, trim);
    f.ledge(a - 0.263, a + 0.263, 9.94, 10.227, -0.087, 0.288, pale);
    f.ledge(a - 0.3, a + 0.3, 0.053, 0.721, -0.066, 0.31, ash);
  }
  cornice(f, 10.759);
  pediment(shift(f, 0.094), -0.14, w + 0.14, 10.76, 2.24, 5.832);
}
function domestic(f, levels, n, stone, material) {
  const w = f.width;
  for (let i = 0; i < n; i++) {
    const a = (w * i) / n,
      b = (w * (i + 1)) / n,
      x = (a + b) * 0.5,
      r = Math.min(0.583, (b - a) * 0.303);
    let t = -0.14;
    for (const [y, u, h] of levels) {
      f.panel(a, x - r, t, h, 0, material);
      f.panel(x + r, b, t, h, 0, material);
      f.panel(x - r, x + r, t, y, 0, material);
      f.panel(x - r, x + r, u, h, 0, material);
      sash(f, x, r, y, u, cream, r < 0.431 ? 2 : 3);
      splayedHead(f, x, u + 0.024, r);
      t = h;
    }
  }
  if (stone)
    for (const a of [0.139, w - 0.139])
      for (let i = 0; i < 12; i++) {
        const r = i % 2 === 0 ? 0.28 : 0.169;
        f.ledge(a - r, a + r, 0.31 + i * 0.774, 0.61 + i * 0.774, -0.107, 0.103, trim);
      }
}
const service = [
  [1.19, 2.91, 3.53],
  [4.39, 6.14, 7.28],
  [8.53, 9.64, 10.71],
];
const wings = [
  [0.874, 3.291, 5.431],
  [6.015, 8.028, 10.71],
];
function lowWing(f, z, h, p) {
  const w = f.width;
  const front = f.n.x > 0.45 && f.n.y > 0.82;
  if (front || (f.n.x > 0.82 && !p.length)) {
    const n = front ? 4 : 3,
      r = front ? 0.787 : 1.048;
    for (let i = 0; i < n; i++) {
      const a = (w * i) / n,
        b = (w * (i + 1)) / n,
        x = (a + b) * 0.5;
      f.panel(a, x - r, -0.14, 5.41, 0, wall);
      f.panel(x + r, b, -0.14, 5.41, 0, wall);
      f.panel(x - r, x + r, -0.14, 0.649, 0, base);
      sash(f, x, r, 0.649, 2.87, cream, 4);
      fan(f, x, r, 2.87, cream, true, 0, 5.41);
    }
  } else if (p.length) {
    const x = p[0];
    f.panel(0, x - 0.91, z, 5.41, 0, wall);
    f.panel(x + 0.91, w, z, 5.41, 0, wall);
    f.panel(x - 0.91, x + 0.91, 2.852, 5.41, 0, wall);
    reveal(f, x - 0.91, x + 0.91, 0.12, 2.852, { frame: bronze, divisions: 2, transom: 0.84 });
  } else {
    domestic(f, [[0.829, 2.861, 5.41]], 3, false, wall);
  }
  cornice(f, 5.41, 0.19, mortar);
}
// Each branch is one surveyed wall or a short return. Use the upper
// datum for chimney caps only. The 17.4 m survey roof was not an eave.
export function flavelle(f, z, h, p) {
  const w = f.width,
    a = f.o,
    b = f.at(w, 0),
    high = 10.71;
  const near = (x, y) => Math.hypot(a.x - x, a.y - y) < 0.03;
  if (near(848.16, 340.45)) return portico(f, false);
  if (near(880.77, 353.39)) return portico(f, true);
  if (near(879.06, 350.25)) return;
  if (near(881.91, 331.83)) z = -0.14; // full return behind the low glazed link
  // The low return to the Rowell Room has a small square window.
  // ACO photographs show the canted oriel and the gable ABOVE it.
  if (near(888.1, 343.61) || near(890.75, 342.16)) {
    const h = 3.677;
    if (near(888.1, 343.61)) domestic(f, [[1.155, 2.194, h]], 1, false, northBrick);
    else f.panel(0, w, z, h, 0, northBrick);
    cornice(f, h, 0.153, trim);
    return;
  }
  if (near(890.53, 348.06)) {
    upperOriel(f);
    f.panel(3.556, w, z, high, 0, wall);
    cornice(shift(f, 0, 3.556), high);
    return;
  }
  if (near(865.74, 340.64)) f = shift(f, 0, 0, w - 4.523);
  if (near(848.17, 352.46)) f = shift(f, 0, 4.523);
  if (near(869.78, 357.19)) return greatSash(f);
  if (Math.min(a.x, b.x) >= 882 && Math.max(a.y, b.y) < 339.8 && w > 5) return lowWing(f, z, h, p);
  if (near(855.46, 369.68) || near(862.26, 369.68) || near(855.45, 366.87)) {
    // Windowless brick stair shaft at the 1960s teaching wing.
    const t = 8.91;
    f.panel(0, w, -0.14, t, 0, mortar);
    f.ledge(0, w, 7.45, 7.67, 0, 0.07, trim);
    if (f.n.y > 0.94) {
      f.ledge(2.753, 3.985, 0.104, 7.391, 0.001, 0.018, new M(0x946052, 0.0215));
    }
    if (f.n.x > 0.94) {
      f.ledge(1.119, 1.418, 2.416, 2.588, 0.028, 0.169, lamp);
      f.ledge(1.108, 1.435, 2.572, 2.624, 0.035, 0.189, iron);
      emitter(f.at(1.261, 2.517, 0.262), 3.217, 7.632, 0xffc685, 3);
    }
    cornice(f, t, 0.073, trim);
    return;
  }
  if (near(862.25, 366.86)) {
    // The projecting stair is blind. Beside it, film #171 shows one
    // small sash and an older opening infilled with brick below.
    const x = 1.416,
      r = 0.558,
      door = 1.452,
      half = 0.519;
    f.panel(0, door - half, -0.14, 3.147, 0, northBrick);
    f.panel(door + half, w, -0.14, 3.147, 0, northBrick);
    f.ledge(door - half, door + half, 0.122, 2.438, -0.341, -0.249, new M(0x302929, 0.0218));
    for (const u of [door - half, door + half]) f.ledge(u - 0.058, u + 0.058, 0.109, 2.494, -0.289, 0.054, iron);
    f.ledge(door - half - 0.171, door + half + 0.169, 2.432, 2.614, -0.316, 0.071, wall);
    f.ledge(door - half, door + half, 0.068, 0.182, -0.291, 0.158, base);
    f.panel(door - half, door + half, 2.603, 3.157, 0, northBrick);
    rod(f.at(door + 0.361, 0.938, -0.203), f.at(door + 0.361, 1.248, -0.203), 0.028, leaf, 6);
    f.ledge(door - 0.117, door + 0.119, 2.754, 2.917, 0.014, 0.152, lamp);
    emitter(f.at(door, 2.83, 0.294), 2.51, 3.79, 0xffd192, 2);
    f.panel(2.478, 3.822, 0.602, 3.021, 0.013, mortar);
    f.ledge(2.321, 3.978, 0.458, 0.587, 0.007, 0.094, trim);
    f.ledge(w - 0.124, w - 0.046, 0.097, high, 0.004, 0.139, iron);
    f.panel(0, x - r, 3.141, high, 0, northBrick);
    f.panel(x + r, w, 3.141, high, 0, northBrick);
    f.panel(x - r, x + r, 3.141, 4.697, 0, northBrick);
    f.panel(x - r, x + r, 6.378, high, 0, northBrick);
    sash(f, x, r, 4.697, 6.378, cream, 2);
    const down = w - 0.727;
    rod(f.at(down, 0.18, 0.203), f.at(down, 10.314, 0.203), 0.052, bronze, 8);
    rod(f.at(down, 10.303, 0.203), f.at(down, 10.632, 0.354), 0.062, bronze, 8);
    for (const z of [0.4, 2.635, 4.538, 6.761, 8.971])
      f.ledge(down - 0.082, down + 0.082, z, z + 0.049, 0, 0.269, metal);
    for (let j = 0; j < 6; j++) {
      const s = j % 2 ? 0.308 : 0.471;
      f.ledge(w - s, w + 0.035, 0.238 + j * 1.304, 0.656 + j * 1.304, -0.041, 0.067, trim);
    }
    f.ledge(w - 0.704, w - 0.097, 0.161, 1.183, 0.204, 0.914, new M(0x1c584c, 0.22));
    f.ledge(w - 0.745, w - 0.069, 1.17, 1.26, 0.174, 0.939, iron);
    f.ledge(0, w, 7.42, 7.68, -0.038, 0.109, trim);
    cornice(f, high);
    return;
  }
  const serviceSide = a.y > 354 && b.y > 354 && Math.max(a.x, b.x) < 867;
  if (f.width < 1.32 || z > 0 || f.n.y < -0.94) f.panel(0, f.width, z, high, 0, wall);
  else {
    const n = serviceSide && w > 9 ? 4 : Math.max(1, Math.round(f.width / 3.13));
    domestic(f, serviceSide ? service : wings, n, f.width > 5.28, serviceSide ? northBrick : wall);
  }
  if (z < 0.1) {
    f.ledge(0, f.width, -0.06, 0.46, 0, 0.089, base);
    if (serviceSide) f.ledge(0, f.width, 7.42, 7.68, -0.021, 0.102, trim);
  }
  cornice(f, high);
}
function dormer(f, x, y, r, depth) {
  const d = shift(f, 0.047, x - r, x + r);
  for (const c of [0.065, 2 * r - 0.065]) d.ledge(c - 0.076, c + 0.076, y, y + 1.257, -depth, 0.069, patina);
  d.ledge(0, 2 * r, y, y + 0.193, -depth, 0.078, cream);
  d.ledge(0, 2 * r, y + 1.122, y + 1.257, -depth, 0.083, cream);
  reveal(d, 0.121, 2 * r - 0.121, y + 0.192, y + 1.123, {
    depth: 0.947,
    plane: -0.047,
    divisions: r > 1 ? 4 : 3,
    frame: cream,
    blind: false,
    transom: 0.52,
  });
  const q = (i, dist) =>
    d.at(r + r * Math.cos((i * Math.PI) / 12), y + 1.244 + 0.423 * Math.sin((i * Math.PI) / 12), dist);
  for (let i = 1; i <= 12; i++) {
    quad(q(i - 1, 0.071), q(i, 0.071), q(i, -depth), q(i - 1, -depth), patina);
    tri(q(i - 1, 0.071), d.at(r, y + 1.244, 0.071), q(i, 0.071), trim);
    rod(q(i - 1, 0.088), q(i, 0.088), 0.065, cream, 5);
  }
}
function stack(x, y, z, h, u) {
  place(v(x, y), u, () => {
    B(-0.842, -0.465, z, 0.842, 0.465, h, wall);
    for (const d of [0.34, 0.92, 1.28, 1.87, 2.41, 2.94, 3.59]) {
      for (const s of [-1, 1]) {
        const a = s * 0.702;
        B(a - 0.176, -0.513, h - d, a + 0.176, 0.513, h - d + 0.154, northBrick);
      }
    }
    B(-0.972, -0.61, h - 0.36, 0.972, 0.61, h - 0.179, northBrick);
    B(-1.06, -0.67, h - 0.18, 1.06, 0.67, h, ash);
    B(-0.92, -0.508, h, 0.92, 0.508, h + 0.045, iron);
    for (const c of [-0.431, 0.431]) {
      openPot(c, 0, h + 0.043, 0.211, 0.296, 0.295, mortar, northBrick);
    }
    B(-0.963, -0.581, z, 0.963, 0.581, z + 1.071, metal);
  });
}
function domesticRaised(f) {
  for (let i = 0; i < 3; i++) {
    const a = (i * f.width) / 3,
      b = ((i + 1) * f.width) / 3,
      x = (a + b) * 0.5,
      r = 0.524;
    f.panel(a, x - r, 5.375, 10.692, 0, wall);
    f.panel(x + r, b, 5.375, 10.692, 0, wall);
    f.panel(x - r, x + r, 5.375, 6.327, 0, wall);
    f.panel(x - r, x + r, 8.31, 10.692, 0, wall);
    sash(f, x, r, 6.327, 8.31);
    splayedHead(f, x, 8.354, r);
  }
  cornice(f, 10.691);
}
export function flavelleRoof() {
  const f = segment([879.06, 350.25], [888.1, 345.32]),
    u = f.u;
  // The two main ranges meet at an angle. Maintain the north projecting
  // chimney house, garden bay, sloping gutters and separate roof lantern.
  place(f.at(4.38, 0, -6.87), u, () => quarryHip(0, 0, 13.16, 13.41, 10.69, 14.123, 4.651, slate));
  place(f.at(-5.16, 0, -6.37), u, () => quarryHip(0, 0, 17.84, 11.777, 10.69, 13.82, 5.43, slate));
  place(v(860.64, 356.61), v(0, 1), () => quarryHip(0, 0, 20.88, 12.76, 10.68, 14.3, 3.24, slate));
  quarryHip(860.01, 346.48, 15.62, 12.67, 10.67, 14.11, 4.38, slate);
  B(855.44, 366.54, 8.72, 862.28, 369.69, 8.91, slate);
  B(855.45, 366.77, 8.92, 862.25, 366.85, 10.69, wall);
  const g = segment([855.18, 366.9], [866.49, 366.89]);
  pediment(g, 0, g.width, 10.691, 3.48, 6.34, 'north');
  // Fill the valleys below the intersecting ridges, leaving both
  // columned porches open below the entablature.
  plate(
    [
      [852.57, 340.42],
      [865.74, 340.64],
      [866.73, 340.39],
      [881.91, 331.83],
      [888.1, 343.61],
      [888.84, 344.96],
      [879.06, 350.25],
      [874.23, 352.89],
      [875.02, 354.33],
      [869.78, 357.19],
      [868.99, 355.75],
      [866.64, 356.98],
      [866.64, 366.86],
      [854.63, 366.87],
      [854.62, 352.45],
      [852.57, 352.45],
    ],
    10.652,
    slate,
  );
  plate(
    [
      [882.1, 332.17],
      [891.75, 326.9],
      [896.62, 335.83],
      [886.78, 341.19],
    ],
    5.401,
    slate,
  );
  // Low flat range against Jackman. The 2024 ortho shows a raised
  // equipment curb and vent near the valley, with a pale perimeter.
  const parapet = [
    [882.1, 332.17],
    [891.75, 326.9],
    [896.62, 335.83],
    [889.44, 339.74],
  ];
  for (let i = 1; i < parapet.length; i++) {
    const edge = segment(parapet[i], parapet[i - 1]);
    edge.ledge(-0.068, edge.width + 0.068, 5.389, 5.638, -0.19, 0.093, wall);
    edge.ledge(-0.086, edge.width + 0.086, 5.633, 5.699, -0.224, 0.122, patina);
  }
  place(v(888.715, 333.918), u, () => {
    B(-1.212, -0.821, 5.378, 1.212, 0.821, 5.536, metal);
    B(-1.091, -0.763, 5.524, 1.091, 0.763, 5.911, ash);
    B(-1.127, -0.779, 5.906, 1.127, 0.779, 5.981, light);
    for (const a of [-0.532, 0.532]) {
      rod(v(a, 0, 5.971), v(a, 0, 6.032), 0.384, metal, 12);
      for (let i = -3; i <= 3; i++) B(a - 0.273, i * 0.073 - 0.008, 6.031, a + 0.273, i * 0.073 + 0.008, 6.044, ash);
    }
    rod(v(3.788, -0.033, 5.364), v(3.788, -0.033, 5.971), 0.137, metal, 8);
    rod(v(3.788, -0.033, 5.964), v(3.788, -0.033, 6.067), 0.211, light, 10);
  });
  // Glazed strip over the central valley. The roof intersection changes
  // underneath it, so carry the curb down into both adjoining slopes.
  const cx = 865.064,
    cy = 351.23;
  B(cx - 0.926, cy - 1.483, 10.644, cx + 0.926, cy + 1.483, 13.692, metal);
  for (const s of [-1, 1]) {
    const side = cx + s * 0.925,
      edge = v(side, cy - 1.47, 13.779),
      ridge = v(cx, cy - 1.47, 14.069);
    const q = v(0, 2.94, 0);
    if (s > 0) quad(ridge, edge, edge.add(q), ridge.add(q), glazing(-7));
    else quad(edge, ridge, ridge.add(q), edge.add(q), glazing(-7));
    for (let i = 0; i <= 3; i++) {
      const cut = q.scale(i / 3);
      rod(edge.add(cut), ridge.add(cut), 0.057, pale, 6);
    }
    rod(edge, edge.add(q), 0.083, pale, 6);
  }
  rod(v(cx, cy - 1.498, 14.069), v(cx, cy + 1.498, 14.069), 0.061, pale, 6);
  const cross = segment([886.78, 341.19], [881.91, 331.83]);
  domesticRaised(cross);
  const cheek = segment([888.1, 343.61], [886.78, 341.19]);
  cheek.panel(0, cheek.width, 3.645, 10.691, 0, wall);
  cornice(cheek, 10.691);
  plate(
    [
      [888.1, 343.61],
      [890.75, 342.16],
      [889.44, 339.74],
      [886.78, 341.19],
    ],
    3.697,
    slate,
  );
  const neck = segment([886.78, 341.19], [889.44, 339.74]);
  neck.panel(0, neck.width, 3.623, 5.406, 0, wall);
  cornice(neck, 5.41, 0.19, mortar);
  const side = segment([888.1, 343.61], [881.91, 331.83]);
  pediment(side, -0.06, side.width + 0.08, 10.69, 3.426, 5.939, 'north');
  dormer(shift(cheek, 0.301), -0.455, 10.521, 0.698, 3.15);
  for (const [x, y, h] of [
    [855.95, 349.26, 16.68],
    [856.48, 361.97, 16.09],
    [865.41, 362.06, 16.49],
    [866.65, 346.58, 17.38],
    [875.26, 341.37, 16.81],
    [883.41, 339.78, 16.48],
  ])
    stack(x, y, 10.19, h, x < 866 ? v(0, 1) : u);
  for (const [x, y, a, b] of [
    [854.63, 353.82, 854.63, 362.58],
    [866.64, 365.7, 866.64, 357.1],
  ]) {
    const q = segment([x, y], [a, b]);
    dormer(q, q.width * 0.48, 10.473, 1.102, 3.43);
  }
  dormer(f, -2.59, 10.491, 0.766, 3.16);
  // Lamp plinths, planters and garden-side cellar light.
  const main = segment([880.77, 353.39], [890.53, 348.06]);
  // The dry approach is continuous to the turning circle, not turf.
  const paving = [new M(0xb8b0a5, 0.0216), new M(0xbcb4ac, 0.0216), new M(0xb3a99e, 0.0216)];
  for (let i = 0; i < 10; i++) {
    const x = -0.173 + i * 1.15;
    const end = 6.102 + 0.035 * (4.5 - i) ** 2;
    for (let j = 0; j < 6; j++)
      main.ledge(
        x,
        x + 1.139,
        0.071,
        0.176,
        0.658 + (j * (end - 0.658)) / 6,
        0.646 + ((j + 1) * (end - 0.658)) / 6,
        paving[(i * 2 + j + i * j) % 3],
      );
  }
  for (const x of [1.06, 3.53, 8.04, 10.17]) {
    for (const [a, b, r, m] of [
      [0.17, 0.241, 0.336, ash],
      [0.236, 0.695, 0.315, light],
      [0.683, 0.754, 0.38, ash],
      [0.756, 0.771, 0.316, base],
    ])
      main.ledge(x - r, x + r, a, b, 1.271 - r, 1.271 + r, m);
    place(main.at(x, 0, 1.271), u, () => {
      shrubs(-0.211, 0.216, 0, 0.74, 0.498);
      // Cascading foliage over the edge of each stone pot.
      for (let k = 0; k < 19; k++) {
        const angle = k * 2.4,
          axis = v(Math.cos(angle), Math.sin(angle)),
          t = v(-axis.y, axis.x);
        const p = axis.scale(0.13).add(v(0, 0, 0.94)),
          q = axis.scale(0.336).add(v(0, 0, 0.809 + (k % 3) * 0.031));
        const tip = axis.scale(0.39 + (k % 4) * 0.036).add(v(0, 0, 0.49 + 0.171 * (k % 3)));
        const green = new M([0x617633, 0x3f662d, 0x718436][k % 3], 0.179);
        quad(p, q.sub(t.scale(0.095)), tip, q.add(t.scale(0.095)), green);
      }
    });
  }
  B(852.673, 360.43, 0.042, 854.62, 364.36, 0.566, ash);
  for (let i = 0; i < 4; i++) {
    const y = 360.43 + i * 0.979;
    quad(v(852.67, y, 0.568), v(854.62, y, 1.54), v(854.62, y + 0.978, 1.54), v(852.67, y + 0.978, 0.568), glazing(-7));
    rod(v(852.67, y, 0.572), v(854.62, y, 1.547), 0.041, metal, 6);
  }
  place(main.at(0, 0), u, () => {
    shrubs(-4.59, 0.21, 0.301, 0.151, 0.969);
    shrubs(11.42, 13.57, -1.78, 0.131, 0.829);
  });
  place(v(868.68, 357.85), u, () => shrubs(0.12, 7.23, 0.65, 0.133, 1.36));
}
