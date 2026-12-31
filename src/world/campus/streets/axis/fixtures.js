import {returnSection} from '../../../../simulation/campus/axis-profile.js';
import {
  B, quad,
  M,
  X,
  Y,
  v,
  rod,
  place,
  pair,
  group,
  inscription,
  zinc,
  ash,
  lead,
  cream,
  brass,
  lamp,
  emitter,
  glazing,
  charcoal,
} from '../../buildings/bloor/detail.js';
import { profile, crossY, stopsTTC, subway } from '../../../../simulation/campus/axis-profile.js';
const white = new M(0xf1eeea, 0.12),
  iron = new M(0x283335, 0.36),
  blue = new M(0x254166, 0.33),
  amber = new M(0xd5a231, 0.35),
  red = new M(0xcd3a35, 0.34),
  live = new M(0xf44525, 1.66),
  go = new M(0x43de92, 1.65),
  off = new M(0x252726, 0.43),
  glass = glazing(-8);
const post = (x, y, z, h, r, m, n = 8, t = -1) => rod(v(x, y, z), v(x, y, z + h), r, m, n, t);
export function mast(x, y, dir, s, name, open, phase = null) {
  place(v(x, y, 0.15), dir, () => {
    post(0, 0, 0, 7.47, 0.112, zinc, 10, 0.068);
    for (const z of [0.07, 0.22, 0.66, 3.01, 6.27]) post(0, 0, z, 0.088, 0.135, iron);
    rod(v(0, 0, 6.39), v(4.31 * s, 0, 6.48), 0.064, zinc, 8);
    rod(v(0, 0, 7.28), v(3.71 * s, 0, 6.47), 0.027, zinc, 6);
    for (const u of [0.19, 4.12]) {
      const a = u * s;
      B(a - 0.249, -0.116, 5.19, a + 0.249, 0.114, 6.44, amber);
      B(a - 0.174, -0.143, 5.212, a + 0.174, -0.116, 6.419, off);
      for (let i = 0; i < 3; i++) {
        const z = 6.206 - i * 0.38;
        const lens = phase === null ? (i === (open ? 2 : 0) ? (open ? go : live) : iron)
          : new M([0xf44525, 0xffb022, 0x43de92][i], i - 4 - phase);
        rod(v(a, -0.183, z), v(a, -0.142, z), 0.138, lens, 12);
        for (let k = -3; k < 3; k++) {
          const p = (t) => v(a + 0.154 * Math.sin(t * 0.43), -0.29, z + 0.154 * Math.cos(t * 0.43));
          rod(p(k), p(k + 1), 0.017, iron, 4);
        }
        B(a - 0.124, -0.317, z + 0.133, a + 0.124, -0.14, z + 0.15, off);
      }
    }
    B(-0.243, -0.347, 2.23, 0.243, -0.11, 2.77, charcoal);
    for (let i = 0; i < 4; i++)
      B(i * 0.046 - 0.087, -0.359, 2.45, i * 0.046 - 0.058, -0.347, 2.639, open ? amber : white);
    B(-0.098, -0.144, 0.92, 0.098, -0.114, 1.31, amber);
    rod(v(0, -0.18, 1.05), v(0, -0.14, 1.05), 0.072, zinc, 10);
    if (name) {
      const w = name.length * 0.146 + 0.26;
      B(-w / 2, -0.159, 3.26, w / 2, -0.11, 3.72, white);
      B(0.022 - w / 2, -0.171, 3.28, w / 2 - 0.022, -0.159, 3.7, blue);
      inscription(name, 0.097 - w / 2, -0.18, 3.387, w - 0.194, 0.206, white);
    }
  });
}
import {outside} from './joins.js';
export function crossing(j, c, k, cuts=[]) {
  const [, name, l, r, w] = j;
  for (const s of pair) {
    const d = s * (k + 1.36),
      x = c + d,
      y = crossY(j, d);
    if(!j[8])mast(x, y + s * (w + 1.65), X.scale(s), -1, name, true);
    if (name && !j[8]) mast(x, y - s * (w + 1.78), Y.scale(s), 1, y < 0 ? 'UNIVERSITY AVE' : 'AVENUE RD', false);
    for (let u = -k + 0.13; u < k - 0.18; u += 0.89) {
      // Bars belong to one deck each. Follow the skew, keeping the
      // same paint clearance as the lane lines along both approaches.
      // Fit each end to its own profile. A fixed width across a
      // flaring intersection put the outside bars on the pavement.
      const bar=(a,d)=>{
        const y=crossY(j,a)+s*(w+1.75)+d;
        const [cx,r]=profile(y);
        return v(cx+a*r/k,y,.111);
      };
      const t=Math.min(u+.379,k-.04);
      outside([bar(u,-1.26),bar(t,-1.26),bar(t,1.26),bar(u,1.26)],white,cuts);
    }
    if (s > 0 ? r : l)
      for (let b = -w + .16; b < w-.20; b += .88) {
        const bar=(a,t)=>{
          const q=j[8]&&returnSection(j,x+a);
          return v(x+a,q ? q.lo+(q.hi-q.lo)*(t+w)/(2*w) : crossY(j,d+a)+t,.118);
        };
        const top=Math.min(b+.37,w-.16);
        outside([bar(-1.32,b),bar(1.31,b),bar(1.31,top),bar(-1.32,top)],white,cuts);
      }
  }
}
export function lampPost(x, y, s, north) {
  place(v(x, y, 0.17), X.scale(-s), () => {
    const m = north ? zinc : iron;
    post(0, 0, 0, 8.47, 0.117, m, 10, 0.058);
    post(0, 0, 0, 0.64, 0.161, m, 10, 0.14);
    for (const h of [0.63, 2.27, 6.66, 8.29]) post(0, 0, h, 0.096, 0.106, zinc, 9);
    rod(v(0, 0, 7.81), v(2.74, 0, 8.62), 0.062, m, 7);
    rod(v(0, 0, 8.38), v(2.74, 0, 8.62), 0.036, m, 6);
    B(2.325, -0.191, 8.45, 3.37, 0.191, 8.64, charcoal);
    B(2.58, -0.16, 8.409, 3.31, 0.16, 8.45, lamp);
    emitter(v(2.91, 0, 8.366), 16, 102, north ? 0xffe2bf : 0xffe7cc);
  });
}
export function utilities(c, y, w, s, i) {
  const x = c + s * (w - 0.22);
  B(x - 0.169, y - 0.321, 0.107, x + 0.169, y + 0.321, 0.126, iron);
  for (let k = -4; k <= 4; k++)
    B(x - 0.152, y + k * 0.062 - 0.012, 0.126, x + 0.152, y + k * 0.062 + 0.012, 0.139, ash);
  const u = c + s * (w - 4.26);
  post(u, y, 0.106, 0.017, 0.397, lead, 18);
  post(u, y, 0.123, 0.009, 0.361, ash, 18);
  for (let j = -3; j <= 3; j++) B(u - 0.198, y + j * 0.074, 0.132, u + 0.198, y + j * 0.074 + 0.014, 0.14, charcoal);
  if (i % 5 === 1) {
    const a = x + s * 1.19;
    post(a, y, 0.187, 0.602, 0.114, amber, 10);
    for (const h of [0.226, 0.798]) post(a, y, h, 0.076, 0.161, amber, 12);
    post(a, y, 0.875, 0.124, 0.159, amber, 10, 0.066);
    post(a, y, 1, 0.057, 0.045, zinc, 6);
    rod(v(a, y - 0.24, 0.581), v(a, y + 0.24, 0.581), 0.074, amber, 10);
    for (const d of pair) rod(v(a, y + d * 0.199, 0.581), v(a, y + d * 0.252, 0.581), 0.087, iron, 8);
  } else if (i % 5 === 2) {
    for (const t of [-1.1, 0, 1.17]) {
      const a = x + s * 1.24;
      post(a, y + t, 0.18, 0.98, 0.043, zinc);
      const p = (k) => v(a, y + t + 0.299 * Math.cos((k * Math.PI) / 8), 0.77 + 0.299 * Math.sin((k * Math.PI) / 8));
      for (let j = 0; j < 16; j++) rod(p(j), p(j + 1), 0.026, iron, 6);
    }
  } else if (i % 5 === 3) bin(x + s * 1.11, y);
}
function bin(x, y) {
  B(x - 0.273, y - 0.444, 0.191, x + 0.273, y + 0.444, 1.088, iron);
  for (const t of pair) {
    B(x - 0.29, y + t * 0.39, 1.1, x + 0.29, y + t * 0.47, 1.39, charcoal);
    B(x - 0.294, y + t * 0.073, 0.77, x + 0.294, y + t * 0.344, 0.974, t < 0 ? blue : ash);
    for (let k = -6; k < 7; k++)
      B(x + t * 0.279, y + k * 0.063 - 0.01, 0.226, x + t * 0.293, y + k * 0.063 + 0.01, 0.744, lead);
  }
  B(x - 0.3, y - 0.489, 1.346, x + 0.3, y + 0.489, 1.44, charcoal);
}
function shelter(x, y, s, i) {
  place(v(x, y, 0.19), Y.scale(-s), () => {
    post(0, 0, 0, 3.19, 0.042, zinc);
    B(-0.151, -0.061, 2.29, 0.151, 0.061, 3.1, white);
    B(-0.157, -0.071, 2.78, 0.157, 0.073, 3.11, red);
    inscription('TTC', -0.122, -0.078, 2.891, 0.248, 0.099, white);
    for (let k = 0; k < 3; k++) B(-0.124, -0.069, 2.38 + k * 0.084, 0.109, -0.061, 2.417 + k * 0.084, blue);
    if (![0, 3, 5, 8, 10, 12].includes(i)) return;
    for (const a of [1.52, 3.37, 5.22]) {
      post(a, 1.69, 0, 2.51, 0.053, zinc);
      rod(v(a, 1.69, 2.267), v(a, 0.197, 2.55), 0.039, zinc);
    }
    for (const a of [1.52, 3.37]) B(a, 1.673, 0.193, a + 1.84, 1.696, 2.37, glass);
    for (const a of [1.52, 5.22]) B(a, 0.49, 0.19, a + 0.03, 1.69, 2.34, glass);
    B(1.17, 0.108, 2.5, 5.57, 2.04, 2.556, glass);
    for (const r of [0.11, 2.01]) B(1.16, r, 2.47, 5.57, r + 0.064, 2.603, iron);
    for (const a of [2.19, 4.52]) B(a, 1.03, 0, a + 0.084, 1.48, 0.455, lead);
    for (let j = 0; j < 6; j++) B(1.956, 0.994 + j * 0.083, 0.46, 4.888, 1.067 + j * 0.083, 0.517, zinc);
  });
}
function station(x, y, s, title, side = 1, number) {
  const r = !s ? Y.scale(side) : s === 2 ? Y : X.scale(s);
  place(v(x, y, 0.185), r, () => {
    if (!s) {
      // Entrances incorporated into buildings at 480/438 University
      // and the Four Seasons Centre. Fix brackets to the recessed soffit.
      for (const d of pair) B(d * 1.12 - 0.051, 0.035, 3.21, d * 1.12 + 0.051, 1.32, 3.31, iron);
      if (number) {
        B(1.361, -0.057, 2.91, 1.947, 0.09, 3.367, blue);
        inscription(number, 1.407, -0.068, 3.038, 0.483, 0.17, white);
      }
      B(-1.35, -0.067, 2.94, 1.35, 0.09, 3.361, iron);
      B(-1.36, -0.087, 3.331, 1.36, 0.09, 3.394, red);
      inscription(title, -1.109, -0.082, 3.026, 2.218, 0.223, white);
      B(-0.081, -0.865, 3.34, 0.081, 0.084, 3.977, red);
      for (const k of pair)
        place(v(k * 0.093, -0.388, 3.542), Y.scale(k), () => inscription('TTC', -0.35, 0, 0, 0.7, 0.26, white));
      return;
    }
    // Street only. A dark recessed threshold behind the rail represents
    // the stair void. The station interior is outside this level.
    B(-1.19, -0.06, 0.014, 1.19, 5.48, 0.054, off);
    for (let j = 0; j < 9; j++)
      B(-1.17, 0.18 + j * 0.376, 0.055, 1.17, 0.49 + j * 0.376, 0.095 - j * 0.005, j < 3 ? ash : lead);
    for (const t of pair) {
      const d = t * 1.25;
      B(d - 0.105, 0, 0, d + 0.105, 5.57, 0.215, ash);
      for (let k = 0; k < 4; k++) post(d, 0.09 + k * 1.795, 0.206, 0.978, 0.046, iron);
      for (let j = 0; j < 39; j++) post(d, 0.137 + j * 0.139, 0.299, 0.753, 0.015, iron, 5);
      for (const h of [0.293, 1.039, 1.19]) rod(v(d, 0.039, h), v(d, 5.51, h), 0.035, iron);
      post(d, 0.089, 0.05, 2.93, 0.054, iron, 10);
    }
    for (let j = 0; j <= 17; j++) post(-1.19 + j * 0.139, 5.49, 0.074, 1.09, 0.022, iron, 6);
    for (const h of [0.226, 1.175]) rod(v(-1.28, 5.49, h), v(1.28, 5.49, h), 0.042, iron);
    B(-1.32, -0.04, 2.53, 1.32, 0.209, 2.961, iron);
    B(-1.3, -0.053, 2.914, 1.3, -0.041, 2.982, red);
    inscription(title, -1.073, -0.066, 2.625, 2.146, 0.22, white);
    B(-0.47, 0.025, 2.985, 0.47, 0.097, 3.49, white);
    B(-0.444, 0.012, 3.012, 0.444, 0.025, 3.467, red);
    inscription('TTC', -0.346, 0, 3.091, 0.692, 0.276, white);
  });
}
export function facilities() {
  group('地铁和公交 · TTC entrances and stops');
  stopsTTC.forEach(([x, y, s], i) => shelter(x, y, s, i));
  for (const q of subway) station(...q);
}
