import { schoolSouth } from './school-south.js';
import {westWing as oise, blindCorner, serviceEnd, siteSign} from './school-west.js';
import { elevation, gates } from './observatory-wall.js';
import { roof as observatoryRoof } from './observatory-roof.js';
import { drum } from './observatory-drum.js';
import {
  M,
  B,
  X,
  Y,
  Z,
  v,
  rod,
  quad,
  tri,
  panel,
  place,
  group,
  room,
  screen,
  door,
  inscription,
  rail,
  row,
  roofUnit,
  lights,
  opening,
  rect,
  perimeter,
  crown,
  plate,
  span,
  pavement,
  hip,
  zinc,
  iron,
  stone,
  ash,
  cream,
  lead,
  red,
  slate,
  white,
  brick,
  black,
  pewter,
  pale,
  navy,
  oak,
  lit,
  glazing,
  claret,
  green,
  lightGold,
  porcelain,
  maple,
  bronze,
  brown,
  brass,
  pair,
  boxGarden,
  emitter,
} from './fittings.js';
import { arch, shaft } from '../circle-north-stone.js';
const buff = new M(0xc2b496, 0.0212),
  warm = new M(0xb09a75, 0.0216),
  terra = new M(0x824533, 0.0215),
  clay = new M(0x944f3b, 0.0215),
  copper = new M(0x578372, 0.35),
  quarry = new M(0x817664, 0.0216);
