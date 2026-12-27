// Main-floor layout from University of Toronto Libraries. Work from the
// centre of the curved wall on the city roof survey, positive Y north.
// Details and proportions reconstructed from the two reciprocal photographs
// of the original reading room. See docs/front-campus.md for the sources.
import {
  B,
  M,
  v,
  X,
  Y,
  Z,
  face,
  quad,
  tri,
  rod,
  pole,
  group,
  place,
  span,
  Dice,
  pair,
  emitter,
  panel,
  inscription,
  frame,
  arch,
  glazing,
  queenston,
  steel,
  nickel,
  brass,
  teak,
  beech,
  plaster,
  lead,
  smooth,
  ink,
  pale,
  graphite,
} from './gerstein-detail.js';
import { sill, hallCenter, hallSouth as end, hallRadius as radius } from '../../../simulation/campus/gerstein.js';

const walnut = new M(0x53372e, 0.0218),
  oak = new M(0x74412a, 0.0218),
  mahogany = new M(0x633029, 0.0218),
  leather = new M(0xa65435, 0.219),
  lining = new M(0xe8ddc7, 0.0214),
  stone = new M(0xb5a28e, 0.0212),
  granite = new M(0xa06e58, 0.0216),
  carpet = new M(0x918986, 0.0214),
  paper = new M(0xe4d7bb, 0.188),
  diffuser = new M(0xffefcf, 1.49);
const galleryY = -11.943;
const arc = (a, r, h) => v(r * Math.cos(a), r * Math.sin(a), h);

export function heritage() {
  group('Gerstein / heritage reading room and service hall');
  serviceArea();
  place(hallCenter, X, () => {
    libraryWalls();
    tripleArch();
    timberRoof();
    seating();
  });
}

