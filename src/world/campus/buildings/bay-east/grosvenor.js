// City of Toronto 3D Massing 2025, 139880–139918 (OGL Toronto).
// These parcels were only drawn by the long-range skyline. At the eastern
// end of Grosvenor the camera can see the two different podiums together.
import { B, v, group, M, rod, quad, emitter, lamp, oak } from '../charles/parts.js';
import {
  plate,
  faces,
  shift,
  letters,
  flat,
  reveal,
  shop,
  metal,
  aluminium,
  bronze,
  ash,
  light,
  shadow,
  pale,
} from '../park-east/common.js';
import { block } from '../../../../engine/geometry/context.js';
const blue = new M(0x618393, -6),
  aqua = new M(0x83aaa9, -7),
  steel = new M(0x617480, 0.395),
  band = new M(0x99a7a9, 0.373),
  grey = new M(0x414e59, 0.41),
  clay = new M(0xa98f78, 0.0216),
  trim = new M(0xc5ac8f, 0.0216),
  die = new M(0x836e5b, 0.0216),
  lawn = new M(0x687643, 0.0217);
// The setback guard, rail and exposed underside are separate from the glazing.
function balcony(f, l, r, z, d, glass, edge) {
  f.ledge(l, r, z - 0.159, z + 0.052, -0.123, d, edge);
  f.panel(l + 0.01, r - 0.01, z + 0.065, z + 1.018, d - 0.038, glass);
  f.ledge(l, r, z + 0.997, z + 1.043, d - 0.075, d + 0.012, steel);
  const n = Math.ceil((r - l) / 1.742);
  for (let j = 0; j <= n; j++) {
    let x = l + ((r - l) * j) / n;
    f.panel(x - 0.019, x + 0.019, z + 0.045, z + 1.031, d - 0.019, steel);
  }
  for (const x of [l, r]) quad(f.at(x, z, 0.012), f.at(x, z, d), f.at(x, z + 1.01, d), f.at(x, z + 1.01, 0.012), glass);
}
function plant(p, z, h) {
  plate(p, h, ash);
  faces(p, (f) => {
    f.panel(0, f.width, z, h, 0, band);
    for (let a = z + 0.161; a < h; a += 0.317) f.panel(0, f.width, a, a + 0.054, 0.021, grey);
    flat(f, h, steel);
  });
}
// McLaughlin Motor Car Showroom. South return, the bevelled main entrance,
// tenon heads over the upper lights and the reconstructed east wall.
function showroom(f, n, entrance = false) {
  const w = f.width,
    b = w / n;
  for (let j = 0; j < n; j++) {
    const x = b * (j + 0.5),
      l = x - b * 0.5,
      r = x + b * 0.5,
      glazing = { glass: blue, plane: -0.335, depth: 3.573, frame: bronze, divisions: 4, transom: 0.713 };
    f.ledge(l - 0.23, l + 0.23, 0.141, 11.117, -0.402, 0.227, clay);
    f.ledge(l - 0.143, l + 0.143, 5.219, 11.438, 0.212, 0.381, trim);
    f.ledge(l - 0.263, l + 0.263, 0.156, 1.171, -0.46, 0.331, die);
    if (!entrance) f.ledge(l + 0.215, r - 0.215, 0.153, 0.539, -0.489, 0.118, die);
    if (entrance) {
      shop(shift(f, -0.414, x - 1.464, x + 1.464), 0.153, 3.71, [1.448], oak, 1.223);
      for (const side of [-1, 1]) {
        const a = x + side * 1.852;
        f.ledge(a - 0.447, a + 0.447, 0.136, 4.684, -0.493, 0.352, trim);
        f.ledge(a - 0.52, a + 0.521, 0.141, 0.712, -0.319, 0.441, die);
        f.ledge(a - 0.173, a + 0.173, 2.079, 2.693, 0.351, 0.639, bronze);
        f.ledge(a - 0.138, a + 0.138, 2.103, 2.597, 0.631, 0.689, lamp);
        emitter(f.at(a, 2.347, 0.795), 4.08, 28, 0xffecc4);
        const u = x + side * 0.626;
        f.ledge(u - 0.59, u + 0.59, 0.173, 0.929, -0.556, -0.315, oak);
        for (let k = -1; k <= 1; k++)
          f.ledge(u + k * 0.374 - 0.135, u + k * 0.374 + 0.135, 0.213, 0.857, -0.321, -0.282, bronze);
      }
      f.ledge(x - 1.458, x + 1.458, 3.699, 4.781, -0.558, 0.174, clay);
      f.ledge(x - 2.246, x + 2.246, 4.751, 5.459, -0.145, 0.323, trim);
      f.ledge(x - 1.676, x + 1.676, 9.855, 11.847, -0.24, 0.161, die);
      for (let k = -5; k <= 5; k++)
        f.ledge(x + k * 0.278 - 0.067, x + k * 0.278 + 0.067, 10.16, 11.641, 0.155, 0.277, trim);
    } else reveal(f, l + 0.207, r - 0.201, 0.527, 4.734, glazing);
    f.ledge(l + 0.208, r - 0.204, 4.711, 6.192, -0.381, 0.019, clay);
    f.ledge(l + 0.144, r - 0.143, 6.121, 6.307, -0.352, 0.15, trim);
    for (let k = 0; k < 12; k++)
      f.panel(l + 0.343 + (k * (b - 0.68)) / 12, l + 0.454 + (k * (b - 0.68)) / 12, 5.003, 5.975, 0.036, die);
    reveal(f, l + 0.275, r - 0.249, 6.29, 9.869, { ...glazing, frame: steel, divisions: 6 });
    for (const side of [-1, 1]) {
      const a = x + side * (b * 0.5 - 0.408);
      f.ledge(a - 0.144, a + 0.144, 6.138, 9.939, -0.33, 0.155, trim);
      f.ledge(a - 0.218, a + 0.218, 9.326, 9.702, -0.33, 0.202, die);
      f.ledge(a - 0.164, a + 0.164, 6.063, 6.459, -0.33, 0.189, clay);
    }
    for (const z of [6.932, 7.618, 8.304, 9.002]) f.panel(l + 0.263, r - 0.26, z, z + 0.042, -0.291, steel);
    f.ledge(l + 0.177, r - 0.185, 9.839, 10.938, -0.512, 0.04, clay);
    for (const side of [-1, 1]) {
      const span = b * 0.5 - 0.212;
      rod(f.at(x + side * span, 9.48, 0.079), f.at(x, 9.984, 0.079), 0.097, trim, 6);
      if (entrance) {
        rod(f.at(x + side * span, 4.739, 0.399), f.at(x, 5.879, 0.399), 0.236, trim, 7);
        rod(f.at(x + side * 1.491, 3.22, 0.275), f.at(x, 3.961, 0.275), 0.159, die, 7);
      }
    }
  }
  f.ledge(-0.111, w + 0.11, 10.797, 11.061, -0.421, 0.264, trim);
}
// The residential entrance is in the stone return south of the glazed
// corner, not at the historic showroom door. Site plan, city report p.17.
function lobby832(f) {
  const w = f.width,
    x = w / 2,
    patina = new M(0x659987, 0.422);
  shop(shift(f, -0.682, x - 2.661, x + 2.667), 0.151, 4.085, [2.664], steel, 1.276);
  f.ledge(0, w, 4.044, 5.573, -0.728, 0.144, clay);
  for (const sign of [-1, 1]) {
    const side = x + sign * 2.619,
      u = x + sign * 3.427;
    f.ledge(Math.min(side, side + sign * 1.886), Math.max(side, side + sign * 1.886), 0.139, 4.057, -0.728, 0.15, trim);
    f.ledge(u - 0.193, u + 0.193, 2.419, 3.281, 0.144, 0.227, patina);
    rod(f.at(u, 2.514, 0.41), f.at(u, 3.158, 0.41), 0.204, lamp, 8);
    for (const z of [2.491, 2.557, 3.119]) rod(f.at(u, z, 0.407), f.at(u, z + 0.064, 0.407), 0.235, patina, 8);
    for (const d of [-1, 1]) rod(f.at(u + d * 0.135, 2.551, 0.57), f.at(u + d * 0.135, 3.168, 0.57), 0.021, patina, 5);
    rod(f.at(u, 3.146, 0.404), f.at(u, 3.329, 0.404), 0.295, patina, 8, 0.089);
    emitter(f.at(u, 2.882, 0.744), 3.523, 12, 0xfff6df);
    for (let j = 0; j < 5; j++) f.panel(u - 0.773, u + 0.774, 0.573 + j * 0.741, 0.588 + j * 0.741, 0.155, die);
    f.ledge(side - 0.204, side + 0.204, 5.47, 11.167, -0.142, 0.272, clay);
  }
  letters(f, '832', x - 2.912, 1.925, 1.064, 0.317, 0.189, bronze);
  letters(f, '832', x + 0.411, 3.253, 0.823, 0.234, -0.543, metal);
  for (let k = 0; k < 4; k++) {
    const a = (k * w) / 4,
      b = ((k + 1) * w) / 4;
    f.ledge(a + 0.007, b - 0.007, 5.465, 6.299, -0.294, 0.142, clay);
    for (let j = 0; j < 9; j++) f.panel(a + 0.053 + j * 0.24, a + 0.113 + j * 0.24, 5.528, 6.231, 0.173, die);
    reveal(f, a, b, 6.274, 9.974, { glass: blue, frame: bronze, divisions: 4, transom: 0.54, depth: 1.844 });
    f.ledge(a, b, 9.943, 11.039, -0.329, 0.088, clay);
    f.ledge(a - 0.107, a + 0.107, 5.411, 11.053, -0.293, 0.242, trim);
  }
}
export function burano() {
  group('海湾街八三二号 · Burano and McLaughlin Motor Car Showroom');
  const p = [
    [1303.76, -298.86],
    [1307.65, -298.82],
    [1307.43, -278.64],
    [1306.54, -278.65],
    [1306.34, -259.18],
    [1307.23, -259.17],
    [1306.96, -233.9],
    [1309.21, -233.88],
    [1309.14, -227.22],
    [1332.64, -226.96],
    [1332.72, -234.27],
    [1333.69, -234.26],
    [1333.98, -256.82],
    [1334.18, -281.78],
    [1328.68, -301.97],
    [1324.03, -305.98],
    [1303.83, -306.19],
  ];
  plate(p, 10.928, ash);
  faces(p, (f, i) => {
    const w = f.width;
    if (i >= 12 && i <= 15) {
      showroom(f, [5, 4, 1, 4][i - 12], i === 14);
      return;
    }
    if ([8, 9, 11].includes(i)) {
      const span = i === 11 ? w - 9.01 : w;
      shop(shift(f, 0, 0, span), 0.144, 5.69, [], metal, 1.837);
      reveal(f, 0, span, 5.69, 10.93, { glass: aqua, depth: 2.965, divisions: Math.round(span / 1.53), frame: steel });
      if (i === 11) lobby832(shift(f, 0, span, w));
      f.ledge(0, w, 10.68, 10.94, -0.3, 0.193, steel);
    } else if (w < 3.5) f.panel(0, w, 0.119, 10.934, 0, clay);
    else {
      f.panel(0, w, 0.11, 4.97, 0, die);
      f.panel(0, w, 4.97, 10.93, 0, clay);
      for (let j = 0.35; j < w - 2.5; j += 3.099) f.ledge(j, j + 2.482, 0.18, 3.881, -0.092, 0.031, grey);
    }
  });
  block(1307.6, -299, 1333.57, -234.31);
  block(1309.2, -234.31, 1332.62, -227.16);
  block(1304, -305.96, 1324.03, -299);
  // The flat southern terrace is triangular, with a rectangular pool and
  // circular planting pockets. The diagonal end wall faces Grenville.
  B(1313.32, -291.19, 10.94, 1319.56, -280.43, 11.259, light);
  B(1313.68, -290.85, 11.204, 1319.21, -280.81, 11.286, aqua);
  for (const [x, y] of [
    [1310.5, -296.9],
    [1315.7, -299.1],
    [1322.8, -298.4],
    [1322.3, -292],
    [1325, -286],
    [1323.7, -280.9],
    [1329.7, -283],
    [1329.4, -277.3],
    [1325.7, -275.2],
  ]) {
    rod(v(x, y, 10.942), v(x, y, 11.512), 2.097, trim, 12);
    rod(v(x, y, 11.501), v(x, y, 11.789), 1.74, lawn, 12, 1.419);
  }
  // Skewed parallelogram, a tall north glazing screen and the offset
  // projecting balcony stacks on the long elevations.
  const skin = [
    [1307.9, -279.86],
    [1307.62, -243.97],
    [1330.29, -233.1],
    [1330.56, -258.34],
    [1329.53, -258.77],
    [1329.64, -269.36],
  ];
  faces(skin, (f, i) => {
    const w = f.width,
      h = i < 3 ? 161.37 : 154.17;
    if (i === 3) {
      f.panel(0, w, 10.91, h, 0, steel);
      return;
    }
    const n = Math.round(w / 1.536);
    for (let j = 0; j < 48; j++) {
      const z = 10.929 + 2.987 * j;
      reveal(f, 0, w, z, z + 2.987, { frame: steel, glass: blue, depth: 1.654, divisions: n, blind: false });
      f.panel(0, w, z, z + 0.523, 0.007, band);
      if (i === 2 || i === 0) {
        const l = i === 2 ? 0.141 : w * 0.39,
          r = i === 2 ? w * 0.774 : w - 0.332;
        if (j > 1) balcony(f, l, r, z, 1.464, aqua, light);
      } else if (i === 5) f.ledge(0, w, z + 0.039, z + 0.113, -0.061, 0.169, steel);
    }
    const base = 10.929 + 2.987 * 48;
    if (h > 155) {
      f.panel(0, w, base, h, 0, blue);
      for (let j = 0; j < n; j++) f.panel((j * w) / n, (j * w) / n + 0.079, base, h, 0.02, steel);
    }
    flat(f, h, band);
  });
  plate(skin, 154.223, ash);
  const top = [
    [1307.63, -254.53],
    [1307.62, -243.97],
    [1330.29, -233.1],
    [1330.56, -258.34],
    [1329.53, -258.77],
  ];
  plate(top, 161.386, band);
  faces(top, (f, i) => {
    if (i === 4) f.panel(0, f.width, 154.174, 161.38, 0, grey);
  });
  plant(
    [
      [1310.86, -275.43],
      [1310.89, -245.93],
      [1325.91, -238.64],
      [1326.62, -267.81],
    ],
    154.19,
    160.31,
  );
}
// Murano. The north and south bars face across a glazed recreation space
// and a landscaped roof. Only the street ends have full-width balconies.
function stack(p, end, h, levels) {
  const low = 12.806,
    cap = h - 6.481,
    dy = (cap - low) / (levels - 2);
  plate(p, h, band);
  faces(p, (f, i) => {
    const w = f.width,
      front = i === end,
      side = i === 2 || i === 0;
    for (let j = 0; j < levels - 2; j++) {
      const z = low + j * dy;
      reveal(f, 0, w, z, z + dy, {
        glass: side ? aqua : blue,
        frame: steel,
        depth: 1.771,
        divisions: side ? 13 : 20,
        blind: false,
        sill: false,
      });
      f.panel(0, w, z, z + 0.538, 0.008, band);
      if (front) balcony(f, 0, w, z, 1.334, aqua, aluminium);
      else if (side) {
        const outer = (i === 0) === (end === 1);
        const l = outer ? w * 0.69 : 0,
          r = outer ? w : w * 0.31;
        f.ledge(l, r, z + 0.031, z + dy - 0.029, -0.204, 0.111, steel);
        balcony(f, outer ? 0.123 : w * 0.69, outer ? w * 0.31 : w - 0.123, z, 1.388, aqua, light);
      } else f.ledge(4.23, w - 4.258, z + 0.154, z + 0.417, -0.11, 0.158, aluminium);
    }
    f.panel(0, w, cap, h, 0.002, side ? grey : band);
    for (let j = 0; j < Math.floor(w / 1.583); j++) f.ledge(j * 1.583, j * 1.583 + 0.081, cap, h, -0.013, 0.121, steel);
    flat(f, h, aluminium);
  });
}
export function murano() {
  group('海湾街穆拉诺双塔 · Murano / Grosvenor and Grenville');
  const p = [
    [1364.66, -305.71],
    [1363.35, -282.73],
    [1364.57, -281.26],
    [1364.27, -263.27],
    [1363.73, -245.31],
    [1364.14, -226.05],
    [1371.49, -224.8],
    [1381.65, -223.7],
    [1392.04, -225.86],
    [1394.82, -234.64],
    [1394.19, -245.11],
    [1391.05, -246.59],
    [1391.47, -279.46],
    [1393.8, -281.07],
    [1394.5, -292.05],
    [1392.55, -303.0],
    [1372.2, -305.66],
  ];
  plate(p, 12.792, ash);
  faces(p, (f, i) => {
    const w = f.width;
    if (w < 3) {
      f.panel(0, w, 0.121, 12.79, 0, steel);
      return;
    }
    const entry = i === 6 || i === 15;
    shop(shift(f, -1.053), 0.13, 5.519, entry ? [w * 0.53] : [], steel, 1.637);
    reveal(f, 0, w, 5.513, 12.791, {
      glass: blue,
      depth: 3.371,
      frame: metal,
      divisions: Math.ceil(w / 1.657),
      transom: 0.715,
    });
    const n = Math.max(1, Math.round(w / 5.855));
    for (let j = 0; j < n; j++) {
      const x = (w * j) / n;
      f.ledge(x - 0.276, x + 0.28, 0.13, 11.773, -1.171, 0.331, pale);
      f.ledge(x - 0.337, x + 0.339, 0.14, 0.729, -0.593, 0.389, shadow);
    }
    for (const z of [4.173, 5.439, 11.71, 12.622]) f.ledge(0, w, z, z + 0.217, -1.138, 0.274, steel);
    if (entry) {
      f.ledge(w * 0.13, w * 0.88, 4.312, 4.588, -1.238, 2.275, metal);
      letters(f, i === 6 ? '37' : '38', w * 0.612, 3.548, 1.122, 0.473, 0.34, pale);
    }
    if (i <= 8 || i >= 14) {
      const ceiling = new M(0xffebbc, 1.219);
      for (let j = 0; j < n; j++) {
        const a = (w * (j + 0.5)) / n;
        f.ledge(a - 1.129, a + 1.129, 4.777, 4.88, -1.49, -0.415, ceiling);
        if (i < 6 || entry) emitter(f.at(a, 4.414, -0.512), 5.21, 28, 0xffebc2);
      }
    }
    if (i === 4 || i === 0 || i === 5 || i === 16) {
      // Separate plate-glass corner, entrance canopy and recessed retail.
      f.ledge(0.019, w - 0.022, 5.031, 5.214, -1.113, 1.825, aluminium);
      for (let j = 0; j < n; j++) {
        const a = ((j + 0.5) * w) / n;
        f.ledge(a - 1.264, a + 1.264, 4.884, 4.983, 0.306, 1.214, steel);
        f.panel(a - 1.133, a + 1.133, 4.887, 4.957, 1.228, lamp);
        rod(f.at(a, 5.219, 1.69), f.at(a, 6.473, 0.084), 0.022, metal, 5);
      }
      const a = (i === 4 ? 0.731 : i === 0 ? 0.239 : 0.481) * w;
      for (let k = 0; k < 3; k++)
        f.panel(a - 1.356 + k * 0.916, a - 0.454 + k * 0.916, 8.23, 9.27, 0.145, new M(0x327b62, 0.365));
    }
    if (i === 2 || i === 3) {
      // Suspended green-blue glazed panels along Bay. Panel pattern is an
      // approximation, not a reproduction of the artist's glass installation.
      for (let j = 0; j < 9; j++) {
        const x = (w * j) / 9;
        const a = j < 4 ? 8.786 : 8.344;
        f.panel(
          x + 0.057,
          x + w / 9 - 0.048,
          a,
          11.621,
          0.537,
          j % 3 === 1 ? new M(0x569697, -7) : new M(0x365c65, -7),
        );
        f.ledge(x + 0.041, x + 0.088, a - 0.117, 11.843, 0.236, 0.558, metal);
      }
    }
  });
  B(1365.19, -280.66, 12.795, 1389.66, -247.247, 12.924, lawn);
  B(1373.912, -280.71, 12.918, 1376.321, -247.203, 12.941, pale);
  block(1364.46, -304.77, 1391.19, -225.84);
  stack(
    [
      [1363.1, -245.32],
      [1362.97, -226.05],
      [1394.06, -225.85],
      [1394.19, -245.11],
    ],
    1,
    107.4,
    35,
  );
  stack(
    [
      [1363.47, -302],
      [1363.35, -282.73],
      [1394.44, -282.53],
      [1394.57, -301.79],
    ],
    3,
    139.8,
    45,
  );
  plant(
    [
      [1369.46, -241.26],
      [1369.46, -230.18],
      [1391.11, -230.18],
      [1391.11, -241.26],
    ],
    107.4,
    110.7,
  );
  plant(
    [
      [1369.84, -297.64],
      [1369.84, -286.56],
      [1391.48, -286.56],
      [1391.48, -297.64],
    ],
    139.8,
    143.5,
  );
}
// At Grenville the axis of Bay shifts west. Keep the crossing clear at
// Grosvenor, the three-metre break in the west curb and the service drive.
export function bayApproach() {
  group('格罗夫纳街与海湾街 · Bay Street at Grosvenor and Grenville');
  const asphalt = new M(0x606164, 0.0222),
    concrete = new M(0xb2afa4, 0.0214),
    stripe = new M(0xe5e1d5, 0.0214);
  const road = [
    [1332.45, -389.14],
    [1332.62, -328.52],
    [1335.89, -303.14],
    [1339.21, -280.48],
    [1339.28, -219.71],
    [1337.26, 6.34],
    [1354.59, 6.34],
    [1356.29, -219.74],
    [1356.53, -280.51],
    [1352.63, -307.72],
    [1349.36, -327.87],
    [1349.72, -389.14],
  ];
  plate(road, 0.134, asphalt);
  B(1325.47, -388.91, 0.006, 1364.64, 5.71, 0.122, concrete);
  B(1297.44, -309.91, 0.087, 1336.16, -222.47, 0.153, concrete);
  B(1297.4, -305.94, 0.154, 1303.62, -226.27, 0.165, asphalt);
  B(1359.23, -306.04, 0.079, 1395.85, -221.96, 0.149, concrete);
  B(1288.42, -220.71, 0.031, 1415.72, -210.07, 0.142, asphalt);
  B(1299.42, -319.91, 0.036, 1415.83, -310.513, 0.141, asphalt);
  for (const [x, y, w, b] of [
    [1288.09, -226.03, 1338.81, -220.697],
    [1288.45, -210.072, 1338.86, -205.823],
    [1297.53, -310.512, 1334.55, -305.67],
    [1356.5, -310.515, 1393, -305.7],
    [1356.32, -226.34, 1394.87, -220.69],
  ])
    B(x, y, 0.038, w, b, 0.166, concrete);
  for (let j = 0; j < road.length; j++) {
    if (j === 5 || j === 11) continue;
    const [x, y] = road[j],
      [u, t] = road[j + 1];
    let f = (b) => v(x + ((u - x) * (b - y)) / (t - y), b, 0.185);
    for (const [lo, hi] of [
      [-382.67, -326.19],
      [-305.48, -223.8],
      [-206.34, -6.89],
    ]) {
      const a = Math.max(lo, Math.min(t, y)),
        b = Math.min(hi, Math.max(t, y));
      if (b - a > 0.15) rod(f(a), f(b), 0.093, concrete, 6);
    }
  }
  for (const [x, y] of [
    [1347.62, -215.47],
    [1343.14, -315.49],
  ]) {
    for (const d of [-1, 1]) {
      for (let i = 0; i < 10; i++)
        B(
          x - 8.37 + i * 1.709,
          y + 7.543 * d - 1.578,
          0.143,
          x - 7.627 + i * 1.709,
          y + 7.543 * d + 1.578,
          0.158,
          stripe,
        );
      for (let i = 0; i < 7; i++)
        B(
          x + 10.547 * d - 1.39,
          y - 5.361 + i * 1.546,
          0.143,
          x + 10.547 * d + 1.39,
          y - 4.579 + i * 1.546,
          0.159,
          stripe,
        );
      const a = x + 9.38 * d,
        b = y + 9.615 * d;
      rod(v(a, b, 0.132), v(a, b, 5.763), 0.093, steel, 9);
      rod(v(a, b, 5.71), v(a - 3.62 * d, b, 5.734), 0.076, steel, 7);
      B(a - 3.62 * d - 0.253, b - 0.227, 4.153, a - 3.62 * d + 0.253, b + 0.242, 5.69, metal);
      for (let k = 0; k < 3; k++)
        rod(
          v(a - 3.62 * d, b, 5.392 - k * 0.461),
          v(a - 3.62 * d, b + 0.269 * d, 5.392 - k * 0.461),
          0.157,
          k === 0 ? new M(0xd34732, 1.346) : grey,
          8,
        );
    }
  }
  for (let y = -275; y < -10; y += 8.19) {
    if (y > -231 && y < -199) continue;
    const x = y < -219 ? 1347.71 : 1347.77 - 0.009 * (y + 220);
    for (const offset of [-3.981, 3.981]) B(x + offset, y, 0.136, x + offset + 0.122, y + 3.16, 0.149, stripe);
  }
}
