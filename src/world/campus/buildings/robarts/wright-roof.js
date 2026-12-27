// The 2024 orthophoto distinguishes three very different roof zones at
// Ramsay Wright. A long glazed monitor is at the south-west corner. The
// long narrow bank and perimeter ducts lie beyond the brick lift tower.
// Pipe diameters, supports and the fittings in the monitor are inferred.
import { B, M, v, quad, rod, edges, wall, rect, closed, shade, black, zinc, stone, lid } from './cast.js';
import { duct } from './supply-air.js';
import { flue } from '../flues.js';
import { fan, pipeRun, rainHead, serviceRun, hatch, coolers } from './roofscape.js';

const white = new M(0xd3d3cf, 0.4);
const pale = new M(0xc1bfba, 0.0213);
const membrane = new M(0x9b9b97, 0.0213);
const steel = new M(0x828488, 0.384);
const metal = new M(0xa5adae, 0.467);
const cover = new M(0x4a4e51, 0.224);
const glazing = new M(0x899ea6, -6);
const band = new M(0xc6c9c5, 0.376);
const screen = new M(0x8d877e, 0.18);
const strip = new M(0xffe5bc, 1.581);

const well = rect(333.718, 129.126, 350.799, 133.702);
export const labFelt = membrane;
export const labWell = well;

export function westDeck(outline) {
  const z = 25.55;
  const [[a, b], [, d], [c]] = well;
  // The two side strips track the slightly splayed municipal walls.
  const point = (i, j, y) => {
    const [x, m] = outline[i],
      [r, t] = outline[j];
    return [x + ((r - x) * (y - m)) / (t - m), y];
  };
  const lo = point(0, 1, b),
    hi = point(0, 1, d),
    r = point(8, 7, b),
    t = point(8, 7, d);
  for (const polygon of [
    [outline[0], lo, r, outline[8]],
    [lo, hi, [a, d], [a, b]],
    [[c, b], [c, d], t, r],
    [hi, ...outline.slice(1, 8), t],
  ]) {
    lid(polygon, z, membrane);
  }
  B(a, b, 23.421, c, d, 23.553, shade);
  edges(well, (f) => {
    f.ledge(0, f.width, 23.46, 25.972, -0.114, 0.197, steel);
    f.ledge(-0.103, f.width + 0.103, 25.829, 26.046, -0.133, 0.221, band);
  });
  for (const y of [129.781, 133.094]) {
    B(a + 0.238, y - 0.419, 23.557, c - 0.243, y + 0.417, 24.162, cover);
    for (let i = 0; i < 13; i++) {
      const x = a + 0.262 + i * 1.261;
      B(x, y - 0.393, 24.146, x + 1.219, y + 0.386, 24.302, i % 3 ? screen : steel);
    }
  }
  const ridge = (b + d) / 2;
  for (let j = 0; j < 23; j++) {
    const x = a + (j * (c - a)) / 22;
    const p = (u, k, w) => v(x + u, ridge + (k * (d - b)) / 2, w);
    for (const s of [-1, 1]) {
      const A = p(0, s, 26.024),
        C = p(0, 0, 26.993);
      rod(A, C, 0.043, band, 5);
      if (j % 3 === 0 || j === 22) {
        rod(A, p(0, 0, 25.837), 0.039, zinc, 6);
        rod(p(0, 0, 25.824), C, 0.031, white, 5);
      }
      if (!j || j === 22) {
        const b = p(0, 0, 26.024);
        quad(A, b, C, C, glazing);
      }
      if (j === 22) continue;
      const u = v((c - a) / 22, 0, 0);
      for (let k = 0; k < 3; k++) {
        const l = A.add(C.sub(A).scale(k / 3)),
          r = A.add(C.sub(A).scale((k + 1) / 3));
        quad(l, l.add(u), r.add(u), r, glazing);
        rod(l, l.add(u), 0.025, metal, 4);
      }
    }
    if (j % 4 === 1) B(x - 0.523, ridge - 0.089, 25.683, x + 0.548, ridge + 0.086, 25.827, strip);
  }
  rod(v(a - 0.08, ridge, 26.993), v(c + 0.08, ridge, 26.993), 0.073, white, 7);
}

