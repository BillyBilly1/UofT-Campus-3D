// Common details of the Sigmund Samuel complex. Measurements in metres.
// Elevations run left to right from the pavement, positive depth indoors.
import { M, B, X, Y, Z, v, face, pair, panel, glazing, lamp, rod, lead } from './bloor/detail.js';
import { Dice } from './design.js';
export * from './bloor/detail.js';
export { Dice } from './design.js';
export { pole } from '../core/geometry.js';

export const queenston = new M(0x9e9384, 0.0216),
  stone = new M(0xb9ab99, 0.0212),
  smooth = new M(0xd0c2ab, 0.0212),
  seam = new M(0x655e57, 0.0212),
  rubble = new M(0x6f6960, 0.0216),
  pale = new M(0xd5d4c8, 0.0219),
  nickel = new M(0x929895, 0.4),
  graphite = new M(0x302f32, 0.39),
  steel = new M(0x47494b, 0.41),
  teak = new M(0x875537, 0.0218),
  beech = new M(0xa9794e, 0.0218),
  ink = new M(0x152e4a, 0.0219),
  plaster = new M(0xbcb7ac, 0.0214),
  floor = new M(0x9f998c, 0.0214),
  deep = new M(0x403831, 0.23),
  copper = new M(0x56877e, 0.32),
  moss = new M(0x4f5439, 0.25);

// Hand-cut random ashlar only on near stonework. End and bottom faces give
// the occasional projecting header its own shadow. Recesses remain open.
export function courses(a, b, z, h, y, seed, dark = false, dressed = false) {
  const dice = new Dice(seed),
    col = dark ? 0x686563 : dressed ? 0xbbb5aa : 0x9b9285;
  for (let j = 0, low = z; low < h - 0.025; j++) {
    const high = Math.min(
      h,
      low + (dressed ? 0.164 : dark ? dice.pick([0.17, 0.21, 0.215, 0.14, 0.28]) : dice.pick([0.203, 0.254, 0.305])),
    );
    let l = a;
    while (l < b - 0.04) {
      let r = l + dice.sample(0.28, dark ? 0.818 : 1.092);
      if (r > b - 0.164) r = b;
      const m = new M(dice.tint(col, dark ? 0.221 : dressed ? 0.081 : 0.127), 0.0212);
      const d = y - dice.sample(0.009, 0.035);
      panel(l, r - 0.012, d, low, high - 0.011, m);
      face(v(l, d, low), Y.scale(y - d + 0.004), X.scale(r - 0.012 - l), m);
      if (d < y - 0.024) face(v(l, d, low), Z.scale(high - low - 0.011), Y.scale(y - d + 0.004), m);
      l = r;
    }
    low = high;
  }
}

// One continuous room behind a strip of windows. The lights run back
// into the building, so their parallax is visible at the corner.
export function readingRoom(l, r, z, h, depth, n, stack = false) {
  const dice = new Dice(1795 + n * 773),
    gap = (r - l) / n;
  B(l, 0.179, z - 0.082, r, depth, z, floor);
  B(l, 0.17, h, r, depth, h + 0.08, plaster);
  // Each shelf bay gets a separate warm rear wall at night. A break in
  // the strip remains unlit. Daylight still passes through the real glass.
  for (let i = 0; i < n; i++) {
    panel(
      l + i * gap,
      l + (i + 1) * gap,
      depth,
      z,
      h,
      new M(0x635b50, i % 7 === 5 ? 0.0214 : 0.37945 + ((i * 31 + n) % 27) * 0.00001),
    );
  }
  for (const t of [l, r]) B(t - 0.028, 0.18, z, t + 0.028, depth, h, plaster);
  for (let k = 0; k < n; k++) {
    const x = l + (k + 0.5) * gap;
    const light = k % 3 !== 1 || stack ? lamp : nickel;
    B(x - 0.066, 0.62, h - 0.206, x + 0.066, depth - 0.25, h - 0.117, lead);
    B(x - 0.058, 0.66, h - 0.226, x + 0.058, depth - 0.31, h - 0.19, light);
    if (k % 2 === 0) {
      B(x - gap * 0.47, depth - 0.38, z, x + gap * 0.47, depth - 0.05, z + 1.93, teak);
      for (let row = 0; row < 4; row++) {
        const t = z + 0.12 + row * 0.394;
        B(x - gap * 0.47, depth - 0.451, t, x + gap * 0.47, depth - 0.37, t + 0.038, beech);
        for (let j = 0; j < 7; j++) {
          const start = x + gap * (j - 3.5) * 0.124;
          panel(
            start,
            start + gap * 0.116,
            depth - 0.418,
            t + 0.04,
            t + dice.sample(0.275, 0.408),
            new M(dice.pick([0x6e3732, 0x3b5263, 0xbbad86, 0x686640, 0x654638, 0x938268]), 0.2),
          );
        }
      }
    }
    if (!stack && gap > 1.8) desk(x, 1.48, z, Math.min(2.22, gap - 0.41), false);
  }
}

