import { V } from '../../engine/geometry/math.js';
import { robertHalf, west, east, inward, wcGrade, unit, roadEdge, radius, ramp } from './grade.js';
import { axis as _axis, spadina } from './plan.js';
import { seatPaving, plazaTop } from './site-levels.js';
import { ground, top } from './trail-grade.js';
import { grade } from './paths.js';

export const pedestrianModels = [
  4, 2, 1, 8, 3, 6, 2, 10, 5, 7, 12, 9, 11, 13, 5, 3, 11, 10, 2, 9, 0, 4, 7, 8, 3, 10, 6, 12, 1, 13, 4, 12, 2, 7, 6, 1,
  10, 5, 2, 3, 4, 7, 1, 3, 5, 9, 10, 2, 11, 13, 9, 0, 6, 2, 1, 12, 5, 3, 4, 13, 9, 11, 1, 10, 8, 4, 5, 7, 2, 12, 8, 10,
  13, 6, 4, 9,
];

// Lower hull of each shoe in millimetres from its neutral ankle axis and
// sole plane. For every shoe we sampled the bind mesh under 225 possible
// pitches and side slopes. The first sample is the flat contact point.
// Mirror the lateral coordinate for the other shoe.
export const supports = [
  [
    new V(58.3, -79.9, -1.8),
    new V(-58.8, 12.8, 0.6),
    new V(172.5, -30.6, 3.1),
    new V(-62.2, -53.4, 0),
    new V(206.6, -81.8, 7.9),
    new V(145.4, -112.2, 2.2),
  ],
  [
    new V(106.3, -50.4, -3.7),
    new V(-33.4, -20.2, 0.4),
    new V(190.1, -87.2, 6.7),
    new V(172.2, -38.5, 1.9),
    new V(143.4, -68.5, -2.7),
    new V(143, -18.2, 0.3),
  ],
  [
    new V(63.4, -78.7, -1.8),
    new V(-58.7, 12.8, 0.6),
    new V(177.9, -27.6, 3.1),
    new V(-62.2, -53.4, 0),
    new V(211.5, -85.2, 7.9),
    new V(149.1, -108.9, 2.2),
  ],
  [
    new V(87.4, -49.5, -2.8),
    new V(-59.7, -5.1, 1.1),
    new V(170.6, -79.8, 2.1),
    new V(123.8, -11.1, 0),
    new V(173.4, -34.1, 3.8),
    new V(139.5, -57.6, -1.7),
  ],
  [
    new V(113.5, -37.4, -2.7),
    new V(-50.4, 5.8, 2.4),
    new V(201, -86.1, 7.1),
    new V(-32.9, -68.4, 0),
    new V(171.1, -25.9, 2.5),
    new V(110.1, -114.5, 0.2),
  ],
  [
    new V(62.9, -83.1, -2.2),
    new V(-58.7, 12.8, 0.6),
    new V(177.9, -29, 3.1),
    new V(212.5, -86.4, 7.9),
    new V(-62.2, -53.4, 0),
    new V(150.3, -118, 2.2),
  ],
  [
    new V(64.9, -23.7, 0),
    new V(-49.1, -36.2, 0.8),
    new V(157.4, -87.3, 4.2),
    new V(149.1, -37.8, 1.8),
    new V(-33, -0.4, 0.2),
    new V(108.9, -92.4, 1.1),
  ],
  [
    new V(62.9, -80.6, -2.4),
    new V(-50.4, 5.8, 2.4),
    new V(196.6, -43.8, 5.4),
    new V(-56.2, -55.7, 1.8),
    new V(142.7, -114.5, 2.1),
    new V(139.9, -15.3, 0.2),
  ],
  [
    new V(114.8, -30.1, -2.9),
    new V(-60.9, 15.2, 1.6),
    new V(183.3, -100.1, 5.7),
    new V(177.8, -22.4, 1.6),
    new V(-30.9, -68.6, 0),
    new V(114.8, -104.8, 0),
  ],
  [
    new V(77.8, -46.2, -3.7),
    new V(-58.6, -7, 0.4),
    new V(145.1, -65.7, -0.1),
    new V(114.7, -15.3, 0.3),
    new V(145.5, -29.9, 1.8),
    new V(135.4, -58.7, -2.1),
  ],
  [
    new V(74.5, -32.8, -1.5),
    new V(-58.7, 12.8, 0.6),
    new V(211.5, -85.2, 7.9),
    new V(-71.8, -33.8, 0.4),
    new V(114.2, -115.5, 1.3),
    new V(179.5, -25.4, 4.2),
  ],
  [
    new V(-18, -19.9, 0),
    new V(166.4, -75.7, 4.5),
    new V(129.6, -12.2, 0.9),
    new V(82.8, -87.4, 0.2),
    new V(-35.1, -26.6, 0.1),
    new V(183.2, -33.5, 6.9),
  ],
  [
    new V(18.9, -69, -1.8),
    new V(181.1, -26.5, 4.1),
    new V(-72.9, -8.8, 1.3),
    new V(149.3, -106.6, 3.1),
    new V(-62.2, -53.4, 0),
    new V(205.6, -74.7, 7.9),
  ],
  [
    new V(138.8, -66.2, 0),
    new V(-48.2, -17.8, 0.5),
    new V(167.2, -50.1, 1.9),
    new V(80.4, -92.4, 0.3),
    new V(127.7, -25.8, 0.1),
    new V(156.8, -90.8, 1.9),
  ],
];

