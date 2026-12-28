import { inscription } from '../../../chinatown/buildings/dundas-inscriptions.js';
import { scene } from '../../../../engine/geometry/context.js';
import { firstTrinity } from '../../../../simulation/campus/traffic.js';
import { quadScreen } from './screen.js';
import {
  front,
  pivot,
  landing,
  halfLeaf,
  centre,
  descent,
  count,
  rise,
  tread,
  base,
} from '../../../../simulation/campus/trinity.js';
import {
  M,
  X,
  Y,
  Z,
  B,
  v,
  face,
  quad,
  rod,
  pole,
  place,
  Dice,
  emitter,
  arch,
  spandrel,
  opening,
  windowBay,
  chain,
  cut,
  ash,
  light,
  honey,
  bed,
  grey,
  dark,
  lead,
  bronze,
  iron,
  oak,
  lamp,
  sides,
  tau,
  turn,
  along,
  patina,
} from './stone.js';

// Strachan portal. Plank widths, stepped strap ends and the paired
// returning C-scrolls are taken from the closed-door Hoskin photograph.
function leaves() {
  const joint = scene.joint,
    d = new Dice(816),
    y = pivot.y - front,
    w = halfLeaf;
  const top = (u) => landing + 2.524 + 0.403 * Math.sqrt(Math.max(0, 1 - (u / w) ** 2)) * (1 - (0.28 * u) / w);
  for (const s of sides) {
    scene.joint = firstTrinity + Number(s > 0);
    for (let j = 0; j < 9; j++) {
      const a = (j * w) / 9,
        b = a + w / 9;
      B(
        s * (a + 0.002),
        y - 0.052,
        landing + 0.016,
        s * (b - 0.002),
        y + 0.058,
        top((a + b) / 2),
        new M(d.tint(0x66391e, 0.067), 0.0218),
      );
      B(s * (a + 0.007), y - 0.057, landing + 0.03, s * (a + 0.014), y - 0.05, top(b) - 0.013, oak);
    }
    for (const z of [landing + 0.57, landing + 2.136]) {
      B(s * 0.121, y - 0.087, z - 0.037, s * (w - 0.022), y - 0.051, z + 0.037, iron);
      B(s * 0.084, y + 0.056, z - 0.062, s * (w - 0.034), y + 0.106, z + 0.062, oak);
      pole(s * w, y, z - 0.205, z + 0.205, 0.049, iron, 9);
      B(s * (w - 0.146), y - 0.094, z - 0.18, s * w, y - 0.05, z + 0.18, iron);
      for (const t of sides) {
        const pts = [];
        for (let i = 0; i <= 15; i++) {
          const a = (2.57 * i) / 15;
          pts.push(v(s * (0.65 + 0.334 * Math.cos(a)), y - 0.091, z + t * 0.286 * Math.sin(a)));
        }
        chain(pts, 0.025, iron, 6);
        for (const [u, h, k] of [
          [0.37, 0.156, -1],
          [0.39, 0.158, 1],
          [0.27, 0.018, 1],
        ]) {
          const p = (a, b) => v(s * (u + a), y - 0.089, z + t * (h + k * b));
          chain(
            [p(0, 0), p(-0.039, 0.045), p(-0.098, 0.064), p(-0.13, 0.041), p(-0.119, 0.011), p(-0.094, 0.018)],
            0.018,
            iron,
          );
        }
      }
      for (let u = 0.166; u < 1.14; u += 0.149)
        rod(v(s * u, y - 0.086, z), v(s * u, y - 0.11, z), 0.021, lead, 7, 0.011);
    }
    const x = 0.146 * s;
    for (const h of [1.019, 1.171, 1.289])
      rod(v(x, y - 0.049, landing + h), v(x, y - 0.096, landing + h), 0.072, iron, 9, 0.059);
    const ring = [];
    for (let j = 0; j <= 16; j++)
      ring.push(
        v(x + 0.074 * Math.cos((tau * j) / 16), y - 0.132, landing + 1.146 + 0.077 * Math.sin((tau * j) / 16)),
      );
    chain(ring, 0.015, iron);
    rod(v(x, y - 0.087, landing + 1.213), v(x, y - 0.142, landing + 1.213), 0.026, iron);
    B(x - 0.021, y + 0.057, landing + 0.96, x + 0.021, y + 0.146, landing + 1.22, iron);
  }
  scene.joint = joint;
}

