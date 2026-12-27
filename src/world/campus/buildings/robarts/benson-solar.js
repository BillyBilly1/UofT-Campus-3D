// The Benson PV field and the steeper collector banks are distinct in
// Toronto's 2024 orthophoto. Modules are grouped around the roof drains.
// The subframes and pipe routes are an interpretation, not a plant survey.
import { M, v, B, quad, rod, zinc, wall, shade } from './cast.js';
import { rainHead, pipeRun, coolers, serviceRun, fan, hatch } from './roofscape.js';
import { duct } from './supply-air.js';

const pv = [0x34425a, 0x39465c, 0x374258, 0x364354].map((c) => new M(c, 0.71));
const absorber = [0x223644, 0x273c4e, 0x293d4b, 0x324458].map((c) => new M(c, 0.68));
const bright = new M(0xc7c9c5, 0.52);
const lip = new M(0x818687, 0.46);
const trace = new M(0x626e78, 0.42);

function rack(a, b, y, n, thermal = false) {
  const z = thermal ? 11.42 : 13.91,
    depth = thermal ? 1.485 : 1.061;
  const lo = z + (thermal ? 0.335 : 0.186),
    hi = lo + (thermal ? 1.357 : 0.188);
  const pt = (x, t, dz = 0) => v(x, y + t * depth, lo + (hi - lo) * t + dz);
  const top = (l, r, u, v, dz, m) => quad(pt(l, u, dz), pt(r, u, dz), pt(r, v, dz), pt(l, v, dz), m);
  // An aluminium tray, folded down the four sides, behind the cells.
  top(a, b, 0, 1, 0, bright);
  top(a, b, 1, 0, -0.061, lip);
  quad(pt(a, 0, -0.061), pt(b, 0, -0.061), pt(b, 0), pt(a, 0), lip);
  quad(pt(b, 1, -0.061), pt(a, 1, -0.061), pt(a, 1), pt(b, 1), bright);
  for (const x of [a, b]) {
    const t = +(x === a);
    quad(pt(x, t, -0.061), pt(x, 1 - t, -0.061), pt(x, 1 - t), pt(x, t), bright);
  }
  const dx = (b - a) / n;
  for (let i = 0; i < n; i++) {
    const x = a + i * dx;
    for (const j of [0, 1]) {
      const l = x + (dx * j) / 2 + 0.026,
        r = x + (dx * (j + 1)) / 2 - 0.022;
      top(l, r, 0.029, 0.966, 0.009, (thermal ? absorber : pv)[(i + j + Math.floor(y * 8)) % 4]);
      if (thermal)
        for (let k = 1; k < 5; k++) {
          const p = l + ((r - l) * k) / 5;
          top(p, p + 0.017, 0.031, 0.964, 0.015, trace);
        }
    }
    if (!thermal) top(x + dx * 0.486, x + dx * 0.514, 0.022, 0.977, 0.012, trace);
  }
  const legs = thermal ? n : Math.ceil(n / 2);
  for (let i = 0; i <= legs; i++) {
    const x = a + 0.094 + ((b - a - 0.188) * i) / legs;
    B(x - 0.061, y + 0.054, z, x + 0.061, y + depth - 0.053, z + 0.091, zinc);
    for (const t of [0.091, 0.894]) {
      const p = pt(x, t, -0.059);
      B(x - 0.042, p.y - 0.047, z + 0.074, x + 0.042, p.y + 0.047, p.z + 0.017, lip);
    }
    if (thermal) rod(pt(x, 0.094, -0.074), v(x, y + depth * 0.887, z + 0.061), 0.039, bright, 4);
  }
  if (thermal) {
    for (const [t, d] of [
      [0, -0.102],
      [1, 0.052],
    ]) {
      rod(pt(a - 0.13, t, d), pt(b + 0.13, t, d), 0.083, bright, 8);
      const end = pt(b + 0.127, t, d);
      rod(end, v(end.x, end.y, z + 0.276), 0.069, lip, 7);
    }
  }
}

function photovoltaic() {
  for (let j = 0; j < 27; j++) {
    const y = 191.5 - 1.366 * j;
    let start = 0;
    for (let i = 0; i <= 13; i++) {
      const skip =
        i === 13 ||
        ((i === 3 || i === 4) && [2, 7, 12, 13, 17, 18, 22, 23].includes(j)) ||
        (i >= 10 && j >= 7 && j <= 10) ||
        (i === 9 && [3, 8, 13, 18, 22, 23].includes(j)) ||
        (i === 12 && [2, 15, 16, 22].includes(j)) ||
        (i < 7 && j >= 24) ||
        (i === 7 && j === 26);
      if (!skip) continue;
      if (start < i) rack(263.091 + start * 2.207, 263.061 + i * 2.207, y, i - start);
      start = i + 1;
    }
  }
  for (const k of [2, 7, 12.5, 17.5, 22.5])
    rainHead(271.921, 192.047 - k * 1.366, 13.91, Number.isInteger(k) ? 1.141 : 1.905);
  for (const k of [3, 8, 13, 18, 22]) rainHead(284.068, 192.063 - k * 1.366, 13.91, 1.06);
}

