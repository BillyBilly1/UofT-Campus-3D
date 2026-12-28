import {
  centre,
  landing,
  stair,
  count,
  rise,
  tread,
  base,
  front,
  lawn,
  bankLevel,
  borderLevel,
} from '../../../../simulation/campus/trinity.js';
import { block } from '../../../../engine/geometry/context.js';
import { Tree } from '../../landscape/grove.js';
import { Sugar, Elm, Linden } from '../../landscape/tree-sites.js';
import { prototype, softscapeBloom, hosta, tri } from '../botany.js';
import {
  B,
  M,
  X,
  Y,
  Z,
  v,
  place,
  rod,
  pole,
  arch,
  turn,
  chain,
  emitter,
  quad,
  face,
  iron,
  lead,
  ash,
  grey,
  bed,
  dark,
  light,
  Dice,
  tau,
  sides,
} from './stone.js';
import { blossom, yew, springGrass, border } from './blossom.js';
import { label } from '../design.js';
import { exposedAggregate, splitFace } from '../../../../engine/materials/masonry.js';

function lantern(x, y, z) {
  turn(x, y, z, z + 0.174, 0.172, 0.094, iron);
  const base = z + 1.712;
  pole(x, y, z + 0.151, base + 0.025, 0.056, iron, 9);
  for (const q of [z + 0.216, base - 0.251, base - 0.083]) turn(x, y, q, q + 0.071, 0.087, 0.073, lead);
  // The hexagonal lights have flared metal cheeks, a shadow band under
  // the cap and small curled stays. Keep their glow behind the frame.
  // Only the east globe is alight in the supplied daytime photograph.
  const opal = x > 0 ? new M(0xffdb91, 1.94) : new M(0xb1b6b9, 0.37939);
  turn(x, y, base, base + 0.0937, 0.078, 0.1796, iron, 6);
  turn(x, y, base + 0.092, base + 0.12, 0.2032, 0.1875, lead, 6);
  turn(x, y, base + 0.1165, base + 0.5817, 0.1691, 0.1892, opal, 6);
  for (let j = 0; j < 6; j++) {
    const a = (tau * j) / 6,
      p = (r, h) => v(x + r * Math.cos(a), y + r * Math.sin(a), base + h);
    rod(p(0.1708, 0.1077), p(0.1918, 0.5834), 0.0193, iron, 5);
    rod(p(0.191, 0.579), p(0.0622, 0.6973), 0.0201, lead, 5);
    chain(
      [
        p(0.0447, -0.1647),
        p(0.1288, -0.1165),
        p(0.1647, -0.0631),
        p(0.1813, 0.0272),
        p(0.1498, 0.0561),
        p(0.1226, 0.0184),
      ],
      0.0123,
      iron,
      5,
    );
  }
  turn(x, y, base + 0.572, base + 0.6009, 0.2085, 0.2356, iron, 6);
  turn(x, y, base + 0.5983, base + 0.7744, 0.2409, 0.0403, iron, 6);
  turn(x, y, base + 0.7577, base + 0.862, 0.0464, 0.0096, iron);
  emitter(v(x, y, base + 0.319), 6.1, x > 0 ? 7.43 : 4.32, 0xffd194, 2);
}

