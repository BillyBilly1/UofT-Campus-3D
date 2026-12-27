// McLuhan Centre. The 2010 archive view, the university's recent night
// view and the north stair photograph show the west 3 + 3 + 2 arrangement,
// two unequal dormers, a loft door over the old carriage doors and a hoist.
import {
  M,
  B,
  v,
  quad,
  tri,
  rod,
  place,
  reveal,
  segment,
  letters,
  light,
  ash,
  pale,
  lamp,
  metal,
  bronze,
} from './common.js';
import { arc, archHead } from '../victoria/stone.js';
import { vicLandings } from '../../../../simulation/campus/park-steps.js';
import { block } from '../../../../engine/geometry/context.js';
import { Dice } from '../design.js';
const brick = new M(0x954934, 0.0215),
  burnt = new M(0x773d2e, 0.0215),
  iron = new M(0x2a2625, 0.397),
  lead = new M(0x35363e, 0.341),
  ashlar = new M(0xb29d86, 0.0216),
  door = new M(0x483533, 0.239),
  cream = new M(0xc9c6b7, 0.217),
  slate = new M(0x494b59, 0.271),
  pane = new M(0x566164, -6),
  oak = new M(0x56433e, 0.251);
function stableWindows(f, a, b, n, z, h) {
  const dx = (b - a) / n;
  for (let j = 0; j < n; j++) {
    const x = a + dx * (j + 0.5),
      r = 0.313;
    f.panel(a + j * dx, x - r, z, h, 0, brick);
    f.panel(x + r, a + (j + 1) * dx, z, h, 0, brick);
    f.panel(x - r, x + r, z, 1.927, 0, brick);
    reveal(f, x - r, x + r, 1.927, 2.71, {
      frame: iron,
      depth: 1.093,
      plane: -0.158,
      glass: pane,
      sill: false,
      blind: false,
      tint: 0x9b8667,
    });
    place(f.at(x, 0), f.u.scale(-1), () => {
      archHead(0, r, 2.709, 0.072, h, brick, 0.134, 10);
      arc(0, 0.016, 2.709, r, 0.072, 0.156, 0.041, burnt, 10);
      B(-0.315, 0.127, 2.687, 0.318, 0.171, 2.809, iron);
    });
  }
  f.ledge(a + 0.029, b - 0.033, 1.792, 1.929, -0.133, 0.101, ashlar);
}
function dormer(f, x, r, hip) {
  const l = x - r,
    u = x + r,
    t = 4.961,
    e = 6.325,
    peak = 7.213;
  const cut = hip ? 0.893 : r;
  const q = (a, z, d = 0.171) => f.at(a, z, d);
  // Pale clapboard in the long clipped dormer. Narrow black windows
  // have six lights in a two by three grid.
  const xs = hip ? [l + 0.932, x + 0.743, u - 0.927] : [x];
  let p = l;
  for (const c of xs) {
    const a = c - 0.423,
      b = c + 0.423;
    f.panel(p, a, t, e, 0.163, cream);
    f.panel(a, b, t, 5.017, 0.163, cream);
    reveal(f, a, b, 5.012, 6.117, {
      frame: iron,
      depth: 0.958,
      plane: 0.109,
      transom: 0.351,
      divisions: 2,
      blind: false,
      sill: false,
    });
    f.panel(a, b, 5.709, 5.741, 0.159, iron);
    f.panel(a, b, 6.116, e, 0.163, cream);
    f.ledge(a - 0.048, b + 0.054, 6.109, 6.221, 0.071, 0.224, iron);
    p = b;
  }
  f.panel(p, u, t, e, 0.163, cream);
  if (hip) quad(q(u, e), q(l, e), q(l + cut, peak), q(u - cut, peak), cream);
  else tri(q(u, e), q(l, e), q(x, peak), cream);
  for (const [a, s] of [
    [l, 1],
    [u, -1],
  ]) {
    const b = a + s * cut;
    const side = [q(a, t), q(a, e), q(a, e, -2.834), q(a, t, -2.834)];
    const roof = [q(a, e, 0.351), q(b, peak, 0.351), q(b, peak, -3.669), q(a, e, -3.669)];
    quad(...(s > 0 ? side.slice().reverse() : side), cream);
    quad(...(s > 0 ? roof.slice().reverse() : roof), slate);
    rod(q(a, e, 0.322), q(b, peak, 0.322), 0.093, iron, 6);
    rod(q(a, e, 0.359), q(a, e, -2.911), 0.094, iron, 6);
    for (let i = 0; i < 7; i++)
      f.panel(a + s * 0.011, a + s * 0.011 + 0.009, t + i * 0.181, t + i * 0.181 + 0.071, 0.194, lead);
  }
  if (hip) {
    f.ledge(l + cut, u - cut, peak - 0.073, peak + 0.055, -3.711, 0.331, lead);
    f.ledge(l + cut - 0.015, u - cut + 0.018, peak + 0.034, peak + 0.127, 0.192, 0.386, iron);
  }
  for (let i = 0; i < 13; i++) {
    const z = t + i * 0.157;
    const end = z > e ? ((z - e) * cut) / (peak - e) : 0;
    f.panel(l + end, u - end, z, z + 0.012, 0.169, ashlar);
  }
  f.ledge(l - 0.111, u + 0.133, t - 0.091, t + 0.031, -0.196, 0.324, iron);
}
function wear(f, w) {
  const d = new Dice(137737);
  // Pale efflorescence is concentrated at the base and both ends.
  for (let j = 0; j < 112; j++) {
    const x = d.sample(0.063, w - 0.218),
      hi = x < 0.99 || x > w - 1.192 ? 0.873 : 0.424;
    const z = d.sample(0.143, hi);
    f.panel(
      x,
      x + d.sample(0.057, 0.184),
      z,
      z + d.sample(0.015, 0.072),
      0.006,
      d.pick([burnt, ashlar, new M(0xc0977f, 0.0215)]),
    );
  }
}
function west(f, z, h) {
  const w = f.width;
  f.panel(0, 0.829, z, h, 0, brick);
  f.panel(0.82, 1.742, 2.803, h, 0, brick);
  f.ledge(0.821, 1.744, 0.058, 2.817, -0.243, -0.143, iron);
  reveal(f, 0.981, 1.592, 1.248, 2.219, { depth: 0.731, plane: -0.076, frame: iron, blind: false, sill: false });
  f.ledge(1.052, 1.516, 0.406, 1.087, -0.173, -0.101, door);
  f.ledge(0.872, 1.697, 2.343, 2.517, -0.147, -0.029, oak);
  f.ledge(0.849, 1.724, 0.116, 0.233, -0.147, 0.112, ashlar);
  rod(f.at(1.616, 0.982, -0.035), f.at(1.616, 1.193, -0.035), 0.018, ash, 6);
  for (const [a, b, n] of [
    [1.738, 3.713, 2],
    [5.051, 7.927, 3],
    [9.013, 11.916, 3],
  ])
    stableWindows(f, a, b, n, z, h);
  for (const [a, b] of [
    [3.709, 5.059],
    [7.918, 9.02],
    [11.911, w],
  ])
    f.panel(a, b, z, h, 0, brick);
  for (const x of [4.391, 8.411]) f.ledge(x - 0.356, x + 0.381, 2.788, 3.018, -0.033, 0.012, ashlar);
  f.ledge(9.226, 10.42, 3.823, 4.244, -0.11, 0.033, iron);
  for (let j = 0; j < 4; j++) f.ledge(9.274 + j * 0.364, 9.302 + j * 0.364, 3.853, 4.196, 0.027, 0.059, cream);
  for (const a of [3.864, 4.038, 4.186]) f.ledge(9.256, 10.389, a, a + 0.027, 0.028, 0.054, cream);
  for (const t of [0.728, 11.617]) {
    f.ledge(t - 0.166, t + 0.169, 3.794, 4.059, -0.017, 0.132, iron);
    f.ledge(t - 0.123, t + 0.121, 3.786, 3.831, 0.071, 0.156, lamp);
  }
  for (const t of [8.443, w - 0.113]) {
    rod(f.at(t, 0.217, 0.093), f.at(t, 4.536, 0.093), 0.063, iron, 8);
    rod(f.at(t, 0.249, 0.093), f.at(t, 0.176, 0.327), 0.068, lead, 7);
  }
  f.ledge(6.114, 6.766, 1.411, 1.722, 0.014, 0.041, bronze);
  f.ledge(w - 0.106, w - 0.034, 1.877, 4.46, -0.064, 0.899, metal);
  const a = f.at(w - 0.077, 0, 0.912),
    b = f.at(w - 0.079, 0, 0.171);
  const banner = segment([a.x, a.y], [b.x, b.y]);
  banner.ledge(0, banner.width, 1.983, 4.356, -0.121, 0.037, new M(0x243968, 0.304));
  for (const [j, c] of [...'COACH HOUSE'].entries())
    if (c !== ' ') letters(banner, c, 0.209, 4.094 - j * 0.174, 0.154, 0.146, 0.062, pale);
  const outside = segment([b.x, b.y], [a.x, a.y]);
  for (const [j, c] of [...'COACH HOUSE'].entries())
    if (c !== ' ') letters(outside, c, 0.419, 4.094 - j * 0.174, 0.154, 0.146, 0.134, pale);
  wear(f, w);
  dormer(f, 8.421, 2.954, true);
  dormer(f, 2.738, 0.991, false);
}
function north(f, w, z, h) {
  // A service door is part of the large shuttered carriage opening.
  const x = w * 0.492;
  f.panel(0, x - 2.523, z, h, 0, brick);
  f.panel(x + 2.536, w, z, h, 0, brick);
  f.ledge(x - 2.642, x + 2.649, 3.141, 3.33, -0.302, 0.119, iron);
  f.panel(x - 2.539, x + 2.536, 3.326, 3.391, 0, brick);
  f.panel(x - 2.536, x - 1.152, 3.389, h, 0, brick);
  f.panel(x + 1.142, x + 2.538, 3.389, h, 0, brick);
  for (const u of [x - 2.508, x - 0.982, x + 0.121, x + 1.266]) {
    const b = u < x - 2 ? x - 0.981 : u < x ? x + 0.123 : u < x + 0.5 ? x + 1.269 : x + 2.536;
    f.ledge(u, b, 0.074, 3.147, -0.222, -0.113, door);
    f.ledge(u - 0.071, u + 0.069, 0.153, 3.134, -0.216, 0.052, iron);
    if (u > x) {
      f.panel(u + 0.067, b - 0.039, 0.822, 2.923, -0.051, cream);
      f.ledge(u + 0.043, b - 0.021, 1.291, 1.363, -0.071, 0.063, lead);
      for (let j = 0; j < 18; j++) f.panel(u + 0.086, b - 0.052, 1.417 + j * 0.082, 1.427 + j * 0.082, -0.026, ash);
    }
    if (u < x - 2 || u > x + 1) {
      f.ledge(u + 0.201, b - 0.136, 0.461, 0.875, -0.142, -0.067, lead);
      for (let j = 0; j < 4; j++) f.panel(u + 0.239, b - 0.171, 0.479 + j * 0.108, 0.503 + j * 0.108, -0.041, cream);
      for (let j = 0; j < 5; j++) f.panel(u + 0.229 + j * 0.225, u + 0.254 + j * 0.225, 0.491, 0.81, -0.038, cream);
    }
  }
  f.panel(x - 0.716, x - 0.134, 1.431, 2.408, -0.029, pane);
  rod(f.at(x - 0.117, 1.066, 0.044), f.at(x - 0.117, 1.427, 0.044), 0.024, light, 6);
  f.ledge(x - 1.153, x + 1.149, 3.384, 5.932, -0.314, -0.078, door);
  for (const u of [x - 0.868, x + 0.875])
    reveal(f, u - 0.219, u + 0.222, 3.867, 5.729, {
      frame: iron,
      plane: -0.043,
      depth: 0.192,
      sill: false,
      blind: false,
    });
  for (const u of [x - 0.632, x + 0.622]) {
    f.ledge(u - 0.052, u + 0.053, 3.359, 5.816, -0.104, 0.084, iron);
    f.ledge(u - 0.093, u + 0.082, 3.842, 3.97, -0.121, 0.116, ashlar);
  }
  f.ledge(x - 1.189, x + 1.169, 5.787, 5.969, -0.182, 0.117, iron);
  f.ledge(x - 0.131, x + 0.137, 6.553, 6.749, -0.13, 1.407, iron);
  rod(f.at(x, 6.538, 1.334), f.at(x, 6.496, 0.044), 0.057, bronze, 7);
  rod(f.at(x, 6.46, 0.104), f.at(x, 7.016, 0.106), 0.066, lead, 6);
  for (const d of [-1, 1])
    for (let j = 0; j < 14; j++) {
      const u = x + d * (2.918 + j * 0.053);
      f.ledge(u - 0.091, u + 0.088, 0.168 + j * 0.282, 0.276 + j * 0.282, 0.002, 0.07, burnt);
    }
}
function stairs() {
  const [x, y, u, t, r, d, n, step, rise, z] = vicLandings.coach;
  const top = z + n * rise;
  // The raised steel landing has no open side exit. Keep the high
  // flank clear of pedestrians crossing the lower service court.
  block(1134.59, 70.643, 1140.159, 70.731);
  block(1140.148, 69.513, 1140.196, 70.674);
  place(v(x, y), v(-u, -t), () => {
    B(-d, -r, top - 0.117, 0.173, r, top, lead);
    for (const a of [-d + 0.041, 0.079]) {
      for (const b of [-r + 0.038, r - 0.061]) B(a - 0.044, b - 0.036, 0.063, a + 0.041, b + 0.043, top + 0.971, iron);
      if (a < 0) continue;
      B(a - 0.029, -r, top + 0.927, a + 0.041, r, top + 0.987, iron);
      for (const k of [-r + 0.045, r - 0.05]) rod(v(a, k, top + 0.031), v(a, -k, top + 0.933), 0.021, iron, 5);
    }
    for (let j = 0; j < n; j++) {
      const a = -d - j * step,
        b = a - step,
        t = top - j * rise;
      B(b + 0.011, -r, t - 0.074, a - 0.007, r, t, lead);
      if (j % 3 === 1)
        for (const s of [-1, 1]) {
          const p = (a + b) * 0.5,
            q = (r - 0.026) * s;
          rod(v(p, q, t - 0.079), v(p, q, t + 0.969), 0.024, iron, 5);
        }
    }
    for (const s of [-1, 1]) {
      const t = s * (r - 0.023);
      for (const h of [-0.067, 0.911])
        rod(v(-d, t, top + h), v(-d - n * step, t, z + h), h > 0 ? 0.031 : 0.056, iron, 6);
    }
    for (const b of [-r + 0.023, r - 0.023]) {
      rod(v(-d, b, top + 0.94), v(0.076, b, top + 0.94), 0.03, iron, 6);
    }
    // Diagonal stiffeners on the exposed side of the landing.
    for (const a of [-d + 0.058, 0.126])
      rod(v(a, r - 0.018, top + 0.042), v(-d - a + 0.191, r - 0.018, top + 0.931), 0.019, iron, 6);
  });
}
function roof() {
  const a = v(1139.281, 69.724, 7.789),
    b = v(1139.681, 55.939, 7.791);
  for (const [p, q] of [
    [v(1134.843, 69.636, 4.616), v(1135.316, 55.829, 4.607)],
    [v(1143.711, 69.817, 4.636), v(1144.023, 56.012, 4.614)],
  ]) {
    if (p.x < a.x) quad(p, q, b, a, slate);
    else quad(q, p, a, b, slate);
    rod(p, q, 0.133, iron, 7);
    for (let j = 1; j < 12; j++) rod(p.add(a.sub(p).scale(j / 12)), q.add(b.sub(q).scale(j / 12)), 0.018, lead, 4);
    rod(p, a, 0.146, lead, 6);
    rod(q, b, 0.136, iron, 6);
  }
  rod(a, b, 0.111, lead, 7);
  B(1135.115, 53.108, 0.061, 1144.023, 56.641, 0.178, ash);
  B(1127.688, 56.393, 0.031, 1135.711, 72.811, 0.181, new M(0x97928c, 0.0214));
  B(1135.687, 68.895, 0.038, 1143.553, 73.028, 0.184, grey);
  for (const x of [1130.761, 1134.829]) B(x, 56.483, 0.176, x + 0.078, 59.977, 0.186, new M(0xb99a4e, 0.291));
  B(1130.757, 59.959, 0.179, 1134.883, 60.031, 0.189, new M(0xbda24f, 0.263));
  stairs();
}
const grey = new M(0xa09c95, 0.0214);
export function coach(f, z, h) {
  const w = f.width;
  if (f.n.x < -0.94) west(f, z, h);
  else if (f.n.x > 0.94) {
    f.panel(0, 2.058, z, h, 0, brick);
    stableWindows(f, 2.056, 5.118, 3, z, h);
    f.panel(5.112, 8.368, z, h, 0, brick);
    stableWindows(f, 8.364, 11.278, 3, z, h);
    f.panel(11.272, w, z, h, 0, brick);
    for (const d of [2.672, 9.173]) dormer(f, d, 1.164, false);
  } else {
    if (f.n.y > 0) {
      north(f, w, z, h);
      roof();
    } else {
      f.panel(0, w, z, h, 0, brick);
      f.ledge(w * 0.31, w * 0.691, 0.172, 2.629, -0.071, 0.054, door);
    }
    const mid = w * 0.5;
    const p = f.at(0, h),
      q = f.at(w, h),
      a = f.at(mid, 7.829);
    if (f.n.y > 0) {
      const x = w * 0.492,
        lo = f.at(x - 1.142, h),
        hi = f.at(x + 1.142, h),
        u = f.at(x - 1.142, 5.936),
        t = f.at(x + 1.142, 5.936);
      tri(lo, p, u, brick);
      tri(q, hi, t, brick);
      tri(u, p, a, brick);
      tri(t, u, a, brick);
      tri(t, a, q, brick);
    } else tri(q, p, a, brick);
  }
  if (Math.abs(f.n.x) > 0.95) f.ledge(-0.161, w + 0.167, h - 0.308, h - 0.146, -0.033, 0.211, lead);
}
