// 725 Spadina. Videowalk 2026-04-22 15:45:33, 466–522 s. The Spadina
// return is the OISE building. Low four/six-pane basement windows, three
// floors of pale stone surrounds, a recessed entrance and the unfenestrated
// brick wall towards the benches are separate from the Bloor classrooms.
import {
  B,
  M,
  v,
  rod,
  panel,
  lit,
  span,
  glazing,
  pewter,
  iron,
  oak,
  zinc,
  brass,
  stone,
  cream,
  paint,
  line,
  lead,
  ink,
  glass,
  outerGlass,
  quad,
  lights,
} from '../../spadina-link/detail.js';

const brick = new M(0x875044, 0.0215),
  facing = new M(0x955c4b, 0.0215),
  cap = new M(0x60534c, 0.36);
const cast = new M(0xcbb397, 0.0216),
  sand = new M(0xbba585, 0.0216),
  plaster = new M(0xbbad9e, 0.0214),
  blind = new M(0xa8b4af, 0.36);
const room = new M(0x414951, 0.37919),
  recess = new M(0x524740, 0.37912),
  mortar = new M(0xb39881, 0.19),
  gravel = new M(0x948378, 0.0214),
  alloy = new M(0xb1ada6, 0.53);
const shut = [
  [
    1, 0.54, 0.35, 0.88, 0.41, 0, 0.87, 0.56, 0.15, 0.26, 0.61, 0.76, 0.17, 0, 0.34, 0.83, 0.09, 0.61, 0.91,
    0.98,
  ],
  [0.09, 0, 0.8, 0, 0.12, 0.77, 0.34, 0.32, 0.81, 0.7, 0.08, 0.05, 0.1, 0.4, 0.16, 0.3, 0.18, 0.91, 0.37, 0.41],
  [
    0.6, 0.4, 0.17, 0.24, 0.92, 0.77, 0.32, 0.34, 0.4, 0.26, 0.1, 0.88, 0.09, 0.15, 0.9, 0.46, 0.33, 0.4, 0.14,
    0.31,
  ],
];
function condenser(x, z) {
  B(x - 0.404, -0.571, z, x + 0.404, 0.194, z + 0.462, pewter);
  B(x - 0.365, -0.578, z + 0.043, x + 0.365, -0.554, z + 0.432, ink);
  for (let j = 0; j < 10; j++)
    B(x - 0.364, -0.598, z + 0.046 + 0.038 * j, x + 0.367, -0.564, z + 0.062 + 0.038 * j, zinc);
  for (const p of [-0.28, 0.28]) rod(v(x + p, -0.423, z), v(x + p, 0.017, z - 0.303), 0.023, iron, 5);
}
function classroom(x, floor, i) {
  const z = [3.526, 7.606, 11.727][floor],
    h = z + 2.969,
    l = x - 0.899,
    r = x + 0.899;
  B(l - 0.183, -0.116, z - 0.233, l + 0.052, 0.302, z + 3.84, cast);
  B(l - 0.209, -0.144, z - 0.195, l - 0.134, -0.01, z + 3.842, sand);
  B(l + 0.018, -0.048, z - 0.211, r + 0.051, 0.247, z, cast);
  B(l - 0.031, -0.114, z - 0.105, r + 0.04, 0.071, z - 0.046, cap);
  B(l + 0.032, 0.034, h, r + 0.079, 0.183, z + 3.9, facing);
  B(l + 0.032, 0.013, h, r + 0.079, 0.192, h + 0.073, cap);
  B(l + 0.034, 0.114, z - 0.02, r + 0.083, 2.34, z + 0.011, plaster);
  B(l + 0.034, 0.114, h - 0.02, r + 0.083, 2.34, h + 0.01, lead);
  B(l + 0.008, 0.203, z, l + 0.053, 2.35, h, stone);
  B(r + 0.028, 0.195, z, r + 0.073, 2.35, h, stone);
  panel(l + 0.028, r + 0.083, 2.311, z, h, i < 9 ? room : recess);
  panel(l + 0.033, r + 0.056, 0.152, z, h, outerGlass);
  for (const a of [l + 0.059, r + 0.027]) B(a - 0.029, 0.056, z, a + 0.029, 0.204, h, zinc);
  B(l + 0.061, 0.058, z, r + 0.026, 0.179, z + 0.063, iron);
  const ac = (floor === 0 && (i === 0 || i === 4 || i === 18)) || (floor === 1 && i === 13);
  const u = z + (ac ? 0.493 : 0.462);
  if (ac || [2, 5, 8, 11, 13, 17, 19].includes(i)) B(l + 0.042, 0.071, u, r + 0.06, 0.173, u + 0.042, pewter);
  if (ac) condenser(x, z + 0.029);
  const shade = shut[floor][i];
  if (shade) {
    const bottom = h - (h - z - 0.222) * shade;
    panel(l + 0.083, r + 0.021, 0.538, bottom, h, i === 1 || i === 4 ? plaster : blind);
    panel(l + 0.083, r + 0.021, 0.497, bottom - 0.034, bottom, iron);
    if (floor === 0 && shade > 0.45)
      for (let s = bottom + 0.078; s < h; s += 0.096) panel(l + 0.085, r + 0.022, 0.531, s, s + 0.013, zinc);
  }
  if (!floor && shade < 0.7) {
    B(x - 0.618, 0.748, z + 0.49, x + 0.64, 1.42, z + 0.559, oak);
    for (const a of [x - 0.544, x + 0.53]) B(a, 0.812, z, a + 0.061, 1.35, z + 0.508, lead);
    if (i === 6 || i === 9 || i === 12) {
      B(x - 0.046, 1.061, z + 0.541, x + 0.09, 1.172, z + 0.861, pewter);
      B(x - 0.321, 1.088, z + 0.684, x + 0.334, 1.18, z + 1.152, ink);
    }
  }
}

