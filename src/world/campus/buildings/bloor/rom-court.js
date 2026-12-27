// The garden is composed in metres along each walk. Short courses,
// plant clumps, seats and fittings are geometry, including the leaf canopies.
import {
  B,
  M,
  X,
  Y,
  v,
  place,
  quad,
  tri,
  rod,
  face,
  pair,
  lead,
  ash,
  oak,
  brass,
  inscription,
  emitter,
  lamp,
} from './detail.js';
import { cut, chalk, granite, bronze } from './rom-stone.js';

const iron = new M(0x303233, 0.34),
  boxwood = new M(0x39482a, 0.0217),
  soil = new M(0x574837, 0.0217);
const leaf = [0x4a5a29, 0x66703b, 0x5d6b34, 0x879146, 0x4e662c, 0x394f2e, 0x768744, 0x496435].map(
  (c) => new M(c, 0.0217),
);
const graniteSet = [0xb4aca3, 0xbdb5aa, 0xbab1a5, 0xc1b8ad, 0xb8b1a9].map((c) => new M(c, 0.0214));
const bloom = [0xb2756c, 0x9f86ad, 0xc3a44f, 0xe2d5a8, 0x9884af].map((c) => new M(c, 0.0217));

const phase = (i) => {
  const a = Math.sin(26.136 * i + 6.84) * 5721.119;
  return a - Math.floor(a);
};
function clipping(x, y, z, i, h) {
  // Layered, sloping foliage. The silhouette stays uneven even at the ends.
  const centre = v(x, y, z);
  for (let j = 0; j < 13; j++) {
    const a = 2.4 * j + 2.54 * i,
      dx = Math.cos(a),
      dy = Math.sin(a);
    const t = 0.319 - 0.014 * j,
      p = centre.add(v(t * dx, t * dy, h * (0.43 + j * 0.05)));
    const m = centre.add(v(t * 0.72 * dx, t * 0.72 * dy, h * (0.59 + j * 0.022)));
    const spread = v(0.122 * dy, -0.122 * dx);
    quad(centre, m.add(spread), p, m.sub(spread), leaf[(j + 3 * i) % 8]);
  }
  if (i % 4 === 1) {
    const e = v(x, y, z + h + 0.105);
    rod(centre, e, 0.012, leaf[3], 4);
    for (let k = 0; k < 4; k++) {
      const a = k * 1.571;
      const p = e.add(v(0.091 * Math.cos(a), 0.091 * Math.sin(a), 0.098));
      const t = v(0.054 * Math.sin(a), -0.054 * Math.cos(a));
      tri(e, p.add(t), p.sub(t), bloom[i % 5]);
    }
  }
}
function hedge(w, height) {
  B(0.034, 0.049, 0.437, w - 0.034, 1.15, height - 0.122, boxwood);
  for (let j = 0; j < w / 0.208; j++) {
    const x = Math.min(w - 0.045, 0.09 + j * 0.208),
      h = height + 0.082 * phase(j);
    for (let k = 0; k < 8; k++) {
      const z = 0.456 + ((h - 0.457) * k) / 8,
        top = z + (h - 0.457) / 8 + 0.052;
      const a = -0.057 * phase(j * 13 + k),
        b = -0.061 * phase(k * 89 + j);
      const m = leaf[(Math.floor(phase(17 * j + 8 * k) * 8) + j) % 8];
      quad(
        v(x - 0.156, a, z),
        v(x + 0.142, b, z + 0.019),
        v(x + 0.106, a - 0.033, top),
        v(x - 0.143, b, top - 0.015),
        m,
      );
      const p = v(x, a - 0.011, top - 0.084);
      tri(p.sub(v(0.112, 0, 0.04)), p.add(v(0.094, 0, -0.063)), p.add(v(0.036, -0.089, 0.107)), leaf[(k + j) % 8]);
    }
    for (let k = 0; k < 6; k++) {
      const t = k * 0.191;
      quad(
        v(x - 0.15, t - 0.047, h - 0.134),
        v(x + 0.149, t - 0.075, h - 0.164),
        v(x + 0.145, t + 0.217, h - 0.051),
        v(x - 0.114, t + 0.223, h),
        leaf[(k + j * 11) % 8],
      );
    }
  }
  for (const s of pair) {
    const x = s < 0 ? 0 : w;
    B(x - 0.06, -0.157, 0.116, x + 0.054, 1.37, height + 0.051, iron);
    for (let j = 0; j < 15; j++)
      B(x + s * 0.039, j * 0.099 - 0.122, 0.148, x + s * 0.121, j * 0.099 - 0.076, height + 0.064, bronze);
  }
}
function planter(w, high = 0) {
  const n = Math.ceil(w / 1.73);
  B(0, -0.402, 0.15, w, 1.524, 0.476, granite);
  B(0.09, -0.312, 0.47, w - 0.09, 1.38, 0.518, soil);
  for (let j = 0; j < n; j++) {
    const x0 = (j * w) / n,
      x1 = ((j + 1) * w) / n;
    B(x0, -0.459, 0.261, x1 - 0.008, -0.182, 0.516, graniteSet[(j + 1) % 5]);
    B(x0, -0.472, 0.516, x1 - 0.009, -0.161, 0.581, chalk);
    B(x0, 1.247, 0.398, x1 - 0.009, 1.555, 0.56, cut);
  }
  if (high) hedge(w, high);
  else
    for (let i = 0; i < w / 0.32; i++) {
      for (let k = 0; k < 4; k++)
        clipping(
          0.122 + i * 0.316 + phase(k) * 0.075,
          0.063 + 0.286 * k,
          0.512,
          i * 7 + k,
          0.264 + 0.324 * phase(3 * i + k),
        );
    }
}
function rail(start, end, y) {
  const n = Math.ceil((end - start) / 1.77);
  for (let i = 0; i <= n; i++) {
    const x = start + (i * (end - start)) / n;
    rod(v(x, y, 0.18), v(x, y, 0.694), 0.037, iron, 7);
    rod(v(x, y, 0.657), v(x, y, 0.732), 0.058, bronze, 7, 0.027);
  }
  for (const z of [0.401, 0.631]) rod(v(start, y, z), v(end, y, z), 0.024, iron, 7);
}
function pylon(x, y, d, head, text) {
  place(v(x, y), d, () => {
    B(-0.69, -0.153, 0.132, 0.69, 0.153, 3.61, bronze);
    B(-0.733, -0.183, 3.61, 0.733, 0.184, 3.651, brass);
    for (const s of pair) {
      B(-0.594, 0.167 * s, 3.543, 0.594, 0.251 * s, 3.601, lamp);
      emitter(v(0, 0.397 * s, 3.442), 3.25, 4.13, 0xffebd2, 2);
    }
    for (const s of pair)
      place(v(0, 0), X.scale(s), () => {
        B(-0.623, -0.173, 0.34, 0.623, -0.15, 3.572, iron);
        inscription('ROM', -0.481, -0.188, 3.027, 0.962, 0.29, chalk);
        B(-0.516, -0.193, 2.806, 0.516, -0.167, 2.827, brass);
        inscription(head, -0.499, -0.202, 2.412, 0.998, 0.136, cut);
        inscription(text, -0.48, -0.199, 2.122, 0.96, 0.12, brass);
        for (let j = 0; j < 7; j++)
          B(-0.473, -0.18, 1.423 + j * 0.062, 0.351 + 0.104 * phase(j), -0.166, 1.441 + j * 0.062, ash);
        for (let j = 0; j < 4; j++) {
          B(-0.467, -0.191, 0.621 + j * 0.163, -0.298, -0.163, 0.716 + j * 0.163, j ? ash : brass);
          B(-0.231, -0.184, 0.657 + j * 0.163, 0.261 + 0.194 * phase(j), -0.167, 0.679 + j * 0.163, granite);
        }
      });
  });
}
function spots(x, y) {
  rod(v(x, y, 0.117), v(x, y, 6.87), 0.129, bronze, 10, 0.098);
  rod(v(x, y, 0.168), v(x, y, 0.358), 0.195, bronze, 10);
  for (let i = 0; i < 5; i++) {
    const a = v(x - 0.116, y, 3.159 + 0.708 * i);
    const b = a.add(v(-0.258, (i - 2) * 0.056, 0.089 * i - 0.09));
    rod(a, b, 0.154, iron, 10, 0.188);
    rod(b, b.add(v(-0.012, 0, 0)), 0.146, lamp, 10);
  }
  emitter(v(x - 0.446, y, 4.316), 10.9, 97, 0xffdaab);
}
export function romGardens() {
  // The wide, unobstructed approach is centred on the original landing.
  for (const s of pair) {
    const y = 531.61 + s * 10.67;
    place(v(919.96, s < 0 ? 504.3 : y), Y, () => planter(16.527, 2.133));
    place(v(914.93, s < 0 ? 510.34 : 543.08), Y, () => planter(9.64));
    spots(922.86, y + s * 0.274);
  }
  for (const x of [916.94, 918.03, 919.12])
    for (const s of pair) {
      const y = 531.61 + s * 10.396;
      B(x - 0.521, y - 0.134, 0.153, x + 0.513, y + 0.134, 0.431, cut);
    }
  place(v(920, 505.46), Y, () => inscription('ROM', 0.076, -0.265, 1.02, 2.536, 0.673, brass));
  for (const [y, h] of [
    [465.32, 12.7],
    [483.96, 13.306],
    [563.08, 7.56],
    [574.06, 10.316],
    [588.21, 10.548],
  ]) {
    place(v(y < 500 ? 913.68 : 912.58, y), Y, () => {
      planter(h);
      rail(0.11, h - 0.11, -0.724);
    });
  }
  // Replace the bare north apron with terraced borders, built-in seats,
  // tree surrounds and two low wayfinding blades. Keep the crosswalk clear.
  for (const [x, y, w] of [
    [911.48, 602.38, 10.5],
    [899.24, 608.07, 8.91],
    [875.25, 612.03, 13.77],
    [822.3, 609.94, 9.76],
    [837.15, 608.37, 6.349],
  ]) {
    place(v(x + w, y), X.scale(-1), () => {
      planter(w);
      for (let j = 0; j < 2; j++) {
        const l = w * (0.088 + 0.46 * j),
          r = l + w * 0.332;
        for (const t of [l + 0.137, r - 0.137]) B(t - 0.066, -0.715, 0.161, t + 0.066, -0.352, 0.56, lead);
        for (let k = 0; k < 4; k++) B(l, -0.838 + k * 0.095, 0.555, r, -0.757 + k * 0.095, 0.608, oak);
      }
    });
  }
  for (const [x, y] of [
    [919.86, 565],
    [920.54, 581],
    [920.27, 596],
    [920.91, 609],
  ]) {
    rod(v(x, y, 0.162), v(x, y, 0.201), 1.182, granite, 16);
    rod(v(x, y, 0.202), v(x, y, 0.214), 1.038, iron, 16);
    for (let i = 0; i < 32; i++) {
      const a = (i * Math.PI) / 16;
      const p = (r) => v(x + r * Math.cos(a), y + r * Math.sin(a), 0.215);
      rod(p(0.408), p(1.041), 0.015, ash, 4);
    }
  }
  pylon(920.536, 553.41, Y, 'WESTON', 'ENTRANCE');
  pylon(913.04, 607.16, X.scale(-1), 'MUSEUM', 'ENTRANCE');
  pylon(843.41, 603.16, X.scale(-1), 'BLOOR', 'TICKETS');
  // Jointed granite paving. No strip crosses either lobby threshold.
  for (const [l, r, a, b] of [
    [898.2, 922.35, 603.56, 616.94],
    [910.43, 922.46, 562.04, 603.56],
    [821.1, 889.86, 603.15, 615.34],
  ]) {
    for (let x = l, i = 0; x < r - 0.04; x += 2.04, i++)
      for (let y = a, j = 0; y < b - 0.04; y += 1.119, j++) {
        const u = Math.min(r, x + 2.022),
          t = Math.min(b, y + 1.104);
        face(v(x, y, 0.19), X.scale(u - x), Y.scale(t - y), graniteSet[(i * 7 + 5 * j + j * j) % 5]);
      }
  }
}
