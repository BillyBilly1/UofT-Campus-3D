// Morgan / Le Gourmand, 152 Spadina. The two pitched star awnings, lantern
// piers, patio and tiled shop runner follow the photos noted in refs14.
// Keep the previously recorded double door centre and setback.
import {
  B,
  v,
  panel,
  quad,
  roofPanel,
  pole,
  rod,
  letters,
  glass,
  iron,
  slate,
  cream,
  oak,
  bronze,
  tin,
  cast,
  daylight,
} from './kit.js';
import { mould, chamber, surround, paint, black, chalk, milk, redOak, brass } from './joinery.js';
const wool = paint(0x212326, 0.22),
  pepper = paint(0x353231, 0.321),
  stone = paint(0xb2a295, 0.0214),
  sand = paint(0xc7bcb2, 0.0214),
  cherry = paint(0x602e20, 0.0218),
  maple = paint(0xb27c4d, 0.0218),
  caramel = paint(0xc4894d),
  butter = paint(0xe0b572),
  dark = paint(0x543321),
  tinBlue = paint(0x5b6b71, 0.44);
function canvas(a, b) {
  const x = (a + b) / 2,
    w = b - a;
  const A = v(a, -1.356, 2.968),
    B1 = v(b, -1.356, 2.968),
    C = v(b, -0.096, 4.053),
    D = v(a, -0.096, 4.053),
    E = v(a, -0.096, 2.968),
    F = v(b, -0.096, 2.968);
  quad(A, B1, C, D, wool);
  quad(A, D, C, B1, pepper);
  for (const [u, q, r] of [
    [A, D, E],
    [B1, F, C],
  ]) {
    quad(u, q, r, r, wool);
    quad(u, r, q, q, pepper);
    for (const [p1, p2] of [
      [u, q],
      [q, r],
      [u, r],
    ])
      rod(p1, p2, 0.023, iron, 5);
  }
  mould(a, b, -1.365, -1.312, 2.712, 2.975, wool);
  letters('Le GOURMAND', x, -1.379, 2.846, w * 0.862, 0.179, milk, 4, 0.011);
  const star = (i) => {
    const t = Math.PI * (0.5 + i / 5);
    const r = i % 2 ? 0.16 : 0.396;
    return v(x + r * Math.cos(t), -0.864 + r * 0.758 * Math.sin(t) - 0.016, 3.392 + r * 0.653 * Math.sin(t));
  };
  const m = v(x, -0.88, 3.392);
  for (let i = 0; i < 10; i++) quad(m, star(i), star(i + 1), star(i + 1), milk);
  for (const p of [a + 0.201, b - 0.199]) rod(v(p, -0.118, 2.418), v(p, -1.295, 2.922), 0.013, tin, 6);
}
function lampPost(x) {
  mould(x - 0.174, x + 0.174, -0.261, -0.129, 2.91, 3.528, iron);
  B(x - 0.098, -0.403, 2.95, x + 0.101, -0.239, 3.477, daylight);
  for (const z of [2.909, 3.18, 3.464]) mould(x - 0.127, x + 0.128, -0.436, -0.186, z, z + 0.052, iron);
  for (const p of [x - 0.121, x, x + 0.116]) mould(p - 0.011, p + 0.013, -0.432, -0.211, 2.918, 3.514, iron);
}
function cookie(x, y, z, m) {
  pole(x, y, z, z + 0.05, 0.089, m, 10);
  for (const [a, b] of [
    [-0.044, 0.006],
    [0.026, 0.041],
    [0.036, -0.033],
  ])
    pole(x + a, y + b, z + 0.046, z + 0.064, 0.013, dark, 5);
}
function pastries(a, b) {
  B(a, 0.748, 0.157, b, 1.581, 0.781, cherry);
  mould(a - 0.038, b + 0.027, 0.707, 1.632, 0.733, 0.82, oak);
  for (const h of [0.815, 1.113, 1.414]) {
    mould(a, b, 0.772, 1.537, h, h + 0.034, h > 1 ? glass : cream);
    mould(a, b, 0.734, 0.787, h, h + 0.026, brass);
    if (h > 1.4) continue;
    for (let u = a + 0.158; u < b - 0.09; u += 0.279) {
      cookie(u, 0.911, h + 0.039, h < 1 ? butter : caramel);
      cookie(u, 1.188, h + 0.041, caramel);
      if (h > 1) cookie(u - 0.008, 1.172, h + 0.1, butter);
    }
  }
  panel(a, b, 0.751, 0.847, 1.437, glass);
  for (const p of [a, (a + b) / 2, b]) mould(p - 0.019, p + 0.018, 0.723, 1.488, 0.81, 1.463, bronze);
  for (let p = a + 0.211; p < b - 0.128; p += 0.64) {
    mould(p - 0.061, p + 0.067, 0.862, 0.917, 1.01, 1.116, milk);
    panel(p - 0.049, p + 0.047, 0.855, 1.062, 1.078, ink());
  }
}
function ink() {
  return pepper;
}
function terrace(l, r) {
  const n = Math.max(1, Math.round((r - l) / 1.716)),
    step = (r - l) / n;
  // Freestanding rail runs along one edge only, with a clear end at
  // the entry. Bases are actual contacts in the geometry walk pass.
  for (let i = 0; i <= n; i++) {
    const p = l + step * i;
    B(p - 0.044, -1.967, 0.129, p + 0.044, -1.879, 1.094, iron);
    B(p - 0.069, -1.987, 1.069, p + 0.07, -1.857, 1.113, black);
    if (i === n) break;
    const x = p + step * 0.5;
    for (const z of [0.354, 0.984]) mould(p, p + step, -1.951, -1.909, z, z + 0.042, iron);
    for (let j = 1; j < 9; j++) pole(p + (j * step) / 9, -1.93, 0.369, 1.007, 0.014, iron, 5);
    pole(x, -0.987, 0.152, 0.883, 0.034, iron, 7);
    pole(x, -0.987, 0.13, 0.188, 0.217, black, 8);
    B(x - 0.289, -1.312, 0.882, x + 0.289, -0.664, 0.932, maple);
    for (const s of [-1, 1]) {
      const p = x + s * 0.524;
      for (const dx of [-0.151, 0.151])
        for (const dy of [-0.161, 0.161])
          rod(v(p + dx, -0.984 + dy, 0.147), v(p - dx, -0.984 + dy, 0.594), 0.017, tin, 5);
      B(p - 0.192, -1.169, 0.555, p + 0.192, -0.801, 0.622, maple);
      for (const d of [-1, 1])
        rod(v(p + 0.13 * s, -0.985 + d * 0.156, 0.546), v(p + 0.218 * s, -0.985 + d * 0.156, 1.053), 0.016, iron, 5);
      for (const z of [0.834, 0.958])
        B(p + 0.186 * s - 0.024, -1.162, z, p + 0.186 * s + 0.024, -0.806, z + 0.094, maple);
    }
  }
}
export function gourmand(l, r, h) {
  const w = r - l,
    c = l + w * 0.34,
    a = c - 1.055,
    b = c + 1.055;
  const bays = [
    [l, l + 0.478 * w],
    [l + 0.478 * w, l + 0.735 * w],
    [l + 0.735 * w, r],
  ];
  for (let i = 0; i < 3; i++) {
    const [u, q] = bays[i],
      p = u + 0.306,
      t = q - 0.317,
      x = (p + t) / 2,
      s = i ? 0.762 : 0.17;
    for (const [a, b] of [
      [u, p],
      [t, q],
    ]) {
      mould(a, b, -0.184, 0.335, 0.109, 2.41, stone);
      mould(a, b, -0.135, 0.355, 2.396, h, sand);
      for (const z of [0.951, 1.722, 2.397, 3.168, 3.939]) panel(a, b, z < 2.4 ? -0.188 : -0.14, z, z + 0.014, slate);
    }
    if (i === 1) lampPost(u);
    if (i === 2) mould(u - 0.137, u + 0.137, -0.214, -0.16, 2.125, 2.767, iron);
    if (i) mould(p, t, -0.17, 0.214, 0.123, s, stone);
    if (i) mould(p - 0.038, t + 0.042, -0.228, 0.237, s - 0.066, s + 0.03, iron);
    chamber(p, t, s, h, 0, 3.967, i ? oak : cream, cherry, stone, cream);
    if (i === 0) {
      // Checker mosaic, runner and dark cherry counter seen from the entrance.
      for (let j = 0; j < 16; j++)
        for (let n = j % 2; n < 18; n += 2) {
          const x = a - 0.53 + n * 0.162,
            y = 0.612 + j * 0.163;
          roofPanel(x, x + 0.161, y, y + 0.161, 0.174, iron);
        }
      B(c - 0.548, 0.727, 0.174, c + 0.538, 3.803, 0.183, black);
      const door = 0.45;
      panel(a, b, door, s, 2.754, glass);
      for (const p of [a, c, b]) mould(p - 0.038, p + 0.039, door - 0.06, door + 0.029, s, 2.754, tin);
      for (const z of [s, 0.278, 2.676]) mould(a, b, door - 0.057, door + 0.037, z, z + 0.081, tin);
      for (const p of [c - 0.138, c + 0.138]) {
        pole(p, door - 0.128, 0.798, 1.566, 0.019, bronze, 6);
        for (const z of [0.82, 1.514]) rod(v(p, door - 0.128, z), v(p, door, z), 0.016, bronze, 6);
      }
      B(a, -0.03, 0.123, b, door + 0.099, 0.178, tin);
      for (const [a1, b1] of [
        [p, a],
        [b, t],
      ]) {
        panel(a1, b1, 0.21, s, 2.761, glass);
        for (const q of [a1, b1]) mould(q - 0.037, q + 0.037, 0.116, 0.476, s, 2.761, tin);
      }
      pastries(p + 0.101, a - 0.092);
      B(p + 0.033, 3.044, 0.18, t - 0.073, 3.637, 1.264, cherry);
      mould(p + 0.028, t - 0.05, 3.011, 3.664, 1.253, 1.32, oak);
      B(p + 0.184, 3.706, 1.56, p + 1.444, 3.828, 2.591, black);
      letters('Cookies', p + 0.839, 3.691, 2.337, 0.958, 0.146, cream, 5);
      for (let j = 0; j < 5; j++)
        panel(p + 0.304, p + 1.283 - 0.082 * (j % 3), 3.693, 1.712 + j * 0.114, 1.73 + j * 0.114, milk);
    } else {
      panel(p, t, 0.181, s, 2.761, glass);
      mould(x - 0.031, x + 0.031, 0.103, 0.215, s, 2.821, tinBlue);
      if (i === 1) pastries(p + 0.094, t - 0.126);
      else {
        for (const z of [0.826, 1.287, 1.762]) {
          B(p + 0.013, 0.841, z, t - 0.034, 1.429, z + 0.048, oak);
          for (let u = p + 0.202; u < t - 0.133; u += 0.253) {
            B(u - 0.081, 0.901, z + 0.052, u + 0.089, 1.064, z + 0.342, z > 1.6 ? black : maple);
            panel(u - 0.054, u + 0.061, 0.891, z + 0.151, z + 0.214, cream);
          }
        }
      }
    }
    panel(p, t, 0.159, 2.747, h, glass);
    for (let j = 0; j <= 4; j++) {
      const q = p + ((t - p) * j) / 4;
      mould(q - 0.034, q + 0.033, 0.085, 0.21, 2.729, h, tinBlue);
    }
    mould(p, t, 0.054, 0.336, 2.727, 2.814, tinBlue);
    mould(p, t, 0.034, 0.312, 4.023, 4.099, tinBlue);
    if (i !== 2) canvas(p - 0.091, t + 0.094);
    for (const q of [x - 0.354, x + 0.491]) {
      pole(q, 1.451, 2.548, h - 0.006, 0.014, bronze, 6);
      pole(q, 1.451, 2.361, 2.554, 0.127, daylight, 8);
    }
  }
  terrace(b + 0.409, r - 0.162);
}
