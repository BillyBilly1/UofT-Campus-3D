// Queen's Park to Northrop Frye. 201 708–744 s, plus the 2024
// orthophoto for the terrace, planting ring and back of the walk.
import { v, M, X, B, quad, tri, pole } from './stone.js';
import { segment, fence, reveal, metal, ash, bronze, pale } from '../park-east/common.js';
import { objects } from '../../../../simulation/campus/trail-grade.js';
import { Tree } from '../../landscape/grove.js';
import { block } from '../../../../engine/geometry/context.js';
import { Dice } from '../design.js';
import { polar } from '../botany.js';
const cladding = [0xd1c6b3, 0xd8cebf, 0xcec7bb, 0xcfc6bb, 0xccc5b8].map((c) => new M(c, 0.0214));
const plinth = new M(0x918c85, 0.0216),
  trim = new M(0x6d6865, 0.229),
  bronzeCast = new M(0x6b4a3b, 0.398);
export function stonework(f, a, b, z, h, front = 0.028) {
  if (b - a < 0.016 || h - z < 0.017) return;
  const count = Math.max(1, Math.round((b - a) / 0.573)),
    levels = Math.max(1, Math.round((h - z) / 0.946));
  const d = new Dice(3293 + Math.round(a * 113 + b * 257 + z * 294));
  f.panel(a, b, z, h, front - 0.011, ash);
  for (let i = 0; i < count; i++)
    for (let j = 0; j < levels; j++)
      f.panel(
        a + (i * (b - a)) / count + 0.005,
        a + ((i + 1) * (b - a)) / count - 0.005,
        z + ((h - z) * j) / levels + 0.004,
        z + ((h - z) * (j + 1)) / levels - 0.004,
        front,
        d.pick(cladding),
      );
}
export function westWall(f, z, h) {
  const w = f.width;
  const a = 3.229,
    b = 4.693;
  f.panel(0, a, z, 2.511, 0, plinth);
  f.panel(b, w, z, 2.511, 0, plinth);
  reveal(f, a, b, 0.157, 2.517, { depth: 1.982, plane: -0.326, divisions: 2, transom: 0.764, frame: bronze });
  f.ledge(a - 0.37, b + 0.38, 2.269, 2.358, -0.124, 0.793, trim);
  f.ledge(a - 0.051, b + 0.051, 0.035, 0.172, -0.31, 0.831, metal);
  f.ledge(0, w, 2.416, 2.585, -0.13, 0.112, trim);
  let low = 2.576;
  for (const [lo, hi] of [
    [6.537, 7.557],
    [9.596, 10.706],
    [12.328, 13.226],
  ]) {
    stonework(f, 0, w, low, lo);
    const l = w * 0.344,
      r = w * 0.593;
    reveal(f, l, r, lo, hi, { depth: 1.834, plane: -0.103, divisions: 3, frame: bronze, transom: 0 });
    f.ledge(l - 0.058, r + 0.042, lo - 0.048, lo + 0.016, -0.136, 0.074, trim);
    stonework(f, 0, l, lo, hi);
    stonework(f, r, w, lo, hi);
    low = hi;
  }
  stonework(f, 0, w, low, h);
  f.ledge(0, w, h - 0.084, h + 0.042, -0.054, 0.078, trim);
}

