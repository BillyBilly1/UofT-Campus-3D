// 111 St George. The springer sits over the split-stone dado. ACO photos
// 1–3 and the college's Residence Tours view show two occupied curved
// storeys, a slot over the arch and a free-standing crown rail.
import {
  B,
  v,
  M,
  rod,
  tri,
  segment,
  place,
  zinc,
  lamp,
  emitter,
  metal,
  light,
  pale,
  pair,
  letters,
} from '../park-east/common.js';
import { quarryBand } from '../trail-stone.js';
import { glazing } from '../interiors.js';
import { entry, curtain } from './cast.js';
const cream = new M(0xcbbeb0, 0.0216),
  sand = new M(0xbcaa98, 0.0216),
  sand2 = new M(0xb19f91, 0.0216),
  sheet = new M(0xbfbdb7, 0.44),
  shadow = new M(0x393735, 0.28),
  oak = new M(0x946848, 0.0218),
  bronze = new M(0x312f2e, 0.4),
  brick = new M(0x9e5038, 0.0215);
const xc = 478.93,
  yc = 434.23,
  r = 2.17;
function pier(f, a, b) {
  f.ledge(a, b, 0.074, 2.961, -0.806, 0.302, cream);
  for (let i = 0; i < 7; i++) {
    const z = 0.171 + i * 0.201,
      m = i % 2 === 0 ? sand : sand2;
    f.ledge(a - 0.031, b + 0.032, z, z + 0.187, -0.716, 0.353 + 0.014 * (i % 3), m);
    for (const t of [0.049, 0.113]) f.panel(a - 0.023, b + 0.009, z + t, z + t + 0.015, 0.391, m);
  }
}
export function innisArch() {
  const f = segment([xc, yc - r], [xc, yc + r]);
  const w = 2 * r;
  pier(f, -0.052, 0.437);
  pier(f, w - 0.437, w + 0.052);
  place(f.at(r, 0, 0.308), f.u.scale(-1), () =>
    quarryBand(0, 0, 2.953, 1.741, 1.687, 0.433, 1.047, cream, false, 32),
  );
  entry(f, r, 0.173, 3.468, 3.203, '', -0.795);
  f.ledge(0.432, w - 0.432, 3.197, 3.753, -0.955, -0.461, cream);
  f.ledge(0.426, w - 0.426, 3.19, 3.236, -0.781, -0.413, zinc);
  curtain(f, 0.421, w - 0.421, 3.744, 6.345, 4, -0.739, 3.29, { split: 0.412, frame: bronze, light: false });
  for (const a of [0, w - 0.442]) f.ledge(a, a + 0.442, 2.956, 6.361, -0.869, -0.623, brick);
  for (const s of pair) {
    const x = r + s * 0.82;
    rod(f.at(x, 3.135, -0.563), f.at(x, 3.207, -0.563), 0.139, bronze, 10);
    rod(f.at(x, 3.122, -0.563), f.at(x, 3.139, -0.563), 0.115, lamp, 10);
    f.ledge(x - 0.26, x + 0.261, 1.751, 1.772, -0.801, -0.741, cream);
    f.ledge(r + s * 1.861 - 0.068, r + s * 1.861 + 0.068, 1.612, 1.773, 0.297, 0.349, metal);
  }
  for (let i = 0; i < 24; i++) {
    const x = 0.172 * i;
    f.ledge(x, x + 0.158, 0.145, 0.183, 0.031, 1.136, sand);
  }
  emitter(f.at(r, 2.951, -0.418), 4.07, 31, 0xffe4c4, 3);
  // A pair of projecting stringers with light openings between them.
  for (const s of pair) {
    const x = r + 0.304 * s;
    f.ledge(x - 0.043, x + 0.043, 5.023, 6.418, -0.176, 0.337, sheet);
    for (const z of [5.371, 6.158]) f.ledge(x - 0.043, x + 0.043, z, z + 0.117, -0.328, 2.237, sheet);
    f.ledge(x - 0.047, x + 0.047, 4.775, 6.811, 2.157, 2.303, zinc);
  }
  // Each side plate brackets an open ladder, not a continuous canopy.
  for (let i = 0; i < 7; i++) f.ledge(r - 0.291, r + 0.291, 5.421, 5.491, i * 0.364, i * 0.364 + 0.073, metal);
  const at = (i, z, d = 0) =>
    v(xc - (r + d) * Math.sin((i * Math.PI) / 12), yc - (r + d) * Math.cos((i * Math.PI) / 12), z);
  const glass = glazing(-7);
  for (let j = 0; j < 12; j++) {
    const a = at(j, 0),
      b = at(j + 1, 0),
      g = segment([a.x, a.y], [b.x, b.y]);
    for (const top of [6.269, 9.368, 12.477]) {
      g.ledge(-0.012, g.width + 0.012, top, top + 0.475, -0.302, 0.039, sheet);
      g.panel(0, g.width, top + 0.209, top + 0.227, 0.046, metal);
      g.ledge(-0.014, g.width + 0.014, top + 0.441, top + 0.5, -0.156, 0.072, zinc);
      tri(at(j, top), at(j + 1, top), v(xc, yc, top), sand);
      tri(at(j + 1, top + 0.459), at(j, top + 0.459), v(xc, yc, top + 0.459), cream);
      if (top > 12) continue;
      g.panel(0, g.width, top + 0.458, top + 3.112, -0.021, glass);
      if (!(j % 2)) rod(at(j, top + 0.466), at(j, top + 3.115), 0.032, bronze, 6);
      for (const dz of [0.523, 1.134, 3.063])
        rod(at(j, top + dz, 0.017), at(j + 1, top + dz, 0.017), 0.024, metal, 5);
    }
    rod(at(j, 13.562, 0.055), at(j + 1, 13.562, 0.055), 0.091, light, 8);
    if (!(j % 3)) rod(at(j, 12.91), at(j, 13.546, 0.055), 0.034, zinc, 6);
  }
  rod(at(12, 12.919), at(12, 13.549, 0.055), 0.034, zinc, 6);
  for (const s of pair) B(xc - 0.031, yc + s * r - 0.073, 6.267, xc + 3.713, yc + s * r + 0.073, 12.832, sand);
  B(xc + 3.606, yc - r, 6.269, xc + 3.74, yc + r, 12.913, oak);
  for (const z of [6.269, 9.368, 12.477]) {
    B(xc - 0.021, yc - r, z, xc + 3.689, yc + r, z + 0.461, cream);
    if (z < 12) {
      B(xc + 0.463, yc - 1.071, z + 1.197, xc + 1.576, yc + 1.057, z + 1.273, oak);
      for (const x of [xc + 0.612, xc + 1.448])
        for (const y of [yc - 0.867, yc + 0.867]) rod(v(x, y, z + 0.448), v(x, y, z + 1.212), 0.041, metal, 6);
    }
  }
}
export function innisDirectory(f) {
  const ink = new M(0x1d354d, 0.32);
  for (const x of [0, 1.322]) {
    f.ledge(x - 0.034, x + 0.039, 0.111, 1.949, -0.07, 0.075, metal);
    rod(f.at(x, 0.089), f.at(x, 0.147), 0.157, zinc, 12);
    f.ledge(x - 0.014, x + 0.012, 0.184, 1.951, 0.073, 0.087, zinc);
  }
  f.ledge(0.032, 1.291, 0.409, 1.922, -0.021, 0.057, pale);
  for (const t of [0.607, 1.671]) f.panel(0.033, 1.29, t, t + 0.014, 0.067, ink);
  letters(f, 'UNIVERSITY OF', 0.698, 1.832, 0.487, 0.044, 0.078, ink);
  letters(f, 'TORONTO', 0.698, 1.721, 0.512, 0.077, 0.078, ink);
  letters(f, 'INNIS COLLEGE', 0.668, 1.298, 0.851, 0.086, 0.075, ink);
  letters(f, 'RESIDENCE', 0.668, 1.136, 0.646, 0.092, 0.076, ink);
  letters(f, '111 ST GEORGE STREET', 0.668, 0.484, 1.061, 0.064, 0.076, ink);
  for (let i = 0; i < 5; i++) {
    const x = 473.197 + i * 0.943;
    rod(v(x, 436.83, 0.107), v(x, 436.83, 0.997), 0.039, zinc, 7);
    const p = (k) =>
      v(x + Math.cos((k * Math.PI) / 7) * 0.279, 436.83, 0.657 + Math.sin((k * Math.PI) / 7) * 0.281);
    for (let j = 0; j < 14; j++) rod(p(j), p(j + 1), 0.026, zinc, 5);
  }
}
