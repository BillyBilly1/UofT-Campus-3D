import { furnish,readingLight } from '../spadina-north/room-fittings.js';
// 515 Davenport. Front, threshold and undercroft from C14200554,
// plus the 513 return visible on C12550104. 2025 City plan at ground
// level omits the west wing above the cars. Keep its full clear span.
import {
  B,
  v,
  M,
  span,
  Z,
  perimeter,
  plate,
  quad,
  panel,
  rod,
  line,
  pipe,
  ellipse,
  ring,
  hip,
  cream,
  zinc,
  ink,
  stone,
  iron,
  brass,
  ash,
  lead,
  lamp,
  chalk,
  glazing,
} from '../spadina-link/detail.js';
import { gable, concrete, shingles, soil, oak, timber, band } from '../spadina-north/parts.js';
import { shrub, species, border } from '../spadina-north/gardens-detail.js';
import { opening } from './brunswick-corner.js';
import { connection } from '../spadina-north/walks.js';
import { block } from '../../../engine/geometry/context.js';
import { plum, roof, shale, tar, stucco } from './details.js';
const custard = new M(0xe4c984, 0.0212),
  rose = new M(0xe0c7ae, 0.0212),
  putty = new M(0xa19183, 0.0214),
  slate = new M(0x383b44, 0.0214),
  bronze = new M(0x573933, 0.33),
  flowers = new M(0xc87955, 0.0211);
