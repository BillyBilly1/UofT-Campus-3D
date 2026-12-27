// Original stone door of 1927, four-storey replacement hotel and the
// distinctly narrower stepped residence behind. 18 St Thomas, HPS 2013 pp 27-29.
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
} from './parts.js';
const claret = new M(0x86463d, 0.0215),
  cap = new M(0xa58775, 0.0216);
function canopy(x) {
  const at = (i, j) => {
    const a = (Math.PI * i) / 10,
      b = (Math.PI * j) / 10;
    return v(x + 1.27 * Math.cos(a) * Math.cos(b), -0.14 - 1.15 * Math.sin(a) * Math.cos(b), 2.94 + 1.04 * Math.sin(b));
  };
  for (let i = 0; i < 10; i++) {
    for (let j = 0; j < 5; j++) quad(at(i + 1, j), at(i, j), at(i, j + 1), at(i + 1, j + 1), teal);
    rod(at(i, 0), at(i + 1, 0), 0.042, brass, 5);
  }
}
function portal() {
  const path = [
    [-1.36, 0.14],
    [-1.36, 2.96],
    [-1.29, 3.28],
    [-1.1, 3.49],
    [0, 4.08],
    [1.1, 3.49],
    [1.29, 3.28],
    [1.36, 2.96],
    [1.36, 0.14],
  ];
  const point = (i, s, d) => v(path[i][0] * (1 + s), d, path[i][1] * (1 + s * 0.48));
  B(-2.31, -0.6, 0.08, 2.31, -0.04, 5.17, stone);
  B(-1.47, -0.69, 0.14, 1.47, -0.57, 3.48, lead);
  door(0, -0.705, 0.21, 2.32, 2.79, bronze);
  for (let i = 0; i < path.length - 1; i++) {
    const a = point(i, 0, -1.12),
      b = point(i + 1, 0, -1.12);
    quad(a, b, point(i + 1, 0, -0.71), point(i, 0, -0.71), stone);
    quad(a, point(i, 0.27, -1.12), point(i + 1, 0.27, -1.12), b, pale);
    rod(a, b, 0.07, cream, 7);
    if (i > 0 && i < 7) tri(v(0, -0.738, 2.95), point(i, 0, -0.738), point(i + 1, 0, -0.738), bronze);
  }
  for (const side of [-1, 1]) {
    const x = side * 2.14;
    B(x - 0.26, -1.17, 0.14, x + 0.26, -0.21, 5.53, pale);
    for (const z of [0.41, 2.95, 4.62, 5.52]) B(x - 0.32, -1.22, z - 0.14, x + 0.32, -0.34, z, stone);
    for (let i = 0; i < 3; i++) {
      const a = side * (i * 0.61 + 0.35);
      B(a - 0.33, -1.11, 4.44, a + 0.33, -0.23, 5.67 - i * 0.25, pale);
    }
    rod(v(x, -1.32, 2.98), v(x, -1.32, 3.6), 0.108, lamp, 7);
  }
  B(-1.94, -1.19, 4.24, 1.94, -0.7, 4.69, bronze);
  inscription('WINDSOR ARMS', -1.74, -1.202, 4.32, 3.48, 0.28, brass);
}
function inn(w, i) {
  const n = [14, 10, 12, 8][i];
  const wall = i === 0 ? claret : brown;
  for (let j = 0; j < 4; j++) {
    const z = [0.1, 4.46, 8.12, 11.78, 15.21];
    if (i === 0) {
      if (!j) {
        row(11.39, w, 0, 0.15, 4.46, 10, 1.348, 1.11, 3.68, wall, pale, false, 2);
        B(0, -0.16, 0.14, 1.43, 0.06, 4.49, brown);
        B(1.4, -0.16, 3.85, 8.28, 0.08, 4.49, pale);
        B(8.08, -0.16, 0.17, 8.68, 0.09, 4.46, pale);
        B(8.68, -0.12, 0.14, 11.41, 0.09, 4.49, brown);
        B(1.42, 0, 0.09, 8.07, 5.87, 0.19, ash);
        panel(1.42, 8.11, 5.84, 0.18, 3.91, charcoal);
        for (const t of [1.42, 8.09]) B(t - 0.08, 0.02, 0.12, t + 0.06, 5.86, 3.94, lead);
        B(1.41, 0.01, 3.86, 8.06, 5.95, 4.06, lead);
        arch(10.11, -0.23, 2.46, 0.98, 0.178, 0.184, pale, 17);
        door(10.11, -0.22, 0.22, 1.91, 2.36, bronze);
        continue;
      }
      for (let k = 0; k < 8; k++) {
        const a = (w * k) / 8;
        row(a, a + w / 8, 0, z[j], z[j + 1], 2, 1.04, z[j] + 1.05, z[j + 1] - 0.67, wall, pale, false, 2);
      }
      continue;
    }
    row(
      0,
      w,
      0,
      z[j],
      z[j + 1],
      n,
      j ? 1.43 : 1.92,
      z[j] + (j ? 0.81 : 0.63),
      z[j + 1] - 0.54,
      wall,
      pale,
      false,
      j ? 1 : 2,
    );
  }
  for (const z of [0.36, 4.47, 11.75, 15.21]) B(-0.08, -0.136, z - 0.156, w + 0.08, 0.16, z, pale);
  for (const s of [0.18, 0.46]) B(0, -s * 0.31, 15.19 + s, w, 0.3, 15.32 + s, cap);
  panel(0, w, 0, 15.19, 15.9, claret);
  if (i === 1) {
    place(v(w * 0.5, 0), X, portal);
    for (const j of [0, 1, 6, 9]) canopy(((j + 0.5) * w) / n);
    for (const side of [-1, 1]) {
      const x = w * 0.5 + side * 4.36,
        pier = w * 0.5 + side * 5.97;
      B(pier - 0.22, -0.21, 0.18, pier + 0.22, 0.44, 15.47, pale);
      B(x - 1.02, -0.11, 0.26, x + 1.02, 0.05, 4.35, cap);
      for (const t of [-0.452, 0.452]) {
        const a = x + t;
        B(a - 0.37, -0.19, 0.82, a + 0.37, -0.11, 3.54, bronze);
        arch(a, -0.222, 3.08, 0.372, 0.104, 0.09, pale);
        for (let k = 0; k < 5; k++) B(a - 0.32, -0.23, 1.21 + 0.41 * k, a + 0.31, -0.19, 1.26 + 0.41 * k, brass);
      }
      for (const z of [4.54, 7.94, 11.69, 15.24]) B(pier - 0.32, -0.38, z, pier + 0.32, 0.17, z + 0.28, stone);
      for (const t of [3.18, 9.86]) {
        const u = w * 0.5 + side * t;
        rod(v(u, -1.59, 0.13), v(u, -1.59, 0.93), 0.272, bronze, 9, 0.43);
        for (let k = 0; k < 11; k++) {
          const a = 2.4 * k;
          rod(
            v(u, -1.59, 0.92),
            v(u + 0.36 * Math.cos(a), -1.59 + 0.36 * Math.sin(a), 1.48 + 0.28 * Math.cos(3 * a)),
            0.079,
            new M(0x365b36, 0.0217),
            6,
            0.115,
          );
        }
      }
      const u = w * 0.5 + side * 7.64;
      rod(v(u, -1.89, 0.15), v(u, -1.89, 3.88), 0.064, iron, 7);
      for (const j of [-1, 0, 1]) {
        const p = v(u + j * 0.28, -1.89, 3.81 - Math.abs(j) * 0.34);
        rod(v(u, -1.89, 3.03), p, 0.043, iron, 6);
        rod(p, p.add(v(0, 0, 0.416)), 0.139, lamp, 6, 0.187);
        rod(p.add(v(0, 0, 0.41)), p.add(v(0, 0, 0.58)), 0.244, iron, 6, 0.04);
      }
    }
    const mid = w * 0.5;
    rod(v(mid, -0.69, 5.42), v(mid, -2.73, 7.49), 0.042, bronze, 7);
    const flag = (x, z) => v(mid + x, -2.62 + 0.62 * z, 7.48 - 0.669 * z - 0.18 * x);
    for (let j = 0; j < 4; j++)
      quad(
        flag(j * 0.41, 1),
        flag((j + 1) * 0.41, 1),
        flag((j + 1) * 0.41, 0),
        flag(j * 0.41, 0),
        j % 3 ? pale : terra,
      );
    for (const j of [-1, 0, 1])
      rod(flag(0.82, 0.79), flag(0.82 + j * 0.203, 0.361 + 0.108 * Math.abs(j)), 0.068, terra, 6);
    for (const x of [1.12, w - 2.71]) {
      B(x - 1.3, -0.28, 0.16, x + 1.3, 0.41, 3.86, stone);
      door(x, -0.37, 0.22, 2.08, 2.96, bronze);
      canopy(x);
    }
  } else if (i === 0) {
    for (let j = 0; j < 8; j++) B((j * w) / 8 - 0.06, -0.048, 4.56, (j * w) / 8 + 0.06, 0.12, 15.02, cap);
    for (const x of [8.66, 11.43]) B(x - 0.12, -0.324, 0.16, x + 0.13, 0.15, 4.43, pale);
  }
}
function residence(p, z, h, n) {
  perimeter(p, (w, i) => {
    const k = Math.max(1, Math.round(w / 3.52)),
      bay = w / k;
    for (let j = 0; j < n; j++) {
      const b = z + (j * (h - z)) / n,
        t = z + ((j + 1) * (h - z)) / n;
      panel(0, w, 0, b, b + 0.91, claret);
      panel(0, w, 0, t - 0.23, t, claret);
      lights(0, w, b + 0.91, t - 0.23, k * 3, bronze);
      B(0, -0.067, b + 0.76, w, 0.16, b + 0.93, cap);
    }
    for (let j = 0; j <= k; j++) B(Math.max(0, j * bay - 0.49), -0.15, z, Math.min(w, j * bay + 0.49), 0.31, h, claret);
    if (i === 1 || i === 3)
      for (let j = 0; j <= k; j += 2) {
        const x = j * bay;
        B(x - 0.171, -0.229, z, x + 0.171, 0.35, h, pale);
      }
    if (w > 6.7)
      for (let j = 0; j < n; j++) oriel(w / 2, 0, z + (j * (h - z)) / n, z + ((j + 1) * (h - z)) / n, 1.64, 1.14, pale);
  });
  crown(p, h, stone);
}
export function windsor() {
  group('温莎纹章酒店 · Windsor Arms Hotel and Residences');
  const main = rect(1148.2, 555.99, 1191.02, 585.71);
  perimeter(main, inn);
  plate(main, 15.9, ash);
  B(1140.09, 555.82, -0.12, 1148.2, 590.99, 9.85, brown);
  B(1139.95, 555.68, 9.82, 1148.39, 591.09, 10.01, cap);
  B(1139.95, 555.56, 9.41, 1148.36, 556.01, 9.71, cap);
  B(1145.21, 555.54, 3.61, 1146.94, 555.75, 7.35, bronze);
  for (let j = 0; j < 18; j++) B(1145.26, 555.51, 3.76 + j * 0.191, 1146.91, 555.56, 3.81 + j * 0.191, iron);
  B(1142.79, 555.51, 0.18, 1144.11, 555.72, 2.68, iron);
  B(1146.2, 565.8, 15.88, 1187.2, 583.49, 25.1, brown);
  residence(rect(1154.36, 562.93, 1178.72, 587.05), 15.91, 62.42, 14);
  residence(rect(1156.18, 563.72, 1176.73, 586.54), 62.4, 65.31, 1);
  for (const [x, r, s] of [
    [1148.21, 1154.35, 1],
    [1178.76, 1185.14, -1],
  ]) {
    residence(rect(x, 570.45, r, 581.55), 25.11, s > 0 ? 58.67 : 58.37, 10);
    residence(rect(x, 581.58, r, 585.65), 15.91, s > 0 ? 38.27 : 52.46, s > 0 ? 7 : 11);
  }
  for (const x of [1146.51, 1184.94])
    residence(rect(x, 570.53, x + 1.91, 575.36), 25.09, x < 1150 ? 55.22 : 45.03, x < 1150 ? 9 : 6);
  // Recessed bands of brick on the service court, below the stepped wings.
  for (const x of [1149.25, 1180.34])
    place(v(x, 565.78), X, () => {
      for (let j = 0; j < 3; j++)
        row(0, 4.68, -0.02, 15.92 + 3.05 * j, 18.97 + 3.05 * j, 2, 1.39, 16.71 + 3.05 * j, 18.4 + 3.05 * j, brown, cap);
    });
}
export function apartments() {
  group('苏丹公寓与八号公寓 · Sultan Apartments and 23 St Thomas');
  const greyBrick = new M(0x806e60, 0.0215);
  const s = rect(1237.63, 557.14, 1264.18, 584.53);
  perimeter(s, (w, i) => {
    const n = i === 0 ? 9 : 8;
    for (let j = 0; j < 5; j++) {
      const z = 1.44 + j * 3.45;
      row(0, w, 0, z, z + 3.45, n, 1.19, z + 0.73, z + 2.7, greyBrick, stone, false, 2);
    }
    row(0, w, 0, 0.03, 1.44, n, 1.34, 0.39, 1.08, stone, stone);
    for (const z of [1.4, 4.96, 15.29, 18.59]) B(0, -0.145, z - 0.104, w, 0.19, z + 0.18, pale);
    for (const x of [0.13, w * 0.333, w * 0.667, w - 0.13]) B(x - 0.17, -0.15, 1.43, x + 0.17, 0.2, 18.91, greyBrick);
    if (i === 0) {
      for (const x of [4.41, 22.14])
        for (let f = 0; f < 5; f++) oriel(x, 0, 1.41 + 3.45 * f, 4.86 + 3.45 * f, 1.81, 0.64, greyBrick);
      B(11.34, -0.24, 0.13, 15.24, 0.02, 4.85, stone);
      door(13.29, -0.33, 0.31, 2.28, 3.1, bronze);
      B(11.23, -0.62, 4.24, 15.36, 0.17, 4.53, pale);
      inscription('2 SULTAN', 12, -0.262, 3.62, 2.54, 0.31, bronze);
    }
  });
  crown(s, 18.98, stone);
  B(1244.1, 564.39, 18.98, 1247.47, 567.86, 21.3, ash);
  const p = [
    [1214.11, 555.91],
    [1233.12, 555.91],
    [1233.12, 586.93],
    [1211.25, 586.93],
    [1211.25, 558.77],
  ];
  perimeter(p, (w, i) => {
    const n = [4, 7, 5, 6, 1][i],
      bay = w / n;
    const lane = i === 4;
    curtain(0, w, 0.57, 0.16, 4.03, n * 2, 1, i === 3 ? [4, 8] : i === 0 ? [3] : []);
    B(0, -0.21, 3.98, w, 0.79, 4.68, pale);
    B(0, -0.23, 7.76, w, 0.49, 8.16, stone);
    for (let j = 0; j < n; j++) {
      const a = j * bay,
        b = a + bay,
        x = (a + b) / 2;
      B(a - 0.19, -0.22, 0.16, a + 0.36, 0.83, 8.07, pale);
      B(a - 0.24, -0.3, 7.43, a + 0.44, 0.73, 7.79, pale);
      B(a - 0.25, -0.31, 0.16, a + 0.48, 0.91, 0.51, stone);
      if (lane) {
        for (const d of [1.01, w - 1.01]) B(d - 0.33, -0.36, 0.13, d + 0.33, 0.87, 7.84, pale);
      }
      lights(a + 0.29, b - 0.17, 4.65, 7.79, 4, iron, 0.09);
      const entry = i === 0 && j === 1;
      if (i === 0 || i === 3 || lane) {
        B(a + 0.37, 0.13, 0.13, a + 0.52, 0.68, 3.96, charcoal);
        B(b - 0.37, 0.13, 0.13, b - 0.18, 0.68, 3.96, charcoal);
        for (const [z, h] of [
          [0.13, 0.29],
          [2.7, 2.81],
          [3.84, 4],
        ])
          B(a + 0.38, 0.12, z, b - 0.18, 0.68, h, charcoal);
        for (const u of [a + 0.46, b - 0.31]) B(u - 0.13, -0.044, 4.72, u + 0.13, 0.29, 7.71, terra);
      }
      if (!entry && (i === 0 || i === 3 || lane)) {
        quad(
          v(a + 0.42, 0.54, 3.93),
          v(b - 0.27, 0.54, 3.93),
          v(b - 0.27, -0.83, 3.36),
          v(a + 0.42, -0.83, 3.36),
          charcoal,
        );
        B(a + 0.42, -0.89, 3.16, b - 0.27, -0.78, 3.38, charcoal);
      }
      if (entry) {
        // Curved canopy with opaque fascia, enclosed soffit and two brass edges.
        const fascia = new M(0x382522, 0.32),
          gilt = new M(0xe7bd69, 0.36);
        door(x, 0.095, 0.174, 2.34, 2.94, bronze);
        for (const u of [x - 1.27, x + 1.27]) B(u - 0.068, -0.06, 0.13, u + 0.068, 0.57, 3.65, bronze);
        for (let t = 0; t < 16; t++) {
          const u = (t * Math.PI) / 16,
            q = (a, z) => v(x + 2.61 * Math.cos(a), 0.39 - 2.86 * Math.sin(a), z);
          const next = u + Math.PI / 16;
          quad(q(next, 3.37), q(u, 3.37), q(u, 4.24), q(next, 4.24), fascia);
          tri(v(x, 0.39, 3.37), q(u, 3.37), q(next, 3.37), bronze);
          tri(v(x, 0.39, 4.24), q(next, 4.24), q(u, 4.24), iron);
          rod(q(u, 3.38), q(next, 3.38), 0.04, brass, 6);
          rod(q(u, 4.23), q(u + Math.PI / 16, 4.23), 0.046, brass, 5);
        }
        inscription('8', x - 0.173, -2.52, 3.49, 0.39, 0.61, gilt);
      }
      for (let k = 0; k < 6; k++) {
        const z = 8.13 + k * 3.104;
        panel(a, b, 0, z, z + 0.75, brown);
        lights(a, b, z + 0.75, z + 3.104, 3, bronze);
        if (lane || (i === 3 && j === 2)) {
          rod(v(x, 0.04, z), v(x, 0.04, z + 0.194), 1.81, pale, 16);
          for (let l = 0; l < 16; l++) {
            const at = (u, h) =>
              v(x + 1.72 * Math.cos((Math.PI * u) / 16), 0.04 - 1.72 * Math.sin((Math.PI * u) / 16), z + h);
            rod(at(l, 1.13), at(l + 1, 1.13), 0.034, iron, 5);
            rod(at(l, 0.18), at(l, 1.13), 0.019, iron, 4);
          }
        }
      }
      B(a - 0.17, -0.19, 8.13, a + 0.41, 0.46, 26.84, brown);
      if (!lane) B(a + 0.41, -0.111, 8.13, a + 0.61, 0.17, 26.78, pale);
    }
    B(0, -0.31, 26.52, w, 0.41, 26.86, pale);
  });
  crown(p, 26.84, stone);
  const upper = rect(1216.36, 563.21, 1229.89, 582.64);
  perimeter(upper, (w) => curtain(0, w, 0, 26.81, 31.42, Math.round(w / 2), 1));
  crown(upper, 31.43, pale);
  B(1220, 569, 31.4, 1227, 574, 32.71, lead);
}
