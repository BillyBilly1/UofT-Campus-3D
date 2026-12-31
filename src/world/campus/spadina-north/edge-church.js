// Walmer Road Baptist, sanctuary and Sunday school. Elevation and masonry
// changes interpreted from Heritage Planning, 2023, figures 18–19.
// https://www.toronto.ca/legdocs/mmis/2023/ph/bgrd/backgroundfile-237553.pdf#page=28
import {
  M,
  B,
  v,
  X,
  Y,
  panel,
  perimeter,
  place,
  plate,
  tri,
  quad,
  rod,
  gable,
  stoop,
  span,
  copper,
  shingles,
  redbrick,
  russet,
  stone,
  cream,
  timber,
  bronze,
  band,
  darkglass,
  brass,
  lead,
  chimney,
  gardenPlaque,
} from './parts.js';
import { block } from '../../../engine/geometry/context.js';
const granite = new M(0x514d4b, 0.0216),
  terra = new M(0x7d483b, 0.0215),
  sills = new M(0x8a8074, 0.0216);
function lancet(x, z, h, r, portal = false, rich = false) {
  const top = h - r * 1.21,
    t = rich ? cream : sills,
    wall = portal ? terra : russet;
  const p = (i, d, depth) => v(x + (r + d) * i, -depth, top + (1.21 * r + d) * (1 - Math.pow(Math.abs(i), 1.46)));
  panel(x - r, x + r, -0.041, z, top, darkglass);
  for (let k = -4; k < 4; k++) tri(v(x, -0.043, top), p((k + 1) / 4, 0, 0.043), p(k / 4, 0, 0.043), darkglass);
  for (const [d, depth, m, thick] of [
    [0.006, 0.076, t, 0.053],
    [0.116, 0.131, wall, 0.078],
    [0.26, 0.197, wall, 0.061],
  ].slice(0, rich ? 3 : 2)) {
    for (const j of [-1, 1]) rod(v(x + j * (r + d), -depth, z), p(j, d, depth), thick, m, 5);
    for (let k = -4; k < 4; k++) rod(p(k / 4, d, depth), p((k + 1) / 4, d, depth), thick, m, 5);
  }
  B(x - r - 0.12, -0.159, z - 0.082, x + r + 0.12, 0.045, z, sills);
  if (portal) {
    for (const s of [-1, 1]) {
      const a = x + r * s * 0.489;
      B(a - r * 0.468, -0.099, z, a + r * 0.468, -0.041, top - 0.11, timber);
      for (const b of [z + 0.23, z + 0.72, z + 1.21, z + 1.71])
        panel(a - r * 0.357, a + r * 0.357, -0.108, b, b + 0.307, bronze);
      B(x + s * 0.104 - 0.025, -0.17, z + 0.801, x + s * 0.104 + 0.025, -0.11, z + 1.013, brass);
    }
  }
  if (!rich) return;
  for (const s of [-1, 1]) {
    rod(v(x - s * r * 0.88, -0.067, top - 0.52 * r), v(x + s * r * 0.81, -0.067, top + 0.51 * r), 0.039, t, 5);
    if (!portal) panel(x + s * 0.32 * r - 0.019, x + s * 0.32 * r + 0.019, -0.067, z, top - 0.36 * r, t);
  }
  panel(x - r, x + r, -0.066, top - 0.491 * r, top - 0.413 * r, t);
}
function steeple() {
  const base = -1.48,
    roof = 19.42;
  B(-2.85, base, 0.09, 2.04, 4.18, 13.98, granite);
  B(-2.85, base, 13.98, 2.04, 4.18, roof, redbrick);
  for (const z of [1.52, 6.43, 13.82, 14.07, 19.31]) B(-3, base - 0.144, z, 2.17, 4.28, z + 0.122, sills);
  perimeter(
    [
      [-2.85, base],
      [2.04, base],
      [2.04, 4.18],
      [-2.85, 4.18],
    ],
    (w) => {
      for (const j of [-1, 0, 1]) lancet(w * 0.5 + j * 0.953, 14.51, 18.69, 0.292);
      for (const z of [3.22, 10.27]) lancet(w * 0.5, z, z + 1.81, 0.166);
    },
  );
  for (const x of [-2.63, 1.84])
    for (const y of [base + 0.21, 3.97]) {
      B(x - 0.35, y - 0.35, 14.08, x + 0.35, y + 0.35, 20.12, terra);
      B(x - 0.427, y - 0.427, 20.05, x + 0.427, y + 0.427, 20.19, sills);
      rod(v(x, y, 20.19), v(x, y, 21.08), 0.532, lead, 4, 0.019);
    }
  const c = v(-0.409, 1.36, 25.09),
    ring = [
      [-2.87, base],
      [2.06, base],
      [2.06, 4.18],
      [-2.87, 4.18],
    ];
  ring.forEach(([x, y], i) => {
    const [a, b] = ring[(i + 1) % 4];
    tri(v(x, y, roof), v(a, b, roof), c, shingles);
    rod(v(x, y, roof), c, 0.049, lead, 5);
  });
  rod(c, c.add(v(0, 0, 0.33)), 0.061, brass, 6);
}
function turret() {
  const x = 17.03,
    y = -0.13;
  rod(v(x, y, 0.09), v(x, y, 5.25), 2.64, granite, 16);
  rod(v(x, y, 5.25), v(x, y, 6.79), 2.65, terra, 16);
  const pt = (i) => [x - 2.66 * Math.cos((i * Math.PI) / 8), y - 2.66 * Math.sin((i * Math.PI) / 8)];
  for (let i = 0; i < 12; i++)
    span(pt(i), pt(i + 1), (w) => {
      panel(0.239, w - 0.239, -0.047, 5.44, 6.57, darkglass);
      for (const j of [0.219, w - 0.22]) panel(j - 0.049, j + 0.049, -0.061, 5.42, 6.59, stone);
    });
  for (const z of [5.18, 6.68, 6.87]) rod(v(x, y, z), v(x, y, z + 0.126), 2.761, sills, 16);
  rod(v(x, y, 6.98), v(x, y, 11.15), 2.892, copper, 16, 0.091);
  rod(v(x, y, 11.13), v(x, y, 11.76), 0.081, brass, 6);
}
export function edgeChurch(p) {
  perimeter(p, (w, j) => {
    const front = j === 2,
      wing = j >= 11 && j <= 23;
    const h = front ? 12.96 : wing ? 9.67 : 10.55;
    panel(0, w, 0, 0.077, front ? 5.91 : 2.13, granite);
    panel(0, w, 0, front ? 5.91 : 2.13, h, redbrick);
    B(-0.033, -0.115, h - 0.192, w + 0.038, 0.078, h, band);
    if (front || j < 11 || w < 3.44) return;
    const n = Math.max(1, Math.round(w / (wing ? 2.73 : 3.56)));
    for (let i = 0; i < n; i++) {
      const x = (w * (i + 0.5)) / n;
      if (wing) lancet(x, 2.66, 5.49, 0.517);
      lancet(x, wing ? 6.23 : 3.55, wing ? 8.91 : 9.57, wing ? 0.55 : 0.699);
      B((i * w) / n - 0.16, -0.327, 0.119, (i * w) / n + 0.157, 0.06, h - 0.81, terra);
      B((i * w) / n - 0.22, -0.395, h - 0.85, (i * w) / n + 0.21, 0.071, h - 0.641, sills);
    }
  });
  plate(p, 9.67, shingles);
  place(v(-37.42, 885.15), v(0.24, 14.76).unit(), () => {
    const x = 8.21;
    gable(x, 0, 12.96, 12.64, 5.39, 39, redbrick, shingles, terra, false);
    for (const s of [-1, 1]) {
      const a = x + s * 6.32,
        b = x + s * 11.11;
      quad(v(a, 0, 12.99), v(b, 0, 10.48), v(b, 38, 10.48), v(a, 38, 12.99), shingles);
      tri(v(a, 0, 10.46), v(b, 0, 10.46), v(a, 0, 12.96), redbrick);
    }
    B(1.87, -0.199, 5.86, 14.57, 0.09, 6.015, sills);
    for (const n of [-1, 0, 1]) {
      lancet(x + n * 2.62, 1.11, 4.77, 0.974, true, true);
      lancet(x + n * 2.84, 6.12, n ? 10.96 : 12.42, 0.59, false, true);
    }
    for (const n of [-2, -1, 0, 1, 2]) lancet(x + n * 0.73, 13.78, n ? 14.66 : 15.48, 0.159);
    stoop(x, -0.826, 8.036, 0.826, 6, 1.11, granite);
    steeple();
    turret();
  });
  block(-37.18, 889.34, -34.76, 897.33);
  B(-34.85, 889.56, 0.109, -28.72, 897.24, 0.157, stone);
  place(v(-67.24, 880.79), X, () => gable(3.87, 0, 10.55, 7.74, 3.91, 25, terra, shingles, sills, false));
  place(v(-93.99, 881.18), X, () => gable(4.39, 0, 9.67, 8.78, 3.97, 18, redbrick, shingles, band, false));
  chimney(-89.11, 903.14, 9.67, 13.42, 1.109, redbrick);
  place(v(-34.13, 886.93), Y, () => gardenPlaque(0, 0, 0.998, 1.921, 'WALMER ROAD'));
}
