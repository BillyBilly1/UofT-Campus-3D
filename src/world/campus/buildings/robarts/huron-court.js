// Sussex Court, 21 Sussex Avenue. Figure 32 of the municipal heritage
// report shows the stone stair between three bay stacks. The filmed arch
// at right angles to that facade is the closed Huron service entrance.
import { M, group } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { sussexStair } from '../../../../simulation/campus/robarts-huron.js';
import { B, face, quad } from '../../core/geometry.js';
import { pane, room, arch, panel, stroke } from '../circle-west-masonry.js';
import { Dice } from '../design.js';
import {
  ivory,
  iron,
  zinc,
  brass,
  sill,
  stone,
  concrete,
  slate,
  east,
  west,
  south,
  north,
  entry,
  cut,
  wall,
  sign,
  intake,
  guard,
  downlight,
  edge,
  flue,
} from './huron-detail.js';
import { oriel } from './huron-joinery.js';

const brick = new M(0x985641, 0.0215),
  red = new M(0x8b4335, 0.0215);
const course = new M(0x9e5041, 0.0215),
  header = new M(0xb8b4a5, 0.0212);
const limestone = new M(0xc3b394, 0.0216),
  sand = new M(0xd6c8ac, 0.0212);
const sage = new M(0x9b9e80, 0.256),
  lightSage = new M(0xc5c5a8, 0.277),
  olive = new M(0x69705f, 0.34);
const cream = new M(0xcfcbb8, 0.236),
  graphite = new M(0x333638, 0.32),
  moss = new M(0x5e796d, 0.28);
const serviceGlass = new M(0x749797, -6),
  flashing = new M(0x4c4947, 0.307);
const ledge = 4.718,
  roofEdge = 17.326;
const levels = [4.973, 8.155, 11.338, 14.521];
const northFront = 377.244;
const salt = new M(0x745f50, 0.0216);

// Raised courses on a rusticated lower wall. Clip the shadow lips at
// window reveals instead of running lines over the glass.
function rustication(a, b, holes) {
  const cuts = holes.slice().sort((a, b) => a.x - b.x);
  for (const [i, z] of [
    0.36, 0.696, 1.033, 1.37, 1.708, 2.047, 2.384, 2.721, 3.058, 3.395, 3.732, 4.069, 4.406,
  ].entries()) {
    const paint = i === 0 ? salt : course;
    const high = z + 0.308;
    let left = a;
    const part = (x) => {
      if (x < left + 0.007) return;
      panel(left, x, -0.039, z, high, paint);
      face(new V(left, -0.039, z), new V(x - left, 0), new V(0, 0.045, -0.023), red);
      face(new V(left, -0.039, high), new V(x - left, 0), new V(0, 0.041, 0.009), paint);
    };
    for (const f of cuts) {
      if (f.low >= high || f.z + f.rise <= z) continue;
      const extra = f.rise ? 0.009 : 0.021;
      const projection = f.rise && z > f.z ? f.r * Math.sqrt(1 - ((z - f.z) / f.rise) ** 2) : f.r;
      part(f.x - projection - extra);
      left = f.x + projection + extra;
    }
    part(b);
  }
}

