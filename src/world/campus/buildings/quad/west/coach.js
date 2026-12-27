// 80 bpNichol Lane. The north and south carriage houses flank an open
// passage. Heights are taken at the eave, not the taller wall dormers.
// East elevations per E.R.A. (2007), Peter Lam (2015), and figure 12
// of the Waterloo lane survey (2022). See docs/quad/west.
import { roofSlate } from '../../../../../engine/materials/masonry.js';
import { B, V, M, X, Y, Z, turn, line, panel, face, quad, stroke, arch, group, red, room, pane,
  glass, concrete } from '../../robarts/sussex-detail.js';
import { ivory, zinc, iron, brass, cut, entry, sign, downlight, intake, sill } from '../../robarts/huron-detail.js';
import { houseWall as wall, sash, pipe, meter, jack, drip, triangle, vent, directions, sheet, hip, segment,
  tar, oak, copper } from './fabric.js';

const clay = red(0x9d5843), tuck = red(0xb06d52), header = red(0x864432);
const aged = red(0x8b513f), brown = red(0x774131), mortar = new M(0xb19478, 0.0214);
const pine = new M(0x262527, 0.0218), wood = new M(0x3b302a, 0.0218);
const teal = new M(0x264457, 0.0218), chalk = new M(0x406071, 0.0218), enamel = new M(0x172e40, 0.32);
const green = new M(0x294439, 0.369), apron = new M(0xa49683, 0.0214);
const slate = new M(0x555458, roofSlate), lead = new M(0x434449, 0.344);
const dark = new M(0x201c20, 0.148), chipped = new M(0xb1a18f, 0.0214);
const bright = new M(0xc4beaf, 0.36), ink = new M(0x1a1a20, 0.16);
const gold = new M(0xf0b027, 0.288), print = new M(0xa42827, 0.28);
const displayPane = new M(0xbabeb5, -8.35);
const south = { w: 7.67, d: 7.27, eave: 4.395, ridge: 6.284 };
const southGable = { x: 4.281, r: 1.434, heel: 5.071, peak: 6.659, m: clay, edge: pine };
const north = { w: 11.689, d: 7.435, eave: 4.575, ridge: 6.88 };
const northGable = { x: 5.594, r: 2.078, heel: 5.346, peak: 7.095, m: aged, edge: teal };
const westGable = { x: 6.065, r: 1.964, heel: 5.203, peak: 6.925, m: aged, edge: teal };

