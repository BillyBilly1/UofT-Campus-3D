// TTC, St George station, Bedford Road. The surveyed 359578 is the
// south brick wing only. Continue the bus-side wall and the two roofs to
// the limits of 359577/579. The doors remain shut at the edge of the map.
import {
  B,
  M,
  v,
  rod,
  quad,
  tri,
  metal,
  light,
  pale,
  letters,
  segment,
  plate,
  reveal,
  emitter,
  lamp,
  pair,
  place,
} from '../park-east/common.js';
import { glazing } from '../interiors.js';
const brick = new M(0xb0684c, 0.0215),
  cap = new M(0x443e3d, 0.378),
  stone = new M(0x938878, 0.0214),
  louvre = new M(0x532e2a, 0.29),
  white = new M(0xe4e7df, 0.291),
  red = new M(0xc52923, 0.391),
  black = new M(0x18191a, 0.31),
  steel = new M(0xb7b5ad, 0.494),
  lane = new M(0x5b5856, 0.0214),
  yellow = new M(0xcb8e27, 0.26);
function crest(x, y, z, k) {
  const f = segment([x, y + k], [x, y - k]);
  const g = (s) => f.at((1 + s[0]) * k, z + s[1] * k, s[2] ?? 0);
  // The white keyline and red enamel read as a station marker at street scale.
  for (const [r, d, m] of [
    [1, 0, white],
    [0.903, 0.014, red],
  ]) {
    const outline = [
      [-1, 0.024],
      [-0.443, 0.024],
      [-0.512, 0.496],
      [0.517, 0.496],
      [0.454, 0.024],
      [1, 0.024],
      [0.807, -0.242],
      [0.309, -0.242],
      [0.158, -0.436],
      [-0.139, -0.436],
      [-0.297, -0.242],
      [-0.809, -0.242],
    ];
    const p = (i) => g([outline[i][0] * r, outline[i][1] * r, d]);
    for (let i = 0; i < outline.length; i++) {
      const a = g([0, -0.096, d]),
        b = p(i),
        c = p((i + 1) % outline.length);
      tri(a, b, c, m);
    }
  }
  letters(f, 'TTC', k, z - 0.074 * k, 0.681 * k, 0.271 * k, 0.027, white);
}
function vent(f, l, r, z, h) {
  f.panel(l, r, z, h, 0, cap);
  for (let t = z + 0.069; t < h; t += 0.139) f.ledge(l, r, t, t + 0.048, -0.015, 0.164, louvre);
  for (const a of [l, r]) f.ledge(a - 0.044, a + 0.057, z, h, -0.021, 0.158, louvre);
}
export function stationWing(f, z, h) {
  const w = f.width;
  f.panel(0, w, z, 0.337, 0, stone);
  f.panel(0, w, 0.336, h, 0, brick);
  if (f.n.x > 0.9 || f.n.y < -0.9) {
    vent(f, 0.653, w - 0.696, 2.292, 2.961);
  }
  f.ledge(-0.041, w + 0.036, h - 0.213, h + 0.046, -0.193, 0.057, cap);
}
function entrance() {
  const a = 702.491,
    b = 707.713,
    f = segment([651.668, b], [651.668, a]),
    w = f.width;
  B(644.922, 702.438, 0.019, 655.781, 712.029, 0.173, stone);
  B(644.892, 702.452, 0.106, 645.187, 711.154, 3.254, brick);
  B(645.018, 702.538, 3.242, 653.351, 707.893, 3.449, metal);
  B(651.061, 702.579, 3.136, 653.294, 707.843, 3.288, pale);
  B(652.879, 702.474, 3.314, 653.371, 707.824, 3.467, cap);
  f.panel(0, w, 2.673, 3.414, 0, metal);
  reveal(f, 0, w, 0.173, 2.716, {
    frame: steel,
    divisions: 5,
    plane: -0.186,
    depth: 4.819,
    glass: glazing(-6),
    sill: false,
    blind: false,
  });
  for (let i = 0; i < 5; i++) {
    const l = (w * i) / 5,
      r = (w * (i + 1)) / 5;
    for (const x of [l, r]) f.ledge(x - 0.038, x + 0.038, 0.169, 2.361, -0.242, -0.064, steel);
    for (const t of [0.179, 1.243, 2.187]) f.ledge(l, r, t, t + 0.09, -0.212, -0.071, steel);
    if (i === 2 || i === 3) f.ledge(l + 0.046, r - 0.044, 0.18, 0.383, -0.196, -0.082, steel);
    else f.ledge(l + 0.048, r - 0.046, 0.183, 0.796, -0.211, -0.065, steel);
  }
  f.ledge(0.042, w - 0.051, 2.329, 2.879, -0.186, 0.044, black);
  f.ledge(0.029, w - 0.042, 2.233, 2.332, -0.201, 0.02, steel);
  letters(f, 'ST GEORGE', 3.141, 2.474, 1.639, 0.236, 0.065, white);
  crest(651.791, 703.223, 2.599, 0.214);
  for (const [x, t, m] of [
    [1.443, '1', yellow],
    [1.014, '2', new M(0x287552, 0.26)],
  ]) {
    rod(f.at(x, 2.597, 0.031), f.at(x, 2.597, 0.087), 0.174, m, 12);
    letters(f, t, x, 2.493, 0.137, 0.203, 0.091, white);
  }
  for (const y of [703.245, 705.093, 706.939]) {
    B(652.414, y - 0.688, 3.063, 652.758, y + 0.682, 3.179, lamp);
    emitter(v(652.668, y, 3.025), 3.42, 0.895, 0xffecc1, 3);
  }
  // North pair of lamps under the smaller coping, at the return in
  // the brickwork before the densely louvred bus-exhaust riser.
  const g = segment([653.046, 711.154], [653.046, 707.704]);
  const n = g.width;
  for (const [l, r] of [
    [0, 2.189],
    [2.189, n],
  ]) {
    const x = (l + r) * 0.5,
      span = l ? 0.428 : 0.65;
    g.panel(l, r, 0.136, 0.489, 0, stone);
    g.panel(l, x - span, 0.487, 3.786, 0, brick);
    g.panel(x + span, r, 0.487, 3.786, 0, brick);
    g.panel(x - span, x + span, 1.979, 3.786, 0, brick);
    reveal(g, x - span, x + span, 0.487, 1.979, {
      plane: -0.098,
      frame: metal,
      transom: 0.59,
      depth: 1.819,
      blind: false,
    });
    g.ledge(x - span, x + span, 0.973, 1.012, -0.127, 0.001, metal);
  }
  g.ledge(0, n, 3.668, 3.937, -3.077, 0.092, cap);
  B(651.634, 707.681, 0.147, 653.069, 707.802, 3.668, brick);
  crest(653.111, 709.96, 2.944, 0.842);
  rod(v(653.157, 709.97, 3.454), v(653.157, 709.97, 3.602), 0.203, lamp, 8, 0.067);
  const side = segment([649.764, 711.052], [653.059, 711.129]);
  side.panel(0, side.width, 0.048, 0.515, 0, stone);
  side.panel(0, side.width, 2.066, 3.734, 0, brick);
  reveal(side, 0, side.width, 0.517, 2.065, {
    plane: -0.138,
    divisions: 3,
    transom: 0.681,
    depth: 1.489,
    blind: false,
  });
  side.ledge(0, side.width, 1.011, 1.063, -0.162, 0.019, metal);
  side.ledge(0, side.width, 3.639, 3.942, -0.211, 0.116, cap);
  B(643.416, 708.045, 0.087, 649.849, 714.513, 1.344, stone);
  for (const [p, q] of [
    [
      [643.411, 714.532],
      [649.869, 714.538],
    ],
    [
      [649.854, 714.498],
      [649.854, 708.065],
    ],
  ]) {
    const wall = segment(p, q);
    vent(wall, 0, wall.width, 1.325, 4.236);
    wall.ledge(0, wall.width, 4.198, 4.621, -0.236, 0.231, cap);
  }
  B(643.401, 707.926, 4.244, 649.882, 714.544, 4.627, cap);
  B(643.327, 707.934, 0.18, 643.524, 714.463, 4.482, brick);
  B(643.378, 707.876, 3.265, 649.842, 708.13, 4.483, brick);
  B(645.389, 709.548, 4.511, 646.648, 710.819, 4.979, metal);
  B(645.299, 709.472, 4.918, 646.693, 710.85, 5.011, white);
  const roof = [
    [645.184, 709.368],
    [645.181, 711.015],
    [646.832, 711.015],
    [646.819, 709.369],
  ];
  for (let i = 0; i < 4; i++) {
    const u = v(...roof[i], 4.994),
      t = v(...roof[(i + 1) % 4], 4.994);
    const point = (p) => p.add(v(646, 710.19, 5.768).sub(p).scale(0.367));
    quad(t, u, point(u), point(t), steel);
  }
  B(645.474, 709.683, 5.231, 646.531, 710.709, 5.294, steel);
  rod(v(644.627, 712.542, 4.39), v(644.627, 712.542, 5.232), 0.15, steel, 7);
  rod(v(644.627, 712.542, 5.198), v(644.627, 712.887, 5.198), 0.151, steel, 7);
  rod(v(655.547, 702.366, 0.073), v(655.547, 702.366, 3.355), 0.047, steel, 7);
  crest(655.589, 702.366, 3.502, 0.694);
  for (const y of [711.911, 713.884]) rod(v(650.845, y, 0.124), v(650.845, y, 1.137), 0.068, yellow, 6);
  for (const y of [707.923, 708.615, 709.37]) {
    for (const x of [653.546, 654.44]) rod(v(x, y, 0.124), v(x, y, 0.928), 0.019, metal, 6);
    rod(v(653.546, y, 0.928), v(654.44, y, 0.928), 0.021, metal, 6);
  }
  rod(v(654.726, 711.373, 0.131), v(654.726, 711.373, 2.932), 0.038, metal, 6);
  rod(v(654.668, 711.373, 2.827), v(654.789, 711.373, 2.827), 0.352, white, 16);
  rod(v(654.787, 711.373, 2.827), v(654.803, 711.373, 2.827), 0.314, red, 16);
  B(654.798, 711.069, 2.779, 654.816, 711.677, 2.875, white);
}
export function busLoop() {
  entrance();
  street();
  // The north side of the terminal is open to the 26 Dupont bus loop.
  // No change to the road simulation or the Museum station interiors.
  const bay = [
    [615.68, 710.78],
    [637.8, 711.54],
    [638.42, 713.02],
    [640.04, 713.72],
    [640.02, 714.3],
    [642.87, 714.37],
    [642.84, 715.55],
    [648.72, 715.71],
    [648.76, 714.52],
    [651.68, 714.61],
    [651.63, 711.11],
    [653.05, 711.16],
    [653.32, 704.23],
    [644.41, 703.87],
    [644.42, 704.46],
    [615.85, 703.52],
  ];
  const island = [
    [615.38, 720.25],
    [632.23, 720.81],
    [632.36, 717.63],
    [627.91, 714.72],
    [615.53, 714.32],
  ];
  B(608.133, 695.843, 0.013, 653.629, 728.158, 0.147, lane);
  B(653.025, 712.017, 0.042, 661.476, 721.911, 0.157, lane);
  for (const [p, h] of [
    [bay, 3.063],
    [island, 2.376],
  ]) {
    plate(p, 0.206, stone);
    plate(p, h, cap);
    plate(p, h - 0.172, metal, true);
    for (let i = 0; i < p.length; i++) {
      const f = segment(p[i], p[(i + 1) % p.length]);
      f.ledge(0, f.width, h - 0.218, h, -0.233, 0.068, cap);
      f.ledge(0, f.width, 0.026, 0.211, -0.195, 0.031, light);
    }
  }
  const south = segment([644.422, 704.452], [615.832, 703.529]);
  south.panel(0, south.width, 0.167, 2.929, 0, brick);
  for (let k = 0; k < 5; k++) {
    const u = 2.72 + k * 5.413;
    south.panel(u - 1.693, u + 1.693, 1.739, 2.368, 0.017, metal);
    for (let j = 0; j < 4; j++) south.panel(u - 1.61, u + 1.61, 1.763 + 0.151 * j, 1.799 + 0.15 * j, 0.028, louvre);
    B(618.401 + 5.677 * k, 708.955, 0.115, 618.648 + 5.677 * k, 709.181, 2.992, steel);
    B(617.184 + 3.374 * k, 717.842, 0.176, 617.352 + 3.374 * k, 718.012, 2.289, cap);
  }
  B(615.627, 703.629, 0.188, 615.957, 710.861, 2.969, brick);
  for (const x of [647.873, 649.226, 650.481]) {
    rod(v(x, 714.996, 0.11), v(x, 714.996, 1.126), 0.062, yellow, 6);
  }
}

