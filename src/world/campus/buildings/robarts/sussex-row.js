// South-facing row. A single municipal polygon covers the corner five.
// The double arches, central bay and smaller veranda have different axes.
import {
  B,
  V,
  M,
  group,
  line,
  stroke,
  turn,
  opening,
  door,
  wall,
  stairs,
  porchLight,
  lead,
  coal,
  quad,
  panel,
  ivory,
  red,
  slate,
  leaf,
  trim,
  stone,
  plinth,
  arch,
  roof,
  chimney,
  gable,
  oriel,
  downpipe,
  backWing,
  border,
} from './sussex-detail.js';

const russet = red(0xa7503a),
  cherry = red(0x8f412e),
  damson = red(0x783934),
  old = red(0x743b2d);
const soot = new M(0x3d332f, 0.18);
function arches(x, y, m) {
  const cut = [],
    closed = [];
  for (const sign of [-1, 1]) {
    const centre = x + sign * 0.877;
    cut.push(opening(centre, 1.457, 1.228, 3.089, 1, { rise: 0.695, void: true }));
    cut.push(opening(centre, 0.849, 4.952, 6.702, 1, { head: m, bar: 0.085, sill: ivory }));
    closed.push(door(centre, 1.228, 1.066, sign < 0 ? soot : ivory));
    arch(centre, y - 0.089, 3.089, 0.729, 0.695, 0.137, 1.158, m, false, 16, old);
    for (const k of [-1, 1]) {
      B(centre + 0.729 * k, y - 0.062, 1.211, centre + 0.843 * k, y + 1.089, 3.097, m);
      B(centre + 0.693 * k, y - 0.115, 3.031, centre + 0.859 * k, y + 0.059, 3.11, stone);
    }
    B(centre - 0.729, y, 3.788, centre + 0.729, y + 1.12, 3.927, m);
  }
  wall(x - 1.978, x + 1.978, y, -0.11, 7.454, m, cut);
  wall(x - 1.893, x + 1.893, y + 1.084, 1.222, 3.85, old, closed);
  porchLight(x + 0.878, y + 0.659, 3.792);
  B(x - 1.954, y - 0.041, 4.148, x + 1.954, y + 0.022, 4.233, m);
}

function segment(x, w, y, m, grilles) {
  plinth(x - w / 2, x + w / 2, y, 1.13);
  wall(x - w / 2, x + w / 2, y, 1.128, 7.454, m, [
    opening(x, 1.72, 1.714, 3.573, 2, {
      rise: 0.143,
      split: 0.679,
      lights: grilles,
      head: m,
      bar: 0.092,
      sill: ivory,
    }),
    opening(x, 1.88, 4.806, 6.597, 2, { rise: 0.166, head: m, bar: 0.092, sill: ivory }),
  ]);
  for (const sign of [-1, 1])
    B(x + sign * (w / 2 - 0.146) - 0.086, y - 0.071, 1.106, x + sign * (w / 2 - 0.146) + 0.086, y + 0.061, 4.298, m);
  // A shallow arched hood and a lower cellar grille in the red plinth.
  for (const s of [-1, 1]) {
    const u = x + s * 0.895;
    B(u - 0.052, y + 0.086, 1.691, u + 0.052, y + 0.146, 3.592, ivory);
    B(u - 0.178, y + 0.019, 1.695, u + 0.157, y + 0.103, 1.834, ivory);
  }
  B(x - 0.54, y - 0.083, 0.288, x + 0.547, y - 0.029, 0.897, old);
  panel(x - 0.462, x + 0.464, y - 0.089, 0.395, 0.799, soot);
  for (let j = -2; j <= 2; j++)
    B(x + j * 0.163 - 0.019, y - 0.116, 0.392, x + j * 0.163 + 0.019, y - 0.074, 0.81, lead);
  B(x - w / 2, y - 0.203, 4.147, x + w / 2, y + 0.151, 4.276, soot);
  B(x - w / 2 - 0.057, y - 0.252, 4.276, x + w / 2 + 0.057, y + 0.185, 4.362, lead);
}