// A slate pitch interrupted by a projecting cross-gable. Valley seams
// terminate on the main slope. Pitches continue over the outer brick
// cheeks without sending an uncut roof through the casement.
function pitch({ w, d, eave, ridge }, g) {
  const half = d * 0.5;
  const z = y => eave + y * (ridge - eave) / half;
  const a = -0.116, b = w + 0.116, f = -0.128;
  function cover(l, r, u, v, m, t = 0) {
    quad(new V(l, u, z(u) + t), new V(r, u, z(u) + t), new V(r, v, z(v) + t), new V(l, v, z(v) + t), m);
  }
  const edges = g ? [[a, g.x - g.r], [g.x + g.r, b]] : [[a, b]];
  for (const [l, r] of edges) {
    cover(l, r, f, half, slate);
    B(l, f, z(f) - 0.121, r, 0.097, z(f), green);
    line(l, f - 0.028, z(f) - 0.063, r, f - 0.028, z(f) - 0.063, 0.063, copper, 7);
  }
  const n = Math.ceil((half - f) / 0.305);
  for (let i = 1; i < n; ++i) {
    const u = f + (half - f) * i / n;
    for (const [l, r] of edges) {
      cover(l, r, u, u + 0.023, tar, 0.009);
      for (let x = l + 0.271 * (i % 2 + 1); x < r - 0.021; x += 0.542)
        cover(x - 0.008, x + 0.008, u - 0.279, u - 0.007, lead, 0.006);
    }
  }
  for (const x of [a, b]) {
    line(x, f, z(f), x, half, ridge, 0.079, lead, 5);
    const p = new V(x, f, z(f) - 0.097), q = new V(x, half, ridge - 0.097);
    face(p, q.sub(p), Z.scale(0.12), pine);
    face(q, p.sub(q), Z.scale(0.12), pine);
  }
  if (!g) return;
  const { x, r, heel, peak, m, edge } = g;
  const hit = Math.min(half, half * (heel - eave) / (ridge - eave));
  // The intersecting dormer is slightly taller than the main roof.
  // Enclose the short, stepped cap where the ridges meet.
  const centre = new V(x, -0.179, peak);
  const tail = new V(x, half + 0.029, peak);
  triangle(x, 0, heel, r, peak - heel, m);
  for (const k of directions) {
    const flank = x + k * r;
    const lower = new V(flank, 0, eave - 0.072), upper = new V(flank, 0, heel);
    const meet = new V(flank, hit + 0.06, heel);
    if (k < 0) quad(lower, upper, meet, meet, m);
    else quad(lower, meet, upper, upper, m);
    const tip = new V(flank + k * 0.114, centre.y, heel - 0.063);
    const join = new V(tip.x, hit, tip.z);
    if (k > 0) quad(tip, join, tail, centre, slate);
    else quad(centre, tail, join, tip, slate);
    // Roof backfill beyond the valley (seen when looking down the lane).
    const end = new V(flank, half, ridge);
    const apex = new V(x, half, ridge);
    if (k > 0) {
      quad(meet, end, apex, apex, slate);
      quad(meet, apex, tail, tail, lead);
    } else {
      quad(apex, end, meet, meet, slate);
      quad(tail, apex, meet, meet, lead);
    }
    for (let j = 1; j <= 6; ++j) {
      const p = centre.add(tip.sub(centre).scale(j / 7));
      const q = tail.add(join.sub(tail).scale(j / 7));
      line(p.x, p.y, p.z + 0.005, q.x, q.y, q.z + 0.005, 0.014, tar, 4);
    }
    line(join.x, join.y, join.z + 0.036, tail.x, tail.y, tail.z, 0.058, lead);
    stroke(tip.x, -0.182, tip.z - 0.052, x, peak - 0.052, 0.178, edge, 0.203);
    stroke(tip.x, -0.211, tip.z + 0.013, x, peak + 0.013, 0.06, lead, 0.045);
    B(tip.x - 0.052, -0.215, tip.z - 0.134, tip.x + 0.052, hit + 0.069, tip.z, edge);
  }
  line(x, -0.219, peak, x, half + 0.074, peak, 0.073, lead);
}
function roof(s, front, back) {
  pitch(s, front);
  turn(s.w, s.d, 2, () => pitch(s, back));
  line(-0.143, s.d / 2, s.ridge, s.w + 0.143, s.d / 2, s.ridge, 0.083, lead, 7);
}
function ventTower() {
  const x = 1.858, y = south.d / 2, r = 0.447, b = 6.274;
  B(x - r, y - r, 5.992, x + r, y + r, b + 0.871, pine);
  B(x - r - 0.043, y - r - 0.043, b - 0.075, x + r + 0.043, y + r + 0.043, b + 0.071, lead);
  for (let j = 0; j < 4; ++j) turn(x, y, j, () => {
    for (const k of directions) B(k * (r - 0.051) - 0.044, -r - 0.054, b,
      k * (r - 0.051) + 0.044, -r + 0.031, b + 0.846, zinc);
    for (let q = 0; q < 6; ++q) {
      const z = b + 0.112 + 0.124 * q;
      face(new V(-r + 0.074, -r - 0.09, z), X.scale(2 * r - 0.148), new V(0, 0.083, 0.092), zinc);
      drip(-r + 0.074, r - 0.074, -r - 0.057, z - 0.009, 0.039, 0.017, bright);
    }
  });
  hip(x - 0.583, x + 0.583, y - 0.583, y + 0.583, 7.206, 7.878,
    x, x, y, y, slate, slate, lead, 0.163);
  line(x, y, 7.799, x, y, 8.321, 0.029, lead, 8, 0.009);
  line(x, y, 7.917, x, y, 8.013, 0.099, copper, 8, 0.047);
}

// Gold hanging board and the two-colour ornamental Coach House monogram.
// Work in the plane of each face. The arm and chain eyes are separate.
function board() {
  const x = 5.781;
  B(x - 0.022, -0.089, 2.873, x + 0.024, 0.01, 4.391, iron);
  B(x - 0.028, -1.068, 4.332, x + 0.028, 0.011, 4.382, iron);
  line(x, -0.055, 4.038, x, -0.491, 4.358, 0.014, iron);
  for (const v of [-0.879, -0.308]) line(x, v, 4.164, x, v, 4.363, 0.009, zinc);
  B(x - 0.021, -1.019, 3.344, x + 0.021, -0.169, 4.197, gold);
  for (const k of directions) turn(x + k * 0.024, -0.593, k > 0 ? 1 : 3, () => {
    function trace(points, r = 0.032) {
      for (let j = 1; j < points.length; ++j) {
        const [a, b] = points[j - 1], [c, d] = points[j];
        stroke(a, -0.009, 3.765 + b, c, 3.765 + d, r, print);
      }
    }
    for (const [x, r, ry, a, b] of [[0, 0.229, 0.277, 0.39, 5.937], [-0.101, 0.154, 0.14, 0.01, 5.314],
      [0.053, 0.13, 0.215, -0.973, 3.184]]) {
      trace(Array.from({ length: 21 }, (_, i) => {
        const t = a + (b - a) * i / 20;
        return [x + r * Math.cos(t), ry * Math.sin(t)];
      }), 0.026);
    }
    trace([[-0.254, 0.305], [0.159, -0.242], [0.198, -0.301], [0.155, -0.283]]);
    trace([[-0.204, -0.293], [-0.134, -0.237], [-0.056, 0.05], [-0.021, 0.254], [0.193, 0.333]]);
    trace([[-0.133, 0.158], [0.312, 0.281], [0.313, 0.162], [0.058, 0.097], [-0.132, 0.141]], 0.033);
    trace([[0.115, 0.16], [0.134, -0.214], [0.074, -0.246]]);
  });
}

