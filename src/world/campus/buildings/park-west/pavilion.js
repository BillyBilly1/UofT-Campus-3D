// Varsity Pavilion. Track side photographs and the 2024 roof distinguish
// the long single-storey precast gallery, separate end room, and the
// much higher west-leaning sports hall carried on round columns.
import {
  B,
  M,
  v,
  rod,
  quad,
  plate,
  metal,
  light,
  ash,
  pale,
  segment,
  shift,
  reveal,
  aluminium,
  door,
} from '../park-east/common.js';
import { glazing } from '../interiors.js';
const brick = new M(0x9a4733, 0.0215),
  concrete = new M(0x7d7a75, 0.0214),
  zinc = new M(0x63717b, 0.364),
  lead = new M(0x49535a, 0.299),
  panels = new M(0xb6bcc0, 0.366),
  blue = new M(0x354e85, 0.347),
  stone = new M(0xb7b3aa, 0.0214),
  tar = new M(0x747272, 0.0214),
  glass = glazing(-7),
  low = 4.451,
  high = 8.978;
const west = [
  [596.33, 442.11],
  [604.01, 443.63],
  [608.24, 447.87],
  [610.27, 445.86],
  [613.83, 443.1],
  [611.11, 433.8],
  [596.18, 438.78],
];
const path = [
  [592.62, 439.71],
  [611.85, 433.02],
  [653.24, 433.06],
  [654.75, 434.16],
  [656.55, 428.02],
  [592.73, 427.62],
];
const east = [
  [654.75, 434.16],
  [678.29, 448.86],
  [681.18, 444.22],
  [687.26, 448.13],
  [690.15, 443.7],
  [693.01, 443.73],
  [693.01, 444.77],
  [709.99, 444.92],
  [710.14, 428.41],
  [681.15, 428.15],
  [681.14, 427.41],
  [677.15, 427.46],
  [677.16, 428.2],
  [661.26, 428.11],
  [661.24, 430.33],
  [660.81, 430.76],
  [656.55, 428.02],
];
function screen(f, start, end) {
  const w = end - start,
    n = Math.ceil(w / 2.019);
  for (let i = 0; i <= n; i++) {
    const x = start + (i * w) / n;
    f.ledge(x - 0.039, x + 0.039, 0.129, 1.646, 0.298, 0.379, metal);
    for (let j = 1; j < 7 && i < n; j++) {
      const a = x + (w * j) / (7 * n);
      f.panel(a - 0.014, a + 0.014, 0.241, 1.473, 0.337, lead);
    }
  }
  for (const z of [0.23, 1.437]) f.ledge(start, end, z, z + 0.074, 0.294, 0.388, metal);
}
function gallery(f) {
  const w = f.width,
    n = Math.round(w / 5.154);
  for (let i = 0; i <= n; i++) {
    const x = ((w - 0.523) * i) / n + 0.251;
    rod(f.at(x, 0.089, -0.501), f.at(x, 3.893, -0.501), 0.146, stone, 9);
    rod(f.at(x, 3.781, -0.501), f.at(x, 3.969, -0.501), 0.218, concrete, 8);
    if (i < n) f.ledge((w * i) / n, (w * (i + 1)) / n - 0.023, 3.938, 4.391, -5.316, 0.061, light);
  }
  f.ledge(0, w, 3.86, 4.217, -1.053, -0.055, ash);
  f.ledge(0, w, 4.341, low, -0.318, 0.143, zinc);
  if (w > 20) screen(f, 0.05, w - 0.047);
}
function glazed(f, h) {
  const w = f.width;
  reveal(f, 0, w, 0.338, h - 0.154, {
    frame: aluminium,
    divisions: Math.ceil(w / 1.311),
    plane: -0.091,
    depth: 2.316,
    transom: 0.428,
    blind: false,
    glass,
  });
  f.ledge(0, w, -0.147, 0.34, -0.127, 0.071, stone);
  f.ledge(0, w, h - 0.151, h, -0.151, 0.084, aluminium);
  for (const z of [1.75, 5.923, 8.41]) if (z < h) f.ledge(0, w, z, z + 0.063, -0.134, 0.042, aluminium);
  if (w > 4.8) {
    const x = w * 0.321;
    f.panel(x, x + 0.378, 0.368, h - 0.163, -0.047, blue);
    for (const a of [x, x + 0.377]) f.panel(a - 0.031, a + 0.032, 0.326, h - 0.132, -0.011, panels);
  }
}
function arenaHall(f) {
  const w = f.width;
  const g = shift(f, -2.061);
  g.panel(0, w, -0.108, 0.238, 0, stone);
  reveal(g, 0, w - 5.731, 0.235, 3.911, {
    frame: aluminium,
    divisions: 14,
    transom: 0.457,
    depth: 1.582,
    plane: -0.097,
    tint: 0x586574,
  });
  door(g, w - 4.54, 0.185, 3.916, 1.195, aluminium);
  reveal(g, w - 3.349, w, 0.224, 3.912, {
    frame: aluminium,
    divisions: 2,
    transom: 0.437,
    depth: 1.502,
    plane: -0.112,
  });
  f.ledge(0, w, 3.913, 4.156, -2.413, 0.189, zinc);
  f.ledge(0, w, 4.092, 4.332, -0.514, 0.094, lead);
  for (let i = 0; i < 7; i++) {
    const x = (w * (i + 0.4)) / 7;
    rod(f.at(x, 0.071, -0.454), f.at(x, 3.926, -0.454), 0.183, stone, 10);
  }
  const change = w * 0.605;
  // Sloping left edge of the glass and the two aluminium roof pitches
  // meet at the fold. The north light is split by two broad blue bands.
  const eave = (x) => (x <= change ? 8.172 + x * 0.052 : 9.045 - 0.088 * (x - change));
  for (let i = 0; i < 8; i++) {
    const a = (i * change) / 8,
      b = ((i + 1) * change) / 8;
    quad(f.at(b, 4.229), f.at(a, 4.229), f.at(a, eave(a)), f.at(b, eave(b)), panels);
    for (let z = 4.484; z < 8.819; z += 0.514) if (z + 0.068 < eave(a)) f.panel(a, b, z, z + 0.017, 0.018, zinc);
    f.panel(a, a + 0.016, 4.234, eave(a), 0.019, zinc);
  }
  f.ledge(0, change, 4.169, 4.284, -0.143, 0.071, ash);
  reveal(f, change, w, 4.21, 7.869, {
    depth: 1.88,
    plane: -0.126,
    divisions: 6,
    transom: 0.548,
    glass,
    frame: zinc,
    sill: false,
  });
  for (const z of [4.238, 5.226, 6.337, 7.239]) {
    f.panel(change, w, z, z + 0.369, -0.078, blue);
    f.ledge(change, w, z - 0.051, z, -0.189, 0.036, zinc);
  }
  quad(f.at(w, 7.862), f.at(change, 7.862), f.at(change, eave(change)), f.at(w, eave(w)), blue);
  for (const [a, b] of [
    [0, change],
    [change, w],
  ]) {
    const p = f.at(a, eave(a), 0.069),
      q = f.at(b, eave(b), 0.069);
    rod(p, q, 0.155, zinc, 6);
    quad(q, p, p.sub(f.n.scale(4.434)), q.sub(f.n.scale(4.434)), tar);
    quad(f.at(a, eave(a), -4.434), f.at(b, eave(b), -4.434), f.at(b, 7.932, -4.434), f.at(a, 7.932, -4.434), zinc);
  }
  for (const [a, b] of [
    [0, 1.058],
    [w, w - 0.556],
  ])
    rod(f.at(a, 4.013, 0.131), f.at(b, eave(b), 0.159), 0.169, zinc, 6);
  rod(f.at(change, 4.068, 0.122), f.at(change, eave(change), 0.146), 0.129, zinc, 6);
  f.ledge(w * 0.432, w * 0.445, 5.219, 7.032, -0.04, 0.163, steel);
  screen(f, 0.021, w - 0.06);
}
const steel = new M(0x758083, 0.319);
export function pavilion(f, z, h, p, id) {
  const x = f.o.x,
    y = f.o.y,
    w = f.width;
  if (id === 138554) {
    f.panel(0, w, z, low, 0, brick);
    f.ledge(0, w, low - 0.13, low + 0.062, -0.146, 0.07, light);
    if (x > 610 && y > 442) f.ledge(0.173, 1.514, 0.166, 2.748, -0.027, 0.042, blue);
    return;
  }
  if (x < 655 && f.n.y > 0.62) {
    if (w > 36) return gallery(f);
    if (w > 24) return arenaHall(f);
    if (w > 3) {
      f.ledge(0, w, 3.938, 4.331, -1.01, 0.041, stone);
      f.ledge(0, w, 4.308, 4.482, -0.313, 0.138, zinc);
      return;
    }
  }

  // At the south-west end the roof slab reaches the street. Keep the
  // surveyed Devonshire route clear between the piers and the curb.
  if (x < 594 && f.n.x < -0.92) {
    f.ledge(0, w, 3.831, 4.263, -0.761, 0.051, concrete);
    f.ledge(0, w, 4.244, low, -0.771, 0.09, pale);
    for (const a of [0.352, w - 0.379]) rod(f.at(a, 0.092, -0.391), f.at(a, 3.914, -0.391), 0.158, stone, 9);
    shift(f, -3.583).ledge(0, w - 0.407, -0.097, 3.971, -0.365, 0.069, concrete);
    return;
  }
  if (f.n.y < -0.95 && w > 60) {
    f.ledge(w - 3.728, w, 3.834, low, -0.737, 0.057, ash);
    f = shift(f, 0, 0, w - 3.576);
    f.panel(0, f.width, z, low, 0, concrete);
    f.ledge(0, f.width, low - 0.284, low, -0.149, 0.127, light);
    f.ledge(0, f.width, 0.162, 0.528, -0.092, 0.045, ash);
    const n = Math.ceil(f.width / 3.172);
    for (let i = 0; i < n; i++) f.panel((f.width * i) / n, (f.width * i) / n + 0.029, 0.481, low - 0.097, 0.009, lead);
    if (w > 60)
      for (const a of [2.518, 22.37, 48.49]) {
        f.ledge(a, a + 3.462, 0.182, 2.874, -0.033, 0.053, zinc);
        for (let i = 0; i < 12; i++) f.panel(a + 0.067, a + 3.403, 0.39 + 0.186 * i, 0.436 + 0.186 * i, 0.074, lead);
      }
    return;
  }
  if (x < 689.3 && x > 678 && y > 442) return glazed(f, high);
  if ((x > 690 && y > 444 && f.n.y > 0.8) || (x > 709 && f.n.x > 0.91) || y < 431) {
    f.panel(0, w, z, 3.158, 0, concrete);
    f.ledge(0, w, 3.072, 7.931, -0.107, 0.189, brick);
    f.ledge(0, w, 7.917, 8.03, -0.133, 0.241, light);
    if (w > 15) {
      for (let a = 0.349; a < w; a += 4.651) f.panel(a, a + 0.042, 0.191, 3.072, 0.014, lead);
      if (f.n.y > 0) {
        f.ledge(1.963, 4.069, 0.168, 2.754, -0.089, 0.109, lead);
        f.panel(2.033, 4.012, 0.243, 2.64, 0.117, zinc);
      }
    }
    return;
  }
  f.panel(0, w, z, 8.033, 0, zinc);
}
function westCompound() {
  // The small brick room has an unbroken west wall. Immediately north
  // of it the aerial shows two paired rectangular covers and a separate
  // compound gate behind the sidewalk, angled to the end of the track.
  const pad = [
    [596.213, 441.901],
    [596.497, 463.187],
    [600.741, 457.246],
    [609.221, 448.713],
    [608.136, 447.614],
    [603.874, 443.541],
  ];
  plate(pad, 0.161, concrete);
  B(592.676, 427.63, 0.027, 596.221, 439.681, 0.173, ash);
  B(591.831, 439.678, 0.043, 596.433, 462.697, 0.171, ash);
  for (let i = 0; i < 12; i++) B(591.81, 440.18 + i * 1.881, 0.138, 596.421, 440.207 + i * 1.881, 0.176, concrete);
  const curb = segment([596.313, 442.013], [596.594, 463.992]);
  for (const [a, b] of [
    [0, 5.946],
    [5.981, 10.132],
    [10.197, 18.347],
    [18.409, 21.876],
  ]) {
    const n = Math.ceil((b - a) / 2.443);
    for (let i = 0; i <= n; i++) {
      const x = a + (i * (b - a)) / n;
      curb.ledge(x - 0.043, x + 0.043, 0.114, 2.421, -0.077, 0.037, metal);
      if (i < n)
        for (let j = 1; j < 11; j++) {
          const c = x + (j * (b - a)) / (11 * n);
          curb.panel(c - 0.014, c + 0.014, 0.291, 2.273, 0.03, metal);
        }
    }
    for (const t of [0.245, 2.218]) curb.ledge(a, b, t, t + 0.061, -0.089, 0.063, metal);
    if (b - a < 5) rod(curb.at(a, 0.303), curb.at(b, 2.205), 0.029, zinc, 6);
  }
  for (const [a, b] of [
    [
      [600.531, 456.784],
      [603.464, 453.271],
    ],
    [
      [604.239, 452.662],
      [608.404, 448.427],
    ],
  ]) {
    const f = segment(a, b),
      w = f.width;
    f.ledge(0, w, 0.155, 0.356, -4.317, 0.072, ash);
    f.ledge(0.053, w - 0.048, 0.349, 0.462, -4.229, 0.025, steel);
    for (let i = 0; i < 10; i++) f.ledge(0.129, w - 0.114, 0.445, 0.479, -4.101 + i * 0.39, -3.737 + i * 0.39, panels);
    f.ledge(-0.016, w + 0.041, 0.162, 1.427, -0.119, 0.052, lead);
    f.ledge(0.02, w - 0.04, 1.397, 1.517, -0.189, 0.129, zinc);
    for (const x of [0.036, w - 0.036]) f.ledge(x - 0.078, x + 0.071, 0.176, 1.721, -0.154, 0.113, metal);
  }
  // Drainage and roof vents visible on the separate red brick room.
  for (const [x, y] of [
    [598.171, 440.662],
    [609.489, 441.238],
  ]) {
    rod(v(x, y, 4.506), v(x, y, 4.664), 0.323, lead, 8);
    rod(v(x, y, 4.65), v(x, y, 4.743), 0.36, steel, 8);
  }
  // Open access gaps at the two stadium light towers. The longitudinal
  // fence lies west of the surveyed outer lane and east of the walkway.
  for (const [a, b] of [
    [464.011, 473.34],
    [476.63, 493.872],
    [498.917, 564.27],
    [568.104, 583.197],
  ]) {
    const f = segment([595.174, a], [595.226, b]),
      n = Math.ceil(f.width / 3.157);
    for (let i = 0; i <= n; i++) {
      const x = (f.width * i) / n;
      f.ledge(x - 0.041, x + 0.041, 0.091, 2.328, -0.081, 0.043, metal);
      if (i < n)
        for (let j = 1; j < 12; j++) {
          const c = x + (f.width * j) / (12 * n);
          f.panel(c - 0.017, c + 0.017, 0.218, 2.176, 0.011, lead);
        }
    }
    for (const t of [0.226, 0.547, 2.116]) f.ledge(0, f.width, t, t + 0.053, -0.049, 0.04, metal);
  }
}
export function pavilionRoof() {
  westCompound();
  // The edge beams have exposed soffits and a visible return wall
  // behind the covered gallery as seen from the track.
  const back = segment([596.238, 427.883], [656.502, 428.26]);
  back.panel(0, back.width, 0.122, 4.198, 0, concrete);
  for (let x = 2.566; x < back.width - 0.054; x += 5.22) {
    back.ledge(x - 0.113, x + 0.117, 0.107, 3.966, -0.078, 0.167, ash);
    back.ledge(x - 0.143, x + 0.147, 3.729, 3.919, -0.033, 0.278, light);
  }
  plate(path, low, tar);
  plate(path, 3.918, concrete, true);
  plate(west, low + 0.067, concrete);
  plate(east, 7.992, tar);
  plate(
    [
      [678.29, 448.86],
      [681.18, 444.22],
      [687.26, 448.13],
      [690.15, 443.7],
      [682.71, 439.35],
    ],
    high,
    ash,
  );
  B(611.82, 428.025, 0.023, 653.666, 433.282, 0.156, ash);
  B(681.46, 431.377, 7.988, 695.46, 436.824, 9.039, zinc);
  for (let i = 0; i < 4; i++) {
    const x = 681.874 + i * 3.328;
    B(x, 431.689, 9.036, x + 3.086, 436.558, 9.521, aluminium);
    B(x + 0.157, 432.044, 9.514, x + 2.829, 436.113, 9.533, lead);
  }
  for (const y of [430.883, 437.429]) {
    for (let i = 0; i < 8; i++) {
      const x = 680.822 + i * 2.169;
      B(x, y, 8.004, x + 0.089, y + 0.094, 10.013, metal);
    }
    for (let j = 0; j < 8; j++)
      B(680.82, y + 0.078, 8.293 + j * 0.217, 696.121, y + 0.161, 8.396 + j * 0.217, aluminium);
  }
  const end = segment([654.72, 434.166], [656.54, 428.027]);
  end.panel(0, end.width, -0.111, 7.993, 0.009, zinc);
}
