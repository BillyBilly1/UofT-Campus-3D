import { pendant } from './formwork.js';
import { pointedStudy, boardMarks, eastDoor } from './aggregate.js';
import { stackBay, soffit } from './stack-bays.js';
import { stackRoof } from './roofscape.js';
import {
  group,
  foyer,
  libraryVestibule,
  wall,
  rect,
  edges,
  lid,
  closed,
  quad,
  M,
  Z,
  pier,
  bands,
  entry,
  curtain,
  warm,
  stone,
  pebbles,
  sill,
  grout,
  black,
  zinc,
  lamp,
  rod,
} from './cast.js';

// In plan the three blunt ends carry very different lower returns. At the
// stack floors the suspended reading bays extend past the abutments to
// points again. Dimensions are local metres, derived from massing 138792.
const ring = [
  [358.02, 259.82],
  [357.62, 329.76],
  [360.09, 330.84],
  [360.09, 336.92],
  [366.43, 340.65],
  [439.49, 298.11],
  [439.53, 291.66],
  [366.43, 249.37],
  [360.31, 252.54],
  [360.26, 259.82],
];
const roof = 61.69;

// Each pier is wider at the base. Glazed reading rooms start behind it.
// Ribbed soffits under the projecting bays remain visible at pedestrian level.
function hall(f, a, b, kind, door) {
  const i = kind === 'raised' ? 1 : 0;
  const l = a + 0.59,
    r = b - 0.59,
    high = kind === 'corner' ? 29.412 : i ? 26.16 : 21.44;
  pier(f, a, l, -0.19, high + 0.15, 0.47, stone, -1.04);
  pier(f, r, b, -0.19, high + 0.15, 0.47, stone, -1.04);
  if (door) {
    entry(f, (l + r) / 2, 0.166, r - l, 3.36, 'ROBARTS LIBRARY', -0.48);
    libraryVestibule(f, l, r, 0.166, 3.36, -0.48);
    eastDoor(f, l, r);
    f.ledge(l, r, 4.01, 4.97, -0.46, 0.46, stone);
    for (const x of [l + 0.33, r - 0.33]) f.ledge(x - 0.09, x + 0.09, 3.19, 3.28, -0.5, 0.14, lamp);
  } else {
    f.ledge(l, r, -0.15, 1.05, -0.28, 0.281, stone);
    curtain(f, l, r, 1.05, 3.67, 2, -0.49, 1.75, { split: 0.65, light: i % 3 !== 1 });
    f.ledge(l, r, 3.665, 4.97, -0.54, 0.46, stone);
    bands(f, l, r, 3.72, 4.97, 0.46);
  }
  curtain(f, l, r, 4.97, 12.86, r - l < 3 ? 2 : 3, -0.73, 3.32, { split: 0.52 });
  foyer(f, l, r, 4.97, 12.86, -0.73, 3.32, true);
  // Two occupied floor plates are visible through the tall recessed bays.
  f.ledge(l + 0.018, r - 0.018, 8.946, 9.153, -4.015, -0.882, stone);
  f.ledge(l + 0.017, r - 0.017, 8.953, 9.075, -0.932, -0.82, black);
  for (const h of [8.946, 12.725]) {
    for (const side of r - l < 3.7 ? [0] : [-1, 1]) {
      const m = (l + r) / 2 + side * (r - l) * 0.253;
      pendant(f, m, h, -2.008, 0.373);
      const base = h - 3.136;
      f.ledge(m - 0.751, m + 0.751, base, base + 0.081, -2.91, -2.136, new M(0x825434, 0.0218));
      for (const offset of [-0.572, 0.572])
        f.ledge(m + offset - 0.028, m + offset + 0.028, base - 0.704, base, -2.814, -2.276, black);
    }
  }
  f.ledge(l, r, 12.85, 13.91, -0.78, 0.47, stone);
  bands(f, l, r, 12.85, 13.91, 0.47);
  if (kind === 'raised') {
    curtain(f, l, r, 13.91, 20.483, 2, -0.93, 2.4, { split: 0.614, light: false });
    // The raised reading room bears on a continuous board-formed pier.
    pier(f, l, r, 20.481, high + 0.163, 0.47, stone, -1.02);
    soffit(f, l, r, 20.389, 0.928);
  } else if (kind === 'corner') {
    curtain(f, l, r, 13.91, 21.739, 3, -0.93, 2.38, { split: 0.53 });
    f.ledge(l, r, 21.581, 22.203, -0.961, 0.432, stone);
    curtain(f, l, r, 22.187, high - 0.24, 2, -0.819, 2.39, { split: 0.466 });
    f.ledge(l, r, 25.972, 26.54, -0.942, 0.3, warm);
    soffit(f, l, r, 21.489, 0.804);
  } else {
    curtain(f, l, r, 13.91, high - 0.24, 2, -0.93, 2.3, { split: 0.64, light: true });
  }
  for (const t of i ? [20.443, 17.725] : [high - 0.317, high - 3.31]) {
    for (const u of r - l < 3 ? [0.276, 0.724] : [0.18, 0.5, 0.82]) pendant(f, l + (r - l) * u, t, -2.154, 0.371);
    if (t < high - 1) f.ledge(l, r, t, t + 0.166, -3.196, -1.135, grout);
  }
  f.ledge(l, r, high - 0.25, high + 0.32, -1.21, 0.52, pebbles);
  soffit(f, l, r, high - 0.337, 0.898);
  soffit(f, l, r, 12.761, 0.73);
  // Return to the deep-set glazing above the public hall.
  for (const x of [l, r - 0.18]) f.ledge(x, x + 0.18, 13.91, high - 0.249, -0.984, -0.16, stone);
  for (const x of [l + 0.21, (l + r) / 2, r - 0.21]) {
    for (const e of [-1, 1]) rod(f.at(x, 12.78, -0.585), f.at(x + e * 0.632, 12.78, 0.377), 0.053, stone, 4);
  }
  stackBay(f, a, b, kind);
}

