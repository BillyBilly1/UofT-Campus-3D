// College Street. The city massing joins the historic Electrical Building
// to Donnelly at 22.02 m. The eastern 8 m are actually a glazed atrium over
// a deep slot, retaining Darling & Pearson's rows of yellow brick arches.
import {
  B,
  M,
  v,
  Z,
  quad,
  tri,
  rod,
  place,
  metal,
  bronze,
  ash,
  aluminium,
  segment,
  shift,
  plate,
  sash,
  reveal,
  base,
  letters,
  emitter,
} from '../park-east/common.js';
import { glazing } from '../interiors.js';
import { shrubs } from './music-yard.js';
const buff = new M(0xb69b70, 0.0215),
  yellow = new M(0xc6ac7d, 0.0215),
  pale = new M(0xcfbd9e, 0.0216),
  face = new M(0xa58a63, 0.0215),
  stone = new M(0xb9aa91, 0.0216),
  slate = new M(0x78736d, 0.31),
  tile = new M(0x625e52, 0.32),
  frit = new M(0xa0b2b1, 0.411),
  window = glazing(-7),
  paint = new M(0xd5d5ce, 0.39);

function round(f, a, b, z, h, bottom, spring, width, n, outer = buff) {
  const x = (a + b) / 2,
    r = width / 2,
    t = spring + r,
    l = x - r,
    u = x + r;
  f.panel(a, l, z, h, 0, outer);
  f.panel(u, b, z, h, 0, outer);
  f.panel(l, u, z, bottom, 0, outer);
  f.panel(l, u, t, h, 0, outer);
  reveal(f, l, u, bottom, spring, {
    frame: bronze,
    divisions: n,
    plane: -0.229,
    transom: 0.642,
    depth: 1.923,
    tint: 0x554737,
    blind: false,
  });
  f.ledge(l - 0.107, u + 0.107, bottom - 0.171, bottom - 0.031, -0.069, 0.112, stone);
  for (const w of [l, u]) f.ledge(w - 0.084, w + 0.084, bottom, spring, -0.034, 0.13, yellow);
  const point = (i, g, d, y) =>
    f.at(x - Math.cos((Math.PI * i) / 10) * (r + g), y ?? spring + Math.sin((Math.PI * i) / 10) * (r + g), d);
  for (let i = 0; i < 10; i++) {
    const j = i + 1;
    quad(point(j, 0, 0), point(i, 0, 0), point(i, 0, 0, t), point(j, 0, 0, t), outer);
    quad(point(i, 0, 0.13), point(j, 0, 0.13), point(j, 0, -0.232), point(i, 0, -0.232), face);
    quad(point(i, 0, 0.13), point(j, 0, 0.13), point(j, 0.212, 0.13), point(i, 0.212, 0.13), i % 2 ? yellow : pale);
    quad(point(j, 0.212, 0.13), point(i, 0.212, 0.13), point(i, 0.212, 0), point(j, 0.212, 0), buff);
    tri(f.at(x, spring, -0.23), point(i, 0, -0.23), point(j, 0, -0.23), window);
    tri(f.at(x, spring, -0.491), point(i, 0, -0.491), point(j, 0, -0.491), bronze);
    if (i % 2 === 0) rod(f.at(x, spring, -0.174), point(i, 0, -0.174), 0.017, bronze, 4);
  }
  f.ledge(l, u, spring - 0.041, spring + 0.055, -0.26, -0.139, bronze);
  for (let i = 1; i < 4; i++) {
    const y = bottom + ((spring - bottom) * i) / 4;
    f.panel(l, u, y, y + 0.026, -0.142, bronze);
  }
}
function cornice(f, h, detailed = true) {
  const w = f.width;
  f.ledge(0, w, h - 1.375, h - 1.179, -0.018, 0.11, face);
  f.ledge(0, w, h - 0.718, h - 0.574, -0.038, 0.216, yellow);
  f.ledge(0, w, h - 0.474, h - 0.227, -0.034, 0.282, pale);
  f.ledge(0, w, h - 0.182, h + 0.064, -0.153, 0.404, tile);
  if (detailed)
    for (let x = 0.141; x < w - 0.137; x += 0.461)
      f.ledge(x - 0.079, x + 0.079, h - 0.956, h - 0.713, -0.016, 0.151, yellow);
}
function lower(f, a, b, z, h, n) {
  for (let j = 0; j < n; j++)
    sash(f, a + ((b - a) * j) / n, a + ((b - a) * (j + 1)) / n, z, h, 0.639, 2.507, stone, ash, {
      frame: metal,
      ratio: 0.496,
      transom: 0.629,
      head: true,
      divisions: 2,
    });
  f.ledge(a, b, 2.796, 3.064, -0.038, 0.187, pale);
}
function side(f, z, h, n, arched) {
  const n0 = n ?? Math.max(1, Math.round(f.width / 3.129)),
    w = f.width / n0;
  if (z < 0.16) lower(f, 0, f.width, z, 3.093, n0);
  for (let i = 0; i < n0; i++) {
    const a = w * i,
      b = w * (i + 1);
    for (const [base, lo, hi, top] of [
      [3.093, 4.133, 6.659, 7.791],
      [7.791, 8.527, 10.896, 11.747],
      [11.747, 12.624, 15.144, 15.931],
    ]) {
      if (z >= top) continue;
      sash(f, a, b, Math.max(base, z), top, lo, hi, buff, stone, {
        ratio: 0.54,
        head: true,
        divisions: 2,
        frame: bronze,
        transom: 0.603,
        plane: -0.187,
      });
    }
    if (arched && w > 1.837) round(f, a, b, 15.931, h, 16.534, 18.46, Math.min(1.471, w - 0.527), 2);
    else
      sash(f, a, b, 15.931, h, 16.541, 19.013, buff, stone, {
        ratio: 0.463,
        divisions: 2,
        frame: bronze,
        transom: 0.597,
      });
  }
  for (const t of [7.592, 11.518, 15.821]) if (t > z) f.ledge(0, f.width, t, t + 0.149, -0.046, 0.089, yellow);
  cornice(f, h);
}
function north(f, z, h, p) {
  const w = f.width;
  base(f, z, 3.676, p, stone, (a, b) => lower(f, a, b, z, 3.676, Math.max(1, Math.round((b - a) / 2.979))));
  for (const x of p) {
    f.ledge(x - 1.59, x + 1.594, 3.164, 3.383, -0.112, 1.121, metal);
    f.ledge(x - 1.712, x + 1.711, 3.365, 3.472, -0.097, 1.229, ash);
    letters(f, 'ROSEBRUGH', x, 3.711, 2.573, 0.233, 0.041, bronze);
    emitter(f.at(x, 3.056, 0.756), 3.452, 1.414, 0xffe4b6, 2);
  }
  const k = w / 7;
  for (let j = 0; j < 7; j++) {
    const a = j * k,
      b = a + k;
    for (let i = 0; i < 3; i++) {
      const lo = 3.676 + i * 4.085;
      sash(f, a, b, lo, lo + 4.085, lo + 0.674, lo + 3.129, buff, pale, {
        ratio: 0.534,
        divisions: 2,
        head: true,
        frame: bronze,
        transom: 0.565,
        plane: -0.186,
      });
    }
    round(f, a, b, 15.931, h, 16.499, 18.467, 1.208, 2);
  }
  for (const u of [0.117, 6.131, w - 6.027, w - 0.123])
    f.ledge(u - 0.124, u + 0.124, 3.023, 19.748, -0.038, 0.197, face);
  cornice(f, h);
}
export function rosebrugh(f, z, h, p) {
  const w = f.width;
  if (w < 3.118) return f.panel(0, w, z, h, 0, buff);
  if (p.length) return north(f, z, h, p);
  if (f.n.y < -0.89 && w > 13.4) {
    // Glass end of the indoor street and the surviving projecting tower.
    const left = 8.106;
    f.ledge(0, left, z, 0.309, -0.05, 0.114, ash);
    f.panel(0, left, 0.306, 21.919, -0.12, window);
    for (let j = 0; j <= 5; j++) {
      const x = (left * j) / 5;
      f.ledge(x - 0.041, x + 0.041, 0.208, h, -0.191, 0.091, aluminium);
    }
    for (let j = 1; j <= 6; j++) f.ledge(0, left, j * 3.362, j * 3.362 + 0.109, -0.224, 0.062, aluminium);
    f.ledge(0, left, h - 0.145, h + 0.067, -0.334, 0.141, paint);
    return side(shift(f, 0, left, w), z, h, 3, true);
  }
  if (w > 37) return side(f, z, h, 12, false);
  if (w > 19) return side(f, z, h, 6, false);
  if (w > 7 && f.o.y < -342) return side(f, z, h, 3, true);
  side(f, z, h, Math.max(1, Math.round(w / 3.268)), f.n.y < -0.81 || f.n.x > 0.811);
}
function garden() {
  // The glass runs continuously between the old east elevation and the
  // new laboratory. A stone row now stands behind the southern glazing,
  // with a second face at Donnelly and a planted floor in the gap.
  const f = segment([747.819, -286.382], [748.121, -342.692]);
  const g = segment([756.222, -342.622], [755.901, -286.343]);
  const count = 9,
    k = f.width / count;
  for (let j = 0; j < count; j++) {
    const a = k * j,
      b = a + k;
    lower(f, a, b, -0.14, 3.091, 2);
    f.ledge(a, b, 3.028, 3.117, -0.143, 0.619, stone);
    const p = shift(f, 0.513, a, b);
    round(p, 0, k, 3.091, 15.427, 4.109, 11.982, k - 1.533, 4);
    p.ledge(0, k, 7.145, 8.357, -0.304, 0.029, face);
    p.ledge(0, k, 7.093, 7.342, -0.304, 0.188, yellow);
    p.ledge(0, k, 8.331, 8.547, -0.304, 0.151, pale);
    for (const x of [a, b]) f.ledge(x - 0.244, x + 0.244, 3.011, 15.652, -0.031, 0.621, yellow);
    f.ledge(a, b, 15.263, 15.556, -0.088, 0.667, pale);
    for (const l of [a, a + k / 2]) round(f, l, l + k / 2, 15.543, 22.02, 15.999, 18.349, 1.527, 2);
  }
  cornice(f, 22.02);
  for (let a = 0.256; a < f.width - 0.221; a += 0.501) {
    f.ledge(a - 0.155, a + 0.155, 19.926, 20.294, -0.032, 0.101, face);
    f.ledge(a - 0.181, a + 0.181, 20.271, 20.361, -0.017, 0.128, yellow);
  }
  for (let j = 0; j < 6; j++) {
    const t = j * 3.626;
    reveal(g, 0, g.width, t, t + 3.371, {
      frame: aluminium,
      divisions: 32,
      plane: -0.123,
      depth: 1.81,
      tint: 0x667171,
      transom: 0.73,
      blind: false,
    });
    g.ledge(0, g.width, t + 3.32, t + 3.629, -0.237, 0.102, j === 3 ? bronze : paint);
    if (j > 0) {
      g.ledge(0, g.width, t - 0.105, t + 0.043, -0.037, 1.683, paint);
      g.panel(0.033, g.width - 0.041, t + 0.046, t + 1.126, 1.574, window);
      g.ledge(0, g.width, t + 1.098, t + 1.163, 1.542, 1.664, aluminium);
    }
  }
  g.panel(0, g.width, 21.737, 22.071, 0, paint);
  for (let t = 1.098; t < g.width; t += 3.429) {
    const p = g.at(t, 17.925, 1.217);
    rod(p, p.sub(Z.scale(0.656)), 0.091, new M(0xfff1dd, 1.561), 7);
  }
  B(747.81, -342.697, 0.019, 756.232, -284.481, 0.169, new M(0x856442, 0.0218));
  B(748.573, -335.948, 0.174, 750.864, -290.378, 0.711, tile);
  place(v(749.821, -334.987), v(0, 1), () => {
    shrubs(0, 44, 0.528, 0.594, 1.564);
    shrubs(0, 44, -0.457, 0.619, 0.971);
    for (let i = 0; i < 48; i++) {
      const x = 0.68 + i * 0.891,
        y = 0.103 + 0.442 * Math.sin(i * 4.75),
        h = 2.876 + 1.714 * Math.abs(Math.cos(i * 8.616));
      rod(v(x, y, 0.562), v(x + 0.182, y + 0.14, h), 0.048, new M(0x788b45, 0.0217), 5);
      for (let j = 0; j < 4; j++) {
        const t = h - 0.786 + 0.147 * j;
        const a = v(x + 0.128, y, t),
          b = v(x + 0.461 * Math.sin(i + j), y + 0.483 * Math.cos(j * 1.26), t + 0.612);
        const leaf = new M(0x4a6a38, 0.0217);
        tri(a, b, a.add(v(0.119, 0, 0.401)), leaf);
        tri(a, a.add(v(-0.121, 0.021, 0.239)), b, leaf);
      }
    }
  });
  for (let i = 0; i < 5; i++) {
    const y = -332.662 + i * 8.089;
    B(750.931, y, 0.159, 751.193, y + 6.724, 0.572, bronze);
    B(750.465, y, 0.554, 751.418, y + 6.724, 0.682, new M(0x9f7145, 0.0218));
  }
  for (let i = 0; i < 31; i++) {
    const a = (i * g.width) / 31,
      b = ((i + 1) * g.width) / 31;
    const p = g.at(a, 22.02),
      r = g.at(b, 22.02),
      u = g.at(b, 22.02, 8.121),
      q = g.at(a, 22.02, 8.121);
    if (i < 4) quad(p, r, u, q, slate);
    else {
      quad(p, r, u, q, window);
      quad(q, u, r, p, window);
      rod(p, q, 0.062, paint, 6);
    }
  }
  for (const d of [0, 2.511, 5.391, 8.142]) rod(g.at(0, 22.071, d), g.at(g.width, 22.071, d), 0.069, paint, 6);
  const end = segment([755.917, -286.183], [747.659, -286.221]);
  end.panel(0, end.width, 0, 22.08, 0, buff);
  for (const z of [4.761, 8.744, 12.712, 16.813]) end.ledge(4.47, 5.893, z, z + 2.343, -0.039, 0.118, bronze);
}
export function roseRoof() {
  plate(
    [
      [755.9, -284.54],
      [755.91, -286.418],
      [747.873, -286.382],
      [748.146, -342.692],
      [741.09, -342.71],
      [741.13, -350.04],
      [733.79, -350.08],
      [733.78, -347.75],
      [728.4, -347.78],
      [728.17, -307.62],
      [736.94, -307.57],
      [736.81, -286.16],
      [734.84, -286.17],
      [734.81, -281.12],
      [755.88, -281],
    ],
    22.02,
    slate,
  );
  for (const [x, y, w, d, h] of [
    [734.221, -349.397, 6.38, 7.641, 2.916],
    [736.93, -340.011, 4.638, 3.428, 1.449],
    [730.512, -319.348, 4.82, 5.091, 2.063],
    [740.153, -302.112, 3.641, 6.381, 1.271],
    [742.316, -289.328, 2.921, 3.751, 0.671],
  ]) {
    B(x, y, 22.013, x + w, y + d, 22.021 + h, ash);
    B(x - 0.097, y - 0.109, 21.988 + h, x + w + 0.114, y + d + 0.116, 22.173 + h, tile);
  }
  for (const [x, y, u, t] of [
    [743.93, -308.128, 743.795, -328.746],
    [743.795, -328.746, 731.472, -328.576],
    [731.472, -328.576, 742.898, -318.245],
    [741.214, -307.647, 741.12, -286.886],
  ]) {
    rod(v(x, y, 22.456), v(u, t, 22.419), 0.231, aluminium, 7);
  }
  garden();
}
