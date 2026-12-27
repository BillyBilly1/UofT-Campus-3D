import { fluting } from './aggregate.js';
import { readingBay, pendant, bronzeWindow } from './formwork.js';
import { fisherRoof, bissellPlant, rim, laps } from './roofscape.js';
import { vault, siding } from './fisher-stone.js';
import {
  group,
  edges,
  lid,
  closed,
  taper,
  quad,
  M,
  stone,
  warm,
  pebbles,
  grout,
  shade,
  sill,
  zinc,
  black,
  bronze,
  rod,
  curtain,
  entry,
  sign,
  bands,
  pier,
  reveal,
} from './cast.js';

// The east and west end towers of Bissell have overhanging boxed windows
// above almost blind, deeply recessed concrete. No glass at sidewalk height.
function oriel(f, west) {
  const w = f.width;
  const a = 1.04,
    b = w - a;
  const z = 10.61;
  pier(f, 0, a, -0.18, 26.78, 0.28);
  pier(f, b, w, -0.18, 26.78, 0.28);
  const band = (p, d) =>
    [
      [a + p, -0.5],
      [a + p, d],
      [b - p, d],
      [b - p, -0.5],
    ].map(([x, y]) => {
      const u = f.at(x, 0, y);
      return [u.x, u.y];
    });
  // Battered plinth and relief lettering over it (St George, south end).
  f.ledge(a, b, -0.18, 1.76, -0.59, 0.417, stone);
  bands(f, a, b, 0, 1.75, 0.417);
  taper(band(0, 0.417), band(0, -0.28), 1.76, 3.39, stone);
  f.panel(a, b, 3.38, z, -0.34, pebbles);
  for (let t = a + 0.067; t < b; t += 0.158) f.ledge(t, t + 0.059, 3.39, z, -0.37, -0.259, stone);
  if (!west) {
    sign(f, 'FACULTY OF INFORMATION', w / 2, 4.17, w * 0.634, 0.312, -0.187);
    sign(f, 'ISCHOOL', w * 0.714, 3.78, w * 0.207, 0.304, -0.182);
  }
  f.ledge(a, b, z - 0.035, z + 0.04, -0.64, 0.199, pebbles);
  taper(band(0.23, 0.19), band(-0.17, 1.71), z, z + 1.32, pebbles, 0.19);
  const l = a - 0.17,
    r = b + 0.17;
  f.ledge(l, r, z + 1.3, 12.74, -0.48, 1.71, stone);
  f.ledge(l, r, 21.86, 22.57, -0.46, 1.71, warm);
  for (const x of [l, (l + r) * 0.5 - 0.41, r - 0.8]) pier(f, x, x + 0.8, 12.73, 21.87, 1.71, warm, -0.39);
  for (const x of [l + 0.8, (l + r) * 0.5 + 0.39]) {
    const y = x + (r - l - 2.38) / 2;
    curtain(f, x, y, 12.74, 21.86, 1, 1.392, 2.85, { split: 0.55, light: west });
    // Ribbed solid panels below the tall two-part lights, with an
    // independent hopper sash and deep metal shadow at the midpoint.
    f.ledge(x,y,12.82,16.79,1.479,1.509,pebbles);
    fluting(f,x+0.036,y-0.036,12.854,16.741,1.511,0.112);
    f.ledge(x,y,18.326,18.439,1.354,1.542,bronze);
    f.ledge(x,y,18.439,18.477,1.373,1.544,zinc);
    f.ledge(x,y,16.94,17.171,1.377,1.536,black);
    for (const u of [x+0.1,y-0.1])
      f.ledge(u-0.027,u+0.027,17.091,18.409,1.387,1.541,black);
    pendant(f,(x+y)*0.5,21.51,0.313,0.327);
    for(let t=x+0.118; t<y-0.05; t+=0.156) {
      const h=20.312+0.058*Math.sin(11.9*t);
      f.ledge(t-0.068,t+0.068,h,21.706,1.094,1.128,west ? stone : grout);
    }
    f.ledge(x, y, 16.78, 16.95, 1.48, 1.593, bronze);
  }
  // Underside and cheek panels, either side of the projecting room.
  for (const x of [l, r]) {
    const q = x === l ? -0.015 : 0.015;
    f.ledge(x + Math.min(q, 0), x + Math.max(0, q), 11.92, 22.56, -0.49, 1.71, stone);
  }
  curtain(f, a, b, 22.57, 25.48, 3, -0.69, 1.98, { split: 0.78 });
  f.ledge(a, b, 25.48, 26.78, -0.73, 0.28, stone);
  bands(f, 0, w, 25.48, 26.78, 0.28);
}