// The published district ends part way along the road. Continue the
// surface to the bus entrance, leaving the existing play boundary intact.
// Centreline from ways 1323693938 and 23484964 on Bedford Road.
function street() {
  const pavement = new M(0xaaa59b, 0.0214),
    stripe = new M(0xd8d0bb, 0.245);
  B(654.941, 641.782, 0.059, 658.231, 685.734, 0.174, pavement);
  B(653.548, 685.74, 0.069, 658.229, 697.613, 0.171, lane);
  B(653.606, 697.62, 0.061, 658.228, 712.128, 0.178, pavement);
  B(658.229, 641.815, 0.049, 671.403, 724.194, 0.118, lane);
  B(671.399, 641.796, 0.038, 675.88, 659.951, 0.175, pavement);
  B(671.411, 683.907, 0.046, 675.883, 718.219, 0.174, pavement);
  B(653.91, 721.001, 0.052, 658.066, 727.96, 0.173, pavement);
  for (const [a, b] of [
    [641.883, 685.638],
    [697.642, 711.962],
    [721.014, 727.616],
  ]) {
    B(658.089, a, 0.107, 658.273, b, 0.212, light);
    for (let t = a + 0.414; t < b - 0.117; t += 1.716) B(655.016, t, 0.173, 658.07, t + 0.018, 0.18, stone);
  }
  B(671.253, 642.047, 0.107, 671.473, 719.823, 0.208, light);
  B(664.331, 646.362, 0.114, 664.406, 688.552, 0.122, yellow);
  B(665.081, 688.55, 0.114, 665.15, 709.429, 0.124, yellow);
  for (let j = 0; j < 10; j++) {
    const x = 658.512 + j * 1.274;
    B(x, 642.117, 0.109, x + 0.689, 644.57, 0.124, stripe);
  }
  B(658.295, 645.145, 0.118, 664.276, 645.507, 0.126, stripe);
  for (const y of [664.17, 676.714, 685.349, 697.772, 712.231]) {
    B(657.628, y - 0.067, 0.115, 658.216, y + 0.058, 1.003, metal);
    B(657.698, y - 0.007, 0.99, 658.152, y + 0.015, 1.091, steel);
  }
  for (const x of [638.412, 641.118, 643.771]) {
    B(x - 0.052, 698.691, 0.143, x + 0.053, 704.011, 0.161, stripe);
  }
  B(608.402, 670.117, 0.031, 633.862, 699.743, 0.148, lane);
  B(604.125, 661.328, 0.037, 616.148, 694.835, 0.143, lane);
  for (let y = 667.173; y < 696.533; y += 2.642) B(604.398, y, 0.139, 609.51, y + 0.07, 0.155, stripe);
  for (let y = 673.072; y < 695.441; y += 2.578) B(627.458, y, 0.144, 632.874, y + 0.071, 0.153, stripe);
  B(633.511, 641.793, 0.052, 654.956, 644.885, 0.174, pavement);
  B(632.121, 641.803, 0.052, 634.163, 648.622, 0.174, pavement);
}

