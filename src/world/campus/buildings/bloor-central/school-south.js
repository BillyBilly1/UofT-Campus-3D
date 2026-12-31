// UTS, four adjoining 2025 massing heights. Retain only the exposed sides.
// White masonry volume above the glazed teaching commons, white interior
// bridges and stair are interpreted from the school and engineering project descriptions.
// Rear access panels, service runs, stair pitch and plant are inferred.
import {
  B,
  M,
  v,
  rod,
  span,
  plate,
  door,
  panel,
  lights,
  glazing,
  iron,
  pewter,
  cream,
  ink,
  zinc,
  oak,
  lead,
  ash,
  stone,
  line,
  lit,
  brass,
  chalk,
} from '../../spadina-link/detail.js';
const white = new M(0xe7e4da, 0.0215),
  chalkStone = new M(0xdbd6c8, 0.0216),
  trim = new M(0xc3c1ba, 0.437),
  dark = new M(0x333940, 0.41),
  wood = new M(0xb38966, 0.0218),
  arch = new M(0xada295, 0.0214);
const theatre = [
  [255.49, 534.7],
  [280.84, 534.66],
  [280.88, 561.84],
  [275.07, 561.85],
  [275.07, 561.2],
  [268.46, 561.21],
  [268.46, 561.67],
  [255.53, 561.69],
];
const link = [
  [275.07, 561.85],
  [280.88, 561.84],
  [280.88, 560.6],
  [293.76, 560.57],
  [293.77, 564.57],
  [275.07, 564.6],
];
const west = [
  [255.53, 561.69],
  [268.46, 561.67],
  [268.47, 567.46],
  [260.58, 567.48],
  [260.6, 581.3],
  [275.1, 581.28],
  [275.11, 586],
  [255.57, 586.03],
];
const lantern = [
  [268.46, 561.21],
  [275.07, 561.2],
  [275.1, 581.28],
  [260.6, 581.3],
  [260.58, 567.48],
  [268.47, 567.46],
];
function roof(ring, h) {
  plate(ring, h, ash);
  ring.forEach((a, i) =>
    span(a, ring[(i + 1) % ring.length], (w) => {
      B(-0.017, -0.057, h - 0.138, w + 0.017, 0.219, h + 0.071, trim);
      B(-0.029, -0.071, h + 0.061, w + 0.03, 0.248, h + 0.103, pewter);
    }),
  );
}