// The desk aisle turns south around the end of the glass link. The last
// pairs of stacks screen the service walls without closing the central walk.
function serviceArea() {
  const w = 750.154,
    e = 766.449;
  B(w, -96.339, sill - 0.182, e, -66.858, sill - 0.008, carpet);
  B(w, -93.597, 4.682, e, -66.858, 4.878, plaster);
  // Close the ceiling above the corridor but stop at the curved wall.
  for (let i = 0; i < 52; i++) {
    const a = w + (i * (e - w)) / 52,
      b = w + ((i + 1) * (e - w)) / 52;
    const low = hallCenter.y + Math.sqrt(Math.max(0, radius ** 2 - ((a + b) / 2 - hallCenter.x) ** 2));
    B(a, Math.max(-96.428, low - 0.035), 4.682, b, -93.595, 4.879, plaster);
  }
  B(w - 0.054, -66.918, sill - 0.11, e, -66.714, 4.719, plaster);
  B(e - 0.128, -96.391, sill - 0.085, e + 0.041, -66.825, 4.789, lining);
  B(w - 0.046, -96.345, sill - 0.07, w + 0.222, -74.19, 4.717, plaster);
  B(w - 0.059, -70.534, sill - 0.06, w + 0.222, -66.755, 4.737, plaster);
  B(w - 0.041, -74.264, 3.799, w + 0.208, -70.51, 4.761, plaster);
  B(762.344, -96.54, sill - 0.065, e, -96.268, 4.762, plaster);
  B(w, -96.538, sill - 0.111, 750.887, -96.234, 4.773, plaster);
  for (const s of [w + 0.214, e - 0.136]) {
    const t = s < 760 ? 1 : -1;
    for (const [a, b] of [
      [-96.283, -74.194],
      [-70.547, -66.846],
    ]) {
      B(s, a, sill, s + t * 0.071, b, 1.107, walnut);
      B(s, a, 3.814, s + t * 0.066, b, 3.913, teak);
    }
  }
  place(v(758.95, -66.915, 0), X, () => {
    for (let i = -5; i <= 5; i++) {
      place(v(0, -0.359, 0), X, () => shelf(i * 1.19 - 0.573, i * 1.19 + 0.573, sill, 5, 2059 + i * 47));
      print(i * 1.19, -0.036, 732 + i * 7);
    }
    B(-2.019, -0.032, 3.731, 2.019, -0.008, 4.178, ink);
    inscription('WALLACE ROOM', -1.186, -0.06, 3.849, 2.372, 0.196, pale);
  });
  for (let k = 0; k < 9; k++) {
    const y = -67.539 - k * 2.988;
    B(w + 0.14, y - 0.039, 4.557, e - 0.063, y + 0.031, 4.697, steel);
    for (const x of [752.769, 757.065, 762.376]) {
      B(x - 0.068, y - 1.155, 4.538, x + 0.068, y + 1.187, 4.646, nickel);
      B(x - 0.062, y - 1.122, 4.502, x + 0.062, y + 1.161, 4.54, diffuser);
    }
  }
  for (let x = 751.114; x < 766.23; x += 1.451) B(x, -93.635, 4.633, x + 0.018, -67.021, 4.685, nickel);
  for (const y of [-70.385, -77.615, -85.316, -91.591]) {
    emitter(v(756.65, y, 3.981), 8.2, 28, 0xffe9ca, 2);
    if (y < -71) emitter(v(763.24, y, 4.179), 7.91, 15, 0xffeccd, 2);
  }
  // The main floor plan places computer workstations and printers on the
  // west of the aisle, across from the east service and CRIS counter.
  for (let k = 0; k < 2; k++) {
    const t = -78.979 + 2.757 * k,
      a = 761.825;
    place(v(a, t, sill), X, () => shelf(0, 3.519, 0, 5, k * 74 + 536));
    place(v(a + 3.519, t + 0.357, sill), X.scale(-1), () => shelf(0, 3.519, 0, 5, k * 51 + 129));
    B(a - 0.017, t - 0.034, sill, a + 0.014, t + 0.399, 2.926, teak);
    B(a + 3.508, t - 0.034, sill, a + 3.553, t + 0.399, 2.924, teak);
    place(v(a - 0.023, t + 0.18, 0), Y.scale(-1), () => {
      B(-0.168, -0.033, 2.205, 0.163, 0.016, 2.719, ink);
      inscription(k ? 'QL' : 'QD', -0.114, -0.047, 2.529, 0.228, 0.123, pale);
      for (let i = 0; i < 4; i++) panel(-0.119, 0.122 - i * 0.021, -0.044, 2.278 + 0.053 * i, 2.288 + 0.053 * i, paper);
    });
  }
  place(v(752.478, -86.728, sill), Y, () => {
    for (let i = -1; i <= 1; i++) station(i * 1.369);
    B(-2.071, 0.024, 0.737, 2.084, 0.942, 0.818, beech);
    B(-2.047, 0.398, 0.046, 2.049, 0.842, 0.742, teak);
    B(-2.114, 0.421, 0, 2.102, 0.868, 0.093, walnut);
    for (const s of pair) B(s * 2.019, 0.045, 0.076, s * 2.081, 0.922, 0.759, beech);
  });
  place(v(751.899, -79.81, sill), Y, () => {
    for (const s of pair) {
      const x = s * 0.613;
      B(x - 0.389, -0.249, 0.049, x + 0.395, 0.415, 0.898, pale);
      for (let i = 0; i < 3; i++) {
        const z = 0.144 + 0.209 * i;
        B(x - 0.371, -0.267, z, x + 0.369, -0.247, z + 0.192, plaster);
        B(x - 0.142, -0.278, z + 0.127, x + 0.138, -0.263, z + 0.158, steel);
      }
      B(x - 0.383, -0.254, 0.871, x + 0.382, 0.377, 1.047, graphite);
      B(x - 0.406, -0.289, 1.031, x + 0.402, 0.414, 1.136, pale);
      B(x + 0.042, -0.147, 1.141, x + 0.356, 0.372, 1.237, nickel);
      B(x - 0.407, -0.244, 1.12, x - 0.289, 0.296, 1.219, graphite);
      B(x + 0.104, -0.351, 1.014, x + 0.32, -0.274, 1.152, steel);
      panel(x + 0.118, x + 0.307, -0.355, 1.029, 1.138, ink);
      B(x - 0.306, -0.284, 0.911, x + 0.155, -0.015, 0.941, paper);
    }
    B(-1.27, 1.427, 2.162, 1.271, 1.514, 2.564, ink);
    inscription('PRINT AND COPY', -1.08, 1.413, 2.262, 2.164, 0.171, paper);
  });
  place(v(766.175, -86.734, sill), Y.scale(-1), () => {
    B(-3.268, -0.222, 0.047, 3.268, 0.182, 2.932, walnut);
    for (let i = -3; i <= 3; i++) {
      const x = i * 0.889;
      B(x - 0.432, -0.258, 0.15, x + 0.426, -0.226, 0.836, teak);
      frame(x - 0.421, x + 0.421, -0.286, 0.856, 2.692, 1, [2.241], steel, 0.047, -7);
      panel(x - 0.415, x + 0.415, -0.271, 0.873, 2.674, graphite);
    }
    B(-1.086, -0.311, 2.732, 1.086, -0.242, 3.215, ink);
    inscription('CRIS', -0.518, -0.324, 2.841, 1.036, 0.224, pale);
    B(-2.142, -1.143, 0.011, 2.147, -0.457, 0.965, teak);
    B(-2.214, -1.249, 0.944, 2.211, -0.337, 1.038, smooth);
    for (let j = -11; j <= 11; j++) B(j * 0.174, -1.168, 0.069, j * 0.174 + 0.025, -1.142, 0.952, beech);
  });
  for (let i = 0; i < 24; i++) {
    const y = -93.588 + i * 0.926;
    for (const x of [755.283, 757.837]) face(v(x, y, sill - 0.005), X.scale(0.051), Y.scale(0.917), stone);
  }
  place(v(761.59, -71.739, 0), Y.scale(-1), () => {
    B(-2.267, -0.066, sill, 2.276, 0.873, 1.908, beech);
    B(-2.336, -0.098, 1.884, 2.334, 0.918, 1.982, smooth);
    for (const x of [-1.116, 1.116]) {
      B(x - 0.08, 0.32, 1.978, x + 0.08, 0.48, 2.243, nickel);
      B(x - 0.332, 0.309, 2.13, x + 0.343, 0.37, 2.522, graphite);
    }
    B(-1.876, 2.61, 2.899, 1.871, 2.851, 3.612, ink);
    inscription('LIBRARY SERVICES', -1.383, 2.598, 3.142, 2.764, 0.213, pale);
    for (const x of pair) rod(v(x * 1.57, 2.891, 3.517), v(x * 1.57, 2.891, 4.703), 0.014, nickel, 5);
  });
  for (const x of [750.39, 766.302]) {
    const sign = x > 760 ? -1 : 1;
    place(v(x, -81.833, 0), Y.scale(sign), () => {
      for (let i = -3; i < 4; i++) {
        if (sign < 0 && i > 0) continue;
        if (sign > 0 && i === 1) continue;
        print(i * 2.023, 0, 15753 + i * 33 + sign);
        const a = i * 2.023;
        B(a - 0.994, -0.045, sill, a + 1.006, 0.01, 1.976, beech);
        B(a - 0.994, -0.062, 1.944, a + 1.006, -0.041, 2.011, walnut);
      }
    });
  }
  for (const y of [-75.831, -88.758]) {
    place(v(755.242, y - 0.035, 3.48), X, () => {
      inscription('MAIN EXIT', 0.483, -0.004, 0.119, 1.851, 0.162, pale);
    });
    B(755.241, y - 0.032, 3.457, 758.072, y + 0.036, 3.926, ink);
    place(v(758.072, y + 0.039, 3.48), X.scale(-1), () => {
      inscription('READING ROOM', 0.31, -0.007, 0.114, 2.19, 0.161, pale);
    });
    for (const x of [755.558, 757.697]) pole(x, y, 3.867, 4.672, 0.012, steel, 5);
  }
}

