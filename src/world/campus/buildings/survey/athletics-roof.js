// City of Toronto 2024 orthophoto registered to the four outer corners.
// The two square fan housings, raised centre strip and sixteen small
// pyramids stand out from the four felts. Their sections are inferred.
import { M, B, v, rod, quad, zinc, wall, lid, closed, edges, rect, shade } from '../robarts/cast.js';
import { rim, laps, fan, pipeRun, hatch, rainHead } from '../robarts/roofscape.js';
import { pole } from '../../core/geometry.js';
const tar = new M(0x585358, 0.0213);
const pan = new M(0x716e71, 0.0213);
const chalk = new M(0xc3c4c0, 0.363);
const steel = new M(0x8e8987, 0.426);
const iron = new M(0x474342, 0.3);
const light = new M(0x94acb2, 0.524);
const ridge = new M(0xc7c4bb, 0.42);

function cowl(x, y, h) {
  const curb = rect(x - 0.771, y - 0.749, x + 0.771, y + 0.749);
  closed(curb, h, h + 0.177, iron, chalk);
  const vents = rect(x - 0.678, y - 0.668, x + 0.678, y + 0.668);
  closed(vents, h + 0.168, h + 0.463, shade, iron);
  edges(vents, (f) => {
    const a = f.at(0, h + 0.517, 0.065),
      b = f.at(f.width, h + 0.517, 0.065),
      p = v(x, y, h + 0.898);
    quad(b, a, p, p, light);
    rod(a, p, 0.034, ridge, 5);
    for (let j = 0; j < 3; j++) {
      const z = h + 0.239 + 0.098 * j;
      f.ledge(0, f.width, z, z + 0.031, 0.002, 0.048, zinc);
    }
    f.ledge(-0.062, f.width + 0.062, h + 0.442, h + 0.521, -0.134, 0.067, chalk);
  });
}

function condenser(x, y, z) {
  B(x - 2.194, y - 2.407, z, x + 2.173, y + 2.403, z + 0.248, iron);
  B(x - 2.104, y - 2.302, z + 0.241, x + 2.109, y + 2.307, z + 1.75, steel);
  for (const s of [-1, 1]) {
    const a = y + 2.311 * s;
    B(x - 1.995, a, z + 0.36, x + 1.997, a + 0.053 * s, z + 1.61, iron);
    for (let k = 0; k < 10; k++) {
      const h = z + 0.379 + 0.119 * k;
      B(x - 1.952, a + 0.025 * s, h, x + 1.953, a + 0.155 * s, h + 0.041, zinc);
    }
    for (let j = -1; j <= 1; j++) {
      const b = x + j * 1.897;
      B(b - 0.045, a, z + 0.251, b + 0.045, a + 0.188 * s, z + 1.717, chalk);
    }
    for (let k = -1; k < 2; k++) {
      const r = x + s * 2.107,
        b = y + k * 1.469;
      B(r, b - 0.066, z + 0.351, r + 0.046 * s, b + 0.068, z + 1.684, chalk);
    }
  }
  B(x - 2.162, y - 2.376, z + 1.744, x + 2.162, y + 2.364, z + 1.848, chalk);
  fan(wall([x - 2.18, y], [x + 2.18, y]), 2.18, 0, z + 1.843, 1.591);
  for (let j = 1; j <= 3; j++) {
    const radius = 0.379 * j;
    const p = (i) =>
      v(x + Math.cos((i * Math.PI) / 12) * radius, y + Math.sin((i * Math.PI) / 12) * radius, z + 2.058);
    for (let i = 0; i < 24; i++) rod(p(i), p(i + 1), 0.012, iron, 4);
  }
}

export function athleticsRoof() {
  const z = 20.614;
  const outline = [
    [176.31, 117.35],
    [176.59, 184.62],
    [256.51, 185.01],
    [256.62, 119.87],
    [256.41, 117.61],
  ];
  lid(outline, z, tar);
  rim(outline, z, 0.21);
  const island = rect(213.321, 122.722, 219.693, 179.47);
  laps(outline, z, 0, 1, 0.956, [island]);
  B(176.724, 151.009, z + 0.013, 256.291, 151.314, z + 0.113, iron);
  B(176.664, 150.995, z + 0.106, 256.286, 151.331, z + 0.145, ridge);
  B(217.571, 117.762, z + 0.019, 217.746, 184.401, z + 0.147, chalk);
  for (const x of [195.544, 206.287, 228.626, 238.924]) {
    for (const y of [123.979, 127.979, 173.975, 177.921]) cowl(x + (y < 150 ? -0.317 : 0), y, z);
  }
  for (let j = 0; j < 8; j++) {
    for (const y of [125.144, 141.381, 161.118, 178.124]) {
      const x = 181.663 + j * 9.958;
      rainHead(x, y, z, 0.745);
    }
  }
  for (const [x, y] of [
    [234.314, 180.639],
    [244.296, 180.857],
    [231.901, 121.108],
    [238.654, 121.17],
  ])
    hatch(x, y, z);
  // Two enclosed upstands either side of an open sunken service court.
  for (const [a, b] of [
    [122.722, 142.196],
    [159.817, 179.474],
  ]) {
    const outline = rect(213.321, a, 219.693, b);
    closed(outline, z, z + 1.666, steel, pan);
    rim(outline, z + 1.666, 0.174);
    laps(outline, z + 1.666, 0, 1, 0.916);
    edges(outline, (f, i) => {
      if (i % 2 !== 0) return;
      const w = f.width;
      f.panel(0.194, w - 0.19, z + 0.231, z + 1.502, 0.01, iron);
      for (let j = 0; j < 10; j++) {
        const e = z + 0.266 + 0.121 * j;
        f.ledge(0.188, w - 0.188, e, e + 0.038, 0.003, 0.089, zinc);
      }
      for (let j = 0; j <= 9; j++) {
        const x = 0.189 + (j * (w - 0.38)) / 9;
        f.ledge(x - 0.043, x + 0.043, z + 0.108, z + 1.642, 0.008, 0.117, chalk);
      }
    });
  }
  for (const x of [213.33, 219.69]) {
    B(x - 0.115, 142.19, z, x + 0.119, 159.82, z + 0.965, steel);
    B(x - 0.156, 142.19, z + 0.937, x + 0.158, 159.82, z + 1.018, chalk);
  }
  for (const y of [147.431, 154.811]) condenser(216.5, y, z + 0.008);
  for (const y of [142.572, 150.347, 158.689]) {
    B(213.695, y, z + 0.086, 219.385, y + 0.851, z + 0.21, iron);
    for (let j = 0; j < 32; j++) {
      const x = 213.733 + j * 0.177;
      B(x, y, z + 0.202, x + 0.098, y + 0.851, z + 0.251, zinc);
    }
  }
  pipeRun([218.874, 143.006], [218.874, 159.606], z + 0.293);
  const h = z + 1.669;
  B(216.741, 128.094, h, 218.019, 129.288, h + 0.351, chalk);
  pole(217.366, 128.744, h + 0.328, h + 2.356, 0.101, steel, 10);
  for (const s of [-1, 1]) {
    rod(v(217.366, 128.744, h + 1.842), v(217.366 + s * 2.388, 125.939, h), 0.017, iron, 5);
    rod(v(217.366, 128.744, h + 1.842), v(217.366 + s * 2.502, 131.675, h), 0.017, iron, 5);
  }
}
