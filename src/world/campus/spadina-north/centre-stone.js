import {
  B,
  v,
  quad,
  panel,
  rod,
  stone,
  cream,
  timber,
  sill,
  brass,
  bronze,
  ash,
  plum,
  redbrick,
  white,
  iron,
  slate,
  lead,
  glazing,
  sash,
  russet,
  lamp,
  archCourse,
  inscription,
  zinc,
} from './parts.js';
import { fanlight, hood, quoin, pairDoors } from './joinery.js';

// 16 Spadina, deep-set timber doors behind the dressed stone entrance.
export function sixteenPortal(x, m) {
  const spring = 3.773,
    depth = 0.572,
    r = 1.137;
  pairDoors(x, 2 * r, 1.34, spring - 1.34, depth, timber, bronze);
  fanlight(x, r, spring, 0.493, 4.71, m, bronze, depth, 7);
  archCourse(x, -0.08, spring, r + 0.119, 0.578, 0.272, sill, 19);
  hood(
    x,
    -0.06,
    spring,
    r,
    0.493,
    [
      [0, -0.49],
      [0, 0.013, stone],
      [0.043, 0.061, sill],
      [0.07, 0.065, cream],
      [0.096, 0.012, stone],
      [0.136, 0.012, sill],
    ],
    24,
  );
  hood(
    x,
    -0.01,
    spring,
    r + 0.394,
    0.855,
    [
      [0, 0.018],
      [0.01, 0.182, stone],
      [0.063, 0.182, sill],
      [0.097, 0.104, cream],
      [0.102, -0.018, stone],
    ],
    20,
  );
  for (const s of [-1, 1]) {
    const u = x + s * 1.351;
    quoin(u - 0.159, u + 0.159, -0.051, 1.343, 3.78, sill, 7, 0.115);
    B(u - 0.194, -0.288, 1.332, u + 0.194, 0.059, 1.676, stone);
    B(u - 0.212, -0.292, 1.63, u + 0.213, 0.091, 1.699, sill);
    B(u - 0.196, -0.264, 3.682, u + 0.197, 0.086, 3.798, sill);
    B(u - 0.212, -0.275, 3.657, u + 0.212, 0.051, 3.698, cream);
    for (const [dx, d, w] of [
      [1.106, -0.064, 0.049],
      [1.167, -0.139, 0.035],
      [1.533, -0.143, 0.027],
    ]) {
      const a = x + s * dx;
      B(a - w, d, 1.672, a + w, 0.046, 3.688, stone);
    }
  }
  B(x - 1.449, -0.238, 4.582, x + 1.449, 0.11, 4.945, stone);
  B(x - 1.482, -0.267, 4.919, x + 1.482, 0.043, 4.99, cream);
  panel(x - 1.381, x + 1.381, -0.247, 4.627, 4.891, sill);
  inscription('NATIVE CANADIAN CENTRE', x - 1.308, -0.265, 4.679, 2.616, 0.156, bronze);
  B(x - 1.03, -0.918, 1.341, x + 1.03, -0.096, 1.352, ash);
  for (let j = 0; j < 15; j++) panel(x - 0.902 + j * 0.119, x - 0.857 + j * 0.119, 0.233, 1.37, 1.415, bronze);
}
// The central entrance bay has narrow paired steel doors visible through
// the old brick vestibule; the left portal remains in deep shadow.
export function stationDoors(a, b, index) {
  const x = (a + b) / 2,
    r = (b - a) * 0.5,
    depth = index === 0 ? 0.734 : 0.415,
    z = 2.438;
  if (index === 0) {
    pairDoors(x, b - a, 0.199, z - 0.199, depth, bronze, iron, brass);
    B(a - 0.118, -0.042, 0.134, a - 0.052, 0.037, 2.311, stone);
    B(b + 0.438, -0.089, 1.29, b + 0.882, 0.016, 1.511, bronze);
    inscription('85', b + 0.535, -0.105, 1.348, 0.175, 0.114, cream);
  } else if (index === 1) {
    // Paired satin-aluminium subway doors below the deep arched recess.
    B(a, 0.001, 0.102, b, 3.611, 0.208, sill);
    B(a, 0.001, z - 0.03, b, 3.611, z + 0.017, stone);
    for (const u of [a, b]) B(u - 0.035, 0.001, 0.173, u + 0.035, 3.623, z, redbrick);
    B(a, 3.428, 0.177, b, 3.526, z, iron);
    B(a + 0.064, 2.822, 0.324, b - 0.064, 3.409, 1.282, slate);
    for (const u of [x - 0.461, x + 0.46]) {
      B(u - 0.085, 1.148, 2.391, u + 0.084, 1.864, 2.422, lamp);
      B(u - 0.063, 2.744, 0.159, u + 0.068, 2.866, 1.467, zinc);
    }
    for (const s of [-1, 1]) {
      const l = s < 0 ? a : x,
        u = l + r;
      for (const t of [l, u]) B(t - 0.043, depth - 0.067, 0.206, t + 0.042, depth + 0.048, z, white);
      for (const [lo, hi] of [
        [0.213, 0.354],
        [0.931, 1.109],
        [2.132, 2.327],
      ])
        B(l, depth - 0.069, lo, u, depth + 0.089, hi, white);
      for (const [lo, hi] of [
        [0.343, 0.951],
        [1.09, 2.147],
      ]) {
        for (const j of [l + 0.051, u - 0.052])
          B(j - 0.017, depth - 0.044, lo, j + 0.017, depth + 0.066, hi, iron);
        panel(l + 0.067, u - 0.064, depth - 0.049, lo + 0.034, hi - 0.037, glazing(-7));
      }
      const h = x + s * 0.123;
      B(h - 0.026, depth - 0.154, 1.152, h + 0.026, depth - 0.118, 1.688, zinc);
      for (const t of [1.144, 1.648]) B(h - 0.024, depth - 0.144, t, h + 0.024, depth - 0.028, t + 0.038, zinc);
    }
  } else {
    // The right opening belongs to the lower wing. It is a barred window
    // with a masonry sill, not an additional pair of station doors.
    B(a, -0.013, 0.121, b, 0.347, 0.899, redbrick);
    B(a - 0.079, -0.142, 0.797, b + 0.078, 0.241, 0.937, stone);
    sash(a + 0.03, b - 0.028, 0, 0.932, z, 2, cream, true);
    for (let j = 1; j < 12; j++) {
      const u = a + (j * (b - a)) / 12;
      panel(u - 0.009, u + 0.009, -0.018, 0.947, z, lead);
    }
    for (const hi of [1.216, 1.643, 2.034]) panel(a, b, -0.026, hi, hi + 0.022, lead);
    for (const u of [a, b]) B(u - 0.049, -0.043, 0.924, u + 0.049, 0.166, z, cream);
  }
  fanlight(x, r, z, 0.314, 3.57, redbrick, bronze, depth, 5);
  hood(
    x,
    0.007,
    z,
    r,
    0.314,
    [
      [0, -0.291],
      [0.007, 0.027, bronze],
      [0.061, 0.048, iron],
      [0.077, -0.014, redbrick],
    ],
    14,
  );
  archCourse(x, -0.014, z, r + 0.065, 0.374, 0.214, redbrick, 15);
  for (const s of [-1, 1]) {
    const u = x + s * (r + 0.198);
    B(u - 0.123, -0.104, 0.155, u + 0.124, 0.069, 3.38, redbrick);
    B(u - 0.166, -0.148, 0.155, u + 0.167, 0.041, 0.412, stone);
    B(u - 0.145, -0.151, 2.381, u + 0.146, 0.086, 2.476, stone);
    for (let i = 0; i < 5; i++)
      B(u - 0.121, -0.121, 0.419 + i * 0.402, u + 0.122, -0.102, 0.442 + i * 0.402, plum);
    if (index !== 1) continue;
    const y = depth - 0.049;
    B(x + s * 0.219 - 0.106, y, 0.462, x + s * 0.219 + 0.106, y + 0.014, 0.677, iron);
    panel(x + s * 0.219 - 0.093, x + s * 0.219 + 0.093, y - 0.012, 0.485, 0.638, white);
    for (let j = 0; j < 3; j++)
      panel(x + s * 0.219 - 0.067, x + s * 0.219 + 0.067, y - 0.019, 0.522 + j * 0.035, 0.535 + j * 0.035, slate);
  }
  if (index !== 2) B(a - 0.061, -0.132, 0.16, b + 0.061, depth + 0.054, 0.21, zinc);
  if (index === 1) {
    B(b + 0.346, -0.153, 1.012, b + 0.529, 0.044, 1.323, bronze);
    B(b + 0.371, -0.165, 1.144, b + 0.503, -0.14, 1.297, slate);
    panel(b + 0.379, b + 0.493, -0.169, 1.257, 1.277, cream);
  }
}
export function stationLights(x, r, z, hi, wall, h) {
  fanlight(x, r, hi, 0.407, h, wall, cream, 0.126, 5);
  archCourse(x, -0.029, hi, r + 0.041, 0.451, 0.126, stone, 13);
  hood(
    x,
    -0.018,
    hi,
    r + 0.18,
    0.583,
    [
      [0, 0.016],
      [0.033, 0.058, stone],
      [0.068, -0.012, cream],
    ],
    12,
  );
  for (const u of [x - r - 0.043, x + r + 0.043]) B(u - 0.047, -0.045, z, u + 0.047, 0.055, hi + 0.024, stone);
  B(x - 0.022, 0.017, z, x + 0.022, 0.127, hi, white);
  B(x - r, 0.017, z + 0.907, x + r, 0.127, z + 0.949, white);
  for (const s of [-1, 1])
    for (let j = 0; j < 3; j++) {
      const cx = x - r + ((j + 0.5) * r * 2) / 3;
      rod(v(cx - r * 0.307 * s, -0.027, hi - 0.581), v(cx + r * 0.307 * s, -0.027, hi - 0.011), 0.014, cream, 4);
    }
}
export function porchGardens(x, z, base) {
  const top = z + 2.284;
  pairDoors(x, 1.666, z, 2.284, 0.378, bronze, timber);
  fanlight(x, 0.833, top, 0.414, z + 2.794, stone, brass, 0.377, 7);
  archCourse(x, -0.074, top, 0.924, 0.492, 0.243, sill, 15);
  hood(
    x,
    -0.106,
    top,
    0.838,
    0.414,
    [
      [0, 0],
      [0.04, 0.074, stone],
      [0.072, 0.064, cream],
      [0.096, 0, sill],
    ],
    22,
  );
  for (const s of [-1, 1]) {
    const a = x + s * 1.037;
    quoin(a - 0.161, a + 0.161, -0.039, z, top, sill, 6, 0.127);
    B(a - 0.209, -0.197, z, a + 0.209, 0.076, z + 0.31, stone);
    B(a - 0.21, -0.208, top - 0.109, a + 0.211, 0.063, top + 0.027, sill);
    const b = x + s * 1.379;
    B(b - 0.079, -0.128, z + 1.723, b + 0.079, -0.002, z + 2.082, iron);
    B(b - 0.086, -0.197, z + 1.771, b + 0.087, -0.121, z + 2.042, cream);
  }
  B(x - 0.398, -0.264, top + 0.588, x + 0.398, -0.016, top + 0.911, bronze);
  inscription(base ? '41' : '45', x - 0.151, -0.278, top + 0.63, 0.303, 0.205, cream);
}

