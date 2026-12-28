// RW110: black rectangular grips with a silver edge, milled pickets
// and a bolted plate at each tread. The lower, secondary rail used
// elsewhere in the complex would cross the open panels on this stair.
import { block } from '../../../../engine/geometry/context.js';
import {
  labThreshold,
  labStair,
  labRamp,
  lectureThreshold,
  lectureStair,
  wrightStair,
} from '../../../../simulation/campus/robarts.js';
import { B, M, quad, rod, stone, pebbles, bronze, black, v, wall, sign, zinc } from './cast.js';
import { flight } from './connections.js';

const post = new M(0xd9dad7, 0.371),
  satin = new M(0xb6b8b7, 0.462);
const cap = new M(0x282629, 0.242),
  shadow = new M(0x52504c, 0.231);
const buff = new M(0xbcbab4, 0.0213),
  cement = new M(0xb1ada4, 0.0213);
const navy = new M(0x152b48, 0.215),
  paper = new M(0xf0eee4, 0.153);
const lampglass = new M(0xffefcc, 1.51);
const pair = [-1, 1];

function rakingRail(pt, t, a, b, start, end, z, h, r, m) {
  const corners = (u, k) => [pt(u, t - r, k + z), pt(u, t + r, k + z), pt(u, t + r, k + h), pt(u, t - r, k + h)];
  const p = corners(a, start),
    q = corners(b, end);
  quad(p[3], p[2], p[1], p[0], m);
  quad(...q, m);
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    quad(p[i], p[j], q[j], q[i], m);
  }
}
function stoneFlight(stair, door, lab = false) {
  const { x, y, c, s, steps, half, top, len } = stair;
  const pt = (u, t, z) => v(x + c * u - s * t, y + s * u + c * t, z);
  const box = (a, t, h, b, d, H, m) => {
    const p = pt(a, t, h),
      q = pt(b, d, H);
    B(p.x, p.y, h, q.x, q.y, H, m);
  };
  const end = c ? Math.abs(x - door) : Math.abs(y - door);
  const stop = (a, t, b, d) => {
    const p = pt(a, t, 0),
      q = pt(b, d, 0);
    block(Math.min(p.x, q.x), Math.min(p.y, q.y), Math.max(p.x, q.x), Math.max(p.y, q.y));
  };
  flight(stair, false, false, false);
  box(len, -half, 0.04, end + 0.074, half, top - 0.144, pebbles);
  box(len, -half, top - 0.144, end + 0.073, half, top, buff);
  stop(end - 0.06, -half, end + 0.14, half);
  for (const [i, [a, b, h]] of steps.entries()) {
    for (const j of lab ? [-2, -1, 0, 1, 2] : [-1, 1]) {
      const t = j * (lab ? 0.96 : 0.523);
      box(a - 0.013, t - 0.006, h - 0.089, b, t + 0.006, h + 0.011, shadow);
    }
    box(a + 0.033, -half + 0.031, h + 0.006, a + 0.053, half - 0.031, h + 0.009, i % 3 === 0 ? pebbles : cement);
    box(a + 0.069, -half + 0.029, h - 0.127, a + 0.079, half - 0.029, h + 0.004, shadow);
    if (!lab && i % 2 === 0) box(a - 0.008, -half + 0.032, h - 0.107, a + 0.005, half - 0.032, h - 0.086, pebbles);
  }
  for (let i = 0; i <= 3; i++) {
    const u = len + (i * (end - len)) / 4;
    box(u, -half + 0.09, top, u + 0.013, half - 0.09, top + 0.004, shadow);
  }
  for (const dir of pair) {
    const t = dir * (half - (lab ? 0.197 : 0.17));
    // The two sides of the landing meet the grips at the same height.
    const base = 0.166 + stair.rise * 0.62,
      mid = top + 0.053;
    const tip = lab ? (dir > 0 ? len + 0.23 : end - 0.123) : end - 0.142;
    const start = lab ? -0.354 : 0;
    stop(start, t - 0.063, tip, t + 0.063);
    if (!lab) {
      for (const [z, h, w, m] of [
        [0.793, 0.974, 0.062, cap],
        [0.974, 1.006, 0.067, post],
        [0.778, 0.796, 0.064, satin],
      ]) {
        rakingRail(pt, t, 0, len, base, mid, z, h, w, m);
        box(len, t - w, mid + z, tip, t + w, mid + h, m);
      }
      box(-0.023, t - 0.064, base + 0.779, 0.007, t + 0.064, base + 1.006, satin);
      const bar = (u, h, H) => {
        box(u - 0.016, t - 0.014, h, u + 0.016, t + 0.014, H - 0.137, post);
        box(u - 0.039, t - 0.044, h - 0.002, u + 0.039, t + 0.044, h + 0.023, satin);
        for (const k of pair)
          rod(pt(u, t + k * 0.033, h + 0.023), pt(u, t + k * 0.033, h + 0.033), 0.007, shadow, 5);
      };
      for (const [a, b, h] of steps) {
        const u = a * 0.66 + b * 0.34;
        bar(u, h, base + ((mid - base) * u) / len + 0.966);
      }
      const n = Math.ceil((tip - len) / 0.19);
      for (let j = 0; j < n; j++) bar(len + ((tip - len) * (j + 0.5)) / n, top, mid + 0.972);
    } else {
      for (const z of [0.562, 0.949]) {
        rod(pt(start, t, base + z), pt(0, t, base + z), 0.035, post, 8);
        rod(pt(0, t, base + z), pt(len, t, mid + z), 0.035, post, 8);
        rod(pt(len, t, mid + z), pt(tip, t, mid + z), 0.035, post, 8);
      }
      rod(pt(start, t, base + 0.562), pt(start, t, base + 0.949), 0.035, post, 8);
      rod(pt(tip, t, mid + 0.562), pt(tip, t, mid + 0.949), 0.035, post, 8);
      for (const [i, [a, , h]] of steps.entries())
        if (i % 2 === 0) {
          rod(
            pt(a + 0.071, t, h),
            pt(a + 0.071, t, base + 0.96 + ((mid - base) * (a + 0.071)) / len),
            0.029,
            post,
            8,
          );
          rod(pt(a + 0.071, t, h), pt(a + 0.071, t, h + 0.05), 0.072, satin, 8);
        }
      for (let u = len + 0.131; u < tip; u += 0.864) rod(pt(u, t, top), pt(u, t, mid + 0.939), 0.024, post, 7);
    }
  }
}

