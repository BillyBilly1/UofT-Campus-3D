// Old reading room and Periodicals Room. The west tower rises out of
// OID 138714's projecting 6.79 m bay. OID 138712 is a different roof.
import { oldRoofs } from './gerstein-roofs.js';
import { ivy, anatomyParapet } from '../landscape/gerstein-garden.js';
import {
  v,
  Y,
  Z,
  M,
  B,
  face,
  quad,
  tri,
  pole,
  rod,
  pair,
  span,
  group,
  arch,
  row,
  opening,
  stone,
  seam,
  smooth,
  rubble,
  zinc,
  slate,
  lead,
  copper,
  brass,
  lamp,
  graphite,
  courses,
  handrail,
  Dice,
  mix,
  emitter,
  teak,
  steel,
} from './gerstein-detail.js';

const buff = new M(0xb7a481, 0.0212),
  lintel = new M(0x917f65, 0.0212),
  soot = new M(0x484138, 0.0212);
const angle = Math.PI / 2;
function mould(a, b, z, d = 0.213) {
  B(a, -d, z - 0.084, b, 0.051, z + 0.162, lintel);
  B(a - 0.034, -d - 0.061, z + 0.126, b + 0.034, 0.073, z + 0.214, buff);
  B(a - 0.018, -d - 0.036, z - 0.164, b + 0.018, 0.061, z - 0.061, soot);
}
function column(x, y, z, h, r) {
  pole(x, y, z, h, r, buff, 10);
  for (const [t, k] of [
    [z, 1.42],
    [z + 0.085, 1.19],
    [h - 0.163, 1.17],
    [h - 0.085, 1.52],
  ])
    pole(x, y, t, t + 0.084, k * r, lintel, 10);
  B(x - r * 1.56, y - r * 1.56, h - 0.024, x + r * 1.56, y + r * 1.56, h + 0.089, smooth);
}

function pitch(a, b, d, run, z, top) {
  const c = (a + b) * 0.5;
  for (const [x, s] of [
    [a, 1],
    [b, -1],
  ]) {
    const p = v(x, d, z),
      q = v(c, d, top);
    const u = p.add(Y.scale(run)),
      t = q.add(Y.scale(run));
    if (s === 1) quad(p, q, t, u, slate);
    else quad(p, u, t, q, slate);
    for (let i = 1; i < 21; i++) {
      const t = mix(p, q, i / 21);
      face(t.add(v(0, s === 1 ? run : 0, 0.015)), Y.scale(-s * run), v(s * 0.018, 0, 0.031), lead);
    }
    for (const j of [0, run]) rod(p.add(Y.scale(j)), q.add(Y.scale(j)), 0.102, zinc, 7);
  }
  rod(v(c, d, top + 0.012), v(c, d + run, top + 0.012), 0.104, lead, 8);
  tri(v(a, d + run, z), v(c, d + run, top), v(b, d + run, z), rubble);
}
function gable(x, r, y, z, h, eye = false, pattern = false) {
  const peak = v(x, y, h),
    edge = v(x - r, y, z),
    right = v(x + r, y, z);
  tri(edge, right, peak, pattern ? stone : rubble);
  if (!pattern) {
    for (let a = z + 0.054, i = 0; a < h - 0.21; a += 0.209, i++) {
      const w = (r * (h - a - 0.21)) / (h - z) - 0.077;
      if (w > 0.061) courses(x - w, x + w, a, a + 0.209, y, 53489 + i * 127, true);
    }
  }
  for (const p of [edge, right]) {
    const q = p.add(Y.scale(0.422)),
      up = peak.add(Y.scale(0.422));
    if (p === edge) quad(p, peak, up, q, rubble);
    else quad(p, q, up, peak, rubble);
    rod(p, peak, 0.116, stone, 6);
    rod(q, up, 0.086, seam, 6);
    for (let j = 0; j < 9; j++) {
      const a = mix(p, peak, (j + 0.015) / 9),
        b = mix(p, peak, (j + 0.98) / 9);
      const l = p === edge ? a : b,
        r = p === edge ? b : a;
      quad(
        l.sub(v(0, 0.046, 0.212)),
        r.sub(v(0, 0.046, 0.212)),
        r.sub(Y.scale(0.045)),
        l.sub(Y.scale(0.045)),
        j % 2 ? lintel : stone,
      );
    }
  }
  if (eye) {
    const z0 = z + (h - z) * 0.357;
    for (let j = 0; j < 2; j++) {
      rod(v(x, y - 0.041, z0), v(x, y - 0.118 - j * 0.056, z0), 0.646 - j * 0.124, j ? lintel : stone, 24);
    }
    rod(v(x, y - 0.174, z0), v(x, y - 0.18, z0), 0.373, soot, 24);
    for (let i = -2; i <= 2; i++) {
      const t = Math.sqrt(0.131 - (0.128 * i) ** 2);
      B(x + i * 0.128 - 0.012, y - 0.212, z0 - t, x + i * 0.128 + 0.012, y - 0.183, z0 + t, graphite);
    }
  }
  if (pattern) {
    // A diamond grid rasps across the triangular tympanum.
    for (const s of pair)
      for (let i = 0; i < 12; i++) {
        const l = v(x + s * (r - (2 * r * (i + 0.5)) / 12), y - 0.079, z + 0.012);
        const t = (i + 0.5) / 12;
        const p = v(x + s * r * (1 - t), y - 0.079, z + (h - z) * t);
        rod(l, p, 0.057, lintel, 6);
        rod(l.add(v(0, -0.045, 0)), p.add(v(0, -0.045, 0)), 0.024, buff, 5);
      }
  }
}
function oldFlight(x, d, n, run, width, z, rise) {
  B(x - width, d - 0.622, 0.068, x + width, d, z, stone);
  const a = x - width,
    b = x + width;
  for (let k = 0; k < n; k++) {
    const y = d + run * k,
      h = z + (k + 1) * rise;
    B(a, y, 0.015, b, k === n - 1 ? 0.292 : y + run, h - 0.033, rubble);
    B(a - 0.038, y - 0.031, h - 0.068, b + 0.038, k === n - 1 ? 0.283 : y + run - 0.03, h, stone);
  }
  for (const s of pair) {
    const l = x + s * (width + 0.145);
    B(l - 0.183, d - 0.036, 0.019, l + 0.183, 0.06, z + n * rise + 0.106, rubble);
    B(l - 0.212, d - 0.073, z + n * rise + 0.106, l + 0.212, 0.075, z + n * rise + 0.212, lintel);
    handrail(x + s * (width - 0.132), d + 0.039, d + (n - 1) * run, z + rise, z + n * rise, steel);
  }
}

