// The long wings at 111 St George rise two floors above the brick street
// wall. The lighter panels and red corner boxes are visible in ACO view 1.
// Inner elevations follow the college's photo of the residence quadrangle.
import { B, M, v, quad, tri, metal, zinc, light, rod, plate, aluminium, pale } from '../park-east/common.js';
import { entry, curtain, reveal } from './cast.js';
const clay = new M(0xa85439, 0.0215),
  limestone = new M(0xc5bbae, 0.0216),
  sand = new M(0xb8aa98, 0.0216),
  rail = new M(0x312f2e, 0.361),
  red = new M(0x995145, 0.377),
  lap = new M(0x928e86, 0.0214),
  felt = new M(0xb5aea4, 0.0214),
  deck = new M(0x9b9993, 0.34),
  teak = new M(0x936549, 0.0218);
function cladding(f, a, b, z, h, d) {
  f.ledge(a, b, z, h, -0.19, d, limestone);
  if (h - z < 0.071) return;
  for (let x = a + 0.478; x < b - 0.023; x += 0.478) f.panel(x, x + 0.018, z, h, d + 0.006, lap);
}
function liftHouse(f, id, z, h) {
  // Overlapping surveys of the same equipment enclosure, with narrower
  // steps at opposite ends. Keep the measured top of every sub-volume.
  if (id === 138527 && h - z > 1.111) z = 24.18;
  if (id === 138531) return;
  const w = f.width;
  if (w < 3.131 || h - z < 2.31) cladding(f, 0, w, z, h, 0.031);
  else {
    const x = f.n.y < -0.7 ? w * 0.286 : w * 0.604;
    cladding(f, 0, x - 0.541, z, h, 0.038);
    cladding(f, x + 0.541, w, z, h, 0.038);
    cladding(f, x - 0.541, x + 0.541, z, h - 1.848, 0.038);
    cladding(f, x - 0.541, x + 0.541, h - 0.731, h, 0.038);
    f.panel(x - 0.541, x + 0.541, h - 1.848, h - 0.73, 0.012, rail);
    for (let i = 0; i < 9; i++)
      f.ledge(x - 0.549, x + 0.544, h - 1.825 + i * 0.117, h - 1.757 + i * 0.117, -0.044, 0.084, zinc);
  }
  f.ledge(0, w, h - 0.043, h + 0.092, -0.163, 0.103, aluminium);
}
function dorm(f, z, h, id, p) {
  const w = f.width,
    north = id === 138330,
    toYard = north ? f.n.y < -0.981 : f.n.y > 0.981;
  // The stair slots at either end are continuous glazed strips. Neither
  // they nor the projecting red corner rooms share the bedroom rhythm.
  const count = w > 18 ? 5 : w > 15 ? 4 : w > 12 ? 3 : w > 9 ? 3 : w > 6.7 ? 2 : 1;
  const wingEnd = f.n.x > 0.94;
  for (let i = 0; i < count; i++) {
    const a = (i * w) / count,
      b = ((i + 1) * w) / count,
      k = b - a,
      c = (a + b) * 0.5;
    const corner = !toYard && w > 11 && (north ? i === 0 : i === count - 1);
    const projection = corner ? 0.642 : 0.074;
    const full = wingEnd && i === 1;
    const door = p.find((x) => x >= a && x < b);
    if (door !== undefined && k > 2.465) {
      const centre = Math.min(b - 1.121, Math.max(a + 1.121, door));
      f.ledge(a, centre - 1.089, z, 3.587, -0.194, 0.07, sand);
      entry(f, centre, 0.167, 2.178, 3.047, '', -0.34);
      f.ledge(centre - 1.089, centre + 1.089, 3.047, 3.592, -0.193, 0.076, clay);
      f.ledge(centre + 1.089, b, z, 3.587, -0.194, 0.07, sand);
    } else {
      f.ledge(a, b, z, 0.652, -0.131, 0.084, sand);
      f.ledge(a, a + 0.308, 0.649, 3.593, -0.18, 0.109, clay);
      f.ledge(b - 0.308, b, 0.649, 3.593, -0.18, 0.109, clay);
      curtain(f, a + 0.306, b - 0.306, 0.648, 3.137, k > 3 ? 3 : 2, -0.172, 2.482, {
        split: 0.763,
        light: false,
        frame: rail,
      });
      f.ledge(a + 0.295, b - 0.294, 3.136, 3.593, -0.18, 0.048, clay);
    }
    for (let j = 0; j < 5; j++) {
      const base = 3.587 + ((h - 3.587) * j) / 5,
        t = 3.587 + ((h - 3.587) * (j + 1)) / 5;
      const box = corner && j >= 3,
        d = box ? projection : 0.057;
      const strip = box || full;
      const mat = box ? red : j < 3 ? clay : limestone;
      const side = strip ? 0.167 : k > 3 ? 0.637 : 0.392;
      const l = a + side,
        r = b - side,
        lo = base + (strip ? 0.275 : 0.531),
        hi = t - (strip ? 0.223 : 0.572);
      f.ledge(a, l, base, t, -0.136, d, mat);
      f.ledge(r, b, base, t, -0.136, d, mat);
      f.ledge(l, r, base, lo, -0.18, d, mat);
      f.ledge(l, r, hi, t, -0.18, d, mat);
      if (!strip && k > 3.82) {
        for (const [s, e] of [
          [l, c - 0.372],
          [c + 0.372, r],
        ])
          reveal(f, s, e, lo, hi, {
            frame: rail,
            plane: d - 0.173,
            depth: 1.94,
            divisions: 2,
            sill: false,
            blind: false,
          });
        f.ledge(c - 0.372, c + 0.372, lo, hi, -0.288, 0.022, red);
        for (let o = lo + 0.291; o < hi; o += 0.292) f.panel(c - 0.369, c + 0.369, o, o + 0.017, 0.039, metal);
      } else
        curtain(f, l, r, lo, hi, strip ? 3 : 2, d - 0.151, 2.219, {
          frame: rail,
          split: strip ? 0.274 : 0,
          light: false,
        });
      f.ledge(l - 0.062, r + 0.062, lo - 0.052, lo + 0.008, d - 0.182, d + 0.043, zinc);
      if (strip) f.ledge(l + 0.145, r - 0.174, lo + 0.577, lo + 0.649, -1.29, -0.627, teak);
      if (j >= 3 && !box) f.panel(a + 0.031, a + 0.05, base, t, d + 0.01, lap);
    }
  }
  f.ledge(0, w, h - 0.173, h + 0.087, -0.188, 0.145, limestone);
  f.ledge(0, w, h + 0.08, h + 0.135, -0.225, 0.166, zinc);
}
export function innisWing(f, z, h, p, id) {
  if (id >= 138526 && id <= 138532) {
    liftHouse(f, id, z, h);
    return true;
  }
  if ((id !== 138330 && id !== 138332) || z > 0 || f.width < 2.4) return false;
  dorm(f, z, h, id, p);
  return true;
}
function pitched(x, y, u, b, axis, rise) {
  // Two different ridge directions: street gables face west, the set-back
  // gables face the internal court. Individual standing seams follow pitch.
  const base = 12.952;
  const at = (i, j) =>
    v(x + (u - x) * (axis ? j : i), y + (b - y) * (axis ? i : j), base + (1 - 2 * Math.abs(i - 0.5)) * rise);
  for (const j of [0, 1]) {
    const a = at(0, j),
      e = at(1, j),
      t = at(0.5, j);
    tri(a, e, t, clay);
    tri(a, t, e, clay);
    for (const d of [a, e]) rod(d, t, 0.059, zinc, 5);
  }
  for (let s = 0; s < 2; s++) {
    let a = at(s / 2, 0),
      c = at((s + 1) / 2, 0),
      d = at((s + 1) / 2, 1),
      e = at(s / 2, 1);
    if (axis) quad(a, e, d, c, deck);
    else quad(a, c, d, e, deck);
    const n = Math.ceil((axis ? u - x : b - y) / 0.528);
    for (let j = 0; j <= n; j++) rod(at(s / 2, j / n), at((s + 1) / 2, j / n), 0.026, aluminium, 4);
  }
  rod(at(0.5, 0), at(0.5, 1), 0.084, pale, 6);
}
function exhaust(x, y, z, size) {
  const s = size;
  B(x - s, y - s, z - 0.024, x + s, y + s, z + 0.216, rail);
  B(x - s * 0.876, y - s * 0.881, z + 0.207, x + s * 0.885, y + s * 0.872, z + 0.681, zinc);
  B(x - s - 0.052, y - s - 0.042, z + 0.677, x + s + 0.058, y + s + 0.036, z + 0.769, light);
  for (let i = 0; i < 4; i++)
    B(
      x - s * 0.881,
      y - s * 0.992,
      z + 0.253 + i * 0.099,
      x + s * 0.884,
      y - s * 0.851,
      z + 0.299 + i * 0.099,
      metal,
    );
}
export function innisRoof() {
  // Align the flat fields to the distinct 18.36 m and 19.22 m eaves,
  // removing the parallax of each separately. Retain all plan setbacks.
  for (const [z, rim] of roofs) plate(rim, z + 0.039, felt);
  for (const [z, b, t, y] of [
    [18.399, 448.32, 462.308, 456.89],
    [19.259, 406.26, 420.097, 411.313],
  ]) {
    for (let x = 497.213; x < 521.9; x += 1.682) B(x, b, z - 0.011, x + 0.032, t, z + 0.013, lap);
    exhaust(517.779, y, z, 0.712);
    exhaust(510.33, y + 2.109, z, 0.391);
    exhaust(498.019, y + 1.475, z, 0.332);
    for (let j = 0; j < 5; j++) {
      const x = 502.277 + j * 3.658;
      for (const i of [-1, 1]) rod(v(x, y + i * 2.896, z - 0.011), v(x, y + i * 2.896, z + 0.078), 0.097, light, 8);
    }
    for (let j = 0; j < 7; j++)
      B(496.824, b + 0.962 + j * 0.521, z - 0.007, 497.896, b + 1.45 + j * 0.521, z + 0.046, sand);
  }
  for (let y = 408.26; y < 461.782; y += 1.362) B(479.872, y, 12.832, 484.798, y + 0.029, 12.851, lap);
  for (const y of [430.752, 439.213]) rod(v(483.073, y, 12.812), v(483.073, y, 13.069), 0.141, zinc, 8);
  pitched(478.388, 407.113, 485.269, 413.151, true, 2.481);
  pitched(477.304, 450.403, 484.792, 455.836, true, 2.672);
  pitched(486.92, 419.78, 493.681, 426.749, false, 2.869);
  pitched(486.353, 441.961, 493.342, 448.274, false, 2.817);
}