const ink = new M(0x165078, 0.29),
  magenta = new M(0x91325a, 0.29);
function banners(f, x) {
  const w = 1.14;
  f.ledge(x - 0.052, x + 0.052, 3.39, 13.25, 0.46, 0.98, black);
  for (let z of [3.55, 12.92]) f.ledge(x - w * 0.58, x + w * 0.58, z, z + 0.06, 0.945, 1.04, zinc);
  for (let i = 0; i < 6; i++) {
    const t = i / 6,
      d = 1.046 + 0.075 * Math.sin(t * 5.9);
    const q = (u) => f.at(x + u * w, 3.64 + 9.22 * t, d);
    const r = (u) => f.at(x + u * w, 3.64 + 9.22 * (t + 1 / 6), 1.046 + 0.075 * Math.sin((t + 1 / 6) * 5.9));
    quad(q(0.5), q(-0.5), r(-0.5), r(0.5), i === 0 || i === 5 ? magenta : ink);
  }
  f.panel(x - 0.4, x + 0.4, 11.39, 11.84, 1.13, sill);
  for (const z of [4.8, 5.15, 5.5]) f.panel(x - 0.37, x + 0.37, z, z + 0.076, 1.152, sill);
}

function bursary(f, street) {
  const w = f.width,
    n = street ? 5 : 2,
    pitch = (w - 1.04) / n;
  f.ledge(0, w, -0.21, 2.45, -0.67, 0.24, stone);
  bands(f, 0, w, 0, 2.4, 0.24);
  for (let i = 0; i <= n; i++) {
    const x = i * pitch;
    pier(f, x, x + 1.04, 2.45, 26.78, 0.622, warm, -0.48);
    if (street && i > 0 && i < n) {
      banners(f, x + 0.52);
      for (const z of [3.597,8.183,12.953]) {
        for (const t of [x+0.303,x+0.737]) {
          f.ledge(t-0.064,t+0.064,z-0.101,z+0.104,0.627,0.707,bronze);
          rod(f.at(t,z,0.686),f.at(x+0.52,z,0.947),0.028,zinc,6);
        }
      }
    }
    if (i === n) continue;
    const a = x + 1.04,
      b = x + pitch;
    curtain(f, a, b, 2.45, 6.41, 2, -0.47, 2.37, { split: 0.67 });
    f.ledge(a, b, 6.41, 7.67, -0.48, 0.083, stone);
    bands(f, a, b, 6.41, 7.65, 0.083);
    curtain(f, a, b, 7.67, 10.81, 2, -0.47, 2.2, { split: 0.73 });
    const lip = (offset) =>
      [
        [a, -0.54],
        [a, offset],
        [b, offset],
        [b, -0.54],
      ].map(([s, t]) => {
        const p = f.at(s, 0, t);
        return [p.x, p.y];
      });
    taper(lip(0.051), lip(1.175), 10.81, 12.09, pebbles, 0.223);
    const l = a + 0.37,
      r = b - 0.37;
    for (const k of [a, r]) pier(f, k, k + 0.37, 12.08, 25.44, 1.18, stone);
    for (let j = 0; j < 3; j++) {
      const z = 12.08 + j * 4.44;
      curtain(f, l, r, z, z + 4.23, 1, 0.766, 2.18, { split: 0, light: j === 1 || i % 2 === 1 });
      f.ledge(l, r, z + 4.23, z + 4.45, 0.49, 0.94, bronze);
      readingBay(f,l,r,z,z+4.18,0.766,i+j);
      // The upper readings are separated by deep shadow joints. The
      // narrow shadow beneath each lintel also wraps the edge of the sill.
      f.ledge(l-0.039,r+0.039,z+4.368,z+4.453,0.817,1.218,sill);
      f.ledge(l-0.018,r+0.018,z+4.334,z+4.381,0.82,1.179,grout);
      for (const t of [l+0.11,r-0.11])
        f.ledge(t-0.042,t+0.042,z+0.09,z+4.177,0.817,0.974,bronze);
    }
    f.ledge(a, b, 25.39, 26.78, -0.36, 0.69, stone);
    bands(f, a, b, 25.39, 26.78, 0.69);
  }
}

