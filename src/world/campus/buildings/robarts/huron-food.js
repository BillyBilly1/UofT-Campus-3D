// 364 Huron, at Glen Morris. See clip 161 at 420–426, 633–639 s and
// 163 at 300–302 s. The completed corner differs from the planning
// elevations in its cladding, terraces and the street-level frontage.
import { V } from '../../../../engine/geometry/math.js';
import { M, group } from '../../../../engine/geometry/context.js';
import { B, quad, face } from '../../core/geometry.js';
import { emitter, place } from '../design.js';
import { panel, skin, stroke } from '../circle-west-masonry.js';
import {
  east,
  west,
  north,
  south,
  edge,
  iron,
  zinc,
  ivory,
  warm,
  teak,
  stone,
  wall,
  entry,
  cut,
  sign,
  intake,
  downlight,
} from './huron-detail.js';

const metal = new M(0x85817c, 0.287),
  dark = new M(0x252326, 0.301);
const chalk = new M(0xe3e1dc, 0.0214),
  putty = new M(0xb6b3ae, 0.0214);
const glass = new M(0xbac2bf, -6),
  balustrade = new M(0x8e9ea9, -7);
const terrazzo = new M(0xada594, 0.0214),
  oak = new M(0x9f7454, 0.0218);
const milk = new M(0xfff0da, 1.21);
const mint = new M(0x60b8b7, 0.197),
  strawberry = new M(0xa42633, 0.172);
const apple = new M(0x637430, 0.19),
  apricot = new M(0xce7c43, 0.164);
const brands = [
  [0xc94037, 'BIBIMBAP', ''],
  [0x714332, 'TOROAST', ''],
  [0xefd692, 'FRUITIE', 'CUPS'],
  [0xefe8d8, 'COCO', 'HOUSE'],
  [0x302529, 'COOKEE', 'COOKIE'],
  [0xe6dabe, 'DADA', 'GIMBAP'],
];

