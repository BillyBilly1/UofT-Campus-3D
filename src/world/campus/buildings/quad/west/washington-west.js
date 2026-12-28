// Washington, last two pairs before the service lane. Keep the slanted
// west parcel and align its porch and steps in the same survey frame.
// Compare the view back through 18's bedroom sash to the front of 19.
import { B, V, M, X, Y, Z, face, quad, line, group, place, turn, stroke, red, concrete } from '../../robarts/sussex-detail.js';
import { iron, zinc, sill, brass, flue, guard, intake, downlight, sign } from '../../robarts/huron-detail.js';
import { houseWall as wall, ashlar, pale, tar, oak, fir, sash, segment, meter, drip, pipe, vent, sheet, hip,
  gableRoof, pilaster, directions } from './fabric.js';
import { white, cream, grey, slateB, slate, sage, rain, lintel, umber, brickSide, redBed, stone, hung, bedroom,
  utility, rearDoor, numbered, gardenPaths, frontDoor, boards, streetWall, serviceWall, bow, bayLights,
  flankGable, valleyRoof, verandaPier } from './washington-parts.js';
import { westPorches, washingtonPaths } from '../../../../../simulation/campus/quad-west.js';
import { openPot } from '../../flues.js';

const body = red(0x934633), rose = red(0x995142), side = red(0x854334);
const dark = new M(0x324841, 0.0218), paint = new M(0xd8cdb5, 0.0218);
const roof = new M(0x888279, 0.0214), ash = new M(0x575454, 0.0218);
const cap = new M(0xa4a59e, 0.319), clay = new M(0xaa6448, 0.0212);
const hearth = new M(0xa18b79, 0.0212), slateBlue = new M(0x404854, 0.0218);

function porchSeventeen(f) {
  const h = 3.357;
  boards(f, 1.039, 11.248, cream, umber);
  for (const x of [1.253, 4.316, 7.689, 11.041]) {
    pilaster(x, -2.288, f.top, 1.331, 0.274, body);
    B(x - 0.194, -2.493, 1.31, x + 0.194, -2.103, 1.411, pale);
    verandaPier(x, -2.288, 1.408, h, cream);
    for (const k of directions) {
      if ((x < 2 && k < 0) || (x > 10 && k > 0)) continue;
      stroke(x + k * 0.083, -2.342, h - 0.414, x + k * 0.531, h - 0.021, 0.109, cream, 0.108);
      stroke(x + k * 0.122, -2.358, h - 0.223, x + k * 0.263, h - 0.069, 0.041, paint, 0.14);
    }
  }
  B(1.049, -2.419, h, 11.249, -2.178, h + 0.218, paint);
  B(1.031, -2.459, h + 0.063, 11.292, -2.371, h + 0.103, dark);
  for (const x of [1.233, 11.034]) B(x - 0.112, -2.319, h, x + 0.112, -0.213, h + 0.226, cream);
  hip(0.719, 11.611, -2.753, 0.112, 3.699, 4.126, 2.142, 10.108, -0.471, -0.314, slate, zinc, paint, 0.199);
  for (const x of [5.223, 6.771]) downlight(x, -1.127, 3.552, 2.732, 3.12);
  for (const x of [4.394, 7.554]) {
    pipe(x, 0, 4.096, 7.323, rain);
    line(x, -0.077, 7.3, x, -0.269, 7.406, 0.052, rain);
  }
  pipe(1.064, -2.261, 0.302, 3.605, cream);
  for (const [u, v, text] of [[4.304, -2.468, '15'], [7.702, -2.468, '17']]) {
    B(u - 0.147, v, 2.342, u + 0.147, v + 0.046, 2.565, dark);
    sign(text, u, v - 0.01, 2.391, 0.177, 0.122, cream);
  }
}

