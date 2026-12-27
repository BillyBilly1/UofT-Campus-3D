// 383 Huron Street. The long roof crosses the transept just east of
// the halfway point. The Lady Chapel and vestry are lower, off the
// central ridge, and the narthex projects to Huron at the west.
import { B, V, M, X, Y, Z, turn, line, panel, face, quad, stroke, arch, group, skin } from '../../robarts/sussex-detail.js';
import { ivory, zinc, iron, cut, entry, sign, intake, downlight } from '../../robarts/huron-detail.js';
import { houseWall as wall, sash, pipe, meter, jack, drip, triangle, directions,
  gableRoof, hip, sheet, vent } from './fabric.js';
import { plum, amber, warmBrick, stone, slate, lead, copper, scarlet, crimson, painted, brick, dark,
  foundation, sill, rubble, lancet, churchWall, ring, rake, cross } from './thomas-stone.js';
import { thomasPorches } from './thomas-porch.js';
import { openPot } from '../../flues.js';

const eave = 8.381, crest = 13.721, centre = 480.087, span = 5.063;
const crossing = 355.745, radius = 4.772;
const trEave = 8.253, trCrest = 13.259;
const south = centre - span, north = centre + span, west = 334.012, east = 376.124;
const start = crossing - radius, end = crossing + radius;
const aisle = 470.411, choir = 489.315;
const rear = 372.547;
const coping = new M(0x9f9f93, 0.33), pale = new M(0xb8ad95, 0.0212);
const cedar = new M(0x432b23, 0.0218), cast = new M(0x6d6460, 0.0214);
const dull = new M(0x685445, 0.38);
const ventWood = new M(0x372e2c, 0.0218);