export const westSteps = () => stoneFlight(wrightStair, 405.41);

function slabPath(x, y, r, t, n, m) {
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++) {
      const a = x + (i * (r - x)) / n,
        b = y + (j * (t - y)) / m;
      B(
        a + 0.006,
        b + 0.006,
        0.028,
        a + (r - x) / n - 0.006,
        b + (t - y) / m - 0.006,
        0.166,
        (i + 3 * j) % 7 === 1 ? cement : buff,
      );
    }
}
function globe(x, y, scale = 1) {
  const at = (z) => v(x, y, 0.166 + scale * z);
  const part = (a, b, r, R = r, m = black) => rod(at(a), at(b), scale * r, m, 10, scale * R);
  part(-0.11, 0.054, 0.243);
  part(0.053, 0.154, 0.191, 0.139);
  part(0.146, 0.786, 0.139, 0.115);
  part(0.771, 3.914, 0.086, 0.065);
  part(3.9, 4.146, 0.086, 0.192);
  part(4.14, 4.573, 0.156, 0.309, lampglass);
  part(4.55, 4.6, 0.356, 0.365);
  part(4.6, 4.669, 0.363, 0.139);
  part(4.67, 4.722, 0.096, 0.037);
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    const p = (r, z) => at(z).add(v(Math.cos(a) * r * scale, Math.sin(a) * r * scale, 0));
    rod(p(0.164, 4.105), p(0.319, 4.567), 0.019 * scale, bronze, 5);
  }
  block(x - 0.13, y - 0.13, x + 0.13, y + 0.13);
}
function direction(f, street) {
  for (const x of [0, f.width]) {
    rod(f.at(x, 0.079, 0), f.at(x, 2.077, 0), 0.039, shadow, 8);
    rod(f.at(x, 0.117, 0), f.at(x, 0.21, 0), 0.087, zinc, 8);
  }
  f.ledge(0.041, f.width - 0.041, 0.628, 2.035, -0.041, 0.04, paper);
  const c = f.width / 2;
  f.ledge(0.043, f.width - 0.043, 1.811, 1.85, 0.041, 0.058, navy);
  f.ledge(0.043, f.width - 0.043, 0.831, 0.879, 0.041, 0.058, navy);
  sign(f, 'UNIVERSITY OF TORONTO', c, 1.913, f.width * 0.78, 0.056, 0.055, navy);
  sign(f, 'RAMSAY WRIGHT', c, 1.471, f.width * 0.684, 0.074, 0.055, navy);
  sign(f, 'LABORATORIES', c, 1.332, f.width * 0.573, 0.072, 0.055, navy);
  sign(f, street, c, 0.694, f.width * 0.73, 0.063, 0.055, navy);
  f.ledge(c - 0.013, c + 0.013, 1.001, 1.157, 0.042, 0.067, navy);
  for (const s of pair) rod(f.at(c, 1.155, 0.057), f.at(c + s * 0.068, 1.09, 0.057), 0.012, navy, 6);
  const p = f.o,
    q = f.at(f.width, 0, 0);
  block(p.x - 0.048, q.y - 0.05, q.x + 0.048, p.y + 0.05);
}