function station(x) {
  B(x - 0.148, 0.469, 0.813, x + 0.146, 0.678, 0.852, steel);
  B(x - 0.043, 0.536, 0.827, x + 0.049, 0.601, 1.248, graphite);
  B(x - 0.342, 0.464, 0.987, x + 0.343, 0.537, 1.427, graphite);
  panel(x - 0.328, x + 0.328, 0.453, 1.011, 1.411, ink);
  panel(x - 0.288, x + 0.288, 0.446, 1.063, 1.093, nickel);
  inscription('LIBRARIES', x - 0.211, 0.439, 1.206, 0.422, 0.054, paper);
  B(x - 0.221, 0.141, 0.812, x + 0.222, 0.311, 0.836, steel);
  for (let i = 0; i < 4; i++) B(x - 0.211, 0.153 + i * 0.037, 0.835, x + 0.209, 0.178 + i * 0.037, 0.842, graphite);
  B(x + 0.293, 0.159, 0.817, x + 0.37, 0.281, 0.849, graphite);
  const fabric = new M(0x53636a, 0.271);
  pole(x, -0.394, 0.082, 0.434, 0.041, nickel, 8);
  B(x - 0.258, -0.62, 0.427, x + 0.261, -0.174, 0.517, fabric);
  B(x - 0.229, -0.682, 0.594, x + 0.228, -0.606, 0.952, fabric);
  for (const s of pair) B(x + s * 0.173, -0.661, 0.462, x + s * 0.192, -0.61, 0.753, graphite);
  for (let k = 0; k < 5; k++) {
    const a = (k * 2 * Math.PI) / 5;
    const p = v(x + 0.297 * Math.cos(a), -0.394 + 0.297 * Math.sin(a), 0.087);
    rod(v(x, -0.394, 0.143), p, 0.026, steel, 5);
    pole(p.x, p.y, 0.012, 0.102, 0.044, graphite, 7);
  }
}

// Uneven spine heights and grouped editions interrupt the regular shelves.
// All geometry is generated in a local deterministic stream.
function shelf(a, b, z, tier, key) {
  const dice = new Dice(key);
  B(a, 0.152, z, b, 0.339, z + tier * 0.371 + 0.087, walnut);
  const bays = Math.max(1, Math.round((b - a) / 1.18));
  for (let j = 0; j <= bays; j++) {
    const x = a + ((b - a) * j) / bays;
    B(x - 0.023, -0.029, z, x + 0.026, 0.338, z + tier * 0.371 + 0.067, oak);
    if (j === bays) break;
    for (let u = 0; u < tier; u++) {
      const low = z + 0.097 + 0.371 * u;
      let i = x + 0.034;
      const max = x + (b - a) / bays - 0.043;
      B(x, -0.039, low - 0.04, max + 0.044, 0.338, low, mahogany);
      const series = dice.pick([0x722f24, 0x504035, 0x374c56, 0x423042, 0x424a34, 0x9f7862, 0x8c4638]);
      for (let m = 0; i < max - 0.051; m++) {
        const j = Math.min(max, i + dice.sample(0.043, 0.085)),
          top = low + dice.sample(0.237, 0.335);
        const color = new M(dice.tint(m % 6 === 3 ? 0xad9461 : series, 0.179), 0.21);
        const d = dice.sample(-0.018, 0.056);
        panel(i, j - 0.004, d, low, top, color);
        face(v(i, d, top), X.scale(j - i - 0.003), Y.scale(0.161 - d), paper);
        if (m % 3 !== 2) panel(i + 0.004, j - 0.008, d - 0.005, top - 0.069, top - 0.056, stone);
        if (m % 4 === 1) face(v(i, d, low), Z.scale(top - low), Y.scale(0.184 - d), color);
        i = j;
      }
    }
  }
  B(a - 0.034, -0.047, z + tier * 0.371 + 0.055, b + 0.034, 0.366, z + tier * 0.371 + 0.099, teak);
}

