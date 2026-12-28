// Strachan Hall. East wall from the quadrangle. T138551 locates the
// three faces of the oriel. The quad photo resolves the six upper lights,
// the porch above five risers, and the balustrade with three lanterns.
// Lead badges and the furnishings behind the glazing are interpretations.
import { dining as d, diningTop as floor, diningToe } from '../../../../simulation/campus/trinity.js';
import {
  B,
  v,
  M,
  X,
  Y,
  Z,
  sides,
  tau,
  place,
  along,
  quad,
  face,
  rod,
  pole,
  turn,
  chain,
  arch,
  spandrel,
  stonework,
  opening,
  elevation,
  gableBeds,
  ash,
  bed,
  light,
  copper,
  patina,
  grey,
  lead,
  bronze,
  dark,
  iron,
  lamp,
  oak,
} from './stone.js';
import { glazing, upperPane } from '../interiors.js';
import { slatePlane } from './skyline.js';
import { tri } from '../botany.js';

const wall = 689.672;
const field = new M(0x52595d, 0.0216),
  silver = new M(0xb0a993, 0.32),
  zinc = new M(0x64676a, 0.34);
const wood = new M(0x77432a, 0.0218),
  panel = new M(0x48362b, 0.0218),
  brass = new M(0xaf8c55, 0.352);
const pale = new M(0xcccac0, 0.0214),
  opal = new M(0xe7d6b3, 0.37937);

function lantern(x, y, z, standard) {
  if (standard) {
    B(x - 0.136, y - 0.136, z, x + 0.136, y + 0.136, z + 0.058, iron);
    turn(x, y, z + 0.051, z + 0.204, 0.109, 0.042, iron);
    pole(x, y, z + 0.19, z + 1.118, 0.037, iron, 8);
    for (const s of sides) rod(v(x, y, z + 0.851), v(x, y + s * 0.091, z + 1.094), 0.016, iron, 5);
    z += 1.083;
  }
  B(x - 0.136, y - 0.136, z, x + 0.136, y + 0.136, z + 0.045, iron);
  B(x - 0.107, y - 0.107, z + 0.039, x + 0.107, y + 0.107, z + 0.409, opal);
  for (const s of sides)
    for (const t of sides) {
      const a = x + 0.108 * s,
        b = y + 0.108 * t;
      B(a - 0.016, b - 0.016, z + 0.041, a + 0.016, b + 0.016, z + 0.426, iron);
    }
  B(x - 0.141, y - 0.141, z + 0.403, x + 0.141, y + 0.141, z + 0.45, iron);
  turn(x, y, z + 0.449, z + 0.589, 0.21, 0.019, iron, 4);
  pole(x, y, z + 0.582, z + 0.644, 0.022, lead, 5);
}

function badge(x, z, r, angle) {
  const p = (a, f) => v(x + r * f * Math.cos(a), 0.082, z + r * f * Math.sin(a));
  const band = [];
  for (let j = 0; j <= 14; j++) band.push(p((j * tau) / 14, 1));
  chain(band, 0.011, silver, 4);
  for (let j = 0; j < 4; j++) {
    const a = (j * Math.PI) / 2 + angle;
    chain(
      [p(a - 0.562, 0.26), p(a - 0.37, 0.647), p(a, 0.784), p(a + 0.37, 0.647), p(a + 0.562, 0.26)],
      0.013,
      silver,
      4,
    );
  }
  chain([p(-2.31, 1.379), p(-1.571, 0.962), p(-0.833, 1.379)], 0.013, brass, 4);
}