function vendorDiscs() {
  for (const [i, [colour, top, bottom]] of brands.entries()) {
    const x = 307.7 + i * 1.36,
      z = 3.807,
      ink = [ivory, ivory, teak, iron, warm, dark][i];
    B(x - 0.16, -0.161, z - 0.166, x + 0.16, 0, z + 0.166, iron);
    edge(x, -0.14, z, x, -0.23, z, 0.62, zinc, 28);
    edge(x, -0.225, z, x, -0.25, z, 0.602, new M(colour, 0.19), 28);
    const level = [-0.272, -0.064, -0.193, 0.032, -0.092, -0.156][i];
    sign(top, x, -0.278, z + level, i === 0 ? 0.739 : 0.83, i === 0 ? 0.122 : 0.145, ink);
    if (bottom) sign(bottom, x, -0.279, z + level - 0.181, 0.608, 0.103, i === 4 ? mint : ink);
    if (i === 0) {
      stroke(x - 0.216, -0.27, z + 0.248, x + 0.216, z + 0.248, 0.026, ivory);
      for (const s of [-1, 1]) {
        stroke(x + 0.207 * s, -0.27, z + 0.23, x + 0.103 * s, z + 0.07, 0.029, ivory);
        stroke(x + 0.103 * s, -0.27, z + 0.07, x, z + 0.044, 0.029, ivory);
      }
      for (const u of [-0.076, 0.057, 0.138]) stroke(x + u, -0.27, z + 0.276, x + u - 0.033, z + 0.388, 0.021, ivory);
    } else if (i === 2) {
      // Fruit cup and a bent straw.
      for (const s of [-1, 1]) stroke(x + s * 0.14, -0.27, z + 0.014, x + s * 0.181, z + 0.278, 0.023, teak);
      stroke(x - 0.183, -0.27, z + 0.276, x + 0.19, z + 0.276, 0.029, teak);
      stroke(x - 0.143, -0.27, z + 0.012, x + 0.143, z + 0.012, 0.031, teak);
      stroke(x + 0.014, -0.27, z + 0.221, x + 0.065, z + 0.42, 0.022, dark);
      stroke(x + 0.065, -0.27, z + 0.42, x + 0.139, z + 0.438, 0.022, dark);
      for (const [dx, h, m] of [
        [-0.061, 0.173, strawberry],
        [0.081, 0.168, apple],
        [0, 0.092, apricot],
      ])
        edge(x + dx, -0.253, z + h, x + dx, -0.267, z + h, 0.064, m, 7);
    } else if (i === 4) {
      edge(x, -0.254, z + 0.227, x, -0.278, z + 0.227, 0.16, apricot, 13);
      for (const [dx, h] of [
        [-0.081, 0.201],
        [0.078, 0.184],
        [0.037, 0.29],
        [-0.057, 0.304],
      ])
        edge(x + dx, -0.279, z + h, x + dx, -0.287, z + h, 0.022, teak, 5);
    } else if (i === 5) {
      for (let k = -2; k <= 2; k++) {
        const u = x + k * 0.149;
        edge(u, -0.252, z + 0.197, u, -0.261, z + 0.197, 0.092, iron, 9);
        edge(u, -0.261, z + 0.197, u, -0.27, z + 0.197, 0.079, ivory, 9);
        edge(u, -0.27, z + 0.197, u, -0.277, z + 0.197, 0.042, teak, 8);
      }
      stroke(x - 0.351, -0.26, z + 0.067, x + 0.354, z + 0.067, 0.023, dark);
    }
    downlight(x, -0.731, 4.711, 3.94, i % 2 ? 5 : 0);
  }
  // Small menu cards have borders, thumbnails and raised holders. The
  // lettering on the actual posters is too small to resolve in the clip.
  for (let i = 0; i < 13; i++) {
    const x = 310.009 + (i % 7) * 0.417,
      z = 1.154 + Math.floor(i / 7) * 0.548 + (i % 3) * 0.047;
    const ink = new M(brands[(i * 7 + 1) % 6][0], 0.118);
    B(x, -0.092, z, x + 0.328, -0.057, z + 0.437, ivory);
    panel(x + 0.02, x + 0.31, -0.1, z + 0.123, z + 0.408, ink);
    edge(x + 0.161, -0.102, z + 0.261, x + 0.161, -0.112, z + 0.261, 0.1, ivory, 10);
    edge(x + 0.161, -0.111, z + 0.261, x + 0.161, -0.122, z + 0.261, 0.077, i % 2 ? apricot : teak, 9);
    for (const [u, v] of [
      [0.139, 0.243],
      [0.197, 0.25],
      [0.145, 0.297],
    ])
      panel(x + u - 0.021, x + u + 0.021, -0.123, z + v - 0.016, z + v + 0.016, i % 2 ? strawberry : apple);
    for (let j = 0; j < 2; j++)
      panel(x + 0.024, x + 0.253 - j * 0.074, -0.099, z + 0.027 + j * 0.036, z + 0.043 + j * 0.036, dark);
  }
  const cone = new M(0xc78542),
    berry = new M(0xc04a6a);
  edge(310.56, -0.139, 1.912, 310.56, -0.139, 2.47, 0.024, cone, 10, 0.21);
  edge(310.56, -0.095, 2.615, 310.56, -0.203, 2.615, 0.319, berry, 16);
  edge(310.52, -0.191, 2.71, 310.52, -0.213, 2.71, 0.164, new M(0xe08794), 14);
  B(310.364, -0.228, 2.211, 310.756, -0.172, 2.34, new M(0x293851, 0.26));
  sign('KAWARTHA', 310.561, -0.24, 2.265, 0.357, 0.05, ivory);
}

