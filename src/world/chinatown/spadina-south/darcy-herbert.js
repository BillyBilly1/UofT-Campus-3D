// 88 D’Arcy, MLS C5407588 image 3 and the earlier leaf-on exterior.
// The two porch axes stay on the original surveyed wall segments.
// Corbelled brick piers and the two timber sides meet over the passage.
// The photos do not show the back. Kitchen doors and finishes there
// are interpretations constrained by the measured garden wings.
import { gardenDoors, porchRise, porchLanding, porchTread, porchTop } from '../../../simulation/darcy-terrace.js';
import {
  B,
  v,
  quad,
  panel,
  roofPanel,
  pole,
  rod,
  letters,
  glass,
  windowGlass,
  cream,
  iron,
  zinc,
  cast,
  slate,
  oak,
} from './kit.js';
import {
  paint,
  milk,
  brass,
  chalk,
  redOak,
  limestone,
  mould,
  chamber,
  surround,
  sill,
  rail,
  flutes,
  scupper,
} from './joinery.js';
import { ventilator } from './lofts.js';

const red = paint(0xad4d3a, 0.0215),
  clay = paint(0xbb6046, 0.0215),
  old = paint(0x995143, 0.0215);
const garden = paint(0x384931),
  turquoise = paint(0x0c7377),
  walnut = paint(0x603a34);
const room = paint(0x5e5447),
  green = paint(0x426238),
  gray = paint(0x74726f, 0.0214);

