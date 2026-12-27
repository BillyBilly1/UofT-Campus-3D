// Kerr Hall: the city has one very large polygon with a hole (172308).
// Use the four surveyed OSM wings instead of a slab over the Quad.
// The upper records in lots.js describe the projecting service cores.
import {
  M,
  v,
  X,
  Y,
  Z,
  B,
  face,
  panel,
  quad,
  rod,
  span,
  place,
  perimeter,
  plate,
  tri,
  group,
  ash,
  stone,
  lead,
  concrete,
  iron,
  zinc,
  cream,
  ink,
  slate,
  lamp,
  glazing,
  pane,
  grille,
  plant,
  bronze,
  door,
} from '../axis-north/fabric.js';
import { wings, paths, quadLawn } from './kerr-plan.js';
const buff = new M(0xae9172, 0.0215),
  stonework = new M(0xc2b3a1, 0.0216);
const jamb = new M(0x6c675b, 0.42),
  mint = new M(0x6a8a80, 0.46);
const roof = new M(0x605d5d, 0.0214);
const lawn = new M(0x70834a, 0.023),
  tile = new M(0x986754, 0.0215);
const rooms = [0x3b4244, 0x454241, 0x66605a, 0x5b6161, 0x434950].map(
  (colour, i) => new M(colour, 0.37911 + 0.000053 * i),
);
const names = [
  '科尔楼西翼 · Kerr Hall West',
  '科尔楼南翼和钟楼 · Kerr Hall South and carillon',
  '科尔楼东翼 · Kerr Hall East',
  '科尔楼北翼 · Kerr Hall North',
  '科尔楼中庭与体育馆入口 · Kerr Hall Quadrangle and recreation entrance',
];
function clockFace() {
  const z = 17.52;
  const point = (r, t, y) => v(r * Math.sin(t), y, z + r * Math.cos(t));
  rod(v(0, 0, z), v(0, -0.201, z), 1.273, stonework, 40);
  rod(v(0, -0.197, z), v(0, -0.232, z), 1.131, cream, 40);
  for (let i = 0; i < 60; i++) {
    const a = (Math.PI * i) / 30;
    rod(point(1.069, a, -0.251), point(i % 5 ? 0.99 : 0.837, a, -0.251), i % 5 ? 0.013 : 0.034, bronze, 5);
  }
  for (const [a, r] of [
    [-1.022, 0.596],
    [0.691, 0.891],
  ]) {
    rod(point(-0.185, a, -0.297), point(r, a, -0.297), 0.047, ink, 6);
  }
  rod(point(0, 0, -0.25), point(0, 0, -0.38), 0.089, bronze, 8);
}
function carillon() {
  // City 172300, projecting from the pitched roof behind the centre bay.
  place(v(1776.91, -835.95), X, () => {
    B(-1.73, -1.72, 12.04, 1.73, 1.72, 19.23, buff);
    B(-1.854, -1.84, 18.97, 1.854, 1.84, 19.19, cream);
    for (let i = 0; i < 4; i++) {
      const t = (i * Math.PI) / 2;
      place(v(1.72 * Math.sin(t), -1.72 * Math.cos(t)), v(Math.cos(t), Math.sin(t)), () => {
        clockFace();
        grille(-1.54, 1.54, 0.058, 19.22, 21.51);
        for (let x of [-1.54, -0.799, 0, 0.799, 1.54])
          B(x - 0.082, -0.081, 19.16, x + 0.082, 0.345, 21.65, stonework);
        for (let k = 0; k < 4; k++) B(-1.65, -0.048, 19.54 + 0.48 * k, 1.65, 0.151, 19.61 + 0.48 * k, mint);
        for (let x of [-1.58, 1.58]) B(x - 0.16, -0.157, 14, x + 0.16, 0.21, 19.08, cream);
        tri(v(-1.98, -0.27, 21.91), v(1.98, -0.27, 21.91), v(0, 1.72, 23.48), mint);
        for (let x of [-1.42, -0.69, 0, 0.69, 1.42])
          rod(v(x, -0.286, 21.91), v(0, 1.72, 23.5), 0.026, lead, 4);
      });
    }
    B(-1.92, -1.904, 21.59, 1.92, 1.904, 21.928, cream);
    rod(v(0, 0, 23.23), v(0, 0, 24.3), 0.05, bronze, 7);
    for (const s of [-1, 1]) {
      quad(
        v(-14.69, 9.21 * s, 12.26),
        v(14.69, 9.21 * s, 12.26),
        v(6.33, 0, 15.047),
        v(-6.33, 0, 15.047),
        roof,
      );
      tri(v(14.69 * s, -9.21, 12.26), v(14.69 * s, 9.21, 12.26), v(6.33 * s, 0, 15.047), roof);
      rod(v(-14.69, 9.21 * s, 12.26), v(-6.33, 0, 15.047), 0.077, zinc, 5);
      rod(v(14.69, 9.21 * s, 12.26), v(6.33, 0, 15.047), 0.077, zinc, 5);
    }
  });
}
function entrance(w, h, deep) {
  // Paired entrances either side of the central bay. The stair is
  // independent of the concrete reveal and doors behind the transom.
  const x = w / 2,
    z = 0.737;
  B(0, 0.016, -1, w, 2.27, z, stone);
  for (let k = 0; k < 4; k++)
    B(0.07, -1.399 + 0.333 * k, 0.127, w - 0.07, 0.077, 0.328 + 0.137 * k, stonework);
  for (const s of [-1, 1]) {
    const u = x + s * (x - 0.38);
    B(u - 0.21, -0.24, 0.25, u + 0.21, 2.51, h - 0.21, stonework);
    B(u - 0.287, -0.396, 0.263, u + 0.287, 0.135, 1.093, concrete);
    rod(v(u, -1.32, 0.88), v(u, -0.035, 1.43), 0.034, iron, 6);
    rod(v(u, -1.32, 0.27), v(u, -1.32, 0.89), 0.034, iron, 6);
    B(u - 0.088, -0.382, 2.35, u + 0.088, -0.23, 3.17, bronze);
    B(u - 0.073, -0.39, 2.467, u + 0.073, -0.371, 3.054, lamp);
  }
  const n = deep ? 3 : 2,
    pitch = (w - 1.15) / n;
  for (let k = 0; k < n; k++) {
    const u = 0.575 + pitch * (k + 0.5);
    door(u, 0.976, z, pitch - 0.036, 2.455, bronze);
    panel(u - pitch * 0.49, u + pitch * 0.49, 0.994, 3.21, 3.96, glazing());
    B(u - pitch * 0.5, 0.8, 3.21, u - pitch * 0.5 + 0.074, 1.2, 3.99, iron);
  }
  B(0.376, -0.717, 3.97, w - 0.376, 2.46, 4.241, concrete);
  B(0.332, -0.79, 4.093, w - 0.332, 1.92, 4.306, stonework);
  panel(0.45, w - 0.45, 2.31, z, 4.17, rooms[0]);
  const b = w - 1.12;
  for (let i = 0; i < 2; i++) {
    const t = 4.38 + (i * (h - 4.61)) / 2;
    pane(0.58, w - 0.58, t, t + (h - 4.61) / 2 - 0.16, Math.max(3, Math.round(b / 1.03)), zinc, 0, i, 1.71);
    B(0.5, -0.137, t - 0.193, w - 0.5, 0.15, t, cream);
  }
  B(0, -0.216, h - 0.42, w, 0.176, h, cream);
}
function bay(l, r, z, t, wide, index) {
  const x = (l + r) * 0.5,
    b = z + 0.84,
    top = t - 0.46;
  const a = l + (wide ? 0.44 : 0.33),
    u = r - (wide ? 0.44 : 0.33);
  panel(l, r, 0, z, b, buff);
  panel(l, r, 0, top, t, buff);
  panel(l, a, 0, b, top, buff);
  panel(u, r, 0, b, top, buff);
  B(a - 0.106, -0.092, b - 0.123, u + 0.108, 0.145, b, stonework);
  B(a - 0.079, -0.062, top, u + 0.078, 0.086, top + 0.09, cream);
  for (let v0 of [a, u]) B(v0 - 0.052, -0.07, b, v0 + 0.052, 0.22, top, cream);
  const d = wide ? 3 : 2;
  panel(a, u, 1.34, b, top, rooms[index % 5]);
  panel(a, u, 0.181, b, top, glazing(-7));
  face(v(a, 0, b), X.scale(u - a), Y.scale(1.34), concrete);
  face(v(a, 0, top), Y.scale(1.34), X.scale(u - a), lead);
  for (let k = 0; k <= d; k++) {
    const s = a + ((u - a) * k) / d;
    B(s - 0.031, 0.079, b, s + 0.031, 0.219, top, jamb);
  }
  for (let xx of [a, u]) face(v(xx, 0, b), Y.scale(1.34), Z.scale(top - b), stone);
  panel(a, u, 0.062, top - 0.623, top - 0.56, jamb);
  if (index % 5 === 1 || index % 9 === 0)
    panel(a, u, 0.315, top - 0.821 - (index % 7) * 0.114, top, stonework);
}
function elevation(id, i, w, h) {
  // Ends shared with the adjoining wing have no exterior face.
  if (
    [
      [0, 13],
      [11, 24],
      [0, 14],
      [0, 13],
    ][id].includes(i)
  )
    return;
  const main = id === 1 && [2, 3, 7, 8, 14, 15, 20, 21].includes(i);
  const side =
    (id === 0 && [3, 10, 15, 22].includes(i)) ||
    (id === 2 && [8, 19].includes(i)) ||
    (id === 3 && [10, 11, 15, 16].includes(i));
  B(0, -0.126, h - 0.221, w, 0.21, h - 0.081, cream);
  B(-0.049, -0.163, h - 0.091, w + 0.04, 0.24, h + 0.126, zinc);
  if (w < 1.92) {
    panel(0, w, 0, -1, h, buff);
    return;
  }
  if (main || (side && w < 11.24)) {
    entrance(w, h, main);
    return;
  }
  B(0, -0.076, -1, w, 0.124, 0.81, stonework);
  const gym = id === 0 && [20, 9, 10].includes(i),
    stage = id === 3 && [9, 17].includes(i);
  const c = id === 1 && i === 5;
  const n = Math.max(1, Math.round(w / (c ? 4.31 : gym ? 5.12 : stage ? 4.86 : 3.47)));
  for (let k = 0; k < n; k++) {
    const a = (w * k) / n,
      b = (w * (k + 1)) / n;
    const single = !gym && !stage && !c && k % 4 === 2;
    if (gym || stage) {
      panel(a, b, 0, 0.81, h - 3.18, buff);
      if (gym && k % 4 === 0) B(a + 0.021, -0.122, 0.761, a + 0.41, 0.142, h - 0.28, stonework);
      bay(a, b, h - 3.18, h - 0.166, true, k + 7);
    } else {
      for (let f = 0; f < 3; f++) {
        const z = 0.8 + (f * (h - 1)) / 3;
        bay(a, b, z, z + (h - 1) / 3, !single, k + f * 11 + i);
      }
    }
    if (c) {
      B(a - 0.141, -0.233, 0.766, a + 0.141, 0.154, h - 0.21, stonework);
      B(a + 0.224, -0.164, 4.013, b - 0.23, 0.04, 4.946, concrete);
      // Shallow faceted relief on the stone spandrel.
      for (let j = 0; j < 5; j++) {
        const x = a + 0.5 + j * (b - a - 0.95) * 0.25;
        const y = 4.42 + 0.202 * Math.sin(j + k);
        rod(v(x - 0.171, -0.18, y - 0.17), v(x + 0.17, -0.23, y + 0.135), 0.093, stonework, 5);
      }
    }
  }
  if (c) B(w - 0.125, -0.221, 0.78, w + 0.119, 0.073, h - 0.197, stonework);
}
function roofs(i) {
  const runs = [
    [
      [1698.6, -809.7, 1708.7, -792.4],
      [1699.2, -753, 1706.3, -735.8],
    ],
    [[1814.2, -839.5, 1822.91, -825.9]],
    [
      [1843.5, -796.4, 1852.2, -774.3],
      [1847.22, -732.32, 1854.29, -714.08],
    ],
    [
      [1742, -701.53, 1755.5, -693.27],
      [1814.31, -706.24, 1822.79, -690.74],
    ],
  ][i];
  for (const [x, y, a, b] of runs) {
    if (a - x < 3) continue;
    const z = 12.108;
    plant(x + 0.4, y + 0.4, z, 3.633, 4.15, 1.31, concrete);
    for (let t = y + 4.72; t < b - 0.49; t += 0.479) B(x + 1.51, t, z, x + 2.57, t + 0.443, z + 0.484, zinc);
    B(x + 0.733, b - 1.59, z, x + 3.44, b, z + 0.8, lead);
    B(x + 0.63, b - 1.678, z + 0.82, x + 3.55, b + 0.103, z + 0.94, cream);
  }
}
function quadGarden() {
  plate(quadLawn, 0.268, lawn);
  for (const [j, p] of paths.entries())
    for (let i = 1; i < p.length; i++) {
      span(p[i - 1], p[i], (w) => {
        const d = j < 2 ? 1.53 : 1.037,
          z = 0.326 + (j % 7) * 0.005;
        B(-0.035, -d, 0.209, w + 0.036, d, z, tile);
        for (let t of [-d, d]) B(-0.031, t - 0.061, z, w + 0.036, t + 0.061, z + 0.022, cream);
        for (let x = 0.963; x < w; x += 0.966) B(x, -d, z, x + 0.029, d, z + 0.011, ash);
      });
    }
  // Recreation centre entrance is the preserved south portico,
  // with a set-back gym access pavilion beyond.
  const p = wings[4];
  plate(p, 5.96, slate);
  perimeter(p, (w, i) => {
    if (i < 2) {
      entrance(w, 5.98, false);
      return;
    }
    panel(0, w, 0, -0.64, 5.94, stonework);
    B(-0.06, -0.213, 5.66, w + 0.055, 0.16, 6.17, cream);
  });
  place(v(1776.38, -811.78), X, () => {
    B(-5.62, -0.85, 5.794, 5.64, 1.36, 6.31, stone);
    tri(v(-5.53, -0.82, 6.29), v(5.53, -0.82, 6.29), v(0, -0.82, 8.66), stonework);
    for (let k of [-1, 1]) {
      const a = v(5.69 * k, -1.022, 6.27),
        b = v(0, -1.022, 8.72);
      quad(a, b, b.add(Y.scale(2.33)), a.add(Y.scale(2.33)), zinc);
      rod(a, b, 0.182, cream, 6);
    }
    for (let x of [-4.59, -3.171, -1.75, 1.75, 3.171, 4.59]) {
      rod(v(x, -0.69, 0.4), v(x, -0.69, 5.846), 0.281, stone, 14, 0.237);
      for (let z of [0.44, 0.78, 5.37, 5.58]) rod(v(x, -0.69, z), v(x, -0.69, z + 0.131), 0.361, cream, 12);
    }
  });
}
export function kerr(filter) {
  for (let i = 0; i < 5; i++) {
    if (filter && names[i] !== filter) continue;
    group(names[i]);
    if (i === 4) {
      quadGarden();
      continue;
    }
    plate(wings[i], 12.108, roof);
    perimeter(wings[i], (w, j) => elevation(i, j, w, 12.109));
    roofs(i);
    if (i === 1) carillon();
  }
}
export function previewSelection(name) {
  kerr(name);
}