// A real open leaf. The remaining sidelight, mullions and the fixed
// glazing meet the opening, with no room card or glass across its path.
function shop() {
  east(305.27, () => {
    skin(306.77, 315.84, -0.04, 4.841, metal, [cut(308.47, 2.12, 0.17, 3.001), cut(314.827, 1.137, 0.17, 2.819)]);
    for (let u = 306.89; u < 315.8; u += 0.216) {
      const base = u > 307.35 && u < 309.58 ? 3.003 : u > 314.2 && u < 315.48 ? 2.826 : 0.17;
      B(u, -0.027, base, u + 0.017, 0.005, 4.791, zinc);
    }
    B(306.58, -1.073, 4.676, 315.96, 0.11, 4.868, dark);
    B(306.55, -1.114, 4.729, 315.99, -1.065, 4.942, iron);
    vendorDiscs();
    for (let u = 306.639; u < 315.934; u += 0.109)
      face(new V(u, -1.061, 4.671), new V(0, 1.13), new V(0.01, 0), zinc);
    for (const x of [307.417, 308.986, 309.526]) B(x - 0.04, -0.092, 0.172, x + 0.04, 0.103, 2.99, dark);
    panel(309.006, 309.52, 0, 0.31, 2.376, glass);
    panel(307.412, 309.526, 0, 2.369, 2.998, glass);
    B(308.96, -0.048, 0.169, 309.551, 0.093, 0.31, dark);
    B(307.37, -0.064, 2.322, 309.562, 0.119, 2.398, dark);
    place(new V(307.427, -0.05), new V(-0.218, -0.97595), () => {
      panel(0, 1.37, 0, 0.243, 2.291, glass);
      for (const x of [0, 1.37]) B(x - 0.035, -0.04, 0.215, x + 0.035, 0.04, 2.31, dark);
      for (const z of [0.251, 1.106, 2.269]) B(0, -0.041, z - 0.038, 1.37, 0.041, z + 0.038, dark);
      edge(1.224, -0.107, 0.858, 1.224, -0.107, 1.399, 0.016, zinc);
      for (const z of [0.91, 1.347]) edge(1.224, -0.107, z, 1.224, 0.087, z, 0.016, zinc);
      B(0.294, -0.034, 1.27, 1.036, -0.019, 2.06, new M(0x923a2e));
      edge(0.667, -0.042, 1.72, 0.667, -0.055, 1.72, 0.23, new M(0xd78149), 14);
    });
    B(314.241, 0.014, 0.174, 315.407, 0.132, 2.264, dark);
    panel(314.236, 315.416, 0.02, 2.218, 2.84, new M(0xeecb9c, -1.28));
    B(314.22, -0.086, 2.169, 315.432, 0.068, 2.269, dark);
    intake(313.42, 0, 2.22, 0.223, 0.268, ivory);
    sign('364', 314.819, -0.023, 2.438, 0.397, 0.161, iron);
  });
  south(306.77, () => {
    B(286.49, -0.01, -0.048, 288.01, 0.129, 4.79, metal);
    B(304.944, -0.01, -0.048, 305.292, 0.124, 4.79, metal);
    const w = (304.944 - 288.01) / 12;
    for (let j = 0; j < 12; j++) {
      const a = 288.01 + w * j;
      panel(a, a + w, 0.017, 0.398, 4.194, glass);
      B(a - 0.046, -0.054, 0.19, a + 0.046, 0.135, 4.188, dark);
      B(a, -0.036, 0.17, a + w, 0.134, 0.413, dark);
      for (const z of [2.5, 3.48]) B(a, -0.048, z, a + w, 0.079, z + 0.061, dark);
      if (j % 2 === 0) {
        B(a, -1.4, 4.26, a + 0.072, 0, 4.65, dark);
        B(a + 0.23, -0.836, 4.568, a + 1.89, -0.739, 4.62, milk);
      }
    }
    B(287.89, -0.14, 4.138, 305.311, 0.152, 4.806, dark);
    B(286.431, -1.473, 4.586, 305.282, 0.137, 4.856, metal);
    B(286.4, -1.509, 4.534, 305.34, -1.385, 4.938, dark);
    for (const [x, i] of [
      [290.196, 1],
      [293.144, 2],
      [295.987, 4],
      [298.9, 0],
      [301.93, 3],
      [304.02, 5],
    ]) {
      const [ink, txt] = brands[i];
      B(x - 0.869, -0.218, 3.41, x + 0.869, 0.09, 3.916, new M(ink, 0.34));
      sign(txt, x, -0.231, 3.579, 1.333, 0.18, [2, 3, 5].includes(i) ? iron : milk);
      emitter(new V(x, -0.631, 4.198), 4.1, 4, 0xffdfb9);
    }
  });
  // East vestibule and the Glen Morris windows look into the same room.
  B(286.49, 306.765, 0.053, 305.283, 315.84, 0.19, terrazzo);
  B(286.49, 306.765, 4.233, 305.283, 315.84, 4.831, ivory);
  B(286.49, 306.78, 0.147, 286.65, 315.84, 4.262, metal);
  B(286.55, 315.641, 0.147, 305.287, 315.84, 4.279, metal);
  B(303.78, 313.83, 0.188, 305.27, 314.01, 4.28, dark);
  B(303.74, 313.934, 0.18, 303.884, 315.742, 4.28, dark);
  for (let j = 0; j < 6; j++) {
    const a = 286.747 + j * 2.802;
    const tile = new M(brands[j][0], 0.175);
    B(a, 312.664, 0.192, a + 2.741, 313.335, 1.148, oak);
    B(a - 0.023, 312.592, 1.134, a + 2.77, 313.439, 1.226, stone);
    B(a, 313.014, 1.181, a + 0.106, 315.69, 4.232, teak);
    B(a + 0.109, 313.067, 2.376, a + 2.756, 315.67, 3.948, tile);
    B(a + 0.216, 312.972, 2.507, a + 2.64, 313.083, 3.269, milk);
    B(a + 0.213, 314.915, 0.196, a + 2.732, 315.671, 1.172, zinc);
    B(a + 0.647, 315.149, 1.168, a + 2.373, 315.631, 1.619, dark);
    B(a + 2.03, 312.78, 1.208, a + 2.357, 312.993, 1.546, dark);
    panelMenu(a, j);
    for (let k = 0; k < 4; k++) B(a + 0.238 + k * 0.648, 312.644, 0.259, a + 0.262 + k * 0.648, 312.669, 1.135, teak);
    sign(brands[j][1], a + 1.391, 313.048, 3.517, 1.693, 0.228, [2, 3, 5].includes(j) ? iron : ivory);
    serving(a, j, tile);
    for (const y of [308.502, 311.659]) {
      B(a + 0.395, y - 0.084, 4.154, a + 2.423, y + 0.084, 4.234, milk);
      if (y > 310 || j % 2 === 1) emitter(new V(a + 1.395, y, 3.836), 5.43, 21, 0xffe1b5);
    }
  }
  east(286.663, () => {
    B(309.732, -0.043, 0.191, 310.847, 0.034, 2.502, dark);
    B(309.822, -0.059, 0.213, 310.755, 0.005, 2.415, oak);
    sign('STAFF', 310.289, -0.074, 1.824, 0.416, 0.104, ivory);
    B(310.588, -0.109, 1.157, 310.739, -0.054, 1.203, iron);
    B(307.302, -0.157, 0.196, 308.559, -0.009, 1.851, teak);
    intake(307.936, -0.174, 0.491, 0.958, 0.559, metal);
    for (const z of [1.967, 2.716]) B(307.293, -0.264, z, 308.571, 0.012, z + 0.076, oak);
    sign('364 HURON', 311.509, -0.058, 3.171, 4.137, 0.445, teak);
    for (let j = 0; j < 5; ++j) {
      const c = 307.397 + j * 0.258;
      edge(c, -0.134, 2.04, c, -0.134, 2.284, 0.067, ivory, 8, 0.092);
    }
  });
  // The left end is the open approach. Avoid placing a chair on the door axis.
  for (const x of [288.12, 291.53, 294.94, 298.35, 301.76]) {
    B(x - 0.496, 307.295, 0.946, x + 0.496, 308.261, 1.012, oak);
    B(x - 0.066, 307.62, 0.18, x + 0.066, 307.939, 0.944, dark);
    B(x - 0.321, 307.497, 0.18, x + 0.321, 308.063, 0.25, dark);
    for (const s of [-1, 1]) {
      const m = x + s * 0.81;
      B(m - 0.218, 307.561, 0.617, m + 0.218, 308.008, 0.679, teak);
      B(m + s * 0.18, 307.598, 0.748, m + s * 0.221, 307.966, 1.149, dark);
      for (const v of [-0.171, 0.171])
        for (const u of [-0.156, 0.156])
          B(
            m + u - 0.018,
            307.786 + v - 0.02,
            0.188,
            m + u + 0.019,
            307.786 + v + 0.021,
            s * u > 0 ? 1.049 : 0.624,
            dark,
          );
    }
  }
  B(286.42, 302.42, 0.115, 308.68, 306.745, 0.18, stone);
  B(305.294, 306.745, 0.115, 308.71, 315.777, 0.182, stone);
  for (let x = 286.51; x < 308.33; x += 1.493) B(x, 302.431, 0.18, x + 0.013, 306.721, 0.186, zinc);
  for (let y = 307.1; y < 315.77; y += 1.384) B(305.313, y, 0.18, 308.713, y + 0.015, 0.189, zinc);
}

