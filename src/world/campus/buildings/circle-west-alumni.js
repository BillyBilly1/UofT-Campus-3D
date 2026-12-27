// The old University Bookstore, now the Prichard Alumni House. Elias+
// documented the terrace and the glass awning. The three east dormers
// align with the middle three upper lights, not with the doors below them.
import { V } from '../../../engine/geometry/math.js';
import { M, group } from '../../../engine/geometry/context.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { alumni, landing } from '../../../simulation/campus/circle-west.js';
import { B, face, quad, rod, pole } from '../core/geometry.js';
import { Dice, emitter } from './design.js';
import { inscription } from '../../chinatown/buildings/dundas-inscriptions.js';
import { cityscapeRoof } from './context.js';
import {
  along,
  ash,
  brass,
  buff,
  frontOf,
  hedge,
  iron,
  lamp,
  lantern,
  lead,
  light,
  pale,
  panel,
  pane,
  room,
  sash,
  sides,
  skin,
  steps,
} from './circle-west-masonry.js';

const ashlar = new M(0xb7a68e, 0.0216),
  cap = new M(0x504d42, 0.373);
const steel = new M(0x868883, 0.457),
  maple = new M(0xbb742e, 0.0218);
const canopy = new M(0x87bac1, -8);
const slate = [0x556664, 0x606e6d, 0x515d5e, 0x627274].map((c) => new M(c, 0.196));
const glass = new M(0x97b0b1, -6),
  head = landing(alumni),
  sill = 8.719;

function entry() {
  const door = light(0, 2.186, head, 4.267);
  pane(door, 0.19, glass);
  B(-1.026, 0.67, 1.171, -0.411, 1.298, 1.324, lead);
  B(0.348, 2.717, 0.671, 1.101, 3.173, 1.829, new M(0x83563a, 0.0218));
  B(0.293, 2.697, 1.777, 1.163, 3.237, 1.856, brass);
  panel(0.409, 0.907, 2.663, 1.389, 1.608, new M(0x354153, 0.214));
  B(-1.06, 0.617, 3.932, -0.542, 0.873, 4.057, lamp);
  room(door, 2051, 0.211, 3.67, 'vestibule');
  for (const z of [head + 0.184, 1.821, 3.407]) B(-1.199, 0.713, z, 1.199, 0.771, z + 0.067, iron);
  for (const s of sides) {
    const x = s * 0.534;
    for (const i of [0.014, 0.894]) B(s * i, -0.148, head, s * (i + 0.173), 0.181, 3.529, maple);
    B(x - 0.529, -0.157, head, x + 0.529, 0.174, head + 0.281, maple);
    B(x - 0.534, -0.156, 3.038, x + 0.534, 0.187, 3.58, maple);
    for (const u of [-0.352, 0.352]) B(x + u - 0.016, -0.163, head + 0.277, x + u + 0.016, -0.054, 3.058, brass);
    for (const z of [1.369, 2.029]) rod(new V(s * 0.117, -0.139, z), new V(s * 0.117, -0.267, z), 0.021, brass, 7);
    pole(s * 0.117, -0.271, 1.365, 2.033, 0.023, brass, 7);
    for (const z of [1.138, 1.384]) rod(new V(s * 0.077, -0.117, z), new V(s * 0.077, -0.218, z), 0.038, iron, 7);
    const a = light(s * 2.153, 1.132, head + 0.102, 4.279);
    sash(a, 1334 + s, iron, 1, 3, -0.037, ash);
    for (const x of [1.33, 2.975]) B(s * (x - 0.205), -0.344, head, s * (x + 0.205), 0.089, 4.361, ashlar);
    B(1.101 * s, -0.347, head, 1.156 * s, 0.212, 4.286, brass);
    B(1.247 * s, -0.365, 1.51, 1.395 * s, -0.319, 1.834, iron);
    B(1.31 * s, -0.364, 2.417, 1.503 * s, -0.336, 2.542, pale);
    for (const z of [2.449, 2.472, 2.507]) B(1.349 * s, -0.372, z, 1.447 * s, -0.362, z + 0.007, lead);
    for (const z of [head + 0.306, 3.012]) B(0.19 * s, -0.171, z, 0.892 * s, -0.112, z + 0.027, brass);
    B(0.173 * s, -0.153, head + 0.306, 0.196 * s, 0.198, 3.036, iron);
    B(0.871 * s, -0.151, head + 0.306, 0.891 * s, 0.209, 3.036, iron);
    for (const z of [3.46, 3.511]) rod(new V(s * 1.409, -0.37, z), new V(s * 1.409, -1.383, z), 0.044, steel, 8);
    for (const y of [-0.58, -1.152]) rod(new V(s * 1.409, y, 3.411), new V(s * 1.409, y, 3.644), 0.032, steel, 7);
    B(s * 1.483, -1.413, 3.578, s * 1.495, -0.158, 3.61, steel);
  }
  B(-3.244, -0.419, 4.303, 3.244, 0.129, 4.727, buff);
  B(-3.306, -0.507, 4.714, 3.306, 0.228, 4.802, pale);
  B(-3.351, -0.522, 4.792, 3.351, 0.293, 4.871, cap);
  inscription('21', -0.224, -0.433, 4.358, 0.448, 0.296, lead);
  inscription('21', -0.233, -0.448, 4.373, 0.448, 0.29, new M(0xf3cc89, 0.376));
  B(-1.116, -0.176, 4.217, 1.116, 0.167, 4.312, brass);
  B(-1.554, -1.483, 3.544, 1.554, -0.174, 3.599, canopy);
  B(-1.564, -1.497, 3.539, 1.564, -1.478, 3.623, new M(0x427577, 0.456));
  for (let i = -16; i <= 16; i++) B(i * 0.074 - 0.008, -0.627, 3.479, i * 0.074 + 0.008, -0.174, 3.532, steel);
  B(-0.918, -0.573, 3.404, 0.918, -0.441, 3.477, lamp);
  emitter(new V(0, -0.77, 3.337), 5.44, 23, 0xffe0b6, 5);
}

