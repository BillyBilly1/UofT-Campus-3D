// Five projections on Sussex. The middle portion of each is sandblasted
// concrete, the structural webs either side are horizontal shutter lifts.
// The long projecting cheeks turn back into the spandrels on both sides.
import {
  M,
  rod,
  quad,
  curtain,
  bands,
  pier,
  warm,
  stone,
  pebbles,
  zinc,
  bronze,
  sill,
  grout,
  black,
  lamp,
} from './cast.js';
import { exposedAggregate } from '../../../../engine/materials/masonry.js';
import { readingBay, pendant } from './formwork.js';
import { banner } from './bissell-banner.js';

const mixes = [0xaba498, 0xb5b2a9, 0xb3b1ad, 0xbab7b0, 0xafa99f].map((c) => new M(c, exposedAggregate));
const shadow = new M(0x59524f, 0.0214);
const maple = new M(0xb08862, 0.0218);

// Extend a horizontal sill to a trapezoid with both side returns and a
// chamfered front arris. Distinct slopes above and below the projection.
function flare(f, l, r, d, z, L, R, D, h, material) {
  const section = (a, b, y, t) => [f.at(b, t, -0.513), f.at(b, t, y), f.at(a, t, y), f.at(a, t, -0.513)];
  const a = section(l, r, d, z),
    b = section(L, R, D, h);
  for (let i = 0; i < 3; i++) quad(a[i], a[i + 1], b[i + 1], b[i], material);
  for (let i = 0; i < 2; i++) {
    const q = (t) => a[i + 1].add(b[i + 1].sub(a[i + 1]).scale(t));
    rod(q(0.008), q(0.993), 0.016, grout, 4);
  }
}

function lower(f, a, b, i) {
  const x = (a + b) / 2;
  // The lower sill slopes all the way out to the base before it meets
  // the narrow projecting piers. The second floor has a plain deep beam.
  flare(f, a, b, 0.241, 2.427, a + 0.133, b - 0.133, -0.37, 4.063, pebbles);
  for (const [u, k] of [
    [a, 1],
    [b, -1],
  ]) {
    const r = u + k * 0.149;
    f.ledge(Math.min(u, r), Math.max(u, r), 2.46, 11.046, -0.492, -0.378, stone);
    f.ledge(Math.min(u, r), Math.max(u, r), 4.113, 11.069, -0.442, -0.236, pebbles);
  }
  for (const [z, h] of [
    [4.083, 7.413],
    [8.506, 11.059],
  ]) {
    curtain(f, a + 0.145, b - 0.145, z, h, 2, -0.47, 3.113, { split: 0, light: i % 2 === 0 });
    f.ledge(a + 0.115, b - 0.115, z - 0.041, z + 0.051, -0.493, -0.214, bronze);
    f.ledge(a + 0.115, b - 0.115, h - 0.043, h + 0.018, -0.513, -0.146, black);
    f.ledge(x - 0.066, x + 0.066, z + 0.022, h - 0.02, -0.441, -0.249, bronze);
    for (const side of [-1, 1]) {
      const u = x + side * (b - a) * 0.247;
      const d = -2.274 + side * 0.268;
      f.ledge(u - 0.067, u + 0.067, h - 0.317, h - 0.254, d - 0.654, d + 0.654, bronze);
      f.ledge(u - 0.053, u + 0.053, h - 0.342, h - 0.314, d - 0.604, d + 0.604, lamp);
      if (z < 6) {
        f.ledge(u - 0.636, u + 0.637, z + 0.476, z + 0.527, -1.984, -1.267, maple);
        for (const t of [u - 0.578, u + 0.578])
          f.ledge(t - 0.023, t + 0.023, z + 0.012, z + 0.477, -1.998, -1.271, bronze);
      }
    }
  }
  f.ledge(a, b, 7.412, 8.496, -0.498, 0.129, stone);
  bands(f, a, b, 7.418, 8.498, 0.129);
  f.ledge(a, b, 8.473, 8.516, -0.052, 0.16, sill);
  f.ledge(a, b, 7.362, 7.419, -0.087, 0.14, grout);
}

