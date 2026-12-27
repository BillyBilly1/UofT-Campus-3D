import { emitter } from '../design.js';
import {
  group,
  wall,
  edges,
  lid,
  rect,
  rod,
  quad,
  v,
  B,
  M,
  Z,
  black,
  zinc,
  stone,
  pebbles,
  grout,
  bronze,
  warm,
  lamp,
  curtain,
  sign,
} from './cast.js';

const paver = new M(0xb4afa7, 0.0214),
  brass = new M(0xb89967, 0.49),
  navy = new M(0x12345c, 0.21);
const asphalt = new M(0x98918b, 0.0213);

// Six triangles recessed into the underside. The plates on the sample
// wall are modelled as etched lines, without a guessed inscription.
function pergola(x, y) {
  const corners = Array.from({ length: 6 }, (_, i) => {
    const a = (-Math.PI * i) / 3;
    return [x + 2.04 * Math.cos(a), y + 2.04 * Math.sin(a)];
  });
  const center = v(x, y, 3.16);
  lid(corners, 3.77, pebbles);
  for (let i = 0; i < 6; i++) {
    const [u, w] = corners[i],
      A = v(u, w, 3.16),
      C = v(...corners[(i + 1) % 6], 3.16);
    const f = wall(corners[i], corners[(i + 1) % 6]);
    f.ledge(0, f.width, 3.14, 3.77, -0.204, 0.016, stone);
    B(u - 0.169, w - 0.169, 0.028, u + 0.169, w + 0.169, 3.27, pebbles);
    B(u - 0.19, w - 0.19, 0.077, u + 0.19, w + 0.19, 0.243, stone);
    const mid = center
      .add(A)
      .add(C)
      .scale(1 / 3);
    const pts = [center, A, C],
      inner = pts.map((p) => p.scale(0.74).add(mid.scale(0.26)).add(Z.scale(0.228)));
    for (let j = 0; j < 3; j++) {
      const k = (j + 1) % 3;
      quad(pts[j], pts[k], inner[k], inner[j], pebbles);
      rod(pts[j], pts[k], 0.069, warm, 4);
    }
    quad(...inner, inner[2], grout);
    if (i === 0 || i === 3) rod(mid.add(Z.scale(0.122)), mid.add(Z.scale(0.235)), 0.084, lamp, 10);
    if (i !== 4 && i !== 1) continue;
    // Aggregate, bush hammered and smooth cast sample panels.
    for (let k = 0; k < 5; k++) {
      const z = 0.137 + 0.41 * k;
      f.ledge(0.11, f.width - 0.11, z, z + 0.41, -0.167, 0.162, k === 1 || k === 4 ? pebbles : stone);
      f.panel(0.119, f.width - 0.12, z, z + 0.022, 0.177, grout);
      const back = wall(corners[(i + 1) % 6], corners[i]);
      back.panel(0.11, f.width - 0.11, z, z + 0.41, 0.167, k === 1 || k === 4 ? pebbles : warm);
    }
    if (i === 1)
      for (const z of [0.874, 1.435]) {
        f.ledge(0.55, 1.49, z, z + 0.494, 0.149, 0.2, brass);
        f.panel(0.57, 1.471, z + 0.021, z + 0.469, 0.214, bronze);
        for (let j = 0; j < 7; j++)
          f.panel(0.672, 1.363 - 0.04 * (j % 3), z + 0.101 + 0.049 * j, z + 0.11 + 0.049 * j, 0.227, brass);
      }
  }
  lid(corners, 0.173, asphalt);
}

function lampPost(x, y) {
  const bulb = (z, h, r, q, m) => rod(v(x, y, z), v(x, y, h), r, m, 12, q);
  emitter(v(x, y, 4.23), 9.64, 249, 0xffe4c0);
  bulb(0.09, 0.32, 0.184, 0.154, black);
  bulb(0.31, 4.09, 0.086, 0.062, black);
  bulb(4, 4.17, 0.118, 0.245, black);
  bulb(4.15, 4.55, 0.218, 0.328, lamp);
  bulb(4.54, 4.61, 0.348, 0.358, black);
  bulb(4.61, 4.755, 0.358, 0.06, zinc);
  for (const s of [-1, 1])
    for (const k of [-1, 1])
      rod(v(x + s * 0.134, y + k * 0.134, 4.12), v(x + s * 0.253, y + k * 0.253, 4.56), 0.023, black, 5);
}