function lowerLevel(a, b, centres, seed, holes = [], vents = 0) {
  for (const [i, x] of centres.entries()) {
    holes.push(cut(x, 1.294, 2.393, 4.174, { trim: cream, count: 2, split: 3.642, depth: 0.131, use: 'office' }));
    if (i < vents) {
      holes.push(cut(x, 1.191, 0.224, 1.532, { empty: true }));
      intake(x, -0.046, 0.214, 1.214, 1.316, moss);
    } else {
      holes.push(
        cut(x, 1.175, 0.199, 1.538, {
          trim: moss,
          split: 0.916,
          depth: 0.19,
          room: 1.012,
          tint: serviceGlass,
          use: 'office',
        }),
      );
    }
    B(x - 0.77, -0.096, 1.568, x + 0.769, 0.031, 1.881, header);
    B(x - 0.786, -0.136, 2.268, x + 0.788, 0.013, 2.393, sand);
    B(x - 0.674, 0.071, 3.593, x + 0.674, 0.148, 3.69, cream);
    if ((seed + i) % 3 === 0) {
      B(x - 0.392, -0.318, 3.716, x + 0.392, 0.096, 4.158, sill);
      intake(x, -0.324, 3.733, 0.719, 0.371, stone);
    }
  }
  wall(a, b, -0.048, ledge, red, holes, seed);
  rustication(a, b, holes);
  B(a - 0.018, -0.149, ledge - 0.272, b + 0.018, 0.056, ledge - 0.034, cream);
  B(a - 0.031, -0.211, ledge - 0.044, b + 0.031, 0.142, ledge + 0.067, olive);
}

function archDoor() {
  const x = 370.153,
    w = 1.024,
    z = 2.635;
  const f = cut(x, w * 2, 0.184, z, { rise: 1.018, empty: true });
  // Fanlight and radial bars. Finish the recessed arch behind radiating
  // brick voussoirs and a shallow projecting keystone.
  pane(f, 0.157, new M(0x778888, -6));
  room(f, 2107, 0.178, 1.467, 'vestibule');
  arch(x, -0.096, z, w, 1.018, 0.146, 0.269, red, false, 16, red);
  const at = (angle, r, depth) => new V(x + r * Math.cos(angle), depth, z + r * Math.sin(angle));
  for (let k = 0; k < 15; k++) {
    const a = (k * Math.PI) / 15 + 0.008,
      b = ((k + 1) * Math.PI) / 15 - 0.008;
    const outer = k === 7 ? 1.566 : 1.414;
    const faceY = k === 7 ? -0.199 : -0.131;
    const p = at(a, 1.03, faceY),
      q = at(b, 1.03, faceY);
    quad(p, at(a, outer, faceY), at(b, outer, faceY), q, k % 3 ? course : red);
    quad(p, q, at(b, 1.03, 0.126), at(a, 1.03, 0.126), red);
  }
  for (let k = 1; k < 8; k++) {
    const a = (k * Math.PI) / 8;
    stroke(x, 0.133, z, x + w * Math.cos(a), z + 1.013 * Math.sin(a), 0.037, olive);
  }
  const door = new M(0xc3c2a7, 0.247);
  for (const dir of [-1, 1]) {
    const u = x + dir * 0.509;
    B(u - 0.496, 0.054, 0.17, u + 0.496, 0.192, z + 0.004, door);
    for (const [bottom, top] of [
      [0.391, 1.763],
      [1.968, 2.444],
    ]) {
      B(u - 0.379, 0.019, bottom, u + 0.379, 0.061, top, lightSage);
      B(u - 0.336, 0.012, bottom + 0.055, u + 0.336, 0.026, top - 0.055, door);
    }
    const j = x + dir * 0.118;
    B(j - 0.052, -0.019, 0.943, j + 0.052, 0.053, 1.208, olive);
    edge(j, -0.021, 1.19, j, -0.084, 1.159, 0.019, zinc);
    edge(j, -0.086, 1.159, j, -0.086, 0.992, 0.022, brass);
    edge(j, -0.083, 0.991, j, -0.019, 0.948, 0.019, zinc);
  }
  B(x - w, 0.011, z - 0.063, x + w, 0.068, z + 0.044, olive);
  B(x - w - 0.024, -0.163, 0.095, x + w + 0.028, 0.136, 0.198, header);
  B(x - 0.234, -0.439, 4.169, x + 0.237, -0.072, 4.302, graphite);
  downlight(x, -0.297, 4.174, 7.14, 23);
  return f;
}

