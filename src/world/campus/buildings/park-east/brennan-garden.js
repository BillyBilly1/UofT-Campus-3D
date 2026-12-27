// The 1939 garden plan curves a dry-stone retaining wall around the SW
// corner. Newer views retain the bank and the open path under the high windows.
import { B, M, v, segment, plate, letters, metal, light } from './common.js';
import { Dice } from '../design.js';
import { housesPlace, Hosta, Box, Hydrangea, Lily, Violet, Spirea, Yew } from '../../landscape/house-flora.js';
import { block } from '../../../../engine/geometry/context.js';
const randomStone = [0x736554, 0x8c7d67, 0x988b70, 0x897b69, 0xa69679].map((c) => new M(c, 0.0212));
const soil = new M(0x605139, 0.0217),
  edge = new M(0xb2a287, 0.0212);
function bed(path, h, seed) {
  const rng = new Dice(seed);
  plate(path, h - 0.056, soil);
  for (let i = 0; i < path.length; i++) {
    const f = segment(path[i], path[(i + 1) % path.length]),
      w = f.width;
    f.ledge(0, w, 0.061, h - 0.043, -0.292, 0, randomStone[0]);
    f.ledge(-0.027, w + 0.023, h - 0.069, h + 0.014, -0.271, 0.103, edge);
    const rows = Math.ceil((h - 0.114) / 0.125);
    for (let j = 0; j < rows; j++)
      for (let x = 0; x < w - 0.029; ) {
        const b = Math.min(w, x + rng.sample(0.391, 0.94)),
          z = 0.1 + (j * (h - 0.164)) / rows;
        f.ledge(
          x + 0.005,
          b - 0.006,
          z,
          z + (h - 0.164) / rows - 0.009,
          -0.002,
          rng.sample(0.015, 0.073),
          rng.pick(randomStone),
        );
        x = b;
      }
    if (Math.min(f.o.y, f.at(w, 0).y) < 256 && w > 2.12) {
      for (let u = 0.338; u < w - 0.18; u += 0.439) {
        const p = f.at(u, h - 0.066, -rng.sample(0.321, 0.525));
        housesPlace(
          rng.pick([Lily, Violet, Hosta, Hosta]),
          p,
          rng.sample(-3, 3),
          rng.sample(0.78, 1.18),
          rng.sample(0.74, 1.14),
        );
      }
    }
  }
}
export function brennanGarden() {
  bed(
    [
      [1188.06, 252.601],
      [1183.31, 252.93],
      [1181.53, 253.6],
      [1180.24, 255.17],
      [1179.87, 257.19],
      [1180.93, 263.89],
      [1182.32, 263.85],
      [1182.305, 257.79],
      [1185.62, 257.71],
      [1185.63, 257.12],
      [1187.95, 255.65],
    ],
    0.783,
    1939,
  );
  bed(
    [
      [1213.46, 253.578],
      [1204.535, 252.694],
      [1198.087, 252.693],
      [1191.985, 252.557],
      [1191.987, 255.827],
      [1194.511, 257.078],
      [1194.617, 258.271],
      [1213.495, 258.201],
    ],
    0.766,
    3854,
  );
  for (const b of [
    [1182.11, 252.84, 1188.08, 257.212],
    [1180.484, 254.86, 1182.21, 261.427],
    [1191.974, 252.683, 1207.148, 257.268],
    [1207.096, 253.639, 1213.566, 257.784],
  ])
    block(...b);
  const rng = new Dice(1882);
  // Use the garden meshes directly. The trail planter normally rejects
  // shrub footprints which intersect an obstacle, including a raised bed.
  for (const [a, b, y] of [
    [1181.93, 1187.465, 254.54],
    [1180.84, 1185.89, 256.24],
    [1192.985, 1205.926, 253.972],
    [1206.36, 1212.96, 254.79],
    [1193.627, 1206.12, 255.119],
    [1195.24, 1212.62, 256.842],
  ]) {
    for (let x = a; x < b; x += 1.043) {
      const size = rng.sample(0.988, 1.446);
      const type = rng.pick([Spirea, Box, Box, Hydrangea]);
      housesPlace(
        type,
        v(x, y + rng.sample(-0.346, 0.284), 0.701),
        rng.sample(-3, 3),
        size,
        size * rng.sample(0.81, 1.458),
      );
    }
  }
  for (const [x, y, h] of [
    [1181.17, 258.14, 2.47],
    [1187.13, 254.713, 1.62],
    [1192.967, 254.131, 1.81],
    [1207.794, 255.092, 2.345],
    [1212.63, 255.008, 2.638],
  ]) {
    housesPlace(Yew, v(x, y, 0.707), rng.sample(-1, 1), 1.456, h);
  }
  B(1185.803, 251.97, 0.061, 1186.414, 252.119, 1.334, metal);
  const f = segment([1186.405, 251.942], [1185.809, 251.942]);
  f.ledge(0, f.width, 0.496, 1.424, -0.056, 0.017, light);
  letters(f, 'BR', 0.482, 1.266, 0.142, 0.084, 0.028, metal);
  letters(f, 'BRENNAN HALL', 0.294, 1.148, 0.506, 0.061, 0.028, metal);
  for (let j = 0; j < 7; j++) f.panel(0.11 + (j % 3) * 0.057, 0.529, 0.99 - 0.046 * j, 1 - 0.046 * j, 0.029, metal);
  block(1185.803, 251.951, 1186.41, 252.129);
  // Stone edging in Scollard garden, short of the existing walk to St Basil's.
  bed(
    [
      [1223.543, 255.04],
      [1221.996, 255.012],
      [1222.056, 266.718],
      [1223.495, 266.724],
    ],
    0.526,
    319,
  );
  for (let y = 255.66; y < 266.54; y += 0.917)
    housesPlace(
      rng.pick([Box, Hydrangea, Hosta]),
      v(1222.74, y, 0.459),
      rng.sample(-3, 3),
      1.126,
      rng.sample(0.941, 1.566),
    );
  block(1221.996, 255.04, 1223.536, 266.716);
}
