// ClassFind's RW110 and RW143 photographs show different door leaves,
// sidelights and soffits. Both sets lead to real, recessed vestibules.
import { M, lamp, black, zinc, bronze, rod, sign, glazing, stone } from './cast.js';
import { faceBrick } from '../../../../engine/materials/masonry.js';
const silver = new M(0xd7dad9, 0.47),
  satin = new M(0x989e9f, 0.32),
  rubber = new M(0x313438, 0.124);
const plate = new M(0x382e2b, 0.341),
  milk = new M(0xf6f6ee, 0.16),
  porcelain = new M(0xc3bfae, 0.0213);
const brick = new M(0x936f53, faceBrick),
  slate = new M(0x414957, 0.21);
const glow = new M(0xffefcc, 1.86),
  brass = new M(0xb6a27f, 0.35);
const timber = new M(0x6b4332, 0.0218);

function hinge(f, x, h, plane) {
  f.ledge(x - 0.053, x + 0.053, h - 0.044, h + 0.044, plane + 0.045, plane + 0.101, satin);
  rod(f.at(x, h - 0.052, plane + 0.102), f.at(x, h + 0.052, plane + 0.102), 0.014, silver, 8);
}

// x along f grows towards the viewer's left. A glazed slab and the
// actual hardware have distinct planes, so the pulls cast shadows.
function pivot(f, a, b, z, h, d, right, accessible = false) {
  const pull = right ? b - 0.143 : a + 0.143;
  const mid = (a + b) * 0.5;
  for (const x of [a + 0.042, b - 0.042]) {
    f.ledge(x - 0.039, x + 0.039, z + 0.014, h - 0.006, d - 0.042, d + 0.086, silver);
    f.ledge(x - 0.008, x + 0.008, z + 0.017, h - 0.009, d + 0.087, d + 0.099, milk);
  }
  const pivot = right ? a + 0.074 : b - 0.074;
  for (const t of [0.27, 1.707, 1.981]) hinge(f, pivot, z + t, d);
  f.ledge(a + 0.077, b - 0.077, h - 0.094, h - 0.006, d - 0.044, d + 0.086, silver);
  f.ledge(a + 0.077, b - 0.077, z + 0.014, z + 0.165, d - 0.043, d + 0.086, silver);
  f.ledge(a + 0.075, b - 0.075, z + 0.026, z + 0.108, d + 0.086, d + 0.098, satin);
  f.ledge(a + 0.073, b - 0.073, z + 0.848, z + 1.148, d - 0.076, d + 0.085, plate);
  for (const t of [0.825, 1.136]) f.ledge(a + 0.067, b - 0.067, z + t, z + t + 0.026, d - 0.042, d + 0.102, silver);
  const closer = right ? a + 0.093 : b - 0.393;
  f.ledge(closer, closer + 0.3, h - 0.132, h - 0.046, d - 0.152, d - 0.028, satin);
  rod(f.at(closer + 0.153, h - 0.073, d - 0.14), f.at(mid, h - 0.008, d - 0.198), 0.013, zinc, 5);
  for (const t of [0.889, 1.09]) {
    rod(f.at(pull, z + t, d + 0.081), f.at(pull, z + t, d + 0.173), 0.013, silver, 8);
    rod(f.at(pull, z + t, d + 0.073), f.at(pull, z + t, d + 0.106), 0.028, silver, 8);
  }
  rod(f.at(pull, z + 0.872, d + 0.172), f.at(pull, z + 1.107, d + 0.172), 0.016, silver, 8);
  if (accessible) {
    f.panel(mid - 0.074, mid + 0.074, z + 1.172, z + 1.32, d + 0.022, new M(0x2573b3, 0.164));
    const p = (x, t) => f.at(mid + x, z + 1.248 + t, d + 0.029);
    for (let i = 1; i <= 10; i++) {
      const a = i * 0.529 + 0.3,
        b = a + 0.529;
      rod(
        p(-0.013 + 0.036 * Math.cos(a), -0.014 + 0.036 * Math.sin(a)),
        p(-0.013 + 0.036 * Math.cos(b), -0.014 + 0.036 * Math.sin(b)),
        0.005,
        milk,
        5,
      );
    }
    rod(p(-0.017, 0.038), p(-0.006, -0.009), 0.007, milk, 5);
    rod(p(-0.006, -0.009), p(0.021, -0.009), 0.006, milk, 5);
    rod(p(0.021, -0.009), p(0.043, -0.035), 0.007, milk, 5);
    rod(p(-0.018, 0.041), p(-0.018, 0.05), 0.012, milk, 7);
  }
}