export function porch(r, i, id) {
  const o = v(...r[i]),
    u = v(...r[(i + 1) % r.length])
      .sub(o)
      .unit(),
    k = Z.cross(u);
  const at = (x, y) => o.add(u.scale(x)).add(k.scale(y));
  const box = (x, y, b, t) => {
    const a = at(x, y),
      c = at(b, t);
    block(a.x, a.y, c.x, c.y);
  };
  const path = (x, w, d) => {
    if (d > 0.041) box(x - 0.46 * w, -d + 0.064, x + 0.46 * w, 0);
    connection(id, o, k, x, w, d - 0.017, 0.181, concrete);
  };
  const bed = (x, y, s, r, h, z) => {
    const p = at(x, y);
    shrub(p.x, p.y, s, r, h, z);
  };
  return { at, box, path, bed };
}
// Patio has a separate chamfered stone edge and a staggered paver field.
// Use thin exposed faces on a continuous deck, never through the curb.
export function setts(l, r, y, t, run = 0.277, gap = 0.394, m = stone, z = 0.16) {
  B(l, y, 0.11, r, t, z, m);
  let a = y;
  for (let j = 0; a < t; j++) {
    const b = Math.min(t, a + run);
    quad(v(l, a, z + 0.004), v(r, a, z + 0.004), v(r, a + 0.012, z + 0.004), v(l, a + 0.012, z + 0.004), ash);
    for (let x = l + gap * (j % 2 ? 0.5 : 1); x < r - 0.014; x += gap)
      quad(
        v(x, a, z + 0.004),
        v(x + 0.011, a, z + 0.004),
        v(x + 0.011, b, z + 0.004),
        v(x, b, z + 0.004),
        ash,
      );
    a = b;
  }
}
export function light(x, y, z, r = 0.103) {
  B(x - r, y - r, z, x + r, y + r, z + 0.271, lamp);
  for (const t of [z - 0.019, z + 0.26])
    B(x - r - 0.022, y - r - 0.02, t, x + r + 0.022, y + r + 0.019, t + 0.031, bronze);
  for (const u of [-r, r]) B(x + u - 0.009, y - r - 0.01, z, x + u + 0.009, y + r + 0.009, z + 0.268, bronze);
  for (const a of [-1, 1])
    rod(v(x - r * a, y - r - 0.01, z), v(x + r * a, y - r - 0.01, z + 0.27), 0.009, bronze, 4);
}
function shutters(x, z, h, w, closed) {
  const l = x - w / 2,
    r = x + w / 2;
  B(l, -0.084, z, r, -0.009, h, putty);
  for (const u of [l, r]) B(u - 0.023, -0.114, z - 0.008, u + 0.023, -0.077, h + 0.012, stone);
  for (const t of [z + 0.043, z + 0.481, z + 0.672, h - 0.026])
    B(l, -0.111, t - 0.024, r, -0.077, t + 0.024, stone);
  if (!closed) {
    rod(v(x, -0.093, z - 0.04), v(x, -0.161, z + 0.067), 0.018, iron, 5);
    ring(x, -0.171, z + 0.06, 0.047, 0.044, iron, 0.012, 10);
  }
}
function french(x) {
  // Plastered dormer fronts step clear of the shingle plane.
  const l = x - 1.476,
    r = x + 1.476;
  opening(l, r, 3.233, 5.618, x - 0.691, x + 0.691, 3.326, 5.406, custard, chalk, 2, cream, 2.071, putty);
  for (const s of [-1, 1]) {
    shutters(x + s * 0.978, 3.354, 5.401, 0.549, false);
    const q = x + s * 1.47;
    B(q - 0.032, 0.001, 4.943, q + 0.032, 2.364, 5.728, custard);
  }
  B(l - 0.094, -0.103, 5.552, r + 0.094, 2.435, 5.728, cream);
  B(l - 0.132, -0.138, 5.721, r + 0.132, 2.467, 5.792, stone);
  B(l - 0.133, -0.145, 5.787, r + 0.133, 2.469, 5.817, lead);
  B(x - 0.783, -0.087, 5.411, x + 0.783, 0.023, 5.516, stone);
  for (let j = -7; j <= 7; j++) {
    const u = x + j * 0.102;
    rod(v(u, -0.154, 3.326), v(u, -0.24, 3.523), 0.011, ink, 4);
    rod(v(u, -0.24, 3.523), v(u, -0.165, 4.181), 0.011, ink, 4);
  }
  B(x - 0.762, -0.197, 4.155, x + 0.762, -0.107, 4.211, ink);
  B(x - 0.689, -0.353, 4.168, x + 0.689, -0.106, 4.264, bronze);
  for (const dx of [-0.641, -0.512, -0.378, -0.232, -0.133, 0.019, 0.172, 0.267, 0.393, 0.512, 0.619]) {
    const t = 4.329 + 0.057 * Math.cos(7 * dx);
    rod(v(x + dx, -0.242, 4.237), v(x + dx * 1.09, -0.276, t), 0.028, iron, 4);
    ellipse(x + dx, -0.294, t, 0.096, 0.101, flowers, 6);
  }
}
function entrance515() {
  const x = 4.956;
  opening(
    3.686,
    6.912,
    0.09,
    3.233,
    x - 0.737,
    x + 0.737,
    0.636,
    2.789,
    custard,
    chalk,
    2,
    stone,
    4.325,
    cream,
  );
  B(x - 0.778, -0.109, 2.793, x + 0.778, 0.042, 2.894, stone);
  // Deep glazed vestibule. White hearth and framed mirror, reception
  // desk, chairs and pendant group interpreted from the interior photos.
  for (const u of [x - 0.329, x + 0.329]) {
    B(u - 0.315, 0.061, 0.64, u + 0.315, 0.124, 0.826, chalk);
    for (const q of [u - 0.266, u + 0.266]) B(q - 0.027, 0.068, 0.767, q + 0.027, 0.119, 2.74, chalk);
  }
  for (const u of [x - 0.069, x + 0.069]) {
    for (const z of [1.49, 1.694]) rod(v(u, 0.044, z), v(u, 0.123, z), 0.014, brass, 5);
    pipe(u, 0.032, 1.484, 1.706, 0.019, brass);
  }
  B(4.339, 3.858, 0.637, 5.573, 4.321, 1.44, stone);
  B(4.547, 3.834, 0.668, 5.365, 3.86, 1.271, lead);
  B(4.277, 3.802, 1.417, 5.615, 4.265, 1.502, chalk);
  B(4.548, 4.262, 1.672, 5.353, 4.315, 2.463, putty);
  panel(4.593, 5.303, 4.243, 1.727, 2.416, ash);
  B(4.289, 1.764, 0.638, 4.711, 2.478, 1.539, oak);
  B(4.282, 1.717, 1.523, 4.766, 2.515, 1.591, stone);
  B(5.197, 2.321, 1.028, 5.57, 2.768, 1.097, ash);
  B(5.201, 2.713, 0.637, 5.564, 2.784, 1.439, lead);
  for (const u of [x - 0.32, x, x + 0.32]) {
    pipe(u, 2.38, 2.351, 2.794, 0.008, zinc);
    pipe(u, 2.38, 2.267, 2.422, 0.075, lamp);
  }
  B(3.752, -0.052, 1.681, 4.194, 0.006, 2.196, stone);
  B(6.245, -0.081, 1.873, 6.856, 0.019, 2.196, brass);
  line('515', 6.552, -0.097, 1.935, 0.455, 0.176, ink);
  B(6.275, -0.14, 1.31, 6.819, 0.012, 1.583, stone);
  B(6.263, -0.168, 1.53, 6.84, 0.017, 1.616, cream);
  for (let i = 0; i < 3; i++)
    B(x - 0.813, -0.462 - i * 0.293, 0.09, x + 0.813, 0.216, 0.623 - i * 0.153, band);
}
function bay515() {
  panel(0, 0.259, 0, 0.102, 3.233, custard);
  const path = [
    [0.259, 0],
    [0.975, -0.614],
    [2.97, -0.614],
    [3.686, 0],
  ];
  plate(path, 0.14, cream);
  plate(path, 3.234, stone);
  for (let i = 0; i < 3; i++)
    span(path[i], path[i + 1], (w) => {
      if (i === 1) {
        opening(0, w, 0.106, 3.233, 0.237, w - 0.237, 0.736, 2.787, custard, chalk, 2, stone, 3.635, putty);
        B(0.396, 2.312, 0.745, w - 0.389, 2.767, 1.44, timber);
        B(0.321, 2.241, 1.433, w - 0.314, 2.821, 1.532, stone);
        readingLight(w*.524,2.475,1.532);
        furnish('S',.237,w-.237,0,.736,2.787,3.635);
        B(0.254, 0.083, 0.744, w - 0.254, 0.14, 0.89, chalk);
        B(w / 2 - 0.153, 0.025, 1.427, w / 2 - 0.04, 0.101, 1.471, iron);
      } else {
        // Round leaded sidelights. A solid rear reveal stops sky even
        // where the two splayed bays meet at the corners.
        panel(0, w, 0, 0.071, 3.233, custard);
        ellipse(w / 2, -0.014, 2.207, 0.743, 0.866, lead);
        ellipse(w / 2, -0.022, 2.207, 0.718, 0.841, glazing());
        ring(w / 2, -0.035, 2.207, 0.41, 0.473, cream, 0.07, 20);
        B(w / 2 - 0.015, -0.048, 1.807, w / 2 + 0.015, -0.029, 2.607, chalk);
        B(w / 2 - 0.348, -0.053, 2.197, w / 2 + 0.348, -0.027, 2.223, chalk);
      }
      for (const [z, d, t] of [
        [2.81, 0.068, 2.924],
        [3.042, 0.097, 3.112],
        [3.108, 0.129, 3.241],
        [3.235, 0.156, 3.273],
      ])
        B(-d * 0.47, -d, z, w + d * 0.47, 0.061, t, t > 3.256 ? lead : cream);
    });
}
function carport() {
  B(6.866, -0.043, 2.664, 12.224, 9.195, 2.964, concrete);
  B(6.821, -0.132, 2.668, 12.273, 0.073, 2.818, cream);
  panel(6.91, 12.2, 0, 2.805, 3.233, custard);
  for (const y of [0, 3.221, 6.261, 8.82]) {
    B(11.893, y, 0.091, 12.195, y + 0.314, 2.711, custard);
    B(11.849, y - 0.041, 0.105, 12.211, y + 0.357, 0.714, band);
  }
  for (const y of [1.056, 5.884]) {
    pipe(9.395, y, 2.461, 2.666, 0.018, bronze);
    light(9.395, y, 2.218, 0.121);
  }
  span([12.195, 0], [12.195, 9.127], (w) => {
    opening(0, w, 2.935, 5.02, 3.09, 4.971, 3.541, 4.667, custard, chalk, 2, stone, 1.092);
  });
  span([12.195, 9.127], [6.824, 9.127], (w) => {
    opening(0, w, 2.934, 5.021, 1.234, 3.639, 3.235, 4.68, custard, chalk, 3, stone, 1.751);
  });
  B(7.014, 11.125, 0.132, 11.918, 11.193, 1.581, timber);
  for (let j = 0; j < 25; j++) B(7.043 + j * 0.197, 11.107, 0.152, 7.212 + j * 0.197, 11.141, 1.597, oak);
  for (const u of [7.108, 8.711, 10.236, 11.819])
    B(u - 0.059, 11.065, 0.104, u + 0.058, 11.222, 1.858, timber);
  for (const z of [1.589, 1.832]) B(7.036, 11.069, z, 11.902, 11.192, z + 0.048, timber);
  for (const u of [7.71, 8.375, 9.049]) {
    B(u - 0.235, 9.657, 0.203, u + 0.236, 10.172, 0.975, u < 8 ? iron : u < 9 ? shale : lead);
    B(u - 0.259, 9.623, 0.934, u + 0.26, 10.197, 1.016, ink);
    for (const s of [-1, 1])
      rod(v(u + s * 0.192, 10.062, 0.24), v(u + s * 0.259, 10.062, 0.24), 0.088, ink, 7);
  }
}