function gasMeter() {
  const x = 363.982,
    mustard = new M(0xc2983f, 0.23);
  edge(x, -0.153, 0.222, x, -0.153, 0.837, 0.055, zinc);
  edge(x + 0.443, -0.002, 0.477, x + 0.443, -0.174, 0.477, 0.069, mustard);
  edge(x + 0.443, -0.174, 0.477, x + 0.297, -0.174, 0.654, 0.071, mustard);
  edge(x + 0.297, -0.174, 0.652, x + 0.297, -0.174, 0.927, 0.07, mustard);
  for (const u of [x, x + 0.298]) {
    edge(u, -0.157, 0.782, u, -0.157, 1.141, 0.098, zinc, 8);
    edge(u, -0.161, 0.907, u, -0.32, 0.907, 0.101, sill, 8);
    edge(u, -0.322, 0.907, u, -0.349, 0.907, 0.077, iron, 8);
  }
  edge(x, -0.167, 1.121, x + 0.293, -0.167, 1.121, 0.073, zinc);
  edge(x + 0.149, -0.167, 1.101, x + 0.149, -0.167, 1.543, 0.041, zinc);
  edge(x + 0.143, -0.047, 1.53, x + 0.143, -0.224, 1.53, 0.227, zinc, 12);
  edge(x + 0.14, -0.226, 1.535, x + 0.14, -0.263, 1.535, 0.168, sill, 12);
  edge(x - 0.173, -0.277, 1.543, x + 0.46, -0.277, 1.543, 0.023, iron);
}

function easternUpper() {
  const holes = [];
  for (const [i, z] of levels.entries()) {
    for (const x of [365.381, 367.779, 372.572, 374.97])
      holes.push(
        cut(x, 1.143, z + 0.454, z + 2.526, {
          trim: cream,
          split: z + 1.484,
          head: i === 3 ? header : null,
          fine: false,
        }),
      );
    holes.push(
      cut(370.153, 1.434, z + 0.034, z + 2.687, {
        count: 2,
        trim: cream,
        split: z + 2.096,
        room: 1.718,
        fine: false,
      }),
    );
    guard(369.292, 371.019, -0.232, z + 0.036, 1.012, graphite, 0.146);
    B(369.272, -0.266, z - 0.129, 371.027, 0.02, z + 0.03, header);
    for (const u of [369.329, 370.981]) edge(u, -0.247, z + 1.051, u, -0.014, z + 1.051, 0.027, graphite);
  }
  wall(363.271, northFront, ledge, roofEdge, brick, holes, 2101);
  for (const x of [363.413, 377.082]) B(x - 0.107, -0.122, ledge, x + 0.107, 0.049, roofEdge, red);
  const tag = 376.487;
  B(tag - 0.327, -0.227, 5.301, tag + 0.333, -0.181, 8.345, ivory);
  for (const z of [5.363, 8.278]) edge(tag - 0.406, -0.242, z, tag + 0.411, -0.242, z, 0.023, zinc);
  sign('21', tag, -0.238, 6.161, 0.605, 0.574, red);
  sign('SUSSEX', tag, -0.234, 5.829, 0.568, 0.127, red);
}

function huronEntrance() {
  east(308.043, () => {
    lowerLevel(363.271, northFront, [365.347, 367.736, 372.564, 374.954], 210, [archDoor()], 2);
    gasMeter();
    easternUpper();
    // Blue projecting square lantern by the corner.
    edge(376.717, -0.018, 4.098, 376.717, -0.694, 4.098, 0.042, iron);
    edge(376.717, -0.638, 4.064, 376.717, -0.638, 3.659, 0.033, iron);
    edge(376.717, -0.638, 3.631, 376.717, -0.638, 3.31, 0.215, new M(0x5ea7c8, -1.31), 4, 0.148);
    edge(376.717, -0.638, 3.659, 376.717, -0.638, 3.469, 0.12, iron, 4, 0.269);
    edge(376.717, -0.638, 3.316, 376.717, -0.638, 3.262, 0.145, iron, 4);
  });
  for (const y of [368.683, 371.543]) {
    for (const t of [y - 0.346, y + 0.346]) {
      edge(308.638, t, 0.167, 308.638, t, 0.971, 0.022, zinc);
      edge(308.638, t, 0.97, 308.638, t + (t < y ? 0.064 : -0.064), 1.026, 0.023, zinc);
    }
    edge(308.638, y - 0.295, 1.027, 308.638, y + 0.297, 1.027, 0.023, zinc);
  }
  B(308.024, 363.278, 0.119, 308.661, 377.465, 0.177, concrete);
}