// The apsidal windows are paired. The west nave has blind arches returning
// to the 1954 range. Opening surrounds have recesses on the inside too.
function clerestory(x, blind) {
  const r = 0.459,
    bottom = 5.822,
    spring = 8.133,
    depth = 0.179;
  const back = blind ? plaster : new M(0xc3d5dc, 1.178),
    pane = glazing(-7);
  panel(x - r, x + r, depth, bottom, spring, back);
  for (const s of pair) {
    const a = x + s * r;
    B(a - s * 0.027, -0.012, bottom, a + s * 0.042, depth, spring, blind ? lining : walnut);
  }
  for (let k = 0; k < 15; k++) {
    const p = (i) => v(x, depth, spring).add(v(r * Math.cos((i * Math.PI) / 15), 0, r * Math.sin((i * Math.PI) / 15)));
    const a = p(k),
      b = p(k + 1);
    tri(v(x, depth, spring), a, b, back);
    if (!blind) tri(v(x, 0.035, spring), a.sub(Y.scale(0.144)), b.sub(Y.scale(0.144)), pane);
  }
  arch(x, 0, spring, r, 0.063, 0.044, blind ? lining : walnut, 15);
  if (!blind) {
    frame(x - r, x + r, 0.033, bottom, spring, 1, [6.638, 7.628], walnut, 0.032, -7);
    B(x - r - 0.052, -0.064, 5.733, x + r + 0.052, depth, 5.833, walnut);
  }
}

function print(x, y, seed) {
  // Small monochrome architectural studies in dark wooden frames.
  B(x - 0.364, y - 0.046, 2.767, x + 0.364, y + 0.016, 3.658, walnut);
  panel(x - 0.331, x + 0.331, y - 0.049, 2.801, 3.622, paper);
  const dice = new Dice(seed);
  panel(x - 0.257, x + 0.257, y - 0.052, 2.936, 3.532, new M(0x969daf, 0.182));
  if (seed % 3 === 1) {
    // Inset astronomical plates.
    panel(x - 0.254, x + 0.254, y - 0.054, 2.939, 3.531, steel);
    for (let i = 0; i < 23; i++) {
      const a = x + dice.sample(-0.236, 0.228),
        h = dice.sample(2.967, 3.504),
        r = dice.sample(0.004, 0.017);
      panel(a - r, a + r, y - 0.056, h - r, h + r, paper);
    }
    const p = (i) =>
      v(x + 0.162 * Math.cos((i * Math.PI) / 10), y - 0.061, 3.224 + 0.162 * Math.sin((i * Math.PI) / 10));
    for (let j = 0; j < 20; j++) tri(v(x, y - 0.061, 3.224), p(j), p(j + 1), stone);
    rod(v(x - 0.213, y - 0.074, 3.167), v(x + 0.213, y - 0.074, 3.273), 0.012, paper, 4);
  } else if (seed % 3 === 2) {
    panel(x - 0.253, x + 0.253, y - 0.055, 2.941, 3.529, stone);
    for (let i = 0; i < 7; i++) {
      const a = v(x + 0.025 * i - 0.068, y - 0.058, 2.952),
        b = v(x + dice.sample(-0.192, 0.192), y - 0.062, dice.sample(3.233, 3.482));
      rod(a, b, 0.009, steel, 4);
      for (const s of pair) tri(b, b.add(v(s * 0.038, 0, -0.071)), b.add(v(s * 0.071, 0, -0.021)), graphite);
    }
  } else
    for (let j = 0; j < 5; j++) {
      const l = x - 0.257 + j * 0.103,
        h = dice.sample(3.144, 3.429);
      panel(l, l + 0.103, y - 0.056, 2.938, h, steel);
      tri(v(l, y - 0.055, h), v(l + 0.106, y - 0.055, h), v(l + 0.051, y - 0.055, h + 0.078), graphite);
      for (let z = 3.007; z < h - 0.05; z += 0.087) panel(l + 0.036, l + 0.069, y - 0.059, z, z + 0.045, stone);
    }
  panel(x - 0.18, x + 0.136, y - 0.056, 2.862, 2.881, ashPrint);
}
const ashPrint = new M(0x776655, 0.18);

function range(w, count, seed, round) {
  B(0, 0.201, sill - 0.162, w, 0.355, 9.671, lining);
  B(0, 0, sill - 0.111, w, 0.247, 5.669, lining);
  B(0, 0, 8.663, w, 0.249, 9.753, lining);
  for (const [z, h, d, m] of [
    [1.01, 0.137, 0.095, walnut],
    [5.174, 0.076, 0.091, oak],
    [5.25, 0.13, 0.163, walnut],
    [5.381, 0.061, 0.187, beech],
    [9.079, 0.199, 0.147, walnut],
    [9.274, 0.08, 0.21, oak],
  ])
    B(0, -d, z, w, 0.136, z + h, m);
  const dx = w / count;
  for (let i = 0; i < count; i++) {
    const x = i * dx;
    const center = x + dx / 2;
    for (const s of pair) {
      const t = center + s * 0.578;
      clerestory(t, !round && i < 2);
      const range = dx * 0.5 - 1.057;
      B(t + s * 0.458, 0, 5.437, t + s * (0.459 + range + 0.04), 0.216, 8.67, lining);
      B(t - 0.461, 0, 5.522, t + 0.462, 0.218, 5.816, lining);
      for (let j = 0; j < 12; j++) {
        const p = (i) => v(t + 0.461 * Math.cos((i * Math.PI) / 12), 0, 8.132 + 0.462 * Math.sin((i * Math.PI) / 12));
        const a = p(j),
          b = p(j + 1);
        quad(b, a, v(a.x, 0, 8.682), v(b.x, 0, 8.682), lining);
      }
    }
    B(center - 0.112, 0, 5.494, center + 0.112, 0.221, 8.744, lining);
    place(v(0, -0.345, 0), X, () => shelf(x + 0.134, x + dx - 0.134, sill, 3, seed + 713 * i));
    for (const s of pair) print(center + s * dx * 0.239, -0.004, seed + i * 31 + s);
    for (let j = 0; j < 11; j++) {
      const u = x + ((j + 0.395) * dx) / 11;
      B(u, -0.177, 8.982, u + 0.071, 0.072, 9.121, teak);
    }
  }
}

