// ClassFind RW110 and RW143. The silver entrance to the lecture wing
// has three push plates below a common transom. Lab fittings, blinds
// and roof services beyond the glass are a scale interpretation.
import {
  B,
  M,
  v,
  rod,
  quad,
  wall,
  edges,
  rect,
  bronze,
  shade,
  zinc,
  black,
  stone,
  lamp,
  sign,
  curtain,
  foyer,
} from './cast.js';
import { coolingBanks, theatrePlant, labWell } from './wright-roof.js';
import { wrightStair } from '../../../../simulation/campus/robarts.js';
import { rainHead, coolers, hatch, pipeRun, laps, serviceRun, fan } from './roofscape.js';
import { faceBrick } from '../../../../engine/materials/masonry.js';

const frame = new M(0xb8bdbd, 0.58);
const push = new M(0x423939, 0.47);
const white = new M(0xe3e2da, 0.32);
const pewter = new M(0x696c6b, 0.46);
const verdigris = new M(0x5a837c, 0.48);
const tile = new M(0x515354, 0.0212);
const letter = new M(0xf9f6ec, 0.151);
const hood = new M(0xb7beb5, 0.312);
const veneer = new M(0x846247, 0.0218);
const blackboard = new M(0x39494b, 0.129);
const face = new M(0x937560, faceBrick);
const slate = new M(0x444a56, 0.0219);

export function westEntry(f) {
  const w = f.width,
    a = 0.09,
    b = w - a,
    c = w / 2;
  const z = 1.602,
    h = 5.36;
  // Preserve the optical plane and the full depth to the far wall.
  curtain(f, a, b, z, h, 3, -0.15, 3.41, { split: 2.418 / (h - z), frame, light: false, tint: 0x504846 });
  foyer(f, a, b, z, h, -0.15, 3.41);
  for (const x of [a, w - a]) f.ledge(x - 0.09, x + 0.09, 1.59, h, -0.251, 0.076, frame);
  for (let j = 0; j < 3; j++) {
    const l = a + ((b - a) * j) / 3,
      r = l + (b - a) / 3;
    f.ledge(l + 0.056, r - 0.056, z + 0.729, z + 1.096, -0.161, -0.027, push);
    f.ledge(l + 0.056, r - 0.056, z + 0.726, z + 0.744, -0.051, -0.017, bronze);
    f.ledge(l + 0.053, r - 0.053, z + 0.056, z + 0.149, -0.162, -0.003, frame);
    f.ledge(l + 0.036, l + 0.226, z + 2.277, z + 2.337, -0.112, 0.031, pewter);
    for (const t of [z + 0.317, z + 1.793, z + 2.117]) {
      f.ledge(l - 0.015, l + 0.067, t, t + 0.074, -0.061, 0.049, zinc);
      rod(f.at(l + 0.01, t, 0.049), f.at(l + 0.01, t + 0.09, 0.049), 0.017, frame, 6);
    }
    const u = r - 0.163;
    for (const t of [z + 0.817, z + 1.036]) {
      rod(f.at(u, t, -0.027), f.at(u, t, 0.092), 0.018, frame, 8);
      rod(f.at(u, t, -0.042), f.at(u, t, -0.016), 0.037, frame, 8);
    }
    rod(f.at(u, z + 0.803, 0.09), f.at(u, z + 1.048, 0.09), 0.02, frame, 7);
  }
  f.ledge(a, b, z + 2.37, z + 2.479, -0.271, 0.014, frame);
  f.ledge(c - 0.897, c + 0.897, 4.201, 4.782, -0.187, -0.061, slate);
  sign(f, 'RAMSAY WRIGHT', c, 4.562, 1.108, 0.121, -0.04, letter);
  sign(f, 'ZOOLOGICAL LABORATORIES', c, 4.316, 1.567, 0.104, -0.04, letter);
  f.ledge(c - 0.149, c + 0.149, 5.496, 5.739, 0.159, 0.291, shade);
  f.ledge(c - 0.123, c + 0.123, 5.52, 5.697, 0.256, 0.318, lamp);
  for (let i = 0; i < 4; i++)
    f.ledge(c - 0.118, c + 0.118, 5.542 + 0.044 * i, 5.552 + 0.044 * i, 0.319, 0.331, bronze);
  for (const d of [-0.727, -1.964, -3.037]) {
    for (const x of [c - 0.716, c + 0.716])
      f.ledge(x - 0.411, x + 0.411, h - 0.279, h - 0.221, d - 0.127, d + 0.163, lamp);
  }
  f.ledge(a + 0.052, b - 0.052, z - 0.034, z + 0.012, -0.34, 0.327, zinc);
}
export function stairRails() {
  const { x, y, steps, half, run } = wrightStair;
  for (const [a, b, h] of steps) {
    for (const j of [-1, 1]) {
      const p = y + j * 0.519;
      B(x + a - 0.006, p - 0.005, h - 0.102, x + b, p + 0.005, h + 0.005, pewter);
    }
  }
  for (const s of [-1, 1]) {
    const t = y + s * (half - 0.225);
    const start = v(x, t, steps[0][2] + 0.959),
      end = v(x + steps.length * run, t, steps.at(-1)[2] + 0.959);
    const stripe = (offset, m, w) => {
      const a = start.add(v(0, 0, offset)),
        b = end.add(v(0, 0, offset));
      rod(a, b, w, m, 4);
      rod(b, v(405.395, t, b.z), w, m, 4);
    };
    stripe(-0.067, black, 0.106);
    stripe(0.021, frame, 0.039);
    stripe(-0.166, frame, 0.026);
    for (const [a, b, h] of steps) {
      const u = x + (a + b) / 2;
      rod(v(u, t, h), v(u, t, h + 0.936), 0.018, frame, 6);
      rod(v(u, t, h - 0.009), v(u, t, h + 0.047), 0.041, pewter, 7);
    }
    for (let k = 1; k <= 6; k++) {
      const u = 404.064 + k * 0.181;
      rod(v(u, t, 1.599), v(u, t, end.z - 0.136), 0.019, frame, 5);
    }
  }
}