function bulletin(f, x, z, d, w) {
  f.ledge(x - w * 0.5 - 0.025, x + w * 0.5 + 0.025, z, z + 0.831, d - 0.034, d + 0.022, satin);
  f.ledge(x - w * 0.5, x + w * 0.5, z + 0.025, z + 0.803, d, d + 0.03, timber);
  const inks = [0xcdd2cd, 0x9c4948, 0x828793, 0xc9ab6f, 0xf0e5d5];
  for (let i = 0; i < 9; i++) {
    const l = x - w * 0.475 + (i % 5) * w * 0.193 + (i > 4 ? w * 0.059 : 0),
      h = z + 0.393 - 0.294 * Math.floor(i / 5) + 0.029 * (i % 3);
    f.panel(l, l + w * 0.182, h, h + 0.307, d + 0.038 + i * 0.001, new M(inks[(i * 3) % 5], 0.142));
    for (let j = 0; j < 3; j++)
      f.panel(
        l + 0.028,
        l + w * (j === 2 ? 0.109 : 0.158),
        h + 0.148 + j * 0.041,
        h + 0.162 + j * 0.041,
        d + 0.052,
        satin,
      );
  }
}

// Stone thresholds and interior terrazzo start on opposite sides of
// the glass. Light the suspended ceiling panels individually.
function lobby(f, c, r, z, h, d, depth, north) {
  const rear = d - depth;
  const a = c - r,
    b = c + r;
  f.ledge(a, b, z - 0.123, z - 0.014, rear, d, porcelain);
  f.ledge(c - 1.61, c + 1.61, z - 0.013, z - 0.006, rear + 0.627, d - 0.013, rubber);
  f.ledge(a, b, h, h + 0.153, rear, d + 0.038, porcelain);
  for (const x of [a, b])
    f.ledge(x - 0.091, x + 0.091, z - 0.016, h + 0.012, rear, d - 0.02, north ? porcelain : brick);
  f.panel(a, b, z - 0.019, h + 0.02, rear, north ? porcelain : brick);
  f.ledge(a, b, z, z + 0.152, rear, rear + 0.045, satin);
  const middle = north ? c + 0.31 : c - 0.102;
  f.ledge(middle - 1.39, middle + 1.39, z, z + 2.309, rear, rear + 0.049, north ? slate : bronze);
  for (let j = -1; j <= 1; j++) {
    const l = middle - 0.45 + j * 0.911;
    f.ledge(l - 0.02, l + 0.02, z, z + 2.304, rear + 0.041, rear + 0.135, north ? timber : silver);
    f.ledge(l + 0.022, l + 0.885, z + 0.739, z + 0.938, rear + 0.046, rear + 0.107, north ? rubber : plate);
    f.panel(l + 0.1, l + 0.801, z + 1.13, z + 1.939, rear + 0.059, new M(north ? 0x42505b : 0x656561, -1.24));
    rod(f.at(l + 0.69, z + 0.93, rear + 0.114), f.at(l + 0.69, z + 1.176, rear + 0.114), 0.012, brass, 6);
  }
  f.ledge(middle - 1.405, middle + 1.397, z + 2.204, z + 2.327, rear + 0.043, rear + 0.133, satin);
  bulletin(f, c + (north ? -1.941 : 2.219), z + 1.031, rear + 0.034, north ? 0.908 : 1.376);
  for (let j = 0; j < 4; j++) {
    const y = d - 0.528 - (j * (depth - 0.92)) / 3;
    if (north) {
      f.ledge(c - 0.576, c + 0.576, h - 0.028, h + 0.021, y - 0.357, y + 0.356, slate);
      rod(f.at(c, h - 0.056, y), f.at(c, h - 0.016, y), 0.172, glow, 12);
    } else {
      for (const x of [c - 2.131, c, c + 2.131]) {
        f.ledge(x - 0.598, x + 0.598, h - 0.052, h + 0.007, y - 0.179, y + 0.179, satin);
        f.ledge(x - 0.569, x + 0.569, h - 0.064, h - 0.051, y - 0.153, y + 0.153, glow);
      }
    }
    f.ledge(a, b, h - 0.013, h + 0.02, y - 0.478, y - 0.464, satin);
  }
  f.ledge(a, b, z - 0.036, z + 0.008, d - 0.017, d + 0.245, satin);
  for (const y of [0.127, 0.179, 0.211]) f.ledge(a, b, z + 0.008, z + 0.014, d + y, d + y + 0.01, bronze);
}

