import { readingBay, pendant, pours } from './formwork.js';
import { fluting, pointedStudy, bracket, boardMarks, eastDoor } from './aggregate.js';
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
  taper,
  quad,
  M,
  Z,
  pier,
  bands,
  entry,
  curtain,
  charcoal,
  warm,
  stone,
  pebbles,
  sill,
  grout,
  black,
  zinc,
  lamp,
  reveal,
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
const rib = new M(0x696969, pebbles.g);
const roof = 61.69;

// Narrow bronze windows alternate with exposed-aggregate ribs. The head
// and feet are offset in section, including the recess behind each hood.
function stacks(f, a, b, lo, seed) {
  const pitchStart = 32.37;
  const l = a + 0.23,
    r = b - 0.23;
  const z0 = lo + 1.7;
  const lower = [
    [a + 0.19, -0.16],
    [a + 0.19, 0.12],
    [b - 0.19, 0.12],
    [b - 0.19, -0.16],
  ];
  const upper = [
    [a + 0.04, -0.16],
    [a + 0.04, 1.16],
    [b - 0.04, 1.16],
    [b - 0.04, -0.16],
  ];
  const xy = (ring) =>
    ring.map(([x, d]) => {
      const p = f.at(x, 0, d);
      return [p.x, p.y];
    });
  // u cross n is +Z, so these local outlines are clockwise.
  taper(xy(lower), xy(upper), lo, z0, pebbles, 0.25);
  f.ledge(a + 0.04, b - 0.04, z0, z0 + 0.38, -0.28, 1.16, sill);
  for (const x of [a, b - 0.09]) f.ledge(x, x + 0.09, z0 + 0.38, roof - 0.34, -0.54, 0.17, stone);
  f.ledge(a + 0.04, b - 0.04, roof - 0.45, roof + 0.02, -0.085, 1.19, warm);
  const teeth = seed % 3 === 1 ? 3 : 2;
  const pitch = (r - l) / teeth;
  const inset = seed % 3 === 1 ? 0.31 : 0.25;
  for (let k = 0; k < teeth; k++) {
    const x = l + pitch * (k + 0.5);
    // Narrow vertical vision strips are real openings. The transom line
    // aligns with the floors of the projecting corner reading rooms.
    let s = z0 + 0.38;
    for (let floor = -2; floor < 7; floor++) {
      const high = Math.min(roof - 0.45, pitchStart + (floor + 1) * 4.128);
      if (high < s + 0.46) continue;
      reveal(f, x - inset, x + inset, s, high - 0.19, {
        depth: 1.18,
        frame: charcoal,
        plane: -0.09,
        blind: false,
        sill: false,
      });
      for (const t of [x-inset+0.054,x+inset-0.054])
        f.ledge(t-0.019,t+0.019,s,high-0.185,-0.082,0.038,black);
      f.ledge(x-inset,x+inset,high-0.243,high-0.183,-0.092,0.052,zinc);
      if ((k+floor+seed)%3 !== 0) {
        f.ledge(x-0.134,x+0.134,high-0.594,high-0.511,-1.071,-0.502,lamp);
        f.ledge(x-0.161,x+0.161,high-0.516,high-0.472,-1.108,-0.487,black);
      }
      f.ledge(x - inset, x + inset, high - 0.196, high, -0.14, 0.114, charcoal);
      s = high;
    }
    if (s < roof - 0.46) f.ledge(x - inset, x + inset, s, roof - 0.45, -0.25, 0.15, stone);
  }
  for (let k = 0; k <= teeth; k++) {
    const x = k ? l + pitch * (k - 0.5) + inset : a + 0.04,
      y = k === teeth ? b - 0.04 : l + pitch * (k + 0.5) - inset;
    const d = k === 0 || k === teeth ? 0.99 : 1.12;
    f.ledge(x, y, z0 + 0.37, roof - 0.44, -0.134, d, rib);
    fluting(f, x, y, z0 + 0.404, roof - 0.45, d + 0.002, 0.166);
    for (let h = 32.36; h < roof - 0.5; h += 4.128)
      if (h > z0 + 0.6) {
        f.ledge(x, y, h - 0.064, h + 0.062, d - 0.012, d + 0.072, stone);
        f.panel(x,y,h-0.087,h-0.064,d+0.069,grout);
        for (const t of [x+0.027,y-0.027]) {
          f.ledge(t-0.027,t+0.027,h-0.068,h+0.047,0.018,d+0.073,pebbles);
        }
      }
  }
}