// Lapped course of smaller glazed units under the anodised sill.
export function spandrels(f, a, b, z, h, d) {
  const n = Math.ceil((b - a) / 0.573);
  for (let k = 0; k < n; k++) {
    const x = a + (k * (b - a)) / n,
      w = x + (b - a) / n;
    f.panel(x + 0.007, w - 0.007, z + 0.037, h - 0.054, d + 0.009, k % 5 === 2 ? new M(0x56595b, 0.0212) : tile);
    f.panel(w - 0.007, w, z + 0.03, h - 0.038, d + 0.011, pewter);
  }
  f.ledge(a, b, z + 0.013, z + 0.059, d - 0.019, d + 0.034, bronze);
  f.ledge(a, b, h - 0.069, h - 0.008, d - 0.061, d + 0.049, zinc);
  f.ledge(a, b, h - 0.014, h + 0.022, d - 0.12, d + 0.062, frame);
}

export function workroom(f, a, b, z, h, plane, depth, k) {
  const w = b - a,
    rear = plane - depth;
  const x = (a + b) / 2;
  const lo = z + 0.278;
  // Cabinet doors, narrow drawer pulls, benches and a two-rail shelf.
  const r = w < 3.4 ? 0.91 : 1.327;
  const center = x + (k % 2 ? 1 : -1) * Math.max(0.029, w * 0.111);
  f.ledge(center - r, center + r, lo - 0.209, lo + 0.059, rear + 0.235, rear + 0.966, hood);
  f.ledge(center - r - 0.053, center + r + 0.053, lo + 0.049, lo + 0.117, rear + 0.174, rear + 1.043, blackboard);
  for (let i = 0; i < 3; i++) {
    const p = center - r + ((i + 0.5) * r * 2) / 3;
    f.ledge(
      p - r / 3 + 0.011,
      p + r / 3 - 0.011,
      lo - 0.19,
      lo + 0.031,
      rear + 0.957,
      rear + 0.981,
      i === 2 ? veneer : hood,
    );
    f.ledge(p - 0.106, p + 0.106, lo - 0.066, lo - 0.044, rear + 0.979, rear + 1.021, zinc);
  }
  for (const u of [center - r + 0.067, center + r - 0.067])
    f.ledge(u - 0.027, u + 0.027, lo + 0.103, h - 0.487, rear + 0.257, rear + 0.332, frame);
  for (let j = 0; j < 2; j++) {
    const t = lo + 0.457 + j * 0.426;
    f.ledge(center - r, center + r, t, t + 0.031, rear + 0.178, rear + 0.552, frame);
    const pos = center - r + 0.1 + ((k + j) % 4) * 0.219;
    f.ledge(pos, pos + 0.378, t + 0.034, t + 0.226, rear + 0.219, rear + 0.499, k % 2 ? slate : veneer);
    f.ledge(pos + 0.038, pos + 0.26, t + 0.091, t + 0.152, rear + 0.478, rear + 0.505, white);
  }
  if (k % 3 === 0) f.ledge(a + 0.156, x + 0.151, h - 0.893, h - 0.022, plane - 0.248, plane - 0.217, hood);
  f.ledge(a + 0.115, b - 0.117, h - 0.097, h - 0.035, plane - 0.358, plane - 0.17, pewter);
}

