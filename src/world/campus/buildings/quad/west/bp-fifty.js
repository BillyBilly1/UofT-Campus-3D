// Parish buildings behind 383 Huron. 2025 aerial, current site plan
// and the parish photographs show a hipped hall, the shorter raised
// office bay and a flat-roofed service return on bpNichol Lane.
// The unbuilt atrium in the fundraising material is omitted.
import { B, V, M, X, Y, Z, turn, line, panel, face, quad, stroke, arch, group, room,
  pane, glass } from '../../robarts/sussex-detail.js';
import { ivory, brass, zinc, iron, cut, entry, sign, downlight, intake, guard, bed } from '../../robarts/huron-detail.js';
import { houseWall as wall, sash, pipe, meter, jack, drip, triangle, directions, gableRoof, hip, sheet, vent } from './fabric.js';
import { amber, plum, warmBrick, sill, slate, stone, lead, copper, scarlet, painted, ring } from './thomas-stone.js';
import { roofSlate } from '../../../../../engine/materials/masonry.js';
import { openPot } from '../../flues.js';

const hall = { w: 356.167, e: 385.877, n: 467.913, s: 455.118, eave: 6.26 };
const stair = 380.442, lane = 386.107, kitchen = 376.889;
const flat = 5.334, first = 0.183;
const side = 453.609, back = 476.582, bay = 470.417;
const gravel = new M(0x777574, 0.0214);
const pine = new M(0x443531, 0.0218), frame = new M(0x463b35, 0.29);
const oak = new M(0x82644a, 0.0218), stain = new M(0x60443d, 0.0218);
const sand = new M(0xb7aa95, 0.0214), buff = new M(0x90847a, 0.0212);
const plaster = new M(0xbdb4a1, 0.0214), ash = new M(0x3e4044, 0.39);
const terrace = new M(0x917268, 0.0223), path = new M(0xb5a19a, 0.0223);
const aged = new M(0x49464b, roofSlate);
const wicker = new M(0xa38368, 0.0218), wallboard = new M(0x7b7061, 0.0214);
const soil = new M(0x4f4336, 0.0217), hedge = new M(0x445a34, 0.0219);

