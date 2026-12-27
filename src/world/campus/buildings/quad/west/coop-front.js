// Campus Co-operative Residence, Huron East. The exterior photographs
// published in May 2026 show the three surviving versions of the roof
// joinery, and three quite different arrangements of the entrance decks.
import { B, V, M, X, Y, face, quad, turn, line, stroke, panel, arch, red, concrete } from '../../robarts/sussex-detail.js';
import { ivory, iron, brass, sill, sign, cut, entry, guard, downlight } from '../../robarts/huron-detail.js';
import { houseWall as wall, segment, sash, pipe, meter, treads, sideGuard, jack, drip, pilaster, hip, gableRoof, triangle, pale,
  grey, shadow, tar, oak, fir, ashlar, wine, cedar, fired, directions } from './fabric.js';

const peacock = new M(0x1c4242, 0.0218);
const board = new M(0x325850, 0.0218);
const blueTrim = new M(0x214c50, 0.0218);
const tan = new M(0xab8464, 0.0218);
const straw = new M(0xbf9a79, 0.0218);
const rose = new M(0x9b3532, 0.12);
const paper = new M(0xf0eae1, 0.16);
const rim = new M(0x8e7467, 0.0212);
const soot = new M(0x272425, 0.0218);
const butterscotch = new M(0xe3c789, 0.22);
const darkBrick = red(0x784033);
const hard = red(0x904437);
const splash = new M(0x8d9c9a, 0.36);

// The little recessed diaper panels have projecting terracotta dots on
// alternating courses. Relief matters when viewed diagonally up Huron.
function diaper(x, y, z, w) {
  const n = Math.max(3, Math.round(w / 0.126));
  panel(x - w / 2, x + w / 2, y - 0.008, z, z + 0.343, darkBrick);
  for (let row = 0; row < 4; row++) {
    const h = z + row * 0.079 + 0.025;
    for (let k = 0; k < n - row % 2; k++) {
      const u = x + (k - (n - 1 - row % 2) * 0.5) * w / n;
      const p = new V(u, y - 0.033, h + 0.022);
      quad(new V(u - 0.043, y - 0.012, h + 0.026), new V(u, y - 0.012, h), p, p, fired);
      quad(new V(u, y - 0.012, h), new V(u + 0.043, y - 0.012, h + 0.026),
        new V(u, y - 0.012, h + 0.058), p, wine);
    }
  }
}
function facet(w, h, paint, frame, upper, span, low, mid, diapered, key, seed) {
  wall(0, w, 0.061, 0.986, ashlar);
  drip(0, w, 0, 0.955, 0.046, 0.078, rim);
  const holes = [
    cut(w / 2, low, 1.707, 4.038, { trim: frame, bar: 0.077, split: 3.472, room: span ? 1.78 : 0.78, drape: span ? (diapered ? (frame === ivory ? 'closed' : 'reed') : 'curtain') : undefined }),
    cut(w / 2, mid, 5.278, 7.384,
      { trim: upper, count: span ? 2 : 1, bar: span ? 0.082 : 0.058, split: 6.36, room: span ? 1.63 : 0.88, drape: span ? (upper === ivory ? 'parted' : 'slat') : undefined }),
  ];
  wall(0, w, 0.986, h, paint, holes, seed);
  for (const [z, thickness, depth] of [[1.41, 0.064, 0.031], [1.51, 0.063, 0.045], [4.382, 0.052, 0.025],
    [5.126, 0.052, 0.035], [h - 0.36, 0.062, 0.042], [h - 0.231, 0.068, 0.08], [h - 0.106, 0.103, 0.123]])
    drip(0, w, 0, z, depth, thickness, paint);
  drip(0, w, 0, 4.038, 0.052, 0.314, pale);
  jack(w / 2, 0, 7.384, mid, hard, key ? pale : null, 0.302);
  if (diapered) diaper(w / 2, 0, 4.603, span ? w * 0.742 : w * 0.638);
  else jack(w / 2, 0, 4.431, low, darkBrick, null, 0.218);
  if (span) {
    for (const x of [0.076, w - 0.076]) {
      for (let k = 0; k < 5; ++k) B(x - 0.06, -0.044, 4.648 + k * 0.085, x + 0.06, 0.013,
        4.711 + k * 0.085, paint);
    }
  }
}
export function coopBay(x, w, depth, h, paint, frame, upper, bay, pane, diapered, key, seed) {
  const bevel = (w - bay) / 2, a = x - w / 2, b = x + w / 2;
  segment(a, depth, a + bevel, 0,
    (u) => facet(u, h, paint, frame, upper, false, 0.712, 0.744, diapered, key, seed));
  segment(a + bevel, 0, b - bevel, 0,
    (u) => facet(u, h, paint, frame, upper, true, pane, pane - 0.113, diapered, key, seed + 1));
  segment(b - bevel, 0, b, depth,
    (u) => facet(u, h, paint, frame, upper, false, 0.712, 0.744, diapered, key, seed + 2));
  const fascia = h + 0.148;
  B(a - 0.12, -0.236, h - 0.022, b + 0.12, depth + 0.33, fascia, peacock);
  for (const k of directions) {
    const u = x + k * (w * 0.5 - 0.081);
    B(u - 0.084, -0.273, h - 0.133, u + 0.084, depth + 0.107, h + 0.082, fir);
    line(u, depth - 0.037, h - 1.078, u, -0.102, h - 0.112, 0.096, fir, 4);
    B(u - 0.104, depth - 0.18, h - 1.08, u + 0.104, depth + 0.066, h - 0.901, board);
  }
  if (diapered)
    for (let j = -2; j <= 2; j++) {
      const u = x + j * w * 0.176;
      B(u - 0.061, -0.274, h - 0.161, u + 0.061, 0.098, h + 0.014, board);
      B(u - 0.051, -0.301, h - 0.089, u + 0.051, -0.148, h - 0.025, fir);
    }
}