// Remotely sensed massing gives the narrow neck and flared stair tower
// footprints more reliably than the height of the unoccupied stair caps.
// The parapets clear the stack roof in the south and north elevations.
const cores = {
  0: [
    [
      [352.3, 280.8],
      [352.8, 281.3],
      [357, 279.1],
      [358.8, 280.1],
      [358.7, 276.1],
      [356.8, 277.3],
      [353.1, 275],
      [352.3, 275.6],
    ],
    [
      [352.2, 314],
      [353, 314.4],
      [357, 312.3],
      [358.8, 313.2],
      [359, 309.5],
      [356.5, 310.9],
      [353.1, 308.4],
      [352.1, 309.1],
    ],
  ],
  4: [
    [
      [389.1, 335.4],
      [390, 335.9],
      [394.2, 333.5],
      [394.2, 332.4],
      [390.4, 330.2],
      [391.4, 328.8],
      [390.4, 328.2],
      [387.5, 329.8],
      [387.8, 330.3],
      [389.1, 331.1],
    ],
    [
      [416.2, 313.2],
      [417.9, 314.4],
      [418, 318.9],
      [418.6, 319.4],
      [423, 316.9],
      [423, 315.6],
      [419.3, 313.8],
      [419.6, 311.6],
      [419.3, 311.4],
    ],
  ],
  6: [
    [
      [415.9, 276.4],
      [419, 278.3],
      [419.6, 277.4],
      [419.4, 276.4],
      [423.2, 274.3],
      [423.5, 273.4],
      [418.8, 270.3],
      [417.7, 271],
      [418.1, 275.3],
      [416.7, 275.6],
    ],
    [
      [387.4, 260],
      [390.4, 261.8],
      [390.9, 260.6],
      [390.6, 259.7],
      [394.6, 257.6],
      [394.5, 256.5],
      [389.7, 253.9],
      [389.1, 254.5],
      [389.2, 258.8],
      [387.9, 259.1],
    ],
  ],
};