// The stone newels at the bottom of the steps carry a trefoil recess,
// a bell-shaped cap and a weathered foot. The lamps stand further back.
function newel(cx) {
  const cy = stair + 0.312;
  const stone = new Dice(cx < 0 ? 3323 : 5028);
  const weathered = (value) => new M(stone.tint(value, 0.064), splitFace);
  const brown = weathered(0x756754);
  const coal = weathered(0x47403b);
  const cap = new M(0x2c2e32, splitFace);
  const recess = new M(0x212421, 0.0212);
  const profile = [
    [-0.026, 0.449, brown],
    [0.196, 0.449, brown],
    [0.207, 0.446, coal],
    [0.226, 0.449, brown],
    [0.286, 0.449, brown],
    [0.358, 0.414, bed],
    [0.537, 0.414, weathered(0x76695b)],
    [0.546, 0.411, ash],
    [0.922, 0.413, weathered(cx < 0 ? 0x655346 : 0x51463d)],
    [0.935, 0.411, bed],
    [1.195, 0.416, coal],
    [1.303, 0.403, cap],
    [1.37, 0.384, cap],
    [1.388, 0.37, dark],
    [1.404, 0.384, dark],
    [1.442, 0.384, cap],
    [1.459, 0.412, bed],
    [1.531, 0.412, cap],
    [1.59, 0.399, dark],
    [1.678, 0.342, cap],
    [1.762, 0.331, cap],
    [1.794, 0.372, dark],
    [1.842, 0.372, cap],
    [1.858, 0.331, dark],
    [1.966, 0.331, cap],
    [2.031, 0.156, cap],
  ];
  // Each course has a small corner splay. The broader chamfers below
  // the bell leave enough room for the trefoil carved in the front stone.
  const point = ([z, r], i) => {
    const a = r - (z > 0.65 && z < 1.41 ? 0.073 : 0.031);
    const u = [-a, a, r, r, a, -a, -r, -r][i];
    const w = [-r, -r, -a, a, r, r, a, -a][i];
    return v(cx + u, cy + w, z);
  };
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8;
    for (let k = 1; k < profile.length; k++) {
      const a = profile[k - 1],
        b = profile[k];
      const m = i % 2 && k < 12 ? weathered(k < 8 ? 0x74675c : 0x3a3632) : b[2];
      quad(point(a, i), point(a, j), point(b, j), point(b, i), m);
    }
  }
  const peak = profile.at(-1);
  for (const indices of [
    [0, 1, 2, 7],
    [7, 2, 3, 6],
    [6, 3, 4, 5],
  ])
    quad(...indices.map((i) => point(peak, i)), cap);
  // Old blackened stone beside the recess. The stain runs further down
  // under the projecting drip and breaks at the thin horizontal joint.
  for (const s of sides) {
    const face = (u, z) => v(cx + s * u, cy - 0.417 - (u - 0.266) * 0.015, z);
    let a = 0.266;
    let h = stone.sample(0.721, 0.909);
    for (let j = 1; j <= 9; j++) {
      const b = a + 0.009;
      const k = Math.min(0.919, Math.max(0.621, h + stone.sample(-0.077, 0.071)));
      const l = face(a, h),
        r = face(b, k),
        L = face(a, 0.92),
        R = face(b, 0.92);
      quad(...(s > 0 ? [l, r, R, L] : [r, l, L, R]), weathered(j % 3 ? 0x423831 : 0x4a413d));
      a = b;
      h = k;
    }
  }
  for (const t of [-1, 1]) {
    const x = cx + 0.217 * t;
    B(x - 0.048, cy - 0.471, 0.42, x + 0.048, cy - 0.404, 1.191, bed);
    B(x - 0.069, cy - 0.491, 0.358, x + 0.069, cy - 0.405, 0.486, brown);
    B(x - 0.017, cy - 0.477, 0.501, x + 0.017, cy - 0.443, 1.164, brown);
  }
  // Cut a deep three-lobed panel into a dark weathering course. The
  // cusps return into the well beneath each of the two pointed hoods.
  const front = cy - 0.509;
  B(cx - 0.19, cy - 0.424, 0.469, cx + 0.19, cy - 0.412, 1.115, recess);
  B(cx - 0.157, cy - 0.429, 0.516, cx + 0.157, cy - 0.421, 1.082, brown);
  for (const z of [0.536, 0.923, 1.071]) B(cx - 0.351, cy - 0.436, z, cx + 0.351, cy - 0.414, z + 0.012, bed);
  B(cx - 0.31, cy - 0.448, 1.019, cx + 0.31, cy - 0.382, 1.393, recess);
  B(cx - 0.182, cy - 0.451, 1.038, cx + 0.182, cy - 0.445, 1.24, brown);
  arch(cx, front, 1.025, 0.196, 0.314, 0.067, 0.091, cap, 18, 0.42);
  arch(cx, front - 0.009, 1.022, 0.252, 0.371, 0.037, 0.108, dark, 18, 0.42);
  for (const s of sides) {
    const p = (u, h) => v(cx + s * u, front - 0.004, h);
    const path = [
      p(0.184, 1.026),
      p(0.18, 1.133),
      p(0.136, 1.176),
      p(0.094, 1.174),
      p(0.059, 1.152),
      p(0.087, 1.217),
      p(0.071, 1.264),
      p(0.04, 1.292),
      p(0, 1.311),
    ];
    chain(path, 0.021, brown, 6);
    for (let i = 1; i < path.length; i++) {
      const a = path[i - 1],
        b = path[i];
      quad(a, b, b.add(v(0, 0.046, 0)), a.add(v(0, 0.046, 0)), bed);
    }
    B(cx + s * 0.184, front, 0.964, cx + s * 0.273, cy - 0.421, 1.024, cap);
  }
  B(cx - 0.218, cy - 0.468, 0.471, cx + 0.218, cy - 0.401, 0.54, bed);
}

