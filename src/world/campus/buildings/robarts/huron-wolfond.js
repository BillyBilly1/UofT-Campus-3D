// 36 Harbord. The west part of the survey is a carport below a terrace.
// Its two openings are screened with metal fans, not ground-floor windows.
// The library-facing end steps out over the punctured round reading room.
import { V } from '../../../../engine/geometry/math.js';
import { M, group, block } from '../../../../engine/geometry/context.js';
import { B, face, quad } from '../../core/geometry.js';
import { place } from '../design.js';
import { panel } from '../circle-west-masonry.js';
import {
  zinc,
  sill,
  ivory,
  slate,
  concrete,
  cut,
  entry,
  wall,
  sign,
  guard,
  east,
  west,
  south,
  north,
  edge,
  coping,
  downlight,
  bed,
  intake,
} from './huron-detail.js';

const buff = new M(0xd6b58e, 0.0216),
  plaster = new M(0xdec09f, 0.0214);
const copper = new M(0x533933, 0.31),
  rim = new M(0x352d2c, 0.255);
const trim = new M(0x949ea2, 0.42),
  blue = new M(0x9eb6c2, 0.339);
const cobalt = new M(0x34435b, 0.371);
const clerestory = { trim, split: 5.18, bar: 0.078, sill: false };

function carport() {
  // Cars enter from the west lane. Roof columns and radiating screen
  // wires sit behind the street planter, keeping the drive itself clear.
  B(272.08, 215.77, 0.106, 277.9, 230.43, 0.18, concrete);
  B(272.13, 215.75, 3.44, 278.11, 230.43, 3.79, plaster);
  B(272.13, 215.75, 3.76, 278.11, 230.43, 3.91, ivory);
  for (const y of [216.11, 223.19, 230.11]) B(272.15, y - 0.16, 0.14, 272.53, y + 0.16, 3.48, buff);
  west(272.31, () => guard(-230.39, -216.11, 0, 3.94, 1.05, trim, 0.115));
  north(230.37, () => guard(-277.92, -272.31, 0, 3.94, 1.05, trim, 0.115));
  west(277.91, () => {
    const holes = [
      cut(-218.39, 2.81, 1.16, 2.81, { count: 3, trim, split: 2.28 }),
      entry(-222.77, 1.13, 0.18, 2.69, { trim }),
      cut(-226.07, 2.55, 1.16, 2.81, { count: 3, trim, split: 2.28 }),
      cut(-221.21, 9.04, 4.07, 7.28, { count: 8, trim, split: 6.53 }),
      entry(-228.09, 1.69, 3.91, 6.86, { trim, count: 2 }),
    ];
    wall(-230.43, -215.77, -0.05, 7.98, plaster, holes, 37);
  });
  for (const x of [272.15, 275.07, 277.91]) B(x - 0.167, 215.76, 0.19, x + 0.167, 216.14, 4.72, buff);
  B(271.97, 215.75, 3.12, 278.14, 216.15, 4.58, buff);
  B(271.96, 215.69, 4.46, 278.15, 216.21, 4.55, sill);
  for (const x of [273.61, 276.49]) {
    for (let i = 0; i <= 20; ++i) {
      const t = (i * Math.PI) / 40;
      const r = Math.min(2.78 / Math.max(0.01, Math.sin(t)), 2.58 / Math.max(0.01, Math.cos(t)));
      edge(x - 1.29, 215.98, 0.38, x - 1.29 + r * Math.cos(t), 215.98, 0.38 + r * Math.sin(t), 0.012, trim, 4);
    }
    for (let i = 0; i < 16; ++i) {
      const at = (j) =>
        new V(x - 1.29 + 2.55 * Math.cos((j * Math.PI) / 32), 215.95, 0.37 + 2.55 * Math.sin((j * Math.PI) / 32));
      const p = at(i),
        q = at(i + 1);
      edge(p.x, p.y, p.z, q.x, q.y, q.z, 0.033, trim);
    }
  }
  block(271.98, 215.76, 278.08, 216.11);
  for (const y of [218.73, 223.31, 227.81]) {
    downlight(274.43, y, 3.431, 4.4, 5);
    edge(272.38, y, 3.9, 272.38, y, 7.92, 0.066, trim);
  }
  // West garden pergola has individual, daylight-transmitting slats.
  B(271.72, 215.14, 7.47, 272.12, 230.51, 7.88, copper);
  for (let y = 215.27; y < 230.41; y += 0.69) B(271.86, y, 7.53, 278.27, y + 0.118, 7.95, rim);
  for (const y of [215.22, 222.64, 230.38]) B(271.82, y - 0.096, 7.34, 278.24, y + 0.096, 7.58, zinc);
}

