// 1 Washington Ave. The long ridge faces the park side lane. There is
// no readable street-level image of the north door in the source set.
// Keep it plain. The oblique gables and stepped kitchen are measured
// against the 2025 aerial and Toronto building envelope 137790.
import { B, V, M, X, Y, Z, face, quad, turn, line, group, red, concrete } from '../../robarts/sussex-detail.js';
import { zinc, iron, sill, entry, guard, flue, downlight, intake } from '../../robarts/huron-detail.js';
import { houseWall as wall, sash, cellar, ashlar, pale, meter, jack, drip, pipe, treads,
  directions } from './fabric.js';
import { white, cream, grey, umber, rain, redBed, brickSide, hung, bedroom, utility, rearDoor, numbered,
  gardenPaths, frontDoor, flankGable, valleyRoof, serviceWall, verge } from './washington-parts.js';
import { westPorches, washingtonPaths } from '../../../../../simulation/campus/quad-west.js';

const body = red(0x944b3a), returns = red(0x884a36), sillStone = new M(0xb69f84, 0.0212);
const cornice = new M(0xd4ccb5, 0.0218), shutters = new M(0x465951, 0.0218);
const cap = new M(0x9c9e99, 0.327);
const heights = { top: 11.89, h: 7.6 };

function raised(l, r, m, holes, seed, base = 0.065) {
  wall(l, r, base, 0.963, ashlar, holes.filter((p) => p.low < 0.95), seed);
  drip(l, r, 0, 0.914, 0.062, 0.079, sill);
  const upper = holes.filter((p) => p.low > 0.95);
  wall(l, r, 0.963, heights.h, m, upper, seed + 29);
  for (const f of upper) {
    if (f.door) continue;
    jack(f.x, 0, f.z, f.r * 2, redBed, null, 0.183);
    drip(f.x - f.r - 0.107, f.x + f.r + 0.107, 0, f.low - 0.115, 0.126, 0.079, sillStone);
    const d = f.depth ?? 0.159;
    // Side stops, a small projecting brick drip and sash guides.
    for (const s of directions) {
      const u = f.x + s * (f.r - 0.036);
      B(u - 0.025, d - 0.102, f.low + 0.014, u + 0.025, d - 0.034, f.z - 0.015, cream);
      if (f.r > 0.41)
        B(u - 0.049, -0.066, f.low - 0.177, u + 0.048, 0.009, f.low - 0.091, brickSide);
    }
    drip(f.x - f.r - 0.176, f.x + f.r + 0.176, 0, f.z + 0.176, 0.043, 0.054, returns);
  }
  drip(l, r, 0, heights.h - 0.314, 0.048, 0.075, redBed);
  drip(l, r, 0, heights.h - 0.192, 0.081, 0.089, m);
}
function north(f) {
  const { h, top } = heights;
  const door = frontDoor(3.629, 1.324, f.top, shutters, white, false);
  raised(0, 6.901, body, [door, cellar(1.227, 0.947, 0.332, 0.488), cellar(5.794, 1.007, 0.351, 0.471),
    hung(1.33, 1.091, 1.735, 3.63, 'parted'), hung(5.755, 1.022, 1.741, 3.647, 'slat'),
    hung(1.336, 0.981, 5.033, 6.985, 'slat'), hung(3.612, 0.821, 5.092, 6.957, null),
    hung(5.741, 0.989, 5.054, 6.993, 'curtain')], 101);
  numbered(door, 1, -1, 1);
  for (const u of [3.327, 3.953]) B(u - 0.021, 0.086, 3.144, u + 0.021, 0.167, 3.418, white);
  for (const x of [1.332, 5.748]) {
    const d = x < 2 ? 0.511 : 0.478;
    B(x - d - 0.093, -0.051, 3.821, x + d + 0.093, 0.013, 3.963, sillStone);
    B(x - d - 0.067, -0.057, 7.155, x + d + 0.067, 0.011, 7.271, sillStone);
  }
  for (const x of [0.129, 6.772]) {
    B(x - 0.128, -0.12, 7.246, x + 0.128, 0.054, 7.555, body);
    for (let i = 0; i < 3; i++) drip(x - 0.147, x + 0.147, -0.091, 7.253 + i * 0.106, 0.065 + i * 0.042, 0.073, brickSide);
  }
  flankGable(-0.177, 3.379, 7.086, h, top, body, pale,
    sash(3.354, 1.558, 8.356, 1.696, 2, white, { drape: 'parted', room: 1.37 }), 107);
  verge(3.379, -0.281, h, top, 3.569, cream, false);
  intake(3.353, -0.025, 10.532, 0.584, 0.343, shutters);
  // Raised stone stoop on the measured pavement. A narrow timber hood
  // stops short of both outer lights. Brackets bridge the brick jambs.
  B(2.613, -0.965, 0.065, 4.647, 0.012, f.top - 0.135, ashlar);
  treads(f, iron, pale);
  for (const x of [2.647, 4.611]) turn(x, -0.957, 1, () => guard(0, 0.863, 0, f.top, 0.881, iron));
  for (const x of [2.626, 4.621]) {
    B(x - 0.065, -1.241, 3.689, x + 0.065, -0.004, 3.811, cream);
    line(x, -0.071, 3.1, x, -0.887, 3.723, 0.072, cream, 4);
    B(x - 0.063, -0.112, 2.968, x + 0.063, -0.002, 3.733, cream);
  }
  B(2.336, -1.346, 3.799, 4.907, 0.084, 3.924, cream);
  B(2.277, -1.397, 3.906, 4.962, 0.079, 3.982, cap);
  for (const x of [2.521, 3.037, 3.567, 4.089, 4.614]) B(x - 0.013, -1.384, 3.982, x + 0.013, -0.009, 4.013, zinc);
  downlight(3.623, -0.783, 3.792, 3.112, 3.7);
  // Rounded gutter outlets turn into both rake ends.
  for (const [x, k] of [[0.208, -1], [6.731, 1]]) {
    line(x, -0.081, h - 0.158, x + k * 0.389, -0.144, h - 0.042, 0.056, rain, 7);
    B(x + k * 0.387 - 0.079, -0.223, h - 0.131, x + k * 0.387 + 0.079, 0.067, h - 0.011, cap);
  }
  pipe(0.208, 0, 0.306, h - 0.096, rain);
  pipe(6.731, 0, 0.294, h - 0.128, rain);
}