// West tower, Commons May 2024. The frontmost archivolt has a run
// of dark rosettes. Each leaf rises from the stone and turns back to
// the boss. Small relief and the particular petal profiles are estimated.
function rose(x, y, z, r, mat) {
  const p = (i, s, d) => v(x + s * Math.cos(i * Math.PI / 6), y - d, z + s * Math.sin(i * Math.PI / 6));
  for (let i = 0; i < 12; i += 2) {
    const a = p(i, r * 0.2, r * 0.19), b = p(i - 0.81, r * 0.63, 0);
    const c = p(i, r, 0), d = p(i + 0.81, r * 0.63, 0);
    const tip = p(i, r * 0.72, r * 0.31);
    tri(a, b, tip, mat);
    tri(b, c, tip, mat);
    tri(c, d, tip, mat);
    tri(d, a, tip, mat);
  }
  rod(v(x, y + 0.012, z), v(x, y - r * 0.397, z), r * 0.239, mat, 7, r * 0.161);
}

function portalShaft(x, y) {
  column(x, y, 1.093, 4.059, 0.127);
  for (let j = 0; j < 7; j++) {
    const z = 1.387 + j * 0.378;
    pole(x, y, z, z + 0.367, 0.134, j % 3 ? stone : buff, 14);
  }
  for (const [z, t, a, b] of [
    [1.217, 1.283, 0.218, 0.164], [1.283, 1.348, 0.172, 0.134],
    [3.743, 3.776, 0.152, 0.163], [3.778, 3.999, 0.164, 0.247],
    [4.049, 4.119, 0.235, 0.274],
  ]) rod(v(x, y, z), v(x, y, t), a, stone, 12, b);
  rose(x, y - 0.219, 3.929, 0.116, buff);
  for (const side of pair)
    rod(v(x + side * 0.062, y - 0.137, 3.802), v(x + side * 0.156, y - 0.194, 3.99), 0.034, lintel, 6, 0.052);
}