function attic(x, y, m, paint, w, h, z = 7.381) {
  gable(x, y, z, w, h, 4.41, m, paint);
  arch(x, y - 0.112, 7.743, 0.698, 0.558, 0.159, 0.115, m, false, 14);
  B(x - 0.682, y - 0.036, 7.724, x + 0.682, y + 0.025, 7.843, lead);
  for (let i = 0; i < 8; i++) {
    const half = Math.sqrt(1 - ((i + 0.4) / 8) ** 2) * 0.688;
    B(x - half, y - 0.035, 7.758 + i * 0.064, x + half, y + 0.028, 7.83 + i * 0.064, coal);
  }
}

function side(x, y, w, h, m, heading, lit) {
  turn(x, y, heading, () => {
    const lights = [];
    if (lit)
      for (const a of [1.925, w * 0.55]) {
        lights.push(opening(a, 0.846, 1.792, 3.484), opening(a, 0.846, 4.81, 6.58));
      }
    wall(0, w, 0, -0.214, h, m, lights);
    B(0, -0.038, 0.077, w, 0.012, 1.139, stone);
    B(0, -0.029, 4.136, w, 0.06, 4.239, m);
    B(0, -0.079, h - 0.182, w, 0.095, h - 0.06, lead);
    downpipe(w - 0.16, 0, h);
  });
}