function libraryWalls() {
  B(-radius, end - 0.061, sill - 0.268, radius, 0.001, sill, carpet);
  // Flecked tile carpet under the tables. Narrow tone differences and
  // staggered joints are visible only a few metres from the eye.
  const weave = new Dice(11892);
  for (let j = 0; j < 39; j++)
    for (let k = 0; k < 25; k++) {
      const x = -7.815 + k * 0.625,
        y = end + j * 0.612;
      if (Math.hypot(Math.abs(x + 0.31) + 0.312, Math.max(0, y + 0.617)) > radius - 0.06) continue;
      face(v(x, y, sill + 0.003), X.scale(0.622), Y.scale(0.61), new M(weave.tint(0x928886, 0.029), 0.0214));
    }
  for (let i = 0; i < 9; i++) {
    const a = (i * Math.PI) / 9,
      b = ((i + 1) * Math.PI) / 9;
    const p = arc(a, radius, 0),
      q = arc(b, radius, 0);
    tri(v(0, 0, sill), p.add(Z.scale(sill)), q.add(Z.scale(sill)), carpet);
    // Looking from the room the east end of the chord is on the right.
    span([q.x, q.y], [p.x, p.y], (w) => {
      if (i !== 4) range(w, 1, 21171 + i * 431, true);
      else {
        B(-0.014, 0, 3.867, w + 0.014, 0.371, 5.74, lining);
        B(0, 0.214, 5.699, w, 0.407, 9.717, lining);
        B(0, -0.114, 5.186, w, 0.081, 5.399, walnut);
        for (const s of pair) {
          const c = w * 0.5 + s * 0.613;
          clerestory(c, false);
          B(c - 0.498, 0.001, 5.395, c + 0.498, 0.211, 5.755, lining);
        }
        B(0, -0.106, 3.738, w, 0.448, 3.876, walnut);
        for (const x of [0, w]) B(x - 0.113, -0.121, sill, x + 0.111, 0.467, 3.759, oak);
        B(0, 0.385, 3.85, w, 0.403, 5.722, plaster);
        B(0.309, 0.409, 3.872, w - 0.309, 0.45, 4.415, ink);
        place(v(w - 0.309, 0.46, 3.873), X.scale(-1), () =>
          inscription('SILENT STUDY', 0.188, -0.009, 0.197, 1.727, 0.146, pale),
        );
        B(0, -0.223, 9.121, w, 0.284, 9.381, walnut);
      }
      B(-0.04, 0.133, sill - 0.054, 0.048, 0.369, 9.7, plaster);
    });
  }
  for (const side of pair) {
    const west = side === -1;
    place(v(side * radius, west ? galleryY : 0, 0), Y.scale(-side), () =>
      range(-galleryY, 4, west ? 65124 : 4887, false),
    );
    B(side * radius, end - 0.028, sill - 0.06, side * (radius + 0.221), galleryY + 0.11, 9.497, lining);
    B(side * (radius - 0.083), end, sill, side * radius, galleryY, 1.126, walnut);
    B(side * (radius - 0.077), end, 5.313, side * radius, galleryY, 5.427, mahogany);
  }
  B(-radius - 0.052, end - 0.213, sill - 0.115, radius + 0.034, end, 9.716, lining);
  B(-radius, end, sill, radius, end + 0.072, 1.128, walnut);
  B(-radius, end, 5.313, radius, end + 0.134, 5.453, walnut);
  place(v(0, end + 0.024, 0), X.scale(-1), () => {
    B(-0.917, -0.062, sill, 0.917, 0.01, 3.727, walnut);
    B(-0.853, -0.095, 1.04, 0.853, -0.067, 3.592, teak);
    for (const s of pair) {
      const x = 0.409 * s;
      B(x - 0.296, -0.123, 1.169, x + 0.296, -0.088, 1.861, oak);
      B(x - 0.296, -0.119, 2.168, x + 0.296, -0.096, 3.377, steel);
      B(0.143 * s, -0.225, 1.762, 0.112 * s, -0.11, 2.212, brass);
      for (let j = 0; j < 3; j++) print((2.577 + 1.27 * j) * s, -0.018, 527 + j * 3 + s);
    }
  });
}