function portal() {
  const s = sussexStair;
  const l = s.x - s.w / 2,
    r = s.x + s.w / 2;
  const last = s.y - s.count * s.run,
    top = 0.17 + s.count * s.rise;
  const cornice = 3.742;
  const openings = [
    cut(-s.x, s.w, 0.134, cornice, { empty: true }),
    entry(-292.574, 1.666, 0.178, 2.67, { trim: graphite, count: 2, split: 2.338 }),
  ];
  north(s.y, () => {
    wall(-293.984, -285.258, -0.053, ledge, limestone, openings, 212);
    // Split-face limestone, with alternating joints stopping at the
    // lintels and broad, flat stone returns to both jambs.
    const dice = new Dice(1213);
    for (let j = 0; j < 13; j++) {
      const z = 0.15 + j * 0.348;
      const runs = [
        [-293.981, -293.416],
        [-291.736, -r],
        [-l, -285.259],
      ];
      if (z >= 2.7) runs.splice(0, 2, [-293.98, -r]);
      if (z >= cornice) runs.splice(0, 2, [-293.98, -285.259]);
      for (const [a, b] of runs) {
        let x = a;
        while (x < b - 0.021) {
          const dx = dice.sample(0.893, 1.624);
          const stop = b - x - dx < 0.337 ? b : x + dx;
          const hue = new M(dice.tint(0xc2b79e, 0.081), 0.0216);
          const h = Math.min(z + 0.331, ledge - 0.03);
          panel(x, stop - 0.012, -0.032, z, h, hue);
          face(new V(x, -0.032, z), new V(stop - x - 0.012, 0), new V(0, 0.037, -0.019), limestone);
          x = stop;
        }
      }
    }
    B(-r - 0.143, -0.123, cornice, -l + 0.166, 0.156, cornice + 0.237, sand);
    B(-293.469, -0.111, 2.681, -291.663, 0.115, 2.819, sand);
    B(-293.976, -0.187, ledge - 0.156, -285.259, 0.097, ledge + 0.109, sand);
    const gable = new V(-289.663, -0.087, 5.472);
    quad(new V(-293.968, -0.087, ledge + 0.108), new V(-285.281, -0.087, ledge + 0.108), gable, gable, sand);
    for (const x of [-293.97, -285.28]) stroke(x, -0.142, ledge + 0.153, -289.663, 5.483, 0.067, header, 0.143);
    // University plaque on the right pier. Geometric crest and lettering.
    B(-287.638, -0.117, 2.275, -285.788, -0.042, 4.301, graphite);
    B(-287.647, -0.132, 1.944, -285.775, -0.054, 2.542, ivory);
    const indigo = new M(0x253759, 0.214);
    panel(-287.57, -285.859, -0.139, 2.594, 4.188, indigo);
    sign('U', -286.697, -0.152, 3.169, 0.607, 0.746, ivory);
    sign('TORONTO', -286.697, -0.154, 2.738, 1.373, 0.201, ivory);
    sign('SUSSEX COURT', -286.708, -0.151, 2.134, 1.651, 0.149, indigo);
    B(-292.709, -0.14, 3.037, -292.419, -0.055, 3.379, graphite);
    downlight(-292.562, -0.183, 3.043, 3, 4);
  });
  for (const x of [285.261, 293.98])
    B(x - 0.067, northFront - 0.018, 0.032, x + 0.067, s.y - 0.006, ledge, limestone);
  B(285.25, northFront - 0.012, ledge - 0.233, 293.993, s.y, ledge + 0.045, limestone);
  for (const x of [l, r]) {
    const left = x === l;
    B(x - (left ? 0.177 : 0), s.end - 0.05, 0.114, x + (left ? 0 : 0.177), s.y, cornice + 0.01, limestone);
    const u = x + (left ? 0.069 : -0.069);
    edge(u, s.y, 0.18 + s.rise + 0.86, u, last, 0.17 + s.count * s.rise + 0.866, 0.036, olive);
    edge(u, last, top + 0.866, u, s.end + 0.179, top + 0.863, 0.035, olive);
    for (const j of [0, 4, 8])
      edge(u, s.y - j * s.run, 0.179 + j * s.rise, u, s.y - j * s.run, 0.18 + j * s.rise + 0.91, 0.024, olive);
  }
  B(l, s.end - 0.046, cornice, r, s.y, cornice + 0.219, sand);
  for (let k = 0; k < s.count; k++) {
    const y = s.y - k * s.run,
      z = 0.17 + (k + 1) * s.rise;
    B(l, y - s.run, 0.119, r, y, z, stone);
    B(l, y - 0.093, z - 0.037, r, y + 0.016, z + 0.009, k === 0 ? brass : sand);
  }
  B(l, s.end - 0.061, 0.11, r, last, top, sill);
  north(s.end, () => {
    wall(
      -r,
      -l,
      top - 0.059,
      cornice,
      graphite,
      [entry(-s.x, 2.189, top, cornice - 0.022, { count: 2, trim: iron, split: 3.526, room: 2.713 })],
      211,
    );
    sign('21', -s.x, 0.069, 3.554, 0.224, 0.122, ivory);
  });
  downlight(s.x, s.end + 1.191, cornice, 4.7, 9);
  downlight(s.x, s.y - 0.649, cornice, 4.1, 7);
}