function scrolled(x, y, z, half, rise, k) {
  // Saw-cut scalloped verge standing proud of the shingles at 403 and 405.
  const span = Math.hypot(half, rise);
  const n = 15;
  const at = (i, v) => new V(x + k * (half * i / n - rise / span * v), y, z + rise * (1 - i / n) - half / span * v);
  for (let i = 0; i < n; i++) {
    const p = at(i, 0.148), t = at(i + 0.51, 0.315), q = at(i + 1, 0.148);
    quad(p, at(i + 0.298, 0.225), at(i + 0.51, 0.205), at(i + 0.72, 0.227), board);
    const s = at(i + 0.51, 0.202);
    quad(p, s, q, q, fir);
    for (const [a, b] of [[p, t], [t, q]]) stroke(a.x, a.y, a.z, b.x, b.z, 0.032, board, 0.044);
  }
}

// The gable lights penetrate the raking wall. The two triangular spandrels
// below springing avoid a triangular board behind the upper windows.
export function coopGable(x, y, z, w, rise, length, lights, opening, height, frame, paint, scallops, seed) {
  const half = w / 2, t = opening / 2 + 0.092, base = z + 0.128, top = z + height + 0.193;
  const shoulder = rise * (1 - t / half);
  if (top > z + shoulder - 0.01) throw Error('Light hits verge ' + seed);
  const m = paint || peacock;
  for (const k of directions) {
    const a = x + half * k, b = x + k * t;
    const p = new V(b, y, z + shoulder);
    quad(new V(Math.min(a, b), y, z), new V(Math.max(a, b), y, z), p, p, m);
    if (!paint) {
      for (let j = 1; j < 9; j++) {
        const u = b + (a - b) * j / 9;
        panel(u - 0.011, u + 0.011, y - 0.016, z, z + shoulder * (1 - j / 9), board);
      }
    } else {
      const u = x + k * (half - 0.473);
      triangle(u, y - 0.013, z, 0.38, 0.345, fir);
    }
  }
  triangle(x, y, z + shoulder, t, rise - shoulder, peacock);
  wall(x - t, x + t, z, z + shoulder, m, [
    sash(x, opening, base, height, lights, frame, { fine: true, sill: fir, depth: 0.112, bar: 0.086, room: 1.45 }),
  ], seed, y);
  for (const k of directions) {
    const u = x + k * (t - 0.053);
    B(u - 0.056, y - 0.053, z, u + 0.056, y + 0.147, base + height + 0.096, fir);
  }
  drip(x - t - 0.045, x + t + 0.045, y, base + height, 0.09, 0.092, fir);
  drip(x - half, x + half, y, z - 0.033, 0.115, 0.076, board);
  if (!paint) {
    const r = Math.max(0.21, 0.5 * half * (1 - (height + 0.304) / rise));
    for (const k of directions) {
      stroke(x + k * r * 1.45, y - 0.041, z + height + 0.239, x, z + rise - 0.204, 0.046, board, 0.05);
      stroke(x + k * (half * 0.71), y - 0.032, z + 0.106, x + k * (t + 0.105), z + 0.343, 0.071, board);
    }
    // Stamped double-chevron panels in the central timber spandrel.
    for (let j = 0; j < 6; j++) {
      const a = z + height + 0.311 + j * 0.161, l = half * (1 - (a - z + 0.095) / rise);
      if (l < 0.1) continue;
      for (let i = -Math.floor((l - 0.106) / 0.171); i <= Math.floor((l - 0.106) / 0.171); i++) {
        const u = x + i * 0.171;
        if (!i) continue;
        stroke(u - 0.064, y - 0.036, a, u, a + 0.082, 0.028, board, 0.026);
        stroke(u, y - 0.036, a + 0.082, u + 0.066, a, 0.028, board, 0.026);
      }
    }
    B(x - 0.055, y - 0.063, z + height + 0.21, x + 0.055, y + 0.069, z + rise - 0.051, board);
  }
  for (const k of directions) {
    const a = x + k * (half + 0.139);
    stroke(a, y - 0.223, z - 0.153, x, z + rise + 0.044, 0.243, fir, 0.283);
    stroke(a, y - 0.26, z - 0.216, x, z + rise - 0.048, 0.046, board, 0.06);
    if (scallops) scrolled(x, y - 0.186, z - 0.052, half + 0.077, rise + 0.077, k);
    else {
      for (const d of [0.23, 0.47, 0.716]) {
        const u = x + (a - x) * d, f = z + rise * (1 - d) - 0.106 * d;
        stroke(u - k * 0.078, y - 0.244, f - 0.094, u + k * 0.078, f + 0.052, 0.048, board, 0.028);
      }
    }
  }
  gableRoof(x, y - 0.233, y + length, z - 0.114, z + rise + 0.127, w + 0.372, grey, peacock);
  turn(x, y + length, 2, () => triangle(0, 0, z - 0.143, half + 0.189, rise + 0.27, tar));
  // Enclose the slatted soffit, including the part cantilevered over the bay.
  B(x - half - 0.083, y - 0.06, z - 0.137, x + half + 0.083, y + length, z, fir);
}