function carvedDoor(x) {
  const a = x - 1.018,
    b = x + 1.018;
  B(a, 0.18, 0.09, b, 0.479, 4.109, graphite);
  for (const t of [a, x, b]) B(t - 0.048, 0.071, 1.05, t + 0.051, 0.213, 4.084, soot);
  for (const s of pair) {
    const u = x + s * 0.495;
    for (let j = 0; j < 4; j++) {
      const z = 1.491 + j * 0.679;
      B(u - 0.414, 0.126, z - 0.294, u + 0.414, 0.155, z + 0.296, steel);
      // Narrow grilles interrupt the four scroll panels at eye level.
      if (j === 1) {
        B(u - 0.417, 0.052, z + 0.091, u + 0.417, 0.155, z + 0.33, graphite);
        for (const i of [-1, 1])
          B(u + 0.132 * i - 0.017, 0.027, z + 0.112, u + 0.132 * i + 0.017, 0.076, z + 0.326, zinc);
        B(u - 0.425, 0.038, z + 0.096, u + 0.425, 0.104, z + 0.119, zinc);
      }
      for (const sign of pair)
        for (let i = 0; i < 16; i++) {
          const spiral = (i) =>
            v(
              u + sign * (0.151 + (0.185 - 0.009 * i) * Math.cos(i * 0.487)),
              0.088,
              z - (j === 1 ? 0.095 : 0) + (j === 1 ? 0.6 : 1) * (0.245 - i * 0.012) * Math.sin(i * 0.487),
            );
          rod(spiral(i), spiral(i + 1), 0.014, graphite, 4);
        }
      rod(v(u, 0.141, z - 0.063), v(u, 0.031, z - 0.063), 0.039, brass, 7);
      B(u - 0.412, 0.081, z - 0.301, u + 0.412, 0.143, z - 0.264, graphite);
      for (const sign of pair) {
        const t = u + sign * 0.427;
        B(t - 0.02, 0.071, z - 0.319, t + 0.02, 0.205, z + 0.352, graphite);
        for (const h of [-0.244, 0.175]) rod(v(t, 0.074, z + h), v(t, 0.041, z + h), 0.025, zinc, 6, 0.014);
        if (j !== 1) rose(u + sign * 0.17, 0.098, z + 0.035, 0.084, zinc);
      }
    }
    const u0 = x + s * 0.115;
    rod(v(u0, -0.013, 1.916), v(u0, -0.013, 2.413), 0.024, brass, 8);
    for (const z of [1.918, 2.397]) rod(v(u0, -0.014, z), v(u0, 0.165, z), 0.031, brass, 8);
    // The outer shaft sits below the deepest ring, stepping back inwards.
    for (let k = 0; k < 3; k++) {
      const px = x + s * (1.316 + k * 0.346), py = -0.161 - k * 0.149;
      B(px - 0.172, py + 0.026, 1.061, px + 0.172, 0.082, 4.11, lintel);
      portalShaft(px, py);
    }
    for (let j = 0; j < 8; j++) {
      const t = x + s * 1.098, z = 1.069 + j * 0.378;
      B(t - 0.091, -0.099, z, t + 0.089, 0.24, z + 0.369, j % 3 ? stone : buff);
    }
    for (let k = 0; k < 8; k++) {
      const a = Math.PI * k / 16, b = Math.PI * (k + 1) / 16;
      const p = t => v(x + s * (0.776 + 0.257 * Math.cos(t)), -0.114, 3.804 + 0.251 * Math.sin(t));
      tri(v(x + s * 1.041, -0.114, 4.061), p(a), p(b), stone);
      rod(p(a), p(b), 0.032, buff, 6);
    }
  }
  for (let k = 0; k < 4; k++)
    arch(x, -0.026, 4.106, 1.033 + k * 0.276, 0.253, 0.235 + 0.131 * k, [smooth, lintel, buff, stone][k], 19);
  for (let k = 0; k < 20; k++) {
    const at = (t) => v(x + 1.103 * Math.cos((t * Math.PI) / 20), 0.078, 4.104 + 1.103 * Math.sin((t * Math.PI) / 20));
    tri(v(x, 0.078, 4.104), at(k), at(k + 1), smooth);
  }
  B(x - 1.107, -0.115, 4.051, x + 1.107, 0.18, 4.146, stone);
  // Support behind the lantern, plus rolled trim and alternating carved blocks.
  rod(v(x, -0.279, 4.919), v(x, 0.104, 4.919), 0.028, lead, 6);
  for (const [r, y, size, m] of [[1.051, -0.275, 0.035, buff], [1.426, -0.404, 0.05, stone], [1.776, -0.536, 0.041, lintel], [2.111, -0.652, 0.049, soot]]) {
    for (let j = 0; j < 37; j++) {
      const pt = i => v(x + r * Math.cos(i * Math.PI / 37), y, 4.106 + r * Math.sin(i * Math.PI / 37));
      rod(pt(j), pt(j + 1), size, m, 6);
    }
  }
  for (let i = 0; i < 23; i++) {
    const a = Math.PI * (i + 0.5) / 23;
    const t = x + 1.977 * Math.cos(a), z = 4.106 + 1.977 * Math.sin(a);
    const y = i === 11 ? -0.779 : -0.666;
    rod(v(t, y + 0.045, z), v(t, y - 0.012, z), 0.114, soot, 10);
    rose(t, y - 0.015, z, 0.112, i % 3 ? lintel : stone);
  }
  rod(v(x, -0.276, 5.027), v(x, -0.276, 4.48), 0.021, lead, 7);
  pole(x, -0.276, 4.344, 4.682, 0.126, lamp, 8);
  for (const z of [4.322, 4.667]) pole(x, -0.276, z, z + 0.054, 0.166, graphite, 8);
  for (let j = 0; j < 6; j++) {
    const a = (j * Math.PI) / 3;
    pole(x + 0.132 * Math.cos(a), -0.276 + 0.132 * Math.sin(a), 4.343, 4.697, 0.012, steel, 5);
  }
  for (let i = 0; i < 4; i++) pole(x, -0.276, 4.72 + i * 0.035, 4.757 + i * 0.035, 0.154 - 0.031 * i, graphite, 9);
  emitter(v(x, -0.584, 4.421), 4.52, 5, 0xffe5ba, 2);
  mould(x - 2.504, x + 2.504, 6.494, 0.457);
  for (let k = -4; k <= 4; k++) {
    const u = x + k * 0.52;
    B(u - 0.259, -0.103, 6.707, u + 0.259, 0.158, 8.361, rubble);
    B(u - 0.215, -0.117, 6.766, u + 0.211, -0.074, 7.914, stone);
    column(u - 0.254, -0.369, 6.713, 7.751, 0.071);
    rose(u - 0.254, -0.495, 7.697, 0.076, stone);
    arch(u, -0.233, 7.774, 0.197, 0.083, 0.211, buff, 11);
    arch(u, -0.223, 7.774, 0.28, 0.041, 0.257, lintel, 11);
    for (let h = 0; h < 7; h++) {
      const a = (h * Math.PI) / 6;
      rod(
        v(u + 0.25 * Math.cos(a), -0.433, 7.774 + 0.25 * Math.sin(a)),
        v(u + 0.25 * Math.cos(a), -0.473, 7.774 + 0.25 * Math.sin(a)),
        0.019,
        smooth,
        5,
      );
    }
  }
  column(x + 2.342, -0.369, 6.713, 7.751, 0.071);
  mould(x - 2.541, x + 2.541, 8.358, 0.306);
  gable(x, 2.652, -0.311, 8.51, 10.955, false, true);
}
function lanternSide(w, front) {
  const x = w / 2;
  if (front) {
    B(0, 0, -0.14, x - 1.018, 0.612, 13.918, rubble);
    B(x + 1.018, 0, -0.14, w, 0.612, 13.918, rubble);
    B(x - 1.018, 0.129, 4.02, x + 1.018, 0.598, 13.928, rubble);
    for (const [a, b] of [
      [0, x - 1.02],
      [x + 1.02, w],
    ])
      courses(a, b, 0.136, 13.826, 0, 111 + Math.floor(a * 37), true);
    courses(x - 1.02, x + 1.02, 8.665, 13.884, 0.128, 1704, true);
    oldFlight(x, -2.736, 6, 0.318, 1.238, 0.17, 0.15);
    carvedDoor(x);
    ivy(x + 2.426, -0.311, 0.389, 1.918, 8.316, 932);
    ivy(x + 1.637, -0.567, 1.248, 0.981, 6.289, 125);
    ivy(x + 0.807, -0.483, 5.289, 1.681, 1.594, 123);
    ivy(x + 1.527, -0.684, 3.263, 1.394, 3.645, 639);
    ivy(x + 2.455, -0.471, 4.676, 2.017, 2.436, 795);
    ivy(x - 0.081, -0.743, 5.417, 1.926, 1.347, 477);
    ivy(x - 0.918, -0.601, 4.994, 1.201, 1.419, 817);
  } else {
    B(0, 0, -0.16, w, 0.386, 13.926, rubble);
    courses(0, w, 0.119, 13.95, 0, 15117, true);
    rod(v(x, -0.051, 11.723), v(x, -0.123, 11.723), 0.57, buff, 22);
    rod(v(x, -0.123, 11.723), v(x, -0.131, 11.723), 0.408, soot, 22);
  }
  mould(-0.041, w + 0.041, 14, 0.229);
  const dice = new Dice(531);
  for (let j = 0; j < 2; j++) {
    const u = (j + 0.5) * w * 0.5;
    const a = u - w * 0.25,
      b = u + w * 0.25;
    row(a, b, 0, 14.14, 19.48, 2, 0.51, 14.949, 18.011, rubble, buff, true, 1);
    for (const [l, r] of [
      [a, u - w * 0.125 - 0.266],
      [u - w * 0.125 + 0.266, u + w * 0.125 - 0.266],
      [u + w * 0.125 + 0.266, b],
    ])
      courses(l, r, 14.139, 19.479, 0, 91 + j + Math.round(l * 55), true);
    // Pale tympanum in the shadow of the outer arch, closing only the
    // space above the pair of upper windows.
    for (let i = 0; i < 18; i++) {
      const p = t => v(u + 1.274 * Math.cos(t * Math.PI / 18), -0.115, 17.322 + 1.264 * Math.sin(t * Math.PI / 18));
      if (p(i).z > 18.06 && p(i + 1).z > 18.06)
        quad(v(p(i + 1).x, -0.115, 18.06), v(p(i).x, -0.115, 18.06), p(i), p(i + 1), smooth);
    }
    // Paired narrow lights inside a second, concentric blind arch.
    for (let t = 0; t < 3; t++)
      arch(u, -0.065, 17.301, 1.242 + t * 0.135, 0.133, 0.188 + t * 0.049, t === 1 ? lintel : stone, 17);
    for (const s of pair) {
      column(u + s * 1.272, -0.193, 14.341, 17.311, 0.105);
      for (let k = 0; k < 9; k++) {
        const xl = u + s * 1.457,
          z = 14.329 + k * 0.334;
        B(xl - 0.124, -0.327, z, xl + 0.123, 0.012, z + 0.318, new M(dice.tint(0x87735c, 0.11), 0.0212));
      }
    }
    column(u, -0.237, 14.792, 17.618, 0.127);
  }
  B(-0.042, -0.076, 19.467, w + 0.042, 0.201, 20.065, rubble);
  for (let k = 0; k < 12; k++) {
    const a = ((k + 0.5) * w) / 12;
    B(a - 0.123, -0.321, 19.374, a + 0.122, 0.101, 19.852, lintel);
    B(a - 0.149, -0.426, 19.694, a + 0.149, 0.107, 19.916, stone);
  }
  mould(-0.362, w + 0.362, 19.959, 0.404);
  for (const z of [20.406, 20.503]) rod(v(0.081, -0.249, z), v(w - 0.081, -0.249, z), 0.021, graphite, 5);
  for (let j = 0; j <= 6; j++) {
    const t = 0.132 + (w - 0.264) * j / 6;
    rod(v(t, -0.246, 20.159), v(t, -0.246, 20.555), 0.022, steel, 5);
  }
}

