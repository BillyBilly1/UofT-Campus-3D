// The west view reads as four visibly occupied levels of furniture even
// when the campus is empty. Desk runs stop at the stair and double-height
// forum. Their exact count and the arrangement at the rear are inferred.
import { B, M, v, rod, quad, zinc, bronze, shade, glazing } from './cast.js';
import { readingStair, readingSteps, section } from './common-frame.js';

const ash = new M(0xd6a978, 0.0218);
const veneer = new M(0xdca767, 1.319);
const amber = new M(0xc99360, 0.0218);
const quartz = new M(0xdbd9cd, 1.083);
const pale = new M(0xd5c4a8, 0.0218);
const white = new M(0xf1e2c8, 1.181);
const cream = new M(0xf8cf8e, 1.519);
const strip = new M(0xffe9c1, 2.043);
const wire = new M(0x675f55, 0.388);
const back = new M(0xb08961, 1.216);
const fabric = [0x607681, 0xb65c51, 0x576872, 0xc58a50, 0x58665e].map((c) => new M(c, 0.181));

function chair(x, y, z, dir, mat) {
  const l = x - 0.217,
    r = x + 0.217,
    front = y - 0.221 * dir,
    rear = y + 0.211 * dir;
  B(l, front, z + 0.426, r, rear, z + 0.481, mat);
  const p = (x, dy, h) => v(x, rear + dy * dir, z + h);
  for (const s of [1, -1]) {
    const t = x + s * 0.181;
    B(t - 0.026, front, z, t + 0.026, front + dir * 0.052, z + 0.442, amber);
    section(p(t, 0.024, 0), p(t, -0.018, 0.627), 0.042, 0.046, ash);
  }
  // Bent ply with an open slot below the back, splayed towards the top.
  for (let i = 0; i < 3; i++) {
    const q = (j, h) => p(x + (j - 1.5) * 0.142, (j === 0 || j === 3 ? -0.056 : 0.013) + (h - 0.551) * 0.148, h);
    quad(q(i, 0.544), q(i + 1, 0.544), q(i + 1, 0.879), q(i, 0.879), mat);
    quad(
      q(i + 1, 0.879),
      q(i, 0.879),
      q(i, 0.879).add(v(0, 0.023 * dir, 0)),
      q(i + 1, 0.879).add(v(0, 0.023 * dir, 0)),
      pale,
    );
  }
}

function desk(x, y, z, n, kind) {
  const r = x + n * 0.843;
  B(x, y - 0.616, z + 0.696, r, y + 0.616, z + 0.761, ash);
  B(x + 0.037, y - 0.571, z + 0.756, r - 0.037, y + 0.571, z + 0.768, quartz);
  B(x, y - 0.049, z + 0.724, r, y + 0.049, z + 0.806, wire);
  for (const a of [x, x + n * 0.843 - 0.076]) {
    B(a, y - 0.579, z, a + 0.076, y + 0.579, z + 0.726, amber);
    if (kind) B(a - 0.008, y - 0.617, z + 0.744, a + 0.081, y + 0.617, z + 1.157, veneer);
  }
  if (kind) B(x, y - 0.031, z + 0.794, r, y + 0.031, z + 1.153, ash);
  for (let j = 0; j < n; j++) {
    const t = x + 0.42 + 0.844 * j;
    B(t - 0.103, y - 0.077, z + 0.771, t + 0.105, y + 0.079, z + 0.81, shade);
    for (const s of [-1, 1]) {
      const a = t + 0.077 * Math.sin(y * 7.11 + j * 1.171 + s * 1.18);
      chair(a, y + s * (0.906 + 0.114 * Math.cos(z + j + y)), z, s, kind ? ash : pale);
    }
  }
}

function nook(x, y, z, style) {
  for (let i = 0; i < 2; i++) {
    const a = x + 0.094 * i;
    const b = y + 1.428 * i;
    const m = fabric[(style + i * 2) % 5];
    B(a - 0.276, b - 0.296, z, a + 0.286, b + 0.337, z + 0.186, wire);
    B(a - 0.379, b - 0.427, z + 0.153, a + 0.379, b + 0.428, z + 0.417, m);
    B(a - 0.422, b - 0.411, z + 0.343, a - 0.284, b + 0.418, z + 0.888, m);
    for (const d of [-0.391, 0.391]) B(a - 0.332, b + d - 0.063, z + 0.248, a + 0.318, b + d + 0.061, z + 0.603, m);
  }
  const q = v(x + 0.892, y + 0.716, z);
  rod(q, q.add(v(0, 0, 0.556)), 0.086, wire, 7);
  rod(q.add(v(0, 0, 0.525)), q.add(v(0, 0, 0.597)), 0.411, ash, 12);
}

