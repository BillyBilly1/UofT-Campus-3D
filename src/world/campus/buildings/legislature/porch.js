import { bosses } from './relief.js';
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../../simulation/campus/coordinates.js';
import { landing } from '../../../../simulation/campus/legislature.js';
import { B, quad, pole, rod } from '../../core/geometry.js';
import { emitter, place } from '../design.js';
const recessedGlass = new M(0x463839, -6);
import {
  rough,
  stone,
  cut,
  trim,
  shadow,
  wood,
  iron,
  bronze,
  warm,
  sides,
  cornice,
  arch,
  mould,
  panel,
  shaft,
  balustrade,
} from './stone.js';

export function steps(f, returns = true) {
  const r = f.width / 2,
    z = landing(f),
    end = Math.abs(f.end - f.edge);
  const run = f.tread * f.count;
  for (let j = 0; j < f.count; j++) {
    const y = j * f.tread,
      h = 0.17 + f.rise * (j + 1);
    B(-r, y, h - f.rise - 0.026, r, y + f.tread, h, j % 2 ? trim : stone);
    B(-r, y - 0.018, h - 0.042, r, y + 0.056, h + 0.003, cut);
  }
  B(-r, run, 0.04, r, end, z, trim);
  if (!returns) return;
  for (const s of sides) {
    const x = s * (r + 0.165);
    B(x - 0.19, 0, 0.04, x + 0.19, end, z + 0.22, stone);
    B(x - 0.23, -0.08, z + 0.22, x + 0.23, end, z + 0.34, cut);
    const a = s * (r > 5 ? 2.32 : 1.65);
    const p = new V(a, 0.04, 1.21),
      q = new V(a, run, z + 0.945);
    rod(p, q, 0.046, iron);
    for (const v of [p, q]) rod(v.sub(Z.scale(1.03)), v, 0.039, iron);
    rod(q, q.add(Y.scale(0.64)), 0.046, iron);
    pole(a, run + 0.64, z, z + 0.945, 0.039, iron, 8);
  }
}

