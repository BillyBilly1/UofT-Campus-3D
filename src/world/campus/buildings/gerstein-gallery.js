// 14 Queen's Park Crescent W. The library, stack link and Archives occupy
// one merged survey polygon, but have different cornices and openings.
import { ivy } from '../landscape/gerstein-garden.js';
import {
  v,
  B,
  M,
  pair,
  stone,
  smooth,
  ash,
  copper,
  pale,
  lead,
  lamp,
  graphite,
  queenston,
  rod,
  group,
  row,
  opening,
  courses,
  quad,
  tri,
  span,
  pole,
  inscription,
  emitter,
  zinc,
  brass,
  steel,
  ink,
  rubble,
  arch,
} from './gerstein-detail.js';
const bronze = new M(0x78958a, 0.36),
  emerald = new M(0x23413a, 0.3);
function galleryBay(a, b) {
  const c = (a + b) / 2;
  B(a, 0, -0.101, b, 0.499, 1.085, stone);
  B(a, -0.147, 1.052, b, 0.48, 1.194, smooth);
  for (const s of pair) {
    const l = s < 0 ? a : c + 0.837,
      r = s < 0 ? c - 0.837 : b;
    B(l, 0, 1.189, r, 0.417, 9.778, queenston);
    courses(l, r, 1.194, 9.557, 0, 1765 + Math.floor(l * 47));
  }
  courses(c - 0.837, c + 0.837, 8.786, 9.604, 0, 101 + Math.floor(c * 53));
  for (const z of [1.189, 5.879]) {
    const h = z + 2.868;
    opening(c, 0, z + 0.074, h, 1.53, h + 0.195, stone, stone, false, 2, 9);
    for (const t of [c - 0.637, c, c + 0.637]) B(t - 0.037, 0.078, z + 0.101, t + 0.041, 0.192, h, pale);
    for (const u of [z + 0.624, z + 1.616, z + 2.237]) B(c - 0.679, 0.091, u, c + 0.681, 0.178, u + 0.064, pale);
  }
  B(c - 0.837, -0.043, 4.061, c + 0.837, 0.366, 5.929, stone);
  B(c - 0.837, 0, 8.745, c + 0.837, 0.366, 9.778, queenston);
  for (const s of pair) B(c + s * 0.736, -0.148, 1.214, c + s * 0.943, 0.191, 8.871, stone);
}

function entrance(x) {
  const z0 = 0.168,
    z = z0 + 5 * 0.143;
  for (let j = 0; j < 5; j++) {
    const d = -4.794 + j * 0.345,
      t = z0 + (j + 1) * 0.143;
    B(x - 2.31, d, -0.048, x + 2.31, j === 4 ? 0.331 : d + 0.345, t, ash);
    rod(v(x - 2.313, d, t - 0.038), v(x + 2.313, d, t - 0.038), 0.044, stone, 8);
  }
  for (const s of pair) {
    B(x + s * 2.272, -3.81, 0, x + s * 2.936, 0.113, z, stone);
    const l = x + 2.588 * s;
    pole(l, -3.431, z, z + 0.811, 0.092, graphite, 10);
    pole(l, -3.431, z + 0.811, z + 0.918, 0.088, lamp, 10);
    pole(l, -3.431, z + 0.918, z + 1.042, 0.098, graphite, 10);
    const h = x + s * 1.347;
    B(h - 0.216, -0.5, z, h + 0.217, 0.365, 5.582, stone);
    for (let j = 0; j < 3; j++)
      rod(v(h - 0.23, -0.213, 5.59 + j * 0.189), v(h + 0.23, -0.213, 5.59 + j * 0.189), 0.142, smooth, 9);
    B(x + s * 0.958, 0, 0, x + s * 1.921, 0.587, 9.793, queenston);
    B(x + s * 0.843, 0.06, 0.86, x + s * 1.133, 0.581, 4.652, stone);
    B(x + s * 0.011, 0.28, z, x + s * 0.856, 0.398, 4.173, emerald);
    for (let j = 0; j < 3; j++) {
      const t = x + s * 0.433;
      for (let i = 0; i < 18; i++) {
        const at = (i) =>
          v(
            t + 0.328 * Math.cos((Math.PI * i) / 9),
            0.248,
            z + 0.551 + j * 1.028 + 0.395 * Math.sin((Math.PI * i) / 9),
          );
        rod(at(i), at(i + 1), 0.037, bronze, 5);
      }
    }
    rod(v(x + s * 0.104, 0.127, 1.658), v(x + s * 0.104, 0.127, 2.293), 0.027, brass, 9);
  }
  B(x - 1.07, -0.314, 4.137, x + 1.07, 0.619, 5.346, stone);
  B(x - 1.13, -0.422, 4.153, x + 1.13, 0.337, 4.342, smooth);
  B(x - 1.197, -0.358, 5.312, x + 1.197, 0.306, 5.447, smooth);
  tri(v(x - 1.166, -0.313, 5.423), v(x + 1.166, -0.313, 5.423), v(x, -0.313, 6.037), stone);
  for (const s of pair) rod(v(x + s * 1.21, -0.388, 5.36), v(x, -0.388, 6.041), 0.084, smooth, 6);
  for (const [j, str] of ['ARCHIVES', 'AND CANADIANA', 'BUILDING'].entries())
    inscription(str, x - str.length * 0.069, -0.331, 5.002 - j * 0.208, str.length * 0.138, 0.139, lead);
  pole(x, -0.121, 4.103, 4.139, 0.125, lamp, 10);
  emitter(v(x, -0.204, 4.032), 5.297, 7.336, 0xffe5aa, 2);
  B(x - 0.98, 0, 5.343, x + 0.98, 0.451, 6.413, queenston);
  opening(x, 0, 6.331, 8.882, 1.441, 9.788, queenston, stone, false, 2);
}