// Stationary equipment in the open food hall. The pass between the
// service counter and the loose seating stays completely clear.
function serving(a, j, tile) {
  const u = a + 2.188;
  B(u - 0.247, 312.764, 1.481, u + 0.247, 312.918, 1.794, dark);
  panel(u - 0.218, u + 0.218, 312.751, 1.511, 1.768, new M(0xafb99f, -1.31));
  for (let k = 0; k < 3; k++)
    panel(u - 0.177, u + 0.073 + k * 0.047, 312.739, 1.56 + k * 0.059, 1.572 + k * 0.059, teak);
  B(a + 0.274, 312.693, 1.22, a + 0.671, 313.038, 1.29, tile);
  for (const x of [a + 0.391, a + 0.557]) {
    const n = 2 + (j % 3);
    edge(x, 312.861, 1.284, x, 312.861, 1.396 + 0.041 * n, 0.057, ivory, 8, 0.078);
    for (let t = 0; t < n; t++) edge(x, 312.861, 1.383 + t * 0.041, x, 312.861, 1.399 + t * 0.041, 0.081, tile, 8);
  }
  for (const z of [1.33, 1.87]) B(a + 0.261, 315.107, z, a + 2.576, 315.614, z + 0.064, metal);
  for (let k = 0; k < 6; k++) {
    const x = a + 0.392 + k * 0.369;
    B(x, 315.261, 1.926, x + 0.267, 315.537, 2.213, brands[(k + j) % 6][0]);
    panel(x + 0.036, x + 0.231, 315.253, 2.021, 2.121, ivory);
  }
  if (j % 2) {
    B(a + 1.463, 314.877, 0.198, a + 2.486, 315.617, 2.298, zinc);
    for (const y of [a + 1.516, a + 2.003]) {
      B(y, 314.822, 0.419, y + 0.426, 314.894, 2.229, metal);
      edge(y + 0.385, 314.781, 0.968, y + 0.385, 314.781, 1.472, 0.023, iron);
    }
  } else {
    B(a + 0.764, 312.706, 1.224, a + 1.773, 313.231, 1.317, metal);
    panel(a + 0.799, a + 1.743, 312.719, 1.319, 1.742, glass);
    for (const x of [a + 0.788, a + 1.757]) B(x - 0.018, 312.693, 1.297, x + 0.018, 313.206, 1.777, zinc);
    B(a + 0.75, 312.685, 1.754, a + 1.795, 313.238, 1.82, metal);
    for (let k = 0; k < 3; k++) {
      const x = a + 0.964 + k * 0.297;
      edge(x, 312.936, 1.303, x, 312.936, 1.397, 0.096, ivory, 9, 0.126);
      edge(x, 312.936, 1.395, x, 312.936, 1.432, 0.108, k % 2 ? apple : apricot, 9, 0.086);
    }
  }
}

