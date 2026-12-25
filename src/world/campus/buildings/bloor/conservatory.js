// 138557–62. The chamfered east bay, stone recital hall and glass west
// entrance have different setbacks. Old McMaster Hall faces +Y.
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
  curtain,
  charcoal,
  zinc,
  ash,
  oak,
  brass,
  lamp,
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
  if (!centre) {
    row(a, b, y, -0.13, 2.11, bays, 1.034, 0.53, 1.65, basalt, stone);
    row(a, b, y, 2.11, 6.89, bays, 1.11, 3.05, 5.92, m, brick, true);
  }
  for (const base of [6.89, 11.02]) {
    row(a, b, y, base, base + 4.13, bays, 1.09, base + 0.81, base + 3.67, m, base > 8 ? stone : brick, base < 8);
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
  B(x - 0.78, 0.21, 15.13, x + 0.78, 3.74, 16.93, slate);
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
  for (const x of [-9.93, -4.1, 4.09, 10.21, 12.59, 18.84]) dormer(x);
  for (const x of [-10.21, -2.11, 2.11, 10.21]) {
    B(x - 0.44, 3.61, 16.66, x + 0.44, 5.09, 24.25, brick);
    for (const z of [23.22, 23.98]) B(x - 0.56, 3.49, z, x + 0.56, 5.22, z + 0.25, red);
    B(x - 0.37, 3.66, 24.25, x + 0.37, 5.01, 24.293, lead);
  }
  for (const [z, h, r, t, m] of [
    [19.32, 23.5, 1.37, 1.37, brick],
    [23.45, 23.79, 1.65, 1.58, lead],
    [23.79, 28.16, 1.52, 0.081, slate],
    [28.16, 28.92, 0.07, 0.019, brass],
  ]) {
    rod(v(0, 1.07, z), v(0, 1.07, h), r, m, 8, t);
  }
  for (let j = 0; j < 8; j++) {
    const p = v(Math.sin((j * Math.PI) / 4), Math.cos((j * Math.PI) / 4));
    rod(v(0, 1.07, 23.8).add(p.scale(1.52)), v(0, 1.07, 28.17), 0.041, zinc, 5);
  }
}
function recitalHall() {
  // Mazzoleni (Castle Memorial Hall), east of the former college.
  place(v(778.99, 608.49), X.scale(-1), () => {
    row(-7.33, 7.59, 0, -0.11, 10.42, 5, 1.52, 2.87, 7.86, stone, cream, true, 2);
    peak(0.13, 0, 10.42, 7.46, 4.69, 23.34, stone);
    row(-2.4, 2.4, -0.058, 10.44, 12.87, 3, 0.79, 10.61, 12.54, stone, cream, true);
    for (const s of pair)
      place(v(s > 0 ? 7.59 : -7.33, s > 0 ? 0 : 23.33), Y.scale(s), () => {
        row(0, 23.33, 0, -0.14, 10.45, 6, 1.62, 2.33, 8.41, stone, cream, true, 2);
        for (let i = 0; i < 7; i++) B(i * 3.89 - 0.28, -0.38, 0.18, i * 3.89 + 0.28, 0.068, 9.72, stone);
        lip(0, 23.33, 0, 10.37, 0.33, cream);
      });
    span([7.59, 23.33], [-7.33, 23.33], (w) => row(0, w, 0, -0.1, 10.5, 5, 1.49, 2.52, 6.07, stone, cream, true));
    for (const [z, h, r, t, m] of [
      [0, 9.55, 2.15, 2.15, stone],
      [9.55, 9.94, 2.31, 2.31, cream],
      [9.94, 14.7, 2.33, 0.07, slate],
    ]) {
      rod(v(5.12, 0.01, z), v(5.12, 0.01, h), r, m, 12, t);
    }
    for (const j of [-1, 0, 1])
      place(
        v(5.12 + 2.12 * Math.sin(j * 0.52), -0.01 - 2.12 * Math.cos(j * 0.52)),
        v(Math.cos(j * 0.52), Math.sin(j * 0.52)),
        () => {
          panel(-0.37, 0.37, -0.024, 3.2, 7.63, charcoal);
          arch(0, 0, 7.63, 0.38, 0.13, 0.15, cream);
        },
      );
  });
}