// Asymmetric rear. No. 17 has the cropped kitchen corner at the lane,
// no. 15 has a narrower return against 13. The raised, full-height rear
// staircase on the party line extends two metres beyond both kitchens.
function backFifteen() {
  const h = 7.401, d = 17.498;
  turn(1.216, d, 3, () => {
    serviceWall(0, d - 9.933, h, rose, [utility(1.425, 0.832), bedroom(1.437, 0.751, 4.834, 6.682),
      bedroom(4.742, 0.613, 5.409, 6.664), utility(5.573, 0.983)], 1519, [0.143]);
    intake(3.027, 0, 0.644, 0.706, 0.441, zinc);
  });
  turn(10.738, 9.933, 1, () => serviceWall(0, 7.78, h, brickSide, [utility(1.617, 0.833),
    bedroom(1.697, 0.751, 4.968, 6.733), utility(4.812, 0.971), bedroom(5.883, 0.871, 5.065, 6.698)],
  1771, [7.564]));
  turn(3.596, d, 2, () => serviceWall(0, 2.38, h, rose, [
    utility(1.224, 1.127, 1.221, 2.936), bedroom(1.226, 0.912, 4.863, 6.665)], 1523, [2.241]));
  turn(10.738, 17.713, 2, () => serviceWall(0, 1.821, h, body, [utility(0.926, 0.836, 1.465, 2.812),
    bedroom(0.902, 0.815, 4.877, 6.667)], 1776));
  turn(3.596, 19.692, 3, () => serviceWall(0, 2.194, 7.409, redBed, [bedroom(1.193, 0.622, 4.646, 6.697)], 1556));
  turn(8.917, 17.713, 1, () => serviceWall(0, 1.979, 7.416, redBed, [utility(1.19, 0.649, 1.593, 2.806)], 1779));
  turn(8.917, 19.692, 2, () => {
    serviceWall(0, 5.321, 7.411, redBed, [rearDoor(1.031, 0.956, dark), rearDoor(4.331, 0.961, umber),
      bedroom(1.108, 0.722, 4.626, 6.634), bedroom(4.287, 0.864, 4.863, 6.734)], 1790);
    pipe(2.664, 0, 0.261, 7.343);
    B(0.017, -1.341, 0.067, 5.297, -0.006, 0.143, concrete);
  });
  sheet(1.107, 10.846, 9.821, 17.603, 7.489, roof, 1.074, zinc);
  sheet(8.813, 10.843, 17.546, 17.82, 7.483, roof, 0.936, zinc);
  sheet(3.473, 9.047, 17.493, 19.791, 7.535, roof, 0.917, zinc);
  for (const x of [3.488, 9.043]) B(x - 0.057, 17.507, 7.384, x + 0.057, 19.813, 7.618, cap);
  B(3.474, 19.689, 7.456, 9.032, 19.822, 7.602, cap);
  for (const y of [14.799, 15.588]) vent(1.867, y, 7.481, 0.364, 0.092);
  vent(7.26, 11.047, 7.478, 0.544, 0.149);
  vent(4.893, 16.912, 7.493, 0.439, 0.11, rain);
  B(10.037, 11.246, 7.483, 10.678, 12.41, 7.588, tar);
  B(10.137, 11.382, 7.573, 10.575, 12.252, 7.789, cap);
  // The long, narrow gable ridge in the centre is behind the main roof.
  gableRoof(6.073, 5.334, 10.345, 7.528, 9.411, 3.782, grey, zinc);
  turn(7.971, 10.324, 2, () => {
    flankGable(0, 1.897, 3.787, 7.516, 9.407, redBed, lintel,
      hung(1.912, 0.659, 7.736, 8.801, 'slat'), 1793);
    for (const s of directions)
      stroke(1.897, -0.082, 9.419, 1.897 + s * 1.894, 7.538, 0.106, cap, 0.067);
  });
}