function books(a, v, z, colours) {
  // Jackets projected off the display ledge in the old door glazing.
  for (const [i, colour] of colours.entries()) {
    const x = a + 0.186 * i, h = i === 1 ? 0.254 : 0.228;
    const m = new M(colour, 0.184);
    const u = new V(0.158, -0.024), t = new V(0, 0.041, h);
    const p = new V(x, v, z);
    face(p, u, t, m);
    face(p.add(u), Y.scale(0.025), t, ivory);
    face(p.add(t), u, Y.scale(0.021), ivory);
    face(p.add(t.scale(0.71)).add(X.scale(0.017)).sub(Y.scale(0.004)),
      u.scale(0.78), t.scale(0.065), i === 1 ? wood : ivory);
    face(p.add(t.scale(0.315)).add(X.scale(0.033)).sub(Y.scale(0.005)),
      u.scale(0.521), t.scale(0.28), i === 1 ? teal : oak);
  }
}
function fan(x, y, z, size) {
  B(x - size, y - 0.451, z, x + size, y + 0.083, z + 0.534, bright);
  for (const k of directions) {
    B(x + k * (size - 0.132) - 0.094, y - 0.455, z + 0.026,
      x + k * (size - 0.132) + 0.094, y - 0.45, z + 0.511, zinc);
    for (let i = 0; i < 12; i++) {
      const u = x + k * (size - 0.132);
      panel(u - 0.091, u + 0.091, y - 0.459, z + 0.042 + i * 0.039, z + 0.052 + i * 0.039, pine);
    }
    turn(x + k * size, y - 0.148, k > 0 ? 1 : 3, () => intake(0, 0, z + 0.052, 0.312, 0.431, zinc));
  }
  B(x - size, y - 0.409, z - 0.035, x + size, y + 0.085, z, wood);
}
function display(x, w, count, head, first) {
  const l = x - w / 2, r = x + w / 2, base = first ? 1.302 : 1.406;
  const unit = w / count;
  const opening = cut(x, w, base, head, { trim: pine, depth: 0.104 });
  room(opening, first ? 801 : 803, 0.151, first ? 2.084 : 1.77, 'library');
  pane(opening, 0.129, displayPane);
  B(l - 0.092, -0.061, head - 0.099, r + 0.091, 0.151, head + 0.067, pine);
  B(l - 0.062, -0.049, base - 0.044, r + 0.06, 0.245, base + 0.022, pine);
  B(l, 0.128, base - 0.086, r, 0.406, base + 0.027, oak);
  for (let i = 0; i <= count; i++) {
    const u = l + i * unit, split = i === count / 2, t = split ? 0.068 : 0.029;
    B(u - t, -0.033, 0.112, u + t, 0.112, head, pine);
    if (i === count) continue;
    B(u + 0.013, -0.012, 0.121, u + unit - 0.013, 0.102, base, pine);
    panel(u + 0.046, u + unit - 0.046, -0.017, 0.163, 0.92, dark);
    B(u + 0.029, -0.027, 0.921, u + unit - 0.029, 0.086, 0.958, pine);
  }
  const slots = first ? [[0, 0x456663, 0xe5dec9], [1, 0x212527], [3, 0x66728b, 0x965538],
    [6, 0xa88273, 0xb5ccd0], [7, 0x83566d, 0xe6e4c8], [8, 0x637987], [9, 0xcdc4ab, 0xd1bf93]] :
    [[1, 0xc9b598], [3, 0x764056, 0xd5ccb9], [5, 0x9e905c], [6, 0xe2d3b8, 0xb5cdd8], [7, 0xc8d0d1]];
  for (const [i, ...colours] of slots) books(l + i * unit + 0.099, 0.18, base + 0.029, colours);
  if (first) {
    fan(l + unit * 3.829, -0.014, head - 0.649, 0.316);
    B(l + unit * 6.145, -0.057, 1.016, l + unit * 6.891, -0.022, 1.176, brass);
    panel(l + unit * 6.196, l + unit * 6.833, -0.064, 1.096, 1.137, dark);
    sign('80', l + unit * 7.495, -0.038, 0.988, 0.278, 0.243, brass);
  }
  downlight(l + 0.732 * w, 0.683, head + 0.095, 1.94, 1.375);
}

