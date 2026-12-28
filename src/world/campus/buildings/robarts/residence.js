import { innisDirectory } from './innis-arch.js';
// 111 St George. Retain the measured rear elevations, roof terraces and
// curved entrance. The long west front is split by the municipal chords
// of four projecting rooms, a stair slit and two recessed circulation bays.
import {
  B,
  v,
  quad,
  M,
  wall,
  zinc,
  bronze,
  pebbles,
  charcoal,
  lamp,
  entry,
  curtain,
  reveal,
  glazing,
  rod,
  lid,
} from './cast.js';
import { emitter } from '../design.js';

const clay = new M(0xad5e45, 0.0215),
  rise = new M(0xc47a63, 0.38),
  precast = new M(0xb9a89b, 0.0216);
const frame = new M(0x444240, 0.35),
  fascia = new M(0x6d6c70, 0.38),
  stone = new M(0xb8ab9e, 0.0216);

function plinth(f, a, b, h) {
  f.ledge(a, b, -0.1, h, -0.081, 0.056, stone);
  for (let k = 0; k < h / 0.238; k++) {
    const z = 0.238 * k;
    f.panel(a, b, z, z + 0.018, 0.069, pebbles);
    for (let x = a + 0.38 * (k % 2); x < b - 0.018; x += 0.756)
      f.panel(x, x + 0.015, z, Math.min(h, z + 0.228), 0.07, pebbles);
  }
}

function awning(f, reach, n) {
  const w = f.width;
  const at = (x, t) => f.at(x, 3.46 + 0.204 * t, t);
  for (let j = 0; j < n; j++) {
    const a = (j * w) / n,
      b = ((j + 1) * w) / n;
    const p = at(a, 0),
      q = at(b, 0),
      r = at(b, reach),
      s = at(a, reach);
    quad(p, q, r, s, glazing(-8));
    rod(s, r, 0.064, zinc, 5);
    rod(p, s, 0.079, fascia, 5);
    rod(f.at(a, 2.96), s, 0.063, fascia, 5);
    if (j === n - 1) rod(q, r, 0.084, fascia, 5);
  }
  f.ledge(0, w, 3.107, 3.48, -0.067, 0.176, fascia);
}

// The glass canopy continues past the south doors and across the path
// from the Rotman court. The break in the glass lies over a box girder.
function court() {
  const span = wall([482.16, 389.12], [482.16, 403.97]);
  awning(span, 2.25, 10);
  const other = wall([482.16, 403.97], [482.16, 389.12]);
  awning(other, 1.89, 10);
  B(481.98, 389.12, 2.991, 482.34, 404.33, 3.46, fascia);
  for (const y of [390.14, 396.03, 402.33]) {
    B(482.92, y - 0.114, 0.124, 483.14, y + 0.114, 3.54, charcoal);
    B(480.21, y - 0.054, 2.973, 483.81, y + 0.054, 3.134, zinc);
    B(480.47, y - 0.077, 2.922, 482.01, y + 0.078, 2.978, lamp);
    emitter(v(481.11, y, 2.83), 4.12, 62, 0xffdfbd);
  }
  const p = [
    [471.42, 394.24],
    [471.42, 406.86],
    [480.73, 406.9],
    [483.56, 402.56],
    [484.51, 402.47],
    [484.46, 394.24],
  ];
  lid(p, 0.168, new M(0x958b82, 0.0213));
  for (let j = 0; j < 8; j++) B(471.6, 395.1 + 1.36 * j, 0.165, 481.9, 395.132 + 1.36 * j, 0.174, pebbles);
  for (const [x, y, w, d] of [
    [472.41, 404.41, 4.31, 0.44],
    [476.32, 402.12, 0.44, 2.32],
    [472.41, 402.04, 4.42, 0.44],
  ]) {
    B(x, y, 0.109, x + w, y + d, 0.311, pebbles);
    for (let k = 0; k < 5; k++) {
      const l = k * 0.089;
      const [u, v, X, Y] = d < 1 ? [0, l, w, l + 0.079] : [l, 0, l + 0.079, d];
      B(x + u, y + v, 0.307, x + X, y + Y, 0.384, new M(0xb58c60, 0.0218));
    }
  }
  const signWall = wall([472.48, 431.35], [472.47, 432.69]);
  innisDirectory(signWall);
  lid(
    [
      [470.61, 432.33],
      [470.58, 436.44],
      [478.81, 436.59],
      [478.92, 431.95],
    ],
    0.173,
    stone,
  );
}