export function washingtonFifteen() {
  group('华盛顿大道十五号与十七号 · Washington Ave 15 and 17');
  const f = westPorches.washington1517;
  turn(f.x, f.y, 2, () => {
    const h = 7.416;
    streetWall(0, 0.449, h, body, [], 1501);
    bow(2.392, 3.886, 1.865, 1.069, h, body, bayLights(1.143, 0.759, 1.343, 3.139, 4.966, 6.892,
      [null, 'parted', 'parted', 'curtain', 'slat', null]), 1502, pale);
    const a = frontDoor(5.237, 1.164, f.top, dark, cream, false);
    const b = frontDoor(6.745, 1.191, f.top, umber, paint, false);
    streetWall(4.335, 6.022, h, body, [a, hung(5.227, 0.876, 4.946, 6.875, 'slat')], 1506, 0, pale);
    streetWall(6.022, 7.705, h, rose, [b, hung(6.778, 0.867, 4.95, 6.885, null)], 1701);
    numbered(a, 15, -1, 1);
    numbered(b, 17, 1, 1);
    bow(9.635, 3.86, 1.819, 0.858, h, rose, bayLights(1.153, 0.739, 1.367, 3.123, 4.907, 6.908,
      ['curtain', 'slat', null, 'reed', null, 'parted']), 1703);
    streetWall(11.565, 12.064, h, rose, [], 1708);
    porchSeventeen(f);
    turn(0, 9.933, 3, () => {
      serviceWall(0, 9.933, h, side, [bedroom(1.776, 0.748, 4.783, 6.81),
        utility(1.771), utility(4.046, 0.645, 1.662, 2.843),
        hung(6.353, 0.889, 3.593, 5.988, 'reed'), utility(7.847, 0.822)], 1510, [0.224]);
      flankGable(-0.188, 5.829, 10.139, h, 11.14, side, pale, hung(5.795, 0.715, 8.143, 9.818, null), 1512);
      meter(8.686, 0, 1.58);
    });
    turn(12.064, 0, 1, () => {
      serviceWall(0, 9.933, h, brickSide, [utility(2.433, 0.914), bedroom(2.48, 0.754, 4.795, 6.824),
        hung(4.813, 0.61, 3.286, 5.325, null), bedroom(7.003, 0.821, 4.709, 6.841), utility(8.011, 0.91)], 1710, [9.774]);
      flankGable(-0.206, 4.104, 10.121, h, 11.14, brickSide, sill, hung(4.079, 0.756, 8.188, 9.863, 'parted'), 1711);
      meter(1.594, 0, 1.631);
    });
    turn(12.064, 9.933, 2, () => {
      wall(0, 1.326, 0.063, h, brickSide, [utility(0.661, 0.689)], 1715);
      wall(1.326, 10.848, 6.741, h, redBed, [], 1716);
      wall(10.848, 12.064, 0.061, h, redBed, [], 1516);
    });
    valleyRoof(-0.147, 12.218, -0.206, 4.104, 10.121, h, 11.14, grey, [
      [2.392, 2.173, -1.084, 10.982, hung(2.392, 0.827, 8.033, 9.691, 'curtain'), body, white, true],
      [6.046, 1.351, -0.243, 10.654, sash(6.046, 1.834, 7.788, 1.188, 2, white, { drape: 'slat' }), cream, white, null, 9.796],
      [9.635, 2.147, -0.883, 10.904, hung(9.635, 0.814, 8.043, 9.598, 'slat'), rose, cream, true],
    ], 1517);
    for (const [x, y, bottom, height] of [[0.443, 3.935, 10.26, 11.304], [11.599, 3.902, 10.359, 11.265]]) {
      B(x - 0.335, y - 0.381, bottom, x + 0.335, y + 0.381, height, side);
      B(x - 0.387, y - 0.433, height - 0.107, x + 0.387, y + 0.433, height + 0.029, sill);
      openPot(x, y, height + 0.025, 0.267, 0.201, 0.237, clay, side);
    }
    backFifteen();
  });
  gardenPaths(washingtonPaths.slice(8, 10));
}