function raisedLawn(s) {
  const { near, high, far, inner, outer, run, toe, crest, fence, bed: foot, approach, wall } = lawn;
  const turf = new M(0x6e8829, 0.0217);
  const end = outer + run;
  const edge = (y) => end - (run * (bankLevel(inner, y) - toe)) / (crest - toe);
  const p = (x, y) => v(s * x, y, bankLevel(x, y));
  // All surfaces have an upward normal including the west return.
  const sheet = (a, b, c, d, m) => (s === 1 ? quad(a, b, c, d, m) : quad(b, a, d, c, m));
  // The lower verge rolls up to the planted border. Split the end
  // triangles along the exact change in slope used by borderLevel.
  const lower = (x, y) => v(s * x, y, borderLevel(x, y));
  const soil = new M(0x4b392e, 0.0217);
  const wedge = (a, b, c) => tri(a, s === 1 ? b : c, s === 1 ? c : b, turf);
  sheet(lower(fence, approach), lower(end, approach), lower(outer, foot), lower(inner, foot), turf);
  wedge(lower(fence, approach), lower(inner, foot), lower(fence, foot));
  wedge(lower(end, approach), lower(end, foot), lower(outer, foot));
  for (const [a, b, m] of [
    [fence, inner, turf],
    [inner, outer, soil],
    [outer, end, turf],
  ])
    sheet(lower(a, foot), lower(b, foot), lower(b, wall), lower(a, wall), m);
  // A retaining return carries the strip behind the clipped end of the coping.
  sheet(lower(inner, wall), lower(outer, wall), p(outer, near), p(inner, near), bed);
  for (const [a, b] of [
    [near, high],
    [high, far],
  ]) {
    sheet(p(inner, a), p(edge(a), a), p(edge(b), b), p(inner, b), turf);
    if (b === far) {
      const A = p(edge(a), a),
        B = p(end, a),
        C = p(end, far);
      tri(A, s > 0 ? B : C, s > 0 ? C : B, turf);
    } else sheet(p(edge(a), a), p(end, a), p(end, b), p(edge(b), b), turf);
    // A narrow green skirt closes the inside reveal and the tapered
    // return at either end of the retaining wall.
    sheet(p(inner, a), p(inner, b), v(s * inner, b, 0.082), v(s * inner, a, 0.082), turf);
  }
  sheet(v(s * inner, near, 0.089), v(s * edge(near), near, 0.089), p(edge(near), near), p(inner, near), bed);
  sheet(v(s * edge(near), near, 0.089), v(s * end, near, 0.089), p(end, near), p(edge(near), near), turf);
  for (let i = 0; i < 4; i++) {
    const x = outer + i * 0.415;
    const h = bankLevel(x, near) + 0.035;
    B(x * s, stair + 0.642, 0.121, (x + 0.408) * s, near + 0.014, h - 0.053, bed);
    B((x - 0.012) * s, stair + 0.604, h - 0.054, (x + 0.414) * s, near + 0.038, h, ash);
  }
}