function bayZone(a, b, c, companions, crown, seed, centre = false) {
  north(northFront, () => {
    const holes = [cut(-c, 3.224, 4.938, 14.362, { empty: true })];
    for (const [j, z] of levels.entries()) {
      for (const x of companions) {
        const lower = centre ? z + 0.824 : z + 0.434;
        const upper = centre ? z + 2.201 : z + 2.524;
        holes.push(
          cut(-x, centre ? 0.544 : 1.278, lower, upper, {
            trim: cream,
            split: lower + (upper - lower) * 0.493,
            head: j === 3 ? header : null,
            fine: false,
            room: centre ? 1.011 : 1.672,
          }),
        );
      }
    }
    for (const x of crown)
      holes.push(cut(-x, 1.221, 14.979, 17.031, { trim: cream, head: header, split: 15.984, fine: false }));
    wall(-b, -a, ledge, roofEdge, brick, holes, seed);
    oriel(
      -c,
      1.218,
      3.224,
      1.37,
      4.945,
      14.355,
      [
        [5.615, 7.584],
        [8.797, 10.767],
        [11.979, 13.946],
      ],
      sage,
      lightSage,
      seed,
      { relief: true, shade: sage, hood: olive },
    );
    // Flat iron balcony above the uppermost oriel.
    B(-c - 1.918, -1.618, 14.323, -c + 1.918, 0.113, 14.528, olive);
    guard(-c - 1.821, -c + 1.82, -1.511, 14.52, 0.904, graphite, 0.167);
    for (const x of [-c - 1.819, -c + 1.82]) {
      edge(x, -1.511, 15.423, x, 0.001, 15.423, 0.031, graphite);
      for (let k = 0; k < 10; k++) {
        const v = -0.102 - k * 0.148;
        panel(x - 0.014, x + 0.014, v, 14.484, 15.437, graphite);
        face(new V(x, v - 0.014, 14.484), new V(0, 0.028), new V(0, 0, 0.953), graphite);
      }
    }
    for (const x of [-c - 0.627, -c + 0.637]) edge(x, -1.094, 4.905, x, -0.152, 4.533, 0.077, olive);
  });
}