// Transoms cross a common opening. Leave the room behind the canted
// glass continuous so that views from either cheek pass through the nose.
function tracery(x, r, z, h, side = -1) {
  const lo = x - r,
    hi = x + r,
    pitch = (2 * r) / 3,
    rows = side < 0 ? 3 : 5;
  const levels = side < 0 ? [0, 0.394, 0.713, 1] : [0, 0.237, 0.444, 0.648, 0.843, 1];
  const glass = glazing(upperPane);
  for (const s of sides) {
    const a = x + s * r;
    for (let j = 0; j < Math.ceil((h - z) / 0.398); j++) {
      const low = z + j * 0.398;
      B(
        a - s * 0.036,
        -0.093,
        low,
        a + s * (j % 2 ? 0.203 : 0.126),
        0.389,
        Math.min(h, low + 0.392),
        j % 4 === 0 ? bed : ash,
      );
    }
    B(a - 0.047, -0.124, z, a + 0.047, 0.23, h, ash);
  }
  B(lo - 0.16, -0.177, z - 0.143, hi + 0.16, 0.425, z + 0.017, ash);
  B(lo - 0.168, -0.213, z - 0.063, hi + 0.168, 0.056, z + 0.021, light);
  B(lo - 0.181, -0.107, h - 0.031, hi + 0.181, 0.443, h + 0.103, ash);
  B(lo - 0.197, -0.175, h + 0.098, hi + 0.197, 0.056, h + 0.162, light);
  for (let i = 0; i < 3; i++) {
    const a = lo + pitch * i,
      b = a + pitch,
      c = (a + b) / 2;
    if (i) {
      B(a - 0.047, -0.077, z, a + 0.047, 0.312, h, ash);
      B(a - 0.027, -0.108, z, a + 0.027, -0.071, h, light);
    }
    for (let j = 0; j < rows; j++) {
      const bottom = z + (h - z) * levels[j],
        top = z + (h - z) * levels[j + 1];
      face(v(a, 0.151, bottom), X.scale(pitch), Z.scale(top - bottom), glass);
      if (j) {
        B(a, -0.048, bottom - 0.047, b, 0.252, bottom + 0.043, ash);
        B(a, -0.08, bottom - 0.026, b, -0.029, bottom + 0.012, bed);
      }
      for (const u of [a + 0.061, b - 0.061]) B(u - 0.017, 0.055, bottom, u + 0.017, 0.176, top, bronze);
      for (const u of [a + pitch / 3, b - pitch / 3]) B(u - 0.009, 0.131, bottom, u + 0.009, 0.152, top, zinc);
      const n = Math.ceil((top - bottom) / 0.258);
      for (let k = 1; k < n; k++)
        face(v(a, 0.128, bottom + ((top - bottom) * k) / n - 0.009), X.scale(pitch), Z.scale(0.018), zinc);
      if (j >= rows - 2) {
        arch(c, -0.024, top - 0.239, pitch * 0.427, 0.182, 0.047, 0.168, ash, 10);
        if (j === rows - 1)
          for (const s of sides)
            chain(
              [
                v(c + s * pitch * 0.411, 0.039, top - 0.267),
                v(c + s * pitch * 0.211, 0.039, top - 0.141),
                v(c + s * pitch * 0.087, 0.039, top - 0.159),
                v(c, 0.039, top - 0.072),
              ],
              0.018,
              bed,
              5,
            );
      }
      if (
        side >= 0 &&
        ((j === 2 && i !== 1) || (i === 1 && [1, 3].includes(j)) || (j === 4 && side === 1 && i === 1))
      )
        badge(c, (bottom + top) * 0.5, pitch * 0.318, (side + i + j) * 0.39);
    }
  }
}
function oriel() {
  const apex = v(689.244, 331.924, 13.044);
  const pts = [[689.51, 329.85], ...d.bay];
  for (let i = 1; i < pts.length; i++) {
    const [x, y] = pts[i - 1],
      [u, t] = pts[i];
    along(x, y, u, t, (w) => {
      const r = w / 2 - 0.174;
      const cut = i === 1 ? [] : [opening(w / 2, r, 3.076, 12.084, 0)];
      stonework(-0.063, w + 0.049, 0.103, 12.681, 621 + i, cut, true, 0.305);
      if (i !== 1) tracery(w / 2, r, 3.076, 12.084, i - 2);
      B(-0.043, -0.081, 0.749, w + 0.059, 0.104, 1.489, ash);
      B(-0.077, -0.14, 1.474, w + 0.1, 0.166, 1.604, bed);
      for (const [z, b, depth, m] of [
        [12.386, 0.093, 0.131, bed],
        [12.471, 0.134, 0.183, light],
        [12.601, 0.117, 0.222, patina],
      ])
        B(-0.114, -depth, z, w + 0.129, 0.217, z + b, m);
      for (const side of [0, w]) {
        B(side - 0.081, -0.094, 1.574, side + 0.081, 0.158, 12.473, ash);
        B(side - 0.039, -0.139, 1.574, side + 0.039, 0.018, 12.413, light);
      }
    });
    const a = v(x, y, 12.706),
      b = v(u, t, 12.706);
    tri(a, b, apex, lead);
    rod(a, apex, 0.037, zinc, 6);
    for (let j = 1; j < 4; j++) rod(a.add(b.sub(a).scale(j / 4)), apex, 0.014, zinc, 4);
  }
  tri(v(689.85, 334.2, 12.706), v(689.51, 329.85, 12.706), apex, lead);
  // The walls stop at the returns. Only the low panelling is continuous.
  B(686.742, 333.977, 1.287, 689.841, 334.148, 12.704, panel);
  B(686.214, 329.731, 1.287, 692.252, 332.811, 1.419, oak);
  B(686.133, 327.946, 0.161, 686.261, 334.501, 12.698, panel);
  for (const y of [330.271, 332.596]) B(687.049, y, 1.398, 690.944, y + 0.437, 1.874, wood);
  B(687.239, 331.057, 2.22, 691.159, 332.135, 2.332, oak);
  for (const x of [687.561, 690.912])
    for (const y of [331.236, 331.967]) turn(x, y, 1.411, 2.244, 0.055, 0.091, wood);
}