function fanCabinet(x, y, z, width, depth, nx, ny) {
  const half = width / 2,
    w = depth / 2;
  B(x - half - 0.162, y - w - 0.117, z, x + half + 0.161, y + w + 0.114, z + 0.164, steel);
  B(x - half, y - w, z + 0.157, x + half, y + w, z + 0.893, metal);
  B(x - half - 0.054, y - w - 0.066, z + 0.882, x + half + 0.032, y + w + 0.058, z + 0.954, white);
  for (let i = 0; i < ny; i++) {
    const b = y - w + ((i + 0.5) * depth) / ny;
    const f = wall([x - half, b], [x + half, b]);
    for (let j = 0; j < nx; j++)
      fan(f, (width * (j + 0.5)) / nx, 0, z + 0.951, Math.min(width / nx, depth / ny) * 0.362);
  }
  for (const s of [1, -1]) {
    const b = y + w * s;
    B(x - half + 0.041, b, z + 0.218, x + half - 0.038, b + s * 0.033, z + 0.827, cover);
    for (let j = 0; j < 6; j++)
      B(
        x - half + 0.046,
        b + s * 0.02,
        z + 0.241 + j * 0.094,
        x + half - 0.043,
        b + s * 0.084,
        z + 0.276 + j * 0.094,
        zinc,
      );
  }
}

function breather(x, y, z, r, h) {
  B(x - r * 1.51, y - r * 1.51, z, x + r * 1.51, y + r * 1.51, z + 0.122, steel);
  flue(x, y, z + 0.093, h, r, { metal: true, material: metal, rim: white, compact: true, sides: 9 });
}

