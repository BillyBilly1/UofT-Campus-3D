// New Innis wing along bpNichol Lane, link and Green. Brick and plant-room
// profile follow the construction photography. The screens and landscape
// extrapolate the published design to the completed condition.
import { block } from '../../../../engine/geometry/context.js';
import { hedge } from '../circle-west-masonry.js';
import {
  B,
  V,
  M,
  group,
  turn,
  line,
  quad,
  panel,
  opening,
  wall,
  inscription,
  ivory,
  lead,
  coal,
  silver,
  concrete,
  red,
  glass,
  emitter,
  lightbulb,
  oak,
} from './sussex-detail.js';
import {
  aluminum,
  clerestory,
  skyGlass,
  pine,
  dark,
  floor,
  ceiling,
  cobalt,
  curtain,
  entry,
  study,
  foyer,
  seat,
  table,
  overhead,
  mech,
} from './sussex-innis-detail.js';

const claret = red(0x99483b),
  buff = red(0xa25143),
  wine = red(0x7c3e37);
const black = new M(0x26282c, 0.359),
  white = new M(0xe7e6e0, 0.363),
  copper = new M(0xb8654c, 0.243);
const tile = new M(0x9f998e, 0.0224),
  turf = new M(0x738043, 0.0217);

// Deep horizontal terracotta fins turn down at the ends. Narrow vertical
// brackets subdivide the elevation into the more widely spaced modules.
function shade(a, b, z, h, y, paint = copper, back = wine, pitch = 0.178) {
  const n = Math.ceil((h - z) / pitch),
    dy = 0.095;
  if (back) panel(a, b, y + 0.056, z, h, back);
  for (let i = 0; i < n; i++) {
    const u = z + (i * (h - z)) / n,
      top = u + ((h - z) / n) * 0.81;
    const p = new V(a, y - dy, u),
      q = new V(b, y - dy, u);
    const r = new V(b, y - 0.052, top),
      s = new V(a, y - 0.052, top);
    quad(p, q, r, s, paint);
    quad(s, r, new V(b, y + 0.079, top), new V(a, y + 0.079, top), paint);
    quad(q, p, new V(a, y + 0.038, u), new V(b, y + 0.038, u), black);
  }
  for (const x of [a, b]) B(x - 0.023, y - 0.097, z, x + 0.024, y + 0.048, h, black);
}

function slats(a, b, y, d, z, n) {
  B(a, y, z, b, d, z + 0.137, ceiling);
  for (let j = 0; j < n; j++) {
    const x = a + ((b - a) * (j + 0.5)) / n;
    B(x - 0.041, y, z - 0.115, x + 0.041, d, z, pine);
  }
}

function readingRoom(a, b, y, d, z, h, j, first) {
  const w = b - a;
  const glow = new M(j % 2 ? 0xd0b48b : 0x9f886f, -1.27);
  B(a, y, z - 0.096, b, d, z, floor);
  B(a, d - 0.109, z, b, d, h, glow);
  for (const x of first ? [a, b] : [b]) B(x - 0.033, y, z, x + 0.036, d, h, dark);
  slats(a, b, y, d, h, Math.ceil(w / 0.205));
  overhead(a + w * 0.461, y + 1.349, h - 0.274, w * 0.49);
  B(a + 0.083, y + 0.223, z + 0.674, b - 0.064, y + 0.783, z + 0.773, pine);
  for (let x = a + 0.682; x < b - 0.349; x += 1.384) {
    seat(x, y + 1.031, z, 1, j % 2 ? cobalt : ivory);
    B(x - 0.206, y + 0.362, z + 0.773, x + 0.195, y + 0.728, z + 0.794, ivory);
  }
  if (j % 2) {
    B(a + 0.246, d - 0.301, z, b - 0.218, d - 0.116, z + 2.376, ivory);
    for (let k = 0; k < 4; k++) {
      const v = z + 0.376 + 0.446 * k;
      panel(a + 0.318, b - 0.286, d - 0.313, v, v + 0.354, lead);
      for (let i = 0; i < 18; i++) {
        const x = a + 0.362 + ((w - 0.721) * i) / 18;
        panel(
          x,
          x + (w - 0.741) / 19,
          d - 0.316,
          v,
          v + 0.239 + ((i * 7 + k) % 3) * 0.029,
          [copper, pine, cobalt, ivory, oak][(k * 9 + i) % 5],
        );
      }
    }
  } else {
    table((a + b) / 2, d - 0.996, z, 1.911, ivory);
    seat((a + b) / 2 - 0.378, d - 0.414, z, 1);
    seat((a + b) / 2 + 0.41, d - 0.414, z, 1);
  }
}