// The stone shield faces Hoskin, a smaller polychrome one the quad.
// Mitre on a book, diocesan half (crossed key & staff above the dove)
// and Strachan stag. See the college history and the supplied detail.
export function arms(x, y, z, r, paint) {
  const stone = paint === bed;
  const rim = stone ? cut(0x999183) : new M(0xb9955e, 0.35);
  const worn = stone ? cut(0xa89c88) : new M(0xc4a262, 0.311);
  const shaded = stone ? cut(0x8a8275) : new M(0x325064, 0.25);
  place(v(x, y, z), X, () => {
    const p = (u, h, q = 0.264) => v(r * u, -r * q, r * h);
    const line = (points, thickness, m = rim, q = 0.27) => {
      chain(
        points.map(([u, h, z = q]) => p(u, h, z)),
        r * thickness,
        m,
        6,
      );
    };
    const bead = (u, h, w, m = worn, q = 0.255) => {
      rod(p(u, h, q - 0.066), p(u, h, q + 0.047), r * w, m, 7, r * w * 0.689);
    };
    // Curved face with a returned edge, ending in a single pointed toe.
    const profile = [
      [1, 0],
      [0.986, -0.363],
      [0.931, -0.784],
      [0.728, -1.155],
      [0.436, -1.416],
      [0, -1.646],
    ];
    for (const s of sides) {
      const edge = profile.map(([u, h]) => [u * s, h]);
      for (let j = 1; j < profile.length; j++) {
        const [u, h] = edge[j - 1],
          [a, b] = edge[j];
        const strip = (A, B, C, D, mat) => (s > 0 ? quad(A, B, C, D, mat) : quad(D, C, B, A, mat));
        strip(p(0, h, 0.215), p(0, b, 0.225), p(a, b, 0.187), p(u, h, 0.187), shaded);
        strip(p(u, h, 0.187), p(a, b, 0.187), p(a, b, -0.114), p(u, h, -0.114), rim);
      }
      line(edge, 0.055, rim, 0.201);
      line(
        edge.map(([u, h]) => [u * 0.899, h * 0.91 - 0.063]),
        0.026,
        worn,
        0.225,
      );
      // Scroll under the shield. Follow the stonework around the
      // flank, rolling the outer end in toward the escutcheon.
      line(
        [
          [0, -1.792],
          [0.472 * s, -1.743],
          [0.888 * s, -1.522],
          [1.179 * s, -1.532],
          [1.361 * s, -1.419],
          [1.382 * s, -1.209],
          [1.307 * s, -0.644],
          [1.414 * s, -0.481],
          [1.524 * s, -0.61],
          [1.441 * s, -0.732],
        ],
        0.097,
        rim,
        0.106,
      );
      line(
        [
          [0.947 * s, -1.46],
          [1.222 * s, -1.398],
          [1.177 * s, -1.106],
          [1.099 * s, -0.622],
          [1.248 * s, -0.577],
        ],
        0.047,
        worn,
        0.161,
      );
      // Folded ribbons flank the pointed mitre.
      line(
        [
          [0.097 * s, 0.224],
          [0.373 * s, 0.193],
          [0.503 * s, 0.378],
          [0.619 * s, 0.599],
          [0.823 * s, 0.636],
          [0.972 * s, 0.466],
          [0.851 * s, 0.29],
        ],
        0.083,
        rim,
        0.117,
      );
      for (let i = 0; i < 3; i++) bead(s * (1.065 + i * 0.097), -1.339 + i * 0.053, 0.068);
    }
    line(
      [
        [-1, 0],
        [0, 0.018],
        [1, 0],
      ],
      0.057,
      rim,
      0.209,
    );
    line(
      [
        [0, 0.014],
        [0, -1.59],
      ],
      0.039,
      worn,
      0.244,
    );
    line(
      [
        [-0.61, 0.161],
        [0.612, 0.161],
      ],
      0.042,
      shaded,
      0.152,
    );
    line(
      [
        [-0.571, 0.243],
        [0.526, 0.243],
      ],
      0.061,
      worn,
      0.142,
    );
    turn(0, -0.173 * r, r * 0.285, r * 0.591, r * 0.264, r * 0.358, rim, 6);
    turn(0, -0.173 * r, r * 0.591, r * 0.952, r * 0.358, r * 0.039, worn, 6);
    line(
      [
        [0, 0.287, 0.412],
        [0, 0.586, 0.519],
        [0, 0.932, 0.212],
      ],
      0.036,
      rim,
    );
    for (const h of [0.37, 0.527, 0.692]) bead(0, h, 0.039, worn, h > 0.6 ? 0.437 : 0.474);
    // Left half. The staff curves around the open bow of the key.
    line(
      [
        [-0.177, -1.145],
        [-0.722, -0.426],
        [-0.79, -0.34],
        [-0.734, -0.23],
        [-0.586, -0.267],
        [-0.641, -0.342],
      ],
      0.043,
    );
    line(
      [
        [-0.732, -0.883],
        [-0.181, -0.379],
        [-0.173, -0.273],
        [-0.253, -0.232],
        [-0.32, -0.311],
        [-0.259, -0.393],
      ],
      0.039,
      worn,
      0.293,
    );
    line(
      [
        [-0.672, -0.828],
        [-0.612, -0.924],
        [-0.542, -0.884],
      ],
      0.036,
      worn,
    );
    for (const s of sides) {
      line(
        [
          [-0.461, -0.307],
          [-0.461 + s * 0.106, -0.276],
          [-0.461 + s * 0.147, -0.144],
          [-0.461, -0.224],
        ],
        0.023,
        worn,
      );
      line(
        [
          [-0.417, -1.138],
          [-0.417 + s * 0.151, -1.024],
          [-0.417 + s * 0.047, -1.157],
        ],
        0.044,
        rim,
      );
    }
    bead(-0.424, -1.082, 0.058);
    // The raised foreleg, backward glance and separate tines are
    // readable at the oriel even within the small weathered relief.
    line(
      [
        [0.297, -0.628],
        [0.399, -0.661],
        [0.625, -0.637],
        [0.754, -0.608],
      ],
      0.125,
      rim,
      0.253,
    );
    line(
      [
        [0.307, -0.649],
        [0.246, -0.423],
        [0.289, -0.304],
        [0.401, -0.332],
        [0.498, -0.393],
      ],
      0.081,
      worn,
    );
    line(
      [
        [0.247, -0.702],
        [0.147, -0.841],
        [0.164, -1.079],
        [0.249, -1.108],
      ],
      0.043,
      worn,
    );
    line(
      [
        [0.385, -0.731],
        [0.303, -1.009],
        [0.337, -1.351],
        [0.289, -1.359],
      ],
      0.041,
      worn,
    );
    line(
      [
        [0.632, -0.679],
        [0.536, -0.781],
        [0.646, -0.976],
        [0.523, -1.119],
      ],
      0.045,
      worn,
    );
    line(
      [
        [0.727, -0.706],
        [0.789, -0.873],
        [0.758, -0.977],
      ],
      0.039,
    );
    line(
      [
        [0.752, -0.603],
        [0.867, -0.48],
      ],
      0.047,
    );
    for (const i of [0, 1]) {
      line(
        [
          [0.26 + i * 0.071, -0.304],
          [0.442 + i * 0.136, -0.222],
          [0.713 + i * 0.093, -0.188],
        ],
        0.029,
        rim,
        0.253 + i * 0.064,
      );
      for (let j = 0; j < 3; j++)
        line(
          [
            [0.418 + j * 0.126, -0.25],
            [0.461 + j * 0.123, -0.12],
          ],
          0.021,
        );
    }
  });
}
function mask(x, y, z) {
  B(x - 0.153, y, z - 0.18, x + 0.153, y + 0.106, z + 0.159, bed);
  turn(x, y, z - 0.154, z + 0.089, 0.081, 0.147, ash, 9);
  for (const s of sides) {
    rod(v(x + s * 0.121, y - 0.089, z + 0.07), v(x + s * 0.012, y - 0.128, z + 0.041), 0.024, light);
    rod(v(x + s * 0.058, y - 0.088, z + 0.013), v(x + s * 0.058, y - 0.129, z + 0.013), 0.018, dark);
  }
  rod(v(x, y - 0.122, z + 0.042), v(x, y - 0.171, z - 0.044), 0.016, light, 5, 0.031);
  B(x - 0.054, y - 0.106, z - 0.096, x + 0.054, y - 0.082, z - 0.083, dark);
}
// The engaged buff drums rise a full metre above the parapet.
function shaft(s) {
  const x = s * 2.137,
    y = -1.183;
  for (let i = 0; i < 22; i++) {
    const a = landing + i * 0.349;
    turn(
      x,
      y,
      a,
      a + 0.342,
      0.456,
      0.456,
      cut([0x938571, 0xad9a82, 0xb09b7e, 0xbdaa90, 0xa99a85, 0xc2b49c, 0xa29883][(i * 3 + s + 1) % 7]),
    );
  }
  for (const [z, h, r, R] of [
    [0.08, 1.57, 0.562, 0.562],
    [1.57, 1.679, 0.562, 0.477],
    [1.679, 1.744, 0.488, 0.488],
    [1.752, 1.88, 0.51, 0.455],
    [8.929, 9.039, 0.511, 0.511],
    [9.049, 9.149, 0.489, 0.442],
    [9.149, 10.559, 0.441, 0.441],
    [10.559, 10.67, 0.466, 0.507],
    [10.671, 10.751, 0.501, 0.501],
    [10.749, 10.809, 0.513, 0.465],
  ])
    turn(x, y, z, h, r, R, z > 10.747 ? lead : z > 8.579 ? honey : ash);
  for (let j = 0; j < 8; j++) {
    const a = (j * tau) / 8,
      u = v(Math.cos(a), Math.sin(a));
    place(v(x, y).add(u.cross(Z).scale(0.426)), u, () => {
      B(-0.126, -0.007, 9.279, 0.126, 0.049, 10.328, bed);
      for (const t of sides) pole(t * 0.147, -0.033, 9.179, 10.299, 0.031, light, 6);
      arch(0, -0.073, 10.269, 0.145, 0.214, 0.035, 0.093, light, 10, 0.51);
      for (const k of sides) {
        const points = [
          [0.002, 10.373],
          [0.044, 10.343],
          [0.041, 10.307],
          [0.094, 10.326],
          [0.112, 10.284],
        ];
        chain(
          points.map(([x, h]) => v(k * x, -0.082, h)),
          0.013,
          ash,
          5,
        );
        turn(k * 0.147, -0.033, 10.247, 10.311, 0.041, 0.053, honey, 6);
      }
    });
  }
}
function oriel() {
  // Two centre lights and a separate angled light on either side.
  for (const [x, y, u, w, n] of [
    [-0.747, -1.825, 0.747, -1.825, 2],
    [-1.584, -1.444, -0.747, -1.825, 1],
    [0.747, -1.825, 1.584, -1.444, 1],
  ]) {
    along(x, y, u, w, (len) => {
      B(0, -0.056, 5.435, len, 1.244, 5.978, honey);
      windowBay(opening(len / 2, len / 2, 5.969, 8.582, n, 'oriel'), 18 + n, 0.96);
      for (const [a, b, d, m] of [
        [5.51, 5.599, 0.125, ash],
        [5.61, 5.66, 0.142, lead],
        [8.631, 8.921, 0.069, honey],
        [8.924, 8.971, 0.117, light],
        [8.971, 9.023, 0.149, bed],
        [9.024, 9.06, 0.151, lead],
        [9.06, 9.35, 0.058, ash],
        [9.355, 9.638, 0.064, honey],
        [9.643, 9.81, 0.081, ash],
        [9.808, 9.872, 0.122, light],
        [9.87, 9.916, 0.14, lead],
      ])
        B(-0.029, -d, a, len + 0.029, 0.987, b, m);
    });
  }
  B(-0.48, -1.965, 9.159, 0.48, -1.57, 10.108, ash);
  B(-0.537, -1.994, 10.09, 0.537, -1.606, 10.158, lead);
  // A stepped drip mould goes up over the escutcheon, including the
  // returns to the sloping lead cap on each side of the cant.
  for (const side of sides) {
    const line = [
      v(0, -1.999, 10.176),
      v(side * 0.491, -1.999, 10.176),
      v(side * 0.497, -1.997, 9.971),
      v(side * 0.588, -1.984, 9.922),
      v(side * 0.754, -1.979, 9.926),
      v(side * 1.317, -1.732, 9.888),
      v(side * 1.648, -1.636, 9.862),
    ];
    chain(line, 0.049, dark, 7);
    chain(
      line.map((p) => p.add(v(0, -0.024, -0.053))),
      0.021,
      bed,
      6,
    );
    chain(
      line.map((p) => p.add(v(0, -0.014, 0.046))),
      0.031,
      lead,
      6,
    );
    for (const h of [9.597, 9.756, 9.929]) {
      turn(side * 0.96, -1.91, h, h + 0.092, 0.064, 0.078, bed, 6);
    }
    // Small flanking leaves below the label stop.
    for (let i = 0; i < 4; i++) {
      const x = side * (0.096 + i * 0.072);
      rod(v(x, -1.997, 9.944), v(x + side * 0.065, -2.043, 10.014 + 0.034 * (i % 2)), 0.039, bed, 6, 0.017);
    }
  }
  arms(0, -1.981, 9.769, 0.338, bed);
  for (const s of sides) {
    const x = s * 1.691;
    B(x - 0.173, -1.511, 5.381, x + 0.173, 0.117, 9.905, honey);
    B(x - 0.159, -1.534, 5.81, x + 0.159, -1.365, 8.637, ash);
    shaft(s);
  }
  B(-1.807, -0.353, 5.484, 1.807, 0.151, 9.893, dark);
  B(-1.858, -1.805, 9.756, 1.858, 0.124, 9.817, lead);
}
export function portal() {
  const z = landing + 2.542;
  // Rear rebate and head immediately behind the archivolt.
  for (const s of sides) {
    B(s * 1.19, 0.082, 0.11, s * 1.97, 0.36, 4.79, ash);
    B(s * 1.172, 0.052, landing, s * 1.242, 0.224, z, bronze);
    B(s * 1.52, -1.324, 0.073, s * 2.18, 0.172, 5.522, ash);
    for (let i = 0; i < 8; i++)
      B(
        s * 1.47,
        -1.351,
        landing + i * 0.32,
        s * 1.83,
        -1.267,
        landing + (i + 1) * 0.32 - 0.009,
        i % 3 === 0 ? honey : ash,
      );
    B(s * 1.396, -1.467, 0.041, s * 2.361, 0.21, 1.513, honey);
    mask(s * 1.923, -1.505, z + 0.032);
  }
  spandrel(0, 0.071, z, 1.183, 0.43, 4.82, 0.306, ash);
  arch(0, 0.015, z, 1.159, 0.427, 0.088, 0.196, bronze, 24);
  arch(0, 0.004, z, 1.254, 0.523, 0.163, 0.079, honey, 24);
  spandrel(0, -1.287, z, 1.488, 0.756, 5.47, 1.36, ash, 0.105);
  for (const [r, t, y, m] of [
    [1.372, 0.068, -1.331, bed],
    [1.426, 0.067, -1.372, light],
    [1.479, 0.104, -1.402, honey],
    [1.58, 0.038, -1.443, light],
    [1.616, 0.061, -1.392, bed],
    [1.672, 0.059, -1.471, ash],
    [1.726, 0.055, -1.515, light],
  ]) {
    arch(0, y, z, r, r - 0.73, t, 0.247, m, 32, 0.105);
    for (const s of sides) {
      const x = s * (r + t * 0.5);
      B(x - t * 0.53, y, 1.48, x + t * 0.53, -1.242, z, m);
      if (t > 0.062) {
        pole(x, y, 1.763, z - 0.154, t * 0.49, m, 8);
        for (const q of [1.755, z - 0.196, z - 0.112]) turn(x, y, q, q + 0.078, t * 0.7, t * 0.98, light);
      }
    }
  }
  for (const s of sides) {
    B(s * 1.37, -1.309, landing, s * 1.67, 0.089, z, ash);
    for (let k = 0; k < 8; k++)
      B(
        s * 1.359,
        -1.263,
        landing + k * 0.318,
        s * 1.402,
        0.034,
        landing + (k + 1) * 0.318 - 0.008,
        k % 2 ? ash : honey,
      );
    B(s * 1.47, -1.38, 1.52, s * 2.42, -1.122, 1.657, light);
  }
  for (const [h, y, m] of [
    [4.847, -1.54, ash],
    [4.934, -1.58, light],
    [5.026, -1.54, honey],
    [5.383, -1.63, light],
    [5.46, -1.681, bed],
  ])
    B(-2.274, y, h, 2.274, -1.204, h + 0.074, m);
  B(-1.952, -1.483, 4.923, 1.952, -1.079, 5.446, honey);
  B(-0.477, -1.67, 4.88, 0.477, -1.364, 5.534, bed);
  B(-0.396, -1.695, 4.949, 0.396, -1.627, 5.468, light);
  B(-0.341, -1.713, 5.001, 0.341, -1.621, 5.423, ash);
  for (const [i, word] of ['IOHANNES', 'STRACHAN', 'FUNDATOR', 'MDCCCLI'].entries())
    inscription(word, -0.287, -1.717, 5.326 - i * 0.092, 0.574, 0.066, bed);
  // Recesses of the portal spandrels, radial joints in the hood and the
  // small carved leaves on either side of the foundation inscription.
  for (const s of sides) {
    for (let j = 1; j < 8; j++) {
      const a = (j * Math.PI) / 16;
      const p = (r) => v(s * r * Math.sin(a), -1.519, z + (r - 0.73) * Math.cos(a) * (1 - 0.105 * Math.sin(a)));
      rod(p(1.728), p(1.779), 0.009, bed, 4);
    }
    const u = s * 1.668;
    for (let j = 0; j < 4; j++) {
      const p = (k, h) => v(u - k * s, -1.395, 4.755 - h);
      rod(p(0.031, 0.021), p(0.113 + j * 0.096, 0.335 - 0.074 * j), 0.034, bed, 6, 0.049);
      rod(p(0.113 + j * 0.096, 0.335 - 0.074 * j), p(0.184 + j * 0.096, 0.307 - 0.074 * j), 0.052, ash, 6, 0.014);
    }
    for (const h of [9.026, 9.45, 9.767]) {
      turn(s * 1.053, -1.865, h, h + 0.096, 0.079, 0.114, bed, 6);
      turn(s * 1.053, -1.865, h + 0.082, h + 0.219, 0.114, 0.067, lead, 6);
    }
    pole(s * 1.053, -1.865, 9.074, 9.908, 0.054, lead, 6);
  }
  // A set of recessed voussoirs returns into the thickness of the
  // entry. Thin lime joints pick up grazing light through the open door.
  const voussoirs = [0x675343, 0x614f42, 0x74614e, 0x64554a].map((c) => cut(c));
  for (let j = 0; j < 18; j++) {
    const pt = (t, r, y) => {
      const a = Math.PI * (t / 18 - 0.5);
      return v(r * Math.sin(a), y, z + (r - 0.735) * Math.cos(a) * (1 - 0.119 * Math.abs(Math.sin(a))));
    };
    const a = j + 0.012,
      b = j + 0.988;
    const tile = voussoirs[(j * 3) % 4];
    quad(pt(a, 1.366, -1.273), pt(a, 1.198, 0.039), pt(b, 1.198, 0.039), pt(b, 1.366, -1.273), tile);
    if (j % 3 === 0) rod(pt(a, 1.361, -1.27), pt(a, 1.194, 0.028), 0.007, bed, 4);
  }
  leaves();
  oriel();
  emitter(v(0, -0.677, 4.179), 4.1, 6.5, 0xffda99, 3);
}
// A segmented lime vault spans the walk between the two doors.
// Dress the intrados independently of the bright exterior stonework.
// Its spring steps down with the interior stair under the last ribs.
function vault() {
  const stone = [0x36312f, 0x38342f, 0x3a3332, 0x3e3732, 0x362f2c].map((c) => cut(c));
  const bays = [front + 0.307, 273.548, 276.647, 279.746, 282.845, 285.944, 289.043, 291.141];
  const point = (k, y, drop = 0) => {
    const spring = y <= 282.845 ? 3.752 : y < 285.944 ? 3.752 - (0.471 * (y - 282.845)) / 3.099 : 3.281;
    const angle = (k / 24 - 0.5) * Math.PI,
      u = Math.sin(angle);
    const h = (4.674 - spring) * Math.cos(angle) * (1 - 0.285 * Math.abs(u));
    return v(centre + u * 1.927, y, spring + h - drop);
  };
  for (let j = 1; j < bays.length; j++) {
    const a = bays[j - 1],
      b = bays[j];
    for (let k = 0; k < 24; k++) {
      quad(point(k, a), point(k, b), point(k + 1, b), point(k + 1, a), stone[(k * 3 + j) % 5]);
      if (k % 2 === 0) rod(point(k, a, 0.004), point(k, b, 0.004), k === 12 ? 0.039 : 0.008, dark, 5);
    }
    for (const s of sides) {
      const x = centre + 1.885 * s;
      for (let k = 0; k < 6; k++) {
        const z = 1.746 + k * 0.322;
        for (let i = 0; i < 4; i++) {
          const start = Math.max(0, i - (k % 2) * 0.35),
            stop = i === 3 ? 4 : i + 1 - (k % 2) * 0.35;
          B(
            x,
            a + 0.006 + ((b - a) * start) / 4,
            z,
            x + s * 0.11,
            a - 0.005 + ((b - a) * stop) / 4,
            z + 0.314,
            stone[(i + k + 3 * j) % 5],
          );
        }
      }
      for (const z of [2.117, 3.473]) B(x - s * 0.052, a, z, x + s * 0.111, b, z + 0.069, stone[2]);
    }
  }
}