function buttress(x) {
  // Each sloped weathering stone returns into the face under the upper stage.
  for (const [lo, hi, r, t] of [
    [0.111, 6.997, 0.427, 0.839],
    [7.152, 10.723, 0.388, 0.529],
    [10.882, 12.497, 0.336, 0.317],
  ]) {
    place(v(x, -t), X, () => stonework(-r, r, lo, hi, Math.round(x * 27), [], true, t + 0.065));
    for (const s of sides)
      place(v(x + r * s, -t * (s > 0 ? 1 : 0)), Y.scale(s), () =>
        stonework(0, t, lo, hi, Math.round(x * 73) + s, [], true, 0.069),
      );
    B(x - r - 0.037, -t - 0.087, hi - 0.061, x + r + 0.037, 0.094, hi + 0.052, bed);
    quad(
      v(x - r - 0.043, -t - 0.092, hi + 0.048),
      v(x + r + 0.043, -t - 0.092, hi + 0.048),
      v(x + r + 0.043, -t + 0.256, hi + 0.321),
      v(x - r - 0.043, -t + 0.256, hi + 0.321),
      light,
    );
    B(x - r, -t + 0.23, hi + 0.023, x + r, 0.061, hi + 0.185, ash);
    for (const s of sides)
      tri(
        v(x + r * s, -t - 0.085, hi + 0.042),
        v(x + r * s, -t + 0.252, hi + 0.044),
        v(x + r * s, -t + 0.252, hi + 0.311),
        ash,
      );
  }
}

function entrance() {
  const w = 2.076;
  place(v(d.door, d.south), Y, () => {
    stonework(-w, w, 0.109, 4.659, 223, [opening(0, 1.021, floor, 3.926, 0)]);
    for (const s of sides) {
      place(v(w * s, s === 1 ? 0 : d.door - wall), Y.scale(s), () =>
        stonework(-0.071, d.door - wall + 0.041, 0.109, 4.661, 783 + s),
      );
      B(s * 0.991, -0.12, floor, s * 1.187, 0.535, 3.928, ash);
      B(s * 1.069, -0.157, floor, s * 1.139, 0.041, 3.917, bed);
      B(s * 1.177, -0.104, 3.156, s * 1.336, 0.134, 3.812, bed);
      B(s * 1.138, -0.191, 3.202, s * 1.374, 0.041, 3.358, light);
      B(s * 1.576, -0.218, 3.438, s * 1.702, -0.033, 3.531, iron);
      lantern(s * 1.649, -0.261, 3.418, false);
      B(s * 0.012, 0.237, floor, s * 1.009, 0.403, 3.914, panel);
      for (const u of [0.063, 0.509, 0.932]) B((u - 0.042) * s, 0.169, floor, (u + 0.042) * s, 0.267, 3.891, wood);
      for (const z of [floor + 0.108, 1.567, 2.176, 2.779, 3.374, 3.852])
        B(s * 0.027, 0.168, z - 0.042, s * 0.986, 0.26, z + 0.043, wood);
      for (const a of [0.128, 0.576])
        for (let j = 0; j < 4; j++) {
          const b = 1.068 + j * 0.6;
          B(a * s, 0.192, b, (a + 0.307) * s, 0.239, b + 0.407, oak);
          B((a + 0.029) * s, 0.184, b + 0.038, (a + 0.279) * s, 0.199, b + 0.368, wood);
        }
      B(s * 0.06, 0.129, 1.737, s * 0.177, 0.175, 2.039, brass);
      pole(s * 0.112, 0.072, 1.813, 1.967, 0.029, brass, 7);
      for (const z of [1.814, 1.968]) rod(v(s * 0.112, 0.069, z), v(s * 0.112, 0.139, z), 0.024, brass, 6);
    }
    spandrel(0, -0.081, 3.349, 1.018, 0.388, 3.953, 0.339, bed);
    arch(0, -0.152, 3.349, 1.017, 0.389, 0.093, 0.364, ash);
    arch(0, -0.168, 3.349, 0.982, 0.347, 0.048, 0.316, light);
    B(-1.241, -0.181, 3.914, 1.241, 0.093, 4.045, ash);
    B(-1.316, -0.236, 4.021, 1.316, 0.092, 4.091, bed);
    B(-0.443, -0.171, 4.078, 0.443, 0.056, 4.904, ash);
    const blue = new M(0x35537a, 0.268);
    B(-0.301, -0.217, 4.337, 0.302, -0.142, 4.817, blue);
    tri(v(-0.302, -0.217, 4.34), v(0, -0.217, 4.181), v(0.302, -0.217, 4.34), blue);
    for (const s of sides)
      chain(
        [
          v(0, -0.242, 4.312),
          v(0.176 * s, -0.242, 4.618),
          v(0.056 * s, -0.242, 4.597),
          v(0.198 * s, -0.242, 4.731),
        ],
        0.023,
        brass,
      );
    B(-0.031, -0.247, 4.248, 0.028, -0.226, 4.756, brass);
    tri(v(-w, 0, 4.653), v(w, 0, 4.653), v(0, 0, 6.619), grey);
    gableBeds(w, 4.656, 6.619);
    for (const s of sides) {
      const tip = v(0, -0.141, 6.681),
        end = v(s * 2.158, -0.141, 4.603);
      slatePlane(tip, end, end.add(Y.scale(2.389)), tip.add(Y.scale(2.389)));
      rod(tip, end, 0.091, ash, 6);
      rod(tip.add(Z.scale(0.046)), end.add(Z.scale(0.046)), 0.066, light, 5);
      B(s * 1.968, -0.088, 4.539, s * 2.189, 2.303, 4.689, patina);
    }
    rod(v(0, -0.165, 6.692), v(0, 2.311, 6.692), 0.08, lead, 7);
  });
}