function terrace() {
  steps(alumni, new M(0xb2a794, 0.0214));
  frontOf(alumni, () => {
    const d = new Dice(2182);
    // The south post and its light already exist in the planting layer.
    // Only supply its matching flared housing and cast-iron base here.
    lantern(7.368, -4.843, 0.109, 1.449);
    const post = new V(-7.363, -4.843);
    const at = (z) => post.add(Z.scale(z));
    rod(at(0.094), at(0.316), 0.234, iron, 9, 0.206);
    rod(at(0.312), at(0.632), 0.205, iron, 9, 0.121);
    rod(at(3.645), at(3.824), 0.115, iron, 8, 0.202);
    pole(post.x, post.y, 3.821, 3.922, 0.202, iron, 8);
    pole(post.x, post.y, 4.416, 4.48, 0.303, iron, 8);
    rod(at(4.477), at(4.683), 0.306, iron, 8, 0.067);
    pole(post.x, post.y, 4.678, 4.753, 0.029, iron, 6);
    for (let j = 0; j < 8; j++) {
      const dir = new V(Math.cos((j * Math.PI) / 4), Math.sin((j * Math.PI) / 4));
      rod(at(3.887).add(dir.scale(0.173)), at(4.442).add(dir.scale(0.272)), 0.016, iron, 4);
    }
    for (let j = 0; j < 5; j++)
      for (let i = -6; i <= 6; i++) {
        const a = i * 0.713 - 0.349,
          b = -3.323 + j * 0.634;
        face(new V(a, b, head + 0.009), X.scale(0.706), Y.scale(0.626), new M(d.tint(0xb3a799, 0.078), 0.0214));
      }
    for (const s of sides) {
      B(4.657 * s, -3.882, 0.089, 7.472 * s, 0.135, 0.797, ashlar);
      B(4.612 * s, -3.907, 0.741, 7.507 * s, -3.607, 0.844, buff);
      for (const i of [4.681, 7.442]) B(s * (i - 0.146), -3.84, 0.758, s * (i + 0.146), 0.111, 0.871, buff);
      hedge(s === 1 ? 5.02 : -7.184, s === 1 ? 7.184 : -5.02, -3.217, 119 + s, 0.537, 0.794);
      hedge(s === 1 ? 5.29 : -7.08, s === 1 ? 7.08 : -5.29, -1.969, 621 + s, 0.981, 0.791);
      const hand = s * 2.914;
      for (const [y, z] of [
        [-4.088, 0.446],
        [-2.676, head],
      ])
        pole(hand, y, z - 0.012, z + 0.889, 0.027, iron, 7);
      rod(new V(hand, -4.129, 1.335), new V(hand, -3.315, head + 0.886), 0.029, iron, 6);
      rod(new V(hand, -3.315, head + 0.886), new V(hand, -2.413, head + 0.886), 0.029, iron, 6);
      const ceramic = new M(0xe4e3d4, 0.214);
      for (const [u, v, z] of [
        [4.472, -4.76, 0.117],
        [2.193, -5.146, 0.118],
        [2.622, -3.128, head],
        [2.273, -1.773, head],
      ]) {
        const x = s * u;
        rod(new V(x, v, z), new V(x, v, z + 0.819), 0.297, ceramic, 16, 0.28);
        pole(x, v, z + 0.789, z + 0.866, 0.291, ceramic, 16);
        pole(x, v, z + 0.865, z + 0.883, 0.249, pale, 16);
        pole(x, v, z + 0.767, z + 0.792, 0.285, buff, 16);
        pole(x, v, z + 0.005, z + 0.061, 0.302, pale, 16);
      }
      const x = 3.333 * s;
      rod(new V(x, -0.97, head), new V(x, -0.97, head + 0.621), 0.203, iron, 8, 0.337);
      pole(x, -0.97, head + 0.582, head + 0.636, 0.341, lead, 8);
      pole(x, -0.97, head + 0.612, head + 1.674, 0.031, ash, 6);
      for (let i = 0; i < 44; i++) {
        const p = i < 29 ? 1.638 : 0.657;
        const x0 = x + d.sample(-0.201, 0.201),
          y0 = -0.971 + d.sample(-0.181, 0.181);
        const a = new V(x0, y0, head + p + d.sample(-0.078, 0.092));
        rod(
          a,
          a.add(new V(0.073, -0.071, d.sample(0.038, 0.192))),
          0.123,
          new M(i >= 29 && i % 3 === 0 ? 0xae514e : d.pick([0x344626, 0x506234, 0x667134]), 0.0217),
          4,
          0.028,
        );
      }
    }
  });
}