function openSash() {
  const { x } = southGable, rad = 0.786, bottom = 3.047, h = 5.126, mid = 3.973;
  const l = x - rad, r = x + rad;
  for (const u of [l, r]) B(u - 0.047, -0.059, bottom - 0.064, u + 0.047, 0.266, h, pine);
  B(l - 0.061, -0.049, h - 0.064, r + 0.058, 0.211, h + 0.036, pine);
  B(l - 0.071, -0.078, bottom - 0.111, r + 0.072, 0.556, bottom, header);
  B(l, -0.047, bottom, r, 0.138, bottom + 0.067, pine);
  B(l, -0.074, mid - 0.1, r, 0.106, mid - 0.011, pine);
  B(l, -0.092, mid - 0.027, r, 0.116, mid + 0.018, dark);
  // Eight turned balusters with spindle necks in the former hay loft.
  for (let j = 1; j <= 8; j++) {
    const u = l + 2 * rad * j / 9;
    line(u, -0.012, bottom + 0.019, u, -0.012, mid - 0.061, 0.035, pine, 5);
    for (const z of [bottom + 0.151, mid - 0.277]) {
      line(u, -0.012, z, u, -0.012, z + 0.067, 0.061, pine, 6, 0.038);
      line(u, -0.012, z + 0.067, u, -0.012, z + 0.107, 0.036, pine, 6, 0.051);
    }
  }
  const opening = cut(x, rad * 2, bottom, h);
  room(opening, 180, 0.163, 1.633, 'library');
  B(l, 1.104, 4.611, r, 1.701, 4.647, oak);
  books(l + 0.251, 1.317, 4.651, [0x825139, 0xe0d2b1, 0x92704c, 0x5b7146, 0x715456]);
  jack(x, 0, h + 0.018, 1.605, header, null, 0.275);
  B(l, 0.303, 3.893, r, 0.709, 3.959, oak);
  books(l + 0.23, 0.365, 3.96, [0x7d783d, 0xd2c29d]);
  for (const k of directions) {
    const u = x + k * (rad - 0.059);
    segment(u, -0.077, u + k * 0.192, -0.782, w => {
      for (const z of [mid + 0.034, h - 0.134]) B(-0.02, -0.027, z, w + 0.02, 0.031, z + 0.057, pine);
      for (const v of [0, w]) B(v - 0.028, -0.037, mid + 0.042, v + 0.027, 0.035, h - 0.094, pine);
      panel(0, w, 0, mid + 0.091, h - 0.132, glass);
      face(new V(w, 0.004, mid + 0.091), X.scale(-w), Z.scale(h - mid - 0.223), glass);
      B(w - 0.083, -0.059, 4.439, w, 0.057, 4.477, brass);
    });
  }
}

function historicArch() {
  // The original carriage entrance was bricked up above the flat beam.
  const point = (q, upper) => new V(1.927 + (upper ? 1.585 : 1.478) * q,
    -0.029, 2.795 - 0.177 * q * q + (upper ? 0.326 : 0));
  for (let j = 0; j < 27; ++j) {
    const l = (j + 0.064) * 2 / 27 - 1, r = (j + 0.948) * 2 / 27 - 1;
    quad(point(l, false), point(r, false), point(r, true), point(l, true), j % 5 === 1 ? brown : header);
  }
}
function press(x, y) {
  // Hand-set paper feeder, drum, rollers and inclined platen, behind glass.
  B(x - 0.53, y, 0.131, x + 0.561, y + 0.672, 0.951, teal);
  for (const k of directions) {
    const u = x + k * 0.457;
    B(u - 0.078, y - 0.054, 0.652, u + 0.078, y + 0.619, 1.422, green);
    line(u, y + 0.245, 1.195, u + k * 0.156, y + 0.245, 1.195, 0.284, iron, 10);
  }
  for (const [v, z, r, m] of [[0.279, 1.276, 0.202, zinc], [0.109, 1.371, 0.084, iron],
    [0.132, 1.496, 0.046, ochre], [0.457, 1.489, 0.071, bright]])
    line(x - 0.461, y + v, z, x + 0.46, y + v, z, r, m, 9);
  face(new V(x - 0.501, y - 0.109, 1.212), X.scale(0.999), new V(0, 0.433, 0.613), green);
  face(new V(x - 0.262, y + 0.044, 1.454), X.scale(0.498), new V(0, 0.216, 0.301), ivory);
}
const ochre = new M(0x994c37, 0.0218);