// Deep suspended boxes step up and down at the foot of the stack ribs.
// The narrower one sits over the centre of each set of three.
function carrel(f, a, b, high, narrow) {
  const x = (a + b) / 2;
  const w = narrow ? 1.36 : 1.92,
    reach = narrow ? 2.32 : 1.78;
  const foot = high - 1.58,
    top = high + (narrow ? 7.29 : 5.85);
  const outline = (width, d) =>
    [
      [x - width, -0.46],
      [x - width, d],
      [x + width, d],
      [x + width, -0.46],
    ].map(([u, t]) => {
      const p = f.at(u, 0, t);
      return [p.x, p.y];
    });
  taper(outline(w - 0.39, 0.32), outline(w, reach), foot, high, stone, 0.235);
  lid(outline(w - 0.39, 0.32), foot, pebbles, true);
  for (const t of [x - w, x + w - 0.331]) f.ledge(t, t + 0.331, high, top, 0.067, reach, warm);
  f.ledge(x - w, x + w, high, high + 0.59, -0.018, reach, stone);
  f.ledge(x - w, x + w, top - 0.43, top, -0.04, reach, warm);
  const l = x - w + 0.33,
    r = x + w - 0.33;
  curtain(f, l, r, high + 0.59, top - 0.43, narrow ? 1 : 2, reach - 0.215, 1.08, { split: 0.48, light: true });
  f.ledge(l, r, high + 0.6, high + 1.46, reach - 0.197, reach - 0.129, pebbles);
  bracket(f, x, w, reach, high, top);
  readingBay(f,l,r,high+1.52,top-0.435,reach-0.215,narrow ? 1 : 2);
  for (const t of [x-w,x+w-0.327])
    pours(f,t,t+0.327,high+0.151,top-0.448,reach,0.83);
  // The inclined soffit has long board marks. Continue the perimeter
  // flashing around both cheeks of each suspended study room.
  f.ledge(x-w-0.067,x+w+0.067,top+0.103,top+0.163,-0.118,reach+0.084,zinc);
  f.ledge(x-w+0.057,x+w-0.057,top+0.162,top+0.19,0.147,reach-0.019,grout);
}

// Each pier is wider at the base. Glazed reading rooms start behind it.
// Ribbed soffits under the projecting bays remain visible at pedestrian level.
function hall(f, a, b, i, door) {
  const l = a + 0.59,
    r = b - 0.59,
    high = i % 3 === 1 ? 26.16 : 21.44;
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
  curtain(f, l, r, 4.97, 12.86, 3, -0.73, 3.32, { split: 0.52 });
  foyer(f, l, r, 4.97, 12.86, -0.73, 3.32, true);
  // Two occupied floor plates are visible through the tall recessed bays.
  f.ledge(l+0.018,r-0.018,8.946,9.153,-4.015,-0.882,stone);
  f.ledge(l+0.017,r-0.017,8.953,9.075,-0.932,-0.82,black);
  for (const h of [8.946,12.725]) {
    for (const side of [-1,1]) {
      const m = (l+r)/2 + side*(r-l)*0.253;
      pendant(f,m,h,-2.008,0.373);
      const base = h-3.136;
      f.ledge(m-0.751,m+0.751,base,base+0.081,-2.91,-2.136,new M(0x825434,0.0218));
      for (const offset of [-0.572,0.572]) f.ledge(m+offset-0.028,m+offset+0.028,base-0.704,base,-2.814,-2.276,black);
    }
  }
  f.ledge(l, r, 12.85, 13.91, -0.78, 0.47, stone);
  bands(f, l, r, 12.85, 13.91, 0.47);
  curtain(f, l, r, 13.91, high - 0.24, 3, -0.93, 2.3, { split: 0.64, light: i % 3 !== 1 });
  for (const t of [high-0.317,high-3.31]) {
    for (const u of [0.18,0.5,0.82])
      pendant(f,l+(r-l)*u,t,-2.154,0.371);
    if (t < high-1) f.ledge(l,r,t,t+0.166,-3.196,-1.135,grout);
  }
  f.ledge(l, r, high - 0.25, high + 0.32, -1.21, 0.52, pebbles);
  for (let k = 0; k < 3; k++) {
    const u = l + ((r - l) * k) / 3;
    quad(
      f.at(u, high - 0.261, 0.4),
      f.at(u + (r - l) / 6, high - 0.261, -0.76),
      f.at(u + (r - l) / 3, high - 0.261, 0.4),
      f.at(u + (r - l) / 3, high - 0.261, 0.4),
      grout,
    );
  }
  // Return to the deep-set glazing above the public hall.
  for (const x of [l, r - 0.18]) f.ledge(x, x + 0.18, 13.91, high - 0.249, -0.984, -0.16, stone);
  for (const x of [l + 0.21, (l + r) / 2, r - 0.21]) {
    for (const e of [-1, 1]) rod(f.at(x, 12.78, -0.585), f.at(x + e * 0.632, 12.78, 0.377), 0.053, stone, 4);
  }
  stacks(f, a, b, high, i);
  carrel(f, a, b, high, i % 3 === 1);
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
    if (l > 4.5) for (const x of [0.52, l - 0.52]) {
      w.panel(x,x+0.024,0.03,h-0.14,0.029,grout);
      w.panel(x+0.024,x+0.049,0.03,h-0.14,0.029,sill);
    }
    w.ledge(0,l,h-0.338,h-0.211,0.012,0.057,grout);
    w.ledge(-0.024,l+0.024,h+0.082,h+0.137,-0.251,0.125,zinc);
    for (let x=0.733; x<l-0.18; x+=1.468)
      w.ledge(x-0.018,x+0.018,h+0.047,h+0.147,-0.261,0.139,black);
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
    const n = j === 2 ? 4 : 3;
    for (let i = 0; i < n; i++) {
      const l = a + ((b - a) * i) / n,
        r = a + ((b - a) * (i + 1)) / n;
      hall(f, l, r, i, (k === 6 && j === 0 && i === 0) || (k === 4 && j === 4 && i === 2));
    }
  }
}