function modernHall() {
  const dark = new M(0x493933, 0.0218),
    bronze = new M(0x8a6044, 0.43);
  place(v(726.13, 610.18), X.scale(-1), () => {
    curtain(0, 15.7, 0, 0.04, 18.63, 9, 4, [2, 3, 4]);
    B(-0.1, -1.31, 3.19, 15.9, 1.31, 3.47, charcoal);
    B(0, -0.14, 3.46, 15.71, 0.23, 4.69, dark);
    inscription('ROYAL CONSERVATORY', 1.13, -0.184, 3.79, 12.89, 0.59, cream);
    B(-0.11, 0, 18.59, 15.81, 19.22, 18.99, charcoal);
    B(0.1, 3.91, 18.98, 13.72, 19.2, 22.85, dark);
    for (let i = 0; i < 34; i++) B(0.3 + i * 0.394, 3.78, 19, 0.4 + i * 0.394, 3.94, 22.87, bronze);
    span([0, 19.2], [0, 0], (w) => curtain(0, w, 0, 0.04, 18.63, 10, 4, [3, 4]));
    span([15.7, 0], [15.7, 19.2], (w) => curtain(0, w, 0, 0.04, 18.63, 10, 4));
    span([15.7, 19.2], [0, 19.2], (w) => row(0, w, 0, -0.15, 18.7, 6, 1.14, 2.5, 9.8, dark, bronze));
    pavement(-1.8, -6.81, 15.8, 0.07);
    emitter(v(5, -0.48, 3.04), 5, 8, 0xffdbab, 2);
  });
  // Timber concert chamber, south service block and clear ravine lobby.
  B(716.86, 548.51, 0.12, 771.31, 573.71, 25.21, dark);
  B(724.45, 551.61, 25.21, 766.89, 568.63, 28.1, ash);
  B(717.22, 573.55, 0.1, 728.61, 591.47, 19.06, dark);
  B(726.1, 569.4, 0.12, 767.73, 582.98, 15.82, zinc);
  for (let i = 0; i < 51; i++) {
    const x = 717.24 + i * 1.062;
    B(x, 548.31, 0.15, x + 0.17, 548.56, 25.2, bronze);
    if (i % 4 === 0) B(x, 548.26, 16.3, x + 0.82, 548.42, 23.11, lead);
  }
  for (const h of [5.3, 10.6, 15.9, 21.2, 25.2]) lip(716.78, 771.4, 548.35, h, 0.17, bronze);
  span([785.55, 543.6], [785.57, 576.45], (d) => curtain(0, d, 0, 0.04, 17.31, 17, 4, [7, 8], 5.32));
  span([785.57, 576.45], [767.69, 576.45], (d) => curtain(0, d, 0, 0.04, 17.31, 10, 4, [4, 5]));
  span([771.74, 539.61], [787.94, 539.6], (d) => curtain(0, d, 0, 0.04, 17.31, 9, 4));
  B(771.66, 539.46, 17.24, 788.02, 543.66, 17.65, charcoal);
  B(768.21, 543.41, 17.24, 785.84, 576.66, 17.65, charcoal);
  B(771.82, 539.63, 0.07, 772.05, 549.1, 17.29, ash);
  B(785.56, 539.61, 0.06, 787.94, 543.6, 17.29, bronze);
  B(761.16, 542.87, 0.11, 771.9, 548.68, 22.01, bronze);
  for (let j = 0; j < 35; j++) B(761.22 + j * 0.303, 542.75, 0.22, 761.34 + j * 0.303, 542.91, 21.89, dark);
  for (let i = 0; i <= 11; i++) B(784.95, 543.74 + i * 2.95, 1.3, 785.96, 543.851 + i * 2.95, 17.43, zinc);
  B(767.72, 574.04, 0.05, 768.11, 576.42, 17.31, zinc);
  B(767.03, 576.44, 0.16, 771.56, 585.62, 10.41, dark);
  B(726.11, 588.02, 0.13, 728.77, 596.3, 13.82, brick);
}

export function royalConservatory() {
  group('Royal Conservatory of Music · 皇家音乐学院 / Ihnatowycz spire, Mazzoleni and Koerner halls');
  place(v(flight.x, 597.62), X.scale(-1), oldHall);
  recitalHall();
  modernHall();
  pavement(745.97, 600.98, 751.54, 620.43);
}
