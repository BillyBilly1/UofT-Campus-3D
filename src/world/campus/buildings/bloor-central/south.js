import {
  track,
  casework,
  notice,
  lightGold,
  M,
  B,
  X,
  Y,
  Z,
  v,
  place,
  group,
  room,
  screen,
  lightbox,
  inscription,
  canopy,
  boxGarden,
  menu,
  table,
  till,
  pendant,
  shelf,
  emitter,
  lamp,
  glazing,
  ribbon,
  panel,
  rod,
  quad,
  lights,
  curtain,
  rect,
  perimeter,
  crown,
  roofUnit,
  pavement,
  red,
  claret,
  white,
  lit,
  green,
  maple,
  oak,
  iron,
  ash,
  slate,
  cream,
  zinc,
  navy,
  pewter,
  porcelain,
  brass,
  lead,
  black,
} from './fittings.js';
const greenTin = new M(0x255c50, 0.346),
  tan = new M(0xb7a88f, 0.0214),
  plum = new M(0x582b66, 0.23);
function canvas(a, b) {
  // Each seam follows a quadrant, with a shallow curved roll at the valance.
  const p = (x, i) =>
    v(x, 0.034 - 1.498 * Math.sin((i * Math.PI) / 18), 3.192 + 0.914 * Math.cos((i * Math.PI) / 18));
  for (let i = 0; i < 9; i++) {
    quad(p(a, i + 1), p(b, i + 1), p(b, i), p(a, i), greenTin);
    for (const x of [a, b]) {
      quad(p(x, i), p(x, i + 1), v(x, p(x, i + 1).y, 3.19), v(x, p(x, i).y, 3.19), greenTin);
    }
  }
  for (const x of [a + 0.014, (a + b) / 2, b - 0.014])
    for (let i = 0; i < 9; i++) rod(p(x, i), p(x, i + 1), 0.012, green, 4);
  const n = Math.round((b - a) / 0.378);
  for (let i = 0; i < n; i++) {
    const x = a + ((b - a) * i) / n,
      u = x + (b - a) / n;
    const r = (x, z) => v(x, -1.463, z);
    quad(r(x, 3.056), r(x + 0.036, 3.009), r(u - 0.034, 3.009), r(u, 3.056), greenTin);
    quad(r(x, 3.056), r(u, 3.056), p(u, 9), p(x, 9), greenTin);
  }
}
function groceryPoster(x, w, i) {
  // Paper is mounted inside each lower pane, clear of the black glazing bead.
  const y = 0.507,
    dx = w * 0.5,
    c = x + dx,
    base = [lightGold, red, green, navy, cream, claret][i % 6];
  panel(x, x + w, y, 0.413, 2.478, base);
  panel(x, x + w, y, 2.677, 3.219, white);
  inscription(
    ['KIMCHI', 'K FOOD', 'GALLERIA', 'KITCHEN', 'MARKET', 'EXPRESS'][i % 6],
    x + 0.153,
    y - 0.011,
    2.823,
    w - 0.312,
    0.168,
    navy,
  );
  for (let j = 0; j < 2; j++) {
    const p = c + (j ? 0.231 : -0.196),
      z = 0.952 + j * 0.808;
    rod(v(p, 0.482, z), v(p, 0.504, z), 0.479, white, 13);
    rod(v(p, 0.47, z), v(p, 0.489, z), 0.403, [red, lightGold, maple, oak][(i + j) % 4], 11);
    for (let k = 0; k < 7; k++) {
      const r = 0.163 + 0.113 * Math.cos(k),
        s = p + r * Math.cos(3.23 * k),
        t = z + r * Math.sin(3.23 * k);
      rod(
        v(s, 0.448, t),
        v(s, 0.47, t),
        0.055 + 0.046 * (k % 2),
        [green, white, lightGold, red][(i + j + k) % 4],
        6,
      );
    }
    for (let k = 0; k < 3; k++)
      panel(
        c + (j ? -0.793 : 0.334),
        c + (j ? -0.436 : 0.746) - 0.061 * k,
        0.469,
        z + 0.208 + 0.09 * k,
        z + 0.249 + 0.09 * k,
        j ? cream : white,
      );
  }
}
function marketTable(x, y) {
  for (const t of [-1, 1]) {
    const u = x + t * 0.641;
    for (const k of [-1, 1]) rod(v(u, y + k * 0.633, 0.183), v(u, y + k * 0.116, 0.947), 0.039, iron, 6);
    B(u - 0.051, y - 0.871, 0.566, u + 0.053, y + 0.872, 0.639, iron);
  }
  for (let j = -2; j <= 2; j++)
    B(x - 0.961, y + j * 0.149 - 0.071, 0.938, x + 0.964, y + j * 0.149 + 0.071, 1.011, greenTin);
  for (let j = -1; j <= 1; j += 2)
    for (let k = 0; k < 2; k++) {
      const t = y + j * (0.646 + 0.174 * k);
      B(x - 0.884, t - 0.081, 0.638, x + 0.887, t + 0.08, 0.692, greenTin);
    }
}
function galleria() {
  room(0, 32.23, 4.68, 6.46, white);
  screen(0.37, 31.97, 3.64, 16, 6, iron, 0.479, 0.361);
  B(0, -1.658, 3.26, 32.23, 0.79, 3.756, greenTin);
  for (let i = 0; i < 4; i++) {
    const l = 8.035 * i;
    B(l, -1.686, 0.17, l + 0.283, -1.357, 4.683, tan);
    canopy(l + 0.25, l + 8.03, 3.462, 1.634, greenTin);
    if (i !== 1) shelf(l + 0.61, l + 7.11, 1.276, 4, i * 2);
    shelf(l + 0.36, l + 7.56, 5.94, 5, 1 + i);
    for (let j = 0; j < 2; j++) {
      const x = l + j * 3.261 + 0.91;
      B(x, 3.711, 0.215, x + 2.638, 4.686, 0.992, maple);
      for (let k = 0; k < 12; k++) {
        const u = x + 0.132 + 0.213 * k;
        rod(v(u, 3.861, 0.981), v(u, 3.881, 1.179), 0.099, k % 2 ? red : green, 7);
      }
    }
  }
  for (let j = 0; j < 16; j++) if (![5, 6, 7, 11, 12].includes(j)) groceryPoster(0.441 + j * 1.975, 1.831, j);
  for (let j = 0; j < 4; j++) {
    const x = 0.431 + j * 8.036;
    track(x, x + 7.02, -0.763, 3.243, 4, 0.286);
    B(x, -1.652, 3.249, x + 7.347, -1.598, 3.849, greenTin);
  }
  for (const x of [8.714, 12.218, 15.704]) {
    marketTable(x, -4.546);
    boxGarden(x - 1.154, x + 1.168, -6.311, cream);
  }
  const blue = new M(0x255393, 0.53);
  B(7.881, -1.874, 3.168, 24.354, -1.601, 4.596, white);
  B(7.859, -1.884, 4.581, 24.388, -1.613, 4.686, zinc);
  inscription('GALLERIA', 8.281, -1.935, 3.386, 9.522, 0.902, blue);
  for (const [x, z, m] of [
    [15.111, 4.423, greenTin],
    [15.719, 4.469, green],
    [15.467, 4.132, blue],
  ])
    rod(v(x, -1.965, z), v(x, -1.916, z), 0.235, m, 8);
  inscription('K FOOD', 18.543, -1.936, 3.97, 4.938, 0.413, red);
  inscription('EXPRESS', 18.551, -1.935, 3.362, 4.974, 0.441, green);
  casework(10.922, 12.086, 1.217, 4);
  for (let j = 0; j < 3; j++) pendant(11.22 + 1.626 * j, 1.609, 4.546);
  for (const x of [0.291, 31.981]) B(x, -1.624, 0.182, x + 0.186, 0.522, 4.657, iron);
  till(8.614, 10.958, 1.241);
  till(13.39, 15.72, 1.358);
}
function arcade() {
  B(0.38, -0.327, 4.064, 38.207, 0.348, 4.648, tan);
  inscription('SENATOR DAVID A CROLL APTS', 17.313, -0.38, 4.219, 12.674, 0.249, iron);
  inscription('341 BLOOR ST W', 31.006, -0.38, 4.226, 5.762, 0.244, iron);
  // Local X increases west on the south side. 333 is next to the Bata lot.
  const units = [
    [0, 6.132, 3, 1],
    [6.132, 14.531, 4, 2],
    [14.531, 21.41, 3, 0],
    [21.41, 27.25, 3, 1],
    [27.25, 33.76, 3, 1],
    [33.76, 38.52, 2, 1],
  ];
  for (const [i, [a, b, n, e]] of units.entries()) {
    const c = 0.5 * (a + b);
    room(a, b, 4.181, 5.561, [oak, lead, white, porcelain, cream, pewter][i]);
    screen(a + 0.149, b - 0.177, 3.138, n, e, iron, i === 1 ? 0.56 : 0.163, 0.253);
    B(a, -0.121, 0.121, a + 0.239, 0.508, 4.734, tan);
    B(a + 0.116, 0.038, 3.051, b, 0.881, 4.621, tan);
    B(a, -1.434, 2.952, b, 0.041, 3.163, greenTin);
    B(a, -1.436, 0.144, a + 0.284, -1.114, 3.158, i === 1 ? black : tan);
    if (i !== 1) canvas(a + 0.057, b - 0.04);
    track(a + 0.414, b - 0.421, -1.112, 2.939, n, 0.411);
    for (const x of [a + 0.261, b - 0.318]) B(x, -1.461, 0.171, x + 0.064, -1.417, 2.931, greenTin);
    if (i === 0) {
      lightbox('ALTERNITY', c, -1.582, 2.94, 5.429, 0.547, greenTin);
      for (const x of [a + 1.039, b - 1.251]) {
        table(x, 1.728);
        pendant(x, 1.758, 4.11);
      }
      till(a + 0.521, b - 0.83, 3.839);
      casework(a + 0.622, c - 0.148, 3.073, 7, 0.202, oak);
      for (let j = 0; j < 16; j++) {
        const alpha = (j * Math.PI) / 8,
          tip = v(c + 0.71 * Math.sin(alpha), 0.098, 1.638 + 0.707 * Math.cos(alpha));
        const mid = v(c + 0.344 * Math.sin(alpha + 0.85), 0.098, 1.638 + 0.344 * Math.cos(alpha + 0.85));
        rod(mid, tip, 0.012, brass, 5);
        rod(
          tip,
          v(c + 0.711 * Math.sin(alpha + 0.422), 0.098, 1.638 + 0.707 * Math.cos(alpha + 0.422)),
          0.013,
          brass,
          4,
        );
      }
      B(c - 0.721, 4.914, 1.327, c + 0.726, 5.383, 1.956, maple);
      for (let j = 0; j < 6; j++) {
        const x = c - 0.566 + 0.239 * j;
        rod(v(x, 4.88, 1.477), v(x, 4.88, 1.831), 0.082, j % 2 ? green : plum, 8, 0.054);
      }
      menu(c - 1.318, 5.431, 2.129, 2.632, 0.89);
    } else if (i === 1) {
      B(a, -1.607, 2.986, b, 0.121, 3.756, black);
      B(b - 2.46, -1.544, 0.188, b - 0.612, 0.435, 3.342, black);
      B(a + 0.153, -1.409, 2.857, b - 0.276, 0.454, 2.951, porcelain);
      for (let j = 0; j < 8; j++)
        B(a + 0.346 + 0.979 * j, -1.397, 2.842, a + 0.364 + 0.979 * j, 0.436, 2.865, zinc);
      B(a + 0.191, -1.452, 2.83, b - 0.232, -1.379, 2.861, greenTin);
      inscription('GYUBEE', a + 1.049, -1.644, 3.189, 2.473, 0.37, lit);
      inscription('JAPANESE GRILL', a + 3.741, -1.646, 3.214, 2.16, 0.151, lit);
      rod(v(a + 0.571, -1.661, 3.381), v(a + 0.571, -1.599, 3.381), 0.249, white, 8);
      inscription('G', a + 0.426, -1.689, 3.25, 0.267, 0.259, ink);
      for (const [i, m] of [navy, red, green].entries()) {
        const x = b - 2.104,
          z = 1.426 + i * 0.285;
        B(x, -1.646, z, x + 1.099, -1.552, z + 0.251, m);
        rod(v(x + 0.128, -1.666, z + 0.127), v(x + 0.128, -1.639, z + 0.127), 0.085, white, 8);
        for (let k = 0; k < 2; k++)
          panel(x + 0.254, x + 0.864 + k * 0.163, -1.656, z + 0.084 + 0.077 * k, z + 0.117 + 0.076 * k, white);
      }
      B(b - 2.078, -1.844, 1.149, b - 1.313, -1.558, 1.274, zinc);
      B(b - 2.036, -1.841, 1.269, b - 1.411, -1.666, 1.311, porcelain);
      B(b - 2.059, -1.649, 1.194, b - 1.094, -1.59, 1.401, red);
      B(b - 1.828, -1.647, 2.338, b - 1.11, -1.583, 2.521, navy);
      B(b - 1.954, -1.592, 2.63, b - 0.797, -1.427, 2.689, lamp);
      for (const x of [a + 0.553, a + 3.177]) {
        B(x, 0.384, 0.432, x + 0.668, 0.437, 1.493, ink);
        rod(v(x + 0.34, 0.357, 1.131), v(x + 0.34, 0.396, 1.131), 0.229, red, 9);
        for (let j = 0; j < 3; j++)
          panel(x + 0.111, x + 0.557, 0.337, 0.512 + 0.083 * j, 0.546 + 0.083 * j, white);
      }
      for (let j = 0; j < 3; j++) {
        const x = a + 1.51 + 2.396 * j;
        table(x, 2.056);
        rod(v(x, 2.056, 0.968), v(x, 2.056, 0.994), 0.203, iron, 10);
        for (let t = -3; t < 4; t++)
          B(x - 0.133, 2.049 + t * 0.032, 0.991, x + 0.135, 2.061 + t * 0.032, 1.003, zinc);
        for (const s of [-1, 1]) {
          rod(v(x + 0.274 * s, 1.944, 0.978), v(x + 0.274 * s, 1.944, 1.008), 0.069, white, 8);
          rod(v(x + 0.271 * s, 2.195, 0.978), v(x + 0.271 * s, 2.195, 1.119), 0.047, s < 0 ? red : ink, 7);
        }
        rod(v(x, 2.056, 1.762), v(x, 2.056, 4.151), 0.117, zinc, 8);
        rod(v(x, 2.056, 1.356), v(x, 2.056, 1.844), 0.38, iron, 8, 0.107);
      }
    } else if (i === 2) {
      lightbox('CHATIME', c, -1.59, 2.936, 5.474, 0.65, plum);
      till(a + 0.278, b - 0.94, 2.686, plum);
      for (let k = 0; k < 4; k++) {
        const u = a + 1.019 + k * 0.833;
        rod(v(u, 3.246, 1.18), v(u, 3.246, 1.803), 0.151, zinc, 8);
        rod(v(u, 3.246, 1.794), v(u, 3.246, 1.941), 0.166, plum, 8, 0.123);
        rod(v(u, 3.057, 1.378), v(u, 3.112, 1.397), 0.036, lead, 6);
        pendant(u, 1.756, 4.111);
      }
      for (let k = 0; k < 18; k++)
        B(a + 0.44 + k * 0.193, 2.633, 0.283, a + 0.491 + k * 0.193, 2.711, 1.108, maple);
      for (let j = 0; j < 3; j++) {
        const x = a + 2.472 + j * 1.385;
        B(x, 0.375, 0.44, x + 1.306, 0.436, 1.323, j === 0 ? plum : maple);
        rod(v(x + 0.679, 0.232, 0.564), v(x + 0.679, 0.242, 1.072), 0.13, j ? plum : white, 10, 0.207);
        rod(v(x + 0.695, 0.229, 1.027), v(x + 0.891, 0.221, 1.257), 0.032, red, 6);
        B(x + 0.121, 0.294, 1.191, x + 0.397, 0.329, 1.251, white);
      }
      for (let j = 0; j < 10; j++)
        rod(
          v(a + 0.65 + j * 0.338, 2.91, 1.17),
          v(a + 0.65 + j * 0.338, 2.91, 1.389),
          0.058,
          j % 2 ? lit : plum,
          7,
          0.091,
        );
      for (let j = 0; j < 3; j++) menu(a + 0.348 + j * 1.87, 5.374, 2.13, 1.762, 0.974);
    } else if (i === 3) {
      lightbox('ST GEORGE', c, -1.55, 3.226, 3.797, 0.423, greenTin);
      lightbox('DRY CLEANER', c, -1.566, 2.933, 4.207, 0.326, greenTin);
      till(a + 0.492, b - 0.514, 2.71, porcelain);
      B(a + 0.298, 0.31, 1.372, a + 1.807, 0.368, 1.992, navy);
      inscription('OPEN', a + 0.529, 0.254, 1.524, 1.017, 0.306, lit);
      for (let j = 0; j < 5; j++)
        B(b - 0.957, 0.761, 0.487 + j * 0.224, b - 0.362, 1.281, 0.589 + j * 0.224, j % 2 ? white : pewter);
      for (let i = 0; i < 3; i++) B(b - 1.298, 0.943, 0.201 + i * 0.24, b - 0.188, 1.378, 0.243 + i * 0.24, oak);
      rod(v(a + 0.407, 4.213, 2.568), v(b - 0.442, 4.213, 2.568), 0.048, zinc, 6);
      for (let j = 0; j < 16; j++) {
        const x = a + 0.583 + j * 0.302;
        B(x, 3.991, 0.979, x + 0.173, 4.491, 2.373, j % 3 === 1 ? navy : white);
        for (const t of [-1, 1])
          rod(v(x + 0.072, 4.227, 2.481), v(x + 0.063, 4.23 + t * 0.272, 2.189), 0.026, white, 5);
        B(x + 0.013, 3.963, 2.056, x + 0.103, 4.018, 2.218, porcelain);
        rod(v(x, 4.202, 2.316), v(x, 4.201, 2.57), 0.015, iron, 5);
      }
    } else {
      if (i === 4) {
        lightbox('341', c, -1.56, 2.94, 1.62, 0.501, greenTin);
        B(a + 0.176, 0.063, 1.13, a + 1.297, 0.207, 2.083, zinc);
        for (let j = 0; j < 6; j++)
          for (let k = 0; k < 5; k++) {
            const x = a + 0.242 + j * 0.167,
              z = 1.201 + k * 0.161;
            B(x, 0.049, z, x + 0.154, 0.089, z + 0.147, lead);
            panel(x + 0.027, x + 0.133, 0.027, z + 0.049, z + 0.081, white);
          }
        notice(b - 1.254, 0.113, 1.273, 0.771, 0.879);
      }
      till(a + 0.452, b - 0.594, 3.582);
      boxGarden(a + 0.371, a + 1.44, 0.861);
    }
  }
  B(38.24, -0.126, 0.152, 38.52, 0.573, 4.681, tan);
}
export function croll() {
  group('克罗尔公寓与底商 · Senator David A. Croll Apartments / 333–351 Bloor');
  const west = [
    [327.75, 585.37],
    [332.61, 585.37],
    [332.61, 587.97],
    [334.11, 587.97],
    [334.11, 580.27],
    [372.63, 580.27],
    [372.64, 597.93],
    [359.97, 597.93],
    [327.75, 597.96],
  ];
  const east = [
    [361.43, 597.94],
    [372.64, 597.94],
    [372.64, 595.04],
    [404.52, 595.01],
    [404.53, 602.39],
    [398.15, 602.39],
    [398.16, 609.4],
    [359.64, 609.42],
    [359.64, 600.51],
    [361.43, 600.51],
  ];
  for (const [i, p] of [west, east].entries()) {
    const h = i ? 46.91 : 51.41,
      n = i ? 15 : 17;
    perimeter(p, (w, k) => {
      const front = k === (i ? 6 : 7);
      if (front) (i ? arcade : galleria)();
      else if (w > 7) {
        // The shallow display cases end before the adjacent front window.
        // A full end wall here would cut across the first or last shop.
        const side = i ? k === 5 || k === 7 : k === 8;
        if (!i && k === 8) {
          // The Croll grocery's K-food photographs turn the west corner
          // beneath a second, short white sign. Keep the service wall
          // behind them and stop the glazing at the rear storage aisle.
          B(0, 0.024, 0.173, w, 0.289, 4.684, tan);
          place(v(0, -0.604, 0), X, () => {
            screen(0.118, 5.94, 3.371, 3, -1, iron, 0.348, 0.27, 0.427);
            for (let j = 0; j < 3; j++) groceryPoster(0.216 + j * 1.939, 1.721, j + 3);
            for (const x of [0.012, 5.942]) B(x, -0.037, 0.2, x + 0.11, 0.678, 4.676, iron);
            B(0.044, -0.11, 0.163, 6.078, 0.689, 0.411, pewter);
            B(0.036, -0.117, 3.181, 6.06, 0.697, 4.559, greenTin);
            B(0.114, -0.139, 3.369, 5.958, 0.108, 4.431, white);
            inscription('GALLERIA', 0.393, -0.179, 3.749, 3.567, 0.426, navy);
            inscription('K FOOD', 4.117, -0.183, 3.993, 1.547, 0.173, red);
            inscription('EXPRESS', 4.104, -0.182, 3.666, 1.617, 0.213, green);
          });
          for (let j = 0; j < 9; j++) {
            const x = 6.22 + j * 0.661;
            B(x, -0.041, 0.277, x + 0.642, 0.141, 4.631, pewter);
            if (j % 4 === 1)
              for (let s = 0; s < 8; s++)
                B(x + 0.067, -0.102, 2.41 + s * 0.114, x + 0.581, 0.014, 2.457 + s * 0.114, lead);
          }
        } else if (side) {
          // Shallow return display, entirely outside the end wall of the
          // fitted shop. The two rooms must not cut through each other.
          place(v(0, -0.454), X, () => {
            B(0.008, 0.374, 0.188, w - 0.008, 0.522, 4.652, pewter);
            for (const x of [0, w - 0.281]) B(x, -0.043, 0.117, x + 0.281, 0.524, 4.674, tan);
            const n = Math.round(w / 1.986);
            const pitch = (w - 0.53) / n;
            screen(0.266, w - 0.264, 3.416, n, -1, iron, 0.082, 0.142, 0.436);
            B(0.213, -0.074, 3.318, w - 0.224, 0.528, 4.659, tan);
            B(0.254, -0.117, 3.302, w - 0.231, 0.396, 3.458, greenTin);
            for (let j = 0; j < n; j++) {
              const x = 0.266 + pitch * (j + 0.5),
                m = [greenTin, plum, navy, iron][j % 4];
              B(x - 0.606, 0.246, 0.531, x + 0.604, 0.385, 2.931, oak);
              B(x - 0.558, 0.214, 0.601, x + 0.559, 0.275, 2.864, j % 2 ? cream : white);
              B(x - 0.475, 0.189, 1.381, x + 0.475, 0.243, 2.423, m);
              rod(v(x, 0.172, 1.898), v(x, 0.195, 1.898), 0.366, lightGold, 12);
              rod(v(x + 0.116, 0.158, 1.939), v(x + 0.116, 0.181, 1.939), 0.277, m, 12);
              for (let i = 0; i < 4; i++)
                panel(x - 0.423, x + 0.417 - 0.087 * i, 0.197, 0.763 + i * 0.127, 0.815 + i * 0.127, lead);
              B(x - 0.567, 0.113, 3.21, x + 0.561, 0.358, 3.271, lamp);
            }
          });
        } else curtain(0, w, 0.184, 0.088, 4.653, Math.round(w / 2.116), 1, [2]);
      } else B(0, 0.018, 0.118, w, 0.341, 4.69, tan);
      if (w < 7) B(0, 0.016, 4.641, w, 0.31, h, tan);
      else {
        // Sill band, dark recessed casements and separate metal guards on
        // the principal window run. The upper floors vary by occupied bay.
        if (!front) ribbon(w, 4.65, h, n, tan);
        for (let j = 0; j < n; j++) {
          const z = 4.65 + (j * (h - 4.65)) / n;
          B(0, -0.146, z, w, 0.171, z + 0.127, ash);
          if (!front) continue;
          const hi = z + (h - 4.65) / n,
            lo = z + (hi - z) * 0.471,
            cols = i ? 19 : 16;
          B(0, -0.047, z + 0.088, w, 0.342, lo, tan);
          B(0.016, -0.11, lo - 0.097, w - 0.014, 0.347, lo + 0.009, pewter);
          B(0.015, -0.161, hi - 0.127, w - 0.018, 0.296, hi, lead);
          for (let s = 0; s < cols; s++) {
            const x = (w * s) / cols,
              u = (w * (s + 1)) / cols,
              seed = (j * 17 + s * 13 + j * s) % 31;
            B(x + 0.008, -0.058, z + 0.149, x + 0.028, 0.111, lo - 0.115, pewter);
            lights(x, u, lo, hi - 0.114, 2, iron, 0.058, 1.613);
            B(x - 0.027, -0.022, lo - 0.021, x + 0.035, 0.227, hi - 0.062, iron);
            B(x, 0.031, lo + 0.372, u, 0.126, lo + 0.421, lead);
            if (seed % 3 !== 1) {
              const t = lo + 0.426 + (seed % 5) * 0.149;
              panel(x + 0.098, u - 0.093, 0.337, t, hi - 0.127, [white, pewter, porcelain, cream, zinc][seed % 5]);
              B(x + 0.089, 0.314, t - 0.017, u - 0.092, 0.351, t + 0.011, iron);
            } else {
              B(x + 0.087, 0.431, lo + 0.034, x + 0.784, 0.65, lo + 0.24, cream);
              B(x + 0.438, 0.413, lo + 0.239, x + 0.663, 0.603, lo + 0.439, green);
              if (seed % 2 === 1) B(x + 0.178, 0.732, hi - 0.155, u - 0.187, 0.961, hi - 0.124, lamp);
            }
            if (seed % 5 === 2) {
              B(u - 0.808, -0.261, lo + 0.027, u - 0.071, 0.277, lo + 0.363, ash);
              for (let k = 0; k < 4; k++)
                panel(u - 0.751, u - 0.207, -0.272, lo + 0.071 + k * 0.064, lo + 0.102 + k * 0.064, lead);
            }
          }
        }
      }
      for (const x of [0, w - 0.27]) B(x, -0.142, 4.61, x + 0.271, 0.283, h + 0.11, tan);
    });
    crown(p, h, tan);
  }
  B(359.826, 590.18, 51.29, 367.62, 597.91, 55.45, tan);
  B(399.67, 602.384, 0.141, 404.532, 604.995, 48.093, pewter);
  // Board-formed stair core on the Bata side. Keep the wall blind and
  // describe each lift, snap tie and expansion joint in relief.
  place(v(404.532, 604.996), X.scale(-1), () => {
    for (let i = 0; i < 16; i++) {
      const z = 0.176 + i * 2.989;
      for (let j = 0; j < 4; j++) {
        const x = j * 1.209;
        B(x + 0.008, -0.028, z + 0.014, x + 1.199, 0.064, z + 2.983, (i * 3 + j) % 5 ? pewter : tan);
        for (let k = 0; k < 7; k++)
          panel(x + 0.054 + 0.151 * k, x + 0.061 + 0.151 * k, -0.033, z + 0.089, z + 2.917, ash);
        if (i < 3)
          for (const a of [0.226, 0.973])
            for (const u of [0.51, 2.43]) rod(v(x + a, -0.042, z + u), v(x + a, -0.027, z + u), 0.022, lead, 6);
      }
      B(0.012, -0.066, z, 4.876, 0.158, z + 0.038, ash);
    }
    for (const x of [0.235, 4.672]) {
      rod(v(x, -0.143, 0.253), v(x, -0.143, 47.89), 0.067, zinc, 7);
      for (let j = 0; j < 16; j++)
        B(x - 0.081, -0.213, 0.637 + j * 2.989, x + 0.079, 0.038, 0.707 + j * 2.989, lead);
    }
    B(0.531, -0.053, 1.619, 1.799, 0.081, 2.526, lead);
    for (let j = 0; j < 8; j++) B(0.554, -0.124, 1.644 + 0.103 * j, 1.763, -0.041, 1.696 + 0.103 * j, zinc);
  });
  B(372.66, 580.25, 0.144, 404.49, 595.054, 5.19, ash);
  for (let i = 0; i < 5; i++) roofUnit(373.367 + i * 5.493, 588.84, 5.191, 3.592, 2.47, 1.612);
  roofUnit(340.325, 584.711, 51.411, 8.246, 2.33, 1.399);
  roofUnit(377.051, 601.808, 46.912, 4.97, 2.81, 1.482);
  pavement(328.17, 597.94, 359.74, 616.533, 0.181);
  pavement(359.71, 609.48, 400.121, 616.473, 0.182);
}
const ink = new M(0x28272f, 0.398);
export function east() {
  group('伍兹沃思咖啡座 · L’Espresso Bar Mercurio / 321 Bloor');
  // The patio and the route to the door are paved through the older
  // campus ground cover. Give the entrance a continuous level landing.
  pavement(495.792, 610.462, 510.26, 613.843, 0.186);
  pavement(505.988, 613.843, 509.001, 616.498, 0.187);
  place(v(510.21, 610.509), X.scale(-1), () => {
    // The college wall is continuous across the bays of the shop.
    // Brick return, lintel, soldered flashing and roller blinds sit in
    // front of the surveyed upper glazing module.
    const pitch = 50.39 / 18,
      brick = new M(0xcabfaf, 0.0215);
    for (let k = 7; k <= 13; k++) {
      const end = 29.004 - k * pitch,
        start = end - (k % 4 === 2 ? 0.58 : 0.37) * pitch;
      for (let i = 0; i < 35; i++) {
        const z = 3.92 + i * 0.244;
        B(start, -0.264, z, end, -0.122, z + 0.238, brick);
        const x = start + (end - start) * (0.29 + 0.423 * (i % 2));
        panel(x, x + 0.008, -0.269, z, z + 0.238, pewter);
      }
      for (const z of [4.124, 8.461]) {
        const l = end + 0.043,
          r = end + pitch - (k % 4 === 3 ? 0.58 : 0.37) * pitch - 0.043;
        B(l, -0.271, z - 0.174, r, -0.048, z + 0.022, iron);
        for (const x of [l, r]) B(x - 0.032, -0.238, z, x + 0.034, 0.121, z + 3.451, zinc);
        B(l, -0.253, z + 2.711, r, 0.02, z + 2.771, zinc);
        if (k % 3 === 0) panel(l, r, -0.213, z + 0.384, z + 3.45, ash);
        else {
          B(l, -0.146, z + 0.341, r, 0.096, z + 0.396, oak);
          for (const dx of [0.103, 0.243, 0.375])
            B(l + dx, -0.128, z + 0.397, l + dx + 0.112, 0.03, z + 0.773, dx === 0.103 ? zinc : porcelain);
          panel(l, r, -0.215, z + 2.8, z + 3.446, pewter);
        }
      }
    }
    room(0, 14.401, 3.923, 4.172, oak);
    screen(0.174, 14.252, 3.236, 8, 1, iron, 0.132, 0.172);
    B(0, -0.156, 3.167, 14.406, 0.418, 3.943, cream);
    for (const x of [0, 14.159]) B(x, -0.152, 0.117, x + 0.244, 0.377, 3.936, cream);
    for (let i = 0; i < 6; i++) B(0, -0.171, 3.191 + i * 0.12, 14.39, -0.158, 3.203 + i * 0.12, pewter);
    canopy(0.449, 4.847, 2.937, 0.721, ink);
    B(0.443, -0.751, 2.71, 4.857, -0.644, 3.389, ink);
    inscription('L ESPRESSO', 0.934, -0.788, 3.067, 1.721, 0.178, lit);
    inscription('BAR MERCURIO', 2.756, -0.785, 3.071, 1.637, 0.143, white);
    inscription('321', 2.209, -0.784, 2.776, 0.826, 0.243, white);
    track(0.641, 4.593, -0.459, 2.944, 3, 0.05);
    const brassTrim = new M(0xa48c61, 0.43);
    for (let k = 0; k < 8; k++) {
      if (k === 1 || k === 2) continue;
      const x = 0.421 + 1.759 * k;
      inscription('L ESPRESSO', x, 0.097, 1.407, 1.216, 0.102, white);
      B(x, 0.091, 1.348, x + 1.18, 0.134, 1.366, white);
      for (let j = 0; j < 3; j++) {
        const u = x + 1.244 + j * 0.037;
        rod(v(u, 0.104, 1.389), v(u - 0.047, 0.104, 1.493), 0.009, white, 5);
      }
    }
    notice(3.769, 0.101, 1.575, 0.316, 0.48, white);
    notice(3.77, 0.097, 1.294, 0.314, 0.239, porcelain);
    // Pastry case, espresso machine, brass steam wands and stacks of cups.
    casework(0.491, 1.899, 1.107, 5, 0.201, brassTrim);
    B(2.08, 2.993, 1.158, 3.853, 3.61, 1.246, iron);
    B(2.093, 3.337, 1.249, 3.833, 3.619, 1.681, zinc);
    B(2.096, 2.944, 1.622, 3.842, 3.658, 1.878, ink);
    B(2.117, 2.916, 1.796, 3.858, 3.664, 1.845, brassTrim);
    for (let i = 0; i < 4; i++) {
      const x = 2.298 + i * 0.46;
      rod(v(x, 3.046, 1.519), v(x, 3.046, 1.626), 0.074, zinc, 7);
      rod(v(x, 3.042, 1.556), v(x - 0.088, 2.844, 1.556), 0.025, black, 5);
      for (let j = 0; j < 4; j++)
        rod(v(x, 3.211, 1.877 + j * 0.067), v(x, 3.211, 1.959 + j * 0.068), 0.051, white, 7, 0.074);
      rod(v(x, 3.065, 1.248), v(x, 3.065, 1.399), 0.073, white, 7, 0.088);
    }
    for (const x of [2.109, 3.792]) rod(v(x, 3.134, 1.64), v(x - 0.034, 2.887, 1.348), 0.018, brassTrim, 6);
    for (let i = 0; i < 4; i++) {
      const x = 6.187 + i * 1.871;
      B(x, 2.946, 0.194, x + 1.789, 3.551, 0.581, oak);
      B(x, 2.878, 0.556, x + 1.787, 3.487, 0.713, greenTin);
      B(x, 3.409, 0.651, x + 1.783, 3.591, 1.409, greenTin);
      for (let j = 0; j < 5; j++)
        B(x + 0.091 + j * 0.381, 3.367, 0.712, x + 0.114 + j * 0.381, 3.41, 1.366, green);
    }
    for (const x of [1.136, 3.984, 6.018, 10.57]) {
      rod(v(x, 0.861, 2.131), v(x, 0.861, 3.821), 0.018, iron, 5);
      rod(v(x, 0.861, 1.943), v(x, 0.861, 2.208), 0.11, lamp, 9);
    }
    for (let i = 0; i < 3; i++) {
      const x = 6.31 + i * 2.681;
      menu(x, 3.954, 1.919, 2.463, 0.958);
      table(x + 1.327, 1.514);
    }
    B(4.403, 0.294, 1.493, 5.733, 0.321, 2.391, lightGold);
    B(4.211, 0.992, 0.206, 5.842, 1.484, 1.49, porcelain);
    for (let j = 0; j < 5; j++) panel(4.318, 5.679, 0.967, 0.672 + j * 0.119, 0.701 + j * 0.119, pewter);
    inscription('COLD', 4.586, 0.274, 1.998, 0.976, 0.257, black);
    inscription('BREW', 4.662, 0.276, 1.632, 0.891, 0.299, black);
    B(1.719, -0.981, 0.176, 1.819, -0.593, 1.127, oak);
    B(0.211, -0.986, 0.176, 0.312, -0.604, 1.117, oak);
    menu(0.221, -1.077, 0.331, 1.613, 0.846);
    for (let j = 0; j < 3; j++) B(0.244, -0.387, 1.122 + j * 0.284, 0.871, -0.231, 1.369 + j * 0.284, white);
    B(4.449, -1.397, 0.657, 6.769, -1.021, 0.776, white);
    for (const x of [4.619, 6.62]) B(x, -1.383, 0.177, x + 0.07, -1.027, 0.657, zinc);
    for (const x of [8.113, 10.483, 12.893]) {
      table(x, -1.461, 0.185, zinc);
      pendant(x, 1.104, 3.873);
    }
    boxGarden(6.67, 13.921, -2.631);
    till(0.442, 5.117, 2.896, oak);
    for (let i = 0; i < 3; i++) {
      const x = 0.667 + i * 0.552;
      rod(v(x, 3.297, 1.191), v(x, 3.297, 1.79), 0.164, zinc, 8);
      rod(v(x, 3.297, 1.79), v(x, 3.297, 2.146), 0.141, oak, 8, 0.226);
    }
    for (let j = 0; j < 2; j++) menu(0.449 + 2.36 * j, 3.946, 2.322, 2.321, 0.782);
    for (let j = 0; j < 11; j++) {
      const x = 6.348 + j * 0.546;
      B(x, 0.79, 3.193, x + 0.077, 2.442, 3.546, oak);
    }
    emitter(v(4.173, 1.199, 2.471), 4.499, 34, 0xffcc98, 2);
  });
}