function prow(f, reach) {
  const m = f.width / 2;
  const low = 28.65,
    h = 34.72;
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
  lid(above, h, pebbles, true);
  lid(above, 59.56);
  for (const [a, b] of [
    [left, apex],
    [apex, right],
  ]) {
    const w = wall(toXY(a), toXY(b));
    pointedStudy(w, a === apex, h);
  }
  f.panel(0, f.width, h, roof, -0.002, pebbles);
  f.ledge(0, f.width, 59.41, roof, -0.12, 0.24, stone);
}

export function robartsTower() {
  group('Robarts Library / triangular stacks, suspended carrels and east doors');
  edges(ring, (f, i) => {
    if (i === 0 || i === 4 || i === 6) side(f, i);
    else if (i === 3 || i === 5 || i === 7) prow(f, i === 5 ? 6.12 : 6.28);
    else {
      pier(f, 0, f.width, -0.11, roof, 0.03, stone);
      f.ledge(0, f.width, roof - 0.31, roof + 0.02, -0.316, 0.09, warm);
    }
  });
  lid(ring, roof);
  const core = [
    [369.63, 276.77],
    [369.63, 313.05],
    [381.96, 320.1],
    [413.78, 301.74],
    [413.65, 287.86],
    [381.99, 269.68],
  ];
  closed(core, 61.64, 65.35, warm);
  edges(core, (w) => {
    w.ledge(0, w.width, 65.21, 65.47, -0.15, 0.074, sill);
    for (let x = 0.51; x < w.width - 2.5; x += 4.49) {
      w.panel(x, x + 2.69, 62.12, 63.74, 0.033, grout);
      for (let k = 0; k < 9; k++) {
        const z=62.161+0.173*k;
        quad(w.at(x+2.69,z,0.203),w.at(x,z,0.203),w.at(x,z+0.125,0.052),w.at(x+2.69,z+0.125,0.052),zinc);
        w.ledge(x,x+2.69,z-0.024,z+0.013,0.179,0.209,black);
      }
      for (const u of [x,x+1.311,x+2.62]) w.ledge(u,u+0.069,62.051,63.759,0.018,0.25,zinc);
      w.ledge(x-0.063,x+2.753,63.726,63.817,-0.014,0.328,stone);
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
  for (const [h, p] of caps) closed(p, 65.34, h, stone);
  stackRoof(ring, core, caps, roof);
}