// Ground-level public lobby. The oak slats and freestanding blue lounge
// chairs remain visible through the long reading-room window.
function greenLobby(a, b, y, open) {
  const w = b - a,
    n = Math.round(w / 1.388);
  const dx = a + w * 0.5;
  if (open) {
    curtain(a, dx - 1.084, y, 0.203, 3.346, Math.floor(n * 0.5), black, skyGlass, [2.504], 0.065);
    entry(dx, y, 0.2, 3.345, 2.165, black);
    curtain(dx + 1.081, b, y, 0.202, 3.347, Math.floor(n * 0.5), black, skyGlass, [2.504], 0.065);
  } else curtain(a, b, y, 0.202, 3.347, n, black, skyGlass, [2.468], 0.062);
  foyer(a, b, y + 0.074, y + 4.182, 0.198, 3.288, 7, ceiling);
  slats(a, b, y + 0.087, y + 2.038, 3.254, n * 5);
  for (let x = a + 1.853; x < b - 1.163; x += 3.733) {
    if (open && Math.abs(x - dx) < 1.721) continue;
    table(x, y + 1.558, 0.196, 1.437, ivory);
    seat(x - 0.221, y + 2.239, 0.198, 1);
    seat(x + 0.24, y + 0.916, 0.196, -1, ivory);
    line(x + 1.37, y + 0.413, 0.183, x + 1.37, y + 0.413, 3.321, 0.087, black, 9);
  }
  for (let i = 0; i < n; i += 3) {
    const u = a + ((i + 0.46) * w) / n;
    line(u, y + 0.414, 3.074, u, y + 0.414, 3.134, 0.085, lightbulb, 7);
  }
}

function screens(w, j) {
  const high = j ? 15.791 : 11.832;
  const n = j ? 5 : 8;
  const width = w / n;
  const y = j ? 0.018 : -0.003;
  greenLobby(0.084, w - 0.113, y + 0.433, true);
  for (const [a, b] of [
    [3.266, 5.194],
    [6.661, 8.446],
    [10.467, j ? 14.265 : high],
  ])
    shade(0, w, a, b, y);
  for (const [i, z] of [5.19, 8.433].entries()) {
    const top = i === 0 ? 6.704 : 10.493;
    curtain(0, w, y + 0.218, z - 0.018, top, n * 2, black, clerestory, [], 0.047);
    for (let k = 0; k < n; k += 2) {
      const a = k * width,
        b = Math.min(w, a + width * 2);
      readingRoom(a, b, y + 0.36, y + 3.983, z - 0.88, top + 0.359, i + k / 2 + j, k === 0);
    }
  }
  if (j) {
    curtain(0, w, y + 0.244, 14.212, 14.969, n * 2, black, clerestory);
    panel(0, w, y + 0.839, 14.142, 15.141, lead);
    shade(0, w, 14.951, high, y);
  }
  for (let i = 0; i <= n; i++) {
    const x = i * width;
    B(x - 0.044, y - 0.127, 3.221, x + 0.047, y + 0.319, high, black);
    B(x - 0.024, y - 0.141, 3.331, x + 0.024, y - 0.127, high - 0.081, copper);
  }
  for (const x of [0.081, w - 0.126]) B(x - 0.026, y, 0.088, x + 0.059, y + 0.579, 3.31, black);
  B(-0.041, y - 0.094, high, w + 0.035, y + 0.506, high + 0.118, black);
  B(0.007, y - 0.079, 3.159, w, y + 0.553, 3.267, dark);
}

