// ROM • the 1914 west range, 1933 Queen's Park range and the Crystal have
// separate roof profiles and entrances. OIDs 139739–77, north is +Y.
import { queensPark as entrance, threshold } from '../../../../simulation/campus/bloor.js';
import { crystal } from './crystal.js';
import {
  B,
  M,
  X,
  Y,
  Z,
  v,
  place,
  face,
  quad,
  tri,
  rod,
  group,
  panel,
  span,
  arch,
  row,
  lip,
  curtain,
  charcoal,
  zinc,
  ash,
  oak,
  brass,
  lamp,
  cream,
  basalt,
  slate,
  lead,
  glazing,
  emitter,
  inscription,
  door,
  pair,
  steps,
  pavement,
} from './detail.js';

const limestone = new M(0xb1a28e, 0.0216),
  stone = new M(0xbdac94, 0.0212);
const copper = new M(0x639788, 0.36),
  patina = new M(0x48756e, 0.34);
const dark = new M(0x57483e, 0.33),
  blue = new M(0x176375, 0.27);

function greenRoof(x, y, end, z, r, rise) {
  const n = Math.ceil((end - y) / 0.77);
  for (const s of pair) {
    const p = v(x + s * r, y, z),
      q = v(x, y, z + rise),
      d = Y.scale(end - y);
    if (s > 0) face(p, d, q.sub(p), copper);
    else face(p, q.sub(p), d, copper);
    for (let i = 0; i <= n; i++) {
      const t = d.scale(i / n);
      rod(p.add(t), q.add(t), 0.041, patina, 5);
    }
  }
  tri(v(x - r, y, z), v(x + r, y, z), v(x, y, z + rise), limestone);
  tri(v(x + r, end, z), v(x - r, end, z), v(x, end, z + rise), limestone);
  rod(v(x, y, z + rise), v(x, end, z + rise), 0.127, copper);
}
function relief(x, y, z, r) {
  const p = v(x, y, z);
  for (let i = 0; i < 8; i++) {
    const t = (Math.PI * i) / 4;
    rod(p, p.add(v(Math.cos(t) * r, -0.039, Math.sin(t) * r)), r * 0.13, i % 2 ? brass : stone, 5, r * 0.048);
  }
  rod(p, p.add(Y.scale(-0.106)), r * 0.27, brass, 8);
}
function greatDoors() {
  const h = threshold(entrance);
  steps(entrance);
  for (const s of pair) {
    const x = s * 6.47;
    B(x - 3.11, 0, -0.14, x + 3.11, 5.84, 22.46, limestone);
    B(x - 3.08, -0.26, 0.12, x + 3.08, 0.03, 1.16, stone);
    for (const z of [1.18, 4.77, 22.47]) lip(x - 3.11, x + 3.11, 0, z, 0.43, cream);
    for (let i = 0; i < 4; i++) {
      const t = x - 1.7 + i * 1.16;
      B(t - 0.34, -0.13, 20.56, t + 0.34, 0.04, 21.53, stone);
      relief(t, -0.156, 21.06, 0.315);
    }
    // Geometric exhibition standards on the pylons. No image assets.
    B(x - 1.74, -0.43, 5.87, x + 1.74, -0.35, 18.88, blue);
    for (const z of [5.84, 18.84]) B(x - 1.88, -0.48, z, x + 1.88, 0.02, z + 0.087, lead);
    inscription('ROM', x - 1.39, -0.46, 16.64, 2.78, 1.22, cream);
    for (let i = 0; i < 6; i++) {
      const p = v(x - 1.6, -0.489, 7.23 + i * 1.03);
      tri(p, p.add(v(3.2, 0, 1.42)), p.add(v(0.65, 0, 2.97)), i % 2 ? brass : copper);
    }
  }
  const r = 3.37,
    z = 14.53;
  panel(-r, r, 0.93, h, z, glazing());
  panel(-r, r, 3.68, h, z + 3.51, dark);
  for (const s of pair) face(v(s * r, s < 0 ? 0 : 3.71, h), Y.scale(-s * 3.71), Z.scale(z - h), stone);
  for (let i = 0; i < 32; i++) {
    const p = (j, t) => v(r * Math.cos((j * Math.PI) / 32), t, z + r * Math.sin((j * Math.PI) / 32));
    const a = p(i, -0.21),
      b = p(i + 1, -0.21);
    quad(b, a, v(a.x, -0.21, 23.32), v(b.x, -0.21, 23.32), limestone);
    quad(a, b, p(i + 1, 0.87), p(i, 0.87), basalt);
    tri(v(0, 0.87, z), p(i, 0.87), p(i + 1, 0.87), stone);
    if (i % 2 === 0) rod(v(0, 0.81, z), p(i, 0.81), 0.066, cream, 5);
  }
  for (let i = 0; i < 4; i++) arch(0, -0.238, z, r + i * 0.176, 0.182, 0.186 + 0.077 * i, i % 2 ? stone : cream, 31);
  B(-4.92, -0.221, 18.74, 4.92, 0.51, 23.34, limestone);
  lip(-4.99, 4.99, -0.18, 23.39, 0.27, cream);
  B(-9.65, 0.01, 22.31, 9.65, 5.37, 22.49, stone);
  B(-4.89, 0.02, 18.71, 4.89, 5.52, 23.29, limestone);
  for (let i = -1; i <= 1; i++) {
    const x = 2.244 * i;
    B(x - 1.064, 0.19, h, x + 1.064, 0.75, 4.88, oak);
    for (const k of [-1, 1]) {
      const t = x + k * 0.51;
      B(t - 0.474, 0.13, h + 0.061, t + 0.474, 0.194, 3.74, dark);
      for (let j = 0; j < 4; j++) B(t - 0.39, 0.083, h + 0.18 + j * 0.649, t + 0.39, 0.17, h + 0.69 + j * 0.649, oak);
      rod(v(x + 0.14 * k, -0.011, h + 0.91), v(x + 0.14 * k, -0.011, h + 1.44), 0.039, brass, 7);
    }
    panel(x - 1, x + 1, 0.079, 3.81, 4.47, glazing());
    for (let j = 0; j < 6; j++) {
      const level = 5.72 + j * 1.5;
      relief(x, 0.161, level, 0.62);
      for (const k of pair)
        B(x + k * 0.81 - 0.059, 0.066, level - 0.77, x + k * 0.81 + 0.059, 0.2, level + 0.77, brass);
      B(x - 0.81, 0.034, level + 0.69, x + 0.81, 0.33, level + 0.781, brass);
    }
  }
  for (let j = -1.5; j <= 1.5; j++) {
    const x = j * 2.245;
    B(x - 0.093, -0.092, h, x + 0.093, 0.95, 14.63, cream);
    B(x - 0.243, -0.183, h, x + 0.243, 0.64, 1.249, stone);
  }
  for (const q of [4.93, z]) lip(-3.52, 3.52, 0.03, q, 0.299, cream);
  inscription('ROYAL ONTARIO MUSEUM', -4.59, -0.294, 20.2, 9.18, 0.49, dark);
  for (const x of [-2.24, 0, 2.24]) {
    B(x - 0.56, -0.2, 4.59, x + 0.56, -0.09, 4.673, lamp);
    emitter(v(x, -0.45, 4.42), 5, 7, 0xffde9d, 2);
  }
  rod(v(0, 1, 23.29), v(0, 1, 28.51), 0.053, zinc, 7);
  const p = (j) => v(j * 0.28, 1 - j * 0.066 + Math.sin(j * 0.92) * 0.146, 28.22 - j * 0.033);
  for (let i = 0; i < 9; i++) {
    const m = i < 2 || i > 6 ? new M(0xb12735) : cream;
    for (const [a, b] of [
      [i, i + 1],
      [i + 1, i],
    ])
      quad(p(a), p(b), p(b).sub(Z.scale(1.25)), p(a).sub(Z.scale(1.25)), m);
  }
  // A folded leaf follows both faces of the flag.
  const red = new M(0xb12735);
  const half = [
    [0, 0.56],
    [0.12, 0.35],
    [0.21, 0.41],
    [0.17, 0.13],
    [0.36, 0.29],
    [0.42, 0.17],
    [0.56, 0.18],
    [0.49, 0.05],
    [0.55, 0],
    [0.28, -0.21],
    [0.3, -0.32],
    [0.03, -0.29],
    [0.025, -0.5],
    [0, -0.5],
  ];
  for (const side of pair)
    for (const s of pair) {
      const points = half.map(([x, z]) => {
        const t = 4.5 + (s * x) / 0.28,
          i = Math.floor(t);
        return p(i)
          .add(
            p(i + 1)
              .sub(p(i))
              .scale(t - i),
          )
          .add(v(0, side * 0.046, z - 0.64));
      });
      const centre = p(4.5).add(v(0, side * 0.046, -0.68));
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1],
          b = points[i];
        if (side * s > 0) tri(centre, a, b, red);
        else tri(centre, b, a, red);
      }
    }
}
function eastFace(w) {
  const n = 8,
    bay = w / n;
  for (let i = 0; i < n; i++) {
    const a = i * bay,
      b = a + bay,
      x = a + bay / 2;
    panel(a, b, 0, -0.12, 1.72, limestone);
    row(a, b, 0, 1.72, 6.78, 1, 3.58, 2.12, 5.91, limestone, stone, false, 3);
    row(a, b, 0, 6.78, 12.58, 1, 3.58, 7.96, 11.98, limestone, stone, false, 3);
    row(a + 0.94, b - 0.94, 0, 12.58, 17.52, 3, 0.84, 14, 16.33, limestone, cream, true);
    for (const t of [a, b - 0.94]) panel(t, t + 0.94, 0, 12.58, 17.52, limestone);
    for (let k = -1; k <= 1; k++) relief(x + k * 1.18, -0.081, 6.93, 0.42);
    for (const t of [x - 1.94, x + 1.94]) B(t - 0.087, -0.123, 1.88, t + 0.087, 0.138, 12.36, stone);
    B(a + 0.045, -0.13, 0.19, a + 0.29, 0.162, 17.42, stone);
  }
  for (const h of [1.7, 12.54, 17.52]) lip(0, w, 0, h, 0.31, stone);
}
function heritage() {
  place(v(entrance.x, entrance.y), Y, greatDoors);
  span([910.91, 462.04], [909.92, 522.07], eastFace);
  span([909.97, 541.15], [909.53, 601.49], eastFace);
  for (const [y, u, s] of [
    [462.04, 522.15, 1],
    [541.11, 601.49, -1],
  ]) {
    B(889.04, y, 17.47, 909.58, u, 17.59, lead);
    const e = s === 1 ? 910.91 : 909.97,
      f = s === 1 ? 909.92 : 909.53;
    quad(v(909.57, y, 17.52), v(e, y, 17.52), v(f, u, 17.52), v(909.57, u, 17.52), lead);
    greenRoof(899.58, y + 0.74, u - 0.69, 17.59, 7.91, 4.79);
    span([889.12, u], [889.12, y], (d) => row(0, d, 0, -0.12, 17.49, 10, 3.45, 4.27, 13.06, limestone, cream, true, 3));
    const t = s === 1 ? y : u;
    place(v(899.51, t), X.scale(s), () => {
      const l = s === 1 ? -10.49 : -10.04,
        r = s === 1 ? 11.45 : 10.41;
      panel(l, -4.18, 0, -0.09, 17.52, limestone);
      panel(4.18, r, 0, -0.09, 17.52, limestone);
      row(-4.18, 4.18, 0, -0.11, 5.31, 3, 1.65, 1.25, 3.95, limestone, stone);
      row(-4.18, 4.18, 0, 5.31, 17.52, 1, 5.72, 6.46, 15.68, limestone, cream, true, 3);
      tri(v(l, 0, 17.52), v(r, 0, 17.52), v(0, 0, 21), limestone);
      for (const k of pair) {
        rod(v(k * 10.22, -0.025, 17.52), v(0, -0.025, 21), 0.177, stone, 6);
        row(6.18 * k - 1, 6.18 * k + 1, -0.04, 12.14, 15.89, 1, 1.03, 12.58, 15.22, limestone, cream, true);
      }
      lip(l, r, 0, 17.53, 0.23, stone);
    });
    B(889.04, s === 1 ? u - 0.31 : y, -0.12, 910.11, s === 1 ? u : y + 0.31, 17.51, limestone);
  }
  B(890.57, 521.72, 0.01, 909.97, 541.54, 22.23, limestone);
  rod(v(900.12, 531.45, 22.22), v(900.12, 531.45, 23.05), 8, copper, 8, 4.65);
  // North, west and south ranges, including the three projecting bays
  // along Philosopher's Walk and the taller service roof behind the gallery.
  const edges = [
    [812.04, 579.7],
    [812.27, 566.03],
    [809.64, 564.83],
    [809.82, 560.06],
    [812.38, 558.72],
    [812.53, 533.94],
    [809.9, 532.84],
    [809.97, 527.97],
    [812.63, 526.95],
    [813, 502.07],
    [810.27, 500.54],
    [810.34, 495.88],
    [813, 494.86],
    [813.08, 476.18],
    [807.3, 476.18],
    [807.43, 460.26],
    [834.62, 461.15],
    [834.58, 466.75],
    [840.06, 466.77],
    [840.13, 460.53],
    [884.62, 461.03],
    [884.54, 461.88],
    [889.14, 462.04],
  ];
  for (let i = 1; i < edges.length; i++) {
    const a = edges[i - 1],
      b = edges[i];
    span(a, b, (d) => {
      const high = i >= 20 ? 24.62 : 21.39;
      if (d < 3.8) panel(0, d, 0, -0.14, high, limestone);
      else {
        const n = Math.max(1, Math.round(d / 6.07)),
          width = (d / n) * 0.58;
        row(0, d, 0, -0.13, 5.61, n, width, 1.12, 4.56, limestone, stone, false, 2);
        row(0, d, 0, 5.61, high - 3.52, n, width, 6.3, high - 4.19, limestone, cream, true, 3);
        row(0, d, 0, high - 3.52, high, n * 3, 0.77, high - 2.86, high - 1.22, limestone, stone, true);
      }
      lip(0, d, 0, 5.67, 0.342, stone);
      lip(0, d, 0, high, 0.316, cream);
      B(0, 0, high - 0.17, d, 4.3, high, slate);
    });
  }
  B(812.13, 471.65, 21.16, 840.07, 579.63, 21.34, slate);
  B(815.19, 469.37, 21.19, 843, 579.54, 21.38, slate);
  B(810.39, 463.31, 21.17, 833.07, 476.06, 21.37, slate);
  B(839.93, 460.71, 21.34, 840.24, 511.81, 24.56, limestone);
  B(839.79, 464.23, 24.41, 884.51, 512.05, 24.62, lead);
  B(843.12, 465.98, 24.5, 881.46, 508.87, 28.3, ash);
  B(846.91, 473.18, 28.3, 877.1, 505.64, 34.2, lead);
  B(836, 511.27, 1.61, 890.58, 541.98, 21.57, limestone);
  B(839.7, 511.57, 0.06, 890.79, 541.81, 2.1, stone);
  B(884.52, 461.96, -0.11, 889.15, 512.01, 17.49, limestone);
  B(884.39, 461.49, 17.43, 884.63, 512.27, 24.62, limestone);
  B(812.07, 579.15, -0.107, 836.41, 579.8, 21.36, limestone);
  greenRoof(825.41, 478.11, 577.34, 21.37, 8.42, 3.82);
}

