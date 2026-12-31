import { healingGarden, courtyardZ } from './healing-garden.js';
// 610 & 620 University, the two former Hydro offices retained in front
// of the curved cancer centre tower. The bays were counted separately.
import {
  M,
  rod,
  quad,
  tri,
  segment,
  shift,
  letters,
  shell,
  group,
  shop,
  coping,
  ribbon,
  screen,
  bays,
  plant,
  spanLink,
  zinc,
  stone,
  light,
  trim,
  mortar,
  concrete,
  granite,
  bronze,
  metal,
  ice,
  prism,
  cloud,
  teal,
  red,
  emitter,
} from './components.js';

const limestone = new M(0xbba68b, 0.0216),
  lintel = new M(0xd7c6ae, 0.0216),
  shadow = new M(0x776b5e, 0.0212),
  slate = new M(0x4d6367, 0.33);

function pillar(f, t, lo, hi, d, r) {
  const profile = [
    [0, 1.4],
    [0.21, 1.42],
    [0.28, 1.21],
    [0.339, 1.29],
    [0.42, 1],
    [hi - lo - 0.716, 0.86],
    [hi - lo - 0.57, 1.04],
    [hi - lo - 0.47, 0.89],
    [hi - lo - 0.265, 1.17],
    [hi - lo - 0.184, 1.38],
    [hi - lo, 1.42],
  ];
  for (let j = 1; j < profile.length; j++) {
    const [a, ra] = profile[j - 1],
      [b, rb] = profile[j];
    rod(f.at(t, lo + a, d), f.at(t, lo + b, d), r * ra, j === 3 || j === 6 ? stone : lintel, 12, r * rb);
  }
  for (let k = 0; k < 2; k++) {
    const x = t + (k ? 1 : -1) * r * 0.94,
      z = hi - 0.358;
    for (let i = 0; i < 14; i++) {
      const point = (j) =>
        f.at(x + Math.cos(0.68 * j) * r * (0.448 - 0.019 * j), z + Math.sin(0.68 * j) * r * (0.448 - 0.019 * j), d + r);
      rod(point(i), point(i + 1), 0.04, light, 5);
    }
  }
  f.ledge(t - r * 1.56, t + r * 1.56, hi - 0.13, hi + 0.106, d - 0.76, d + r * 1.411, stone);
}
function archPediment(f, x, z, r, d) {
  const p = (i, h = 0, off = 0) =>
    f.at(x + (r + h) * Math.cos((Math.PI * i) / 28), z + (0.473 * r + h) * Math.sin((Math.PI * i) / 28), d + off);
  for (let i = 0; i < 28; i++) {
    tri(f.at(x, z, d - 0.1), p(i + 1, 0, -0.1), p(i, 0, -0.1), stone);
    quad(p(i + 1), p(i + 1, 0.212), p(i, 0.212), p(i), i % 2 ? lintel : trim);
    quad(p(i, 0.212), p(i, 0.212, -0.4), p(i + 1, 0.212, -0.4), p(i + 1, 0.212), stone);
    rod(p(i, 0.226, 0.054), p(i + 1, 0.226, 0.054), 0.054, light, 6);
    if (i % 2 === 0) rod(p(i, 0.018, 0.04), p(i, 0.165, 0.048), 0.014, mortar, 5);
  }
}
function shield(f, x, z, d) {
  const p = (u, w, r = 0) => f.at(x + u, z + w, d + r);
  for (const side of [-1, 1]) {
    for (const a of [-0.07, 0.06]) {
      const pts = [
        [0, -0.672],
        [0.357, -0.397],
        [0.449, 0.056],
        [0.372, 0.469],
        [0, 0.613],
      ];
      for (let j = 0; j < 4; j++)
        rod(p(pts[j][0] * side, pts[j][1] + a), p(pts[j + 1][0] * side, pts[j + 1][1] + a), 0.064, light, 5);
    }
    for (let k = 0; k < 7; k++) {
      const u = 0.45 + k * 0.123;
      rod(p(side * u, 0.277 - 0.097 * k), p(side * (u + 0.169), 0.52 - 0.093 * k), 0.063, lintel, 5, 0.017);
      rod(p(side * u, 0.277 - 0.097 * k), p(side * (u + 0.198), 0.007 - 0.082 * k), 0.079, stone, 6, 0.018);
    }
  }
  rod(p(-0.34, 0.161), p(0.34, 0.161), 0.055, shadow, 6);
  rod(p(0, 0.44), p(0, -0.367), 0.054, shadow, 6);
}
function southHouse(f) {
  const w = f.width,
    c = w / 2,
    step = w / 5;
  for (let j = 0; j < 5; j++) {
    const x = step * (j + 0.5);
    if (j !== 2) {
      bays(shift(f, 0, j * step, (j + 1) * step), 0.07, 6.25, 1, 1, limestone, {
        ratio: 0.49,
        height: 0.5,
        frame: bronze,
        bar: 2,
        lintel: stone,
      });
      f.ledge(x - 0.17, x + 0.17, 5.69, 6.41, -0.013, 0.327, trim);
    } else {
      f.ledge(x - 2.8, x + 2.8, 0.061, 1.11, -0.41, 0.066, shadow);
      f.panel(x - 2.8, x + 2.8, 1.11, 6.25, -2.04, mortar);
      for (const side of [-1, 1])
        f.ledge(x + side * 1.92 - 0.676, x + side * 1.92 + 0.676, 1.11, 6.25, -2.13, 0.104, stone);
      shop(shift(f, -1.56, x - 1.415, x + 1.415), 1.1, 4.38, [1.42], bronze, 1.48);
      f.ledge(x - 1.46, x + 1.46, 4.36, 6.28, -1.97, 0.02, limestone);
      for (let i = 0; i < 6; i++)
        f.ledge(x - 2.207, x + 2.207, 0.118, 1.106 - i * 0.151, 2.66 + i * 0.35, 3.02 + i * 0.35, mortar);
      f.ledge(x - 2.822, x + 2.822, 0.117, 1.103, -1.68, 2.67, stone);
      for (const s of [-1, 1]) {
        for (const t of [2.068, 2.67]) pillar(f, x + t * s, 1.11, 6.04, 2.32, 0.216);
        rod(f.at(x + s * 1.7, 1.947, 2.718), f.at(x + s * 1.7, 1.027, 4.826), 0.037, metal, 7);
        for (const d of [2.71, 4.64])
          rod(
            f.at(x + s * 1.7, d === 2.71 ? 1.06 : 0.22, d),
            f.at(x + s * 1.7, d === 2.71 ? 1.947 : 1.112, d),
            0.032,
            metal,
            6,
          );
        f.ledge(x + s * 8.196 - 0.715, x + s * 8.196 + 0.715, 1.574, 5.87, 0, 0.165, red);
        letters(f, 'UHN', x + s * 8.196, 4.635, 0.926, 0.38, 0.188, ice);
      }
      f.ledge(c - 3.31, c + 3.31, 6.02, 6.746, -0.12, 2.98, stone);
      for (let j = -9; j <= 9; j++)
        f.ledge(c + j * 0.33 - 0.088, c + j * 0.33 + 0.088, 6.361, 6.573, 2.931, 3.067, trim);
      archPediment(f, c, 6.82, 3.362, 3.113);
      shield(f, c, 7.923, 3.218);
      letters(f, '610 UNIVERSITY', c, 6.055, 3.51, 0.222, 2.995, bronze);
      emitter(f.at(c, 5.63, 1.41), 6.2, 14, 0xffe3b5);
    }
    const gap = j === 0 || j === 4 ? 0.29 : 0.385;
    bays(shift(f, 0, j * step, (j + 1) * step), 6.25, 22.1, 4, 1, stone, {
      ratio: gap,
      height: 0.589,
      depth: 0.263,
      frame: bronze,
      sill: lintel,
      lintel: stone,
    });
    for (let k = 0; k < 3; k++) {
      const z = 10.416 + k * 3.97;
      if (j !== 0 && j !== 4) {
        for (let i = 0; i < 12; i++) {
          const pt = (t) => f.at(x + 0.52 * Math.cos(t * 0.262), z - 0.27 * Math.sin(t * 0.262), 0.12);
          rod(pt(i), pt(i + 1), 0.087, lintel, 6);
        }
      }
    }
    const a = j * step;
    for (const t of [a + 0.92, a + step - 0.92]) f.ledge(t - 0.139, t + 0.139, 6.249, 22.4, -0.056, 0.214, limestone);
  }
  for (let j = 1; j < 5; j++) pillar(f, j * step, 6.43, 22.183, 0.418, 0.567);
  for (const x of [0.48, w - 0.48]) f.ledge(x - 0.32, x + 0.32, 0.17, 22.5, -0.07, 0.417, lintel);
  for (const [z, d] of [
    [0.44, 0.21],
    [6.247, 0.47],
    [6.505, 0.516],
    [22.234, 0.68],
    [23.44, 1.16],
    [23.92, 1.217],
  ])
    f.ledge(0, w, z, z + 0.183, -0.094, d, z === 23.92 ? slate : trim);
  f.panel(0, w, 22.1, 27.88, 0, stone);
  for (let i = 0; i < 31; i++) f.ledge((i * w) / 31, (i * w) / 31 + 0.34, 22.76, 23.494, -0.03, 0.95, bronze);
  for (let j = 0; j < 5; j++) {
    const x = step * (j + 0.5);
    f.ledge(x - 0.956, x + 0.956, 24.3, 26.39, 0, 0.073, shadow);
    f.panel(x - 0.87, x + 0.87, 24.338, 26.37, 0.094, cloud);
    archPediment(f, x, 26.41, 1.255, 0.305);
  }
}
function northHouse() {
  const f = segment([922.85, -538.43], [922.91, -576.82]),
    c = 21.91;
  const bounds = [0, 4.67, 9.38, 14.09, 18.84, 24.87, 29.63, 34.39, f.width];
  for (let j = 0; j < 8; j++) {
    const a = bounds[j],
      b = bounds[j + 1],
      x = (a + b) / 2,
      n = [1, 2, 2, 2, 3, 2, 2, 2][j],
      h = [26.91, 37.96, 49.03, 49.03, 49.03, 49.03, 49.03, 45.69][j],
      k = [6, 10, 12, 12, 12, 12, 12, 10][j];
    const level = h / k;
    if (j === 4) {
      f.ledge(a, b, 0.05, 0.884, -2.51, 0.016, granite);
      shop(shift(f, -2.123, a, b), 0.89, 6.61, [3.02], bronze, 1.24);
      f.ledge(a, b, 6.561, level * 2, -2.22, 0.23, limestone);
      for (const t of [a + 0.318, b - 0.318]) f.ledge(t - 0.379, t + 0.379, 0.89, 6.68, -2.22, 0.251, stone);
      for (let j = 0; j < 5; j++)
        f.ledge(a, b, 0.121, 0.905 - j * 0.142, -2.287 + (j ? 2.21 + j * 0.355 : 0), 0.278 + j * 0.355, stone);
      f.ledge(a + 0.522, b - 0.522, 6.621, 7.48, 0.045, 0.314, slate);
      letters(f, 'PRINCESS MARGARET', x, 6.863, 4.44, 0.297, 0.343, ice);
    } else
      bays(shift(f, 0.018, a, b), 0.092, level * 2, 2, n, limestone, {
        ratio: 0.58,
        height: 0.596,
        frame: bronze,
        bar: 1,
      });
    for (let i = 2; i < k; i++) {
      const z = i * level,
        deepened = i < 7 && j > 1 && j < 7;
      bays(shift(f, deepened ? -0.26 : 0.029, a, b), z, z + level, 1, n, limestone, {
        ratio: n === 1 ? 0.36 : 0.619,
        height: deepened ? 0.736 : 0.622,
        glass: cloud,
        bar: i === 8 ? 2 : 1,
        sill: mortar,
      });
    }
    // Pairs and triplets have bronze spandrels, set behind a narrow
    // stone surround. Their spacing changes at the recessed shoulders.
    if (j >= 2 && j <= 6) {
      const pitch = (b - a) / n;
      for (let col = 0; col < n; col++) {
        const u = a + (col + 0.5) * pitch,
          l = u - 0.31 * pitch,
          r = u + 0.31 * pitch;
        for (let story = 3; story < k; story++) {
          if (story === 7 || story === 9) continue;
          const z = level * story,
            d = story < 7 ? -0.229 : 0.071;
          const bottom = z - 0.418,
            upper = z + level * (story < 7 ? 0.154 : 0.262);
          f.ledge(l, r, bottom, upper, d - 0.062, d, slate);
          for (let j = 1; j < 5; j++) {
            const t = bottom + ((upper - bottom) * j) / 5;
            f.panel(l, r, t, t + 0.02, d + 0.014, metal);
          }
          for (const t of [l, r]) f.ledge(t - 0.043, t + 0.043, bottom, upper, d - 0.014, d + 0.067, bronze);
        }
        for (const t of [l - 0.092, r + 0.092]) {
          f.ledge(t - 0.053, t + 0.053, level * 2 + 0.083, level * 7 - 0.21, -0.295, -0.125, stone);
          f.ledge(t - 0.053, t + 0.053, level * 7 + 0.079, h - 0.952, -0.067, 0.106, stone);
        }
      }
    }
    for (const t of [a + 0.17, b - 0.17]) {
      f.ledge(t - 0.157, t + 0.157, 0.19, h - 0.32, -0.358, 0.286, stone);
      f.ledge(t - 0.074, t + 0.074, 7.884, h - 0.591, 0.275, 0.392, lintel);
    }
    for (const z of [1.11, level * 2, level * 7, h - 0.827, h - 0.264])
      if (z < h) f.ledge(a, b, z - 0.147, z + 0.035, -0.29, 0.29, lintel);
    for (const z of [level * 2, level * 7, h - 0.875])
      if (z < h)
        for (let t = a + 0.123; t < b - 0.12; t += 0.354)
          f.ledge(t, t + 0.09, z - 0.169, z + 0.026, 0.236, 0.334, stone);
    if (j === 3 || j === 5) for (const y of [8.53, 28.21]) shield(f, x, y, 0.293);
  }
  for (const t of [8.1, 31.42]) {
    rod(f.at(t, 0.21, 3.617), f.at(t, 12.345, 3.617), 0.089, zinc, 8, 0.037);
    for (let i = 0; i < 9; i++) {
      const p = (a, b) => f.at(t + a * 0.309, 12.14 - b - 0.053 * a, 3.617 + 0.172 * Math.sin(0.997 * a));
      quad(p(i, 0), p(i, 1.39), p(i + 1, 1.39), p(i + 1, 0), i < 2 || i > 6 ? red : ice);
    }
  }
}
export function oncology() {
  group('玛嘉烈公主癌症中心 · Princess Margaret Cancer Centre / 610 & 620 University');
  for (const n of [
    3825, 3826, 3827, 3828, 3829, 3830, 3831, 3832, 3833, 3834, 3836, 3837, 3839, 3840, 3843, 3844, 3845, 3846, 3847,
    3848, 3849,
  ]) {
    shell('w' + n, (f, i, lo, h) => {
      const w = f.width;
      // The sliver between the two city rings is enclosed by the
      // same stair core. Clip all internal walls below the courtyard.
      if (n===3836 && (i===4 || i===5)) lo=courtyardZ;
      if (n===3837 && (i===8 || i===9 || i===10)) lo=courtyardZ;
      if (lo===courtyardZ) {
        if (h-lo>3 && w>3) ribbon(f,lo,h,2,mortar,cloud,1.47,alum,.51);
        else f.panel(0,w,lo,h,0,stone);
        coping(f,h);
        return;
      }
      if (n === 3849 && i === 1) southHouse(f);
      else if ([3825, 3826, 3829, 3831].includes(n) && f.n.x > 0.92) {
      } else if (n === 3831 && (i === 2 || i === 4)) f.panel(0, w, 0.087, h, 0, stone);
      else if (n === 3847 && i !== 5) screen(f, lo, h, 20, 1, teal, zinc, metal);
      else if (n === 3832 && i === 1) bays(f, 49.02, h, 4, 14, limestone, { bar: 1, ratio: 0.596, glass: cloud });
      else if (n === 3833) ventsTop(f, lo, h);
      else if (n === 3844 && i === 17) f.panel(0, w, 0.07, h, 0, metal);
      else if ((n === 3844 || n === 3843 || n === 3839) && w > 4) {
        ribbon(f, lo, h, Math.round(h / 4.5), new M(0x858d94, 0.394), teal, 1.48, metal, 0.68);
        for (let j = 0; j < w; j += 5.2) f.ledge(j, j + 0.19, lo, h, -0.06, 0.323, zinc);
      } else if (n === 3849 && i === 2) {
        bays(f, 0.08, 22.1, 5, 3, limestone, {
          bar: 2,
          ratio: 0.605,
          height: 0.641,
          glass: prism,
          sill: trim,
          lintel: stone,
        });
        bays(f, 22.1, h, 1, 3, limestone, { bar: 1, ratio: 0.618, height: 0.476, sill: stone, lintel: trim });
        for (const z of [0.44, 6.247, 6.505, 22.234, 23.44, 23.92])
          f.ledge(0, w, z, z + 0.183, -0.094, z > 22 ? 0.847 : 0.344, z === 23.92 ? slate : trim);
      } else if (n >= 3836 && n <= 3846 && w > 1.741) {
        ribbon(f, lo, h, Math.round(h / 4.397), new M(0x8b8b85, 0.0214), prism, 1.471, metal, 0.571);
        for (const t of [0.12, w - 0.12]) f.ledge(t - 0.119, t + 0.119, lo, h, -0.145, 0.22, zinc);
      } else if (w > 4 && n < 3832)
        bays(f, lo, h, Math.round(h / 4.07), Math.max(1, Math.round(w / 2.77)), limestone, { bar: 1 });
      else if (w > 4) ribbon(f, lo, h, Math.round(h / 4.11), n === 3836 ? concrete : mortar, cloud, 1.59, alum, 0.54);
      else f.panel(0, w, lo, h, 0, n >= 3843 ? stone : limestone);
      if (w > 1.12) coping(f, h, n === 3849 ? slate : stone);
    });
  }
  const side = segment([920.05, -538.42], [922.85, -538.43]);
  bays(side, 0.07, 26.91, 6, 1, limestone, { bar: 1, ratio: 0.51, height: 0.563, sill: stone });
  northHouse();
  healingGarden();
  plant(902.97, -550.16, 70.83, 1.25, 2);
  plant(842.33, -564.71, 92.22, 1.121, 2);
  spanLink([899.99, -604.89], [900.114, -612.43], 3.45, 59.26, 63.58, 5, cloud);
}
const alum = new M(0x989da0, 0.38);
function ventsTop(f, z, h) {
  f.panel(0, f.width, z, h, 0, stone);
  const w = f.width;
  for (let k = 0; k < w - 1.376; k += 2.053) {
    f.ledge(k + 0.26, k + 1.311, z + 0.41, h - 0.402, 0, 0.083, metal);
    for (let j = 0; j < 11; j++) f.panel(k + 0.27, k + 1.29, z + 0.53 + 0.351 * j, z + 0.579 + 0.351 * j, 0.118, alum);
  }
}