function westStreet() {
  // North to south, along the public lane. Four full-height openings and
  // a thin corner slit cut through a continuous field of red brick.
  const cuts = [opening(0.954, 0.514, 3.487, 12.269, 1, { void: true })];
  for (const x of [6.019, 11.047, 16.035, 21.069]) cuts.push(opening(x, 2.013, 4.173, 11.422, 1, { void: true }));
  wall(0, 30.264, 0, 3.36, 12.401, claret, cuts);
  for (const [i, f] of cuts.entries()) {
    const a = f.x - f.r,
      b = f.x + f.r;
    B(a, 0.003, f.low - 0.034, a + 0.053, 0.355, f.z + 0.054, black);
    B(b - 0.041, 0.003, f.low - 0.035, b, 0.354, f.z + 0.053, black);
    B(a - 0.024, -0.024, f.low - 0.083, b + 0.024, 0.348, f.low + 0.033, lead);
    B(a, 0.011, f.z, b, 0.359, f.z + 0.113, dark);
    curtain(a, b, 0.269, f.low, f.z, 1, black, clerestory, [6.828, 8.412], 0.05);
    if (i) {
      study(a, b, 0.364, 3.743, 7.423, 2.767, 81 + i);
      study(a, b, 0.364, 7.723, 11.684, 2.796, 124 + i);
      shade(a + 0.026, b - 0.024, 6.922, 8.37, 0.186, black, dark, 0.221);
      shade(a + 0.031, b - 0.029, 10.866, 11.406, 0.138, black, null, 0.193);
    } else panel(a, b, 0.81, f.low, f.z, dark);
  }
  B(-0.042, -0.039, 12.309, 30.218, 0.274, 12.483, dark);
  B(-0.011, 0.013, 0.016, 5.082, 0.324, 3.413, wine);
  B(23.78, 0.002, 0.056, 30.219, 0.309, 3.407, wine);
  B(4.969, 0.002, 0.061, 5.113, 1.344, 3.422, wine);
  B(23.724, 0.012, 0.052, 23.851, 1.412, 3.442, wine);
  B(5.008, -0.039, 3.251, 23.853, 1.462, 3.403, black);
  greenLobby(5.101, 23.735, 1.212, false);
  B(5.078, -0.287, 0.106, 23.858, 1.29, 0.196, tile);
  B(25.312, -0.009, 0.182, 27.379, 0.199, 2.71, dark);
  B(25.428, -0.042, 0.237, 27.275, -0.004, 2.606, lead);
  B(26.318, -0.063, 0.227, 26.364, -0.041, 2.703, black);
  line(26.171, -0.123, 1.084, 26.171, -0.123, 1.442, 0.021, silver);
  B(25.017, -0.733, 2.839, 27.693, 0.08, 2.96, black);
  for (const x of [3.616, 8.775, 13.826, 18.943, 24.09]) {
    B(x - 0.116, -0.073, 7.311, x + 0.117, 0.012, 7.387, black);
    B(x - 0.121, -0.089, 11.098, x + 0.117, 0.019, 11.168, black);
  }
}

function glassCorner() {
  // Enclosed bay straddling the north end of the louvre wall.
  const a = 402.183,
    b = 405.422,
    y = 441.651,
    d = 444.93;
  for (const [j, z] of [0.192, 3.654, 7.286].entries()) {
    const h = z + (j ? 3.504 : 3.361);
    B(a, y, z - 0.125, b, d, z, floor);
    B(a, y, h, b, d, h + 0.147, dark);
    B(a, y, z, a + 0.106, d, h, ceiling);
    turn(b, d, 2, () => {
      if (j) curtain(0, b - a, 0.077, z, h, 3, black, clerestory, [h - 0.613], 0.067);
      else {
        entry((b - a) / 2, 0.68, z, h, 2.083, black);
        for (const x of [0.07, b - a - 0.69]) curtain(x, x + 0.632, 0.681, z, h, 1, black, skyGlass);
      }
    });
    turn(b, y, 1, () => curtain(0, d - y, 0.069, z, h, 3, dark, skyGlass, [h - 0.615], 0.064));
    slats(a + 0.118, b - 0.082, y + 0.074, d - 0.062, h - 0.027, 15);
    if (j) {
      table(a + 1.519, d - 1.1, z, 1.871);
      seat(a + 1.067, d - 1.842, z, -1);
      seat(a + 2.114, d - 1.884, z, -1);
      curtain(a + 0.055, b - 0.072, y + 0.047, z, h, 3, dark, skyGlass, [h - 0.515]);
    } else {
      foyer(a + 0.113, b - 0.085, y - 0.691, y + 1.587, z, h - 0.122, 3);
      B(a, y, 3.176, b, d, 3.66, dark);
      turn(b, d, 2, () => inscription('INNIS', 0.951, -0.073, 3.244, 1.37, 0.29, ivory));
    }
    for (const x of [a + 0.049, b - 0.047])
      for (const v of [y + 0.058, d - 0.057]) B(x - 0.073, v - 0.064, z, x + 0.071, v + 0.061, h + 0.119, black);
  }
  B(a - 0.117, y - 0.107, 10.834, b + 0.084, d + 0.118, 10.974, black);
}