function terrace() {
  const a = d.south - d.half,
    b = d.north + d.half;
  B(wall, a, 0.113, d.edge, b, floor - 0.041, field);
  for (let i = 0; i < 5; i++)
    for (let j = 0; j < 29; j++) {
      const x = wall + (i * (d.edge - wall)) / 5,
        y = a + ((b - a) * j) / 29;
      B(
        x + 0.004,
        y + 0.003,
        floor - 0.047,
        x + (d.edge - wall) / 5 - 0.003,
        y + (b - a) / 29 - 0.004,
        floor,
        (i + 3 * j) % 7 === 0 ? ash : pale,
      );
    }
  for (const y of [d.south, d.north]) {
    for (let j = 0; j < d.count; j++) {
      const x = diningToe - d.run * j,
        z = d.foot + d.rise * (j + 1);
      B(x - d.run, y - d.half, 0.081, x, y + d.half, z - 0.037, bed);
      for (let i = -1; i <= 1; i++) {
        const u = y + (i * 2 * d.half) / 3;
        B(x - d.run, u - d.half / 3 + 0.004, z - 0.042, x + 0.016, u + d.half / 3 - 0.004, z, ash);
        B(x + 0.009, u - d.half / 3 + 0.004, z - 0.022, x + 0.022, u + d.half / 3 - 0.004, z - 0.004, light);
      }
      for (const s of sides) B(x - d.run, y + s * d.half, 0.088, x, y + s * (d.half + 0.342), z + 0.274, grey);
    }
    for (const s of sides) {
      const t = y + s * (d.half + 0.171);
      const u = v(diningToe + 0.04, t, d.foot + 0.47),
        v1 = v(d.edge - 0.091, t, floor + 0.491);
      rod(u, v1, 0.274, ash, 4);
      rod(u.add(Z.scale(0.13)), v1.add(Z.scale(0.13)), 0.212, light, 4);
      B(d.edge - 0.433, t - 0.213, 0.078, d.edge + 0.088, t + 0.213, 1.742, ash);
      B(d.edge - 0.497, t - 0.265, 1.716, d.edge + 0.154, t + 0.265, 1.831, bed);
      B(d.edge - 0.512, t - 0.273, 1.827, d.edge + 0.164, t + 0.273, 1.882, light);
    }
    for (const t of [diningToe + 0.051, diningToe + 0.578, diningToe + 1.111]) {
      B(t, y - d.half, 0.109, t + 0.521, y + d.half, 0.161, pale);
    }
  }
  const xa = d.edge - 0.181;
  for (const y of [a - 0.111, b + 0.111]) {
    B(wall, y - 0.128, 0.136, xa, y + 0.128, 1.231, grey);
    for (const z of [1.249, 1.756]) B(wall, y - 0.077, z, xa, y + 0.076, z + 0.057, iron);
    for (let i = 0; i <= 27; i++) pole(wall + (i * (xa - wall)) / 27, y, 1.204, 1.795, 0.021, iron, 5);
  }
  const y0 = d.south + d.half + 0.169,
    y1 = d.north - d.half - 0.169;
  const step = (y1 - y0) / 5;
  for (let j = 0; j < 5; j++) {
    const y = y0 + j * step;
    B(xa - 0.164, y, 0.101, xa + 0.192, y + step, 1.021, field);
    B(xa - 0.193, y, 1.017, xa + 0.226, y + step, 1.111, ash);
    B(xa - 0.147, y, 1.705, xa + 0.139, y + step, 1.801, bed);
    B(xa - 0.193, y, 1.799, xa + 0.186, y + step, 1.857, light);
    if (j) {
      B(xa - 0.227, y - 0.233, 1.041, xa + 0.23, y + 0.233, 1.812, ash);
      B(xa - 0.286, y - 0.271, 1.774, xa + 0.281, y + 0.271, 1.876, light);
      if (j !== 2) lantern(xa, y, 1.871, true);
    }
    for (let k = 1; k <= 12; k++) {
      const t = y + 0.144 + ((step - 0.288) * k) / 13;
      for (const [z, h, r, s] of [
        [1.102, 1.189, 0.118, 0.114],
        [1.189, 1.31, 0.077, 0.06],
        [1.31, 1.442, 0.062, 0.097],
        [1.442, 1.557, 0.098, 0.046],
        [1.557, 1.659, 0.047, 0.064],
        [1.659, 1.721, 0.091, 0.106],
      ])
        turn(xa, t, z, h, r, s, ash, 6);
    }
  }
}