export function coolingBanks() {
  // The U-shaped return over the final bays runs over a short support
  // platform beyond the raised brick enclosure. Truss chords are visible
  // from the stairs and along St George.
  const z = 25.923;
  const extension = rect(429.076, 138.129, 437.619, 152.111);
  for (const x of [429.314, 433.157, 437.273]) {
    for (const y of [138.388, 145.109, 151.886]) {
      B(x - 0.206, y - 0.208, 22.421, x + 0.205, y + 0.216, 22.741, stone);
      B(x - 0.119, y - 0.112, 22.738, x + 0.118, y + 0.104, z - 0.149, steel);
    }
    B(x - 0.148, 138.166, z - 0.446, x + 0.148, 151.983, z - 0.202, zinc);
    for (const y of [138.417, 145.146])
      for (const s of [0, 1])
        rod(v(x, y + s * 6.687, 22.786), v(x, y + (1 - s) * 6.687, z - 0.366), 0.054, zinc, 5);
  }
  closed(extension, z - 0.234, z, steel, membrane, true);
  for (const y of [138.237, 152.001]) {
    B(429.064, y - 0.155, z - 0.082, 437.62, y + 0.123, z + 0.145, metal);
    for (let j = 0; j < 6; j++) {
      const x = 429.208 + j * 1.663;
      B(x - 0.028, y - 0.024, z + 0.083, x + 0.027, y + 0.027, z + 1.177, zinc);
    }
    for (const h of [0.628, 1.153]) rod(v(429.12, y, z + h), v(437.661, y, z + h), 0.034, metal, 6);
  }
  // Three return ducts with angled corners and strapped joints.
  duct(
    [
      [407.326, 150.519],
      [434.312, 150.519],
      [435.662, 149.169],
      [435.662, 140.947],
      [434.262, 139.547],
      [408.994, 139.547],
    ],
    z,
    1.578,
    1.063,
    0.394,
  );
  duct(
    [
      [411.188, 145.294],
      [435.426, 145.294],
    ],
    z,
    1.282,
    1.171,
    0.375,
  );
  duct(
    [
      [411.039, 145.395],
      [411.039, 149.984],
    ],
    z,
    1.251,
    1.018,
    0.376,
  );
  // Finish each branch at the barrel wall. A branch continued to the
  // axis would close off part of the bore, visible from the air.
  for (const x of [419.639, 427.506]) {
    for (let i = 0; i < 3; i++) {
      const a = x + i * 0.938;
      const y = 147.487 + 0.194 * (i % 2);
      breather(a, y, z, 0.212, 1.693 + i * 0.136);
      rod(v(a, y + 0.195, z + 0.738), v(a, 150.048, z + 0.738), 0.151, steel, 8);
      rod(v(a, y + 0.205, z + 1.416), v(a, y + 0.496, z + 0.133), 0.028, metal, 4);
    }
  }
  for (const x of [412.182, 417.071, 430.091, 433.069]) {
    B(x - 0.64, 141.497, z, x + 0.641, 144.022, z + 0.482, pale);
    for (const y of [142.069, 143.42]) {
      breather(x, y, z + 0.477, 0.232, x > 429 ? 1.191 : 1.328);
      rod(v(x - 0.214, y, z + 0.917), v(x - 1.197, y, z + 0.917), 0.129, metal, 7);
      rod(v(x - 1.197, y, z + 0.917), v(x - 1.197, y, z + 0.041), 0.119, steel, 6);
    }
  }
  fanCabinet(414.198, 143.394, z, 3.16, 1.675, 2, 1);
  // Repeating smaller vents over the central wet laboratory spine.
  for (let j = 0; j < 17; j++) {
    const a = 375.735 + j * 1.762;
    if (Math.min(Math.abs(a - 386.564), Math.abs(a - 398.216)) < 1.036) continue;
    breather(a, 143.391, z, 0.193, 1.017 + 0.29 * (j % 3));
    rod(v(a, 143.213, z + 0.591), v(a, 142.377, z + 0.591), 0.106, metal, 6);
    rod(v(a, 142.377, z + 0.591), v(a, 142.377, z + 0.034), 0.099, steel, 7);
  }
  fanCabinet(402.936, 149.196, z, 3.441, 2.386, 2, 1);
  fanCabinet(388.865, 149.311, z, 3.622, 2.226, 3, 1);
  pipeRun([374.951, 148.13], [381.387, 148.13], z);
  serviceRun([432.834, 147.518], [434.67, 147.518], z, 0.784);
  hatch(395.285, 149.477, z);
  // No oversized vent at the stair head below the north entrance.
  duct(
    [
      [339.891, 164.202],
      [335.568, 164.202],
      [334.346, 162.979],
      [334.346, 137.331],
      [335.591, 136.083],
      [338.217, 136.083],
    ],
    25.55,
    1.087,
    0.959,
  );
  duct(
    [
      [339.891, 164.202],
      [345.419, 164.202],
    ],
    25.55,
    1.088,
    0.944,
  );
  fanCabinet(338.436, 160.429, 25.55, 3.781, 3.662, 1, 1);
  fanCabinet(346.017, 160.931, 25.55, 3.447, 2.874, 2, 2);
  coolers([336.234, 150.102], [336.234, 156.182], 25.55, 3);
  for (let k = 0; k < 7; k++) {
    const y = 137.148 + 0.912 * k;
    breather(336.352, y, 25.55, 0.148, 0.951 + (k % 2) * 0.092);
  }
  duct(
    [
      [352.629, 150.968],
      [368.543, 150.968],
      [369.716, 149.794],
      [369.716, 146.267],
    ],
    22.43,
    1.091,
    0.898,
  );
  duct(
    [
      [352.673, 148.536],
      [354.418, 148.536],
      [354.418, 146.271],
    ],
    22.43,
    1.086,
    0.931,
  );
  // Linear equipment over the low, offset research wing.
  fanCabinet(371.746, 120.838, 17.32, 5.081, 3.589, 4, 2);
  duct(
    [
      [362.969, 120.559],
      [366.716, 120.559],
      [366.716, 115.747],
      [376.218, 115.747],
      [376.218, 118.526],
    ],
    17.32,
    1.467,
    0.83,
    0.51,
  );
  for (const x of [361.198, 362.164]) {
    for (let j = 0; j < 4; j++) breather(x, 116.531 + j * 1.211, 17.32, 0.257, 0.787 + 0.122 * j);
  }
}

export function theatrePlant() {
  // Low rectangular bank by the seam between the straight western
  // foyer and fan-shaped auditorium. The remaining roof is clear.
  const z = 6.09;
  B(412.334, 183.018, z + 0.014, 416.067, 188.609, z + 0.091, steel);
  fanCabinet(414.195, 185.911, z + 0.086, 2.558, 2.899, 2, 2);
  const p = [
    [416.842, 191.828],
    [416.842, 167.511],
    [417.804, 163.276],
  ];
  for (let j = 1; j < p.length; j++) serviceRun(p[j - 1], p[j], z, 0.664);
  for (const y of [165.95, 180.817]) rainHead(413.151, y, z, 0.703);
  B(417.02, 184.204, z + 0.011, 434.496, 184.353, z + 0.077, white);
  B(434.358, 176.525, z + 0.011, 434.503, 184.363, z + 0.075, white);
}
