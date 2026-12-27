// No. 409 Huron. 2023 City heritage figures 9–14 resolve the basement,
// Dutch gable, three north services and the blue canopy. The flat-roof
// 1955 rear building is articulated separately from the older house.
import { B, V, M, X, Y, Z, turn, line, quad, panel, face, stroke, arch, group, red } from '../../robarts/sussex-detail.js';
import { ivory, zinc, iron, brass, sill, cut, entry, sign, guard, flue, downlight, intake } from '../../robarts/huron-detail.js';
import { houseWall as wall, segment, sash, cellar, pipe, meter, treads, sideGuard, jack, drip, wedge, hip, gableRoof,
  triangle, sheet, vent, grey, tar, wine, directions } from './fabric.js';
import { westPorches } from '../../../../../simulation/campus/quad-west.js';

const brick = red(0x954e3b);
const addition = red(0x855043);
const stretcher = red(0x814233);
const stone = new M(0x795c52, 0.0216);
const redstone = new M(0x9d6853, 0.0212);
const coping = new M(0x936b59, 0.0212);
const rain = new M(0x2c2726, 0.26);
const doors = new M(0x282321, 0.0218);
const cloth = new M(0x1d326d, 0.074);
const rope = new M(0xc5b68b, 0.21);
const cream = new M(0xd1c9b7, 0.162);
const amber = new M(0xb89240, 0.346);
const ironGrey = new M(0x6b6760, 0.33);
const cast = new M(0x6d6360, 0.0214);
const height = 8.167;
const extension = 10.294;
const w = 10.506;
const back = 28.084;
const joint = 12.581;