export function diningHall() {
  const start = 303.733,
    span = 329.85 - start;
  place(v(wall, start), Y, () => {
    const cuts = [];
    for (let j = 0; j < 6; j++) {
      const x = (span * (j + 0.5)) / 6;
      cuts.push(opening(x, 1.153, 7.134, 11.989, 0));
      tracery(x, 1.153, 7.134, 11.989);
      buttress((j * span) / 6);
      // Oak trusses and a lit pendent seen through the high lights.
      B(x - 2.16, 8.072, 4.086, x + 2.219, 8.219, 12.714, panel);
      B(x - 2.178, 0.391, 6.612, x + 2.183, 8.156, 6.735, wood);
      B(x - 2.173, 0.384, 12.477, x + 2.184, 8.137, 12.736, oak);
      rod(v(x - 2.16, 0.497, 9.821), v(x - 2.16, 3.634, 12.51), 0.173, wood, 5);
      pole(x, 4.244, 9.446, 12.536, 0.019, bronze, 5);
      pole(x, 4.244, 9.297, 9.546, 0.212, lamp, 8);
      turn(x, 4.244, 9.523, 9.767, 0.272, 0.042, bronze);
    }
    stonework(0, span, 0.083, 12.71, 932, cuts);
    B(-0.079, -0.409, 12.461, span + 0.311, 0.471, 12.758, patina);
    B(-0.091, -0.427, 12.536, span + 0.313, -0.339, 12.644, copper);
  });
  entrance();
  oriel();
  terrace();
  place(v(689.85, 334.2), Y, () => {
    elevation(0, 6.051, 0.096, 12.718, 936, [
      opening(2.957, 2.071, 2.153, 5.469, 5, 'hall'),
      opening(1.347, 0.595, 7.598, 9.531, 2),
      opening(4.463, 0.592, 7.598, 9.531, 2),
    ]);
    B(-0.068, -0.251, 12.434, 6.19, 0.465, 12.768, patina);
  });
  // Close the inset return beside the covered passage without a wall
  // across its axis. The north stair hall continues the other side.
  place(v(689.89, 340.25), X.scale(-1), () =>
    elevation(0, 3.398, 0.1, 12.694, 616, [opening(1.652, 0.792, 5.56, 7.463)]),
  );
  place(v(686.49, 340.25), Y, () => elevation(0, 4.065, 0.106, 12.688, 312, [opening(1.781, 0.737, 8.15, 10.316)]));
  place(v(688.432, 342.907), X.scale(-1), () => stonework(0, 1.943, 0.091, 12.624, 301));
}