function loggia(a, b, x, y, n) {
  const mid = -(a + b) / 2;
  north(y, () => {
    lowerLevel(a, b, [-mid - 0.927, -mid + 0.942], n);
    const holes = [];
    for (const [i, z] of levels.entries()) {
      const u = -mid + (n === 213 ? -0.895 : 0.896);
      const v = -mid + (n === 213 ? 0.936 : -0.917);
      holes.push(cut(u, 1.136, z + 0.149, z + 2.452, { trim: cream, split: z + 1.483, fine: false }));
      if (!i) holes.push(entry(v, 1.278, z + 0.014, z + 2.535, { trim: moss, wood: true, split: z + 2.169 }));
      else
        holes.push(
          cut(v, 1.278, z + 0.072, z + 2.465, { trim: i === 2 ? moss : cream, split: z + 1.599, fine: false }),
        );
      if (i === 1 || i === 3) intake(u, -0.09, z + 2.091, 0.534, 0.357, sill);
    }
    wall(a, b, ledge, roofEdge, brick, holes, n);
  });
  for (const x0 of [-b, -a]) B(x0 - 0.011, y, -0.051, x0 + 0.011, northFront, roofEdge, red);
  for (const [i, z] of levels.entries()) {
    const w = i === 3 ? 2.172 : 2.348;
    const out = i === 3 ? 378.501 : 378.704;
    B(x - w, y - 0.013, z - 0.241, x + w, out, z, cream);
    B(x - w - 0.055, out - 0.075, z - 0.221, x + w + 0.055, out + 0.095, z + 0.059, olive);
    north(out - 0.048, () => guard(-x - w + 0.042, -x + w - 0.042, 0, z, 0.978, graphite, 0.151));
    for (const s of [-1, 1]) {
      const px = x + s * (w - 0.042);
      const base = x + s * (w - 0.868);
      east(px, () => guard(northFront + 0.037, out - 0.041, 0, z, 0.978, graphite, 0.168));
      B(base - 0.091, y + 0.028, z - 0.473, base + 0.091, out - 0.136, z - 0.214, olive);
      edge(base, northFront + 0.011, z - 0.884, base, out - 0.231, z - 0.401, 0.082, olive, 4);
    }
    if (!i) downlight(x, out - 0.217, z - 0.249, 4.193, 4);
  }
}

function sussexFront() {
  north(northFront, () => {
    lowerLevel(-281.279, -270.18, [-279.144, -277.296, -274.371, -272.531], 214);
    lowerLevel(-308.043, -298.115, [-306.171, -304.305, -301.748, -299.912], 215);
    B(-300.707, -0.081, 1.644, -299.831, -0.03, 2.183, cream);
    intake(-303.092, -0.079, 0.34, 1.283, 0.653, moss);
  });
  bayZone(270.181, 281.279, 273.517, [277.299, 279.134], [272.609, 274.37], 2102);
  bayZone(285.256, 293.987, 289.652, [286.583, 292.629], [288.807, 290.602], 2103, true);
  bayZone(298.117, 308.041, 305.244, [299.914, 301.742], [304.368, 306.105], 2104);
  loggia(-285.256, -281.278, 283.245, 376.347, 213);
  loggia(-298.112, -293.984, 296.048, 376.306, 216);
  portal();
  B(270.177, 376.338, 0.105, 307.947, 380.922, 0.173, new M(0xb1aaa0, 0.0214));
  for (let x = 271.186; x < 307.944; x += 2.746) B(x, 377.298, 0.164, x + 0.014, 380.909, 0.182, sill);
  for (const x of [291.499, 293.693]) {
    edge(x, 378.656, 0.178, x, 378.656, 0.968, 0.052, zinc, 8);
    edge(x, 378.656, 0.942, x, 378.656, 1.022, 0.059, brass, 8);
  }
}