// A utility cut visible in the Hoskin reference. The east end runs
// into the curb. Hairline fractures run downhill on the older west half.
function pavementRepairs() {
  const fill = new M(0x898784, exposedAggregate);
  const grout = new M(0x76746f, 0.0214);
  const joints = new Dice(321766);
  let a, b;
  for (let j = 0; j <= 51; j++) {
    const t = j / 51;
    const x = -0.765 + 3.137 * t;
    const u = v(x, 248.467 + 0.013 * t + joints.sample(-0.022, 0.021), base + 0.0031);
    const w = v(x + (j === 0 ? 0.036 : 0), 248.891 + 0.131 * t + joints.sample(-0.024, 0.018), base + 0.0031);
    if (j) {
      quad(a, u, w, b, fill);
      rod(a, u, 0.0038, grout, 3);
      rod(w, b, 0.0042, grout, 3);
    }
    a = u;
    b = w;
  }
  const fissure = (start, end, bends, width, drift) => {
    const [x, y] = start;
    const [dx, dy] = [end[0] - x, end[1] - y];
    const across = v(-dy, dx).scale(1 / Math.hypot(dx, dy));
    let prev = v(x, y, base + 0.002);
    for (let j = 1; j <= bends; j++) {
      const t = (j + joints.sample(-0.21, 0.23)) / bends;
      const next =
        j === bends
          ? v(...end, base + 0.002)
          : v(x + t * dx, y + t * dy, base + 0.002).add(across.scale(joints.sample(-drift, drift)));
      const w = across.scale(width * joints.sample(0.281, 1));
      quad(prev.sub(w), next.sub(w), next.add(w), prev.add(w), grout);
      prev = next;
    }
  };
  fissure([-2.371, 248.281], [2.372, 248.318], 59, 0.007, 0.013);
  fissure([-2.248, 248.286], [-1.94, 247.809], 13, 0.009, 0.042);
  fissure([-1.94, 247.809], [-1.876, 245.814], 31, 0.008, 0.038);
  fissure([-1.854, 246.388], [-2.373, 246.061], 11, 0.005, 0.029);
  fissure([-2.373, 250.889], [-0.39, 250.596], 26, 0.005, 0.024);
}

// Thin random-length limestone beds return to the ashlar beside the stair.
// Vertical joints in the coping have no relation to those in the five courses.
function retaining(s, granite) {
  const d = new Dice(s + 53379),
    start = 3.116;
  B(start * s, stair + 0.47, 0.081, lawn.outer * s, stair + 1.211, lawn.lip - 0.062, dark);
  const lay = (lo, hi, put) => {
    let a = start;
    while (a < lawn.outer) {
      let b = a + d.sample(lo, hi);
      if (b > lawn.outer - lo * 0.49) b = lawn.outer;
      const x = a * s,
        u = (b - 0.011) * s;
      put(Math.min(x, u), Math.max(x, u));
      a = b;
    }
  };
  let z = lawn.lip - 0.717;
  for (const height of [0.153, 0.119, 0.144, 0.132, 0.11]) {
    lay(0.298, 1.072, (a, b) => {
      const y = stair + d.sample(0.38, 0.437),
        top = z + height - 0.013;
      const m = new M(d.tint(d.pick([0x858476, 0x898678, 0x79786b, 0x716e63, 0x635f51]), 0.084), splitFace);
      B(a, y, z, b, stair + 0.489, top, m);
      const L = v(a + 0.006, y - d.sample(0.013, 0.023), z + height * d.sample(0.37, 0.64)),
        R = v(b - 0.007, y - d.sample(0.009, 0.024), z + height * d.sample(0.31, 0.58));
      quad(v(a, y, z), v(b, y, z), R, L, m);
      quad(L, R, v(b, y, top), v(a, y, top), m);
      tri(v(a, y, z), L, v(a, y, top), m);
      tri(R, v(b, y, z), v(b, y, top), m);
    });
    z += height;
  }
  lay(0.712, 1.838, (a, b) => {
    const y = stair + d.sample(0.334, 0.349);
    B(a, y, lawn.lip - 0.068, b, stair + 1.276, lawn.lip + 0.022, d.pick(granite));
    B(a + 0.012, y - 0.009, lawn.lip - 0.021, b - 0.005, y + 0.022, lawn.lip + 0.004, ash);
  });
}