export function sash(f, l, r, z, h, i, k) {
  const frameSide = (x, t) => f.ledge(x - 0.034, x + 0.034, z + 0.035, h - 0.015, -0.242, t, frame);
  frameSide(l + 0.07, -0.102);
  frameSide(r - 0.07, -0.102);
  for (const t of [z + 0.084, z + 0.628, h - 0.058])
    f.ledge(l + 0.067, r - 0.067, t - 0.031, t + 0.032, -0.224, -0.112, frame);
  f.ledge(l - 0.083, r + 0.083, z - 0.093, z - 0.052, -0.274, 0.079, shade);
  f.ledge(l - 0.073, r + 0.073, z - 0.057, z + 0.004, -0.192, 0.106, frame);
  f.ledge(l - 0.069, r + 0.069, h - 0.027, h + 0.036, -0.241, 0.017, bronze);
  const c = (l + r) / 2;
  if ((i + k * 3) % 7 === 1) {
    // Slightly open bottom-hung ventilator, set behind the outer lights.
    const a = l + 0.105,
      b = r - 0.105;
    const f0 = (x, t) => f.at(x, z + 0.141 + 0.45 * t, -0.268 - 0.184 * t);
    for (const x of [a, b]) rod(f0(x, 0), f0(x, 1), 0.021, frame, 4);
    rod(f0(a, 1), f0(b, 1), 0.027, frame, 4);
  }
  f.ledge(c - 0.072, c + 0.072, z + 0.611, z + 0.642, -0.086, -0.066, zinc);
  if ((i * 7 + k * 5) % 4 === 2) {
    const down = 0.525 + 0.683 * Math.sin(i * 11 + k * 3) ** 2;
    f.ledge(l + 0.029, r - 0.029, h - down, h - 0.084, -0.533, -0.502, hood);
    for (let t = h - 0.171; t > h - down; t -= 0.086) f.panel(l + 0.029, r - 0.029, t, t + 0.013, -0.493, pewter);
    f.ledge(l + 0.026, r - 0.026, h - down - 0.023, h - down + 0.016, -0.553, -0.451, zinc);
  }
}

export function controlJoint(f, w, z, h) {
  const count = Math.max(1, Math.round(w / 3.026));
  for (let j = 0; j < count; j++) {
    const a = (j * w) / count,
      b = a + w / count;
    for (const y of [z + 0.046, h - 0.236]) {
      const n = Math.max(1, Math.round((b - a) / 0.117));
      for (let k = 0; k < n; k++) {
        const l = a + (k * (b - a)) / n;
        f.ledge(l + 0.004, l + (b - a) / n - 0.004, y, y + 0.186, -0.011, 0.023 + (k % 3) * 0.001, face);
      }
    }
    if (j) {
      f.panel(a - 0.014, a + 0.014, z, h, 0.009, shade);
      f.ledge(a - 0.052, a - 0.014, z, h, -0.011, 0.018, face);
    }
    f.ledge(a + 0.014, b - 0.014, z - 0.152, z - 0.013, 0.131, 0.24, stone);
    for (let i = 0; i < 4; i++) {
      const x = a + (0.168 + 0.226 * i) * (b - a);
      f.panel(x - 0.019, x + 0.019, z + 0.013, z + 0.073, 0.032, black);
    }
  }
}