function drum() {
  const cx = 298.08,
    cy = 220.55;
  const at = (i, r, z = 0) =>
    new V(cx + Math.cos(Math.PI * (i / 12 - 1)) * r, cy + Math.sin(Math.PI * (i / 12 - 1)) * r, z);
  for (let i = 0; i < 12; ++i) {
    const a = at(i, 5.05),
      b = at(i + 1, 5.05);
    const out = at(i, 5.55),
      end = at(i + 1, 5.55);
    const span = b.sub(a).len();
    place(a, b.sub(a).unit(), () => {
      const holes = [];
      for (let z = i % 2 ? 0.82 : 1.41; z < 4.07; z += 1.12)
        holes.push(
          cut(span * 0.5, 0.286, z, z + 0.29, {
            trim: rim,
            bar: 0.014,
            depth: 0.196,
            room: 0.61,
            split: 0,
            sill: false,
            use: 'office',
          }),
        );
      wall(0, span, -0.11, 4.21, plaster, holes, 601 + i);
    });
    // Full chord of each pane meets the adjacent mullion at the angle.
    const w = end.sub(out).len();
    place(out, end.sub(out).unit(), () => {
      wall(
        0,
        w,
        4.22,
        7.76,
        rim,
        [cut(w / 2, w - 0.049, 4.39, 7.71, { ...clerestory, depth: 0.074, room: 1.72 })],
        622 + i,
      );
      B(-0.031, -0.029, 4.24, 0.042, 0.082, 7.77, trim);
      panel(0.023, w - 0.023, -0.007, 4.4, 5.055, blue);
    });
    for (const [z, r, h, paint] of [
      [4.12, 5.58, 0.237, copper],
      [7.61, 5.73, 0.232, rim],
    ]) {
      const p = at(i, r, z),
        q = at(i + 1, r, z),
        v = new V(0, 0, h);
      quad(p, q, q.add(v), p.add(v), paint);
      quad(p, at(i, 4.72, z), at(i + 1, 4.72, z), q, paint);
      quad(p.add(v), q.add(v), new V(cx, cy, z + h), new V(cx, cy, z + h), slate);
    }
  }
  // The bottom curve meets the main entry wall and the glazed east return.
  west(293.03, () => wall(-220.55, -218.25, -0.08, 4.21, plaster, [], 40));
  west(292.53, () =>
    wall(-220.55, -218.25, 4.21, 7.76, copper, [cut(-219.39, 2.05, 4.39, 7.61, { ...clerestory, count: 2 })], 41),
  );
  east(303.13, () => {
    wall(
      220.55,
      227.75,
      -0.09,
      7.83,
      plaster,
      [
        cut(222.06, 2.88, 0.29, 3.69, { trim, count: 2, split: 1.13 }),
        cut(222.06, 2.88, 4.47, 7.69, { ...clerestory, count: 2 }),
        entry(225.074, 1.068, 0.192, 2.596, { trim: ivory, split: 2.282 }),
        cut(226.893, 1.307, 0.417, 2.573, { trim: ivory, count: 2, grid: 5, split: 0 }),
        cut(227.035, 1.049, 3.301, 7.662, { trim, split: 5.474 }),
      ],
      82,
    );
    B(220.54, -0.18, 3.64, 223.57, 0.05, 4.54, blue);
    for (const u of [220.61, 223.52]) B(u - 0.064, -0.27, 0.176, u + 0.064, 0.12, 7.73, trim);
    for (let j = 0; j < 2; ++j) {
      const a = 223.717 + j * 0.451,
        b = 1.08 + (j % 2) * 0.56;
      for (const z of [b, b + 1.13, b + 2.26]) B(a, -0.032, z, a + 0.225, 0.008, z + 0.222, rim);
    }
    B(225.816, -0.089, 2.961, 226.112, 0.029, 3.227, ivory);
    downlight(225.966, -0.158, 2.961, 4.9, 10);
    B(225.752, -0.041, 1.812, 226.073, 0.018, 2.26, ivory);
    panel(225.787, 226.05, -0.051, 2.018, 2.143, new M(0x913629, 0.181));
  });
  // Close the triangular change of projection beside the glass tower.
  north(cy, () => {
    wall(-303.63, -303.13, 4.2, 7.81, copper);
    wall(-293.03, -292.53, 4.2, 7.81, copper);
  });
  for (const [x, y] of [
    [302.73, 215.14],
    [302.31, 215.04],
  ]) {
    edge(x, y, 0.16, x, y, 7.776, 0.155, cobalt, 12);
    B(x - 0.233, y - 0.231, 7.686, x + 0.233, y + 0.231, 7.795, rim);
  }
}

