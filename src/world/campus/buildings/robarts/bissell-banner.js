// The three fabric drops in the north elevation, ERA photograph 7.
// Seen from Sussex, the west pier is bare. Letters follow the slight bow
// in the fabric, with independent seams, rods and stand-off brackets.
import { M, rod, quad, zinc, black, bronze } from './cast.js';
import { tri } from '../botany.js';

const navy = new M(0x193057, 0.19);
const reverse = new M(0x24314e, 0.147);
const letters = new M(0xf0ede7, 0.15);
const ice = new M(0x79bad2, 0.177);
const teal = new M(0x0d5568, 0.169);
const ruby = new M(0xb21243, 0.138);
const red = new M(0x8c163b, 0.163);
const blackBlue = new M(0x11233c, 0.172);

// Small mixed-case line alphabet. Coordinates run from baseline (2)
// to ascender (9), pairs in each word are successive pen positions.
const forms = {
  I: [2, '1912'],
  E: [6, '69191262', '1555'],
  F: [6, '121969', '1555'],
  W: [9, '19223256627289'],
  a: [6, '1626566562', '642413225263'],
  d: [6, '6962', '6556261513225263'],
  e: [6, '14646556261513225263'],
  f: [4, '22283949', '0646'],
  h: [6, '1912', '1526566562'],
  i: [2, '1612', '1819'],
  m: [9, '1612', '1526364542', '4556768582'],
  n: [6, '1612', '1526566562'],
  o: [6, '265665635222131526'],
  p: [6, '1610', '1526566563522213'],
  r: [4, '1612', '152646'],
  s: [5, '564626151424445352422212'],
  t: [4, '28233242', '1646'],
  u: [6, '1613225263', '6662'],
  v: [6, '16324266'],
  w: [8, '1622446276'],
  x: [6, '1662', '6612'],
  y: [6, '1632', '66322010'],
  '.': [2, '1213'],
  ' ': [3, ''],
};
const copy = ['Information is Everywhere', 'Experts are Few.', 'We study Information.'];

function type(point, word, start, length) {
  const track = 1.83;
  const total = [...word].reduce((sum, c) => sum + forms[c][0] + track, 0);
  const scale = length / total;
  const weight = Math.min(0.034, scale * 0.613);
  const pitch = Math.min(0.053, scale * 1.273);
  let t = start;
  const p = (s, u) => point(s, u, 0.012);
  for (const c of word) {
    const [advance, ...paths] = forms[c];
    for (const pen of paths) {
      for (let j = 2; j < pen.length; j += 2) {
        const x = (Number(pen[j - 1]) - 5.3) * pitch;
        const y = t + Number(pen[j - 2]) * scale;
        const u = (Number(pen[j + 1]) - 5.3) * pitch;
        const v = t + Number(pen[j]) * scale;
        const n = Math.hypot(u - x, v - y);
        if (n < 0.001) continue;
        const dx = (weight * (y - v)) / n,
          dy = (weight * (u - x)) / n;
        const a = x - dy * 0.32,
          b = y + dx * 0.32,
          f = u + dy * 0.32,
          g = v - dx * 0.32;
        quad(p(a + dx, b + dy), p(f + dx, g + dy), p(f - dx, g - dy), p(a - dx, b - dy), letters);
      }
    }
    t += (advance + track) * scale;
  }
}

// Interlocking angled ribbons printed on each end, flipped at the hem.
function print(point, side, phase) {
  const p = (x, y, k) => point(x * side, 4.61 - (4.61 - y) * side, 0.004 + k * 0.002);
  const band = (a, b, y, t, u, h, m, k) => {
    const A = p(a, y, k),
      B = p(b, y, k),
      C = p(u, h, k),
      D = p(t, h, k);
    quad(A, D, C, B, m);
  };
  const group = [
    [ruby, red, ice, teal],
    [letters, ice, ruby, teal],
    [blackBlue, teal, ice, ruby],
  ][phase];
  band(-0.639, 0.639, 0.059, -0.639, 0.639, 1.713, group[2], 0);
  band(-0.629, -0.172, 0.061, -0.231, 0.224, 0.922, group[0], 1);
  band(-0.231, 0.224, 0.922, -0.566, -0.107, 1.715, group[1], 1);
  band(0.092, 0.486, 0.058, -0.31, 0.083, 0.979, letters, 2);
  band(0.213, 0.633, 0.063, 0.022, 0.463, 0.529, group[3], 3);
  band(0.022, 0.463, 0.529, 0.604, 0.638, 1.666, group[1], 3);
  band(-0.098, 0.37, 0.931, 0.203, 0.633, 1.712, group[0], 4);
  band(-0.592, -0.082, 1.329, -0.631, -0.321, 1.839, navy, 5);
  tri(p(-0.641, 0.388, 3), p(-0.641, 0.923, 3), p(-0.39, 0.388, 3), group[3]);
  tri(p(0.237, 1.62, 5), p(0.361, 1.889, 5), p(0.61, 1.62, 5), group[2]);
}

export function banner(f, x, index) {
  const w = 0.647,
    length = 9.22;
  const point = (s, t, offset = 0) => {
    const u = t / length;
    return f.at(
      x - s,
      12.861 - t,
      1.046 + 0.061 * Math.sin(u * 6.17) + (0.017 * Math.sin(u * Math.PI) * s) / w + offset,
    );
  };
  f.ledge(x - 0.052, x + 0.052, 3.38, 13.21, 0.594, 0.942, black);
  for (const z of [3.598, 8.183, 12.915]) {
    for (const s of [-1, 1]) {
      const a = x + s * 0.224;
      f.ledge(a - 0.068, a + 0.068, z - 0.109, z + 0.119, 0.617, 0.708, bronze);
      rod(f.at(a, z, 0.686), f.at(x, z, 0.947), 0.029, zinc, 6);
      rod(f.at(a, z + 0.061, 0.697), f.at(a, z + 0.061, 0.718), 0.024, zinc, 6);
    }
  }
  for (const t of [0, length]) {
    rod(point(-0.761, t), point(0.761, t), 0.034, zinc, 8);
    for (const side of [-1, 1]) {
      rod(point(side * 0.758, t), point(side * 0.784, t), 0.049, black, 8);
      rod(point(side * 0.576, t, -0.143), point(side * 0.576, t), 0.024, bronze, 6);
      rod(point(side * 0.576, t, -0.143), point(0, t, -0.104), 0.019, black, 5);
    }
  }
  for (let j = 0; j < 32; j++) {
    const t = (length * j) / 32,
      u = (length * (j + 1)) / 32;
    quad(point(-w, t), point(-w, u), point(w, u), point(w, t), navy);
    quad(point(-w, t, -0.006), point(w, t, -0.006), point(w, u, -0.006), point(-w, u, -0.006), reverse);
    for (const s of [-1, 1]) rod(point(s * w, t), point(s * w, u), 0.008, ice, 4);
  }
  print(point, 1, index);
  print(point, -1, (index + 2) % 3);
  type(point, copy[index], 1.871, [5.37, 3.986, 4.811][index]);
  if (index > 0) {
    const t = 6.861;
    quad(
      point(-0.425, t, 0.013),
      point(-0.425, t + 0.035, 0.013),
      point(0.417, t + 0.035, 0.013),
      point(0.417, t, 0.013),
      letters,
    );
  }
}