function bay(f, h, y) {
  const w = f.width;
  const wide = y > 448;
  const ground = 3.59;
  // The two projecting brick bays shelter a deeply recessed lower light.
  plinth(f, 0, 0.36, ground);
  plinth(f, w - 0.36, w, ground);
  curtain(f, 0.36, w - 0.36, 0.138, ground, 3, -0.84, 2.02, { frame, split: 0.72 });
  f.ledge(0, w, ground, 4.12, -1.11, 0.053, clay);
  for (const z of [4.12, 7.04, 9.96]) {
    const r = wide ? w - 0.063 : w - 0.31;
    f.ledge(0, 0.31, z, z + 1.78, -0.29, 0.067, clay);
    f.ledge(r, w, z, z + 1.78, -0.29, 0.067, clay);
    const box = z > 9 && !wide;
    const d = box ? 0.647 : 0.071;
    if (box) {
      for (const x of [0.154, w - 0.161]) f.ledge(x - 0.157, x + 0.156, z - 0.762, h, -0.173, d, rise);
      f.ledge(0.003, w - 0.007, z - 0.789, z, -0.281, d, rise);
      for (let k = 0; k < 5; k++)
        f.panel(0.008, w - 0.012, z - 0.764 + 0.155 * k, z - 0.742 + 0.155 * k, d + 0.006, bronze);
    }
    reveal(f, 0.31, r, z, z + 1.78, {
      depth: 2.176,
      plane: d - 0.153,
      frame,
      divisions: 4,
      sill: false,
      blind: false,
    });
    f.ledge(0.31, r, z - 0.078, z + 0.011, d - 0.167, d + 0.041, zinc);
    f.ledge(0, w, z + 1.773, Math.min(z + 2.92, h), -0.163, d, box ? rise : clay);
    if (box) f.ledge(-0.022, w + 0.016, h - 0.058, h + 0.127, -0.14, d + 0.055, zinc);
  }
}

function flat(f, h, y) {
  const w = f.width,
    a = 0.491,
    b = w - 0.487;
  // The two narrow rooms adjoining the arch have a single paired
  // casement and two small air grilles over a tall ground-floor light.
  if (y > 428 && y < 437) {
    for (const x of [0, w - 0.451]) plinth(f, x, x + 0.451, 1.51);
    for (const x of [0, w - 0.451]) f.ledge(x, x + 0.451, 1.51, 3.373, -0.162, 0.071, clay);
    curtain(f, 0.448, w - 0.447, 0.158, 3.301, 3, -0.17, 2.79, { frame, split: 0.766, light: false });
    f.ledge(0, w, 3.301, 4.119, -0.21, 0.069, clay);
    const c = w * 0.5 + (y < 432 ? 0.28 : -0.28);
    for (const z of [4.117, 7.034, 9.968]) {
      for (const [l, u] of [
        [0, c - 0.793],
        [c + 0.793, w],
      ])
        f.ledge(l, u, z, z + 1.776, -0.159, 0.067, clay);
      reveal(f, c - 0.794, c + 0.794, z, z + 1.779, {
        frame,
        divisions: 2,
        depth: 2.051,
        sill: false,
        blind: false,
      });
      f.ledge(c - 0.848, c + 0.848, z - 0.031, z + 0.022, -0.147, 0.14, bronze);
      f.ledge(0, w, z + 1.776, Math.min(z + 2.944, h), -0.152, 0.065, clay);
      const x = y < 432 ? 0.392 : w - 0.77;
      for (const t of [x, x + 0.227]) {
        f.panel(t, t + 0.198, z + 1.231, z + 1.398, 0.078, frame);
        for (let j = 0; j < 3; j++)
          f.panel(t, t + 0.198, z + 1.256 + j * 0.053, z + 1.269 + j * 0.053, 0.083, bronze);
      }
    }
    f.ledge(0, w, 9.739, 9.857, -0.086, 0.204, stone);
    return;
  }
  plinth(f, 0, a, 1.51);
  plinth(f, b, w, 1.51);
  for (const [l, r] of [
    [0, a],
    [b, w],
  ])
    f.ledge(l, r, 1.505, h, -0.26, 0.039, clay);
  curtain(f, a, b, 0.174, 2.79, Math.max(2, Math.round(w / 1.53)), -0.16, 2.82, { frame, split: 0.8 });
  f.ledge(a, b, 2.787, 3.493, -0.21, 0.066, frame);
  for (let k = 0; k < 7; k++) f.panel(a, b, 2.826 + k * 0.086, 2.853 + k * 0.086, 0.08, fascia);
  f.ledge(a, b, 3.493, 4.122, -0.227, 0.029, clay);
  for (const z of [4.12, 7.04, 9.96]) {
    const single = z > 9 && (y < 426 || y > 444);
    const span = 0.34;
    const l = a + (b - a) * span,
      r = b - (b - a) * span;
    if (single) {
      const m = (a + b) / 2;
      f.ledge(a, m - 0.81, z, z + 1.763, -0.18, 0.038, clay);
      f.ledge(m + 0.81, b, z, z + 1.763, -0.18, 0.038, clay);
      reveal(f, m - 0.81, m + 0.81, z, z + 1.763, { depth: 1.49, divisions: 2, frame, sill: false });
    } else {
      for (const [s, e] of [
        [a, l],
        [r, b],
      ])
        reveal(f, s, e, z, z + 1.763, { depth: 1.49, divisions: 2, frame, sill: false });
      f.ledge(l, r, z, z + 1.763, -0.147, 0.006, rise);
      for (let k = 0; k < 9; k++) f.panel(l, r, z + 0.144 + k * 0.178, z + 0.162 + k * 0.178, 0.027, bronze);
    }
    f.ledge(a, b, z + 1.757, Math.min(h, z + 2.92), -0.183, 0.035, z < 9 ? precast : clay);
  }
}