// An oculus through the soffit at the door and the rolled copper edge
// towards Huron. The five slots are openings right through the return.
function canopy() {
  const cx = 290.41,
    cy = 215.42,
    r = 1.203,
    t = 2.34;
  const left = cx - t,
    right = cx + t;
  const deck = (x, y, u, v) => B(x, y, 7.748, u, v, 8.085, copper);
  deck(271.72, cy - t, left, 216.03);
  deck(277.91, 216.03, left, 230.46);
  deck(left, cy + t, right, 230.46);
  deck(right, cy - t, 303.88, 227.84);
  deck(right, 227.84, 298.65, 230.46);
  const pt = (i, outer, z) => {
    const a = (i * Math.PI) / 16,
      x = Math.cos(a),
      y = Math.sin(a);
    const d = outer ? t / Math.max(Math.abs(x), Math.abs(y)) : r;
    return new V(cx + x * d, cy + y * d, z);
  };
  for (let i = 0; i < 32; ++i) {
    const p = pt(i, false, 7.748),
      q = pt(i + 1, false, 7.748);
    quad(p, q, pt(i + 1, true, 7.748), pt(i, true, 7.748), ivory);
    quad(pt(i, false, 8.085), pt(i, true, 8.085), pt(i + 1, true, 8.085), pt(i + 1, false, 8.085), copper);
    quad(p, pt(i, false, 8.21), pt(i + 1, false, 8.21), q, copper);
    edge(p.x, p.y, p.z, q.x, q.y, q.z, 0.067, rim, 6);
  }
  B(271.73, cy - t - 0.19, 7.484, 303.94, cy - t + 0.06, 8.31, copper);
  for (const z of [7.631, 7.883, 8.134, 8.318]) B(271.68, cy - t - 0.223, z, 303.93, cy - t - 0.164, z + 0.039, rim);
  for (const [x, u] of [
    [272.1, left],
    [right, 303.85],
  ])
    B(x, 213.075, 7.729, u, 215.68, 7.743, ivory);
  const arc = (j, y) => {
    const a = (1.416 * j) / 11;
    return new V(303.87 + 1.824 * Math.sin(a), y, 7.482 + 1.402 * (1 - Math.cos(a)));
  };
  for (let j = 0; j < 11; ++j) {
    const v = new V(0, 0, 0.318);
    const strip = (a, b) => {
      const p = arc(j, a),
        q = arc(j + 1, a),
        r = arc(j + 1, b),
        s = arc(j, b);
      quad(p, s, r, q, copper);
      quad(p.add(v), q.add(v), r.add(v), s.add(v), copper);
      quad(p, q, q.add(v), p.add(v), rim);
      quad(s, s.add(v), r.add(v), r, rim);
    };
    if (j < 3 || j > 8) strip(212.86, 227.88);
    else {
      strip(212.86, 217.439);
      strip(225.74, 227.88);
      for (let k = 1; k < 5; k++) {
        const y = 217.439 + k * 1.66;
        strip(y - 0.122, y + 0.122);
      }
    }
    if (j === 2 || j === 8) {
      const a = arc(j + 1, 217.439),
        b = arc(j + 1, 225.74);
      if (j === 2) quad(a, b, b.add(v), a.add(v), rim);
      else quad(a, a.add(v), b.add(v), b, rim);
    }
  }
  B(305.606, 212.84, 8.593, 305.821, 227.913, 9.022, copper);
  B(305.599, 212.816, 8.989, 305.856, 227.961, 9.064, rim);
  B(303.771, 212.902, 7.482, 303.883, 227.839, 8.109, copper);
  B(303.888, 212.953, 7.861, 304.321, 227.804, 8.086, rim);
  for (const x of [279.26, 282.48, 285.76, 288.11, 292.62, 297.6, 301.97])
    downlight(x, 214.58, 7.725, 5.2, x === 292.62 ? 12 : 0);
}