function cellar(x, i) {
  const l = x - 0.704,
    r = x + 0.704,
    z = 0.482,
    t = 2.021;
  B(l - 0.033, -0.067, z - 0.096, r + 0.023, 0.187, z, stone);
  B(l, 0.028, z, r, 1.767, z + 0.037, sand);
  B(l, 0.024, t - 0.024, r, 1.775, t + 0.028, lead);
  panel(l, r, 1.748, z, t, room);
  panel(l, r, 0.096, z, t, glazing(-7));
  for (const a of [l, x - 0.024, r - 0.048]) B(a, -0.064, z, a + 0.048, 0.13, t, zinc);
  for (const y of [z, z + 0.514, z + 1.012, t - 0.058]) B(l, -0.071, y, r, 0.111, y + 0.054, zinc);
  for (const a of [l, r - 0.047]) B(a, 0.071, z, a + 0.047, 1.76, t, plaster);
  // Angled metal protection set across the low basement windows.
  for (let i = 0; i <= 23; i++) {
    const a = l + i * 0.058;
    for (const sign of [-1, 1]) {
      const stop = Math.min(t, z + (sign > 0 ? r - a : a - l) * 1.647);
      if (stop - z > 0.026)
        rod(v(a, -0.01, z), v(a + (sign * (stop - z)) / 1.647, -0.01, stop), 0.0045, zinc, 3);
    }
  }
  const lower = [0.791, 0.92, 0.671, 0.77, 1.097, 0.643, 0.871, 0.549, 0.83, 0.557, 0.94][i];
  // Retain the screened cellar openings in the walk. Return the
  // shade hem and low sill deep enough for the folded edge to be seen.
  B(l+.057,.149,z+.034,r-.056,.557,z+.088,cast);
  if(i!==2&&i!==9){
    B(l+.046,.624,lower-.027,r-.047,.701,lower+.018,cap);
    const q=[0,5,7,10].includes(i)?l+.118:r-.167;
    B(q,.386,z+.091,q+.041,.608,t-.031,alloy);
    B(l+.112,1.268,z+.049,r-.113,1.72,z+.206,i===4?oak:plaster);
    if(i===1||i===4||i===6||i===10)
      for(const p of [x-.37,x-.077,x+.227]) B(p,1.103,z+.092,p+.135,1.282,z+.312,pewter);
  }
  if (i === 2 || i === 9) {
    B(l + 0.028, 0.447, z, r - 0.026, 0.526, t, iron);
    for (let j = 0; j < 11; j++)
      B(l + 0.038, 0.391, z + 0.067 + j * 0.132, r - 0.04, 0.491, z + 0.108 + j * 0.132, pewter);
  } else {
    panel(l + 0.032, r - 0.026, 0.682, lower, t, i === 4 ? stone : blind);
    for (let a = lower + 0.121; a < t; a += 0.158) panel(l + 0.032, r - 0.026, 0.671, a, a + 0.018, zinc);
  }
}