function tripleArch() {
  const z = 3.427,
    r = 1.581,
    step = 3.751;

  for (let i = -1; i <= 1; i++) {
    const x = i * step;
    for (let j = 0; j < 24; j++) {
      const p = (i, d) => v(x + r * Math.cos((i * Math.PI) / 24), galleryY + d, z + r * Math.sin((i * Math.PI) / 24));
      const a = p(j, 0),
        b = p(j + 1, 0),
        c = p(j + 1, -0.544),
        d = p(j, -0.544);
      quad(a, b, v(b.x, b.y, 5.479), v(a.x, a.y, 5.479), lining);
      quad(c, d, v(d.x, d.y, 5.479), v(c.x, c.y, 5.479), lining);
      quad(a, d, c, b, stone);
      // Recess the line of the soffit from the plaster, visible by day.
      for (const [u, t] of [
        [a, b],
        [c, d],
      ])
        rod(u, t, 0.029, stone, 5);
    }
  }
  for (const s of pair) {
    const x = (s * step) / 2;
    const r0 = step * 0.5 - r;
    B(x - r0, galleryY - 0.545, z - 0.036, x + r0, galleryY, 5.481, lining);
    B(s * (step + r), galleryY - 0.546, sill - 0.213, s * radius, galleryY, 5.597, lining);
    B(s * (step + r), galleryY - 0.562, 5.306, s * radius, galleryY + 0.118, 5.488, walnut);
    pole(x, galleryY - 0.269, sill + 0.197, z - 0.227, 0.222, granite, 20);
    for (const [h, r, d] of [
      [sill, 0.329, 0.136],
      [sill + 0.14, 0.266, 0.122],
      [z - 0.297, 0.273, 0.128],
      [z - 0.193, 0.329, 0.099],
    ]) {
      pole(x, galleryY - 0.269, h, h + d, r, stone, 16);
    }
    for (const h of [sill, z - 0.13]) B(x - 0.412, galleryY - 0.683, h, x + 0.412, galleryY + 0.122, h + 0.161, stone);
    for (let j = 0; j < 3; j++) {
      const a = s * (5.82 + j * 0.785);
      B(a - 0.339, galleryY - 0.61, sill, a + 0.344, galleryY + 0.058, 3.739, walnut);
      B(a - 0.294, galleryY + 0.061, sill + 0.178, a + 0.297, galleryY + 0.08, 3.621, oak);
      B(a - 0.257, galleryY + 0.081, 1.977, a + 0.261, galleryY + 0.094, 3.286, steel);
    }
  }
  B(-radius, galleryY - 0.516, 5.461, radius, galleryY, 9.573, lining);
  B(-5.581, galleryY - 0.554, 6.014, 5.581, galleryY + 0.121, 6.159, walnut);
  for (const s of pair) {
    B(s * 5.461, galleryY - 0.563, 5.397, s * 5.578, galleryY + 0.129, 6.137, oak);
    for (const x of [s * 0.499, s * 3.556]) {
      const a = v(x, galleryY + 0.01, 0);
      place(a, X.scale(-1), () => {
        panel(-0.386, 0.386, -0.013, 6.398, 7.981, walnut);
        arch(0, -0.024, 7.979, 0.362, 0.069, 0.053, teak, 14);
        panel(-0.318, 0.318, -0.023, 6.511, 7.846, steel);
        for (let k = 0; k < 14; k++)
          tri(
            v(0, -0.031, 7.972),
            v(0.36 * Math.cos((k * Math.PI) / 14), -0.031, 7.972 + 0.36 * Math.sin((k * Math.PI) / 14)),
            v(0.36 * Math.cos(((k + 1) * Math.PI) / 14), -0.031, 7.972 + 0.36 * Math.sin(((k + 1) * Math.PI) / 14)),
            walnut,
          );
        B(-0.348, -0.048, 6.98, 0.341, -0.039, 7.07, teak);
      });
    }
  }
  B(-radius, end - 0.014, 5.789, radius, galleryY - 0.517, 5.94, plaster);
  for (const s of pair) {
    pendant(s * 3.459, galleryY - 2.348, 3.796, 5.788);
    emitter(v(s * 3.459, galleryY - 2.348, 3.677), 4.828, 15, 0xffdeb1, 2);
  }
  emitter(v(0, galleryY - 2.322, 4.159), 6.12, 27, 0xffe4b3, 2);
}

function pendant(x, y, z, ceiling) {
  pole(x, y, z + 0.854, ceiling, 0.012, walnut, 5);
  pole(x, y, z, z + 0.892, 0.148, diffuser, 14);
  for (const h of [z - 0.041, z + 0.861]) pole(x, y, h, h + 0.061, 0.159, brass, 14);
  for (let i = 0; i < 4; i++)
    pole(x + 0.149 * Math.cos(i * 1.571), y + 0.149 * Math.sin(i * 1.571), z, z + 0.86, 0.009, nickel, 4);
}