export function eastSteps() {
  stoneFlight(lectureStair, lectureThreshold);
  slabPath(423.457, 157.718, 445.971, 161.021, 16, 3);
  for (const s of pair) {
    const y = lectureStair.y + s * 1.69;
    B(419.011, y - 0.128, 0.116, 423.263, y + 0.128, 0.686, stone);
    B(419.009, y - 0.146, 0.654, 423.278, y + 0.146, 0.717, buff);
    block(418.992, y - 0.142, 423.291, y + 0.142);
    for (let j = 0; j < 5; j++) {
      const x = 419.05 + j * 0.844;
      B(x, y - 0.15, 0.133, x + 0.015, y + 0.15, 0.717, pebbles);
    }
  }
  // Recessed lower windows along the south wall of the walk.
  for (let x = 423.36; x < 441.142; x += 1.183) {
    B(x, 155.392, 0.103, x + 1.146, 157.538, 0.146, shadow);
    for (let j = 0; j < 12; j++) {
      B(x + j * 0.098, 155.377, 0.144, x + j * 0.098 + 0.022, 157.563, 0.174, satin);
    }
    B(x, 157.352, 0.147, x + 1.148, 157.558, 0.256, stone);
  }
  B(419.05, 157.48, 0.108, 441.635, 157.729, 0.246, cement);
  B(419.19, 161.039, 0.103, 423.413, 161.344, 0.728, stone);
  B(419.183, 161.018, 0.682, 423.431, 161.427, 0.772, buff);
  direction(wall([424.444, 162.838], [424.444, 161.662]), 'ST GEORGE STREET');
  globe(438.839, 161.639, 0.933);
}

// The Harbord path is straight on from the lawn. The ramp arrives
// from the east, so the right-hand rail stops short of the landing.
export function northSteps() {
  const { x, y, half, top } = labStair;
  const { start, end, north, south } = labRamp;
  stoneFlight(labStair, labThreshold, true);
  slabPath(352.023, y, 366.384, 164.123, 10, 1);
  slabPath(357.977, 164.128, 361.047, 166.66, 3, 2);
  slabPath(376.282, south, 378.831, 164.118, 2, 4);
  slabPath(377.384, 161.998, 402.495, 164.132, 18, 2);
  const p = (u, k, z = 0) => v(end + u * (start - end), k, top + (0.166 - top) * u + z);
  const n = 11;
  for (let i = 0; i < n; i++) {
    const a = i / n,
      b = (i + 1) / n;
    quad(p(a, south), p(b, south), p(b, north), p(a, north), i % 3 === 0 ? buff : cement);
    quad(p(a, south, 0.006), p(a + 0.0009, south, 0.006), p(a + 0.0009, north, 0.006), p(a, north, 0.006), shadow);
  }
  for (const k of [north, south]) {
    const a = p(0, k),
      b = p(1, k),
      l = v(end, k, 0.034),
      r = v(start, k, 0.034);
    if (k === south) quad(l, r, b, a, stone);
    else quad(r, l, a, b, stone);
    for (const z of [0.122, 0.611, 1.018]) {
      rod(p(0, k, z), p(1, k, z), 0.032, post, 8);
      rod(p(1, k, z), v(start + 0.267, k, 0.166 + z), 0.032, post, 8);
    }
    block(end - 0.038, k - 0.041, start + 0.274, k + 0.041);
    for (let j = 0; j <= 11; j++) {
      rod(p(j / 11, k, -0.024), p(j / 11, k, 1.018), 0.03, post, 8);
      rod(p(j / 11, k, -0.019), p(j / 11, k, 0.056), 0.058, satin, 7);
    }
    rod(v(start + 0.267, k, 0.288), v(start + 0.267, k, 1.184), 0.031, post, 7);
  }
  B(x - half - 0.381, 155.186, 0.094, x - half, 160.416, top + 0.102, stone);
  B(x - half - 0.431, 155.121, top + 0.072, x - half + 0.027, 160.443, top + 0.196, buff);
  block(x - half - 0.38, 155.174, x - half, 160.442);
  block(end - 0.116, 156.715, end + 0.096, south);
  block(end - 0.096, north, end + 0.07, labStair.Y);
  for (let j = 0; j < 7; j++) {
    const x = 353.367 + j * 0.363;
    for (const d of [0.019, 0.588]) rod(v(x, 159.231 + d, 0.075), v(x, 159.231 + d, 1.032), 0.019, satin, 6);
    rod(v(x, 159.25, 1.031), v(x, 159.819, 1.031), 0.022, satin, 6);
  }
  block(353.322, 159.193, 355.618, 159.862);
  direction(wall([354.943, 167.511], [356.204, 167.511]), '25 HARBORD ST');
  globe(362.923, 161.016, 0.963);
}