export function passage() {
  const d = new Dice(1103);
  const rib = cut(0x423c37),
    stop = cut(0x514a44);
  const nosing = cut(0x68615b),
    paver = cut(0x55514d);
  const parchment = new M(0xb78b59, 1.115);
  vault();
  quadScreen();
  // A single stone field per level with true open stair nosings.
  for (const [from, to, h] of [
    [front + 0.342, descent, landing],
    [descent + count * tread, 291.161, base],
  ]) {
    const n = Math.ceil((to - from) / 0.851);
    B(centre - 1.843, from, h - 0.021, centre + 1.843, to, h + 0.004, dark);
    for (let i = 0; i < n; i++) {
      for (let j = -2; j <= 2; j++) {
        const x = centre + j * 0.733;
        B(
          x - 0.362,
          from + (i * (to - from)) / n + 0.004,
          h,
          x + 0.362,
          from + ((i + 1) * (to - from)) / n - 0.004,
          h + 0.011,
          cut(d.tint(0x554f48, 0.067)),
        );
      }
    }
  }
  for (let j = 0; j < count; j++) {
    const y = descent + tread * j,
      h = landing - (j + 1) * rise;
    B(centre - 1.933, y, base - 0.088, centre + 1.933, y + tread, h, paver);
    B(centre - 1.916, y, h - 0.048, centre + 1.916, y + tread + 0.016, h, nosing);
    B(centre - 1.91, y + tread - 0.034, h, centre + 1.91, y + tread - 0.006, h + 0.004, bronze);
  }
  for (const s of sides) {
    const x = centre + s * 1.825;
    B(x + s * 0.09, front + 0.323, 0.064, x + s * 0.482, 290.97, 4.814, grey);
    for (const [a, b] of [
      [front + 0.362, descent],
      [descent + count * tread, 291.264],
    ]) {
      const f = a < descent ? landing : base;
      for (const q of [f + 0.09, f + 0.246, f + 1.1, 3.62, 4.373])
        B(x, a, q, x + s * 0.207, b, q + 0.084, q > 3 ? rib : oak);
      B(x + s * 0.024, a, f, x + s * 0.129, b, f + 1.16, bronze);
      for (let u = a + 0.026; u < b - 0.509; u += 0.536)
        B(x + s * 0.009, u, f + 0.309, x + s * 0.026, u + 0.483, f + 1.063, new M(d.tint(0x563421, 0.061), 0.0218));
    }
    const hand = (u, h) => v(x - 0.147 * s, u, h + 0.916);
    chain(
      [
        hand(descent - 0.49, landing),
        hand(descent, landing),
        hand(descent + tread * count, base),
        hand(descent + tread * count + 0.49, base),
      ],
      0.038,
      oak,
      8,
    );
    for (let i = 0; i <= count; i += 2) {
      const p = hand(descent + i * tread, landing - i * rise);
      rod(p, p.add(v(s * 0.277, 0, -0.149)), 0.024, iron);
    }
  }
  for (let j = 0; j < 6; j++) {
    const y = 273.45 + j * 3.099,
      h = j < 3 ? landing : base;
    const spring = j < 4 ? 3.733 : 3.268;
    arch(centre, y, spring, 1.678, 4.584 - spring, 0.183, 0.237, rib, 20);
    arch(centre, y - 0.063, spring, 1.642, 4.55 - spring, 0.049, 0.339, stop, 20);
    for (const s of sides) {
      const x = centre + s * 1.798;
      pole(x, y + 0.115, h, spring, 0.127, rib);
      for (const z of [h + 0.167, spring - 0.219, spring - 0.113])
        turn(x, y + 0.115, z, z + 0.092, 0.153, 0.183, stop);
    }
    const yy = y - 0.978;
    pole(centre, yy, 4.373, 4.813, 0.037, bronze);
    turn(centre, yy, 4.227, 4.393, 0.193, 0.045, bronze);
    pole(centre, yy, 3.966, 4.227, 0.127, parchment, 8);
    turn(centre, yy, 3.907, 3.976, 0.067, 0.181, bronze);
    for (let i = 0; i < 6; i++)
      pole(
        centre + 0.129 * Math.cos((tau * i) / 6),
        yy + 0.129 * Math.sin((tau * i) / 6),
        3.963,
        4.237,
        0.011,
        iron,
        5,
      );
    emitter(v(centre, yy, 4.06), 4.67, 6.781, 0xffdaa1, 3);
  }
  B(centre - 2.18, front + 0.328, 4.678, centre + 2.18, 291.146, 4.801, bed);
}