// The screen blades are pitched so their edges read against the dark
// intake even at a grazing angle. Alternate frames collect at piers.
export function intake(f, a, b, z, h, d, n) {
  const pitch = (h - z) / n;
  f.ledge(a, b, z, h, d - 0.113, d, black);
  for (let j = 0; j < n; j++) {
    const t = z + pitch * j;
    quad(
      f.at(b - 0.028, t + 0.012, d + 0.131),
      f.at(a + 0.028, t + 0.012, d + 0.131),
      f.at(a + 0.028, t + pitch - 0.025, d + 0.026),
      f.at(b - 0.028, t + pitch - 0.025, d + 0.026),
      zinc,
    );
    f.ledge(a + 0.026, b - 0.026, t + 0.004, t + 0.025, d + 0.102, d + 0.134, pewter);
  }
  const count = Math.ceil((b - a) / 1.76);
  for (let i = 0; i <= count; i++) {
    const x = a + ((b - a) * i) / count;
    f.ledge(x - 0.037, x + 0.037, z - 0.051, h + 0.05, d - 0.053, d + 0.168, frame);
  }
  f.ledge(a - 0.071, b + 0.071, z - 0.082, z + 0.018, d - 0.084, d + 0.193, stone);
  f.ledge(a - 0.056, b + 0.056, h - 0.022, h + 0.052, d - 0.084, d + 0.171, zinc);
}

export function trimRoof(p, h, rise = 0.22, paint = zinc) {
  edges(p, (f) => {
    const w = f.width;
    f.ledge(-0.021, w + 0.021, h - 0.057, h + rise - 0.045, -0.389, -0.181, pewter);
    f.ledge(-0.063, w + 0.063, h + rise - 0.056, h + rise + 0.018, -0.428, 0.179, paint);
    quad(
      f.at(0, h + 0.014, -0.587),
      f.at(w, h + 0.014, -0.587),
      f.at(w, h + 0.142, -0.374),
      f.at(0, h + 0.142, -0.374),
      tile,
    );
    for (let i = 1.943; i < w - 0.161; i += 2.011)
      f.ledge(i, i + 0.019, h + rise - 0.063, h + rise + 0.031, -0.426, 0.183, shade);
  });
  laps(p, h, 1, 0, 1.233, h === 25.55 ? [labWell] : []);
}