// A narrow round-arched lancet or a broad, shallow-arched basement light.
function low(x, w = 1.399, a = 0.497) {
  return cut(x, w, a, a + 0.741, { trim: cedar, sill: pale, count: 3, split: 0, rise: 0.142,
    depth: 0.211, room: 1.169, arch: plum, grid: 2 });
}
function lowerWall(a, b, top, openings, colour, key) {
  wall(a, b, 0.062, top, colour, openings, key);
  for (const f of openings) {
    if (f.rise) ring(f.x, f.z, -0.042, f.r, f.rise, 0.187, 0.03, false, 20);
    if (f.door) jack(f.x, 0, f.z, 2 * f.r, plum, null);
  }
}
function parapet(x, z, h, b) {
  B(x - b, -0.181, z, x + b, 0.374, h, warmBrick);
  triangle(x, -0.184, h, b, 0.277, warmBrick);
  gableRoof(x, -0.231, 0.401, h, h + 0.315, 2 * b + 0.062, lead, coping, 0);
  drip(x - b - 0.062, x + b + 0.062, -0.187, h - 0.262, 0.069, 0.089, sill);
}
function westGable() {
  turn(west, centre, 3, () => {
    panel(-span, span, 0, 0.091, eave, amber);
    // Three bands leave room for the narrow belfry voids above the apse.
    const q = 10.885;
    const top = span * (crest - q) / (crest - eave);
    const left = new V(-span, 0, eave), right = new V(span, 0, eave);
    const a = new V(-top, 0, q), b = new V(top, 0, q);
    quad(left, new V(-top, 0, eave), a, a, warmBrick);
    quad(new V(top, 0, eave), right, b, b, warmBrick);
    churchWall(-top, top, eave, q, amber, [
      lancet(-0.591, 0.483, 9.252, 10.399, 0.251, { depth: 0.199 }),
      lancet(0.592, 0.442, 9.26, 10.389, 0.245, { depth: 0.217 }),
    ], 383);
    triangle(0, 0, q, top, crest - q, amber);
    rake(0, -0.153, eave - 0.037, span + 0.031, crest + 0.036, coping);
    for (const k of directions) parapet(k * (span - 0.085), 5.136, 8.506, 0.151);
    cross(0, 0.014, crest + 0.117, 1.162, coping);
  });
}
function westNave() {
  turn(0, south, 0, () => {
    lowerWall(west, start, 1.802, [low(343.456, 1.232), low(346.211, 1.416)], amber, 390);
    churchWall(west, start, 1.802, eave, warmBrick, [
      lancet(342.357, 0.556, 3.88, 5.042, 0.284, { fine: true, colour: 0 }),
      lancet(345.425, 0.61, 5.407, 6.516, 0.372, { fine: true, colour: 3 }),
      lancet(348.507, 0.61, 5.408, 6.511, 0.372, { fine: true, colour: 1 }),
    ], 384);
    drip(west, start, 0, eave - 0.113, 0.154, 0.145, copper);
    pipe(334.416, -0.016, 0.219, 8.374, lead);
  });
  turn(0, north, 2, () => {
    lowerWall(-start, -west, 1.712, [low(-345.161, 1.283), low(-342.901, 1.196), low(-339.892)], amber, 391);
    churchWall(-start, -west, 1.712, eave, amber, [
      lancet(-336.768, 0.518, 4.047, 5.116, 0.256, { colour: 2, fine: true }),
      lancet(-339.014, 0.562, 4.086, 5.107, 0.296, { colour: 0, fine: true }),
      lancet(-341.916, 0.601, 4.121, 5.288, 0.31, { colour: 1, fine: true }),
      lancet(-344.371, 0.616, 5.301, 6.473, 0.31, { colour: 2, fine: true }),
      lancet(-347.061, 0.557, 5.311, 6.489, 0.33, { colour: 0, fine: true }),
    ], 418);
    drip(-start, -west, 0, eave - 0.164, 0.149, 0.166, copper);
    pipe(-342.335, -0.044, 0.239, 8.283, copper);
    meter(-340.98, -0.013, 1.831);
    intake(-343.871, 0, 1.633, 0.642, 0.419);
  });
  // Sacristy stair and hatch on the north side of the west entrance.
  B(334.134, 485.111, 0.107, 341.529, 487.329, 1.491, foundation);
  hip(334.078, 341.571, 485.007, 487.352, 1.567, 2.489, 334.761, 340.799, 485.082, 485.094, slate, lead, lead, 0);
  B(336.857, 485.791, 1.643, 337.857, 486.619, 2.201, lead);
  B(336.819, 485.72, 2.123, 337.897, 486.679, 2.249, zinc);
}

