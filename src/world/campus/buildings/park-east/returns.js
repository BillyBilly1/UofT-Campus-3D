import { residence } from '../victoria/rowell.js';
import {
  M,
  segment,
  ash,
  light,
  pale,
  metal,
  bronze,
  charcoal,
  brown,
  slate,
  zinc,
  letters,
  sash,
  reveal,
  shop,
} from './common.js';
import { rooms, hip, dormer, chimney, gable, band, hood, archBand, eaves, red, soot } from './heritage.js';
import { masonLanding as stair } from '../../../../simulation/campus/park-steps.js';
import { tri, rod, shift, plate, fence, courses, brass } from './common.js';
import { arcade } from './heritage.js';

const carved = new M(0x494545, 0.34),
  mullion = new M(0xd3cfbf, 0.0214);
const masonBrick = new M(0x933f31, 0.0215);
function polygonBay(f, pts, base, top, lower) {
  const poly = pts.map(([s, d]) => {
    const p = f.at(s, 0, d);
    return [p.x, p.y];
  });
  for (let j = 0; j < 3; j++) {
    const side = segment(poly[j], poly[j + 1]),
      w = side.width;
    const frame = lower ? putty : carved;
    if (lower) {
      if (j === 1) sash(side, 0, w, base, 1.65, 0.32, 1.15, ash, null, { ratio: 0.89, divisions: 4, frame: metal });
      else side.panel(0, w, base, 1.65, 0, ash);
      band(side, 1.46, 0.187, putty);
    }
    sash(side, 0, w, lower ? 1.65 : base, top, lower ? 1.82 : 5.43, top - 0.36, lower ? masonBrick : carved, frame, {
      ratio: lower ? 0.819 : 0.901,
      frame: lower ? mullion : carved,
      divisions: j === 1 ? 2 : 1,
      transom: 0.707,
      head: true,
      plane: -0.114,
      depth: lower ? 1.749 : 1.295,
    });
    band(side, top - 0.173, 0.191, frame);
    if (lower) {
      const count = j === 1 ? 3 : 1;
      for (let i = 0; i < count; i++) {
        const s = (w * (i + 0.5)) / count;
        side.ledge(s - 0.24, s + 0.24, top, top + 0.364, -0.32, 0.047, masonBrick);
        side.ledge(s - 0.269, s + 0.269, top + 0.34, top + 0.423, -0.34, 0.066, ash);
      }
    } else {
      band(side, base - 0.03, 0.171, carved, 0.14);
      for (let p = 0.13; p < w - 0.05; p += 0.282) {
        side.ledge(p - 0.072, p + 0.072, base - 0.244, base, -0.11, 0.045, carved);
        rod(side.at(p, base - 0.279, 0.046), side.at(p, base - 0.187, 0.093), 0.066, carved, 6);
      }
      const cap = f.at(9.33, top + 0.717, 0.547);
      tri(side.at(w, top + 0.018), side.at(0, top + 0.018), cap, slate);
      rod(side.at(0, top + 0.018), cap, 0.035, carved, 5);
    }
  }
  plate(poly, top + 0.015, slate);
  if (!lower) {
    plate(poly, base, carved, true);
    rod(f.at(9.33, top + 0.68, 0.547), f.at(9.33, top + 0.932, 0.547), 0.061, metal, 6);
  }
}
// On the street face the crenellated bay is downstairs on the south.
// The oriel and the stone open arch are on the north, under a steep gable.
function masonFront(f, z, h) {
  const c = 10.39,
    top = stair.base + stair.rise * stair.count,
    w = f.width;
  const stone = new M(0xb99f7d, 0.0216);
  // Recessed entrance with a stone surround and an arched soffit.
  for (let i = 0; i < stair.count; i++) {
    const d = stair.depth + i * stair.tread;
    const t = top - i * stair.rise;
    f.ledge(c - stair.half, c + stair.half, 0.025, t - 0.049, i ? d : 0, d + stair.tread, ash);
    f.ledge(c - stair.half - 0.012, c + stair.half + 0.012, t - 0.049, t, i ? d : 0, d + stair.tread + 0.028, putty);
  }
  for (const s of [-1, 1]) {
    const u = c + s * 1.126;
    rod(f.at(u, top + 0.862, 0.631), f.at(u, top + 0.862, stair.depth + 0.135), 0.032, metal, 7);
    rod(f.at(u, top + 0.862, stair.depth + 0.135), f.at(u, stair.base + 0.854, stair.depth + 2.026), 0.032, metal, 7);
    for (const dx of [0, 2.026])
      rod(
        f.at(u, dx ? stair.base : top, stair.depth + dx),
        f.at(u, (dx ? stair.base : top) + 0.852, stair.depth + dx),
        0.028,
        metal,
        6,
      );
  }
  f.panel(0, 0.382, z, 4.631, 0, masonRed);
  f.panel(5.63, 5.911, z, 4.631, 0, masonRed);
  f.panel(8.928, w, z, top, 0, stone);
  f.panel(8.928, 9.061, top, 4.631, 0, stone);
  f.panel(11.72, w, top, 4.631, 0, stone);
  arcade(shift(f, 0.36), 9.061, 11.72, top, 3.12, 4.631, stone, putty, 0.43);
  reveal(f, 9.061, 11.72, top, 4.63, {
    divisions: 4,
    frame: metal,
    transom: 0.686,
    depth: 2.106,
    plane: -0.27,
    blind: false,
  });
  for (const s of [-1, 1]) {
    const u = c + 0.43 * s;
    f.ledge(u - 0.424, u + 0.424, top, top + 2.36, -0.275, -0.231, brown);
    for (const base of [top + 0.18, top + 1.059])
      f.ledge(u - 0.313, u + 0.313, base, base + 0.756, -0.235, -0.19, carved);
    f.ledge(c + 0.11 * s - 0.037, c + 0.11 * s + 0.037, top + 0.756, top + 1.219, -0.2, -0.089, brass);
  }
  f.ledge(8.927, w + 0.013, 4.518, 4.639, -0.05, 0.463, putty);
  letters(f, '43', c, 4.28, 0.324, 0.177, 0.498, bronze);
  // Twin round-arched windows beside the doorway.
  f.panel(5.911, 8.928, z, 1.643, 0, ash);
  courses(f, 5.911, 8.928, z, 1.643, stone, 0.018, 1.03, 0.418);
  for (const u of [6.665, 8.174]) {
    const a = u - 0.754,
      b = u + 0.754;
    f.panel(a, b, 1.642, 1.84, 0, masonBrick);
    arcade(f, a, b, 1.84, 3.556, 4.631, masonBrick, putty, 0.17);
    reveal(f, a, b, 1.84, 4.155, { frame: mullion, transom: 0.719, depth: 1.823, plane: -0.203, blind: false });
    f.ledge(a + 0.127, b - 0.127, 1.692, 1.834, 0, 0.178, putty);
  }
  polygonBay(
    f,
    [
      [0.382, 0],
      [1.335, 1.32],
      [4.621, 1.32],
      [5.63, 0],
    ],
    z,
    4.632,
    true,
  );
  // Narrow upstairs sashes over the south bay. Leave plain brick between the two projections.
  f.panel(0, 1.581, 4.631, 8.173, 0, masonBrick);
  for (const u of [2.371, 3.951])
    sash(f, u - 0.79, u + 0.79, 4.631, 8.173, 5.327, 7.346, masonBrick, null, {
      frame: mullion,
      ratio: 0.608,
      transom: 0.731,
    });
  f.panel(4.741, 7.946, 4.631, 8.173, 0, masonBrick);
  f.panel(10.714, w, 4.631, 8.173, 0, masonBrick);
  f.panel(7.946, 10.714, 4.631, 5.109, 0, masonBrick);
  f.panel(7.946, 10.714, 7.816, 8.173, 0, masonBrick);
  polygonBay(
    f,
    [
      [7.946, 0],
      [8.463, 0.904],
      [10.061, 0.904],
      [10.714, 0],
    ],
    5.107,
    7.817,
    false,
  );
  for (const [a, b] of [
    [0, 1.96],
    [10.15, w],
  ]) {
    const t = a === 0 ? 8.648 : h - 1.81;
    f.panel(a, b, 8.173, t, 0, masonBrick);
    f.ledge(a, b, t - 0.217, t, -0.227, 0.219, carved);
    f.panel(a, b, t, h, -0.801, masonRed);
    f.ledge(a, b, t - 0.128, t + 0.012, -0.831, 0.25, ash);
    for (const x of [a, b]) f.ledge(x - 0.081, x + 0.068, t, h, -0.81, -0.011, masonBrick);
    for (let x = a + 0.134; x < b - 0.012; x += 0.231) {
      rod(f.at(x, t, 0.12), f.at(x, t + 0.72, 0.12), 0.049, carved, 6);
      rod(f.at(x, t + 0.233, 0.12), f.at(x, t + 0.438, 0.12), 0.089, carved, 6);
    }
    f.ledge(a, b, t + 0.696, t + 0.814, -0.087, 0.22, carved);
  }
  sash(f, 1.96, 10.15, 8.173, h, 8.57, 10.089, masonBrick, ash, {
    divisions: 5,
    ratio: 0.459,
    frame: carved,
    transom: 0.713,
    plane: -0.123,
    blind: false,
  });
  f.ledge(1.88, 10.225, h - 0.212, h + 0.024, -0.021, 0.327, carved);
  for (let x = 2.01; x < 10.16; x += 0.558) f.ledge(x - 0.09, x + 0.09, h - 0.348, h - 0.193, 0.023, 0.21, metal);
  gable(f, 6.055, 8.533, h - 0.035, 14.826, 7.41, mullion, carved, slate, true);
  for (const s of [-1, 1])
    for (let i = 1; i <= 12; i++) {
      const x = 6.055 + 0.317 * i * s,
        y = 14.826 - 0.36 - i * 0.309;
      archBand(f, x, y, 0.093, 0.038, 0.13, carved, 0.151);
    }
  fence(f, 0.059, 5.886, 0.156, 1.009, 1.863);
}