// Tripartite glazed oak vestibule recessed behind the masonry arcade.
export function vestibule(r, y, z, h) {
  const brass = new M(0xc09657, 0.67);
  panel(-r, r, y + 4, z, h, new M(0x291f1c, 0.15));
  B(-r, y, z - 0.18, r, y + 4, z, shadow);
  B(-r, y, h, r, y + 4, h + 0.15, stone);
  for (const s of sides) {
    B(s * r - 0.14, y, z, s * r + 0.14, y + 4, h, shadow);
    B(s * 1.75 - 0.14, y, z, s * 1.75 + 0.14, y + 4, h, wood);
    const x = s * 0.635;
    for (const t of [x - 0.58, x + 0.58]) B(t - 0.066, y - 0.06, z, t + 0.066, y + 0.054, z + 3.01, wood);
    for (const d of [0.025, 0.56, 2.47, 2.95]) B(x - 0.58, y - 0.06, z + d, x + 0.58, y + 0.05, z + d + 0.098, wood);
    B(x - 0.57, y - 0.045, z, x + 0.57, y + 0.03, z + 0.59, wood);
    B(x - 0.465, y - 0.067, z + 0.099, x + 0.465, y - 0.04, z + 0.491, bronze);
    B(x - 0.405, y - 0.081, z + 0.153, x + 0.405, y - 0.065, z + 0.431, wood);
    panel(x - 0.52, x + 0.52, y, z + 0.59, z + 2.96, recessedGlass);
    const a = s * 0.236;
    B(a - 0.07, y - 0.094, z + 1, a + 0.07, y - 0.05, z + 1.76, brass);
    pole(a, y - 0.175, z + 1.06, z + 1.71, 0.034, brass, 8);
    for (const d of [1.07, 1.7]) rod(new V(a, y - 0.175, z + d), new V(a, y - 0.06, z + d), 0.031, brass, 6);
    const l = s > 0 ? 1.29 : -r,
      b = s > 0 ? r : -1.29;
    B(l, y - 0.13, z, b, y + 0.11, z + 0.64, wood);
    panel(l, b, y + 0.027, z + 0.64, z + 3.02, recessedGlass);
    B(l, y - 0.08, z + 2.14, b, y + 0.1, z + 2.23, wood);
    const n = Math.ceil((b - l) / 1.35);
    for (let k = 0; k < n; k++) {
      const t = l + ((k + 0.5) * (b - l)) / n;
      B(t - 0.065, y - 0.08, z + 0.62, t + 0.065, y + 0.09, h, wood);
    }
  }
  B(-r, y - 0.14, z + 2.99, r, y + 0.16, z + 3.21, wood);
  panel(-r, r, y, z + 3.21, h, recessedGlass);
  B(-r, y - 0.1, h - 0.24, r, y + 0.12, h, wood);
  for (const x of [-1.3, 0, 1.3]) B(x - 0.055, y - 0.08, z + 3.21, x + 0.055, y + 0.08, h, wood);
  for (const s of sides) {
    B(s * 1.33 - 0.09, y - 0.29, z, s * 1.33 + 0.09, y + 0.031, z + 3.26, wood);
    B(s * 1.33 - 0.17, y - 0.307, z + 3.26, s * 1.33 + 0.17, y + 0.032, z + 3.42, bronze);
    B(s * 1.35 - 0.209, y + 3.82, z, s * 1.35 + 0.209, y + 3.95, z + 3.19, wood);
    panel(s * 0.54 - 0.365, s * 0.54 + 0.365, y + 3.87, z + 0.88, z + 2.54, new M(0xb99260, 0.37941));
  }
  B(-1.88, y - 0.221, z + 3.43, 1.88, y + 0.06, z + 3.56, wood);
  mould(0, y - 0.05, z + 3.51, 1.245, 0.088, 0.27, false, 20, [wood]);
  for (let j = 1; j < 8; j++) {
    const t = (j * Math.PI) / 8;
    const p = new V(0, y - 0.16, z + 3.51);
    rod(p, p.add(new V(1.24 * Math.cos(t), 0, 1.24 * Math.sin(t))), 0.036, bronze, 6);
  }
  emitter(new V(0, y + 2, z + 2.5), 5.6, 7, 0xffd6a5);
}

export function lamp(x, y, z, cluster = false) {
  const brass = new M(0x887246, 0.48);
  const turn = (a, b, r, t, m = iron) => rod(new V(x, y, z + a), new V(x, y, z + b), r, m, 10, t);
  turn(0, 0.12, 0.275, 0.27);
  turn(0.12, 0.22, 0.225, 0.175);
  turn(0.22, 0.96, 0.15, 0.12);
  turn(0.96, 1.12, 0.157, 0.157);
  turn(1.12, 1.31, 0.14, 0.082);
  turn(1.31, 3.58, 0.079, 0.06);
  turn(3.45, 3.56, 0.11, 0.113, brass);
  for (const j of cluster ? [-1, 0, 1] : [0]) {
    const a = x + j * 0.49,
      h = z + 3.56 - Math.abs(j) * 0.29,
      w = cluster ? 0.134 : 0.222;
    if (j) rod(new V(x, y, h - 0.34), new V(a, y, h), 0.038, iron, 6);
    const band = (z0, z1, r, t, m) => rod(new V(a, y, h + z0 * w), new V(a, y, h + z1 * w), r * w, m, 6, t * w);
    band(0, 0.41, 0.48, 0.82, iron);
    band(0.41, 3.29, 0.68, 1.11, warm);
    for (let i = 0; i < 6; i++) {
      const p = (r, d) =>
        new V(a + w * r * Math.cos((i * Math.PI) / 3), y + w * r * Math.sin((i * Math.PI) / 3), h + d * w);
      rod(p(0.73, 0.37), p(1.16, 3.35), w * 0.079, iron, 5);
    }
    band(3.29, 3.5, 1.23, 1.23, iron);
    band(3.5, 4.09, 1.23, 0.17, iron);
    band(4.09, 4.64, 0.18, 0.04, brass);
  }
  emitter(new V(x, y, z + 3.95), 11, 31, 0xffcc89, 4);
}