// East wall on the lane. The southern half continues past the other
// kitchen and has direct service access below the isolated roof dormer.
function parkSide() {
  const { h, top } = heights;
  turn(0, 22.914, 3, () => {
    raised(0, 4.815, brickSide, [cellar(1.831, 0.939), utility(1.76, 0.903, 1.592, 3.429),
      bedroom(1.77, 0.839, 4.969, 6.862), hung(3.817, 0.772, 5.27, 6.663, 'slat')], 119);
    const f = entry(6.791, 1.085, 0.212, 2.591, { wood: true, trim: umber, depth: 0.193 });
    wall(4.815, 8.187, 0.071, h, brickSide, [f, hung(6.71, 0.756, 3.892, 5.952, 'reed')], 126);
    for (const [a, b] of [[4.815, 6.236], [7.354, 8.187]]) {
      wall(a, b, 0.068, 0.956, ashlar, [], 12, -0.014);
      drip(a, b, 0, 0.916, 0.067, 0.081, sill);
    }
    B(5.813, -0.837, 0.093, 7.762, 0.052, 0.212, concrete);
    B(5.951, -0.774, 2.832, 7.649, 0.072, 2.93, zinc);
    for (const x of [6.001, 7.581]) line(x, -0.609, 2.854, x, -0.063, 2.416, 0.031, iron, 4);
    downlight(6.788, -0.443, 2.83, 2.666, 2.879);
    pipe(5.046, 0, 0.271, h - 0.079, zinc);
    raised(8.187, 22.914, body, [
      cellar(10.212, 0.887), cellar(14.724, 1.025), cellar(19.92, 1.051),
      utility(10.15, 0.815, 1.761, 3.477), hung(12.328, 0.831, 1.642, 3.578, 'slat'),
      hung(14.744, 1.032, 1.69, 3.588, 'parted'), utility(18.264, 0.851, 1.815, 3.514),
      utility(20.827, 1.021, 1.811, 3.627), bedroom(9.994, 0.854, 4.977, 6.86),
      hung(12.247, 0.861, 4.885, 6.951, 'curtain'), hung(14.761, 0.973, 4.981, 6.962, 'parted'),
      hung(18.213, 0.867, 5.08, 6.951, null), bedroom(20.819, 0.863, 5.036, 6.993)], 132);
    pipe(0.206, 0, 0.279, h - 0.089, rain);
    pipe(16.683, 0, 0.36, h - 0.131, zinc);
    for (const x of [0.206, 5.046, 16.683])
      line(x, -0.075, h - 0.144, x, -0.256, h - 0.058, 0.046, rain);
    // Dressed eave along the full lane wall.
    drip(0, 22.911, 0, 7.282, 0.059, 0.059, redBed);
    for (const x of [0.365, 2.975, 4.745, 7.932, 9.137, 11.273, 13.549, 16.198, 17.115, 19.483, 22.433]) {
      B(x - 0.086, -0.147, 7.332, x + 0.086, -0.069, 7.506, cream);
      B(x - 0.112, -0.195, 7.455, x + 0.112, -0.09, 7.531, cornice);
    }
    meter(8.837, 0, 1.579);
    intake(3.883, 0, 1.055, 0.634, 0.429, zinc);
    intake(17.398, 0, 0.477, 0.711, 0.348, iron);
    valleyRoof(-0.177, 23.106, -0.177, 3.379, null, h, top, grey,
      [[12.451, 1.627, -0.224, 10.43, sash(12.451, 1.327, 7.807, 1.272, 2, white, { drape: 'parted' }),
        cream, white, false, 9.425]], 141, cornice);
  });
}
function westFace() {
  const { h, top } = heights;
  turn(6.901, 0, 1, () => {
    raised(0, 10.516, returns, [cellar(2.67, 0.977), hung(2.664, 0.881, 1.719, 3.621, 'parted'),
      hung(4.995, 0.698, 2.133, 3.38, 'reed'), utility(8.33, 0.856, 1.667, 3.411),
      bedroom(2.7, 0.847, 5.016, 6.966), hung(5.871, 0.815, 4.116, 6.232, 'slat'),
      bedroom(8.344, 0.911, 4.929, 6.865)], 158);
    pipe(10.263, 0, 0.253, h - 0.118);
    // The rectangular kitchen bay has full, perpendicular cheek walls.
    turn(10.516, 0, 3, () => raised(0, 1.141, body, [hung(0.589, 0.593, 5.157, 6.888, 'reed')], 161));
    turn(10.516, -1.141, 0, () => {
      raised(0, 5.367, body, [cellar(3.871, 0.996), utility(1.242, 0.913, 1.623, 3.347),
        utility(3.882, 0.919, 1.682, 3.477), bedroom(1.241, 0.872, 4.934, 6.775),
        bedroom(3.905, 0.83, 5.066, 6.889)], 163);
      pipe(5.193, 0, 0.233, h - 0.1, rain);
    });
    turn(15.883, -1.141, 1, () => raised(0, 0.937, body, [], 168));
    turn(15.883, -0.204, 0, () => raised(0, 4.413, brickSide,
      [utility(2.136, 1.064, 1.706, 3.409), bedroom(2.172, 0.842, 4.822, 6.785)], 169));
    valleyRoof(-0.192, 20.479, -0.233, 3.522, null, h, top, grey, [
      [7.707, 1.588, -0.275, 10.376, sash(7.707, 1.523, 7.784, 1.228, 2, white,
        { drape: 'slat' }), cream, white, false, 9.363],
      [13.206, 2.739, -1.157, 11.549, hung(13.206, 0.957, 8.097, 10.095, 'parted'), body, white, null],
    ], 171, cornice, false);
  });
  flue(6.412, 4.971, 7.817, 9.262, redBed);
  flue(7.249, 13.44, 10.151, 11.574, body);
}
function rear() {
  // Close the end of the shorter west pitch at the elbow; the long
  // eastern roof continues to the southern service door.
  const { top, h } = heights;
  turn(7.105, 20.296, 2, () => {
    raised(0, 3.726, brickSide, [utility(1.618, 0.987, 1.646, 3.512),
      bedroom(1.613, 0.944, 4.981, 6.87)], 178);
    const p = new V(-0.026, 0, h), q = new V(3.726, 0, h), r = new V(3.726, 0, top);
    quad(p, q, r, r, brickSide);
    intake(2.84, 0, 8.776, 0.656, 0.641, shutters);
    pipe(0.16, 0, 0.281, h - 0.094);
  });
  turn(3.379, 20.296, 1, () => {
    wall(0, 2.618, 0.056, top, returns, [hung(1.264, 0.886, 5.016, 6.805, 'slat'),
      hung(1.361, 0.822, 8.335, 9.949, 'reed')], 185);
    drip(0, 2.618, 0, top - 0.185, 0.112, 0.127, cornice);
  });
  turn(3.379, 22.914, 2, () => {
    serviceWall(0, 3.379, h, returns, [rearDoor(1.177, 0.931, shutters),
      utility(2.688, 0.599, 1.626, 2.639), bedroom(1.694, 0.883, 4.93, 6.784)], 191, [3.201]);
    const p = new V(0, 0, h), q = new V(3.557, 0, h), r = new V(0, 0, top);
    quad(p, q, r, r, returns);
    intake(0.838, 0, 8.626, 0.717, 0.587);
  });
  B(3.0, 20.264, 0.019, 7.089, 22.467, 0.124, concrete);
  for (const x of [4.583, 5.831])
    face(new V(x, 20.316, 0.132), X.scale(0.013), Y.scale(2.132), zinc);
  B(-0.611, 22.891, 0.022, 3.635, 24.623, 0.127, concrete);
}
export function washingtonOne() {
  group('华盛顿大道一号与公园巷 · Washington Ave 1 at the park lane');
  const f = westPorches.washington1;
  turn(f.x, f.y, 2, () => {
    north(f);
    parkSide();
    westFace();
    rear();
  });
  gardenPaths(washingtonPaths.slice(12, 13));
}