// Six more perimeter contacts per shoe, chosen from the bind mesh
// for 11 mm lips crossed from eight directions.
export const rims = [
  [
    new V(148.1, -47.1, -0.3),
    new V(-74.9, -33.8, 0.4),
    new V(-36.3, 21.1, 0.5),
    new V(25.7, -23.3, -1.2),
    new V(78.8, -108.8, 0.9),
    new V(12.8, -69.4, -1.8),
  ],
  [
    new V(113.3, -96.1, 0.2),
    new V(97.9, -5.1, 0),
    new V(154.9, -89.6, 1.3),
    new V(89.5, -49.2, -2.9),
    new V(-34, -24.1, 0.4),
    new V(78.2, -1.7, 3.2),
  ],
  [
    new V(153.2, -45.9, -0.4),
    new V(-74.8, -33.8, 0.4),
    new V(-42.3, 21.1, 0.5),
    new V(30.5, -20.9, -1.3),
    new V(84.7, -106.9, 0.9),
    new V(114.6, -34.8, -1.3),
  ],
  [
    new V(103.4, -94.1, 1.2),
    new V(-38.7, 7.3, 1.1),
    new V(-59.1, -18, 1.1),
    new V(67, -53.5, -0.7),
    new V(184.5, -51.9, 6.4),
    new V(-52.7, 4.8, 1.1),
  ],
  [
    new V(-32.6, 9.2, 0.3),
    new V(149.3, -44.9, -1.4),
    new V(-67.6, -33.7, 4.2),
    new V(63.3, -76.1, -1.8),
    new V(142.7, -113.8, 2.1),
    new V(-56.2, -55.7, 1.8),
  ],
  [
    new V(153.4, -46.4, -0.6),
    new V(-74.8, -33.8, 0.4),
    new V(-42.3, 21.1, 0.5),
    new V(110.8, -119.6, 1.3),
    new V(74.9, -30.2, -1.9),
    new V(102.1, -93, -1.7),
  ],
  [
    new V(-16.1, 2.8, 0.2),
    new V(168.3, -52.4, 5.3),
    new V(107.6, -102.6, 5.3),
    new V(143.8, -67.2, 0.2),
    new V(-16, 6.2, 6.2),
    new V(-52.4, -38.2, 7),
  ],
  [
    new V(-32.6, 9.2, 0.3),
    new V(149.3, -45, -1.4),
    new V(171.1, -25.9, 2.5),
    new V(-67.6, -33.7, 4.2),
    new V(110.1, -111.7, 0.2),
    new V(171.9, -109.6, 5.1),
  ],
  [
    new V(-43.6, 24.7, 0.3),
    new V(154, -40.7, -1.9),
    new V(-76.8, -29.1, 4.7),
    new V(155.2, -105.8, 1.6),
    new V(-63.5, -48.9, 2.4),
    new V(189.2, -75.1, 5.7),
  ],
  [
    new V(81.8, -92.8, 0.2),
    new V(49.9, 0.3, 1.9),
    new V(46.9, -44.1, -1.8),
    new V(114, -62.4, -2.7),
    new V(82.6, -96.1, 3.9),
    new V(-56.8, -14.6, 0.4),
  ],
  [
    new V(153.5, -44.3, 0.1),
    new V(-37.4, 20.1, 0.5),
    new V(102.8, -90.8, -1.4),
    new V(149.1, -116.4, 3.1),
    new V(-72.9, -8.7, 1.3),
    new V(32.5, -23.1, -0.9),
  ],
  [
    new V(98.8, -9.1, 0.6),
    new V(112.9, -89.6, 0.8),
    new V(-31.8, -16.6, 0.1),
    new V(139.1, -85.3, 1.8),
    new V(161.1, -21.4, 3.9),
    new V(186.6, -55.3, 8.1),
  ],
  [
    new V(-36.7, 11.8, 0.5),
    new V(110.8, -110.2, 1.8),
    new V(63.7, -76.9, -0.8),
    new V(-74.8, -33.8, 0.4),
    new V(154.8, -42.3, 2.2),
    new V(79.3, -104.4, 1.1),
  ],
  [
    new V(-15.3, -0.7, 0.2),
    new V(109.7, -98.7, 4),
    new V(-51.6, -37.8, 5.5),
    new V(177, -65.6, 4.5),
    new V(-15.1, 2.2, 4.8),
    new V(-48.2, -36, 0.6),
  ],
];