// At 19 the first-floor sills remain exposed to either side of a shallow
// white canopy. The street wall is set back 0.9 m behind both bows.
// Seen through the upper-right sash in 18-Washington-Bedroom-2.
function awningNineteen(f) {
  const z = f.top;
  boards(f, 2.637, 8.492, white, paint, false);
  // Level entrance canopy with a pressed metal apron returning at the
  // two sides. The outer bay edges project beyond it.
  const l = 2.339, r = 8.731, y = -2.542;
  for (const [x, d] of [[2.841, -2.093], [3.528, -2.071], [7.127, -2.071], [8.276, -2.081]]) {
    B(x - 0.086, d - 0.091, z, x + 0.086, d + 0.091, 3.079, white);
    B(x - 0.113, d - 0.109, z, x + 0.113, d + 0.109, z + 0.212, pale);
    B(x - 0.132, d - 0.129, 3.042, x + 0.132, d + 0.129, 3.131, white);
    B(x - 0.054, d - 0.219, 3.117, x + 0.054, -0.153, 3.248, cream);
  }
  B(2.636, -2.196, 3.111, 8.52, -1.991, 3.288, cream);
  // Roof panels have real standing seams. Close both fascia ends and
  // return the underside so that the porch is solid from the path.
  const a = new V(l, y, 3.31), u = X.scale(r - l), v = new V(0, 2.701, 0.339);
  const b = a.add(u), c = b.add(v), d = a.add(v), t = Z.scale(0.083);
  quad(a, b, c, d, cap);
  quad(d.sub(t), c.sub(t), b.sub(t), a.sub(t), white);
  for (const [p, q] of [[a, b], [b, c], [c, d], [d, a]]) quad(p.sub(t), q.sub(t), q, p, white);
  for (let i = 0; i < 11; ++i) {
    const x = l + (r - l) * (i + 0.5) / 11;
    line(x, y, 3.313, x, 0.146, 3.654, 0.017, rain, 4);
  }
  B(l - 0.031, y - 0.084, 3.199, r + 0.031, y + 0.033, 3.35, white);
  for (const x of [4.483, 6.158]) downlight(x, -1.052, 3.412, 2.924, 2.962);
  pipe(8.459, -2.263, 0.241, 3.333, white);
  line(8.459, -2.445, 3.309, 8.459, -2.318, 3.148, 0.049, white);
  // Low slatted enclosure under the timber boards.
  for (const [a, b] of [[2.705, 3.671], [6.984, 8.453]])
    for (let u = a; u < b; u += 0.091) B(u, -2.229, 0.163, u + 0.047, -2.184, z - 0.143, paint);
}

