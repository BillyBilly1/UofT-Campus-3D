// #170 949–1069 s and #171 13–55 s. The May walk is eastbound on the
// north sidewalk. McDonald's is the last unit, adjacent to the boarded lot.
import {
  track,
  notice,
  casework,
  M,
  B,
  X,
  Y,
  v,
  rod,
  quad,
  panel,
  group,
  place,
  room,
  screen,
  inscription,
  lightbox,
  table,
  menu,
  till,
  shelf,
  pendant,
  boxGarden,
  red,
  navy,
  white,
  lit,
  porcelain,
  black,
  iron,
  zinc,
  stone,
  lead,
  cream,
  oak,
  maple,
  brass,
  pale,
  green,
  ash,
  lightGold,
  glazing,
  door,
  emitter,
  lamp,
  rail,
  pewter,
  opening,
  pair,
} from './fittings.js';
const blue = new M(0x1364a9, 0.3),
  dark = new M(0x273139, 0.39),
  bronze = new M(0x795a3e, 0.46);
function disc(x, y, z, r, m) {
  rod(v(x, y, z), v(x, y + 0.046, z), r, m, 24);
}
// The west wing of 220 has display windows under the burgundy canvas.
// The entrance and lower portico remain part of the original hotel model.
export function sonestaWindow(a, b, k, east) {
  const wine = new M(0x832d28, 0.183),
    centre = (a + b) / 2;
  const left = v(a, -1.516, 3.098),
    right = v(b, -1.516, 3.098),
    tl = v(a, 0.106, 4.742),
    tr = v(b, 0.106, 4.742);
  quad(left, right, tr, tl, wine);
  const under = v(0, 0, 0.048);
  quad(tl.sub(under), tr.sub(under), right.sub(under), left.sub(under), wine);
  B(a, -1.549, 2.86, b, -1.48, 3.104, wine);
  B(a, -1.561, 2.871, b, -1.531, 2.907, white);
  for (const x of [a + 0.044, b - 0.044]) {
    const p = v(x, -1.55, 3.104);
    rod(p, v(x, 0.111, 4.785), 0.023, white, 6);
    rod(p, v(x, 0.11, 2.793), 0.027, iron, 5);
    quad(p, v(x, 0.101, 4.731), v(x, 0.101, 2.944), v(x, -1.55, 2.911), wine);
    B(x - 0.037, -1.521, 2.838, x + 0.037, 0.07, 2.907, bronze);
  }
  B(a, -0.048, 2.824, b, 0.349, 2.991, bronze);
  track(a + 0.119, b - 0.092, -0.923, 3.341, 3, 0.28);
  for (let j = 0; j < 5; j++) {
    const x = a + 0.143 + ((b - a - 0.319) * j) / 4;
    rod(v(x, -1.497, 3.139), v(x, 0.084, 4.741), 0.014, bronze, 5);
  }
  const rose = new M(0xad7564, 0.0216);
  for (let j = 0; j < 2; j++) {
    const x = a + (j * (b - a)) / 2;
    B(x + 0.094, 0.421, 4.22, x + 0.336, 0.867, 7.046, j % 2 ? bronze : wine);
    B(x + 0.578, 0.623, 4.696, x + 1.554, 1.113, 4.839, oak);
    rod(v(x + 0.993, 0.83, 4.822), v(x + 0.993, 0.83, 5.383), 0.047, brass, 6);
    rod(v(x + 0.993, 0.83, 5.228), v(x + 0.993, 0.83, 5.591), 0.199, cream, 9, 0.117);
    B(x + 0.916, 0.681, 4.062, x + 1.14, 0.863, 4.747, bronze);
    B(x + 0.534, 0.523, 6.977, x + 1.446, 0.69, 7.046, lamp);
  }
  for (let j = 0; j < 7; j++) B(a - 0.329, -0.199, 0.38 + j * 0.975, a - 0.065, -0.171, 0.415 + j * 0.975, rose);
  if (k === 1) {
    notice(b - 0.89, 0.078, 1.088, 0.631, 0.812);
    B(a + 0.347, 2.231, 0.269, b - 0.391, 2.961, 1.157, bronze);
    B(a + 0.217, 2.164, 1.13, b - 0.301, 3.084, 1.213, cream);
    for (let j = 0; j < 6; j++) {
      const x = a + 0.517 + j * 0.498;
      B(x, 2.336, 1.201, x + 0.226, 2.596, 1.539, j % 2 ? rose : wine);
    }
    return;
  }
  for (const x of [a + 0.44, b - 0.44]) {
    B(x - 0.051, -0.141, 2.766, x + 0.051, -0.013, 2.828, lamp);
    pendant(x, 0.937, 3.462);
  }
  if (!east) {
    B(a + 0.047, 0.26, 0.183, b - 0.041, 0.991, 0.511, bronze);
    B(a + 0.061, 0.881, 0.511, b - 0.063, 0.993, 2.801, white);
    for (let j = 0; j < 3; j++) {
      const z = 0.614 + j * 0.627;
      B(a + 0.086, 0.374, z, b - 0.082, 0.913, z + 0.041, zinc);
      for (let t = 0; t < 4; t++) {
        const x = a + 0.346 + t * 0.931;
        const body = [pewter, cream, bronze, oak, rose, dark][(3 * t + 2 * j + k) % 6];
        B(x, 0.467, z + 0.041, x + 0.466, 0.76, z + 0.173, body);
        rod(v(x + 0.247, 0.59, z + 0.176), v(x + 0.247, 0.59, z + 0.412), 0.148, body, 10, 0.087);
        B(x + 0.132, 0.433, z + 0.131, x + 0.281, 0.492, z + 0.197, cream);
        B(x + 0.046, 0.454, z + 0.045, x + 0.389, 0.485, z + 0.069, bronze);
        rod(v(x + 0.247, 0.59, z + 0.422), v(x + 0.247, 0.59, z + 0.447), 0.098, brass, 9);
      }
    }
  } else {
    B(a + 0.132, 1.331, 0.266, b - 0.145, 2.002, 0.656, green);
    B(a + 0.163, 1.939, 0.632, b - 0.167, 2.014, 1.148, green);
    table(centre, 0.928, 0.252);
  }
  emitter(v(centre, 0.79, 2.434), 3.687, 24, 0xffd7b2, 2);
}
function flowers(x, y, width = 1.115) {
  boxGarden(x - width / 2, x + width / 2, y, zinc);
  for (let i = 0; i < 14; i++) {
    const a = x + width * (0.419 * Math.sin(i * 5.722)),
      d = y + 0.223 + 0.15 * Math.cos(2.613 * i);
    const h = 0.974 + 0.198 * Math.sin(i * 0.97);
    const tip = v(a, d, h);
    rod(v(x + (a - x) * 0.67, y + 0.234, 0.742), tip, 0.013, green, 4);
    rod(tip, v(a, d, h + 0.09), 0.071, i % 5 === 1 ? white : red, 6, 0.053);
    if (i % 2) rod(v(a, d, 0.939), v(a + 0.086 * Math.cos(i), d, h + 0.319), 0.008, bronze, 4);
  }
}
export function museumLobby() {
  const limestone = new M(0xd0bda2, 0.0216),
    frost = new M(0x94b8c5, 0.226);
  room(0, 8.429, 6.773, 5.406, white);
  screen(0.451, 8.17, 6.649, 4, 2, iron, 0.229, 0.315);
  B(0.414, 0.048, 3.012, 8.187, 0.413, 3.396, lead);
  inscription('MUSEUM DENTAL', 1.536, 0.013, 3.049, 5.61, 0.297, lit);
  for (const x of [0.56, 2.479, 6.344]) {
    panel(x, x + 1.742, 0.292, 0.311, 2.057, frost);
    panel(x, x + 1.742, 0.296, 3.411, 4.816, frost);
    B(x + 0.113, 0.311, 1.624, x + 1.546, 0.478, 1.707, white);
  }
  till(0.972, 4.349, 3.773, porcelain);
  for (const [x, w] of [
    [0.656, 1.429],
    [2.583, 1.509],
    [6.479, 1.447],
  ]) {
    inscription('MUSEUM', x, 0.181, 1.863, w, 0.113, lead);
    for (let i = 0; i < 4; i++) panel(x, x + w, 0.206, 1.717 + i * 0.031, 1.732 + i * 0.031, porcelain);
    B(x + 0.043, 0.391, 4.293, x + w, 0.673, 4.366, lamp);
  }
  notice(4.658, 0.493, 1.714, 0.327, 0.351);
  B(0.431, 0.673, 2.893, 8.224, 5.127, 3.029, white);
  track(0.831, 7.837, 0.863, 2.863, 7, 0.193);
  B(0.815, 5.076, 1.64, 4.261, 5.326, 2.652, frost);
  inscription('MUSEUM DENTAL', 1.097, 5.038, 2.031, 2.746, 0.228, white);
  for (let i = 0; i < 3; i++) {
    const x = 5.482 + i * 0.822;
    B(x, 2.826, 0.568, x + 0.701, 3.536, 0.722, frost);
    B(x, 3.441, 0.629, x + 0.695, 3.616, 1.394, frost);
    for (const s of [0.072, 0.583]) B(x + s, 2.913, 0.183, x + s + 0.039, 3.396, 0.578, bronze);
  }
  B(0, -0.17, 5.322, 8.491, 0.451, 6.926, limestone);
  room(8.41, 14.82, 6.781, 5.598, bronze);
  screen(9.422, 13.659, 4.392, 3, 1, dark, 1.364, 0.244);
  B(8.427, -1.663, 3.846, 14.728, 1.72, 4.367, lead);
  B(8.43, -1.692, 3.853, 14.721, -1.646, 3.914, brass);
  inscription('MUSEUM HOUSE', 9.864, -1.708, 3.975, 3.276, 0.236, lit);
  for (let i = 0; i < 6; i++) {
    const u = 8.781 + i * 1.066;
    for (const d of [-1.171, -0.387, 0.648]) rod(v(u, d, 3.799), v(u, d, 3.848), 0.048, lamp, 7);
  }
  B(8.407, -0.193, 4.369, 14.82, 1.542, 6.822, lead);
  for (let j = 0; j < 12; j++) B(8.54 + j * 0.512, -0.218, 4.434, 8.571 + j * 0.512, -0.131, 6.803, iron);
  till(12.248, 14.429, 4.12, white);
  B(9.496, 1.052, 0.205, 13.443, 2.603, 0.233, dark);
  B(9.597, 3.191, 0.19, 10.498, 4.761, 0.604, oak);
  B(9.528, 3.226, 0.421, 9.703, 4.769, 1.298, bronze);
  for (let j = 0; j < 12; j++) {
    const x = 9.602 + j * 0.327;
    B(x, 5.32, 0.209, x + 0.049, 5.519, 3.936, oak);
    if (j % 3 === 2) rod(v(x, 2.7, 2.422), v(x, 2.7, 4.019), 0.038, brass, 6);
  }
  for (const x of [12.74, 13.41, 14.108]) B(x - 0.049, 3.941, 1.27, x + 0.191, 4.139, 1.777, lead);
  for (const [a, b] of [
    [0.004, 0.509],
    [8.152, 9.389],
    [13.633, 14.827],
  ]) {
    B(a, -0.221, 0.134, b, 1.568, 6.871, limestone);
    for (let j = 0; j < 9; j++) B(a, -0.241, 0.374 + 0.753 * j, b, -0.201, 0.388 + 0.753 * j, pewter);
    if (a < 1) continue;
    const x = (a + b) / 2;
    flowers(x, -0.798, 1.087);
    B(x - 0.173, -0.309, 2.113, x + 0.171, -0.229, 3.292, iron);
    B(x - 0.162, -0.383, 2.142, x + 0.163, -0.293, 3.26, lamp);
    for (let j = 0; j < 23; j++)
      B(x - 0.168, -0.402, 2.159 + 0.049 * j, x + 0.169, -0.277, 2.175 + 0.049 * j, zinc);
    if (a > 13) inscription('206', x - 0.356, -0.249, 1.524, 0.716, 0.324, dark);
    emitter(v(x, -0.521, 2.63), 3.68, 29, 0xffbb86, 2);
  }
}
function arches(c, y, z, w, h, m) {
  for (const side of pair) {
    const a = (t) => v(c + w * 0.25 * (side + Math.cos(t)), y, z + h * Math.sin(t));
    for (let i = 0; i < 12; i++) rod(a((i * Math.PI) / 12), a(((i + 1) * Math.PI) / 12), w * 0.048, m, 7);
  }
}
function restaurant() {
  room(18.6, 29.52, 4.84, 5.51, oak);
  screen(18.71, 29.36, 4.79, 6, 3, zinc, 0.17, 0.19);
  till(19.12, 26.01, 3.81, lead);
  track(19.028, 29.043, 1.839, 4.74, 8, 0.237);
  B(19.349, 1.039, 3.379, 23.061, 1.814, 3.56, oak);
  for (const x of [19.53, 22.891]) rod(v(x, 1.487, 3.52), v(x, 1.487, 4.78), 0.032, iron, 6);
  for (let i = 0; i < 25; i++) {
    const x = 19.216 + i * 0.262;
    B(x, 3.769, 0.289, x + 0.176, 3.826, 1.073, i % 3 ? oak : maple);
  }
  for (let j = 0; j < 8; j++) {
    const x = 19.443 + 0.404 * j;
    B(x, 4.117, 1.166, x + 0.256, 4.441, 1.367, red);
    for (let i = 0; i < 4; i++)
      B(x + 0.043 + 0.055 * i, 4.173, 1.356, x + 0.086 + 0.055 * i, 4.228, 1.457 + 0.076 * Math.sin(i), lightGold);
    rod(v(x + 0.154, 3.995, 1.164), v(x + 0.154, 3.995, 1.406), 0.067, cream, 7, 0.091);
    rod(v(x + 0.157, 3.994, 1.398), v(x + 0.157, 3.994, 1.443), 0.094, white, 8);
  }
  for (let i = 0; i < 4; i++) menu(19.23 + i * 1.71, 5.39, 2.16, 1.63, 1.21);
  for (let i = 0; i < 2; i++) {
    table(20.04 + i * 2.37, 1.41);
    pendant(20.04 + i * 2.37, 1.41, 3.46);
  }
  for (let i = 0; i < 2; i++) {
    const u = 26.29 + i * 1.37;
    B(u, 0.72, 0.21, u + 0.749, 1.19, 2.39, white);
    B(u + 0.042, 0.659, 0.86, u + 0.711, 0.793, 2.239, black);
    panel(u + 0.096, u + 0.653, 0.648, 1.09, 2.12, lit);
    panel(u + 0.102, u + 0.64, 0.642, 1.8, 2.018, red);
    for (let j = 0; j < 6; j++) {
      const x = u + 0.117 + (j % 2) * 0.244,
        z = 1.131 + 0.196 * Math.floor(j / 2);
      panel(x, x + 0.222, 0.639, z, z + 0.172, j % 2 ? lightGold : porcelain);
      rod(v(x + 0.104, 0.611, z + 0.081), v(x + 0.104, 0.637, z + 0.081), 0.062, j % 3 ? red : maple, 7);
    }
    B(u + 0.398, 0.559, 0.677, u + 0.683, 0.854, 0.955, iron);
    panel(u + 0.451, u + 0.62, 0.547, 0.766, 0.912, ash);
  }
  B(18.63, -0.113, 2.846, 29.48, 0.19, 3.783, dark);
  inscription('MCDONALDS', 21.483, -0.208, 3.059, 6.106, 0.547, lit);
  arches(19.961, -0.216, 2.924, 1.187, 0.842, lit);
  rod(v(23.414, -0.233, 3.493), v(23.462, -0.233, 3.652), 0.027, lit, 5);
  for (let j = 0; j < 23; j++) {
    const x = 18.711 + j * 0.451;
    B(x, -0.17, 2.783, x + 0.428, 0.166, 2.84, red);
  }
  const yellow = new M(0xffc312, 1.196);
  // Double-sided blade above the timber benches. Local X on the west
  // face points south, as seen while approaching from Museum House.
  B(27.886, -1.481, 3.164, 28.012, 0.192, 4.474, dark);
  for (const t of pair) {
    place(v(27.949 + 0.058 * t, -0.813), Y.scale(t), () => {
      B(-0.619, -0.044, 3.221, 0.619, 0.024, 4.427, red);
      arches(0, -0.108, 3.436, 0.874, 0.793, yellow);
    });
  }
  for (const z of [3.388, 4.239]) B(27.853, -0.299, z, 28.062, 0.241, z + 0.071, iron);
  for (let i = 0; i < 5; i++) {
    const x = 18.996 + i * 2.123;
    B(x, 0.049, 4.484, x + 1.716, 0.199, 4.759, porcelain);
    const u = x + 0.714;
    rod(v(u, -0.05, 3.936), v(u, -0.051, 4.343), 0.034, lightGold, 4);
    rod(v(u - 0.171, -0.054, 4.136), v(u + 0.171, -0.054, 4.136), 0.028, lightGold, 4);
  }
  for (const x of [18.774, 27.599]) {
    B(x, 0.022, 0.321, x + 1.219, 0.14, 2.47, dark);
    panel(x + 0.1, x + 1.116, 0.015, 0.466, 1.413, red);
    panel(x + 0.1, x + 1.116, 0.015, 1.51, 2.36, lightGold);
    arches(x + 0.594, -0.049, 0.679, 0.627, 0.494, yellow);
    for (let k = 0; k < 3; k++) panel(x + 0.173, x + 1.027, -0.005, 1.673 + k * 0.154, 1.736 + k * 0.154, black);
  }
  for (const x of [19.75, 22.04, 27.57]) {
    boxGarden(x - 0.91, x + 0.91, -1.31, maple);
    B(x - 1, -0.839, 0.415, x + 1, -0.418, 0.553, oak);
    B(x - 0.947, -1.345, 0.681, x + 0.953, -1.286, 0.753, zinc);
    for (let j = 0; j < 5; j++) B(x - 0.899, -1.33, 0.237 + j * 0.084, x + 0.898, -1.311, 0.249 + j * 0.084, oak);
    for (let j = 0; j < 4; j++)
      B(x - 0.967, -0.859 + j * 0.103, 0.537, x + 0.966, -0.781 + j * 0.103, 0.578, maple);
    for (const t of pair) {
      B(x + t * 0.912 - 0.027, -1.364, 0.192, x + t * 0.912 + 0.029, -0.446, 0.592, iron);
      B(x + t * 0.912 - 0.034, -1.338, 0.428, x + t * 0.912 + 0.035, -1.26, 0.741, zinc);
      B(x + t * 0.914 - 0.037, -0.493, 0.549, x + t * 0.914 + 0.035, -0.421, 0.761, iron);
      B(x + t * 0.914 - 0.034, -0.967, 0.738, x + t * 0.914 + 0.036, -0.418, 0.774, zinc);
    }
    for (const s of pair) B(x + s * 0.84, -0.79, 0.18, x + s * 0.84 + 0.071, -0.467, 0.433, iron);
  }
}
export function exhibitGround() {
  room(0, 6.83, 4.91, 5.05, white);
  screen(0.08, 6.74, 4.85, 4, 3, zinc, 0.136, 0.079);
  shelf(0.258, 4.96, 1.61, 5);
  shelf(1.47, 5.13, 4.47, 5, 3);
  till(4.64, 6.64, 3.21);
  B(0.04, -0.091, 3.144, 6.82, 0.185, 4.141, dark);
  inscription('CIRCLE', 1.17, -0.141, 3.408, 3.42, 0.487, lit);
  disc(5.23, -0.196, 3.657, 0.434, lit);
  inscription('K', 4.964, -0.219, 3.348, 0.502, 0.611, red);
  for (let i = 0; i < 5; i++) {
    const a = 0.311 + i * 0.914;
    B(a, 0.001, 0.334, a + 0.805, 0.048, 1.229, [blue, white, lightGold, red, porcelain][i]);
    disc(a + 0.37, -0.019, 0.831, 0.258, i % 2 ? red : cream);
    inscription(i % 2 ? '2' : '1', a + 0.297, -0.033, 0.711, 0.16, 0.211, lit);
  }
  // Narrow cooler doors, a price rail and upper transom graphics.
  for (let i = 0; i < 3; i++) {
    const x = 0.273 + i * 1.518;
    B(x, 3.431, 0.217, x + 1.407, 4.07, 2.39, iron);
    panel(x + 0.083, x + 1.321, 3.406, 0.384, 2.21, porcelain);
    for (let k = 0; k < 4; k++)
      for (let j = 0; j < 6; j++) {
        const u = x + 0.203 + j * 0.193,
          z = 0.497 + k * 0.398;
        rod(
          v(u, 3.319, z),
          v(u, 3.319, z + 0.246),
          0.078,
          [red, white, green, blue, lightGold][(i + j + k) % 5],
          7,
          0.068,
        );
        rod(v(u, 3.319, z + 0.244), v(u, 3.319, z + 0.314), 0.045, iron, 5);
      }
    panel(x + 0.083, x + 1.321, 3.204, 0.376, 2.193, glazing(-7));
    B(x + 1.162, 3.116, 0.934, x + 1.212, 3.239, 1.667, zinc);
    B(x + 0.123, 3.127, 2.123, x + 1.266, 3.216, 2.181, lamp);
    B(x, 0.204, 2.733, x + 1.396, 0.321, 2.979, [red, lightGold, blue][i]);
  }
  for (let i = 0; i < 4; i++) {
    const x = 0.518 + i * 0.991;
    rod(v(x, 0.051, 1.433), v(x, 0.051, 1.969), 0.129, i % 2 ? cream : red, 8, 0.188);
    rod(v(x, 0.051, 1.944), v(x, 0.051, 2.034), 0.193, white, 8);
    rod(v(x, 0.046, 2.032), v(x + 0.104, 0.048, 2.218), 0.024, red, 5);
  }
  track(0.388, 6.291, 1.193, 4.823, 5, 0.245);
  notice(5.973, 0.143, 1.282, 0.431, 0.574);
  room(6.84, 11.29, 4.92, 4.89, lead);
  screen(6.92, 11.21, 4.81, 3, 1, black, 0.21, 0.39);
  for (let j = 0; j < 3; j++) {
    const x = 7.71 + j * 1.37;
    B(x - 0.383, 1.68, 0.223, x + 0.389, 3.371, 0.402, black);
    for (const s of pair) rod(v(x + 0.321 * s, 1.91, 0.39), v(x + 0.321 * s, 2.19, 1.587), 0.047, iron, 7);
    B(x - 0.386, 2.13, 1.419, x + 0.381, 2.241, 1.822, zinc);
    B(x - 0.319, 2.07, 1.462, x + 0.326, 2.149, 1.799, black);
    panel(x - 0.198, x + 0.19, 2.051, 1.522, 1.73, porcelain);
    B(x - 0.264, 1.622, 0.276, x + 0.259, 3.327, 0.422, iron);
    for (const t of pair) {
      rod(v(x + t * 0.324, 2.114, 1.327), v(x + t * 0.421, 2.71, 1.233), 0.035, lead, 7);
      B(x + t * 0.331 - 0.032, 1.707, 0.336, x + t * 0.331 + 0.032, 3.397, 0.439, zinc);
      for (let i = 0; i < 4; i++)
        panel(
          x + t * 0.266 - 0.028,
          x + t * 0.266 + 0.027,
          2.037,
          1.512 + i * 0.063,
          1.541 + i * 0.063,
          i === 1 ? red : green,
        );
    }
  }
  for (let j = 0; j < 15; j++)
    B(7.003 + j * 0.269, 4.497, 0.222, 7.182 + j * 0.269, 4.659, 4.751, j % 3 ? iron : black);
  for (let j = 0; j < 3; j++) {
    const z = 0.568 + 0.359 * j;
    B(7.381, 3.897, z, 10.756, 4.311, z + 0.063, zinc);
    for (let i = 0; i < 7; i++) {
      const x = 7.634 + i * 0.451;
      rod(v(x - 0.122, 4.047, z + 0.191), v(x + 0.122, 4.047, z + 0.191), 0.036, ash, 6);
      for (const t of pair)
        rod(v(x + t * 0.09, 4.047, z + 0.191), v(x + t * 0.163, 4.047, z + 0.191), 0.119, black, 8);
    }
  }
  track(7.071, 10.965, 1.067, 4.817, 4, 0.386);
  inscription('PRIVATE', 8.113, 4.429, 2.753, 1.812, 0.246, white);
  lightbox('SWEAT', 9.09, -0.073, 3.47, 3.78, 0.842, black);
  inscription('PRIVATE GYM', 7.891, -0.087, 3.203, 2.33, 0.18, white);
  room(11.31, 18.61, 4.82, 6.3, stone);
  screen(11.45, 18.45, 4.8, 4, 2, black, 0.361, 0.471);
  B(15.015, -0.073, 2.542, 16.749, 0.374, 2.994, dark);
  inscription('200', 15.521, -0.099, 2.612, 0.702, 0.296, white);
  flowers(14.116, -0.924);
  flowers(17.669, -0.912);
  for (const x of [12.419, 13.37, 14.317, 17.784]) {
    rod(v(x, 1.627, 3.232), v(x, 1.627, 4.73), 0.021, brass, 6);
    rod(v(x, 1.627, 2.946), v(x, 1.627, 3.254), 0.066, lamp, 8);
  }
  till(11.78, 14.61, 3.56, stone);
  B(11.703, 3.448, 0.346, 14.717, 3.588, 1.111, bronze);
  for (let j = 0; j < 16; j++) {
    const x = 11.761 + 0.181 * j;
    B(x, 3.402, 0.399, x + 0.027, 3.502, 1.103, brass);
  }
  for (let i = 0; i < 4; i++) {
    const z = 0.231 + i * 0.648;
    B(15.362, 5.836, z, 18.065, 6.127, z + 0.652, cream);
    B(15.362, 5.819, z, 18.065, 5.93, z + 0.043, pewter);
  }
  B(15.159, 3.847, 0.211, 18.29, 4.396, 0.58, lead);
  for (let j = 0; j < 4; j++) B(15.176 + j * 0.78, 3.756, 0.539, 15.908 + j * 0.78, 4.461, 0.674, cream);
  B(15.164, 4.365, 0.528, 18.314, 4.566, 1.327, bronze);
  track(11.787, 18.19, -0.869, 4.773, 5, 0.11);
  inscription('EXHIBIT', 12.353, 5.976, 2.184, 2.119, 0.293, lightGold);
  for (let j = 0; j < 16; j++) B(11.45 + 0.23 * j, 6.028, 0.21, 11.578 + 0.23 * j, 6.237, 4.71, oak);
  restaurant();
  for (const x of [0.063, 6.823, 11.285, 18.6, 29.421]) B(x - 0.092, -0.157, 0.13, x + 0.091, 0.434, 4.962, dark);
  B(0, -1.344, 4.823, 29.52, 1.412, 5.109, porcelain);
  for (let i = 0; i < 22; i++) {
    const x = i * 1.341;
    B(x, -1.339, 4.788, x + 0.021, 0.424, 4.827, iron);
    B(x, -1.361, 4.819, x + 0.018, -1.342, 5.11, zinc);
    for (const d of [-1.255, -0.636, -0.044])
      for (const t of [0.093, 1.248]) rod(v(x + t, d, 4.793), v(x + t, d, 4.823), 0.023, zinc, 5);
  }
  for (const y of [-0.719, -0.12]) B(0, y, 4.8, 29.511, y + 0.016, 4.829, iron);
}
function dial(x, y, z, r, caseMetal, face, detail = true) {
  disc(x, y, z, r, caseMetal);
  disc(x, y - 0.024, z, 0.862 * r, face);
  const p = (a, t) => v(x + r * t * Math.sin(a), y - 0.051, z + r * t * Math.cos(a));
  if (detail) {
    for (let j = 0; j < 12; j++)
      rod(p((j * Math.PI) / 6, 0.663), p((j * Math.PI) / 6, 0.789), r * (j % 3 ? 0.014 : 0.026), caseMetal, 4);
    for (let j = 0; j < 3; j++) {
      const a = j * Math.PI * 0.667,
        u = x + 0.364 * r * Math.sin(a),
        w = z + 0.389 * r * Math.cos(a);
      disc(u, y - 0.055, w, 0.18 * r, caseMetal);
      disc(u, y - 0.069, w, 0.143 * r, face);
      rod(v(u, y - 0.076, w), v(u + 0.094 * r, y - 0.076, w + 0.084 * r), 0.011 * r, caseMetal, 4);
    }
  }
  for (const a of [-0.79, 1.136])
    rod(p(a, 0), p(a, a > 0 ? 0.716 : 0.567), Math.max(0.004, r * 0.029), caseMetal, 5);
  disc(x, y - 0.082, z, 0.043 * r, caseMetal);
}
function watches(l, r, name, m, entry) {
  room(l, r, 4.264, 4.282, m);
  const iwc = name === 'IWC',
    loro = name === 'L ORO',
    gold = new M(0xe1b564, 0.58);
  const width = r - l - 0.688,
    doorX = l + 0.344 + (width * (entry + 0.5)) / 4;
  screen(l + 0.344, r - 0.344, 4.22, 4, entry, black, 0.39, 0.26);
  for (const t of pair) {
    const x = doorX + t * width * 0.125;
    B(x - 0.129, -0.19, 0.175, x + 0.122, 0.619, 4.164, black);
    B(x - 0.059, -0.229, 0.381, x + 0.057, 0.049, 4.051, loro ? brass : iron);
    B(x - 0.104, -0.251, 1.184, x + 0.111, -0.139, 1.491, dark);
    B(x - 0.065, -0.276, 1.223, x + 0.074, -0.239, 1.408, zinc);
    if (t > 0) notice(x - 0.057, -0.299, 1.276, 0.109, 0.091, white);
  }
  track(l + 0.445, r - 0.449, 0.306, 4.156, 7, 0.172);
  B(l + 0.371, 0.239, 3.989, r - 0.368, 0.612, 4.188, black);
  B(doorX - width * 0.125, -0.182, 3.501, doorX + width * 0.125, 0.536, 4.134, black);
  inscription(iwc ? 'IWC' : loro ? 'L ORO' : 'ROGER DUBUIS', doorX - 0.799, -0.214, 3.718, 1.598, 0.236, lit);
  const z = iwc ? 1.793 : 1.886;
  if (iwc) {
    const x = l + 1.612;
    B(x - 1.017, 0.749, 0.167, x + 1.016, 0.932, 4.211, black);
    B(x - 0.844, 0.691, 0.347, x + 0.834, 0.818, 3.886, dark);
    B(x - 0.351, 0.671, 0.486, x + 0.343, 0.749, 3.611, black);
    dial(x, 0.634, z, 0.742, porcelain, black);
    inscription('IWC', x - 0.368, 0.598, 3.185, 0.737, 0.238, lit);
    inscription('SCHAFFHAUSEN', x - 0.654, 0.598, 2.989, 1.311, 0.116, white);
    B(r - 1.037, 0.371, 0.181, r - 0.372, 0.843, 4.172, black);
  } else if (loro) {
    for (let j = 0; j < 48; j++) {
      const x = l + 0.434 + j * 0.207;
      B(x, 3.731, 0.219, x + 0.059, 4.142, 4.206, j % 4 ? brass : bronze);
    }
    B(doorX - 0.821, 3.371, 0.218, doorX + 0.886, 3.86, 2.011, cream);
    dial(doorX, 3.481, 2.753, 0.641, gold, bronze);
    for (let j = 0; j < 8; j++) {
      const x = l + 0.869 + j * 1.097,
        u = 3.193 + 0.358 * Math.sin(j * 0.771);
      rod(v(x, 2.05, u), v(x, 2.05, 4.167), 0.012, brass, 6);
      rod(v(x, 2.05, u - 0.237), v(x, 2.05, u), 0.091, lamp, 8, 0.036);
    }
  } else {
    const x = l + 1.343;
    B(x - 0.811, 0.611, 0.198, x + 0.832, 0.844, 4.157, dark);
    B(x - 0.745, 0.543, 0.672, x + 0.735, 0.732, 3.683, red);
    for (let i = 0; i < 10; i++) {
      const t = x - 0.719 + i * 0.145;
      B(t, 0.502, 0.821, t + 0.071, 0.561, 3.561, black);
    }
    for (const t of pair) rod(v(x + t * 0.615, 0.471, 1.068), v(x - t * 0.611, 0.471, 3.319), 0.038, red, 6);
    dial(x, 0.446, 2.044, 0.631, brass, black);
    for (let j = 0; j < 4; j++) {
      const u = l + 2.867 + j * 1.391;
      B(u - 0.059, 3.482, 0.21, u + 0.066, 4.111, 4.144, red);
      B(u, 2.471, 3.7, u + 0.089, 3.631, 4.184, red);
    }
  }
  for (let k = 0; k < 4; k++) {
    if (k === entry || (!loro && k === 0)) continue;
    const x = l + 0.344 + ((r - l - 0.688) * (k + 0.5)) / 4;
    B(x - 0.604, 0.856, 0.197, x + 0.604, 1.689, 0.898, m);
    if (loro) {
      for (let j = 0; j < 7; j++) {
        const t = x - 0.431 + j * 0.148;
        B(t, 0.817, 0.302, t + 0.061, 0.87, 0.858, gold);
      }
    }
    panel(x - 0.615, x + 0.615, 0.783, 0.955, 2.061, glazing(-7));
    for (const t of pair) {
      const u = x + 0.611 * t;
      B(u - 0.023, 0.757, 0.96, u + 0.024, 0.849, 2.124, loro ? brass : iron);
      B(u - 0.023, 1.512, 0.96, u + 0.024, 1.633, 2.124, loro ? brass : iron);
    }
    B(x - 0.647, 0.738, 2.076, x + 0.637, 1.661, 2.134, loro ? brass : iron);
    B(x - 0.574, 0.829, 2.045, x + 0.562, 0.931, 2.091, lamp);
    B(x - 0.642, 0.819, 0.893, x + 0.642, 1.709, 0.983, brass);
    for (const t of [-1, 0, 1]) {
      const u = x + 0.339 * t,
        z = 1.202 + (t === 0 ? 0.263 : 0);
      B(u - 0.138, 0.938, 0.976, u + 0.135, 1.394, z, m === black ? cream : lead);
      B(u - 0.056, 1.012, z, u + 0.056, 1.119, z + 0.295, bronze);
      if (loro && t === 0) {
        rod(v(u, 1.071, z), v(u, 1.071, z + 0.339), 0.053, cream, 8, 0.143);
        for (let j = 0; j < 7; j++) {
          const x = u + 0.033 * (j - 3);
          rod(
            v(x, 0.943, z + 0.131 + 0.027 * Math.abs(j - 3)),
            v(x, 0.971, z + 0.131 + 0.027 * Math.abs(j - 3)),
            0.02,
            gold,
            6,
          );
        }
      } else dial(u, 0.963, z + 0.154, 0.096, iwc ? zinc : gold, dark, false);
    }
    B(x - 0.419, 3.74, 0.202, x + 0.419, 4.211, 2.992, brass);
    B(x - 0.385, 3.696, 0.821, x + 0.385, 3.811, 2.944, black);
    dial(x, 3.601, 2.113, 0.302, gold, iwc ? black : bronze);
    B(x - 0.291, 3.594, 1.194, x + 0.291, 3.747, 1.553, cream);
    pendant(x, 1.41, 4.29);
  }
  const c = 0.5 * (l + r);
  B(l, -0.102, 4.163, r, 0.812, 5.593, stone);
  const w = name === 'IWC' ? 1.72 : name === 'L ORO' ? 2.664 : 4.409;
  const course = Math.round((r - l) / 1.317);
  for (let j = 0; j < course; j++) {
    const x = l + ((r - l) * j) / course;
    B(x + 0.005, -0.131, 4.167, x + (r - l) / course - 0.007, -0.081, 5.522, stone);
  }
  B(l, -0.181, 4.134, r, 0.154, 4.211, cream);
  B(l, -0.163, 5.348, r, 0.227, 5.473, cream);
  inscription(name, c - w * 0.5, -0.171, 4.662, w, 0.412, iwc || loro ? gold : lit);
  if (name === 'IWC') inscription('SCHAFFHAUSEN', c - 1.189, -0.173, 4.339, 2.378, 0.158, lightGold);
  if (name === 'L ORO') rod(v(c - 0.528, -0.196, 5.073), v(c - 0.477, -0.152, 5.208), 0.027, lit, 5);
  for (const x of [l, r - 0.378]) {
    B(x, -0.141, 0.171, x + 0.378, 0.866, 5.614, stone);
    B(x, -0.205, 0.136, x + 0.378, 0.881, 0.854, ash);
    for (let j = 1; j < 7; j++) B(x, -0.146, 0.854 + 0.667 * j, x + 0.378, -0.118, 0.869 + 0.667 * j, pewter);
  }
  const n = Math.round((r - l) / 2.72);
  for (let j = 0; j < n; j++) {
    const a = l + (j * (r - l)) / n,
      b = l + ((j + 1) * (r - l)) / n;
    B(a, 0, 5.591, a + 0.67, 0.49, 7.41, stone);
    B(b - 0.67, 0, 5.591, b, 0.49, 7.41, stone);
    opening((a + b) / 2, 0, 5.593, 7.166, b - a - 1.34, 7.426, stone, cream, true, 2);
  }
}
export function hyattFront() {
  watches(0, 8.67, 'ROGER DUBUIS', black, 2);
  watches(8.68, 19.42, 'L ORO', bronze, 1);
  watches(19.43, 29.97, 'IWC', oak, 2);
  B(0, 0.24, 7.111, 29.97, 2.1, 7.4, stone);
  B(0, -0.21, 5.531, 29.97, 0.431, 5.642, cream);
  B(29.91, -0.034, 0.144, 30.3, 2.85, 7.184, stone);
  // East return before the hotel driveway, visible to the southbound walker.
  place(v(30.312, 0.071), Y, () => {
    B(0.118, -0.149, 0.235, 2.508, 0.143, 4.322, lead);
    B(0.283, -0.189, 0.543, 2.326, -0.098, 4.09, black);
    dial(1.312, -0.242, 2.273, 0.794, lightGold, dark);
    for (const u of [0.321, 2.27]) B(u, -0.243, 0.626, u + 0.041, -0.185, 4.018, lamp);
    inscription('PANERAI', 0.508, -0.263, 3.446, 1.616, 0.244, white);
    B(0.491, -0.241, 0.736, 2.146, -0.156, 1.091, bronze);
    lightbox('PANERAI', 3.81, -0.294, 4.518, 5.49, 0.61, black);
    for (const x of [1.335, 3.83, 5.928]) B(x, -0.219, 5.085, x + 0.041, 0.021, 5.863, iron);
  });
}
function striped(a, b, y, z) {
  const n = 25;
  for (let i = 0; i < n; i++) {
    const x = a + ((b - a) * i) / n,
      t = a + ((b - a) * (i + 1)) / n,
      m = i % 2 ? cream : lead;
    const outerLeft = v(x, y - 1.223, z),
      outerRight = v(t, y - 1.223, z),
      innerLeft = v(x, y + 0.288, z + 1.021),
      innerRight = v(t, y + 0.288, z + 1.021);
    quad(outerLeft, outerRight, innerRight, innerLeft, m);
    const drop = v(0, 0, 0.042);
    quad(innerLeft.sub(drop), innerRight.sub(drop), outerRight.sub(drop), outerLeft.sub(drop), m);
    B(x, y - 1.262, z - 0.193, t, y - 1.186, z, m);
    if (i % 3 === 1) rod(v(x, y - 1.171, z - 0.042), v(x, y + 0.275, z + 0.979), 0.021, iron, 4);
  }
  for (let i = 0; i < 4; i++) {
    const x = a + 0.307 + i * 1.914;
    B(x - 0.039, y - 0.843, z - 0.088, x + 0.043, y + 0.875, z - 0.013, iron);
    rod(v(x, y - 0.656, z - 0.118), v(x, y - 0.656, z - 0.081), 0.046, lamp, 6);
  }
}
// #53, 1690 s: two floors of striped canvas beside an external stair.
// Its top landing is closed to the player together with the offices.
export function twoOhEight() {
  const ink = new M(0x343439, 0.296),
    cement = new M(0x9c9690, 0.0214);
  B(0, -0.136, 0.17, 0.371, 5.88, 8.529, cement);
  B(12.369, -0.144, 0.17, 12.82, 5.876, 8.521, cement);
  B(0.371, 5.757, 0.147, 12.471, 5.938, 8.51, ink);
  B(0.332, -0.242, 7.14, 12.541, 5.917, 8.51, cement);
  lightbox('FOR LEASE', 2.505, -0.361, 7.327, 3.441, 0.839, lightGold, black);
  for (const z of [0, 3.717]) {
    place(v(0, 0, z), X, () => {
      B(4.083, 0.27, 0.162, 12.449, 5.861, 0.229, cement);
      screen(4.319, 12.371, 3.676, 5, 1, iron, 1.19, 0.262);
      for (let j = 0; j < 4; j++) {
        const x = 4.643 + j * 2.272;
        B(x, 2.746, 0.232, x + 0.183, 3.064, 3.672, ash);
        B(x, 1.981, 3.306, x + 1.277, 2.143, 3.338, lamp);
      }
      B(4.034, 0.247, 0.207, 4.388, 2.164, 3.769, cement);
      B(7.477, 0.339, 0.192, 7.732, 1.818, 3.58, stone);
    });
  }
  B(4.193, 0.403, 3.549, 12.422, 5.83, 3.823, iron);
  B(4.001, -0.091, 3.472, 12.427, 0.501, 3.865, cement);
  B(0.345, 4.986, 3.448, 4.308, 5.977, 3.945, cement);
  for (let i = 0; i < 19; i++) {
    const y = 0.039 + i * 0.267,
      z = 0.17 + 0.198 * (i + 1);
    B(0.367, y, 0.085, 3.667, y + 0.273, z, ash);
    B(0.377, y - 0.017, z - 0.034, 3.672, y + 0.273, z + 0.013, lead);
    if (i % 2 === 0)
      for (const x of [0.691, 3.434]) {
        rod(v(x, y + 0.116, z - 0.03), v(x, y + 0.116, z + 0.961), 0.034, iron, 6);
      }
  }
  for (const x of [0.691, 3.434]) {
    for (const h of [0.61, 0.949]) rod(v(x, 0.037, 0.342 + h), v(x, 5.198, 4.125 + h), 0.036, iron, 6);
    rod(v(x, 5.198, 5.073), v(x, 5.781, 5.073), 0.036, iron, 6);
  }
  for (const x of [4.582, 6.326, 8.37, 10.411, 12.238])
    rod(v(x, 0.184, 3.795), v(x, 0.184, 4.821), 0.029, zinc, 5);
  for (const z of [4.119, 4.489, 4.825]) rod(v(4.577, 0.184, z), v(12.252, 0.184, z), 0.024, zinc, 5);
  B(8.306, 1.089, 0.739, 9.445, 1.153, 2.183, white);
  B(8.357, 1.081, 1.908, 9.382, 1.106, 2.131, ink);
  inscription('NOTICE', 8.501, 1.046, 1.948, 0.752, 0.133, white);
  for (let j = 0; j < 7; j++) panel(8.439, 9.294, 1.076, 0.968 + j * 0.112, 1.01 + j * 0.112, lead);
  for (let j = 0; j < 13; j++)
    B(12.409 + 0.031 * j, -0.22, 0.174, 12.426 + 0.031 * j, 0.213, 8.451, j % 2 ? pewter : iron);
  for (const z of [0.247, 3.966]) {
    for (let j = 0; j < 3; j++) {
      const x = 4.769 + j * 2.383;
      B(x, 4.813, z, x + 1.845, 5.261, z + 0.851, ash);
      B(x - 0.033, 4.767, z + 0.817, x + 1.917, 5.342, z + 0.883, pale);
      if (z > 1) {
        B(x + 0.118, 2.99, z, x + 1.784, 3.069, z + 2.227, glazing(-7));
        B(x + 0.093, 2.961, z, x + 0.171, 3.134, z + 2.77, lead);
      }
    }
  }
  for (let k = 0; k < 22; k++) {
    const x = 0.468 + k * 0.524;
    B(x, -0.263, 8.306, x + 0.441, -0.189, 8.409, pewter);
  }
  B(0.812, 5.613, 3.895, 3.596, 5.716, 6.841, bronze);
  door(2.213, 5.457, 3.928, 2.109, 2.651, iron);
  striped(4.458, 12.316, 0.373, 2.829);
  striped(6.024, 12.362, 0.361, 6.812);
}
// Clip 170, 904 s. The sign sits entirely in the last opening. The
// coffee counter, pastry case and queue are behind the existing glass.
function timHortons() {
  B(646.982, 644.942, 2.731, 651.692, 645.12, 3.601, dark);
  B(647.056, 644.896, 2.79, 651.63, 644.952, 3.558, new M(0x9e1625, 0.29));
  // A slant and connected upstrokes distinguish this script from the
  // block capitals on the neighbouring faculty lettering.
  const stroke = (x, coords) => {
    const p = (i) =>
      v(647.362 + x + coords[i] * 0.386 + coords[i + 1] * 0.136, 644.841, 2.918 + coords[i + 1] * 0.489);
    for (let i = 0; i < coords.length - 2; i += 2) rod(p(i), p(i + 2), 0.041, lit, 6);
  };
  stroke(0, [0, 0.89, 0.32, 0.989, 1.23, 1.02]);
  stroke(0, [0.62, 0.966, 0.51, 0.03, 0.63, 0, 0.872, 0.176]);
  stroke(0.349, [0.18, 0.714, 0.207, 0.759]);
  stroke(0.349, [0.13, 0.52, 0.061, 0.078, 0.158, 0.012, 0.36, 0.25]);
  stroke(
    0.482,
    [
      0.135, 0.486, 0.088, 0, 0.279, 0.392, 0.452, 0.514, 0.508, 0.421, 0.49, 0.015, 0.772, 0.477, 0.918, 0.488,
      0.941, 0.082, 1.021, 0.041, 1.287, 0.218,
    ],
  );
  for (const x of [1.084, 1.424]) stroke(x, [0.091, 0.973, 0.021, 0.021]);
  stroke(1.062, [0.027, 0.395, 0.487, 0.452, 1.063, 0.523]);
  for (const x of [1.539, 2.51])
    stroke(
      x,
      [
        0.439, 0.51, 0.175, 0.428, 0.039, 0.191, 0.123, 0.029, 0.364, 0.012, 0.579, 0.146, 0.631, 0.384, 0.519,
        0.522, 0.396, 0.522, 0.414, 0.318, 0.742, 0.316,
      ],
    );
  stroke(1.821, [0.012, 0.511, 0.019, 0.019, 0.232, 0.434, 0.447, 0.551, 0.475, 0.396, 0.698, 0.433]);
  stroke(2.076, [0.506, 0.931, 0.301, 0.134, 0.396, 0.027, 0.661, 0.111, 0.98, 0.315]);
  stroke(2.076, [0.049, 0.542, 0.863, 0.612]);
  stroke(
    2.812,
    [0, 0.529, 0.002, 0.031, 0.214, 0.406, 0.55, 0.526, 0.582, 0.444, 0.542, 0.051, 0.735, 0.041, 0.98, 0.273],
  );
  stroke(
    3.114,
    [0.201, 0.344, 0.452, 0.553, 0.73, 0.51, 0.488, 0.424, 0.717, 0.171, 0.502, 0.016, 0.207, 0.041, 0.049, 0.164],
  );
  door(650.702, 645.049, 0.202, 1.831, 2.402, porcelain);
  till(647.284, 650.658, 647.256, oak);
  menu(647.239, 648.124, 1.911, 1.879, 0.769);
  menu(649.173, 648.119, 1.902, 1.863, 0.776);
  for (let i = 0; i < 2; i++) {
    const z = 1.173 + i * 0.183;
    B(647.43, 647.241, z, 648.76, 647.775, z + 0.029, iron);
    for (let j = 0; j < 5; j++)
      rod(
        v(647.604 + j * 0.237, 647.369, z + 0.026),
        v(647.604 + j * 0.237, 647.369, z + 0.121),
        0.087,
        j % 2 ? maple : cream,
        8,
      );
  }
  panel(647.43, 648.76, 647.218, 1.17, 1.62, glazing());
  B(647.02, 645.953, 3.44, 649.677, 646.37, 3.593, oak);
  for (const x of [647.064, 649.48]) rod(v(x, 646.118, 3.472), v(x, 646.118, 4.431), 0.027, iron, 5);
  for (let i = 0; i < 3; i++) {
    const x = 648.951 + 0.263 * i;
    rod(v(x, 647.468, 1.167), v(x, 647.468, 1.621), 0.092, [red, white, red][i], 9, 0.14);
    rod(v(x, 647.468, 1.616), v(x, 647.468, 1.668), 0.139, black, 9);
    B(x - 0.069, 647.346, 1.303, x + 0.073, 647.416, 1.436, cream);
  }
  casework(647.309, 648.457, 646.35, 4, 0.211, oak);
  notice(650.933, 644.978, 1.671, 0.327, 0.41);
  inscription('OPEN', 647.538, 645.001, 2.051, 0.679, 0.171, lit);
  for (const u of [647.77, 648.583, 649.36]) pendant(u, 646.143, 3.51);
  emitter(v(648.975, 646.522, 2.574), 3.721, 34, 0xffd4a8, 2);
}
function drugMart() {
  // One Bedford: the cut in the taller wing resets the spacing of the piers.
  // Two-tiered name over the door, plain red caps and one emblem in the rest.
  const start = 675.87 + (4 * 40.94) / 8;
  for (let i = 0; i < 8; i++) {
    const pitch = i < 4 ? 40.94 / 8 : 18.54 / 4;
    const a = (i < 4 ? start + i * pitch : 716.81 + (i - 4) * pitch) + 0.699;
    const b = a + pitch - ([3, 7].includes(i) ? 1.176 : 0.812);
    const y = i < 4 ? 641.405 : 641.355;
    const c = (a + b) / 2;
    B(a, y, 3.146, b, y + 0.265, 4.124, red);
    B(a, y - 0.017, 3.123, b, y + 0.122, 3.163, iron);
    if (i === 3 || i === 6) {
      inscription('SHOPPERS', c - 1.462, y - 0.037, 3.536, 2.43, 0.408, lit);
      inscription('DRUG MART', c - 0.891, y - 0.036, 3.239, 1.843, 0.217, lit);
      disc(c + 1.363, y - 0.068, 3.619, 0.328, lit);
      rod(v(c + 1.216, y - 0.079, 3.496), v(c + 1.486, y - 0.079, 3.732), 0.062, blue, 7);
    }
    track(a + 0.162, b - 0.124, y + 0.729, 4.727, 4, 0.226);
    if (i === 3 || i === 4 || i === 7) {
      const u = i === 7 ? a + 0.17 : b - 1.619;
      B(u, y + 0.459, 0.268, u + 1.42, y + 0.544, 2.546, white);
      B(u + 0.067, y + 0.418, 0.344, u + 1.368, y + 0.477, 2.478, i === 3 ? red : porcelain);
      disc(u + 0.731, y + 0.369, 1.664, 0.467, cream);
      for (let j = 0; j < 3; j++) {
        const x = u + 0.469 + j * 0.244;
        rod(v(x, y + 0.336, 1.372), v(x, y + 0.336, 1.923), 0.092, [lightGold, red, white][j], 7, 0.084);
        B(x - 0.068, y + 0.268, 1.852, x + 0.065, y + 0.391, 2.038, bronze);
      }
      for (let k = 0; k < 4; k++)
        panel(u + 0.228, u + 1.132 - k * 0.064, y + 0.388, 0.558 + 0.123 * k, 0.606 + 0.123 * k, lead);
      continue;
    }
    if (i === 0 || i === 5) {
      B(a + 0.137, y + 0.527, 0.201, b - 0.121, y + 0.797, 1.161, porcelain);
      B(a + 0.22, y + 0.619, 1.11, b - 0.163, y + 0.703, 2.597, cream);
      for (let j = 0; j < 4; j++) {
        const x = a + 0.422 + j * 0.712;
        B(x, y + 0.611, 1.754, x + 0.528, y + 0.691, 2.411, [red, porcelain, pale, pewter][j]);
      }
      for (let k = 0; k < 5; k++)
        B(a + 0.196, y + 0.498, 0.283 + k * 0.153, b - 0.193, y + 0.543, 0.295 + k * 0.153, zinc);
      for (let j = 0; j < 5; j++) {
        const u = a + 0.479 + j * 0.593;
        rod(v(u, y + 0.528, 1.134), v(u, y + 0.51, 1.623), 0.101, j % 2 ? white : red, 10, 0.086);
        rod(v(u, y + 0.51, 1.61), v(u, y + 0.508, 1.731), 0.056, brass, 7);
      }
    } else shelf(a + 0.21, b - 0.189, y + 1.04, 4, i);
    B(a + 0.07, y + 0.47, 2.641, b - 0.093, y + 0.543, 2.723, lamp);
    if (i % 3 === 0) emitter(v(c, y + 1.479, 2.658), 4.52, 39, 0xffe8ca, 2);
  }
}
export function displays() {
  group('贝德福德至博物馆公寓 · 246–206 Bloor Street West / shop fittings');
  timHortons();
  // Only one lit brand panel. The blue metal trim stops inside each bay.
  for (let i = 0; i < 3; i++) {
    const a = 676.602 + i * 5.1175;
    B(a, 641.411, 3.213, a + 4.294, 641.777, 4.221, blue);
    B(a, 641.397, 3.192, a + 4.294, 641.552, 3.222, navy);
    track(a + 0.177, a + 4.012, 642.117, 4.717, 4, 0.287);
    if (i !== 1) {
      B(a + 0.333, 642.055, 0.223, a + 1.424, 642.336, 2.73, blue);
      B(a + 0.414, 642.011, 0.467, a + 1.334, 642.078, 2.592, white);
      notice(a + 0.493, 641.991, 1.563, 0.691, 0.891);
      disc(a + 0.867, 641.969, 1.12, 0.284, red);
      inscription('M', a + 0.691, 641.952, 0.984, 0.352, 0.231, lit);
    }
  }
  inscription('BMO', 682.317, 641.394, 3.434, 2.039, 0.54, lit);
  disc(685.02, 641.374, 3.707, 0.347, red);
  inscription('M', 684.776, 641.339, 3.572, 0.488, 0.237, lit);
  for (let i = 0; i < 2; i++) {
    const x = 681.8 + 1.47 * i;
    B(x, 642.84, 0.199, x + 1.224, 643.59, 2.478, blue);
    B(x + 0.143, 642.723, 0.913, x + 1.062, 642.855, 2.104, black);
    panel(x + 0.23, x + 0.989, 642.692, 1.293, 1.976, lit);
    panel(x + 0.251, x + 0.967, 642.684, 1.737, 1.953, blue);
    inscription('BMO', x + 0.339, 642.662, 1.779, 0.339, 0.097, lit);
    B(x + 0.172, 642.506, 1.053, x + 1.051, 642.741, 1.137, zinc);
    B(x + 0.839, 642.647, 1.233, x + 0.983, 642.779, 1.287, green);
    for (let j = 0; j < 12; j++) {
      const u = x + 0.415 + (j % 3) * 0.121,
        y = 642.544 + 0.042 * Math.floor(j / 3);
      B(u, y, 1.136, u + 0.102, y + 0.034, 1.151, j === 11 ? red : iron);
    }
    B(x + 0.193, 642.787, 0.693, x + 1.043, 642.831, 0.763, navy);
    B(x + 0.063, 642.777, 2.285, x + 1.149, 642.982, 2.368, lamp);
  }
  drugMart();
  // Populate the existing recessed upper windows. The One Bedford
  // south elevation changes floor height at the stone return. Keep
  // existing spandrels, balcony rails and survey glazing untouched.
  for (const [x, y, w, n, h, count] of [
    [675.87, 641.44, 40.94, 8, 16.76, 3],
    [716.81, 641.39, 18.54, 4, 28.31, 7],
  ]) {
    const pitch = w / n,
      rise = (h - 5.04) / count;
    for (let i = 0; i < n; i++) {
      const a = x + pitch * i;
      for (let j = 0; j < count; j++) {
        const z = 5.04 + rise * j,
          t = z + rise,
          seed = (i * 19 + j * 43 + 17 * i * j) % 27;
        for (const s of [a + 1.151, a + pitch - 1.249]) {
          const side = seed % 3 === 0;
          B(s, y + 0.414, z + 0.652, s + 0.188, y + 0.684, t - 0.094, side ? pewter : cream);
          for (let q = 0; q < 3; q++)
            B(
              s + 0.018 + q * 0.053,
              y + 0.39,
              z + 0.748,
              s + 0.039 + q * 0.053,
              y + 0.479,
              t - 0.128,
              side ? ash : porcelain,
            );
        }
        const u = a + 0.346 + pitch * 0.5;
        if (seed % 3 === 1) {
          const low = z + 1.009 + seed * 0.041;
          panel(a + 0.948, a + pitch - 0.196, y + 0.753, low, t - 0.066, pewter);
          B(a + 0.929, y + 0.691, low - 0.028, a + pitch - 0.177, y + 0.77, low + 0.039, zinc);
        } else {
          B(u - 0.881, y + 0.524, z + 0.811, u + 0.875, y + 0.981, z + 0.893, oak);
          for (const s of pair)
            B(u + 0.641 * s, y + 0.669, z + 0.391, u + 0.641 * s + 0.044, y + 0.903, z + 0.839, lead);
          B(u - 0.434, y + 0.665, z + 0.899, u - 0.111, y + 0.833, z + 1.201, black);
          rod(v(u + 0.393, y + 0.711, z + 0.897), v(u + 0.393, y + 0.711, z + 1.286), 0.038, brass, 6);
          rod(v(u + 0.393, y + 0.711, z + 1.215), v(u + 0.393, y + 0.711, z + 1.476), 0.153, cream, 8, 0.108);
        }
        if (seed % 4 === 2) B(u - 0.393, y + 0.494, t - 0.081, u + 0.488, y + 0.711, t - 0.039, lamp);
      }
    }
  }
  // Through the front entrance to 220. The existing domed canopy and
  // three pairs of glass doors are kept on their original baselines.
  B(755.256, 644.231, 0.238, 762.609, 644.492, 3.443, bronze);
  B(755.318, 644.161, 0.881, 762.512, 644.281, 3.342, dark);
  inscription('THE ROYAL SONESTA', 756.353, 644.103, 2.328, 5.074, 0.317, lightGold);
  B(756.241, 643.381, 0.179, 761.413, 644.162, 1.196, stone);
  B(756.167, 643.277, 1.177, 761.482, 644.159, 1.27, brass);
  for (let k = 0; k < 3; k++) {
    const x = 756.562 + k * 1.699;
    B(x, 643.671, 1.266, x + 0.627, 643.741, 1.723, black);
    rod(v(x + 0.868, 643.553, 1.266), v(x + 0.868, 643.553, 1.866), 0.037, brass, 6);
    rod(v(x + 0.868, 643.553, 1.696), v(x + 0.868, 643.553, 1.979), 0.151, lamp, 8, 0.101);
  }
  B(755.611, 640.631, 0.188, 761.614, 641.355, 0.208, dark);
  // 210 green spandrel with diagonal black metal framing. Two fabric
  // hoods and the directory are distinct from the set-back office block.
  B(782.211, 639.912, 2.802, 795.01, 640.79, 7.856, new M(0x62817d, 0.34));
  for (let i = 0; i < 5; i++) {
    const x = 782.23 + i * 2.41;
    for (const j of [0, 1]) {
      rod(v(x, 639.882, 2.819 + j * 4.978), v(x + 2.41, 639.882, 7.797 - j * 4.978), 0.026, dark, 5);
    }
    B(x, 639.849, 2.81, x + 0.049, 640.167, 7.825, iron);
    B(x, 639.823, 5.277, x + 2.41, 639.891, 5.321, iron);
    for (const h of [2.926, 5.299, 7.697]) {
      rod(v(x + 0.071, 639.765, h), v(x + 0.071, 639.906, h), 0.048, zinc, 6);
      rod(v(x + 0.091, 639.685, h), v(x + 0.091, 639.784, h), 0.032, iron, 5);
    }
  }
  // Stone and smoked-glass lobby under the diagonal upper spandrel.
  track(782.801, 794.052, 640.182, 2.712, 7, 0.204);
  for (const x of [783.012, 789.779, 792.401]) {
    B(x, 642.15, 0.223, x + 1.182, 642.887, 0.591, bronze);
    B(x - 0.026, 642.084, 0.581, x + 1.208, 642.929, 0.746, pewter);
    B(x, 642.817, 0.621, x + 1.182, 642.956, 1.319, dark);
    B(x + 0.104, 643.421, 1.441, x + 1.086, 643.535, 2.436, zinc);
    B(x + 0.169, 643.401, 1.509, x + 1.023, 643.471, 2.364, cream);
    for (let j = 0; j < 5; j++)
      panel(x + 0.21, x + 0.87 - j * 0.047, 643.387, 1.692 + 0.115 * j, 1.724 + 0.115 * j, lead);
  }
  for (const x of [782.921, 790.411, 792.872]) {
    B(x, 640.585, 0.168, x + 0.589, 641.009, 1.142, lead);
    for (let j = 0; j < 8; j++) {
      const u = x + 0.136 + 0.304 * (j % 2);
      rod(
        v(u, 640.78, 1.106),
        v(u + 0.166 * Math.cos(j), 640.74, 1.536 + 0.301 * Math.sin(j)),
        0.029,
        green,
        5,
        0.063,
      );
    }
  }
  B(784.489, 643.391, 0.121, 789.278, 643.625, 3.043, oak);
  for (let j = 0; j < 17; j++) B(784.59 + j * 0.266, 643.343, 0.236, 784.694 + j * 0.266, 643.445, 2.819, bronze);
  B(785.167, 643.297, 1.638, 788.441, 643.376, 2.383, black);
  inscription('210 BLOOR', 785.52, 643.251, 1.867, 2.421, 0.281, white);
  B(794.12, 639.792, 0.18, 795.33, 640.681, 8.087, black);
  inscription('208', 794.181, 639.761, 7.161, 1.066, 0.626, lit);
  for (let j = 0; j < 16; j++) panel(794.238, 795.183, 639.766, 2.88 + 0.238 * j, 2.938 + 0.238 * j, white);
  group('布洛尔西街围板、大学与披萨店 · 192 and 180 Bloor West');
  const p = new M(0x352f31, 0.0215);
  // West return of the Hyatt plinth, coursing around the material change
  // between the dark office block and the hotel.
  for (let j = 0; j < 13; j++) {
    const z = 0.176 + j * 0.778;
    for (let i = 0; i < 3; i++) {
      const x = 892.104 + i * 1.395;
      B(x, 640.252, z, x + 1.382, 640.38, z + 0.764, j < 2 ? ash : stone);
    }
  }
  for (const z of [1.71, 4.091, 5.476, 7.693, 10.211]) B(892.082, 640.18, z, 896.332, 640.437, z + 0.119, cream);
  B(892.462, 640.138, 1.008, 895.903, 640.276, 3.703, lead);
  B(892.524, 640.103, 1.076, 895.832, 640.158, 3.633, bronze);
  B(892.671, 640.044, 1.219, 895.708, 640.122, 3.489, dark);
  inscription('PARK HYATT', 893.056, 640.012, 2.384, 2.217, 0.333, lightGold);
  inscription('TORONTO', 893.701, 640.01, 2.013, 0.961, 0.152, white);
  for (const x of [892.995, 894.388]) flowers(x, 639.574, 1.169);
  B(856.78, 640.291, 0.142, 864.42, 661.45, 7.12, p);
  B(856.73, 640.231, 0.191, 864.54, 640.317, 3.238, black);
  B(856.76, 640.113, 3.088, 864.49, 640.315, 3.656, maple);
  B(860.73, 640.076, 0.17, 862.194, 640.267, 2.764, zinc);
  for (const x of [857.24, 858.86, 862.64]) {
    B(x, 640.153, 0.579, x + 1.258, 640.227, 2.666, white);
    for (let j = 0; j < 5; j++) panel(x + 0.11, x + 1.15, 640.134, 1.31 + 0.214 * j, 1.418 + 0.214 * j, black);
    disc(x + 0.612, 640.121, 0.955, 0.286, lead);
  }
  B(856.917, 640.219, 3.912, 864.13, 640.391, 6.243, iron);
  inscription('FOR LEASE', 858.015, 640.174, 4.711, 4.958, 0.721, white);
  for (let i = 0; i < 7; i++)
    for (let j = 0; j < 5; j++) {
      const x = 864.631 + (i * 27.37) / 7,
        z = 5.66 + j * 3.83;
      B(x + 0.119, 640.041, z + 0.84, x + 3.829, 640.302, z + 0.933, zinc);
      if ((i + j) % 3 === 0) {
        const h = z + 1.471 + 0.123 * i;
        panel(x + 0.149, x + 3.784, 640.541, h, z + 3.791, ash);
        B(x + 0.148, 640.466, h - 0.031, x + 3.792, 640.593, h + 0.041, lead);
        continue;
      }
      for (let k = 0; k < 2; k++) {
        const u = x + 0.263 + k * 1.912;
        B(u, 640.612, z + 0.94, u + 1.421, 641.017, z + 1.007, pewter);
        B(u + 0.183, 640.791, z + 0.253, u + 0.246, 640.986, z + 0.971, bronze);
        B(u + 1.184, 640.791, z + 0.253, u + 1.239, 640.986, z + 0.971, bronze);
        B(u + 0.337, 640.667, z + 1.039, u + 1.092, 640.831, z + 1.492, black);
        B(u + 0.411, 640.781, z + 1.004, u + 0.579, 640.907, z + 1.151, zinc);
        if (k === 1) B(u + 0.497, 640.884, z + 3.635, u + 1.287, 640.997, z + 3.785, lamp);
      }
    }
  B(864.672, 639.733, 0.172, 867.482, 640.352, 3.221, dark);
  inscription('MCMASTER', 864.793, 639.691, 1.919, 2.442, 0.312, white);
  inscription('UNIVERSITY', 864.792, 639.693, 1.58, 2.445, 0.218, white);
  till(868.171, 873.42, 642.934, lead);
  B(864.61, 639.102, 3.321, 870.14, 640.69, 3.851, porcelain);
  // Clip #171, 13–31 seconds. The metal canopy returns around a round
  // end ahead of the directory. The Pi Co. blade is visible in profile.
  for (let k = 0; k < 8; k++) {
    const a = 864.688 + 2.316 * k;
    B(a, 639.014, 3.264, a + 0.049, 640.647, 3.354, lead);
    for (let i = 0; i < 3; i++) {
      const y = 639.227 + 0.464 * i;
      rod(v(a + 0.21, y, 3.191), v(a + 0.21, y, 3.333), 0.084, iron, 8);
      rod(v(a + 0.21, y, 3.175), v(a + 0.21, y, 3.196), 0.061, lamp, 8);
    }
  }
  for (let j = 0; j < 15; j++) {
    const t = (j * Math.PI) / 30,
      next = t + Math.PI / 30;
    const p = (a, z) => v(882.725 + 0.824 * Math.sin(a), 639.836 - 0.824 * Math.cos(a), z);
    quad(p(t, 3.276), p(next, 3.276), p(next, 3.897), p(t, 3.897), zinc);
  }
  B(882.531, 640.013, 0.198, 883.542, 640.661, 3.188, white);
  for (let j = 0; j < 7; j++) B(882.541, 639.974, 0.381 + 0.36 * j, 883.529, 640.019, 0.428 + 0.359 * j, zinc);
  B(882.552, 639.967, 0.423, 883.494, 640.081, 1.009, navy);
  inscription('COLLIERS', 882.613, 639.932, 0.627, 0.813, 0.157, white);
  flowers(882.963, 639.211, 0.799);
  for (let i = 0; i < 7; i++) {
    const x = 867.823 + i * 0.608;
    B(x, 644.171, 0.31, x + 0.364, 644.327, 4.816, i % 2 ? iron : oak);
  }
  track(867.863, 872.09, 641.147, 5.291, 4, 0.311);
  B(883.337, 639.044, 3.321, 891.95, 640.621, 3.866, white);
  for (const t of pair)
    place(v(884.002 + t * 0.044, 638.933), Y.scale(t), () => {
      disc(0, -0.093, 3.411, 0.415, black);
      inscription('PI', -0.202, -0.115, 3.434, 0.387, 0.239, red);
      inscription('CO', -0.222, -0.117, 3.158, 0.442, 0.206, red);
    });
  B(883.926, 638.931, 3.526, 884.067, 639.686, 3.672, iron);
  disc(885.13, 638.954, 3.65, 0.481, red);
  inscription('PI', 884.843, 638.91, 3.481, 0.617, 0.367, lit);
  inscription('PI CO.', 886.201, 638.983, 3.431, 3.126, 0.311, black);
  till(884.07, 887.596, 642.901, maple);
  menu(884.11, 644.017, 1.851, 2.824, 0.803);
  const basil = new M(0x61814a, 0.27);
  B(884.294, 642.892, 1.201, 887.142, 643.441, 1.268, zinc);
  for (let j = 0; j < 7; j++) {
    const x = 884.349 + 0.397 * j;
    B(x, 642.907, 1.224, x + 0.353, 643.367, 1.304, iron);
    for (let i = 0; i < 9; i++) {
      const u = x + 0.067 + 0.102 * (i % 3),
        y = 643.027 + 0.118 * Math.floor(i / 3);
      rod(v(u, y, 1.299), v(u, y, 1.379), 0.046, [basil, red, cream, oak, lightGold, white, red][j], 6, 0.062);
    }
  }
  panel(884.091, 887.543, 642.881, 1.167, 1.759, glazing(-7));
  B(884.071, 642.842, 1.739, 887.608, 643.644, 1.816, zinc);
  B(884.216, 642.911, 1.702, 887.329, 642.95, 1.757, lamp);
  for (const x of [884.121, 887.54]) B(x - 0.018, 642.861, 1.151, x + 0.029, 642.972, 1.747, iron);
  track(884.188, 891.621, 639.487, 3.329, 6, 0.213);
  B(887.831, 640.331, 0.923, 889.621, 640.418, 2.651, cream);
  for (let j = 0; j < 2; j++) {
    const x = 888.306 + j * 0.753,
      z = 1.489 + j * 0.565;
    disc(x, 640.283, z, 0.441, maple);
    disc(x, 640.267, z, 0.383, red);
    for (let i = 0; i < 9; i++) {
      const t = x + 0.257 * Math.sin(2.38 * i),
        p = z + 0.261 * Math.cos(2.18 * i);
      disc(t, 640.228, p, 0.073, i % 3 ? cream : basil);
    }
  }
  for (const x of [888.744, 890.617]) {
    B(x - 0.839, 642.149, 0.201, x + 0.833, 642.602, 0.617, oak);
    B(x - 0.832, 642.419, 0.559, x + 0.829, 642.641, 1.378, maple);
    rod(v(x, 641.393, 3.591), v(x, 641.393, 5.36), 0.021, bronze, 6);
  }
  emitter(v(886.546, 641.231, 2.956), 4.912, 35, 0xffd59d, 2);
  for (const x of [888.744, 890.617]) {
    table(x, 641.393);
    pendant(x, 641.393, 3.691);
  }
}
