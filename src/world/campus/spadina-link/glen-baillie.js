// City of Toronto, Kensington Market HCD Vol. 2 (Jan 2025), pp. 99–100.
// The shared recessed arches belong to the odd row. The paired porches,
// small dormers and ground bays belong to the opposite, clapboard row.
// The shape and colour changes follow the published street views. Inset
// distances, drapery, vestibule lights and hardware are interpretive.
import {
  M,
  B,
  v,
  quad,
  tri,
  panel,
  rod,
  pipe,
  line,
  wall,
  paint,
  brass,
  iron,
  zinc,
  lead,
  ash,
  stone,
  limestone,
  cream,
  glass,
  deep,
  shadow,
  satin,
  glow,
  lights,
  side,
  casing,
  under,
  ledge,
  meter,
} from './detail.js';
import { oddCentres, evenCentres, oddDepth, springHalf, oddSteps } from './glen-plan.js';
const lavender = new M(0xaaa7b5, 0.0215),
  oat = new M(0xc3a987, 0.0215),
  dove = new M(0xb7b6ae, 0.0215),
  sage = new M(0x99a779, 0.29),
  olive = new M(0x98965c, 0.29),
  pool = new M(0x899c90, 0.29),
  ivory = paint.white,
  coal = paint.charcoal;
const asphalt = new M(0x716d66, 0.0213),
  joint = new M(0x706c64, 0.0214),
  pavers = new M(0xb8a798, 0.0214),
  walk = new M(0xada391, 0.0214),
  pad = new M(0xa19887, 0.0214),
  claret = new M(0x653840, 0.29);
