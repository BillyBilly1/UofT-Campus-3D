import {
  track,
  notice,
  lamp,
  brass,
  M,
  B,
  X,
  Y,
  v,
  place,
  group,
  lights,
  room,
  screen,
  rod,
  quad,
  panel,
  curtain,
  rail,
  roofUnit,
  canopy,
  lightbox,
  inscription,
  pendant,
  emitter,
  zinc,
  pewter,
  till,
  glazing,
  brick,
  stone,
  ash,
  slate,
  white,
  lit,
  red,
  lead,
  iron,
  cream,
  black,
  pale,
  porcelain,
  maple,
  navy,
  green,
  oak,
  rect,
  perimeter,
  crown,
  plate,
  span,
  pavement,
} from './fittings.js';
import { subwayPole } from '../yorkville/station.js';
import { block } from '../../../../engine/geometry/context.js';
const scotia = new M(0xe82727, 0.28),
  clay = new M(0x99503d, 0.0215),
  copper = new M(0x965836, 0.42);
function station() {
  group('Spadina 地铁站东口 · 7 Spadina Road / east subway entrance');
  const plan = [
    [131.68, 696.7],
    [134.81, 696.7],
    [134.81, 692.32],
    [139, 692.32],
    [139, 691.37],
    [168.9, 691.77],
    [168.9, 697.72],
    [174.41, 697.72],
    [174.41, 703.13],
    [168.74, 706.14],
    [168.74, 709.14],
    [136.31, 708.7],
    [136.31, 707],
    [131.68, 706.34],
  ];
  const brickwork = new M(0x8a5945, 0.0215);
  perimeter(plan, (w, i) => {
    if (i === 13) {
      room(0, w, 3.44, 4.7, porcelain);
      screen(0, w, 3.6, 6, 4, white, 0.31, 0.1);
      B(-0.3, -0.59, 3.6, w + 0.26, 1.11, 4.19, stone);
      for (let j = 0; j < 4; j++) B(j * 2.36, -0.598, 3.61, j * 2.36 + 0.018, -0.581, 4.18, ash);
      for (const [a, b] of [
        [0, 6.36],
        [8.07, w],
      ])
        B(a, 0.201, 0.807, b, 0.313, 1.062, red);
      B(5.12, 0.075, 2.606, w, 0.41, 3.194, black);
      inscription('SPADINA', 5.58, 0.05, 2.763, 2.34, 0.291, lit);
      for (let i = 0; i < 2; i++) {
        const q = 8.27 + i * 0.48;
        rod(v(q, 0.046, 2.896), v(q, 0.07, 2.896), 0.19, i ? green : new M(0xf9bb20), 16);
        inscription(String(i + 1), q - 0.085, 0.033, 2.793, 0.17, 0.21, white);
      }
      // Short fare gates terminate behind the station's street doors.
      for (const x of [1.52, 3.11, 4.72, 6.31]) {
        B(x - 0.13, 1.721, 0.194, x + 0.128, 3.039, 1.162, zinc);
        B(x - 0.143, 1.65, 1.097, x + 0.142, 3.107, 1.216, iron);
        B(x - 0.109, 1.633, 0.806, x + 0.113, 1.741, 1.126, black);
        rod(v(x, 1.612, 0.894), v(x, 1.635, 0.894), 0.059, green, 7);
        panel(x - 0.069, x + 0.073, 1.618, 0.989, 1.071, lit);
        if (x < 6)
          for (let j = 0; j < 2; j++) {
            const t = x + 0.166 + j * 0.633;
            B(t, 2.273, 0.386, t + 0.612, 2.343, 1.439, glazing(-7));
            B(t, 2.262, 0.712, t + 0.611, 2.342, 0.797, red);
          }
      }
      B(0.426, 4.391, 2.207, 7.747, 4.716, 2.824, black);
      inscription('SPADINA', 0.814, 4.362, 2.356, 2.819, 0.289, white);
      for (let j = 0; j < 3; j++) {
        const x = 4.154 + j * 1.097;
        B(x, 4.35, 2.422, x + 0.809, 4.418, 2.573, [red, green, white][j]);
        notice(x, 4.321, 1.13, 0.698, 0.841, white);
      }
      track(0.796, w - 0.822, -0.483, 3.613, 6, 0.058);
    } else if (i === 4) {
      for (let j = 0; j < 10; j++) {
        const a = (w * j) / 10,
          r = (w * (j + 1)) / 10;
        B(a, 0.02, 0.075, r, 0.26, 2.26, brickwork);
        B(a, 0, 2.26, a + 0.47, 0.34, 4.2, brickwork);
        lights(a + 0.47, r, 2.26, 3.54, 3, lead);
        B(a + 0.47, 0.01, 3.54, r, 0.26, 4.15, brickwork);
      }
    } else B(0, 0, 0.1, w, 0.22, 4.15, brickwork);
  });
  crown(plan, 4.21);
  roofUnit(152.2, 695.7, 4.21, 4.7, 2.8, 1.01);
  subwayPole(131.23, 693.63);
  pavement(130.13, 689.54, 139.26, 709.1, 0.184);
}
function bank() {
  group('丰业银行 · Scotiabank / 332 Bloor Street West');
  const plan = [
    [134.69, 641.03],
    [146.42, 640.8],
    [146.56, 673],
    [137.93, 673],
    [137.93, 667.09],
    [134.76, 667.04],
  ];
  perimeter(plan, (w, i) => {
    if (i === 0 || i === 5) {
      const n = i ? 12 : 6;
      screen(0, w, 6.39, n, i ? -1 : 2, white, 0.101, 0.135);
      B(0, 0.018, 3.31, w, 0.245, 3.455, white);
      B(-0.015, -0.113, 6.36, w + 0.015, 0.34, 7.795, scotia);
      inscription('SCOTIABANK', (i ? w * 0.54 : 5.08) - 3.63, -0.151, 6.72, 7.26, 0.68, lit);
      if (i === 0) {
        for (let k = 0; k < 44; k++) {
          const x = 0.132 + k * 0.255;
          B(x, -0.157, 6.344, x + 0.038, -0.018, 6.401, red);
          if (k % 2 === 1) B(x, -0.189, 6.329, x + 0.143, -0.014, 6.349, lamp);
        }
        track(0.433, w - 2.061, 0.664, 6.263, 7, -0.202);
        for (let i = 0; i < 6; i++) {
          const x = 0.191 + (i * w) / 6;
          if (i === 2) continue;
          for (let j = 0; j < 4; j++) panel(x, x + 1.214, 0.041, 0.917 + j * 0.078, 0.952 + j * 0.078, white);
        }
        notice(4.073, 0.194, 1.178, 0.283, 0.324);
        notice(5.191, 0.19, 1.499, 0.352, 0.519);
        B(w - 2.092, -0.496, 2.876, w - 0.657, 0.45, 8.973, scotia);
        B(w - 1.63, -0.347, 2.92, w + 0.061, 0.326, 3.782, red);
        rod(v(w - 1.36, -0.528, 8.314), v(w - 1.36, -0.496, 8.314), 0.327, lit, 20);
        inscription('S', w - 1.9, -0.57, 7.813, 1.076, 1.001, lit);
        for (let j = 0; j < 2; j++) {
          const x = 7.26 + j * 1.51;
          B(x, 1.054, 0.21, x + 1.356, 1.83, 2.603, red);
          panel(x + 0.156, x + 1.195, 1.03, 0.69, 2.101, iron);
          panel(x + 0.365, x + 0.947, 1.015, 1.24, 1.715, porcelain);
          B(x + 0.27, 0.841, 0.966, x + 1.109, 1.081, 1.039, zinc);
          for (let j = 0; j < 12; j++) {
            const u = x + 0.516 + 0.078 * (j % 3),
              d = 0.874 + 0.044 * Math.floor(j / 3);
            B(u, d, 1.039, u + 0.058, d + 0.031, 1.056, j === 11 ? green : white);
          }
          B(x + 0.982, 0.986, 1.202, x + 1.111, 1.056, 1.255, green);
          B(x + 0.413, 1.006, 0.77, x + 0.908, 1.061, 0.797, black);
          lightbox('ATM', x + 0.68, 1.019, 2.135, 1, 0.32, scotia);
        }
      }
    } else B(0, 0, 0.098, w, 0.23, 7.778, clay);
  });
  B(134.8, 641.26, 0.122, 146.47, 666.96, 0.203, cream);
  B(134.7, 641.1, 6.27, 146.39, 666.81, 6.34, pale);
  // Separate the corner waiting area from the consultation rooms along
  // Spadina. Their full-height partitions stop behind the curtain wall.
  B(135.11, 647.84, 0.198, 146.29, 648.04, 6.31, cream);
  B(137.912, 647.609, 0.207, 144.914, 647.932, 4.119, scotia);
  inscription('SCOTIABANK', 139.107, 647.556, 2.51, 4.72, 0.492, lit);
  for (let i = 0; i < 3; i++) {
    const x = 138.137 + i * 2.168;
    till(x, x + 2.11, 645.712, oak);
    B(x, 645.696, 1.177, x + 0.049, 646.494, 1.854, porcelain);
    B(x + 0.236, 645.794, 1.179, x + 0.461, 645.853, 1.468, red);
    pendant(x + 1.11, 645.53, 3.621);
  }
  B(137.74, 645.13, 3.576, 145.01, 647.86, 3.838, oak);
  for (const x of [137.77, 144.76]) B(x, 645.636, 3.84, x + 0.058, 645.697, 6.29, zinc);
  for (let i = 0; i < 6; i++) {
    const y = 643.48 + i * 4.055;
    B(135.13, y, 6.188, 145.92, y + 0.14, 6.29, lit);
    if (!i) continue;
    B(135.166, y + 3.73, 0.206, 141.69, y + 3.919, 6.27, white);
    B(140.821, y + 0.274, 0.207, 141.17, y + 3.741, 6.27, i % 2 ? pewter : maple);
    place(v(134.828, y + 3.74), Y.scale(-1), () => {
      till(0.614, 2.739, 2.19, maple);
      for (const x of [0.811, 1.707]) {
        B(x - 0.233, 1.324, 0.578, x + 0.233, 1.777, 0.669, scotia);
        B(x - 0.24, 1.257, 0.644, x + 0.237, 1.412, 1.137, red);
        rod(v(x, 1.543, 0.203), v(x, 1.543, 0.585), 0.054, zinc, 7);
        rod(v(x, 1.543, 0.205), v(x, 1.543, 0.247), 0.244, iron, 7);
      }
      B(0.479, 0.976, 1.517, 1.008, 1.086, 2.391, white);
      panel(0.521, 0.969, 0.963, 2.053, 2.304, scotia);
      notice(0.55, 0.969, 1.603, 0.391, 0.398);
      B(2.741, 4.872, 0.201, 3.443, 5.817, 1.39, oak);
      panel(0.648, 2.052, 5.949, 1.67, 2.54, red);
      pendant(1.681, 1.992, 3.837);
      B(0.31, 1.024, 3.83, 3.66, 5.99, 4.061, cream);
    });
  }
  // Window bench, brochure display and matte glass divider.
  B(135.438, 641.818, 0.207, 136.11, 645.42, 0.568, oak);
  for (let i = 0; i < 4; i++) {
    const y = 641.851 + i * 0.881;
    B(135.421, y, 0.561, 136.14, y + 0.839, 0.683, red);
    B(135.373, y, 0.607, 135.514, y + 0.839, 1.133, red);
  }
  B(136.229, 641.37, 0.203, 137.803, 641.693, 1.148, maple);
  B(136.303, 641.45, 1.146, 137.729, 641.577, 2.629, white);
  panel(136.362, 137.651, 641.438, 1.806, 2.563, scotia);
  for (let i = 0; i < 5; i++)
    B(136.41 + i * 0.237, 641.33, 1.189, 136.618 + i * 0.237, 641.468, 1.51, i % 2 ? red : porcelain);
  B(141.69, 642.844, 0.201, 145.947, 642.941, 3.32, porcelain);
  emitter(v(139.722, 643.548, 3.272), 6.491, 95, 0xffe2c0, 2);
  crown(plan, 7.81);
  roofUnit(138.61, 652.72, 7.83, 3.8, 2.06, 1.08);
}
function row() {
  group('布洛尔西街老店屋 · 320–328 Bloor Street West / former retail row');
  const plan = [
    [147.5, 639.71],
    [183.84, 639.71],
    [183.86, 661.15],
    [180.68, 661.15],
    [180.69, 669.94],
    [176.57, 669.94],
    [176.57, 673.15],
    [169.15, 673.15],
    [169.16, 660.84],
    [163.53, 660.84],
    [163.53, 649.31],
    [160.36, 649.31],
    [160.36, 661.35],
    [161.76, 661.35],
    [161.76, 670.47],
    [153.98, 670.47],
    [153.98, 675.86],
    [152.97, 675.86],
    [152.97, 678.65],
    [147.51, 678.65],
  ];
  perimeter(plan, (w, i) => {
    if (!i) return;
    for (let j = 0; j < 3; j++) {
      const n = Math.max(1, Math.round(w / 3.1)),
        step = w / n,
        lo = 0.125 + j * 3.144;
      if (w < 2.56 || j === 0) {
        B(0, 0.01, lo, w, 0.253, lo + 3.147, clay);
        continue;
      }
      for (let k = 0; k < n; k++) {
        const x = step * k;
        B(x, 0.02, lo, x + step * 0.63, 0.33, lo + 3.144, clay);
        B(x + step * 0.63, 0.02, lo, x + step, 0.33, lo + 0.68, brick);
        lights(x + step * 0.63, x + step, lo + 0.68, lo + 2.24, 2);
        B(x + step * 0.63, 0.02, lo + 2.24, x + step, 0.33, lo + 3.144, clay);
      }
    }
    if (w > 4.17) rod(v(0.524, -0.086, 0.367), v(0.524, -0.086, 9.52), 0.064, iron, 6);
  });
  const breaks = [0, 7.956, 15.66, 21.81, 29.42, 36.34];
  const trim = [new M(0xe77538, 0.244), lead, black, new M(0x8a9892, 0.33), new M(0xa78a95, 0.298)];
  place(v(147.5, 639.71), X, () => {
    for (let i = 0; i < 5; i++) {
      const l = breaks[i],
        r = breaks[i + 1],
        w = r - l,
        m = trim[i],
        jamb = i === 3 ? 1.28 : 0.267;
      room(l, r, 3.64, 5.86, i === 3 ? oak : ash);
      screen(l + jamb, r - 0.162, 3.53, i === 2 ? 3 : 4, [2, 0, 2, 1, 3][i], i ? lead : white, 0.16, 0.31);
      B(l, -0.089, 0.14, l + jamb, 0.34, 4.297, i === 3 ? brown : stone);
      B(r - 0.157, -0.089, 0.14, r, 0.34, 4.297, stone);
      B(l, -0.298, 3.12, r, 0.64, 4.204, m);
      if (i === 1 || i === 3) canopy(l + 0.22, r - 0.153, 2.891, 0.844, i === 1 ? lead : porcelain);
      // Empty units listed in the leasing brochure: original fascia colours and
      // papered windows survive. No brands are assigned to departed tenants.
      for (let j = 0; j < 9; j++) {
        const x = l + 0.183 + (j * (w - 0.44)) / 9;
        B(x, -0.321, 3.547, x + 0.038, -0.291, 3.59, ash);
      }
      const x = i === 3 ? r - 1.144 : l + 1.54;
      lightbox('FOR LEASE', x, 0.081, 1.42, 1.51, 0.547, navy);
      // Existing tenant fit-out left in place, without assigning a new shop.
      const stoneLintel = i === 0 ? white : pewter;
      notice(i === 3 ? r - 2.239 : l + 0.516, 0.062, 0.888, 0.335, 0.394, white);
      if (i === 0) {
        B(0.432, 1.496, 0.196, 3.808, 2.244, 1.31, maple);
        B(0.382, 1.453, 1.283, 3.893, 2.328, 1.366, white);
        for (let k = 0; k < 18; k++) B(0.514 + k * 0.177, 1.459, 0.271, 0.559 + k * 0.177, 1.52, 1.227, oak);
        for (let k = 0; k < 4; k++) {
          B(0.642 + k * 1.61, 5.486, 0.651, 1.933 + k * 1.61, 5.843, 2.814, cream);
          B(0.683 + k * 1.61, 5.468, 0.714, 1.886 + k * 1.61, 5.603, 2.75, stone);
        }
      } else if (i === 1) {
        for (let k = 0; k < 10; k++) {
          const a = l + 0.566 + k * 0.726;
          B(a, 2.593, 0.195, a + 0.049, 2.684, 3.584, zinc);
          if (k % 3) B(a + 0.051, 2.598, 0.209, a + 0.709, 2.642, 2.392, pale);
        }
        B(l + 0.368, 0.319, 2.632, r - 0.474, 0.826, 2.767, ash);
      } else if (i === 3) {
        for (let k = 0; k < 4; k++) {
          const a = l + 0.659 + k * 1.541;
          B(a, 4.744, 0.205, a + 1.284, 5.031, 2.724, oak);
          B(a + 0.061, 4.733, 0.349, a + 1.224, 4.88, 2.633, lead);
          for (let j = 0; j < 5; j++)
            B(a + 0.06, 4.441, 0.317 + j * 0.471, a + 1.212, 4.853, 0.357 + j * 0.471, maple);
        }
        for (let k = 0; k < 9; k++)
          B(l + 0.043, -0.126, 0.274 + 0.311 * k, l + 1.125, -0.081, 0.551 + 0.311 * k, k % 3 ? oak : maple);
      } else {
        for (let j = 0; j < 6; j++) {
          const u = l + 0.48 + (j * (w - 0.804)) / 6;
          if ((i === 4 && j > 3) || (i === 2 && j === 5)) continue;
          B(
            u,
            0.349,
            0.279,
            u + (w - 0.795) / 6 - 0.011,
            0.371,
            2.451 - (j % 3) * 0.218,
            i === 4 ? (j % 2 ? cream : pewter) : porcelain,
          );
          B(u + 0.143, 0.336, 1.923 - (j % 3) * 0.162, u + 0.332, 0.358, 1.973 - (j % 3) * 0.162, white);
        }
        for (let j = 0; j < 3; j++)
          B(l + 0.734, 2.682, 0.207 + j * 0.214, l + 2.391, 3.334, 0.414 + j * 0.214, oak);
      }
      for (const x of [l + 0.322, r - 0.441]) {
        B(x, -0.372, 3.081, x + 0.133, 0.039, 4.267, stoneLintel);
        B(x - 0.047, -0.411, 4.201, x + 0.192, 0.066, 4.302, iron);
      }
      if (!i) {
        lights(0.18, r - 0.19, 4.204, 6.878, 6, white);
        B(0, -0.112, 6.871, r, 0.234, 7.48, pale);
        B(0, -0.234, 7.29, r, 0.22, 7.512, stone);
        B(0.051, 2.22, 7.47, r - 0.066, 2.74, 9.94, iron);
        B(0.085, 2.201, 7.51, r - 0.093, 2.215, 9.82, lead);
        for (const q of [1.02, 3.92, 6.92]) rod(v(q, 2.61, 9.86), v(q, 4.71, 7.43), 0.058, iron, 5);
        B(0.01, 0.006, 7.42, r, 4.86, 7.51, ash);
        continue;
      }
      for (let j = 0; j < 2; j++) {
        const lo = 4.203 + j * 2.44,
          cols = j ? 3 : 2,
          step = w / cols;
        for (let k = 0; k < cols; k++) {
          const l0 = l + step * k,
            r0 = l0 + step,
            c = (l0 + r0) * 0.5,
            d = i === 1 && !j ? 1.038 : 0.626;
          const z = lo + 0.394,
            h = lo + 2.01;
          B(l0, 0, lo, c - d, 0.313, lo + 2.44, clay);
          B(c + d, 0, lo, r0, 0.313, lo + 2.44, clay);
          B(c - d, 0.012, lo, c + d, 0.31, z, clay);
          lights(c - d, c + d, z, h, i === 1 ? 3 : 2, iron, 0.048, 1.717);
          B(c - d - 0.061, -0.149, h, c + d + 0.062, 0.217, h + 0.141, cream);
          for (let p = 0; p < 7; p++) {
            const x = c - d + (2 * d * p) / 7;
            B(x, -0.114, h + 0.143, x + (2 * d) / 7 - 0.014, 0.063, h + 0.323, p % 2 ? clay : copper);
          }
          for (const t of [-1, 1]) B(c + t * d - 0.036, -0.064, z, c + t * d + 0.039, 0.243, h, iron);
          B(c - d, -0.056, h - 0.568, c + d, 0.19, h - 0.499, white);
          if ((i + j + k) % 3) {
            for (let j = 0; j < ((i + k) % 6) + 4; j++)
              B(
                c - d + 0.062,
                0.32,
                h - j * 0.094 - 0.088,
                c + d - 0.061,
                0.371,
                h - j * 0.094 - 0.004,
                (k + i) % 2 ? pewter : pale,
              );
          } else {
            B(c - 0.47, 0.497, z + 0.133, c + 0.47, 0.957, z + 0.171, oak);
            B(c - 0.401, 0.663, z + 0.171, c - 0.106, 0.864, z + 0.361, porcelain);
            B(c + 0.138, 0.653, z + 0.184, c + 0.31, 0.767, z + 0.55, green);
          }
          B(c - d, 0.012, h, c + d, 0.312, lo + 2.442, clay);
          B(c - d - 0.123, -0.148, z - 0.104, c + d + 0.123, 0.184, z, stone);
          for (const t of [-1, 1])
            B(c + t * (d + 0.075) - 0.067, -0.049, h - 0.126, c + t * (d + 0.075) + 0.067, 0.156, h + 0.14, cream);
        }
      }
      for (let a = l; a < r - 0.35; a += 0.568) B(a, -0.028, 6.49, a + 0.136, 0.164, 6.639, pale);
      quad(v(l, -0.31, 8.795), v(r, -0.31, 8.795), v(r, 1.46, 9.727), v(l, 1.46, 9.727), slate);
      for (let a = l; a < r; a += 0.21) rod(v(a, -0.305, 8.811), v(a, 1.462, 9.738), 0.014, lead, 4);
      B(l, -0.33, 8.72, r, 0.072, 8.867, iron);
      B(l - 0.063, 0.141, 9, l + 0.22, 1.66, 9.979, clay);
      B(l - 0.088, 0.103, 9.941, l + 0.278, 1.74, 10.073, cream);
    }
  });
  // The original west two-storey unit has a lower flat roof.
  plate([[147.5, 644.51], [155.46, 644.51], ...plan.slice(1, 19), [147.51, 678.65]], 9.53, ash);
  B(155.456, 639.72, 9.05, 183.85, 647.56, 9.598, clay);
  for (const [x, y] of [
    [149.1, 651.9],
    [171.4, 653.47],
    [174.22, 668.41],
  ])
    roofUnit(x, y, 9.58, 2.378, 1.74, 1.071);
  group('麦迪逊围挡 · 316 Bloor West / Madison');
  B(185.75, 642.83, 0.06, 207.32, 665.03, 0.151, ash);
  for (const [a, b] of [
    [
      [185.76, 642.88],
      [207.31, 643.13],
    ],
    [
      [207.31, 643.13],
      [207.43, 664.63],
    ],
    [
      [207.43, 664.63],
      [185.76, 664.6],
    ],
    [
      [185.76, 664.6],
      [185.76, 642.88],
    ],
  ])
    span(a, b, (w) => {
      const n = Math.ceil(w / 1.24);
      for (let j = 0; j < n; j++) {
        const l = (w * j) / n,
          r = (w * (j + 1)) / n;
        B(l, 0, 0.139, r, 0.117, 2.62, j % 4 === 0 ? lead : iron);
        B(l, 0.112, 0.144, l + 0.106, 0.233, 2.72, oak);
        if (j % 7 === 4) lightbox('NOTICE', 0.5 * (l + r), -0.04, 1.38, 0.64, 0.336, white, black);
      }
    });
}
import { brown } from './fittings.js';
function park() {
  group('马特科恩公园与多米诺 · Matt Cohen Park');
  const turf = new M(0x5d743a, 0.0217);
  plate(
    [
      [163.27, 547.06],
      [165.81, 547.14],
      [165.94, 609.18],
      [151.46, 609.1],
      [149.65, 599.71],
      [153.09, 577.36],
      [158.73, 562.61],
    ],
    0.172,
    turf,
  );
  pavement(142.16, 605.51, 166.23, 616.61, 0.185);
  for (let y = 559; y < 603; y += 6.83) {
    B(160.58, y, 0.137, 163.29, y + 6.82, 0.184, stone);
    B(160.42, y, 0.126, 160.61, y + 6.82, 0.226, ash);
  }
  for (const [x, y, theta, layer, dots] of [
    [145.04, 611.54, 0.46, 0, 5],
    [149.25, 611.25, 1.56, 0, 3],
    [146.44, 609.32, 0.96, 0, 6],
    [144.74, 608.64, -0.28, 0, 4],
    [147.27, 607.77, -0.12, 0, 5],
    [147.3, 609.27, -0.78, 1, 2],
    [146.06, 610.29, 0.367, 1, 3],
    [146.37, 609.12, 1.74, 2, 4],
    [151.84, 609.32, 0.39, 0, 6],
  ]) {
    const z = 0.187 + 0.218 * layer;
    place(v(x, y), v(Math.cos(theta), Math.sin(theta)), () => {
      B(-1.29, -0.544, z, 1.29, 0.544, z + 0.219, black);
      B(-0.014, -0.542, z + 0.219, 0.014, 0.542, z + 0.224, ash);
      for (const t of [-1, 1])
        for (let k = 0; k < (t === 1 ? dots : 7 - dots); k++) {
          const u = t * 0.671 + ((k % 3) - 1) * 0.31,
            s = k > 2 ? 0.245 : -0.245;
          rod(v(u, s, z + 0.211), v(u, s, z + 0.228), 0.088, iron, 12);
        }
    });
  }
  block(143.8, 607.6, 149.6, 612.21);
  place(v(149.9, 615.98), X.scale(-1), () => lightbox('MATT COHEN PARK', 0, 0, 0.465, 2.18, 0.42, green));
  B(148.92, 615.88, 0.153, 149.044, 616.03, 0.68, iron);
  B(150.76, 615.88, 0.153, 150.884, 616.03, 0.68, iron);
}
export function spadina() {
  station();
  bank();
  row();
  park();
}

// Reproduce the parent transform before selecting a nested group.
export { spadina as previewGroup };
