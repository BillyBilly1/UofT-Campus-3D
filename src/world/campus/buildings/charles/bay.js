import { block } from '../../../../engine/geometry/context.js';
// West edge of Bay. The high parts of 1132 and 1166 are joined only at
// the podium. The broad footprint of 139353 contains many overlaps with
// their upper floors. Preserve the separation above the access lane.
import {
  B,
  arch,
  M,
  X,
  Y,
  v,
  rod,
  span,
  place,
  perimeter,
  plate,
  crown,
  rect,
  oriel,
  lights,
  curtain,
  group,
  panel,
  quad,
  tri,
  row,
  door,
  glazing,
  inscription,
  ash,
  slate,
  zinc,
  brass,
  lead,
  charcoal,
  stone,
  bronze,
  terra,
  brown,
  pale,
  iron,
  cream,
  teal,
  lamp,
  emitter,
} from './parts.js';
const buff = new M(0xb0856a, 0.0215),
  copper = new M(0x987260, 0.0215),
  dun = new M(0x97705a, 0.0215);
function gallery(w, levels, z, h, m, depth = 1.28) {
  for (let i = 0; i < levels; i++) {
    const b = z + ((h - z) * i) / levels,
      t = z + ((h - z) * (i + 1)) / levels;
    lights(0, w, b + 0.18, t, Math.ceil(w / 1.41), bronze);
    B(0, -depth, b, w, 0.28, b + 0.19, m);
    B(0, -depth, b + 1.13, w, 0.0 - depth + 0.07, b + 1.19, bronze);
    panel(0, w, 0.05 - depth, b + 0.19, b + 1.15, glazing(-7));
  }
  for (const x of [0, w]) B(x - 0.15, -depth, z, x + 0.15, 0.32, h, m);
}
function streetBay() {
  const p = rect(1295.81, 464.51, 1317.42, 496.92);
  perimeter(p, (w, i) => {
    const n = i % 2 ? 5 : 3;
    if (i === 0 || i === 1) {
      const bay = w / n;
      for (let j = 0; j < n; j++) {
        const x = bay * (j + 0.5);
        if ((i === 0 && j === 2) || (i === 1 && j === 0)) {
          const r = 2.4;
          row(x - bay * 0.5, x + bay * 0.5, 0, 0.14, 8.47, 1, r * 2, 0.21, 7.74, dun, copper, true, 3);
          arch(x, -0.12, 7.74 - r, r, 0.48, 0.19, copper, 24);
          door(x, 0.042, 0.23, 2.69, 2.83, bronze);
        } else {
          row(x - bay * 0.5, x + bay * 0.5, 0, 0.14, 4.67, 1, bay - 1.25, 0.74, 4.05, dun, stone, false, 4);
          row(x - bay * 0.5, x + bay * 0.5, 0, 4.67, 8.47, 1, bay - 1.16, 5.64, 7.82, dun, stone, false, 4);
        }
        B(j * bay, -0.23, 0.14, j * bay + 0.76, 0.32, 14.58, buff);
      }
      for (const z of [8.47, 11.49]) row(0, w, 0, z, z + 3.02, n, bay - 1.26, z + 0.75, z + 2.61, dun, stone, false, 4);
      B(0, -0.13, 8.42, w, 0.18, 8.61, stone);
    } else {
      row(0, w, 0, 0.07, 4.98, n, 2.51, 1.06, 3.6, dun, stone);
      gallery(w, 3, 4.98, 14.51, copper, 0.61);
    }
  });
  crown(p, 14.59, copper);
  const upper = [
    [1296.03, 464.61],
    [1303, 464.61],
    [1303, 465.52],
    [1312, 465.52],
    [1312, 472.62],
    [1317.36, 472.62],
    [1317.36, 496.87],
    [1295.94, 496.87],
    [1295.94, 485.03],
    [1300.6, 485.03],
    [1300.6, 479.39],
    [1296.03, 479.39],
  ];
  perimeter(upper, (w, i) => {
    if (w < 2 || [3, 7, 11, 12].includes(i)) {
      panel(0, w, 0, 14.55, 56.49, dun);
      return;
    }
    if (i === 8 || i === 4) {
      gallery(w, 14, 14.58, 56.49, buff, 1.63);
      return;
    }
    const bays = Math.ceil(w / 5.32);
    for (let j = 0; j < bays; j++) {
      const l = (j * w) / bays,
        r = ((j + 1) * w) / bays;
      B(l, -0.22, 14.51, l + 0.74, 0.31, 56.43, buff);
      B(r - 0.54, -0.03, 14.56, r, 0.32, 56.44, dun);
      for (let k = 0; k < 14; k++) {
        const z = 14.55 + k * 2.996;
        panel(l + 0.73, r - 0.52, 0, z, z + 0.8, copper);
        lights(l + 0.74, r - 0.53, z + 0.8, z + 2.996, 3, bronze);
      }
    }
  });
  crown(upper, 56.5, buff);
  const top = rect(1301.21, 474.25, 1314.82, 490.72);
  perimeter(top, (w, i) => {
    if (i === 0 || i === 1) gallery(w, 2, 56.51, 63.96, copper, 0.39);
    else panel(0, w, 0, 56.49, 63.96, dun);
  });
  crown(top, 64.08, stone);
  place(v(1295.9, 464.39), X, () => {
    B(9.36, -1.43, 3.58, 15.73, 0.32, 3.92, bronze);
    inscription('1132 BAY', 10.44, -1.46, 3.61, 4, 0.27, pale);
  });
}
function baysNorth() {
  const p = rect(1282.94, 503.3, 1311, 545.75);
  perimeter(p, (w, i) => {
    if (i === 1) {
      curtain(0, 17.4, 2.67, 0.13, 5.46, 7, 1, [2, 3]);
      curtain(17.4, w, 0.19, 0.13, 5.46, 10, 1, [1, 6]);
      for (let j = 0; j < 7; j++) {
        const a = (w * j) / 7,
          r = (w * (j + 1)) / 7;
        B(a, -0.12, 0.17, a + 0.49, 0.59, 60.59, dun);
        B(r - 1.03, -0.09, 5.01, r, 0.41, 60.56, copper);
        for (let k = 0; k < 18; k++) {
          const z = 5.47 + k * 3.065;
          // Seven projecting window stacks on the Bay elevation.
          oriel((a + r - 0.53) * 0.5, -0.14, z, z + 3.065, 2.32, 0.92, copper);
          B(a + 0.34, -1.14, z + 0.01, r - 0.87, 0.03, z + 0.39, copper);
        }
      }
      B(0.4, -0.23, 4.97, w, 0.52, 5.49, copper);
      const q = (i, t) =>
        v(0.27 + i * 1.083, 0.22 - t * (5.21 + 2.08 * Math.sin((i * Math.PI) / 16)), 4.11 + 0.63 * t + 0.18 * t * t);
      const frame = new M(0x43645f, 0.46);
      B(0, -0.44, 0.14, 17.95, 5.21, 0.19, stone);
      for (const x of [0.73, 17.18]) {
        B(x - 0.86, -1.34, 0.18, x + 0.86, 1.35, 5.53, dun);
        B(x - 1.11, -1.51, 4.71, x + 1.11, 1.4, 5.21, stone);
      }
      for (let i = 0; i <= 16; i++) {
        rod(q(i, 0), q(i, 1), 0.092, frame, 6);
        if (i % 2 === 0) rod(q(i, 0.86), q(i, 0).add(v(0, 0, 1.65)), 0.052, frame, 6);
        if (i === 16) continue;
        quad(q(i, 0), q(i + 1, 0), q(i + 1, 1), q(i, 1), glazing(-7));
        quad(q(i, 1), q(i + 1, 1), q(i + 1, 0), q(i, 0), glazing(-7));
        for (const t of [0.33, 0.66, 1]) rod(q(i, t), q(i + 1, t), t === 1 ? 0.134 : 0.068, frame, 6);
      }
      B(5.18, -2.12, 3.91, 12.74, 3.07, 4.45, bronze);
      inscription('1166 BAY', 6.79, -2.13, 4.03, 4.06, 0.29, brass);
    } else {
      const count = i === 3 ? 8 : 4;
      const w0 = i === 3 ? w : w * 0.69;
      for (let f = 0; f < 19; f++) {
        const b = f === 0 ? 0.1 : 5.47 + (f - 1) * 3.065,
          t = 5.47 + f * 3.065;
        panel(0, w0, 0, b, b + 0.93, copper);
        lights(0, w0, b + 0.93, t, count * 2, bronze);
      }
      if (w > w0) panel(w0, w, 0, 0.09, 60.67, dun);
      for (let k = 0; k <= count; k++)
        B((k * w0) / count - 0.35, -0.12, 0.1, (k * w0) / count + 0.35, 0.1, 60.65, copper);
    }
  });
  crown(p, 60.68, dun);
  B(1296.37, 514.12, 60.68, 1308.24, 534.83, 65.41, dun);
  for (let j = 0; j < 8; j++) B(1308.18, 517, 61.56 + j * 0.34, 1308.34, 531, 61.72 + j * 0.34, bronze);
  // West return of 1166 just behind the Sultan offices, including the recessed
  // access deck and the much lower service wing visible from Charles.
  const west = rect(1266.49, 498.43, 1283, 536.81);
  perimeter(west, (w, i) => {
    if (i === 1) return;
    if (i === 3) gallery(w, 10, 4.04, 38.66, dun, 0.58);
    else {
      for (let j = 0; j < 10; j++) {
        const b = 4.04 + j * 3.462;
        panel(0, w, 0, b, b + 1.35, dun);
        lights(0, w, b + 1.35, b + 3.462, 5);
      }
    }
    for (let j = 0; j <= Math.ceil(w / 5.1); j++) {
      const a = (j * w) / Math.ceil(w / 5.1);
      B(a - 0.31, -0.64, 0.12, a + 0.31, 0.47, 38.66, dun);
    }
    panel(0, w, 1.04, 0.12, 4.09, bronze);
  });
  crown(west, 38.7, stone);
  for (const p of [rect(1266.55, 485.7, 1295.83, 498.32), rect(1282.44, 545.76, 1316.7, 557.09)]) {
    perimeter(p, (w, i) => {
      B(0, 0.09, 0, w, 0.41, 13.96, dun);
      if (i % 2 === 0) {
        for (let f = 0; f < 4; f++) {
          const h = 1.03 + 3.2 * f;
          panel(0, w, 0, h, h + 1.42, bronze);
          for (let t = 0; t < 6; t++) B(0, -0.14, h + 0.23 * t, w, 0.11, h + 0.23 * t + 0.09, stone);
        }
        for (let j = 0; j < w; j += 4.6) B(j, -0.21, 0.17, j + 0.56, 0.36, 13.9, dun);
      }
    });
    crown(p, 14.03, dun);
  }
}
// South elevation, footage 201, 952–966 s walking east on the south walk.
// Six civic addresses share one limestone wall and black railing, framed
// by two tall, recessed glazed ends. Interior partitions remain approximate.
function townhouses() {
  const p = rect(1256.27, 468.71, 1286.1, 490.95);
  const limestone = new M(0xc2bdb6, 0.0216),
    sill = new M(0xd2cfc9, 0.0216),
    gate = new M(0x232325, 0.46);
  perimeter(p, (w, i) => {
    if (i % 2) {
      panel(0, w, 0, 0.038, 10.08, limestone);
      for (let h = 0.61; h < 10; h += 0.54) panel(0, w, -0.008, h, h + 0.017, stone);
      return;
    }
    const n = w / 6;
    for (let j = 0; j < 6; j++) {
      const a = j * n,
        b = a + n;
      if (i) {
        for (const z of [0.115, 3.54, 6.81])
          row(a, b, 0, z, z + 3.29, 2, 1.31, z + 0.62, z + 2.81, stone, limestone, false, 2);
        continue;
      }
      const forward = j % 2 === 0,
        t = forward ? a + 1.262 : b - 1.262;
      const l = forward ? a + 2.46 : a + 0.47,
        r = forward ? b - 0.46 : b - 2.46;
      B(a, -0.052, 0.05, a + 0.39, 0.55, 10.08, limestone);
      panel(a + 0.39, t - 0.828, 0, 0.115, 3.63, limestone);
      panel(t + 0.828, b, 0, 0.115, 3.63, limestone);
      panel(t - 0.828, t + 0.828, 0, 2.91, 3.63, limestone);
      lights(t - 0.839, t + 0.839, 0.19, 2.91, 2, gate, 0.317, 1.51);
      door(t, 0.126, 0.19, 1.64, 2.713, gate);
      for (const s of [-1, 1]) B(t + s * 0.998 - 0.15, -0.147, 0.14, t + s * 0.998 + 0.15, 0.471, 3.08, sill);
      B(t - 1.24, -0.39, 2.98, t + 1.24, 0.433, 3.19, sill);
      // Pane set in a shallow projecting frame beside the door.
      B(l - 0.099, -0.306, 0.17, r + 0.103, 0.26, 0.69, limestone);
      lights(l, r, 0.69, 2.94, 2, gate, -0.382, 0.318);
      for (const x of [l, r]) B(x - 0.06, -0.36, 0.69, x + 0.06, 0.11, 2.94, gate);
      for (let k = 0; k < 2; k++) {
        const h = 3.63 + k * 3.176;
        row(a, b, 0, h, h + 3.176, 2, k ? 1.146 : 1.239, h + 0.593, h + 2.641, limestone, sill, false, 2);
      }
      for (const z of [3.581, 6.813, 9.87]) B(a, -0.116, z, b, 0.211, z + 0.127, sill);
      if (j % 2 === 0) rod(v(a + 0.19, -0.166, 0.23), v(a + 0.19, -0.166, 10.14), 0.054, gate, 7);
      for (const x of [a + 0.14, b - 0.131]) {
        B(x - 0.192, -2.267, 0.16, x + 0.193, -1.884, 1.486, limestone);
        B(x - 0.216, -2.296, 1.463, x + 0.214, -1.84, 1.596, sill);
      }
      B(a + 0.34, -2.06, 0.154, b - 0.33, -0.15, 0.197, stone);
      for (let k = 0; k < 26; k++) {
        const x = a + 0.38 + (k * (n - 0.76)) / 25;
        const top = Math.abs(x - t) < 0.74 ? 1.49 : 1.27;
        B(x - 0.017, -2.155, 0.243, x + 0.018, -2.113, top, gate);
      }
      for (const z of [0.26, 1.14, 1.25]) B(a + 0.14, -2.169, z, b - 0.14, -2.083, z + 0.041, gate);
      B(t - 0.73, -2.177, 1.44, t + 0.73, -2.093, 1.504, gate);
      B(a + 0.43, 6.74, 10.07, b - 0.34, 12.74, 10.39, stone);
      B(a + 0.64, 7.12, 10.39, b - 0.68, 11.26, 10.54, iron);
      for (let x = a + 1; x < b - 0.81; x += 0.78) B(x, 7.12, 10.54, x + 0.068, 11.26, 10.61, zinc);
    }
  });
  crown(p, 10.08, gate);
  for (const [a, b, d] of [
    [1249.94, 1256.27, 469.68],
    [1286.1, 1295.81, 468.26],
  ]) {
    place(v(a, d), X, () => {
      const w = b - a;
      curtain(0, w, 0.26, 0.151, 12.14, 5, 4, [1, 2, 3], 2.39);
      for (const x of [0.32, w - 0.32]) B(x - 0.486, -0.13, 0.12, x + 0.486, 4.81, 12.87, limestone);
      B(0, -0.14, 11.85, w, 4.92, 12.88, limestone);
      B(0, -0.189, 12.82, w, 4.98, 12.947, iron);
      B(0.72, -0.622, 3.05, w - 0.72, 0.52, 3.34, gate);
      for (const x of [0.96, w - 0.96]) B(x - 0.09, -0.163, 0.13, x + 0.09, 0.58, 11.88, gate);
    });
    block(a, d + 0.04, b, d + 4.78);
  }
  block(1256.29, 466.63, 1286, 466.74);
  for (const x of [1254.54, 1271.29, 1289.81]) {
    const blue = new M(0x344887, 0.39);
    rod(v(x, 461.71, 0.154), v(x, 461.71, 4.187), 0.099, blue, 8, 0.074);
    rod(v(x, 461.71, 0.162), v(x, 461.71, 0.691), 0.19, blue, 8, 0.136);
    rod(v(x, 461.71, 4.08), v(x, 461.71, 4.3), 0.134, blue, 8, 0.21);
    for (let i = 0; i < 8; i++) {
      const angle = (t) => (t * Math.PI) / 8;
      const p = (t) => v(x, 461.71, 4.581 - 0.31 * Math.cos(angle(t)));
      rod(p(i), p(i + 1), 0.31 * Math.sin(angle(i)), lamp, 12, 0.31 * Math.sin(angle(i + 1)));
    }
    emitter(v(x, 461.71, 4.395), 6.2, 53, 0xfff4d3, 2);
    block(x - 0.118, 461.592, x + 0.118, 461.828);
  }
}
export function bay() {
  group('查尔斯街与海湾街 · 70–80 Charles and 1132 Bay');
  streetBay();
  townhouses();
  group('海湾街一一六六号 · 1166 Bay');
  baysNorth();
}