function transeptLights(t) {
  // The Ascension window and its northern counterpart are each a
  // triplet. The high central opening is framed by shorter lights.
  const side = t > 0 ? [0, 1, 2] : [2, 1, 0];
  return [
    lancet(-2.216, 0.894, 4.073, 6.626, 0.446, { colour: side[0], fine: true, depth: 0.334 }),
    lancet(0, 0.972, 4.073, 7.638, 0.511, { colour: side[1], fine: true, width: 0.234, depth: 0.386 }),
    lancet(2.216, 0.894, 4.075, 6.621, 0.452, { colour: side[2], fine: true, depth: 0.321 }),
  ];
}
function transeptFace(t) {
  const isSouth = t < 0, pos = isSouth ? aisle : choir;
  turn(crossing, pos, isSouth ? 0 : 2, () => {
    const basement = isSouth ? [low(-3.243, 1.53), low(-0.982, 1.472), low(1.307, 1.599)] :
      [low(-2.969, 1.556), low(0.127, 1.479), low(2.968, 1.381)];
    lowerWall(-radius, radius, 2.441, basement, amber, isSouth ? 411 : 413);
    churchWall(-radius, radius, 2.441, trEave, amber, transeptLights(t), isSouth ? 397 : 409);
    const z = 11.44, r = radius * (trCrest - z) / (trCrest - trEave);
    for (const k of directions) {
      const l = k < 0 ? -radius : r, b = k < 0 ? -r : radius;
      quad(new V(l, 0, trEave), new V(b, 0, trEave), new V(k * r, 0, z), new V(k * r, 0, z), warmBrick);
    }
    churchWall(-r, r, trEave, z, warmBrick, [
      lancet(-0.406, 0.324, 10.091, 10.834, 0.166, { width: 0.153 }),
      lancet(0.406, 0.324, 10.091, 10.834, 0.166, { width: 0.153 }),
    ], isSouth ? 419 : 412);
    triangle(0, 0, z, r, trCrest - z, warmBrick);
    rake(0, -0.094, trEave - 0.021, radius, trCrest, coping);
    if (!isSouth) pipe(radius - 0.123, 0, 0.246, 8.262, lead);
  });
}
function shoulders() {
  // The shallow bays immediately west of the two transepts follow
  // different ground lines in the survey and have different roofs.
  turn(0, aisle, 0, () => {
    lowerWall(347.343, start, 1.783, [low(348.658, 1.507)], warmBrick, 398);
    churchWall(347.343, start, 1.783, 6.113, amber, [
      lancet(348.642, 0.554, 3.923, 4.943, 0.308, { fine: true, colour: 3 }),
      lancet(350.168, 0.599, 4.113, 5.611, 0.303, { fine: true, colour: 1 })], 399);
  });
  turn(347.343, south, 3, () => {
    lowerWall(0, south - aisle, 1.896, [low(2.556, 1.206)], amber, 419);
    churchWall(0, south - aisle, 1.896, 6.111, amber,
      [lancet(1.333, 0.648, 3.742, 4.966, 0.36, { colour: 2, fine: true })], 401);
    pipe(south - aisle - 0.117, 0, 0.266, 6.071, copper);
  });
  hip(347.249, start + 0.103, aisle - 0.066, south + 0.077, 6.188, 8.295,
    start - 0.048, start - 0.031, south - 0.872, south + 0.015, slate, lead, lead, 0);
  turn(0, choir, 2, () => {
    lowerWall(-start, -346.779, 3.082,
      [entry(-348.614, 1.144, 0.19, 2.415, { wood: true, trim: scarlet, split: 1.926 })], amber, 406);
    downlight(-348.614, -0.147, 2.839, 2.737, 1.804);
  });
  turn(346.779, choir, 3, () => {
    wall(0, choir - north, 0.088, 3.117, plum, [
      sash(1.839, 1.191, 1.362, 0.996, 2, cedar, { grid: 3 })], 406);
    intake(3.42, 0, 0.957, 0.834, 0.631, iron);
    pipe(0.144, -0.051, 0.317, 3.162, leanMetal);
  });
  sheet(346.679, start + 0.022, north - 0.012, choir + 0.113, 3.197, lead, 0.817);
  vent(347.676, 486.774, 3.175, 0.359, 0.103);
  turn(start, choir, 3, () =>
    churchWall(0, choir - north, 3.116, trEave, amber, [lancet(1.988, 0.639, 5.448, 6.693, 0.302)], 409));
  turn(start, south, 3, () => panel(0, south - aisle, 0, 6.105, trEave, amber));
}
const leanMetal = new M(0x5f5848, 0.33);
function chancel() {
  // T138491 captures a shift of less than a metre at the east gable.
  // It is part of the sanctuary and does not have a separate roof.
  turn(east, centre, 1, () => {
    lowerWall(-span, span, 1.991, [low(-2.919, 1.048), low(2.898, 1.106)], warmBrick, 412);
    churchWall(-span, span, 1.991, eave, amber, [
      lancet(-3.821, 0.583, 4.071, 5.399, 0.328, { fine: true, colour: 0 }),
      lancet(3.833, 0.59, 4.071, 5.399, 0.329, { fine: true, colour: 2 }),
    ], 413);
    triangle(0, 0, eave, span, crest - eave, amber);
    rake(0, -0.141, eave, span, crest, coping);
    // The 1917 reredos occupies the centre of the east end.
    B(-0.117, -0.086, 5.29, 0.117, 0.032, 8.468, plum);
    B(-1.044, -0.077, 7.337, 1.046, 0.019, 7.573, plum);
    intake(0, 0, 10.147, 0.759, 0.955, copper);
    for (const k of directions) {
      parapet(k * (span - 0.113), 0.127, 8.378, 0.181);
      pipe(k * 4.351, 0, 0.304, 8.223, copper);
    }
    meter(-2.379, -0.052, 1.61);
  });
  turn(0, south, 0, () => {
    panel(end, rear, 0, 6.317, eave, amber);
    churchWall(rear, east, 0.087, eave, amber,
      [lancet(374.225, 0.918, 3.921, 6.629, 0.483, { fine: true, colour: 1 })], 418, 0.717);
    drip(end, east, 0, eave - 0.172, 0.126, 0.223, lead);
  });
  turn(0, north, 2, () => {
    panel(-rear, -end, 0, 6.531, eave, plum);
    churchWall(-east, -rear, 0.083, eave, amber,
      [lancet(-374.262, 0.918, 3.907, 6.639, 0.464, { fine: true, colour: 0 })], 415, 0.719);
    drip(-east, -end, 0, eave - 0.156, 0.126, 0.201, lead);
  });
}
function ladyChapel() {
  const eastWall = rear - 0.096, s = 470.827;
  turn(0, s, 0, () => {
    lowerWall(end, eastWall, 1.963, [low(361.983, 1.121), low(367.676, 1.314), low(370.11, 1.259)], amber, 428);
    churchWall(end, eastWall, 1.963, 6.472, amber, [
      lancet(361.751, 0.634, 3.513, 5.048, 0.353, { colour: 1, fine: true }),
      lancet(364.312, 0.628, 3.513, 5.048, 0.353, { colour: 2, fine: true }),
      lancet(367.688, 0.718, 3.274, 5.416, 0.408, { colour: 0, fine: true }),
      lancet(369.003, 0.719, 3.274, 5.426, 0.407, { colour: 2, fine: true }),
      lancet(370.327, 0.719, 3.274, 5.416, 0.407, { colour: 1, fine: true }),
    ], 403);
    pipe(365.224, 0, 0.307, 6.466, lead);
    pipe(372.172, 0, 0.306, 6.467, lead);
  });
  turn(eastWall, s, 1, () => {
    churchWall(0, south - s, 0.071, 6.481, plum, [
      lancet(1.988, 0.722, 3.542, 5.256, 0.387, { fine: true, colour: 2 })], 421, 0.687);
  });
  hip(end - 0.117, eastWall + 0.122, s - 0.125, south + 0.112, 6.526, 8.107,
    end + 0.143, eastWall - 1.78, south - 0.079, south - 0.042, slate, lead, lead, 0);
  B(364.013, 471.805, 6.964, 364.696, 472.599, 7.532, lead);
  B(364.111, 471.866, 7.511, 364.621, 472.467, 7.793, zinc);
  B(364.063, 471.824, 7.771, 364.683, 472.554, 7.872, lead);
  turn(end, aisle, 1, () => panel(0, south - aisle, 0, 0.086, trEave, warmBrick));
}
function sacristy() {
  const a = 363.829, b = 370.119, y = 491.349;
  turn(0, choir, 2, () => {
    panel(-b, -a, 0, 5.136, 6.552, plum);
    lowerWall(-rear, -b, 6.441, [sash(-371.359, 0.643, 2.027, 1.471, 1, cedar, { grid: 4 })], plum, 449);
    lowerWall(-a, -end, 6.487, [entry(-362.096, 1.147, 0.213, 2.488, { trim: crimson, wood: true }),
      sash(-361.774, 0.909, 3.491, 1.31, 2, cedar, { grid: 3 })], plum, 443);
    pipe(-372.398, 0, 0.219, 6.399, lead);
    intake(-363.217, 0, 0.831, 0.707, 0.5);
  });
  turn(rear, north, 1, () => {
    wall(0, choir - north, 0.074, 6.493, plum, [
      sash(2.363, 0.937, 1.753, 1.518, 2, cedar, { rise: 0.109, grid: 3 }),
      sash(2.397, 0.942, 4.019, 1.244, 2, cedar, { grid: 2 })], 446);
    pipe(0.147, 0, 0.257, 6.472, lead);
    meter(3.141, 0, 1.196);
  });
  hip(end - 0.098, rear + 0.139, north - 0.125, choir + 0.091, 6.552, 8.151,
    end + 0.367, rear - 1.888, north + 0.107, north + 0.132, slate, lead, lead, 0);
  turn(end, north, 1, () => panel(0, choir - north, 0, 0.087, trEave, amber));
  turn(0, y, 2, () => {
    lowerWall(-b, -a, 1.824, [low(-365.519, 1.243), low(-368.466, 1.194)], amber, 444);
    churchWall(-b, -a, 1.824, 5.134, amber, [
      lancet(-368.835, 0.764, 2.344, 4.124, 0.417, { fine: true, colour: 0 }),
      lancet(-367.368, 0.772, 2.344, 4.131, 0.423, { fine: true, colour: 1 }),
      lancet(-365.911, 0.764, 2.344, 4.126, 0.419, { fine: true, colour: 2 }),
    ], 452);
    pipe(-363.98, 0, 0.27, 5.06, lead);
  });
  turn(a, y, 3, () => panel(0, y - choir, 0, 0.083, 5.14, amber));
  turn(b, choir, 1, () => panel(0, y - choir, 0, 0.077, 5.14, plum));
  hip(a - 0.107, b + 0.106, choir - 0.038, y + 0.096, 5.199, 6.791,
    a + 1.153, b - 1.383, choir, choir + 0.036, slate, lead, lead, 0);
  B(358.237, 488.492, 8.029, 359.233, 489.639, 11.261, amber);
  B(358.19, 488.408, 11.208, 359.312, 489.696, 11.366, lead);
  openPot(358.749, 489.068, 11.359, 0.234, 0.512, 0.583, coping);
  // Continue the existing rear lane to the two service entrances.
  B(333.81, 487.357, 0.076, 346.826, 490.451, 0.129, cast);
  B(346.814, 489.287, 0.074, 363.929, 491.212, 0.127, cast);
  B(370.004, 489.287, 0.074, 376.125, 491.211, 0.127, cast);
  for (const x of [347.633, 361.092]) B(x, 489.235, 0.087, x + 1.981, 490.184, 0.174, pale);
}