const masonRed = new M(0x883f32, 0.0215),
  putty = new M(0xc9b998, 0.0216);
export function mansion43(f, z, h, pts) {
  const w = f.width,
    west = f.n.x < -0.93 && w > 11,
    bay = f.o.y < 99 && f.o.x > 1083 && f.o.x < 1090 && w < 4;
  if (west) return masonFront(f, z, h);
  rooms(
    f,
    z,
    h,
    pts,
    masonRed,
    [
      [4.17, 1.15, 3.61, 3.68, bay ? 0.75 : 0.56, 3, 2],
      [7.73, 4.94, 7.08, 3.67, 0.572, 2, 1],
      [0, 8.22, 9.96, 3.85, 0.482, 2, 1],
    ],
    putty,
    pale,
  );
  band(f, 0.08, 0.761, ash, 0.091);
  for (const y of [4.11, 7.51]) band(f, y, 0.16, putty, 0.174);
  eaves(f, h, bay ? ash : brown, bay ? 0.22 : 0.35);
  if (bay) {
    f.ledge(0.04, w - 0.04, h, h + 0.35, -0.297, 0.12, red);
    for (let t = 0.14; t < w - 0.26; t += 1.17)
      f.ledge(t, Math.min(w, t + 0.58), h + 0.33, h + 0.83, -0.36, 0.087, masonRed);
  } else if (w > 12) for (let q = 3; q < w - 1.9; q += 6.27) dormer(f, q, h - 0.071, 2.54, 1.73, 3.79, putty);
}
export function masonRoof() {
  plate(
    [
      [1082.944, 98.58],
      [1083.204, 95.0],
      [1084.8, 93.56],
      [1088.1, 93.63],
      [1089.329, 94.941],
      [1089.43, 98.69],
      [1089.43, 99.188],
      [1082.944, 99.151],
    ],
    10.717,
    slate,
  );
  hip(1085.378, 105.389, 18.6, 12.887, 10.656, 15.326, 5.681);
  hip(1095.45, 108.46, 7.72, 7.11, 10.648, 13.3, 3.11);
  chimney(1089.28, 102.25, 10.47, 15.934, masonRed, 4, true);
  chimney(1078.782, 99.129, 0.12, 14.817, masonRed, 2);
  chimney(1080.18, 109.29, 10.49, 15.42, red, 3);
}
const rose = new M(0xb4816b, 0.0215),
  grey = new M(0xa49888, 0.0216),
  smoked = new M(0x504e4c, 0.35);