function newWing() {
  turn(392.574, 444.914, 3, westStreet);
  turn(405.677, 429.526, 1, () => screens(12.138, true));
  // The east wall of this wing continues behind the old glass atrium.
  turn(405.677, 414.566, 1, () => {
    B(0, -0.029, 0.113, 10.196, 0.079, 8.441, ceiling);
    B(0, -0.026, 8.44, 14.981, 0.123, 15.762, dark);
    shade(0, 14.978, 8.513, 11.271, -0.021, copper, claret);
    shade(0, 14.978, 11.531, 14.26, -0.022, copper, claret);
    panel(0, 14.992, -0.042, 11.273, 11.549, dark);
    curtain(0, 14.965, -0.038, 14.27, 14.962, 9, black, clerestory);
    shade(0, 14.97, 14.981, 15.768, -0.023);
  });
  B(392.585, 414.587, -0.092, 405.701, 414.759, 12.296, buff);
  B(392.593, 414.565, 12.158, 405.756, 414.851, 12.401, lead);
  B(392.576, 444.732, 0.017, 400.897, 444.927, 12.411, claret);
  B(392.547, 444.827, 3.277, 400.928, 444.959, 3.369, black);
  B(400.852, 441.591, 0.085, 402.211, 444.818, 12.366, black);
  turn(402.139, 444.967, 2, () => shade(0, 1.271, 3.596, 12.415, 0.006, black, dark, 0.249));
  glassCorner();
  B(402.17, 441.495, 10.721, 405.656, 441.641, 15.765, black);
  B(400.861, 441.497, 10.891, 402.199, 444.773, 12.389, black);
  B(392.577, 414.665, 12.242, 405.604, 441.581, 12.41, lead);
  B(392.617, 441.491, 12.257, 402.129, 444.921, 12.406, lead);
  // Equipment penthouse has a taller pale shell above dark grilles.
  B(393.057, 415.416, 12.33, 404.968, 444.415, 13.832, dark);
  turn(393.061, 444.412, 3, () => shade(0, 28.989, 12.403, 13.832, 0, lead, black, 0.168));
  turn(404.94, 444.419, 2, () => shade(0, 11.877, 12.397, 13.846, 0, lead, black, 0.157));
  mech(392.969, 404.932, 415.281, 444.519, 13.864, 16.629, white);
  B(404.898, 414.571, 12.274, 405.636, 441.613, 15.77, black);
  B(393.122, 415.456, 16.671, 404.797, 444.411, 16.739, aluminum);
  for (const y of [421.672, 428.1, 435.498]) {
    B(394.917, y, 16.726, 401.661, y + 2.167, 16.865, lead);
    B(395.061, y + 0.137, 16.867, 401.518, y + 2.006, 16.967, skyGlass);
    for (let i = 0; i < 5; i++)
      B(395.078 + i * 1.594, y + 0.09, 16.942, 395.148 + i * 1.594, y + 2.087, 16.997, aluminum);
  }
  B(390.177, 414.643, 0.065, 392.664, 445.011, 0.182, tile);
  for (const y of [420.571, 424.576, 428.579, 432.581, 436.581]) {
    line(391.263, y, 0.163, 391.263, y, 0.814, 0.065, lead, 8);
    line(391.263, y, 0.743, 391.263, y, 0.796, 0.067, white, 8);
    block(391.188, y - 0.066, 391.339, y + 0.069);
  }
}