// The camera eases through the curb. A placed heel must instead land
// on the physical bevel, the raised bars or the crown of the rail.
export function iron(x, y) {
  let r = -robertHalf - x;
  if (Math.abs(Math.abs(y) - 8.82) < 1 && r >= 0.252 && r <= 0.747) {
    return 0.0046;
  }
  for (let b of [west, east]) {
    r = Math.min(x - b.start, b.end - x);
    if (r < 0.244 || r > 0.747) {
      continue;
    }
    let d = Math.abs(y - _axis(x)) - b.kerb;
    if (d > b.limit - b.kerb - 0.41) {
      continue;
    }
    let q = inward(r, d);
    if (q >= 0.251 && q <= 0.738) {
      return 0.00473;
    }
  }
  return 0;
}

export function surfaceAt(x, y) {
  if (seatPaving(x, y)) {
    return plazaTop;
  }
  {
    let z = ground(x, y);
    if (z) {
      return top(z, x, y);
    }
  }
  if (y < -78) {
    return grade(x, y);
  }

  let z = wcGrade(x, y);
  if (x > 177.4 && x < 230.56 && y >= 9.4835 && y < 13.47) {
    let margin = Math.min(x - 177.4, 230.56 - x, y - 9.4835);
    return z + (0.1546 - z) * unit(margin / 0.013);
  }
  let pitch = (545.78 - 486.337) / 321;
  if (x >= 486.337 + 26 * pitch && x <= 486.337 + 29 * pitch && y >= 121.248 && y <= 121.857) {
    return 0.1472;
  }
  if (y > 75.79 && y < 76.29 && Math.hypot(x - 471.633, y - 76.04) < 0.211) {
    return 0.1501;
  }
  if (x >= 486.337 && x < 545.78 && y >= 119 && y <= 123.4) {
    return 0.14595;
  }
  if (x >= 545.78 && y >= 116.95 && y <= 204.12) {
    return 0.14486 + 0.00165 * Math.cos(0.78 * x + 1.2 * y);
  }
  if (x >= 326.19 && x <= 327.745) {
    let d = y - _axis(x);
    if (d > 2.28 && d < 3.17) {
      return 0.149;
    }
  }
  let deck = Math.abs(x - spadina);
  if (deck < 3.028 && Math.abs(y) < 12.5) {
    return roadEdge + 0.0108 * unit((3.028 - deck) / 0.036);
  }
  if (x >= east.start && x < east.start + 1.68 && y > 10.35) {
    let depth = east.limit - east.kerb;
    let u = x - east.start,
      d = y - _axis(x) - east.kerb;
    if (d > radius && d < depth) {
      let dy = (depth - radius) / 16;
      let j = (d - radius) / dy,
        k = Math.floor(j),
        t = j - k;
      let lo = ramp(u, radius + k * dy, depth);
      z = lo + (ramp(u, radius + (k + 1) * dy, depth) - lo) * t;
    }
  }
  return z;
}
