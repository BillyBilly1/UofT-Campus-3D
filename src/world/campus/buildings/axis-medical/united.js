// 17 May 2026: the two retained Maclean Hunter elevations, a shored
// ground floor, partial glazing on the setback and exposed concrete decks.
// Do not substitute the completed 54-storey proposal for this field state.
import {
  group,
  M,
  B,
  v,
  rod,
  quad,
  shell,
  segment,
  shift,
  reveal,
  letters,
  screen,
  coping,
  bays,
  light,
  zinc,
  concrete,
  ice,
  prism,
  ink,
  metal,
  stone,
  wood,
  bronze,
  warm,
} from './components.js';
const board = new M(0x875a42, 0.0216),
  burgundy = new M(0x531f31, 0.187),
  ochre = new M(0xc49243, 0.18),
  grey = new M(0x97877a, 0.0216),
  grey2 = new M(0x867d71, 0.0216),
  tarpaulin = new M(0xd2d4d1, 0.021),
  dark = new M(0x372833, 0.186);
function shield(f, south = false) {
  const w = f.width,
    count = Math.ceil(w / 2.78);
  f.panel(0, w, 0.126, 4.577, -0.352, ink);
  f.ledge(0, w, 0.105, 3.276, -0.31, 0.233, burgundy);
  f.ledge(0, w, 3.484, 3.707, -0.346, 2.65, metal);
  f.ledge(0, w, 3.682, 3.844, -0.364, 2.685, board);
  f.ledge(0, w, 3.791, 4.227, 2.563, 2.718, burgundy);
  for (let j = 0; j < count; j++) {
    const a = (j * w) / count,
      b = ((j + 1) * w) / count;
    f.ledge(a + 0.139, b - 0.132, 0.556, 2.946, 0.172, 0.286, dark);
    f.panel(a + 0.282, b - 0.261, 0.68, 2.823, 0.299, burgundy);
    for (const d of [0.332, 2.534]) {
      rod(f.at(a, 0.124, d), f.at(a, 3.682, d), 0.049, zinc, 6);
      f.ledge(a - 0.106, a + 0.106, 0.122, 0.26, d - 0.11, d + 0.11, metal);
      rod(f.at(a, 2.411, d), f.at(a + 0.659, 3.496, d), 0.036, zinc, 5);
      rod(f.at(b, 2.411, d), f.at(b - 0.659, 3.496, d), 0.036, zinc, 5);
      if (j % 3 === 2) rod(f.at(a, 4.183, d), f.at(a, 5.214, 0.143), 0.043, metal, 6);
    }
    f.ledge(a - 0.054, a + 0.054, 3.31, 3.538, 0.137, 2.634, zinc);
    if (j % 2 === 1) f.ledge(a + 0.304, b - 0.311, 3.381, 3.495, 1.332, 1.424, warm);
    if (j % 4 === 2) {
      f.ledge(a + 0.651, b - 0.713, 1.366, 2.124, 0.284, 0.319, ice);
      f.panel(a + 0.702, b - 0.764, 1.883, 2.073, 0.325, ochre);
      for (let r = 0; r < 3; r++) f.panel(a + 0.817, b - 0.784, 1.515 + r * 0.083, 1.541 + r * 0.083, 0.33, ink);
    }
  }
  if (w > 12) {
    f.ledge(w - 12.11, w - 0.229, 3.766, 4.733, 2.691, 2.765, south ? ice : burgundy);
    letters(f, 'THE UNITED BLDG', w - 6.17, 4.021, 8.85, 0.451, 2.811, south ? dark : ice);
  }
}
function squareOpenings(f, h, count) {
  const step = f.width / count,
    pitch = (h - 4.119) / 8;
  let c = 0;
  for (let i = 0; i < count; i++) {
    const x = (i + 0.5) * step,
      l = x - 0.313 * step,
      r = x + 0.313 * step;
    f.panel(c, l, 4.103, h, 0.004, grey);
    c = r;
    for (let j = 0; j < 8; j++) {
      const z = 4.119 + pitch * j,
        lo = z + 0.245 * pitch,
        top = z + 0.763 * pitch;
      f.panel(l, r, z, lo, 0, grey);
      f.panel(l, r, top, z + pitch, 0, grey);
      reveal(f, l, r, lo, top, {
        glass: j < 2 ? board : j < 4 ? ink : prism,
        frame: j < 2 ? board : metal,
        divisions: j < 4 ? 1 : 2,
        plane: -0.253,
        depth: 1.039,
        sill: false,
        blind: false,
      });
      f.ledge(l - 0.034, r + 0.039, lo - 0.079, lo, -0.247, 0.062, grey2);
      if (j < 2) f.panel(x - 0.01, x + 0.01, lo, top, -0.221, bronze);
    }
  }
  f.panel(c, f.width, 4.121, h, 0, grey);
  for (let j = 0; j <= 8; j++) {
    const z = 4.119 + j * pitch;
    f.panel(0, f.width, z - 0.009, z + 0.011, 0.023, grey2);
  }
}
function oldNorth(f, h, n) {
  const w = f.width,
    step = w / n;
  for (let j = 0; j < n; j++) {
    const a = step * j,
      b = step * (j + 1),
      r = (b - a) * 0.405,
      x = (a + b) / 2;
    f.ledge(a, a + 0.49, 4.066, h, -0.711, 0.284, stone);
    f.ledge(a + 0.169, a + 0.403, 9.122, h - 0.86, 0.252, 0.396, light);
    f.panel(a, b, 4.12, 10.261, -0.641, ink);
    for (let k = 0; k < 12; k++) {
      const p = (t, d) =>
        f.at(x + d * Math.cos((t * Math.PI) / 12), 8.139 + 0.679 * d * Math.sin((t * Math.PI) / 12), 0.242);
      quad(p(k, r), p(k + 1, r), p(k + 1, r + 0.275), p(k, r + 0.275), k % 3 ? stone : light);
    }
    const g = shift(f, 0, a + 0.489, b);
    bays(g, 10.214, h - 0.89, 6, 2, grey2, {
      height: 0.797,
      ratio: 0.881,
      frame: metal,
      glass: prism,
      bar: 1,
      sill: stone,
      lintel: light,
    });
    for (let t = 0; t < 4; t++) {
      const y = a + 0.6 + (t * (step - 0.697)) / 4;
      f.ledge(y, y + 0.135, h - 0.93, h - 0.174, -0.073, 0.151, light);
    }
    f.panel(a, b, h - 0.936, h, 0, stone);
  }
  f.ledge(0, w, 9.962, 10.413, -0.685, 0.49, stone);
  f.ledge(0, w, h - 0.224, h + 0.119, -0.677, 0.402, light);
}
function latticeCrane() {
  const x = 1016,
    y = -941,
    z = 118;
  for (let i = 0; i < 4; i++) {
    const p = (k, l) => v(x + (k === 0 || k === 3 ? -1 : 1), y + (k < 2 ? 1 : -1), l);
    rod(p(i, 107), p(i, z), 0.108, ochre, 5);
    for (let k = 107; k < z - 1; k += 1.64) {
      rod(p(i, k), p((i + 1) % 4, k + 1.64), 0.057, ochre, 5);
      rod(p(i, k), p((i + 1) % 4, k), 0.052, ochre, 5);
    }
  }
  B(x - 1.6, y - 1.6, z - 0.481, x + 1.6, y + 1.6, z + 0.374, ochre);
  B(x + 1.26, y - 1.073, z, x + 3.13, y + 0.548, z + 1.65, prism);
  const p = (l, d, h) => v(x + l * 0.93 - d * 0.366, y + l * 0.366 + d * 0.93, z + h);
  for (const d of [-0.81, 0.81]) {
    rod(p(-12, d, 2), p(43, d, 2), 0.115, ochre, 5);
    for (let a = -12; a < 43; a += 2.5) {
      rod(p(a, d, 2), p(a + 1.25, 0, 3.57), 0.044, ochre, 5);
      rod(p(a + 2.5, d, 2), p(a + 1.25, 0, 3.57), 0.044, ochre, 5);
    }
    for (const l of [-11, 19, 38]) rod(p(0, 0, 9), p(l, d, 2), 0.042, ink, 5);
    rod(p(d, d, 0.267), p(0, 0, 9.145), 0.112, ochre, 5);
  }
  rod(p(-12, 0, 3.57), p(43, 0, 3.57), 0.09, ochre, 5);
  rod(p(31, 0, 2), p(31, 0, -11), 0.034, ink, 5);
  rod(p(31, 0, -11), p(31, 0, -11.77), 0.249, ochre, 6);
  B(x - 11.84, y - 5.489, z - 0.29, x - 8.231, y - 2.81, z + 2.33, concrete);
}
export function united() {
  group('联合大楼工地 · The United Bldg / 481 University and Dundas');
  shell('m1948', (f, i, z, h) => {
    const w = f.width;
    if (i === 8) {
      f.panel(0, 4.324, 4.09, h, 0, grey);
      squareOpenings(shift(f, 0, 4.324, w), h, 18);
    } else if (i === 10) squareOpenings(f, h, 9);
    else if (i === 14) oldNorth(f, h, 6);
    else if (i === 2) {
      oldNorth(shift(f, 0, 0, 19.114), h, 4);
      squareOpenings(shift(f, 0, 19.114, w), h, 12);
    } else if (i === 3 || i === 7) {
      f.panel(0, w, 4.08, h, 0.118, tarpaulin);
      for (let a = 0; a < w; a += 3.268) f.ledge(a, a + 0.058, 4.083, h, 0.114, 0.166, zinc);
      for (let a = 4.124; a < h; a += 2.759) f.panel(0, w, a, a + 0.051, 0.184, zinc);
    } else if (i === 12) {
      for (let j = 0; j < 8; j++) f.ledge(0, w, 4.112 + j * 3.034, 4.314 + j * 3.034, -2, 0.009, concrete);
      f.panel(0, w, 4.089, h, -1.881, ink);
      for (let l = 0; l < w; l += 1.38) f.ledge(l, l + 0.114, 4.086, h, -0.227, 0.058, metal);
    } else f.panel(0, w, 4.078, h, 0, grey);
    if (w > 3.07) shield(f, i === 8);
    else f.panel(0, w, 0.123, 4.121, 0.012, burgundy);
    coping(f, h, grey2);
  });
  // New 5-storey podium sitting above an inward step in the retained shell.
  const x = 994.8,
    y = -978,
    u = 1042.6,
    q = -924.23;
  for (let i = 0; i < 6; i++) {
    const z = 28.468 + 3.829 * i;
    B(x, y, z, u, q, z + 0.293, concrete);
    if (i === 5) break;
    for (const [a, b] of [
      [
        [x, q],
        [u, q],
      ],
      [
        [u, q],
        [u, y],
      ],
      [
        [u, y],
        [x, y],
      ],
      [
        [x, y],
        [x, q],
      ],
    ]) {
      const f = segment(a, b),
        n = Math.round(f.width / 4.057);
      if (i === 0 || i === 4) screen(shift(f, -0.473), z + 0.27, z + 3.839, 1, n * 3, prism, ink, metal);
      else {
        f.panel(0, f.width, z + 0.286, z + 3.846, -2.337, ink);
        for (let j = 0; j <= n; j++) {
          const t = (j * f.width) / n;
          f.ledge(t - 0.189, t + 0.189, z + 0.244, z + 3.83, -0.649, 0.177, light);
        }
        for (const l of [0.719, 1.271]) f.ledge(0, f.width, z + l, z + l + 0.028, -0.107, 0.105, zinc);
      }
    }
  }
  // Eighteen concrete decks are discernible in the May construction views.
  for (let i = 0; i < 18; i++) {
    const z = 47.914 + 3.28 * i;
    B(995.81, -960.5, z, 1037.61, -926.81, z + 0.216, concrete);
    if (i === 17) break;
    B(1009.31, -950.25, z, 1023.43, -937.66, z + 3.283, grey2);
    for (let j = 0; j <= 8; j++)
      for (let k = 0; k <= 6; k++) {
        if (j > 0 && j < 8 && k > 0 && k < 6) continue;
        const a = 997.163 + j * 4.844,
          b = -959.38 + k * 5.142;
        B(a, b, z + 0.19, a + 0.397, b + 0.481, z + 3.281, concrete);
      }
    for (let l of [0.902, 1.31]) {
      B(996, -960.45, z + l, 1037.54, -960.416, z + l + 0.044, zinc);
      B(995.932, -960.478, z + l, 995.988, -926.83, z + l + 0.044, metal);
    }
    if (i === 16)
      for (let t = 0; t < 26; t++)
        B(996.92 + t * 1.52, -960.03, z + 0.22, 997.06 + t * 1.52, -959.62, z + 3.289, board);
  }
  B(1003, -971.43, 47.858, 1016.21, -964.38, 49.56, board);
  for (let t = 0; t < 16; t++) B(1003.16 + t * 0.814, -972.14, 49.55, 1003.26 + t * 0.814, -964.27, 50.71, wood);
  latticeCrane();
}