export function sussexTerrace() {
  group('Sussex Avenue / twin recessed arches and white timber gable at Huron');
  // Return along Huron, then five contiguous units under the slate ridge.
  side(328.09, 405.97, 7.94, 7.454, russet, 3, true);
  segment(330.006, 3.832, 398.03, russet, true);
  arches(333.9, 398.03, russet);
  segment(338.0, 4.244, 398.03, russet, false);
  oriel(341.952, 398.03, 3.66, 1.708, 7.47, cherry, ivory, 52, cherry);
  arches(345.76, 398.11, cherry);
  segment(349.684, 3.892, 398.11, cherry, true);
  B(343.744, 398.023, 0.097, 343.86, 398.116, 7.46, cherry);
  wall(351.63, 357.47, 398.05, -0.128, 7.488, damson, [
    door(352.64, 1.186, 1.08, soot),
    opening(355.472, 1.814, 1.836, 3.672, 2),
    opening(352.64, 0.876, 4.924, 6.585),
    opening(355.484, 1.676, 4.81, 6.576, 2, { rise: 0.119 }),
  ]);
  B(351.55, 396.214, 4.098, 357.6, 398.12, 4.297, ivory);
  B(351.49, 396.162, 4.297, 357.67, 398.111, 4.397, slate);
  for (const x of [351.702, 353.486, 357.405]) {
    B(x - 0.08, 396.339, 1.173, x + 0.08, 396.499, 4.119, ivory);
    B(x - 0.135, 396.292, 3.862, x + 0.135, 396.54, 4.095, trim);
  }
  porchLight(352.62, 397.35, 4.058);
  for (const x of [331.878, 340.113, 347.752, 351.744, 357.338]) downpipe(x, 398.027, 7.44);
  roof(328.09, 357.46, 398.028, 405.976, 7.454, 10.253, russet);
  attic(333.9, 397.998, russet, soot, 2.47, 2.63);
  attic(351.662, 397.919, cherry, bronzePaint, 2.22, 2.46);
  gable(341.95, 396.198, 7.392, 2.154, 3.071, ivory, ivory, 1);
  B(341.218, 396.151, 7.452, 342.685, 396.238, 8.636, cherry);
  arch(341.95, 396.092, 7.587, 0.614, 0.624, 0.145, 0.111, ivory, false, 14);
  // Cream infill inside the half-round head, deep timber brackets and
  // the small painted frieze stand clear of the roof of the splayed bay.
  for (let j = 0; j < 16; j++) {
    const q = (i) =>
      new V(341.95 + 0.614 * Math.cos((i * Math.PI) / 16), 396.113, 7.587 + 0.625 * Math.sin((i * Math.PI) / 16));
    const foot = new V(341.95, 396.113, 7.587);
    quad(foot, q(j), q(j + 1), q(j + 1), ivory);
  }
  B(340.832, 395.996, 8.574, 343.063, 396.421, 8.705, ivory);
  B(340.897, 395.952, 8.686, 342.989, 396.402, 8.757, lead);
  for (let j = -5; j <= 5; j++) {
    const u = 341.95 + j * 0.161;
    B(u - 0.039, 396.088, 8.412, u + 0.04, 396.223, 8.617, ivory);
  }
  for (const s of [-1, 1]) {
    const t = 341.95 + s * 1.591;
    B(t - 0.13, 396.178, 7.066, t + 0.13, 396.949, 7.431, ivory);
    B(t - 0.099, 396.784, 6.693, t + 0.098, 397.218, 7.416, ivory);
    line(t, 396.263, 7.107, t, 396.954, 6.639, 0.081, ivory, 7);
    B(341.95 + 0.575 * s, 396.029, 8.586, 341.95 + 0.666 * s, 396.135, 9.181, soot);
    stroke(341.95 + s * 0.619, 396.025, 9.11, 341.95, 9.685, 0.089, soot, 0.112);
  }
  for (const x of [337.424, 347.856, 354.87]) chimney(x, 402.83, 8.62, 10.731, cherry);
  side(357.47, 398.05, 7.87, 7.447, damson, 1, false);
  B(328.09, 405.818, 0, 357.465, 405.97, 7.41, old);
  for (const [a, b, d, id] of [
    [327.99, 333.642, 412.14, 51],
    [333.644, 338.817, 412.32, 53],
    [340.492, 345.821, 412.17, 54],
    [345.823, 350.704, 412.26, 56],
    [351.74, 357.473, 412.39, 58],
  ]) {
    backWing(a, b, 405.943, d, 6.438 + (id % 3) * 0.129, id % 2 ? old : cherry, id);
  }
  stairs('corner', ivory, old, 2.649);
  stairs('pair', ivory, old, 2.612);
  stairs('porch', ivory, old, 2.87);
  for (const [a, b] of [
    [328.179, 331.841],
    [336.02, 341.671],
    [342.05, 343.766],
    [347.831, 351.47],
    [353.866, 357.301],
  ]) {
    border(a, 394.458, b - a, 1.48, Math.round(a));
  }
  // A narrow condensate unit beside the central bay.
  B(340.354, 395.969, 0.574, 341.019, 396.518, 1.126, trim);
  line(340.718, 395.976, 0.851, 340.718, 395.933, 0.851, 0.228, lead, 12);
  for (let i = -2; i <= 2; i++)
    B(340.503, 395.921, 0.84 + i * 0.075, 340.93, 395.948, 0.855 + i * 0.075, silverPaint);
}
const silverPaint = new M(0x9a988d, 0.24),
  bronzePaint = new M(0x635043, 0.216);