function linkLantern() {
  const a = 424.148,
    b = 429.092,
    y = 424.636,
    d = 429.59;
  for (let j = 0; j < 3; j++) {
    const z = [0.192, 3.927, 7.746][j],
      h = z + 3.597;
    B(a, y, z - 0.149, b, d, z, floor);
    B(a, y, h, b, d, h + 0.161, lead);
    B(b - 0.131, y, z, b, d, h, ceiling);
    B(a, y, z, b, y + 0.13, h, new M(j === 1 ? 0x9a7d68 : 0xa99a8a, -1.286));
    turn(b, d, 2, () =>
      curtain(0, b - a, 0.034, z, h, 4, black, j === 0 ? skyGlass : clerestory, [h - 0.889], 0.075),
    );
    for (const x of [a + 0.089, b - 0.046]) {
      B(x - 0.072, d - 0.153, z, x + 0.074, d + 0.063, h, black);
      B(x - 0.059, d - 0.183, z, x + 0.058, d - 0.049, h, aluminum);
    }
    // Return flights behind the glazing, with their own handrails.
    const dir = j % 2 ? 1 : -1;
    for (let i = 0; i < 16; i++) {
      const x = dir < 0 ? b - 0.278 - i * 0.257 : a + 0.278 + i * 0.257;
      const u = z + 0.206 * i;
      B(x - 0.133, d - 1.988, u - 0.136, x + 0.133, d - 0.696, u, concrete);
      if (i % 3 === 0) line(x, d - 0.711, u, x, d - 0.711, u + 0.849, 0.019, lead);
    }
    line(
      dir < 0 ? b - 0.278 : a + 0.278,
      d - 0.712,
      z + 0.846,
      dir < 0 ? a + 0.81 : b - 0.81,
      d - 0.712,
      z + 3.908,
      0.032,
      lead,
    );
    overhead(a + 2.587, y + 1.238, h - 0.351, 1.711);
  }
  B(a - 0.028, y, 11.341, b + 0.03, d + 0.032, 11.917, black);
}

function terrace() {
  B(405.593, 424.476, 11.727, 429.1, 429.646, 11.917, dark);
  B(405.646, 424.526, 11.903, 429.051, 429.593, 11.978, tile);
  // The far side is a screened wall. A transparent balustrade protects
  // the side looking into the Green, with low furniture visible behind.
  turn(429.106, 429.621, 2, () => curtain(0, 23.493, 0.108, 11.977, 13.064, 16, lead, glass, [], 0.035));
  B(405.609, 424.491, 11.937, 428.998, 424.65, 14.238, dark);
  turn(429.012, 424.789, 2, () => shade(0, 22.332, 11.978, 14.196, -0.03, lead, black, 0.129));
  B(409.517, 424.898, 11.959, 424.982, 425.812, 12.499, lead);
  hedge(409.81, 424.482, 425.34, 4958, 0.582, 12.506);
  for (const [x, y] of [
    [412.13, 427.45],
    [416.82, 427.333],
    [423.14, 427.396],
  ]) {
    table(x, y, 11.978, 1.633);
    for (const s of [-1, 1]) for (const a of [-1, 1]) seat(x + a * 0.497, y + 0.782 * s, 11.977, s, white);
  }
  // Rooftop vestibule and canopy projecting from the taller wing.
  B(405.668, 424.543, 11.933, 408.803, 429.436, 12.038, lead);
  B(405.651, 424.612, 14.681, 408.997, 429.573, 14.859, dark);
  curtain(405.688, 408.821, 424.664, 12.01, 14.744, 3, black, skyGlass);
  turn(408.805, 429.459, 2, () => curtain(0, 3.125, 0.043, 12.017, 14.707, 3, black, skyGlass));
  turn(408.818, 424.674, 1, () => {
    curtain(0, 1.339, 0.05, 12.067, 14.681, 1, black, skyGlass);
    curtain(3.429, 4.799, 0.05, 12.068, 14.681, 1, black, skyGlass);
    entry(2.383, 0.051, 12.057, 14.677, 2.097, black);
    shade(-0.094, 4.971, 14.742, 15.631, 0.027, lead, black, 0.139);
  });
  overhead(407.122, 426.489, 14.439, 1.886);
}

function northLink() {
  turn(424.143, 429.526, 2, () => screens(18.461, false));
  B(405.689, 424.543, 0.113, 424.187, 424.89, 11.733, dark);
  B(405.702, 424.551, 3.721, 424.23, 429.399, 3.927, lead);
  B(405.698, 424.596, 7.48, 424.231, 429.414, 7.657, lead);
  linkLantern();
  terrace();
}

function bench(x, y, w) {
  for (let j = 0; j < 6; j++) {
    const at = y - 0.247 + j * 0.087;
    B(x - 0.5 * w, at, 0.627, x + 0.5 * w, at + 0.068, 0.68, oak);
  }
  for (const side of [-1, 1]) {
    const at = x + side * (w * 0.5 - 0.32);
    B(at - 0.045, y - 0.219, 0.19, at + 0.05, y + 0.223, 0.625, black);
  }
  block(x - w * 0.5, y - 0.246, x + w * 0.5, y + 0.233);
}

