// Jean Sibelius Square. OpenStreetMap ways 7913126, 8027978/9,
// 8027983/4, 307653633 and 1011287950..79, © OSM contributors (ODbL).
// 2025 City orthophoto verifies the canopy, Wells boundary and rear drives.
// Park furniture comes from the OSM point survey, not procedural scattering.
import {
  B,
  M,
  quad,
  tri,
  rod,
  panel,
  pipe,
  span,
  line,
  v,
  place,
  X,
  Y,
  plate,
  hip,
  lead,
  oak,
  brass,
  ink,
  iron,
  stone,
  cream,
  zinc,
  paint,
  glazing,
} from '../spadina-link/detail.js';
import { block } from '../../../engine/geometry/context.js';
import { border, shrub, species, slabWalk } from './gardens-detail.js';
import { concrete, gravel, timber, band, soil, russet, moss, shingles } from './parts.js';
import { turf, tar } from '../dupont/details.js';
import { Tree } from '../landscape/grove.js';
import {
  Norway,
  Spring,
  Sugar,
  Linden,
  Plane,
  Elm,
  Broad,
  Chestnut,
  Oak,
  Fir,
} from '../landscape/tree-sites.js';
const pea = new M(0xc2a477, 0.0214),
  ash = new M(0x73756b, 0.296),
  flax = new M(0x957859, 0.0218),
  bronzed = new M(0x5a5b4b, 0.37),
  matte = new M(0x3b4446, 0.264);