function kitchenTwentyOne() {
  // The right angle of the back lane crosses the rotated lot. The older
  // western kitchen steps twice before meeting the narrow rear shed.
  turn(1.75, 16.297, 3, () => {
    serviceWall(0, 6.621, 7.026, brickSide, [utility(1.437, 0.921), bedroom(1.53, 0.832, 4.462, 6.44),
      bedroom(4.613, 0.648, 4.878, 6.204), utility(5.411, 0.776)], 1921, [0.241]);
    intake(3.198, 0, 0.628, 0.677, 0.381);
  });
  turn(11.424, 9.676, 1, () => serviceWall(0, 3.957, 7.127, side, [utility(1.469, 1.023),
    bedroom(2.168, 0.913, 4.749, 6.566)], 2161, [3.781]));
  turn(11.424, 13.633, 2, () => {
    wall(0, 1.281, 0.074, 7.158, body, [utility(0.634, 0.597, 1.461, 2.606)]);
    meter(1.035, 0, 1.583);
  });
  turn(10.143, 13.633, 1, () => serviceWall(0, 2.664, 7.171, side, [
    bedroom(1.335, 0.831, 4.761, 6.517), utility(1.41, 0.871, 1.344, 2.631)], 2164));
  turn(10.143, 16.297, 2, () => {
    serviceWall(0, 8.393, 7.143, rose,
      [bedroom(0.861, 0.842, 4.744, 6.444), bedroom(3.176, 0.831, 4.681, 6.428),
        bedroom(5.68, 0.921, 4.672, 6.46), bedroom(7.423, 0.814, 4.697, 6.472)], 2172, [4.319], 3.062);
  });
  // A silver hood and two rectangular vents lie either side of the
  // short gable that crosses the centre of the back pitch.
  sheet(1.594, 10.341, 9.466, 16.449, 7.246, roof, 1.041, cap);
  sheet(10.249, 11.531, 9.598, 13.768, 7.215, roof, 0.714, cap);
  for (const [x, w] of [[2.986, 1.657], [8.771, 1.862]]) {
    B(x - w / 2, 10.196, 7.233, x + w / 2, 11.337, 7.466, cap);
    B(x - w / 2 - 0.055, 10.136, 7.462, x + w / 2 + 0.055, 11.377, 7.53, white);
    turn(x, 11.347, 2, () => intake(0, 0, 7.282, w - 0.148, 0.122, rain));
  }
  vent(10.508, 12.572, 7.223, 0.476, 0.086, zinc);
  gableRoof(5.677, 5.251, 10.723, 7.266, 9.112, 3.763, grey, zinc, 0.224);
  turn(7.529, 10.707, 2, () => {
    flankGable(0, 1.852, 3.704, 7.254, 9.12, rose, null,
      hung(1.828, 0.668, 7.601, 8.449, 'reed'), 2193);
    for (const s of directions)
      stroke(1.854, -0.047, 9.114, 1.854 + s * 1.861, 7.284, 0.136, rain, 0.068);
  });

  // Single storey lean-to runs across both kitchens. Its eastern corner
  // has the shortest return to the access path.
  turn(1.746, 20.377, 3, () => serviceWall(0, 4.08, 2.937, brickSide,
    [utility(1.122, 1.083, 1.321, 2.546), utility(2.904, 0.936, 1.371, 2.52)], 1938));
  turn(10.143, 16.297, 1, () => {
    wall(0, 4.08, 0.071, 2.943, side, [hung(2.129, 1.031, 1.304, 2.512, 'slat')], 2186);
    pipe(3.941, 0, 0.304, 2.941, rain);
  });
  turn(10.143, 20.377, 2, () => {
    serviceWall(0, 8.397, 2.935, redBed,
      [rearDoor(0.983, 0.907, umber), sash(2.967, 1.517, 1.213, 1.265, 2, white, { drape: 'slat' }),
        utility(5.379, 1.183, 1.324, 2.542), rearDoor(7.282, 0.911, slateBlue)], 2194, [4.21]);
    B(0.057, -1.211, 0.051, 8.338, 0.013, 0.134, concrete);
  });
  const a = new V(1.577, 20.569, 2.984), u = X.scale(8.769), v = new V(0, -4.319, 0.522);
  const b = a.add(u), c = b.add(v), d = a.add(v);
  quad(b, a, d, c, slateB);
  quad(a.sub(Z.scale(0.077)), b.sub(Z.scale(0.077)), c.sub(Z.scale(0.077)), d.sub(Z.scale(0.077)), paint);
  for (const [p, q] of [[b, a], [a, d], [d, c], [c, b]])
    line(p.x, p.y, p.z, q.x, q.y, q.z, 0.065, rain, 5);
  quad(new V(1.746, 20.377, 2.976), new V(1.746, 16.297, 2.922),
    new V(1.746, 16.297, 3.521), new V(1.746, 16.297, 3.521), brickSide);
  quad(new V(10.143, 16.297, 2.917), new V(10.143, 20.377, 2.976),
    new V(10.143, 16.297, 3.51), new V(10.143, 16.297, 3.51), side);
}