function elevation(w, n, principal, seed) {
  const h = w / 2,
    windows = [];
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * (principal ? 3.061 : (w - 0.887) / n);
    windows.push(light(x, 1.286, 5.268, 7.292));
    if (!principal) windows.push(light(x, 1.376, 1.448, 4.023));
  }
  const gates = [];
  if (principal) {
    for (const s of sides) {
      windows.push(light(s * 6.414, 2.233, 1.275, 4.051));
      gates.push(light(s * 2.153, 1.132, head + 0.102, 4.279));
    }
    gates.push(light(0, 2.186, head, 4.267));
  }
  skin(-h, h, -0.143, sill, ashlar, [...windows, ...gates]);
  for (const s of sides) {
    const inside = principal ? 3.171 : 0;
    B(inside * s, -0.053, 0.08, h * s, 0.182, 0.729, ash);
    B(inside * s, -0.098, 0.687, h * s, 0.152, 0.806, pale);
    B(inside * s, -0.082, 4.377, h * s, 0.173, 4.466, buff);
    B(inside * s, -0.107, 4.458, h * s, 0.129, 4.514, ash);
  }
  B(-h - 0.061, -0.134, 7.913, h + 0.061, 0.223, 8.612, buff);
  B(-h - 0.149, -0.173, 8.566, h + 0.149, 0.276, 8.682, ash);
  B(-h - 0.174, -0.205, 8.661, h + 0.174, 0.293, sill, cap);
  for (const [i, f] of windows.entries()) {
    const lower = f.low < 4.18;
    sash(f, seed + i, iron, 3, lower ? 3 : 6, -0.008, buff);
    if (principal && lower) {
      for (let j = 0; j < 22; j++) {
        const a = 2.594 + 0.061 * j;
        face(new V(f.x - f.r, 0.41, a), X.scale(2 * f.r), new V(0, -0.041, 0.048), new M(0x616d68, 0.259));
      }
      for (const z of [2.173, 3.02]) B(f.x - f.r, 0.146, z, f.x + f.r, 0.288, z + 0.048, iron);
    }
    const thickness = lower ? 0.064 : 0.052;
    for (const s of sides) B(f.x + f.r * s, -0.059, f.low, f.x + (f.r - thickness) * s, 0.23, f.z, iron);
    if (lower) B(f.x - f.r, -0.087, f.low - 0.071, f.x + f.r, 0.234, f.low + 0.033, iron);
  }
  if (principal) {
    entry();
    const name = 'J. ROBERT S. PRICHARD ALUMNI HOUSE';
    inscription(name, -7.502, -0.152, 8.088, 15.016, 0.371, cap);
    inscription(name, -7.531, -0.18, 8.124, 15.016, 0.371, new M(0xf3ca86, 0.321));
  }
}