function stair() {
  // The ground slab turns beyond the stair and terminates at the glazed link.
  B(255.53, 534.91, 0.073, 280.82, 561.78, 0.178, arch);
  B(255.53, 535.11, 6.685, 280.81, 561.77, 6.907, ash);
  B(255.52, 561.233, 0.07, 280.737, 561.612, 7.117, chalkStone);
  B(273.72, 551.832, 0.146, 275.28, 561.64, 6.712, wood);
  for (const y of [553.734, 554.976, 556.218, 557.46, 558.702, 559.944]) {
    B(275.26, y, 0.166, 275.312, y + 0.029, 6.628, iron);
    B(275.294, y + 0.151, 1.371, 275.357, y + 0.993, 2.65, cream);
    B(275.346, y + 0.191, 2.031, 275.38, y + 0.952, 2.591, wood);
  }
  B(279.31, 561.054, 0.117, 280.911, 561.71, 6.791, dark);
  B(279.312, 534.711, 0.118, 280.916, 535.247, 6.8, dark);
  // Tiered commons and the narrower stair beside it. The outward wall
  // remains open across the full corner so both glass faces see these.
  const maple = new M(0xbc885c, 0.0218);
  for (let j = 0; j < 9; j++) {
    const a = 263.671 + j * 0.826,
      z = 0.165 + 0.418 * (j + 1);
    B(a, 540.932, 0.122, a + 0.832, 550.232, z, chalkStone);
    B(a - 0.031, 540.953, z - 0.052, a + 0.839, 548.052, z + 0.017, maple);
    B(a - 0.032, 540.942, z - 0.406, a + 0.045, 548.054, z - 0.047, wood);
    for (const x of [a, a + 0.413])
      B(x, 548.112, z - (x === a ? 0.415 : 0.206), x + 0.411, 550.252, z - (x === a ? 0.207 : 0), arch);
  }
  B(270.98, 540.935, 3.637, 276.744, 554.691, 3.947, chalkStone);
  for (const y of [548.133, 550.254]) {
    rod(v(263.678, y, 1.193), v(271.073, y, 4.99), 0.036, iron, 7);
    for (let i = 0; i <= 6; i++) {
      const x = 263.697 + 1.228 * i,
        z = 0.158 + 0.632 * i;
      rod(v(x, y, z), v(x, y, z + 1.069), 0.021, iron, 6);
    }
  }
  B(268.405, 551.374, 0.112, 270.068, 561.664, 11.543, arch);
  B(255.471, 551.247, 0.131, 268.441, 551.491, 11.538, white);
  for (const z of [3.781, 7.811]) {
    B(255.594, 549.756, z, 268.461, 553.431, z + 0.288, chalkStone);
    B(255.595, 549.723, z + 1.337, 268.474, 549.827, z + 1.406, dark);
    for (let j = 0; j < 10; j++) {
      const x = 255.63 + 1.38 * j;
      B(x, 549.739, z + 0.268, x + 0.061, 549.804, z + 1.382, iron);
    }
    panel(255.613, 268.438, 549.789, z + 0.26, z + 1.356, glazing(-8));
  }
}
function commons(w, entry) {
  const n = entry ? 14 : 16,
    step = w / n,
    d = entry ? 1.487 : 0.314;
  B(0.004, 0.101, 0.06, w, 6.29, 0.186, stone);
  B(0, -0.013, 6.678, w + 0.008, 5.334, 6.893, lead);
  B(0, -0.038, 0.178, w, 0.127, 0.263, trim);
  for (let j = 0; j < n; j++) {
    const a = j * step,
      b = a + step;
    if (entry && (j === 10 || j === 11)) {
      door((a + b) / 2, d, 0.192, step - 0.109, 2.561, ink);
      panel(a, b, d, 2.751, 6.701, glazing(-7));
    } else panel(a, b, d, 0.193, 6.692, glazing(-7));
    for (const z of [2.776, 4.815]) B(a, d - 0.092, z, b, d + 0.118, z + 0.067, pewter);
    B(a - 0.041, d - 0.103, 0.172, a + 0.043, d + 0.097, 6.711, dark);
    if (j % 4 === 1) {
      B(a - 0.141, d + 1.32, 0.136, a + 0.176, d + 1.651, 6.692, arch);
      B(a - 0.731, d + 0.3, 6.608, a + 2.313, d + 0.448, 6.687, lit.white);
    }
  }
  B(w - 0.046, d - 0.116, 0.18, w + 0.049, d + 0.093, 6.784, iron);
  if (entry) {
    B(13.305, -1.281, 3.308, 24.353, d + 0.032, 3.696, dark);
    line('UNIVERSITY OF TORONTO SCHOOLS', 18.834, -1.298, 3.501, 10.683, 0.249, cream);
    for (const a of [13.772, 23.894]) {
      rod(v(a, -1.118, 3.661), v(a, d, 4.7), 0.028, zinc, 6);
      B(a - 0.204, -0.478, 3.274, a + 0.239, -0.29, 3.341, lit.white);
    }
    // Glazing is set back behind the surveyed cantilever line.
    B(17.36, -4.007, 0.071, 23.97, d, 0.197, arch);
    for (let j = 0; j < 4; j++) B(17.36, -3.982 + j * 1.33, 0.19, 23.97, -3.969 + j * 1.33, 0.2, lead);
  }
}
function fly(w, entry) {
  commons(w, entry);
  B(-0.055, -0.159, 6.826, w + 0.011, 0.24, 7.106, trim);
  B(0.006, 0.118, 7.043, w - 0.007, 0.302, 20.094, white);
  for (const z of [7.136, 10.103, 14.153, 18.186, 19.973]) {
    B(0.003, -0.038, z, w + 0.009, 0.138, z + 0.047, chalkStone);
  }
  const n = entry ? 6 : 5;
  for (let j = 0; j <= n; j++) {
    const u = (j * w) / n;
    B(u - 0.019, 0.086, 7.123, u + 0.018, 0.149, 20.04, stone);
    B(u - 0.082, -0.087, 6.724, u + 0.082, 0.169, 6.928, trim);
  }
  // Thin alternating headers form relief on pale theatre brickwork.
  for (let j = 0; j < 32; j++) {
    const z = 8.212 + j * 0.319;
    const begin = entry ? 3.481 : 2.852;
    const cut = entry ? 12 : 18;
    for (let k = 0; k < cut; k++) {
      const x = begin + 0.503 * k + (j % 2 ? 0.25 : 0);
      if (k + j < 9 || k - j > 9 || j - k > 22) continue;
      B(x, 0.052, z, x + 0.218, 0.133, z + 0.084, chalkStone);
    }
  }
}
function westCourt(w) {
  B(0, 0.02, 0.14, w, 0.333, 3.859, white);
  B(0.007, 0.048, 3.839, w, 0.362, 20.127, white);
  B(0, -0.125, 4.113, w, 0.081, 4.281, trim);
  for (const a of [1.216, 4.871, 9.337, 14.692, 20.726, 25.145]) {
    B(a, -0.047, 0.173, a + 0.041, 0.097, 20.211, arch);
  }
  for (const a of [2.105, 8.582, 19.291]) {
    B(a, -0.095, 0.171, a + 2.357, 0.131, 2.947, ink);
    for (const x of [a + 0.051, a + 1.212]) {
      B(x, -0.108, 0.23, x + 1.077, -0.042, 2.843, iron);
      B(x + 0.043, -0.133, 0.271, x + 1.043, -0.114, 0.483, zinc);
      B(x + 0.744, -0.218, 1.12, x + 0.978, -0.086, 1.152, pewter);
    }
    B(a - 0.132, -0.686, 2.954, a + 2.517, 0.104, 3.089, lead);
  }
  for (const a of [5.015, 13.06, 16.114]) {
    B(a, -0.096, 0.782, a + 2.394, 0.084, 2.883, dark);
    for (let j = 0; j < 15; j++)
      panel(a + 0.052, a + 2.351, -0.129, 0.845 + j * 0.133, 0.893 + j * 0.133, pewter);
  }
}
function linkGlazing(w) {
  for (const z of [0.171, 4.522, 8.911, 13.365]) {
    B(0.001, 0.027, z, w, 0.227, z + 0.662, trim);
    lights(0, w, z + 0.665, z + 4.363, 9, iron, 0.012, 3.381);
    // Inferred corridor lining and balustrade, behind the curtain wall.
    B(0.1, 2.901, z + 0.67, w - 0.113, 3.117, z + 2.631, arch);
    for (const u of [1.42, 5.93, 9.921]) {
      B(u - 0.87, 1.732, z + 4.215, u + 0.87, 1.891, z + 4.298, lit.white);
      B(u, 2.732, z + 0.671, u + 1.334, 3.137, z + 3.001, wood);
      panel(u + 0.088, u + 1.227, 2.724, z + 1.804, z + 2.693, ink);
      B(u + 0.132, 2.634, z + 1.633, u + 0.254, 2.737, z + 1.684, pewter);
    }
    B(0.19, 0.794, z + 1.677, w - 0.162, 0.883, z + 1.753, oak);
    for (let j = 0; j < 9; j++) {
      const x = (w * j) / 9;
      B(x + 0.193, 0.825, z + 0.669, x + 0.236, 0.868, z + 1.703, dark);
      B(x - 0.049, -0.133, z + 0.394, x + 0.046, 0.138, z + 4.363, dark);
      if (j === 2 || j === 6) B(x - 0.207, 1.114, z + 0.662, x + 0.28, 1.721, z + 4.357, white);
    }
  }
  B(-0.021, 0.017, 17.682, w, 0.291, 19.063, white);
}
// Existing hardscape stops short of both sets of doors. Tie the south
// drive to the glazed entrance and the west service walk. Extrapolated
// from the adjacent paver strips. Keep the grass in the middle of the court.
function thresholds() {
  const pale = new M(0xb1aca0, 0.0214),
    ashlar = new M(0x958d84, 0.0216),
    joint = new M(0x756f66, 0.027);
  function paving(a, b, y, t, z, m) {
    B(a, y, 0.085, b, t, z, m);
    for (let u = a + 0.733; u < b - 0.076; u += 1.298) B(u, y, z - 0.006, u + 0.013, t, z + 0.003, joint);
    for (let v = y + 0.421; v < t - 0.078; v += 1.343) B(a, v, z - 0.006, b, v + 0.011, z + 0.004, joint);
  }
  paving(280.73, 294.67, 545.19, 550.993, 0.166, pale);
  paving(280.822, 289.41, 550.892, 558.785, 0.181, pale);
  paving(289.385, 294.673, 550.91, 554.297, 0.172, ashlar);
  paving(280.823, 293.774, 558.757, 560.614, 0.163, ashlar);
  // Slot drain across the entrance apron and the end joint at the link.
  B(284.876, 552.171, 0.177, 285.102, 558.672, 0.194, lead);
  for (let y = 552.233; y < 558.64; y += 0.098) B(284.88, y, 0.189, 285.097, y + 0.029, 0.197, zinc);
  B(280.963, 559.985, 0.142, 293.72, 560.52, 0.192, trim);
  for (const x of [282.14, 284.493, 287.171, 290.331, 292.733])
    B(x, 559.974, 0.183, x + 0.019, 560.546, 0.194, iron);
  B(280.126, 553.957, 0.192, 280.863, 558.035, 0.216, dark);
  for (let i = 0; i < 14; i++) B(280.141 + 0.047 * i, 554.01, 0.208, 280.163 + 0.047 * i, 557.967, 0.22, trim);
  B(280.813, 550.927, 0.165, 280.984, 551.333, 1.367, iron);
  B(280.957, 551.036, 1.061, 281.011, 551.279, 1.269, pewter);
  rod(v(281.004, 551.157, 1.168), v(281.051, 551.157, 1.168), 0.057, dark, 10);
  // West service bays face the driveway. The joints and loading lips
  // follow the actual openings in westCourt rather than the roof centre.
  paving(251.405, 255.576, 538.655, 561.847, 0.162, ashlar);
  for (const y of [541.214, 551.936, 558.413]) {
    B(254.381, y - 1.286, 0.149, 255.554, y + 1.284, 0.218, arch);
    B(255.169, y - 1.133, 0.217, 255.462, y + 1.133, 0.237, zinc);
    for (let k = 0; k < 7; k++)
      B(255.196 + 0.037 * k, y - 1.125, 0.232, 255.218 + 0.037 * k, y + 1.122, 0.241, ink);
    B(254.926, y - 0.402, 2.887, 255.161, y + 0.419, 2.975, lit.white);
  }
}
export function schoolSouth() {
  thresholds();
  roof(theatre, 20.2);
  roof(link, 19.1);
  roof(west, 18.4);
  roof(lantern, 22.7);
  stair();
  span(theatre[0], theatre[1], (w) => fly(w, false));
  span(theatre[1], theatre[2], (w) => fly(w, true));
  span(theatre[7], theatre[0], westCourt);
  for (let j = 2; j <= 6; j++) span(theatre[j], theatre[j + 1], (w) => panel(0, w, 0.009, 18.3, 20.193, white));
  span(link[2], link[3], linkGlazing);
  span(link[3], link[4], (w) => B(-0.019, 0.011, 0.129, w + 0.018, 0.372, 19.12, white));
  span(link[4], link[5], (w) => B(-0.019, 0.011, 17.499, w + 0.018, 0.372, 19.12, white));
  span(link[5], link[0], (w) => panel(0, w, 0.014, 18.321, 19.117, white));
  span(west[7], west[0], (w) => {
    // This side abuts the old south projection north of y=569.32.
    const split = w - 7.631;
    B(0, 0.041, 17.393, w, 0.21, 18.396, trim);
    B(split, 0.021, 0.115, w, 0.247, 1.078, white);
    for (let j = 0; j < 4; j++) {
      const z = 1.059 + j * 4.069;
      lights(split, w, z, z + 3.513, 5, iron, 0.141, 2.697);
      for (const u of [split + 1.159, split + 4.302]) {
        B(u - 0.637, 1.367, z + 3.268, u + 1.418, 1.544, z + 3.358, lit.white);
        B(u - 0.42, 0.996, z + 0.613, u + 1.663, 1.794, z + 0.694, wood);
        for (const x of [u - 0.318, u + 1.536]) B(x, 1.123, z, x + 0.056, 1.692, z + 0.651, iron);
      }
      B(split, -0.122, z + 3.479, w, 0.233, z + 4.081, white);
    }
  });
  span(west[6], west[7], (w) => panel(0, w, 0.006, 17.492, 18.39, white));
  span(west[5], west[6], (w) => panel(0, w, 0.017, 17.473, 18.392, white));
  for (let j = 0; j < lantern.length; j++) {
    span(lantern[j], lantern[(j + 1) % lantern.length], (w) => {
      const lo = j === 0 ? 20.1 : j === 1 ? 17.43 : 18.311;
      B(0.004, 0.019, lo, w, 0.32, 20.611, trim);
      lights(0, w, 20.612, 22.314, Math.ceil(w / 1.67), iron, 0.013, 1.71);
      B(0, -0.076, 22.292, w, 0.3, 22.727, chalkStone);
    });
  }
}
