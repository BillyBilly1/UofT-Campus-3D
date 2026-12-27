// 80 Queen's Park. The municipal solids for the library and hall are
// superimposed. The lower colonnade is continuous, the attic above it
// follows the cross-shaped upper survey and the separate fly tower.
import { housesPlace, Ivy, Box, Spirea } from '../../landscape/house-flora.js';
import { windowBay, entrance, fascia } from './music-lobby.js';
import { roofWorks, roofLight, fly } from './music-roof.js';
import { musicYard, shrubs } from './music-yard.js';
import { musicDoor, edwards, stairTop } from '../../../../simulation/campus/park-west.js';
import { glazing } from '../interiors.js';
import { M, v, quad, tri, rod, Z, place, pair, lamp, slate, emitter } from '../bloor/detail.js';
import { bronze, reveal, segment, faces, plate, flat, ash, pale, metal } from '../park-east/common.js';

const red = new M(0xa24f36, 0.0215),
  stone = new M(0xbcb1a1, 0.0214),
  grain = new M(0x96897a, 0.0214),
  seal = new M(0x29252a, 0.26),
  silver = new M(0xc4c2bb, 0.42),
  shade = new M(0x414340, 0.31),
  low = stairTop(musicDoor);
const walls = [
  [816.21, 411.47],
  [817.58, 411.49],
  [817.52, 415.47],
  [821.19, 415.73],
  [821.21, 411.44],
  [826.08, 411.45],
  [825.87, 435.87],
  [848.98, 435.92],
  [849.15, 411.86],
  [858.77, 411.88],
  [859.08, 391.81],
  [849.48, 391.55],
  [849.42, 376.15],
  [834.74, 376.31],
  [826.75, 376.19],
  [826.47, 391.47],
  [816.96, 391.15],
  [816.96, 391.29],
  [816.51, 391.28],
];
function concreteBase(f, a, b, height) {
  f.panel(a, b, -0.14, height - 0.81, -0.21, grain);
  f.ledge(a, b, height - 0.81, height - 0.38, -0.24, -0.106, shade);
  for (let z = height - 0.78; z < height - 0.4; z += 0.099) f.ledge(a, b, z, z + 0.027, -0.124, -0.074, bronze);
  f.ledge(a, b, height - 0.38, height, -0.28, 1.09, stone);
  for (const x of [a, b]) {
    f.ledge(x - 0.307, x + 0.307, 0.048, height - 0.368, -0.222, 0.574, grain);
    f.ledge(x - 0.334, x + 0.334, height - 0.549, height - 0.35, -0.19, 0.723, stone);
  }
}
function bay(f, a, b, base, entry = false) {
  const mid = (a + b) / 2;
  if (entry) entrance(f, a, b, base, 5.79);
  else windowBay(f, a, b, base, 5.79, 4);
  f.ledge(a, b, 5.79, 6.76, -0.33, 0.037, grain);
  f.ledge(a, b, 6.702, 6.769, -0.418, 0.063, stone);
  windowBay(f, a, b, 6.76, 10.96, 4);
  f.ledge(a, b, 10.96, 12.07, -0.34, 1.62, stone);
  f.ledge(a, b, 12.07, 12.19, -0.35, 1.66, silver);
  f.ledge(a + 0.25, b - 0.25, 5.79, 5.867, -0.04, 0.084, seal);
  f.ledge(a, a + 0.022, 10.961, 12.034, 1.607, 1.632, grain);
  for (const [l, h, r, c] of [
    [10.748, 10.961, 0.108, metal],
    [10.716, 10.754, 0.081, lamp],
  ])
    rod(f.at(mid, l, 0.971), f.at(mid, h, 0.971), r, c, 10);
  if (entry) {
    fascia(f, mid, 6.289, b - a, 0.091);
    emitter(f.at(mid, 5.13, 0.37), 6.3, 18, 0xffdfbd, 2);
  }
}
function shaft(f, x, z) {
  // Slim exposed aggregate columns with a fine joint at each end.
  for (const [low, high, r, mat] of [
    [z, z + 0.102, 0.326, grain],
    [z + 0.099, 10.867, 0.305, stone],
    [10.866, 10.981, 0.313, grain],
  ]) {
    rod(f.at(x, low, 0.695), f.at(x, high, 0.695), r, mat, 20);
  }
}
function east(f) {
  // Seven bays, read from the 1964 opening photo and the canted glass in
  // film 171. Maintain the measured entrance axis and both ramp landings.
  const mid = 30.335,
    l = mid - musicDoor.half,
    r = mid + musicDoor.half;
  const columns = [1.317, 9.844, 18.411, l, r, 41.209, 48.79, f.width - 1.135];
  const edges = [0, ...columns.slice(1, -1), f.width];
  for (let i = 1; i < edges.length; i++) {
    const a = edges[i - 1],
      b = edges[i];
    concreteBase(f, a, b, low);
    bay(f, a, b, low, i === 4);
  }
  for (const x of columns) shaft(f, x, low - 0.04);
}
function bridge(f, points) {
  const w = f.width,
    x = points[0] ?? 9.58,
    l = x - 1.265,
    r = x + 1.265;
  f.panel(0, w, -0.14, 0.17, 0, grain);
  f.panel(0, l, 0.17, 3.74, 0, grain);
  f.panel(r, w, 0.17, 3.74, 0, grain);
  f.panel(l, r, 2.82, 3.74, 0, grain);
  entrance(f, l, r, 0.175, 2.82, true);
  f.ledge(l - 0.15, r + 0.15, 3.06, 3.21, -0.1, 0.382, metal);
  f.ledge(l + 0.21, r - 0.21, 3.02, 3.065, 0.12, 0.376, lamp);
  for (let i = 1; i < 13; i++) {
    const u = (i * w) / 13;
    f.panel(u - 0.016, u + 0.016, u > l && u < r ? 2.84 : 0.16, 3.72, 0.011, shade);
  }
  emitter(f.at(x, 2.96, 0.188), 4.6, 9.4, 0xffd6ad, 2);
  // The bridge enters through the centre of the board-formed base.
  // Ivy and the wing lights stop short of the door apron.
  for (const [a, b] of [
    [0.43, l - 2.55],
    [r + 2.55, w - 0.43],
  ]) {
    if (b - a < 1.15) continue;
    const u = 0.5 * (a + b);
    f.ledge(u - 0.187, u + 0.187, 3.271, 3.584, -0.033, 0.209, metal);
    f.ledge(u - 0.149, u + 0.149, 3.2, 3.29, 0.016, 0.191, lamp);
    place(f.o, f.u, () => shrubs(a, b, 0.482, 0.113, 0.858));
    const yaw = Math.atan2(f.u.y, f.u.x);
    for (const delta of [-0.404, 0.176]) housesPlace(Ivy, f.at(u + delta, 0.107, 0.091), yaw, 0.871, 1.938);
    for (let j = 0; j < 5; j++)
      housesPlace(j % 3 ? Spirea : Box, f.at(u - 1.655 + 0.774 * j, 0.109, 0.619), yaw + j * 0.97, 1.209, 1.879);
  }
}
function west(f, p) {
  const w = f.width,
    count = Math.round(w / 6.71);
  if (p.length || f.o.x < 816.72) bridge(f, p);
  else {
    const n = Math.round(w / 1.98);
    for (let i = 0; i < n; i++) {
      const l = (i * w) / n,
        r = l + w / n;
      f.panel(l, r - 0.51, -0.14, 3.74, 0, grain);
      f.panel(r - 0.51, r, -0.14, 0.335, 0, grain);
      f.panel(r - 0.51, r, 1.89, 3.74, 0, grain);
      reveal(f, r - 0.51, r, 0.335, 1.89, { plane: -0.27, blind: false, sill: false });
      f.panel(l, l + 0.014, 0.16, 3.74, 0.01, shade);
    }
  }
  f.ledge(0, w, 3.74, 4.15, -0.32, 0.098, shade);
  f.ledge(0, w, 4.15, 4.45, -0.33, 1.15, stone);
  for (let i = 0; i < 4; i++) f.ledge(0, w, 3.781 + i * 0.09, 3.81 + i * 0.09, 0.072, 0.183, metal);
  for (let u = 0.723; u < w; u += 1.31) f.panel(u - 0.012, u + 0.012, 2.91, 3.709, 0.018, shade);
  for (let j = 0; j < count; j++) {
    const a = (w * j) / count,
      b = (w * (j + 1)) / count;
    windowBay(f, a, b, 4.45, 7.04, 4);
    f.ledge(a, b, 7.04, 8.01, -0.33, 0.091, stone);
    windowBay(f, a, b, 8.01, 10.96, 4);
    f.ledge(a, b, 10.96, 12.07, -0.34, 1.62, stone);
    f.ledge(a, b, 12.07, 12.19, -0.35, 1.66, silver);
    shaft(f, a + 0.095, 4.45);
    f.ledge(a - 0.249, a + 0.44, 3.616, 4.199, -0.13, 0.638, grain);
    if (f.o.x < 816.72 && j === 1) fascia(f, (a + b) / 2 + 0.095, 7.552, b - a, 0.131, true);
  }
  shaft(f, w - 0.18, 4.45);
}
export function johnson(f, z, h, p, id) {
  if (id === 138563) return fly(f, z, h);
  // The 138564–67 and 138569–70 return edges sit exactly on 138568.
  // Keep just the continuous face below the roof. The steps above are
  // modelled from their actual rings in musicRoof, including 138570.
  if (id !== 138568) return;
  if (f.n.x > 0.99 && f.width > 50) return east(f);
  if (f.n.x < -0.99 && f.width > 10) return west(f, p);
  if (f.n.y < -0.99 && f.o.y < 377) return; // south glass walls and Edwards pavilion below
  if (f.o.y < 376.4 && f.o.x > 829 && f.o.x < 846) return;
  f.ledge(0, f.width, z, 12.19, -0.26, 0.012, grain);
  if (f.n.y > 0.94 && f.o.y > 430) f.ledge(0, f.width, 1.02, 11.17, -0.021, 0.054, stone);
}
function attic() {
  const lower = [
    [816.21, 411.47],
    [817.58, 411.49],
    [817.24, 433.43],
    [822.47, 433.51],
    [822.43, 435.86],
    [852.15, 435.92],
    [852.19, 433.55],
    [858.44, 433.64],
    [859.32, 376.14],
    [817.19, 376.05],
    [816.96, 391.29],
    [816.51, 391.28],
  ];
  plate(lower, 12.18, slate);
  plate(
    [
      [816.96, 452.33],
      [857.66, 452.95],
      [857.92, 436.01],
      [817.21, 435.78],
    ],
    28.01,
    ash,
  );
  faces(walls, (f) => {
    const w = f.width;
    if (w < 1) return f.panel(0, w, 12.14, 17.7, 0, red);
    roofLight(f);
    f.panel(0, w, 13.53, 17.7, 0, red);
    flat(f, 17.7, silver, 0.083);
  });
  plate(walls, 17.7, slate);
  roofWorks();
}
function colonnade() {
  const f = segment([859.32, 376.14], [817.19, 376.05]),
    w = f.width;
  const cols = [0, 7.25, 16.51, 25.69, 34.95, w];
  for (let i = 1; i < cols.length; i++) {
    const a = cols[i - 1],
      b = cols[i];
    concreteBase(f, a, b, low);
    bay(f, a, b, low);
  }
  for (const x of [1.122, ...cols.slice(1, -1), w - 1.122]) shaft(f, x, low);
  // Join the deep eaves over both projecting corner columns.
  for (const x of [-1.62, w]) f.ledge(x, x + 1.62, 10.96, 12.1, -0.84, 1.62, stone);
}
function edwardsWing() {
  const f = segment([845.46, 370.8], [830.28, 370.57]),
    w = f.width,
    u = w / 2,
    r = 2.657;
  const floor = stairTop(edwards);
  // The survey circumscribes the two rounded corners of this wing.
  // The raised landing, angled glass and lower concrete drum share that
  // curvature. Frames 294–310 show a panelled return, not a door here.
  const radius = 0.914,
    base = 2.219,
    header = 5.081,
    coping = 5.732;
  const joint = new M(0x7f8384, 0.412);
  const outline = [];
  function rounded() {
    const k = w - radius;
    for (let i = 0; i <= 9; i++) {
      const t = (Math.PI * (9 - i)) / 18;
      const p = f.at(k + radius * Math.cos(t), 0, radius * (Math.sin(t) - 1));
      outline.push([p.x, p.y]);
    }
  }
  rounded();
  outline.push(
    [830.23, 374.14],
    [834.77, 374.21],
    [834.74, 376.31],
    [841.45, 376.16],
    [841.37, 374.2],
    [845.41, 374.26],
  );
  const first = outline.length;
  for (let i = 0; i <= 9; i++) {
    const t = (Math.PI * i) / 18,
      p = f.at(radius - radius * Math.cos(t), 0, radius * (Math.sin(t) - 1));
    outline.push([p.x, p.y]);
  }
  plate(outline, coping, joint);
  faces(outline, (s, j) => {
    if (j === outline.length - 1 || j === 12) return;
    const t = s.width;
    s.panel(0, t, -0.108, base, 0, grain);
    s.ledge(-0.008, t + 0.008, base - 0.126, base + 0.043, -0.073, 0.052, grain);
    s.panel(0, t, base, header, 0, silver);
    s.ledge(-0.004, t + 0.005, header, header + 0.059, -0.051, 0.031, joint);
    s.panel(0, t, header + 0.057, coping, 0, ash);
    s.ledge(-0.006, t + 0.006, coping - 0.073, coping + 0.041, -0.066, 0.039, joint);
    if ((j >= first && j % 3 === 0) || (j < 9 && j % 3 === 0)) s.panel(0, 0.012, base, header, 0.015, joint);
    for (let x = 0.826; x < t - 0.047; x += 0.826) s.panel(x, x + 0.019, base, header, 0.011, joint);
  });
  const l = radius,
    q = w - radius;
  f.panel(l, q, -0.11, base, 0, grain);
  f.panel(l, u - r, base, header, 0, silver);
  f.panel(u + r, q, base, header, 0, silver);
  f.panel(l, q, header, coping, 0, ash);
  const side = u - r - 1.126;
  f.ledge(side, side + 0.908, base, 4.19, 0.001, 0.028, shade);
  f.ledge(side + 0.045, side + 0.868, base, 4.113, 0.023, 0.043, ash);
  f.ledge(side + 0.154, side + 0.206, 2.958, 3.182, 0.034, 0.094, metal);
  for (const x of [u - r, u + r]) f.ledge(x - 0.054, x + 0.054, base, header, -0.119, 0.052, metal);
  f.ledge(l - 0.012, q + 0.01, header, header + 0.069, -0.052, 0.043, joint);
  f.ledge(l - 0.004, q + 0.004, coping - 0.08, coping + 0.038, -0.066, 0.038, joint);
  f.ledge(l, u - r, base - 0.109, base + 0.043, -0.075, 0.049, grain);
  f.ledge(u + r, q, base - 0.109, base + 0.043, -0.075, 0.049, grain);
  for (let x = 1.48; x < q; x += 0.86) {
    f.panel(x, x + 0.021, header + 0.062, coping - 0.056, 0.008, joint);
    if (x < u - r || x > u + r) f.panel(x, x + 0.016, base, header, 0.011, joint);
  }
  reveal(f, u - r, u + r, base, header, {
    divisions: 5,
    plane: -0.055,
    depth: 2.13,
    blind: false,
    sill: false,
    frame: metal,
  });
  const e = (x, t) => f.at(x, base - 0.495 * t, 0.055 + 1.126 * t);
  quad(e(u + r, 1), e(u - r, 1), e(u - r, 0), e(u + r, 0), glazing());
  for (let i = 0; i <= 5; i++) {
    const x = u - r + (2 * r * i) / 5;
    rod(e(x, 0), e(x, 1), 0.042, metal, 5);
  }
  f.ledge(u - r, u + r, floor, base - 0.491, -0.14, 1.184, ash);
  f.ledge(u - r - 0.084, u + r + 0.063, base - 0.602, base - 0.476, -0.167, 1.243, joint);
  for (const k of [-1, 1]) {
    const x = u + k * r,
      a = e(x, 0),
      b = e(x, 1),
      c = f.at(x, base - 0.495, 0.055);
    if (k === 1) tri(a, c, b, grain);
    else tri(a, b, c, grain);
    f.ledge(x - 0.069, x + 0.061, floor, base - 0.469, -0.05, 1.328, grain);
    rod(a.add(Z.scale(0.063)), b.add(Z.scale(0.083)), 0.083, ash, 5);
  }
  f.ledge(u - r, u + r, base - 0.542, base - 0.429, 1.084, 1.251, metal);
  for (let k = 0; k < 5; k++) {
    const x = u - r + 0.14 + (k * 2 * r) / 5;
    f.ledge(x, x + 0.266, floor + 0.069, floor + 0.241, 1.187, 1.201, shade);
    for (let j = 0; j < 3; j++)
      f.ledge(x, x + 0.267, floor + 0.08 + 0.054 * j, floor + 0.104 + 0.054 * j, 1.196, 1.229, joint);
  }
  // Frosted lower glazing with a secondary bar and a drained lower reveal.
  for (const x of [u - r, u + r]) rod(e(x, 0), f.at(x, base + 0.054, -0.174), 0.032, joint, 6);
  rod(e(u - r, 0), e(u + r, 0), 0.041, metal, 6);
  const peak = v(837.82, 372.45, 7.069);
  const corners = [
    v(836.23, 370.97, coping),
    v(839.4, 371.03, coping),
    v(839.4, 373.98, coping),
    v(836.23, 373.98, coping),
  ];
  for (let i = 0; i < 4; i++) {
    const a = corners[i],
      b = corners[(i + 1) % 4];
    tri(a, b, peak, glazing(-7));
    rod(a, b, 0.069, metal, 5);
    rod(a, peak, 0.049, metal, 5);
    for (const t of [0.333, 0.667]) {
      const s = a.add(b.sub(a).scale(t));
      rod(s, s.add(peak.sub(s).scale(1 - t)), 0.027, joint, 6);
    }
  }
}
export function musicRoof() {
  colonnade();
  edwardsWing();
  attic();
  musicYard();
}
