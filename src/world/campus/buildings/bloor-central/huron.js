import {
  track,
  notice,
  casework,
  M,
  B,
  X,
  Y,
  Z,
  v,
  rod,
  quad,
  panel,
  door,
  place,
  group,
  room,
  emitter,
  lamp,
  screen,
  inscription,
  ribbon,
  masonry,
  roofUnit,
  rail,
  lightbox,
  lights,
  curtain,
  opening,
  rect,
  perimeter,
  crown,
  plate,
  span,
  pavement,
  arch,
  row,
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
  glazing,
  claret,
  green,
  lightGold,
  porcelain,
  maple,
  bronze,
  brown,
  brass,
  pair,
  boxGarden,
  menu,
  table,
  till,
  pendant,
  shelf,
} from './fittings.js';
import { block } from '../../../../engine/geometry/context.js';
const russet = new M(0xad5334, 0.0215),
  tobacco = new M(0x946341, 0.0215),
  tan = new M(0xb59c7b, 0.0215),
  peach = new M(0xab8067, 0.0216),
  ink = new M(0x242532, 0.321),
  dark = new M(0x373945, 0.245);
export function centre() {
  group('多伦多巴哈伊中心 · 288 Bloor West / Huron');
  const ring = [
    [328.61, 642.22],
    [334.16, 642.39],
    [335.45, 643.94],
    [336.98, 642.4],
    [346.54, 642.49],
    [347.58, 643.62],
    [348.82, 642.47],
    [353.43, 642.56],
    [354.75, 643.76],
    [354.51, 659.41],
    [348.48, 659.27],
    [348.68, 662.66],
    [355, 662.73],
    [355.24, 669.35],
    [351.55, 669.32],
    [348.32, 669.22],
    [346.64, 671.02],
    [346.64, 673.8],
    [349.52, 673.92],
    [349.54, 680.07],
    [336.02, 679.89],
    [335.09, 669.22],
    [333.33, 669.2],
    [333.45, 660.05],
    [329.91, 659.99],
    [328.4, 658.36],
    [328.48, 652.69],
    [329.72, 651.65],
    [328.5, 650.83],
  ];
  perimeter(ring, (w, i) => {
    B(0, 0, 0.079, w, 0.46, 0.96, pewter);
    if (i === 3) {
      const c = w / 2;
      for (const x of [c - 3.31, c + 3.31]) {
        row(x - 1.47, x + 1.47, 0, 0.96, 5.69, 1, 1.26, 1.991, 4.61, russet, peach, true, 2);
      }
      B(c - 1.84, 0.022, 0.958, c + 1.84, 1.33, 1.219, stone);
      B(c - 1.87, 1.52, 1.21, c + 1.87, 1.696, 5.82, brown);
      door(c, 1.437, 1.216, 2.103, 2.728, bronze);
      arch(c, 0, 3.643, 1.818, 0.243, 0.218, russet, 21);
      arch(c, 0.023, 3.643, 2.063, 0.078, 0.123, peach);
      for (let j = 0; j < 16; j++) {
        const p = (a) => v(c + 1.824 * Math.cos(a), 0.021, 3.65 + 1.824 * Math.sin(a)),
          a = p((j * Math.PI) / 16),
          b = p(((j + 1) * Math.PI) / 16);
        quad(a, b, b.add(Y.scale(1.51)), a.add(Y.scale(1.51)), brown);
        quad(a, v(a.x, 0.021, 5.69), v(b.x, 0.021, 5.69), b, russet);
      }
      for (const t of pair) B(c + t * 1.823, -0.076, 1.186, c + t * 1.96, 1.53, 3.651, russet);
      for (let j = 0; j < 7; j++)
        B(c - 1.891, -2.314 + 0.341 * j, 0.124, c + 1.891, 0.241, 0.32 + j * 0.149, pewter);
      rod(v(c, -2.31, 1.253), v(c, 0.231, 2.236), 0.036, iron, 6);
      for (const j of [0, 3, 6])
        rod(v(c, -2.14 + j * 0.35, 0.351 + j * 0.14), v(c, -2.14 + j * 0.35, 1.315 + j * 0.137), 0.029, iron, 6);
      for (const side of pair) {
        const x = c + side * 1.493;
        B(x - 0.112, 1.351, 1.33, x + 0.112, 1.551, 3.872, bronze);
        B(x - 0.109, 1.276, 2.421, x + 0.116, 1.361, 2.971, brass);
        B(x - 0.093, 1.253, 2.468, x + 0.088, 1.302, 2.919, lamp);
        for (let k = 0; k < 5; k++) {
          const t = c + side * (1.892 + 0.33 * k);
          B(t - 0.099, -0.127, 5.354, t + 0.1, 0.079, 5.713, tobacco);
        }
      }
      for (let j = 0; j < 19; j++) {
        const x = c - 1.822 + 0.19 * j;
        B(x, -2.37, 0.289, x + 0.143, -2.318, 0.314, stone);
      }
      for (let j = 0; j < 9; j++) {
        const a = (j * Math.PI) / 4.5,
          b = a + Math.PI / 9;
        const p = v(c + 0.369 * Math.cos(a), 1.304, 4.466 + 0.369 * Math.sin(a));
        for (const d of [a - Math.PI / 9, b])
          rod(p, v(c + 0.194 * Math.cos(d), 1.305, 4.466 + 0.194 * Math.sin(d)), 0.024, brass, 5);
      }
      emitter(v(c, 0.468, 3.867), 3.924, 26, 0xffe6b3, 2);
      row(0, w, 0, 5.69, 10.02, 4, 1.166, 6.133, 8.958, russet, peach, true, 1);
    } else if (w < 2.67) B(0, 0, 0.959, w, 0.343, 10.02, russet);
    else {
      row(0, w, 0, 0.959, 5.687, Math.ceil(w / 3.1), 1.136, 1.48, 4.471, russet, peach, true, 1);
      row(0, w, 0, 5.687, 10.02, Math.ceil(w / 3.1), 1.036, 6.187, 8.94, russet, peach, true, 1);
    }
    for (const z of [0.931, 1.296, 5.609, 8.984, 9.272, 9.521])
      B(-0.043, -0.101, z, w + 0.04, 0.199, z + 0.096, tobacco);
    for (let x = 0.131; x < w; x += 0.326) B(x, -0.156, 9.411, x + 0.113, 0.16, 9.733, russet);
  });
  crown(ring, 10.048, peach);
  roofUnit(333.13, 652.01, 10.05, 3.55, 2.8, 1.186);
  B(337.12, 639.81, 0.111, 338.65, 640.121, 2.547, cream);
  for (const [j, k] of ['TORONTO', 'BAHAI', 'CENTRE', '288 BLOOR W'].entries())
    inscription(k, 337.291, 639.782, 1.898 - j * 0.291, 1.196, j === 3 ? 0.103 : 0.172, ink);
  for (const [a, b] of [
    [328.94, 336.94],
    [343.94, 354.63],
  ])
    rail(a, b, 640.841, 0.18, 1.021);
}
function banquette(x, y) {
  // Upholstered back rolls around the ends of the horseshoe-shaped seat.
  const ochre = new M(0xc18b28, 0.19);
  for (let i = 0; i < 15; i++) {
    const t = (j, r, z) => v(x + Math.cos((j * Math.PI) / 15) * r, y + 0.67 * Math.sin((j * Math.PI) / 15) * r, z);
    quad(t(i, 1.69, 0.683), t(i + 1, 1.69, 0.683), t(i + 1, 1.038, 0.683), t(i, 1.038, 0.683), ochre);
    quad(t(i, 1.038, 0.681), t(i + 1, 1.038, 0.681), t(i + 1, 1.034, 0.317), t(i, 1.034, 0.317), ochre);
    quad(t(i, 1.034, 0.326), t(i + 1, 1.034, 0.326), t(i + 1, 1.089, 0.212), t(i, 1.089, 0.212), oak);
    quad(t(i, 1.675, 0.541), t(i + 1, 1.675, 0.541), t(i + 1, 1.797, 1.321), t(i, 1.797, 1.321), ochre);
    rod(t(i, 1.805, 1.292), t(i + 1, 1.805, 1.292), 0.096, ochre, 7);
    rod(t(i, 1.659, 0.636), t(i, 1.791, 1.277), 0.011, maple, 4);
  }
}
function fox() {
  const d = 35.4;
  room(0.361, d - 0.217, 5.38, 6.91, bronze);
  const sections = [0, 5.28, 10.32, 15.46, 20.58, 25.86, 31.08, 35.4];
  for (let j = 0; j < 7; j++) {
    const a = sections[j],
      b = sections[j + 1],
      c = (a + b) / 2;
    screen(a + 0.517, b - 0.47, 4.05, j === 0 ? 2 : 3, j === 0 ? 0 : j === 5 ? 1 : -1, black, 0.364, 0.271);
    B(a + 0.34, -0.083, 3.764, b - 0.345, 0.612, 5.371, dark);
    B(a + 0.426, -0.024, 5.368, b - 0.426, 0.39, 5.819, iron);
    lights(a + 0.411, b - 0.407, 5.813, 8.022, 3, dark, 0.473, 1.093);
    rail(a + 0.381, b - 0.349, -0.051, 5.817, 6.89, iron);
    B(a - 0.073, -0.209, 8.019, b + 0.082, 0.827, 8.696, dark);
    B(a - 0.362, -0.276, 0.128, a + 0.406, 0.523, 8.616, dark);
    for (let i = 0; i < 3; i++) {
      const z = 0.611 + i * 1.394;
      B(a - 0.233, -0.321, z, a + 0.279, -0.256, z + 1.234, iron);
      panel(a - 0.174, a + 0.226, -0.331, z + 0.052, z + 1.182, dark);
    }
    B(a - 0.059, -0.394, 2.343, a + 0.099, -0.204, 2.963, brass);
    B(a - 0.043, -0.418, 2.416, a + 0.088, -0.391, 2.901, lit);
    track(a + 0.527, b - 0.522, 1.041, 5.299, 4, 0.42);
    for (const t of pair) {
      const x = c + t * 1.722;
      B(x - 0.192, 0.682, 5.873, x + 0.158, 0.817, 7.867, pewter);
      for (let l = 0; l < 4; l++)
        B(x - 0.167 + l * 0.079, 0.658, 5.893, x - 0.138 + l * 0.079, 0.704, 7.854, cream);
    }
    B(c - 0.711, 1.07, 5.827, c + 0.703, 1.403, 6.328, oak);
    if (j < 4) {
      if (j === 1 || j === 2) {
        banquette(c, 1.634);
        for (const t of pair) {
          const u = c + t * 0.531;
          rod(v(u, 1.671, 0.212), v(u, 1.671, 0.938), 0.059, bronze, 6);
          rod(v(u, 1.671, 0.912), v(u, 1.671, 0.982), 0.483, cream, 12);
          for (let k = 0; k < 2; k++) {
            rod(v(u + 0.194, 1.506 + k * 0.371, 0.984), v(u + 0.194, 1.506 + k * 0.371, 1.018), 0.111, white, 8);
            rod(v(u - 0.201, 1.547 + k * 0.311, 0.984), v(u - 0.201, 1.547 + k * 0.311, 1.133), 0.047, brass, 7);
          }
        }
        B(a + 0.477, 6.382, 0.184, b - 0.477, 6.878, 4.172, oak);
        for (let k = 0; k < 6; k++) {
          const z = 1.173 + 0.468 * k;
          B(a + 0.532, 6.231, z, b - 0.536, 6.446, z + 0.042, brass);
          for (let n = 0; n < 22; n++) {
            const x = a + 0.594 + 0.177 * n;
            B(
              x,
              6.247,
              z + 0.042,
              x + 0.148,
              6.391,
              z + 0.324 + 0.039 * ((k + n) % 3),
              [peach, lightGold, oak, tan][(n + 3 * k) % 4],
            );
          }
        }
      } else {
        if (j === 3) for (const t of pair) table(c + t * 1.115, 1.838);
        till(a + 0.51, b - 0.449, 4.173, oak);
        menu(c - 1.118, 6.739, 2.311, 2.366, 0.946);
        for (let k = 0; k < 5; k++) {
          const x = c - 0.878 + 0.251 * k;
          rod(v(x, 4.373, 1.173), v(x, 4.373, 1.826), 0.041, brass, 7);
          rod(v(x, 4.136, 1.553), v(x, 4.392, 1.553), 0.029, brass, 6);
          rod(v(x, 4.373, 1.699), v(x, 4.373, 1.996), 0.045, oak, 6);
          rod(v(x, 4.211, 1.183), v(x, 4.211, 1.394), 0.044, cream, 7, 0.063);
        }
      }
      track(a + 0.631, b - 0.487, 3.211, 5.368, 4, 0.425);
      rod(v(c, 1.862, 4.419), v(c, 1.862, 5.389), 0.017, brass, 6);
      pendant(c, 1.862, 4.518);
    } else if (j === 5) {
      for (const x of [a + 0.573, b - 0.79]) B(x, 1.057, 0.181, x + 0.221, 4.019, 3.637, dark);
      for (let k = 0; k < 16; k++)
        B(a + 0.502 + k * 0.257, 5.719, 0.171, a + 0.617 + k * 0.257, 5.897, 4.718, oak);
      till(c - 1.777, c + 1.733, 4.638, cream);
      inscription('SAINT GEORGE', c - 1.62, 5.671, 2.441, 3.234, 0.336, lightGold);
      B(a + 0.762, -0.339, 0.19, b - 0.762, 1.063, 0.208, iron);
      track(a + 0.692, b - 0.651, -0.873, 3.681, 4, 0.039);
    } else {
      B(a + 0.387, 2.194, 0.203, b - 0.423, 3.182, 0.581, peach);
      B(a + 0.387, 3.026, 0.506, b - 0.423, 3.246, 1.106, peach);
      boxGarden(c - 0.919, c + 0.918, 1.256, brass);
    }
  }
  B(35, -0.157, 0.162, 35.404, 0.476, 8.49, dark);
  for (const [s, z, w, h] of [
    ['THE', 4.966, 1.924, 0.463],
    ['FORTUNATE', 4.628, 2.91, 0.232],
    ['FOX', 3.885, 2.288, 0.61],
  ])
    inscription(s, 2.663 - w / 2, -0.212, z, w, h, lightGold);
  B(22.21, -1.029, 3.693, 32.67, 0.126, 5.672, dark);
  for (let j = 0; j < 14; j++) B(22.21, -1.068, 3.737 + 0.138 * j, 32.67, -1.024, 3.759 + 0.138 * j, iron);
  inscription('SAINT', 23.273, -1.083, 4.792, 2.186, 0.444, lightGold);
  inscription('GEORGE', 23.26, -1.083, 4.237, 2.216, 0.44, lightGold);
  for (const x of [6.62, 10.26, 13.82]) {
    table(x, -1.21, 0.195);
    rod(v(x + 0.127, -1.21, 0.179), v(x + 0.127, -1.21, 3.06), 0.038, lead, 6);
    rod(v(x + 0.127, -1.21, 2.691), v(x + 0.127, -1.21, 3.154), 1.366, white, 8, 0.04);
  }
  rail(4.53, 15.84, -2.113, 0.186, 1.139);
  boxGarden(18.69, 20.11, -0.912);
  for (const x of [22.892, 24.031, 30.401, 31.493]) {
    boxGarden(x, x + 0.998, -1.059, iron);
    for (let i = 0; i < 11; i++) {
      const p = v(x + 0.523, -0.816, 0.719),
        q = v(
          x + 0.528 + 0.487 * Math.cos(i * 2.17),
          -0.812 + 0.282 * Math.sin(i * 1.451),
          1.187 + 0.268 * Math.sin(i),
        );
      rod(p, q, 0.032, green, 5, 0.068);
      rod(q, q.add(Z.scale(0.136)), 0.082, i % 4 === 2 ? red : lightGold, 6, 0.048);
    }
  }
  B(28.178, -1.094, 0.22, 29.169, -0.953, 1.217, black);
  menu(28.214, -1.144, 0.449, 0.91, 0.659);
  for (const x of [28.222, 29.069]) rod(v(x, -1.09, 0.2), v(x, -0.712, 0.183), 0.048, iron, 6);
}
function owl() {
  // Coarse ceramic diamonds and the two eyes of the mural on the blank
  // wall. Geometry only, with no sampled photograph or lettering texture.
  const tile = (x, z, m) => {
    quad(v(x - 0.295, 0, z), v(x, 0, z - 0.348), v(x + 0.295, 0, z), v(x, 0, z + 0.348), m);
  };
  for (let j = 0; j < 29; j++)
    for (let i = 0; i < 15; i++) {
      let x = (i - 7) * 0.6 + (j % 2) * 0.302,
        z = 11.31 + j * 0.703;
      if (j < 9) tile(5.44 + x, z, (i + j) % 2 ? white : lead);
      else if (Math.abs(x) < (j > 24 ? 3.54 : 2.245 + 0.081 * (j - 10)))
        tile(5.44 + x, z, [navy, ink, slate, zinc][(i * 3 + j) % 4]);
    }
  for (const s of pair) {
    const x = 5.48 + s * 1.56;
    rod(v(x, -0.051, 26.43), v(x, 0, 26.43), 1.016, cream, 16);
    rod(v(x, -0.086, 26.43), v(x, -0.051, 26.43), 0.547, black, 16);
  }
}
export function hotel() {
  group('金普顿圣乔治酒店与幸运狐酒吧 · Kimpton Saint George and The Fortunate Fox');
  const plinth = [
    [361.97, 641.62],
    [397.37, 642.01],
    [396.52, 665.02],
    [388.51, 665.18],
    [388.51, 677.66],
    [403.36, 677.66],
    [403.19, 693.41],
    [357.2, 692.91],
    [357.36, 677.55],
    [361.65, 677.55],
  ];
  perimeter(plinth, (w, i) => {
    if (!i) fox();
    else {
      for (let j = 0; j < 2; j++)
        row(
          0,
          w,
          0,
          0.146 + j * 4.2,
          4.35 + j * 4.2,
          Math.max(1, Math.round(w / 3.21)),
          1.427,
          1.016 + j * 4.2,
          3.398 + j * 4.2,
          tan,
          cream,
          false,
          2,
        );
    }
    for (let j = 0; j < 2; j++)
      row(
        0,
        w,
        0,
        8.55 + j * 3.631,
        12.181 + j * 3.631,
        Math.max(1, Math.round(w / 3.19)),
        1.337,
        9.269 + j * 3.631,
        11.566 + j * 3.631,
        tan,
        peach,
        false,
        1,
      );
    B(0, -0.109, 8.51, w, 0.186, 8.831, cream);
  });
  crown(plinth, 15.85);
  const shaft = [
    [370.03, 643.12],
    [390.06, 643.24],
    [389.73, 653.84],
    [391.19, 653.77],
    [391.28, 662.5],
    [388.49, 662.38],
    [388.5, 677.71],
    [397, 677.71],
    [396.96, 688.3],
    [390.12, 688.11],
    [390.11, 689.82],
    [368.4, 689.87],
    [363.33, 688.61],
    [363.22, 677.68],
    [371.56, 677.69],
    [371.71, 662.3],
    [368.35, 662.58],
    [368.39, 657.74],
    [368.92, 657.74],
    [368.84, 653.75],
    [370.39, 653.86],
  ];
  perimeter(shaft, (w, i) => {
    const z0 = [4, 6, 7, 8, 11, 12, 13].includes(i) ? 8.544 : 15.84,
      top = [6, 7, 8, 9, 10, 11, 12, 13].includes(i) ? 33.71 : 42.317;
    if (i === 20 || w < 2.391) {
      B(0, 0.02, z0, w, 0.335, top, tan);
      return;
    }
    const count = Math.max(1, Math.round(w / 3.039));
    for (let j = 0; j < Math.round((top - z0) / 3.0); j++) {
      const d = (top - z0) / Math.round((top - z0) / 3.0),
        z = z0 + j * d;
      row(0, w, 0, z, z + d, count, 1.217, z + 0.633, z + d - 0.364, tan, peach, false, 1);
    }
    for (let j = 0; j <= count; j++)
      B((w * j) / count - 0.164, -0.118, z0, (w * j) / count + 0.164, 0.12, top + 0.29, tan);
  });
  const north = shaft.slice(6, 15);
  crown(north, 33.715, tan);
  const tower = [...shaft.slice(0, 7), shaft[14], ...shaft.slice(15)];
  span(shaft[6], shaft[14], (w) => {
    for (let j = 0; j < 3; j++)
      row(
        0,
        w,
        0,
        33.71 + j * 2.868,
        36.578 + j * 2.868,
        5,
        1.363,
        34.117 + j * 2.868,
        36.15 + j * 2.868,
        tan,
        peach,
      );
  });
  crown(tower, 42.33, tan);
  roofUnit(376.82, 662.72, 42.34, 5.92, 7.18, 1.589);
  roofUnit(369.53, 681.74, 33.722, 6.98, 2.53, 2.249);
  roofUnit(388.94, 680.87, 33.721, 3.217, 2.226, 1.513);
  place(v(369.67, 654.01), Y.scale(-1), () => {
    B(0, 0, 8.681, 11, 0.99, 42.381, tan);
    place(v(0, -0.04), X, owl);
    inscription('SAINT', 2.944, -0.123, 36.424, 5.03, 1.031, white);
    inscription('GEORGE', 2.787, -0.126, 35.028, 5.39, 1.041, white);
  });
}
function pharmacy() {
  const stores = [
    [0, 5.71, 2, 1],
    [5.71, 18.31, 5, 2],
    [18.31, 24.859, 3, 0],
    [24.859, 34.64, 5, 3],
    [34.64, 41.11, 3, 1],
  ];
  stores.forEach(([l, r, n, entry], i) => {
    const c = (l + r) * 0.5;
    room(l, r, 4.61, 5.123, i === 1 ? oak : pale);
    screen(l + 0.321, r - 0.318, 3.733, n, entry, i === 1 ? claret : bronze, 0.218, i === 1 ? 0.893 : 0.3);
    B(l, -0.141, 0.181, l + 0.323, 0.717, 5.013, stone);
    B(r - 0.336, -0.14, 0.179, r, 0.685, 5.023, stone);
    B(l + 0.281, -0.166, 3.426, r - 0.287, 0.6, 5.018, stone);
    for (let k = 0; k < 5; k++)
      B(l - 0.007, -0.146, 0.32 + k * 0.713, l + 0.344, 0.035, 0.337 + k * 0.713, pewter);
    if (i === 1) {
      for (const x of [l + 2, l + 4.249, r - 4.19, r - 1.98]) {
        table(x, 1.411);
        pendant(x, 1.409, 3.982);
      }
      // The red doors sit well behind a small fabric valance. Two metal
      // folding gates stack against the sides of the stone opening.
      for (const side of pair) {
        const x = c + side * 1.175;
        B(x - 0.139, -0.262, 0.131, x + 0.137, 1.142, 3.631, cream);
        B(x - 0.139, -0.306, 0.16, x + 0.148, -0.043, 0.427, stone);
        for (let i = 0; i < 8; i++) {
          const y = 0.011 + i * 0.133;
          rod(v(x - side * 0.177, y, 0.298), v(x - side * 0.177, y, 2.627 + i * 0.011), 0.023, ink, 5);
        }
        for (const z of [0.394, 1.477, 2.538])
          B(x - side * 0.211, -0.097, z, x - side * 0.138, 1.068, z + 0.039, iron);
        const u = c + side * 0.477;
        B(u - 0.486, 1.007, 0.24, u + 0.494, 1.133, 0.778, claret);
        B(u - 0.491, 1.014, 2.472, u + 0.495, 1.15, 2.731, claret);
        for (let j = 0; j < 12; j++) {
          const ring = (k) =>
            v(u + 0.127 * Math.cos((k * Math.PI) / 6), 0.918, 1.667 + 0.127 * Math.sin((k * Math.PI) / 6));
          rod(ring(j), ring(j + 1), 0.014, brass, 5);
        }
        B(u - 0.028, 0.92, 1.376, u + 0.033, 1.118, 1.523, brass);
        const a = u + side * 2.399;
        B(a - 0.58, 3.839, 1.652, a + 0.611, 4.881, 1.712, maple);
        for (let j = 0; j < 5; j++) {
          const t = a - 0.459 + j * 0.231;
          rod(v(t, 4.302, 1.712), v(t, 4.302, 2.196), 0.085, j % 2 ? green : brown, 7);
          rod(v(t, 4.302, 2.158), v(t, 4.302, 2.34), 0.039, green, 7);
          B(t - 0.069, 4.211, 1.836, t + 0.069, 4.263, 2.004, cream);
        }
      }
      B(c - 1.046, -0.287, 0.174, c + 1.054, 1.223, 0.237, tobacco);
      for (let i = 0; i < 8; i++)
        B(c - 0.982 + i * 0.27, -0.283, 0.238, c - 0.969 + i * 0.27, 1.103, 0.246, peach);
      B(c - 1.353, -0.978, 3.261, c + 1.356, 0.277, 3.594, claret);
      B(c - 1.351, -0.993, 3.361, c + 1.36, 0.079, 3.574, red);
      B(c - 1.431, -1.063, 3.567, c + 1.434, 0.269, 3.683, bronze);
      B(c - 1.377, -0.309, 3.764, c + 1.387, -0.129, 4.498, pewter);
      inscription('BAR', c - 1.206, -0.357, 4.061, 0.357, 0.162, lead);
      inscription('MERCURIO', c - 0.697, -0.361, 3.975, 1.902, 0.292, dark);
      B(c - 1.401, -0.372, 4.49, c + 1.407, -0.132, 4.552, lead);
      B(c - 0.888, -0.341, 3.159, c + 0.887, 0.039, 3.244, lamp);
      emitter(v(c, 0.42, 2.853), 4.166, 34, 0xffdec4, 2);
      till(c - 3.69, c + 3.42, 3.597);
      menu(c - 1.417, 4.957, 2.461, 2.838, 0.842);
      for (const s of pair) {
        const x = c + s * 0.506;
        for (const t of pair) {
          const u = x + t * 0.378;
          B(u - 0.048, 0.988, 0.243, u + 0.048, 1.054, 2.493, claret);
        }
        B(x - 0.41, 0.953, 0.333, x + 0.412, 1.063, 0.701, new M(0x642228, 0.235));
        rod(v(c + s * 0.122, 0.842, 1.156), v(c + s * 0.122, 0.842, 1.648), 0.027, brass, 6);
        for (const z of [1.187, 1.63])
          rod(v(c + s * 0.122, 0.824, z), v(c + s * 0.122, 1.079, z), 0.028, brass, 6);
        for (let i = 0; i < 6; i++) {
          const d = 0.112 + i * 0.143,
            u = c + s * 0.981;
          rod(v(u, d, 0.431), v(u, d + 0.134, 1.429), 0.013, iron, 4);
          rod(v(u, d, 1.421), v(u, d + 0.134, 0.431), 0.013, iron, 4);
        }
        track(c + (s < 0 ? -5.637 : 1.944), c + (s > 0 ? 5.637 : -1.944), 0.084, 3.407, 3, 0.27);
        for (let j = 0; j < 14; j++) {
          const u = c + s * (1.379 + j * 0.331);
          B(u - 0.149, -0.191, 3.681, u + 0.164, -0.148, 4.936, j % 3 ? stone : cream);
        }
      }
      for (let j = 0; j < 9; j++)
        B(c - 1.287 + j * 0.309, -0.699, 3.239, c - 1.273 + j * 0.309, -0.071, 3.27, brass);
    } else if (i === 2) {
      lightbox('SPECS ON BLOOR', c, -0.291, 3.681, 5.636, 0.733, black);
      track(c - 1.112, r - 0.481, 0.46, 3.401, 5, 0.17);
      B(c - 0.886, 1.165, 0.197, r - 0.478, 1.446, 2.711, tobacco);
      B(c - 0.801, 1.128, 0.372, r - 0.491, 1.179, 2.651, pale);
      for (let j = 0; j < 4; j++) {
        const z = 0.709 + j * 0.386;
        B(c - 0.806, 0.711, z, r - 0.531, 1.189, z + 0.042, zinc);
        B(c - 0.781, 0.951, z + 0.347, r - 0.552, 1.142, z + 0.388, lamp);
        for (let k = 0; k < 8; k++) {
          const x = c - 0.531 + k * 0.427,
            m = [ink, tobacco, bronze, navy][(k * 3 + j) % 4];
          B(x - 0.054, 0.849, z + 0.042, x + 0.052, 1.059, z + 0.107, porcelain);
          B(x - 0.031, 0.887, z + 0.097, x + 0.029, 0.951, z + 0.169, zinc);
          rod(v(x - 0.029, 0.879, z + 0.169), v(x + 0.03, 0.879, z + 0.169), 0.009, m, 5);
          for (const t of pair) {
            const u = x + t * 0.071,
              p = (s) =>
                v(u + 0.055 * Math.cos((s * Math.PI) / 4), 0.876, z + 0.156 + 0.037 * Math.sin((s * Math.PI) / 4));
            for (let q = 0; q < 8; q++) rod(p(q), p(q + 1), 0.0067, m, 4);
            rod(v(u + t * 0.052, 0.876, z + 0.169), v(u + t * 0.054, 1.062, z + 0.158), 0.007, m, 4);
          }
        }
      }
      till(l + 0.513, l + 3.463, 3.343, white);
      B(c + 0.614, 4.697, 0.228, r - 0.431, 4.85, 3.521, ink);
      B(c + 0.721, 4.632, 1.411, r - 0.533, 4.717, 3.193, porcelain);
      for (let j = 0; j < 4; j++)
        B(c + 0.719 + j * 0.481, 4.542, 1.433, c + 0.793 + j * 0.481, 4.666, 3.194, lamp);
    } else if (i === 3) {
      lightbox('SNOWDON PHARMACY', c, -0.279, 3.636, 8.798, 0.898, green);
      // The dated exterior photograph records a separate framed history
      // plaque. Preserve the four years, without guessing a current licence.
      const plaque = l + 5.312;
      B(plaque - 0.531, 0.024, 1.125, plaque + 0.536, 0.19, 2.34, brass);
      B(plaque - 0.501, -0.012, 1.158, plaque + 0.498, 0.069, 2.308, bronze);
      B(plaque - 0.469, -0.039, 1.189, plaque + 0.466, 0.026, 2.279, cream);
      inscription('SNOWDON', plaque - 0.382, -0.057, 2.013, 0.768, 0.144, bronze);
      inscription('CHEMISTS', plaque - 0.291, -0.059, 1.891, 0.582, 0.061, green);
      inscription('DRUGGISTS', plaque - 0.317, -0.057, 1.781, 0.631, 0.081, green);
      for (const [j, year] of ['1906', '1939', '1970', '1974'].entries()) {
        const t = 1.301 + j * 0.109;
        panel(plaque - 0.371, plaque + 0.121, -0.059, t + 0.022, t + 0.047, bronze);
        inscription(year, plaque + 0.156, -0.057, t, 0.228, 0.073, lead);
      }
      shelf(l + 0.477, l + 4.788, 1.09, 5);
      track(l + 0.612, l + 4.822, 0.571, 3.441, 5, 0.242);
      till(c + 0.538, r - 0.614, 2.761, green);
      inscription('PHARMACY', c + 0.866, 2.737, 0.614, 2.694, 0.229, white);
      notice(r - 1.408, 0.188, 1.39, 0.754, 0.862);
      B(r - 2.278, 0.942, 0.195, r - 0.479, 1.317, 0.917, white);
      for (let i = 0; i < 8; i++) {
        const x = r - 2.144 + i * 0.212,
          z = 0.921;
        rod(v(x, 1.119, z), v(x, 1.119, z + 0.272 + (i % 3) * 0.084), 0.083, i % 2 ? porcelain : white, 8);
        rod(
          v(x, 1.119, z + 0.271 + (i % 3) * 0.084),
          v(x, 1.119, z + 0.333 + (i % 3) * 0.084),
          0.078,
          [green, navy, red][i % 3],
          8,
        );
        B(x - 0.067, 1.017, 1.023, x + 0.069, 1.062, 1.103, green);
      }
      shelf(l + 1.881, r - 0.653, 4.429, 5, 7);
      B(l + 0.762, -0.163, 2.693, l + 1.742, 0.027, 2.995, green);
      B(l + 1.105, -0.201, 2.36, l + 1.409, -0.001, 3.344, green);
    } else if (!i) {
      for (let j = 0; j < 3; j++)
        for (let k = 0; k < 4; k++) {
          const x = l + 0.592 + 0.313 * k,
            z = 0.618 + 0.376 * j;
          B(x, 0.574, z, x + 0.266, 0.718, z + 0.333, [pale, pewter, white][j]);
          panel(x + 0.016, x + 0.245, 0.551, z + 0.229, z + 0.306, [claret, navy, green][(k + j) % 3]);
          panel(x + 0.063, x + 0.229, 0.548, z + 0.048, z + 0.167, tan);
        }
      shelf(l + 0.427, l + 2.445, 1.54);
      shelf(l + 0.241, r - 0.593, 4.326, 4, 3);
      till(l + 2.911, r - 0.46, 3.747);
    } else {
      till(l + 0.451, r - 1.543, 3.48, porcelain);
      boxGarden(l + 0.687, l + 2.121, 0.563);
    }
  });
}
export function medicalArts() {
  group('杰克曼人文楼与墨丘里餐厅 · Medical Arts Building / 262–270 Bloor');
  const ring = [
    [403.83, 642.83],
    [444.94, 642.72],
    [444.98, 654.82],
    [443.65, 654.82],
    [443.63, 660.51],
    [444.97, 660.55],
    [445.07, 684.03],
    [426.48, 683.98],
    [426.62, 660.95],
    [404.17, 661.75],
  ];
  perimeter(ring, (w, i) => {
    const n = Math.max(1, Math.round(w / 3.164));
    if (!i) pharmacy();
    else if (i === 1) {
      B(-0.036, -0.116, 0.123, 0.292, 0.967, 5.04, stone);
      screen(0.294, w - 0.182, 5.039, 6, 2, bronze, 0.129, 0.584);
      B(0.307, 0.6, 0.309, 3.325, 0.693, 4.698, porcelain);
      B(3.368, 4.418, 0.273, w - 0.162, 4.554, 4.998, oak);
      till(6.934, 10.633, 2.773, peach);
      for (const x of [2.79, 9.29]) rod(v(x, -0.267, 0.17), v(x, -0.267, 4.87), 0.409, cream, 16, 0.312);
      B(1.73, -0.868, 4.349, 10.53, 0.889, 5.029, stone);
      inscription('170 ST GEORGE', 3.921, -0.893, 4.582, 4.392, 0.267, lead);
    } else if (w < 2.23) B(0, 0, 0.114, w, 0.4, 5.1, peach);
    else row(0, w, 0, 0.138, 5.037, n, 1.677, 1.047, 3.834, peach, cream, false, 2);
    if (w < 2.23) {
      B(0, 0, 5.01, w, 0.45, 32.11, peach);
      return;
    }
    B(-0.083, -0.21, 4.998, w + 0.078, 0.412, 5.411, cream);
    for (let j = 0; j < 8; j++) {
      const z = 5.407 + j * 3.29;
      row(
        0,
        w,
        0,
        z,
        z + 3.29,
        n,
        Math.min(1.897, (0.71 * w) / n),
        z + 0.689,
        z + 2.764,
        tan,
        j === 7 ? cream : peach,
        false,
        2,
      );
      for (let k = 0; k < n; k++) {
        const x = ((k + 0.5) * w) / n;
        if (i === 0 || i === 1) {
          const m = (j * 17 + k * 9 + j * k) % 9;
          B(x - 0.986, -0.141, z + 0.545, x + 0.987, 0.166, z + 0.711, cream);
          B(x - 0.931, -0.147, z + 2.762, x + 0.932, 0.129, z + 2.856, stone);
          B(x - 0.033, -0.013, z + 0.708, x + 0.033, 0.241, z + 2.739, bronze);
          if (m % 3 !== 0) {
            const s = z + 0.866 + 0.193 * m;
            panel(x - 0.882, x + 0.891, 0.448, s, z + 2.763, m % 2 ? pale : pewter);
            B(x - 0.848, 0.427, s - 0.036, x + 0.857, 0.469, s + 0.023, iron);
          } else {
            B(x - 0.803, 0.577, z + 0.808, x + 0.782, 0.993, z + 0.913, maple);
            B(x - 0.591, 0.644, z + 0.911, x - 0.171, 0.746, z + 1.306, ink);
            B(x + 0.271, 0.657, z + 0.91, x + 0.423, 0.791, z + 1.163, porcelain);
          }
        }
        for (let u = 0; u < 3; u++)
          panel(x - 0.719 + u * 0.505, x - 0.356 + u * 0.505, -0.017, z + 0.176, z + 0.453, peach);
      }
    }
    for (let j = 0; j <= n; j++) {
      const x = (j * w) / n;
      B(x - 0.193, -0.182, 5.336, x + 0.193, 0.28, 32.19, stone);
      for (const z of [5.29, 5.538, 29.928, 31.752]) B(x - 0.276, -0.241, z, x + 0.276, 0.311, z + 0.216, cream);
      for (let u = 0; u < 3; u++)
        B(x - 0.127 + u * 0.104, -0.214, 30.14, x - 0.077 + u * 0.104, -0.149, 31.73, cream);
    }
    B(-0.08, -0.264, 31.587, w + 0.08, 0.47, 32.147, stone);
  });
  crown(ring, 32.18);
  const top = [
    [406.49, 645.56],
    [442.08, 645.48],
    [442.02, 676.36],
    [426.57, 676.33],
    [426.66, 661.07],
    [406.48, 661.54],
  ];
  perimeter(top, (w) =>
    row(0, w, 0, 32.14, 35.711, Math.round(w / 3.271), 1.673, 32.72, 35.082, tan, stone, false, 2),
  );
  crown(top, 35.716, stone);
  B(428.63, 656.49, 35.51, 437.57, 665.97, 40.79, tan);
  roofUnit(416.53, 650.11, 35.72, 6.45, 3.45, 1.49);
}