function timberRoof() {
  const eaves = 9.271,
    span = 2.343,
    top = 12.316,
    curb = 13.422,
    ridge = 14.96;
  const at = (s, y, t) => v(s * (radius + 0.06 - (radius + 0.06 - span) * t), y, eaves + (top - eaves) * t);
  const roofGlass = glazing(-7);
  for (const s of pair) {
    for (let i = 0; i < 35; i++) {
      const y = end + i * (-end / 35),
        next = end + (i + 1) * (-end / 35);
      const a = at(s, y, 0),
        b = at(s, y, 1),
        c = at(s, next, 1),
        d = at(s, next, 0);
      const m = i % 4 === 0 ? mahogany : oak;
      if (s > 0) quad(a, b, c, d, m);
      else quad(d, c, b, a, m);
      rod(a, b, 0.067, walnut, 5);
      const t = v(s * span, y, curb),
        peak = v(0, y, ridge),
        u = peak.add(Y.scale(next - y)),
        r = t.add(Y.scale(next - y));
      if (s > 0) quad(t, peak, u, r, roofGlass);
      else quad(r, u, peak, t, roofGlass);
      rod(t, peak, 0.036, steel, 6);
      // The outside metal covering ends just short of the roof lantern.
      const p = v(s * 8.071, y, 11.83),
        q = v(s * span, y, curb);
      const dy = Y.scale(next - y);
      if (i % 2 === 0) rod(p, q, 0.026, steel, 5);
      if (s > 0) quad(p, p.add(dy), q.add(dy), q, lead);
      else quad(q, q.add(dy), p.add(dy), p, lead);
    }
    B(s * (radius - 0.264), end, 9.098, s * (radius + 0.043), 0, 9.483, walnut);
    B(s * (span - 0.098), end, top - 0.149, s * (span + 0.085), 0.015, top + 0.096, walnut);
    B(s * 7.863, end, 9.193, s * 8.036, 0.096, 11.888, stone);
    B(s * (span - 0.031), end, top, s * (span + 0.053), 0, 13.465, nickel);
    const first = v(0, end, ridge),
      a = v(span * s, end, top),
      p = v(radius * s, end, eaves);
    tri(first, v(s * span, end, curb), v(0, end - 0.006, curb), plaster);
    quad(v(0, end, top), a, v(s * span, end, curb), v(0, end, curb), plaster);
    rod(v(s * span, end, curb), v(s * span, 0, curb), 0.064, nickel, 6);
    for (const k of [0.333, 0.666]) {
      const x = s * span * k, z = ridge + k * (curb - ridge);
      rod(v(x, end, z), v(x, 0, z), 0.033, nickel, 6);
    }
    tri(p, a, v(0, end, eaves), plaster);
    tri(v(0, end, eaves), a, v(0, end, top), plaster);
    quad(v(s * 7.994, end, 11.893), v(s * span, end, 13.51), v(s * span, end, 11.751), v(s * 7.994, end, 11.751), lead);
    // Suspended supply ducts run one bay inside each line of brackets.
    const x = s * 5.167;
    rod(v(x, end, 10.027), v(x, -0.33, 10.027), 0.196, nickel, 16);
    for (let j = 0; j < 18; j++) {
      const y = -0.38 - 0.886 * j;
      rod(v(x, y, 10.027), v(x, y - 0.041, 10.027), 0.204, steel, 14);
    }
    for (let j = 0; j < 4; j++) {
      const y = -1.43 - 2.994 * j;
      rod(v(x, y, 10.034), v(s * 4.868, y, 9.823), 0.099, nickel, 10);
      rod(v(s * 4.847, y, 9.797), v(s * 4.879, y, 9.814), 0.084, steel, 10);
    }
  }
  for (let j = 0; j <= 5; j++) {
    const y = j === 5 ? end + 0.208 : (galleryY * j) / 4;
    const q = v(0, y, top + 0.012);
    B(-radius, y - 0.106, 8.987, radius, y + 0.106, 9.258, walnut);
    B(-radius, y - 0.12, 8.941, radius, y + 0.12, 9.016, mahogany);
    for (let k = -32; k < 33; k++) B(k * 0.232 - 0.045, y - 0.129, 8.864, k * 0.232 + 0.046, y + 0.129, 8.986, teak);
    for (const s of pair) {
      const p = v(s * radius, y, eaves),
        peak = v(s * span, y, top);
      rod(p, peak, 0.174, walnut, 8);
      rod(v(0, y, 9.089), peak, 0.117, mahogany, 7);
      rod(v(s * 3.746, y, 9.107), peak, 0.093, walnut, 7);
      rod(p, v(s * (radius - 0.06), y, 7.428), 0.138, walnut, 7);
      rod(v(s * (radius - 0.06), y, 7.58), v(s * (radius - 1.24), y, 9.179), 0.074, walnut, 7);
      for (let l = 0; l < 4; l++) {
        const a = l * 0.054;
        B(
          s * (radius - 0.188 - a),
          y - 0.139 - a,
          7.329 + 0.103 * l,
          s * radius,
          y + 0.139 + a,
          7.422 + 0.103 * l,
          l === 2 ? walnut : teak,
        );
      }
      rod(v(s * span, y, top), v(s * span, y, curb), 0.072, steel, 6);
      rod(v(s * span, y, curb), v(0, y, ridge), 0.078, steel, 6);
      rod(v(s * span, y, 9.19), peak, 0.096, mahogany, 7);
      rod(q, peak, 0.081, walnut, 7);
      if (j < 5) {
        pendant(s * 4.429, y, 6.272, 9.044);
        pendant(s * 1.943, y, 7.338, 9.028);
      }
    }
    for (let i = 0; i < 19; i++) {
      const pt = (k) => v(span * Math.cos((k * Math.PI) / 19), y, 9.098 + 2.485 * Math.sin((k * Math.PI) / 19));
      rod(pt(i), pt(i + 1), 0.157, mahogany, 8);
    }
    if (j < 5) for (const s of pair) emitter(v(s * 3.143, y, 5.477), 8.693, 42, 0xffe8be, 2);
  }
  // Radial end of the same roof light. The timber lining ends at the
  // curb, leaving the crown transparent above the fan of curved ribs.
  const apex = v(0, 0, ridge);
  rod(v(0, end, ridge), apex, 0.072, nickel, 7);
  for (let k = 0; k < 36; k++) {
    const point = (r, z, i = k) => arc(i * Math.PI / 36, r, z);
    const a = point(radius + 0.113, 9.393), b = point(radius + 0.113, 9.393, k + 1);
    const c = point(span, top), d = point(span, top, k + 1);
    const p = point(span, curb), q = point(span, curb, k + 1);
    const u = point(9.12, 11.83), w = point(9.12, 11.83, k + 1);
    quad(b, a, c, d, k % 4 === 1 ? mahogany : oak);
    quad(c, d, q, p, nickel);
    tri(p, q, apex, roofGlass);
    quad(u, w, q, p, lead);
    const base = i => v(9.12 * Math.cos(i * Math.PI / 36), 9.03 * Math.sin(i * Math.PI / 36), 9.491);
    quad(base(k), base(k + 1), w, u, queenston);
    rod(u, w, 0.066, steel, 5);
    rod(p, q, 0.071, nickel, 5);
    rod(a, c, k % 4 === 0 ? 0.157 : 0.065, walnut, 6);
    if (k % 2 === 0) {
      rod(u, p, 0.027, steel, 5);
      rod(p, apex, 0.035, nickel, 5);
    }
    if (k % 4 === 0) {
      const t = (k * Math.PI) / 36;
      rod(arc(t, radius - 0.131, 7.517), a, 0.143, walnut, 7);
      rod(arc(t, radius - 0.131, 7.644), arc(t, radius - 1.079, 9.309), 0.093, walnut, 6);
      rod(a, v(0, 0, 9.323), 0.124, mahogany, 8);
      if (k > 0 && k < 36) {
        const p = arc(t, 4.976, 0);
        pendant(p.x, p.y, 6.538, 9.393);
      }
    }
  }
  emitter(v(0, 4.73, 5.21), 9.82, 49, 0xffe3bb, 2);
  pendant(0, -14.054, 3.874, 5.812);
}