function terrace(x, y, u, t) {
  B(x, y, 0.064, u, t, 0.181, new M(0x8d867f, 0.0214));
  const tints = [0xb9ae9e, 0xbeb2a2, 0xbdb2a4, 0xc2b7aa].map((c) => new M(c, 0.0212));
  const n = Math.ceil((u - x) / 1.431),
    m = Math.ceil((t - y) / 1.292);
  const d = new Dice(71821);
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++) {
      const a = x + (i * (u - x)) / n + 0.007,
        b = x + ((i + 1) * (u - x)) / n - 0.007;
      const p = y + (j * (t - y)) / m + 0.006,
        q = y + ((j + 1) * (t - y)) / m - 0.006;
      quad(v(a, p, 0.187), v(b, p, 0.187), v(b, q, 0.187), v(a, q, 0.187), d.pick(tints));
    }
}
function island(x, y, r, step) {
  const top = 0.179 + step,
    n = 38;
  const at = (i, d, h) => v(x + d * Math.cos((2 * i * Math.PI) / n), y + d * Math.sin((2 * i * Math.PI) / n), h);
  const moss = new M(0x494f2f, 0.0217);
  for (let i = 0; i < n; i++) {
    quad(at(i, r, 0.062), at(i + 1, r, 0.062), at(i + 1, r, top), at(i, r, top), plinth);
    quad(at(i, r, top), at(i + 1, r, top), at(i + 1, r - 0.261, top), at(i, r - 0.261, top), ash);
    tri(v(x, y, top - 0.033), at(i, r - 0.238, top - 0.033), at(i + 1, r - 0.238, top - 0.033), moss);
    quad(
      at(i, r - 0.261, top),
      at(i + 1, r - 0.261, top),
      at(i + 1, r - 0.261, top - 0.038),
      at(i, r - 0.261, top - 0.038),
      trim,
    );
  }
}
function bronzeStudy(x, y) {
  // A curved cast blade on the round planter. Only the course and
  // broad cross-section are recoverable from the walking video.
  pole(x, y, 0.393, 0.54, 0.904, ash, 24);
  const stations = [
    [-0.021, 0.112, 0.542, 0.104],
    [-0.282, 0.081, 0.733, 0.19],
    [-0.388, 0.045, 1.026, 0.218],
    [-0.302, 0.013, 1.203, 0.106],
    [-0.21, 0.011, 1.087, 0.079],
    [-0.168, -0.013, 0.911, 0.147],
    [0.042, -0.046, 0.891, 0.196],
    [0.154, -0.134, 1.078, 0.172],
    [0.137, -0.147, 1.349, 0.144],
    [0.226, -0.151, 1.502, 0.164],
    [0.409, -0.173, 1.593, 0.207],
    [0.596, -0.19, 1.591, 0.196],
    [0.768, -0.205, 1.538, 0.107],
    [0.931, -0.205, 1.429, 0.038],
  ];
  const pos = (q) => v(x + q[1], y + q[0], q[2]);
  const p = (i, j) => {
    const c = stations[i],
      d = pos(stations[Math.min(i + 1, stations.length - 1)])
        .sub(pos(stations[Math.max(i - 1, 0)]))
        .unit();
    const u = d.cross(X).unit(),
      s = d.cross(u),
      a = j * Math.PI * 0.25 + i * 0.126;
    return pos(c)
      .add(u.scale(c[3] * Math.sin(a)))
      .add(s.scale(c[3] * 1.659 * Math.cos(a)));
  };
  for (let i = 0; i < stations.length - 1; i++)
    for (let j = 0; j < 8; j++) quad(p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1), bronzeCast);
  block(x - 0.681, y - 0.639, x + 0.68, y + 0.68);
}

export function approach() {
  terrace(976.602, 338.689, 1003.804, 354.873);
  terrace(970.311, 349.117, 976.605, 353.856);
  terrace(1003.808, 351.638, 1025.003, 354.873);
  terrace(1025.008, 352.011, 1034.022, 357.232);
  B(1025.729, 351.038, 0.108, 1030.971, 352.473, 0.196, new M(0xd3ad41, 0.0214));
  island(980.414, 342.764, 4.18, 0.111);
  island(992.5, 346.952, 1.633, 0.246);
  bronzeStudy(992.5, 346.952);
  const walk = segment([1004.286, 355.028], [1023.981, 355.046]);
  fence(walk, 0, walk.width, 0.165, 1.068, 0.039);
  for (const x of [1004.348, 1024.022]) {
    pole(x, 353.688, 0.148, 1.085, 0.067, metal, 7);
    pole(x, 353.688, 0.807, 0.921, 0.069, pale, 7);
    block(x - 0.081, 353.607, x + 0.081, 353.769);
  }
  // Keep all existing trees; group them around the planted ring and
  // the building plinth instead of across the former dirt path.
  for (const t of objects) {
    if (t.tag !== 1 && t.tag !== 2) continue;
    for (const [a, b, x, y] of [
      [976.58, 346.18, 977.84, 340.97],
      [989.39, 348.87, 993.48, 330.53],
      [997.5, 344.04, 1001.887, 339.331],
      [990.04, 340.22, 986.633, 333.176],
    ]) {
      if (Math.hypot(t.x - a, t.y - b) < 0.013) {
        t.x = x;
        t.y = y;
      }
    }
  }
}

export function approachPlants(g, bush, blooms) {
  const d = new Dice(71892);
  const plant = (x, y, z, s, h, a = 0) => {
    g.placements.push(new Tree(bush[d.next() % 2], v(x, y, z), a, s, h, 20));
  };
  for (let j = 0; j < 3; j++)
    for (let k = 0; k < 18 + 4 * j; k++) {
      const p = v(980.414, 342.764).add(polar((k * Math.PI * 2) / (18 + 4 * j)).scale(1.733 + j * 0.872));
      plant(p.x, p.y, 0.222, 0.987, d.sample(0.471, 0.893), k * 0.84);
    }
  for (let x = 1003.93; x < 1024.93; x += 0.868) plant(x, 350.636, 0.108, 1, d.sample(1.514, 1.786));
  for (let x = 988.39; x < 1007; x += 0.943) plant(x, 357.342, 0.079, 0.976, d.sample(1.342, 1.913));
  for (let x = 974.89; x < 984.892; x += 0.543)
    g.placements.push(
      new Tree(
        blooms[d.next() % 2],
        v(x, 355.76 + d.sample(-0.083, 0.076), 0.121),
        d.sample(0, 6.28),
        1.093,
        1.024,
        18,
      ),
    );
  for (let x = 1020.426; x < 1025.186; x += 0.469)
    g.placements.push(
      new Tree(
        blooms[d.next() % 2],
        v(x, 352.324 + d.sample(-0.139, 0.094), 0.122),
        d.sample(0, 6.28),
        1.144,
        1.04,
        18,
      ),
    );
}