const paths = [
  [
    [-101.87, 1247.5],
    [-96.42, 1240.25],
    [-92, 1232.75],
    [-77.59, 1212.64],
  ],
  [
    [-101.87, 1247.5],
    [-89.9, 1254.57],
    [-75.84, 1261.55],
  ],
  [
    [-144.13, 1290.18],
    [-142.03, 1287.47],
    [-123.32, 1269.39],
    [-120.97, 1267.13],
    [-106.27, 1252.59],
    [-101.87, 1247.5],
  ],
  [
    [-152.75, 1214.04],
    [-150.09, 1216.6],
    [-139.85, 1217],
    [-130.88, 1220.88],
    [-123.71, 1227.06],
    [-117.49, 1232.91],
    [-106.21, 1243.7],
    [-101.87, 1247.5],
  ],
  [
    [-120.23, 1273.02],
    [-121.53, 1271.47],
    [-123.32, 1269.39],
  ],
  [
    [-120.23, 1273.02],
    [-115.7, 1268.98],
    [-107.5, 1268.64],
    [-102.63, 1266.53],
    [-97.03, 1263.11],
    [-94.97, 1262.54],
    [-91.52, 1263.76],
  ],
  [
    [-120.23, 1273.02],
    [-121.42, 1276.21],
    [-125.06, 1280.95],
    [-125.08, 1282.88],
    [-123.42, 1285.22],
    [-121.1, 1286.38],
    [-118.15, 1286.68],
  ],
];
// Small changes in height across seams keep the path joins visible and
// prevent flickering at crossings. No edge is a player-height barrier.
function path(sheet, a, b, width, z, m) {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const dx = (b[0] - a[0]) / w, dy = (b[1] - a[1]) / w;
  const at = (u, q) => [a[0] + u * dx - q * dy, a[1] + u * dy + q * dx];
  const slab = (l, s, r, t, h, mat) => sheet([at(l, s), at(r, s), at(r, t), at(l, t)], h, mat);
  slab(-0.048, -width, w + 0.046, width, z, m);
  for (const y of [-width, width]) slab(0.017, y - 0.034, w - 0.017, y + 0.035, z + 0.004, band);
  for (let x = 1.617; x < w - 0.184; x += 1.617)
    slab(x - 0.006, -width, x + 0.007, width, z + 0.003, ash);
}
function run(points, fn) {
  for (let i = 1; i < points.length; i++) fn(points[i - 1], points[i], i);
}
function bench(x, y, turn, back = true) {
  const r = turn ? 0.287 : 0.924,
    d = turn ? 0.924 : 0.287;
  block(x - r, y - d, x + r, y + d);
  place(v(x, y, 0), turn ? Y : X, () => {
    for (const u of [-0.657, 0.657]) {
      B(u - 0.091, -0.287, 0.099, u + 0.093, 0.249, 0.219, iron);
      B(u - 0.043, -0.053, 0.216, u + 0.047, 0.064, 0.547, lead);
      B(u - 0.055, -0.259, 0.483, u + 0.058, 0.243, 0.529, iron);
      if (back) rod(v(u, 0.174, 0.487), v(u, 0.338, 1.041), 0.032, iron, 5);
    }
    for (let i = 0; i < 5; i++) B(-0.921, -0.255 + i * 0.101, 0.522, 0.917, -0.172 + i * 0.101, 0.587, oak);
    if (back)
      for (let i = 0; i < 3; i++)
        B(-0.914, 0.188 + i * 0.032, 0.694 + i * 0.117, 0.911, 0.254 + i * 0.032, 0.781 + i * 0.117, oak);
  });
}
function picnic(x, y, chess) {
  block(x - 1.021, y - 0.895, x + 1.021, y + 0.899);
  if (chess) {
    B(x - 0.296, y - 0.219, 0.118, x + 0.289, y + 0.221, 0.877, band);
    B(x - 0.664, y - 0.519, 0.821, x + 0.668, y + 0.517, 0.944, concrete);
    for (let j = 0; j < 8; j++)
      for (let i = j % 2; i < 8; i += 2)
        B(
          x - 0.359 + 0.09 * i,
          y - 0.36 + 0.09 * j,
          0.939,
          x - 0.269 + 0.09 * i,
          y - 0.27 + 0.09 * j,
          0.948,
          ink,
        );
    for (const t of [-0.81, 0.81]) B(x - 0.638, y + t - 0.111, 0.093, x + 0.639, y + t + 0.111, 0.538, band);
  } else {
    for (const t of [-0.678, 0.678]) {
      for (const s of [-1, 1])
        rod(v(x + t, y + s * 0.766, 0.164), v(x + t, y + s * 0.221, 0.872), 0.054, iron, 5);
      B(x + t - 0.05, y - 0.926, 0.516, x + t + 0.05, y + 0.926, 0.573, lead);
      B(x + t - 0.047, y - 0.376, 0.789, x + t + 0.047, y + 0.376, 0.869, lead);
    }
    for (const t of [-0.901, -0.751, -0.374, -0.222, -0.069, 0.084, 0.237, 0.641, 0.795])
      B(
        x - 1.027,
        y + t,
        Math.abs(t) > 0.614 ? 0.569 : 0.868,
        x + 1.027,
        y + t + 0.141,
        Math.abs(t) > 0.614 ? 0.627 : 0.928,
        oak,
      );
  }
}
function rail(a, b, i) {
  const A = v(...a),
    B0 = v(...b),
    u = B0.sub(A),
    n = Math.ceil(u.len() / 1.907);
  for (let j = 0; j < n; j++) {
    const p = A.add(u.scale(j / n)),
      q = A.add(u.scale((j + 1) / n));
    // Short diagonal sections keep intersections and the gate opening usable.
    for (let k = 0; k < 5; k++) {
      const h = p.add(q.sub(p).scale(k / 5)),
        g = p.add(q.sub(p).scale((k + 1) / 5));
      block(h.x, h.y, g.x, g.y);
    }
    rod(v(p.x, p.y, 0.122), v(p.x, p.y, 1.316), 0.039, moss, 5);
    for (const z of [0.31, 1.232]) rod(v(p.x, p.y, z), v(q.x, q.y, z), 0.027, moss, 5);
    span([p.x, p.y], [q.x, q.y], (w) => {
      for (let t = 0.137; t < w - 0.041; t += 0.146)
        B(t - 0.011, -0.012, 0.308, t + 0.014, 0.016, 1.229, moss);
    });
  }
}
function playground() {
  // The original sand pit surrounds the dish swing. The western gate
  // and south edge dogleg follow the OSM survey rather than a rectangle.
  const pad = [
    [-123.88, 1281.56],
    [-122.18, 1277.42],
    [-118.74, 1273.21],
    [-116.78, 1271.35],
    [-109.6, 1270.61],
    [-105.03, 1277.06],
    [-100.593, 1281.87],
    [-107.16, 1288.05],
    [-111.61, 1286.21],
    [-114.16, 1285.527],
    [-117.51, 1286.08],
    [-121.42, 1285.12],
    [-123.51, 1283.46],
  ];
  plate(pad, 0.154, pea);
  run(
    [
      [-99.8, 1282.1],
      [-106.64, 1289.63],
      [-130.98, 1289.74],
      [-134.7, 1284.12],
      [-122.19, 1272.1],
    ],
    rail,
  );
  run(
    [
      [-120.94, 1270.9],
      [-117.21, 1267.32],
      [-108.13, 1267.26],
      [-107.91, 1267.74],
    ],
    rail,
  );
  run(
    [
      [-106.86, 1270.01],
      [-104.73, 1273.65],
      [-103.34, 1275.49],
      [-105.01, 1277.01],
      [-99.8, 1282.1],
    ],
    rail,
  );
  border([-134.67, 1283.004], [-123.244, 1272.204], species.Box, 1.223, 1.233, 0.812, 0.139);
  border([-130.104, 1290.15], [-107.211, 1290.181], species.Spirea, 1.381, 1.564, 1.117, 0.137);
  border([-102.073, 1286.47], [-94.192, 1284.104], species.Hydrangea, 1.308, 1.531, 1.415, 0.141);
  border([-86.117, 1282.19], [-79.127, 1280.554], species.Yew, 1.167, 1.188, 1.548, 0.141);
  const sx = -115.93,
    sy = 1281.46;
  block(sx - 2.048, sy - 1.062, sx + 2.058, sy + 1.082);
  for (const u of [-1, 1]) {
    for (const t of [-1, 1])
      rod(v(sx + u * 2.023, sy + t * 1.055, 0.126), v(sx + u * 1.707, sy, 2.819), 0.083, ash, 8);
    pipe(sx + u * 1.71, sy, 2.814, 2.906, 0.138, paint.blue, 8);
    for (const t of [-1, 1])
      rod(v(sx + u * 0.889, sy, 2.789), v(sx + u * 0.601, sy + t * 0.378, 0.589), 0.014, zinc, 5);
  }
  rod(v(sx - 1.902, sy, 2.824), v(sx + 1.905, sy, 2.824), 0.092, ash, 8);
  pipe(sx, sy, 0.464, 0.531, 0.7, stone, 18);
  for (let i = 0; i < 20; i++) {
    const p = (j) =>
      v(sx + 0.699 * Math.cos(j * Math.PI * 0.1), sy + 0.699 * Math.sin(j * Math.PI * 0.1), 0.542);
    rod(p(i), p(i + 1), 0.059, paint.blue, 6);
  }
  // Gabled open play hut with yellow side handles, timber uprights
  // and blue caps, based on the 2013 park photograph.
  block(-113.44, 1273.67, -111.843, 1275.647);
  place(v(-112.624, 1273.817), X, () => {
    for (const u of [-0.715, 0.715]) {
      for (const t of [0.012, 1.751]) {
        pipe(u, t, 0.144, 1.281, 0.089, ash, 7);
        B(u - 0.043, t - 0.051, 1.225, u + 0.04, t + 0.067, 1.338, paint.blue);
      }
      for (let i = 1; i <= 11; i++) B(u - 0.034, 0.141 * i, 0.248, u + 0.04, 0.141 * i + 0.11, 1.041, oak);
      B(u - 0.047, 0.067, 1.012, u + 0.046, 1.759, 1.126, timber);
      pipe(u * 0.846, -0.096, 0.481, 0.947, 0.023, paint.yellow, 6);
      for (const z of [0.482, 0.947]) rod(v(u, -0.019, z), v(u * 0.846, -0.09, z), 0.023, paint.yellow, 6);
    }
    for (const u of [-1, 1]) {
      const p = v(0, -0.124, 1.965),
        q = v(0.832 * u, -0.124, 1.162);
      const r = v(0, 2.044, 0),
        a = v(0, 0, 0.082);
      const l = u < 0 ? q : p,
        b = u < 0 ? p : q;
      quad(l, b, b.add(r), l.add(r), flax);
      quad(l.add(r), b.add(r), b, l, timber);
      for (const t of [-0.097, 1.85]) rod(v(0, t, 1.982), v(u * 0.842, t, 1.184), 0.094, ash, 5);
      for (let j = 1; j < 9; j++) {
        const t = p.add(q.sub(p).scale(j / 9)).add(a.scale(0.081));
        rod(t, t.add(r), 0.011, oak, 4);
      }
    }
  });
  // Slides and timber platforms are separate mapped amenities.
  block(-106.905, 1281.748, -103.598, 1283.428);
  B(-104.892, 1281.793, 1.469, -103.634, 1283.291, 1.588, flax);
  for (const x of [-104.785, -103.712])
    for (const y of [1281.857, 1283.217]) pipe(x, y, 0.138, 2.247, 0.051, ash);
  for (let j = 0; j < 5; j++)
    B(-103.674, 1281.878, 0.379 + j * 0.243, -103.54, 1283.176, 0.444 + j * 0.243, timber);
  const a = [
    [-106.894, 0.401],
    [-106.2, 0.564],
    [-105.215, 1.379],
    [-104.801, 1.581],
  ];
  run(a, ([x, z], [u, t]) => {
    const q = [v(x, 1282.063, z), v(u, 1282.063, t), v(u, 1282.987, t), v(x, 1282.987, z)];
    quad(...q, zinc);
    quad(...q.reverse(), lead);
    for (const y of [1282.056, 1282.996]) rod(v(x, y, z + 0.073), v(u, y, t + 0.073), 0.085, paint.blue, 6);
  });
  // Rope structure and climbing wall beyond the curve of the path.
  block(-100.537, 1270.034, -95.328, 1274.171);
  pipe(-97.86, 1271.94, 0.116, 3.688, 0.096, lead, 8);
  const at = (i, k) =>
    v(
      -97.86 + 2.107 * k * Math.cos((i * Math.PI) / 3),
      1271.94 + 1.96 * k * Math.sin((i * Math.PI) / 3),
      3.58 - 3.316 * k,
    );
  for (let i = 0; i < 6; i++) {
    rod(at(i, 0), at(i, 1), 0.027, paint.red, 6);
    for (const k of [0.357, 0.541, 0.739, 0.936]) rod(at(i, k), at(i + 1, k), 0.021, paint.red, 5);
    pipe(at(i, 1).x, at(i, 1).y, 0.124, 0.351, 0.091, zinc, 6);
  }
  B(-100.493, 1270.299, 0.1, -100.167, 1272.974, 1.877, flax);
  for (const [y, z] of [
    [1270.51, 0.624],
    [1270.828, 1.44],
    [1271.136, 1.088],
    [1271.961, 1.568],
    [1271.841, 0.761],
    [1272.624, 1.286],
  ]) {
    rod(v(-100.638, y, z), v(-100.424, y, z), 0.094, paint.yellow, 6);
  }
}
function exercise(x, y, w, h, m) {
  const a = x - w / 2,
    b = x + w / 2;
  block(a - 0.056, y - 0.056, b + 0.056, y + 0.057);
  for (const u of [a, b]) {
    pipe(u, y, 0.122, h, 0.046, m, 6);
    pipe(u, y, h - 0.016, h + 0.079, 0.059, ash, 7);
  }
  rod(v(a, y, h - 0.098), v(b, y, h - 0.098), 0.029, zinc, 6);
}
// The fieldhouse, mature trees and shrubs west of the walking boundary
// remain visible between the trunks across the square.
function fieldhouse() {
  const x = -149.947,
    u = -143.209,
    y = 1275.816,
    t = 1280.368;
  block(x, y, u, t);
  B(x, y, 0.089, u, t, 3.379, russet);
  B(x - 0.13, y - 0.158, 3.286, u + 0.14, t + 0.148, 3.477, stone);
  hip(x - 0.181, y - 0.161, u + 0.163, t + 0.17, 3.434, 4.536, 1.63, shingles);
  for (const q of [x + 1.406, u - 1.378]) {
    B(q - 0.498, y - 0.078, 0.173, q + 0.502, y + 0.041, 2.358, moss);
    B(q - 0.371, y - 0.1, 1.82, q + 0.366, y - 0.071, 2.113, lead);
    B(q - 0.391, y - 0.153, 1.04, q - 0.321, y - 0.07, 1.168, brass);
    B(q - 0.632, y - 0.282, 2.346, q + 0.639, y + 0.026, 2.517, stone);
    for (const z of [0.419, 0.641, 0.863]) panel(q - 0.376, q + 0.381, y - 0.086, z, z + 0.134, ash);
  }
  B(x - 0.064, y - 1.772, 0.084, u + 0.179, y, 0.165, concrete);
  border([-150.756, 1281.091], [-146.332, 1285.534], species.Hydrangea, 0.904, 1.196, 1.101, 0.141);
}
function amenity() {
  for (const [x, y, t, b] of [
    [-152.56, 1264.77, 1, 0],
    [-152.66, 1266.94, 1, 0],
    [-152.69, 1247.98, 1, 0],
    [-152.63, 1249.93, 1, 0],
    [-152.7, 1229.3, 1, 0],
    [-152.34, 1231.72, 1, 0],
    [-119.46, 1224.88, 0, 1],
    [-128.27, 1214.7, 0, 1],
    [-96.34, 1214.7, 0, 1],
    [-128.43, 1268.55, 0, 1],
    [-120.84, 1262.25, 0, 1],
    [-119.79, 1287.28, 0, 1],
    [-98.09, 1262.96, 1, 0],
    [-104.74, 1266.54, 0, 0],
    [-110.55, 1267.67, 0, 1],
    [-113.29, 1267.64, 0, 1],
    [-123.21, 1277.42, 1, 0],
    [-103.72, 1251.85, 1, 1],
  ])
    bench(x, y, t, b);
  for (const [x, y] of [
    [-109.26, 1263.78],
    [-98.07, 1232.25],
    [-111.37, 1231.87],
  ])
    picnic(x, y, false);
  picnic(-98.08, 1247.592, true);
  for (const [x, y] of [
    [-80.79, 1256.29],
    [-124.75, 1265.86],
  ]) {
    pipe(x, y, 0.13, 1.076, 0.283, iron, 9);
    pipe(x, y, 0.979, 1.067, 0.304, moss, 9);
    pipe(x, y, 1.066, 1.073, 0.241, ink, 9);
    block(x - 0.273, y - 0.273, x + 0.273, y + 0.273);
  }
  for (const [x, y] of [
    [-108.02, 1237.12],
    [-93.25, 1241.82],
    [-101.34, 1238.49],
  ])
    exercise(x, y, 1.38, 2.118, moss);
  exercise(-108.04, 1238.057, 1.324, 1.282, moss);
  exercise(-101.32, 1239.556, 1.36, 1.071, moss);
  // Stone monument and nameplate at the path crossing.
  B(-105.222, 1252.344, 0.088, -104.067, 1253.367, 0.339, concrete);
  B(-105.037, 1252.519, 0.315, -104.251, 1253.18, 1.341, band);
  B(-105.068, 1252.48, 1.327, -104.204, 1253.237, 1.443, stone);
  B(-104.991, 1252.461, 0.623, -104.298, 1252.534, 1.128, bronzed);
  line('JEAN', -104.641, 1252.447, 0.903, 0.485, 0.126, cream);
  line('SIBELIUS', -104.641, 1252.446, 0.746, 0.614, 0.113, cream);
  block(-105.221, 1252.344, -104.063, 1253.366);
  // City bike docking rails; unoccupied, as at the other Campus stations.
  for (const [x, y, t] of [
    [-77.35, 1250.49, 1],
    [-145.11, 1215.34, 0],
  ]) {
    place(v(x, y), t ? Y : X, () => {
      B(-3.053, -0.311, 0.126, 3.063, 0.332, 0.208, ash);
      for (let i = 0; i < 9; i++) {
        const u = -2.832 + i * 0.692;
        B(u - 0.089, -0.161, 0.178, u + 0.098, 0.174, 0.812, lead);
        B(u - 0.121, -0.217, 0.748, u + 0.121, 0.179, 0.849, iron);
        B(u - 0.061, -0.233, 0.772, u + 0.059, -0.213, 0.807, moss);
      }
      B(2.937, -0.173, 0.211, 3.16, 0.148, 1.581, ink);
      B(2.821, -0.236, 1.331, 3.287, 0.041, 1.669, moss);
    });
    block(x - (t ? 0.307 : 3.07), y - (t ? 3.07 : 0.307), x + (t ? 0.308 : 3.07), y + (t ? 3.07 : 0.307));
  }
  B(-83.212, 1267.52, 0.065, -81.163, 1267.692, 1.215, moss);
  B(-83.271, 1267.481, 1.179, -81.119, 1267.74, 1.307, lead);
  line('JEAN SIBELIUS', -82.199, 1267.501, 0.799, 1.711, 0.214, cream);
  line('SQUARE', -82.199, 1267.5, 0.489, 0.958, 0.216, cream);
  block(-83.212, 1267.52, -81.163, 1267.692);
}
export function square(sheet) {
  for (const [x, b] of [
    [-155.25, -115.5],
    [-115.5, -76],
  ])
    for (const [y, t] of [
      [1212.166, 1251.2],
      [1251.2, 1290.174],
    ])
      sheet([[x, y], [b, y], [b, t], [x, t]], 0.145, turf);
  // West return, two bits of sidewalk and a central path hub. Preserve
  // the actual open turf west of the playground.
  path(sheet, [-153.219, 1212.434], [-76.739, 1212.074], 0.941, 0.153, concrete);
  path(sheet, [-155.021, 1212.509], [-154.20, 1282.366], 0.937, 0.154, concrete);
  path(sheet, [-153.017, 1290.589], [-78.255, 1289.775], 0.936, 0.153, concrete);
  for (const [i, r] of paths.entries())
    run(r, (a, b, j) =>
      path(sheet, a, b, i < 4 ? 1.07 : 0.826, 0.155 + i * 0.0018 + j * 0.00017, i === 5 || i === 6 ? pea : concrete),
    );
  pipe(-101.87, 1247.5, 0.116, 0.172, 1.99, concrete, 16);
  border([-142.603, 1223.143], [-129.343, 1229.622], species.Yew, 1.509, 1.69, 1.105, 0.141);
  border([-137.223, 1288.811], [-133.869, 1286.961], species.Hydrangea, 0.896, 1.172, 1.212, 0.141);
  border([-95.776, 1288.017], [-88.931, 1287.628], species.Box, 1.348, 1.476, 1.014, 0.141);
  playground();
  amenity();
  fieldhouse();
}
// Approximate crown dimensions, OSM surveyed trunks and species. The
// southernmost two sets are adjusted by less than the radius of their
// crown where the pedestrian edge abuts the trunk.
const crowns = [
  [-133.19, 1213.9, Plane, 1.03],
  [-124.16, 1220.39, Oak, 1.018],
  [-128.73, 1213.14, Sugar, 0.921],
  [-117.45, 1217.59, Spring, 0.735],
  [-111.57, 1216.14, Linden, 0.889],
  [-105.71, 1214.7, Fir, 0.848],
  [-106.45, 1222.03, Fir, 0.848],
  [-99.28, 1219.06, Fir, 0.848],
  [-93.41, 1221.83, Plane, 1.03],
  [-87.59, 1232.96, Sugar, 0.921],
  [-83.33, 1224.44, Linden, 0.889],
  [-78.06, 1233.26, Broad, 0.762],
  [-77.65, 1244.43, Linden, 0.889],
  [-86.73, 1248.93, Broad, 0.762],
  [-80.7, 1250.04, Norway, 1.039],
  [-79.42, 1264.18, Linden, 0.889],
  [-83.82, 1258.56, Linden, 0.889],
  [-95.92, 1251.84, Broad, 0.762],
  [-105.44, 1258.47, Norway, 1.039],
  [-110.74, 1260.95, Broad, 0.762],
  [-81.16, 1280.92, Sugar, 0.921],
  [-84.52, 1287.61, Linden, 0.976],
  [-108.99, 1285.5, Plane, 1.03],
  [-114.34, 1288.49, Linden, 0.889],
  [-124.8, 1277.26, Plane, 1.03],
  [-131.73, 1284.89, Linden, 0.889],
  [-150.29, 1284.28, Norway, 1.039],
  [-152.99, 1273.83, Norway, 1.039],
  [-153.2, 1257.75, Chestnut, 0.976],
  [-152.54, 1243.9, Elm, 1.073],
  [-153.05, 1234.63, Elm, 1.073],
  [-137.99, 1222.96, Elm, 1.073],
  [-152.01, 1219.93, Broad, 0.762],
  [-122.52, 1253.08, Broad, 0.762],
  [-114.32, 1242.67, Broad, 0.762],
  [-99.9, 1225.34, Fir, 0.848],
  [-127.03, 1235.67, Elm, 1.073],

  // Rear of the two Bernards, visible 2025 canopy centroids.
  [-17.11, 1252.681, Elm, 0.853],
  [-8.518, 1259.25, Plane, 0.838],
  [-23.468, 1232.196, Broad, 0.951],
  [-32.761, 1238.09, Norway, 0.912],
  [-55.834, 1259.973, Elm, 0.836],
  [-61.633, 1258.624, Plane, 0.795],
  [-62.357, 1236.832, Broad, 0.958],
];
export function squareTrees(grove, nearby) {
  for (const [x, y, k, f] of crowns) {
    if (nearby.some(({ origin: p }) => Math.hypot(p.x - x, p.y - y) < 2.511)) continue;
    const tree = new Tree(k, v(x, y, 0.139), y % 6.28, f * 0.911, f, 36, true);
    nearby.push(tree);
    grove.placements.push(tree);
  }
}
// Four raised seams on the 113 Bernard approach match the narrow
// concrete drive in the 2025 orthophoto. Both outbuildings are behind
// the Walmer houses. Their street address and height are unknown.
function garage(x, y, u, t, h, m) {
  B(x, y, 0.117, u, t, h, m);
  B(x - 0.087, y - 0.083, h - 0.089, u + 0.088, t + 0.113, h + 0.065, iron);
  hip(x - 0.15, y - 0.126, u + 0.171, t + 0.18, h + 0.026, h + 0.968, 1.411, shingles);
  const center = (x + u) / 2;
  for (const [l, r] of [
    [x + 0.36, center - 0.126],
    [center + 0.124, u - 0.358],
  ]) {
    B(l, t - 0.038, 0.148, r, t + 0.126, h - 0.33, cream);
    B(l + 0.04, t + 0.124, 0.201, r - 0.04, t + 0.144, h - 0.379, ash);
    for (let i = 0; i < 8; i++)
      B(l + 0.071, t + 0.149, 0.217 + 0.246 * i, r - 0.063, t + 0.18, 0.419 + 0.246 * i, band);
    for (const p of [l + 0.261, l + 1.123]) {
      B(p, t + 0.178, 1.758, p + 0.771, t + 0.214, 2.063, iron);
      B(p + 0.054, t + 0.208, 1.805, p + 0.718, t + 0.231, 2.019, matte);
    }
    B(l + 0.837, t + 0.169, 0.817, l + 1.131, t + 0.241, 0.853, lead);
  }
  B(x - 0.121, y - 0.128, 0.113, u + 0.114, y + 0.064, 0.361, stone);
  B(x - 0.004, y + 0.065, 0.089, x + 0.177, t + 0.101, h, lead);
  for (const a of [y + 0.692, t - 1.552]) {
    B(x - 0.112, a, 0.974, x + 0.009, a + 0.903, 2.172, cream);
    B(x - 0.136, a + 0.081, 1.066, x - 0.097, a + 0.82, 2.102, iron);
    B(x - 0.154, a + 0.113, 1.531, x - 0.107, a + 0.828, 1.582, stone);
  }
  block(x, y, u, t + 0.169);
}
function runFence(x, y, u, t) {
  B(x, y, 0.142, u, t, 1.756, timber);
  block(x, y, u, t);
  for (let z = 0.192; z < 1.754; z += 0.156)
    B(x - 0.009, y - 0.018, z, u + 0.013, t + 0.014, z + 0.117, flax);
  B(x - 0.036, y - 0.048, 1.744, u + 0.037, t + 0.049, 1.801, oak);
  if (t - y > u - x)
    for (let q = y; q < t; q += 1.797) B(x - 0.043, q, 0.13, u + 0.046, q + 0.106, 1.851, timber);
  else for (let q = x; q < u; q += 1.798) B(q, y - 0.043, 0.13, q + 0.106, t + 0.048, 1.851, timber);
}
export function bernardEast() {
  // Orthophoto 2025, centre -14,1254. The apparent empty strip
  // between the two face streets is a driveway and two fenced courts.
  garage(-14.652, 1249.924, -7.164, 1256.239, 2.592, band);
  garage(-22.008, 1235.273, -16.862, 1241.447, 2.641, russet);
  slabWalk(-14.913, 1256.156, -7.006, 1260.687, 'y', 0.159, 1.259);
  B(-22.234, 1241.438, 0.095, -16.939, 1260.712, 0.155, gravel);
  slabWalk(-21.894, 1241.477, -21.123, 1257.832, 'y', 0.159, 1.479);
  slabWalk(-18.971, 1241.477, -18.106, 1257.856, 'y', 0.159, 1.484);
  B(-23.476, 1241.439, 0.103, -22.248, 1260.679, 0.152, soil);
  border([-22.897, 1244.013], [-22.899, 1256.119], species.Box, 1.046, 1.185, 1.252, 0.156);
  runFence(-16.176, 1242.696, -16.097, 1255.779);
  runFence(-16.102, 1242.697, -5.991, 1242.769);
  runFence(-14.727, 1249.438, -3.172, 1249.542);
  runFence(-23.264, 1234.847, -6.012, 1234.939);
  B(-15.997, 1242.77, 0.109, -6.211, 1249.41, 0.147, turf);
  border([-15.31, 1243.441], [-15.29, 1248.622], species.Spirea, 0.839, 1.124, 1.176, 0.154);
  border([-22.762, 1258.841], [-22.666, 1260.38], species.Hosta, 0.665, 0.733, 0.602, 0.153);
  border([-16.178, 1257.968], [-16.113, 1260.339], species.Yew, 0.838, 0.944, 1.043, 0.152);
  B(-30.229, 1253.651, 0.129, -26.844, 1255.122, 0.214, soil);
  border([-30.081, 1254.742], [-27.128, 1254.708], species.Hydrangea, 0.932, 0.969, 0.794, 0.219);
  for (const x of [-28.939, -27.147]) shrub(x, 1253.993, species.Sedge, 0.511, 0.652, 0.216);
  B(-30.327, 1255.173, 0.137, -30.188, 1259.537, 0.314, band);
  B(-30.322, 1255.171, 0.293, -30.176, 1259.553, 0.382, stone);
}