// The lane and south party wall are not visible in the frontal photo.
// Their returns, stair tower and lower roof outline follow the civic mesh.
function rearCourt() {
  const commons = new M(0x805746, 0.0215);
  const window = (u, w, a, b, n = 1) =>
    cut(u, w, a, b, { trim: n === 1 ? sage : cream, count: n, room: 1.183, fine: false, use: 'office' });
  south(363.272, () => {
    const holes = [];
    for (const x of [275.446, 279.017, 282.541, 285.097, 294.642, 297.218, 300.702, 304.568]) {
      holes.push(window(x, 1.276, 2.292, 4.122, 2));
      for (const z of levels) holes.push(window(x, 1.137, z + 0.476, z + 2.493));
    }
    holes.push(entry(289.676, 1.828, 0.178, 2.541, { trim: moss, count: 2, wood: true }));
    wall(273.564, 308.043, -0.043, roofEdge, commons, holes, 218);
    for (const x of [275.494, 279.031, 285.108, 293.938, 297.164, 302.785])
      intake(x, -0.023, 0.433, 1.187, 0.996, olive);
    for (const x of [276.852, 283.742, 295.939, 305.901]) {
      edge(x, -0.145, 0.387, x, -0.145, 17.41, 0.069, zinc, 8);
      for (let h = 1.203; h < 17; h += 2.387) B(x - 0.094, -0.226, h, x + 0.094, 0.014, h + 0.057, zinc);
    }
    B(273.582, -0.074, 4.53, 308.031, 0.02, 4.642, olive);
    B(288.289, -0.946, 2.611, 291.096, 0.017, 2.783, zinc);
    downlight(289.674, -0.372, 2.609, 3.6, 4);
    for (const z of [4.457, 7.668, 10.843, 14.058]) B(287.527, -0.259, z, 291.986, 0.016, z + 0.227, commons);
  });
  south(361.751, () =>
    wall(
      270.184,
      273.582,
      -0.06,
      roofEdge,
      commons,
      [
        entry(271.811, 1.183, 0.171, 2.743, { trim: moss }),
        ...levels.map((z) => window(271.816, 1.563, z + 0.771, z + 2.174, 2)),
      ],
      219,
    ),
  );
  east(273.569, () => wall(361.735, 363.285, -0.067, roofEdge, commons));
  west(270.177, () => {
    const holes = [];
    for (const [i, u] of [-375.016, -372.779, -368.697, -365.353].entries()) {
      holes.push(window(u, 1.308, 2.43, 4.183, 2));
      if (i !== 2) holes.push(window(u, 1.116, 0.242, 1.544));
      for (const z of levels) holes.push(window(u, i === 2 ? 1.756 : 1.193, z + 0.447, z + 2.414, i === 2 ? 2 : 1));
    }
    wall(-377.245, -361.741, -0.05, roofEdge, commons, holes, 220);
    B(-377.276, -0.173, 4.526, -361.679, 0.024, 4.697, cream);
    intake(-368.705, -0.066, 0.392, 1.672, 0.836, olive);
    for (const u of [-376.801, -370.679, -362.197]) edge(u, -0.147, 0.297, u, -0.147, 17.501, 0.056, zinc);
    B(-377.214, -0.153, ledge, -376.931, 0.059, roofEdge, red);
  });
}

function parapet(a, b, h) {
  B(a, -0.104, roofEdge - 0.088, b, 0.081, h, flashing);
  B(a - 0.03, -0.175, h - 0.056, b + 0.026, 0.109, h + 0.069, zinc);
  B(a, -0.137, roofEdge - 0.163, b, 0.071, roofEdge - 0.035, olive);
  for (let x = a + 0.163; x < b - 0.02; x += 0.423) panel(x, x + 0.019, -0.115, roofEdge, h - 0.055, zinc);
}