// Gash House has a panel of alternating half-round shingles. Cut rows
// around the attic triplet and taper their ends to the two verge boards.
export function fishscale() {
  const face = (x, y, z) => v(x, y, z);
  for (let j = 0; j < 18; j++) {
    const z = 6.467 + j * 0.194,
      half = 3.605 - j * 0.195;
    for (let k = -16; k < 17; k++) {
      const x = 3.83 + (k + (j % 2) * 0.5) * 0.234;
      if (Math.abs(x - 3.83) + 0.112 > half || (Math.abs(x - 3.83) < 1.54 && z > 6.58 && z < 8.54)) continue;
      const a = face(x - 0.113, -0.169, z + 0.213),
        b = face(x + 0.113, -0.169, z + 0.213);
      const c = face(x + 0.113, -0.193, z + 0.068),
        d = face(x - 0.113, -0.193, z + 0.068);
      const mat = j % 3 === 1 ? redbrick : russet;
      quad(a, d, c, b, mat);
      quad(d, face(x - 0.063, -0.194, z + 0.007), face(x + 0.063, -0.194, z + 0.007), c, mat);
      quad(
        face(x - 0.063, -0.194, z + 0.007),
        face(x - 0.063, -0.152, z + 0.005),
        face(x + 0.063, -0.152, z + 0.005),
        face(x + 0.063, -0.194, z + 0.007),
        plum,
      );
    }
  }
  for (const s of [-1, 1]) {
    rod(v(3.831 + s * 3.921, -0.349, 6.41), v(3.831, -0.349, 10.286), 0.069, cream, 5);
    rod(v(3.831 + s * 3.764, -0.321, 6.459), v(3.831, -0.321, 10.154), 0.041, sill, 4);
  }
}