// Wood-lined bays have a clerestory, recessed wall wash, door pocket,
// a return into the next bay, and a real room behind the inner glazing.
function alcove(y, z, h, style) {
  const t = y + 5.724,
    a = 341.534;
  B(346.568, y, z, 347.649, t + 0.164, h - 0.317, back);
  B(346.472, y + 0.317, z + 0.463, 346.581, t - 0.211, h - 1.294, style % 2 ? cream : quartz);
  for (const b of [y, t]) {
    B(a, b - 0.059, z, 346.728, b + 0.093, h - 0.336, veneer);
    B(a + 0.077, b - 0.071, z + 0.096, 346.643, b + 0.104, z + 0.182, wire);
  }
  if (style === 0) {
    B(341.331, y + 0.053, z, 342.497, t - 1.049, h - 0.347, veneer);
    for (let k = 0; k < 25; k++) {
      const b = y + 0.121 + k * 0.184;
      B(341.312, b, z + 0.172, 341.36, b + 0.022, h - 0.451, amber);
    }
    B(341.264, y, z + 0.091, 341.342, t - 1.061, z + 0.187, wire);
    B(341.222, y + 0.087, h - 0.451, 341.331, t - 1.146, h - 0.398, strip);
    nook(339.612, y + 1.913, z, 3);
  } else {
    B(a, y + 0.031, h - 1.163, 346.668, t, h - 0.338, white);
    B(a - 0.014, y + 0.183, h - 1.174, a + 0.304, t - 0.173, h - 1.107, strip);
    if (style === 1) {
      for (let j = 0; j < 4; j++) {
        const b = y + j * 1.421;
        B(a - 0.036, b, z, a + 0.056, b + 0.061, h - 1.128, wire);
        quad(v(a, b + 1.427, z), v(a, b, z), v(a, b, h - 1.163), v(a, b + 1.427, h - 1.163), glazing());
      }
      B(a - 0.065, y, z + 0.983, a + 0.043, t, z + 1.024, wire);
    }
    if (style === 3) nook(343.642, y + 1.821, z, style + 1);
    else desk(342.742, y + 2.728, z, 3, 0);
  }
}

function lights(a, b, y, h) {
  B(a, y - 0.074, h - 0.819, b, y + 0.076, h - 0.713, edgeTone);
  B(a + 0.043, y - 0.067, h - 0.839, b - 0.043, y + 0.067, h - 0.818, strip);
  for (const t of [0.11, 0.89]) {
    const c = a + t * (b - a);
    B(c - 0.009, y - 0.011, h - 0.719, c + 0.009, y + 0.011, h - 0.331, zinc);
  }
}
const edgeTone = new M(0xe2d3bf, 1.228);

export function readingRoom(z, h, k) {
  const last = k === 3;
  if (!last) readingStair(z, h);
  if (k === 2) readingSteps(z, h);
  for (let j = 0; j < 10; j++) {
    const y = 265.04 + 5.872 * j;
    const forum = (j === 7 || j === 8) && k >= 2;
    const columnX = j === 0 || j === 1 ? 339.344 : 337.407;
    const end = j === 9;
    B(columnX - 0.238, y - 0.237, z, columnX + 0.238, y + 0.238, h - 0.352, white);
    if (!forum) B(344.161, y - 0.236, z, 344.646, y + 0.229, h - 0.306, white);
    const a = j < 2 ? 339.076 : 333.2;
    const r = forum && k === 2 ? 337.633 : 346.729;
    B(a, y - 0.134, h - 0.598, r, y + 0.152, h - 0.34, white);
    if (end) continue;
    if (!forum) alcove(y, z, h, (j + 2 * k + 2) % 4);
    else {
      B(346.568, y, z, 347.649, y + 5.875, h - 0.315, veneer);
      for (let i = 0; i < 17; i++) {
        const t = y + i * 0.344;
        B(346.517, t, z + 0.057, 346.6, t + 0.021, h - 0.392, amber);
      }
    }
    if (j > 0) {
      if ((j + k * 2) % 4 === 0) nook(333.722, y + 2.199, z, j);
      else desk(333.371, y + 2.733, z, 3, (j + k) % 3);
      if (j < 8 && j % 3 === 0) {
        B(332.493, y - 0.119, z, 336.014, y + 0.17, h - 0.346, veneer);
        B(332.47, y - 0.114, z + 0.087, 332.533, y + 0.161, z + 0.164, bronze);
        B(332.475, y - 0.131, h - 0.579, 336.016, y - 0.083, h - 0.457, strip);
      }
    }
    for (const s of [1.361, 4.327]) {
      if (j > 0) lights(332.859, 336.64, y + s, h);
      if (!forum || last) lights(339.413, 345.873, y + s, h);
      const end = forum && k === 2 ? 337.259 : 346.127,
        start = j ? 332.841 : 339.212;
      B(start, y + s + 0.15, h - 0.391, end, y + s + 0.179, h - 0.334, wire);
    }
    if (j > 0)
      for (const x of [333.921, 334.064, 334.207]) {
        B(x, y, h - 0.372, x + 0.047, y + 5.872, h - 0.334, shade);
      }
  }
  // The study bays at both ends look into the landscape, with generous
  // clear floor in the vestibule connecting the three flights of stairs.
  B(345.406, 259.794, z, 345.788, 265.028, h - 0.333, white);
  B(345.428, 318.021, z, 345.784, 323.765, h - 0.332, veneer);
  for (const x of [340.231, 342.228, 344.157]) {
    B(x - 0.047, 260.914, h - 0.421, x + 0.046, 264.926, h - 0.342, strip);
    B(x - 0.056, 318.343, h - 0.431, x + 0.053, 323.499, h - 0.339, strip);
  }
  nook(341.159, 262.031, z, k);
  desk(338.707, 321.468, z, 4, 0);
  for (const y of [262.603, 323.966]) {
    B(334.22, y - 0.128, z, 334.592, y + 0.129, h - 0.33, white);
    B(334.165, y - 0.183, z + 0.064, 334.637, y + 0.183, z + 0.137, wire);
  }
}