function southFront() {
  const { w, eave } = south, g = southGable;
  const tx = 3.407, tw = 5.597;
  wall(0, w, 0.062, 2.846, clay,
    [cut(tx, tw, 0.114, 2.515, { empty: true })], 80);
  panel(0, g.x - g.r, 0, 2.846, eave, aged);
  panel(g.x + g.r, w, 0, 2.846, eave, clay);
  // The lintel reaches slightly above the dormer heel.
  wall(g.x - g.r, g.x + g.r, 2.846, g.heel, clay,
    [cut(g.x, 1.578, 3.031, 5.041, { empty: true })], 81);
  display(tx, tw, 10, 2.515, true);
  historicArch();
  openSash();
  board();
  intake(7.019, 0, 1.731, 0.735, 0.622, zinc);
  fan(7.049, -0.111, 1.794, 0.342);
  jack(7.039, 0, 2.413, 0.762, header, null, 0.282);
  for (const [l, r, high] of [[0.016, 0.548, 1.224], [6.219, 7.152, 0.791], [7.156, w, 1.158]])
    quad(new V(l, -0.017, 0.064), new V(r, -0.017, 0.064), new V(r, -0.017, high - 0.11),
      new V(l, -0.017, high), chipped);
  pipe(0.102, -0.043, 0.228, 4.314, green, 0.061);
  for (const [l, r, z] of [[4.841, 5.199, 2.872], [4.681, 4.858, 2.777], [5.332, 5.55, 2.971],
    [3.038, 3.344, 2.752], [4.521, 4.809, 2.681], [6.397, 6.708, 3.042], [6.631, 6.967, 3.12]])
    panel(l, r, -0.022, z, z + 0.083, tuck);
}
function southBack() {
  const { w, eave } = south;
  const x = 1.889, l = x - 0.568, r = x + 0.568;
  wall(0, w, 0.062, eave, aged, [
    cut(x, 1.136, 0.142, 2.437, { empty: true }),
    cut(5.068, 2.299, 0.167, 2.586, { trim: wood, sill: pine, count: 4, grid: 4, split: 1.318, room: 2.214 }),
  ], 89);
  B(l - 0.046, -0.121, 0.069, r + 0.046, 0.313, 0.167, concrete);
  for (const u of [l, r]) B(u - 0.044, -0.028, 0.166, u + 0.044, 0.223, 2.45, wood);
  B(l - 0.046, -0.034, 2.34, r + 0.046, 0.229, 2.453, wood);
  wall(l, r, 0.161, 2.404, pine, [x - 0.221, x + 0.221].map(u =>
    cut(u, 0.307, 1.001, 2.014, { rise: 0.145, arch: pine, trim: wood, sill: wood,
      depth: 0.067, bar: 0.031, split: 0, room: 1.405 })), 87, 0.109);
  for (const u of [x - 0.228, x + 0.228]) {
    B(u - 0.172, 0.062, 0.246, u + 0.172, 0.117, 0.807, wood);
    panel(u - 0.126, u + 0.126, 0.052, 0.301, 0.747, pine);
  }
  line(r - 0.114, 0.118, 1.023, r - 0.114, -0.023, 1.023, 0.047, brass, 8);
  jack(x, 0, 2.448, 1.199, header, null);
  jack(5.068, 0, 2.59, 2.307, header, null, 0.296);
  press(5.095, 0.766);
  B(2.993, -0.065, 1.168, 3.506, 0.013, 1.348, brass);
  B(2.937, -0.11, 1.345, 3.54, 0.021, 1.402, pine);
  downlight(x, -0.186, 2.83, 2.762, 2.226);
  B(x - 0.055, -0.212, 2.813, x + 0.055, 0.01, 2.865, lead);
  pipe(w - 0.131, -0.031, 0.243, eave, green);
}
function southEnds() {
  const { w, d, eave, ridge } = south;
  turn(0, d, 3, () => {
    wall(0, d, 0.107, eave, aged,
      [sash(4.372, 0.831, 3.482, 0.783, 2, wood, { grid: 2, split: 0 })], 85);
    triangle(d / 2, 0, eave, d / 2, ridge - eave, mortar);
    for (const k of directions)
      stroke(k < 0 ? 0 : d, -0.049, eave, d / 2, ridge, 0.213, brown);
    B(2.049, -0.211, 3.317, 2.368, 0.01, 5.306, chipped);
    line(2.008, -0.099, 3.224, 2.008, -0.099, 5.422, 0.058, zinc);
    line(0.397, -0.115, 3.819, 5.429, -0.115, 3.819, 0.02, lead);
  });
  turn(w, 0, 1, () => {
    wall(0, d, 0.066, eave, aged, [sash(5.691, 0.709, 1.225, 1.063, 2, iron, { grid: 2 })], 88);
    triangle(d / 2, 0, eave, d / 2, ridge - eave, clay);
    B(0, -0.033, 0.071, d, 0.146, 0.773, chipped);
    downlight(3.983, -0.553, 2.689, 2.64, 2.703);
  });
}
function printing() {
  group('巷道印刷所南马房 · Coach House Books South');
  turn(386.35, 512.56, 1, () => {
    southFront();
    turn(south.w, south.d, 2, southBack);
    southEnds();
    roof(south, southGable);
    ventTower();
  });
}

