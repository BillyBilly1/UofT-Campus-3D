// Athletic Centre. The public Varsity Pool wayfinding sheet shows the
// recessed north and west doors, a slatted soffit and blue inner doors.
// The visible counters, bays, lockers and lighting are reconstructed to
// fit the survey. These vestibules end at fixed exterior glass.
import { M, rod, quad, glazing, zinc, black, lamp, sign } from '../robarts/cast.js';
import { boardForm } from '../../../../engine/materials/masonry.js';

const carmine = new M(0x9b3f34, 0.327),
  ochre = new M(0xbc603b, 0.339),
  blue = new M(0x134475, 0.309),
  sky = new M(0x638eab, 0.233),
  paper = new M(0xe5e0cd, 0.185),
  floor = new M(0x92624f, 0.0214),
  oak = new M(0xc6935c, 0.0218),
  joist = new M(0x795539, 0.0218),
  cast = new M(0xb7b3a8, boardForm),
  dark = new M(0x37363b, 0.183),
  mat = new M(0x252932, 0.213);

function vending(f, x, z, d, m) {
  f.ledge(x - 0.422, x + 0.422, z, z + 1.981, d, d + 0.728, m);
  f.ledge(x - 0.389, x + 0.369, z + 0.028, z + 0.201, d + 0.721, d + 0.754, mat);
  f.ledge(x - 0.364, x + 0.178, z + 0.439, z + 1.779, d + 0.717, d + 0.749, black);
  for (let i = 0; i < 6; i++) {
    const h = z + 0.487 + i * 0.212;
    f.ledge(x - 0.334, x + 0.146, h, h + 0.025, d + 0.737, d + 0.776, zinc);
    for (let j = 0; j < 4; j++) {
      const v = x - 0.324 + j * 0.118;
      const ink = [ochre, carmine, sky, paper][(i * 5 + j) % 4];
      f.ledge(v, v + 0.082, h + 0.025, h + 0.151, d + 0.746, d + 0.771, ink);
      f.panel(v + 0.01, v + 0.073, h + 0.051, h + 0.081, d + 0.775, paper);
    }
  }
  f.panel(x - 0.346, x + 0.167, z + 0.453, z + 1.75, d + 0.791, glazing(-7));
  f.ledge(x + 0.226, x + 0.388, z + 1.003, z + 1.378, d + 0.723, d + 0.779, mat);
  f.panel(x + 0.241, x + 0.371, z + 1.117, z + 1.289, d + 0.78, sky);
  f.ledge(x - 0.31, x + 0.102, z + 0.251, z + 0.381, d + 0.727, d + 0.773, dark);
  for (let j = 0; j < 5; j++)
    f.panel(x - 0.301 + j * 0.113, x - 0.218 + j * 0.113, z + 1.825, z + 1.89, d + 0.733, paper);
}

function secondary(f, l, r, x, z, h, d) {
  const y = z + 2.314;
  const glass = glazing(-7);
  for (const [a, b] of [
    [l, x - 1.021],
    [x - 1.021, x],
    [x, x + 1.021],
    [x + 1.021, r],
  ]) {
    if (b - a < 0.03) continue;
    f.panel(a, b, z + 0.174, y, d, glass);
    f.panel(a, b, y, h - 0.135, d, glass);
    f.ledge(a, b, z, z + 0.181, d - 0.035, d + 0.052, blue);
    f.ledge(a, b, z + 0.963, z + 1.018, d - 0.027, d + 0.034, blue);
    f.ledge(a, b, y - 0.044, y + 0.054, d - 0.025, d + 0.037, blue);
    f.ledge(a - 0.031, a + 0.031, z, h - 0.028, d - 0.034, d + 0.044, blue);
    f.panel(a + 0.042, b - 0.042, z + 1.382, z + 1.404, d + 0.008, paper);
  }
  f.ledge(r - 0.063, r, z, h - 0.032, d - 0.046, d + 0.048, blue);
  for (const side of [-1, 1]) {
    const p = (s, t) => f.at(x + side * s, z + t, d + 0.12);
    rod(p(0.149, 0.863), p(0.149, 1.42), 0.021, zinc, 7);
    for (const t of [0.898, 1.376]) rod(p(0.149, t), f.at(x + side * 0.149, z + t, d + 0.015), 0.016, zinc, 6);
  }
}