// City of Toronto 3D Massing, 138330–32 and the stepped roof houses.
const roofs = [
  [
    18.36,
    [
      [493.32, 442.02],
      [486.35, 441.56],
      [486.67, 448.23],
      [485.11, 448.19],
      [484.93, 465.6],
      [494.12, 465.48],
      [494.1, 463.4],
      [499.74, 463.32],
      [499.73, 462.49],
      [502.39, 462.46],
      [502.4, 463.43],
      [518.95, 463.21],
      [518.94, 462.07],
      [522.24, 462.02],
      [522.21, 459.8],
      [523.92, 459.78],
      [523.87, 455.76],
      [524.86, 455.74],
      [524.71, 444.92],
      [510.89, 445.1],
      [510.92, 447.83],
      [493.94, 448.06],
      [493.28, 448.07],
      [493.2, 442.03],
    ],
  ],
  [
    12.8,
    [
      [493.32, 442.02],
      [493.99, 442.01],
      [493.91, 435.74],
      [493.0, 435.76],
      [492.96, 433.11],
      [493.83, 433.1],
      [493.75, 426.83],
      [493.69, 426.84],
      [493.69, 426.72],
      [486.99, 426.62],
      [486.96, 420.32],
      [485.4, 420.29],
      [485.53, 403.52],
      [487.71, 403.41],
      [487.7, 402.63],
      [483.68, 402.69],
      [483.7, 404.47],
      [480.71, 404.51],
      [480.75, 406.83],
      [478.6, 406.86],
      [478.69, 413.22],
      [478.0, 413.23],
      [478.07, 418.12],
      [479.31, 418.11],
      [479.33, 420.12],
      [478.68, 420.13],
      [478.73, 423.73],
      [477.75, 423.74],
      [477.81, 428.42],
      [478.95, 428.41],
      [478.96, 432.38],
      [478.36, 433.16],
      [478.06, 434.19],
      [478.1, 435.15],
      [478.92, 436.11],
      [478.78, 439.87],
      [477.84, 439.88],
      [477.9, 444.56],
      [478.72, 444.55],
      [478.79, 450.37],
      [477.37, 450.39],
      [477.44, 455.81],
      [478.25, 455.8],
      [478.33, 461.97],
      [480.2, 461.95],
      [480.25, 463.91],
      [483.18, 463.84],
      [483.2, 465.62],
      [484.93, 465.6],
      [485.11, 448.19],
      [486.67, 448.23],
      [486.35, 441.56],
    ],
  ],
  [
    19.22,
    [
      [487.71, 403.41],
      [485.53, 403.52],
      [485.4, 420.29],
      [486.96, 420.32],
      [486.99, 426.62],
      [493.69, 426.72],
      [493.61, 420.7],
      [501.9, 420.59],
      [510.93, 420.47],
      [510.98, 423.76],
      [524.99, 423.57],
      [524.85, 413.16],
      [523.97, 413.18],
      [523.92, 409.34],
      [522.36, 409.36],
      [522.31, 405.4],
      [503.02, 405.66],
      [503.02, 406.16],
      [500.15, 406.2],
      [500.14, 405.52],
      [494.1, 405.6],
      [494.07, 403.32],
    ],
  ],
  [
    24.57,
    [
      [488.07, 415.84],
      [496.75, 415.74],
      [496.72, 410.04],
      [488.04, 410.18],
    ],
  ],
  [
    24.63,
    [
      [487.95, 458.86],
      [496.59, 458.86],
      [496.63, 458.86],
      [496.69, 453.19],
      [487.74, 453.16],
      [487.76, 453.66],
    ],
  ],
  [
    24.8,
    [
      [486.64, 453.66],
      [487.76, 453.66],
      [487.74, 453.16],
      [496.69, 453.19],
      [496.76, 450.09],
      [486.77, 450.28],
      [486.63, 450.28],
    ],
  ],
  [
    19.19,
    [
      [487.83, 461.69],
      [496.65, 461.64],
      [496.59, 458.86],
      [487.95, 458.86],
    ],
  ],
  [
    25.78,
    [
      [488.04, 410.18],
      [496.72, 410.04],
      [496.83, 406.84],
      [488.11, 406.84],
    ],
  ],
];