function hall() {
  south(215.77, () => {
    const lights = [];
    for (const x of [279.71, 283.23, 286.61]) {
      lights.push(cut(x, 2.38, 0.825, 3.18, { trim, count: 2, split: 2.68 }));
      lights.push(cut(x, 2.74, 4.66, 7.37, { trim, count: 2, split: 6.81 }));
    }
    wall(277.91, 288.32, -0.083, 7.82, buff, lights, 361);
    B(277.93, -0.088, 3.45, 288.41, 0.045, 4.392, plaster);
    B(277.89, -0.138, 3.37, 288.48, 0.058, 3.473, sill);
    sign('WOLFOND CENTRE FOR JEWISH CAMPUS LIFE', 283.16, -0.114, 3.835, 9.22, 0.257, sootMetal);
    sign('36', 288.057, -0.022, 1.681, 0.305, 0.211, sootMetal);
  });
  east(288.32, () =>
    wall(
      215.77,
      218.25,
      -0.086,
      7.82,
      plaster,
      [
        cut(217.073, 2.104, 0.34, 3.64, { trim, count: 2, split: 2.65, room: 0.71 }),
        cut(217.073, 2.14, 4.17, 7.47, { trim, count: 2, room: 0.71 }),
      ],
      33,
    ),
  );
  south(218.25, () => {
    wall(
      288.32,
      293.03,
      -0.065,
      4.21,
      rim,
      [
        cut(288.895, 0.84, 0.23, 3.33, { trim, split: 2.68 }),
        entry(290.692, 2.47, 0.18, 3.33, { trim, count: 2, split: 2.64, room: 2.48 }),
        cut(292.43, 0.829, 0.23, 3.33, { trim, split: 2.68 }),
      ],
      40,
    );
    wall(288.32, 292.53, 4.21, 7.82, blue, [cut(290.43, 3.986, 4.56, 7.53, { trim, count: 3 })], 41);
    B(288.76, -1.079, 3.35, 292.52, 0.078, 3.52, copper);
    for (const x of [289.48, 291.78]) downlight(x, -0.58, 3.35, 4.7, 6);
  });
  north(230.43, () => {
    const windows = [];
    for (const x of [280.74, 284.36, 288.21, 294.58, 297.02]) {
      windows.push(cut(-x, 1.594, 1.089, 3.04, { count: 2, trim, split: 2.66 }));
      windows.push(cut(-x, 1.594, 4.727, 7.125, { count: 2, trim }));
    }
    wall(-298.65, -277.91, -0.07, 7.915, plaster, [...windows, entry(-291.27, 1.316, 0.177, 2.59)], 72);
    intake(-291.31, -0.022, 5.26, 1.29, 1.51);
  });
  east(298.65, () => wall(227.75, 230.43, -0.04, 7.892, plaster));
  north(227.75, () => wall(-303.13, -298.65, -0.07, 7.88, plaster));
  // Recessed plant level with Harbord ribbon lights.
  south(216.51, () =>
    wall(278.58, 287.75, 8.02, 9.704, plaster, [cut(283.12, 7.931, 8.159, 9.5, { count: 6, trim, split: 0 })], 86),
  );
  west(278.58, () => {
    wall(-228.1, -216.51, 8.02, 9.7, plaster);
    intake(-217.69, -0.01, 8.31, 1.139, 0.96);
  });
  north(228.1, () => wall(-287.75, -278.58, 8.02, 9.71, plaster));
  east(287.75, () => wall(216.51, 228.1, 8.02, 9.71, plaster));
  coping(278.58, 216.51, 287.75, 228.1, 9.68, plaster, 0.065);
  B(289.53, 220.17, 8.08, 298.81, 226.37, 8.79, plaster);
  B(289.49, 220.13, 8.77, 298.85, 226.412, 8.86, slate);
}
const sootMetal = new M(0x594840, 0.274);