function overhead(f, a, b, z, h, d, back, harbord) {
  // The slats run parallel to the approach, with the narrow edge down.
  // The gap above the glazing is darkened by the thick concrete beam.
  f.ledge(a, b, h - 0.193, h - 0.027, back, d - 0.117, dark);
  const n = Math.ceil((b - a) / 0.196);
  for (let i = 0; i < n; i++) {
    const x = a + ((i + 0.5) * (b - a)) / n;
    f.ledge(x - 0.024, x + 0.024, h - 0.326, h - 0.174, back + 0.127, d - 0.207, i % 3 === 1 ? joist : oak);
  }
  const count = Math.ceil((b - a) / 2.46);
  for (let i = 0; i < count; i++) {
    const x = a + ((b - a) * (i + 0.5)) / count;
    for (let j = 0; j < 2; j++) {
      const s = d - (d - back) * (0.236 + j * 0.514);
      f.ledge(x - 0.057, x + 0.057, h - 0.389, h - 0.311, s - 0.901, s + 0.901, black);
      f.ledge(x - 0.042, x + 0.042, h - 0.399, h - 0.382, s - 0.862, s + 0.862, lamp);
    }
  }
  for (let j = 0; j < 2; j++) {
    const y = back + (d - back) * (0.383 + j * 0.476);
    f.ledge(a, b, h - 0.484, h - 0.243, y - 0.054, y + 0.054, harbord ? zinc : ochre);
  }
  f.ledge(a, b, z + 0.005, z + 0.013, back + 0.011, d - 0.129, harbord ? dark : floor);
  const step = harbord ? 0.744 : 0.324;
  for (let t = back + step; t < d - 0.109; t += step)
    f.ledge(a, b, z + 0.011, z + 0.015, t - 0.005, t + 0.005, harbord ? mat : joist);
  for (let t = a + step; t < b; t += step)
    f.ledge(t - 0.004, t + 0.004, z + 0.012, z + 0.016, back + 0.032, d - 0.144, harbord ? mat : joist);
}

export function vestibule(f, a, b, x, z, h, d, back, harbord) {
  const side = f.n.x;
  const y = back + 0.192;
  overhead(f, a, b, z, h, d, back, harbord);
  // A dark recessed alcove and a pair of blue doors in the rear wall.
  const u = harbord ? x - 1.174 : x + (side < -0.26 ? 0.407 : side > 0.26 ? -0.376 : 0.242);
  for (const [l, r] of [
    [a, u - 1.028],
    [u + 1.028, b],
  ]) {
    if (r <= l) continue;
    f.ledge(l, r, z, h - 0.11, back, y, cast);
    f.ledge(l, r, z + 0.031, z + 0.177, y - 0.024, y + 0.022, dark);
    for (let i = 1; i <= 4; i++) f.panel(l, r, z + i * 0.873, z + i * 0.873 + 0.014, y + 0.001, dark);
  }
  f.ledge(u - 1.043, u + 1.043, z + 2.225, h - 0.163, back, y, cast);
  for (const s of [-1, 1]) {
    const centre = u + 0.499 * s;
    f.ledge(centre - 0.49, centre + 0.49, z + 0.012, z + 2.236, back + 0.036, y - 0.059, blue);
    f.ledge(centre - 0.295, centre + 0.295, z + 1.237, z + 1.976, y - 0.069, y - 0.038, mat);
    f.panel(centre - 0.244, centre + 0.244, z + 1.291, z + 1.923, y - 0.031, sky);
    f.ledge(centre - 0.358, centre + 0.358, z + 0.992, z + 1.045, y - 0.042, y + 0.029, zinc);
  }
  f.ledge(u - 0.946, u + 0.946, z + 2.318, z + 2.595, y - 0.038, y + 0.097, blue);
  sign(f, harbord ? 'VARSITY POOL' : 'ATHLETIC CENTRE', u, z + 2.389, 1.642, 0.113, y + 0.101, paper);
  f.ledge(x - 1.22, x + 1.22, z + 0.019, z + 0.031, d - 2.472, d - 0.101, mat);
  for (let i = 0; i < 23; i++) {
    const t = d - 0.22 - 0.097 * i;
    f.ledge(x - 1.171, x + 1.171, z + 0.031, z + 0.033, t, t + 0.016, dark);
  }
  if (harbord) {
    vending(f, x + 0.681, z + 0.027, y, carmine);
    vending(f, x + 1.556, z + 0.027, y, ochre);
    const l = a + 0.386,
      r = x - 2.685;
    f.ledge(l, r, z + 0.075, z + 0.94, y + 0.045, y + 0.802, oak);
    f.ledge(l - 0.061, r + 0.063, z + 0.935, z + 1.018, y - 0.025, y + 0.869, paper);
    for (let i = 0; i < 7; i++) {
      const t = l + 0.191 + ((r - l - 0.382) * i) / 6;
      f.ledge(t - 0.018, t + 0.018, z + 0.092, z + 0.904, y + 0.783, y + 0.817, joist);
    }
    f.ledge(l + 0.228, r - 0.123, z + 1.326, z + 2.589, y, y + 0.116, mat);
    for (let i = 0; i < 5; i++) {
      const left = l + 0.324 + ((r - l - 0.618) * i) / 5;
      f.panel(left, left + (r - l - 0.65) / 5 - 0.026, z + 1.521, z + 2.407, y + 0.124, i % 2 ? blue : sky);
    }
  } else {
    const s = side < -0.26 ? -1 : 1;
    const p = s < 0 ? a + 0.211 : b - 0.211;
    f.ledge(p - 0.137, p + 0.137, z + 0.023, z + 0.984, y + 0.256, d - 2.892, cast);
    rod(f.at(p - 0.152 * s, z + 0.812, y + 0.415), f.at(p - 0.152 * s, z + 0.812, d - 2.776), 0.043, blue, 8);
    for (let j = 0; j < 3; j++) {
      const t = y + 0.461 + j * 0.696;
      rod(f.at(p - 0.156 * s, z + 0.803, t), f.at(p, z + 0.634, t), 0.017, blue, 6);
    }
  }
  secondary(f, a + 0.033, b - 0.033, x, z, h - 0.296, d - (harbord ? 2.941 : 2.618));
}