function forecourt() {
  // Recessed vestibule below the cantilever. A pair of narrow folds
  // closes the space on either side without spanning the doors.
  place(v(855.9, 597.68), v(-0.999, -0.044).unit(), () => {
    curtain(-10.77, 10.28, 0, 0.05, 6.92, 10, 1, [3, 4, 5, 6], 4.16);
    B(-10.62, -1.12, 3.84, 10.2, 0.58, 4.27, charcoal);
    B(-10.42, -0.89, 3.79, 10.17, -0.83, 3.846, lamp);
    inscription('ROYAL ONTARIO MUSEUM', -5.41, -1.164, 3.91, 10.82, 0.291, cream);
    for (const x of [-6, 0, 6]) emitter(v(x, -0.53, 3.66), 6.49, 9.7, 0xffdda9, 2);
    for (const s of pair) {
      B(s * 10.38 - 0.25, -1.43, 0.13, s * 10.38 + 0.25, 8.01, 5.66, charcoal);
      rod(v(s * 8, -0.36, 0.18), v(s * 5, -0.36, 4.23), 0.169, zinc, 7);
    }
  });
  pavement(813.54, 580.03, 909.51, 617.15, 0.169);
  pavement(910.31, 502.98, 925.12, 561.1, 0.175);
  for (const x of [816.42, 822.2, 829.4, 836.6, 843.8, 851, 858.2, 865.4, 872.6]) {
    rod(v(x, 615.57, 0.161), v(x, 615.57, 1.01), 0.113, zinc, 10);
    rod(v(x, 615.57, 0.84), v(x, 615.57, 0.89), 0.115, charcoal, 10);
  }
  for (const x of [835, 876]) {
    B(x - 1.38, 608.8, 0.161, x + 1.38, 609.11, 3.46, blue);
    place(v(x, 609.12), X.scale(-1), () => {
      inscription('ROM', -1.144, -0.01, 2.35, 2.29, 0.738, cream);
      inscription('MUSEUM', -1.094, -0.01, 1.93, 2.19, 0.231, cream);
    });
  }
}