function bistro(x, y) {
  line(x, y, 0.178, x, y, 0.271, 0.291, coal, 9);
  line(x, y, 0.206, x, y, 0.899, 0.034, black, 7);
  line(x, y, 0.881, x, y, 0.93, 0.441, black, 16);
  for (const s of [-1, 1]) {
    const v = y + s * 0.739;
    for (const r of [-1, 1]) {
      const u = x + r * 0.179;
      line(u, v - 0.22, 0.172, u, v + 0.146, 0.606, 0.014, coal, 5);
      line(u, v + 0.212, 0.172, u, v - 0.149, 0.61, 0.013, coal, 5);
      line(u, v + s * 0.145, 0.611, u, v + s * 0.282, 0.943, 0.013, coal, 5);
    }
    for (let j = 0; j < 4; j++) {
      B(x - 0.197, v - 0.208 + 0.103 * j, 0.608, x + 0.197, v - 0.134 + 0.103 * j, 0.637, black);
      B(
        x - 0.178,
        v + s * (0.193 + 0.02 * j),
        0.736 + j * 0.061,
        x + 0.174,
        v + s * (0.207 + 0.02 * j),
        0.761 + j * 0.061,
        black,
      );
    }
  }
  block(x - 0.436, y - 0.942, x + 0.438, y + 0.952);
}

function green() {
  // Retain the through path along the north edge and the narrower strip
  // in front of the link. These also cover superseded paving on the site.
  B(390.131, 447.088, 0.071, 446.797, 449.309, 0.187, tile);
  B(392.497, 444.847, 0.071, 405.813, 447.114, 0.182, concrete);
  B(405.323, 429.213, 0.072, 408.432, 447.132, 0.185, tile);
  B(408.418, 429.211, 0.072, 429.119, 432.369, 0.187, tile);
  B(426.889, 432.321, 0.072, 429.124, 447.138, 0.183, tile);
  B(408.438, 432.375, 0.079, 426.911, 447.107, 0.184, turf);
  B(429.123, 444.918, 0.084, 445.107, 447.096, 0.181, concrete);
  for (let j = 0; j < 13; j++) {
    const x = 390.908 + j * 4.312;
    B(x, 447.081, 0.188, x + 0.018, 449.329, 0.19, lead);
  }
  B(392.985, 445.206, 0.133, 401.92, 446.93, 0.433, lead);
  B(393.129, 445.359, 0.41, 401.771, 446.778, 0.471, wine);
  hedge(393.303, 401.412, 445.861, 11723, 0.774, 0.464);
  hedge(393.47, 401.586, 446.463, 11903, 0.446, 0.461);
  block(392.981, 445.195, 401.923, 446.937);
  // Addresses face the approach from St George outside the tower.
  B(425.174, 445.93, 0.142, 434.427, 446.392, 0.793, black);
  for (let i = 0; i < 5; i++) B(425.298, 445.967 + i * 0.079, 0.79, 429.172, 446.041 + i * 0.079, 0.844, oak);
  turn(434.396, 446.412, 2, () => inscription('INNIS COLLEGE', 0.373, -0.017, 0.424, 3.258, 0.241, aluminum));
  block(425.155, 445.915, 434.449, 446.396);
  for (const [x, y] of [
    [402.445, 445.887],
    [405.686, 445.922],
    [427.176, 443.774],
    [426.696, 431.879],
  ]) {
    line(x, y, 0.191, x, y, 0.912, 0.068, black, 8);
    line(x, y, 0.909, x, y, 0.977, 0.072, lightbulb, 8);
    line(x, y, 0.974, x, y, 1.018, 0.075, black, 8);
    block(x - 0.06, y - 0.06, x + 0.06, y + 0.06);
    emitter(new V(x, y, 1.033), 2.933, 2.821, 0xffdcad);
  }
  bench(412.071, 431.754, 2.774);
  bench(421.376, 431.753, 2.817);
  bench(423.982, 446.269, 2.081);
  bistro(412.137, 434.21);
  bistro(418.048, 438.179);
  bistro(423.512, 441.85);
}

export function sussexInnisGreen() {
  group('Innis College / bpNichol Lane west wing, north link and Green');
  newWing();
  northLink();
  green();
}