function low(x, w = 1.218) {
  return cut(x, w, 0.414, 1.186, { rise: 0.104, count: 3, grid: 2, split: 0, trim: frame,
    depth: 0.207, room: 1.116, sill: stone, arch: plum });
}
function clerestory(x, w) {
  return cut(x, w, 2.921, 5.179,
    { rise: 0.171, count: 4, bar: 0.062, grid: 4, trim: pine, depth: 0.237, room: 2.439,
      sill: stone, arch: amber, split: 4.447 });
}
function table(x, y) {
  B(x - 0.837, y - 0.373, 0.951, x + 0.836, y + 0.374, 1.033, oak);
  for (const k of directions) {
    const u = x + 0.652 * k;
    B(u - 0.053, y - 0.322, 0.177, u + 0.053, y + 0.327, 0.956, pine);
    const v = x + 0.367 * k;
    B(v - 0.203, y + 0.452, 0.616, v + 0.202, y + 0.875, 0.668, wicker);
    B(v - 0.208, y + 0.831, 0.512, v + 0.207, y + 0.87, 1.208, wicker);
  }
}
function hallSouth() {
  const { w, s, eave } = hall;
  turn(0, s, 0, () => {
    const offices = [
      low(357.795), low(361.17), sash(357.935, 1.547, 2.473, 1.842, 2, pine, { grid: 3, drape: 'slat' }),
      sash(361.262, 1.492, 2.486, 1.826, 2, pine, { grid: 3, use: 'study' }),
    ];
    wall(w, 363.154, 0.065, eave, amber, offices, 501);
    for (const x of [357.934, 361.265]) jack(x, 0, 4.332, 1.489, plum, null, 0.251);
    const chambers = [365.102, 368.014, 370.962, 373.851, 376.712, 379.091];
    wall(363.154, stair, 0.065, eave, warmBrick, [
      ...chambers.map((x, i) => clerestory(x, i < 5 ? 1.779 : 1.499)),
      low(365.11, 1.497), low(367.993, 1.492), low(370.958, 1.491),
      entry(373.76, 1.541, 0.159, 2.448, { wood: true, trim: painted, count: 2, split: 2.018 }),
      low(376.722, 1.483), low(379.076, 1.174),
    ], 503);
    for (const [i, x] of chambers.entries()) {
      const r = i < 5 ? 0.887 : 0.749;
      ring(x, 5.181, -0.043, r, 0.171, 0.206, 0.055, false, 18);
      const v = 2.45;
      panel(x - 0.862, x + 0.863, v, 3.268, 4.891, plaster);
      for (const q of [x - 0.613, x + 0.638])
        B(q - 0.084, v - 0.234, 2.693, q + 0.085, v, 5.13, stain);
      B(x - 0.941, v - 0.073, 3.377, x + 0.941, v, 3.483, oak);
    }
    B(372.828, -0.761, 2.568, 374.711, 0.203, 2.676, lead);
    for (const u of [372.909, 374.639]) line(u, -0.668, 2.617, u, -0.043, 2.995, 0.024, zinc);
    downlight(373.767, -0.357, 2.565, 2.712, 2.175);
    for (const x of [356.369, 363.075, 375.124]) pipe(x, 0, 0.269, 6.171, lead);
    meter(372.354, -0.013, 1.385);
    B(w, -0.038, 0.111, stair, 0.09, 0.274, buff);
    drip(w, 385.044, 0, eave - 0.191, 0.138, 0.157, pine);
  });
}
function westernEntry() {
  const { w, s, n, eave } = hall;
  turn(w, 0, 3, () => {
    const middle = -464.382;
    wall(-n, -s, 0.066, eave, warmBrick, [
      entry(middle, 2.081, first, 2.834, { wood: true, grid: 3, trim: scarlet, count: 2, split: 2.213,
        depth: 0.291, room: 2.131 }),
      sash(-466.314, 0.674, 0.955, 1.804, 1, pine, { grid: 3, split: 2.216 }),
      sash(-462.502, 0.663, 0.968, 1.801, 1, pine, { grid: 3, split: 2.218 }),
      sash(-464.412, 2.476, 4.091, 1.225, 4, pine, { grid: 2, split: 0 }),
      sash(-459.636, 1.611, 1.296, 1.571, 3, pine, { split: 0, grid: 3, drape: 'reed' }),
      sash(-457.056, 1.224, 1.301, 1.564, 2, pine, { grid: 3, use: 'study' }),
    ], 511);
    for (const x of [middle - 1.361, middle + 1.361]) {
      B(x - 0.104, -0.139, 0.167, x + 0.103, 0.182, 3.237, plum);
      B(x - 0.144, -0.18, 3.081, x + 0.148, 0.219, 3.291, sill);
      line(x, -0.064, 2.443, x, -1.052, 3.265, 0.049, iron);
    }
    B(middle - 1.673, -1.317, 3.242, middle + 1.671, 0.145, 3.396, lead);
    B(middle - 1.697, -1.36, 3.201, middle + 1.698, -1.264, 3.371, copper);
    downlight(middle, -0.593, 3.235, 3.781, 3.027);
    B(middle - 1.224, -0.061, 2.876, middle + 1.221, 0.021, 3.201, painted);
    sign('PARISH HALL', middle, -0.073, 2.947, 1.838, 0.147, ivory);
    pipe(-n + 0.164, 0, 0.273, eave, lead);
    intake(-459.588, 0, 0.448, 1.167, 0.493, ash);
    meter(-460.985, 0, 1.336);
    // Small gabled roof vent above the hipped end, visible along the
    // approach from the churchyard in the parish architectural image.
    turn(-461.583, 2.644, 0, () => {
      const z = 8.251;
      panel(-0.754, 0.754, 0, z - 0.249, z, pine);
      triangle(0, 0, z, 0.754, 0.834, pine);
      for (let j = 0; j < 6; ++j) {
        const r = 0.668 - 0.098 * j;
        face(new V(-r, -0.045, z + 0.108 * j), X.scale(2 * r), new V(0, 0.043, 0.087), zinc);
      }
      gableRoof(0, -0.068, 1.339, z, z + 0.878, 1.643, slate, lead, 0);
    });
  });
  B(354.101, 462.279, 0.072, w + 0.276, 466.441, first, padstone);
  for (let q = 0; q < 3; q++) face(new V(354.16, 463.319 + 1.047 * q, first + 0.005),
    X.scale(1.931), Y.scale(0.013), sill);
}
const padstone = new M(0xaaa49d, 0.0214);
function offices() {
  const { w, n, eave } = hall;
  const end = 365.114;
  turn(0, bay, 2, () => {
    wall(-end, -w, 0.064, 5.158, plum, [
      low(-359.278), low(-361.372),
      sash(-357.462, 0.956, 2.376, 1.317, 2, pine, { grid: 2 }),
      sash(-359.299, 1.298, 2.296, 1.541, 2, pine, { grid: 3, drape: 'reed' }),
      sash(-361.347, 1.299, 2.295, 1.541, 2, pine, { grid: 3, drape: 'slat' }),
      entry(-363.726, 1.176, 0.176, 2.48, { trim: pine, wood: true, split: 2.069 }),
    ], 502);
    intake(-363.688, 0, 3.223, 0.743, 0.541, zinc);
    pipe(-357.098, 0, 0.249, 5.121, lead);
    for (const u of [-359.299, -361.347]) jack(u, 0, 3.854, 1.293, plum, null, 0.259);
  });
  turn(w, bay, 3, () => {
    wall(0, bay - n, 0.067, 5.197, plum, [
      sash(1.178, 0.913, 1.783, 1.658, 2, pine, { use: 'study' })], 529);
    jack(1.178, 0, 3.462, 0.91, plum, null, 0.253);
  });
  turn(end, n, 1, () => panel(0, bay - n, 0, 0.077, 5.199, warmBrick));
  hip(w - 0.088, end + 0.088, n - 0.132, bay + 0.061, 5.276, 6.441,
    w + 1.214, end - 1.213, n - 0.079, n + 0.173, slate, lead, ash, 0);
  turn(0, n, 2, () => {
    panel(-end, -w, 0, 5.047, eave, amber);
    const clerestories = [-375.077, -372.014, -369.183, -366.417].map(x => clerestory(x, 1.676));
    wall(-kitchen, -end, 0.064, eave, amber,
      [...clerestories, low(-375.083), low(-372.426), low(-368.491), low(-366.358)], 505);
    for (const f of clerestories) ring(f.x, f.z, -0.027, f.r, f.rise, 0.151, 0.047, false, 18);
    pipe(-369.547, 0, 0.292, eave - 0.062, lead);
    drip(-kitchen, -w, 0, eave - 0.161, 0.145, 0.156, copper);
  });
}
function laneEntrance() {
  // A narrow return wraps the east end and the north kitchen. The
  // setback from the lower south wing is visible down the lane.
  turn(lane, 0, 1, () => {
    const door = 464.39;
    wall(side, back, 0.063, flat, warmBrick, [
      sash(455.411, 1.198, 1.354, 1.282, 2, frame, { grid: 2, drape: 'closed' }),
      sash(457.842, 1.181, 1.354, 1.284, 2, frame, { grid: 2, drape: 'slat' }),
      cut(460.451, 1.944, 1.254, 2.649, { count: 3, split: 0, trim: frame, depth: 0.199, room: 2.15 }),
      entry(door, 1.286, first, 2.659, { trim: painted, wood: true, depth: 0.264, split: 2.246, room: 2.039 }),
      sash(467.015, 1.226, 1.234, 1.466, 2, frame, { grid: 3, drape: 'slat' }),
      entry(471.811, 1.966, 0.177, 2.706, { trim: frame, wood: false, split: 2.198, count: 2, depth: 0.146 }),
      sash(474.737, 1.281, 1.407, 1.231, 2, frame, { grid: 2, split: 0 }),
    ], 522);
    table(460.439, 0.81);
    // Exterior jambs and the heavy rolled flank of the kitchen entrance.
    for (const u of [470.873, 472.745]) B(u - 0.114, -0.078, 0.149, u + 0.119, 0.209, 2.839, zinc);
    B(470.698, -0.077, 0.196, 472.904, 0.129, 1.731, frame);
    B(471.771, -0.093, 0.231, 471.811, 0.081, 1.806, iron);
    for (const u of [471.578, 472.032]) {
      line(u, -0.171, 1.076, u, -0.171, 1.418, 0.021, zinc);
      for (const z of [1.093, 1.403]) line(u, -0.186, z, u, 0, z, 0.024, zinc);
    }
    B(470.648, -0.128, 2.648, 472.982, 0.173, 2.832, buff);
    B(470.471, -0.831, 3.183, 473.122, 0.077, 3.304, zinc);
    downlight(471.818, -0.523, 3.173, 3.114, 2.551);
    for (const u of [470.661, 472.886])
      line(u, -0.718, 3.226, u, -0.047, 3.768, 0.02, zinc);
    B(463.368, -0.813, 2.813, 465.427, 0.09, 2.936, lead);
    B(463.313, -0.881, 2.774, 465.501, -0.791, 2.982, copper);
    downlight(door, -0.461, 2.815, 2.76, 2.548);
    B(463.007, -0.051, 1.631, 463.495, 0, 1.961, painted);
    sign('50', 463.251, -0.064, 1.701, 0.307, 0.186, ivory);
    for (const u of [454.233, 468.198, 476.036]) pipe(u, 0, 0.262, flat - 0.076, lead);
    for (const u of [455.411, 457.842, 460.451, 467.015, 474.737]) {
      const wide = u === 460.451;
      jack(u, 0, wide ? 2.667 : u === 467.015 ? 2.713 : 2.661, wide ? 1.921 : 1.21, plum, null, 0.266);
    }
    meter(462.042, -0.021, 1.416);
    B(468.916, -0.149, 0.663, 469.617, 0.017, 1.674, zinc);
    intake(469.251, -0.145, 0.836, 0.528, 0.562, frame);
    intake(474.03, 0, 3.741, 1.913, 0.762, zinc);
    line(469.445, -0.118, 1.674, 469.445, -0.118, 5.37, 0.04, zinc);
    line(469.445, -0.118, 4.447, 474.553, -0.118, 4.447, 0.039, zinc);
    drip(side, back, 0, flat - 0.22, 0.103, 0.063, buff);
    B(side - 0.059, -0.074, flat, back + 0.059, 0.159, flat + 0.096, lead);
    B(463.161, -1.306, 0.095, 465.597, 0.281, first, sand);
  });
}
function kitchenCourt() {
  const u = 380.484, v = 383.119, stairEnd = 478.286;
  turn(0, back, 2, () => {
    wall(-lane, -v, 0.074, flat, amber, [sash(-384.679, 1.84, 1.307, 1.371, 3, frame, { split: 0, grid: 2 })], 514);
    wall(-u, -kitchen, 0.062, flat, plum, [sash(-378.631, 1.132, 1.884, 0.998, 2, pine, { drape: 'closed' })], 515);
    intake(-379.692, 0, 2.974, 0.836, 0.636, zinc);
    pipe(-385.904, 0, 0.257, flat - 0.109, lead);
  });
  turn(0, stairEnd, 2, () => {
    wall(-v, -u, 0.077, flat, plum, [entry(-381.794, 1.096, 0.161, 2.413, { trim: pine, wood: true }),
      sash(-381.86, 0.816, 3.181, 1.199, 1, pine)], 516);
    jack(-381.794, 0, 2.438, 1.098, amber, null);
    B(-382.684, -0.497, 2.721, -380.891, 0.091, 2.813, lead);
    downlight(-381.811, -0.283, 2.711, 2.74, 1.935);
  });
  turn(kitchen, back, 3, () => {
    wall(0, back - hall.n, 0.062, flat, amber, [sash(2.407, 1.667, 1.25, 1.538, 3, frame),
      sash(5.499, 1.673, 1.266, 1.533, 3, frame, { drape: 'slat' })], 524);
    pipe(0.186, 0, 0.273, flat, lead);
    intake(5.45, 0, 3.131, 1.616, 0.571, zinc);
  });
  turn(u, stairEnd, 3, () => panel(0, stairEnd - back, 0, 0.067, flat, warmBrick));
  turn(v, back, 1, () => panel(0, stairEnd - back, 0, 0.066, flat, warmBrick));
  sheet(u - 0.055, v + 0.058, back - 0.03, stairEnd + 0.077, flat + 0.083, lead);
  turn(0, side, 0, () => {
    wall(stair, lane, 0.064, flat, warmBrick, [
      sash(382.589, 1.566, 1.474, 1.177, 2, frame, { grid: 3 }),
      sash(384.66, 1.074, 1.476, 1.199, 2, frame, { grid: 3 })], 526);
    meter(381.166, 0, 1.012);
    B(stair - 0.079, -0.079, flat, lane + 0.082, 0.173, flat + 0.087, lead);
  });
  turn(stair, hall.s, 3, () => panel(0, hall.s - side, 0, 0.064, flat, amber));
}
function roofs() {
  const { w, n, s, e, eave } = hall;
  turn(e, s, 1, () => panel(0, n - s, 0, flat - 0.073, eave, amber));
  turn(0, s, 0, () => panel(stair, e, 0, flat - 0.045, eave, warmBrick));
  turn(0, n, 2, () => panel(-e, -kitchen, 0, flat - 0.047, eave, amber));
  hip(w - 0.123, e + 0.132, s - 0.127, n + 0.124, eave + 0.037, 9.764,
    360.916, 383.551, 461.481, 461.523, aged, slate, lead, 0);
  // Timber and slate cheeks under the small louvred ventilator.
  for (const k of directions) {
    turn(k < 0 ? 358.828 : 360.151, 461.583 + k * 0.742, k < 0 ? 0 : 2, () =>
      panel(0, 1.327, 0, 7.861, 8.257, pine));
  }
  const front = new V(363.789, s + 1.791, eave + 1.069);
  for (let i = 0; i < 5; ++i) {
    const p = front.add(new V(0, 0.556, 0.301).scale(i));
    line(p.x, p.y, p.z, p.x + 10.62, p.y, p.z, 0.031, zinc, 6);
    for (let j = 0; j < 6; j++) {
      const x = p.x + 2.113 * j;
      B(x - 0.041, p.y - 0.059, p.z - 0.117, x + 0.041, p.y + 0.061, p.z + 0.043, lead);
    }
  }
  sheet(kitchen - 0.079, lane + 0.043, n - 0.102, back + 0.051, flat - 0.068, gravel, 1.044, zinc);
  sheet(stair, lane + 0.047, side - 0.064, s + 0.03, flat - 0.069, gravel, 1.016, zinc);
  B(kitchen - 0.126, n, flat, kitchen + 0.102, back + 0.095, flat + 0.078, lead);
  B(kitchen, back - 0.147, flat, lane + 0.054, back + 0.078, flat + 0.078, lead);
  B(381.32, 469.146, flat - 0.141, 384.73, 471.639, flat + 0.139, ash);
  B(381.474, 469.217, flat + 0.133, 384.488, 471.47, flat + 0.61, zinc);
  turn(384.496, 469.365, 1, () => intake(1.067, 0, flat + 0.241, 1.633, 0.283));
  B(382.97, 470.122, flat + 0.257, 383.641, 472.874, flat + 0.634, zinc);
  vent(378.583, 471.928, flat - 0.088, 0.525, 0.182);
  vent(384.397, 474.072, flat - 0.102, 0.439, 0.105);
  B(380.319, 455.426, 6.078, 381.169, 456.05, 7.772, amber);
  openPot(380.744, 455.74, 7.741, 0.341, 0.472, 0.374, sill);
}
function gardenGate() {
  // The gate in the south-west photograph is offset from the steps.
  // Walk through the middle opening, leaving both hinged leaves folded.
  for (const [a, b] of [[461.218, 463.263], [465.763, 468.226]]) {
    turn(329.788, b, 3, () => {
      const length = b - a;
      guard(0, length, 0, 0.167, 1.19, iron, 0.121);
      for (const u of [0, length]) {
        B(u - 0.059, -0.061, 0.144, u + 0.059, 0.066, 1.483, iron);
        line(u, 0, 1.433, u, 0, 1.643, 0.088, zinc, 5, 0.012);
      }
    });
  }
  for (const y of [463.268, 465.759]) {
    guard(329.806, 330.969, y, 0.171, 1.114, iron, 0.113);
    line(330.928, y, 0.269, 330.928, y, 1.343, 0.028, iron);
  }
  turn(329.732, 466.844, 3, () => {
    B(-0.271, -0.055, 0.835, 0.269, 0.029, 1.219, ivory);
    sign('PARISH', 0, -0.068, 1.075, 0.419, 0.072, iron);
    sign('HALL', 0, -0.066, 0.943, 0.277, 0.068, iron);
  });
}
function court() {
  B(327.84, 461.125, 0.069, 334.831, 468.071, 0.148, path);
  B(334.789, 462.807, 0.069, 356.288, 466.093, 0.153, terrace);
  B(341.381, 466.088, 0.063, 356.242, 470.546, 0.143, terrace);
  B(341.364, 470.519, 0.058, 347.519, 475.037, 0.142, terrace);
  B(334.801, 466.081, 0.057, 341.923, 467.971, 0.137, path);
  B(349.483, 460.297, 0.061, 356.268, 462.827, 0.138, path);
  B(386.058, 453.299, 0.061, 386.914, 476.648, 0.147, padstone);
  B(376.079, 476.537, 0.063, 387.199, 485.745, 0.133, gravel);
  B(376.079, 485.727, 0.064, 387.185, 491.225, 0.128, gravel);
  for (const y of [455.526, 458.446, 461.514, 467.177, 470.054, 473.269]) {
    face(new V(386.183, y, 0.15), X.scale(0.679), Y.scale(0.016), buff);
  }
  // The court photographs show planting beds in the recesses between
  // the transept, baptistery and west gate. Keep both footways clear.
  bed(334.966, 466.863, 338.942, 467.475, 0.181, 0.469, 119);
  bed(339.962, 466.756, 341.368, 468.186, 0.191, 0.711, 126);
  bed(345.832, 471.179, 346.795, 474.151, 0.169, 0.653, 115);
  bed(348.048, 469.022, 352.311, 469.962, 0.176, 0.441, 118);
  bed(354.474, 466.892, 355.617, 469.307, 0.186, 0.789, 121);
  bed(337.886, 461.421, 341.86, 462.295, 0.167, 0.606, 132);
  guard(334.951, 343.447, 462.452, 0.164, 0.833, lead, 0.164);
  gardenGate();
}
export function parishHall() {
  group('圣多马堂会堂与西侧庭院 · Parish Hall and Parish Court');
  hallSouth();
  westernEntry();
  offices();
  roofs();
  court();
  group('巷道五十号北翼与后门 · 50 bpNichol Lane');
  kitchenCourt();
  laneEntrance();
}
