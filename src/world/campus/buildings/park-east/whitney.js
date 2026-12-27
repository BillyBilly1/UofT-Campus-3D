import { whitneyFlight, landing } from '../../../../simulation/campus/civic-stairs.js';
import { flight } from './flight.js';
import { hedge } from '../design.js';
import { v, pole } from './common.js';
import {
  group,
  M,
  B,
  plate,
  faces,
  rectangle,
  segment,
  rod,
  quad,
  tri,
  light,
  metal,
  shadow,
  bronze,
  flat,
  door,
  reveal,
  pair,
  courses,
  emitter,
} from './common.js';

// The western half of the conflated civic outline. Four cross wings,
// not a single slab, with low enclosed passages around the light wells.
const sand = new M(0xb4a999, 0.0216),
  trim = new M(0xc3b9a7, 0.0212),
  dark = new M(0x79716a, 0.0216);
const coping = new M(0x77716b, 0.22),
  frame = new M(0x493f37, 0.33);
function ogee(f, x, z, r, dy, w, depth) {
  for (const sign of pair) {
    // Swept stone moulding with a narrow bevel and dark soffit.
    const path = (t, dr, dz, d) => f.at(x + sign * (r + dr) * (1 - t * t), z + (dy + dz) * (1 - (1 - t) ** 1.34), d);
    const divisions = 6;
    for (let j = 0; j < divisions; j++) {
      const t0 = (j + (sign < 0 ? 1 : 0)) / divisions,
        t1 = (j + (sign < 0 ? 0 : 1)) / divisions;
      const a = path(t0, -w, -w, depth),
        b = path(t1, -w, -w, depth);
      const c = path(t1, w, w, depth - 0.032),
        d = path(t0, w, w, depth - 0.032);
      quad(a, b, c, d, trim);
      quad(b, a, path(t0, -w, -w, -0.01), path(t1, -w, -w, -0.01), dark);
      quad(d, c, path(t1, w, w, -0.01), path(t0, w, w, -0.01), sand);
    }
  }
}
function archHead(f, x, z, r, rise) {
  for (const s of pair) ogee(f, x + s * r * 0.48, z, r * 0.48, rise * 0.63, 0.081, 0.163);
  ogee(f, x, z - 0.12, r + 0.082, rise + 0.31, 0.099, 0.189);
  f.ledge(x - 0.073, x + 0.073, z - 0.31, z + rise + 0.076, -0.03, 0.151, trim);
  for (const s of pair) f.ledge(x + r * s - 0.071, x + r * s + 0.071, z - 0.3, z + 0.121, -0.075, 0.213, trim);
}
// Gothic gablets and the small relief friezes continue around the tower.
// The carved subjects are approximate. The upper parapet is pierced.
function shield(f, x, z, r, d) {
  const p = (u, t, k = 0) => f.at(x + u * r, z + t * r, d + k);
  const shape = [
    [-0.69, 0.73],
    [0, 0.51],
    [0.69, 0.73],
    [0.62, -0.12],
    [0, -0.87],
    [-0.62, -0.12],
  ];
  for (let i = 0; i < 6; i++) {
    const a = shape[i],
      b = shape[(i + 1) % 6];
    tri(p(...a), p(...b), p(0, 0, 0.069), sand);
    rod(p(...a), p(...b), 0.062 * r, trim, 5);
  }
  rod(p(0, -0.56, 0.08), p(0, 0.38, 0.08), 0.065 * r, light, 6);
  rod(p(-0.44, 0.12, 0.08), p(0.44, 0.12, 0.08), 0.065 * r, light, 6);
}
function crownBay(f, l, r, z, big = false) {
  const x = (l + r) / 2,
    rise = big ? 1.63 : 0.72,
    depth = big ? 0.49 : 0.31;
  f.ledge(l, r, z - 0.32, z + 0.35, -0.62, depth, trim);
  f.ledge(l-.04,r+.04,z+.242,z+.295,depth,depth+.064,shadow);
  f.ledge(l-.067,r+.067,z+.297,z+.379,depth,depth+.092,light);
  for(let u=l+.185;u<r-.122;u+=.294)f.ledge(u-.064,u+.064,z+.142,z+.242,depth,depth+.067,sand);
  tri(f.at(r, z + 0.35, depth), f.at(l, z + 0.35, depth), f.at(x, z + rise, depth), sand);
  for (const a of [l, r]) {
    rod(f.at(a, z + 0.37, depth + 0.04), f.at(x, z + rise + 0.05, depth + 0.04), 0.103, trim, 6);
    f.ledge(a - 0.12, a + 0.12, z - 0.49, z + 0.54, -0.28, depth + 0.09, trim);
  }
  if (big) shield(f, x, z + 0.59, 0.408, depth + 0.047);
  else ogee(f, x, z - 0.25, 0.54, 0.63, 0.052, depth + 0.068);
}
function westStair(f, x, r) {
  const h = landing(whitneyFlight);
  flight(f, x, whitneyFlight, light, [-1.98, 0.645, 1.98]);
  f.panel(x - r, x + r, 0.08, h, 0, sand);
  door(f, x, h, 4.92, r, bronze);
  f.panel(x - r, x + r, 4.92, 6.55, 0, sand);
  reveal(f, x - r + 0.08, x + r - 0.08, 4.88, 5.92, { depth: 1.68, frame: bronze, divisions: 4, plane: -0.22 });
  for (const d of [0.2, 0.39, 0.54]) ogee(f, x, 4.71, r + 0.45 - d * 0.58, 1.38 + 0.48 * (1 - d), 0.114, d);
  const tip = f.at(x, 7.34, 0.64);
  for (const t of pair) {
    const a = x + (r + 0.47) * t;
    f.ledge(a - 0.19, a + 0.19, 0.09, 6.61, -0.16, 0.74, trim);
    rod(f.at(a, 6.17, 0.63), tip, 0.17, sand, 7);
    const u = x + t * 2.21;
    for (const s of [-1, 0, 1]) {
      const q = f.at(u + s * 0.22, 3.33 + 0.31 * (1 - Math.abs(s)), 3.84);
      rod(f.at(u, 2.72, 3.84), q, 0.031, frame, 5);
      rod(q, q.add(v(0, 0, 0.37)), 0.112, new M(0xe6d7b9, 0.32), 7, 0.167);
      rod(q.add(v(0, 0, 0.37)), q.add(v(0, 0, 0.53)), 0.19, frame, 7, 0.023);
    }
    rod(f.at(u, 0.17, 3.84), f.at(u, 2.79, 3.84), 0.062, frame, 8);
    rod(f.at(u, 0.95, 3.84), f.at(u, 2.22, 0.96), 0.066, frame, 7);
    for (let i = 0; i < 9; i++)
      f.ledge(u - 0.145, u + 0.145, 0.17, 2.08 - i * 0.174, 0.72 + i * 0.397, 1.12 + i * 0.397, trim);
  }
  shield(f, x, 6.64, 0.38, 0.69);
  emitter(f.at(x, 4.32, 0.48), 4.8, 66, 0xffddad);
}
function wingWall(f, level, top, end = false, entrance = false, low = false) {
  const W = f.width;
  if (W < 2.62) {
    f.panel(0, W, level, top, 0, sand);
    flat(f, top, trim);
    return;
  }
  const count = end ? 3 : Math.max(1, Math.round(W / 4.04));
  const step = (W - 1.02) / count;
  f.panel(0, 0.51, level, top, 0, sand);
  f.panel(W - 0.51, W, level, top, 0, sand);
  for (let j = 0; j <= count; j++) {
    const a = 0.51 + j * step;
    f.ledge(a - 0.24, a + 0.24, level, top - 0.24, -0.01, 0.166, trim);
    if (end || low) {
      f.ledge(a - 0.153, a + 0.153, level + 0.66, top - 0.55, 0.11, 0.28, sand);
      for (let t = level + 1; t < top - 0.55; t += 0.62) f.panel(a - 0.153, a + 0.153, t, t + 0.017, 0.282, dark);
    }
    if (j === count) break;
    const x = a + step * 0.5;
    const r = step * (low ? 0.287 : 0.314);
    const l = x - r,
      u = x + r;
    f.panel(a, l, level, top, 0, sand);
    f.panel(u, a + step, level, top, 0, sand);
    if (entrance && end && j === 1) {
      westStair(f, x, r);
    } else if (entrance && j === Math.floor(count / 2)) {
      door(f, x, 0.176, 3.39, r, bronze);
      f.panel(l, u, 3.39, 6.55, 0, sand);
      ogee(f, x, 3.04, r + 0.19, 1.13, 0.191, 0.34);
      for (const s of pair)
        f.ledge(x + s * (r + 0.19) - 0.15, x + s * (r + 0.19) + 0.15, 0.07, 3.31, -0.12, 0.481, trim);
      f.ledge(a + 0.11, a + step - 0.11, 4.61, 4.92, -0.06, 0.58, trim);
      const tip = f.at(x, 5.93, 0.27);
      tri(f.at(u + 0.58, 4.92, 0.27), f.at(l - 0.58, 4.92, 0.27), tip, sand);
      for (const s of pair) rod(f.at(x + s * (r + 0.62), 4.91, 0.32), tip, 0.114, trim, 6);
      emitter(f.at(x, 3.42, 0.59), 4, 58, 0xffe0bd);
    } else {
      f.panel(l, u, level, 1.43, 0, sand);
      f.panel(l, u, 5.13, 6.55, 0, sand);
      reveal(f, l, u, 1.43, 5.14, { frame, divisions: 2, transom: 0.65, depth: 2.21, plane: -0.215 });
      f.ledge(x - 0.088, x + 0.088, 1.34, 5.17, -0.22, 0.165, trim);
      archHead(f, x, 4.61, r, 0.84);
      f.ledge(l - 0.19, u + 0.19, 1.28, 1.45, -0.14, 0.291, trim);
      if (end || low) courses(f, a, a + step, 0.19, 1.25, light, 0.008);
    }
    if (low) {
      f.panel(l, u, 6.55, top, 0, sand);
      continue;
    }
    const dy = (top - 7.88) / 5;
    for (let k = 0; k < 5; k++) {
      const z = 6.55 + k * dy,
        head = k === 4;
      const hi = z + dy - (head ? 0.45 : 0.7);
      const r0 = head ? 0.87 : 0.95;
      f.panel(l, u, z, z + r0, 0, sand);
      f.panel(l, u, hi, z + dy, 0, sand);
      reveal(f, l, u, z + r0, hi, { frame, transom: 0.72, divisions: 2, plane: -0.22, depth: 1.9 });
      f.ledge(x - 0.102, x + 0.102, z + r0, hi, -0.23, 0.046, trim);
      f.ledge(l - 0.07, u + 0.07, z + 0.69, z + r0, -0.12, 0.103, trim);
      for (const t of [l - 0.059, u + 0.059]) f.ledge(t - 0.059, t + 0.059, z + 0.75, hi, -0.08, 0.091, sand);
      if (head) {
        archHead(f, x, hi - 0.41, r, 0.88);
        for (const e of [-0.64, 0, 0.64]) ogee(f, x + e * r, hi + 0.04, r * 0.302, 0.54, 0.057, 0.155);
      }
    }
    f.panel(l, u, top - 1.33, top, 0, sand);
    if (!end && !low && count >= 4 && (j === 0 || j === count - 1)) {
      crownBay(f, a + 0.09, a + step - 0.09, top, true);
      shield(f, x, top - 4.71, 0.288, 0.22);
    }
    if (end && j !== 1) {
      for (let k = 0; k < 6; k++) ogee(f, a + 0.57 + 0.73 * k, top - 0.54, 0.169, 0.25, 0.047, 0.27);
      shield(f, a + 0.07, top - 1.63, 0.411, 0.423);
    }
    if (end && j === 1) {
      f.ledge(a - 0.035, a + step + 0.035, top - 0.21, top + 0.9, -1.51, 0.18, sand);
      for (const s of pair)
        rod(f.at(a + ((s + 1) * step) / 2, top + 0.95, 0.19), f.at(x, top + 1.61, 0.19), 0.137, trim, 6);
      tri(f.at(a + step, top + 0.9, 0.09), f.at(a, top + 0.9, 0.09), f.at(x, top + 1.61, 0.09), sand);
    }
  }
  f.ledge(0, W, 6.01, 6.25, -0.13, 0.261, trim);
  f.ledge(0, W, 6.34, 6.41, -0.08, 0.235, dark);
  if (!low) f.ledge(0, W, top - 0.69, top - 0.55, -0.04, 0.243, trim);
  flat(f, top, trim, 0.34);
}
function tower() {
  const x = 1109.95,
    y = -102.19;
  const setbacks = [
    [27.29, 42.41, 10.33, 4],
    [42.41, 53.93, 8.73, 3],
    [53.93, 62.74, 7.31, 2],
    [62.74, 67.01, 6.06, 1],
  ];
  for (const [lo, hi, r, n] of setbacks) {
    const p = rectangle(x - r, y - r, x + r, y + r);
    // The wider first stage cantilevers on both sides of the connecting spine.
    // Seat it on the roof and give the projecting corners a visible soffit.
    if (lo === 27.29) {
      plate(p, 26.86, dark, true);
      faces(p, (f) => f.ledge(-0.03, f.width + 0.03, 26.86, lo + 0.05, -0.7, 0.21, trim));
    }
    plate(p, hi, coping);
    faces(p, (f) => {
      for (let j = 0; j < 5; j++) {
        const a = (f.width * j) / 5,
          b = (f.width * (j + 1)) / 5,
          mid = (a + b) / 2;
        const rad = (b - a) * (j === 2 ? 0.319 : 0.289);
        if (j > 0 && j < 4) f.ledge(a - 0.19, a + 0.19, lo - 0.16, hi + 0.48, -0.006, 0.385, trim);
        if (hi > 53) {
          for (let t = 0; t < 5; t++)
            ogee(f, a + ((t + 0.5) * (b - a)) / 5, hi - 0.55, (b - a) / 12, 0.344, 0.048, 0.235);
          if (j === 2) shield(f, mid, hi - 1.11, 0.316, 0.264);
        }
        if (hi < 64 && j % 2 === 0) crownBay(f, a, b, hi, false);
        if (j === 0 || j === 4) {
          const u = j === 0 ? a + 0.06 : b - 0.06;
          f.ledge(u - 0.341, u + 0.341, lo, hi + 0.54, -0.36, 0.524, trim);
          f.ledge(u - 0.28, u + 0.28, hi - 2.88, hi + 0.25, 0.517, 0.689, sand);
          shield(f, u, hi - 1.62, 0.37, 0.746);
        }
        if (!n) {
          f.panel(a, b, lo, hi, 0, sand);
          ogee(f, mid, lo + 0.61, 0.53, 1, 0.112, 0.13);
        }
        for (let k = 0; k < n; k++) {
          const z = lo + (k * (hi - lo)) / n,
            h = lo + ((k + 1) * (hi - lo)) / n;
          f.panel(a, mid - rad, z, h, 0, sand);
          f.panel(mid + rad, b, z, h, 0, sand);
          f.panel(mid - rad, mid + rad, z, z + 0.84, 0, sand);
          f.panel(mid - rad, mid + rad, h - 0.47, h, 0, sand);
          reveal(f, mid - rad, mid + rad, z + 0.84, h - 0.47, { depth: 1.6, frame, transom: 0.61, plane: -0.25 });
          if (k === n - 1) ogee(f, mid, h - 0.73, rad + 0.073, 0.66, 0.083, 0.12);
        }
        for (const t of [a, ...(j === 4 ? [b] : [])]) {
          const jut = j === 0 || t === b ? 0.42 : 0.25;
          f.ledge(t - 0.198, t + 0.198, lo, hi + 0.21, -0.27, jut, sand);
          f.ledge(t - 0.122, t + 0.122, lo + 0.76, hi + 0.7, 0.04, jut + 0.133, trim);
          f.ledge(t - 0.251, t + 0.251, hi - 0.25, hi - 0.08, -0.13, jut + 0.19, trim);
        }
      }
      flat(f, hi, trim);
    });
  }
  pole(x, y, 67.01, 67.46, 3.81, coping, 12);
  rod(v(x, y, 67.43), v(x, y, 68.36), 3.67, shadow, 12, 1.38);
  pole(x, y, 68.36, 68.66, 1.21, coping, 12);
}
export function whitney() {
  group('Whitney Block / limestone courts and setback tower');
  // Areas north and south of each arm are open to the sky. Break their
  // side walls where the central spine joins, rather than capping corridors.
  const west = 1076.32,
    east = 1140.51,
    l = 1100.27,
    r = 1116.88;
  const bars = [
    [-127.15, -110.05, 27.2],
    [-94.02, -77.42, 27.46],
    [-60.4, -44.67, 27.99],
    [-27.34, -11.27, 27.66],
  ];
  for (const [index, [b, t, h]] of bars.entries()) {
    const ring = rectangle(west, b, east, t);
    plate(ring, h, coping);
    wingWall(segment(ring[0], ring[1]), 0.07, h, true, index === 2);
    wingWall(segment(ring[2], ring[3]), 0.07, h, true);
    for (const [y, dx] of [
      [t, 1],
      [b, -1],
    ]) {
      const front = (a, c) => segment([dx > 0 ? a : c, y], [dx > 0 ? c : a, y]);
      wingWall(front(west, l), 0.07, h);
      wingWall(front(r, east), 0.07, h);
      if (y === bars[0][0] || y === bars[3][1]) wingWall(front(l, r), 0.07, h, false, y > -20);
      else front(l, r).panel(0, r - l, 26.94, h, 0, sand);
    }
    if (index < 3) {
      const y = bars[index + 1][0];
      plate(rectangle(l, t, r, y), 27.02, coping);
      wingWall(segment([l, t], [l, y]), 0.052, 27.02);
      wingWall(segment([r, y], [r, t]), 0.052, 27.02);
      const bridgeX = index === 0 ? west + 1.47 : west + 2.59;
      wingWall(segment([bridgeX, t], [bridgeX, y]), 0.079, 7.41, false, index === 1, true);
      wingWall(segment([bridgeX + 4.6, y], [bridgeX + 4.6, t]), 0.079, 7.41, false, false, true);
      plate(rectangle(bridgeX, t, bridgeX + 4.6, y), 7.41, coping);
    }
    for (const x of [west + 0.15, east - 0.15])
      for (const y of [b + 0.15, t - 0.15]) {
        for (const size of [0.33, 0.24])
          B(x - size, y - size, 0.09, x + size, y + size, h + (size < 0.3 ? 0.64 : 0.14), size < 0.3 ? trim : sand);
      }
    B(1089, b + 3.3, h, 1097.4, t - 3.4, h + 1.1, ashPanel);
  }
  B(1105.12, -82.53, 27.45, 1113.93, -68.92, 31.86, ashPanel);
  B(1104.93, -42.81, 27.23, 1111.5, -29.2, 32.69, ashPanel);
  B(1113.26, -51.22, 27.9, 1117.55, -46.82, 33.83, ashPanel);
  tower();
  for (const [l, r] of [
    [1077, 1098.08],
    [1101.53, 1116],
    [1118.29, 1139.25],
  ]) {
    B(l, -130.02, 0.08, r, -127.56, 0.247, dark);
    B(l + 0.12, -129.92, 0.247, r - 0.15, -127.74, 0.295, new M(0x5f4d38, 0.0217));
    hedge(v(l + 0.27, -129.26, 0.28), v(r - 0.27, -129.26, 0.28), 1.12, 0.99, 0x4d6133, 12);
  }
  // Fourth roof return and the blind shaft around the principal light court.
  for (const [x, y, u, t, z, h] of [
    [1120.51, -121.55, 1134.55, -115.35, 27.2, 30.19],
    [1134.81, -55.17, 1140.44, -49.06, 27.99, 31.67],
  ]) {
    B(x, y, z, u, t, h, sand);
    for (let j = 0; j < 6; j++)
      B(x + 0.52, y - 0.116, z + 0.52 + j * 0.32, u - 0.49, y + 0.08, z + 0.68 + j * 0.32, metal);
    B(x - 0.086, y - 0.074, h, u + 0.086, t + 0.073, h + 0.19, coping);
  }
}
const ashPanel = new M(0x958d82, 0.0216);
export function skybridge() {
  group('Whitney Block / glazed passage to Macdonald Block');
  const p = [
    [1140.24, -86.93],
    [1140.24, -83.09],
    [1178.68, -81.34],
    [1178.68, -85.45],
  ];
  plate(p, 6.58, metal, true);
  plate(p, 10.82, metal);
  const verdigris = new M(0x436465, 0.35);
  for (const f of [segment(p[1], p[2]), segment(p[3], p[0])]) {
    f.ledge(0, f.width, 6.47, 6.95, -0.32, 0.153, verdigris);
    f.ledge(0, f.width, 10.41, 10.85, -0.32, 0.153, verdigris);
    for (let k = 0; k < 20; k++) {
      const a = (f.width * k) / 20,
        b = (f.width * (k + 1)) / 20;
      // Opposite glazing is visible through this passage.
      f.panel(a, b, 6.95, 10.41, 0, glass);
      f.ledge(a, a + 0.087, 6.92, 10.58, -0.079, 0.081, verdigris);
      f.ledge(a, b, 9.82, 9.92, -0.08, 0.081, verdigris);
      f.ledge(a, b, 7.83, 7.93, -0.08, 0.081, verdigris);
      if (k % 4 === 0) f.ledge(a - 0.08, a + 0.16, 6.3, 10.81, -0.2, 0.178, verdigris);
    }
  }
  for (const x of [1146.36, 1172.8])
    B(x - 0.21, -86.58 + (x - 1140) * 0.046, 0.04, x + 0.21, -83.43 + (x - 1140) * 0.046, 6.54, trim);
}
const glass = new M(0x688889, -6);
