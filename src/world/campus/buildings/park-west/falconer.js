// 84 Queen's Park / Wymilwood. City heritage report 157083, figures 16–22.
// The Palm Room and dining wing are lower than the main roof. The turret
// beside the Palm Room rises through two floors, the street oriel only one.
import {
  M,
  B,
  rod,
  v,
  Z,
  quad,
  tri,
  place,
  segment,
  plate,
  reveal,
  light,
  metal,
  ash,
  bronze,
  slate,
  pair,
  lamp,
  emitter,
  letters,
  shift,
} from '../park-east/common.js';
import { falconerStairs, stairTop } from '../../../../simulation/campus/park-west.js';
import { archBand, gable, dormer, hip, chimney } from '../park-east/heritage.js';
import { shrubs } from './music-yard.js';
import { glazing } from '../interiors.js';

const old = new M(0x654032, 0.0215),
  wine = new M(0x733e33, 0.0215),
  grout = new M(0x52322b, 0.0215),
  stone = new M(0xb5a488, 0.0216),
  enamel = new M(0xd1c297, 0.0212),
  wood = new M(0x4d3730, 0.37),
  copper = new M(0x688a75, 0.35),
  iron = new M(0x282a28, 0.39),
  lintel = new M(0xa5937a, 0.0216);
function drip(f, height, m = stone, reach = 0.16) {
  f.ledge(-0.035, f.width + 0.035, height - 0.127, height, -0.064, reach, m);
  f.ledge(-0.059, f.width + 0.059, height, height + 0.054, -0.066, reach + 0.047, metal);
}
function mullions(f, l, r, z, h, n) {
  const pitch = (r - l) / n;
  reveal(f, l, r, z, h, { divisions: n, frame: enamel, plane: -0.159, transom: 0.713, tint: 0x3f3630, sill: false });
  f.ledge(l - 0.128, r + 0.128, z - 0.127, z + 0.037, -0.175, 0.145, stone);
  f.ledge(l - 0.108, r + 0.108, h - 0.031, h + 0.161, -0.175, 0.121, stone);
  const t = h - 0.275 * (h - z);
  for (let i = 0; i <= n; i++) {
    const x = l + pitch * i;
    f.ledge(x - 0.064, x + 0.064, z, h, -0.171, 0.093, stone);
    if (i < n && pitch > 0.416)
      for (const k of [0.33, 0.67]) f.panel(x + pitch * k - 0.019, x + pitch * k + 0.019, t, h, -0.11, enamel);
  }
  f.ledge(l, r, t - 0.036, t + 0.047, -0.16, 0.068, stone);
}
function opening(f, a, b, x, r, z, t, lo, hi, n, brick = old) {
  f.panel(a, x - r, z, t, 0, brick);
  f.panel(x + r, b, z, t, 0, brick);
  f.panel(x - r, x + r, z, lo, 0, brick);
  f.panel(x - r, x + r, hi, t, 0, brick);
  mullions(f, x - r, x + r, lo, hi, n);
}
function bayFront(f, z, end) {
  const w = f.width;
  f.panel(0, w, z, 0.93, 0, old);
  mullions(f, 0, w, 0.93, 3.51, 2);
  f.ledge(-0.02, w + 0.02, 3.53, end, -0.075, 0.01, wine);
  drip(f, end, metal, 0.123);
  f.ledge(w * 0.5 - 0.081, w * 0.5 + 0.081, end - 0.41, end - 0.23, 0, 0.094, stone);
}
function fourLights(f, z, h, width = 2.68) {
  opening(f, 0, f.width, f.width / 2, Math.min(width / 2, f.width * 0.407), z, h, z + 0.624, h - 1.03, 4);
}
function hood(f, x, h, depth, r) {
  const point = (j, d) => f.at(x + r * Math.cos((Math.PI * j) / 14), h + r * Math.sin((Math.PI * j) / 14), d);
  for (let j = 0; j < 14; j++) {
    const a = point(j, depth),
      b = point(j + 1, depth);
    quad(a, b, point(j + 1, 0), point(j, 0), copper);
    rod(a, b, 0.033, metal, 6);
    tri(point(j, 0.083), f.at(x, h, 0.083), point(j + 1, 0.083), lintel);
  }
}
function entrance(f) {
  const w = f.width,
    x = w / 2,
    r = 0.891,
    spring = 3.498;
  const p = falconerStairs,
    floor = stairTop(p);
  f.panel(0, x - r, -0.14, 5.812, 0, old);
  f.panel(x + r, w, -0.14, 5.812, 0, old);
  f.panel(x - r, x + r, -0.14, floor, 0, stone);
  const recessed = shift(f, -0.946);
  reveal(recessed, x - r, x + r, floor, spring, {
    frame: wood,
    plane: -0.064,
    divisions: 2,
    transom: 0.805,
    blind: false,
    depth: 2.33,
  });
  recessed.ledge(x - r, x + r, floor, floor + 0.41, -0.071, 0.025, iron);
  for (const s of pair) {
    const u = x + r * s,
      k = x + s * 1.133;
    f.ledge(u - 0.097, u + 0.097, floor, spring, -1.041, 0.16, lintel);
    f.ledge(k - 0.211, k + 0.211, 0.168, 1.409, 0.09, 0.616, stone);
    f.ledge(k - 0.261, k + 0.261, 1.406, 1.498, 0.066, 0.651, light);
    for (const [a, b, p, q] of [
      [1.49, 1.571, 0.19, 0.163],
      [1.57, 4.388, 0.149, 0.133],
      [4.386, 4.57, 0.144, 0.221],
    ])
      rod(f.at(k, a, 0.362), f.at(k, b, 0.362), p, stone, 12, q);
    rod(
      recessed.at(x + s * 0.125, floor + 0.784, 0.048),
      recessed.at(x + s * 0.125, floor + 1.482, 0.048),
      0.023,
      bronze,
      6,
    );
  }
  const at = (i, d) => f.at(x + r * Math.cos((i * Math.PI) / 20), spring + r * Math.sin((i * Math.PI) / 20), d);
  for (let i = 0; i < 20; i++) {
    const a = at(i, 0),
      b = at(i + 1, 0);
    quad(
      a,
      b,
      f.at(x + r * Math.cos(((i + 1) * Math.PI) / 20), 5.812),
      f.at(x + r * Math.cos((i * Math.PI) / 20), 5.812),
      old,
    );
    quad(a, at(i, -0.977), at(i + 1, -0.977), b, stone);
    tri(at(i, -0.973), f.at(x, spring, -0.973), at(i + 1, -0.973), lintel);
  }
  archBand(f, x, spring, r, 0.167, 0.207, stone);
  f.ledge(-0.06, w + 0.06, 4.573, 4.69, -0.041, 0.521, stone);
  f.ledge(-0.09, w + 0.09, 4.69, 4.739, -0.059, 0.612, copper);
  hood(f, x, 4.737, 0.589, 0.671);
  f.ledge(x - 0.221, x + 0.221, 4.343, 4.8, 0.076, 0.632, lintel);
  rod(f.at(x, 4.362, -0.431), f.at(x, 3.652, -0.431), 0.022, iron);
  rod(f.at(x, 3.473, -0.431), f.at(x, 3.734, -0.431), 0.091, lamp, 7, 0.15);
  emitter(f.at(x, 3.373, -0.431), 3.69, 7.87, 0xffd196, 2);
  letters(f, '84', w - 0.283, 2.237, 0.312, 0.208, 0.053, bronze);
  fourLights(f, 5.812, 8.95, 1.41);
  place(v(p.x, p.y), v(0, -1), () => {
    B(-p.half, -1.221, 0.031, p.half, p.depth, floor, light);
    for (let i = 0; i < p.count; i++) {
      const d = p.depth + p.tread * i,
        h = floor - i * p.rise;
      B(-p.half, d, 0.036, p.half, d + p.tread, h - 0.053, ash);
      B(-p.half, d, h - 0.053, p.half, d + p.tread + 0.015, h, stone);
    }
    const a = v(-0.796, 0.314, floor + 0.968),
      b = v(-0.796, p.depth + p.tread * p.count, 0.996);
    rod(a, b, 0.032, iron, 7);
    for (const p of [a, b]) rod(p.sub(Z.scale(0.976)), p, 0.03, iron, 7);
  });
}
export function falconer(f, z, h) {
  const w = f.width,
    x = f.o.x,
    y = f.o.y,
    ex = f.at(w, 0).x;
  const near = (a, b) => Math.hypot(x - a, y - b) < 0.03;
  // The five facets below the east gable have fanlight transoms and
  // are capped by the shallow balcony parapet in the historic photo.
  if (x > 906.75 && y > 404.29 && y < 408.3) return bayFront(f, z, 4.728);
  if (near(906.8, 403.75) || near(906.97, 409.26)) {
    opening(f, 0, w, w * 0.5, Math.min(0.419, w * 0.292), z, 4.736, 0.93, 3.51, 1);
    return;
  }
  if (near(905.06, 417.02)) return entrance(f);
  if (near(905.56, 413.87)) {
    fourLights(f, z, 4.826, 2.833);
    fourLights(f, 4.826, h, 2.286);
    return;
  }
  if (near(904.19, 423.86)) {
    const n = 2;
    for (let i = 0; i < n; i++) {
      const a = (i * w) / n,
        b = a + w / n;
      opening(f, a, b, (a + b) / 2, 1.058, z, 4.353, 0.926, 3.347, 3);
      opening(f, a, b, (a + b) / 2, 0.712, 4.353, h, 5.557, 7.333, 2);
    }
    return;
  }
  if (near(881.4, 423.45)) {
    for (const [a, b, n] of [
      [0, 8.89, 3],
      [8.89, 15.73, 2],
      [15.73, w, 1],
    ]) {
      for (let i = 0; i < n; i++) {
        const l = a + ((b - a) * i) / n,
          r = a + ((b - a) * (i + 1)) / n;
        opening(f, l, r, (l + r) / 2, 0.81, z, 4.187, 0.931, 3.413, 2);
        opening(f, l, r, (l + r) / 2, 0.74, 4.187, h, 5.325, 7.482, 2);
      }
    }
    drip(f, h);
    return;
  }
  if (Math.max(x, ex) < 881.42 && y > 409.21 && f.at(w, 0).y > 409.21) {
    // Later flat-roofed dining room.
    const n = Math.max(1, Math.round(w / 3.69));
    for (let j = 0; j < n; j++) {
      const l = (w * j) / n,
        r = (w * (j + 1)) / n;
      opening(f, l, r, (l + r) / 2, Math.min((r - l) * 0.309, 1.026), z, 1.697, 0.311, 1.377, 4);
      opening(f, l, r, (l + r) / 2, Math.min((r - l) * 0.353, 1.296), 1.697, 6.212, 2.173, 4.912, 3);
    }
    drip(f, 5.444, stone, 0.05);
    drip(f, 6.221, metal, 0.072);
    return;
  }
  if (near(876.56, 397.14)) {
    const r = w * 0.455;
    opening(f, 0, r, r * 0.5, 1.349, z, 5.201, 2.069, 4.455, 3);
    opening(f, 0, r, r * 0.5, 1.123, 5.201, h, 6.116, 7.878, 3, light);
    for (let u = 0.179; u < r; u += 0.628)
      f.ledge(u - 0.057, u + 0.057, 5.15, u > 1.27 && u < 4.03 ? 5.983 : h, -0.044, 0.109, wood);
    f.ledge(0, r, 5.068, 5.247, -0.103, 0.173, wood);
    gable(f, r * 0.5, r + 0.104, 8.91, 11.72, 5.125, light, wood, slate, true);
    f.panel(r, r + 2.32, 2.596, h, 0, old);
    reveal(f, r, r + 2.32, z, 2.596, { frame: wood, divisions: 2 });
    gable(f, r + 1.16, 2.721, 2.611, 3.777, 1.187, light, wood, slate, true);
    for (const s of pair)
      rod(f.at(r + 1.16 + 1.17 * s, 0.18, 0.901), f.at(r + 1.16 + 1.17 * s, 2.631, 0.901), 0.077, wood, 7);
    opening(f, r + 2.32, w, (r + 2.32 + w) / 2, 0.835, z, 4.52, 1.48, 3.82, 2);
    opening(f, r + 2.32, w, (r + 2.32 + w) / 2, 0.849, 4.52, h, 5.84, 7.85, 2);
    return;
  }
  if (x > 877 && x <= 882.35 && y < 397.2) {
    f.panel(0, w, z, 0.983, 0, old);
    mullions(f, 0, w, 0.983, 3.654, 1);
    f.ledge(0, w, 3.654, 5.203, -0.066, 0.01, wine);
    mullions(f, 0, w, 5.203, 7.569, 1);
    f.panel(0, w, 7.569, h, 0, old);
    drip(f, h, stone, 0.072);
    return;
  }
  if (y < 399.67 && x > 890.4) {
    // Palm Room. Limestone uprights break up the wall of dark glazing.
    f.panel(0, w, z, 0.683, 0, old);
    mullions(f, 0, w, 0.683, 3.713, w > 2 ? 3 : 1);
    f.ledge(0, w, 3.716, 4.76, -0.147, 0.007, wine);
    drip(f, 4.76, stone, 0.074);
    return;
  }
  if (w < 1.53 || (f.n.y < -0.94 && w > 5)) f.panel(0, w, z, h, 0, old);
  else {
    const n = w > 5 ? 2 : 1;
    for (let i = 0; i < n; i++) {
      const a = (w * i) / n,
        b = (w * (i + 1)) / n,
        u = (a + b) * 0.5;
      opening(f, a, b, u, Math.min((b - a) * 0.346, 1.21), z, 4.29, 1.22, 3.37, 3);
      opening(f, a, b, u, Math.min((b - a) * 0.321, 1.073), 4.29, h, 5.38, 7.49, 2);
    }
  }
  drip(f, h);
}
function parapet(f, z, peak, depth) {
  const w = f.width,
    x = w / 2;
  f.wedge(0, w, z, peak, 0.008, old);
  const ridge = f.at(x, peak, -depth);
  tri(f.at(0, z, -depth), f.at(w, z, -depth), ridge, old);
  for (const [u, s] of [
    [0, 1],
    [w, -1],
  ]) {
    const low = f.at(u, z),
      high = f.at(x, peak);
    const far = f.at(u, z, -depth);
    if (s === 1) quad(high, low, far, ridge, slate);
    else quad(low, high, ridge, far, slate);
    rod(low, high, 0.116, old, 6);
    const t = u + s * 0.19;
    f.ledge(t - 0.197, t + 0.197, z - 0.41, z + 0.511, -0.121, 0.172, old);
    f.ledge(t - 0.243, t + 0.243, z + 0.51, z + 0.621, -0.16, 0.222, slate);
  }
  rod(f.at(x, peak, 0.056), ridge, 0.097, metal, 6);
}
function frontGarden() {
  // The broken rectangle iron rail follows the lawn. Keep the entrance
  // centred on the portico and let the bushes turn the corner.
  for (const [a, b] of [
    [396.71, 413.93],
    [416.92, 422.89],
  ]) {
    const n = Math.round((b - a) / 2.69),
      pitch = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const l = a + i * pitch,
        r = l + pitch;
      for (const z of [0.43, 1.013]) rod(v(916.48, l, z), v(916.48, r, z), 0.023, iron, 5);
      for (const y of [l, (l + r) / 2]) rod(v(916.48, y, y === l ? 0.082 : 0.43), v(916.48, y, 1.029), 0.027, iron, 6);
    }
  }
  B(907.72, 414.31, 0.057, 918.74, 416.52, 0.181, ash);
  for (let x = 908; x < 918.2; x += 1.03) B(x, 414.33, 0.18, x + 0.018, 416.49, 0.188, light);
  place(v(908.86, 402.14), v(0, 1), () => shrubs(0.19, 6.54, -0.077, 0.117, 0.949));
  place(v(908.42, 417.81), v(0, 1), () => shrubs(0.2, 5.521, 0.247, 0.117, 1.114));
  for (let y = 397; y < 422; y += 1.32) {
    if (y > 413 && y < 417.52) continue;
    B(909.48, y, 0.146, 909.71, y + 1.296, 0.29, stone);
  }
}
export function falconerRoof() {
  const g = segment([906.97, 409.26], [906.91, 401.65]);
  const w = g.width;
  opening(g, 0, w * 0.5, w * 0.25, 0.847, 4.735, 8.991, 5.339, 7.89, 2);
  opening(g, w * 0.5, w, w * 0.75, 0.847, 4.735, 8.991, 5.339, 7.89, 2);
  parapet(g, 8.944, 13.75, 8.043);
  const raised = shift(g, 0.051);
  raised.ledge(w * 0.5 - 1.61, w * 0.5 + 1.61, 9.473, 11.063, -0.009, 0.087, stone);
  raised.panel(w * 0.5 - 1.421, w * 0.5 + 1.421, 9.6, 10.916, 0.109, iron);
  for (let i = -1; i <= 2; i++) {
    const x = w * 0.5 + (i - 0.5) * 0.926;
    raised.ledge(x - 0.079, x + 0.079, 9.547, 10.942, 0.096, 0.226, enamel);
  }
  const doorTop = segment([905.23, 417.17], [905.26, 413.69]);
  parapet(doorTop, 8.91, 11.83, 5.78);
  doorTop.ledge(0.677, 2.831, 9.036, 10.079, 0.037, 0.153, stone);
  doorTop.panel(0.848, 2.659, 9.148, 9.979, 0.171, iron);
  for (let i = 1; i < 3; i++) doorTop.ledge(0.789 + 0.641 * i, 0.866 + 0.641 * i, 9.128, 10.002, 0.101, 0.234, stone);
  dormer(segment([904.28, 423.18], [904.28, 416.94]), 3.141, 8.471, 3.84, 1.47, 3.87, old, wood);
  hip(899.02, 411.86, 11.97, 24.03, 8.95, 12.91, 3.861);
  hip(888.84, 409.13, 17.13, 23.48, 8.951, 13.071, 4.481);
  hip(881.39, 403.51, 9.938, 13.28, 8.941, 11.74, 3.81);
  const north = segment([881.4, 423.45], [904.19, 423.86]);
  gable(north, 6.012, 8.708, 8.943, 12.64, 7.338, wine, wood, slate);
  gable(north, 17.498, 6.41, 8.944, 12.216, 6.717, wine, wood, slate);
  const rear = segment([882.141, 396.561], [877.941, 396.554]);
  gable(rear, 2.079, 4.603, 8.883, 11.189, 4.776, light, wood, slate, true);
  const palm = [
    [890.34, 397.7],
    [891.11, 394.94],
    [891.1, 393.23],
    [894.12, 393.34],
    [895.97, 392.68],
    [897.13, 392.8],
    [898.19, 393.31],
    [901.47, 393.29],
    [901.62, 394.99],
    [902.16, 396.17],
    [902.29, 397.38],
    [902.02, 398.56],
    [901.39, 399.59],
    [901.27, 401.43],
    [890.34, 401.43],
  ];
  plate(palm, 4.757, slate);
  const returnWall = segment([901.27, 401.43], [890.34, 401.43]);
  opening(returnWall, 0, 10.924, 4.824, 1.711, 4.75, 8.97, 5.143, 7.86, 3);
  const dining = segment([881.31, 409.37], [881.31, 419.69]);
  dining.panel(0, dining.width, 6.169, 8.982, 0, old);
  plate(
    [
      [881.31, 419.69],
      [881.4, 423.45],
      [904.19, 423.86],
      [905.23, 417.17],
      [905.56, 413.87],
      [906.97, 409.26],
      [906.91, 401.65],
      [890.34, 401.43],
      [890.34, 397.23],
      [876.56, 397.14],
      [876.84, 409.36],
      [881.31, 409.37],
    ],
    8.926,
    slate,
  );
  plate(
    [
      [874.41, 409.37],
      [874.49, 419.74],
      [881.31, 419.69],
      [881.31, 409.37],
    ],
    6.198,
    metal,
  );
  plate(
    [
      [906.8, 403.75],
      [907.91, 404.39],
      [908.53, 405.66],
      [908.47, 406.61],
      [908.03, 407.46],
      [906.83, 408.22],
    ],
    4.742,
    slate,
  );
  for (const [x, y, t, n] of [
    [900.125, 401.637, 15.64, 2],
    [900.74, 423.71, 14.49, 3],
    [892.86, 413.37, 14.58, 5],
    [883.75, 403.61, 14.737, 4],
    [879.52, 410.68, 13.71, 3],
  ]) {
    chimney(x, y, 8.23, t, old, n, x < 890, 'octagon');
    if (y > 422 || x > 900) {
      B(x - 0.69, y - 0.467, 0.183, x + 0.69, y + 0.466, 9.37, old);
      for (const s of pair)
        B(x + s * 0.547 - 0.088, y - 0.54, 4.919, x + s * 0.547 + 0.088, y + 0.526, t - 0.587, wine);
    }
  }
  frontGarden();
}
