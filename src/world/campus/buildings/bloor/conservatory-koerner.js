// TELUS Centre. The rehearsal hall on Bloor is dark stone above glass.
// The concert lobbies to the east overlook Philosopher’s Walk, with the
// taller stage and auditorium behind. Coordinates from 138559–62.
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
  rod,
  panel,
  span,
  lip,
  curtain,
  cream,
  brick,
  lead,
  glazing,
  ash,
  charcoal,
  emitter,
  inscription,
  pavement,
  zinc,
  oak,
  lamp,
  door,
} from './detail.js';

const black = new M(0x282a2d, 0.34);
const tiles = [0x3e4043, 0x414448, 0x46474c, 0x404145, 0x45474a].map((c) => new M(c, 0.0216));
const copper = new M(0x744d3b, 0.38);
const concrete = new M(0x948e87, 0.0214);
const board = new M(0x945c3b, 0.0218);
function courses(a, b, y, z, h, salt = 0) {
  if (b <= a) return;
  const n = Math.ceil((b - a) / 1.23),
    k = Math.max(1, Math.round((h - z) / 0.783));
  panel(a, b, y + 0.013, z, h, black);
  for (let i = 0; i < n; i++)
    for (let j = 0; j < k; j++) {
      const color = (i * 17 + j * 19 + i * j + salt) % tiles.length;
      panel(
        a + ((b - a) * i) / n + 0.009,
        a + ((b - a) * (i + 1)) / n - 0.009,
        y - 0.016 - color * 0.003,
        z + ((h - z) * j) / k + 0.009,
        z + ((h - z) * (j + 1)) / k - 0.009,
        tiles[color],
      );
    }
}
function studio(width, window, sign = false) {
  // The main lobby doors retain their original wall and threshold.
  curtain(0, width, 0, 0.04, 4.698, sign ? 9 : 10, 1, sign ? [2, 3, 4] : []);
  const cap = 17.36,
    sill = 7.194,
    head = 14.016,
    lo = window[0],
    hi = window[1];
  courses(0, width, 0, 4.691, sill, 4);
  courses(0, width, 0, head, cap);
  courses(0, lo, 0, sill, head, 2);
  courses(hi, width, 0, sill, head, 1);
  // Full double-height room. A second rail supports the upper lights.
  panel(lo, hi, 4.491, sill, head, new M(0x745039, 0.0218));
  for (const y of [1.291, 3.594]) B(lo, y, head - 0.164, hi, y + 0.077, head - 0.086, lamp);
  for (let i = 0; i < 5; i++) {
    const x = lo + ((hi - lo) * (i + 0.5)) / 5;
    B(x - 0.436, 2.1, sill + 0.164, x + 0.437, 2.684, sill + 0.279, oak);
  }
  B(lo, -0.136, sill - 0.128, hi, 4.691, sill + 0.062, copper);
  B(lo, -0.136, head - 0.094, hi, 4.691, head + 0.048, copper);
  for (const x of [lo, hi]) B(x - 0.063, -0.189, sill, x + 0.063, 4.602, head, copper);
  const n = Math.ceil((hi - lo) / 1.302);
  for (let i = 0; i <= n; i++) {
    const x = lo + ((hi - lo) * i) / n;
    B(x - 0.071, -0.219, sill, x + 0.071, 0.141, head, copper);
    B(x - 0.039, -0.222, sill + 0.054, x + 0.039, -0.217, head - 0.041, board);
  }
  B(lo, -0.11, 11.699, hi, 0.136, 11.812, copper);
  panel(lo, hi, 0.097, sill + 0.064, head - 0.095, glazing(-7));
  B(-0.113, -0.131, cap - 0.167, width + 0.119, 0.109, cap + 0.081, lead);
  for (let i = 0; i < 4; i++)
    B(0.236, -0.23 - 0.03 * i, cap + 0.064 * i, width + 0.031, 0.018, cap + 0.053 + 0.064 * i, black);
  if (sign) {
    B(-0.09, -0.539, 4.297, width + 0.101, 0.278, 4.711, black);
    B(0.009, -0.417, 4.675, width + 0.038, 0.033, 5.712, tiles[2]);
    inscription('TELUS', 0.867, -0.446, 4.935, 2.58, 0.517, cream);
    B(3.809, -0.469, 4.798, 3.833, -0.443, 5.563, cream);
    inscription('CENTRE FOR PERFORMANCE AND LEARNING', 4.266, -0.446, 4.969, 10.668, 0.36, cream);
    B(2.996, -1.664, 3.075, 9.042, 0.121, 3.224, charcoal);
    for (let i = 0; i < 7; i++) B(3.091 + i * 0.943, -1.53, 3.033, 3.734 + i * 0.943, -1.466, 3.078, lamp);
    for (const x of [2.191, 11.078]) {
      B(x - 0.177, 1.495, 0.16, x + 0.177, 1.856, 4.594, cream);
      B(x - 0.332, 2.136, 0.294, x + 0.394, 2.724, 1.203, oak);
      emitter(v(x, 0.265, 3.146), 4.3, 8.42, 0xffdeae, 2);
    }
  }
}
function telus() {
  place(v(726.13, 610.18), X.scale(-1), () => {
    studio(15.7, [0.109, 6.619], true);
    span([0, 19.2], [0, 0], (w) => studio(w, [10.642, 19.117]));
    span([15.7, 0], [15.7, 19.2], (w) => {
      curtain(0, w, 0, 0.04, 4.696, 10, 1);
      courses(0, w, 0, 4.69, 17.366);
    });
    span([15.7, 19.2], [0, 19.2], (w) => courses(0, w, 0, 0.05, 17.362));
    B(-0.152, -0.163, 17.316, 15.81, 19.256, 17.66, black);
    B(0.06, 1.252, 17.61, 15.504, 18.989, 18.937, lead);
    for (let i = 0; i < 5; i++) B(0.097, 1.196, 17.746 + i * 0.217, 15.446, 1.265, 17.828 + i * 0.217, charcoal);
    B(-0.105, 0.46, 18.898, 15.604, 19.21, 19.129, black);
    B(0.191, 0.883, 19.119, 15.192, 18.916, 19.147, ash);
    // Narrow black metal cap above the pale roof membrane.
    for (const x of [0.172, 15.233]) B(x - 0.082, 0.742, 19.082, x + 0.083, 18.972, 19.237, zinc);
    pavement(-1.8, -6.81, 15.8, 0.07);
  });
}
function lobby(w, doors, n) {
  // Keep the tall open space along the glass. At upper levels the balcony
  // floor stops inside the vertical steel fins, leaving a two-storey void.
  const sill = 0.156,
    back = 7.246,
    high = 17.303;
  B(0, -0.073, 0.013, w, back, sill, concrete);
  panel(0, w, back, sill, high, board);
  for (let i = 0; i < 3; i++) {
    const z = 5.723 + i * 5.627;
    if (i < 2) {
      B(0, 1.526, z - 0.295, w, back, z, cream);
      panel(0, w, 1.556, z, z + 1.024, glazing(-7));
      B(0, 1.484, z + 1.016, w, 1.605, z + 1.073, zinc);
      for (let j = 0; j <= n; j += 2) B((j * w) / n - 0.025, 1.496, z, (j * w) / n + 0.025, 1.576, z + 1.024, zinc);
    }
    for (let j = 0; j < n; j++) {
      const a = (j * w) / n,
        b = ((j + 1) * w) / n;
      B(a + 0.171, 2.47, z - 0.314, b - 0.273, 2.518, z - 0.288, lamp);
      if (j % 4 === 1) {
        const x = a + 0.375;
        B(x - 0.133, 1.116, z - 5.635, x + 0.134, 1.442, z, charcoal);
        B(x - 0.037, 1.061, z - 4.237, x + 0.037, 1.138, z - 3.391, lamp);
        B(a + 0.15, 3.617, z - 5.575, b - 0.099, 4.165, z - 5.172, oak);
        B(a + 0.119, 3.565, z - 5.171, b - 0.084, 4.196, z - 5.106, cream);
      }
    }
  }
  for (let j = 0; j < n; j++) {
    const a = (j * w) / n,
      b = ((j + 1) * w) / n;
    if (doors.includes(j)) {
      door((a + b) * 0.5, 0.062, 0.157, b - a - 0.059, 2.653);
      panel(a, b, 0.078, 2.809, high, glazing(-6));
    } else panel(a, b, 0.078, sill, high, glazing(-6));
  }
  for (let j = 0; j <= n; j++) {
    const x = (j * w) / n;
    B(x - 0.047, -0.168, 0.076, x + 0.046, 0.201, high, zinc);
    B(x - 0.022, -0.341, 4.107, x + 0.022, -0.099, high + 0.113, lead);
    for (const z of [4.082, 8.675, 13.267, 16.962]) B(x - 0.081, -0.373, z, x + 0.081, 0.074, z + 0.118, zinc);
  }
  for (const z of [0.129, 2.81, 4.175, 8.736, 13.328, 16.231, 17.202]) B(0, -0.09, z, w, 0.162, z + 0.081, charcoal);
  for (const j of doors.slice(0, 1)) emitter(v((j * w) / n, 1.04, 3.976), 5.3, 9.4, 0xffd5aa, 2);
}
function atrium() {
  // The former zinc solid filled several metres of the old south front.
  // Close the ends, then bridge between buildings with sloping roof glazing.
  const x = 727.082,
    x2 = 767.82;
  B(x, 573.268, 0.02, x2, 580.02, 0.17, concrete);
  for (let i = 0; i <= 16; i++) {
    const a = x + ((x2 - x) * i) / 16;
    rod(v(a, 573.273, 15.846), v(a, 580.21, 14.571), 0.142, zinc, 4);
    if (i % 4 === 0) {
      B(a - 0.087, 573.513, 0.163, a + 0.089, 573.747, 15.786, charcoal);
      B(a - 0.049, 579.36, 0.166, a + 0.051, 579.576, 14.667, charcoal);
    }
  }
  for (let i = 0; i <= 4; i++) {
    const a = v(x, 573.282 + 1.743 * i, 15.843 - 0.317 * i),
      b = v(x2, a.y, a.z);
    if (i !== 4) quad(a, b, b.add(v(0, 1.743, -0.317)), a.add(v(0, 1.743, -0.317)), glazing(-7));
    rod(a, b, 0.051, charcoal, 5);
  }
  for (const z of [5.127, 9.307]) {
    B(x, 573.619, z - 0.185, x2, 575.433, z, cream);
    B(x, 575.412, z + 0.911, x2, 575.481, z + 0.963, charcoal);
    face(v(x2, 575.438, z), X.scale(x - x2), Z.scale(0.924), glazing(-7));
  }
  span([767.753, 573.311], [767.753, 579.952], (w) => curtain(0, w, 0, 0.14, 14.624, 5, 3, [], 4.07));
}
function stage() {
  const shell = new M(0x646366, 0.0216);
  B(716.86, 548.51, 0.12, 771.31, 573.71, 27.922, shell);
  B(717.22, 573.55, 0.1, 727.099, 591.47, 18.698, lead);
  B(726.11, 588.02, 0.13, 728.77, 596.3, 13.82, brick);
  B(761.16, 542.87, 0.11, 771.9, 548.68, 22.01, lead);
  // The unperforated auditorium is clad in horizontal stone courses.
  // Plant louvers and a lower loading bay are on the stadium side.
  for (const [a, b] of [
    [
      [717, 548.51],
      [771.3, 548.51],
    ],
    [
      [716.86, 573.62],
      [716.86, 548.51],
    ],
    [
      [771.31, 548.51],
      [771.31, 573.71],
    ],
    [
      [771.31, 573.71],
      [716.9, 573.71],
    ],
  ]) {
    span(a, b, (w) => {
      for (let j = 0; j < 26; j++) {
        const z = 0.28 + j * 1.075;
        B(0, -0.036, z, w, 0.064, z + 0.027, lead);
        for (let i = 0; i < w - 2.5; i += 4.36) {
          const u = i + 1.788 * (j % 2);
          if (u > 0 && u < w) panel(u, u + 0.022, -0.039, z + 0.027, z + 1.073, lead);
        }
      }
      lip(0, w, 0, 27.978, 0.183, zinc);
    });
  }
  // The plant bay stands between the stands and the taller hall.
  // Keep relief shallow along the existing egress lane at ground level.
  span([717.22, 590.93], [717.22, 573.72], (w) => {
    courses(0, w, -0.104, 3.715, 18.655, 4);
    for (const z of [4.142, 9.048, 13.884, 18.599]) B(0, -0.182, z, w, 0.089, z + 0.132, zinc);
    for (let i = 0; i < 4; i++) {
      const a = 1.684 + i * 3.64;
      B(a, -0.223, 5.266, a + 2.148, -0.118, 8.677, black);
      for (let j = 0; j < 14; j++) B(a + 0.054, -0.27, 5.338 + j * 0.234, a + 2.084, -0.211, 5.407 + j * 0.234, lead);
    }
  });
  for (const y of [550.667, 568.91]) {
    B(716.747, y - 0.164, 6.213, 716.866, y + 0.157, 27.966, zinc);
    for (let j = 0; j < 5; j++) B(716.671, y - 0.207, 6.484 + j * 4.916, 716.816, y + 0.216, 6.589 + j * 4.916, lead);
  }
  for (const x of [718.63, 722.435, 726.241]) {
    B(x, 548.367, 10.132, x + 3.134, 548.518, 20.281, charcoal);
    for (let i = 0; i < 34; i++) B(x + 0.06, 548.286, 10.293 + i * 0.286, x + 3.078, 548.441, 10.344 + i * 0.286, zinc);
  }
  for (let j = 0; j < 25; j++) B(761.22 + j * 0.426, 542.75, 0.22, 761.34 + j * 0.426, 542.91, 21.89, black);
  B(717.06, 548.81, 27.917, 771.103, 573.48, 27.965, ash);
  B(729.774, 548.81, 27.937, 730.155, 573.44, 28.097, zinc);
  for (const x of [719.186, 724.228]) {
    B(x, 550.302, 27.972, x + 3.949, 553.511, 28.24, lead);
    B(x + 0.114, 550.387, 28.236, x + 3.838, 553.36, 28.738, concrete);
    for (const t of [1.133, 2.838]) {
      rod(v(x + t, 551.93, 28.73), v(x + t, 551.93, 28.861), 0.72, charcoal, 16);
      for (let j = -4; j <= 4; j++)
        B(x + t - 0.533, 551.923 + j * 0.118, 28.856, x + t + 0.534, 551.957 + j * 0.118, 28.885, zinc);
    }
  }
  for (const x of [718.346, 725.152, 727.766]) {
    rod(v(x, 555.506, 27.958), v(x, 555.506, 28.621), 0.167, zinc, 8);
    rod(v(x, 555.506, 28.586), v(x, 555.506, 28.731), 0.293, lead, 9);
  }
  for (const y of [558.423, 565.918]) {
    B(719.278, y, 27.929, 724.141, y + 2.617, 28.064, lead);
    B(719.421, y + 0.108, 28.055, 724.053, y + 2.526, 28.151, concrete);
    rod(v(725.04, y + 1.24, 28.151), v(726.174, y + 1.24, 28.151), 0.082, zinc, 6);
    rod(v(725.04, y + 1.24, 28.151), v(725.04, y + 1.24, 27.945), 0.082, zinc, 6);
    rod(v(726.174, y + 1.24, 28.151), v(726.174, y + 1.24, 27.945), 0.082, zinc, 6);
  }
  for (let j = 0; j < 5; j++) {
    const y = 557.632 + 3.091 * j;
    B(718.212, y, 27.951, 728.851, y + 0.064, 28.05, lead);
  }
}
export function modernHall() {
  telus();
  stage();
  atrium();
  span([785.55, 543.6], [785.57, 576.45], (w) => lobby(w, [7, 8], 17));
  span([785.57, 576.45], [767.69, 576.45], (w) => lobby(w, [4, 5], 10));
  span([771.74, 539.61], [787.94, 539.6], (w) => lobby(w, [], 9));
  B(771.66, 539.46, 17.24, 788.02, 543.66, 17.65, charcoal);
  B(768.21, 543.41, 17.24, 785.84, 576.66, 17.65, charcoal);
  B(771.82, 539.63, 0.07, 772.05, 549.1, 17.29, ash);
  // Turn the last two panels back to the projecting south bay. The first
  // version left a blank end and a gap at the glass parapet above.
  span([787.94, 539.6], [787.94, 543.6], (w) => {
    panel(0, w, 0.063, 0.152, 17.294, glazing(-6));
    for (const x of [0, w * 0.5, w]) B(x - 0.041, -0.161, 0.081, x + 0.038, 0.181, 17.421, zinc);
    for (const z of [0.118, 2.811, 4.177, 8.736, 13.327, 16.23, 17.211]) B(0, -0.092, z, w, 0.153, z + 0.079, charcoal);
  });
  span([787.94, 543.6], [785.55, 543.6], (w) => {
    panel(0, w, 0.078, 0.152, 17.31, glazing(-6));
    for (const x of [0, w * 0.5, w]) B(x - 0.043, -0.175, 0.082, x + 0.047, 0.179, 17.408, zinc);
    for (const z of [0.118, 2.811, 4.177, 8.736, 13.327, 16.23, 17.211]) B(0, -0.092, z, w, 0.153, z + 0.079, charcoal);
  });
  for (const z of [0.133, 5.677, 11.283]) {
    B(785.509, 541.91, z - 0.116, 787.881, 543.594, z, concrete);
    B(785.584, 541.731, z + 4.991, 787.598, 541.828, z + 5.016, lamp);
  }
  for (const z of [5.68, 11.33])
    for (const y of [547.315, 548.162, 549.007, 549.851, 550.695]) {
      B(785.062, y - 0.055, z - 0.351, 788.836, y + 0.052, z - 0.206, charcoal);
    }
  for (const x of [775.215, 783.542]) {
    B(x - 0.161, 543.83, 17.57, x + 0.161, 575.86, 17.726, lead);
    for (let i = 0; i < 7; i++) B(x - 0.202, 544.056 + i * 4.807, 17.68, x + 0.201, 544.153 + i * 4.807, 17.756, zinc);
  }
  B(772.761, 543.962, 17.621, 785.528, 544.107, 17.774, zinc);
  B(767.03, 576.44, 0.16, 771.56, 585.62, 10.41, brick);
  // Slightly taller overrun of the glazing is visible above the roof.
  for (const [a, b] of [
    [
      [788.06, 539.46],
      [788.06, 543.51],
    ],
    [
      [788.06, 543.51],
      [785.61, 543.51],
    ],
    [
      [785.61, 543.51],
      [785.61, 576.51],
    ],
    [
      [785.61, 576.51],
      [768.14, 576.51],
    ],
    [
      [771.66, 539.46],
      [788.06, 539.46],
    ],
  ]) {
    span(a, b, (w) => {
      panel(0, w, -0.03, 17.583, 18.341, glazing(-7));
      B(0, -0.062, 18.302, w, 0.081, 18.395, zinc);
      for (let j = 0, n = Math.ceil(w / 1.98); j <= n; j++)
        B((j * w) / n - 0.028, -0.123, 17.4, (j * w) / n + 0.028, 0.078, 18.36, zinc);
    });
  }
  for (const z of [5.728, 11.35]) {
    B(785.16, 546.663, z - 0.231, 788.89, 551.48, z, lead);
    face(v(788.831, 546.71, z), Y.scale(4.698), Z.scale(1.066), glazing(-7));
    for (const y of [546.711, 551.414]) {
      face(v(785.57, y, z), X.scale(3.27), Z.scale(1.064), glazing(-7));
      B(785.57, y - 0.039, z + 1.027, 788.871, y + 0.039, z + 1.117, zinc);
    }
    B(788.821, 546.663, z + 1.018, 788.893, 551.49, z + 1.127, zinc);
  }
}