// Half-round brick arch: outside voussoirs, underside, full spandrel,
// deep lining and a dark fanlight behind an independent wooden frame.
function arch(x, r, t, h, m, d) {
  const at = (a, y, q) => v(x + q * Math.cos(a), y, t + q * Math.sin(a));
  const rank = 17;
  for (let j = 0; j < rank; j++) {
    const a = (j * Math.PI) / rank,
      b = ((j + 1) * Math.PI) / rank;
    const l = at(b, 0, r),
      u = at(a, 0, r);
    // Upright wall to the arch. The intrados turns down and in.
    quad(l, u, v(u.x, 0, h), v(l.x, 0, h), m);
    quad(u, l, at(b, d, r), at(a, d, r), old);
    const f = -0.076 - (j === 8 ? 0.023 : 0);
    quad(at(b, f, r + 0.012), at(a, f, r + 0.012), at(a, f, r + 0.169), at(b, f, r + 0.169), j % 3 ? red : clay);
    quad(at(b, f, r + 0.012), at(b, 0, r + 0.012), at(a, 0, r + 0.012), at(a, f, r + 0.012), old);
    quad(at(a, f, r + 0.169), at(a, 0, r + 0.169), at(b, 0, r + 0.169), at(b, f, r + 0.169), clay);
    rod(at(a, f - 0.001, r + 0.012), at(a, f - 0.001, r + 0.166), 0.0044, limestone, 4);
    quad(v(x, d, t), at(a, d, r + 0.018), at(b, d, r + 0.018), v(x, d, t), windowGlass);
    rod(at(a, d - 0.018, r - 0.023), at(b, d - 0.018, r - 0.023), 0.03, milk, 5);
  }
  for (const j of [1, 2, 3, 4, 5]) {
    const a = (j * Math.PI) / 6;
    rod(at(a, d - 0.022, 0.026), at(a, d - 0.022, r - 0.039), 0.012, brass, 5);
  }
  panel(x - r, x + r, d + 0.662, t - 0.017, h, room);
  for (const p of [x - r, x + r]) B(p - 0.016, d - 0.002, t - 0.021, p + 0.016, d + 0.668, h, old);
  roofPanel(x - r, x + r, d + 0.668, d, h, cream);
  mould(x - r - 0.035, x + r + 0.035, d - 0.054, d + 0.024, t - 0.024, t + 0.025, milk);
}
function stairs(x) {
  for (let i = 0; i <= 5; i++) {
    const y = -porchLanding - i * porchTread,
      top = porchTop - i * porchRise;
    B(x - 0.821, y, 0.103, x + 0.821, i ? y + porchTread + 0.002 : 0.391, top, gray);
    B(x - 0.819, y - 0.013, top - 0.034, x + 0.819, y + 0.052, top, cast);
  }
  for (const s of [-1, 1]) {
    const p = x + s * 0.765;
    for (const [y, b] of [
      [-0.122, porchTop],
      [-porchLanding, porchTop],
      [-porchLanding - 5 * porchTread, 0.265],
    ]) {
      B(p - 0.051, y - 0.058, b - 0.071, p + 0.052, y + 0.061, b + 0.927, green);
      B(p - 0.073, y - 0.076, b + 0.886, p + 0.073, y + 0.077, b + 0.954, garden);
      B(p - 0.052, y - 0.055, b + 0.952, p + 0.051, y + 0.056, b + 0.977, green);
    }
    B(p - 0.043, -porchLanding, porchTop + 0.803, p + 0.042, -0.11, porchTop + 0.89, green);
    for (let i = 0; i < 10; i++) {
      const y = -porchLanding - ((i + 0.48) * porchTread) / 2,
        b = porchTop - ((i + 0.48) * porchRise) / 2;
      B(p - 0.02, y - 0.021, b - 0.162, p + 0.019, y + 0.022, b + 0.829, green);
    }
    for (const z of [0.061, 0.819])
      rod(
        v(p, -porchLanding, porchTop + z),
        v(p, -porchLanding - 5 * porchTread, porchTop + z - 5 * porchRise),
        z > 0.3 ? 0.061 : 0.038,
        green,
        5,
      );
  }
}
function door(x, no, m) {
  const a = x - 0.688,
    b = x + 0.688,
    head = 3.311;
  chamber(a, b, porchTop, head, 0, 2.359, gray, room, clay, cream);
  arch(x, 0.688, head, 4.277, red, 0.491);
  mould(a, b, 0.018, 0.546, porchTop - 0.085, porchTop + 0.023, stone);
  for (const s of [-1, 1]) {
    const p = x + s * 0.574;
    mould(p - 0.113, p + 0.114, 0.354, 0.596, porchTop + 0.016, head, walnut);
    for (let j = 0; j < 11; j++) {
      const z = porchTop + 0.049 + j * 0.194;
      panel(p - 0.087, p + 0.087, 0.349, z, z + 0.171, j % 2 ? red : old);
    }
  }
  const l = x - 0.481,
    r = x + 0.481;
  surround(l, r, porchTop + 0.057, head - 0.071, 0.352, 0.535, m, 0.061);
  panel(l, r, 0.511, porchTop, head, glass);
  mould(l + 0.052, r - 0.052, 0.396, 0.539, porchTop + 0.036, 2.236, m);
  mould(l + 0.051, r - 0.051, 0.407, 0.546, 2.824, 3.303, m);
  mould(x - 0.316, x + 0.316, 0.381, 0.43, 2.964, 3.208, walnut);
  letters(no, x, 0.36, 3.081, 0.381, 0.131, chalk, 0);
  for (const z of [1.224, 1.732]) {
    surround(x - 0.327, x + 0.327, z, z + 0.363, 0.373, 0.406, m, 0.024);
    panel(x - 0.298, x + 0.298, 0.389, z + 0.037, z + 0.327, no === '88' ? garden : walnut);
  }
  for (const z of [2.279, 2.792]) mould(l + 0.063, r - 0.067, 0.375, 0.523, z, z + 0.047, milk);
  mould(l + 0.119, r - 0.127, 0.75, 0.835, 1.245, 1.47, redOak);
  panel(l + 0.042, r - 0.06, 1.275, 2.56, 2.829, cream);
  pole(x + 0.331, 0.313, 1.894, 2.124, 0.021, brass, 7);
  for (const z of [1.927, 2.091]) rod(v(x + 0.331, 0.315, z), v(x + 0.331, 0.421, z), 0.017, brass, 6);
  stairs(x);
}
const stone = paint(0xb2a38a, 0.0214);
function sharedDeck(a, b, h, side) {
  // Horizontal boards, exposed joists, full-depth metal cap,
  // return balusters and narrow tongue-and-groove soffit.
  const z = h - 2.587;
  B(a, -1.291, z - 0.146, b, 0.071, z, stone);
  B(a - 0.061, -1.434, h - 0.066, b + 0.065, 0.166, h + 0.039, milk);
  B(a - 0.065, -1.439, h + 0.038, b + 0.071, 0.179, h + 0.104, slate);
  for (let j = 0; j < 8; j++) {
    const x = a + ((j + 0.5) * (b - a)) / 8;
    B(x - 0.034, -1.357, z - 0.262, x + 0.034, 0.042, z - 0.145, cream);
    B(x - 0.035, -1.424, h - 0.181, x + 0.035, 0.056, h - 0.063, milk);
  }
  for (let j = 0; j < 8; j++) B(a, -1.315, z + 0.031 + j * 0.129, b, -1.218, z + 0.152 + j * 0.129, chalk);
  for (const x of [a + 0.052, b - 0.052]) B(x - 0.046, -1.324, z, x + 0.046, -1.199, h - 0.078, milk);
  B(a - 0.068, -1.367, z + 1.032, b + 0.074, -1.161, z + 1.105, cream);
  const p = side < 0 ? a + 0.046 : b - 0.043;
  for (let j = 0; j < 8; j++) B(p - 0.04, -1.272, z + 0.021 + j * 0.127, p + 0.043, 0.04, z + 0.143 + j * 0.127, cream);
}
export function herbertFront(i, w, h, opening) {
  if (i === 19) {
    // The actual paired bay is recessed behind the central brick jamb.
    panel(0, w, 0, 0.023, h, red);
    for (const z of [0.37, 1.127, 2.157, 4.29, 6.19]) mould(0, w, -0.156, 0.034, z, z + 0.074, old);
    for (let x = 0.173; x < w - 0.124; x += 0.309) {
      mould(x - 0.094, x + 0.096, -0.143, 0.072, 3.483, 4.274, old);
      mould(x - 0.103, x + 0.114, -0.181, 0.068, 4.092, 4.189, clay);
    }
    return true;
  }
  if (i !== 16 && i !== 21) return false;
  const left = i === 16,
    m = left ? walnut : turquoise;
  const x = w * (left ? 0.8125 : 0.1855),
    s = left ? w * 0.299 : w * 0.71;
  const cut = left ? x - 1.063 : x + 1.066,
    t = 4.277,
    u = h - 2.587;
  const l = left ? 0 : cut,
    r = left ? cut : w;
  panel(l, s - 0.682, 0, 0, t, red);
  panel(s + 0.682, r, 0, 0, t, red);
  panel(s - 0.682, s + 0.682, 0, 0, 1.37, old);
  chamber(s - 0.682, s + 0.682, 1.37, 3.319, 0, 1.067, oak, room, red, cream);
  panel(s - 0.682, s + 0.682, 0.156, 1.37, 3.319, windowGlass);
  surround(s - 0.672, s + 0.672, 1.419, 3.276, 0.066, 0.203, milk, 0.052);
  arch(s, 0.682, 3.319, t, red, 0.159);
  mould(s - 0.691, s + 0.692, 0.065, 0.188, 2.359, 2.426, milk);
  mould(s - 0.038, s + 0.038, 0.055, 0.187, 1.404, 3.303, milk);
  for (const p of [s - 0.564, s + 0.537]) flutes(p - 0.077, p + 0.088, 1.413, 3.294, 0.418, 5, stone, milk);
  sill(s - 0.69, s + 0.687, 1.362, limestone, 0.184);
  mould(l + 0.013, r - 0.017, -0.11, 0.028, 0.114, 1.239, stone);
  for (const z of [0.448, 0.819, 1.043]) mould(l + 0.033, r - 0.03, -0.123, -0.107, z, z + 0.021, cream);
  const a = left ? cut : 0,
    b = left ? w : cut;
  panel(a, x - 0.688, 0, 0, t, red);
  panel(x + 0.688, b, 0, 0, t, red);
  panel(x - 0.688, x + 0.688, 0, 0, porchTop, red);
  door(x, left ? '88' : '86', m);
  opening(l, r, t, h - 0.276, red, cream, 0.187, 1, left ? 'linen' : 'fern');
  panel(l, r, 0, h - 0.276, h, red);
  opening(a, b, t, u, red, cream, 0, 1, left ? 'blind' : 'linen');
  opening(a, b, u, h, old, cream, 0, 1, 'linen');
  mould(a, b, -0.158, 0.08, 4.238, 4.354, clay);
  for (const p of [x - 0.655, x - 0.314, x + 0.023, x + 0.355, x + 0.684]) {
    const z = p === x - 0.655 || p === x + 0.684 ? 3.932 : 4.022;
    mould(p - 0.099, p + 0.102, -0.131, 0.018, z, 4.273, red);
    for (let j = 0; j < 3; j++) mould(p - 0.116, p + 0.117, -0.151, 0.016, z + 0.078 * j, z + 0.078 * j + 0.036, clay);
  }
  sharedDeck(a, b, h, left ? -1 : 1);
  // Bridge the setback between the two decks with exposed corbels.
  if (left) {
    const r = b + 1.733;
    B(b - 0.006, -1.282, u - 0.154, r, 1.848, u, stone);
    B(b, -1.43, h - 0.074, r, 1.854, h + 0.092, milk);
    for (let j = 0; j < 8; j++) B(b, -1.311, u + 0.023 + j * 0.129, r, -1.219, u + 0.151 + j * 0.129, chalk);
    for (const u0 of [b + 0.263, b + 0.652, b + 1.013, b + 1.422]) {
      B(u0 - 0.046, -1.364, u - 0.244, u0 + 0.046, 1.788, u - 0.139, cream);
      B(u0 - 0.044, -1.438, h - 0.17, u0 + 0.044, 1.799, h - 0.064, cream);
    }
    B(b - 0.002, -1.236, u + 1.08, r, -1.157, h - 0.104, slate);
  }
  const p = left ? 0.144 : w - 0.143;
  scupper(p, -0.122, h, zinc);
  return true;
}