function tower() {
  const a = [738.34, -101.09],
    b = [738.2, -107.88],
    c = [745.048, -107.833],
    d = [745.127, -101.22];
  for (const [i, corner] of [a, b, c, d].entries()) span(corner, [b, c, d, a][i], (w) => lanternSide(w, i === 0));
  const apex = v(741.68, -104.515, 25.93);
  const ends = [
    v(737.878, -100.76, 20.184),
    v(737.746, -108.297, 20.184),
    v(745.481, -108.252, 20.184),
    v(745.558, -100.747, 20.184),
  ];
  B(737.806, -108.271, 20.076, 745.531, -100.772, 20.198, lead);
  for (let j = 0; j < 4; j++) {
    const p = ends[j],
      q = ends[(j + 1) % 4];
    tri(p, q, apex, slate);
    rod(p, apex, 0.062, zinc, 7);
    for (let k = 1; k < 28; k++) {
      const a = mix(p, apex, k / 28),
        b = mix(q, apex, k / 28);
      face(a, b.sub(a), Z.scale(0.024), zinc);
    }
  }
  pole(apex.x, apex.y, 25.82, 26.58, 0.051, copper, 9);
  for (const [z, r, h, t] of [
    [25.653, 0.198, 0.398, 0.064],
    [26.094, 0.031, 0.152, 0.119],
    [26.246, 0.119, 0.178, 0.031],
    [26.411, 0.052, 0.282, 0.008],
  ])
    rod(v(apex.x, apex.y, z), v(apex.x, apex.y, z + h), r, copper, 10, t);
}

