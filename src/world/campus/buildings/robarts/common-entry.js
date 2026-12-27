// The recessed cycle area and Huron vestibule are separate volumes.
// Door axes and collision lines are those of north-robarts.js.
import { M, B, v, quad, rod, wall, lid, black, glazing } from './cast.js';
import { emitter } from '../design.js';
import { boardForm } from '../../../../engine/materials/masonry.js';

const fitting = new M(0xb2b9bb, 0.56);
const cover = new M(0x444242, 0.37);
const timber = new M(0xb48c62, 0.0218);
const plaster = new M(0xddd7c7, 1.122);
const lamp = new M(0xffdfad, 1.829);
const steel = new M(0x81898a, 0.392);
const dark = new M(0x28272a, 0.247);
const paver = new M(0xbcb7ac, 0.0222);
const frame = new M(0xa8a093, boardForm);

export function revolving(f, x) {
  for (let j = 0; j < 24; j++) {
    const a = (j * Math.PI) / 12;
    const p = (t, r, h) => f.at(x + Math.cos(t) * r, h, Math.sin(t) * r);
    const q = (t) => p(a + (t * Math.PI) / 12, 0.838, 0.19);
    rod(q(0), q(1), 0.017, steel, 5);
    if (j % 4 === 0) {
      rod(p(a, 0.791, 2.769), p(a, 0.791, 2.991), 0.017, dark, 5);
      rod(p(a, 0.816, 2.941), p(a, 0.786, 2.941), 0.022, fitting, 6);
    }
  }
  for (const s of [-1, 1]) {
    f.ledge(x + s * 0.785 - 0.024, x + s * 0.785 + 0.024, 0.157, 3.132, -0.093, 0.185, steel);
    const d = x + 0.608 * s;
    f.ledge(d - 0.027, d + 0.027, 1.123, 1.56, 0.451, 0.534, cover);
    f.ledge(d - 0.018, d + 0.018, 1.431, 1.498, 0.532, 0.541, plaster);
  }
  f.ledge(x - 0.131, x + 0.131, 2.753, 2.863, 0.734, 0.839, cover);
  f.ledge(x - 0.058, x + 0.058, 2.774, 2.802, 0.836, 0.852, lamp);
}

export function vestibule(f) {
  const w = f.width;
  for (const x of [1.832, 6.665]) {
    f.ledge(x - 0.586, x + 0.563, 2.627, 2.698, 0.094, 0.264, steel);
    f.ledge(x - 0.58, x + 0.563, 1.138, 1.175, 0.151, 0.235, fitting);
    for (const h of [1.005, 1.322]) rod(f.at(x + 0.415, h, 0.151), f.at(x + 0.415, h, 0.306), 0.019, fitting, 6);
  }
  // Bronze reveal and drum under the soffit. The triangular folds in
  // the exterior wall overhang this shorter, straight line of doors.
  f.ledge(-0.046, w + 0.043, 3.981, 4.12, -0.118, 0.759, steel);
  f.ledge(-0.071, w + 0.067, 4.112, 4.214, -0.106, 0.791, dark);
  for (let j = 0; j < 9; j++) {
    const a = (j * w) / 9,
      b = ((j + 1) * w) / 9;
    f.ledge(a + 0.009, b - 0.009, 3.953, 3.989, -0.037, 0.751, fitting);
    if (j % 2) f.ledge(a + 0.282, b - 0.282, 3.945, 3.967, 0.323, 0.453, lamp);
    f.ledge(a + 0.004, b - 0.004, 0.174, 0.209, -2.701, -1.011, dark);
  }
  f.ledge(0, w, 2.945, 3.071, -0.131, 0.101, steel);
  // A second, transparent set of leaves with the grille ceiling behind.
  for (let j = 0; j < 6; j++) {
    const x = 334.669 + j * 1.381;
    B(x, 263.553, 0.167, x + 0.053, 263.616, 4.286, fitting);
    quad(
      v(x, 263.571, 0.224),
      v(x + 1.38, 263.571, 0.224),
      v(x + 1.38, 263.571, 4.136),
      v(x, 263.571, 4.136),
      glazing(),
    );
    B(x, 263.543, 2.74, x + 1.381, 263.637, 2.813, fitting);
    if (j > 0 && j < 5) B(x, 263.494, 1.131, x + 1.373, 263.618, 1.191, fitting);
    B(x, 261.027, 4.272, x + 0.043, 264.633, 4.54, steel);
  }
  for (let k = 0; k < 14; k++) {
    const y = 260.931 + k * 0.263;
    B(334.306, y, 4.282, 342.952, y + 0.037, 4.433, steel);
  }
  B(334.346, 261.131, 0.074, 343.54, 264.693, 0.186, paver);
  B(334.653, 261.556, 0.186, 335.144, 263.311, 0.46, dark);
  for (let k = 0; k < 6; k++) {
    const x = 334.639 + k * 0.086;
    B(x, 261.532, 0.446, x + 0.076, 263.327, 0.517, timber);
  }
  emitter(f.at(4.147, 3.616, 0.381), 5.54, 89, 0xffe6bd);
}