function shaft(f, a, b, h, ring) {
  f.ledge(a, b, -0.14, roof, -0.2, 0.02, pebbles);
  edges(ring, (w) => {
    const l = w.width;
    w.panel(0, l, -0.14, h, 0, l > 4.6 ? warm : stone);
    bands(w, 0, l, 0, h);
    if (l > 4.5)
      for (const x of [0.52, l - 0.52]) {
        w.panel(x, x + 0.024, 0.03, h - 0.14, 0.029, grout);
        w.panel(x + 0.024, x + 0.049, 0.03, h - 0.14, 0.029, sill);
      }
    w.ledge(0, l, h - 0.338, h - 0.211, 0.012, 0.057, grout);
    w.ledge(-0.024, l + 0.024, h + 0.082, h + 0.137, -0.251, 0.125, zinc);
    for (let x = 0.733; x < l - 0.18; x += 1.468)
      w.ledge(x - 0.018, x + 0.018, h + 0.047, h + 0.147, -0.261, 0.139, black);
    w.ledge(0, l, h - 0.16, h + 0.08, -0.22, 0.103, sill);
  });
  lid(ring, h + 0.04);
}

function side(f, k) {
  const s = f.width / 84.5;
  // Breaks correspond to the elevator/stair shafts on the civic outline.
  const spans = k === 0 ? [0, 19.21, 24.54, 59.83, 64.8, 84.5] : [0, 24.67, 29.89, 55.53, 60.78, 84.5];
  for (let j = 0; j < 5; j++) {
    const a = spans[j] * s,
      b = spans[j + 1] * s;
    if (j % 2) {
      shaft(f, a, b, j === 1 ? 65.54 : 65.25, cores[k][j === 1 ? 0 : 1]);
      continue;
    }
    // The western return already has its two outermost bays on
    // separate survey edges. Keep both east entrances at their surveyed
    // jambs. Between the stairs the elevation repeats in two triads,
    // with a single low hanging carrel on either side of the shafts.
    const corner = k !== 0 && j !== 2 ? (b - a) / 3 : 0;
    const p = a + (j === 0 ? corner : 0),
      q = b - (j === 4 ? corner : 0);
    if (corner && j === 0) hall(f, a, p, 'corner', k === 6);
    const raised = j === 2 ? [2, 5] : [j === 0 ? 1 : 2];
    const n = j === 2 ? 8 : 4;
    for (let i = 0; i < n; i++) {
      const l = p + ((q - p) * i) / n,
        r = p + ((q - p) * (i + 1)) / n;
      hall(f, l, r, raised.includes(i) ? 'raised' : 'side', false);
      if ((j === 2 && [0, 3, 6].includes(i)) || (j === 0 && i === 2) || (j === 4 && i === 0)) {
        // Smooth recessed masonry separates the vertical pleats.
        pier(f, r - 0.347, r + 0.347, 20.81, 61.567, 0.68, stone, 0.031);
        f.ledge(r - 0.416, r + 0.416, 60.967, 61.536, 0.312, 0.767, sill);
      }
    }
    if (corner && j === 4) hall(f, q, b, 'corner', k === 4);
  }
}