export function dormer(x, y, z, w, top, paint, frame, n, seed) {
  const t = w / 2, d = 2.49;
  B(x - t, y, z - 0.114, x + t, y + d, z, shadow);
  for (const k of directions) {
    const u = x + k * t;
    B(u - 0.083, y - 0.045, z, u + 0.083, y + d, top, paint);
    for (let h = z + 0.12; h < top; h += 0.146)
      B(u - 0.093, y - 0.052, h, u + 0.093, y + d, h + 0.027, fir);
  }
  wall(x - t + 0.08, x + t - 0.08, z, top, paint, [
    sash(x, w - 0.434, z + 0.094, top - z - 0.263, n, frame, { sill: sill, fine: true, depth: 0.116, room: 1.384 }),
  ], seed, y);
  B(x - t, y + d, z, x + t, y + d + 0.067, top, paint);
  for (let j = 0; j <= 11; j++) {
    const u = x - t + 0.117 + j * (w - 0.234) / 11;
    B(u - 0.035, y - 0.077, top - 0.119, u + 0.035, y + 0.033, top, board);
  }
  hip(x - t - 0.175, x + t + 0.175, y - 0.172, y + d + 0.158, top + 0.095, top + 0.675,
    x, x, y + 0.802, y + d - 0.57, grey, grey, peacock, 0.198);
}