function panelMenu(a, j) {
  south(312.94, () => {
    for (let k = 0; k < 3; k++) {
      const u = a + 0.312 + k * 0.73;
      panel(u, u + 0.598, 0, 2.81, 3.186, new M(brands[(k + j) % 6][0], 0.29));
      for (let m = 0; m < 3; m++) panel(u, u + 0.404 + m * 0.057, 0, 2.587 + m * 0.065, 2.615 + m * 0.065, dark);
    }
  });
}

function terraceRail(l, r, z) {
  const count = Math.ceil((r - l) / 1.34);
  B(l, -0.045, z + 0.99, r, 0.045, z + 1.049, dark);
  B(l, -0.023, z + 0.038, r, 0.023, z + 0.099, dark);
  for (let i = 0; i <= count; i++) {
    const x = l + ((r - l) * i) / count;
    B(x - 0.031, -0.04, z, x + 0.031, 0.04, z + 1.031, dark);
    if (i < count) panel(x + 0.031, x + (r - l) / count - 0.031, 0, z + 0.093, z + 0.996, balustrade);
  }
}

function upperFloors() {
  const fixed = { trim: dark, count: 2, split: 0, sill: false, depth: 0.105 };
  south(306.825, () => {
    const panes = [289.62, 293.74, 297.61, 301.68, 303.896].map((x, i) =>
      cut(x, i === 4 ? 0.72 : 1.812, 5.44, 7.213, { ...fixed, count: i === 4 ? 1 : 2 }),
    );
    wall(286.51, 305.272, 4.803, 7.821, putty, panes, 276);
    terraceRail(286.58, 305.19, 7.831);
  });
  east(305.27, () => {
    wall(
      306.824,
      315.793,
      4.78,
      7.82,
      putty,
      [
        cut(308.81, 0.559, 5.298, 7.273, { ...fixed, count: 1 }),
        cut(310.41, 0.67, 5.383, 7.263, { ...fixed, count: 1 }),
        cut(313.049, 1.956, 5.317, 7.358, fixed),
      ],
      234,
    );
    terraceRail(306.87, 315.76, 7.831);
    intake(315.017, -0.009, 6.972, 0.51, 0.34, dark);
  });
  north(315.811, () => wall(-305.27, -286.51, 4.781, 7.852, putty));
  west(286.51, () => {
    wall(-315.831, -306.79, 4.715, 7.88, putty, [cut(-310.208, 2.51, 5.56, 7.061, fixed)], 66);
    intake(-314.24, -0.016, 5.352, 1.739, 1.587);
  });
  B(286.487, 306.772, 7.73, 305.299, 315.868, 7.834, dark);
  south(307.982, () => {
    const openings = [290.11, 295.39, 300.84].map((x) => entry(x, 1.806, 7.85, 9.997, fixed));
    wall(
      286.51,
      303.818,
      7.827,
      10.795,
      chalk,
      [...openings, cut(298.06, 0.62, 8.26, 9.964, { ...fixed, count: 1 })],
      262,
    );
    terraceRail(286.53, 303.8, 10.904);
  });
  east(303.812, () => {
    wall(
      307.982,
      315.812,
      7.827,
      10.778,
      chalk,
      [entry(309.81, 1.705, 7.85, 10.011, fixed), cut(313.441, 1.847, 8.502, 10.239, fixed)],
      16,
    );
    terraceRail(308.003, 315.807, 10.904);
  });
  north(315.81, () => {
    wall(-303.817, -286.51, 7.82, 10.8, chalk);
    terraceRail(-303.79, -286.55, 10.904);
  });
  west(286.51, () => {
    wall(-315.818, -307.979, 7.828, 10.8, chalk, [cut(-310.889, 1.984, 8.59, 10.13, fixed)], 1);
    terraceRail(-315.781, -308.01, 10.904);
  });
  B(286.46, 307.94, 10.728, 303.875, 315.878, 10.91, dark);
  // Stair head, roof vents and the stepped back box on the actual lot.
  B(291.19, 311.974, 10.904, 296.876, 315.819, 13.72, chalk);
  B(291.112, 311.923, 13.69, 296.945, 315.888, 13.84, zinc);
  for (let i = 0; i < 4; i++) {
    const x = 298.04 + i * 0.652;
    edge(x, 314.25, 10.91, x, 314.25, 11.89, 0.196, zinc, 8);
    edge(x, 314.25, 11.851, x, 314.25, 11.947, 0.269, dark, 8);
  }
}