function prow(f, reach) {
  const m = f.width / 2;
  const low = 28.65,
    h = 34.144;
  const apex = f.at(m, 0, reach),
    foot = f.at(m, 0, reach * 0.22);
  const left = f.at(0.003, 0),
    right = f.at(f.width - 0.003, 0);
  pier(f, 0, 0.89, -0.131, h, 0.28);
  pier(f, f.width - 0.89, f.width, -0.131, h, 0.28);
  for (let i = 0; i < 4; i++) {
    const z = [-0.16, 6.89, 14.12, 22.84, 31.2];
    curtain(f, 0.89, f.width - 0.89, z[i], z[i + 1] - 0.05, 3, -0.27, 2.12, { split: 0.56 });
    f.ledge(0.89, f.width - 0.89, z[i + 1] - 0.76, z[i + 1] + 0.01, -0.41, 0.5, warm);
  }
  f.ledge(0, f.width, 31.11, h, -0.13, 0.221, pebbles);
  for (const pts of [
    [left, foot, apex],
    [right, foot, apex],
  ]) {
    const [q, b, t] = pts;
    const A = q.add(Z.scale(low)),
      B = b.add(Z.scale(low)),
      C = t.add(Z.scale(h)),
      D = q.add(Z.scale(h));
    boardMarks(A, B, C, D);
    if (q === left) quad(B, A, D, C, pebbles);
    else quad(A, B, C, D, pebbles);
  }
  const toXY = (p) => [p.x, p.y];
  lid([left, foot, right].map(toXY), low, pebbles, true);
  // Slender stilt and the open triangular beams below the reading point.
  const post = rect(foot.x - 0.51, foot.y - 0.51, foot.x + 0.51, foot.y + 0.51);
  closed(post, -0.18, low + 0.1, stone);
  edges(post, (w) => bands(w, 0, w.width, 0, low));
  for (const z of [6.34, 13.57, 22.27, 28.08]) {
    closed([left, foot, right].map(toXY), z, z + 0.61, warm, warm, true);
  }
  const above = [left, apex, right].map(toXY);
  pointedStudy(f, above, h, reach);
}

export function robartsTower() {
  group('Robarts Library / triangular stacks, suspended carrels and east doors');
  edges(ring, (f, i) => {
    if (i === 0 || i === 4 || i === 6) side(f, i);
    else if (i === 2 || i === 8) hall(f, 0, f.width, 'corner', false);
    else if (i === 3 || i === 5 || i === 7) prow(f, i === 5 ? 6.12 : 6.28);
    else {
      pier(f, 0, f.width, -0.11, roof, 0.03, stone);
      f.ledge(0, f.width, roof - 0.31, roof + 0.02, -0.316, 0.09, warm);
    }
  });
  lid(ring, roof, new M(0x877d79, 0.0213));
  const core = [
    [369.63, 276.77],
    [369.63, 313.05],
    [381.96, 320.1],
    [413.78, 301.74],
    [413.65, 287.86],
    [381.99, 269.68],
  ];
  closed(core, 61.64, 65.35, warm, new M(0x897f79, 0.0213));
  edges(core, (w) => {
    w.ledge(0, w.width, 65.21, 65.47, -0.15, 0.074, sill);
    for (let x = 0.51; x < w.width - 2.5; x += 4.49) {
      w.panel(x, x + 2.69, 62.12, 63.74, 0.033, grout);
      for (let k = 0; k < 9; k++) {
        const z = 62.161 + 0.173 * k;
        quad(
          w.at(x + 2.69, z, 0.203),
          w.at(x, z, 0.203),
          w.at(x, z + 0.125, 0.052),
          w.at(x + 2.69, z + 0.125, 0.052),
          zinc,
        );
        w.ledge(x, x + 2.69, z - 0.024, z + 0.013, 0.179, 0.209, black);
      }
      for (const u of [x, x + 1.311, x + 2.62]) w.ledge(u, u + 0.069, 62.051, 63.759, 0.018, 0.25, zinc);
      w.ledge(x - 0.063, x + 2.753, 63.726, 63.817, -0.014, 0.328, stone);
    }
  });
  const caps = [
    [
      67.61,
      [
        [369.61, 284.64],
        [375.43, 288.03],
        [389.17, 279.96],
        [388.82, 273.52],
        [381.99, 269.68],
        [369.63, 276.77],
      ],
    ],
    [
      66.07,
      [
        [369.63, 313.05],
        [381.96, 320.1],
        [388.93, 316.13],
        [389.07, 309.69],
        [375.51, 301.92],
        [369.62, 305.62],
      ],
    ],
    [
      66.8,
      [
        [400.81, 302.54],
        [406.82, 306.07],
        [413.78, 301.74],
        [413.65, 287.86],
        [406.78, 283.88],
        [400.9, 287.26],
      ],
    ],
  ];
  for (const [h, p] of caps) edges(p, (f) => f.panel(0, f.width, 65.34, h, 0, stone));
  stackRoof(ring, core, caps, roof);
}