export function bissellBuilding() {
  group('Claude T. Bissell Building / Sussex reading bays and south lobby');
  const outline = [
    [400.46, 352.55],
    [400.59, 362.33],
    [409.4, 367.62],
    [418.65, 372.84],
    [440.81, 359.96],
    [440.62, 339.21],
    [432.48, 334.69],
    [424.83, 338.67],
    [415.09, 334.91],
    [409.01, 338.41],
    [408.7, 347.94],
  ];
  edges(outline, (w, i) => {
    const W = w.width;
    if (i === 5 || i === 0) oriel(w, i === 0);
    else if (i === 3 || i === 1) bursary(w, i === 3);
    else if (i === 4) {
      // Tall ribbed, largely blank return to St George.
      for (const [a, b] of [
        [0, 4.13],
        [W - 3.9, W],
      ])
        pier(w, a, b, -0.23, 26.78, 0.14);
      const l = 4.13,
        r = W - 3.9;
      w.panel(l, r, -0.11, 26.78, -0.034, pebbles);
      w.ledge(l, r, -0.2, 2.38, -0.22, 0.028, stone);
      bands(w, l, r, 0, 2.38, 0.028);
      for (let k = l + 0.08; k < r; k += 0.172) w.ledge(k, k + 0.069, 2.38, 26.71, -0.05, 0.069, stone);
      for (let h = 4.82; h < 26.7; h += 4.34) w.panel(l, r, h, h + 0.035, 0.082, grout);
    } else if (i === 6 || i === 7 || i === 8) {
      if (i === 7) {
        pier(w, 0, W, -0.2, 4.73, 0.053);
        const c = W * 0.52;
        for (const [a, b] of [
          [0, c - 1.85],
          [c + 1.85, W],
        ]) {
          pier(w, a, a + 0.31, 4.73, 9.45, 0.19);
          curtain(w, a + 0.31, b - 0.31, 4.73, 9.45, 2, -0.38, 2.48);
          pier(w, b - 0.31, b, 4.73, 9.45, 0.19);
        }
        entry(w, c, 4.73, 3.7, 8.8, 'BISSELL BUILDING', -0.32);
      } else {
        for (const x of [0, W - 0.44]) pier(w, x, x + 0.44, -0.2, 10.91, 0.39);
        curtain(w, 0.44, W - 0.44, 0.11, 4.29, 3, -0.42, 2.64, { split: 0.63 });
        w.ledge(0, W, 4.29, 4.84, -0.49, 0.53, stone);
        curtain(w, 0.44, W - 0.44, 4.84, 9.45, 4, -0.42, 2.67, { split: 0.77 });
      }
      w.ledge(0, W, 9.45, 10.91, -0.42, 0.53, stone);
      // Two square openings cut through the solid south wall (ERA 5).
      // Continue the lifts of concrete right up to their reveals.
      pier(w,0,W,10.91,23.32,0.12);
      pier(w,0,W,24.12,26.78,0.12);
      let edge = 0;
      for (const x of [W * 0.27, W * 0.71]) {
        pier(w,edge,x-0.394,23.32,24.12,0.12);
        reveal(w,x-0.394,x+0.394,23.32,24.12,{ plane:-0.173, depth:1.189, blind:false, frame:bronze, sill:false });
        w.ledge(x-0.416,x+0.416,23.263,23.342,-0.182,0.175,grout);
        edge=x+0.394;
      }
      pier(w,edge,W,23.32,24.12,0.12);
    } else {
      pier(w, 0, W, -0.17, 4.33, 0.18, warm);
      pier(w, 0, W, 25.87, 26.78, 0.18, warm);
      let edge = 0;
      for (let t = 0; t < 3; t++) {
        const x = (W * (t + 1)) / 4;
        pier(w,edge,x-0.233,4.33,25.87,0.18,warm);
        for (let j = 0; j < 5; j++) {
          const z = 4.33 + j*4.308;
          w.ledge(x-0.233,x+0.233,z,z+0.465,-0.312,0.067,bronze);
          curtain(w,x-0.233,x+0.233,z+0.464,z+4.307,1,-0.212,1.071,{split:0,light:(j+t)%3===0});
        }
        edge=x+0.233;
      }
      pier(w,edge,W,4.33,25.87,0.18,warm);
    }
    w.ledge(0, W, 26.68, 26.845, -0.21, 0.212, warm);
  });
  lid(outline, 26.78);
  const pent = [
    [408.7, 347.94],
    [413.24, 350.7],
    [424.48, 344.19],
    [424.68, 338.61],
    [415.09, 334.91],
    [409.01, 338.41],
  ];
  closed(pent, 26.75, 30.41, pebbles);
  bissellPlant(outline,pent);
  edges(pent, (w, i) => {
    w.ledge(0, w.width, 30.11, 30.58, -0.2, 0.31, sill);
    if (i !== 1 && i !== 3) return;
    for (const x of [0.67, w.width - 3.51]) {
      w.panel(x, x + 2.86, 27.39, 29.14, 0.013, black);
      for (let j = 0; j < 11; j++) w.ledge(x, x + 2.86, 27.4 + 0.156 * j, 27.459 + 0.156 * j, 0.014, 0.164, zinc);
    }
    w.panel(w.width / 2 - 0.95, w.width / 2 + 0.95, 26.77, 28.96, 0.017, bronze);
  });
  for (const p of [
    [
      [437.47, 351.43],
      [437.55, 352.86],
      [440.89, 354.7],
      [442.07, 353.8],
      [442.2, 350.32],
      [440.76, 349.56],
    ],
    [
      [409.23, 369.29],
      [412.3, 371.02],
      [413.71, 370.12],
      [413.83, 366.52],
      [412.47, 365.92],
      [409.38, 367.86],
    ],
  ]) {
    closed(p, -0.16, 28.61, stone);
    rim(p,28.61,0.194);
    laps(p,28.61,0,1,0.631);
    edges(p, (w) => bands(w, 0, w.width, 0, 28.6));
  }
}