export function glenYard(id, h) {
  if (id === 140636) {
    // The flats at the back of the two-storey mansard have a lower roof.
    B(65.936, -848.27, h - 0.06, 91.23, -847.18, 5.285, lead);
    B(65.935, -849.724, 5.265, 91.23, -847.17, 5.354, ash);
    return true;
  }
  if (id !== 140635) return false;
  for (const [x, y, z] of [
    [71.38, -868.64, 0.815],
    [78.15, -871.3, 0.533],
    [86.59, -872.74, 0.827],
  ]) {
    B(x - 0.204, y - 0.16, h, x + 0.199, y + 0.163, h + z, wall.rust);
    B(x - 0.226, y - 0.19, h + z, x + 0.223, y + 0.191, h + z + 0.051, stone);
    pipe(x, y, h + z + 0.051, h + z + 0.22, 0.113, lead, 8);
  }
  // 2025 orthophoto. Concrete court widens at the two rows. The narrow
  // paved passage runs to the Spadina sidewalk between #326 and its neighbour.
  under(60.8, 95.92, -862.15, -851.26, 0.149, pad);
  under(95.75, 127.66, -856.39, -851.43, 0.151, asphalt);
  for (const x of [64.492, 68.674, 72.76, 77.552, 81.861, 86.179, 90.79, 94.979])
    under(x, x + 0.025, -862.15, -851.27, 0.1518, joint);
  for (const y of [-859.941, -854.047]) under(60.81, 95.71, y, y + 0.021, 0.152, joint);
  B(65.48, -863.6, 0.123, 91.23, -861.86, 0.179, walk);
  B(65.86, -851.53, 0.122, 91.36, -849.32, 0.179, walk);
  for (const [a, b] of [
    [-863.5, -861.86],
    [-851.53, -849.46],
  ])
    for (let i = 0; i < 15; i++) under(67.117 + i * 1.652, 67.136 + i * 1.652, a, b, 0.181, joint);
  for (const [x, y] of [
    [91.898, -860.216],
    [68.027, -853.32],
    [110.548, -855.869],
  ]) {
    under(x - 0.258, x + 0.258, y - 0.348, y + 0.348, 0.155, shadow);
    for (let i = -4; i <= 4; i++)
      under(x - 0.248, x + 0.248, y + 0.072 * i - 0.017, y + 0.072 * i + 0.018, 0.159, iron);
  }
  return true;
}
function sash(l, r, b, t, trim, fit, y = 0, split = 1) {
  const x = (l + r) / 2,
    w = r - l;
  lights(l, r, b, t, split, trim, y, 1.088);
  casing(l - 0.023, r + 0.024, y - 0.046, b - 0.047, t + 0.042, trim, 0.067);
  B(l - 0.084, y - 0.112, b - 0.101, r + 0.088, y + 0.166, b + 0.012, trim);
  B(l - 0.082, y - 0.083, t - 0.014, r + 0.084, y + 0.039, t + 0.059, trim);
  panel(l, r, y + 0.074, b + (t - b) * 0.487, b + (t - b) * 0.487 + 0.048, trim);
  switch (fit) {
    case 'roll':
      B(l, y + 0.304, t - 0.556, r, y + 0.326, t, paint.ivory);
      B(l, y + 0.28, t - 0.574, r, y + 0.314, t - 0.536, zinc);
      break;
    case 'slats':
      for (let i = 1; i <= 8; i++) panel(l, r, y + 0.304, t - i * 0.094, t - i * 0.094 + 0.071, satin);
      break;
    case 'books':
      for (const z of [b + 0.201, b + 0.568]) {
        B(l, y + 0.558, z, r, y + 0.834, z + 0.038, wall.brown);
        for (const [d, m, H] of [
          [0.049, wall.red, 0.217],
          [0.123, paint.green, 0.291],
          [0.172, paint.gray, 0.235],
          [0.227, wall.cream, 0.244],
          [0.428, paint.wine, 0.171],
        ])
          B(l + d, y + 0.587, z + 0.039, l + d + 0.041, y + 0.757, z + H, m);
      }
      break;
    case 'lamp':
      pipe(x, y + 0.592, b, b + 0.572, 0.025, brass, 6);
      pipe(x, y + 0.592, b + 0.516, b + 0.758, 0.136, glow, 8);
      break;
    case 'bars':
      for (let k = 1; k < 5; k++) panel(l + (w * k) / 5, r - (w * (5 - k)) / 5 + 0.025, y + 0.108, b, t, trim);
      break;
    default:
      for (const [a, c] of [
        [l, l + w * 0.196],
        [r - w * 0.293, r],
      ])
        panel(a, c, y + 0.413, b, t, fit || cream);
  }
}
function brickEnd(a, b, base, h, m, trim, lower, upper) {
  const x = (a + b) / 2,
    t = 2.736;
  function band(l, r, z, u, s, p, coat, fit) {
    panel(l, r, 0, z, s, coat);
    panel(l, r, 0, p, u, coat);
    sash(l, r, s, p, trim, fit);
  }
  if (Array.isArray(lower)) {
    const l = x - 0.751,
      r = x + 0.751;
    panel(a, l, 0, 0.09, 3.353, m);
    panel(x - 0.118, x + 0.118, 0, 0.09, 3.353, m);
    panel(r, b, 0, 0.09, 3.353, m);
    band(l, x - 0.118, 0.09, 3.353, 1.092, t, m, lower[0]);
    band(x + 0.118, r, 0.09, 3.353, 1.092, t, m, lower[1]);
  } else {
    const l = x - 0.543,
      r = x + 0.543;
    panel(a, l, 0, 0.09, 3.353, m);
    panel(r, b, 0, 0.09, 3.353, m);
    band(l, r, 0.09, 3.353, 1.049, t, m, lower);
  }
  panel(a, b, -0.018, 0.135, 0.892, base);
  const l = x - 0.466,
    r = x + 0.466;
  panel(a, l, 0, 3.353, h, m);
  panel(r, b, 0, 3.353, h, m);
  band(l, r, 3.353, h, 3.978, 5.657, m, upper);
  for (const p of [a + 0.067, b - 0.079]) B(p - 0.075, -0.12, 3.107, p + 0.076, 0.014, h - 0.098, m);
  for (const z of [3.25, 3.356, h - 0.286, h - 0.136]) ledge(a, b, 0.105, z, 0.074, m);
  for (let p = a + 0.182; p < b - 0.163; p += 0.232) B(p - 0.068, -0.087, 3.088, p + 0.067, 0.006, 3.287, m);
}
// A full intrados and closed soffit. The arc's edges are computed once
// and reused by both the brick spandrel and its return into the porch.
function arch(c, m, cladding, h, left, right, d0, d1, n, leaf) {
  const l = c - springHalf,
    r = c + springHalf,
    top = 3.526,
    z = 2.037,
    depth = oddDepth;
  const arc = (i, d = 0, bonus = 0) => {
    const t = (Math.PI * i) / 24;
    return v(c - (springHalf + bonus) * Math.cos(t), d, z + (1.314 + bonus) * Math.sin(t));
  };
  side(l, 0, depth, 0.151, z, m);
  side(r, 0, depth, 0.151, z, m, true);
  for (let i = 0; i < 24; i++) {
    const a = arc(i),
      b = arc(i + 1),
      A = arc(i, depth),
      D = arc(i + 1, depth);
    quad(a, b, v(b.x, 0, top), v(a.x, 0, top), m);
    quad(a, A, D, b, claret);
    quad(arc(i, -0.028), arc(i + 1, -0.028), arc(i + 1, -0.028, 0.112), arc(i, -0.028, 0.112), m);
    rod(arc(i, -0.029), arc(i, -0.029, 0.109), 0.0049, ash, 4);
  }
  for (const [d, material] of [
    [-0.01, ash],
    [-0.033, cladding],
  ])
    ledge(l, r, -d, top + (d < -0.02 ? 0.044 : 0), 0.044, material);
  const x1 = l + 0.261,
    x2 = r - 0.261,
    y = depth;
  const glassTop = 3.012,
    base = oddSteps.at(-1)[1];
  panel(l, r, y, glassTop, top, cladding);
  for (const [a, b, door, trim, no] of [
    [x1, c - 0.108, left, d0, n],
    [c + 0.108, x2, right, d1, n + 2],
  ]) {
    leaf((a + b) / 2, y, base, glassTop, b - a, door);
    B(a - 0.043, y - 0.059, base, a + 0.014, y + 0.04, glassTop, trim);
    B(b - 0.016, y - 0.059, base, b + 0.045, y + 0.04, glassTop, trim);
    B(a - 0.055, y - 0.079, glassTop - 0.032, b + 0.05, y + 0.04, glassTop + 0.053, trim);
    line(String(no), (a + b) / 2, y - 0.024, 2.809, 0.316, 0.161, no === 15 ? coal : ivory, 0);
  }
  panel(l, x1, y, base, glassTop, cladding);
  panel(c - 0.108, c + 0.108, y, base, glassTop, cladding);
  panel(x2, r, y, base, glassTop, cladding);
  B(c - 0.076, y - 0.113, 2.076, c + 0.076, y + 0.008, 2.388, claret);
  panel(c - 0.053, c + 0.053, y - 0.116, 2.121, 2.336, glow);
  for (const [j, [d, t]] of oddSteps.entries())
    B(l, d, j ? oddSteps[j - 1][1] : 0.105, r, depth + 0.029, t, n === 5 ? claret : stone);
  for (const [p, sgn] of [
    [l + 0.039, 1],
    [r - 0.039, -1],
  ]) {
    for (let i = 0; i < 4; i++) pipe(p, oddSteps[i][0] + 0.042, oddSteps[i][1], oddSteps[i][1] + 0.681, 0.022, iron, 5);
    rod(v(p, -0.606, 0.949), v(p, 0.312, 1.399), 0.027, iron, 6);
    rod(v(p, 0.312, 1.399), v(p, y - 0.04, 1.399), 0.027, iron, 6);
  }
  for (const [a, b, fit] of [
    [l, c, n === 5 ? 'slats' : 'roll'],
    [c, r, n === 9 ? 'books' : 'lamp'],
  ]) {
    const x = (a + b) / 2,
      p = x - 0.399,
      q = x + 0.399;
    panel(a, p, 0, top, h, cladding);
    panel(q, b, 0, top, h, cladding);
    panel(p, q, 0, top, 3.914, cladding);
    panel(p, q, 0, 5.587, h, cladding);
    sash(p, q, 3.914, 5.587, ivory, fit);
    // #9–15 retain the staggered hexagonal shingle tails.
    for (let k = 0, z = top + 0.15; z < h - 0.32; z += 0.169, k++) {
      let bands =
        z < 3.807 || z > 5.696
          ? [[a, b]]
          : [
              [a, p - 0.033],
              [q + 0.033, b],
            ];
      for (const [a, b] of bands) {
        panel(a, b, -0.012, z, z + 0.015, ash);
        if (n > 5)
          for (let y = a + (k % 2) * 0.087; y < b - 0.16; y += 0.175)
            tri(v(y, -0.014, z), v(y + 0.087, -0.015, z - 0.031), v(y + 0.173, -0.014, z), cladding);
      }
    }
  }
  ledge(l, r, 0.119, h - 0.291, 0.155, ivory);
  ledge(l, r, 0.167, h - 0.142, 0.081, cladding);
}
function odd(w, h, leaf) {
  const [a, b, c] = oddCentres,
    r = springHalf;
  brickEnd(0, a - r, paint.rose, h, wall.scarlet, ivory, ['roll', 'bars'], 'slats');
  arch(a, wall.rust, wall.pale, h, paint.ivory, claret, ivory, ivory, 5, leaf);
  brickEnd(a + r, 8.415, lavender, h, lavender, ivory, paint.cream, 'books');
  brickEnd(8.415, b - r, oat, h, oat, paint.cream, ['bars', 'slats'], 'roll');
  arch(b, wall.brown, oat, h, paint.bottle, paint.maroon, paint.cream, paint.ivory, 9, leaf);
  brickEnd(b + r, 17.011, wall.ox, h, wall.brick, paint.cream, 'lamp', paint.cream);
  brickEnd(17.011, c - r, dove, h, dove, ivory, 'books', 'slats');
  arch(c, dove, dove, h, coal, paint.ivory, ivory, paint.gray, 13, leaf);
  brickEnd(c + r, w, dove, h, dove, paint.gray, 'roll', 'lamp');
  for (const [p, m] of [
    [a - r - 0.142, lead],
    [8.411, satin],
    [b + r + 0.142, wall.brown],
    [17.024, ash],
    [w - 0.18, zinc],
  ])
    pipe(p, -0.152, 0.231, h - 0.084, 0.046, m);
  ledge(0, w, 0.154, h - 0.084, 0.127, zinc);
  meter(a - r - 0.426, -0.06, 1.414);
  meter(8.949, -0.034, 1.227);
}
function clap(a, b, z, t, m, y = 0) {
  if (b <= a) return;
  panel(a, b, y, z, t, m);
  for (let i = 0.26; i + z < t - 0.043; i += 0.274) panel(a, b, y - 0.006, i + z, i + z + 0.013, lead);
}
function bay(x, coat, mode, fit) {
  const a = x - 1.03,
    b = x + 1.03,
    l = x - 0.769,
    r = x + 0.769,
    y = -0.464;
  const s = mode === 'low' ? 0.621 : 0.76,
    t = mode === 'low' ? 1.665 : 2.267;
  const wing = (p, q, y0, y1, sgn) => {
    const u = v(p, y0, 0.11),
      w = v(q, y1, 0.11),
      U = v(p, y0, 2.363),
      W = v(q, y1, 2.363);
    quad(u, w, W, U, coat);
    for (let i = 0.346; i < 2.29; i += 0.274)
      quad(v(p, y0 - 0.002, i), v(q, y1 - 0.002, i), v(q, y1 - 0.002, i + 0.014), v(p, y0 - 0.002, i + 0.014), ash);
  };
  wing(a, l, 0, y);
  wing(r, b, y, 0);
  clap(l, r, 0.1, s, coat, y);
  clap(l, r, t, 2.368, coat, y);
  panel(l, l + 0.163, y, s, t, coat);
  panel(r - 0.163, r, y, s, t, coat);
  sash(l + 0.163, r - 0.163, s, t, ivory, fit, y, mode === 'low' ? 2 : 1);
  B(a - 0.047, -0.548, 2.317, b + 0.047, 0.058, 2.408, ivory);
  B(a - 0.06, -0.571, 2.402, b + 0.06, 0.064, 2.463, mode === 'low' ? paint.bottle : ash);
  const V = (x, d, z) => v(x, d, z);
  const A = V(a - 0.053, -0.553, 2.458),
    D = V(a - 0.063, 0.018, 2.672),
    E = V(b + 0.063, 0.018, 2.672),
    F = V(b + 0.054, -0.553, 2.458);
  quad(A, F, E, D, coat);
  for (const p of [l, r]) B(p - 0.032, y - 0.044, 0.166, p + 0.032, y + 0.033, 2.322, ivory);
  for (const [x, p] of [
    [a - 0.055, l],
    [b + 0.055, r],
  ])
    rod(v(x, -0.492, 2.432), v(p, -0.23, 2.588), 0.047, lead, 5);
}
function even(w, h, leaf) {
  // Read west-to-east here, the reverse order to the photograph.
  const rooms = [
    [12, paint.gray, paint.blue, 'books', paint.blue, 'slats'],
    [10, pool, paint.ivory, 'lamp', satin, 'roll'],
    [8, dove, paint.green, 'slats', ivory, 'books'],
    [6, olive, paint.gray, paint.cream, cream, 'roll'],
    [4, sage, paint.wine, paint.gray, lead, 'lamp'],
    [2, sage, ivory, 'bars', paint.bottle, 'roll'],
  ];
  for (const [j, [no, m, door, fit, edge, shade]] of rooms.entries()) {
    const c = evenCentres[Math.floor(j / 2)],
      sgn = j % 2 ? 1 : -1,
      x = c + sgn * 2.609,
      d = c + sgn * 0.837;
    const a = sgn < 0 ? (j ? evenCentres[j / 2 - 1] + 4.233 : 0) : c,
      b = sgn < 0 ? c : j === 5 ? w : c + 4.233;
    const u = Math.min(x - 1.03, d - 0.524),
      k = Math.max(x + 1.03, d + 0.524);
    clap(a, u, 0.12, 2.61, m);
    clap(k, b, 0.12, 2.61, m);
    clap(Math.min(x, d) + (sgn > 0 ? 0.524 : 1.03), Math.max(x, d) - (sgn > 0 ? 1.03 : 0.524), 0.12, 2.61, m);
    clap(d - 0.524, d + 0.524, 0.112, 0.218, m);
    clap(d - 0.524, d + 0.524, 2.418, 2.61, m);
    // The paired heads bridge the 84 mm setback. Without the soffit
    // a low upward view sees through the gap over the recessed leaves.
    B(d - 0.602, -0.078, 2.371, d + 0.602, 0.159, 2.466, ivory);
    B(d - 0.625, -0.109, 2.464, d + 0.625, 0.037, 2.504, edge);
    leaf(d, 0.084, 0.217, 2.418, 1.048, door);
    for (const p of [d - 0.556, d + 0.556]) B(p - 0.043, -0.061, 0.184, p + 0.043, 0.109, 2.418, ivory);
    B(d - 0.609, -0.148, 0.111, d + 0.609, 0.109, 0.218, stone);
    panel(d - 0.135, d + 0.135, -0.038, 2.094, 2.301, coal);
    line('' + no, d, -0.049, 2.197, 0.221, 0.141, ivory, 0);
    bay(x, m, no === 2 ? 'low' : 'sash', fit);
    for (const [l, r] of [[x - 1.03, x + 1.03]]) clap(l, r, 2.365, 2.61, m);
    for (const [p, span, finish] of [
      [d, 0.422, shade],
      [x, 0.506, no === 10 ? 'lamp' : fit],
    ]) {
      const l = p - span,
        r = p + span;
      clap(l, r, 2.61, 3.045, m);
      clap(l, r, 4.655, 5.233, m);
      sash(l, r, 3.045, 4.655, ivory, finish);
    }
    clap(a, Math.min(d - 0.422, x - 0.506), 2.61, 5.233, m);
    clap(Math.min(x, d) + (sgn > 0 ? 0.422 : 0.506), Math.max(x, d) - (sgn > 0 ? 0.506 : 0.422), 2.61, 5.233, m);
    clap(Math.max(d + 0.422, x + 0.506), b, 2.61, 5.233, m);
    ledge(a, b, 0.114, 2.632, 0.092, edge);
    ledge(a, b, 0.17, 5.029, 0.102, ivory);
    ledge(a, b, 0.238, 5.195, 0.143, lead);
  }
  for (const [j, c] of evenCentres.entries()) {
    const a = c - 1.548,
      b = c + 1.548,
      cover = [paint.blue, lead, iron][j];
    const p = v(a, -0.884, 2.37),
      q = v(b, -0.884, 2.37),
      r = v(b, 0.024, 2.803),
      s = v(a, 0.024, 2.803);
    quad(p, q, r, s, cover);
    quad(p, s, r, q, ivory);
    panel(a, b, -0.884, 2.284, 2.374, cover);
    for (const x of [a + 0.068, b - 0.068]) {
      rod(v(x, -0.82, 2.332), v(x, -0.041, 1.864), 0.038, ivory, 5);
      B(x - 0.041, -0.109, 1.824, x + 0.041, 0.021, 2.75, ivory);
    }
    pipe(c, -0.133, 0.193, 5.152, 0.049, [zinc, ivory, paint.green][j]);
    meter(c + 0.156, -0.026, 1.569);
  }
}
export function glenFront(id, i, w, h, leaf) {
  if (id === 140635 && i === 8) {
    odd(w, h, leaf);
    return true;
  }
  if (id === 140636 && i === 3) {
    even(w, h, leaf);
    return true;
  }
  return false;
}
