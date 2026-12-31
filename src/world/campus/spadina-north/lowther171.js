// 171 Lowther. Four exterior photographs in the 2023 Heritage Planning
// survey (backgroundfile-243980, pp.12–15). The projecting centre of the
// survey polygon is the open porch, not a three-storey masonry tower.
// Heights of valleys, millwork and glazing recesses are approximations.
import {
  B,
  perimeter,
  span,
  plate,
  v,
  Z,
  quad,
  tri,
  sash,
  lights,
  glazing,
  panel,
  rod,
  chimney,
  redbrick,
  russet,
  plum,
  stone,
  band,
  shingles,
  lead,
  iron,
  brass,
  timber,
  oak,
  cream,
  sill,
  archCourse,
  inscription,
} from './parts.js';
import { block } from '../../../engine/geometry/context.js';
import { fanlight, pairDoors } from './joinery.js';
import { connection } from './walks.js';
import { border, species } from './gardens-detail.js';

const base = 1.323,
  eaves = 7.419,
  ridge = 11.209;
function pointed(w, large) {
  const x = w * 0.5,
    dx = large ? 0.674 : 0.524,
    r = large ? 0.461 : 0.397;
  const top = large ? 10.108 : 9.375;
  const arris = large ? 0.349 : 0.279;
  for (const s of [-1, 1]) {
    const a = x + dx * s;
    const l = a - r,
      b = a + r;
    panel(s < 0 ? 0 : x, l, 0, 0.084, top, redbrick);
    panel(b, s < 0 ? x : w, 0, 0.084, top, redbrick);
    panel(l, b, 0, 0.084, 1.827, redbrick);
    panel(l, b, 0, 3.942, 5.127, redbrick);
    panel(l, b, 0, 7.091, large ? 8.168 : top, redbrick);
    for (const [z, h] of [
      [1.827, 3.942],
      [5.127, 7.091],
    ]) {
      sash(l, b, 0, z, h, 1, iron);
      for (const u of [l, b]) B(u - 0.047, -0.043, z - 0.02, u + 0.047, 0.081, h + 0.034, lead);
      B(l - 0.031, -0.042, h, b + 0.031, 0.057, h + 0.092, iron);
      panel(l, b, 0.044, z + (h - z) * 0.495, z + (h - z) * 0.495 + 0.057, iron);
      for (let k = 0; k < 8; k++)
        panel(l + (k * r) / 4, l + (k * r) / 4 + r * 0.231, -0.015, h + 0.098, h + 0.339, russet);
    }
    if (large) {
      const edge = 0.321;
      panel(l, a - edge, 0, 8.168, top, redbrick);
      panel(a + edge, b, 0, 8.168, top, redbrick);
      lights(a - edge, a + edge, 8.168, 9.244, 1, iron);
      fanlight(a, edge, 9.244, 0.277, top, redbrick, lead, 0.143, 1);
      archCourse(a, 0, 9.244, edge, 0.274, 0.155, russet, 9);
      panel(a - edge, a + edge, 0.028, 8.661, 8.704, lead);
    }
    // Raised brick pilasters with a pair of corbelled outsets. The top
    // stone follows the double curve rather than a triangular rake.
    const u = x + s * (x - arris * 0.5);
    B(u - arris * 0.5, -0.076, 1.315, u + arris * 0.5, 0.061, top + 0.217, russet);
    for (const [h, d] of [
      [top - 0.361, 0.051],
      [top - 0.207, 0.083],
      [top + 0.178, 0.069],
    ])
      B(u - arris * 0.5 - d, -0.116 - d, h, u + arris * 0.5 + d, 0.118, h + 0.074, russet);
    B(u - arris * 0.55, -0.145, top + 0.236, u + arris * 0.55, 0.16, top + 0.303, band);
    const shape = [
      [1, 0],
      [0.81, 0.1],
      [0.715, 0.295],
      [0.665, 0.551],
      [0.598, 0.686],
      [0.484, 0.78],
      [0.32, 0.839],
      [0.276, 0.915],
      [0.23, 1.052],
      [0.15, 1.137],
      [0, 1.179],
    ];
    const at = (j, y, d = 0) =>
      v(x + s * (x - arris * 0.44) * shape[j][0], y, top + (large ? 1.484 : 0.948) * shape[j][1] + d);
    for (let j = 0; j < shape.length - 1; j++) {
      const a = at(j, 0),
        b = at(j + 1, 0);
      if (j) quad(v(a.x, 0, top), v(b.x, 0, top), b, a, redbrick);
      else tri(a, v(b.x, 0, top), b, redbrick);
      quad(at(j, -0.087), at(j + 1, -0.087), at(j + 1, -0.087, 0.091), at(j, -0.087, 0.091), russet);
      quad(at(j, -0.087, 0.091), at(j + 1, -0.087, 0.091), at(j + 1, 0.277, 0.091), at(j, 0.277, 0.091), band);
      quad(at(j, 0.268), at(j + 1, 0.268), v(b.x, 0.268, top - 0.065), v(a.x, 0.268, top - 0.065), redbrick);
    }
  }
  for (const h of [1.827, 5.127, ...(large ? [8.168] : [])])
    B(x - dx - r - 0.093, -0.139, h - 0.098, x + dx + r + 0.093, 0.117, h, band);
  const peak = top + 1.179 * (large ? 1.484 : 0.948);
  B(x - 0.162, -0.109, peak - 0.114, x + 0.162, 0.196, peak + 0.156, russet);
  B(x - 0.191, -0.139, peak + 0.144, x + 0.191, 0.219, peak + 0.216, band);
  // Front cross roof returns through the main slope.
  for (const s of [-1, 1]) {
    const u = x + x * s;
    quad(v(x, 0.146, top + 0.071), v(u, 0.146, eaves), v(u, 5.692, eaves), v(x, 5.692, top + 0.071), shingles);
    tri(v(x, 0.133, top + 0.071), v(u, 0.133, eaves), v(u, 0.133, top), redbrick);
    panel(Math.min(x, u), Math.max(x, u), 0.154, eaves, top, redbrick);
  }
}
function porch(w, p) {
  const x = w * 0.5,
    a = v(...p[5]),
    u = v(...p[6])
      .sub(a)
      .unit(),
    k = Z.cross(u);
  connection(359952, a, k, x, 1.52, 2.17, 0.183);
  const start = a.add(u.scale(x - 0.913)).sub(k.scale(2.204)),
    end = a.add(u.scale(x + 0.913));
  block(start.x, start.y, end.x, end.y);
  B(0.061, -0.19, 0.112, w - 0.061, 1.986, base, band);
  for (let j = 0; j < 7; j++) {
    const y = -0.187 - (j + 1) * 0.288,
      h = base - ((j + 1) * (base - 0.155)) / 8;
    B(x - 0.943, y, 0.125, x + 0.943, y + 0.29, h, stone);
    B(x - 0.951, y - 0.011, h - 0.042, x + 0.951, y + 0.079, h, band);
  }
  for (const q of [0.238, w - 0.238]) {
    B(q - 0.145, -0.086, base, q + 0.145, 0.212, 4.439, lead);
    for (let j = 0; j < 5; j++) B(q - 0.211, -0.187, 0.117 + j * 0.239, q + 0.211, 0.41, 0.344 + j * 0.239, band);
    B(q - 0.241, -0.245, base - 0.104, q + 0.241, 0.415, base + 0.038, stone);
    B(q - 0.211, -0.154, 4.169, q + 0.211, 0.239, 4.392, lead);
  }
  B(-0.112, -0.253, 4.337, w + 0.112, 2.137, 4.581, iron);
  B(-0.181, -0.339, 4.57, w + 0.181, 2.049, 4.654, lead);
  B(x - 0.202, 0.645, 4.247, x + 0.202, 0.992, 4.346, cream);
}
function hallWall(w) {
  const x = w / 2;
  panel(0, x - 0.858, 0, 0.101, eaves, redbrick);
  panel(x + 0.858, w, 0, 0.101, eaves, redbrick);
  panel(x - 0.858, x + 0.858, 0, 0.101, base, band);
  panel(x - 0.858, x + 0.858, 0, base + 2.516, eaves, redbrick);
  pairDoors(x, 1.716, base, 2.516, 0.189, timber, oak);
  B(x - 0.886, -0.053, base + 2.454, x + 0.886, 0.041, base + 2.678, timber);
  inscription('171', x - 0.148, -0.069, base + 2.504, 0.296, 0.106, brass);
  B(-0.093, -0.136, eaves - 0.164, w + 0.093, 0.111, eaves, lead);
  for (const u of [x - 0.721, x + 0.561]) B(u, 0.604, 8.009, u + 0.16, 3.881, 10.114, lead);
  B(x - 0.721, 0.534, 8.009, x + 0.721, 3.881, 8.116, lead);
  lights(x - 0.561, x + 0.561, 8.116, 9.979, 1, iron, 0.502, 0.569);
  B(x - 0.802, 0.399, 9.946, x + 0.802, 3.398, 10.174, lead);
  for (let j = 0; j < 11; j++) panel(x - 0.593 + j * 0.116, x - 0.553 + j * 0.116, 0.341, 8.095, 8.971, band);
  B(x - 0.651, 0.308, 8.927, x + 0.651, 0.425, 8.993, stone);
}
function side(w, west) {
  const x = w * 0.5;
  const holes = west
    ? [
        [1.294, 0.614, 2.416, 4.159],
        [5.429, 0.441, 2.112, 4.067],
        [7.774, 0.428, 2.112, 4.067],
        [10.169, 0.409, 5.134, 6.731],
      ]
    : [
        [1.715, 0.434, 4.373, 6.579],
        [8.341, 1.085, 1.869, 5.598],
      ];
  let left = 0;
  for (const [a, r, z, t] of holes) {
    panel(left, a - r, 0, 0.091, eaves, redbrick);
    left = a + r;
    panel(a - r, a + r, 0, 0.091, z, redbrick);
    panel(a - r, a + r, 0, t, eaves, redbrick);
    if (west && a === 1.294) {
      // Oval hall light with a pale reveal and a radial brick header.
      const c = (z + t) / 2;
      const at = (i, y, s = 1, square = false) => {
        const v0 = Math.cos((i * Math.PI) / 12),
          v1 = Math.sin((i * Math.PI) / 12);
        const k = s / (square ? Math.max(Math.abs(v0), Math.abs(v1)) : 1);
        return v(a + r * k * v0, y, c + (t - z) * 0.5 * k * v1);
      };
      for (let j = 0; j < 24; j++) {
        quad(at(j, 0, 1, true), at(j + 1, 0, 1, true), at(j + 1, 0), at(j, 0), redbrick);
        quad(at(j, -0.055), at(j + 1, -0.055), at(j + 1, -0.055, 0.76), at(j, -0.055, 0.76), russet);
        quad(at(j, -0.055, 0.76), at(j + 1, -0.055, 0.76), at(j + 1, 0.187, 0.687), at(j, 0.187, 0.687), cream);
        tri(at(j, 0.187, 0.687), at(j + 1, 0.187, 0.687), v(a, 0.187, c), glazing(-7));
      }
      panel(a - r, a + r, 0.984, z, t, iron);
      B(0.694, -0.171, 1.457, 2.277, 0.033, 1.815, lead);
      for (let j = 0; j < 5; j++) {
        const u = 0.929 + 0.262 * j;
        rod(v(u, -0.144, 1.646), v(u, -0.278, 1.646), 0.083, stone, 8);
        B(u - 0.019, -0.16, 0.09, u + 0.019, -0.071, 1.51, iron);
      }
    } else if (!west && r > 1) {
      const plan = [
        [a - r, 0.01],
        [a - 0.486, -0.563],
        [a + 0.487, -0.563],
        [a + r, 0.01],
      ];
      for (let j = 0; j < 3; j++) {
        span(plan[j], plan[j + 1], (d) => {
          lights(0, d, z, t, 2, iron);
          for (const q of [0, d]) B(q - 0.048, -0.072, z - 0.04, q + 0.048, 0.09, t + 0.074, lead);
          for (const h of [z + 0.349, t - 0.564, t - 0.316]) panel(0, d, 0.013, h, h + 0.05, brass);
          for (let k = 1; k < 6; k++) panel((k * d) / 6 - 0.009, (k * d) / 6 + 0.009, 0.011, z, t, iron);
          B(-0.061, -0.084, t, d + 0.06, 0.074, t + 0.111, lead);
        });
        tri(v(...plan[j], t + 0.071), v(...plan[j + 1], t + 0.071), v(a, 0.053, t + 0.629), stone);
      }
      plate(plan, z, lead);
    } else {
      sash(a - r, a + r, 0, z, t, 1, lead);
      B(a - r - 0.067, -0.096, z - 0.113, a + r + 0.067, 0.046, z, band);
    }
  }
  panel(left, w, 0, 0.092, eaves, redbrick);
  const cap = (u) => eaves + (ridge - eaves) * (1 - Math.abs(u - x) / x);
  // Two narrow attic lights cut through the split gable.
  for (const s of [-1, 1]) {
    const ex = x + s * x,
      a = x + s * 1.654,
      r = 0.442,
      l = a - s * r,
      b = a + s * r;
    quad(v(x, 0, eaves), v(l, 0, eaves), v(l, 0, cap(l)), v(x, 0, ridge), redbrick);
    tri(v(b, 0, eaves), v(ex, 0, eaves), v(b, 0, cap(b)), redbrick);
    panel(a - r, a + r, 0, eaves, 7.849, redbrick);
    sash(a - r, a + r, 0, 7.849, 9.103, 1, iron);
    quad(v(l, 0, 9.103), v(b, 0, 9.103), v(b, 0, cap(b)), v(l, 0, cap(l)), redbrick);
    B(a - r - 0.065, -0.106, 7.748, a + r + 0.065, 0.083, 7.849, band);
    rod(v(ex, -0.143, eaves), v(x, -0.143, ridge), 0.107, lead, 4);
  }
}
function south(w) {
  panel(0, w, 0, 0.099, 1.211, redbrick);
  let e = 0;
  for (const [x, r, z, t] of [
    [2.692, 0.704, 1.211, 3.755],
    [7.268, 0.391, 1.867, 3.557],
  ]) {
    panel(e, x - r, 0, 1.211, eaves, redbrick);
    e = x + r;
    if (z > 1.211) panel(x - r, x + r, 0, 1.211, z, redbrick);
    lights(x - r, x + r, z, t, 2, iron);
    panel(x - r, x + r, 0, t, 4.689, redbrick);
    sash(x - r, x + r, 0, 4.689, 6.562, 1, lead);
    panel(x - r, x + r, 0, 6.562, eaves, redbrick);
  }
  panel(e, w, 0, 1.211, eaves, redbrick);
  for (const h of [1.211, 4.219, 7.19]) B(0.066, -0.907, h - 0.219, w * 0.475, 0.069, h, lead);
  for (const x of [0.151, w * 0.475 - 0.104]) B(x - 0.083, -0.851, 0.119, x + 0.083, -0.693, 7.216, lead);
  for (let x = 0.198; x < w * 0.469; x += 0.12) panel(x, x + 0.031, -0.811, 4.206, 5.239, timber);
  B(0.099, -0.849, 5.211, w * 0.473, -0.724, 5.286, band);
}
export function lowther171(p) {
  perimeter(p, (w, i) => {
    if (i === 5) porch(w, p);
    if (i === 3 || i === 7) pointed(w, i === 7);
    if (i === 0 || i === 2) side(w, i === 0);
    if (i === 1) south(w);
  });
  span(p[4], p[7], hallWall);
  const a = v(-82.72, 857.474, ridge),
    b = v(-71.04, 857.474, ridge);
  for (const y of [850.648, 864.296]) {
    quad(a, b, v(b.x, y, eaves - 0.099), v(a.x, y, eaves - 0.099), shingles);
    B(a.x, y - 0.091, eaves - 0.222, b.x, y + 0.061, eaves - 0.071, lead);
  }
  plate([p[0], p[1], p[2], p[3]], eaves - 0.026, lead);
  chimney(-71.991, 860.671, 7.811, 11.091, 0.592, russet);
  chimney(-81.284, 858.187, 8.107, 11.986, 0.609, redbrick);
  for (const [l, r, h] of [
    [-82.179, -77.579, 1.854],
    [-74.878, -71.686, 1.207],
  ]) {
    border([l, 866.797], [r, 866.797], species.Yew, 1.028, 1.034, h);
    for (let x = l; x < r; x += 0.128) panelFence(x, 868.467);
    for (const z of [0.255, 0.998]) B(l, 868.443, z, r, 868.497, z + 0.043, iron);
  }
}
function panelFence(x, y) {
  B(x - 0.012, y - 0.012, 0.168, x + 0.012, y + 0.012, 1.107, iron);
}