function workSite() {
  // Former planetarium and bridge, 90 Queen's Park. No future university
  // building assumed. Temporary fence, graded gravel and bracing inferred.
  B(865.73, 424.1, 0.023, 898.98, 460.39, 0.176, new M(0x867966, 0.0217));
  const edges = [
    [865.78, 424.11],
    [898.96, 424.11],
    [898.96, 460.32],
    [865.78, 460.32],
  ];
  edges.forEach((p, i) =>
    span(p, edges[(i + 1) % 4], (d) => {
      const count = Math.ceil(d / 2.44);
      for (let j = 0; j < count; j++) {
        const x = (d * j) / count;
        B(x, 0, 0.14, (d * (j + 1)) / count, 0.118, 2.57, new M(j % 2 ? 0x264467 : 0x284564, 0.29));
        B(x - 0.037, -0.034, 0.11, x + 0.039, 0.179, 2.63, zinc);
        if (!(j % 2)) rod(v(x, 0.11, 1.91), v(x, 1.48, 0.18), 0.049, ash, 5);
      }
      B(0, -0.04, 2.57, d, 0.155, 2.63, zinc);
    }),
  );
}

export function royalOntarioMuseum() {
  group('Royal Ontario Museum · 皇家安大略博物馆 / five interlocking crystals and stone galleries');
  heritage();
  crystal();
  forecourt();
  workSite();
}