function officeFront(w, route) {
  const { path, bed, box } = route;
  // x=5.32 is the line of the party wall read from the surveyed
  // right-hand step. The address 513 is inferred on the left.
  opening(0, 2.226, 0.078, 3.067, 0.297, 1.859, 1.127, 2.693, rose, chalk, 2, stone, 1.826);
  opening(2.226, 3.931, 0.084, 3.067, 2.474, 3.716, 0.513, 2.733, rose, chalk, 1, stone, 2.381, stucco);
  opening(3.931, 5.32, 0.082, 3.067, 4.127, 5.007, 1.251, 2.709, rose, chalk, 1, stone, 2.408);
  for (const x of [1.08, 4.561]) B(x - 0.352, 0.052, 1.989, x + 0.352, 0.106, 2.038, chalk);
  B(2.513, 0.035, 0.513, 3.682, 0.135, 1.269, bronze);
  B(2.543, 0.028, 1.254, 3.672, 0.086, 1.34, timber);
  B(3.444, -0.053, 1.359, 3.493, 0.108, 1.538, brass);
  furnish('B',.297,1.859,0,1.127,2.693,1.826);
  furnish('R',4.127,5.007,0,1.251,2.709,2.408);
  furnish('V',1.781,3.478,0,3.521,4.757,2.243);
  for(const y of [.584,2.401,4.83])B(-2.065,y,.164,-.05,y+.017,.171,band);
  light(2.169, -0.139, 2.102);
  B(3.827, -0.082, 1.774, 4.099, 0.007, 1.967, bronze);
  line('513', 3.963, -0.094, 1.798, 0.208, 0.106, cream);
  for (const u of [2.323, 3.879]) B(u - 0.068, -0.933, 0.523, u + 0.068, -0.797, 2.833, chalk);
  B(2.226, -1.101, 2.792, 3.961, 0.15, 2.929, stone);
  hip(2.191, -1.154, 3.994, 0.583, 2.925, 3.426, 0.642, slate);
  B(2.158, -0.991, 0.076, 4.013, 0.286, 0.529, concrete);
  B(2.17, -1.318, 0.075, 4.031, -0.974, 0.335, band);
  opening(0, 5.32, 3.067, 5.044, 1.781, 3.478, 3.521, 4.757, rose, cream, 2, stone, 2.243);
  gable(2.647, -0.013, 5.031, 5.352, 1.633, 9.888, rose, slate, stone, false);
  B(2.053, 2.811, 6.021, 2.483, 3.197, 6.856, plum);
  B(1.997, 2.751, 6.821, 2.531, 3.259, 6.929, stone);
  path(3.086, 1.564, 1.318);
  setts(-1.739, 4.986, -2.253, 0.046, 0.357, 0.491, band);
  B(-2.071, -2.279, 0.092, -0.042, 10.247, 0.165, tar);
  B(4.025, -1.739, 0.092, 9.423, -0.014, 0.236, soil);
  box(5.699, -0.657, 8.814, -0.035);
  for (const [x, y, k, g, h] of [
    [4.697, -0.549, species.Yew, 0.671, 1.04],
    [5.435, -0.893, species.Yew, 0.931, 2.713],
    [6.147, -1.197, species.Box, 0.993, 0.841],
    [7.468, -1.017, species.Hosta, 0.933, 0.581],
    [8.171, -1.171, species.Yew, 0.887, 1.574],
    [8.751, -0.995, species.Yew, 0.714, 2.189],
    [9.176, -1.178, species.Hosta, 0.776, 0.699],
    [11.951, -0.758, species.Yew, 0.893, 1.192],
    [12.388, -1.053, species.Box, 1.074, 1.213],
    [17.968, -0.621, species.Yew, 0.861, 1.247],
  ])
    bed(x, y, k, g, h, 0.231);
  setts(4.919, 17.665, -2.265, -1.726, 0.184, 0.248, concrete);
  setts(11.949, 17.606, -1.731, 3.886, 0.239, 0.338, concrete);
  B(w - 0.014, 3.862, 0.083, 17.556, 11.152, 0.158, concrete);
  // Project driveway fan onto the slanting Davenport sidewalk.
  quad(
    v(-1.73, -2.502, 0.165),
    v(17.67, -2.563, 0.165),
    v(17.67, -2.196, 0.165),
    v(-1.73, -2.196, 0.165),
    stone,
  );
  path(10.276, 1.481, 1.048);
  for (let j = 0; j < 3; j++) box(17.182, 0.009 + j * 3.186, 17.471, 0.319 + j * 3.186);
  box(17.19, 8.831, 17.451, 9.128);
  box(12.398, 11.075, 17.21, 11.211);
  span([5.32, 0], [9.32, 0], () => {
    bay515();
    entrance515();
    carport();
    french(1.985);
    french(9.386);
    panel(0, 0.509, 0, 3.233, 5.022, custard);
    panel(3.461, 7.91, 0, 3.233, 5.022, custard);
    panel(10.862, 12.195, 0, 3.233, 5.022, custard);
    for (const u of [4.629, 5.283]) shutters(u, 3.329, 4.73, 0.624, true);
    B(4.188, -0.145, 3.234, 5.743, 0.015, 3.35, band);
    B(4.935, -0.158, 3.891, 4.984, -0.102, 3.926, iron);
    for (const x of [0.157, 6.073, 12.035]) {
      pipe(x, -0.127, 0.142, 4.569, 0.061, bronze);
      for (const z of [1.512, 4.223]) B(x - 0.113, -0.198, z, x + 0.113, 0.025, z + 0.048, iron);
      B(x - 0.136, -0.277, 4.424, x + 0.136, -0.021, 4.575, bronze);
      B(x - 0.165, -0.308, 4.562, x + 0.165, 0.006, 4.613, lead);
      rod(v(x, -0.126, 4.583), v(x, -0.37, 4.95), 0.067, bronze, 6);
    }
    B(-0.051, -0.407, 4.926, 12.361, 9.315, 5.036, bronze);
    B(-0.019, -0.406, 4.964, 12.376, -0.29, 5.048, lead);
    hip(-0.042, -0.396, 12.351, 9.304, 5.015, 6.487, 2.411, slate);
    B(0.067, 1.129, 5.213, 0.542, 2.556, 6.782, plum);
    B(0.007, 1.071, 6.751, 0.629, 2.632, 6.836, lead);
  });
}
export function office515(r) {
  perimeter(r, (w, i) => {
    if (i === 5) return officeFront(w, porch(r, i, 356047));
    const wall = i === 0 ? custard : rose;
    if (i === 3 || i === 4) return panel(0, w, 0, 0.098, 5.039, rose);
    const n = i === 1 ? 4 : i === 2 ? 3 : 2;
    for (let j = 0; j < n; j++) {
      const a = (j * w) / n,
        b = ((j + 1) * w) / n,
        c = (a + b) / 2;
      if (i === 0 && j === 1) panel(a, b, 0, 0.101, 3.076, wall);
      else
        opening(
          a,
          b,
          0.101,
          3.076,
          c - 0.601,
          c + 0.601,
          i === 2 ? 1.624 : 1.017,
          2.54,
          wall,
          chalk,
          2,
          band,
          1.115,
        );
      opening(a, b, 3.076, 5.042, c - 0.536, c + 0.536, 3.477, 4.658, wall, cream, 1, stone, 1.055);
      if (i === 2) {
        const x = c - 0.521;
        B(x, 0.041, 3.874, x + 1.037, 0.118, 3.928, chalk);
        B(x - 0.056, -0.066, 4.647, x + 1.104, 0.044, 4.735, stone);
      }
    }
    if (i === 2) {
      pipe(1.441, -0.114, 0.184, 5.066, 0.049, cream);
      B(2.014, -0.139, 0.981, 2.544, 0.044, 1.434, concrete);
      for (const x of [2.079, 2.368]) pipe(x, -0.109, 0.129, 1.166, 0.024, zinc);
    }
  });
  plate(r, 4.973, slate);
  B(151.479, 1853.224, 0.091, 171.546, 1857.191, 0.149, tar);
  B(151.446, 1846.714, 0.08, 161.862, 1853.246, 0.151, tar);
}