// A deep vestibule below the paired balcony doors, with an exterior
// fretwork beam. The gallery is independent of the lower porch footprint.
export function gallery(a, b, y, z, top, paint, leaf, seed, arched) {
  const x = (a + b) / 2;
  const holes = [];
  for (const k of directions) {
    const u = x + k * (b - a) * 0.215;
    holes.push(entry(u, 1.215, z, z + 2.704,
      { wood: true, trim: leaf, bar: 0.088, split: z + 2.155, depth: 0.303, room: 1.637 }));
    holes.push(entry(u, 1.218, 4.868, 7.256,
      { wood: true, trim: peacock, depth: 0.291, count: 2, split: 6.875 }));
    B(u - 0.234, y + 0.214, z + 1.376, u + 0.234, y + 0.233, z + 1.668, soot);
    B(u - 0.149, y + 0.201, z + 1.437, u + 0.149, y + 0.217, z + 1.579, paper);
    B(u + k * 0.604 - 0.045, y - 0.04, z + 1.162, u + k * 0.604 + 0.045, y + 0.061, z + 1.332, brass);
  }
  wall(a, b, 0.042, top, paint, holes, seed, y);
  for (const u of [a + 0.161, x, b - 0.161])
    pilaster(u, y - 0.15, z, 4.469, u === x ? 0.232 : 0.181, leaf);
  B(a - 0.081, y - 1.028, top - 0.314, b + 0.081, y + 0.347, top - 0.161, peacock);
  B(a, y - 1.078, top - 0.477, b, y - 0.907, top - 0.306, board);
  for (const u of [a + 0.185, b - 0.185]) pilaster(u, y - 0.942, 4.686, top - 0.419, 0.164, peacock);
  if (arched) arch(x, y - 1.094, top - 1.147, (b - a) / 2 - 0.297, 0.648, 0.111, 0.14, fir, false, 19, peacock);
  else for (let j = 0; j <= 12; j++) {
    const u = a + 0.1 + j * (b - a - 0.2) / 12;
    B(u - 0.047, y - 1.141, top - 0.589, u + 0.047, y - 0.807, top - 0.415, fir);
  }
}

function landingFascia(f, y, t, paint) {
  const { a, b, front, rear, top } = f;
  B(a + 0.011, front + 0.048, 0.08, b - 0.011, rear - 0.014, top - 0.151, paint);
  B(a - 0.227, y - 0.078, 4.412, b + 0.227, rear + 0.038, 4.678, peacock);
  B(a - 0.298, y - 0.147, 4.678, b + 0.298, rear + 0.087, 4.761, tar);
  B(a - 0.244, y - 0.126, 4.491, b + 0.244, y - 0.071, 4.532, board);
  B(a + 0.071, y + 0.071, 4.398, b - 0.071, rear, 4.417, t);
  for (const u of [a + 1.33, b - 1.33]) downlight(u, (y + rear) / 2, 4.395, 3.9, 3.8);
}

function houseNumber(name, x, y, z, paint = butterscotch) {
  Array.from(name).forEach((c, i) => sign(c, x, y, z - 0.254 * i, 0.126, 0.176, paint));
}
function planks(a, b, y, z, h, paint, step) {
  const n = Math.ceil((b - a) / step);
  B(a - 0.066, y - 0.05, z + h - 0.067, b + 0.066, y + 0.065, z + h + 0.027, paint);
  B(a, y - 0.042, z + 0.063, b, y + 0.039, z + 0.154, paint);
  for (let i = 0; i <= n; i++) {
    const u = a + i * (b - a) / n;
    B(u - 0.049, y - 0.026, z, u + 0.049, y + 0.03, z + h, paint);
  }
}