function lowerLights(x, v, z, width) {
  const a = x - width / 2;
  for (let i = 1; i < 3; i++) {
    const u = a + width * i / 3;
    B(u - 0.026, v + 0.116, z + 0.019, u + 0.024, v + 0.174, z + 0.584, iron);
  }
}
function airBox(x, y, z, width) {
  const a = x - width / 2, b = x + width / 2;
  B(a, y - 0.313, z, b, y + 0.219, z + 0.383, cream);
  intake(x - 0.073, y - 0.312, z + 0.023, width - 0.27, 0.334, zinc);
  B(b - 0.114, y - 0.325, z + 0.257, b - 0.037, y - 0.305, z + 0.312, ironGrey);
}
function stoneBase(span, holes, y = 0) {
  wall(0, span, 0.057, 1.815, stone, holes, 409, y);
  drip(0, span, y, 1.716, 0.073, 0.105, coping);
  drip(0, span, y, 1.818, 0.11, 0.086, redstone);
}
function front() {
  const left = 3.881, right = 7.899;
  const l = 4.805, r = 6.974;
  // The north and south apertures differ in width. The lowest third is
  // divided into three narrow lights in the later replacement frames.
  turn(0, 1.01, 0, () => {
    stoneBase(left, [cellar(1.842, 2.314, 0.229, 0.759, 2, zinc)]);
    jack(1.842, 0, 0.995, 1.907, wine, redstone, 0.479);
    wall(0, left, 1.815, height, brick, [
      cut(1.946, 2.304, 1.946, 3.948, { trim: iron, split: 2.536, drape: 'slat', room: 1.953 }),
      cut(1.946, 2.416, 5.267, 7.334, { trim: iron, split: 5.859, room: 1.97 }),
    ], 409);
    jack(1.946, 0, 3.948, 2.304, stretcher, redstone, 0.498);
    lowerLights(1.946, 0, 1.946, 2.304);
    lowerLights(1.946, 0, 5.267, 2.416);
    airBox(1.954, 0, 2.048, 0.643);
    B(0.273, -0.032, 2.052, 0.598, 0.033, 2.571, ivory);
    for (const z of [2.142, 2.287, 2.432]) panel(0.306, 0.564, -0.039, z, z + 0.038, wine);
    drip(0, left, 0, 5.121, 0.037, 0.069, brick);
    drip(0, left, 0, height - 0.197, 0.11, 0.156, doors);
    B(3.186, -0.113, 4.592, 3.298, 0.042, 4.755, ivory);
    line(3.194, -0.132, 4.637, 3.451, -0.431, 4.561, 0.055, cream);
  });
  const points = [[left, 1.01], [l, 0], [r, 0], [right, 1.01]];
  // Three visible faces of the brick oriel. The central window is square
  // headed with an exaggerated jack arch and one continuous pane.
  for (let i = 1; i <= 3; ++i) segment(...points[i - 1], ...points[i], (span) => {
    const centre = i === 2, u = span / 2, a = centre ? 1.226 : 0.847;
    stoneBase(span, [cellar(u, centre ? 1.151 : 0.868, 0.26, 0.741, centre ? 2 : 1)]);
    wall(0, span, 1.815, height, brick, [
      cut(u, a, 1.945, 3.972, { trim: doors, split: centre ? 2.361 : 2.694,
        room: centre ? 1.522 : 0.644, drape: centre ? 'curtain' : 'parted' }),
      cut(u, a, 5.353, 7.337, { trim: doors, split: centre ? 0 : 6.013,
        room: centre ? 1.522 : 0.644 }),
    ], 412 + i);
    for (const top of [3.972, 7.337]) jack(u, 0, top, a, stretcher, redstone, 0.486);
    drip(0, span, 0, 7.946, 0.171, 0.125, doors);
    drip(0, span, 0, 8.071, 0.228, 0.104, rain);
    B(-0.055, -0.078, 0.113, 0.046, 0.009, 1.703, stone);
  });
  turn(right, 1.01, 0, () => {
    const u = 9.11 - right;
    wall(0, w - right, 0.076, height, brick, [
      entry(u, 1.302, 1.536, 4.364, { wood: true, trim: doors, depth: 0.239, split: 3.922, room: 1.771 }),
      cut(u, 1.688, 5.267, 7.344, { trim: iron, split: 5.857, drape: 'parted' }),
    ], 419);
    lowerLights(u, 0, 5.267, 1.688);
    jack(u, 0, 7.344, 1.688, stretcher, redstone, 0.381);
    for (const k of directions) {
      const a = u + k * 0.747;
      B(a - 0.097, -0.092, 1.507, a + 0.094, 0.174, 4.453, wine);
      B(a - 0.124, -0.13, 4.323, a + 0.127, 0.148, 4.414, doors);
    }
    B(u - 0.957, -0.128, 4.397, u + 0.957, 0.087, 4.642, doors);
    B(u - 1.039, -0.237, 4.574, u + 1.039, 0.127, 4.668, rain);
    drip(u - 0.811, u + 0.811, 0, 3.913, 0.093, 0.087, doors);
    // Leaded glass, inset lower panels, notice and brass hardware.
    for (const k of directions) {
      const a = u + k * 0.418;
      B(a - 0.072, 0.153, 2.361, a + 0.073, 0.243, 3.934, doors);
      stroke(u, 0.143, 3.81, u + 0.222 * k, 3.416, 0.019, zinc);
      stroke(u + 0.222 * k, 0.143, 3.416, u, 3.021, 0.019, zinc);
    }
    B(u - 0.139, 0.093, 2.713, u + 0.142, 0.12, 3.097, cream);
    downlight(u, -0.313, 4.133, 3.817, 4.31);
  });
  // Small stepped roof, independent of the steep main hip.
  B(left - 0.113, -0.116, 8.132, right + 0.112, 1.522, 8.219, rain);
}
function dutchGable() {
  const centre = 5.872;
  turn(centre, 0.306, 0, () => {
    const y = 0, half = 1.943, z = 8.213, springing = 9.785;
    wall(-half, half, z, springing, brick, [
      cut(0, 2.618, 8.389, 9.312, { count: 3, trim: doors, bar: 0.063, split: 8.846, depth: 0.206, fine: true }),
    ], 450);
    jack(0, y, 9.312, 2.618, stretcher, redstone, 0.356);
    airBox(-0.815, 0, 8.434, 0.554);
    // Extrude the continuous three-lobed masonry profile, including the
    // rear face and coping. The two shoulder arcs meet a smaller crown.
    const points = [[-half, springing], [-half - 0.102, 9.916], [-1.737, 9.923]];
    for (let i = 1; i <= 9; ++i) {
      const a = Math.PI * 0.5 * i / 9;
      points.push([-0.602 - 1.135 * Math.cos(a), 9.923 + 1.285 * Math.sin(a)]);
    }
    for (let i = 1; i <= 16; ++i) {
      const a = Math.PI * i / 16;
      points.push([-0.602 * Math.cos(a), 11.208 + 0.498 * Math.sin(a)]);
    }
    for (let i = 1; i <= 9; ++i) {
      const a = Math.PI * 0.5 * i / 9;
      points.push([0.602 + 1.135 * Math.sin(a), 9.923 + 1.285 * Math.cos(a)]);
    }
    points.push([half + 0.102, 9.916], [half, springing]);
    const anchor = new V(0, y, springing), d = Y.scale(0.332);
    for (let j = 1; j < points.length; ++j) {
      const a = new V(points[j - 1][0], 0, points[j - 1][1]);
      const b = new V(points[j][0], 0, points[j][1]);
      quad(anchor, b, a, a, brick);
      quad(anchor.add(d), a.add(d), b.add(d), b.add(d), brick);
      quad(a, b, b.add(d), a.add(d), coping);
      stroke(a.x, -0.047, a.z, b.x, b.z, 0.105, rain, 0.431);
    }
    for (const k of directions) B(k * half - 0.042, -0.055, z, k * half + 0.052, 0.346, springing, brick);
    wedge(0, -0.061, 10.572, 0.187, 0.143, 0.34, redstone, 0.073);
    line(0, -0.013, 10.775, 0, -0.104, 10.775, 0.113, coping, 9);
    // Behind the stepped gable is a projecting attic, not a thin sign.
    for (const k of directions)
      B(k * 1.927 - 0.047, 0.303, z, k * 1.927 + 0.047, 4.339, springing, brick);
    B(-1.963, 0.297, 9.691, 1.969, 4.361, 9.799, tar);
  });
}
function awning() {
  const f = westPorches.mansion;
  treads(f, iron, sill);
  B(f.a, f.front, 0.07, f.b, f.rear - 0.013, f.top - 0.134, cast);
  for (const k of directions) {
    const u = 9.11 + k * 0.932;
    sideGuard(u, f.front, 0.906, f.top, iron, 0.949);
    for (let i = 0; i < f.count; i++) {
      const v = f.front - i * 0.308, z = f.top - i * f.rise;
      B(u - 0.018, v - 0.113, z - 0.011, u + 0.018, v - 0.08, z + 0.863, iron);
    }
    for (const v of [f.front - 2.155, f.front, 0.742]) {
      const z = v < f.front - 1 ? 0.215 : f.top;
      B(u - 0.063, v - 0.059, z, u + 0.063, v + 0.063, z + 1.094, iron);
      line(u, v, z + 1.097, u, v, z + 1.204, 0.086, rain, 8, 0.032);
    }
  }
  // Fabric barrel vault. Its pitched rear section flattens out over the
  // walk. Stainless ribs continue under the fabric and through the skirt.
  const frames = [[0.976, 3.564], [-0.423, 3.146], [-1.917, 2.842], [-3.366, 2.842], [-5.21, 2.842]];
  const section = [[-1.152, -0.39], [-1.152, 0]];
  for (let i = 1; i <= 18; i++) {
    const a = Math.PI * i / 18;
    section.push([-1.152 * Math.cos(a), 0.586 * Math.sin(a)]);
  }
  section.push([1.152, -0.39]);
  const p = (a, v, z) => new V(9.11 + section[a][0], v, z + section[a][1]);
  for (let i = 0; i < frames.length; i++) {
    const [v, z] = frames[i];
    for (let j = 1; j < section.length; ++j) {
      const a = p(j - 1, v, z), b = p(j, v, z);
      if (i) {
        const c = p(j, ...frames[i - 1]), d = p(j - 1, ...frames[i - 1]);
        quad(a, b, c, d, cloth);
        // The packet writer discards opposite, coplanar duplicates.
        // Give the dark inner lining an actual cloth thickness.
        const inner = q => new V(9.11 + (q.x - 9.11) * 0.988, q.y, q.z - 0.014);
        quad(inner(a), inner(d), inner(c), inner(b), cloth);
      }
      line(a.x, v, a.z - 0.022, b.x, v, b.z - 0.022, 0.019, rain, 5);
      if (i === frames.length - 1) {
        const q = new V(9.11, v, z - 0.39);
        quad(q, b, a, a, cloth);
      }
    }
    if (i) for (const k of directions) {
      const u = 9.11 + k * 1.152;
      line(u, v, z - 0.371, u, frames[i - 1][0], frames[i - 1][1] - 0.371, 0.03, iron, 6);
      line(u + k * 0.012, v, z - 0.235, u + k * 0.012, frames[i - 1][0], frames[i - 1][1] - 0.235, 0.013, rope, 5);
    }
  }
  for (const k of directions) {
    const u = 9.11 + k * 1.103;
    line(u, -5.101, 0.167, u, -5.101, 2.846, 0.046, iron);
    line(u, -1.914, 0.167, u, -1.914, 2.846, 0.046, iron);
  }
  sign('THE', 9.11, -5.228, 3.158, 0.375, 0.085, rope);
  sign('UHOUSE', 9.11, -5.226, 2.834, 1.375, 0.249, rope);
  sign('STUDENT RESIDENCE', 9.11, -5.225, 2.658, 1.516, 0.074, rope);
  B(7.978, -5.229, 2.573, 10.247, -5.204, 2.599, rope);
}