// West entrance on St George Street, 359582. The polygon follows the
// curved canopy, not the recessed vestibule. April 2026 imagery shows a
// continuous pressed-metal soffit with a row of radial fluorescent lamps.
const line2 = new M(0x428b51, 0.36),
  line1 = new M(0xe5bd30, 0.36),
  cream = new M(0xdad7c5, 0.0214);
const arcRoof = [
  [475.58, 697.37],
  [473.03, 700.53],
  [471.67, 703.36],
  [471.15, 705.24],
  [470.92, 707.35],
  [471.06, 710.58],
  [471.38, 712.04],
  [472.19, 714.25],
  [473.25, 716.28],
  [474.83, 718.38],
];
const shellHeight = 3.325,
  lip = 3.616;
export function westStation(f, z, h) {
  const w = f.width;
  if (f.o.x < 475.8 && f.at(w, 0).x < 475.8) {
    f.ledge(-0.023, w + 0.026, shellHeight, lip, -0.049, 0.056, steel);
    f.panel(0.001, w, shellHeight + 0.062, lip - 0.051, 0.067, cap);
    return;
  }
  const side = w > 6.15;
  if (side) {
    f.panel(0, w, z, 0.481, 0, stone);
    f.panel(0, w, 0.481, lip, 0, brick);
    f.ledge(-0.051, w + 0.051, lip - 0.217, lip + 0.024, -0.298, 0.064, cap);
    if (f.n.x > 0.81) {
      vent(f, 0.611, 6.531, 1.264, 3.132);
      vent(f, 11.713, w - 0.893, 1.258, 3.148);
      f.ledge(8.056, 10.371, 0.146, 2.789, -0.067, 0.034, metal);
    }
  } else f.ledge(-0.05, w + 0.051, shellHeight, lip, -0.157, 0.037, cap);
}
function curvedEntrance() {
  const center = v(486.166, 707.991),
    wall = arcRoof.map(([x, y]) => center.add(v(x, y).sub(center).scale(0.813)));
  const pane = glazing(-6),
    slab = glazing(-7);
  const point = (p, z) => v(p.x, p.y, z);
  for (let i = 0; i < wall.length - 1; i++) {
    const a = wall[i],
      b = wall[i + 1],
      f = segment([a.x, a.y], [b.x, b.y]);
    const width = f.width,
      door = i === 4;
    const bays = Math.max(1, Math.round(width / 1.034));
    const left = i === 0 || i === 8;
    if (left) f.ledge(-0.023, width + 0.024, -0.026, shellHeight, -0.421, 0.047, brick);
    else {
      f.panel(0, width, 0.086, 0.216, 0, steel);
      reveal(f, 0, width, 0.214, 3.099, {
        frame: steel,
        plane: -0.082,
        depth: 3.474,
        divisions: door ? 2 : bays,
        transom: 0.753,
        blind: false,
        glass: door ? pane : slab,
        sill: false,
        tint: 0x31372f,
      });
      f.ledge(-0.023, width + 0.018, 3.088, shellHeight, -0.241, 0.051, metal);
      for (let j = 0; j < bays; j++) {
        const l = (j * width) / bays,
          r = ((j + 1) * width) / bays;
        f.ledge(l, r, 1.111, 1.177, -0.113, 0.017, steel);
        if (!door && i !== 2) f.panel(l + 0.037, r - 0.04, 0.231, 0.931, -0.037, white);
      }
      f.ledge(-0.031, 0.039, 0.14, 3.105, -0.103, 0.036, steel);
      if (door) {
        f.ledge(-0.102, width + 0.09, 2.311, 2.451, -0.226, 0.127, white);
        for (const x of [0.019, width * 0.5, width - 0.019])
          f.ledge(x - 0.047, x + 0.047, 0.141, 2.348, -0.127, 0.078, white);
        for (const x of [width * 0.5 + 0.148, width * 0.5 - 0.148])
          rod(f.at(x, 0.894, 0.106), f.at(x, 1.622, 0.106), 0.026, steel, 6);
      }
    }
    f.ledge(width * 0.5 - 0.137, width * 0.5 + 0.137, 3.213, shellHeight, -0.004, 1.851, steel);
    f.ledge(width * 0.5 - 0.096, width * 0.5 + 0.096, 3.174, 3.226, 0.114, 1.764, lamp);
    if (i % 2 === 0) emitter(f.at(width * 0.5, 3.131, 1.123), 3.118, 1.871, 0xffebc6, 4);
    const p = v(...arcRoof[i]),
      q = v(...arcRoof[i + 1]);
    tri(point(p, shellHeight), point(q, shellHeight), point(center, shellHeight), cream);
  }
  for (const [i, p] of [
    [0, [480.52, 698.88]],
    [wall.length - 1, [479.92, 717.2]],
  ]) {
    const q = [wall[i].x, wall[i].y],
      f = i ? segment(q, p) : segment(p, q);
    f.ledge(-0.021, f.width + 0.024, -0.125, shellHeight, -0.421, 0.039, brick);
    const a = v(...arcRoof[i]);
    tri(point(a, shellHeight), v(...p, shellHeight), point(center, shellHeight), cream);
    tri(v(...p, shellHeight), point(a, shellHeight), point(center, shellHeight), cream);
  }
  plate([...arcRoof, [479.92, 717.2], [500.89, 717.92], [501.5, 699.64], [480.52, 698.88]], lip, stone);
  const sign = segment([471.997, 710.424], [471.997, 712.527]);
  sign.ledge(0, sign.width, 2.345, 3.052, -0.112, 0.084, black);
  letters(sign, 'ST GEORGE', 1.051, 2.752, 1.694, 0.168, 0.109, white);
  for (const [x, m] of [
    [0.69, line1],
    [1.061, line2],
  ]) {
    rod(sign.at(x, 2.548, 0.069), sign.at(x, 2.548, 0.121), 0.141, m, 12);
    letters(sign, x < 1 ? '1' : '2', x, 2.477, 0.078, 0.149, 0.138, x < 1 ? black : white);
  }
  for (const x of [0.221, 1.868]) rod(sign.at(x, 3.012), sign.at(x, 3.377), 0.027, metal, 6);
  sign.panel(1.273, 1.558, 2.425, 2.649, 0.116, steel);
  // Double-sided transit blade stands perpendicular to the street.
  const poleX = 468.174,
    poleY = 706.051;
  rod(v(poleX, poleY, 0.124), v(poleX, poleY, 3.976), 0.052, steel, 8);
  rod(v(poleX - 0.153, poleY, 3.788), v(poleX + 1.983, poleY, 3.788), 0.036, metal, 6);
  for (const dx of [0.791, 1.524]) rod(v(poleX + dx, poleY, 3.561), v(poleX + dx, poleY, 3.794), 0.023, steel, 5);
  for (const s of pair) place(v(poleX + 1.199, poleY + s * 0.014), v(0, s), () => crest(0, 0, 3.179, 0.785));
  B(468.026, 705.887, 0.142, 468.339, 706.186, 1.891, steel);
  B(467.976, 705.813, 1.259, 468.382, 706.216, 2.301, new M(0x176679, 0.23));
  for (let i = 0; i < 8; i++) B(468.059, 705.794, 1.473 + i * 0.059, 468.319, 705.815, 1.494 + i * 0.059, white);
  B(472.213, 706.928, 0.078, 472.616, 707.427, 1.09, stone);
  B(472.194, 707.009, 0.789, 472.238, 707.36, 0.966, red);
  for (const y of [706.415, 709.781])
    rod(v(473.104, y, 0.142), v(473.104, y, 0.839), 0.084, y < 709 ? steel : yellow, 8);
  for (const y of [701.15, 714.312]) {
    for (let j = 0; j < 6; j++) {
      const a = v(471.717, y + 0.512 * j, 0.179),
        d = v(0.361, 0.016, 0.797);
      rod(a, a.add(d), 0.021, steel, 6);
      rod(a.add(d), a.add(v(1.716, 0, 0.789)), 0.022, steel, 6);
      rod(a.add(v(1.716, 0, 0.789)), a.add(v(1.399, 0)), 0.022, steel, 6);
    }
    for (const x of [471.718, 473.117]) rod(v(x, y, 0.193), v(x, y + 2.618, 0.193), 0.036, metal, 5);
  }
}
export function westStationRoof() {
  curvedEntrance();
  // Rear ventilation head and paired open grilles are visible on the
  // orthophoto. The principal canopy is a storey lower.
  B(480.362, 699.093, 3.475, 492.831, 717.126, 5.086, brick);
  B(480.316, 699.037, 5.028, 492.886, 717.194, 5.239, cap);
  B(492.802, 699.953, 3.579, 500.945, 717.341, 3.748, stone);
  for (const y of [700.119, 710.969]) {
    B(493.218, y, 3.719, 500.644, y + 5.76, 3.827, black);
    for (let j = 0; j < 39; j++)
      B(493.253, y + 0.139 + j * 0.141, 3.819, 500.621, y + 0.187 + j * 0.141, 3.869, steel);
  }
  B(492.737, 705.982, 3.667, 500.966, 710.794, 4.623, brick);
  B(492.662, 705.91, 4.589, 501.018, 710.837, 4.779, cap);
  B(467.417, 694.043, 0.026, 476.958, 719.953, 0.172, pale);
  B(468.371, 718.201, 0.114, 483.321, 718.929, 0.22, stone);
  for (let y = 694.118; y < 719.893; y += 2.009) B(467.483, y, 0.157, 474.031, y + 0.028, 0.179, stone);
  B(477.134, 694.222, 0.056, 501.323, 698.293, 0.131, new M(0x4e612d, 0.0217));
  B(502.717, 698.317, 0.026, 507.114, 718.719, 0.148, lane);
  // St George continues past the edge of the walk mesh. Carry the two
  // curbs onto the orthophoto alignment at the north end of the crossing.
  const curb = new M(0xafaaa0, 0.0214);
  for (const [x, y, u, t] of [
    [455.99, 652.02, 464.58, 655.408],
    [456.196, 664.076, 467.494, 720.314],
  ]) {
    B(x, y, 0.037, u, t, 0.126, lane);
    B(x - 0.181, y, 0.076, x, t, 0.176, curb);
    B(u, y, 0.068, u + 0.168, t, 0.177, curb);
  }
  plate(
    [
      [455.99, 655.408],
      [456.196, 664.076],
      [467.494, 664.076],
      [464.58, 655.408],
    ],
    0.126,
    lane,
  );
  B(452.282, 654.453, 0.031, 456.167, 720.318, 0.167, pale);
  B(467.484, 643.453, 0.037, 471.426, 694.039, 0.169, pale);
  plate(
    [
      [464.57, 655.399],
      [467.481, 664.076],
      [467.481, 655.399],
    ],
    0.169,
    pale,
  );
  for (let y = 656.371; y < 718.87; y += 2.114) {
    B(452.39, y, 0.162, 456.161, y + 0.021, 0.175, stone);
    if (y < 694) B(467.511, y, 0.167, 471.433, y + 0.021, 0.177, stone);
  }
  B(461.742, 664.294, 0.121, 461.833, 720.339, 0.132, new M(0xcba95c, 0.31));
  // Red newspaper box and curbside litter bin beside the TTC blade.
  B(468.178, 705.139, 0.179, 468.792, 705.674, 1.182, red);
  B(468.117, 705.103, 1.149, 468.832, 705.696, 1.232, cap);
  B(468.252, 705.103, 0.968, 468.726, 705.167, 1.121, black);
  const panel = segment([468.791, 705.118], [468.146, 705.118]);
  letters(panel, 'FREE', 0.337, 0.774, 0.461, 0.128, 0.031, white);
  rod(v(469.782, 704.122, 0.171), v(469.782, 704.122, 0.936), 0.295, stone, 10, 0.371);
  rod(v(469.782, 704.122, 0.921), v(469.782, 704.122, 1.068), 0.389, metal, 10, 0.258);
  B(469.553, 703.81, 0.953, 469.923, 703.871, 1.038, black);
}