function bench(x, y) {
  for (let i = 0; i < 7; i++) {
    B(x - 0.204 + i * 0.074, y - 0.94, 0.563, x - 0.145 + i * 0.074, y + 0.94, 0.603, black);
    B(x - 0.263 - i * 0.021, y - 0.94, 0.644 + i * 0.073, x - 0.212 - i * 0.021, y + 0.94, 0.695 + i * 0.073, black);
  }
  for (const d of [-0.794, 0.794]) {
    B(x - 0.192, y + d - 0.04, 0.1, x + 0.136, y + d + 0.04, 0.58, black);
    B(x - 0.251, y + d - 0.062, 0.145, x + 0.184, y + d + 0.062, 0.203, black);
    rod(v(x - 0.146, y + d, 0.551), v(x - 0.33, y + d, 1.155), 0.034, black, 7);
    rod(v(x - 0.25, y + d, 0.86), v(x + 0.22, y + d, 0.86), 0.033, black, 7);
    rod(v(x + 0.22, y + d, 0.86), v(x + 0.2, y + d, 0.58), 0.033, black, 7);
  }
}

// Public bicycle rings, distinct from the square hoops under the Common.
function ringRack(x, y, angle) {
  const p = (t) =>
    v(
      x + Math.cos(angle) * 0.292 * Math.cos(t),
      y + Math.sin(angle) * 0.292 * Math.cos(t),
      0.816 + 0.292 * Math.sin(t),
    );
  rod(v(x, y, 0.09), v(x, y, 1.184), 0.049, zinc, 8);
  rod(v(x, y, 0.132), v(x, y, 0.213), 0.114, bronze, 8);
  for (let k = 0; k < 14; k++) rod(p((k * Math.PI) / 7), p(((k + 1) * Math.PI) / 7), 0.026, zinc, 5);
}

function signpost(x, y, word) {
  const f = wall([x, y + 0.535], [x, y - 0.535]);
  for (const l of [0, 1.02]) f.ledge(l, l + 0.048, 0.12, 1.92, -0.051, 0.057, black);
  B(x - 0.063, y - 0.527, 0.437, x + 0.06, y + 0.527, 1.925, navy);
  f.panel(0.105, 0.344, 1.629, 1.84, 0.073, warm);
  sign(f, word, 0.537, 1.288, 0.87, 0.115, 0.083, warm);
  for (let k = 0; k < 4; k++) f.panel(0.173, 0.924 - k * 0.066, 0.989 - 0.136 * k, 1.015 - 0.136 * k, 0.087, warm);
}