function northWall() {
  // Looking south, the lane and addition are to the left. The 2023
  // photograph shows the three small punched openings, basement grates,
  // gas line with vertical return and a black pipe crossing two storeys.
  turn(0, joint, 3, () => {
    const d = joint - 1.01;
    wall(0, d, 0.064, height, brick, [
      cellar(2.388, 1.379, 0.386, 0.805, 2, zinc),
      cut(3.682, 0.873, 2.003, 4.121, { trim: iron, split: 2.491, drape: 'slat' }),
      cut(1.281, 0.914, 5.296, 7.285, { trim: iron, split: 5.846, drape: 'curtain' }),
      cut(3.657, 0.954, 5.298, 7.294, { trim: iron, split: 5.854 }),
      cut(5.741, 0.641, 3.519, 4.139, { trim: iron, split: 0, room: 0.879 }),
      cut(9.673, 0.591, 3.671, 4.278, { trim: iron, split: 0, room: 0.807 }),
      cut(9.689, 0.571, 6.928, 7.39, { trim: iron, split: 0, room: 0.84 }),
    ], 420);
    airBox(3.626, 0, 5.399, 0.72);
    for (const u of [0.187, 4.827, 8.693, 11.192]) pipe(u, 0, 0.311, height, rain);
    drip(0, d, 0, 5.066, 0.034, 0.076, brick);
    const p = [[0, 4.563], [4.978, 4.563], [5.059, 4.402], [5.059, 3.289], [5.33, 3.052],
      [7.641, 3.052], [7.781, 2.926], [7.781, 0.288]];
    for (let j = 1; j < p.length; ++j) line(p[j - 1][0], -0.086, p[j - 1][1], p[j][0], -0.086, p[j][1],
      0.041, rain, 5);
    line(0, -0.17, 1.716, d, -0.17, 1.716, 0.049, amber);
    B(5.462, -0.068, 0.795, 5.67, 0.017, 0.988, cream);
    B(5.698, -0.071, 0.799, 5.902, 0.019, 0.993, cream);
    // North gable enclosing one vertical attic light.
    const c = 2.493;
    const point = new V(c, 0, 10.631);
    for (const k of directions) {
      const a = c + k * 0.632, b = c + k * 2.407;
      const top = new V(a, -0.013, 9.986);
      quad(new V(Math.min(a, b), -0.013, height), new V(Math.max(a, b), -0.013, height), top, top, brick);
      stroke(b, -0.104, height - 0.04, c, 10.627, 0.162, coping, 0.321);
    }
    wall(c - 0.632, c + 0.632, height, 9.986, brick,
      [sash(c, 0.798, 8.305, 1.419, 1, iron, { fine: true })], 433, -0.013);
    triangle(c, -0.013, 9.986, 0.632, 0.645, brick);
    gableRoof(c, 0.142, 5.387, height - 0.056, point.z + 0.017, 4.871, grey, rain);
    // The slate eave intersects the gable at the horizontal springing.
    drip(4.888, d, 0, height - 0.155, 0.144, 0.159, doors);
  });
  line(0.119, 0.924, 1.711, -0.172, 1.01, 1.715, 0.051, amber);
  line(0.119, 0.924, 1.711, 0.487, 0.924, 1.711, 0.051, amber);
  line(0.487, 0.924, 1.711, 0.487, 0.924, 0.203, 0.047, amber);
  meter(0.497, 0.807, 0.779);
}
function additionNorth(span) {
  // Staggered masonry returns at the four stacks in the municipal record.
  const pairs = [[1.683, 1.129], [5.143, 1.198], [7.381, 1.013], [10.841, 1.169], [12.427, 1.142], [14.49, 1.083]];
  const holes = [cellar(5.336, 1.657, 0.337, 0.698), cellar(9.762, 1.704, 0.376, 0.782), cellar(14.419, 1.163)];
  for (const [x, width] of pairs) {
    holes.push(cut(x, width, 1.909, 4.167, { trim: iron, split: 2.534, drape: 'slat' }));
    holes.push(cut(x, width, 5.182, 7.238, { trim: iron, split: 5.739 }));
  }
  for (const u of [1.682, 5.144, 7.378, 10.858, 14.47])
    holes.push(cut(u, 0.949, 8.231, 9.856, { trim: iron, split: 8.767, drape: 'closed' }));
  wall(0, span, 0.062, extension, addition, holes, 478);
  for (const x of [0.165, 3.236, 8.67, 13.442, 15.288]) {
    B(x - 0.078, -0.069, 0.142, x + 0.078, 0.036, extension, addition);
    pipe(x + 0.055, -0.072, 0.38, extension - 0.024, rain);
  }
  for (const x of [7.381, 10.841, 12.427]) airBox(x, 0, 1.985, 0.65);
  for (const z of [4.573, 4.748]) line(7.274, -0.084, z, span, -0.084, z, 0.039, rain);
  intake(7.582, -0.091, 4.706, 1.063, 0.957, ironGrey);
  line(13.391, -0.205, 1.718, span, -0.205, 1.718, 0.047, amber);
  line(13.391, -0.205, 0.218, 13.391, -0.205, 1.718, 0.047, amber);
  intake(14.373, -0.013, 0.338, 1.265, 1.092, rain);
  for (let i = 0; i < 21; ++i) {
    const p = 2 * Math.PI * i / 21, q = 2 * Math.PI * (i + 1) / 21;
    stroke(9.127 + 0.369 * Math.cos(p), -0.157, 1.792 + 0.537 * Math.sin(p),
      9.127 + 0.369 * Math.cos(q), 1.792 + 0.537 * Math.sin(q), 0.089, rain, 0.102);
  }
}
function eastAddition() {
  const span = back - joint;
  turn(0, back, 3, () => additionNorth(span));
  turn(w, joint, 1, () => {
    const windows = [cellar(1.416, 1.171), cellar(6.821, 1.247), cellar(13.171, 1.367)];
    for (const u of [1.471, 4.739, 6.943, 10.461, 13.638]) {
      windows.push(sash(u, 1.088, 2.162, 1.758, 1, iron, { drape: 'parted' }),
        sash(u, 1.092, 5.54, 1.689, 1, iron),
        sash(u, 1.082, 8.211, 1.478, 1, iron, { drape: 'slat' }));
    }
    wall(0, span, 0.062, extension, addition, windows, 484);
    for (const x of [0.18, 3.453, 8.765, 15.136]) pipe(x, 0, 0.323, extension, rain);
    for (const u of [2.978, 8.498, 11.947]) B(u - 0.121, -0.084, 0.1, u + 0.121, 0.06, extension, addition);
    for (const u of [4.711, 13.617]) airBox(u, 0, 5.557, 0.676);
    intake(8.086, 0, 1.003, 1.11, 0.524);
  });
  turn(w, back, 2, () => {
    const holes = [entry(2.188, 1.227, 0.213, 2.697, { trim: rain, grid: 3 }),
      sash(2.191, 1.061, 3.74, 1.834, 1, iron), sash(2.193, 1.065, 6.783, 1.89, 1, iron)];
    for (const u of [4.579, 6.683, 8.993])
      holes.push(cellar(u, 1.084, 0.388, 0.749), sash(u, u===8.993 ? 1.79 : 1.131, 1.912, 2.068, u===8.993 ? 2 : 1, rain, { drape: 'slat' }),
        sash(u, 1.154, 5.275, 1.934, 1, rain), sash(u, 1.141, 8.182, 1.689, 1, rain));
    wall(0, w, 0.064, extension, addition, holes, 487);
    for (const u of [0.213, 3.445, 10.211]) pipe(u, 0, 0.411, extension, zinc);
    B(1.138, -0.929, 2.858, 3.212, 0.114, 3.022, rain);
    for (const u of [1.225, 3.114]) line(u, -0.804, 2.863, u, -0.016, 2.18, 0.044, iron, 4);
    downlight(2.19, -0.555, 2.842, 2.9, 3.199);
    meter(0.796, 0, 1.412);
    intake(3.915, 0, 0.429, 0.509, 0.774);
    for (const x of [4.619, 8.978]) airBox(x, 0, 5.363, 0.627);
  });
  wall(0, w, 0.069, extension, addition, [], 487, joint);
  // Bitumen membrane with flashed upstands, vents and two roof hatches.
  sheet(0.015, w - 0.024, joint, back, extension, new M(0x5e5954, 0.0214), 1.125, ironGrey);
  for (const x of [0.035, w - 0.036]) {
    B(x - 0.072, joint - 0.059, extension - 0.011, x + 0.072, back + 0.059, extension + 0.217, addition);
    B(x - 0.12, joint - 0.067, extension + 0.204, x + 0.121, back + 0.067, extension + 0.262, ironGrey);
  }
  for (const y of [joint, back]) B(0.111, y - 0.096, extension - 0.027, w - 0.109, y + 0.103, extension + 0.213, cast);
  B(1.27, 14.384, extension, 2.381, 15.566, extension + 0.432, cast);
  B(1.21, 14.327, extension + 0.424, 2.435, 15.604, extension + 0.476, tar);
  vent(1.894, 14.886, extension + 0.478, 0.338, 0.164);
  vent(1.064, 12.984, extension, 0.503);
  vent(6.875, 22.372, extension, 0.467, 0.177);
  B(6.138, 21.011, extension, 7.369, 21.939, extension + 0.269, ironGrey);
  B(6.096, 20.965, extension + 0.253, 7.423, 22.002, extension + 0.329, cast);
}