export function apron() {
  // A continuous floor inside the footprint. No lawn behind the glass.
  const plan = [
    [334.1, 260.42],
    [331.626, 265.029],
    [331.978, 274.21],
    [337.238, 278.481],
    [337.148, 308.386],
    [333.917, 312.603],
    [334.49, 324.371],
    [347.826, 321.761],
    [347.851, 260.298],
    [342.02, 258.32],
  ];
  lid(plan, 0.162, paver);
  // Paving meets the existing public approach without interfering with
  // the grass verges along the bike racks.
  lid(
    [
      [330.268, 257.321],
      [331.733, 266.077],
      [334.17, 260.419],
      [342.052, 258.358],
      [347.86, 260.318],
      [347.866, 252.951],
    ],
    0.141,
    paver,
  );
  for (const y of [268.947, 318.773]) {
    B(336.853, y - 4.073, 0.157, 337.393, y + 4.033, 4.542, timber);
    for (let k = 0; k < 4; k++) {
      const b = y - 3.834 + 2.016 * k;
      B(336.798, b, 0.283, 336.848, b + 1.916, 3.588, k === 0 ? timber : plaster);
      B(336.649, b, 3.532, 336.813, b + 1.835, 3.619, lamp);
    }
  }
  for (const t of [279.697, 292.523, 305.622]) {
    B(336.802, t - 0.361, 2.819, 337.226, t + 0.364, 2.931, steel);
    B(336.876, t - 0.307, 2.77, 337.189, t + 0.308, 2.818, lamp);
    emitter(v(336.624, t, 2.671), 4.49, 44, 0xffe7c6);
  }
  for (let i = 0; i < 19; i++) {
    const y = 280.278 + 1.357 * i;
    B(332.538, y, 0.131, 337.109, y + 0.016, 0.142, steel);
    for (const x of [333.687, 334.567]) {
      B(x - 0.074, y - 0.054, 0.131, x + 0.076, y + 0.104, 0.173, steel);
      for (const s of [-1, 1])
        B(x + s * 0.047 - 0.009, y + 0.011, 0.163, x + s * 0.047 + 0.009, y + 0.033, 0.186, fitting);
    }
  }
  const f = wall([337.217, 278.531], [337.148, 308.322]);
  for (const t of [0.309, 1.345, 2.79, 3.789]) f.ledge(0, f.width, t, t + 0.021, 0.043, 0.077, dark);
  // A recessed grille and framed, flush service doors in the back wall.
  for (const x of [2.753, 20.131, 24.701]) {
    f.ledge(x, x + 2.097, 0.149, 2.687, 0.051, 0.13, black);
    for (let j = 0; j < 2; j++) {
      const a = x + 0.058 + j * 0.998;
      f.ledge(a, a + 0.976, 0.216, 2.614, 0.113, 0.153, cover);
      for (let i = 0; i < 6; i++) {
        const h = 0.391 + i * 0.079;
        f.ledge(a + 0.117, a + 0.836, h, h + 0.037, 0.154, 0.184, steel);
      }
      const t = a + (j ? 0.098 : 0.889);
      f.ledge(t - 0.019, t + 0.019, 1.019, 1.511, 0.157, 0.231, fitting);
    }
  }
  // Inset panels visible from the north and south ends of the bridges.
  for (const [a, b] of [
    [263.048, 276.413],
    [317.346, 323.589],
  ]) {
    const outer = wall([358.096, b], [358.096, a]);
    for (let j = 0; j < 4; j++) {
      const z = 4.853 + 4.596 * j;
      outer.ledge(0, outer.width, z - 0.284, z + 0.537, -0.195, 0.058, frame);
      outer.panel(0, outer.width, z + 0.534, z + 4.338, 0.014, glazing());
      for (let k = 0; k <= 5; k++) {
        const x = (k * outer.width) / 5;
        outer.ledge(x - 0.036, x + 0.036, z + 0.509, z + 4.34, -0.126, 0.084, fitting);
      }
      B(347.865, a, z - 0.181, 358.109, b, z + 0.066, plaster);
      for (let k = 0; k < 4; k++) {
        const x = 348.971 + k * 2.572;
        B(x, a + 1.965, z + 3.921, x + 0.131, b - 1.965, z + 4.117, lamp);
      }
    }
  }
}