function relief(x, w, z, h, n, sill, high, glass, rounded, seed = 18) {
  const step = w / n;
  for (let j = 0; j < n; j++) {
    const a = x - w / 2 + j * step,
      b = a + step,
      t = (a + b) / 2;
    B(a, 0, z, t - glass / 2, 0.4, h, rubble);
    B(t + glass / 2, 0, z, b, 0.4, h, rubble);
    B(t - glass / 2, 0, z, t + glass / 2, 0.398, sill, rubble);
    const l = t - glass * 0.5,
      r = t + glass * 0.5;
    const key = seed * 383 + j * 41 + Math.round(1047 * high + 41 * a);
    courses(a, l, z, h, 0, key, true);
    courses(r, b, z, h, 0, key + 7, true);
    courses(l, r, z, sill - 0.095, 0, key + 19, true);
    courses(l, r, high + 0.128, h, 0, key + 21, true);
    opening(t, 0, sill, high, glass, h, rubble, buff, rounded, 1, j + seed);
    // Slim sash, putty edge and return blocks, recessed into the fieldstone.
    const top = high - (rounded ? glass / 2 : 0);
    for (const u of [l + 0.055, r - 0.055]) B(u - 0.021, 0.11, sill, u + 0.021, 0.151, top, stone);
    B(l, 0.107, sill + (top - sill) * 0.51 - 0.023, r, 0.123, sill + (top - sill) * 0.51 + 0.023, stone);
    if (!rounded || glass < 1.13) {
      for (const s of pair) {
        const t0 = t + s * (glass / 2 + 0.067);
        B(t0 - 0.065, -0.047, sill, t0 + 0.065, 0.157, top, lintel);
        for (let j = 0; j < (top - sill) / 0.384 - 1; j += 2) {
          const u = sill + j * 0.384;
          B(t0 - 0.073, -0.059, u, t0 + 0.072, 0.076, u + 0.372, buff);
        }
      }
    }
    if (rounded && glass > 1.13) {
      arch(t, -0.072, high - glass / 2, glass / 2 + 0.146, 0.094, 0.118, lintel, 13);
      for (const s of pair) column(t + s * (glass / 2 + 0.127), -0.118, sill, high - glass / 2, 0.088);
    }
  }
}