function cornerDoor(f, h) {
  const w = f.width;
  plinth(f, 0, 0.248, 3.46);
  plinth(f, w - 0.248, w, 3.46);
  entry(f, w / 2, 0.165, w - 0.496, 3.154);
  awning(f, 1.61, 3);
  for (const z of [3.47, 6.53, 9.59]) {
    f.ledge(0, w, z, z + 0.572, -0.337, 0.22, z < 4 ? fascia : precast);
    curtain(f, 0, w, z + 0.569, z + 3.068, 2, 0.041, 2.1, { frame, split: 0, light: z < 7 });
  }
  f.ledge(0, w, 12.64, h + 0.063, -0.34, 0.226, precast);
  emitter(f.at(w / 2, 2.91, 0.31), 4, 69, 0xffdea6);
}

// Called only on the contiguous public sides of the original survey. The
// arch is rendered by the existing oriel modeller further along the street.
export function innisStreet(f, z, h, id) {
  const { x, y } = f.o,
    w = f.width;
  if (id === 138331 && (x < 484 || (x < 487.9 && y < 403)) && y < 465.7 && z < 0) {
    if (x < 479.16 && y > 432.28 && y < 435.66) return false;
    if (y < 405.3 && w > 3.3 && f.n.y < -0.88) {
      cornerDoor(f, h);
      court();
    } else if (y < 405.3 && w > 2.81 && f.n.y < -0.88) {
      cornerDoor(f, h);
    } else if (x > 480.4 && y < 405.3 && f.n.x < -0.9) {
      cornerDoor(f, h);
    } else if (f.n.x < -0.94 && w > 3.39) {
      if (x < 478.48) bay(f, h, y);
      else flat(f, h, y);
    } else {
      plinth(f, 0, w, 1.595);
      if (w > 1.8 && f.n.x < -0.98) {
        f.ledge(0, w, 1.588, 4.21, -0.156, 0.039, clay);
        for (const [a, b] of [
          [0, 0.14],
          [0.738, w],
        ])
          f.ledge(a, b, 4.21, h, -0.156, 0.039, clay);
        for (const [z, t] of [
          [4.21, 7.1],
          [7.1, 10.1],
          [10.1, h],
        ]) {
          reveal(f, 0.14, 0.738, z, z + 2.276, { frame, plane: -0.119, depth: 1.37 });
          f.ledge(0.14, 0.738, z + 2.276, t, -0.17, 0.039, clay);
        }
      } else f.ledge(0, w, 1.588, h, -0.156, 0.039, clay);
    }
    f.ledge(0, w, h - 0.048, h + 0.126, -0.132, 0.173, zinc);
    return true;
  }
  if ((id === 138330 || id === 138332) && f.n.x < -0.95 && w > 9 && x < 486 && z > 12) {
    const n = 5;
    for (let i = 0; i < n; i++) {
      const l = (w * i) / n,
        r = (w * (i + 1)) / n;
      const projected = id === 138332 && i < 2;
      const d = projected ? 1.061 : 0.071,
        m = projected ? rise : precast;
      const dz = (h - z) / 2;
      f.ledge(l, l + 0.374, z, h, -0.277, d, m);
      for (let j = 0; j < 2; j++) {
        const lo = z + j * dz;
        f.ledge(l + 0.374, r, lo, lo + 0.55, -0.224, d, m);
        curtain(f, l + 0.374, r, lo + 0.55, lo + 2.36, 2, d - 0.182, 2.19, { frame, light: j === 0, split: 0 });
        f.ledge(l + 0.374, r, lo + 2.36, lo + dz, -0.227, d, m);
      }
      if (projected) for (const t of [l, r - 0.068]) f.ledge(t, t + 0.068, z, h, -0.263, d, m);
    }
    return true;
  }
  return false;
}