export function approach() {
  const top = stair + count * tread;
  const granite = [0x9ba0a2, 0xa9abaa, 0xb5b7b5, 0x9b9e9f].map((c) => new M(c, 0.0212));
  place(v(centre, 0), X, () => {
    B(-2.54, 244.08, 0.104, 2.54, stair, base - 0.008, bed);
    // Broomed walk, sawn joints, narrow curb and a row of drainage slots.
    const walk = new Dice(96004);
    for (let j = 0; j < 4; j++) {
      const a = 244.08 + (j * (stair - 244.08)) / 4;
      const b = 244.08 + ((j + 1) * (stair - 244.08)) / 4;
      B(
        -2.373,
        a + 0.006,
        base - 0.016,
        2.373,
        b - 0.007,
        base,
        new M(walk.tint(0xa4a5a2, 0.031), exposedAggregate),
      );
      for (const s of sides) {
        B(2.381 * s, a + 0.004, base - 0.022, 2.562 * s, b - 0.004, base + 0.014, granite[(j + s + 1) % 4]);
      }
    }
    pavementRepairs();
    for (const s of sides) {
      B(1.796 * s, stair - 0.587, base - 0.009, 2.371 * s, stair - 0.364, base + 0.006, lead);
      for (let j = 0; j < 16; j++)
        B(
          (1.8 + 0.0356 * j) * s,
          stair - 0.575,
          base + 0.005,
          (1.813 + 0.0356 * j) * s,
          stair - 0.377,
          base + 0.013,
          iron,
        );
    }
    // The stone blocks break at different points from riser to riser.
    // Each nosing and its vertical face belong to the same slab.
    const courses = [
      [0.425],
      [-1.539, 0.771],
      [-0.745, 1.681],
      [-1.318, 0.586],
      [-0.334, 1.272],
      [-1.662, 0.029],
      [1.165],
      [-1.213, 0.486],
    ];
    for (let j = 0; j < count; j++) {
      const y = stair + j * tread,
        h = base + (j + 1) * rise;
      B(-2.475, y + 0.012, 0.091, 2.475, y + tread, h - 0.028, bed);
      const ends = [-2.475, ...courses[j], 2.475];
      for (let i = 1; i < ends.length; i++) {
        const a = ends[i - 1] + 0.007,
          b = ends[i] - 0.007;
        const slab = granite[(i + 3 * j + 1) % 4];
        B(a, y - 0.009, h - rise, b, y + 0.027, h - 0.029, slab);
        B(a, y - 0.021, h - 0.031, b, y + tread, h - 0.006, slab);
        B(a, y - 0.016, h - 0.009, b, y + tread, h, slab);
        quad(
          v(a, y - 0.021, h - 0.006),
          v(b, y - 0.021, h - 0.006),
          v(b, y - 0.016, h),
          v(a, y - 0.016, h),
          granite[2],
        );
        B(a, y - 0.012, h - 0.041, b, y, h - 0.031, bed);
      }
      B(-2.469, y + 0.024, h, 2.469, y + 0.035, h + 0.002, granite[0]);
    }
    B(-3.04, top, 0.068, 3.04, front, landing - 0.017, grey);
    // Return the west end of the landing to the single oak door.
    B(-4.232, front - 1.73, 0.087, -3.027, front, landing - 0.031, grey);
    for (let j = 0; j < 3; j++)
      B(-4.236, front - 1.73 + j * 0.574, landing - 0.038, -3.028, front - 1.162 + j * 0.574, landing, ash);
    for (const x of [-4.144, -3.526, -2.864]) pole(x, front - 1.661, landing, landing + 0.754, 0.037, iron, 7);
    for (const z of [landing + 0.284, landing + 0.636]) {
      B(-4.161, front - 1.684, z, -2.843, front - 1.64, z + 0.045, iron);
      B(-4.169, front - 1.678, z, -4.123, front - 0.091, z + 0.045, iron);
    }
    for (let j = 0; j < 16; j++) {
      const y = top + ((front - top) * j) / 16;
      for (let i = -3; i <= 3; i++)
        B(
          i * 0.865 - 0.43,
          y + 0.004,
          landing - 0.034,
          i * 0.865 + 0.43,
          y + (front - top) / 16 - 0.004,
          landing,
          new M((i + j) % 3 ? 0xb2a594 : 0xb6ab99, 0.0214),
        );
    }
    for (const s of sides) {
      raisedLawn(s);
      const x = 2.514 * s;
      B(s * 2.461, stair, 0.063, s * 3.041, top, landing, grey);
      B(s * 2.438, stair, landing - 0.147, s * 3.062, top, landing, ash);
      place(v(0, 0, 0.112), X, () => newel(2.794 * s));
      lantern(2.559 * s, top + 0.193, landing);
      for (let i = 0; i < 33; i++) {
        const y = top + 0.368 + i * 0.317;
        B(2.848 * s, y, landing, 2.879 * s, y + 0.032, landing + 0.774, iron);
        turn(2.864 * s, y + 0.016, landing + 0.731, landing + 0.827, 0.031, 0.004, iron, 4);
      }
      const u = 2.179 * s;
      for (const [y, h] of [
        [stair - 0.057, base],
        [top - 0.105, landing],
        [top + 0.763, landing],
      ]) {
        turn(u, y, h, h + 0.036, 0.093, 0.08, iron);
        turn(u, y, h + 0.036, h + 0.114, 0.053, 0.038, lead);
        for (const j of sides) pole(u + j * 0.058, y, h + 0.034, h + 0.05, 0.011, lead, 6);
      }
      for (const [y, h] of [
        [stair - 0.057, base],
        [top - 0.105, landing],
        [top + 0.763, landing],
      ])
        pole(u, y, h - 0.013, h + 0.946, 0.027, iron);
      chain(
        [
          v(u, stair - 0.137, base + 0.911),
          v(u, stair - 0.046, base + 0.982),
          v(u, top - 0.129, landing + 0.973),
          v(u, top + 0.758, landing + 0.973),
          v(u, top + 0.808, landing + 0.915),
        ],
        0.033,
        iron,
        8,
      );
      for (const z of [0.271, 0.624]) B(x - 0.026, 244.141, z, x + 0.026, stair, z + 0.045, iron);
      for (let i = 0; i < 70; i++) {
        const y = 244.16 + i * 0.161;
        B(x - 0.018, y, 0.144, x + 0.018, y + 0.033, 0.708, iron);
        turn(x, y + 0.017, 0.701, 0.776, 0.037, 0.005, iron, 4);
      }
      for (let j = 0; j < 5; j++) {
        const y = top + 0.174 + j * (s < 0 ? (front - 1.661 - top - 0.174) / 4 : 2.781);
        pole(2.864 * s, y, landing, landing + 0.754, 0.049, iron);
        if (j)
          for (const z of [landing + 0.284, landing + 0.636])
            B(
              s * 2.864 - 0.021,
              y - (s < 0 ? (front - 1.661 - top - 0.174) / 4 : 2.781),
              z,
              s * 2.864 + 0.021,
              y,
              z + 0.045,
              iron,
            );
      }
      retaining(s, granite);
    }
    const x = -6.981,
      y = 250.438;
    for (const s of sides) B(x + s * 1.291, y, 0.119, x + s * 1.291 + 0.071, y + 0.084, 1.773, iron);
    B(x - 1.477, y - 0.104, 0.759, x + 1.478, y + 0.043, 1.857, new M(0x233549, 0.239));
    B(x - 1.418, y - 0.117, 0.827, x + 1.42, y - 0.092, 1.788, new M(0xd5d5ca, 0.224));
    label('Trinity College', v(x, y - 0.142, 1.352), X, 2.343, 0.302, 0.019, new M(0x243140, 0.27));
  });
}