// Fixed low relief in patinated metal. Silhouettes are simplified at street
// scale and integral to the wall. No animated cast or character instances.
function relief(x, k) {
  const at = (u, z, d = 0.255) => v(x + u, -d, z);
  B(x - 0.262, -0.386, 2.219, x + 0.261, 0.062, 2.746, bronze);
  B(x - 0.337, -0.437, 2.709, x + 0.334, 0.067, 2.815, copper);
  for (const s of pair) {
    rod(at(s * 0.113, 2.808), at(s * 0.14, 3.833), 0.069, bronze, 7, 0.118);
    rod(at(s * 0.105, 2.828, 0.333), at(s * 0.121, 2.829, 0.479), 0.073, bronze, 7);
  }
  rod(at(0, 3.664), at(0, 4.691), 0.36, bronze, 10, 0.268);
  for (const s of pair) {
    const q = at(s * 0.405, 4.064, 0.349);
    rod(at(s * 0.223, 4.629), q, 0.121, bronze, 7, 0.144);
    rod(q, at(s * 0.113, s === 1 && k % 2 ? 4.442 : 3.958, 0.562), 0.114, bronze, 7, 0.071);
    for (let j = 0; j < 4; j++)
      rod(at(s * (0.22 + j * 0.026), 4.681, 0.199), at(s * (0.31 + j * 0.058), 3.581, 0.226), 0.037, bronze, 6, 0.072);
  }
  rod(at(0, 4.693), at(0, 5.076), 0.134, bronze, 9, 0.182);
  rod(at(0, 5.072), at(0, 5.171), 0.186, bronze, 9, 0.108);
  rod(at(0, 4.913, 0.411), at(0, 4.858, 0.471), 0.034, bronze, 5, 0.024);
}

function back(w) {
  const n = Math.max(1, Math.round(w / 3.284));
  for (let k = 0; k < 2; k++)
    row(
      0,
      w,
      0,
      k * 4.215 - 0.112,
      k * 4.215 + 4.103,
      n,
      1.475,
      k * 4.215 + 1.166,
      k * 4.215 + 3.734,
      queenston,
      stone,
      false,
      2,
    );
  B(0, 0, 8.317, w, 0.491, 9.753, queenston);
  B(0, -0.161, 9.633, w, 0.443, 9.777, smooth);
  B(0, -0.191, 9.757, w, 0.43, 9.849, copper);
}