// Seven lights across on the St George side, six on the north.
// The St George transom spans all three leaves uninterrupted.
export function vestibule(f, c, z, d, north = false) {
  const r = north ? 2.576 : 3.318;
  const gap = north ? 0.937 : 0.954;
  const half = north ? 2 * gap : 1.5 * gap,
    a = c - r,
    b = c + r;
  const h = z + (north ? 2.389 : 3.011),
    top = z + (north ? 2.303 : 2.358);
  lobby(f, c, r, z, h, d, north ? 4.663 : 5.117, north);
  f.panel(a, b, z + 0.024, h - 0.025, d, glazing());
  for (const x of [a, b, c - half, c + half]) {
    f.ledge(x - 0.044, x + 0.044, z, h, d - 0.114, d + 0.118, silver);
    f.ledge(x - 0.03, x + 0.03, z, h, d + 0.114, d + 0.123, milk);
  }
  for (const [l, u] of [
    [a, c - half],
    [c + half, b],
  ]) {
    if (!north) {
      const x = (l + u) * 0.5;
      f.ledge(x - 0.029, x + 0.029, z + 0.01, h, d - 0.068, d + 0.083, silver);
    }
    f.ledge(l, u, z, z + 0.136, d - 0.077, d + 0.101, silver);
    f.ledge(l, u, z + 0.837, z + 1.141, d - 0.088, d + 0.094, north ? plate : silver);
    for (const k of [0.823, 1.14]) f.ledge(l, u, z + k, z + k + 0.027, d - 0.071, d + 0.105, silver);
  }
  for (let j = 0; j < (north ? 4 : 3); j++) {
    const x = c - half + j * gap;
    if (j) f.ledge(x - 0.021, x + 0.021, z, top, d - 0.031, d + 0.031, rubber);
    pivot(f, x + 0.004, x + gap - 0.004, z, top, d, north ? j < 2 : false, north && j === 3);
  }
  f.ledge(c - half, c + half, top - 0.008, top + 0.08, d - 0.094, d + 0.122, silver);
  f.ledge(a, b, h - 0.054, h + 0.01, d - 0.114, d + 0.136, silver);
  if (north) return;
  const centre = z + 2.596;
  f.ledge(c - 0.622, c + 0.622, centre - 0.174, centre + 0.173, d - 0.041, d + 0.04, slate);
  sign(f, 'RAMSAY WRIGHT', c, centre + 0.045, 0.735, 0.081, d + 0.057, milk);
  sign(f, 'ZOOLOGICAL LABORATORIES', c, centre - 0.091, 1.091, 0.076, d + 0.057, milk);
}

export function eastConnector(f) {
  const c = 162.98 - 159.338,
    a = c - 3.366,
    b = c + 3.366;
  const z = 1.6,
    h = z + 3.011;
  f.ledge(0, a, z, 5.929, -0.674, 0.118, brick);
  f.ledge(b, f.width, z, 5.929, -0.528, 0.04, stone);
  f.ledge(b, b + 0.361, z, h + 0.114, -0.573, 0.284, silver);
  f.ledge(a - 0.195, b + 0.279, h, 5.927, -0.324, 0.097, stone);
  for (let j = 0; j < 3; j++) {
    const l = a - 0.19 + j * 2.4;
    f.ledge(l, l + 2.389, h - 0.015, h + 0.516, -0.299, 0.198, silver);
    f.ledge(l, l + 2.389, h - 0.046, h - 0.015, -0.291, 0.181, black);
  }
  f.ledge(a - 0.198, b + 0.28, h + 0.51, h + 0.55, -0.226, 0.224, satin);
  f.ledge(c - 0.157, c + 0.157, h + 0.119, h + 0.396, 0.197, 0.342, rubber);
  f.ledge(c - 0.122, c + 0.122, h + 0.147, h + 0.365, 0.316, 0.382, lamp);
  for (let k = 0; k < 6; k++)
    f.ledge(c - 0.139, c + 0.139, h + 0.151 + k * 0.041, h + 0.163 + k * 0.041, 0.376, 0.402, bronze);
  for (const k of [-1, 0, 1])
    f.ledge(c + 0.101 * k - 0.007, c + 0.101 * k + 0.007, h + 0.139, h + 0.378, 0.38, 0.406, bronze);
  rod(f.at(c, h + 0.387, 0.242), f.at(c, h + 0.47, 0.269), 0.032, black, 7);
  vestibule(f, c, z, -0.128);
}
