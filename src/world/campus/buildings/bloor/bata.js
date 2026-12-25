// OID 138497. North face runs east to west. A folded glass entrance
// interrupts the sloping limestone surface below the projecting lid.
import {
  B,
  M,
  X,
  Y,
  Z,
  v,
  place,
  lead,
  quad,
  tri,
  mix,
  rod,
  group,
  panel,
  charcoal,
  zinc,
  ash,
  oak,
  lamp,
  cream,
  brass,
  glazing,
  emitter,
  inscription,
  door,
  curtain,
  pavement,
} from './detail.js';

const stone = [0xcab8a1, 0xd2c1ac, 0xcab9a7, 0xcfbda9, 0xc7b7a6].map((c) => new M(c, 0.0212));
const shadow = new M(0x64584c, 0.35);
const red = new M(0x9e392f, 0.0218);
const lid = (x, y) => 17.52 - 0.097 * x + 0.028 * y;
const left = (z) => 1.95 - 0.141 * z;
const front = (x, z) => v(x, 0.6 - 0.046 * z, z);
const apex = front(27.52, 9.02);
const outer = front(37.22, 0.156);
const inner = front(25.94, 0.156);

function limestone() {
  // Vertical joints follow the out-of-plumb edge. Split each course at the
  // two spring points and apex so no tile covers the entrance.
  const wall = (p, q, u, t, seed) => {
    const n = Math.ceil(Math.max(p.sub(q).len(), t.sub(u).len()) / 1.47);
    for (let i = 0; i < n; i++) {
      const a = mix(p, q, i / n),
        b = mix(p, q, (i + 1) / n),
        c = mix(t, u, (i + 1) / n),
        d = mix(t, u, i / n);
      quad(a, b, c, d, stone[(seed + i * 17) % 5]);
      const f = Y.scale(-0.012);
      quad(a.add(f), mix(a, b, 0.012).add(f), mix(d, c, 0.012).add(f), d.add(f), shadow);
    }
    rod(p, q, 0.012, shadow, 4);
  };
  const levels = [0.156, 1.218, 2.28, 3.01, 4.01, 5.01, 6.01, 7.01, 8.01, 9.02, 10.02, 11.02, 12.02, 13.02];
  for (let i = 1; i < levels.length; i++) {
    const lo = levels[i - 1],
      hi = levels[i];
    const l = (z) => front(hi <= 3.01 ? 21.2 : left(z), z);
    const r = (z) => front(hi <= 3.01 ? 41.68 : 45.14, z);
    const split = (p, z) => mix(p, apex, (z - 0.156) / (9.02 - 0.156));
    if (hi <= 9.02) {
      wall(l(lo), split(inner, lo), split(inner, hi), l(hi), i);
      wall(split(outer, lo), r(lo), r(hi), split(outer, hi), i + 1);
    } else wall(l(lo), r(lo), r(hi), l(hi), i);
  }
  for (let i = 0; i < 4; i++) {
    const at = (s, j) => {
      const x = s ? 45.14 : left(13.02 + j * 1.1);
      return front(x, 13.02 + ((lid(x, 0) - 13.02) * j) / 4);
    };
    wall(at(0, i), at(1, i), at(1, i + 1), at(0, i + 1), i);
  }
  // The free edge flares toward St George. Shop glass returns under it.
  for (let i = 3; i < levels.length; i++) {
    const side = (z, d) => v(left(z), d ? 16.46 : front(0, z).y, z);
    const z = levels[i],
      h = levels[i + 1] || 17.57;
    wall(side(z, 1), side(z, 0), side(h, 0), side(h, 1), i);
  }
  // Close the wedge between the glass display and the overhanging stone.
  B(1.4, 0.455, 2.945, 21.2, 2.01, 3.016, shadow);
  B(41.68, 0.455, 2.945, 45.14, 2.01, 3.016, shadow);
  B(1.42, 0.46, 2.945, 1.94, 16.46, 3.014, shadow);
  for (const x of [6.34, 13.87, 19.52]) {
    B(x - 0.57, 0.55, 2.9, x + 0.57, 0.69, 2.946, lamp);
    emitter(v(x, 0.4, 2.81), 4, 6, 0xffdb9c, 2);
  }
  curtain(1.66, 21.22, 0.936, 0.052, 3.012, 10, 1, [], 2.55);
  place(v(1.66, 16.46), Y.scale(-1), () => curtain(0, 15.53, 0, 0.052, 3.02, 8, 1, [], 2.43));
  curtain(41.66, 45.14, 0.9, 0.052, 3.01, 2, 1, [0], 2.07);
  for (let j = 0; j < 7; j++) {
    const x = 2.5 + j * 2.66;
    B(x, 2.4, 0.35, x + 2.24, 2.51, 2.89, red);
    B(x + 0.19, 1.86, 0.36, x + 1.86, 2.41, 0.64, cream);
    // Lasts on stands behind the street-level display windows.
    for (let i = 0; i < 2; i++) {
      const p = v(x + 0.57 + i * 0.79, 1.996, 0.96 + 0.29 * i);
      rod(p, v(p.x, p.y, 0.64), 0.019, brass, 6);
      rod(p.sub(X.scale(0.19)), p.add(X.scale(0.19)), 0.072, i ? oak : cream, 9, 0.047);
      B(p.x - 0.17, p.y - 0.059, p.z, p.x - 0.05, p.y + 0.059, p.z + 0.13, i ? oak : cream);
    }
  }
}