function spindleChair(x, y, s) {
  const h = sill;
  B(x - 0.24, y - 0.209, h + 0.422, x + 0.24, y + 0.209, h + 0.467, oak);
  for (const t of pair) {
    for (const u of pair)
      rod(v(x + t * 0.216, y + u * 0.201, h), v(x + t * 0.181, y + u * 0.159, h + 0.424), 0.027, mahogany, 6);
    rod(v(x + t * 0.216, y + s * 0.176, h + 0.436), v(x + t * 0.233, y + s * 0.25, h + 0.898), 0.024, teak, 6);
  }
  for (let k = -2; k <= 2; k++)
    rod(v(x + k * 0.067, y + s * 0.181, h + 0.454), v(x + k * 0.067, y + s * 0.248, h + 0.868), 0.016, oak, 5);
  B(x - 0.251, y + s * 0.217, h + 0.811, x + 0.251, y + s * 0.274, h + 0.909, mahogany);
}

function table(x, y, key) {
  const w = 1.287,
    h = sill,
    d = 0.547;
  B(x - w, y - d, h + 0.697, x + w, y + d, h + 0.779, mahogany);
  B(x - w + 0.049, y - d + 0.04, h + 0.778, x + w - 0.049, y + d - 0.04, h + 0.792, new M(0x855037, 0.21));
  for (const s of pair) {
    const a = x + s * (w - 0.093);
    B(a - 0.041, y - d + 0.099, h + 0.578, a + 0.041, y + d - 0.099, h + 0.697, teak);
    B(x - w + 0.101, y + s * 0.458, h + 0.572, x + w - 0.101, y + s * 0.501, h + 0.711, walnut);
    for (const q of pair) {
      rod(v(a, y + q * 0.447, h), v(a, y + q * 0.447, h + 0.713), 0.048, oak, 8, 0.062);
      pole(a, y + q * 0.447, h + 0.461, h + 0.517, 0.073, teak, 7);
    }
    for (let k = -1; k <= 1; k++) spindleChair(x + 0.779 * k, y + s * (0.828 + 0.081 * Math.sin(key + k * 5 + s)), s);
  }
  B(x - 0.212, y - 0.093, h + 0.784, x + 0.212, y + 0.093, h + 0.862, walnut);
  for (const s of pair) B(x + 0.086 * s, y - 0.088, h + 0.847, x + 0.167 * s, y + 0.086, h + 0.868, brass);
}

function armchair(x, y, t) {
  place(v(x, y, sill), v(Math.cos(t), Math.sin(t)), () => {
    for (const s of pair) {
      for (const q of pair) pole(s * 0.359, q * 0.35, 0, 0.201, 0.047, walnut, 6);
      B(s * 0.304, -0.391, 0.152, s * 0.474, 0.431, 0.613, leather);
      rod(v(s * 0.382, -0.389, 0.601), v(s * 0.382, 0.41, 0.601), 0.092, leather, 10);
    }
    B(-0.345, -0.396, 0.12, 0.345, 0.393, 0.347, mahogany);
    B(-0.325, -0.414, 0.291, 0.325, 0.344, 0.471, leather);
    B(-0.424, 0.264, 0.19, 0.424, 0.458, 0.868, leather);
    rod(v(-0.414, 0.361, 0.859), v(0.414, 0.361, 0.859), 0.097, leather, 10);
  });
}

function seating() {
  for (const s of pair) {
    for (let k = 0; k < 4; k++) table(s * 3.832, -9.213 + k * 2.894, 912 + s * 46 + k);
    table(s * 2.537, 2.408, 235 + s * 11);
    for (const j of [-1, 1]) armchair(s * (3.418 + j * 0.547), -13.094, Math.PI);
    B(s * 2.452, -14.664, sill + 0.404, s * 4.31, -13.926, sill + 0.481, teak);
    for (const a of [2.517, 4.241])
      for (const y of [-14.582, -14.013])
        B(s * (a - 0.042), y - 0.039, sill, s * (a + 0.042), y + 0.039, sill + 0.442, oak);
    armchair(s * 2.273, 4.783, Math.PI - s * 0.78);
    B(s * 2.451, 3.713, sill + 0.336, s * 3.667, 4.162, sill + 0.414, teak);
    for (const x of [2.537, 3.611])
      for (const y of [3.792, 4.096])
        B(x * s - 0.034, y - 0.031, sill, x * s + 0.032, y + 0.031, sill + 0.338, mahogany);
    armchair(s * 3.434, 4.863, Math.PI - s * 0.5);
  }
}
