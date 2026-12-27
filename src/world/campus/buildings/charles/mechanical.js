// 5 King's College Road. The post-war wing wraps its ribbon windows round
// the north corner. The 1909 brick laboratory faces the lane to the north.
import { M, rod, flat, metal, reveal, bronze, aluminium, ash, zinc, light, pair, lamp } from '../park-east/common.js';
import { Dice } from '../design.js';
import { glazing } from '../interiors.js';
import { thermo } from './mechanical-lab.js';
import { doors, court } from './mechanical-entry.js';
import { works } from './mechanical-plant.js';
const shell = new M(0xc5b69f, 0.0212),
  ledge = new M(0x8c8276, 0.0212),
  brass = new M(0xb9b8a7, 0.462),
  dark = new M(0x403c3a, 0.351),
  copper = new M(0x497060, 0.38),
  opal = new M(0x8e8b84, 0.23);
const stones = [0xb2a590, 0xc8bda9, 0xbdae9a, 0xbeb5a5, 0xd3c5ac, 0xbfb29b].map((c) => new M(c, 0.0212));
// Alternate the proportions of the ashlar, keeping the courses level at
// every return and avoiding cut stones across a reveal.
function wall(f, a, b, z, t) {
  if (b - a < 0.006 || t - z < 0.007) return;
  f.panel(a, b, z, t, 0, ledge);
  const rng = new Dice(Math.floor(f.o.x * 3851 + a * 17 + z * 393));
  for (let j = Math.floor(z / 0.651); j * 0.651 < t; j++) {
    const l = Math.max(z, j * 0.651 + 0.005),
      r = Math.min(t, (j + 1) * 0.651 - 0.005);
    if (r - l < 0.012) continue;
    const avg = j % 2 ? 1.37 : 0.857;
    for (let u = a; u < b - 0.015; ) {
      let w = Math.min(b, u + avg * rng.sample(0.848, 1.155));
      if (b - w < 0.347) w = b;
      const d = rng.sample(0.008, 0.019);
      f.panel(u + 0.005, w - 0.005, l, r, d, rng.sample() < 0.57 ? shell : rng.pick(stones));
      u = w;
    }
  }
}
function vent(f, x, head) {
  f.ledge(x - 0.335, x + 0.335, head - 0.454, head - 0.015, -0.216, 0.326, aluminium);
  f.ledge(x - 0.304, x + 0.304, head - 0.401, head - 0.073, 0.311, 0.342, dark);
  for (let j = 0; j < 5; j++)
    f.ledge(x - 0.295, x + 0.295, head - 0.385 + j * 0.061, head - 0.36 + j * 0.061, 0.333, 0.349, zinc);
  for (const s of pair)
    rod(f.at(x + s * 0.298, head - 0.722, -0.157), f.at(x + s * 0.298, head - 0.454, 0.25), 0.017, metal, 5);
}
function window(f, a, b, z, t, n, units = 0) {
  const span = (b - a) / n;
  const rng = new Dice(Math.round((f.o.x + t + a) * 117.271));
  reveal(f, a, b, z, t, {
    divisions: n,
    sill: false,
    depth: 2.627,
    plane: -0.214,
    frame: metal,
    blind: false,
    glass: glazing(-7),
    tint: 0x675d50,
  });
  f.ledge(a - 0.077, b + 0.077, z - 0.083, z, -0.255, 0.095, bronze);
  f.ledge(a, b, z, z + 0.041, -0.247, -0.118, dark);
  f.ledge(a, b, t - 0.054, t, -0.242, -0.118, dark);
  for (let j = 0; j < n; j++) {
    const l = a + span * j,
      m = l + span * 0.5;
    f.ledge(l - 0.029, l + 0.029, z, t, -0.216, -0.111, dark);
    if (units && j % units === Math.min(1, units - 1)) {
      vent(f, m, t - 0.013);
      f.ledge(l, l + span, t - 0.967, t - 0.904, -0.231, -0.12, metal);
      f.ledge(l, l + span, z + 0.414, z + 0.457, -0.236, -0.178, dark);
      f.ledge(l + 0.041, l + span - 0.041, t - 0.487, t - 0.413, -0.222, -0.145, zinc);
    } else if (rng.sample() < 0.497) {
      const low = z + (t - z) * rng.sample(0.075, 0.838);
      f.panel(l + 0.022, l + span - 0.021, low, t, -0.455, rng.sample() > 0.521 ? opal : light);
      f.ledge(l + 0.012, l + span - 0.014, low, low + 0.04, -0.476, -0.425, metal);
    }
    if (j % 4 === 2) f.ledge(l - 0.526, l + 0.479, t - 0.16, t - 0.111, -1.981, -1.764, lamp);
    if (j % 5 === 1) {
      f.ledge(l - 0.448, l + 0.75, z + 0.12, z + 0.17, -2.131, -1.361, ash);
      f.ledge(l - 0.077, l + 0.47, z + 0.26, z + 0.61, -1.758, -1.697, dark);
      f.ledge(l + 0.121, l + 0.249, z + 0.167, z + 0.262, -1.746, -1.689, metal);
    }
  }
}
function clock(f, h) {
  const x = 4.485,
    z = 15.49;
  const p = (a, r, d) => f.at(x + r * Math.cos(a), z + r * Math.sin(a), d);
  for (let j = 0; j < 12; j++) {
    const a = (j * Math.PI) / 6;
    rod(p(a, 0.8, 0.053), p(a, 1.129, 0.053), 0.043, dark, 6);
    rod(p(a, 0.798, 0.091), p(a, 1.131, 0.091), 0.029, brass, 6);
  }
  for (const [a, r, d] of [
    [3.829, 0.992, 0.141],
    [0.542, 0.733, 0.2],
  ]) {
    rod(p(a, -0.158, d - 0.02), p(a, r, d - 0.02), 0.064, dark, 7, 0.033);
    rod(p(a, -0.124, d + 0.015), p(a, r, d + 0.016), 0.049, aluminium, 8, 0.014);
  }
  rod(p(0, 0, 0.019), p(0, 0, 0.234), 0.088, metal, 12);
  rod(p(0, 0, 0.231), p(0, 0, 0.257), 0.054, brass, 10);
  f.ledge(-0.065, f.width + 0.063, h - 0.737, h - 0.649, -0.031, 0.119, shell);
}
function tower(f, z, h) {
  const w = f.width,
    west = f.n.x < -0.98;
  if (west || (f.n.y < -0.987 && w > 2.32 && z < 0)) {
    const a = west ? 0 : w - 1.356,
      b = west ? 1.409 : w;
    wall(f, 0, a, z, h);
    wall(f, b, w, z, h);
    wall(f, a, b, z, 2.102);
    wall(f, a, b, 15.71, h);
    const jamb = west ? b : a;
    f.ledge(jamb - 0.063, jamb + 0.059, 2.003, 15.733, -0.166, 0.137, shell);
    f.ledge(a - 0.146, b + 0.145, 15.602, 15.777, -0.306, 0.26, copper);
    f.ledge(a, b, 2.031, 2.16, -0.368, 0.138, ledge);
    // Seamless glass corner. Both faces see the same flight and returns.
    f.panel(a, b, 2.143, 15.643, 0.017, glazing(-7));
    for (const x of [a, b]) f.ledge(x - 0.051, x + 0.05, 2.091, 15.652, -0.184, 0.092, metal);
    for (let j = 0; j < 10; j++) {
      const t = 2.207 + j * 1.491;
      f.ledge(a, b, t, t + (j % 3 === 0 ? 0.079 : 0.046), -0.109, 0.071, metal);
    }
    f.panel(a, b, 2.069, 15.709, -2.713, ledge);
    f.ledge(a, b, 15.591, 15.641, -2.717, 0.033, ash);
    if (west) {
      clock(f, h);
      for (let j = 0; j < 3; j++) {
        const t = 2.16 + j * 4.47;
        for (let i = 0; i < 13; i++) {
          const d = -0.193 - i * 0.189;
          f.ledge(a, b, t + i * 0.17 - 0.2, t + i * 0.17, d - 0.2, d, ash);
        }
        rod(f.at(a + 0.209, t + 0.84, -0.174), f.at(a + 0.209, t + 2.879, -2.481), 0.046, bronze, 6);
        f.ledge(a, b, t + 2.171, t + 2.322, -2.563, -1.926, shell);
        f.ledge(a, b, t + 4.183, t + 4.3, -2.696, -0.207, lamp);
      }
    }
  } else wall(f, 0, w, z, h);
  f.ledge(-0.029, w + 0.027, h - 0.311, h - 0.126, -0.036, 0.128, ledge);
  f.ledge(-0.078, w + 0.078, h - 0.128, h + 0.057, -0.26, 0.271, dark);
  f.ledge(-0.123, w + 0.124, h + 0.054, h + 0.104, -0.323, 0.319, copper);
}
const bands = [
  [3.926, 5.156, 7.236],
  [8.28, 9.468, 11.546],
  [12.587, 13.822, 15.921],
];
function principal(f, z, h) {
  const w = f.width;
  doors(f, 3.46);
  wall(f, 0, 1.363, z, 3.926);
  wall(f, 5.557, 6.683, z, 3.926);
  const pitch = (w - 6.683) / 6;
  for (let j = 0; j < 6; j++) {
    const a = 6.683 + j * pitch,
      b = a + pitch;
    wall(f, a, a + 0.725, z, 3.926);
    wall(f, b - 0.727, b, z, 3.926);
    wall(f, a + 0.725, b - 0.727, z, 1.056);
    wall(f, a + 0.725, b - 0.727, 3.164, 3.926);
    window(f, a + 0.725, b - 0.727, 1.056, 3.164, 3);
    f.ledge(a + 0.014, a + 0.142, 0.04, 3.858, -0.063, 0.068, shell);
  }
  f.ledge(5.552, w, 3.791, 3.943, -0.245, 0.147, ledge);
  for (let j = 0; j < 3; j++) {
    const [base, lo, hi] = bands[j];
    wall(f, 0, w, base, lo);
    wall(f, 0, w, hi, j === 2 ? h : bands[j + 1][0]);
    wall(f, 0, 2.029, lo, hi);
    wall(f, 4.933, 6.843, lo, hi);
    window(f, 2.029, 4.933, lo, hi, 3, 3);
    window(f, 6.843, w, lo, hi, 25, j === 1 ? 5 : 4);
  }
}
function north(f, z, h) {
  const w = f.width;
  wall(f, 0, w, z, 3.926);
  f.ledge(w * 0.61, w * 0.61 + 1.69, 0.082, 2.788, -0.043, 0.092, metal);
  for (const x of [w * 0.61 + 0.041, w * 0.61 + 0.854]) f.ledge(x, x + 0.79, 0.149, 2.741, 0.082, 0.104, ledge);
  for (let j = 0; j < 3; j++) {
    const [base, lo, hi] = bands[j];
    wall(f, 0, w, base, lo);
    wall(f, 0, w, hi, j === 2 ? h : bands[j + 1][0]);
    wall(f, 0, 1.528, lo, hi);
    wall(f, 12.889, 14.661, lo, hi);
    wall(f, 17.544, w, lo, hi);
    window(f, 1.528, 12.889, lo, hi, 11, 4);
    window(f, 14.661, 17.544, lo, hi, 3);
  }
}
function side(f, z, h) {
  const w = f.width;
  if (f.n.x < -0.97 && w > 12 && z < 0) {
    wall(f, 0, w, z, 13.779);
    wall(f, 0, w, 15.849, h);
    wall(f, 0, 1.563, 13.779, 15.849);
    window(f, 1.563, w, 13.779, 15.849, 13);
  } else if (f.n.y < -0.96 && w > 15) {
    wall(f, 0, w, z, 1.085);
    wall(f, 0, w, 2.811, 13.779);
    wall(f, 0, w, 15.849, h);
    wall(f, 0, 2.076, 13.779, 15.849);
    window(f, 2.076, w, 13.779, 15.849, 16);
    // The low windows are on the lane, below the lecture-room wall.
    let edge = 0;
    for (let j = 0; j < 3; j++) {
      const u = 3.91 + j * 5.625;
      wall(f, edge, u - 1.64, 1.085, 2.811);
      window(f, u - 1.64, u + 1.64, 1.085, 2.811, 3);
      edge = u + 1.64;
    }
    wall(f, edge, w, 1.085, 2.811);
  } else if (w < 2.687 || h - z < 4.502) wall(f, 0, w, z, h);
  else {
    const n = Math.max(1, Math.round(w / 6.64)),
      count = h > 14 ? 4 : 3;
    for (let i = 0; i < n; i++) {
      const a = (w * i) / n,
        b = (w * (i + 1)) / n,
        edge = (b - a) * 0.162;
      wall(f, a, a + edge, z, h);
      wall(f, b - edge, b, z, h);
      for (let j = 0; j < count; j++) {
        const l = z + ((h - z) * j) / count,
          t = z + ((h - z) * (j + 1)) / count;
        wall(f, a + edge, b - edge, l, l + 1.141);
        wall(f, a + edge, b - edge, t - 1.017, t);
        window(
          f,
          a + edge,
          b - edge,
          l + 1.141,
          t - 1.017,
          Math.max(2, Math.round((b - a) * 0.66)),
          i % 3 === 1 ? 4 : 0,
        );
      }
    }
  }
}
export function mechanical(f, z, h, pts, id) {
  if (id === 138661) return thermo(f, z, h);
  if (id === 138669) return tower(f, z, h);
  const w = f.width;
  if (id === 138667 && f.n.x < -0.99 && w > 29) principal(f, z, h);
  else if (id === 138667 && f.n.y > 0.986 && w > 18) north(f, z, h);
  else if (id === 138663) {
    wall(f, 0, w, z, h);
    f.ledge(0, w, h - 0.163, h + 0.222, -0.153, 0.114, copper);
    return;
  } else side(f, z, h);
  flat(f, h, ledge, 0.166);
  f.ledge(-0.067, w + 0.067, h + 0.143, h + 0.223, -0.374, 0.163, copper);
}
export function mechanicalRoof() {
  court();
  works();
}