export function rowell(f, z, h, pts, id) {
  if (residence(f, z, h, pts, id)) return;
  const w = f.width,
    wing = id === 139256;
  const width = wing ? 3.86 : 4.78,
    n = Math.max(1, Math.round(w / width)),
    b = w / n;
  if (h - z < 2.86 || w < 1.28) {
    f.panel(0, w, z, h, 0, grey);
    if (h - z > 1.64 && w > 4)
      for (let y = z + 0.42; y < h - 0.22; y += 0.217) f.ledge(0.54, w - 0.51, y, y + 0.1, 0, 0.057, smoked);
    band(f, h - 0.06, 0.084, metal);
    return;
  }
  if (id === 139254 && w > 11) return; // lower duplicate face of mechanical penthouse
  const levels = Math.max(1, Math.round((h - z) / 3.37)),
    story = (h - z) / levels;
  let start = 0;
  if (z < 0.12) {
    if (pts.length || (wing && f.n.y > 0.9)) {
      const doors = pts.length ? pts : [w * 0.44];
      shop(f, z, z + story, doors, smoked, 1.65);
      const m = pts.length ? pts.reduce((s, x) => s + x, 0) / pts.length : doors[0];
      hood(f, m, 5.93, story - 0.31, 2.13, pale);
      for (const x of [m - 2.98, m + 2.98]) f.ledge(x - 0.41, x + 0.41, z, story * 2.05, -0.1, 1.21, pale);
      f.ledge(m - 3.33, m + 3.33, story, story + 0.86, 0, 1.23, light);
      letters(f, 'ROWELL JACKMAN HALL', m, story + 0.288, 5.24, 0.293, 1.26, metal);
    } else {
      for (let i = 0; i < n; i++)
        sash(f, b * i, b * (i + 1), z, z + story, 1.04, z + story - 0.37, grey, ash, {
          ratio: 0.594,
          frame: metal,
          divisions: 3,
        });
    }
    start = 1;
  }
  for (let i = 0; i < n; i++) {
    const a = b * i,
      end = a + b,
      slot = !wing && n > 5 && i % 4 === 2,
      mid = (a + end) * 0.5;
    if (pts.length && Math.abs(mid - pts[0]) < 2.52) {
      const low = z + start * story;
      reveal(f, a, end, low, h - 0.28, { frame: charcoal, divisions: 3, plane: -0.27, depth: 2.69, blind: false });
      for (let j = start; j < levels; j++) f.ledge(a, end, z + j * story, z + j * story + 0.16, -0.316, 0.21, zinc);
      for (const u of [a, end]) f.ledge(u - 0.231, u + 0.231, low, h, 0, 0.327, pale);
      continue;
    }
    for (let j = start; j < levels; j++) {
      const lo = z + j * story,
        hi = lo + story;
      sash(f, a, end, lo, hi, lo + (slot ? 0.29 : 0.89), hi - 0.37, rose, smoked, {
        ratio: slot ? 0.47 : wing ? 0.55 : 0.788,
        divisions: slot ? 2 : 3,
        transom: 0.74,
        frame: metal,
      });
      if (slot) f.ledge(mid - b * 0.232, mid + b * 0.232, lo - 0.392, lo + 0.31, -0.045, 0.062, smoked);
      else if (!wing && w > 9) f.ledge(a, end, lo - 0.036, lo + 0.166, -0.023, 0.124, pale);
    }
    if (z < 0.12 && i % 4 === 0) f.ledge(a - 0.156, a + 0.156, z, h, -0.031, 0.28, pale);
  }
  band(f, h - 0.247, 0.223, pale, 0.176);
  band(f, h - 0.03, 0.11, bronze, 0.229);
}
// Service buildings lack the photographs available for the colleges.
// Retain their measured roof levels. Avoid invented shop names or plaques.
export function boiler(f, z, h, pts, id) {
  const w = f.width;
  if (id === 139201) {
    f.panel(0, w, z, h, 0, soot);
    if (h - z > 2.34)
      for (let i = 0; i < 10; i++) f.ledge(0.36, w - 0.36, h - 2.071 + i * 0.14, h - 1.975 + i * 0.14, 0, 0.123, metal);
    band(f, h - 0.2, 0.24, ash);
    return;
  }
  const south = f.n.y < -0.85;
  rooms(
    f,
    z,
    h,
    south ? [w * 0.69] : pts,
    new M(0x926452, 0.0215),
    [[0, 1.62, h - 1.01, 3.87, 0.63, 3, 1]],
    ash,
    metal,
  );
  if (!south) band(f, 0.05, 0.65, grey);
  const n = Math.round(w / 3.87);
  for (let i = 0; i < n; i++) {
    const x = (w * i) / n;
    if (!south || Math.abs(x - w * 0.69) > 1.39) f.ledge(x - 0.16, x + 0.16, z, h - 0.2, 0, 0.154, soot);
  }
  eaves(f, h, grey, 0.17);
}
export function service(f, z, h, pts, id) {
  const small = id === 137740,
    w = f.width,
    // Only the long St Basil Lane face can accommodate the surveyed
    // apron. The set-back sub-metre returns are continuous brick.
    front = f.n.y < -0.73 && (small || w > 10);
  if (!small && w < 3.67) {
    f.panel(0, w, z, h, 0, new M(0x90624e, 0.0215));
    band(f, 0.088, 0.64, ash);
    eaves(f, h, bronze, 0.26);
    return;
  }
  if (small) {
    rooms(f, z, h, front ? [w / 2] : [], ash, [[0, 1.01, 2.16, 4.72, 0.411, 1, 0]], light, metal);
    band(f, h - 0.21, 0.24, zinc, 0.18);
  } else {
    rooms(
      f,
      z,
      h,
      front ? [w * 0.43] : [],
      new M(0x90624e, 0.0215),
      [[4.192, 1.24, 3.91, 4.25, 0.493, 2, 1]],
      grey,
      bronze,
    );
    if (!front) band(f, 0.088, 0.64, ash);
    eaves(f, h, bronze, 0.26);
  }
}