export function libraryGrounds() {
  group('Robarts Library / St George forecourt and time capsule pergola');
  pergola(380.97, 228.87);
  emitter(v(380.97, 228.87, 3.08), 3.86, 59, 0xffe4be);
  for (const [x, y, z] of [
    [435.67, 288.55, 3.14],
    [436.63, 301.29, 3.14],
    [415.89, 333.13, 8.04],
    [415.81, 264.72, 8.04],
    [400.58, 256.53, 8.04],
    [338.57, 259.65, 4.01],
  ]) {
    emitter(v(x, y, z), 5.13, 59, 0xffdfa9);
  }
  // Follow the edge of the existing St George footway. Preserve the tree
  // pits between the widened paved areas and the cycle lane.
  const aprons = [
    [
      [423.41, 264.14],
      [431.48, 260.47],
      [444.64, 253.73],
      [444.64, 259.88],
      [426.22, 267.49],
    ],
    [
      [433.15, 287.39],
      [435.77, 302.96],
      [444.1, 307.18],
      [444.1, 281.96],
      [439.38, 284.21],
    ],
    [
      [424.07, 337.47],
      [432.62, 334.24],
      [441.41, 339.64],
      [444.36, 340.97],
      [444.36, 326.76],
      [433.12, 329.11],
      [421.88, 336.01],
    ],
    [
      [396.07, 229.46],
      [401.17, 229.46],
      [401.17, 219.05],
      [396.07, 218.43],
    ],
  ];
  for (const p of aprons) lid(p, 0.181, paver);
  for (let i = 0; i < 9; i++) {
    const y = 284.44 + i * 2.436;
    const x = i < 2 ? 439 : i < 7 ? 437.25 : 439.02;
    B(x, y, 0.18, 444.08, y + 0.023, 0.186, asphalt);
  }
  for (const [x, y] of [
    [441.68, 277.47],
    [443.42, 297.31],
    [442.71, 313.91],
    [443.32, 331.74],
  ])
    lampPost(x, y);
  for (const y of [308.34, 318.13, 335.29]) {
    B(441.49, y - 1.33, 0.12, 444.43, y + 1.33, 0.17, asphalt);
    bench(442.69, y);
  }
  for (let i = 0; i < 6; i++) {
    ringRack(439.64 + i * 0.299, 283.51 + i * 0.989, 0);
    ringRack(433.04 + 1.32 * i, 332.66 + 0.68 * i, -1.14);
    ringRack(437.43 + 0.913 * i, 329.42 - 0.27 * i, 1.29);
  }
  // The pair of worn aggregate seats flank the turn into Sussex Avenue.
  for (const [x, y] of [
    [442.48, 361.34],
    [441.22, 367.46],
  ]) {
    B(x - 0.294, y - 1.027, 0.122, x + 0.294, y + 1.027, 0.653, pebbles);
    B(x - 0.312, y - 1.061, 0.647, x + 0.312, y + 1.061, 0.709, stone);
  }
  // Short hoops on the Harbord return, clear of the corner crossing.
  for (let j = 0; j < 6; j++) ringRack(424.55 + j * 1.43, 224.05 + j * 0.801, -1.12);
  signpost(438.14, 265.57, 'FISHER');
  signpost(440.54, 306.83, 'ROBARTS');
  signpost(441.77, 333.87, 'BISSELL');
}

// North and south returns of the addition meet the main building at
// different depths. The north end has staggered joints and slit lights.
export function commonReturns() {
  const back = wall([347.85, 323.63], [347.85, 259.13]);
  back.panel(0, back.width, 0.08, 4.63, 0, pebbles);
  for (const [a, b] of [
    [263.048, 276.413],
    [317.346, 323.589],
  ]) {
    const plan = rect(347.82, a, 358.11, b);
    edges(plan, (w, k) => {
      if (k === 0 || k === 2) return;
      const W = w.width;
      w.panel(0, W, 0.145, 4.6, 0.017, pebbles);
      for (let j = 0; j < 4; j++) {
        const z = 4.853 + 4.596 * j;
        w.ledge(0, W, z - 0.28, z + 0.528, -0.42, 0.096, stone);
        curtain(w, 0, W, z + 0.52, z + 4.34, 7, -0.078, 1.38, { frame: zinc, light: j % 2 === 0 });
      }
      w.ledge(0, W, 22.98, 23.45, -0.2, 0.139, pebbles);
      w.ledge(0, W, 23.42, 23.54, -0.22, 0.16, zinc);
    });
    lid(plan, 23.38);
  }
}

export function northScreen(f) {
  const w = f.width;
  const ivory = new M(0xb8b5ad, 0.0214);
  for (const [l, r] of [
    [0, 0.31],
    [0.55, 2.47],
    [2.69, w],
  ]) {
    f.ledge(l, r, 4.562, 23.32, -0.13, 0.031, ivory);
    for (let z = 5.1; z < 23.29; z += 1.789) f.panel(l, r, z, z + 0.014, 0.048, asphalt);
    for (let x = l + 0.75; x < r - 0.2; x += 1.26) f.panel(x, x + 0.018, 4.6, 23.3, 0.051, asphalt);
  }
  for (const x of [0.31, 2.47]) curtain(f, x, x + 0.23, 4.74, 23.3, 1, -0.084, 1.16, { light: false });
  f.ledge(0, w, 23.24, 23.51, -0.22, 0.103, zinc);
}