function portal() {
  // Three stone returns, pale multi-light door, two-storey stair and
  // overlight. The glass sits behind the masonry, the collision is unchanged.
  B(-0.014, -0.176, 0.081, 3.611, 1.402, 0.206, stone);
  // B 508–514. The stair window and the horizontal stone voussoirs
  // project towards Spadina. Use the same curve for both offsets.
  const edge = (x) => 0.137 * Math.pow((x - 1.795) / 1.785, 2) - 0.254;
  for (let i = 0; i < 16; i++) {
    const a = -0.008 + i * 0.225,
      b = a + 0.225;
    for (const [z, h, r, d, m] of [
      [3.486, 4.146, 0, 1.411, sand],
      [4.146, 4.288, -0.054, 0.283, cast],
    ]) {
      const at = (x, t) => v(x, edge(x) + r, t);
      quad(at(a, z), at(b, z), at(b, h), at(a, h), m);
      quad(at(a, z), v(a, d, z), v(b, d, z), at(b, z), m);
      quad(at(a, h), at(b, h), v(b, d, h), v(a, d, h), m);
      if (i === 0) quad(at(a, z), at(a, h), v(a, d, h), v(a, d, z), m);
      if (i === 15) quad(at(b, z), v(b, d, z), v(b, d, h), at(b, h), m);
      if (i === 5 || i === 11)
        quad(
          v(a, edge(a) + r - 0.006, z),
          v(a + 0.012, edge(a) + r - 0.006, z),
          v(a + 0.012, edge(a) + r - 0.006, h),
          v(a, edge(a) + r - 0.006, h),
          mortar,
        );
    }
  }
  B(1.582, 0.452, 3.437, 1.984, 0.821, 3.493, iron);
  B(1.606, 0.474, 3.318, 1.961, 0.799, 3.446, cap);
  B(1.577, 0.445, 3.305, 1.991, 0.811, 3.351, ink);
  B(1.627, 0.49, 3.209, 1.929, 0.771, 3.31, lit.white);
  for (const x of [0.022, 3.221]) {
    B(x, -0.103, 0.192, x + 0.314, 1.378, 3.493, cast);
    B(x - 0.016, -0.126, 4.184, x + 0.332, 0.391, 15.83, sand);
    for (const z of [1.34, 2.519, 5.337, 7.259, 9.074, 11.092, 13.082])
      panel(x, x + 0.314, -0.134, z, z + 0.017, cap);
  }
  B(0.322, 1.377, 0.195, 3.224, 3.691, 0.239, lead);
  B(0.32, 1.349, 3.452, 3.259, 3.684, 3.505, plaster);
  panel(0.303, 3.232, 3.653, 0.186, 3.498, recess);
  B(0.59, 2.678, 0.229, 2.919, 2.746, 2.474, lead);
  // Three separate wire-glass openings in each leaf, with metal skirting,
  // stiles and the horizontal blind set behind the lower panes.
  for (const l of [0.349, 1.792]) {
    B(l, 1.029, 0.216, l + 1.431, 1.159, 0.535, paint.ivory);
    B(l, 1.029, 2.328, l + 1.431, 1.159, 2.475, paint.ivory);
    for (const x of [l, l + 1.175]) B(x, 1.029, 0.535, x + 0.256, 1.159, 2.328, paint.ivory);
    for (const z of [0.535, 1.152, 1.741]) {
      B(l + 0.256, 1.026, z - 0.012, l + 1.175, 1.147, z + 0.067, paint.ivory);
      panel(l + 0.254, l + 1.176, 1.116, z + 0.064, z + 0.61, glass);
      for (const x of [l + 0.246, l + 1.152]) B(x, 1.011, z + 0.021, x + 0.032, 1.119, z + 0.597, cast);
      if (z < 1.74) {
        panel(l + 0.266, l + 1.172, 1.374, z + 0.072, z + 0.605, ink);
        for (let j = 0; j < 12; j++)
          panel(l + 0.266, l + 1.169, 1.368, z + 0.089 + j * 0.041, z + 0.101 + j * 0.041, lead);
      }
    }
    const hinge = l < 1 ? l + 0.047 : l + 1.378;
    for (const z of [0.342, 1.131, 2.109]) rod(v(hinge, 1.006, z), v(hinge, 1.006, z + 0.156), 0.024, iron, 6);
  }
  B(1.574, 1.006, 1.018, 1.715, 1.041, 1.48, pewter);
  B(1.601, 0.957, 1.218, 1.682, 1.023, 1.383, ink);
  rod(v(1.641, 1.029, 1.113), v(1.641, 0.906, 1.113), 0.036, iron, 8);
  rod(v(1.641, 0.906, 1.113), v(1.855, 0.906, 1.113), 0.023, alloy, 8);
  for (const [x, z, w, h, m] of [
    [0.631, 2.106, 0.346, 0.186, paint.cream],
    [1.172, 1.864, 0.298, 0.143, paint.white],
    [2.101, 1.934, 0.338, 0.301, paint.white],
  ]) {
    panel(x, x + w, 1.096, z, z + h, m);
    panel(x + 0.01, x + w - 0.01, 1.093, z + h - 0.049, z + h - 0.017, paint.indigo);
    for (let i = 0; i < 3; i++)
      panel(x + 0.035, x + w - 0.018, 1.093, z + 0.02 + i * 0.021, z + 0.027 + i * 0.021, iron);
  }
  B(0.332, 1.019, 2.472, 3.229, 1.24, 2.555, paint.ivory);
  panel(0.367, 3.237, 1.109, 2.555, 3.494, glass);
  for (const x of [0.362, 1.196, 2.361, 3.179])
    B(x - 0.019, 1.051, 2.551, x + 0.019, 1.167, 3.445, paint.ivory);
  for (const z of [2.968, 3.405]) B(0.332, 1.041, z, 3.229, 1.191, z + 0.038, paint.ivory);
  line('725', 1.781, 1.054, 2.805, 0.611, 0.205, paint.white);
  line('SPADINA AVE', 1.781, 1.054, 2.635, 0.88, 0.076, paint.white);
  for (const y of [1.162, 1.332]) B(0.284, 0.417, y, 0.393, 0.615, y + 0.095, iron);
  panel(0.284, 3.24, 2.594, 4.175, 15.774, room);
  for (const x of [0.361, 1.078, 1.786, 2.47, 3.179])
    B(x - 0.034, 0.06, 4.267, x + 0.034, 0.237, 15.76, pewter);
  for (let j = 0; j < 4; j++) {
    const z = 4.275 + j * 2.821;
    panel(0.321, 3.224, 0.183, z, z + 2.822, outerGlass);
    B(0.313, 0.062, z, 3.241, 0.23, z + 0.072, zinc);
    B(0.326, 1.317, z, 3.223, 2.608, z + 0.194, plaster);
    rod(v(0.356, 1.21, z + 0.85), v(3.177, 1.21, z + 2.83), 0.038, iron, 7);
  }
  B(0.321, -0.041, 15.553, 3.271, 0.439, 15.927, cast);
  // Paved spur to the north/south path, and its expansion joints.
  B(-0.069, -4.409, 0.122, 3.676, 0.131, 0.198, plaster);
  for (const d of [1.578, 3.164]) B(-0.062, -d, 0.196, 3.642, -d + 0.012, 0.201, cap);
}

