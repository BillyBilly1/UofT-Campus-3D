// 12 Hart House Circle. The tower and the lower masonry hall have
// different footprints and sill heights. The small east wing is oblique.
import {
  M,
  place,
  B,
  panel,
  row,
  door,
  opening,
  arch,
  tri,
  quad,
  rod,
  v,
  ash,
  cream,
  zinc,
  bronze,
  lead,
  pale,
  hip,
  iron,
  stone,
} from './parts.js';
import { block } from '../../../../engine/geometry/context.js';
import { stewartFlight, landing } from '../../../../simulation/campus/civic-stairs.js';
import { flight } from '../park-east/flight.js';
const rubble = new M(0x847e76, 0.0216),
  white = new M(0xccc9c1, 0.0216),
  dressed = new M(0x736d66, 0.0216);
const roof = new M(0x56474b, 0.32),
  copper = new M(0x507281, 0.41);
function sash(a, b, z, h, n, w, lo, hi, wall) {
  row(a, b, 0, z, h, n, w, lo, hi, wall, dressed, true, 2);
  for (let j = 0; j < n; j++) {
    const x = a + ((j + 0.5) * (b - a)) / n;
    for (let i = 1; i <= 4; i++) {
      const t = lo + ((hi - lo - w * 0.5) * i) / 5;
      B(x - w / 2, 0.093, t, x + w / 2, 0.181, t + 0.038, cream);
    }
    for (const s of [-1, 1]) {
      const t = x + s * (w / 2 + 0.062);
      B(t - 0.082, -0.061, lo - 0.064, t + 0.082, 0.087, hi - w * 0.5, dressed);
    }
  }
}
function tower(w, n, z) {
  const west = n.x < -0.88,
    south = n.y < -0.88,
    m = w / 2;
  if (z < 0.14) {
    if (west) {
      sash(0, w, 0.08, 5.14, 2, 0.683, 1.56, 4.86, white);
      B(0.49, -0.11, 0.08, w - 0.49, 0.05, 0.95, dressed);
    } else {
      panel(0, m - 0.82, 0, -0.1, 5.14, white);
      panel(m + 0.82, w, 0, -0.1, 5.14, white);
      B(m - 0.82, 0, 0.01, m + 0.82, 0.29, 5.14, white);
      B(m - 0.88, -0.184, 0.169, m + 0.88, 0.04, 3.52, stone);
      B(m - 0.787, -0.201, 0.77, m + 0.787, -0.18, 3.38, south ? pale : lead);
      B(m - 0.129, -0.34, 3.77, m + 0.129, -0.15, 4.1, iron);
      rod(v(m, -0.454, 3.79), v(m, -0.454, 4.17), 0.114, pale, 7, 0.17);
      rod(v(m, -0.454, 4.16), v(m, -0.454, 4.33), 0.21, iron, 7, 0.035);
      B(m - 1, -0.34, 3.44, m + 1, 0.15, 3.71, dressed);
      for (let i = 0; i < 5; i++) B(m - 1.15, -1.64 + i * 0.28, 0.086, m + 1.15, 0.03, 0.273 + i * 0.134, stone);
    }
    sash(m - 1.122, m + 1.122, 5.14, 7.64, 2, 0.76, 5.45, 7.13, white);
    for (const [a, b] of [
      [0, m - 1.122],
      [m + 1.122, w],
    ])
      panel(a, b, 0, 5.14, 7.64, white);
  } else panel(0, w, 0, z, 7.64, white);
  B(0, -0.163, 7.48, w, 0.15, 7.74, dressed);
  if (west || n.x > 0.88) {
    const edges = [0.58, w * 0.375, w * 0.625, w - 0.58];
    for (let j = 0; j < 3; j++)
      sash(edges[j], edges[j + 1], 7.74, 13.08, 1, j === 1 ? 1.01 : 0.98, 8.15, j === 1 ? 12.41 : 11.84, white);
    panel(0, 0.58, 0, 7.74, 13.08, white);
    panel(w - 0.58, w, 0, 7.74, 13.08, white);
  } else sash(0, w, 7.74, 13.08, 1, 1.94, 8.41, 11.91, white);
  for (let i = 0; i < 29; i++) {
    const h = i * 0.442 + 0.16;
    if (h < z - 0.13) continue;
    for (const x of [0, w]) {
      const a = i % 2 ? 0.277 : 0.454;
      B(x - a, -0.078, h, x + a, 0.174, h + 0.413, dressed);
    }
    if (i < 17) for (const x of [0, w - 1.6]) panel(x, x + 1.6, -0.008, h, h + 0.019, stone);
  }
  for (let i = 0; i < 11; i++) {
    const x = (w * (i + 0.5)) / 11;
    B(x - 0.098, -0.282, 12.71, x + 0.098, 0.14, 13.37, dressed);
  }
  for (const [z, d, h, mat] of [
    [12.98, 0.15, 0.17, stone],
    [13.16, 0.348, 0.23, white],
    [13.39, 0.42, 0.15, lead],
    [13.54, 0.114, 0.44, iron],
  ])
    B(-d, -d, z, w + d, 0.42, z + h, mat);
}
function entrance(f, w) {
  const x = w / 2,
    lo = landing(stewartFlight);
  for (const [a, b] of [
    [0, x - 1.84],
    [x + 1.84, w],
  ])
    sash(a, b, 0.12, 5.49, 2, 0.88, 1.79, 4.36, rubble);
  panel(x - 1.84, x + 1.84, 0, 0.04, lo, rubble);
  opening(x, 0, lo, 4.65, 2.46, 5.49, rubble, dressed, true, 3);
  door(x, 0.085, lo, 2.246, 2.49, bronze);
  for (let j = 0; j < 2; j++) arch(x, -0.07 - j * 0.19, 3.42, 1.29 + j * 0.23, 0.23, 0.194, stone);
  for (const s of [-1, 1]) {
    const t = x + s * 1.58;
    B(t - 0.246, -0.38, 0.16, t + 0.246, 0.157, 4.1, dressed);
    rod(v(t, -0.47, lo), v(t, -0.47, 3.52), 0.18, stone, 8);
    B(t - 0.31, -0.64, 3.39, t + 0.31, -0.11, 3.57, cream);
    B(t - 0.27, -4.13, 0.13, t + 0.27, -0.39, lo + 0.179, dressed);
    B(t - 0.31, -4.18, lo + 0.179, t + 0.31, -0.39, lo + 0.315, white);
    for (let i = 0; i < 9; i++) {
      const p = f.at(t, 0, 0.46 + i * 0.433);
      block(p.x - 0.26, p.y - 0.26, p.x + 0.26, p.y + 0.26);
    }
  }
  const a = v(x - 2.24, -0.82, 5.14),
    b = v(x + 2.24, -0.82, 5.14),
    c = v(x, -0.82, 6.19);
  tri(a, b, c, rubble);
  for (const e of [a, b]) {
    rod(e, c, 0.132, stone, 6);
    const back = v(0, 2.37, 0);
    quad(e, c, c.add(back), e.add(back), roof);
    quad(c, e, e.add(back), c.add(back), roof);
  }
}
export function stewart(f, z, h, p, id) {
  const w = f.width,
    front = f.n.x < -0.97 && w > 9;
  if (front) {
    flight(f, w / 2, stewartFlight, stone, [-1.19, 1.19]);
    f.ledge(w / 2 - 1.34, w / 2 + 1.34, 0.044, 0.165, 3.5, 16.5, stone);
    for (let k = 0; k < 10; k++)
      f.ledge(w / 2 - 1.34, w / 2 + 1.34, 0.161, 0.169, 3.91 + k * 1.33, 3.936 + k * 1.33, dressed);
  }
  place(f.at(w, 0), f.u.scale(-1), () => {
    if (id === 138594) return tower(w, f.n, z);
    if (front) entrance(f, w);
    else if (w < 3.48) panel(0, w, 0, z, h, rubble);
    else if (f.n.y < -0.95 && w > 7) {
      sash(0, 4.21, 0.11, h, 1, 1.413, 1.43, 4.53, rubble);
      sash(4.21, w, 0.11, h, 2, 0.839, 1.62, 4.35, rubble);
    } else if (f.at(w / 2, 0).x > 733) {
      panel(0, w, 0, 0.11, h, rubble);
      B(0, -0.087, 3.81, w, 0.013, 4.19, lead);
      B(0, -0.29, 4.21, w, 0.024, 5.52, roof);
    } else sash(0, w, 0.11, h, w > 11 ? 4 : w > 8 ? 3 : 2, w > 8 ? 1.31 : 0.863, 1.66, 4.27, rubble);
    B(-0.017, -0.103, -0.17, w + 0.024, 0.113, 0.71, dressed);
    B(-0.072, -0.263, 5.29, w + 0.055, 0.39, 5.53, roof);
    for (let j = 0.24; j < w; j += 0.416) B(j - 0.046, -0.17, 5.105, j + 0.046, 0.04, 5.31, stone);
  });
}
export function stewartRoof() {
  place(v(718.16, 40.77), v(0.9961, -0.088).unit(), () => {
    hip(-0.06, 6.31, 14.26, 17.97, 5.51, 7.792, 5.53, roof);
    place(v(14.19, -0.04), v(0, 1), () => hip(0, 0, 11.9, 7.79, 5.51, 7.63, 3.85, roof));
    B(-0.02, -0.064, 13.91, 6.42, 6.71, 14.03, lead);
    const point = (i, j, dr = 0) => {
      const t = (i * Math.PI) / 12,
        a = (j * Math.PI) / 16;
      return v(
        3.209 + (2.65 + dr) * Math.cos(a) * Math.cos(t),
        3.29 + (2.65 + dr) * Math.cos(a) * Math.sin(t),
        14 + (2.812 + dr) * Math.sin(a),
      );
    };
    for (let i = 0; i < 24; i++)
      for (let j = 0; j < 8; j++) {
        const m = i === 11 || i === 12 ? iron : copper;
        if (j === 7) tri(point(i, j), point(i + 1, j), point(0, 8), m);
        else quad(point(i, j), point(i + 1, j), point(i + 1, j + 1), point(i, j + 1), m);
        if (!(i % 2) || i === 11 || i === 13)
          rod(point(i, j, 0.048), point(i, j + 1, 0.048), i === 11 || i === 13 ? 0.073 : 0.023, iron, 5);
      }
  });
  place(v(732.24, 42.06), v(0.946, -0.326).unit(), () => hip(-0.12, -0.16, 5.82, 5.937, 5.5, 6.498, 2.787, roof));
}
