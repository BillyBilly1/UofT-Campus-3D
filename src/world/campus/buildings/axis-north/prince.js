// Toronto 3D Massing 360562 and 360531–605, street clip 53 at 1316,
// 1364, 1385–1415. The soffit is open all the way to the west court.
import {
  concrete,
  B,
  M,
  X,
  Y,
  Z,
  v,
  quad,
  tri,
  span,
  place,
  rod,
  group,
  panel,
  terrace,
  plant,
  plate,
  grille,
  glazing,
  room,
  rect,
  perimeter,
  arch,
  oriel,
  rail,
  pane,
  ash,
  iron,
  ink,
  clay,
  claret,
  bronze,
  oak,
  brass,
  zinc,
  pewter,
  lead,
  stone,
  sand,
  linen,
  chalk,
  cream,
  lamp,
  emitter,
  pair,
  label,
  flowers,
  canopy,
} from './fabric.js';
import { princeSouth, princeNorth } from './plan.js';
const rose = new M(0xa86552, 0.0215),
  buff = new M(0xd0bfa8, 0.0212),
  archStone = new M(0xb7a591, 0.0212);
const pi = Math.PI,
  r = 5.48,
  length = 22.24,
  spring = 4.34,
  cap = 11.47;
function sconce(x, y, z) {
  B(x - 0.107, y - 0.06, z - 0.45, x + 0.107, y + 0.073, z + 0.24, ink);
  rod(v(x, y, z - 0.26), v(x, y - 0.47, z - 0.22), 0.048, ink);
  rod(v(x, y - 0.47, z - 0.23), v(x, y - 0.47, z - 0.101), 0.1, iron, 10, 0.222);
  rod(v(x, y - 0.47, z - 0.104), v(x, y - 0.47, z + 0.146), 0.216, lamp, 12, 0.265);
  rod(v(x, y - 0.47, z + 0.146), v(x, y - 0.47, z + 0.27), 0.268, lamp, 12, 0.11);
  for (let i = 0; i < 6; i++) {
    const a = (i * pi) / 3;
    rod(
      v(x, y - 0.47, z - 0.19),
      v(x + 0.264 * Math.cos(a), y - 0.47 + 0.264 * Math.sin(a), z + 0.159),
      0.013,
      bronze,
      5,
    );
  }
  rod(v(x, y - 0.47, z + 0.267), v(x, y - 0.47, z + 0.319), 0.094, iron, 9);
}
function archFace() {
  arch(0, -0.126, spring, r, 0.422, 0.24, buff, 33);
  arch(0, -0.063, spring, r + 0.422, 0.119, 0.206, archStone, 33);
  arch(0, -0.028, spring, r + 0.541, 0.109, 0.263, cream, 33);
  const p = (i) =>
    v((r + 0.65) * Math.cos((i * pi) / 33), -0.056, spring + (r + 0.65) * Math.sin((i * pi) / 33));
  for (let j = 0; j < 33; j++) {
    const a = p(j),
      b = p(j + 1);
    quad(b, a, v(a.x, -0.056, cap), v(b.x, -0.056, cap), chalk);
    for (let z = Math.ceil((Math.max(a.z, b.z) - spring) / 0.59) * 0.59 + spring; z < cap; z += 0.59)
      panel(b.x, a.x, -0.061, z, z + 0.012, stone);
  }
  for (const s of pair) {
    const x = s * (r + 0.66);
    B(x - 0.658, -0.091, 0.14, x + 0.658, 0.48, spring, chalk);
    for (let i = 0; i < 7; i++) {
      const z = 0.225 + 0.556 * i;
      B(x - 0.66, -0.145, z, x + 0.66, 0.12, z + 0.532, i === 4 ? linen : buff);
    }
    B(x - 0.71, -0.22, 0.12, x + 0.71, 0.49, 0.42, ash);
    for (const z of [3.99, 4.12, 4.23]) B(x - 0.753, -0.234, z, x + 0.753, 0.36, z + 0.095, archStone);
    B(x - 0.64, -0.071, spring, x + 0.648, 0.047, cap, chalk);
    sconce(x, -0.18, 3.19);
    label('38', x, -0.168, 1.58, 0.87, 0.476, ink);
    const q = s * 5.17;
    for (const [radius, y, m] of [
      [0.791, 0.16, stone],
      [0.718, 0.2, buff],
      [0.557, 0.238, archStone],
      [0.473, 0.29, chalk],
      [0.238, 0.331, buff],
    ])
      rod(v(q, -0.115, 9.742), v(q, -y, 9.742), radius, m, 20);
  }
  for (const [z, w, m] of [
    [11.02, 0.21, stone],
    [11.18, 0.28, archStone],
    [11.29, 0.324, cream],
  ])
    B(-6.94, -w, z, 6.94, 0.156, z + 0.132, m);
  B(-0.519, -0.49, 9.716, 0.515, 0.024, 10.596, cream);
}
function vault() {
  archFace();
  place(v(0, length), X.scale(-1), archFace);
  const p = (i, d, y) => v(d * Math.cos((i * pi) / 26), y, spring + d * Math.sin((i * pi) / 26));
  // The crossing ribs stand proud of the panels in both directions.
  for (let i = 0; i < 26; i++) {
    quad(
      p(i, r, -0.138),
      p(i + 1, r, -0.138),
      p(i + 1, r, length + 0.138),
      p(i, r, length + 0.138),
      i % 2 ? linen : buff,
    );
    for (let j = 0; j <= 12; j++) {
      const y = (length * j) / 12;
      quad(
        p(i, r - 0.128, y - 0.062),
        p(i + 1, r - 0.128, y - 0.062),
        p(i + 1, r - 0.128, y + 0.062),
        p(i, r - 0.128, y + 0.062),
        chalk,
      );
      for (const s of pair)
        quad(
          p(i, r - 0.128, y + 0.062 * s),
          p(i + 1, r - 0.128, y + 0.062 * s),
          p(i + 1, r, y + 0.062 * s),
          p(i, r, y + 0.062 * s),
          archStone,
        );
    }
    if (i % 2 === 0)
      B(
        p(i, r - 0.112, 0).x - 0.047,
        -0.018,
        p(i, r - 0.112, 0).z - 0.047,
        p(i, r - 0.112, 0).x + 0.047,
        length + 0.018,
        p(i, r - 0.112, 0).z + 0.047,
        cream,
      );
  }
  for (const s of pair) {
    place(v(r * s, s > 0 ? length : 0), Y.scale(-s), () => {
      panel(0, length, 0.853, 0.144, spring, archStone);
      for (let j = 0; j < 4; j++) {
        const a = (j * length) / 4,
          b = ((j + 1) * length) / 4;
        room(a + 0.35, b - 0.35, 3.44, '', 'desk', linen, null, 3, 1, chalk, 0.51);
        B(a + 0.36, 0.04, 3.44, b - 0.36, 0.93, spring, cream);
      }
      for (let i = 0; i <= 4; i++) {
        const x = (i * length) / 4;
        for (let j = 0; j < 7; j++)
          B(x - 0.42, -0.09, 0.19 + j * 0.555, x + 0.42, 0.96, 0.728 + j * 0.555, j === 4 ? linen : buff);
        B(x - 0.48, -0.126, 0.143, x + 0.48, 0.95, 0.578, ash);
        B(x - 0.54, -0.156, 3.86, x + 0.54, 0.94, 4.27, chalk);
        if (i && i < 4) sconce(x, -0.099, 3.152);
      }
      B(0, -0.17, 4.06, length, 0.032, 4.41, linen);
      for (let j = 0; j < 16; j++) {
        const x = 0.74 + 1.36 * j;
        tri(v(x - 0.35, -0.187, 4.34), v(x, -0.19, 3.927), v(x + 0.351, -0.187, 4.34), ink);
        rod(v(x, -0.57, 0.166), v(x, -0.57, 1.029), 0.109, ink, 9, 0.077);
        rod(v(x, -0.57, 1.012), v(x, -0.57, 1.118), 0.101, iron, 9, 0.044);
      }
    });
  }
  for (const y of [3.43, 10.97, 18.57]) {
    rod(v(0, y, 7.419), v(0, y, 9.76), 0.052, ink);
    for (let j = 0; j < 3; j++) {
      const a = (pi * j * 2) / 3;
      rod(v(0, y, 7.74), v(0.944 * Math.cos(a), y + 0.944 * Math.sin(a), 6.861), 0.036, iron, 6);
    }
    for (const [z, lo, hi, d, m] of [
      [6.321, 0.177, 0.61, 0.144, lamp],
      [6.465, 0.61, 0.852, 0.202, lamp],
      [6.667, 0.852, 0.942, 0.145, lamp],
      [6.812, 0.985, 0.985, 0.109, ink],
      [6.249, 0.096, 0.192, 0.076, ink],
    ])
      rod(v(0, y, z), v(0, y, z + d), lo, m, 24, hi);
    emitter(v(0, y, 6.029), 11, 142, 0xffdb99, 2);
  }
  B(-5.79, -0.36, 0.113, 5.79, length + 4, 0.211, ash);
  const pavers = [0xb3aca4, 0xb7b0ab, 0xbdb6ae, 0xb6aea7].map((c) => new M(c, 0.0214));
  for (let row = 0; row < 44; row++) {
    const y = row * 0.59;
    for (let i = 0; i < 9; i++) {
      const x = -3.615 + i * 0.804;
      quad(
        v(x, y, 0.217),
        v(x + 0.794, y, 0.217),
        v(x + 0.794, y + 0.58, 0.217),
        v(x, y + 0.58, 0.217),
        pavers[(i * 5 + row * 3 + i * row) % 4],
      );
    }
  }
  for (const s of pair)
    for (let i = 0; i < 24; i++) {
      const x = s * 4.12;
      B(x - 0.49, i * 1.07, 0.211, x + 0.49, (i + 1) * 1.07 - 0.012, 0.226, buff);
    }
}
function dome(x, z) {
  const point = (a, j) =>
    v(
      x + 2.22 * Math.cos((pi * a) / 16) * Math.cos((pi * j) / 12),
      -1.77 * Math.sin((pi * a) / 16) * Math.cos((pi * j) / 12),
      z + 1.31 * Math.sin((pi * j) / 12),
    );
  for (let i = 0; i < 16; i++) {
    for (let j = 0; j < 6; j++) {
      quad(point(i, j), point(i + 1, j), point(i + 1, j + 1), point(i, j + 1), glazing(-8));
      rod(point(i, j), point(i, j + 1), 0.03, ink, 5);
      if (!j || j === 3) rod(point(i, j), point(i + 1, j), 0.042, iron, 7);
    }
    rod(point(i, 0), point(i, 0).sub(Z.scale(0.31)), 0.028, ink, 6);
    rod(point(i, 0).sub(Z.scale(0.31)), point(i + 1, 0).sub(Z.scale(0.31)), 0.03, ink, 6);
  }
}
function lintel(w, h, n) {
  for (let j = 0; j < n; j++) {
    const a = (w * j) / n,
      b = (w * (j + 1)) / n;
    B(a, -0.07, 4, b, 0.17, 4.31, linen);
    pane(a + 0.44, b - 0.44, 4.31, h - 0.78, 3, ink);
    for (const x of [a, b - 0.44]) B(x, -0.066, 4.31, x + 0.439, 0.266, h - 0.78, chalk);
    B(a, -0.136, h - 0.78, b, 0.23, h - 0.28, buff);
    B(a, -0.232, h - 0.28, b, 0.17, h, linen);
    for (const z of [1.067, 2.71, 4.49, 5.39, 6.16])
      B(a - 0.041, -0.135, z, a + 0.44, 0.135, z + 0.153, archStone);
  }
}
function shops(w, tenants) {
  let start = 0;
  for (const [name, kind, p, n = 4, entry = 1] of tenants) {
    const end = p * w;
    room(start, end, 4, name, kind, buff, null, n, entry, ink, 0, 0.31, 0, name ? 6.54 : 3.84);
    if (name) {
      const pitch = (end - start) / Math.round((end - start) / 0.74);
      for (let q = start; q < end - 0.11; q += pitch) {
        for (let k = 0; k < 4; k++) {
          const y = -0.531 * k;
          quad(
            v(q, y, 0.209),
            v(q, y - 0.519, 0.209),
            v(q + pitch - 0.011, y - 0.519, 0.209),
            v(q + pitch - 0.011, y, 0.209),
            k === 0 ? ash : (Math.round((q - start) / pitch) + k) % 2 ? archStone : buff,
          );
        }
      }
      const a = start + 0.226,
        b = end - 0.226;
      panel(a, b, 6.49, 0.217, 3.75, buff);
      for (let x = a + 0.252; x < b - 0.23; x += 0.591) B(x, 6.322, 0.218, x + 0.049, 6.51, 3.762, bronze);
      const counter = name === 'SHAN' || name === 'KNAR';
      B(a + 0.187, 3.87, 0.199, b - 1.68, 4.62, 1.01, counter ? linen : oak);
      B(a + 0.151, 3.83, 1.011, b - 1.642, 4.66, 1.082, counter ? bronze : stone);
      if (counter) label(name, (a + b) * 0.5, 6.285, 2.11, b - a - 1, 0.384, ink);
      for (let d of [2.13, 4.83]) {
        B(a, d, 3.714, b, d + 0.092, 3.796, ink);
        for (let x = a + 0.868; x < b; x += 1.51) {
          rod(v(x, d + 0.045, 3.571), v(x, d + 0.045, 3.74), 0.066, iron, 7);
          rod(v(x, d + 0.045, 3.565), v(x, d + 0.045, 3.577), 0.053, lamp, 7);
        }
      }
      for (let x of [start + 0.07, end - 0.069])
        for (let k = 0; k < 6; k++)
          B(x - 0.114, -0.147, 0.21 + k * 0.563, x + 0.115, 0.077, 0.762 + k * 0.563, k ? buff : ash);
    }
    if (name === 'GOLDEN TRIM' || name === 'CORCORAN')
      dome(start + ((entry + 0.5) * (end - start)) / n, 4.211);
    else canopy(start + 0.42, end - 0.42, 0, 3.92, 1.31, ink);
    if (end - start > 4.3) {
      sconce(start + 0.09, -0.143, 3.08);
      sconce(end - 0.099, -0.143, 3.08);
    }
    start = end;
  }
  lintel(w, 7.63, Math.max(1, Math.round(w / 4.11)));
}
function stack(w, z, h, n, k, mode, m = rose) {
  const dy = (h - z) / n,
    dx = w / k;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < k; j++) {
      const l = dx * j,
        b = l + dx,
        x = (l + b) / 2,
        lo = z + i * dy,
        hi = lo + dy;
      const balcony = (mode === 'court' && (j % 4 === 1 || j % 4 === 2)) || (mode === 'north' && j % 4 === 2);
      const bay = mode === 'front' && ((j + 2) % 4 === 0 || (j === 0 && k === 3));
      const margin = dx * (bay ? 0.052 : balcony ? 0.09 : 0.149);
      panel(l, l + margin, 0, lo, hi, m);
      panel(b - margin, b, 0, lo, hi, m);
      if (bay) oriel(x, 0, lo, hi, dx * 0.449, 0.61, linen);
      else {
        const sill = lo + (balcony ? 0.206 : 0.58),
          head = hi - 0.459;
        panel(l + margin, b - margin, 0, lo, sill, m);
        panel(l + margin, b - margin, 0, head, hi, m);
        pane(l + margin, b - margin, sill, head, dx > 3.7 ? 3 : 2, pewter, 0, i + j, 1.3, 0.68);
        B(l + margin - 0.087, -0.117, sill - 0.091, b - margin + 0.087, 0.16, sill, linen);
        B(l + margin - 0.049, -0.048, head, b - margin + 0.049, 0.086, head + 0.097, cream);
        if (balcony) {
          B(l + 0.094, -1.24, lo, b - 0.094, 0.133, lo + 0.192, stone);
          rail(l + 0.16, b - 0.16, -1.171, lo + 0.193, 1.022, pewter, true);
          for (let t of [l + 0.16, b - 0.16])
            B(t - 0.02, -1.176, lo + 0.191, t + 0.021, 0.014, lo + 1.215, glazing(-8));
        } else if (mode === 'front' && j % 3 === 1) {
          B(l + margin, -0.131, sill + 0.67, b - margin, 0.062, sill + 0.712, iron);
          const p = (t) =>
            v(x + 0.316 * Math.cos((pi * t) / 6), -0.145, sill + 0.337 + 0.316 * Math.sin((pi * t) / 6));
          for (let j = 0; j < 12; j++) rod(p(j), p(j + 1), 0.017, iron, 4);
        }
      }
      if (mode === 'front' || mode === 'north')
        B(l - 0.05, -0.037, lo + 0.67, l + 0.096, 0.034, lo + 0.82, buff);
    }
}
export function prince() {
  group('亚瑟王子公寓 · Prince Arthur carriage vault');
  place(v(922.28, 822.3), Y, vault);
  group('亚瑟王子公寓 · Prince Arthur Avenue rotunda and retail');
  // Tower has its own plan. Link spans the carriage opening above the shoulders.
  const tower = [
    [887.57, 781.31],
    [910.32, 780.26],
    [921.07, 780.49],
    [923.51, 783.07],
    [923.5, 802.04],
    [922.31, 804.43],
    [887.57, 803.76],
  ];
  perimeter(tower, (w, i) => {
    if (i === 3)
      shops(w, [
        ['KNAR', 'jewel', 0.38, 3, 1],
        ['SHAN', 'fashion', 1, 5, 3],
      ]);
    else if (i === 1 || i === 0) shops(w, [['', 'jewel', 1, Math.ceil(w / 2.4), 1]]);
    else if (i === 5) shops(w, [['', 'desk', 1, 11, 3]]);
    else {
      room(0, w, 4, '', 'fashion', buff, null, Math.max(1, Math.ceil(w / 2.33)), 0);
      lintel(w, 7.63, Math.max(1, Math.round(w / 3.7)));
    }
    stack(
      w,
      7.63,
      72.1,
      20,
      Math.max(1, Math.round(w / 3.44)),
      i === 6 ? 'court' : i === 3 || i === 0 ? 'front' : 'south',
    );
  });
  terrace(tower, 72.1, linen);
  const attic = rect(888.41, 782.16, 920.8, 803.17);
  perimeter(attic, (w) => stack(w, 72.1, 76.61, 1, Math.round(w / 3.35), 'north', clay));
  terrace(attic, 76.61, buff);
  plant(895.34, 786.19, 76.61, 12.19, 16.53, 3.81);
  const p = (j) =>
    v(915.52 + 4.682 * Math.cos((pi * j) / 14), 793.71 + 4.682 * Math.sin((pi * j) / 14), 82.12);
  rod(v(915.52, 793.71, 76.61), v(915.52, 793.71, 82.09), 4.664, clay, 28);
  for (let j = 0; j < 28; j++) {
    rod(p(j), p(j + 1), 0.144, buff, 6);
    rod(p(j).add(Z.scale(1.72)), p(j + 1).add(Z.scale(1.72)), 0.142, linen, 6);
    rod(p(j), p(j).add(Z.scale(1.72)), 0.115, cream, 7);
    rod(p(j).add(Z.scale(1.72)), v(915.52, 793.71, 85.64), 0.073, zinc, 6);
  }
  group('亚瑟王子公寓 · Prince Arthur courtyard and Lowther terraces');
  span([922.31, 804.43], [922.31, 815.55], (w) => shops(w, [['GOLDEN TRIM', 'desk', 1, 5, 3]]));
  span([922.27, 829.05], [922.27, 837.76], (w) => shops(w, [['CORCORAN', 'desk', 1, 4, 1]]));
  span([921.32, 837.76], [921.32, 847.8], (w) => shops(w, [['', 'fashion', 1, 4, 1]]));
  span([920.47, 847.8], [920.47, 881.04], (w) =>
    shops(w, [
      ['', 'desk', 0.44, 6, 2],
      ['', 'fashion', 1, 7, 4],
    ]),
  );
  const low = [
    [900.21, 804.3],
    [922.31, 804.43],
    [922.27, 837.76],
    [921.32, 837.76],
    [921.32, 847.8],
    [920.47, 847.8],
    [920.47, 859],
    [898.38, 859],
    [899.3, 839.52],
    [900.04, 829.06],
    [900.04, 815.54],
  ];
  const step = [
    [898.38, 859],
    [920.47, 859],
    [920.47, 881.04],
    [919.58, 885.86],
    [894.21, 885.04],
    [894.3, 872.19],
  ];
  perimeter(step, (w, i) => {
    if (i === 0) return;
    if (i > 1) shops(w, [['', 'desk', 1, Math.max(2, Math.round(w / 2.19)), 1]]);
    stack(w, 7.63, 23.83, 5, Math.max(1, Math.round(w / 3.67)), i === 1 ? 'front' : 'court');
  });
  terrace(step, 23.83, linen);
  for (let y of [866.54, 872.28, 878.03]) {
    B(910.42, y, 23.83, 917.023, y + 0.48, 24.073, concrete);
    for (let j = 0; j < 5; j++)
      B(911.64 + j * 1.09, y + 0.073, 24.073, 911.772 + j * 1.09, y + 0.434, 24.25, lead);
  }
  plant(903, 863.21, 23.83, 7.61, 4.08, 1.04);
  perimeter(low, (w, i) => {
    if (i === 0) return;
    if (i === 1 || i === low.length - 2) {
      if (i === 1) {
        for (const [a, b] of [
          [0, 11.06],
          [24.74, w],
        ]) {
          const n = Math.round((b - a) / 3.67),
            pitch = (b - a) / n;
          for (let j = 0; j < n; j++) {
            const l = a + j * pitch,
              u = l + pitch;
            panel(l, l + 0.48, 0, 7.63, cap, rose);
            panel(u - 0.48, u, 0, 7.63, cap, rose);
            panel(l + 0.48, u - 0.48, 0, 7.63, 8.21, rose);
            panel(l + 0.48, u - 0.48, 0, 10.74, cap, rose);
            pane(l + 0.48, u - 0.48, 8.21, 10.74, 3, pewter);
            B(l + 0.39, -0.09, 8.106, u - 0.39, 0.153, 8.21, cream);
          }
        }
      }
      if (i === low.length - 2) {
        stack(w, cap, 31.83, 6, 3, 'court');
        return;
      }
      stack(w, cap, 31.83, 6, 9, 'front');
      return;
    }
    if (i === 6) {
      stack(w, 23.83, 31.83, 2, 6, 'north');
      return;
    }
    if (i < 6 || i > low.length - 4) {
      if (w < 2.15) {
        panel(0, w, 0, 0.1, 31.83, rose);
        return;
      }
      if (i >= low.length - 3) {
        shops(w, [['', 'desk', 1, 4, 1]]);
      }
    } else shops(w, [['', 'desk', 1, Math.max(1, Math.round(w / 2.16)), 1]]);
    const h = 31.83;
    stack(w, 7.63, h, 7, Math.max(1, Math.round(w / 3.58)), i < 6 ? 'front' : 'court');
  });
  terrace(low, 31.83, buff);
  plant(906.62, 812.21, 31.83, 5.94, 16.84, 1.05);
  for (const z of [0.198]) {
    B(882.5, 804.31, 0.08, 900.12, 844.78, z, stone);
    for (let i = 0; i < 18; i++) B(883 + i * 0.914, 804.32, z, 883.012 + i * 0.914, 844.74, z + 0.006, ash);
    for (let j = 0; j < 37; j++)
      B(882.52, 804.68 + j * 1.064, z, 900.04, 804.694 + j * 1.064, z + 0.008, ash);
    for (let y of [811.72, 833.01]) for (let i = 0; i < 4; i++) flowers(885.45 + i * 2.29, y, 1.16);
  }
  for (const y of [810.62, 834.7]) flowers(924.21, y, 0.96);
}