function siteSign() {
  // The white OISE directory and four sloped outdoor display boards.
  span([164.26, 585.69], [164.26, 584.16], (w) => {
    for (const x of [0.022, w - 0.052]) {
      B(x - 0.025, -0.046, 0.097, x + 0.032, 0.04, 1.99, iron);
      B(x - 0.104, -0.119, 0.114, x + 0.108, 0.138, 0.201, zinc);
    }
    B(0.045, -0.031, 0.412, w - 0.077, 0.039, 1.942, paint.white);
    for (const z of [0.385, 0.732, 1.598, 1.941]) B(0, -0.068, z, w - 0.031, 0.071, z + 0.041, zinc);
    line('UNIVERSITY OF TORONTO', w * 0.5, -0.047, 1.785, 1.296, 0.083, paint.indigo);
    line('ONTARIO INSTITUTE FOR', w * 0.5, -0.046, 1.341, 1.24, 0.074, ink);
    line('STUDIES IN EDUCATION', w * 0.5, -0.046, 1.22, 1.21, 0.078, ink);
    line('OISE', w * 0.5, -0.046, 1.039, 0.49, 0.103, ink);
    line('725 SPADINA AVE', w * 0.5, -0.048, 0.574, 1.167, 0.099, ink);
  });
  B(162.983, 564.896, 0.096, 163.697, 566.831, 0.553, gravel);
  B(162.969, 564.881, 0.491, 163.708, 566.826, 0.584, stone);
  for (const y of [565.076, 565.614, 566.078]) B(162.955, y, 0.356, 162.986, y + 0.09, 0.52, gravel);
  const poster = [new M(0x9b8fa5), new M(0xab95b7), new M(0xb1cada), new M(0xacc2d4)];
  for (const [index, [x, y, t]] of [
    [163.94, 559.35, 0.22],
    [164.01, 564.31, -0.08],
    [163.98, 570.38, 0.13],
    [164.08, 575.32, -0.17],
  ].entries()) {
    const p = (a, b, h) => v(x + t * a + 0.491 * b, y + a, h + 0.373 * b);
    rod(p(0, 0, 0.16), p(0, 0, 1.22), 0.038, iron, 7);
    for (const [a, b] of [[-0.65, 0.65]]) {
      quad(p(a, -0.541, 1.226), p(a, 0.541, 1.226), p(b, 0.541, 1.226), p(b, -0.541, 1.226), pewter);
      quad(p(a, -0.541, 1.225), p(b, -0.541, 1.225), p(b, 0.541, 1.225), p(a, 0.541, 1.225), iron);
      const tile = (l, r, z, h, m, off = 0.005) =>
        quad(p(l, z, 1.226 + off), p(l, h, 1.226 + off), p(r, h, 1.226 + off), p(r, z, 1.226 + off), m);
      tile(-0.642, 0.642, -0.533, 0.533, poster[index]);
      tile(0.397, 0.638, -0.531, 0.53, index < 2 ? paint.violet : paint.sky, 0.009);
      tile(0.416, 0.541, -0.391, -0.201, paint.white, 0.012);
      tile(0.476, 0.578, -0.335, -0.239, topTone(index), 0.014);
      for (const a of [-0.553, -0.072]) {
        let lines = (a < -0.5 ? [14, 16, 11, 5] : [17, 12, 18, 16])[index];
        for (let j = 0; j < lines; j++) {
          const z = 0.374 - j * 0.044;
          tile(a + (j + 1 === lines ? 0.167 : 0), a + 0.422, z, z + (j === 0 ? 0.021 : 0.012), ink, 0.014);
        }
      }
      if (index === 2) tile(-0.508, -0.136, -0.288, -0.125, paint.indigo, 0.015);
    }
  }
}
function topTone(i) {
  return i < 2 ? paint.maroon : paint.indigo;
}
// Cut the border into the different runs visible either side of the door.
// Local X runs south along this wall. Small fans of leaves soften the
// outline without creating instances of the same tall cylindrical shrub.
const shade = [0x334520, 0x455b27, 0x4d6025, 0x5d7635].map((c) => new M(c, -0.76));
function border(d, a, b, h) {
  let n = Math.ceil((b - a) / 0.54),
    dx = (b - a) / n;
  B(a, d - 0.623, 0.092, b, d + 0.42, 0.154, new M(0x403529));
  for (let i = 0; i < n; i++) {
    const x = a + dx * (i + 0.5),
      peak = h + 0.137 * Math.sin(i * 1.307) + 0.069 * Math.cos(i * 3.17);
    rod(v(x, d, 0.164), v(x + 0.061, d - 0.174, peak - 0.04), 0.543, shade[0], 6, 0.412);
    for (let j = 0; j < 6; j++) {
      const t = 5.17 * j + 0.935 * i,
        u = x + 0.309 * Math.cos(t),
        f = d - 0.366 + 0.269 * Math.sin(t),
        z = peak + 0.108 * Math.cos(t * 1.9);
      rod(v(x, d, 0.224), v(u, f, z), 0.161, shade[1], 4, 0.092);
      for (const m of [-1, 1]) {
        const k = v(u, f, z);
        quad(
          v(u - 0.084, f, z - 0.19),
          v(u + 0.097, f, z - 0.137),
          v(u + 0.087 * m, f - 0.129, z + 0.043),
          k,
          shade[2 + (j === 4)],
        );
        quad(
          k,
          v(u - 0.109 * m, f - 0.096, z - 0.114),
          v(u + 0.189 * m, f - 0.154, z - 0.072),
          v(u + 0.17 * m, f - 0.042, z + 0.089),
          shade[1 + (j === 1)],
        );
      }
    }
  }
}
function cycleRack(x, d) {
  B(x - 0.863, d - 0.916, 0.12, x + 0.843, d + 0.869, 0.166, gravel);
  for (const u of [x - 0.717, x + 0.717]) {
    B(u - 0.068, d - 0.728, 0.149, u + 0.068, d + 0.65, 0.193, lead);
    const loop = [
      [0.636, 0.228],
      [-0.493, 0.228],
      [-0.586, 0.29],
      [-0.599, 0.402],
      [-0.563, 0.479],
      [-0.076, 1.04],
      [0.018, 1.083],
    ];
    for (let i = 1; i < loop.length; i++)
      rod(v(u, d + loop[i - 1][0], loop[i - 1][1]), v(u, d + loop[i][0], loop[i][1]), 0.032, alloy, 8);
  }
  rod(v(x - 0.726, d + 0.02, 1.081), v(x + 0.726, d + 0.02, 1.081), 0.034, alloy, 8);
  for (const u of [x - 0.437, x - 0.139, x + 0.139, x + 0.437]) {
    rod(v(u, d + 0.016, 1.073), v(u, d - 0.368, 0.611), 0.013, pewter, 6);
    rod(v(u, d - 0.368, 0.611), v(u, d + 0.172, 0.611), 0.013, pewter, 6);
    rod(v(u, d + 0.172, 0.611), v(u, d + 0.018, 1.077), 0.013, pewter, 6);
  }
}
export function westWing(w) {
  const edge = 3.613,
    run = w - edge,
    dx = run / 20;
  portal();
  // Low windows are fewer than classroom stations, not a fourth tall rank.
  let cursor = edge;
  for (let i = 0; i < 11; i++) {
    const x = edge + (run * (i + 0.5)) / 11;
    B(cursor, 0.01, 0.13, x - 0.705, 0.302, 3.335, brick);
    B(x - 0.708, 0.012, 0.13, x + 0.708, 0.305, 0.482, brick);
    B(x - 0.708, 0.012, 2.014, x + 0.708, 0.305, 3.337, brick);
    cellar(x, i);
    cursor = x + 0.703;
  }
  B(cursor, 0.01, 0.13, w, 0.302, 3.335, brick);
  B(edge, -0.062, 3.295, w, 0.29, 3.415, cap);
  for (let f = 0; f < 3; f++) for (let i = 0; i < 20; i++) classroom(edge + (i + 0.5) * dx, f, i);
  for (let i = 0; i < 20; i++) {
    const x = edge + (i + 0.5) * dx;
    B(x + 0.933, -0.042, 3.361, 0.066 + x + dx - 1.028, 0.317, 15.773, cast);
  }
  B(edge - 0.082, -0.104, 3.334, edge + 0.213, 0.316, 15.841, cast);
  B(w - 0.201, -0.103, 3.326, w + 0.029, 0.28, 15.771, cast);
  B(0, 0.061, 15.531, w, 0.258, 16.035, brick);
  B(0, -0.213, 15.811, w, 0.261, 16.046, cap);
  for (const i of [1, 8, 16]) {
    const u = edge + i * dx;
    B(u - 0.148, -0.204, 2.966, u + 0.151, 0.073, 3.296, iron);
    B(u - 0.121, -0.246, 3.024, u + 0.122, -0.195, 3.173, pewter);
  }
  border(-0.636, 4.722, 7.436, 0.734);
  border(-0.86, 9.72, 17.13, 0.845);
  border(-0.69, 17.262, w - 3.611, 0.681);
  cycleRack(8.943, -2.408);
  condenser(5.179, 1.528);
  for (const x of [4.102, 4.48]) {
    rod(v(x, -0.01, 0.755), v(x, -0.249, 0.761), 0.067, iron, 8);
    rod(v(x, -0.213, 0.761), v(x, -0.246, 0.669), 0.089, brass, 8);
  }
}
export function blindCorner(w) {
  B(0, 0.008, 0.132, w, 0.236, 12.39, brick);
  B(0, -0.091, 0.144, w, 0.268, 0.285, cap);
  B(0, -0.187, 12.233, w, 0.299, 12.418, cap);
  // Very shallow, toothed vertical construction joint on the plain return.
  for (const x of [0.513, w - 0.477]) {
    B(x - 0.022, -0.018, 0.268, x + 0.019, 0.031, 12.219, cap);
    for (let j = 0; j < 47; j++)
      panel(x - 0.092, x + 0.109, -0.023, 0.357 + j * 0.241, 0.374 + j * 0.241, mortar);
  }
  border(-0.841, w - 2.818, w - 0.16, 0.846);
  border(-1.825, w - 2.311, w - 0.192, 0.761);
  cycleRack(w - 4.153, -1.928);
}
export function serviceEnd(w) {
  // At 471 s the wing steps south; four screened windows flank the inset steel door.
  const L = 7.536;
  B(L, -0.311, 0.11, L + 0.282, 0.347, 16.082, brick);
  const bands = [
    [
      0,
      L,
      0.213,
      [
        [2.75, 4.1, 0.636, 2.294],
        [5.69, 6.823, 0.637, 2.29],
        [5.656, 6.717, 8.781, 10.126],
        [5.656, 6.717, 12.632, 13.93],
      ],
    ],
    [
      L,
      w,
      -0.295,
      [
        [9.271, 10.914, 0.159, 2.683],
        [13.336, 14.551, 0.604, 2.289],
        [16.993, 18.169, 0.599, 2.278],
        [9.41, 10.557, 6.881, 9.823],
        [9.41, 10.557, 11.145, 14.221],
        [13.192, 14.151, 8.473, 9.573],
        [13.192, 14.151, 12.661, 13.787],
      ],
    ],
  ];
  for (const [a, b, d, opens] of bands) {
    const levels = [...new Set([0.108, 16.061, ...opens.flatMap((o) => o.slice(2))])].sort((x, y) => x - y);
    for (let i = 1; i < levels.length; i++) {
      const z = levels[i - 1],
        t = levels[i];
      let cursor = a;
      for (const [l, r, low, hi] of opens)
        if (low <= z && hi >= t) {
          if (cursor < l) panel(cursor, l, d, z, t, brick);
          cursor = r;
        }
      if (cursor < b) panel(cursor, b, d, z, t, brick);
    }
    B(a, d - 0.103, 15.809, b, d + 0.318, 16.07, cap);
    for (const [l, r, z, t] of opens) {
      if (z < 0.2) {
        B(l - 0.083, d - 0.104, z, r + 0.082, d + 0.282, t + 0.073, sand);
        B(l + 0.054, d - 0.11, z, r - 0.054, d - 0.073, t - 0.103, cap);
        B(l + 0.112, d - 0.138, z, r - 0.133, d - 0.082, t - 0.163, lead);
        B(l + 0.252, d - 0.236, 1.14, l + 0.453, d - 0.141, 1.202, pewter);
        continue;
      }
      lights(l, r, z, t, z < 1 ? 2 : 1, iron, d + 0.031, 1.27);
      B(l - 0.041, d - 0.133, z - 0.116, r + 0.045, d + 0.27, z, cast);
      if (z < 1)
        for (let j = 0; j < 15; j++) panel(l, r, d - 0.031, z + 0.081 + j * 0.102, z + 0.106 + j * 0.102, zinc);
      if (t - z > 2.5)
        for (let j = 1; j < 5; j++) panel(l, r, d + 0.028, z + j * 0.526, z + j * 0.526 + 0.03, pewter);
    }
  }
  B(4.411, -0.403, 3.484, 5.373, 0.26, 4.296, pewter);
  rod(v(4.901, -0.386, 3.91), v(4.901, -0.444, 3.91), 0.315, iron, 14);
  for (let i = 0; i < 9; i++) panel(4.684, 5.113, -0.459, 3.708 + i * 0.049, 3.722 + i * 0.049, zinc);
  for (const x of [4.55, 5.219]) rod(v(x, -0.347, 3.473), v(x, 0.177, 3.08), 0.034, iron, 6);
  rod(v(4.436, 0.091, 3.626), v(3.31, 0.088, 4.035), 0.036, ink, 7);
  rod(v(3.31, 0.088, 4.035), v(3.31, 0.076, 6.582), 0.036, ink, 7);
  B(9.946, -0.552, 4.427, 10.315, -0.238, 4.632, ink);
  B(10.013, -0.467, 4.393, 10.248, -0.307, 4.453, cream);
}
export { siteSign };