// Draped standards on two sets of angled staves. The crest details are
// simplified into coloured facets at balcony scale.
function standards(x, y, z) {
  const red = new M(0xc62838, 0.145),
    white = new M(0xf6eee0, 0.16),
    green = new M(0x237049, 0.16);
  const colour = new M(0xf2d987, 0.48);
  for (const j of [-1, 0, 1]) {
    const root = new V(x + 0.31 * j, y, z),
      axis = new V(0.324 * j, -0.087, 0.752);
    rod(root, root.add(axis.scale(3.68)), 0.038, bronze, 7);
    rod(root.add(axis.scale(3.67)), root.add(axis.scale(3.83)), 0.091, colour, 7, 0.032);
    const p = (u, v) =>
      root
        .add(axis.scale(3.32 - 1.19 * v))
        .add(new V(0.96 * u, -0.11 * Math.sin(7 * u) - 0.61 * u, -0.59 * u + 0.09 * Math.sin(7 * u)));
    for (let i = 0; i < 16; i++) {
      const u = i / 16,
        t = (i + 1) / 16;
      const m = j === -1 ? red : j === 0 ? (i < 4 || i >= 12 ? red : white) : i < 8 ? green : white;
      quad(p(u, 1), p(t, 1), p(t, 0), p(u, 0), m);
    }
    const q = (u, v) => p(u, v).sub(Y.scale(0.034));
    if (j === -1) {
      quad(q(0, 0.46), q(0.46, 0.46), q(0.46, 0.03), q(0, 0.03), new M(0x263960));
      for (const t of [0.05, 0.41]) rod(q(t, 0.07), q(0.46 - t, 0.43), 0.046, white, 5);
      quad(q(0.64, 0.69), q(0.77, 0.55), q(0.77, 0.33), q(0.57, 0.33), green);
    } else {
      const k = j === 0 ? 0.5 : 0.24;
      const pts = [
        [0, -0.32],
        [0.054, -0.104],
        [0.103, -0.2],
        [0.092, 0.008],
        [0.188, -0.055],
        [0.14, 0.124],
        [0.068, 0.171],
        [0, 0.24],
        [-0.08, 0.16],
        [-0.18, -0.052],
        [-0.07, 0.019],
        [-0.094, -0.155],
        [-0.044, -0.113],
      ];
      const leaf = ([u, v]) => q(k + u, 0.5 + v);
      pts.forEach((pt, i) =>
        quad(q(k, 0.5), leaf(pt), leaf(pts[(i + 1) % pts.length]), q(k, 0.5), j === 0 ? red : white),
      );
    }
  }
}