function thermal() {
  for (const [a, b] of [
    [263.461, 276.821],
    [278.008, 291.226],
  ]) {
    for (let j = 0; j < 4; j++) rack(a, b, 115.501 + j * 4.649, 6, true);
    pipeRun([b + 0.282, 115.315], [b + 0.282, 132.457], 11.42);
  }
  pipeRun([277.104, 132.382], [294.185, 132.382], 11.42);
}

function plant(x, y, w, d, z) {
  B(x - 0.17, y - 0.171, z, x + w + 0.17, y + d + 0.172, z + 0.22, shade);
  B(x, y, z + 0.217, x + w, y + d, z + 1.43, zinc);
  B(x - 0.043, y - 0.049, z + 1.411, x + w + 0.044, y + d + 0.039, z + 1.503, bright);
  const dir = wall([x, y + d / 2], [x + w, y + d / 2]);
  fan(dir, w - 0.984, 0, z + 1.501, 0.713);
  for (const t of [0.085, 0.37, 0.719, 0.952]) {
    const a = x + w * t;
    B(a - 0.04, y - 0.039, z + 0.24, a + 0.04, y + d + 0.041, z + 1.504, bright);
  }
  for (const s of [y - 0.034, y + d + 0.034]) {
    for (let j = 0; j < 8; j++) {
      const u = z + 0.361 + 0.114 * j;
      B(x + w * 0.416, s - 0.037, u, x + w * 0.672, s + 0.037, u + 0.064, lip);
    }
  }
}

export function solarRoof() {
  photovoltaic();
  thermal();
  for (const [x, y] of [
    [303.21, 187.1],
    [301.65, 163.71],
    [304.27, 133.116],
    [298.982, 119.745],
  ])
    rainHead(x, y, 11.42, 1.309);
  plant(286.437, 177.733, 6.326, 2.289, 13.91);
  serviceRun([285.947, 181.055], [295.684, 181.055], 13.91);
  duct(
    [
      [292.527, 179.104],
      [295.594, 179.104],
    ],
    13.91,
  );
  duct(
    [
      [296.943, 179.104],
      [302.128, 179.104],
      [302.128, 185.377],
      [300.737, 186.768],
      [296.981, 186.768],
    ],
    11.42,
  );
  B(295.156, 178.649, 13.963, 296.211, 179.563, 15.09, bright);
  plant(300.564, 175.476, 4.693, 2.109, 11.42);
  coolers([298.181, 190.41], [303.117, 190.41], 11.42, 3);
  hatch(298.667, 143.221, 11.42);
  coolers([295.419, 149.81], [295.419, 154.017], 11.42, 2);
  pipeRun([295.407, 150.231], [295.407, 138.043], 11.42);
  pipeRun([295.407, 138.043], [299.156, 138.043], 11.42);
  coolers([297.263, 118.07], [297.263, 122.738], 11.42, 3);
  plant(269.232, 151.811, 6.611, 2.855, 13.91);
  plant(274.329, 137.134, 3.115, 7.833, 13.91);
  duct(
    [
      [272.076, 152.013],
      [272.076, 150.375],
      [273.36, 149.091],
      [284.56, 149.091],
      [285.622, 148.029],
      [285.622, 139.131],
      [284.445, 137.954],
    ],
    13.91,
    1.107,
  );
  duct(
    [
      [275.95, 144.75],
      [275.95, 149.093],
    ],
    13.91,
  );
  duct(
    [
      [274.688, 141.48],
      [267.298, 141.48],
      [266.637, 140.819],
      [266.637, 138.658],
    ],
    13.91,
  );
  for (const [x, y] of [
    [266.632, 138.608],
    [284.489, 137.948],
  ])
    B(x - 0.631, y - 0.614, 13.91, x + 0.628, y + 0.615, 15.227, bright);
  pipeRun([277.605, 142.731], [285.51, 142.731], 13.91);
  for (const [x, y] of [
    [262.528, 140.881],
    [259.739, 159.721],
    [278.254, 137.678],
    [290.11, 151.714],
  ]) {
    B(x - 0.336, y - 0.333, 13.919, x + 0.343, y + 0.326, 13.961, zinc);
    rod(v(x, y, 13.911), v(x, y, 14.366), 0.072, lip, 9);
    rod(v(x, y, 14.358), v(x, y, 14.406), 0.129, bright, 10);
  }
}
