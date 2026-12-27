// 300 Bloor is a construction site in spring 2026. Only the stone portions
// present in period photographs remain, with their external retention frame.
import {
  lamp,
  brass,
  notice,
  track,
  emitter,
  door,
  M,
  B,
  X,
  Y,
  Z,
  v,
  rod,
  quad,
  face,
  tri,
  place,
  group,
  room,
  screen,
  inscription,
  ribbon,
  masonry,
  roofUnit,
  rail,
  lightbox,
  panel,
  lights,
  curtain,
  opening,
  rect,
  perimeter,
  crown,
  plate,
  span,
  pavement,
  zinc,
  iron,
  stone,
  ash,
  cream,
  lead,
  red,
  slate,
  white,
  brick,
  black,
  pewter,
  pale,
  navy,
  oak,
  lit,
  porcelain,
  glazing,
} from './fittings.js';
const concrete = new M(0xb4a898, 0.0214),
  pebble = new M(0x958d7d, 0.0212),
  ironstone = new M(0x544941, 0.0216),
  safety = new M(0xd19a31, 0.29),
  copper = new M(0x599384, 0.32);
export function college() {
  group('塔尔图学院 · Tartu College / Madison Avenue');
  const plan = [
    [231.33, 641.68],
    [245.14, 641.79],
    [245.13, 643.21],
    [261.1, 643.34],
    [261.08, 645.93],
    [263.56, 645.95],
    [263.38, 670.97],
    [242.07, 670.8],
    [242.04, 673.63],
    [234.96, 673.58],
    [234.99, 670.86],
    [232.49, 670.84],
    [232.6, 657.3],
    [230.34, 657.28],
    [230.43, 646.57],
    [232.44, 646.59],
    [232.45, 645.38],
    [231.3, 645.37],
  ];
  perimeter(plan, (w, i) => {
    if (w < 5 || i === 9 || i === 13) {
      B(0, 0, 0.12, w, 0.293, 49.5, concrete);
      return;
    }
    const entry = i === 2;
    if (entry) {
      B(0, 0.13, 0.133, w, 3.46, 1.213, concrete);
      B(0, 0.12, 1.204, w * 0.474, 0.57, 4.874, pebble);
      const mid = w * 0.738;
      lights(w * 0.474, mid - 1.21, 1.214, 4.892, 2, iron, 0.39, 3.662);
      lights(mid + 1.21, w - 0.113, 1.214, 4.892, 2, iron, 0.39, 3.662);
      door(mid, 0.754, 1.217, 2.412, 2.644, lead);
      B(mid - 1.218, 0.381, 3.839, mid + 1.227, 0.973, 4.123, iron);
      panel(mid - 1.209, mid + 1.212, 0.519, 4.111, 4.883, glazing(-7));
      B(mid - 1.219, 3.832, 1.133, mid + 1.222, 4.039, 4.891, pewter);
      for (const t of [-1, 1]) {
        const x = mid + t * 1.21;
        B(x - 0.054, 0.37, 1.181, x + 0.054, 0.893, 4.898, lead);
        notice(x + (t < 0 ? -0.771 : 0.332), 0.262, 2.103, 0.389, 0.472);
        for (let j = 0; j < 3; j++) {
          const a = x + t * (0.458 + j * 0.799);
          B(a - 0.281, 2.541, 1.713, a + 0.28, 3.097, 1.836, oak);
          B(a - 0.281, 3.06, 1.792, a + 0.28, 3.122, 2.331, lead);
          rod(v(a, 2.873, 1.211), v(a, 2.873, 1.745), 0.034, iron, 6);
        }
      }
      inscription('310', mid - 0.434, 0.352, 3.893, 0.886, 0.179, lit);
      track(mid - 3.485, mid + 3.483, 0.311, 4.856, 5, 0.169);
      emitter(v(mid, 0.722, 3.78), 4.01, 29, 0xffd6a0, 2);
      for (let j = 0; j < 7; j++)
        B(w * 0.48, -2.103 + j * 0.318, 0.138, w - 0.28, 0.24, 0.331 + j * 0.147, pewter);
      for (const x of [w * 0.48, w * 0.737, w - 0.29]) {
        rod(v(x, -2.265, 1.098), v(x, 0.53, 2.268), 0.034, zinc, 7);
        for (let j = 0; j < 3; j++)
          rod(
            v(x, -1.93 + j * 0.956, 0.338 + j * 0.411),
            v(x, -1.93 + j * 0.956, 1.241 + j * 0.403),
            0.027,
            iron,
            6,
          );
      }
      B(0.61, -0.217, 1.211, 1.748, 0.192, 5.027, stone);
      B(0.733, -0.277, 1.443, 1.638, -0.141, 4.989, concrete);
      for (let j = 0; j < 5; j++) {
        inscription('TARTU'[j], 0.896, -0.291, 4.173 - j * 0.644, 0.539, 0.504, lead);
        inscription('TARTU'[j], 0.876, -0.318, 4.201 - j * 0.644, 0.538, 0.503, cream);
      }
      for (let j = 0; j < 22; j++) B(1.688 + j * 0.271, 0.012, 0.136, 1.727 + j * 0.271, 0.183, 1.201, pebble);
      for (let j = 0; j < 24; j++) B(1.88 + j * 0.219, -0.029, 1.231, 1.908 + j * 0.219, 0.136, 4.818, lead);
    } else {
      B(0, 0, 0.097, w, 0.448, 0.984, concrete);
      lights(0, w, 0.984, 2.193, Math.round(w / 1.24), lead, 0.098);
      B(0, -0.147, 2.193, w, 0.284, 2.838, concrete);
      lights(0, w, 2.838, 4.898, Math.round(w / 1.69), iron, 0.159);
    }
    ribbon(w, 4.892, 49.36, 15, concrete);
    for (let j = 0; j < 15; j++) {
      const z = 4.891 + j * 2.9645;
      B(0, -0.091, z + 1.469, w, 0.123, z + 1.552, pebble);
      if (i === 0 || i === 2 || i === 5) {
        const n = Math.round(w / 1.47);
        for (let k = 0; k < n; k++) {
          const x = (w * k) / n,
            t = (j * 11 + k * 17 + j * k) % 17;
          B(x, -0.074, z + 1.558, x + 0.046, 0.211, z + 2.977, iron);
          if (t % 4 !== 1) {
            const lo = z + 1.642 + 0.087 * t;
            panel(x + 0.092, x + w / n - 0.101, 0.284, lo, z + 2.964, t % 3 ? ash : cream);
            B(x + 0.087, 0.266, lo - 0.026, x + w / n - 0.101, 0.324, lo + 0.013, iron);
          } else {
            B(x + 0.218, 0.52, z + 1.607, x + 0.86, 0.869, z + 1.971, oak);
            B(x + 0.332, 0.567, z + 1.954, x + 0.681, 0.656, z + 2.231, lead);
          }
        }
      }
      for (let x = 2.9; x < w - 0.17; x += 2.93) panel(x, x + 0.019, -0.047, z + 0.061, z + 1.431, ash);
    }
    for (const x of [0, w - 0.53]) B(x, -0.172, 0.154, x + 0.53, 0.55, 49.54, concrete);
  });
  crown(plan, 49.49, concrete);
  B(230.66, 646.62, 49.42, 246.86, 657.22, 53.17, concrete);
  for (let i = 0; i < 86; i++) B(230.77 + i * 0.186, 646.54, 49.64, 230.829 + i * 0.186, 646.62, 52.92, lead);
  roofUnit(252, 658, 49.5, 5.21, 4.63, 1.9);
}
function belfry() {
  const square = rect(300.85, 643.04, 306.57, 649.55);
  perimeter(square, (w, i) => {
    const c = w / 2;
    B(0, 0.16, 0.055, w, 0.742, 25.19, ironstone);
    for (const [lo, high] of [
      [0.23, 12.86],
      [13.1, 15.97],
      [16.15, 24.89],
    ])
      masonry(0, w, 0.021, lo, high, [], 3684 + i, 0x5e544b, 0.299);
    for (const z of [1.066, 5.027, 12.828, 15.93, 24.849]) B(-0.113, -0.189, z, w + 0.113, 0.441, z + 0.21, stone);
    for (const t of [0, w - 0.417]) B(t, -0.153, 0.36, t + 0.417, 0.374, 25.481, ironstone);
    for (const t of [-0.6, 0.6]) opening(c + t, -0.419, 13.312, 15.454, 0.751, 15.796, ironstone, cream, true, 1);
    for (let k = 0; k < 3; k++) {
      const u = c + (k - 1) * 1.173;
      B(u - 0.47, -0.112, 17.14, u + 0.47, 0.064, 23.88, black);
      for (let j = 0; j < 25; j++)
        B(u - 0.464, -0.169, 17.22 + j * 0.251, u + 0.464, -0.048, 17.294 + j * 0.251, ash);
      for (const x of [u - 0.539, u + 0.46]) B(x, -0.195, 16.327, x + 0.083, 0.104, 24.76, stone);
    }
  });
  crown(square, 25.21, lead);
  for (const [x, y] of square) {
    rod(v(x, y, 24.16), v(x, y, 25.91), 0.417, ironstone, 6);
    rod(v(x, y, 25.89), v(x, y, 28.08), 0.471, copper, 6, 0.022);
  }
  const bay = (i, r, z) =>
    v(283.63 + r * Math.cos((i * Math.PI) / 4), 646.89 + r * Math.sin((i * Math.PI) / 4), z);
  for (let i = 0; i < 8; i++) {
    const a = bay(i, 3.04, 0),
      b = bay(i + 1, 3.04, 0);
    place(a, b.sub(a).unit(), () => {
      const w = b.sub(a).len();
      B(0, 0, 0.124, w, 0.437, 15.019, ironstone);
      for (const z of [1.04, 6.313, 10.841, 14.763]) B(-0.061, -0.146, z, w + 0.061, 0.179, z + 0.184, stone);
      opening(w / 2, -0.359, 6.721, 10.313, 0.837, 10.69, ironstone, stone, true, 1);
      for (let j = 0; j < 13; j++)
        B(0.342, -0.188, 11.16 + j * 0.244, w - 0.342, 0.073, 11.231 + j * 0.244, pewter);
    });
    tri(bay(i, 3.337, 14.944), bay(i + 1, 3.337, 14.944), v(283.63, 646.89, 21.27), copper);
    rod(bay(i, 3.34, 14.94), v(283.63, 646.89, 21.27), 0.044, greenMetal, 4);
  }
  // The church's front gable is retained between the octagonal and square towers.
  place(v(286.51, 642.29), X, () => {
    B(0, 0.41, 0.147, 14.36, 1.12, 11.277, ironstone);
    tri(v(0, 0.41, 11.27), v(14.36, 0.41, 11.27), v(7.176, 0.41, 18.06), ironstone);
    for (let i = 0; i < 3; i++) {
      const x = 3.24 + i * 3.89;
      for (let j = 0; j < 3; j++)
        opening(x + (j - 1) * 0.84, -0.173, 1.397, 4.204, 0.549, 4.672, ironstone, stone, true);
      opening(
        x,
        -0.337,
        6.127,
        10.73 + (i === 1 ? 3.81 : 0.02),
        2.62,
        11.174 + (i === 1 ? 3.88 : 0.02),
        ironstone,
        cream,
        true,
        3,
      );
    }
    for (const x of [0, 14.317]) rod(v(x, 0.278, 11.238), v(7.18, 0.278, 18.171), 0.167, stone, 5);
    for (const x of [0.24, 5.118, 9.197, 13.92]) B(x - 0.201, -0.296, 0.25, x + 0.192, 0.69, 11.17, ironstone);
    for (const z of [1.058, 5.31, 5.73]) B(-0.13, -0.416, z, 14.43, 0.626, z + 0.136, stone);
  });
}
const greenMetal = new M(0x4a796d, 0.441);
function constructionLift(x, y) {
  for (let j = 0; j < 28; j++) {
    const z = j * 4.32 + 0.18;
    for (const dx of [0, 1.2])
      for (const dy of [0, 1.2]) B(x + dx, y + dy, z, x + dx + 0.139, y + dy + 0.139, z + 4.34, safety);
    for (let i = 0; i < 2; i++) {
      rod(v(x, y, z + 4.28 * i), v(x + 1.21, y, z + 4.28 * (1 - i)), 0.043, safety, 5);
      rod(v(x, y, z + 4.28 * i), v(x, y + 1.21, z + 4.28 * (1 - i)), 0.043, safety, 5);
    }
  }
  B(x - 2.4, y - 0.7, 119.94, x + 3.14, y + 3.29, 122.6, navy);
  for (let j = 0; j < 17; j++) {
    const q = (i, d) => v(x + 2.27 * i, y + 0.173, d + 122.3 + i * 1.97);
    rod(q(j, 0), q(j + 1, 0), 0.094, white, 6);
    rod(q(j, 1.53), q(j + 1, 1.53), 0.094, white, 6);
    rod(q(j, (j % 2) * 1.53), q(j + 1, (1 - (j % 2)) * 1.53), 0.052, white, 5);
  }
  rod(v(x + 38.59, y + 0.17, 155.79), v(x + 38.59, y + 0.17, 117.08), 0.041, iron, 5);
  B(x + 38.381, y, 116.531, x + 38.86, y + 0.34, 117.104, safety);
}
export function cielo() {
  group('布洛尔联合教堂与施工中的 Cielo · Bloor Street United Church / Huron Street');
  belfry();
  const base = rect(264.82, 644.47, 280.72, 668.84);
  perimeter(base, (w, i) => {
    curtain(0, w, 0.07, 0.12, 15.33, Math.ceil(w / 1.91), 4, [1], 2.613);
    for (let j = 0; j < 4; j++) B(0, -0.169, 2.386 + j * 3.79, w, 0.031, 3.923 + j * 3.79, porcelain);
    for (let j = 0; j < 10; j++) B((j * w) / 10, -0.241, 0.081, (j * w) / 10 + 0.081, 0.231, 15.73, zinc);
  });
  crown(base, 15.53);
  // The retained flank is strapped to a free-standing steel frame on
  // Huron. Leave the grade open between church and new podium.
  place(v(305.802, 649.363), Y, () => {
    for (let i = 0; i < 3; i++) {
      const a = i * 3.161,
        b = a + 3.149;
      masonry(a, b, 0.631, 0.174, 10.342, [], 3201 + i, 0x61594e, 0.292);
      B(a, 0.674, 0.16, b, 1.169, 10.391, ironstone);
      opening((a + b) / 2, 0.418, 3.162, 8.129, 1.218, 8.31, ironstone, stone, true, 2);
      for (const z of [1.179, 3.048, 9.716]) B(a, 0.374, z, b, 0.702, z + 0.158, cream);
    }
    for (let j = 0; j <= 4; j++) {
      const x = 3.036 * j;
      for (const y of [-0.722, 0.209]) {
        B(x - 0.15, y - 0.163, 0.09, x + 0.177, y + 0.161, 0.468, concrete);
        B(x - 0.095, y - 0.097, 0.466, x + 0.091, y + 0.095, 11.479, iron);
        for (let k = 0; k < 4; k++) {
          const z = 0.459 + 3.556 * k;
          B(x - 0.123, y - 0.111, z, x + 0.131, y + 0.12, z + 0.147, zinc);
          if (j < 4) {
            B(x - 0.139, y - 0.072, z + 0.313, x + 3.067, y + 0.077, z + 0.484, lead);
            if (k < 3) rod(v(x, y, z + 0.473), v(x + 3.014, y, z + 3.796), 0.072, zinc, 5);
          }
        }
      }
      for (const z of [2.741, 6.691, 10.922]) B(x - 0.11, -0.802, z, x + 0.133, 0.654, z + 0.151, lead);
    }
  });
  const tower = rect(267.68, 658.41, 306.24, 685.63);
  B(271.63, 664.23, 0.14, 283.24, 674.72, 112.13, pewter);
  B(287.51, 666.21, 0.115, 296.47, 673.94, 113.64, concrete);
  for (let j = 0; j < 34; j++) {
    const z = 1.91 + j * 3.247;
    B(267.68, 658.41, z, 306.24, 685.63, z + 0.233, pewter);
    for (let x = 272; x < 305; x += 7.69)
      for (let y = 661.63; y < 684; y += 6.76) B(x, y, z + 0.21, x + 0.474, y + 0.527, z + 3.25, concrete);
  }
  perimeter(tower, (w, i) => {
    const n = Math.ceil(w / 4.33),
      d = w / n;
    for (let k = 0; k < n; k++) {
      const a = k * d,
        b = a + d;
      B(a + 0.08, 0.15, 2.03, a + 0.438, 0.78, 109.08, concrete);
      const clad = 11 + ((k * 7 + i * 3) % 6);
      for (let j = 0; j < 33; j++) {
        const z = 2.15 + j * 3.247;
        if (j < clad) {
          lights(a + 0.433, b + 0.082, z + 0.54, z + 3.017, 3, iron, 0.133, 1.371);
          B(a + 0.419, -0.047, z, b + 0.086, 0.36, z + 0.561, slate);
          if (k % 3 !== 1) B(a - 0.014, -0.192, z, a + 0.467, 0.181, z + 3.17, white);
        } else {
          B(a, 0.062, z + 0.929, b, 0.121, z + 0.992, j >= 30 ? safety : red);
          B(a + d / 2, 0.03, z, a + d / 2 + 0.034, 0.13, z + 1.047, iron);
        }
      }
    }
  });
  for (let i = 0; i < 4; i++) B(265.56 + i * 1.338, 669.15, 0.13, 265.671 + i * 1.338, 669.42, 105.49, red);
  B(265.52, 669.11, 87.08, 267.77, 673.58, 89.83, safety);
  for (let i = 0; i < 8; i++) {
    const y = 660.13 + i * 3.277;
    B(306.214, y, 0.147, 306.399, y + 0.181, 11.223, concrete);
    for (let j = 0; j < 3; j++) {
      const z = 2.199 + 3.247 * j;
      B(306.31, y + 0.19, z, 306.444, y + 2.917, z + 0.78, j === 0 ? navy : lead);
      B(306.269, y, z + 2.671, 306.403, y + 3.263, z + 2.78, zinc);
      for (let t = 0; t < 2; t++)
        B(306.291, y + 0.233 + t * 1.476, z + 0.878, 306.414, y + 1.538 + t * 1.476, z + 2.673, glazing(-7));
    }
  }
  for (let j = 0; j < 8; j++) {
    const x = 267.611 + j * 4.801;
    for (const y of [658.257, 685.762]) {
      B(x, y - 0.154, 107.929, x + 4.739, y + 0.143, 110.979, safety);
      B(x - 0.128, y - 0.23, 107.666, x + 0.116, y + 0.221, 111.717, lead);
      for (let k = 0; k < 3; k++)
        B(x - 0.044, y - 0.226, 108.287 + k * 1.137, x + 4.782, y + 0.218, 108.373 + k * 1.137, red);
    }
  }
  constructionLift(295.21, 676.17);
  // Scaffold leaves the sidewalk clear; poles stop inside the site fence.
  for (let i = 0; i < 18; i++) {
    const x = 265.41 + i * 2.38;
    for (const y of [640.91, 642.17]) B(x, y, 0.16, x + 0.069, y + 0.069, 4.39, zinc);
    B(x - 0.065, 640.827, 0.189, x + 0.154, 642.321, 0.281, pewter);
    B(x - 0.079, 640.788, 3.041, x + 0.128, 642.473, 3.184, lead);
    for (const z of [0.273, 1.816, 2.917]) B(x - 0.033, 640.879, z, x + 0.102, 641.013, z + 0.053, iron);
    if (i === 17) continue;
    B(x + 0.617, 641.403, 3.034, x + 1.773, 641.624, 3.117, white);
    B(x + 0.681, 641.427, 3.017, x + 1.71, 641.602, 3.044, lamp);
    rod(v(x, 640.931, 0.27), v(x + 2.384, 640.931, 3.18), 0.028, zinc, 5);
    B(x, 640.84, 3.174, x + 2.384, 642.416, 3.382, oak);
    B(x, 640.78, 3.386, x + 2.389, 640.97, 4.339, navy);
    if (i % 5 === 1) {
      inscription('CIELO', x + 0.211, 640.758, 3.639, 1.93, 0.412, lit);
      emitter(v(x + 1.21, 641.428, 2.89), 3.876, 21, 0xffe1c9, 2);
    } else if (i % 5 === 3) {
      inscription('COLLECDEV', x + 0.193, 640.748, 3.802, 1.97, 0.172, white);
      inscription('MARKEE', x + 0.388, 640.748, 3.592, 1.594, 0.139, pale);
    }
  }
  place(v(307.21, 644.61), Y, () => {
    for (let i = 0; i < 17; i++) {
      B(i * 2.44, 0.04, 0.14, (i + 1) * 2.44, 0.142, 2.39, i % 3 ? iron : navy);
      B(i * 2.44, 0, 0.134, i * 2.44 + 0.072, 0.192, 2.48, zinc);
      if (i % 4 === 1) lightbox('CAUTION', i * 2.44 + 1.22, -0.031, 1.27, 1.46, 0.37, safety, black);
    }
  });
}