export function planting(g) {
  const d = new Dice(18621);
  const cherries = [8121, 4587].map((seed) => prototype(g, (fine) => blossom(seed, fine)));
  for (const [x, y, type, w, h] of [
    [711.738, 258.978, cherries[0], 1.237, 1.238],
    [720.543, 259.289, cherries[1], 1.338, 1.246],
    [710.481, 266.595, cherries[1], 1.436, 1.767],
    [723.706, 267.012, cherries[0], 1.613, 1.786],
    [704.7, 301.89, Elm, 0.864, 0.986],
    [719.74, 302.43, Linden, 0.716, 0.928],
    [698.76, 316.12, Sugar, 0.648, 0.778],
    [701.824, 331.06, Elm, 0.932, 1.153],
    [724.15, 332.18, Sugar, 0.738, 0.827],
  ]) {
    const ground = y < lawn.far ? bankLevel(Math.abs(x - centre), y) - 0.047 : 0.116;
    g.placements.push(new Tree(type, v(x, y, ground), d.sample(0, tau), w, h, 44));
    block(x - 0.114, y - 0.114, x + 0.114, y + 0.114);
  }
  // Uneven groups of dandelions at the edges of the walk. Leave a
  // clear strip around the granite, the two newels and the drains.
  const grass = [0, 1, 2].map((j) => prototype(g, (fine) => springGrass(j, fine)));
  const drift = new Dice(6711721);
  for (const s of sides) {
    const placeTuft = (x, y, z, i, r) =>
      g.placements.push(new Tree(grass[i], v(centre + s * x, y, z), drift.sample(0, tau), r, r, 11));
    for (let j = 0; j < 118; j++) {
      const x = drift.sample(3.176, 15.983),
        y = drift.sample(lawn.near + 0.16, lawn.far - 0.216);
      placeTuft(x, y, bankLevel(x, y) - 0.022, j % 9 === 4 ? 1 : 0, drift.sample(0.793, 1.236));
    }
    for (let j = 0; j < 27; j++) {
      const x = drift.sample(3.395, 10.642),
        y = drift.sample(246.846, 254.539);
      for (let i = 0; i < 7; i++) {
        const u = x + drift.sample(-0.581, 0.618);
        const d = y + drift.sample(-0.409, 0.34);
        if (d < 254.593)
          placeTuft(
            u,
            d,
            borderLevel(u, d) - 0.019,
            i === 0 ? 1 : i === 3 && j % 6 === 0 ? 2 : 0,
            drift.sample(0.782, 1.316),
          );
      }
    }
  }
  const hedge = prototype(g, yew);
  const trim = new Dice(45170);
  const shrub = (x, y, h) =>
    g.placements.push(new Tree(hedge, v(x, y, 0.126), trim.sample(0, tau), trim.sample(1.076, 1.401), h, 37));
  for (const side of sides) {
    for (let j = 0; j < 4; j++)
      shrub(centre + side * (5.358 + j * 0.945), 269.015 + trim.sample(-0.115, 0.11), trim.sample(1.277, 1.572));
    for (let j = 0; j < 3; j++)
      shrub(centre + side * (6.455 + j * 0.764), 263.217 + trim.sample(-0.127, 0.102), trim.sample(1.16, 1.351));
    for (let j = 0; j < 7; j++)
      shrub(centre + side * (10.795 + j * 1.007), 273.378 + trim.sample(-0.085, 0.115), trim.sample(0.86, 1.012));
    for (let j = 0; j < 5; j++)
      shrub(686.291 + j * 0.88, 261.856 + side * (2.362 + trim.sample(0.03, 0.189)), trim.sample(0.882, 1.137));
  }
  const kinds = [0xb33128, 0xf8dd7a, 0x8b68a0, 0xf2e7d5].map((c, i) =>
    prototype(g, (fine) => {
      const seed = new Dice(8261 + i);
      hosta(v(), seed, 0.781, fine, i % 3);
      for (let j = 0; j < 4; j++)
        softscapeBloom(v(seed.sample(-0.181, 0.181), seed.sample(-0.166, 0.166), 0.054), seed, 0.695, fine, c);
    }),
  );
  const borderTypes = [21, 22, 24, 27].map((seed) => prototype(g, (fine) => border(fine, seed)));
  const flower = (x, y, z, k) =>
    g.placements.push(new Tree(kinds[k], v(x, y, z), d.sample(0, tau), 1.33, d.sample(1.09, 1.48), 16));
  for (const s of sides) {
    for (let i = 0; i < 41; i++) {
      const offset = 3.634 + 0.663 * i + trim.sample(-0.211, 0.189);
      const p = v(centre + s * offset, stair + trim.sample(-0.435, 0.132), lawn.soil);
      const f = trim.sample(1.138, 1.841);
      g.placements.push(new Tree(trim.pick(borderTypes), p, trim.sample(0, tau), f, trim.sample(0.964, 1.583), 26));
    }
    for (let j = 0; j < (s < 0 ? 22 : 25); j++)
      flower(centre + s * 3.481, 260.883 + j * 0.368, 0.146, 2 + (Math.floor(j / 6) % 2));
    for (let j = 0; j < 33; j++) flower(centre + s * (3.316 + 0.361 * j), 292.644, 0.129, 3);
  }
}