export function southPorch(f) {
  const z = landing(f),
    y = -2.31,
    back = 3.13,
    r = 10.62;
  place(new V(0, f.edge), X, () => steps(f));
  B(-r, y, 10.57, r, back, 11.15, stone);
  vestibule(r, back, z, 6.77);
  panel(-r, r, back, 6.77, 10.6, brownLining);
  const spans = [
    [-6.93, 2.18],
    [0, 2.8],
    [6.93, 2.18],
  ];
  rough(-r, r, y, 5.16, 10.82, (a, b, h) =>
    spans.every(([x, w]) => {
      const u = Math.max(0, x - b, a - x);
      return Math.hypot(u, h - 5.13) > w + 1.19;
    }),
  );
  for (let j = -32; j <= 32; j++) {
    const t = j * 0.315;
    B(t - 0.094, y - 0.237, 10.52, t + 0.094, y + 0.024, 10.83, trim);
  }
  bosses(y);
  for (const [x, w] of spans) {
    for (const [d,k] of [[.371,.087],[1.841,.121],[3.948,.119]]) {
      mould(x,y+d,5.13,w-k,k+.034,.229,false,21,[d<1?trim:shadow]);
      for(const side of sides){
        const t=x+side*(w-k/2);
        B(t-k*.566,y+d-.22,2.669,t+k*.564,y+d,5.13,shadow);
      }
    }
    arch(x, y, 5.13, w, 10.58, back - y, stone, null, 24);
    mould(x, y, 5.13, w, 0.225, 0.29, false, 23, [cut]);
    mould(x, y, 5.13, w + 0.224, 0.86, 0.18, false, 29);
    mould(x, y, 5.13, w + 1.084, 0.138, 0.307, false, 29, [trim]);
    for (let i = 0; i < 39; i++) {
      const t = ((i + 0.5) * Math.PI) / 39;
      const p = new V(x + (w + 1.195) * Math.cos(t), y - 0.292, 5.13 + (w + 1.195) * Math.sin(t));
      rod(p, p.sub(Y.scale(0.079)), 0.09, cut, 6, 0.05);
    }
    const p = new V(x, 0.11, 5.76);
    rod(p, p.add(Z.scale(4.93)), 0.038, iron);
    pole(x, 0.11, 5.11, 5.82, 0.289, warm, 8);
    for (const h of [5.08, 5.79]) pole(x, 0.11, h, h + 0.09, 0.34, bronze, 8);
    emitter(new V(x, 0.11, 5.25), 8.7, 21, 0xffd59b);
  }
  for (const s of sides) {
    for (const z0 of [10.08, 10.27]) {
      B(s * 10.16 - 0.389, y - 0.36, z0, s * 10.16 + 0.389, y + 0.09, z0 + 0.187, trim);
    }
    const boss = new V(s * 10.16, y - 0.2, 10.05);
    rod(boss, boss.sub(Y.scale(0.41)), 0.367, cut, 7, 0.197);
    for (const [x, w, n] of [
      [3.775, 0.975, 3],
      [9.865, 0.755, 1],
    ]) {
      const a = s * x - w,
        b = s * x + w;
      B(a, y - 0.26, z, b, back, 2.52, stone);
      B(a - 0.074, y - 0.32, 2.52, b + 0.074, back, 2.73, cut);
      B(a, y + 0.82, 2.73, b, back, 4.82, brownLining);
      B(a - 0.11, y - 0.42, 4.82, b + 0.11, back, 5.13, cut);
      B(a, y, 5.13, b, back, 10.57, stone);
      for (let i = 0; i < n; i++) shaft(x * s + (i - (n - 1) / 2) * 0.685, y + 0.02, 2.73, 4.82, 0.299);
      for (let i = 0; i < 3; i++) shaft(x * s, y + 0.95 + i * 0.565, 2.73, 4.82, 0.27);
    }
    B(s * r - 0.13, y, z, s * r + 0.13, back, 10.7, stone);
    lamp(s * (r + 0.16), -5.43, z + 0.34, true);
    for (const x of [3.64, 10.31]) {
      B(s * x - 0.6, y - 0.34, 11.15, s * x + 0.6, y + 0.66, 12.49, stone);
      B(s * x - 0.65, y - 0.389, 12.49, s * x + 0.65, y + 0.67, 12.64, cut);
    }
    standards(s * 3.64, y + 0.08, 12.34);
    balustrade(s === 1 ? 4.22 : -9.76, s === 1 ? 9.76 : -4.22, y + 0.12, 11.15);
  }
  cornice(-r - 0.24, r + 0.24, y, 11.05, 0.52);
  balustrade(-3.06, 3.06, y + 0.12, 11.15);
}
const brownLining = new M(0x734738, 0.0216);