function frontAttic() {
  hip(-0.238, w + 0.254, 0.769, joint + 0.154, height, 10.906, 4.215, 6.418, 5.367, 8.498,
    grey, tar, doors, 0.217);
  dutchGable();
  turn(2.117, 1.642, 0, () => {
    const a = 1.138, z = 8.435, u = 9.743;
    wall(-a, a, z, u, doors, [cut(0, 1.338, z + 0.079, 9.005,
      { trim: iron, rise: 0.653, count: 2, bar: 0.059, split: 0, arch: doors, fine: true })], 409);
    triangle(0, 0, u, a, 1.025, doors);
    arch(0, -0.085, 9.005, 0.772, 0.737, 0.068, 0.137, rain, false, 20, doors);
    for (const k of directions) {
      B(k * a - 0.055, -0.035, z - 0.112, k * a + 0.057, 3.871, u, doors);
      for (let j = 0; j < 8; j++) {
        const b = z + j * 0.141;
        B(k * a - 0.077, -0.04, b, k * a + 0.077, 3.871, b + 0.029, rain);
      }
      stroke(k * 1.172, -0.171, 9.721, 0, 10.839, 0.161, doors, 0.197);
    }
    B(-a, -0.088, z - 0.149, a, 3.878, z + 0.01, rain);
    gableRoof(0, -0.168, 4.088, 9.686, 10.859, 2.614, grey, rain);
    turn(0, 4.089, 2, () => triangle(0, 0, 9.674, 1.308, 1.191, grey));
  });
  flue(8.457, 4.563, height - 0.083, 11.761, brick);
  flue(0.463, joint + 0.513, 9.862, 11.871, addition);
  turn(w - 0.071, 6.396, 1, () => {
    const h = 8.935;
    B(-1.737, 0, height - 0.045, 1.737, 3.975, h, brick);
    triangle(0, 0, h - 0.015, 1.729, 1.261, brick);
    gableRoof(0, -0.127, 4.086, h - 0.063, 10.261, 3.795, grey, rain);
  });
}