function periodicals(w) {
  const x = w / 2;
  const bay = 2.013;
  for (const s of pair) {
    const u = x + s * 1.314;
    relief(u, 2.628, -0.081, 2.217, 1, 0.305, 1.829, 1.286, false);
    for (const [a, z, h] of [
      [2.628, -0.081, 2.217],
      [bay * 1.5, 2.217, 10.972],
    ]) {
      const l = s < 0 ? 0 : x + a,
        r = s < 0 ? x - a : w;
      B(l, 0, z, r, 0.464, h, rubble);
      courses(l, r, z, h, 0, 12080 + Math.floor(l * 71 + z * 32), true);
    }
  }
  mould(0, w, 2.18);
  relief(x, bay * 3, 2.217, 7.427, 3, 2.943, 6.973, 1.534, true);
  // The three main arches meet over a single set of paired shafts.
  for (let j = -1; j <= 1; j++) {
    const t = x + j * bay;
    arch(t, -0.048, 6.209, 0.947, 0.129, 0.236, stone, 17);
    for (let k = 0; k < 4; k++) B(t - 0.602, 0.662, 4.916 + 0.421 * k, t + 0.603, 0.81, 4.962 + 0.421 * k, lamp);
  }
  for (let i = -1.5; i < 2; i++) column(x + bay * i, -0.159, 2.936, 6.149, 0.127);
  mould(x - 3.68, x + 3.68, 7.491, 0.28);
  relief(x, bay * 3, 7.427, 10.972, 3, 8.041, 10.395, 0.994, false);
  for (const s of pair) {
    const t = x + s * (x - 0.388);
    B(t - 0.336, -0.293, 0.158, t + 0.336, 0.209, 11.317, rubble);
    courses(t - 0.335, t + 0.336, 0.274, 11.285, -0.292, s < 0 ? 450 : 392, true);
  }
  gable(x, x, -0.087, 10.971, 14.634, true);
  pitch(-0.038, w + 0.038, 0.113, 21.091, 10.999, 14.658);
}