function towerRoof() {
  B(270.179, 363.264, 17.224, 308.032, 376.331, 17.398, slate);
  B(270.187, 361.763, 17.221, 273.597, 363.259, 17.401, slate);
  for (const [x0, x1, y] of [
    [270.178, 281.275, northFront],
    [281.275, 285.264, 376.347],
    [285.264, 293.987, northFront],
    [293.987, 298.114, 376.31],
    [298.114, 308.043, northFront],
  ]) {
    if (y > 377) B(x0, 376.303, 17.222, x1, y, 17.407, slate);
    north(y, () => parapet(-x1, -x0, y > 377 ? 18.322 : 17.798));
    if (y < 377) for (const x of [x0, x1]) B(x - 0.074, y, roofEdge - 0.032, x + 0.079, northFront, 18.319, flashing);
  }
  south(361.745, () => parapet(270.177, 273.583, 18.22));
  south(363.28, () => parapet(273.568, 308.043, 18.29));
  east(273.584, () => parapet(361.755, 363.273, 18.223));
  west(270.179, () => parapet(-377.224, -361.752, 18.319));
  east(308.044, () => parapet(363.271, northFront, 18.311));
  B(287.681, 370.537, 17.383, 291.754, 377.173, 19.182, brick);
  B(287.309, 368.732, 17.386, 291.163, 370.853, 19.168, brick);
  B(286.581, 367.071, 17.381, 292.152, 368.788, 19.165, brick);
  B(287.548, 370.402, 19.117, 291.899, 377.351, 19.293, header);
  B(287.191, 368.694, 19.095, 291.32, 370.817, 19.305, zinc);
  B(286.492, 366.948, 19.099, 292.271, 368.85, 19.274, zinc);
  north(377.176, () => intake(-289.642, -0.041, 18.522, 2.756, 0.369, olive));
  const tower = new M(0x7c4e3b, 0.0215);
  B(287.524, 363.081, 17.36, 292.021, 367.26, 24.081, tower);
  B(287.398, 362.951, 23.901, 292.143, 367.376, 24.124, header);
  for (const x of [287.568, 291.964]) B(x - 0.092, 363.019, 19.417, x + 0.089, 367.297, 23.866, red);
  north(367.266, () => intake(-289.803, -0.016, 21.431, 1.704, 1.487, olive));
  east(292.032, () => intake(365.153, -0.009, 21.041, 1.443, 1.337, zinc));
  south(363.075, () => intake(289.841, -0.029, 20.368, 2.043, 1.807, olive));
  for (const [x, y] of [
    [277.167, 368.787],
    [302.768, 370.472],
  ]) {
    B(x - 1.361, y - 0.793, 17.37, x + 1.305, y + 0.761, 18.457, olive);
    B(x - 1.439, y - 0.853, 18.448, x + 1.401, y + 0.863, 18.539, sill);
    for (const q of [x - 0.648, x + 0.638]) {
      edge(q, y, 18.529, q, y, 18.637, 0.553, iron, 10);
      edge(q, y, 18.627, q, y, 18.713, 0.117, zinc, 8);
      for (let a = 0; a < Math.PI - 0.01; a += Math.PI / 6)
        edge(
          q - 0.504 * Math.cos(a),
          y - 0.504 * Math.sin(a),
          18.654,
          q + 0.504 * Math.cos(a),
          y + 0.504 * Math.sin(a),
          18.654,
          0.023,
          zinc,
          4,
        );
    }
  }
  flue(284.477, 364.75, 17.394, 19.209, tower);
}

export function sussexCourt() {
  group('21 Sussex / Sussex Court, stone portal, sage oriels and Huron arch');
  huronEntrance();
  sussexFront();
  rearCourt();
  towerRoof();
}