function gardenGate() {
  const v = -6.768;
  const spike = new M(0xa27f4e, 0.485);
  function railing(l, r) {
    guard(l, r, v, 0.163, 1.417, iron, 0.137);
    B(l, v - 0.024, 1.352, r, v + 0.026, 1.39, iron);
    const n = Math.ceil((r - l) / 0.209);
    for (let j = 0; j < n; ++j) {
      const u = l + (r - l) * (j + 0.5) / n;
      arch(u, v - 0.011, 1.394, 0.081, 0.143, 0.015, 0, iron, false, 7);
    }
    for (const x of [l + 0.034, r - 0.034]) {
      B(x - 0.052, v - 0.052, 0.118, x + 0.052, v + 0.052, 1.696, iron);
      line(x, v, 1.694, x, v, 1.773, 0.076, spike, 7, 0.057);
      line(x, v, 1.763, x, v, 1.961, 0.097, spike, 6, 0.006);
    }
  }
  railing(-0.138, 3.916);
  railing(3.933, 7.832);
  railing(10.314, 10.957);
  for (const u of [-0.128, 10.889]) sideGuard(u, v, 0.91, 0.162, iron, 1.429);
  for (const u of [7.818, 10.371]) sideGuard(u, v, v + 1.096, 0.164, iron, 1.492);
}