export function simPorch(f) {
  const { a, b, front, top } = f;
  treads(f, tan, oak, false);
  landingFascia(f, front - 0.19, board, darkBrick);
  for (const [u, name] of [[a + 0.184, '397'], [b - 0.184, '395']]) {
    B(u - 0.218, front - 0.195, 0.136, u + 0.218, front + 0.276, top + 0.877, wine);
    B(u - 0.253, front - 0.222, top + 0.877, u + 0.253, front + 0.302, top + 0.965, pale);
    pilaster(u, front + 0.046, top + 0.964, 4.444, 0.232, blueTrim);
    houseNumber(name, u, front - 0.082, 3.981);
    B(u - 0.19, front - 0.185, 4.177, u + 0.19, 0.116, 4.424, fir);
    line(u, front + 1.058, 4.328, u, front + 0.107, 3.567, 0.078, blueTrim, 4);
  }
  guard(a + 0.35, b - 0.35, front + 0.022, top, 0.91, blueTrim, 0.142);
  planks(a + 0.288, b - 0.882, front + 0.386, 4.767, 1.016, tan, 0.222);
  for (const u of [a + 0.298, b - 0.882])
    sideGuard(u, front + 0.386, f.rear, 4.767, tan, 1.006);
  // Cooperation sign on the south side of the lawn, parallel to Huron.
  turn(-1.332, 0, 0, () => {
  for (const u of [8.481, 10.385]) B(u - 0.041, -3.907, 0.142, u + 0.041, -3.814, 1.948, iron);
  B(8.557, -3.92, 0.75, 10.328, -3.818, 1.876, paper);
  for (const [title, z, w, h] of [['CAMPUS CO OP', 1.504, 1.537, 0.18], ['RESIDENCE', 1.235, 1.372, 0.168],
    ['395 397 HURON', 0.848, 1.267, 0.089]]) sign(title, 9.437, -3.936, z, w, h, peacock);
  panel(9.864, 9.966, -3.942, 1.586, 1.607, peacock);
  });
}

export function macleanPorch(f) {
  const { a, b, front, top } = f;
  treads(f, iron, concrete);
  landingFascia(f, front - 0.08, ivory, darkBrick);
  B(a, front, 0.069, b, front + 0.284, 0.719, concrete);
  B(a + 0.051, front - 0.013, 0.719, b - 0.051, front + 0.236, top + 0.931, wine);
  B(a, front - 0.057, top + 0.931, b, front + 0.292, top + 1.019, pale);
  for (const [u, name] of [[a + 0.193, '401'], [b - 0.193, '399']]) {
    B(u - 0.193, front - 0.069, 0.095, u + 0.193, front + 0.355, 0.662, concrete);
    B(u - 0.194, front - 0.069, 0.662, u + 0.194, front + 0.355, 4.366, hard);
    B(u - 0.23, front - 0.105, 4.334, u + 0.23, front + 0.384, 4.438, pale);
    sign(name, u, front - 0.219, 4.521, 0.307, 0.105, brass);
  }
  // The rolled reed screen only occupies the north part of the terrace.
  const l = a + 0.558, r = b - 1.257, v = front + 0.227;
  guard(l, r, v + 0.055, 4.767, 0.973, fir);
  for (const t of [l, r]) sideGuard(t, v, f.rear, 4.767, fir, 0.973);
  B(l, v - 0.052, 4.824, r, v + 0.022, 5.843, straw);
  for (let u = l + 0.028; u < r; u += 0.046)
    panel(u, u + 0.013, v - 0.06, 4.828, 5.84, tan);
  for (const z of [5.061, 5.61]) B(l, v - 0.072, z, r, v - 0.045, z + 0.021, cedar);
  B(l - 0.047, v - 0.074, 5.831, r + 0.047, v + 0.033, 5.891, oak);
  B(0.818, -0.057, 1.226, 1.716, 0.026, 1.572, rose);
  // The small plaque is visible but its fine print is unresolved.
  for (const z of [1.308, 1.442]) panel(0.929, 1.614, -0.065, z, z + 0.023, paper);
}

