// 138557–62. The chamfered east bay, stone recital hall and glass west
// entrance have different setbacks. Old McMaster Hall faces +Y.
import { modernHall } from './conservatory-koerner.js';
import { recitalHall } from './conservatory-mazzoleni.js';
import { portal, dressedBay, spire } from './conservatory-carving.js';
import { conservatory as flight, threshold } from '../../../../simulation/campus/bloor.js';
import {
  B,
  M,
  X,
  Y,
  Z,
  v,
  place,
  face,
  quad,
  tri,
  rod,
  group,
  panel,
  span,
  arch,
  row,
  lip,
  zinc,
  oak,
  brass,
  cream,
  brick,
  basalt,
  slate,
  lead,
  glazing,
  emitter,
  inscription,
  door,
  pair,
  steps,
  pavement,
} from './detail.js';

const rubble = new M(0x826558, 0.0216),
  red = new M(0xb5553b, 0.0215),
  stone = new M(0xa49378, 0.0216);
function peak(x, y, z, w, rise, depth, m) {
  const tip = v(x, y, z + rise),
    run = Y.scale(depth);
  tri(v(x - w, y, z), v(x + w, y, z), tip, m);
  tri(v(x + w, y + depth, z), v(x - w, y + depth, z), tip.add(run), m);
  for (const s of pair) {
    const p = v(x + w * s, y, z);
    if (s < 0) face(p, tip.sub(p), run, slate);
    else face(p, run, tip.sub(p), slate);
    rod(p, tip, 0.125, m, 6);
    rod(p.add(Z.scale(0.14)), tip.add(Z.scale(0.14)), 0.071, lead, 6);
  }
}
function arcDoor() {
  const h = threshold(flight);
  steps(flight);
  portal();
  for (const s of pair) {
    const x = s * 1.77;
    B(s * 2.16 - 0.55, 0.33, -0.15, s * 2.16 + 0.55, 2.49, 5.52, brick);
    B(x - 0.98, -0.084, 0.1, x + 0.98, 0.34, h, basalt);
    for (const off of [0, 0.44]) {
      const p = v(s * (1.84 + off), -0.09, h);
      rod(p, v(p.x, p.y, 3.97), 0.18, red, 12, 0.158);
      for (const z of [h, 3.69]) B(p.x - 0.22, -0.351, z, p.x + 0.22, 0.23, z + 0.28, stone);
    }
    B(s * 2.72 - 0.26, -0.26, 0.1, s * 2.72 + 0.26, 2.4, 6.7, brick);
  }
  for (let i = 0; i < 24; i++) {
    const at = (j, y) => v(1.61 * Math.cos((j * Math.PI) / 24), y, 3.97 + 1.61 * Math.sin((j * Math.PI) / 24));
    const p = at(i, 0),
      q = at(i + 1, 0);
    quad(q, p, v(p.x, 0, 6.84), v(q.x, 0, 6.84), brick);
    quad(p, q, at(i + 1, 1.18), at(i, 1.18), basalt);
    tri(v(0, 1.18, 3.97), at(i, 1.18), at(i + 1, 1.18), glazing());
  }
  for (let i = 0; i < 3; i++) arch(0, 0, 3.97, 1.61 + 0.174 * i, 0.177, 0.253 - i * 0.071, i === 1 ? brick : red, 25);
  for (const s of pair) panel(Math.min(s * 1.61, s * 2.78), Math.max(s * 1.61, s * 2.78), 0, h, 6.84, brick);
  // Stained fanlight above two timber doors.
  panel(-1.62, 1.62, 1.86, h, 5.61, oak);
  door(0, 1.15, h, 3.22, 3.97 - h, oak);
  for (const s of pair) {
    B(s * 0.78 - 0.76, 1.102, h, s * 0.78 + 0.76, 1.18, h + 1.12, oak);
    arch(s * 0.69, 1.15, 4.078, 0.57, 0.052, 0.077, brass);
  }
  B(-1.7, 0.97, 3.79, 1.7, 1.18, 4.05, cream);
  inscription('IHNATOWYCZ HALL', -1.29, 0.95, 3.84, 2.58, 0.144, lead);
  lip(-3.03, 3.03, 0, 6.86, 0.42, brick);
  for (let j = -10; j <= 10; j++) B(j * 0.27 - 0.086, -0.283, 6.25, j * 0.27 + 0.086, 0.02, 6.68, red);
  emitter(v(0, 0.36, 3.57), 4.3, 6, 0xffc37c, 2);
}
function section(a, b, y, bays, raised = false, centre = false) {
  const m = raised ? brick : rubble;
  dressedBay(a, b, y, bays, centre, raised);
  if (!centre) {
    row(a, b, y, -0.13, 2.11, bays, 1.034, 0.53, 1.65, basalt, stone);
    row(a, b, y, 2.11, 6.89, bays, 1.11, 3.05, 5.92, m, brick, true);
  }
  for (const base of [6.89, 11.02]) {
    row(a, b, y, base, base + 4.13, bays, 1.09, base + 0.81, base + 3.67, m, stone, false);
    lip(a, b, y, base + 0.56, 0.135, stone);
    for (let i = 0; i < bays; i++) {
      const x = a + ((b - a) * (i + 0.5)) / bays;
      for (const s of pair)
        B(x + s * 0.635 - 0.079, y - 0.095, base + 0.613, x + s * 0.635 + 0.079, y + 0.12, base + 3.72, red);
    }
  }
  lip(a, b, y, 15.13, 0.27, red);
  if (raised) {
    const h = centre ? 19.64 : 18.84,
      x = (a + b) / 2;
    row(a, b, y, 15.15, h, bays, 1.06, 15.81, 18.47, brick, red, !centre);
    peak(x, y, h, (b - a) * 0.5, centre ? 3.61 : 2.06, 3.96, brick);
    if (centre) {
      arch(x, y, 18.48, 2.43, 0.236, 0.14, red, 27);
      for (const i of [-1, 0, 1]) arch(x + i * 1.73, y, 18.52, 0.59, 0.134, 0.121, red);
      B(-0.17, y - 0.14, 19.59, 0.17, y + 0.04, 20.46, stone);
    }
    for (const t of [a + 0.18, b - 0.18]) B(t - 0.143, y - 0.154, 2.14, t + 0.143, y + 0.11, h + 0.28, brick);
  } else {
    for (let i = 0; i < (b - a) / 0.384 - 1; i++)
      B(a + i * 0.384, y - 0.182, 14.56, a + i * 0.384 + 0.19, y + 0.034, 14.99, red);
  }
}
function dormer(x) {
  for (const s of pair) B(x + s * 0.718 - 0.064, 0.184, 15.13, x + s * 0.718 + 0.064, 3.74, 16.93, slate);
  for (const u of [x - 0.591, x + 0.591]) B(u - 0.049, 0.021, 15.313, u + 0.049, 0.327, 16.882, cream);
  row(x - 0.78, x + 0.78, 0.16, 15.16, 16.94, 1, 1.02, 15.36, 16.82, cream, cream, true, 2);
  peak(x, 0.115, 16.94, 0.89, 0.99, 3.55, cream);
  rod(v(x, 0.13, 17.87), v(x, 0.13, 18.32), 0.071, lead, 6, 0.016);
}
function oldHall() {
  // Portal front is 3.59 m forward of the wall, its upper storeys rise
  // over the inner bay. The projecting oriel at the east end is faceted.
  place(v(0, -3.59), X, arcDoor);
  B(-2.86, -3.6, 6.79, 2.86, -0.92, 6.93, brick);
  for (const s of pair) {
    const x = s * 2.78;
    face(v(x, s > 0 ? -3.59 : -0.96, 0.03), Y.scale(s * 2.63), Z.scale(6.8), brick);
    face(v(x, s > 0 ? -1.06 : 0.01, 0.03), Y.scale(s * 1.07), Z.scale(19.62), brick);
  }
  section(-2.78, 2.78, -1.06, 3, true, true);
  for (const [a, b, n, g] of [
    [-11, -8.86, 1],
    [-8.86, -5.38, 2, true],
    [-5.38, -2.78, 1],
    [2.78, 5.46, 1],
    [5.46, 8.89, 2, true],
    [8.89, 13.76, 2],
    [13.76, 17.38, 2, true],
    [17.38, 20.13, 1],
  ]) {
    section(a, b, g ? -0.39 : 0, n, g);
    if (g)
      for (const x of [a, b])
        face(v(x, x === a ? 0.01 : -0.39, -0.1), Y.scale(x === a ? -0.4 : 0.4), Z.scale(19.11), brick);
  }
  const bay = [
    [-19.22, 9.32],
    [-19.22, -1.28],
    [-17.31, -3.24],
    [-13.03, -3.24],
    [-11, -1.32],
    [-11, 0],
  ];
  for (let i = 0; i < bay.length - 1; i++) {
    span(bay[i], bay[i + 1], (d) => section(0, d, 0, i === 0 ? 4 : i === 2 ? 2 : 1, i === 2));
    const a = v(...bay[i], 15.15),
      b = v(...bay[i + 1], 15.15),
      c = v(-15.2, 2.1, 21.58);
    tri(a, b, c, slate);
    rod(a, c, 0.078, lead, 6);
  }
  span([20.13, 0], [20.13, 17.72], (w) => section(0, w, 0, 8));
  span([20.13, 17.72], [-19.22, 17.72], (w) => section(0, w, 0, 17));
  span([-19.22, 17.72], [-19.22, 9.32], (w) => section(0, w, 0, 4));
  for (const s of pair) {
    const x = s === 1 ? 20.13 : -19.22;
    tri(v(x, 8.86 - s * 8.86, 15.09), v(x, 8.86 + s * 8.86, 15.09), v(x, 8.86, 21.12), rubble);
    const d = v(0, s * 9.12, 6.08),
      a = v(-19.45, s > 0 ? -0.26 : 17.98, 15.04);
    if (s > 0) face(a, X.scale(39.9), d, slate);
    else face(a, d, X.scale(39.9), slate);
    for (let i = 0; i <= 54; i++) {
      const p = a.add(X.scale((39.9 * i) / 54));
      rod(p, p.add(d), 0.024, lead, 4);
    }
  }
  for (const x of [-10.887, -2.997, 3.023, 13.549, 19.964]) {
    rod(v(x, -0.197, 0.131), v(x, -0.197, 14.756), 0.065, lead, 8);
    for (const h of [1.87, 4.991, 8.811, 12.318, 14.577]) B(x - 0.076, -0.27, h, x + 0.076, 0.001, h + 0.069, slate);
  }
  for (const x of [-9.93, -4.1, 4.09, 10.21, 12.59, 18.84]) dormer(x);
  place(v(0, 17.72), X.scale(-1), () => {
    for (const x of [-15.31, -12.51, -9.713, -6.76, -3.784, 3.884, 6.743, 9.771, 12.77, 15.197]) dormer(x);
  });
  for (const x of [-10.21, -2.11, 2.11, 10.21]) {
    B(x - 0.44, 3.61, 16.66, x + 0.44, 5.09, 24.25, brick);
    for (const z of [23.22, 23.98]) B(x - 0.56, 3.49, z, x + 0.56, 5.22, z + 0.25, red);
    B(x - 0.37, 3.66, 24.25, x + 0.37, 5.01, 24.293, lead);
    for (const s of pair) {
      B(x + s * 0.368 - 0.093, 3.562, 21.459, x + s * 0.368 + 0.093, 5.143, 23.18, red);
      B(x - 0.136, 4.302 + s * 0.328 - 0.247, 24.289, x + 0.136, 4.302 + s * 0.328 + 0.247, 24.333, basalt);
    }
    for (let i = 0; i < 4; i++) B(x - 0.423 + 0.234 * i, 3.426, 23.412, x - 0.282 + 0.234 * i, 3.703, 23.911, brick);
    B(x - 0.594, 3.438, 23.863, x + 0.594, 5.293, 23.989, stone);
  }
  for (const [z, h, r, t, m] of [
    [19.32, 23.5, 1.37, 1.37, brick],
    [23.45, 23.79, 1.65, 1.58, lead],
    [23.79, 28.16, 1.52, 0.081, slate],
    [28.16, 28.92, 0.07, 0.019, brass],
  ]) {
    rod(v(0, 1.07, z), v(0, 1.07, h), r, m, 8, t);
  }
  spire();
  for (let j = 0; j < 8; j++) {
    const p = v(Math.sin((j * Math.PI) / 4), Math.cos((j * Math.PI) / 4));
    rod(v(0, 1.07, 23.8).add(p.scale(1.52)), v(0, 1.07, 28.17), 0.041, zinc, 5);
  }
}
export function royalConservatory() {
  group('Royal Conservatory of Music · 皇家音乐学院 / Ihnatowycz spire, Mazzoleni and Koerner halls');
  place(v(flight.x, 597.62), X.scale(-1), oldHall);
  recitalHall();
  modernHall();
  pavement(745.97, 600.98, 751.54, 620.43);
}
