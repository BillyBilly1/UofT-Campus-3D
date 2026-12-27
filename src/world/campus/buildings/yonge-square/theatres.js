// Each proscenium projects into the street at the end of a deep auditorium.
// Doors are closed. The lintels, cash desk, lights, turned capitals and
// blade signs have separate physical silhouettes in grazing views.
import {
  ash,
  M,
  B,
  v,
  span,
  quad,
  rod,
  rodZ,
  emitter,
  tube,
  sashRow,
  crown,
  arch,
  panel,
  glazing,
  text,
  tiers,
  lintel,
  lead,
  cream,
  stone,
  iron,
  oak,
  brass,
  coal,
  amber,
  bronze,
  ivory,
  lamp,
} from './parts.js';
const wine = new M(0x5b1624, 0.38),
  gold = new M(0xeac77a, 1.38),
  ebony = new M(0x242126, 0.49),
  mahogany = new M(0x613420, 0.0218),
  terra = new M(0xb68966, 0.0216);
function metalwork(x, y, z, r, n, m) {
  const p = (i) => {
    let a = (2 * Math.PI * i) / n,
      t = i % 2 ? 0.64 * r : r;
    return v(x + t * Math.cos(a), y, z + t * Math.sin(a));
  };
  for (let i = 0; i < n; i++) tube(p(i), p(i + 1), 0.011, m);
  rod(v(x, y, z), v(x, y - 0.034, z), r * 0.32, m, 6);
}
function poster(x, y, z, w, h, bg) {
  B(x - w * 0.5, y, z, x + w * 0.5, y + 0.08, z + h, brass);
  panel(x - w * 0.47, x + w * 0.47, y - 0.012, z + 0.04, z + h - 0.04, bg);
  metalwork(x, y - 0.038, z + h * 0.72, w * 0.25, 16, gold);
  for (let i = 0; i < 5; i++)
    panel(
      x - w * (0.35 - i * 0.025),
      x + w * (0.35 - i * 0.025),
      y - 0.024,
      z + h * (0.17 + i * 0.052),
      z + h * (0.18 + i * 0.052),
      lamp,
    );
}
function leaves(a, b, y, n) {
  for (let k = 0; k < n; k++) {
    const l = a + ((b - a) * k) / n,
      r = a + ((b - a) * (k + 1)) / n,
      x = (l + r) / 2;
    B(l, y + 0.15, 0.19, r, y + 0.38, 2.56, mahogany);
    for (let u of [l + 0.047, r - 0.047]) B(u - 0.036, y - 0.04, 0.21, u + 0.036, y + 0.23, 2.55, oak);
    for (let u of [0.24, 0.91, 2.44]) B(l, y - 0.036, u, r, y + 0.21, u + 0.074, oak);
    panel(l + 0.08, r - 0.08, y + 0.007, 0.999, 2.44, glazing());
    panel(l + 0.11, r - 0.11, y + 0.031, 1.08, 2.34, ebony);
    for (let t of [0.33, 0.8]) B(l + 0.11, y + 0.043, t, r - 0.11, y + 0.17, t + 0.036, brass);
    B(l + 0.16, y + 0.073, 0.41, r - 0.16, y + 0.15, 0.74, oak);
    rodZ(k % 2 ? l + 0.136 : r - 0.136, y - 0.092, 0.89, 1.46, 0.019, brass, 6);
    B(l, y, 2.57, r, y + 0.21, 3.44, mahogany);
    for (let j = 0; j < 5; j++) {
      let u = x + (j - 2) * (r - l) * 0.149;
      tube(v(x, y - 0.04, 2.67), v(u, y - 0.04, 3.26), 0.012, brass);
    }
  }
}
export function mirvish(w, h) {
  const x = w / 2;
  B(0, 1.28, 0.17, w, 4, 3.8, mahogany);
  leaves(x - 1.69, x + 1.69, 0.73, 4);
  for (let s of [-1, 1]) {
    let q = x + 2.16 * s;
    B(q - 0.46, 0.51, 0.19, q + 0.46, 1.37, 3.75, mahogany);
    poster(q, 0.402, 0.72, 0.72, 1.73, wine);
    q = x + 3.047 * s;
    B(q - 0.45, -0.017, 0.164, q + 0.45, 1.38, 3.76, oak);
    poster(q, -0.087, 0.81, 0.69, 1.72, coal);
    for (let z of [0.21, 0.46, 2.68, 2.89]) B(q - 0.47, -0.079, z, q + 0.47, 0.17, z + 0.054, brass);
  }
  B(0, 0.01, 3.28, w, 1.46, 4.28, ebony);
  text('263 YONGE ST', x, -0.046, 3.54, 3.82, 0.19, gold);
  for (let j = 0; j < 5; j++) {
    const p = (t) => v(0.72 + j * 1.12 + t * 1.12, -0.07, 4.12 - 0.23 * Math.sin(t * Math.PI));
    for (let k = 0; k < 9; k++) tube(p(k / 9), p((k + 1) / 9), 0.022, brass);
    metalwork(0.72 + j * 1.12, -0.096, 4.13, 0.104, 12, brass);
  }
  const z = (t) => 3.85 + 0.68 * (1 - (2 * t - 1) ** 2),
    P = (t, y, k) => v(w * t, y, z(t) + k);
  for (let i = 0; i < 32; i++) {
    let a = i / 32,
      b = (i + 1) / 32;
    for (let [u, k, m] of [
      [0, 0.14, ebony],
      [0.14, 0.85, wine],
      [0.85, 0.91, brass],
      [0.91, 1.08, ebony],
    ])
      quad(P(a, -2.05, u), P(b, -2.05, u), P(b, -2.05, k), P(a, -2.05, k), m);
    quad(P(a, -2.05, 1.08), P(b, -2.05, 1.08), P(b, 0.31, 1.08), P(a, 0.31, 1.08), ebony);
    quad(P(a, -2.05, 0), P(a, 0.31, 0), P(b, 0.31, 0), P(b, -2.05, 0), bronze);
    if (!i || i === 31) {
      let t = !i ? 0 : 1;
      quad(P(t, -2, 0), P(t, -2, 1.08), P(t, 0.27, 1.08), P(t, 0.27, 0), ebony);
    }
    let pt = P((a + b) * 0.5, -2.03, 0.03);
    rodZ(pt.x, pt.y, pt.z - 0.145, pt.z, 0.062, lamp, 6, 0.047);
    if (i % 2 === 0) metalwork(pt.x, -2.046, pt.z + 1.15, 0.124, 8, iron);
  }
  const words = 'CAA ED MIRVISH THEATRE';
  for (let j = 0; j < words.length; j++) {
    const a = 0.054 + (0.892 * (j + 0.5)) / words.length;
    text(words[j], w * a, -2.079, z(a) + 0.51, 0.249, 0.323, gold);
  }
  B(0, 0.01, 4.28, w, 0.42, h, terra);
  for (let i of [-1, 1]) {
    const u = x + 2.94 * i;
    for (let z of [5.67, 6.15, 10.41]) B(u - 0.49, -0.104, z, u + 0.49, 0.141, z + 0.121, cream);
    tube(v(u, -1.86, 5.01), v(u, -0.16, 8.18), 0.039, iron);
  }
  panel(0.99, w - 0.99, -0.031, 5.32, h - 0.39, iron);
  for (let z of [7.05, 10.21]) B(x - 0.14, -1.96, z, x + 0.14, 0.33, z + 0.17, ebony);
  for (let s of [-1, 1])
    span([x + s * 0.17, -1.19 - s * 0.76], [x + s * 0.17, -1.19 + s * 0.76], (u) => {
      B(0, 0, 5.68, u, 0.18, 13.6, wine);
      for (let i = 0; i < 7; i++) text('MIRVISH'[i], u * 0.5, -0.031, 12.69 - i, 0.68, 0.74, gold);
      for (let a of [0.041, u - 0.041])
        for (let i = 0; i < 52; i++)
          B(a - 0.016, -0.047, 5.81 + i * 0.149, a + 0.016, 0.01, 5.846 + i * 0.149, lamp);
    });
  for (const s of [-1, 1]) {
    const q = x + s * 2.656;
    for (let i = 0; i < 17; i++) {
      const y = -1.969 + i * 0.117;
      rodZ(q, y, 3.924, 4.087, 0.039, lamp, 6);
    }
    for (let k = 0; k < 6; k++) {
      const h = 4.991 + k * 0.176;
      const point = (j) =>
        v(x + s * (2.136 + 0.433 * Math.cos(j * 0.262)), -0.157, h + 0.113 * Math.sin(j * 0.262));
      for (let j = 0; j < 12; j++) tube(point(j), point(j + 1), 0.018, brass);
    }
    for (const y of [-1.88, -0.536]) rodZ(x + s * 0.195, y, 5.631, 13.71, 0.047, brass, 7);
    span(
      ...(s === 1
        ? [
            [x + 0.23, -1.953],
            [x + 0.23, -0.43],
          ]
        : [
            [x - 0.23, -0.43],
            [x - 0.23, -1.953],
          ]),
      (w) => {
        rod(v(w / 2, 0.09, 13.763), v(w / 2, -0.026, 13.763), 0.786, brass, 22);
        rod(v(w / 2, -0.027, 13.763), v(w / 2, -0.072, 13.763), 0.697, wine, 22);
        text('CAA', w / 2, -0.094, 13.763, 1.065, 0.34, gold);
      },
    );
  }
  for (let k = 0; k < 18; k++) {
    const u = (k + 0.5) / 18;
    for (let j = 0; j < 7; j++) {
      const a = P(u, -1.814 + j * 0.264, -0.022);
      rodZ(a.x, a.y, a.z - 0.094, a.z + 0.027, 0.044, lamp, 6);
    }
  }
  emitter(v(x, -1.54, 3.51), 5.46, 2.88, 0xffba69);
}
export function elgin(w, h) {
  let x = w / 2;
  B(0, 1.96, 0.07, w, 6.11, h, stone);
  B(0, 0.12, 0.12, w, 2, 3.72, mahogany);
  leaves(1.5, w - 1.5, -0.02, 8);
  for (let i of [-1, 1]) {
    let q = x + i * (x - 0.713);
    B(q - 0.72, -0.31, 0.14, q + 0.72, 0.14, 4.38, cream);
    poster(q, -0.38, 0.61, 0.67, 2.7, wine);
    for (let j of [-1, 1]) crown(q + 0.53 * j, -0.337, 0.18, 0.123, 3.74, ivory);
  }
  // Ticket booth at the curb, with a shallow amber dome and fluted apron.
  for (let i = 0; i < 14; i++) {
    const p = (j, r, z) => v(x + r * Math.cos((Math.PI * j) / 7), -1.603 + r * Math.sin((Math.PI * j) / 7), z);
    for (let [r, t, a, b, m] of [
      [0.86, 0.86, 0.19, 0.33, brass],
      [0.84, 0.81, 0.33, 1.12, cream],
      [0.93, 0.93, 1.12, 1.23, brass],
      [0.8, 0.8, 1.23, 2.26, glazing()],
      [0.96, 0.96, 2.26, 2.4, brass],
      [0.97, 0.76, 2.4, 2.66, lamp],
      [0.76, 0.16, 2.66, 2.8, amber],
    ])
      quad(p(i, r, a), p(i + 1, r, a), p(i + 1, t, b), p(i, t, b), m);
    tube(p(i, 0.81, 0.34), p(i, 0.81, 2.39), 0.03, brass);
    tube(p(i, 0.97, 2.4), p(i, 0.16, 2.81), 0.024, bronze);
  }
  rodZ(x, -1.603, 2.801, 2.951, 0.146, brass, 12, 0.093);
  rodZ(x, -1.603, 0.229, 1.207, 0.482, mahogany, 12);
  B(x - 0.297, -1.791, 1.215, x + 0.297, -1.49, 1.421, ebony);
  B(x - 0.261, -1.721, 1.419, x + 0.264, -1.571, 1.481, brass);
  for (let j = 0; j < 14; j++) {
    const t = ((j + 0.5) * Math.PI) / 7,
      r = 0.823;
    for (const a of [0.54, 0.878])
      rodZ(x + r * Math.cos(t), -1.603 + r * Math.sin(t), a, a + 0.156, 0.042, brass, 6);
  }
  for (let j = 0; j < 3; j++) {
    const a = (w * (j + 0.5)) / 3;
    B(a - 1.226, -0.216, 4.913, a + 1.226, 0.046, 5.031, cream);
    arch(a, -0.09, 7.424, 0.995, 0.181, 0.147, ivory);
    for (const s of [-1, 1]) metalwork(a + s * 1.328, -0.222, 8.842, 0.197, 18, brass);
  }
  B(0, -3.17, 3.71, w, 0.48, 4.21, ebony);
  for (let i = 0; i < 56; i++) {
    let a = ((i + 0.5) * w) / 56;
    for (let j = 0; j < 12; j++) B(a - 0.035, -3.04 + j * 0.23, 3.636, a + 0.035, -2.97 + j * 0.23, 3.72, lamp);
    rodZ(a, -3.21, 3.64, 3.91, 0.041, amber, 5, 0.037);
    if (i % 3 === 0) metalwork(a, -3.153, 4.26, 0.142, 10, bronze);
  }
  for (let z of [3.86, 4.12]) B(-0.06, -3.24, z, w + 0.06, -3.02, z + 0.061, bronze);
  for (let a of [1.21, x, w - 1.21]) {
    tube(v(a, -3.08, 4.22), v(a, -0.1, 9.12), 0.019, ebony);
    emitter(v(a, -1.63, 3.58), 5.47, 2.9, 0xffbf62);
  }
  sashRow(0, w, 0, 4.22, 10.13, 3, cream, ivory, true, 0.59, 2, 1, mahogany);
  for (let i = 0; i <= 3; i++) {
    const q = 0.26 + (i * (w - 0.52)) / 3;
    crown(q, -0.109, 4.25, 0.168, 8.41, ivory, true);
    if (i !== 0 && i !== 3) metalwork(q, -0.166, 8.78, 0.29, 22, bronze);
    if (i < 3)
      for (let j = 0; j < 11; j++)
        rodZ((w * (i + 0.232 + j * 0.053)) / 3, -0.133, 4.32, 4.91, 0.056, ivory, 7, 0.032);
  }
  lintel(0, w, 10.23, ivory, 0.23, 0, true);
  B(0, 1.11, 9.86, w, 3, h, stone);
  tiers(0, w, 1.096, 10.21, h, 3.64, 2.1, ash);
  for (let k of [11.64, 14.21]) tube(v(x, 1.18, k), v(x, -3.61, k), 0.092, lead);
  for (let s of [-1, 1]) {
    let a = [x, -3.72],
      b = [x + s * 2.28, 0.004];
    span(...(s > 0 ? [a, b] : [b, a]), (u) => {
      B(0, 0, 11.43, u, 0.18, 15.19, ebony);
      for (let j = 0; j <= 12; j++) {
        let t = (j * u) / 12,
          z = 15.19 + 0.32 * Math.sin((j * Math.PI) / 12) - 0.21 * (j % 2);
        for (let k of [0, 1]) {
          let pt = k === 0 ? v(t, -0.058, z) : v(t, -0.058, 26.61 - z);
          if (j < 12) {
            let q = 15.19 + 0.32 * Math.sin(((j + 1) * Math.PI) / 12) - 0.21 * ((j + 1) % 2);
            tube(pt, v(t + u / 12, -0.058, k === 0 ? q : 26.61 - q), 0.045, amber);
          }
        }
      }
      for (let t of [0, u]) rodZ(t, -0.06, 11.41, 15.21, 0.046, lamp);
      for (let [str, z, ww, k] of [
        ['ELGIN', 14.44, 3.56, 0.58],
        ['AND', 13.79, 1.72, 0.25],
        ['WINTER', 13.17, 3.71, 0.61],
        ['GARDEN', 12.28, 3.71, 0.63],
      ])
        text(str, u / 2, -0.049, z, ww, k, lamp);
    });
    let q = x + s * (x - 0.61);
    for (let k of [4.61, 8.94]) tube(v(q, -1.67, k), v(q, 0.17, k), 0.041, lead);
    B(q - 0.03, -1.65, 4.64, q + 0.03, 0.07, 8.97, wine);
  }
}