function plaza() {
  B(271.86, 214.86, 0.12, 307.73, 227.47, 0.177, concrete);
  B(298.49, 227.45, 0.117, 308.52, 234.6, 0.174, concrete);
  for (const [a, b] of [
    [272.36, 287.89],
    [293.6, 300.145],
  ]) {
    bed(a, 214.91, b, 215.58, 0.38, 0.52, 36);
    B(a - 0.08, 214.74, 0.166, b + 0.08, 215.01, 0.395, stoneBase);
    B(a - 0.14, 214.67, 0.395, b + 0.14, 215.07, 0.506, buff);
    block(a, 214.74, b, 215.54);
  }
  for (let j = 0; j < 26; j++) {
    const x = 283.61 + j * 0.122;
    B(x, 214.6, 0.499, x + 0.097, 215.12, 0.547, teakSeat);
  }
  // Return the raised planter beneath the twin blue posts. A gap west
  // of the arc leaves the actual entrance clear.
  bed(300.219, 214.688, 303.421, 215.521, 0.38, 0.509, 732);
  B(300.08, 214.475, 0.122, 303.518, 214.697, 0.386, stoneBase);
  B(300.031, 214.397, 0.382, 303.565, 214.827, 0.484, buff);
  block(300.183, 214.429, 303.539, 215.469);
  bed(303.46, 215.43, 305.55, 221.15, 0.41, 0.686, 72);
  B(305.48, 215.23, 0.17, 305.77, 221.27, 0.537, buff);
  B(303.51, 215.23, 0.17, 305.49, 215.53, 0.537, buff);
  block(303.48, 215.24, 305.77, 221.27);
  east(308.37, () => {
    guard(221.5, 228.62, 0, 0.176, 0.914, trim, 0.171);
    guard(230.411, 240.893, 0, 0.176, 0.914, trim, 0.163);
  });
  block(308.28, 221.46, 308.41, 228.62);
  block(308.28, 230.41, 308.416, 240.894);
  north(228.61, () => guard(-306.12, -303.31, 0, 0.17, 0.932, trim));
  sideGarden();
  for (const x of [303.44, 305.71]) {
    edge(x, 228.99, 0.157, x, 228.99, 0.738, 0.282, stoneBase, 10, 0.387);
    edge(x, 228.99, 0.732, x, 228.99, 0.769, 0.342, soilTop, 10);
  }
  // The paving stops at the kerb. Only discrete stone blocks sit along
  // the street edge, outside the continuous Harbord walk at y=213.8.
  for (const x of [281.29, 285.37, 295.33, 299.25]) {
    B(x - 0.687, 211.83, 0.11, x + 0.687, 212.422, 0.566, stoneBase);
    block(x - 0.687, 211.83, x + 0.687, 212.422);
  }
}
// Looking south in clip 161, 681–701 s. The north gate leads onto
// grey square pavers, a pair of metal benches and a low planted terrace.
function sideGarden() {
  const steel = new M(0x777e7e, 0.387),
    joint = new M(0x746e65, 0.0214);
  B(298.63, 230.388, 0.111, 308.397, 241.054, 0.184, concrete);
  for (let x = 298.779; x < 308.314; x += 0.527)
    face(new V(x, 230.394, 0.19), new V(0.013, 0), new V(0, 10.639), joint);
  for (let y = 230.782; y < 241.009; y += 0.527)
    face(new V(298.648, y, 0.191), new V(9.683, 0), new V(0, 0.013), joint);
  for (const [a, b] of [
    [296.774, 304.961],
    [306.884, 308.363],
  ])
    north(240.908, () => guard(-b, -a, 0, 0.168, 0.948, steel, 0.138));
  for (const [x, y] of [
    [303.962, 232.072],
    [300.667, 236.028],
  ]) {
    north(y, () => {
      const u = -x;
      for (const a of [u - 0.839, u + 0.839]) {
        for (const t of [-0.224, 0.196]) edge(a, t, 0.181, a, t, 0.654, 0.036, steel);
        edge(a, -0.247, 0.658, a, 0.206, 0.658, 0.032, steel);
        edge(a, 0.204, 0.604, a, 0.32, 1.091, 0.039, steel);
      }
      for (let j = 0; j < 9; j++) {
        B(u - 0.892, -0.246 + j * 0.059, 0.588, u + 0.892, -0.192 + j * 0.059, 0.648, steel);
        B(u - 0.892, 0.192 + j * 0.013, 0.683 + j * 0.048, u + 0.892, 0.235 + j * 0.013, 0.721 + j * 0.048, steel);
      }
    });
    block(x - 0.88, y - 0.352, x + 0.88, y + 0.246);
  }
  bed(299.201, 230.624, 306.066, 231.463, 0.211, 0.557, 736);
  bed(299.174, 238.562, 304.728, 240.638, 0.196, 1.217, 737);
  for (const y of [222.89, 225.779]) B(306.886, y, 0.173, 308.041, y + 1.342, 0.202, zinc);
  edge(306.678, 228.845, 0.165, 306.678, 228.845, 0.614, 0.272, new M(0x9c6148, 0.0214), 10, 0.367);
  edge(306.678, 228.845, 0.616, 306.678, 228.845, 0.649, 0.322, soilTop, 10);
  // The Harbord end doubles as a slatted seat and planting trough.
  B(307.045, 214.673, 0.167, 308.258, 220.776, 0.477, stoneBase);
  B(307.748, 214.605, 0.477, 308.341, 216.103, 0.568, buff);
  B(307.748, 218.584, 0.477, 308.341, 220.883, 0.568, buff);
  for (let j = 0; j < 23; j++) {
    const y = 216.106 + j * 0.107;
    B(307.751, y, 0.475, 308.324, y + 0.088, 0.556, teakSeat);
  }
  bed(307.023, 214.852, 307.769, 220.708, 0.484, 0.816, 738);
  block(307.03, 214.683, 308.345, 220.875);
}

const soilTop = new M(0x544936, 0.0217),
  stoneBase = new M(0x948a7e, 0.0212);
const teakSeat = new M(0x776453, 0.0218);

export function wolfond() {
  group('36 Harbord / Wolfond Centre, copper canopy, oculus and screened terrace');
  carport();
  hall();
  drum();
  canopy();
  plaza();
}