export function gallery() {
  group("Canadiana Gallery / Queen's Park frontage and link");
  span([829.16, -129.31], [829.34, -99.05], (w) => {
    const x = 4.681;
    courses(0, x - 1.918, 1.05, 9.52, 0, 3703);
    courses(x + 1.918 + 6 * 3.804, w, 1.05, 9.51, 0, 7901);
    B(0, 0, -0.171, x - 1.918, 0.453, 9.779, queenston);
    entrance(x);
    for (let i = 0; i < 6; i++) {
      const a = x + 1.918 + i * 3.804;
      galleryBay(a, a + 3.804);
      if (i > 0 && i < 5) {
        relief(a, i);
        if (i !== 1) ivy(a + 0.529, -0.037, 0.185, 0.833, 7.829 - i * 0.621, 6791 + i * 139);
      }
    }
    B(x + 1.918 + 6 * 3.804, 0, -0.11, w, 0.414, 9.78, queenston);
    B(-0.113, -0.152, 9.594, w + 0.113, 0.438, 9.798, smooth);
    B(-0.131, -0.177, 9.782, w + 0.131, 0.449, 9.839, copper);
  });
  // Side return of the low link facing the old south stacks.
  span([781.34, -119.44], [781.31, -124.34], back);
  const path = [
    [829.34, -99.05],
    [814.9, -98.94],
    [814.75, -120.11],
    [806.55, -120.05],
    [806.55, -124.427],
    [803.78, -124.47],
    [803.7, -128.88],
    [801.62, -129.02],
    [801.75, -142.36],
    [827.25, -142.31],
    [826.78, -129.4],
    [829.16, -129.31],
  ];
  for (let k = 1; k < path.length; k++)
    span(path[k - 1], path[k], (w) => {
      if (k === 3) gateway(w, 3.987);
      // The bridge turns here. Only the upper part of the return is
      // exposed, the ground level belongs to the passage.
      else if (k === 4) B(0, 0, 4.677, w, 0.367, 10.491, rubble);
      else if (w > 3.01) back(w);
      else B(0, 0, -0.168, w, 0.426, 9.818, queenston);
    });
  B(814.797, -129.51, 9.597, 829.315, -99.029, 9.791, lead);
  B(801.71, -142.304, 9.597, 827.093, -128.979, 9.78, lead);
  B(803.713, -129.517, 9.619, 821.71, -124.468, 9.79, lead);
  B(806.549, -124.546, 9.59, 815.269, -120.083, 9.786, lead);
  for (let j = 0; j < 5; j++) {
    B(821.711, -127.312 + j * 5.536, 9.718, 824.95, -125.589 + j * 5.536, 10.113, zinc);
    B(821.824, -127.194 + j * 5.536, 10.069, 824.888, -125.657 + j * 5.536, 10.217, steel);
  }
  // The low bridge is pierced from both sides. The north mouth is beyond
  // the end of the tall stack windows. The south arch is offset to the west.
  // The exact bend inside the bridge is inferred from its footprint.
  span([781.31, -124.34], [803.78, -124.47], (w) => gateway(w, w - 2.971));
  B(781.259, -124.411, 10.307, 806.58, -119.805, 10.521, lead);
  B(781.279, -124.427, 4.459, 814.81, -119.839, 4.755, stone);
  B(781.296, -120.117, -0.125, 806.57, -119.874, 14.607, rubble);
  B(781.395, -124.343, -0.125, 798.765, -119.977, 4.563, queenston);
  B(812.164, -124.547, -0.124, 814.81, -120.116, 4.573, queenston);
  B(803.776, -124.817, -0.139, 814.833, -124.439, 4.791, rubble);
  // In-game wayfinding at the blind bend. Walking south, west is right.
  span([812.169, -124.439], [803.781, -124.439], (w) => {
    courses(0, w, 0.21, 4.435, 0, 2161);
    B(0, -0.071, 0.132, w, 0.027, 0.311, stone);
    B(0.492, -0.105, 1.413, 2.776, -0.035, 1.892, ink);
    B(0.493, -0.109, 1.851, 2.773, -0.104, 1.877, bronze);
    inscription('ANATOMY LANE', 0.624, -0.114, 1.575, 1.533, 0.128, pale);
    B(2.278, -0.114, 1.619, 2.568, -0.107, 1.654, pale);
    tri(v(2.544, -0.116, 1.548), v(2.679, -0.116, 1.637), v(2.544, -0.116, 1.728), pale);
  });
  for (let i = 0; i < 17; i++) B(798.769 + i * 0.817, -124.396, 0.138, 798.778 + i * 0.817, -120.1, 0.144, lead);
  for (let i = 0; i < 5; i++) B(798.769, -124.251 + i * 0.902, 0.138, 812.172, -124.242 + i * 0.902, 0.144, lead);
  B(781.345, -124.342, 4.757, 814.779, -120.141, 5.027, rubble);
  for (let i = 0; i < 3; i++) {
    const x = 801.331 + i * 4.063;
    B(x - 0.249, -122.39, 4.377, x + 0.25, -122.109, 4.455, graphite);
    B(x - 0.219, -122.361, 4.345, x + 0.216, -122.112, 4.382, lamp);
    emitter(v(x, -122.212, 4.038), 5.2, 11, 0xffdfac, 2);
  }
  B(798.751, -124.49, 0.052, 812.38, -120.09, 0.141, ash);
}

function gateway(w, c) {
  const r = 1.941,
    rise = 2.236;
  for (const [a, b] of [
    [0, c - r],
    [c + r, w],
  ]) {
    B(a, 0, -0.107, b, 0.408, 4.857, queenston);
    courses(a, b, 0.084, 4.826, 0, 4747 + Math.round(a * 137), true);
  }
  B(0, 0.018, 8.424, w, 0.335, 9.755, queenston);
  B(0, -0.112, 9.61, w, 0.465, 9.814, stone);
  B(0, -0.048, 4.775, w, 0.494, 4.937, stone);
  row(0, w, 0, 4.896, 8.453, Math.round(w / 2.832), 1.168, 5.336, 7.833, rubble, stone, true, 1);
  arch(c, -0.093, rise, r, 0.231, 0.196, stone, 19);
  for (const x of [c - r, c + r]) {
    const s = x < c ? -1 : 1;
    B(x, 0, 0.048, x + s * 0.264, 0.446, rise + 0.046, stone);
  }
  const at = (i, d) => v(c + r * Math.cos((i * Math.PI) / 20), d, rise + r * Math.sin((i * Math.PI) / 20));
  for (let k = 0; k < 20; k++) {
    const a = at(k, 0),
      b = at(k + 1, 0);
    quad(b, a, v(a.x, 0, 4.841), v(b.x, 0, 4.841), rubble);
    quad(a, b, at(k + 1, 0.423), at(k, 0.423), stone);
    quad(at(k, 0.423), at(k + 1, 0.423), v(b.x, 0.423, 4.846), v(a.x, 0.423, 4.846), rubble);
  }
}