export function desk(x, d, z, w, full) {
  const half = w / 2;
  B(x - half, d - 0.369, z + 0.714, x + half, d + 0.369, z + 0.778, teak);
  B(x - half + 0.043, d - 0.31, z + 0.777, x + half - 0.043, d + 0.31, z + 0.787, deep);
  for (const s of pair) {
    const a = x + half * s;
    B(a, d - 0.344, z, a - s * 0.068, d + 0.344, z + 0.738, teak);
    if (full) B(a, d - 0.36, z + 0.714, a - s * 0.052, d + 0.36, z + 0.85, beech);
  }
  B(x - 0.026, d - 0.08, z + 0.78, x + 0.026, d + 0.02, z + 1.184, lead);
  B(x - 0.28, d - 0.14, z + 1.152, x + 0.28, d + 0.08, z + 1.227, new M(0xb18a4a, 0.46));
  B(x - 0.256, d - 0.124, z + 1.129, x + 0.256, d + 0.047, z + 1.155, lamp);
  for (const s of full ? pair : [1]) {
    const a = d + 0.683 * s;
    B(x - 0.235, a - 0.195, z + 0.431, x + 0.235, a + 0.195, z + 0.479, teak);
    for (const t of pair)
      for (const side of pair) {
        const c = x + t * 0.19,
          b = a + 0.163 * side;
        B(c - 0.023, b - 0.022, z, c + 0.023, b + 0.022, z + (side === s ? 0.87 : 0.437), teak);
      }
    B(x - 0.222, a + 0.147 * s, z + 0.77, x + 0.222, a + 0.191 * s, z + 0.877, beech);
  }
}

// Mullions stand in front of a single layer of glass, never an opaque fill.
export function frame(a, b, d, z, h, n, rails, metal = nickel, t = 0.047, kind = -6) {
  panel(a, b, d, z, h, glazing(kind));
  for (let k = 0; k <= n; k++) {
    const x = a + ((b - a) * k) / n;
    B(x - t / 2, d - t * 1.64, z, x + t / 2, d + 0.033, h, metal);
  }
  for (const q of [z, ...rails, h]) B(a, d - t * 1.48, q - t / 2, b, d + 0.023, q + t / 2, metal);
}

// Projected metal cap with a lighter leading edge, joints and drip.
export function coping(a, b, z, y = 0) {
  B(a, y - 0.069, z - 0.207, b, y + 0.244, z, stone);
  B(a - 0.045, y - 0.117, z - 0.048, b + 0.045, y + 0.32, z + 0.039, lead);
  B(a - 0.054, y - 0.138, z + 0.018, b + 0.054, y + 0.32, z + 0.066, nickel);
  for (let x = a + 1.7; x < b; x += 2.05) B(x - 0.009, y - 0.12, z - 0.217, x + 0.01, y + 0.22, z + 0.06, seam);
}

export function handrail(x, d0, d1, z0, z1, paint, wood = paint) {
  for (const [y, z] of [
    [d0, z0],
    [d1, z1],
  ]) {
    rod(v(x, y, z - 0.064), v(x, y, z + 0.916), 0.024, paint, 8);
    rod(v(x, y, z - 0.008), v(x, y, z + 0.036), 0.069, paint, 10);
  }
  rod(v(x, d0 - 0.08, z0 + 0.89), v(x, d1 + 0.08, z1 + 0.943), 0.039, wood, 10);
}
