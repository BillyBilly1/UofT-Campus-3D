import { V } from '../../engine/geometry/math.js';

// Index into the original cast for each pedestrian. Both geometry and
// foot support must use the same pair of shoes.
export const pedestrianModels = [4, 2, 1, 8, 3, 6, 2, 10, 5, 7, 12, 9, 11, 13, 5, 3, 11, 10, 2, 9, 0, 4, 7, 8];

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