// Side window locations follow the staggered kitchen returns. The two
// long party walls have no invented ground-floor entrances.
const elevations = {
  29: [
    [1.674, 1.394, 3.652, 'blind'],
    [4.864, 4.041, 6.54, 'linen'],
    [8.139, 0.24, 3.442, 'fern'],
    [10.323, 2.979, 5.275, 'blind'],
    [12.233, 5.373, 8.008, 'books'],
  ],
  31: [[1.442, 1.772, 3.973, 'blind']],
  43: [
    [2.51, 3.012, 5.712, 'fern'],
    [4.958, 0.749, 3.442, 'linen'],
  ],
  46: [
    [1.627, 2.048, 4.513, 'blind'],
    [4.126, 4.973, 7.794, 'books'],
  ],
  48: [
    [2.751, 3.225, 5.712, 'linen'],
    [4.996, 0.177, 2.779, 'blind'],
  ],
  52: [
    [2.341, 0.455, 3.003, 'books'],
    [4.815, 4.278, 7.11, 'fern'],
  ],
  54: [
    [2.17, 0.559, 3.35, 'fern'],
    [4.401, 3.668, 6.403, 'blind'],
  ],
  58: [
    [1.572, 1.714, 4.089, 'linen'],
    [4.513, 2.846, 5.944, 'fern'],
  ],
  61: [
    [1.157, 3.029, 5.426, 'blind'],
    [3.659, 0.237, 2.896, 'books'],
  ],
  63: [
    [1.658, 0.173, 3.141, 'linen'],
    [3.949, 3.927, 6.553, 'fern'],
  ],
  65: [
    [2.495, 1.15, 3.49, 'blind'],
    [6.073, 4.135, 6.726, 'books'],
  ],
  67: [
    [1.763, 2.85, 5.532, 'fern'],
    [5.063, 0.123, 3.172, 'blind'],
  ],
  70: [[1.417, 1.085, 3.442, 'linen']],
  76: [
    [1.841, 0.164, 3.011, 'blind'],
    [4.496, 3.605, 6.256, 'fern'],
  ],
};
function endWall(i, w, h, opening) {
  const spec = elevations[i];
  if (!spec) return false;
  const m = [43, 48, 52, 58, 61, 67].includes(i) ? old : i === 29 ? red : clay;
  let l = 0;
  for (const [x, b, t, fit] of spec) {
    const a = x - 0.853,
      c = x + 0.853;
    panel(l, a, 0, 0, h, m);
    panel(a, c, 0, 0, b, m);
    opening(a, c, b, t, m, i === 29 ? garden : milk, 0, 1, fit);
    panel(a, c, 0, t, h, m);
    l = c;
  }
  panel(l, w, 0, 0, h, m);
  const q = i === 29 || i === 65 ? 0.138 : w - 0.139;
  scupper(q, -0.103, h, zinc);
  mould(0.048, w - 0.037, -0.119, 0.022, h - 0.174, h + 0.053, slate);
  if (i === 29) {
    // School-facing end. Lower bricked-in cellar, stepped brickwork
    // and expressed chimney breast to match the stack on the roof.
    for (const p of [3.176, 11.378]) {
      mould(p - 0.282, p + 0.282, -0.168, 0.036, 0.122, h - 0.154, old);
      for (const z of [0.246, 2.942, 5.436, 7.885]) mould(p - 0.331, p + 0.334, -0.196, 0.018, z, z + 0.091, clay);
    }
    for (const [p, z] of [
      [1.683, 0.973],
      [5.368, 0.661],
      [12.983, 1.113],
    ])
      ventilator(p, -0.137, z, 0.81, 0.439);
    for (let j = 0; j < 33; j++) {
      const a = 0.217 + 0.423 * j;
      mould(a, a + 0.193, -0.164, 0.029, h - 0.413, h - 0.165, red);
    }
    for (const [p, q, z] of [
      [0.311, 3.148, 4.027],
      [3.499, 10.103, 6.714],
      [11.639, 14.363, 2.11],
    ]) {
      rod(v(p, -0.112, z), v(q, -0.112, z), 0.023, zinc, 6);
      for (let s = p + 0.3; s < q; s += 1.32) rod(v(s, -0.139, z), v(s, 0.006, z), 0.036, iron, 6);
    }
  }
  return true;
}
function gardenLeaf(x, b, h, m, trim) {
  const a = x - 0.583,
    r = x + 0.583;
  panel(b, a, 0, 0, h, m);
  panel(r, x + 0.736, 0, 0, h, m);
  panel(a, r, 0, 2.551, h, m);
  chamber(a, r, 0.137, 2.551, -0.004, 1.725, oak, room, stone);
  mould(a, r, -0.071, 0.391, 0.096, 0.184, stone);
  panel(a, r, 0.406, 0.178, 2.551, glass);
  surround(a + 0.023, r - 0.023, 0.196, 2.508, 0.317, 0.439, trim, 0.057);
  mould(a + 0.071, r - 0.068, 0.339, 0.432, 0.192, 1.187, trim);
  for (const p of [x - 0.237, x + 0.241]) surround(p - 0.167, p + 0.168, 0.312, 1.054, 0.319, 0.386, trim, 0.022);
  mould(x - 0.021, x + 0.021, 0.336, 0.423, 1.173, 2.487, trim);
  for (const z of [1.193, 1.636, 2.011, 2.334]) mould(a + 0.057, r - 0.062, 0.337, 0.433, z, z + 0.035, trim);
  pole(x + 0.409, 0.277, 0.969, 1.282, 0.022, brass, 6);
  for (const z of [0.992, 1.249]) rod(v(x + 0.41, 0.274, z), v(x + 0.41, 0.358, z), 0.013, brass, 5);
  panel(x - 0.488, x + 0.488, 0.869, 1.681, 2.271, stone);
  mould(x - 0.674, x + 0.674, -0.25, 0.032, 2.558, 2.659, trim);
  for (const p of [x - 0.592, x + 0.591]) rod(v(p, -0.203, 2.559), v(p, -0.014, 2.307), 0.017, trim, 6);
}
export function herbertGarden(i, w, h, opening) {
  if (endWall(i, w, h, opening)) return true;
  const list = gardenDoors.get(i);
  if (!list) return false;
  const m = [32, 59, 73].includes(i) ? old : [42, 53, 71].includes(i) ? clay : red;
  const trim = [47, 59, 71].includes(i) ? garden : [32, 62].includes(i) ? cream : walnut;
  const z = i === 42 ? 3.442 : i === 47 ? 3.221 : i === 73 ? 3.04 : 3.182;
  let l = 0;
  for (const x of list) {
    const r = x - 0.725;
    if (r - l > 1.214)
      opening(l, r, 0, z, m, trim, i === 53 ? 0.116 : 0, i === 47 ? 2 : 1, i === 42 ? 'fern' : 'linen');
    else panel(l, r, 0, 0, z, m);
    gardenLeaf(x, r, z, m, trim);
    l = x + 0.736;
  }
  if (w - l > 1.214) opening(l, w, 0, z, m, cream, 0, 1, i === 62 ? 'books' : 'blind');
  else panel(l, w, 0, 0, z, m);
  const c = i === 47 ? 0.52 * w : i === 53 ? 0.444 * w : i === 42 ? 0.639 * w : w;
  for (const [p, q] of [
    [0, c],
    [c, w],
  ]) {
    if (q === p) continue;
    const t = i === 62 ? 5.582 : i === 47 ? 6.124 : 5.932,
      split = i === 47 || i === 62 || i === 59 ? 2 : 1;
    opening(
      p,
      q,
      z,
      t,
      m,
      trim,
      i === 59 ? 0.159 : 0,
      split,
      i === 71 ? 'fern' : i === 47 && p === 0 ? 'books' : 'blind',
    );
    if (i === 73 || i === 32 || i === 53 || i === 71 || i === 62) {
      panel(p, q, 0, t, h, m);
      if (i !== 53 || p === 0) ventilator((p + q) / 2, -0.071, t + 1.241, 0.616, 0.483);
    } else opening(p, q, t, h, old, cream, 0.077, 1, i === 59 ? 'fern' : 'linen');
  }
  mould(0.017, w - 0.019, -0.174, 0.031, h - 0.172, h + 0.017, slate);
  if (i === 47 || i === 62) {
    const l = 0.191,
      r = i === 47 ? 4.216 : w - 0.211;
    B(l, -0.738, z - 0.157, r, 0.088, z, old);
    rail(l + 0.029, r - 0.036, -0.684, z, 0.836, trim);
    for (const p of [l + 0.173, r - 0.147]) rod(v(p, -0.663, z - 0.142), v(p, -0.061, z - 0.647), 0.048, trim);
  }
  if (i === 53 || i === 73 || i === 42) scupper(i === 42 ? 0.143 : w - 0.152, -0.076, h, zinc);
  return true;
}