function laneSuite() {
  // The detached lane suite is shown in the City's 2021 plan, pp.35–39.
  // The bevel preserves the sight line at its south-west corner.
  const brick = new M(0x9c765d, 0.0215);
  const openings = { trim: iron, count: 2, split: 0 };
  west(271.46, () =>
    wall(
      -315.57,
      -308.43,
      -0.05,
      6.459,
      brick,
      [
        entry(-309.517, 1.11, 0.17, 2.459),
        cut(-313.07, 2.339, 0.846, 2.537, openings),
        cut(-311.955, 5.26, 3.494, 5.143, { ...openings, count: 5 }),
      ],
      731,
    ),
  );
  south(306.97, () =>
    wall(
      273.01,
      279.1,
      -0.09,
      6.465,
      brick,
      [cut(275.12, 1.515, 0.927, 2.497, openings), cut(275.978, 2.549, 4.13, 4.885, openings)],
      732,
    ),
  );
  const d = new V(1.55, -1.46);
  place(new V(271.46, 308.43), d.unit(), () => wall(0, d.len(), -0.086, 6.47, brick));
  north(315.57, () => wall(-279.1, -271.46, -0.05, 6.47, metal));
  east(279.1, () =>
    wall(
      306.97,
      315.57,
      -0.05,
      6.463,
      metal,
      [cut(310.75, 2.16, 3.44, 5.41, openings), entry(313.07, 1.4, 0.171, 2.47)],
      734,
    ),
  );
  B(273.008, 306.959, 6.396, 279.141, 315.615, 6.499, zinc);
  B(271.431, 308.43, 6.396, 273.006, 315.615, 6.499, zinc);
  const a = new V(271.43, 308.43, 6.499),
    b = new V(273.009, 306.952, 6.499),
    c = new V(273.009, 308.43, 6.499);
  quad(a, b, c, c, zinc);
  edge(a.x, a.y, 6.453, b.x, b.y, 6.453, 0.069, zinc, 5);
}

export function foodHall() {
  group('364 Huron / Glen Morris food hall, street doors and roof terraces');
  shop();
  upperFloors();
  laneSuite();
}