function turret() {
  const x = 751.025,
    y = -128.781,
    r = 2.646;
  const at = (a, r, z = 0) => v(x + r * Math.cos(a), y + r * Math.sin(a), z);
  for (let k = 0; k < 12; k++) {
    const a = angle + (k * angle) / 6,
      b = a + angle / 6,
      p = at(a, r),
      q = at(b, r);
    span([p.x, p.y], [q.x, q.y], (w) => {
      if (k % 3 === 1) {
        relief(w / 2, w, -0.072, 3.642, 1, 0.81, 2.97, 0.731, false);
        relief(w / 2, w, 3.642, 7.745, 1, 4.212, 7.352, 0.761, true);
      } else {
        B(0, 0, -0.091, w, 0.372, 7.745, rubble);
        courses(0, w, 0.145, 7.59, 0, 4410 + k, true);
      }
      mould(0, w, 7.581, 0.171);
    });
  }
  rod(v(x, y, 7.739), v(x, y, 10.398), 2.839, slate, 28, 0.117);
  for (let k = 0; k < 14; k++)
    rod(at((k * Math.PI) / 7, 2.833, 7.784), at((k * Math.PI) / 7, 0.122, 10.386), 0.032, zinc, 5);
  pole(x, y, 10.188, 10.78, 0.086, copper, 8);
}

function southEnd(w) {
  const x = w / 2;
  relief(x, w, -0.086, 2.203, 7, 0.309, 1.774, 1.061, false);
  mould(0, w, 2.201);
  for (const [a, b, n] of [
    [0, 6.46, 2],
    [6.46, 14.53, 3],
    [14.53, w, 2],
  ]) {
    const g = a === 6.46;
    relief((a + b) / 2, b - a, 2.203, 7.076, n, 2.993, g ? 6.429 : 6.024, 1.251, true);
    relief((a + b) / 2, b - a, 7.076, 10.986, n, 7.706, g ? 10.652 : 10.172, 1.196, g, 13);
    if (g) {
      gable((a + b) / 2, (b - a) / 2, -0.167, 10.986, 14.206);
      pitch(a, b, 0.072, 5.043, 10.986, 14.216);
      for (const t of [a, b]) B(t - 0.189, -0.331, 1.991, t + 0.186, 0.241, 11.155, rubble);
    } else mould(a, b, 10.894);
  }
  for (const x of [4.924, 16.341]) rod(v(x, -0.215, 0.209), v(x, -0.215, 10.767), 0.067, lead, 8);
}