export function labRoofs(p, east, head, plant) {
  trimRoof(p, 25.55);
  trimRoof(head, 23.73);
  trimRoof(plant, 35.24, 0.204);
  trimRoof(east, 22.43, 0.191, frame);
  const spine = rect(374.293, 138.109, 429.118, 152.086);
  trimRoof(spine, 25.923, 0.164);
  const north = wall([374.471, 151.817], [428.913, 151.817]);
  const end = wall([428.913, 151.817], [428.913, 138.37]);
  for (let j = 0; j < 7; j++) {
    const x = 1.073 + j * 7.631;
    intake(north, x, x + 5.838, 23.352, 25.187, 0.066, 11);
  }
  for (const x of [0.915, 8.172]) intake(end, x, x + 4.116, 23.268, 25.161, 0.187, 11);
  for (const x of [339.172, 347.531]) for (const y of [136.107, 156.174]) rainHead(x, y, 25.55, 1.391);
  for (const x of [375.56, 390.92, 405.43, 419.85, 435.06]) rainHead(x, 136.04, 22.43, 1.023);
  for (const x of [381.43, 397.47]) rainHead(x, 148.968, 25.923, 1.384);
  for (const x of [356.421, 367.186]) rainHead(x, 141.219, 35.24, 1.691);
  coolers([337.013, 144.323], [347.048, 144.323], 25.55, 5);
  coolers([355.741, 149.762], [366.063, 149.762], 22.43, 5);
  pipeRun([347.283, 144.327], [351.226, 144.327], 25.55);
  pipeRun([355.468, 149.726], [355.468, 146.495], 22.43);
  hatch(349.061, 148.032, 25.55);
  hatch(356.569, 144.129, 35.24);
  coolingBanks();
  serviceRun([349.132, 147.095], [337.431, 147.095], 25.55);
  serviceRun([406.638, 146.481], [378.026, 146.481], 25.923);
  // Pair the eight existing exhaust barrels. Small collars, anchors
  // and a raised plenum tie the pairs into the screened spine.
  for (let j = 0; j < 4; j++) {
    const x = 421.52 - 11.652 * j;
    B(x - 0.721, 141.744, 25.919, x + 0.721, 144.349, 26.087, pewter);
    B(x - 0.66, 141.783, 26.081, x + 0.66, 144.306, 26.136, frame);
    for (const y of [142.46, 143.64]) {
      for (let k = 0; k < 4; k++) {
        const a = (k * Math.PI) / 2 + Math.PI / 4;
        const p = (r, z) => v(x + r * Math.cos(a), y + r * Math.sin(a), z);
        rod(p(0.657, 26.137), p(0.657, 26.216), 0.041, black, 6);
        rod(p(0.657, 26.21), p(0.358, 26.69), 0.021, zinc, 5);
      }
    }
    for (const s of [-1, 1]) {
      rod(v(x + s * 0.364, 142.381, 27.119), v(x + s * 0.364, 143.738, 27.119), 0.028, zinc, 5);
    }
  }
  pipeRun([379.066, 140.437], [407.196, 140.437], 25.923);
  for (let j = 0; j < 4; j++) {
    const x = 421.52 - 11.652 * j;
    pipeRun([x, 140.437], [x, 141.869], 25.923);
  }
  const rooftop = wall([358.07, 137.26], [366.31, 137.26]);
  rooftop.ledge(0, rooftop.width, 35.23, 35.616, -0.871, 0.871, pewter);
  for (let k = 0; k < 4; k++) fan(rooftop, 1.032 + 2.06 * k, 0, 35.613, 0.661);
}
export function lectureRoof(ring) {
  trimRoof(ring, 6.09, 0.19, verdigris);
  theatrePlant();
  for (const [x, y] of [
    [410.46, 185.26],
    [410.46, 170.57],
    [430.218, 177.973],
  ])
    rainHead(x, y, 6.09, 1.36);
  // A low relief gutter follows the facets of the fan-shaped theatre.
  // Keep the principal roof free of tall equipment.
  edges(ring, (f, i) => {
    if (i < 6 || i > 14) return;
    const w = f.width;
    f.ledge(-0.056, w + 0.056, 5.711, 5.861, -0.028, 0.113, verdigris);
    f.ledge(-0.071, w + 0.071, 5.693, 5.735, -0.013, 0.132, bronze);
    if (i !== 8 && i !== 12) return;
    rod(f.at(0.354, 0.381, 0.126), f.at(0.354, 5.763, 0.126), 0.064, verdigris, 7);
    for (const z of [0.417, 1.691, 3.412, 5.477]) {
      f.ledge(0.276, 0.442, z, z + 0.081, 0.016, 0.206, pewter);
    }
  });
  hatch(415.811, 158.659, 6.09);
}

export function timingRoof(p) {
  trimRoof(p, 17.32, 0.265);
  hatch(341.273, 125.994, 17.32);
  coolers([356.721, 123.521], [365.713, 123.521], 17.32, 5);
  pipeRun([356.584, 123.488], [350.195, 123.488], 17.32);
  for (const x of [339.717, 353.321, 371.28]) rainHead(x, 116.737, 17.32, 1.027);
}