function steepRoofs() {
  turn(west, centre, 3, () => gableRoof(0, -0.015, east - west + 0.046, eave - 0.137, crest,
    span * 2 + 0.263, slate, lead, 0));
  turn(crossing, aisle, 0, () => gableRoof(0, -0.042, choir - aisle + 0.067, trEave - 0.127,
    trCrest, 2 * radius + 0.224, slate, lead, 0));
  for (const u of directions) for (const v of directions) {
    const q = (crest - trCrest) * span / (crest - eave);
    const x = crossing + u * radius;
    const y = centre + v * span;
    line(x, y, Math.max(eave, trEave) + 0.043, crossing, centre + v * q,
      trCrest + 0.027, 0.074, lead, 6);
  }
  for (const y of [south, north]) {
    for (const [a, b] of [[west, start], [end, east]])
      line(a + 0.021, y + 0.183 * Math.sign(y - centre), eave - 0.143,
        b, y + 0.183 * Math.sign(y - centre), eave - 0.143, 0.079, copper, 7);
  }
}
export function stThomas() {
  thomasPorches();
  group('圣多马堂中殿及南北耳堂 · St Thomas Nave and Transepts');
  westGable();
  westNave();
  transeptFace(-1);
  transeptFace(1);
  shoulders();
  steepRoofs();
  B(336.812, 474.794, 0.078, 339.424, 475.156, 7.785, plum);
  group('圣多马堂圣坛、小堂及更衣室 · St Thomas Chancel and Sacristy');
  chancel();
  ladyChapel();
  sacristy();
}