// The four glazed leaves and repaired central pair of the north stable
// still hang from the exterior rail. The press notice is on leaf two.
function sliding() {
  const l = 0.881, r = 5.239, w = (r - l) / 5;
  const windows = [];
  for (const i of [0, 1, 3, 4]) windows.push(cut(l + (i + 0.5) * w, 0.619, 1.776, 2.529,
    { trim: teal, sill: teal, depth: 0.051, count: i === 1 ? 1 : 3, split: i === 1 ? 0 : 2.134,
      bar: 0.036, use: i === 1 ? 'library' : 'residential', room: 1.176 }));
  wall(l, r, 0.121, 2.718, teal, windows, 83, 0.033);
  for (let i = 0; i < 5; ++i) {
    const x = l + w * i;
    for (let j = 1; j < 8; ++j) {
      const u = x + j * w / 8;
      panel(u - 0.008, u + 0.009, 0.018, 0.185, i === 2 ? 2.668 : 1.768, enamel);
    }
    B(x - 0.052, -0.036, 0.164, x + 0.052, 0.067, 2.696, teal);
    for (const z of [0.447, 1.736, 2.597]) {
      if (i === 2 && z < 2) continue;
      B(x + 0.044, -0.021, z - 0.042, x + w - 0.042, 0.092, z + 0.046, teal);
      for (const v of [0.094, w - 0.099]) line(x + v, -0.029, z, x + v, -0.051, z, 0.015, zinc, 5);
    }
  }
  B(l - 0.083, -0.074, 0.111, l + 2 * w, 0.015, 0.569, teal);
  B(l + w * 3, -0.054, 0.122, r, 0.018, 0.264, teal);
  for (const x of [l, l + w * 3, l + w * 4, r]) {
    for (const z of [0.387, 1.757, 2.592]) {
      B(x - 0.089, -0.074, z - 0.031, x + 0.083, 0.088, z + 0.045, enamel);
      line(x, -0.104, z - 0.091, x, -0.104, z + 0.118, 0.03, zinc);
    }
  }
  const x = l + w * 1.47;
  B(x - 0.322, -0.108, 1.305, x + 0.322, -0.061, 1.789, ivory);
  sign('COACH', x, -0.116, 1.666, 0.429, 0.077, ink);
  sign('HOUSE', x, -0.116, 1.522, 0.437, 0.078, ink);
  sign('PRESS', x + 0.034, -0.116, 1.378, 0.335, 0.074, ink);
  panel(x - 0.221, x - 0.149, -0.118, 1.404, 1.418, ink);
  for (const k of directions) stroke(x - 0.187, -0.117, 1.41 + k * 0.029, x - 0.222, 1.414, 0.014, ink);
}
function crossBuck() {
  const l = 5.619, h = 2.658, width = 1.496;
  for (let i = 0; i < 2; ++i) {
    const a = l + i * width, b = a + width;
    B(a, 0.014, 0.141, b, 0.148, h, teal);
    for (let j = 1; j < 13; ++j) {
      const u = a + width * j / 13;
      panel(u - 0.008, u + 0.006, 0.005, 0.184, h, enamel);
    }
    for (const x of [a + 0.051, b - 0.051]) B(x - 0.05, -0.062, 0.133, x + 0.05, 0.045, h, teal);
    for (const z of [0.192, h - 0.051]) B(a, -0.054, z - 0.052, b, 0.012, z + 0.052, chalk);
    stroke(a + 0.074, -0.063, 0.218, b - 0.079, h - 0.079, 0.115, teal, 0.079);
    stroke(b - 0.074, -0.083, 0.218, a + 0.079, h - 0.079, 0.115, teal, 0.102);
    for (const z of [0.442, 2.462]) {
      const x = i ? b : a;
      B(x - 0.128, -0.081, z - 0.048, x + 0.132, 0.026, z + 0.048, enamel);
      line(x, -0.097, z - 0.109, x, -0.097, z + 0.111, 0.029, zinc);
    }
  }
  B(l + width - 0.166, -0.115, 1.367, l + width + 0.272, 0, 1.448, zinc);
  line(l + width + 0.116, -0.137, 1.317, l + width + 0.116, -0.137, 1.442, 0.048, brass, 5);
}
function northFront() {
  const { w, eave } = north, g = northGable;
  wall(0, w, 0.057, 2.908, aged,
    [cut(3.055, 4.363, 0.11, 2.718, { empty: true }),
      cut(7.113, 3.004, 0.11, 2.675, { empty: true }),
      entry(9.297, 1.029, 0.166, 2.627, { trim: teal, grid: 3, split: 1.635, wood: true, depth: 0.125, room: 1.717 })], 91);
  sliding();
  crossBuck();
  for (const [l, r] of [[0.691, 5.311], [5.486, 10.603]]) {
    B(l, -0.082, 2.669, r, 0.086, 2.898, teal);
    B(l - 0.043, -0.106, 2.827, r + 0.073, -0.07, 2.877, chalk);
    for (const x of [l + 0.126, r - 0.124]) {
      B(x - 0.064, -0.135, 2.553, x + 0.063, -0.055, 3.053, enamel);
      line(x, -0.104, 2.94, x, -0.157, 2.94, 0.036, zinc);
    }
  }
  B(9.807, -0.043, 0.129, 10.48, 0.066, 2.672, teal);
  for (let i = 1; i <= 5; ++i) panel(9.797 + i * 0.117, 9.812 + i * 0.117, -0.055, 0.165, 2.68, enamel);
  B(8.793, 0.014, 0.173, 9.796, 0.106, 1.581, teal);
  for (const x of [8.918, 9.368]) for (const z of [0.309, 0.966]) {
    panel(x, x + 0.342, 0.002, z, z + 0.505, enamel);
    B(x + 0.034, -0.022, z + 0.029, x + 0.305, 0.01, z + 0.483, teal);
  }
  line(9.714, -0.116, 1.194, 9.714, 0.016, 1.194, 0.043, brass);
  for (const [a, b, t] of [[0, 0.739, 1.826], [5.258, 5.548, 1.598], [10.495, w, 1.318]])
    quad(new V(a, -0.014, 0.066), new V(b, -0.014, 0.066), new V(b, -0.014, t), new V(a, -0.014, t - 0.197), chipped);
  wall(0, g.x - g.r, 2.908, eave, aged, [
    sash(1.119, 0.738, 3.603, 0.636, 2, teal, { split: 0, room: 0.864 })], 92);
  panel(g.x + g.r, w, 0, 2.908, eave, aged);
  const a = g.x - 0.844, b = g.x + 0.879;
  wall(g.x - g.r, g.x + g.r, 2.908, g.heel, aged, [
    cut(a, 1.29, 3.055, 5.013, { rise: 0.176, trim: teal, arch: brown, split: 3.952, count: 2,
      bar: 0.076, depth: 0.173, room: 1.703, use: 'library' }),
    cut(b, 1.273, 3.041, 5.028, { rise: 0.169, trim: teal, arch: brown, split: 4.021, count: 2,
      bar: 0.068, depth: 0.185, room: 1.544, use: 'library' }),
  ], 93);
  B(a - 0.613, 0.079, 3.069, a + 0.616, 0.148, 3.929, teal);
  for (let j = 1; j < 15; j++) {
    const x = a - 0.614 + j * 1.228 / 15;
    panel(x - 0.007, x + 0.008, 0.065, 3.089, 3.946, enamel);
  }
  for (const x of [a, b]) {
    drip(x - 0.696, x + 0.696, 0, 2.994, 0.11, 0.059, enamel);
    for (const k of directions) B(x + 0.579 * k - 0.043, 0.038, 3.058, x + 0.579 * k + 0.043, 0.181, 5.041, teal);
  }
  line(5.427, -0.122, 0.161, 5.427, -0.122, 6.379, 0.028, bright);
  line(5.429, -0.122, 5.791, 5.429, -0.336, 5.847, 0.028, zinc);
  downlight(5.429, -0.339, 5.854, 4.826, 4.012);
  meter(10.937, -0.042, 1.786);
  pipe(11.464, -0.016, 0.236, 4.506, green, 0.073);
}
function northBack() {
  const { w, eave } = north, g = westGable;
  wall(0, w, 0.073, 2.916, clay, [sash(2.436, 2.029, 0.931, 1.517, 3, pine,
    { grid: 3, room: 1.781 }), sash(5.46, 1.632, 1.19, 1.267, 3, pine, { grid: 3, split: 0, drape: 'reed' }),
    entry(9.472, 1.143, 0.171, 2.551, { trim: teal, wood: true, split: 2.073, count: 1, depth: 0.179 })], 96);
  for (const u of [9.472, 2.436, 5.46])
    jack(u, 0, u > 9 ? 2.554 : 2.461, u > 9 ? 1.14 : u < 3 ? 2.036 : 1.638, header, null);
  B(8.978, 0.095, 0.198, 9.976, 0.133, 2.001, teal);
  for (const u of [9.241, 9.703]) for (const [l, h] of [[0.341, 0.962], [1.077, 1.857]]) {
    B(u - 0.184, 0.06, l, u + 0.184, 0.127, h, enamel);
    panel(u - 0.132, u + 0.132, 0.049, l + 0.068, h - 0.071, teal);
  }
  B(8.89, 0.125, 2.067, 10.057, 0.137, 2.132, teal);
  panel(0, g.x - g.r, 0, 2.916, eave, clay);
  panel(g.x + g.r, w, 0, 2.916, eave, clay);
  wall(g.x - g.r, g.x + g.r, 2.916, g.heel, aged,
    [sash(6.091, 2.305, 3.318, 1.556, 4, teal, { rise: 0.175, arch: header, grid: 3, use: 'library' })], 99);
  pipe(0.173, 0, 0.298, 4.546, green);
  meter(8.612, 0, 1.531);
  press(2.361, 0.781);
}
function northEnds() {
  const { w, d, eave, ridge } = north;
  turn(0, d, 3, () => {
    wall(0, d, 0.071, eave, aged, [sash(1.147, 0.675, 1.432, 1.073, 1, teal, { grid: 3 })], 92);
    triangle(d / 2, 0, eave, d / 2, ridge - eave, aged);
    B(0, -0.042, 0.069, d, 0.102, 0.864, chipped);
  });
  turn(w, 0, 1, () => {
    wall(0, d, 0.071, eave, aged, [
      sash(2.671, 1.371, 1.14, 1.461, 2, teal, { drape: 'slat', grid: 3 }),
      sash(4.863, 1.313, 1.133, 1.452, 2, teal, { grid: 3, use: 'library' }),
      sash(3.84, 1.208, 3.532, 0.802, 2, teal, { split: 0 })], 97);
    triangle(d / 2, 0, eave, d / 2, ridge - eave, aged);
    intake(3.911, 0, 5.024, 0.873, 0.551);
    jack(2.671, 0, 2.619, 1.38, brown, null);
    jack(4.863, 0, 2.617, 1.275, brown, null);
    pipe(7.268, -0.035, 0.213, 4.455, green);
    B(0, -0.031, 0.077, d, 0.073, 0.367, mortar);
  });
}
function bridge() {
  // The suspended passage is timber. There is no infill at grade.
  const a = 380.153, b = 384.526, y = 520.181, v = 521.632;
  B(a, y, 2.734, b, v, 4.522, wood);
  for (const x of [a + 0.131, b - 0.131]) B(x - 0.102, y, 2.53, x + 0.102, v, 2.809, pine);
  B(a - 0.097, y, 4.473, b + 0.098, v, 4.582, tar);
  for (const x of [a, b]) {
    const k = x === a ? -1 : 1;
    for (let i = 0; i < 12; i++) {
      const z = 2.775 + 0.142 * i;
      B(x - 0.016, y, z, x + 0.018, v, z + 0.132, k < 0 ? wood : pine);
    }
    for (const u of [y + 0.068, v - 0.073]) B(x - 0.057, u - 0.057, 2.704, x + 0.055, u + 0.061, 4.536, pine);
  }
  B(378.591, y - 0.033, 0.063, 387.413, v + 0.034, 0.137, concrete);
  B(385.696, 498.221, 0.059, 387.414, 533.898, 0.135, apron);
  B(378.335, 498.217, 0.06, 385.698, 498.774, 0.13, apron);
  B(378.471, 533.23, 0.064, 385.692, 533.885, 0.13, apron);
  B(378.582, 498.688, 0.069, 379.728, 533.25, 0.13, apron);
  for (const u of [500.417, 504.519, 507.654, 510.441, 512.523, 515.984, 519.385, 523.484, 527.905, 531.276]) {
    const p = new V(385.735, u, 0.139);
    face(p, new V(1.664, 0.041), new V(0, 0.016), mortar);
  }
}
function pressHouse() {
  group('巷道印刷所北马房与过街连廊 · Coach House Press North');
  turn(386.209, 521.58, 1, () => {
    northFront();
    turn(north.w, north.d, 2, northBack);
    northEnds();
    roof(north, northGable, westGable);
  });
  bridge();
}
function annex() {
  group('原马房改建的书室及南端平房 · Coach House Bindery and South Addition');
  // The west wall steps out behind the single-storey, altered coach
  // house. Keep the north edge attached to the old stable.
  turn(385.864, 506.413, 1, () => {
    const w = 6.147, d = 6.287;
    wall(0, w, 0.071, 3.193, aged, [cut(3.243, 5.122, 0.106, 2.491, { empty: true })], 101);
    display(3.243, 5.122, 8, 2.491, false);
    B(0.089, -0.132, 2.537, 6.084, 0.059, 2.892, pine);
    face(new V(-0.083, -0.307, 2.759), X.scale(6.341), new V(0, 0.351, 0.419), lead);
    B(-0.083, -0.334, 2.686, 6.259, -0.064, 2.791, green);
    pipe(0.132, -0.044, 0.254, 2.709, green);
    line(5.277, -0.379, 2.793, 5.277, -0.379, 3.153, 0.043, ivory);
    line(5.277, -0.379, 3.153, 5.277, -0.192, 3.188, 0.043, ivory);
    turn(w, d, 2, () => {
      wall(0, w, 0.063, 3.193, aged, [
        entry(1.528, 1.16, 0.155, 2.449, { wood: true, trim: pine, split: 2.056 }),
        sash(4.452, 1.879, 1.304, 1.102, 3, pine, { drape: 'closed' })], 103);
      meter(2.786, 0, 1.168);
      intake(5.526, 0, 0.411, 0.817, 0.501);
      B(0.013, -0.122, 2.956, w, 0.076, 3.273, lead);
    });
    sheet(-0.048, w + 0.029, 0, d + 0.051, 3.201, tar, 1.183, lead);
    B(1.131, 3.396, 3.189, 2.309, 4.626, 3.414, zinc);
    hip(1.103, 2.333, 3.353, 4.663, 3.461, 3.624, 1.43, 2.013, 3.708, 4.304,
      bright, new M(0xb0bcc1, 0.51), bright, 0);
    vent(4.776, 1.621, 3.191, 0.394, 0.124);
  });
  turn(385.813, 498.735, 1, () => {
    const w = 7.678, d = 7.006;
    wall(0, w, 0.068, 3.056, apron, [
      entry(1.093, 1.109, 0.138, 2.497, { wood: true, trim: green, split: 1.944 }),
      cut(4.713, 4.916, 0.133, 2.524, { empty: true })], 104);
    B(2.185, 0.09, 0.104, 7.232, 0.164, 2.58, pine);
    for (let i = 0; i < 2; ++i) {
      const l = 2.26 + 2.46 * i;
      for (let j = 0; j < 21; ++j) B(l + j * 0.117, 0.059, 0.154, l + j * 0.117 + 0.105, 0.107, 2.489, green);
      for (const z of [0.212, 2.231]) B(l, 0.027, z, l + 2.444, 0.089, z + 0.161, green);
      for (const u of [l + 0.081, l + 2.372]) B(u - 0.061, 0, 0.154, u + 0.061, 0.104, 2.49, green);
    }
    B(4.462, -0.067, 1.301, 4.939, 0.09, 1.383, zinc);
    B(2.178, -0.098, 2.46, 7.282, 0.144, 2.637, pine);
    B(0.057, -0.184, 2.819, w, 0.031, 3.157, lead);
    downlight(1.073, -0.155, 2.834, 2.674, 1.949);
    pipe(7.468, 0, 0.24, 3.075, lead);
    turn(w, d, 2, () => {
      wall(0, w, 0.073, 3.164, brown, [
        sash(2.093, 1.729, 1.648, 0.807, 3, green, { split: 0, drape: 'slat' }),
        entry(5.892, 1.132, 0.152, 2.345, { trim: green, wood: true })], 106);
      intake(3.891, 0, 1.349, 1.082, 0.711);
      B(0, -0.093, 2.914, w, 0.163, 3.199, lead);
      pipe(0.117, 0, 0.277, 3.192, lead);
    });
    turn(0, d, 3, () => {
      wall(0, d, 0.093, 3.141, brown, [sash(1.532, 1.22, 1.618, 0.961, 2, pine, { grid: 3 })], 107);
      B(0, -0.047, 2.94, d + 0.131, 0.037, 3.203, lead);
      pipe(0.231, 0, 0.267, 3.141, lead);
      meter(5.314, 0, 1.057);
    });
    turn(w, 0, 1, () => panel(6.209, d, 0, 0.097, 3.116, brown));
    sheet(0, w + 0.027, 0, d + 0.043, 3.095, tar, 0.975, lead);
    vent(5.047, 4.561, 3.074, 0.369, 0.106);
  });
}
export function coachHouse() {
  printing();
  pressHouse();
  annex();
}
