import { courtHead, oakPortal } from './college-court-stone.js';
import { conductor } from './college-cloister.js';
// University College quadrangle. The inner walls use the same stone,
// window recesses and roof courses as the ranges facing King's College Circle.
// The three west-facing gables do not align with the external East Hall bays.
import { M, block } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Z } from '../../../simulation/campus/coordinates.js';
import { B, quad, rod, face } from '../core/geometry.js';
import { place, emitter, hedge } from './design.js';
import { tri } from './botany.js';
import {
  masonry,
  windowBay,
  shaft,
  sill,
  arch,
  corbels,
  stripes,
  salt,
  shadow,
  honey,
  stone,
  cream,
  lead,
  flash,
  iron,
} from './circle-north-stone.js';
const p = (x, y, z = 0) => new V(x, y, z);
const oak = new M(0x5f3e2e, 0.0218),
  umber = new M(0x785540, 0.0218),
  lintel = new M(0x80776b, 0.0212),
  lit = new M(0xffdc9b, 1.58),
  sillStone = new M(0x605953, 0.0216);
const pair = [-1, 1];
function side(a, b, fn) {
  const start = p(...a),
    d = p(...b).sub(start);
  place(start, d.unit(), () => fn(d.len()));
}
function wall(w, lights, seed, height = 14.222, top = true, tone = 0x91816b) {
  B(-0.019, 0.832, 0.024, w + 0.02, 1.034, height, shadow);
  masonry(-0.018, w + 0.019, 0, 0.041, height, lights, seed, tone, 0.297);
  for (const s of [0, w]) B(s - 0.028, -0.023, 0.041, s + 0.034, 0.851, height, stone);
  for (const [i, hole] of lights.entries()) {
    if (hole[5] === 'door') continue;
    windowBay(hole, seed + i, 0.81);
    const [x, z, h, r, rise, type] = hole;
    if (type === 'square' || type === 'lower') {
      for (const q of pair) {
        const a = x + q * r;
        rod(p(a, -0.116, h - 0.24), p(a - q * 0.226, -0.116, h), 0.096, lintel, 4);
        B(a - 0.073, -0.162, z - 0.013, a + 0.081, 0.042, h, lintel);
      }
      B(x - r - 0.226, -0.191, h + 0.091, x + r + 0.223, 0.08, h + 0.261, salt);
    }
  }
  if (top) {
    corbels(0.089, w - 0.089, height - 0.705, height - 0.705, Math.max(3, Math.round(w / 0.664)), lintel, 0.157);
    sill(-0.12, w + 0.123, height - 0.069, 0.27);
  }
}
// A roof joining another slope disappears into it behind the ridge.
// No flat triangular card above a flat lid.
function crossGable(x, width, eave, peak, reach, topMaterial = stone) {
  const r = width * 0.5,
    l = x - r,
    u = x + r;
  const top = p(x, -0.124, peak),
    end = p(x, reach, peak);
  tri(p(l, 0, eave), p(u, 0, eave), p(x, 0, peak), topMaterial);
  for (const s of pair) {
    const a = p(x + s * r, -0.126, eave),
      b = p(x + s * r, reach, eave);
    if (s > 0) stripes(a, b, end, top, 19, false);
    else stripes(b, a, top, end, 19, false);
    rod(a, top, 0.156, salt, 5);
    rod(a.add(p(0, -0.061, 0.127)), top.add(p(0, -0.061, 0.127)), 0.085, lead, 5);
    for (let i = 0; i < 13; i++) {
      const t = i / 13,
        b = x + s * r * (1 - t);
      B(b - 0.139, -0.063, eave + (peak - eave) * t - 0.256, b + 0.14, 0.125, eave + (peak - eave) * t - 0.039, lintel);
    }
  }
  rod(top, end, 0.106, flash, 6);
}
function shoulder(x, z, h, r = 0.676) {
  B(x - r - 0.159, -0.144, z - 0.133, x + r + 0.166, 0.072, z + 0.072, salt);
  for (const s of pair) shaft(x + s * (r + 0.148), -0.134, z + 0.073, h, 0.082, stone);
  arch(x, -0.241, h, r + 0.139, r + 0.111, 0.127, 0.135, honey, 15);
}
const lights = (centres, z, h, r, rise, style) => centres.map((x) => [x, z, h, r, rise, style]);
function eastGables() {
  // From Laidlaw to the small covered timber entrance at the south-east
  // corner. The mouldings below the lawn windows are clipped by the turf.
  side([664.48, 65.61], [664.32, 57.65], (w) => {
    const holes = [
      ...lights([2.527, 5.218], 2.53, 5.56, 0.667, 0.653, 'grid'),
      ...lights([2.527, 5.218], 8.61, 11.42, 0.626, 0.572, 'plain'),
    ];
    wall(w, holes, 84221, 14.23, false);
    for (const x of [2.527, 5.218]) shoulder(x, 2.48, 5.56);
    sill(0, w, 1.819, 0.196);
    sill(0, w, 7.719, 0.153);
    crossGable(3.933, 8.016, 14.178, 18.9, 10.4);
  });
  side([665.7, 57.75], [665.74, 45.65], (w) => {
    const holes = [
      ...lights([2.428, 4.697], 2.528, 5.23, 0.682, 0.738, 'grand'),
      ...lights([2.171, 3.541, 4.911], 8.957, 10.646, 0.435, 0.424, 'grid'),
      ...lights([2.404, 4.753, 10.567], 0.194, 1.227, 0.622, 0.164, 'lower'),
      [10.567, 2.614, 5.222, 0.71, 0.727, 'grand'],
      [10.567, 8.837, 11.747, 0.7, 0.714, 'plain'],
    ];
    wall(w, holes, 84222, 14.21, false);
    sill(0, w, 1.747, 0.243);
    sill(0, 6.816, 7.947, 0.19);
    arch(3.541, -0.173, 5.297, 2.222, 1.81, 0.189, 0.223, lintel, 18);
    B(1.33, -0.21, 8.689, 5.816, 0.167, 8.919, salt);
    crossGable(8.245, 7.658, 14.126, 19.738, 10.311);
    // Narrow shaft with a trio of small lights beside the low paired bay.
    place(p(6.477, -0.568), X, () => {
      wall(
        2.648,
        [
          ...lights([0.584, 1.329, 2.074], 2.935, 3.767, 0.233, 0.186, 'plain'),
          [1.341, 7.314, 10.76, 0.386, 0.389, 'grid'],
        ],
        33421,
        14.754,
        false,
      );
      sill(-0.076, 2.71, 2.706);
      sill(-0.086, 2.708, 6.867, 0.154);
      B(-0.03, 0.083, 0.061, 0.114, 0.824, 14.744, stone);
      B(2.562, 0.014, 0.066, 2.692, 0.821, 14.744, stone);
    });
  });
  side([666.48, 45.75], [666.57, 42.56], (w) =>
    wall(
      w,
      [
        [1.483, 2.632, 5.518, 0.676, 0.644, 'plain'],
        [1.48, 8.62, 11.02, 0.604, 0.588],
      ],
      84223,
    ),
  );
  side([665.19, 42.57], [665.34, 32.16], (w) => {
    const xs = [2.809, 5.174, 7.539],
      holes = [
        ...lights(xs, 0.216, 1.455, 0.71, 0.046, 'lower'),
        ...lights(xs, 2.718, 5.981, 0.761, 0, 'square'),
        ...lights(xs, 8.686, 11.986, 0.721, 0.741, 'grand'),
      ];
    wall(w, holes, 84224, 14.261, false);
    for (const z of [1.941, 7.897, 13.624]) sill(-0.144, w + 0.117, z, 0.254);
    B(1.612, -0.15, 6.211, 8.76, 0.06, 6.416, lintel);
    for (const x of xs) shoulder(x, 8.654, 11.963, 0.733);
    conductor(0.401, 14.27);
    conductor(w - 0.404, 14.27);
    crossGable(5.193, w + 0.265, 14.19, 19.545, 10.718);
  });
  side([667.68, 32.26], [667.82, 21.11], (w) => {
    wall(
      w,
      [
        [2.392, 2.49, 5.601, 0.722, 0.712, 'grand'],
        [2.395, 8.527, 11.217, 0.657, 0.681, 'grand'],
        [6.92, 8.395, 11.71, 0.49, 0.512, 'plain'],
      ],
      84225,
    );
    sill(0, w, 1.753);
    sill(0, w, 7.761);
    for (let i = 0; i < 29; i++) {
      const x = 4.281 + 0.203 * i;
      B(x, -0.316, 0.162, x + 0.191, -0.156, 3.361, i % 4 === 0 ? oak : umber);
    }
    B(4.164, -0.437, 3.347, 10.28, 0.096, 3.522, lead);
    crossGable(6.547, 8.216, 14.149, 18.311, 11.806);
  });
  // Copper-covered flat at the intersection of the side ridges. Its
  // altitude is inferred from the adjoining slates around the plan break.
  B(673.514, 31.165, 18.422, 678.363, 50.657, 20.084, flash);
  for (let i = 0; i < 13; i++) B(673.54 + i * 0.392, 31.133, 20.081, 673.587 + i * 0.392, 50.695, 20.163, lead);
  // Wall returns recess by different amounts. Keep these as individual
  // edges rather than cutting a straight tunnel behind all three gables.
  for (const [a, b] of [
    [
      [664.32, 57.65],
      [665.7, 57.75],
    ],
    [
      [665.74, 45.65],
      [666.48, 45.75],
    ],
    [
      [666.57, 42.56],
      [665.19, 42.57],
    ],
    [
      [665.34, 32.16],
      [667.68, 32.26],
    ],
    [
      [667.82, 21.11],
      [672.81, 21.18],
    ],
    [
      [672.81, 21.18],
      [672.91, 19.38],
    ],
  ])
    side(a, b, (w) => {
      wall(w, [], 84226, 14.239, false);
      sill(0, w, 1.764, 0.196);
      sill(0, w, 7.76, 0.146);
      if (w > 1.294) rod(p(0.27, -0.14, 0.273), p(0.27, -0.14, 14.229), 0.093, lead, 7);
    });
}
// KS Architects' winter view looks south. Left of the lift are a round
// light, three arched lights and a paired window over the plinth.
function range(w, east) {
  const holes = [];
  const centres = east
    ? [1.833, 4.32, 9.075, 11.562, 14.048, 19.37, 21.857]
    : [2.267, 4.868, 7.469, 12.11, 14.71, 20.016, 22.617, 25.218, 27.818];
  for (const x of centres) holes.push([x, 8.395, 11.879, 0.752, 0.769, 'grand']);
  for (const [x, n] of east
    ? [
        [2.75, 1],
        [8.712, 3],
        [15.284, 1],
        [20.471, 2],
      ]
    : [
        [3.814, 2],
        [9.437, 1],
        [14.886, 1],
        [19.564, 3],
        [26.056, 1],
      ]) {
    for (let j = 0; j < n; j++) {
      const a = x + (j - (n - 1) * 0.5) * 1.734;
      holes.push([a, 1.928, 4.453, 0.572, n > 1 ? 0 : 0.618, n > 1 ? 'square' : 'grid']);
      if (n !== 3) holes.push([a, 0.23, 0.926, 0.514, 0.083, 'lower']);
    }
    if (!east && n === 1) holes.push([x, 5.627, 6.85, 0.458, 0.494, 'plain']);
  }
  for (const x of east ? [5.66, 17.42] : [10.692, 18.349]) conductor(x, 14.21);
  wall(w, holes, east ? 91490 : 91491, 14.235, true, east ? 0x96826c : 0x978570);
  for (const z of [1.469, 7.721]) sill(-0.014, w + 0.057, z, 0.231);
  for (const x of centres) shoulder(x, 8.343, 11.93, 0.735);
  for (const x of east ? [6.807, 16.779] : [9.621, 17.284, 28.861]) {
    B(x - 0.262, -0.262, 0.212, x + 0.253, 0.11, 7.581, stone);
    B(x - 0.362, -0.339, 0.081, x + 0.337, 0.13, 1.483, lintel);
    B(x - 0.284, -0.334, 5.36, x + 0.318, 0.081, 5.581, salt);
    rod(p(x - 0.181, -0.294, 1.318), p(x - 0.181, -0.294, 7.612), 0.056, lead, 6);
  }
}
// A faceted copper elevator shroud. Each vertical fold throws a different
// highlight. Stagger the laps by half a sheet on alternating strips.
function copperLift() {
  const copper = [0x794b50, 0x80515a, 0x694146, 0x935b50].map((c) => new M(c, 0.412));
  const dark = new M(0x482d34, 0.392),
    screen = new M(0x66414a, 0.44);
  const n = 19,
    top = 21.157;
  const arc = (j, z, offset = 0) => {
    const a = -Math.PI * 0.539 + (j * Math.PI * 1.078) / n;
    return p(634.595 + (2.113 + offset) * Math.sin(a), 22.433 + (2.281 + offset) * Math.cos(a), z);
  };
  for (let i = 0; i < n; i++) {
    const roof = p(634.595, 22.296, top + 0.01);
    tri(arc(i + 1, top), arc(i, top), roof, dark);
    quad(arc(i + 1, 4.212), arc(i, 4.212), arc(i, top), arc(i + 1, top), dark);
    for (let j = 0; j <= 15; j++) {
      const lo = Math.max(4.421, 4.42 + (j - (i % 2) * 0.5) * 1.167);
      const hi = Math.min(top, 4.42 + (j + 1 - (i % 2) * 0.5) * 1.167 - 0.022);
      if (hi - lo < 0.014) continue;
      const l = arc(i + 0.036, lo, 0.067),
        u = arc(i + 0.925, lo, 0.191);
      const d = Z.scale(hi - lo);
      const dart = arc(i + 0.49, lo - 0.142, 0.216);
      const t = arc(i + 0.49, hi - 0.125, 0.17);
      const sheet = copper[(i * 23 + j * 7) % 4];
      quad(dart, l, l.add(d), t, sheet);
      quad(u, dart, t, u.add(d), copper[(i + j + 2) % 4]);
      tri(l, dart, u, screen);
      const q = arc(i + 1.031, lo, 0.066);
      quad(q, u, u.add(d), q.add(d), screen);
      quad(l, u, q, arc(i + 0.015, lo, 0.025), dark);
    }
    if (i % 3 === 1) rod(arc(i, 4.302, 0.04), arc(i + 0.964, 4.302, 0.04), 0.058, lit, 6);
  }
  B(632.574, 17.991, 3.77, 636.587, 22.502, top - 0.021, dark);
  for (const s of pair) {
    const x = 634.592 + s * 2.051;
    B(x - 0.077, 18.524, 4.34, x + 0.076, 22.711, top, screen);
    for (let k = 0; k < 3; k++) B(x - 0.151, 18.617 + k * 1.243, 4.381, x + 0.138, 18.691 + k * 1.243, top, copper[k]);
  }
  place(p(636.863, 24.726), X.scale(-1), () => {
    wall(4.625, lights([1.064, 2.309, 3.554], 1.731, 3.168, 0.367, 0.424, 'plain'), 88906, 4.413, false, 0x7c7065);
    for (const x of [0.473, 1.693, 2.93, 4.151]) shaft(x, -0.112, 1.424, 3.139, 0.112, cream);
    sill(-0.05, 4.756, 1.413);
    sill(-0.061, 4.799, 4.19);
    B(-0.084, 0.734, 0.031, 4.712, 5.282, 4.264, stone);
  });
  for (const [z, power] of [
    [4.699, 75],
    [9.463, 69],
    [14.834, 69],
    [19.133, 42],
  ])
    emitter(p(634.57, 25.914, z), 5.361, power, 0xeb6684);
  block(632.04, 19.27, 636.81, 24.813);
}
function turret() {
  const a = p(646.815, 22.99),
    point = (i, r, z) => a.add(p(r * Math.cos(-i * Math.PI * 0.5), r * Math.sin(-i * Math.PI * 0.5), z));
  B(645.05, 19.019, 11.886, 648.661, 24.183, 17.244, stone);
  for (let i = 0; i < 4; i++) {
    const q = point(i - 0.5, 2.571, 0),
      b = point(i + 0.5, 2.571, 0);
    side([b.x, b.y], [q.x, q.y], (w) => {
      place(p(0, 0, 12.2), X, () => {
        wall(
          w,
          lights([w * 0.5 - 0.464, w * 0.5 + 0.464], 0.526, 2.151, 0.307, 0.317, 'grid'),
          3511 + i,
          5.321,
          true,
          0x746a5c,
        );
        arch(w * 0.5, -0.28, 2.183, 1.003, 1.082, 0.224, 0.351, stone, 11);
      });
    });
    const a1 = point(i + 0.5, 2.992, 17.573),
      a2 = point(i - 0.5, 2.992, 17.573),
      apex = p(646.815, 22.99, 19.92);
    tri(a1, a2, apex, lead);
    rod(a1, apex, 0.054, flash, 6);
    for (let j = 1; j < 6; j++) {
      const foot = a1.add(a2.sub(a1).scale(j / 6));
      rod(foot, apex, 0.018, flash, 4);
    }
    rod(a1, a2, 0.118, flash, 5);
  }
  rod(p(646.815, 22.99, 19.827), p(646.815, 22.99, 20.948), 0.043, iron, 6);
  // Slender round turret in the re-entrant corner by the tower.
  const x = 641.916,
    y = 17.238;
  rod(p(x, y, 14.163), p(x, y, 27.985), 1.066, stone, 14);
  for (let j = 0; j < 12; j++) {
    const a = (j * Math.PI) / 6;
    rod(
      p(x + 0.976 * Math.cos(a), y + 0.976 * Math.sin(a), 16.27),
      p(x + 0.976 * Math.cos(a), y + 0.976 * Math.sin(a), 27.782),
      0.119,
      lintel,
      5,
    );
  }
  for (const z of [18.92, 21.16, 24.78, 26.94, 27.34]) {
    rod(p(x, y, z), p(x, y, z + 0.099), 1.138, salt, 24, 1.166);
    rod(p(x, y, z + 0.092), p(x, y, z + 0.174), 1.161, stone, 24, 1.114);
  }
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6,
      path = (r, z) => p(x + r * Math.cos(a), y + r * Math.sin(a), z);
    rod(path(1.451, 27.89), path(0.087, 31.417), 0.026, flash, 5);
    rod(path(1.044, 27.044), path(1.248, 27.628), 0.111, lintel, 5, 0.168);
  }
  rod(p(x, y, 27.517), p(x, y, 27.89), 1.108, honey, 12, 1.279);
  rod(p(x, y, 27.88), p(x, y, 31.454), 1.437, lead, 14, 0.074);
  rod(p(x, y, 31.397), p(x, y, 32.261), 0.047, iron, 6);
}
function porch(w) {
  const c = 6.428;
  courtHead(c);
  oakPortal(1.94);
  const pairWindows = lights([c - 0.943, c + 0.943], 2.114, 4.196, 0.61, 0.678, 'grid');
  const holes = [
    ...pairWindows,
    ...lights([c - 2.306, c, c + 2.306], 6.928, 8.699, 0.519, 0.572, 'grand'),
    [1.94, 0.164, 2.99, 0.968, 1.043, 'door'],
    [c, 11.997, 13.144, 1.087, 1.089, 'door'],
  ];
  wall(w, holes, 33884, 14.249, false, 0x97846b);
  crossGable(c, 10.012, 14.193, 18.968, 11.542, lintel);
  // Oculus at the centre of the blind Romanesque arcade.
  const light = new M(0x292632, -7);
  for (const side of pair) {
    if (side > 0) arch(c, -0.218, 13.208, 1.113, 1.119, 0.161, 0.241, honey, 23);
    for (let j = 0; j < 22; j++) {
      const a = (j * Math.PI) / 22,
        b = ((j + 1) * Math.PI) / 22;
      const q = (a, r, y) => p(c + r * Math.cos(a), y, 13.213 + side * r * Math.sin(a));
      const u = q(a, 1.065, -0.058),
        t = q(b, 1.065, -0.058);
      tri(p(c, -0.058, 13.213), side > 0 ? u : t, side > 0 ? t : u, light);
      quad(q(a, 1.096, -0.183), q(b, 1.096, -0.183), q(b, 1.267, -0.183), q(a, 1.267, -0.183), salt);
      if (j % 3 === 0) rod(p(c, -0.157, 13.213), u, 0.024, iron, 5);
    }
  }
  B(c - 1.1, 0.178, 11.923, c + 1.1, 0.279, 14.251, shadow);
  for (const s of pair) {
    const a = c + 1.908 * s;
    shaft(a, -0.157, 10.612, 13.216, 0.153, stone);
    rod(p(a, -0.197, 13.192), p(c + 3.941 * s, -0.197, 11.102), 0.115, salt, 5);
    B(c + 2.91 * s - 0.854, -0.162, 10.406, c + 2.91 * s + 0.859, 0.06, 10.717, stone);
  }
  arch(c, -0.309, 13.122, 1.887, 1.873, 0.241, 0.345, stone, 23);
  arch(c, -0.32, 13.122, 2.146, 2.119, 0.103, 0.32, salt, 23);
  sill(c - 1.6, c + 1.634, 10.571, 0.286);
  sill(c - 3.155, c + 3.155, 6.737, 0.272);
  arch(c, -0.266, 4.303, 1.929, 1.761, 0.27, 0.346, salt, 17);
  for (const d of [-1.909, 0, 1.909]) shaft(c + d, -0.171, 2.024, 4.302, 0.11, cream);
  sill(c - 2.132, c + 2.125, 2.039);
  B(0.939, 0.209, 0.123, 2.932, 0.336, 4.054, oak);
  for (let j = 0; j < 11; j++) {
    const x = 1.039 + j * 0.166;
    B(x, 0.174, 0.197, x + 0.157, 0.221, 2.813, j % 2 ? oak : umber);
  }
  for (const s of pair) {
    const x = 1.939 + s * 1.055;
    shaft(x, -0.179, 0.197, 2.995, 0.133, cream);
    B(x - 0.279, -0.269, 0.153, x + 0.281, 0.262, 0.582, lintel);
  }
  arch(1.94, -0.31, 2.957, 0.987, 1.02, 0.327, 0.577, cream, 17);
  arch(1.94, -0.213, 2.951, 1.352, 1.382, 0.167, 0.271, stone, 17);
  B(1.852, -0.122, 3.324, 2.028, 0.193, 3.645, lit);
  B(0.643, -0.546, 0.067, 3.238, 0.322, 0.185, salt);
  emitter(p(1.949, -0.591, 3.336), 3.9, 67, 0xffd297);
}
export function innerCollege() {
  eastGables();
  side([672.91, 19.38], [647.86, 19.52], (w) => range(w, true));
  side([647.86, 19.52], [647.88, 24.09], (w) =>
    wall(
      w,
      [
        [2.18, 2.13, 4.561, 0.68, 0.684, 'grid'],
        [2.18, 8.355, 11.398, 0.82, 0.73, 'grand'],
      ],
      113718,
    ),
  );
  side([647.88, 24.09], [635.67, 24.16], porch);
  side([635.67, 24.16], [635.85, 18.11], (w) => wall(w, [], 31469));
  side([635.85, 18.11], [606.01, 17.54], (w) => range(w, false));
  copperLift();
  turret();
  paving();
}
function paving() {
  // The porch joins the stone terrace and the stepped garden border.
  const curb = new M(0x968978, 0.0216),
    slab = new M(0xb1a596, 0.0216);
  B(606.058, 25.417, 0.066, 666.638, 28.769, 0.161, curb);
  B(643.717, 23.774, 0.064, 648.623, 26.074, 0.16, curb);
  for (let i = 0; i < 36; i++) {
    const x = 606.291 + i * 1.67;
    for (let j = 0; j < 3; j++) {
      const y = 25.444 + j * 1.094;
      B(x, y, 0.157, x + 1.655, y + 1.078, 0.173, slab);
    }
  }
  for (const [left, right] of [
    [610.26, 633.728],
    [649.96, 663.234],
  ]) {
    B(left, 28.717, 0.151, right, 30.581, 0.534, sillStone);
    B(left - 0.095, 28.721, 0.491, right + 0.097, 28.961, 0.586, curb);
    B(left - 0.091, 30.323, 0.496, right + 0.093, 30.619, 0.601, honey);
    for (let x = left + 0.57; x < right - 0.53; x += 1.348) {
      hedge(p(x - 0.37, 29.611, 0.538), p(x + 0.418, 29.611, 0.538), 0.61, 0.437, 0x60733f, 6);
    }
    block(left, 28.723, right, 30.595);
  }
}
export { wall as courtWall, side as courtSide, crossGable };
