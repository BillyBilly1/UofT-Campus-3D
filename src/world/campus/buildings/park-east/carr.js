// Carr Hall. TOBuilt, ClassFind CR107 and the south-east view from
// St Joseph show split lancets on the axes of an otherwise blind octagon.
// The point here is shallow, with two straight stones rather than a vault.
import { v, M, B, tri, quad, pole, rod, segment, letters, reveal, light, pale, ash, bronze, metal } from './common.js';
import { Dice } from '../design.js';

const limestone = new M(0xb4aa99, 0.0216),
  green = new M(0x72a092, 0.34),
  block = [0xbeb4a4, 0xb2a891, 0xc1b39f, 0xb8ada0, 0xbdac9c, 0xa39487].map((c) => new M(c, 0.0216));

function courses(f, a, b, z, h, rough = true) {
  if (h - z < 0.004 || b - a < 0.004) return;
  f.panel(a, b, z, h, 0, limestone);
  const dice = new Dice(1687 + Math.round(a * 157 + f.o.x * 535 + f.o.y * 11));
  // Interrupted bands of rough blocks among flush dressed ones.
  const dz = rough ? 0.323 : 0.538;
  for (let y = Math.floor(z / dz) * dz; y < h - 0.032; y += dz) {
    const lo = Math.max(y, z) + 0.005,
      hi = Math.min(y + dz, h) - 0.005;
    if (hi - lo < 0.073) continue;
    let l = a;
    while (l < b - 0.072) {
      const r = Math.min(b, l + (l === a ? dice.sample(0.21, 0.88) : dice.sample(0.62, 1.31)) * (rough ? 1 : 1.42));
      const d = rough && dice.sample(0, 1) < 0.254;
      const m = d ? dice.pick(block) : dice.pick(block.slice(0, 4));
      f.panel(l + 0.006, r - 0.006, lo, hi, d ? 0.039 : 0.011, m);
      if (d) quad(f.at(r - 0.006, hi, 0.039), f.at(l + 0.006, hi, 0.039), f.at(l + 0.006, hi), f.at(r - 0.006, hi), m);
      l = r;
    }
  }
}
function notch(f, l, r, z, h, lo, peak, radius, point = true, transom = false, rough = true) {
  const u = (l + r) / 2,
    a = u - radius,
    b = u + radius;
  const spring = peak - (point ? radius * 0.984 : 0);
  courses(f, l, a, z, h, rough);
  courses(f, b, r, z, h, rough);
  courses(f, a, b, z, lo, rough);
  reveal(f, a, b, lo, spring, {
    frame: ash,
    plane: -0.227,
    transom: transom ? 0.567 : 0,
    depth: 1.71,
    sill: false,
    blind: transom,
  });
  if (point) {
    const mid = f.at(u, peak);
    tri(f.at(b, spring), mid, f.at(b, peak), limestone);
    tri(mid, f.at(a, spring), f.at(a, peak), limestone);
    f.wedge(a, b, spring - 0.01, peak, -0.217, metal);
    for (const side of [a, b]) {
      const p = f.at(side, spring),
        q = f.at(side, spring, -0.239),
        t = f.at(u, peak, -0.239);
      if (side === a) quad(p, mid, t, q, ash);
      else quad(mid, p, q, t, ash);
      rod(f.at(side, spring, -0.024), f.at(u, peak, -0.024), 0.037, light, 5);
    }
  }
  courses(f, a, b, peak, h, rough);
  f.ledge(a - 0.038, b + 0.038, lo - 0.065, lo, -0.233, 0.051, ash);
}
function entry(f, z, h, station) {
  const u = Math.min(Math.max(station, 1.186), f.width - 1.195),
    a = u - 0.917,
    b = u + 0.917;
  courses(f, 0, a, z, h);
  courses(f, b, f.width, z, h);
  courses(f, a, b, 3.61, h);
  reveal(f, a, b, 0.169, 3.61, {
    frame: bronze,
    divisions: 2,
    plane: -0.391,
    depth: 3.4,
    blind: false,
    transom: 0.636,
  });
  for (const x of [a, b]) f.ledge(x - 0.151, x + 0.151, z, 4.673, -0.431, 0.27, pale);
  f.ledge(a - 0.145, b + 0.145, 3.411, 4.651, -0.431, 0.284, light);
  letters(f, 'CARR HALL', u, 3.75, 1.37, 0.157, 0.301, ash);
  for (const x of [u - 0.123, u + 0.123]) rod(f.at(x, 0.949, -0.314), f.at(x, 1.646, -0.314), 0.022, ash, 6);
  f.ledge(a, b, z, 0.171, -0.484, 0.283, ash);
}
function tower(f, z, h, pts) {
  const w = f.width;
  if (f.n.y < -0.94 && w > 3.8) {
    notch(f, 0, w, z, 5.951, 2.539, 4.541, 0.41);
    notch(f, 0, w, 5.951, 10.041, 6.703, 8.742, 0.406);
    notch(f, 0, w, 10.041, 13.344, 10.349, 12.422, 0.427);
    notch(f, 0, w, 13.344, h, 13.612, 15.725, 0.43);
  } else if (f.n.x > 0.96) {
    entry(f, z, 5.98, pts[0] ?? w * 0.5);
    notch(f, 0, w, 5.98, 9.51, 6.311, 8.169, 0.436);
    notch(f, 0, w, 9.51, 13.07, 9.827, 11.801, 0.422);
    notch(f, 0, w, 13.07, h, 13.532, 15.529, 0.418);
  } else if (f.n.x < -0.968 && w > 2.17) {
    notch(f, 0, w, z, 12.988, 9.367, 11.247, 0.424);
    notch(f, 0, w, 12.988, h, 13.532, 15.546, 0.424);
  } else if (f.n.y > 0.951) notch(f, 0, w, z, h, 13.541, 15.554, 0.416);
  else courses(f, 0, w, z, h);
  f.ledge(-0.062, w + 0.064, h - 0.096, h + 0.064, -0.143, 0.072, light);
}
function lowWing(f, z, h) {
  const w = f.width;
  if (f.n.y < -0.93 && w > 8.3) {
    // The low west return has a solid middle storey with a high row
    // of paired hopper windows and a line of small basement openings.
    const n = 5;
    for (let j = 0; j < n; j++) {
      const a = (w * j) / n,
        b = (w * (j + 1)) / n;
      notch(f, a, b, z, 3.31, 0.384, 1.272, 0.309, false);
      notch(f, a, b, 3.31, h, 5.885, 8.043, 0.375, false, true);
      f.ledge((a + b) * 0.5 - 0.387, (a + b) * 0.5 + 0.387, 7.085, 7.256, -0.226, 0.035, pale);
    }
  } else if (f.n.x < -0.95 && w > 8.5) {
    // Tightly spaced vertical glass blocks of the west elevation.
    const n = 9;
    for (let j = 0; j < n; j++) {
      const a = (w * j) / n,
        b = (w * (j + 1)) / n;
      notch(f, a, b, z, 5.191, 0.862, 4.813, 0.374, false);
      for (let i = 0; i < 5; i++) {
        const y = 1.487 + i * 0.662;
        f.ledge((a + b) * 0.5 - 0.385, (a + b) * 0.5 + 0.385, y, y + 0.075, -0.211, 0.042, light);
      }
      notch(f, a, b, 5.191, h, 5.723, 8.237, 0.432, false, true);
    }
  } else courses(f, 0, w, z, h);
}
function eastWing(f, z, h) {
  const w = f.width;
  if (w < 2.9) return courses(f, 0, w, z, h);
  const n = f.n.y < -0.952 && w > 28 ? 15 : Math.max(1, Math.round(w / 2.223));
  for (let i = 0; i < n; i++) {
    const a = (w * i) / n,
      b = (w * (i + 1)) / n;
    if (z < 0) {
      notch(f, a, b, z, 1.987, 0.351, 1.474, 0.36, false, true, false);
      if (i % 2 === 0 || f.n.y > -0.94) notch(f, a, b, 1.987, 5.573, 2.822, 4.874, 0.462, false, true, false);
      else courses(f, a, b, 1.987, 5.573, false);
      notch(f, a, b, 5.573, 9.489, 6.348, 8.39, 0.386, false, true, false);
    }
    notch(f, a, b, Math.max(9.489, z), h, 10.212, 12.341, 0.398, true, false, false);
    if (z > 0 && z < 9.489) courses(f, a, b, z, 9.489, false);
  }
}
export function carr(f, z, h, pts, id) {
  if (id === 139194) return; // Geodetic cap inside the upper lantern.
  if (id === 139191) return tower(f, z, h, pts);
  if (id === 139192) lowWing(f, z, h);
  else eastWing(f, z, h);
  f.ledge(-0.043, f.width + 0.044, h - 0.124, h + 0.074, -0.143, 0.089, light);
}
export function carrLantern() {
  const x = 1108.52,
    y = 165.67;
  const pt = (i, r, z = 0) =>
    v(x + r * Math.cos(((i + 0.5) * Math.PI) / 4), y + r * Math.sin(((i + 0.5) * Math.PI) / 4), z);
  for (let i = 0; i < 8; i++) {
    const ring = (r) => {
      const a = pt(i, r),
        b = pt(i + 1, r);
      return segment([b.x, b.y], [a.x, a.y]);
    };
    const slope = (z, t, r, s, m) => quad(pt(i, r, z), pt(i + 1, r, z), pt(i + 1, s, t), pt(i, s, t), m);
    slope(16.694, 16.809, 4.061, 2.667, ash);
    const drum = ring(2.667);
    if (i % 2 === 1) notch(drum, 0, drum.width, 16.777, 19.295, 16.895, 18.223, 0.367);
    else courses(drum, 0, drum.width, 16.777, 19.295);
    drum.ledge(-0.035, drum.width + 0.035, 19.258, 19.392, -0.165, 0.054, light);
    slope(19.358, 19.398, 2.667, 1.39, ash);
    const top = ring(1.398);
    top.panel(0, top.width, 19.364, 21.139, 0, limestone);
    if (i % 2 === 1) {
      const u = top.width * 0.5;
      top.wedge(u - 0.246, u + 0.246, 20.622, 20.925, 0.028, metal);
      top.panel(u - 0.246, u + 0.246, 19.464, 20.624, 0.024, bronze);
      for (let j = 0; j < 8; j++)
        top.ledge(u - 0.245, u + 0.245, 19.48 + 0.144 * j, 19.522 + 0.144 * j, 0.012, 0.061, green);
    }
    slope(21.104, 21.167, 1.522, 1.522, green);
    tri(pt(i, 1.522, 21.167), pt(i + 1, 1.522, 21.167), v(x, y, 22.441), green);
  }
  pole(x, y, 22.172, 23.294, 0.052, green, 7);
  rod(v(x - 0.233, y, 23.043), v(x + 0.233, y, 23.043), 0.047, green, 6);
  // Low wall, plaque and copper-capped light on the CR107 approach.
  B(1115.239, 161.052, 0.049, 1115.479, 169.567, 0.509, limestone);
  B(1115.196, 161.024, 0.479, 1115.536, 169.578, 0.589, light);
  B(1115.146, 165.036, 0.532, 1115.534, 165.452, 1.211, ash);
  B(1115.233, 165.138, 1.182, 1115.457, 165.369, 1.762, green);
  B(1115.188, 165.096, 1.759, 1115.496, 165.408, 2.063, pale);
  for (const [p, q] of [
    [
      [1115.16, 165.077],
      [1115.494, 165.077],
    ],
    [
      [1115.494, 165.077],
      [1115.494, 165.421],
    ],
    [
      [1115.494, 165.421],
      [1115.16, 165.421],
    ],
    [
      [1115.16, 165.421],
      [1115.16, 165.077],
    ],
  ])
    tri(v(...p, 2.051), v(...q, 2.051), v(1115.337, 165.245, 2.221), green);
  const plate = segment([1114.593, 169.375], [1113.792, 169.36]);
  plate.ledge(0, 0.8, 1.338, 2.062, -0.089, 0.038, metal);
  letters(plate, 'CARR HALL', 0.408, 1.728, 0.655, 0.076, 0.053, pale);
}
