// Southern service roof. The two L-shaped returns are low parapet structures
// (139774/5), not windowed towers passing through the museum. The northern
// angled return (139776) is finished with the Crystal in crystal.js.
import { B, M, v, rod, zinc, lead, ash, glazing, place, quad, slate, cream } from './detail.js';
import { faces, plate, segment } from '../park-east/common.js';

const seal = new M(0x373b3d, 0.417),
  gravel = new M(0x9b9390, 0.0214),
  buff = new M(0xb9ae9f, 0.0216),
  channel = new M(0x757270, 0.411);

function mass(ring, lo, hi, m, trim, open = -1) {
  plate(ring, hi, m);
  faces(ring, (f, i) => {
    if (i === open) return;
    const w = f.width;
    f.panel(0, w, lo, hi, 0, trim);
    f.ledge(0, w, hi - 0.154, hi + 0.039, -0.143, 0.081, channel);
  });
}
function serviceLantern(x, y, u, t, z, half, n) {
  const f = segment([x, y], [u, t]);
  const step = f.width / n;
  place(f.o, f.u, () => {
    for (let i = 0; i < n; i++) {
      const l = step * i,
        r = l + step - 0.181;
      B(l, -half, z, r, half, z + 0.177, buff);
      B(l + 0.109, -half + 0.094, z + 0.176, r - 0.122, half - 0.094, z + 0.195, seal);
      const pitch = (2 * half - 0.341) / 6;
      for (let j = 0; j < 6; j++) {
        const y = -half + 0.173 + pitch * j;
        quad(
          v(l + 0.126, y, z + 0.453),
          v(r - 0.124, y, z + 0.202),
          v(r - 0.124, y + pitch, z + 0.202),
          v(l + 0.126, y + pitch, z + 0.453),
          glazing(-7),
        );
        rod(v(l + 0.11, y, z + 0.469), v(r - 0.085, y, z + 0.211), 0.033, zinc, 5);
      }
      B(l + 0.028, -half + 0.103, z + 0.158, l + 0.137, half - 0.081, z + 0.464, ash);
    }
  });
}
function pipes() {
  // A low U-shaped run and paired banks visible on the 2024 city ortho.
  for (const [x, y, u, t] of [
    [851.69, 476.72, 851.3, 502.33],
    [851.3, 502.33, 870.92, 502.54],
    [870.92, 502.54, 871.66, 476.91],
    [849.08, 486.1, 873.29, 486.38],
  ]) {
    const f = segment([x, y], [u, t]);
    place(f.o, f.u, () => {
      B(0, -0.169, 34.218, f.width, 0.168, 34.491, lead);
      B(0, -0.18, 34.49, f.width, 0.18, 34.527, ash);
      for (let s = 0; s < f.width; s += 2.17) B(s, -0.203, 34.174, s + 0.064, 0.203, 34.561, zinc);
    });
  }
  for (const x of [850.13, 870.14])
    for (let i = 0; i < 5; i++) {
      const y = 474.912 + i * 0.93,
        z = 35.128 + (i % 3) * 0.16;
      rod(v(x, y, 34.171), v(x, y, z), 0.219, zinc, 8);
      rod(v(x, y, z - 0.148), v(x, y, z + 0.037), 0.296, ash, 8);
      rod(v(x, y, z + 0.041), v(x, y, z + 0.051), 0.194, seal, 8);
    }
  for (const x of [858.16, 862.04]) {
    rod(v(x, 476.04, 34.19), v(x, 476.04, 35.002), 0.293, seal, 9);
    rod(v(x, 476.04, 34.954), v(x, 475.69, 35.309), 0.312, channel, 9);
  }
}
export function romServiceRoof() {
  const edge = [
    [884.03, 511.94],
    [884.62, 461.03],
    [840.13, 460.53],
    [839.55, 511.51],
    [842.23, 511.54],
    [842.74, 472.78],
    [882.01, 473.23],
    [881.38, 511.89],
  ];
  const east = [
    [881.38, 511.89],
    [881.57, 501.71],
    [877.16, 501.65],
    [877.1, 505.64],
    [870.59, 505.56],
    [870.52, 511.77],
  ];
  const west = [
    [846.58, 501.4],
    [842.35, 501.27],
    [842.23, 511.54],
    [849.55, 511.63],
    [849.62, 505.32],
    [846.54, 505.29],
  ];
  const middle = [
    [877.1, 505.64],
    [877.6, 473.18],
    [846.91, 472.83],
    [846.54, 505.29],
  ];
  // The south side is the last row of lights in curatorial().
  mass(edge, 24.57, 30.1, gravel, buff, 1);
  mass(east, 25.09, 30.6, gravel, buff);
  mass(west, 25.09, 31.3, gravel, buff);
  mass(middle, 24.61, 34.2, gravel, channel);
  mass(
    [
      [882.01, 473.23],
      [877.6, 473.18],
      [877.16, 501.65],
      [881.57, 501.71],
    ],
    24.58,
    29.7,
    slate,
    buff,
  );
  mass(
    [
      [842.74, 472.78],
      [842.43, 501.36],
      [846.58, 501.4],
      [846.91, 472.83],
    ],
    24.59,
    30.2,
    slate,
    buff,
  );
  mass(
    [
      [849.62, 505.32],
      [849.55, 511.63],
      [870.52, 511.77],
      [870.59, 505.56],
    ],
    24.59,
    29.49,
    slate,
    channel,
  );
  serviceLantern(844.846, 473.938, 844.518, 500.974, 30.219, 1.635, 5);
  serviceLantern(879.24, 501.28, 879.72, 474.17, 29.714, 1.609, 5);
  serviceLantern(850.38, 508.646, 869.4, 508.827, 29.512, 2.579, 4);
  // Lower strip roofs turn the east and west edges of the mechanical block.
  serviceLantern(886.717, 467.786, 886.18, 510.65, 17.499, 1.891, 16);
  serviceLantern(837.18, 510.39, 837.73, 468.113, 21.397, 1.824, 16);
  for (const y of [469.44, 470.567]) {
    B(857.48, y, 30.112, 865.35, y + 1.048, 31.23, ash);
    B(857.396, y - 0.059, 31.194, 865.41, y + 1.124, 31.364, cream);
  }
  pipes();
}