function bay(f, a, b, i) {
  const L = a + 0.169,
    R = b - 0.169,
    l = L + 0.496,
    r = R - 0.496;
  const d = 1.489;
  const depth = 0.896;
  const mat = mixes[i];
  flare(f, a + 0.131, b - 0.131, 0.073, 11.028, L, R, d, 12.348, mat);
  f.ledge(L, R, 12.338, 13.344, -0.595, d, mat);
  f.ledge(L, R, 23.419, 24.653, -0.581, d, mat);
  flare(f, L, R, d, 24.636, L + 0.042, R - 0.042, 0.311, 25.412, pebbles);
  for (const s of [-1, 1]) {
    const x = s > 0 ? R : L;
    const u = s > 0 ? r : l;
    // Smooth inner return, bronze rebate and a narrow weathered arris.
    f.ledge(Math.min(x, u), Math.max(x, u), 13.336, 23.431, -0.621, d, mat);
    f.ledge(u - 0.052, u + 0.052, 13.329, 23.449, 0.812, 1.016, bronze);
    f.ledge(x - 0.024, x + 0.024, 12.336, 24.644, -0.291, 1.41, pebbles);
    for (const h of [16.719, 20.087])
      f.ledge(Math.min(x, u), Math.max(x, u), h, h + 0.019, -0.21, d + 0.006, grout);
    for (const t of [0.043, 0.102]) {
      const p = x - t * s;
      f.ledge(p - 0.006, p + 0.006, 12.477, 24.536, d + 0.001, d + 0.008, stone);
    }
    // Short inset light visible just under the deep eaves.
    f.ledge(x - 0.086, x + 0.086, 25.321, 25.394, 0.49, 1.073, bronze);
    f.ledge(x - 0.066, x + 0.066, 25.303, 25.327, 0.534, 1.032, lamp);
  }
  for (let j = 0; j < 3; j++) {
    const z = 13.343 + j * 3.361,
      h = z + 3.347;
    curtain(f, l, r, z, h, 1, depth, 3.14, { split: 0, light: j === 1 || i % 3 === 1, tint: 0x212531 });
    readingBay(f, l, r, z, h - 0.052, depth, i + j);
    f.ledge(l, r, h - 0.039, h + 0.061, depth - 0.206, depth + 0.132, bronze);
    f.ledge(l, r, h + 0.027, h + 0.059, depth + 0.083, depth + 0.149, zinc);
    if (j === 1) {
      // A short bank of tilt vents, set back from the front arris.
      f.ledge(l, r, z + 1.124, z + 1.217, depth - 0.186, depth + 0.158, black);
      for (const u of [l + 0.101, r - 0.101])
        f.ledge(u - 0.033, u + 0.033, z, z + 1.176, depth + 0.053, depth + 0.118, bronze);
    }
    if (i === 2 || (i === 1 && j === 1)) {
      for (const x of [l + 0.474, r - 0.474]) pendant(f, x, h - 0.219, depth - 2.038, 0.397);
    }
  }
  for (const [z, m] of [
    [12.428, shadow],
    [13.308, stone],
    [23.423, shadow],
    [24.571, stone],
  ])
    f.ledge(L, R, z, z + 0.031, 0.872, d + 0.015, m);
  f.ledge(l - 0.033, r + 0.033, 13.287, 13.371, 0.76, d + 0.046, sill);
  f.ledge(l - 0.021, r + 0.021, 23.375, 23.427, 0.79, d + 0.011, grout);
}

export function sussexBays(f) {
  const w = f.width;
  const pitch = (w - 1.336) / 5;
  f.ledge(0, w, -0.211, 2.459, -0.739, 0.238, stone);
  bands(f, 0, w, 0.071, 2.451, 0.241);
  for (let i = 0; i <= 5; i++) {
    const x = i * pitch;
    const light = i === 0 || i === 5;
    pier(f, x, x + 1.336, 2.443, 25.421, 0.635, light ? stone : warm, -0.592);
    if (i >= 2 && i <= 4) banner(f, x + 0.668, 4 - i);
    if (i === 5) break;
    const a = x + 1.336,
      b = x + pitch;
    lower(f, a, b, i);
    bay(f, a, b, i);
  }
  f.ledge(-0.031, w + 0.031, 25.398, 26.78, -0.564, 1.172, stone);
  bands(f, 0, w, 25.426, 26.777, 1.174);
  f.ledge(0, w, 25.343, 25.431, -0.576, 1.103, pebbles);
  f.ledge(0, w, 26.64, 26.741, 0.87, 1.243, sill);
}
