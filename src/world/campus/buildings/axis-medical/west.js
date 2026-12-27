import {
  B,
  M,
  group,
  v,
  rod,
  quad,
  shell,
  segment,
  shift,
  shop,
  reveal,
  screen,
  bays,
  ribbon,
  letters,
  coping,
  vents,
  plant,
  bushes,
  blue,
  red,
  ice,
  teal,
  prism,
  cloud,
  zinc,
  aluminium,
  warm,
  light,
  trim,
  metal,
  ink,
  ash,
  concrete,
  bronze,
  wood,
  emitter,
  stone,
} from './components.js';
const white = new M(0xd2d0c9, 0.0214),
  grey = new M(0x948e85, 0.0214),
  beige = new M(0xc9b98f, 0.0215),
  yellow = new M(0xf2be2c, 0.139),
  turquoise = new M(0x43b4d2, 0.325),
  black = new M(0x20292e, 0.3);

function sinaiBay(f) {
  const w = f.width;
  for (let j = 0; j < 10; j++) {
    const a = (j * w) / 10,
      b = a + w / 10,
      t = shift(f, 0, a, b);
    if (j === 4 || j === 5)
      shop(shift(t, -0.774), 0.699, 5.12, [t.width * 0.44, t.width * 0.771], black, 1.39, 0x53463e);
    else shop(t, 0.152, 5.12, j === 9 ? [4.46] : [], black, 2.26);
    f.ledge(a, b, 5.12, 6.61, -0.86, 0.26, white);
    f.panel(a, b, 6.61, 13.09, -0.922, grey);
    for (let i = 0; i < 42; i++) {
      const x = a + ((i + 0.5) * (b - a)) / 42;
      f.ledge(x - 0.032, x + 0.032, 6.56, 13.14, -0.956, -0.784, concrete);
    }
    f.ledge(a, b, 12.969, 14.076, -0.941, 0.185, white);
    reveal(f, a, b, 14.076, 15.698, { glass: teal, frame: ash, divisions: 3, depth: 1.476, plane: -0.194 });
    f.ledge(a, b, 15.696, 18.431, -0.19, 0.184, white);
    f.panel(a, b, 18.431, 21.41, -2.11, ink);
    // Open air-handling floor. Recessed fins, pipe runs and a maintenance
    // rail keep the deep shadow line visible below the first ward.
    for (const t of [18.782, 19.199, 19.466]) f.ledge(a, b, t, t + 0.051, -0.729, -0.644, zinc);
    for (let k = 0; k < 6; k++) {
      const x = a + ((k + 0.5) * (b - a)) / 6;
      f.ledge(x - 0.021, x + 0.021, 18.418, 19.502, -0.759, -0.617, metal);
    }
    for (let k = 0; k < 7; k++)
      f.ledge(a + 0.11, b - 0.091, 19.717 + k * 0.21, 19.788 + k * 0.21, -2.171, -1.524, metal);
    for (const z of [63.12, 63.77, 64.23, 64.78, 65.33, 65.88]) f.ledge(a, b, z, z + 0.097, -1.348, -0.899, metal);
    for (const x of [a + 0.856, b - 1.126]) f.ledge(x - 0.087, x + 0.087, 62.137, 66.882, -1.509, -0.676, zinc);
    for (const x of [a, a + (b - a) / 2]) f.ledge(x - 0.119, x + 0.119, 18.384, 21.52, -2.12, -0.24, grey);
    f.ledge(a, b, 21.387, 22.016, -2.139, 0.169, white);
    for (const x of [a, a + (b - a) / 2]) {
      f.ledge(x - 0.081, x + 0.081, 22.069, 62.11, -0.221, 0.146, concrete);
    }
    f.ledge(a - 0.218, a + 0.218, 0.153, 22.093, -1.952, 0.484, white);
    f.ledge(a - 0.224, a + 0.224, 21.941, 62.185, -0.063, 0.257, white);
    f.ledge(a - 0.124, a + 0.124, 62.19, 67.461, -1.92, 0.099, grey);
    f.panel(a, b, 62.143, 66.813, -1.326, ink);
    f.ledge(a, b, 66.8, 67.43, -1.389, 0.112, white);
    f.ledge(a, b, 62.098, 62.246, -1.437, 0.228, white);
    if ([1, 3, 6].includes(j)) {
      f.ledge(a + 1.11, a + 2.927, 6.542, 12.778, 0.091, 0.438, blue);
      letters(f, 'SINAI', a + 2.004, 11.99, 1.533, 0.464, 0.452, ice);
      letters(f, 'HEALTH', a + 2.004, 11.247, 1.486, 0.35, 0.452, ice);
    }
  }
  ribbon(f, 22.015, 62.141, 11, white, prism, w / 50, black, 0.494);
  // Broad, column-free east canopy and a shallow stair offset to its north half.
  const a = 24.985,
    b = 65.276;
  f.ledge(a, b, 4.71, 6.376, -0.89, 6.069, white);
  f.ledge(a, b, 4.685, 4.739, -0.9, 6.112, metal);
  for (let i = 0; i < 10; i++) {
    const s = a + 1.489 + i * 4.09;
    for (const d of [1.54, 4.437]) rod(f.at(s, 4.644, d), f.at(s, 4.702, d), 0.116, warm, 8);
  }
  f.ledge(a, b, 0.164, 0.683, -0.928, 4.118, grey);
  for (const [l, r] of [
    [a, 36.59],
    [46.142, 56.73],
  ])
    bushes(f, l, r, 3.072, 1.05);
  for (let j = 0; j < 3; j++) {
    f.ledge(36.59, 46.142, 0.113, 0.689 - 0.166 * j, 4.078 + j * 0.392, 4.505 + j * 0.392, stone);
    f.ledge(36.591, 46.14, 0.679 - 0.166 * j, 0.695 - 0.166 * j, 4.438 + j * 0.392, 4.521 + j * 0.392, yellow);
  }
  const pa = f.at(56.74, 0.694, 4.131),
    pb = f.at(b, 0.19, 4.131);
  quad(pb, pa, f.at(56.74, 0.694, 6.411), f.at(b, 0.19, 6.411), light);
  for (const t of [36.752, 45.986]) {
    rod(f.at(t, 1.55, 2.839), f.at(t, 1.55, 4.23), 0.037, zinc, 7);
    rod(f.at(t, 1.55, 4.23), f.at(t, 1.044, 5.433), 0.037, zinc, 7);
    for (const [d, z] of [
      [4.23, 1.55],
      [5.433, 1.044],
    ])
      rod(f.at(t, z - 0.85, d), f.at(t, z, d), 0.034, zinc, 6);
  }
  letters(f, 'MOUNT SINAI HOSPITAL', 44.496, 5.424, 14.85, 0.611, 6.14, blue);
  letters(f, 'SINAI HEALTH', 44.51, 4.985, 6.655, 0.264, 6.14, blue);
  const logo = (angle, r, d) => f.at(35.761 + r * Math.cos(angle), 5.556 + r * Math.sin(angle), d);
  for (let j = 0; j < 12; j++) {
    const theta = (j * Math.PI) / 6;
    quad(
      logo(theta + 0.278, 0.411, 6.166),
      logo(theta + 0.511, 0.793, 6.213),
      logo(theta + 0.289, 0.817, 6.24),
      logo(theta, 0.412, 6.166),
      j % 2 ? turquoise : blue,
    );
  }
  for (const t of [39.781, 48.698]) {
    const p = (angle, z) => f.at(t + Math.cos(angle) * 1.207, z, Math.sin(angle) * 1.207 + 0.41);
    rod(f.at(t, 0.693, 0.41), f.at(t, 3.328, 0.41), 0.069, zinc, 8);
    rod(f.at(t, 3.275, 0.41), f.at(t, 3.499, 0.41), 1.25, metal, 24);
    for (let k = 0; k < 16; k++) {
      const a = (k * Math.PI) / 16,
        b = ((k + 1) * Math.PI) / 16;
      if (k === 4 || k === 11 || k === 0 || k === 15) rod(p(a, 0.699), p(a, 3.287), 0.033, aluminium, 6);
      if (k >= 5 && k < 11) continue;
      quad(p(a, 0.718), p(a, 3.247), p(b, 3.247), p(b, 0.718), prism);
      for (const h of [0.729, 1.798, 3.243]) rod(p(a, h), p(b, h), 0.034, aluminium, 6);
    }
    for (let k = 0; k < 3; k++) {
      const a = k * 2.094 + 0.49;
      rod(p(a, 0.732), p(a, 3.231), 0.028, metal, 6);
      for (const h of [0.731, 1.821, 3.219]) rod(f.at(t, h, 0.41), p(a, h), 0.028, aluminium, 6);
    }
  }
  for (const j of [30, 43, 58]) emitter(f.at(j, 4.266, 3.782), 8.8, 15.21, 0xffdeac);
  // South side opening and red emergency wayfinding face the ambulance drive.
  f.ledge(80.62, 89.75, 4.04, 5.171, -0.104, 4.096, red);
  letters(f, 'EMERGENCY', 85.188, 4.279, 7.433, 0.558, 4.136, ice);
  for (const j of [81, 89.21]) rod(f.at(j, 0.16, 3.68), f.at(j, 4.041, 3.68), 0.105, zinc, 8);
  for (const j of [81.02, 89.11]) {
    f.ledge(j - 0.231, j + 0.231, 0.167, 4.021, 3.554, 3.93, metal);
    f.ledge(j - 0.286, j + 0.286, 0.167, 0.651, 3.465, 4.024, concrete);
    for (const a of [1.012, 1.154]) f.ledge(j - 0.242, j + 0.242, a, a + 0.062, 3.548, 3.966, yellow);
  }
  f.ledge(80.56, 89.81, 3.926, 4.051, -0.299, 4.135, aluminium);
  f.ledge(80.548, 89.83, 5.148, 5.235, -0.325, 4.158, metal);
  f.ledge(82.019, 88.164, 2.939, 3.471, -0.14, 0.34, red);
  letters(f, 'EMERGENCY', 85.11, 3.058, 4.535, 0.304, 0.369, ice);
  for (let k = 0; k < 10; k++) {
    const t = 81.119 + k * 0.876;
    f.ledge(t, t + 0.054, 3.865, 3.951, -0.223, 3.971, metal);
    if (k % 2 === 1) f.ledge(t + 0.146, t + 0.229, 3.854, 3.931, 0.422, 3.686, warm);
  }
  for (const t of [82.133, 87.915]) {
    f.ledge(t - 0.23, t + 0.23, 0.174, 2.933, -0.12, 0.401, metal);
    f.ledge(t - 0.158, t + 0.158, 0.903, 1.739, 0.394, 0.436, aluminium);
    f.panel(t - 0.107, t + 0.107, 1.258, 1.583, 0.442, ink);
  }
  for (const l of [0.891, 1.674]) f.panel(82.385, 87.672, l, l + 0.047, 0.074, ice);
  emitter(f.at(85.138, 3.421, 2.135), 5.211, 13.77, 0xffe1ab);
  for (const x of [924.39, 925.26])
    for (const y of [-693.89, -700.08]) {
      rod(v(x, y, 0.183), v(x, y, 1.047), 0.076, yellow, 8);
      rod(v(x, y, 0.819), v(x, y, 0.937), 0.083, ink, 8);
    }
}
export function sinai() {
  group('西奈山医院 · Mount Sinai Hospital / 600 University and Schwartz Reisman Emergency Centre');
  for (const n of [3860, 3861, 3862])
    shell('w' + n, (f, i, z, h) => {
      const w = f.width;
      if (n === 3862 && i < 3) {
        if (!i) sinaiBay(segment([920.62, -611.34], [921.74, -701.07]));
      } else if (i === 3 && n === 3862) {
        shop(f, 0.163, 4.26, [6.554, 9.57, 20.92], ink, 1.493);
        f.ledge(0.083, w - 0.06, 4.236, 5.114, -0.143, 4.467, red);
        letters(f, 'EMERGENCY', 8.737, 4.452, 6.459, 0.427, 4.515, ice);
        for (let t = 2; t < w; t += 4.571) rod(f.at(t, 0.128, 4.112), f.at(t, 4.246, 4.112), 0.097, white, 8);
        ribbon(f, 5.11, 62.106, 15, grey, teal, 1.952, black, 0.484);
        vents(f, 62.11, h);
      } else if (w > 2.87) {
        ribbon(
          f,
          z,
          h,
          n === 3862 ? 18 : 5,
          n === 3862 ? concrete : grey,
          teal,
          1.686,
          metal,
          n === 3862 ? 0.49 : 0.716,
        );
        for (let t = 0; t < w; t += 7.141) f.ledge(t, t + 0.166, z, h, -0.062, 0.14, light);
      } else f.panel(0, w, z, h, 0, white);
      coping(f, h);
    });
  for (const [x, y, n] of [
    [898.71, -668.38, 5],
    [851.84, -653.64, 6],
  ]) {
    B(x, y, 67.411, x + 10.48, y + 13.521, 69.486, concrete);
    for (let j = 0; j < 6; j++)
      B(x + 10.46, y + 0.38, 67.65 + j * 0.251, x + 10.82, y + 13.18, 67.734 + j * 0.251, metal);
    for (let j = 0; j < n; j++) {
      const b = y + 0.931 + j * 2.166;
      rod(v(x + 10.516, b, 68.784), v(x + 13.712, b, 68.784), 0.323, zinc, 9);
      rod(v(x + 13.712, b, 68.798), v(x + 13.712, b, 67.424), 0.327, zinc, 9);
    }
    plant(x + 2.65, y + 3.089, 69.486, 1.831, 2);
    plant(x + 2.65, y + 9.833, 69.486, 1.831, 2);
  }
  plant(900.3, -681, 67.43, 2.167, 3);
  plant(849.003, -627.74, 67.43, 1.841, 3);
  B(872.7, -663.851, 67.422, 889.603, -649.78, 68.266, grey);
}
function pavilion(f) {
  const w = f.width;
  f.ledge(0, w, 0.061, 1.154, -8.21, 0.074, concrete);
  shop(f, 1.132, 4.679, [w - 2.869], black, 1.783, 0x665a4b);
  // Timber strip cladding with a deep return around the stair head.
  f.ledge(w - 1.739, w, 1.145, 6.8, -1.526, 0.113, wood);
  f.ledge(w - 7.247, w, 4.764, 6.799, -1.526, 0.113, wood);
  for (let i = 0; i < 44; i++) {
    const z = 1.15 + i * 0.128;
    f.ledge(z < 4.7 ? w - 1.732 : w - 7.24, w, z, z + 0.046, -0.103, 0.204, bronze);
  }
  f.ledge(w - 6.95, w - 1.472, 4.782, 6.64, 0.111, 0.271, blue);
  letters(f, 'TORONTO', w - 3.23, 5.952, 2.73, 0.335, 0.3, ice);
  letters(f, 'REHAB', w - 3.03, 5.416, 2.312, 0.333, 0.3, ice);
  for (let k = 0; k < 14; k++) {
    const p = (t, b) => f.at(w - 6.702 + t * 0.137, 5.843 + 0.352 * Math.sin(t * 0.32) - b, 0.308);
    quad(p(k, 0), p(k, 0.16), p(k + 1, 0.16), p(k + 1, 0), ice);
  }
  f.ledge(-0.52, w + 0.659, 4.577, 4.831, -8.132, 1.082, black);
  f.ledge(-0.516, w + 0.635, 4.513, 4.581, -7.981, 1.051, wood);
  f.ledge(0, w - 5.166, 1.138, 1.219, -0.04, 0.932, stone);
  for (let i = 0; i < 7; i++) {
    const d = i * 0.314,
      level = 1.172 - i * 0.141;
    f.ledge(w - 5.089, w - 1.541, 0.139, level, -0.22 + d, 0.116 + d, concrete);
  }
  for (const u of [w - 5.063, w - 1.597]) {
    rod(f.at(u, 2.028, -0.053), f.at(u, 1.076, 2.199), 0.039, metal, 7);
    for (const d of [0.087, 1.973]) rod(f.at(u, 1.129 - 0.436 * d, d), f.at(u, 1.97 - 0.424 * d, d), 0.031, zinc, 7);
  }
  for (let i = 0; i < 7; i++) {
    const d = (i * (w - 5.3)) / 7;
    f.panel(d, d + 1.884, 1.555, 4.28, -0.064, new M([0x1b6194, 0x52a2a8, 0x7d973e, 0x2a8bb1][i % 4], 0.167));
    const x = d + 0.93;
    rod(f.at(x - 0.41, 2.55, -0.043), f.at(x + 0.396, 3.31, -0.043), 0.062, ice, 5);
    for (const s of [-1, 1])
      rod(
        f.at(x + 0.396, 3.31, -0.043),
        f.at(x + 0.392 - 0.46 * (1 + s), 3.31 - 0.48 * (1 - s), -0.043),
        0.059,
        ice,
        6,
      );
  }
  for (let x = 0; x < w - 5.19; x += 1.58) rod(f.at(x, 1.14, 0.841), f.at(x, 2.144, 0.841), 0.024, zinc, 6);
  rod(f.at(0, 2.145, 0.841), f.at(w - 5.206, 2.145, 0.841), 0.033, zinc, 6);
  letters(f, '550', w - 6.15, 0.638, 1.527, 0.323, 0.107, metal);
  emitter(f.at(w - 3.198, 4.221, -0.12), 5.857, 13.9, 0xffefa2);
}
export function rehab() {
  group('多伦多康复研究所 · Toronto Rehab / 550 University, Elm and Murray wings');
  for (const n of [8620, 8621, 8622, 8623, 8624, 8625, 8626]) {
    shell('w' + n, (f, i, lo, h) => {
      const w = f.width;
      if (n === 8626) {
        if (i === 1) pavilion(f);
        else if (i !== 3) {
          f.ledge(0, w, lo, 1.133, -0.123, 0.033, concrete);
          screen(f, 1.133, 4.593, 1, 5, cloud, metal, wood);
          f.ledge(0, w, 4.586, h, -0.106, 0.141, wood);
        }
        return;
      }
      if (n === 8625 && i === 0) {
        for (const [a, b, count, one] of [
          [0, 7.8, 3, 1],
          [7.8, 20.8, 3, 3],
          [20.8, 42.85, 7, 1],
          [42.85, 54, 3, 3],
          [54, w, 4, 1],
        ]) {
          const g = shift(f, 0, a, b);
          bays(g, lo, h, 11, count, beige, {
            ratio: one === 1 ? 0.589 : 0.925,
            height: 0.551,
            bar: one,
            frame: metal,
            glass: cloud,
            sill: stone,
          });
          for (let j = 1; j < 11; j += 3) g.ledge(0, g.width, (h * j) / 11, (h * j) / 11 + 0.062, -0.049, 0.067, stone);
        }
      } else if (n === 8622 && i === 10) {
        shop(f, 0.183, 4.973, [14.182, 18.18], metal, 1.823);
        f.ledge(0, w, 4.949, 6.176, -0.14, 1.491, light);
        letters(f, 'TORONTO REHAB', 18.451, 5.244, 8.331, 0.471, 1.538, blue);
        reveal(f, 0, w, 6.173, 8.416, { glass: teal, divisions: 24, frame: metal, transom: 0.51 });
        f.ledge(0, w, 8.412, 10.267, -0.182, 0.819, light);
        for (let x = 0; x < 8; x++) {
          const a = (x * w) / 8,
            b = a + w / 8;
          const g = shift(f, 0.127, a, b - 0.642);
          screen(g, 10.267, h, 10, 3, prism, ink, teal);
          f.ledge(b - 0.652, b, 10.198, h, -0.248, 0.74, trim);
          for (let z = 11; z < h; z += 3.46)
            for (const t of [z, z + 0.372]) f.ledge(a, b - 0.631, t, t + 0.097, 0.06, 0.733, zinc);
        }
      } else if (w > 3.91)
        ribbon(f, lo, h, Math.max(1, Math.round(h / 3.769)), n < 8623 ? light : beige, prism, 1.63, bronze, 0.531);
      else f.panel(0, w, lo, h, 0, light);
      coping(f, h, stone);
    });
  }
  for (const key of ['m1639', 'm1642'])
    shell(key, (f, i, z, h) => {
      if (h - z > 2.9) vents(f, z, h);
      else f.panel(0, f.width, z, h, 0, zinc);
      coping(f, h);
    });
  plant(859.15, -766.45, 45.12, 1.38, 4);
  B(916.17, -771, 0.132, 918.91, -756, 0.213, light);
  B(915.82, -731.22, 0.11, 919.97, -715.41, 0.214, concrete);
}