// The rare book vault has a nearly windowless stone lower box. A flared
// soffit carries the wider perimeter gallery above it. The exhaust tower
// with its projecting louvred head is separate from that gallery.
export function fisherLibrary() {
  group('Thomas Fisher Rare Book Library / vault, flared gallery and exhaust stack');
  const base = [
    [401.09, 231.46],
    [401.15, 240.91],
    [412.9, 247.79],
    [428.92, 256.5],
    [437.09, 251.97],
    [437.11, 242.33],
    [409.55, 226.25],
  ];
  const eaves = [
    [399.14, 230.19],
    [399.24, 242.02],
    [411.9, 249.48],
    [428.96, 258.79],
    [439.16, 253.19],
    [439.13, 241.13],
    [409.56, 223.85],
  ];
  edges(base, vault);
  taper(base, eaves, 15.199, 17.87, pebbles, 0.48);
  edges(eaves, (f, i) => {
    const w = f.width;
    f.ledge(0, w, 17.86, 18.72, -0.32, 0.079, warm);
    siding(f);
    const n = Math.max(3, Math.round(w / 1.91)),
      s = w / n;
    for (let j = 0; j < n; j++) {
      const x = j * s;
      f.ledge(x, x + s * 0.69, 18.71, 23.12, -0.33, 0.04, pebbles);
      fluting(f, x + 0.002, x + s * 0.69 - 0.002, 18.72, 23.12, 0.041, 0.152);
      for (const t of [x + s * 0.69, x + s - 0.05]) f.ledge(t, t + 0.05, 18.703, 23.111, -0.26, 0.063, bronze);
      bronzeWindow(f,x+s*0.69,x+s,18.71,23.12,-0.25,1,bronze);
      // Thin fins return into the deep aggregate cheeks of the vault.
      for (const u of [x+s*0.69+0.057,x+s-0.057]) {
        f.ledge(u-0.014,u+0.014,18.77,23.064,-0.224,0.073,black);
        for (let k=0;k<3;k++)
          f.ledge(u-0.023,u+0.023,19.021+1.92*k,19.1+1.92*k,-0.209,0.096,zinc);
      }
      if (j%3===1) pendant(f,x+s*0.84,22.948,-0.971,0.192);
      f.ledge(x + s * 0.69, x + s, 19.42, 19.488, -0.289, -0.194, bronze);
      f.ledge(x + s * 0.69, x + s, 19.36, 19.429, -1.367, -0.445, warm);
      reveal(f, x + s * 0.69, x + s, 18.71, 23.12, {
        depth: 1.33,
        plane: -0.25,
        blind: false,
        sill: false,
        frame: bronze,
      });
    }
    f.ledge(0, w, 23.12, 24.18, -0.42, 0.073, warm);
    bands(f, 0, w, 23.12, 24.18, 0.074, 0.48);
    f.ledge(0, w, 24.14, 24.32, -0.42, 0.125, sill);
  });
  lid(eaves, 24.18);
  const core = [
    [420, 232.46],
    [420.1, 234.16],
    [423.32, 237.24],
    [426.97, 236.21],
    [426.94, 232.08],
    [422.55, 229.28],
  ];
  const head = [
    [419.22, 231.62],
    [419.35, 234.64],
    [423.32, 237.45],
    [427.33, 236.32],
    [427.37, 230.5],
    [422.43, 227.54],
  ];
  closed(core, -0.133, 25.4, warm);
  edges(core, (f) => bands(f, 0, f.width, 0, 25.38));
  taper(core, head, 25.39, 28.29, stone);
  edges(head, (f, i) => {
    if (i === 5 || i === 0) {
      f.panel(0, f.width, 28.28, 35.3, -0.21, black);
      for (let j = 0; j < 25; j++) {
        const z=28.36+j*0.267;
        quad(f.at(f.width,z,0.087),f.at(0,z,0.087),f.at(0,z+0.178,-0.183),f.at(f.width,z+0.178,-0.183),grout);
        f.ledge(0,f.width,z-0.009,z+0.043,0.045,0.11,bronze);
      }
      for (let k=1; k<4; k++) {
        const x = f.width*k/4;
        f.ledge(x-0.044,x+0.044,28.311,35.267,-0.201,0.156,zinc);
      }
      f.ledge(0,f.width,28.207,28.353,-0.28,0.201,stone);
      for (const x of [0, f.width - 0.32]) f.ledge(x, x + 0.32, 28.28, 35.3, -0.27, 0.22, stone);
    } else pier(f, 0, f.width, 28.28, 35.3, 0.016, stone);
  });
  lid(head, 35.3);
  fisherRoof(eaves, head);
  closed(
    [
      [403.65, 244.26],
      [407.26, 246.32],
      [407.25, 250.43],
      [409.33, 251.49],
      [411.97, 250.23],
      [411.95, 245.71],
      [405.26, 241.73],
    ],
    -0.141,
    25.54,
    stone,
  );
  closed(
    [
      [415.24, 254.64],
      [417.74, 256.31],
      [421.26, 254.11],
      [425.17, 256.46],
      [426.11, 255.43],
      [426.06, 253.94],
      [419.46, 249.91],
      [415.27, 252.27],
    ],
    -0.122,
    18.86,
    warm,
  );
}