export function uHouse() {
  group('Huron 409 / The UHouse, 1955 rear addition');
  const f = westPorches.mansion;
  turn(f.x, f.y, 3, () => {
    front();
    northWall();
    turn(w, 1.01, 1, () => {
      wall(0, joint - 1.01, 0.067, height, brick, [
        cut(1.247, 1.218, 2.081, 3.895, { trim: iron, rise: 0.549, arch: redstone, count: 2, drape: 'parted' }),
        cut(1.226, 1.193, 5.378, 7.211, { trim: iron, count: 2 }),
        cut(3.894, 0.693, 3.445, 4.245, { trim: iron, split: 0 }),
        sash(6.128, 0.968, 2.009, 2.042, 1, doors), sash(6.092, 0.971, 5.293, 1.967, 1, doors),
        sash(8.314, 1.087, 2.154, 1.895, 1, doors), sash(8.309, 1.086, 5.294, 1.973, 1, doors),
        cellar(9.866, 1.078, 0.357, 0.657), sash(10.336, 0.861, 5.603, 1.67, 1, doors),
      ], 449);
      pipe(2.454, 0, 0.379, height, rain);
      pipe(10.967, 0, 0.274, height, rain);
      line(0.153, -0.137, 4.517, 6.752, -0.127, 4.573, 0.081, rain);
      for (const u of [6.098, 8.349]) jack(u, 0, 4.052, 1.028, stretcher, redstone);
    });
    eastAddition();
    frontAttic();
    awning();
    gardenGate();
  });
}