function multi(a, b, z, h, n) {
  lights(a, b, z, h, n, bronze, 0.053, 2.146);
  B(a, 0.253, z + 0.055, b, 0.517, z + 0.148, ash);
  for (let j = 0; j < n; j++) {
    const x = a + ((j + 0.071) * (b - a)) / n,
      u = a + ((j + 0.946) * (b - a)) / n;
    const t = h - 0.245 - 0.186 * ((j + Math.round(a * 4 + z)) % 7);
    panel(x, u, 0.344, t, h - 0.046, pewter);
    B(x, 0.322, t - 0.042, u, 0.359, t + 0.023, cream);
    B(x, 0.991, z + 0.412, u, 1.661, z + 0.486, maple);
    B(x + 0.106, 1.45, z, x + 0.163, 1.637, z + 0.421, iron);
    if (j % 2 === 0) {
      B(x + 0.273, 1.343, z + 0.479, x + 0.618, 1.536, z + 0.541, green);
      B(x + 0.301, 1.326, z + 0.546, x + 0.598, 1.502, z + 0.593, pale);
    }
  }
  for (let k = 0; k <= n; k++) {
    const x = a + ((b - a) * k) / n;
    B(x - 0.067, -0.097, z - 0.117, x + 0.066, 0.214, h + 0.093, buff);
    B(x - 0.034, -0.127, h - 0.641, x + 0.04, 0.066, h - 0.395, cream);
  }
  for (const u of [z - 0.144, h - 0.731, h]) B(a - 0.157, -0.152, u, b + 0.147, 0.223, u + 0.139, buff);
  for (let k = 0; k < n; k++) {
    const x = a + ((b - a) * (k + 0.5)) / n;
    B(x - 0.026, 0.028, z, x + 0.027, 0.218, h, bronze);
  }
}
function classrooms(w, n, wing = false, base = 17.56) {
  for (let j = 0; j < n; j++) {
    const l = (w * j) / n,
      r = (w * (j + 1)) / n,
      u = (l + r) * 0.5,
      half = Math.min((r - l) * 0.405, 2.512);
    for (let i = 0; i < 4; i++) {
      const z = [0.12, 2.567, 6.766, 10.988][i],
        h = [2.567, 6.766, 10.988, base][i],
        lo = z + (i ? 0.648 : 0.392),
        hi = z + (i ? 3.399 : 1.864),
        m = i ? terra : stone;
      B(l, 0, z, u - half, 0.493, h, m);
      B(u + half, 0, z, r, 0.493, h, m);
      B(u - half, 0, z, u + half, 0.478, lo, m);
      B(u - half, 0.011, hi, u + half, 0.481, h, m);
      multi(u - half, u + half, lo, hi, Math.max(2, Math.round(half * 1.69)));
      if (i > 0)
        for (const side of pair) {
          const x = u + side * (half + 0.17);
          for (let k = 0; k < 4; k++)
            B(x - 0.13, -0.094, lo + k * 0.665, x + 0.132, 0.049, lo + 0.136 + k * 0.665, k % 2 ? clay : cream);
        }
    }
    for (const x of [l, r - 0.283]) {
      B(x, -0.268, 0.113, x + 0.287, 0.382, base + 0.091, terra);
      for (let i = 0; i < 4; i++)
        B(x - 0.049, -0.319, base - 1.91 + i * 0.394, x + 0.323, 0.044, base - 1.689 + i * 0.394, buff);
      B(x - 0.079, -0.351, base - 0.092, x + 0.352, 0.22, base + 0.173, cream);
    }
    if (wing) {
      const x = u + 0.096;
      for (let k = 0; k < 5; k++)
        B(x - 0.39 + k * 0.17, -0.11, base - 1.032, x - 0.315 + k * 0.17, 0.151, base - 0.388, stone);
    }
  }
  for (const z of [2.412, 6.681, 10.862, base - 1.921, base - 0.185])
    B(-0.073, -0.169, z, w + 0.061, 0.317, z + 0.167, buff);
}
function colonnade() {
  // Twin octagonal projections flank the higher gabled bay.
  const w = 15.102;
  for (const s of pair) {
    const x = w * 0.5 + 5.116 * s;
    const corners = [
      [x - 2.418, 0.023],
      [x - 2.408, -0.711],
      [x - 1.092, -2.104],
      [x + 1.055, -2.104],
      [x + 2.422, -0.68],
      [x + 2.422, 0.025],
    ];
    for (let i = 0; i < 5; i++)
      span(corners[i], corners[i + 1], (a) => {
        if (i === 0 || i === 4) B(0, 0.018, 0.158, a, 0.51, 5.249, warm);
        else {
          row(0, a, 0, 0.158, 5.249, 1, a - 0.595, 1.259, 4.231, warm, buff, false, 2);
          for (let j = 0; j < 10; j++) {
            const z = 0.247 + j * 0.467;
            for (const u of [0, a - 0.272])
              B(u, -0.066, z, u + 0.271, 0.115, z + 0.452, (j + i) % 3 ? buff : warm);
          }
          for (const z of [0.984, 1.148, 4.441]) B(-0.054, -0.178, z, a + 0.051, 0.273, z + 0.119, cream);
          for (const k of [-1, 0, 1])
            B(a * 0.5 + k * 0.231 - 0.021, 0.059, 1.247, a * 0.5 + k * 0.231 + 0.021, 0.211, 4.217, bronze);
          for (let j = 1; j < 6; j++)
            B(0.294, 0.056, 1.252 + j * 0.494, a - 0.298, 0.182, 1.286 + j * 0.494, bronze);
        }
        for (let k = 0; k < 3; k++) {
          const z = 5.249 + k * 3.842;
          if (a < 1.112) B(0, 0.01, z, a, 0.48, z + 3.842, terra);
          else row(0, a, 0, z, z + 3.842, 1, 1.034, z + 0.604, z + 3.017, warm, buff, false, 2);
          B(0, -0.105, z + 0.137, a, 0.281, z + 0.386, cream);
        }
        B(0, 0, 16.749, a, 0.527, 18.821, terra);
        B(0, -0.111, 18.804, a, 0.382, 18.999, buff);
        B(0.006, -0.071, 18.876, a * 0.45, 0.318, 19.662, terra);
        B(-0.054, -0.151, 19.618, a * 0.45 + 0.047, 0.391, 19.754, stone);
      });
    plate([...corners, [x + 2.392, 1.22], [x - 2.392, 1.22]], 18.915, lead);
  }
  B(4.818, -0.35, 0.155, 5.416, 0.343, 5.941, warm);
  B(9.678, -0.35, 0.155, 10.267, 0.343, 5.941, warm);
  B(5.414, -0.421, 4.602, 9.683, 0.412, 5.99, terra);
  B(4.834, -0.428, 5.846, 5.64, 0.483, 16.764, terra);
  B(9.468, -0.428, 5.846, 10.258, 0.483, 16.764, terra);
  B(4.834, -0.429, 16.746, 10.258, 1.119, 19.594, terra);
  tri(v(4.834, -0.429, 19.574), v(10.258, -0.429, 19.574), v(7.551, -0.429, 21.569), terra);
  for (let k = 0; k < 3; k++) {
    const z = 5.971 + k * 3.55;
    place(v(0, -0.429), X, () => multi(5.638, 9.469, z, z + 2.573, 3));
    B(5.633, -0.409, z + 2.571, 9.472, 0.483, z + 3.552, terra);
    B(5.716, 0.47, z + 0.26, 9.398, 0.912, z + 0.327, maple);
    B(5.693, 0.517, z + 2.357, 9.434, 0.571, z + 2.413, lit);
    for (let j = 0; j < 9; j++) {
      const x = 5.801 + j * 0.388;
      B(x, 0.577, z + 0.327, x + 0.167, 0.692, z + 0.548 + 0.107 * (j % 3), [green, navy, claret][(j + k) % 3]);
      B(x, -0.542, z + 2.817, x + 0.268, -0.391, z + 3.136, warm);
    }
  }
  B(5.362, -0.545, 0.124, 9.775, 4.681, 0.941, stone);
  B(5.326, -0.447, 4.62, 9.756, 4.681, 4.986, warm);
  B(5.271, 4.46, 0.844, 9.85, 4.71, 4.708, oak);
  for (const x of [5.38, 9.712]) {
    B(x - 0.079, -0.478, 0.924, x + 0.079, 4.648, 4.853, buff);
    for (let j = 0; j < 8; j++)
      B(x - 0.107, -0.683, 0.931 + j * 0.339, x + 0.103, 0.12, 1.251 + j * 0.339, j % 2 ? cream : warm);
    B(x - 0.271, -0.742, 3.397, x + 0.298, 0.17, 3.619, cream);
    B(x - 0.138, -0.924, 1.681, x + 0.138, -0.574, 2.77, bronze);
    B(x - 0.103, -0.974, 1.764, x + 0.103, -0.916, 2.653, lit);
    for (let i = 0; i < 4; i++)
      B(x - 0.119, -0.986, 1.807 + i * 0.25, x + 0.118, -0.931, 1.836 + i * 0.25, bronze);
  }
  panel(5.416, 9.68, -0.471, 3.547, 4.637, glazing());
  for (let j = -6; j <= 6; j++) {
    const x = 7.55 + j * 0.317;
    const z = 3.583 + 0.941 * Math.sqrt(1 - (j / 7) ** 2);
    B(x - 0.027, -0.584, 3.553, x + 0.027, -0.461, z, bronze);
    rod(v(x, -0.55, z), v(7.55, -0.55, 3.565), 0.012, brass, 5);
  }
  for (const x of [6.173, 7.553, 8.934]) {
    B(x - 0.426, 0.381, 4.527, x + 0.425, 2.29, 4.634, lit);
    B(x - 0.593, 4.369, 0.926, x + 0.596, 4.493, 3.381, lead);
    B(x - 0.53, 4.289, 1.962, x + 0.532, 4.357, 3.211, porcelain);
  }
  for (const x of [4.834, 10.258]) rod(v(x, -0.144, 19.54), v(w / 2, -0.144, 21.629), 0.149, buff, 5);
  opening(w / 2, -0.863, 17.622, 19.843, 1.371, 20.0, warm, buff, true, 1);
  B(0.127, -3.269, 4.926, w - 0.157, -0.165, 5.686, warm);
  B(-0.096, -3.555, 5.596, w + 0.107, 0.149, 5.85, cream);
  B(0.033, -3.377, 5.866, w - 0.081, 0.091, 6.073, lead);
  for (let j = 0; j < 35; j++) B(0.339 + j * 0.418, -3.362, 5.377, 0.47 + j * 0.418, -3.215, 5.61, buff);
  for (const t of pair) {
    const x = w / 2 + t * 3.626;
    shaft(x, -2.771, 1.014, 5.019, 0.302, buff);
    B(x - 0.536, -3.282, 0.151, x + 0.536, -2.188, 1.048, stone);
    B(x - 0.569, -3.335, 1.011, x + 0.567, -2.203, 1.167, cream);
  }
  for (let i = 0; i < 5; i++) B(4.476, -4.939 + i * 0.371, 0.139, 10.611, -0.177, 0.336 + 0.153 * i, stone);
  rod(v(7.548, -5.026, 1.201), v(7.548, -3, 1.936), 0.041, iron, 7);
  for (let i = 0; i < 3; i++)
    rod(
      v(7.548, -4.711 + i * 0.806, 0.397 + i * 0.29),
      v(7.548, -4.711 + i * 0.806, 1.323 + i * 0.29),
      0.037,
      iron,
      7,
    );
  for (const x of [6.138, 7.556, 8.974]) {
    door(x, -0.507, 0.938, 1.352, 2.671, claret);
    B(x - 0.641, -0.609, 0.949, x + 0.641, -0.456, 1.414, claret);
    B(x - 0.651, -0.621, 2.996, x + 0.653, -0.48, 3.076, bronze);
    for (const t of pair) {
      const u = x + t * 0.343;
      B(u - 0.249, -0.626, 1.047, u + 0.249, -0.591, 1.358, oak);
      B(u - 0.195, -0.652, 1.081, u + 0.195, -0.614, 1.319, claret);
      B(u - 0.015, -0.583, 1.41, u + 0.015, -0.509, 3.483, bronze);
      for (const z of [1.477, 2.921]) B(x + t * 0.601, -0.636, z, x + t * 0.684, -0.589, z + 0.102, brass);
    }
  }
  arch(w / 2, -0.456, 3.557, 2.29, 0.996, 0.287, 0.481, cream, 23);
  inscription('UNIVERSITY OF TORONTO SCHOOLS', 3.281, -3.319, 5.083, 8.516, 0.213, bronze);
  for (const t of pair) emitter(v(w / 2 + t * 2.311, -2.13, 4.691), 6.3, 43, 0xffdc9e, 2);
  // Copper lantern above the stone pediment.
  rod(v(w / 2, 3.6, 18.88), v(w / 2, 3.6, 21.13), 1.24, copper, 8, 0.938);
  rod(v(w / 2, 3.6, 21.13), v(w / 2, 3.6, 23.17), 0.857, lead, 8);
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const x = w / 2 + 0.828 * Math.cos(a),
      y = 3.6 + 0.828 * Math.sin(a);
    rod(v(x, y, 21.077), v(x, y, 23.23), 0.098, copper, 6);
  }
  rod(v(w / 2, 3.6, 23.174), v(w / 2, 3.6, 24.813), 1.116, copper, 8, 0.054);
}
export function school() {
  group('多大附属学校 · University of Toronto Schools / 371 Bloor');
  const plan = [
    [166.14, 594.93],
    [167.14, 592.39],
    [167.11, 544.31],
    [187.33, 543.71],
    [187.4, 586.3],
    [225.45, 586.24],
    [225.45, 583.58],
    [230.07, 583.58],
    [230.05, 569.36],
    [255.54, 569.32],
    [255.57, 586.03],
    [275.11, 586],
    [275.07, 564.6],
    [294.69, 564.41],
    [294.86, 612.42],
    [271.24, 612.47],
    [271.23, 607.11],
    [250.82, 607.16],
    [235.72, 607.07],
    [216.46, 607.09],
    [216.46, 612.56],
    [191.62, 612.6],
    [191.53, 607.37],
    [167.33, 607.41],
    [166.14, 604.87],
  ];
  perimeter(plan, (w, i) => {
    if (i === 17) return colonnade();
    if(i===1)return oise(w);
    if(i>=9&&i<=12)return; // party faces against the extension
    if(i===2)return serviceEnd(w);
    if(i===24)return blindCorner(w);
    const west = i === 0 || i === 1 || i === 2 || i === 3 || i === 22 || i === 23 || i === 24;
    const h = west ? 12.33 : 17.58;
    if (w < 3) B(0, 0.02, 0.09, w, 0.487, h, clay);
    else if ([14, 16, 18, 20].includes(i)) classrooms(w, i === 16 || i === 18 ? 3 : 4, i === 14 || i === 20, h);
    else {
      const levels = west ? 3 : 4,
        n = Math.max(1, Math.round(w / 2.591));
      for (let j = 0; j < levels; j++) {
        const z = 0.15 + ((h - 0.15) * j) / levels,
          t = 0.15 + ((h - 0.15) * (j + 1)) / levels;
        row(0, w, 0, z, t, n, Math.min(1.633, w / n - 0.421), z + 0.673, t - 0.772, terra, buff, false, 2);
        B(0, -0.116, z + 0.373, w, 0.186, z + 0.542, buff);
      }

      if (i === 13)
        for (let x = 1.14; x < w; x += 6.437) {
          B(x, -0.49, 0.113, x + 0.636, 0.036, h + 0.171, terra);
          B(x - 0.118, -0.539, h + 0.116, x + 0.689, 0.089, h + 0.303, buff);
        }
    }
    B(0, -0.205, h - 0.122, w, 0.307, h + 0.096, cream);
  });
  const core = plan.slice(4, 23).concat([[191.52, 586.32]]);
  crown(core, 17.58, stone);
  B(191.137, 586.26, 12.18, 191.59, 607.481, 17.59, terra);
  B(187.232, 586.275, 12.224, 191.393, 586.69, 17.597, terra);
  B(166.119, 592.52, 12.23, 191.64, 607.4, 12.422, ash);
  siteSign();
  schoolSouth();
  const westWing = rect(167.13, 544.21, 187.343, 592.582);
  perimeter(westWing, (w, i) => {
    if(i===0||i===3)return;
    row(0, w, 0, 12.231, 16.04, Math.ceil(w / 3.97), 1.638, 13.054, 15.192, terra, buff, false, 2);
    B(0, -0.131, 15.564, w, 0.381, 15.766, buff);
  });
  B(167.08, 544.15, 16.034, 187.41, 592.636, 16.166, stone);
  for (const x of [168.91, 178.442]) roofUnit(x, 573.871, 16.163, 5.31, 2.49, 1.141);
  // Higher entry roof closes the octagonal wings back to the main ridge.
  B(240.522, 598.729, 17.534, 246.039, 607.081, 19.574, terra);
  hip(240.453, 598.601, 246.155, 607.173, 19.563, 21.351, 1.263, slate);
  for (const x of [198.19, 226.14, 277.211]) roofUnit(x, 595.52, 17.581, 4.146, 3.271, 1.583);
  for (const [a, b] of [
    [167.46, 189.98],
    [192.45, 238.91],
    [247.49, 270.23],
    [272.03, 293.41],
  ]) {
    rail(a, b, 615.483, 0.161, 1.229);
    for (let x = a; x < b; x += 3.22) B(x, 615.309, 0.16, x + 0.263, 615.666, 1.473, brick);
  }
  pavement(238.88, 609.21, 247.548, 617.264, 0.183);
}
export function observatory() {
  group('蒙克学院旧气象局 · Munk School / 315 Bloor');
  const plan = [
    [543.05, 585.12],
    [570.41, 584.85],
    [570.19, 603.33],
    [543.19, 603.59],
  ];
  perimeter(plan, (w, i) => {
    if(i % 2) elevation(w,i);
    else place(v(w/2,0),X,()=>elevation(w,i));
  });
  crown(plan, 11.75, quarry);
  observatoryRoof();
  drum();
  group('蒙克学院街缘、门栏与工地围挡 · Munk School railings and site hoarding');
  gates();
  pavement(554.41, 603.39, 558.98, 616.53, 0.184);
  // Devonshire, west side of the lane, #170 at 825 s. Keep the exit
  // around the circular tower open and the hoarding south of its base.
  place(v(572.95, 553.62), Y, () => {
    const orange = new M(0xd36921, 0.278);
    for (let i = 0; i < 11; i++) {
      const x = i * 2.731;
      B(x, 0, 0.119, x + 2.722, 0.707, 0.873, ash);
      B(x + 0.026, 0.188, 0.859, x + 2.701, 0.366, 2.641, i < 8 ? white : navy);
      B(x, 0.099, 0.732, x + 0.079, 0.432, 2.762, iron);
      if (i < 8)
        for (let j = 0; j < 3; j++) panel(x + 0.466, x + 2.191, 0.151, 1.441 + 0.188 * j, 1.479 + 0.188 * j, navy);
      if (i % 2 === 0) {
        rod(v(x + 0.115, -0.366, 0.196), v(x + 0.115, -0.366, 1.141), 0.202, orange, 9, 0.129);
        for (const z of [0.431, 0.79])
          rod(v(x + 0.115, -0.366, z), v(x + 0.115, -0.366, z + 0.155), 0.194, lead, 9);
      }
    }
    // #170 820–832 s shows the contractor, university board, a drum
    // beside the mesh gate and low orange barriers on the north end.
    B(0.159, 0.094, 0.934, 8.234, 0.188, 2.603, new M(0x226497, 0.29));
    inscription('POMERLEAU', 0.896, 0.069, 1.554, 6.572, 0.393, white);
    for (let i = 0; i < 3; i++) B(0.442, 0.058, 1.176 + 0.107 * i, 7.944, 0.103, 1.194 + 0.107 * i, white);
    B(8.269, 0.106, 0.93, 15.776, 0.182, 2.607, navy);
    inscription('ACADEMIC WOOD TOWER', 8.803, 0.066, 1.813, 6.404, 0.318, white);
    for (let i = 0; i < 3; i++)
      panel(8.864, 14.811 - i * 0.619, 0.064, 1.247 + i * 0.097, 1.292 + i * 0.097, white);
    B(16.471, 0.078, 1.817, 21.613, 0.139, 2.337, navy);
    inscription('UNIVERSITY OF TORONTO', 16.663, 0.063, 1.966, 4.742, 0.188, white);
    B(22.159, 0.085, 1.083, 29.669, 0.159, 2.388, white);
    for (let k = 0; k < 5; k++) {
      const x = 22.442 + k * 1.392;
      B(x, 0.051, 1.378, x + 1.112, 0.108, 2.043, k % 2 ? porcelain : ash);
      panel(x + 0.079, x + 0.937, 0.034, 1.522, 1.597, lead);
      panel(x + 0.114, x + 0.831, 0.034, 1.694, 1.82, navy);
    }
    B(30.015, 0.129, 0.169, 30.137, 0.285, 2.798, iron);
    for (let j = 0; j < 10; j++) {
      const x = 30.132 + j * 0.214;
      rod(v(x, 0.199, 0.26), v(x, 0.199, 2.519), 0.018, zinc, 5);
    }
    for (let j = 0; j < 8; j++)
      rod(v(30.122, 0.201, 0.231 + j * 0.327), v(32.103, 0.201, 0.231 + j * 0.327), 0.017, zinc, 5);
    B(32.016, 0.059, 0.181, 32.121, 0.262, 2.735, iron);
    rod(v(31.163, -0.287, 0.169), v(31.163, -0.287, 1.173), 0.389, lightGold, 14);
    for (const z of [0.272, 0.742, 1.124])
      rod(v(31.163, -0.287, z), v(31.163, -0.287, z + 0.051), 0.401, black, 14);
    for (let i = 0; i < 2; i++) {
      const x = 32.242 + 1.93 * i;
      B(x, 0.076, 0.158, x + 1.876, 0.651, 0.364, orange);
      B(x + 0.021, 0.173, 0.364, x + 1.834, 0.573, 0.996, orange);
      for (const t of [0.427, 1.163]) B(x + t, 0.149, 0.638, x + t + 0.286, 0.243, 0.782, white);
    }
  });
  group('学术木塔红色塔吊 · Academic Wood Tower red crane');
  place(v(572.95, 553.62), Y, () => {
    // Red tower beside the May 2026 timber frame. The upper lattice
    // must clear the roof steel. The slewing angle is an estimate.
    const mastSections = 42, cab = 0.146 + mastSections * 1.962,
      steel = new M(0xad343d, 0.37);
    for (let j = 0; j < mastSections; j++) {
      const z = 0.146 + j * 1.962;
      for (let k = 0; k < 4; k++) {
        const p = (k, z) => v(20.92 + 0.556 * (k < 2 ? 1 : -1), 0.886 + 0.506 * (k % 3 === 0 ? -1 : 1), z);
        const l = p(k, z),
          u = p(k, z + 1.962),
          b = p((k + 1) % 4, z);
        rod(l, u, 0.054, steel, 6);
        rod(l, b, 0.039, steel, 5);
        rod(b, u, 0.037, steel, 5);
      }
      if ([9, 17, 25, 32].includes(j)) {
        B(20.207, 0.257, z, 21.668, 1.539, z + 0.143, lead);
        for (const k of [-1, 1]) {
          rod(v(20.92 + k * 0.512, 1.331, z + 0.166), v(20.92 + k * 2.327, 2.486, z + 0.164), 0.086, steel, 7);
        }
      }
    }
    B(19.932, 0.307, cab, 21.841, 1.673, cab + 1.261, steel);
    B(21.732, 0.168, cab + 0.194, 22.904, 1.641, cab + 2.011, white);
    B(21.831, 0.121, cab + 0.791, 22.811, 0.394, cab + 1.936, slate);
    for (let j = -10; j < 14; j++) {
      const a = -1.282 + j * 2.165,
        b = a + 2.165;
      for (const y of [0.312, 1.489]) {
        rod(v(a, y, cab + 1.412), v(b, y, cab + 1.412), 0.065, steel, 6);
        rod(v(a, y, cab + 1.423), v(a + 1.083, 0.907, cab + 2.712), 0.043, steel, 5);
        rod(v(b, y, cab + 1.423), v(a + 1.083, 0.907, cab + 2.712), 0.043, steel, 5);
      }
      rod(v(a, 0.907, cab + 2.712), v(b, 0.907, cab + 2.712), 0.056, steel, 6);
      rod(v(a, 0.312, cab + 1.413), v(a, 1.489, cab + 1.413), 0.034, steel, 5);
    }
    B(26.531, 0.029, cab + 0.147, 28.822, 1.746, cab + 1.472, ash);
    for (let j = 0; j < 5; j++) {
      const x = 26.48 + j * 0.482;
      B(x, 0.04, cab - 0.473, x + 0.456, 1.741, cab + 1.512, ash);
      B(x + 0.127, 0.197, cab + 1.511, x + 0.329, 1.644, cab + 1.615, iron);
    }
    for (const x of [19.961, 21.654])
      for (const y of [0.311, 1.483]) rod(v(x, y, cab + 1.96), v(20.91, 0.906, cab + 7.452), 0.082, steel, 6);
    for (const x of [-17.33, -4.754, 28.586])
      rod(v(x, 0.905, cab + 2.721), v(20.91, 0.906, cab + 7.452), 0.048, lead, 6);
    B(-9.076, 0.228, cab + 1.113, -8.187, 1.673, cab + 1.487, steel);
    for (const x of [-8.829, -8.416]) rod(v(x, 0.907, cab + 1.137), v(x, 0.907, 59.66), 0.026, lead, 6);
    B(-8.948, 0.709, 59.22, -8.313, 1.131, 59.714, lightGold);
    rod(v(-8.627, 0.914, 59.373), v(-8.627, 0.914, 58.886), 0.073, iron, 7);
  });
}