function prism() {
  const corner = v(28.39, -1.09, 0.156);
  for (const [a, b, n] of [
    [inner, corner, 1],
    [corner, outer, 6],
  ]) {
    tri(a, b, apex, glazing());
    for (let i = 0; i <= n; i++) {
      const from = mix(a, b, i / n),
        to = mix(apex, b, i / n);
      if (i < n) rod(from, to, i ? 0.033 : 0.095, zinc, 6);
    }
    for (let i = 1; i < 5; i++) rod(mix(a, apex, i / 5), mix(b, apex, i / 5), 0.028, charcoal, 5);
    rod(a, b, 0.064, zinc, 6);
  }
  for (const p of [inner, outer, corner]) rod(p, apex, 0.099, charcoal, 6);
  for (const p of [inner, outer]) {
    const recess = Y.scale(4.92);
    quad(p, p.add(recess), apex.add(recess), apex, shadow);
  }
  panel(25.7, 37.6, 5.41, 0.1, 9.2, oak);
  door(27.69, 1.07, 0.165, 2.13, 2.58);
  for (let i = 0; i < 8; i++) B(29 + i * 0.55, 1.31, 0.158, 29.56 + i * 0.55, 4.78, 2.17 - i * 0.23, ash);
  B(25.29, 0.5, 2.76, 30.52, 4.5, 2.941, charcoal);
  B(26.27, 0.89, 2.717, 29.34, 1.03, 2.77, lamp);
  emitter(v(27.32, 0.42, 2.6), 4, 7, 0xffce84, 2);
}

function canopy() {
  const corners = [
    [-1.32, -2.47],
    [45.98, -2.47],
    [45.98, 16.97],
    [-1.32, 16.97],
  ];
  const top = corners.map(([x, y]) => v(x, y, lid(x, y) + 0.36));
  const under = top.map((p) => p.sub(Z.scale(0.42)));
  quad(...top, zinc);
  quad(...under.slice().reverse(), charcoal);
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    quad(under[i], under[j], top[j], top[i], charcoal);
    rod(top[i], top[j], 0.037, zinc, 5);
  }
  for (let i = 0; i < 46; i++) {
    const p = v(i, -2.37, lid(i, -2.37) - 0.081);
    rod(p, p.add(v(0, 3.1, 0.087)), 0.022, i % 4 ? shadow : lamp, 5);
  }
  for (let i = 0; i < 3; i++) {
    const x = 11 + i * 6;
    for (let j = 0; j < 14; j++) {
      const arc = (a, d) =>
        v(x + 1.55 * Math.cos((a * Math.PI) / 14), d, 17.79 - 0.097 * x + 0.89 * Math.sin((a * Math.PI) / 14));
      quad(arc(j, 6), arc(j, 11), arc(j + 1, 11), arc(j + 1, 6), new M(0x618f8d, 0.42));
      for (const d of [6, 8.5, 11]) rod(arc(j, d), arc(j + 1, d), 0.039, charcoal, 5);
    }
  }
}

export function bataMuseum() {
  group('Bata Shoe Museum · 巴塔鞋博物馆 / sloping lid and triangular entrance');
  place(v(450.38, 615.44), v(-45.21, 0.13).unit(), () => {
    limestone();
    prism();
    canopy();
    quad(v(45.14, 16.46, 0.05), v(1.66, 16.46, 0.05), v(1.66, 16.46, 3.01), v(45.14, 16.46, 3.01), stone[0]);
    quad(
      v(45.14, 16.46, 3.01),
      v(left(3.01), 16.46, 3.01),
      v(left(17.57), 16.46, 17.57),
      v(45.14, 16.46, 13.57),
      stone[0],
    );
    tri(v(left(17.57), 0, 17.57), v(left(17.57), 16.46, 17.57), v(left(17.57), 16.46, 18.06), stone[2]);
    tri(v(left(17.57), 16.46, 18.06), v(left(17.57), 16.46, 17.57), v(45.14, 16.46, 13.57), stone[0]);
    quad(v(45.14, 0.46, 0.05), v(45.14, 16.46, 0.05), v(45.14, 16.46, 13.7), v(45.14, -0.03, 13.33), stone[2]);
    // Loading entry, masonry joints and relief grilles on the lane.
    for (let i = 0; i < 24; i++) {
      const x = 1.82 + i * 1.85;
      B(x, 16.45, 0.126, x + 0.039, 16.49, lid(x, 16.46) - 0.059, ash);
      if (i % 6 === 1)
        for (let j = 0; j < 13; j++) B(x + 0.23, 16.44, 4 + j * 0.11, x + 1.57, 16.56, 4.06 + j * 0.11, charcoal);
    }
    B(29.3, 16.45, 0.11, 33.8, 16.58, 3.99, lead);
    for (let j = 1; j < 22; j++) B(29.5, 16.57, 0.16 * j, 33.6, 16.62, 0.16 * j + 0.02, zinc);
    pavement(0.18, -4.71, 45.6, 0.99, 0.167);
    B(18.56, -0.23, 4.45, 24.95, 0.52, 12.53, cream);
    const colors = [0x245c87, 0xb33540, 0xd7a945, 0x418680];
    for (const [j, word] of ['BATA', 'SHOE', 'MUSE', 'UM'].entries()) {
      for (const [i, letter] of [...word].entries()) {
        const x = 18.83 + i * 1.48,
          z = 10.46 - j * 1.91;
        B(x, -0.27, z, x + 1.43, -0.229, z + 1.85, new M(colors[(i + 3 * j) % 4], 0.28));
        inscription(letter, x + 0.05, -0.291, z + 0.11, 1.32, 1.62, cream);
      }
    }
    place(v(0.2, 12.31, 5.22), Y.scale(-1), () => {
      B(0, -0.165, 0, 8, 1.32, 7.68, charcoal);
      inscription('BATA', 0.46, -0.2, 4.58, 7, 2.13, cream);
      inscription('SHOE MUSEUM', 0.52, -0.2, 2.38, 7, 0.84, cream);
    });
  });
}