export function ballardPorch(f) {
  const { a, b, front, rear, top } = f;
  treads(f, blueTrim, cedar, false);
  B(a, front, 0.091, b, rear, top - 0.15, darkBrick);
  const c = (a + b) / 2;
  // At the middle of the verandah the parapet has a shallow broken line.
  const plan = [[a, front], [c - 0.467, front], [c, front + 0.23], [c + 0.64, front + 0.106], [b, front]];
  for (let i = 1; i < plan.length; i++) segment(...plan[i - 1], ...plan[i], (w) => {
    B(-0.03, -0.04, top - 0.046, w + 0.03, 0.186, top + 1.034, darkBrick);
    B(-0.033, -0.083, top + 1.034, w + 0.033, 0.249, top + 1.125, pale);
  });
  const ends = [[a + 0.123, '405'], [b - 0.123, '403']];
  for (const [u, name] of ends) {
    pilaster(u, front + 0.066, top + 1.117, 4.372, 0.22, blueTrim);
    pilaster(u, front + 0.604, top + 0.022, 4.372, 0.19, peacock);
    houseNumber(name, u, front - 0.057, 3.729);
    B(u - 0.153, front + 0.013, 4.211, u + 0.153, rear, 4.421, peacock);
  }
  // Diamond trellis on the return next to the left-hand flight.
  turn(a - 0.017, front + 0.819, 3, () => {
    for (const s of directions)
      for (let i = -3; i < 10; i++) {
        const start = i * 0.231, z = 0.196;
        const l = Math.max(0, -start), r = Math.min(0.821, 1.969 - start);
        if (r > l) stroke(s < 0 ? 0.821 - l : l, -0.023 * s, z + start + l,
          s < 0 ? 0.821 - r : r, z + start + r, 0.044, ivory, 0.034);
      }
  });
  const edge = [[a - 0.315, rear], [a - 0.315, front + 0.166], [a + 0.481, front - 0.387],
    [b - 0.444, front - 0.387], [b + 0.315, front + 0.166], [b + 0.315, rear]];
  for (let i = 1; i < edge.length; i++) {
    const s = edge[i - 1], t = edge[i];
    segment(...s, ...t, (w) => {
      B(-0.028, -0.035, 4.354, w + 0.026, 0.119, 4.631, peacock);
      B(-0.069, -0.103, 4.626, w + 0.07, 0.121, 4.714, board);
      B(-0.059, -0.084, 4.452, w + 0.057, 0.04, 4.511, fir);
    });
    const v = (p, z) => new V(p[0], p[1], z);
    const p = new V(c, rear, 4.667), q = new V(c, rear, 4.373);
    quad(v(s, 4.666), v(t, 4.666), p, p, tar);
    quad(v(t, 4.372), v(s, 4.372), q, q, ivory);
  }
  for (const u of [c - 1, c + 1]) downlight(u, -0.947, 4.347);
  planks(c - 1.61, c + 1.69, -0.91, 4.668, 0.992, tan, 0.189);
  for (const u of [c - 1.61, c + 1.69]) sideGuard(u, -0.91, rear, 4.668, tan);
}

export function standpipe(x, y, z) {
  B(x - 0.239, y - 0.057, z, x + 0.239, y + 0.02, z + 0.257, paper);
  sign('FDC', x, y - 0.068, z + 0.051, 0.363, 0.135, rose);
  line(x, y, z - 0.194, x, y - 0.318, z - 0.194, 0.074, splash);
  for (const k of directions) {
    line(x, y - 0.302, z - 0.194, x + k * 0.117, y - 0.451, z - 0.194, 0.048, splash);
  }
}