export function washingtonNineteen() {
  group('华盛顿大道十九号与二十一号 · Washington Ave 19 and 21');
  const f = westPorches.washington1921;
  place(new V(f.x, f.y), new V(f.c, f.s), () => {
    const h = 7.509;
    streetWall(0, 0.267, h, rose, [], 1901);
    const lights = bayLights(1.086, 0.673, 1.148, 2.943, 4.686, 6.891,
      ['parted', null, 'parted', null, 'parted', null]);
    lights[1][0].split = 2.377;
    bow(1.909, 3.284, 1.563, 0.896, h, rose, lights, 1902, white);
    const a = frontDoor(4.484, 1.088, f.top, slateBlue, white, false);
    const b = frontDoor(6.161, 1.099, f.top, umber, white, false);
    streetWall(3.551, 5.422, h, rose, [a, hung(4.519, 0.943, 4.891, 6.904, 'parted')], 1910, 0, white);
    streetWall(5.422, 7.137, h, body, [b, hung(6.208, 0.866, 4.858, 6.85, 'slat')], 2101, 0, sill);
    numbered(a, 19, -1, 1);
    numbered(b, 21, 1, 1);
    bow(9.102, 3.93, 1.867, 0.882, h, body, bayLights(1.118, 0.716, 1.161, 3.029, 4.801, 6.882,
      ['slat', 'parted', 'curtain', null, 'parted', null]), 2104, sill);
    streetWall(11.067, 11.664, h, body, [], 2110);
    awningNineteen(f);
    turn(0, 9.676, 3, () => {
      serviceWall(0, 9.676, h, brickSide, [bedroom(1.686, 0.769, 4.938, 6.779),
        utility(2.135, 0.978), hung(4.424, 0.736, 2.683, 4.897, 'reed'),
        bedroom(7.061, 0.812, 4.879, 6.804), utility(7.104, 0.793, 1.433)], 1916, [0.211]);
      flankGable(-0.161, 5.529, 9.939, h, 11.16, brickSide, white, hung(5.452, 0.791, 8.058, 9.995, 'slat'), 1918);
      meter(8.487, 0, 1.632);
      pipe(9.481, 0, 0.262, h - 0.142, white);
    });
    turn(11.664, 0, 1, () => {
      serviceWall(0, 9.676, h, side, [utility(1.504, 0.938), bedroom(1.548, 0.791, 4.926, 6.755),
        hung(3.695, 0.656, 3.377, 5.349, null), utility(6.475, 0.751, 1.94, 2.859),
        bedroom(7.694, 0.827, 4.836, 6.749), utility(8.189, 0.991)], 2115, [9.451]);
      flankGable(-0.263, 4.147, 9.837, h, 11.16, side, lintel,
        hung(4.128, 0.847, 8.129, 10.096, 'parted'), 2119);
      meter(2.637, 0, 1.693);
      intake(4.789, 0, 0.891, 0.649, 0.32, ash);
    });
    turn(11.664, 9.676, 2, () => {
      wall(0, 0.24, 0.048, h, side);
      wall(0.24, 9.914, 6.589, h, brickSide);
      wall(9.914, 11.664, 0.061, h, brickSide, [utility(10.817, 0.793)], 1989);
    });
    valleyRoof(-0.134, 11.794, -0.263, 4.147, 9.837, h, 11.16, slate, [
      [1.909, 1.947, -0.921, 11.037, hung(1.909, 0.835, 8.127, 9.881, 'parted'), rose, white, true],
      [5.35, 1.267, -0.297, 10.719, sash(5.35, 1.413, 7.839, 1.246, 2, white,
        { drape: 'slat', room: 0.872 }), paint, white, false, 9.766],
      [9.102, 2.151, -0.905, 10.928, hung(9.102, 0.81, 8.015, 9.854, null), body, cream, true],
    ], 1921, white);
    flue(0.484, 4.283, 10.223, 11.292, redBed);
    flue(11.076, 4.382, 10.052, 11.3, side);
    kitchenTwentyOne();
  });
  gardenPaths(washingtonPaths.slice(10, 12));
}

export function washingtonWest() {
  washingtonFifteen();
  washingtonNineteen();
}