function readingWing() {
  span([739.884, -107.811], [740.09, -121.49], (w) => {
    ivy(0.65, -0.107, 0.164, 1.24, 9.081, 3964);
    ivy(1.458, -0.202, 4.871, 3.229, 2.448, 955);
    ivy(3.946, -0.184, 0.229, 0.878, 6.841, 993);
    ivy(3.028, -0.185, 5.681, 3.058, 1.655, 917);
    const a = 7.706,
      c = (w + a) * 0.5;
    relief(a * 0.5, a, -0.136, 7.143, 2, 1.412, 4.213, 1.42, true);
    relief(a * 0.5, a, 7.143, 11.474, 3, 7.601, 10.252, 1.259, true);
    relief(c, w - a, -0.13, 6.272, 2, 1.642, 4.972, 1.381, true);
    relief(c, w - a, 6.272, 11.471, 3, 7.274, 10.355, 1.203, true);
    mould(0, w, 11.351);
    gable(c, (w - a) * 0.5, -0.184, 11.47, 14.109, true);
    pitch(a, w, 0.06, 8.294, 11.49, 14.121);
    B(0, 0.419, 11.464, w, 8.273, 11.597, slate);
    // Continuous roof, with a ridge parallel to the library facade.
    B(0, 0.12, 11.46, w, 8.362, 11.587, slate);
  });
  span([740.09, -121.49], [747.83, -121.534], (w) => {
    relief(w / 2, w, -0.28, 6.109, 3, 1.155, 4.618, 1.313, true);
    relief(w / 2, w, 6.109, 11.475, 3, 7.208, 10.359, 1.31, true);
    mould(0, w, 11.402);
    const a = v(0, 0.163, 11.56),
      b = v(w, 0.163, 11.56);
    const c = v(w / 2, 3.224, 13.657),
      d = v(w / 2, 13.702, 13.657);
    tri(a, b, c, slate);
    quad(a, c, d, a.add(Y.scale(13.6)), slate);
    quad(c, b, b.add(Y.scale(13.6)), d, slate);
    for (const p of [a, b, d]) rod(c, p, 0.082, zinc, 7);
  });
  // The middle bay is recessed by more than ten metres at the stairs.
  span([750.43, -120.31], [750.339, -137.512], (w) => {
    for (let j = 0; j < 2; j++) {
      const a = j ? 10.715 : 0,
        b = j ? w : 6.411;
      for (let k = 0; k < 3; k++)
        relief((a + b) / 2, b - a, k * 2.321, 2.321 * (k + 1), 4, k * 2.321 + 0.278, k * 2.321 + 2.014, 0.822, k === 2);
    }
    B(6.411, 0.275, -0.24, 10.715, 0.774, 7.002, rubble);
    relief(w / 2, w, 6.963, 11.563, 8, 7.666, 10.753, 0.879, true);
    mould(0, w, 11.477);
    B(13.532, -0.074, 0.166, 15.849, 0.271, 3.984, teak);
    for (let i = 0; i < 16; i++) B(13.586 + i * 0.138, -0.086, 1.644, 13.61 + i * 0.138, -0.036, 3.902, lead);
    oldFlight(14.691, -3.969, 10, 0.306, 1.369, 0.166, 0.148);
  });
  for (const [a, b] of [
    [
      [747.83, -121.53],
      [747.86, -120.29],
    ],
    [
      [747.86, -120.29],
      [750.43, -120.31],
    ],
    [
      [750.37, -137.51],
      [745.18, -137.48],
    ],
  ])
    span(a, b, (w) => {
      B(0, 0, -0.063, w, 0.492, 11.58, rubble);
      courses(0, w, 0.106, 11.462, 0, Math.round(w * 113), true);
    });
  turret();
  // The framed lantern above the restored reading room is built with
  // the trusses in gerstein-hall.js, leaving a real opening in this lid.
  span([745.18, -137.48], [745.12, -148.3], periodicals);
  span([745.12, -148.3], [766.2, -148.42], southEnd);
  span([766.2, -148.42], [766.19, -137.56], (w) => {
    gable(w * 0.5, w * 0.5, -0.041, 10.956, 14.671);
    relief(w * 0.5, w, -0.078, 10.956, 3, 3.211, 7.26, 1.151, true);
  });
}

export function oldLibrary() {
  group('Gerstein / Old Library, west tower and Periodicals Room');
  tower();
  readingWing();
  anatomyParapet();
  // Stepped rear of the original stacks and basement link.
  const edges = [
    [766.22, -144.94],
    [768.95, -144.96],
    [768.96, -143.35],
    [773.94, -143.38],
    [773.95, -141.71],
    [779.03, -141.73],
    [779.16, -119.43],
    [781.34, -119.44],
  ];
  for (let i = 1; i < edges.length; i++)
    span(edges[i - 1], edges[i], (w) => {
      if (w > 4.224) {
        const n = Math.max(2, Math.round(w / 2.725));
        relief(w / 2, w, -0.171, 5.981, n, 1.042, 4.88, 1.175, true);
        relief(w / 2, w, 5.981, 11.879, n, 7.006, 10.992, 1.212, true);
      } else B(0, 0, -0.17, w, 0.553, 11.881, rubble);
      mould(0, w, 11.692, 0.125);
      B(0, 0, 11.859, w, 3.071, 12.049, slate);
    });
  B(764.59, -141.611, 11.82, 778.98, -118.914, 12.058, slate);
  B(750.491, -137.592, 11.403, 766.214, -120.1, 11.56, slate);
  B(745.199, -148.282, 10.862, 766.158, -137.462, 10.998, slate);
  B(747.526, -120.423, 11.516, 750.672, -107.675, 11.603, slate);
  B(744.882, -120.34, 9.636, 748.619, -101.013, 11.582, rubble);
  B(764.426, -120.34, 9.636, 782.178, -101.013, 11.582, rubble);
  B(748.601, -120.34, 9.636, 764.431, -118.221, 11.582, rubble);
  B(775.373, -119.62, 0.078, 781.319, -119.387, 11.87, rubble);
  B(745.021, -120.434, 11.583, 748.645, -101.123, 11.849, slate);
  B(764.398, -120.434, 11.583, 782.399, -101.123, 11.849, slate);
  B(748.614, -120.434, 11.583, 764.454, -118.123, 11.849, slate);
  oldRoofs();
}