// A hipped slate apron with three rows of broken vertical joints per metre.
// Dormers have cheeks and independent sash openings through the slate.
function mansard(w, n, retreat, seed) {
  const d = new Dice(seed + 6432),
    rise = 11.71 - sill;
  const centres = Array.from({ length: n }, (_, j) => (j - (n - 1) / 2) * 3.064);
  const point = (x, f) => new V(x, f * retreat - 0.039, sill + f * rise);
  for (let j = 0; j < 18; j++) {
    const low = j / 18,
      high = (j + 1) / 18;
    const width = (f) => w / 2 - f * retreat;
    const tiled = (l, r) => {
      let x = l;
      while (x < r - 0.008) {
        const next = Math.min(r, x + d.sample(0.322, 0.566));
        const a = point(Math.max(x, -width(low)), low),
          b = point(Math.min(next, width(low)), low);
        const c = point(Math.min(next, width(high)), high),
          e = point(Math.max(x, -width(high)), high);
        c.x = Math.max(c.x, e.x);
        if (e.x > width(high)) c.x = e.x = width(high);
        if (c.x < -width(high)) c.x = e.x = -width(high);
        quad(a, b, c, e, d.pick(slate));
        x = next;
      }
      if (j % 2 === 0) {
        const a = point(Math.max(l, -width(high)), high),
          b = point(Math.min(r, width(high)), high);
        if (b.x > a.x) face(a, b.sub(a), Z.scale(0.026), lead);
      }
    };
    let left = -width(low);
    for (const x of j >= 16 ? [] : centres) {
      tiled(left, x - 0.837);
      left = x + 0.837;
    }
    tiled(left, width(low));
  }
  for (const x of centres) {
    const a = light(x, 1.252, sill + 0.081, 11.123);
    skin(x - 0.843, x + 0.843, sill - 0.035, 11.391, lead, [a], 0.039);
    sash(a, seed + Math.round(x * 58), iron, 3, 6, 0, lead);
    for (const s of sides) {
      const u = x + s * 0.843;
      quad(new V(u, 0.027, sill), new V(u, 1.972, 11.391), new V(u, 0.027, 11.391), new V(u, 0.027, 11.391), slate[2]);
    }
    B(x - 0.942, -0.144, 11.314, x + 0.942, 1.984, 11.442, cap);
  }
}

export function prichard() {
  group('Prichard Alumni House / slate mansard and terrace');
  const p = [
    [544.5, -28.2],
    [544.47, -9.93],
    [515.58, -9.98],
    [515.62, -30.73],
    [541.42, -30.69],
    [541.41, -28.21],
  ];
  for (let i = 0; i < 6; i++)
    along(p[i], p[(i + 1) % 6], (w) => {
      elevation(w, [5, 8, 5, 7, 1, 1][i], i === 0, 331 + 27 * i);
      if (i < 4) mansard(w, i % 2 ? 5 : 3, 2.097, 913 + 31 * i);
    });
  // Return over the recessed south-east corner.
  const a = new V(541.37, -30.71, sill),
    b = new V(541.383, -28.222, sill),
    c = new V(544.5, -28.222, sill);
  const d = new V(542.41, -26.105, 11.71),
    e = new V(539.34, -28.59, 11.71);
  for (const [i, top] of [
    [0, d],
    [1, new V(542.38, -12.01, 11.71)],
    [2, new V(517.65, -12.054, 11.71)],
    [3, new V(517.721, -28.627, 11.71)],
    [4, e],
  ]) {
    rod(new V(...p[i], sill), top, 0.092, lead, 7);
  }
  quad(a, b, d, e, slate[0]);
  quad(b, c, d, d, slate[1]);
  cityscapeRoof([d, new V(542.38, -12.01), new V(517.65, -12.054), new V(517.721, -28.627), e], 11.71, lead);
  B(525, -23.5, 11.672, 527.86, -18.39, 12.164, ash);
  B(524.974, -23.569, 12.121, 527.941, -18.31, 12.233, lead);
  terrace();
}