export function sussexLaneHouses() {
  group('Sussex Avenue / paired red houses and bpNichol Lane returns');
  // Two semi-detached houses with a low stoop and joined timber canopy.
  side(358.87, 407.956, 9.49, 7.143, old, 3, false);
  for (const [x, w] of [
    [361.21, 4.68],
    [369.222, 4.116],
  ]) {
    wall(x - w / 2, x + w / 2, 398.464, -0.167, 7.161, old, [
      opening(x, 1.553, 1.641, 3.271, 2, { rise: 0.188, frame: leaf }),
      opening(x, 1.583, 4.704, 6.41, 2, { frame: leaf }),
    ]);
    plinth(x - w / 2, x + w / 2, 398.413, 0.97);
  }
  wall(
    363.55,
    367.164,
    398.91,
    -0.18,
    7.158,
    old,
    [-1, 1].flatMap((s) => [
      door(365.24 + s * 0.801, 1.078, 1.11, s === 1 ? ivory : leaf),
      opening(365.24 + s * 0.801, 0.796, 4.817, 6.451),
    ]),
  );
  for (const x of [363.549, 367.164]) B(x - 0.052, 398.444, 0.128, x + 0.058, 398.94, 7.156, old);
  B(363.402, 397.44, 3.819, 367.301, 399.11, 4.019, leaf);
  for (const x of [363.609, 365.23, 367.107]) line(x, 397.594, 1.098, x, 397.594, 3.83, 0.083, leaf, 8);
  gable(365.24, 397.443, 4.016, 1.86, 0.667, 1.591, leaf, ivory);
  roof(358.879, 371.28, 398.452, 407.937, 7.162, 9.487, old, 1.574);
  attic(361.51, 398.391, old, leaf, 1.943, 2.267, 7.116);
  chimney(369.917, 403.72, 7.49, 9.842, old);
  downpipe(359.029, 398.464, 7.13);
  B(358.879, 407.835, 0.054, 371.28, 407.938, 7.15, old);
  B(371.237, 398.471, 0.054, 371.284, 407.938, 7.154, old);
  backWing(358.631, 364.62, 407.7, 411.424, 5.787, old, 61, leaf);
  backWing(364.624, 371.231, 407.7, 411.63, 5.853, old, 63, leaf);
  backWing(360.09, 364.662, 411.422, 415.356, 3.151, cherry, 67, leaf);
  backWing(364.693, 369.289, 411.431, 415.512, 3.231, old, 69, leaf);
  stairs('twin', coal, stone, 3.352);

  // A taller, deeper pair facing the lane, with two full-height oriels.
  const umber = red(0x824936);
  oriel(374.463, 399.524, 4.684, 1.443, 7.62, umber, ivory, 72);
  oriel(383.182, 399.524, 4.782, 1.259, 7.62, umber, leaf, 79);
  wall(
    376.805,
    380.791,
    399.54,
    -0.17,
    7.62,
    umber,
    [-1, 1].flatMap((s) => [
      door(378.86 + s * 0.857, 1.228, 1.203, s > 0 ? leaf : soot),
      opening(378.86 + s * 0.855, 0.843, 4.988, 6.868, 1, { rise: 0.134 }),
    ]),
  );
  for (const x of [377.01, 380.649]) {
    line(x, 397.835, 1.17, x, 397.835, 4.01, 0.114, ivory, 8, 0.092);
    for (const z of [1.256, 1.416, 3.847, 3.993]) B(x - 0.148, 397.672, z, x + 0.148, 398.002, z + 0.087, trim);
  }
  B(376.74, 397.511, 4.05, 380.948, 399.71, 4.228, ivory);
  B(376.672, 397.476, 4.228, 381.016, 399.807, 4.296, lead);
  for (const x of [374.46, 383.18]) gable(x, 398.13, 7.546, 2.412, 2.882, 5.58, umber, leaf, 1);
  roof(372.121, 385.573, 399.509, 409.9, 7.62, 10.323, umber, 2.434);
  chimney(379.113, 405.47, 8.694, 10.931, umber);
  side(385.573, 399.513, 10.393, 7.617, umber, 1, true);
  side(372.121, 409.903, 10.391, 7.616, umber, 3, false);
  B(372.11, 409.838, 0.054, 385.57, 409.91, 7.621, umber);
  backWing(373.644, 378.429, 409.84, 415.654, 6.081, umber, 78);
  backWing(378.436, 383.104, 409.85, 418.07, 6.278, old, 81);
  stairs('lane', ivory, trim, 3.285);
  border(358.97, 396.09, 4.183, 1.812, 59);
  border(368.132, 395.114, 3.184, 2.618, 69);
  border(373.47, 395.021, 3.013, 2.648, 71);
  border(381.383, 395.141, 3.687, 2.114, 73);
}
