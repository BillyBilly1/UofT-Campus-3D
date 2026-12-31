import { V } from '../../../engine/geometry/math.js';
// North side of Dundas W, from Kensington to the bank. The civic roof
// perimeter and rear lane are in the original survey frame, including
// the turn of the staircase volume. Rise above the old y = 1.02 curb
// with a recessed ground-floor storefront under a finished soffit.
// Sources and measurements: qa/spadina-adversary/south10/dundas-west.md.
import { tile } from '../core/geometry.js';
import { block } from '../../../engine/geometry/context.js';
import {
  B,
  v,
  X,
  Y,
  Z,
  face,
  quad,
  section,
  panel,
  roofPanel,
  pole,
  rod,
  letters,
  roundel,
  glass,
  windowGlass,
  cream,
  iron,
  zinc,
  tin,
  cast,
  daylight,
  slate,
  oak,
  bronze,
} from './kit.js';
import {
  paint,
  milk,
  black,
  gunmetal,
  brass,
  chalk,
  redOak,
  terracotta,
  limestone,
  mould,
  chamber,
  surround,
  sill,
  springDoor,
  rail,
  curved,
  coping,
  flutes,
  courses,
  utility,
  scupper,
} from './joinery.js';
import { bevel, bottles, booth, bowls, orange, ruby, deep, lemon, sea, prussian, kiwi, grape } from './display.js';
import { desk, stool, ventilator } from './lofts.js';
import { florist } from './fittings.js';
const graphite = paint(0x302f2d, 0.0215),
  mouse = paint(0x564f4a, 0.0212),
  honey = paint(0xc2a779, 0.0215),
  lime = paint(0x8fbb16),
  paper = paint(0xf9f9f6, 0.495),
  marble = paint(0xbeb2a6, 0.0212),
  warm = paint(0xfac548, 1.77),
  jade = paint(0x48e9c1, 1.61),
  azure = paint(0x449bd8, 1.42),
  violet = paint(0x6244a3, 1.61),
  noir = paint(0x18181c, 0.338),
  leaf = paint(0x235444),
  dusky = paint(0x312138, 0.382),
  mahogany = paint(0x743927, 0.0218),
  lightBrick = paint(0xc5ae90, 0.0215),
  pearl = paint(0xeee3ce, 0.0212),
  shale = paint(0x454448, 0.0214),
  blue = paint(0x405766, 0.401),
  wine = paint(0x922c2a, 0.364);
const wokEave = 7.274,
  stairEave = 10.451,
  bankEave = 7.155;
const west = new V(-85.44, 1.55),
  party = new V(-75.1, 1.69),
  east = new V(-63.87, 1.84),
  court = new V(-60.21, 1.94);
const eastRear = new V(-63.62, 35.52),
  westRear = new V(-85.9, 35.48),
  highBack = new V(-63.83, 6.29),
  towerLeft = new V(-75.17, 6.07);
const recess = 1.23;
const lobbyWest = west.add(Y.scale(recess)),
  lobbyParty = party.add(Y.scale(recess)),
  lobbyEast = east.add(Y.scale(recess));

// Preserve the surveyed eaves and wall corners in plan. These allowances
// concern the street-level shopfront only. The west end is closest to
// the curb, which accounts for its greater setback at ceiling level.
const allowances = { 140122: 1.923, 140184: 1.586, 140633: 1.23, 140634: 1.416 };
export function alignDundas(site) {
  const depth = allowances[+site.id];
  if (!depth) return site;
  const ring = site.ring.map((p) => (p.y <= 1.55 ? v(p.x, p.y + depth) : p));
  return { ...site, ring, b: Math.min(...ring.map((a) => a.y)) };
}

// Recess and survey sections are parallel but the street line has a
// slight bearing. Project the offset onto both axes, retaining x at each
// masonry corner instead of introducing small slits between properties.
function soffit(a, b, depth, z, mat, fixtures) {
  const n = Y.scale(depth),
    i = a.add(n),
    j = b.add(n),
    top = Z.scale(z);
  quad(a.add(top), i.add(top), j.add(top), b.add(top), mat);
  section(a, b, (w) => {
    mould(0.021, w - 0.028, -0.048, 0.137, z - 0.024, z + 0.079, iron);
    for (let f of fixtures) {
      const p = f * w;
      mould(p - 0.224, p + 0.225, depth * 0.399, depth * 0.557, z - 0.034, z + 0.017, iron);
      mould(p - 0.19, p + 0.192, depth * 0.414, depth * 0.538, z - 0.046, z - 0.031, daylight);
    }
  });
}
export function upperDundas(id, w, h, z, mat, draw) {
  const d = allowances[id],
    a = v(0, -d),
    b = v(w, -d);
  soffit(a, b, d, z, mat, id === 140184 ? [0.076, 0.403, 0.784] : [0.231, 0.674]);
  const lift = Z.scale(h);
  quad(a.add(lift), b.add(lift), v(w, 0, h), v(0, 0, h), shale);
  for (const p of [0, w]) mould(p - 0.012, p + 0.014, -d, 0.008, z, h, mat);
  section(a, b, draw);
}
// The three glyphs above Wok Theory are separated by two vertical dividers.
// Use the existing 新 outline. Set 天 and 虹 as raised strokes at the scale
// of the illuminated letters rather than relying on system fonts.
function title(x, y, z, w, h, m, depth = 0.034) {
  const step = w * 0.372;
  letters('新', x - step, y, z, h, h, m, 0, depth);
  const line = (offset, points) => {
    const c = (a, b) => v(x + offset + ((a - 4.5) * h) / 9, y + depth * 0.5, z + ((b - 4.5) * h) / 9);
    for (let i = 1; i < points.length; i++) rod(c(...points[i - 1]), c(...points[i]), h * 0.054, m, 5);
  };
  for (const p of [
    [
      [1, 8],
      [8, 8],
    ],
    [
      [0, 5.4],
      [9, 5.4],
    ],
    [
      [4.6, 8],
      [4.4, 5.4],
      [3.3, 2.8],
      [0.13, 0.3],
    ],
    [
      [4.64, 5.2],
      [6.4, 2.3],
      [8.82, 0.34],
    ],
  ])
    line(0, p);
  for (const p of [
    [
      [2.2, 9],
      [2.2, 0.94],
    ],
    [
      [0.42, 6.74],
      [4.12, 6.74],
      [4.12, 3.61],
      [0.42, 3.61],
      [0.42, 6.74],
    ],
    [
      [0.12, 0.21],
      [4.14, 1.58],
    ],
    [
      [3.32, 2.461],
      [4.53, 0.32],
    ],
    [
      [4.77, 7.76],
      [8.78, 7.76],
    ],
    [
      [6.78, 7.76],
      [6.78, 0.773],
    ],
    [
      [4.5, 0.772],
      [9, 0.772],
    ],
  ])
    line(step, p);
  for (let p of [x - step * 0.5, x + step * 0.5])
    mould(p - h * 0.032, p + h * 0.032, y, y + depth, z - 0.448 * h, z + 0.433 * h, m);
}
function wokMark(x, y, z, r, m) {
  const at = ([a, b]) => v(x + a * r, y, z + b * r);
  const ring = (a, b) =>
    Array.from({ length: Math.ceil((b - a) * 3.9) + 1 }, (_, i) => [
      Math.cos(a + ((b - a) * i) / Math.ceil((b - a) * 3.9)),
      Math.sin(a + ((b - a) * i) / Math.ceil((b - a) * 3.9)),
    ]);
  const trace = (run, w = 0.069) => {
    for (let i = 1; i < run.length; i++) rod(at(run[i - 1]), at(run[i]), r * w, m, 5);
  };
  trace(ring(0, 2 * Math.PI), 0.043);
  for (const s of [1, -1])
    trace(
      [
        [0.417 * s, 0.925 * s],
        [0.789 * s, 1.158 * s],
        [1.152 * s, 0.799 * s],
        [0.919 * s, 0.424 * s],
      ],
      0.046,
    );
  trace(
    [
      [-0.636, 0.738],
      [-0.636, -0.162],
      [-0.574, -0.283],
      [-0.427, -0.319],
      [-0.306, -0.217],
      [-0.306, 0.915],
    ],
    0.077,
  );
  trace(
    [
      [-0.306, -0.189],
      [-0.201, -0.309],
      [-0.061, -0.305],
      [0.039, -0.209],
      [0.039, 0.351],
      [0.154, 0.453],
      [0.243, 0.454],
      [0.339, 0.361],
      [0.339, -0.894],
    ],
    0.076,
  );
  trace(
    [
      [0.045, 0.411],
      [0.666, 0.411],
      [0.81, 0.317],
      [0.907, 0.179],
    ],
    0.071,
  );
}
function blackFrame(l, r, y, b, t, width = 0.025) {
  const dr = Math.min(0.131, 0.091 * (r - l));
  for (const x of [l, r]) mould(x - width, x + width, y, y + 0.028, b + dr, t - dr, paper);
  for (const z of [b, t]) mould(l + dr, r - dr, y, y + 0.028, z - width, z + width, paper);
  for (const a of [-1, 1])
    for (const c of [-1, 1]) {
      const x = a === -1 ? l + dr : r - dr,
        z = c === -1 ? b + dr : t - dr;
      let p = v(x + a * dr, y, z);
      for (let j = 1; j <= 5; j++) {
        const q = v(x + a * dr * Math.cos(0.1 * Math.PI * j), y, z + c * dr * Math.sin(0.1 * Math.PI * j));
        rod(p, q, width, paper, 4);
        p = q;
      }
    }
}
function projecting(x, tip, s, b, t, paint, sign) {
  const y = -s;
  B(x - 0.061, y, b, x + 0.069, tip, t, paint);
  for (const z of [b + 0.068, t - 0.143]) rod(v(x, tip - 0.087, z), v(x, 0.057, z), 0.038, iron, 5);
  section(v(x - 0.062, tip), v(x - 0.062, y), (w) => sign(w, b, t));
  section(v(x + 0.07, y), v(x + 0.07, tip), (w) => sign(w, b, t));
}
function wokSigns(w) {
  const end = w - 1.513;
  mould(0, end, -0.264, 0.037, 2.932, 4.756, iron);
  mould(0.024, end - 0.037, -0.298, -0.221, 3.071, 4.664, noir);
  blackFrame(0.225, end - 0.223, -0.339, 3.19, 4.547, 0.017);
  wokMark(end * 0.266, -0.386, 3.842, 0.517, paper);
  title(end * 0.637, -0.422, 4.183, 3.711, 0.449, paper, 0.09);
  letters('WOK THEORY', end * 0.633, -0.443, 3.577, 4.681, 0.556, paper, 1, 0.133);
  for (const p of [end * 0.326, end * 0.714]) {
    B(p - 0.127, -0.252, 2.886, p + 0.137, -0.094, 2.946, tin);
    pole(p, -0.178, 2.872, 2.89, 0.078, daylight, 9);
  }
  projecting(end - 0.312, -0.295, 1.185, 3.117, 5.009, black, (u, b, t) => {
    blackFrame(0.069, u - 0.064, -0.033, b + 0.081, t - 0.073, 0.012);
    wokMark(u * 0.5, -0.062, t - 0.627, 0.264, cream);
    title(u * 0.5, -0.048, b + 0.617, u * 0.743, 0.127, cream, 0.023);
    letters('WOK THEORY', u * 0.5, -0.064, b + 0.381, u * 0.696, 0.148, paper, 1, 0.038);
  });
}
function arcadeDoor(w, end) {
  // Four steel mailboxes on the right wall inside the green recess.
  mould(end, w, -0.104, 0.109, 2.43, 2.944, pearl);
  letters('8090', (end + w) * 0.5, -0.199, 2.698, 1.23, 0.344, black, 0, 0.095);
  for (let p = 0; p < 4; p++) {
    const s = 0.429 + p * 0.221;
    B(w - 0.296, s, 1.061, w - 0.153, s + 0.195, 1.406, iron);
    B(w - 0.313, s + 0.014, 1.334, w - 0.248, s + 0.19, 1.362, tin);
  }
}
function passScreen(p, y) {
  mould(p - 0.546, p + 0.533, y, y + 0.114, 1.238, 1.977, noir);
  panel(p - 0.523, p + 0.511, y - 0.009, 1.255, 1.954, milk);
  for (let j = 0; j < 3; j++) {
    const u = p - 0.352 + j * 0.347;
    roundel(u, y - 0.018, 1.777, 0.147, orange, 12);
    for (let n = -1; n < 2; n++) roundel(u + 0.062 * n, y - 0.023, 1.767 + n * 0.037, 0.039, n === 1 ? ruby : ochre, 8);
    for (let n = 0; n < 4; n++)
      panel(u - 0.124, u + 0.079, y - 0.018, 1.312 + n * 0.058, 1.332 + n * 0.058, n === 3 ? ruby : shale);
  }
  for (let s of [p - 0.333, p + 0.331]) pole(s, y + 0.021, 1.977, 2.815, 0.012, iron, 5);
}
const ochre = paint(0xb38d49);
function wokRoom() {
  // Low partitions with repeated open metal hoops follow the restaurant
  // lobby image. The first two dining tables stay behind the fixed glass.
  for (const p of [1.844, 6.611]) {
    booth(p, 2.541, 0.166, 2.662, marble, mahogany);
    for (let x of [p - 0.55, p + 0.572]) {
      pole(x, 2.036, 0.143, 0.877, 0.046, brass, 6);
      B(x - 0.45, 1.647, 0.871, x + 0.449, 2.471, 0.927, pearl);
      bowls(x - 0.176, 2.139, 0.929, 2, milk);
      stool(x, 1.38, 0.16, oak);
      pole(x, 1.962, 2.314, 2.86, 0.017, brass, 5);
      bevel(x, 1.962, 2.188, 0.133, 0.218, milk, 10);
    }
  }
  for (let i = 0; i < 4; i++) {
    const s = 3.269 + 0.709 * i;
    mould(0.271, 3.277, s, s + 0.112, 0.171, 1.161, mahogany);
    for (const [a, b] of [
      [0.297, 3.247],
      [5.451, 8.488],
    ]) {
      for (let p of [a, b]) pole(p, s, 0.151, 2.568, 0.026, iron, 5);
      rod(v(a, s, 2.565), v(b, s, 2.565), 0.033, iron, 5);
      if (i > 1) B(a, s, 0.289, b, s + 0.245, 1.072, redOak);
    }
  }
  mould(5.512, 8.203, 3.166, 3.711, 0.159, 1.184, mouse);
  mould(5.447, 8.317, 3.088, 3.829, 1.173, 1.243, pearl);
  florist(5.867, 3.464, 1.245, 8);
  mould(0.354, 3.989, 5.594, 5.934, 0.149, 2.899, shale);
  wokMark(2.337, 5.574, 1.809, 0.641, daylight);
  mould(3.527, 5.151, 1.301, 2.451, 0.146, 0.166, slate);
  for (const z of [1.461, 1.742]) B(0.496, 4.686, z, 2.738, 4.939, z + 0.047, brass);
}
function northWindow(l, r, z, t, n, mat, sash, shade = 'blind') {
  const a = l + 0.159,
    b = r - 0.161,
    d = z + 0.446,
    h = t - 0.392;
  panel(l, r, 0, z, d, mat);
  panel(l, r, 0, h, t, mat);
  panel(l, a, 0, d, h, mat);
  panel(b, r, 0, d, h, mat);
  chamber(a, b, d, h, 0.001, 1.597, oak, shale, mouse, cream);
  panel(a, b, 0.156, d, h, windowGlass);
  surround(a, b, d, h, 0.047, 0.188, sash, 0.054);
  mould(a, b, 0.076, 0.177, d + (h - d) * 0.491, d + (h - d) * 0.491 + 0.058, sash);
  for (let i = 1; i < n; i++) {
    const p = a + ((b - a) * i) / n;
    mould(p - 0.031, p + 0.031, 0.044, 0.204, d, h, sash);
  }
  if (shade === 'blind') {
    panel(a + 0.042, b - 0.043, 0.498, h - (h - d) * 0.667, h, cast);
    for (let p = h - 0.071; p > h - (h - d) * 0.667; p -= 0.081) panel(a + 0.041, b - 0.044, 0.49, p, p + 0.014, cream);
  } else if (shade === 'screen') {
    for (const x of [a + 0.077, b - 0.075])
      for (const i of [-1, 0, 1]) {
        rod(
          v(x, 0.374, d + 0.117),
          v(x + i * 0.368, 0.396, h - 0.137),
          0.026,
          shade === 'screen' ? gunmetal : cream,
          4,
        );
      }
  } else if (shade === 'sheer') {
    flutes(a + 0.029, a + (b - a) * 0.203, d, h, 0.523, 7, cream, cast);
    flutes(b - (b - a) * 0.197, b - 0.037, d, h, 0.556, 6, milk, cast);
  } else if (shade === 'lounge') {
    booth((a + b) / 2, 0.641, d, b - a - 0.071, leaf, noir);
    mould(a, b, 1.458, 1.569, d + 0.279, h - 0.101, deep);
    for (const p of [d + 0.419, h - 0.294]) mould(a, b, 1.392, 1.449, p, p + 0.041, jade);
  }
  sill(a, b, d, cast);
}
function wokFront(w) {
  const entry = 3.191,
    exit = 4.992,
    end = w - 1.519;
  chamber(0.117, end, 0.153, 2.928, 0.011, 6.021, marble, cream, pearl, cream);
  for (const [a, b] of [
    [0, 0.201],
    [entry - 0.312, entry],
    [exit, exit + 0.376],
    [end - 0.167, end + 0.055],
  ]) {
    mould(a, b, -0.163, 0.311, 0.081, 2.944, graphite);
    for (let z = 0.341; z < 2.921; z += 0.11) panel(a, b, -0.168, z, z + 0.012, mouse);
  }
  springDoor(entry, exit, 0.528, 0.162, 2.791, black, '', true);
  for (const p of [entry, exit]) mould(p - 0.042, p + 0.04, 0.067, 0.508, 0.135, 2.794, iron);
  mould(entry, exit, -0.148, 0.701, 2.773, 2.942, black);
  panel(entry, exit, 0.377, 2.796, 2.896, tin);
  B(exit + 0.007, -0.197, 1.761, exit + 0.359, -0.153, 2.837, iron);
  for (const [j, c] of [...'530'].entries())
    letters(c, exit + 0.184, -0.236, 2.639 - j * 0.323, 0.241, 0.289, tin, 1, 0.039);
  mould(exit + 0.152, exit + 0.248, -0.217, -0.143, 1.113, 1.208, tin);
  rod(v(exit + 0.199, -0.139, 2.936), v(exit + 0.264, -0.273, 2.827), 0.071, cream, 8);
  for (const [a, b] of [
    [0.184, entry - 0.317],
    [exit + 0.37, end - 0.165],
  ]) {
    panel(a, b, 0.089, 0.594, 2.685, glass);
    surround(a, b, 0.587, 2.699, 0.027, 0.186, iron, 0.033);
    mould(a, b, -0.148, 0.203, 0.097, 0.601, marble);
    mould(a, b, -0.182, 0.201, 2.687, 2.94, cast);
    mould(a - 0.039, b + 0.036, -0.224, 0.126, 2.731, 2.863, cream);
    for (let x = a + 0.062; x < b - 0.049; x += 1.57) mould(x - 0.023, x + 0.023, 0.037, 0.138, 0.633, 2.693, gunmetal);
  }
  passScreen(7.353, 0.747);
  letters('OPEN', 5.909, 0.196, 2.404, 0.669, 0.197, warm, 1, 0.041);
  surround(5.507, 6.32, 2.236, 2.564, 0.195, 0.236, warm, 0.016);
  for (let j = 0; j < 3; j++) roundel(5.701 + j * 0.168, 0.179, 2.075, 0.071, j === 2 ? jade : azure, 10);
  panel(5.549, 5.829, 0.021, 1.085, 1.421, leaf);
  letters('PASS', 5.69, 0.011, 1.362, 0.248, 0.068, chalk);
  panel(6.452, 8.33, 0.31, 0.81, 1.169, cream);
  letters('CHINESE CUISINE', 7.399, 0.289, 1.061, 1.642, 0.117, iron);
  letters('DIM SUM', 7.399, 0.282, 0.911, 0.879, 0.11, iron);
  for (const p of [1.432, 2.297]) florist(p, 0.594, 0.606, 7);
  mould(1.037, 2.619, 0.514, 0.917, 0.167, 0.643, black);
  wokRoom();
  // Existing access to 8090 on the second floor, as seen next to 530.
  chamber(end + 0.029, w - 0.105, 0.157, 2.448, 0, 3.471, black, slate, lime, lime);
  mould(w - 0.113, w, -0.022, 0.339, 0.143, 2.451, honey);
  for (let j = 0; j < 8; j++) {
    const y = 1.506 + j * 0.236;
    B(end + 0.079, y, 0.152, w - 0.145, y + 0.247, 0.321 + j * 0.175, graphite);
    mould(end + 0.081, w - 0.155, y - 0.025, y + 0.052, 0.289 + j * 0.175, 0.324 + j * 0.175, tin);
  }
  springDoor(end + 0.047, w - 0.129, 1.422, 0.155, 2.403, iron, '');
  for (let p of [end + 0.096, w - 0.177]) rod(v(p, 1.497, 1.011), v(p, 3.194, 2.271), 0.039, zinc, 6);
  arcadeDoor(w, end);
}
function wokUpper(w) {
  wokSigns(w);
  for (const a of [0, 2.123, 4.397, 6.591, 8.732]) {
    const b = a === 0 ? 2.123 : a === 2.123 ? 4.397 : a === 4.397 ? 6.591 : a === 6.591 ? 8.732 : w;
    northWindow(a, b, 4.756, wokEave, 2, honey, iron, a === 4.397 ? 'blind' : 'sheer');
  }
  coping(0, w, wokEave, cream, zinc);
}
function risers(x, y, b, t, m) {
  const p = v(x, y, b),
    a = v(x, y, t - 0.251),
    q = v(x + 0.157, y, t - 0.095);
  rod(p, a, 0.053, m, 7);
  rod(a, q, 0.053, m, 7);
  for (let z = b + 0.322; z < t - 0.265; z += 1.417) {
    pole(x, y, z, z + 0.064, 0.069, gunmetal, 7);
    rod(v(x, y, z + 0.022), v(x, 0.062, z + 0.022), 0.019, gunmetal, 5);
  }
}
function serviceDoor(l, r, z, m, shutter = false) {
  const x = (l + r) / 2,
    a = l + 0.157,
    b = r - 0.141,
    h = z - 0.241;
  chamber(a, b, 0.091, h, 0, 0.511, cast, m, mouse, zinc);
  if (shutter) {
    for (let t = 0.194; t < h - 0.081; t += 0.166) {
      mould(a, b, 0.119, 0.502, t, t + 0.135, t > 1.473 && t < 1.796 ? slate : tin);
      panel(a, b, 0.113, t + 0.116, t + 0.141, cast);
    }
    B(a - 0.082, -0.208, h - 0.112, b + 0.107, 0.503, h + 0.149, zinc);
    for (let p of [a + 0.126, b - 0.127]) {
      mould(p - 0.043, p + 0.043, -0.136, 0.116, 0.177, 0.981, iron);
      mould(p - 0.091, p + 0.091, -0.196, 0.031, 0.208, 0.441, warm);
    }
  } else {
    mould(a, b, 0.167, 0.511, 0.144, h, gunmetal);
    panel(a + 0.099, b - 0.099, 0.152, 0.332, h - 0.192, m);
    surround(a + 0.073, b - 0.068, 0.267, h - 0.163, 0.089, 0.171, m, 0.041);
    mould(a + 0.129, b - 0.133, 0.106, 0.163, 1.423, 1.788, slate);
    surround(a + 0.149, b - 0.152, 1.469, 1.763, 0.064, 0.151, tin, 0.027);
    mould(b - 0.144, b - 0.074, 0.041, 0.177, 0.921, 1.154, tin);
    rod(v(b - 0.104, 0.039, 1.071), v(b - 0.303, 0.011, 1.071), 0.019, tin, 6);
    mould(x - 0.163, x + 0.166, -0.113, 0.066, h + 0.051, h + 0.184, iron);
    panel(x - 0.122, x + 0.126, -0.124, h + 0.089, h + 0.153, daylight);
  }
  for (const [p, q] of [
    [l, a],
    [b, r],
  ])
    mould(p, q, -0.052, 0.174, 0.088, z, lightBrick);
  panel(a, b, 0, h, z, lightBrick);
}
function ductwork(x, z, rise) {
  const path = [
    v(x, -0.144, z),
    v(x, -0.418, z + 0.191),
    v(x, -0.418, z + rise - 0.447),
    v(x, -0.141, z + rise - 0.129),
    v(x, 0.383, z + rise - 0.129),
  ];
  for (let i = 1; i < path.length; i++) rod(path[i - 1], path[i], 0.176, zinc, 9);
  for (let s = z + 0.376; s < z + rise - 0.346; s += 1.316) {
    pole(x, -0.418, s, s + 0.061, 0.193, tin, 9);
    mould(x - 0.044, x + 0.044, -0.371, 0.071, s, s + 0.067, iron);
  }
}
function serviceWing(w) {
  const u = w * 0.44;
  panel(0, w, 0, 0, 4.061, lightBrick);
  for (const [l, r, h] of [
    [0, 0.219, wokEave],
    [u - 0.263, u + 0.143, wokEave],
    [w - 0.229, w, wokEave],
  ])
    mould(l, r, -0.059, 0.138, 0, h, honey);
  // A blind kitchen return with paired exhaust ducts, not a storefront.
  mould(0.127, w - 0.154, -0.079, 0.104, 0.094, 0.559, cast);
  for (let p of [3.66, 6.46, 14.259]) ventilator(p, -0.159, 1.993, 1.498, 0.811, gunmetal, 10);
  for (let p of [1.079, 8.244, w - 1.581]) risers(p, -0.128, 0.197, wokEave - 0.091, gunmetal);
  for (let p of [9.412, 10.229]) ductwork(p, 3.548, 4.261);
  for (const [p, q] of [
    [0.317, 8.601],
    [12.046, 18.744],
  ]) {
    rod(v(p, -0.138, 3.179), v(q, -0.138, 3.179), 0.022, black, 6);
    for (let i = p + 0.071; i < q; i += 1.857) mould(i - 0.026, i + 0.026, -0.176, 0.021, 3.114, 3.243, zinc);
  }
  // Pair the kitchen casements around the duct run. A full cavity behind
  // every sash displaces the wall plane, including the screens facing the lane.
  let left = 0;
  for (const x of [2.741, 5.433, 15.562, 18.091, 20.637, 23.104]) {
    const a = x - 0.941,
      b = x + 0.935;
    panel(left, a, 0, 4.06, wokEave, lightBrick);
    northWindow(a, b, 4.061, wokEave, 2, lightBrick, slate, x === 5.433 ? 'sheer' : 'blind');
    left = b;
  }
  panel(left, w, 0, 4.061, wokEave, lightBrick);
  utility(w - 2.674, -0.097, 0.991, 0.879);
  coping(0, w, wokEave, honey, iron);
}
function rear(w) {
  const edge = w - 3.747;
  const l = 1.873,
    r = 3.588;
  panel(0, l, 0, 0, 3.779, graphite);
  panel(r, edge, 0, 0, 3.779, lightBrick);
  panel(l, r, 0, 2.963, 3.779, lightBrick);
  serviceDoor(l, r, 2.963, blue);
  mould(l - 0.041, r + 0.058, -0.626, 0.062, 2.962, 3.071, slate);
  for (const p of [l + 0.16, r - 0.132]) rod(v(p, -0.57, 3.036), v(p, -0.067, 3.523), 0.019, tin, 6);
  mould(l + 0.142, r - 0.124, -0.276, 0.121, 0.092, 0.177, cast);
  mould(r + 0.282, r + 0.526, -0.142, 0.013, 1.252, 1.561, gunmetal);
  roundel(r + 0.406, -0.157, 1.386, 0.045, brass, 8);
  letters('530', r + 0.685, -0.063, 2.412, 0.648, 0.194, iron);
  mould(edge + 0.173, w - 0.149, -0.11, 0.037, 0.095, 0.211, iron);
  serviceDoor(edge, w, 3.779, slate, true);
  for (let x of [5.338, 7.483, 9.916]) ventilator(x, -0.116, 2.014, 1.222, 0.667);
  mould(5.111, 10.037, -0.331, 0.161, 2.566, 2.704, iron);
  risers(4.119, -0.094, 0.21, 3.614, zinc);
  utility(11.707, -0.123, 0.993, 0.813);
  mould(0, w, -0.134, 0.073, 3.66, 3.873, mouse);
  const breaks = [0, 3.614, 7.513, 11.406, 14.638, 18.617, w];
  for (let i = 0; i < breaks.length - 1; i++) {
    const a = breaks[i],
      b = breaks[i + 1];
    if (i === 3) {
      panel(a, b, 0, 3.789, wokEave, honey);
      ductwork(a + 0.612, 4.439, 3.674);
    } else northWindow(a, b, 3.792, wokEave, 3, lightBrick, iron, i === 1 ? 'sheer' : 'blind');
  }
  coping(0, w, wokEave, cast, iron);
}
function plant(x, y, z, w, d, fan) {
  B(x - w / 2, y - d / 2, z, x + w / 2, y + d / 2, z + 0.127, iron);
  B(x - w * 0.468, y - d * 0.478, z + 0.122, x + w * 0.468, y + d * 0.478, z + 0.816, tin);
  B(x - w * 0.492, y - d * 0.495, z + 0.808, x + w * 0.492, y + d * 0.495, z + 0.884, zinc);
  if (fan) {
    const r = Math.min(w, d) * 0.366;
    pole(x, y, z + 0.889, z + 0.943, r, iron, 13);
    for (let j = 0; j < 6; j++) {
      const a = (j * Math.PI) / 3;
      rod(v(x, y, z + 0.959), v(x + r * 0.91 * Math.sin(a), y + r * 0.91 * Math.cos(a), z + 0.959), r * 0.053, tin, 4);
    }
  } else
    for (let j = 0; j < 7; j++)
      mould(
        x - w * 0.442,
        x + w * 0.443,
        y - d * 0.502,
        y - d * 0.463,
        z + 0.207 + j * 0.067,
        z + 0.238 + j * 0.067,
        slate,
      );
}
function restaurantShell() {
  section(lobbyWest, lobbyParty, wokFront);
  section(west, party, wokUpper);
  soffit(west, party, recess, 2.934, graphite, [0.148, 0.394, 0.701, 0.932]);
  section(lobbyWest, west, (w) => panel(0, w, 0, 2.934, wokEave, lightBrick));
  section(highBack, eastRear, serviceWing);
  section(eastRear, westRear, rear);
  // The neighbouring 536 Dundas kitchen encloses the west side to 5.72 m.
  section(westRear, lobbyWest, (w) => panel(0, w, 0, 0.063, wokEave, lightBrick));
  const v1 = west.add(westRear.sub(west).scale(0.145));
  quad(
    west.add(Z.scale(wokEave)),
    party.add(Z.scale(wokEave)),
    towerLeft.add(Z.scale(wokEave)),
    v1.add(Z.scale(wokEave)),
    shale,
  );
  quad(
    v1.add(Z.scale(wokEave)),
    towerLeft.add(Z.scale(wokEave)),
    highBack.add(Z.scale(wokEave)),
    eastRear.add(Z.scale(wokEave)),
    shale,
  );
  quad(
    v1.add(Z.scale(wokEave)),
    eastRear.add(Z.scale(wokEave)),
    v(-74.76, 35.5, wokEave),
    westRear.add(Z.scale(wokEave)),
    shale,
  );
  for (const [a, b] of [
    [west, party],
    [highBack, eastRear],
    [eastRear, westRear],
    [westRear, west],
  ]) {
    rod(a.add(Z.scale(wokEave + 0.071)), b.add(Z.scale(wokEave + 0.071)), 0.124, cast, 4);
  }
  plant(-79.836, 16.469, wokEave, 1.752, 2.612, true);
  plant(-73.817, 24.662, wokEave, 3.02, 1.607, false);
  plant(-67.816, 28.744, wokEave, 2.753, 1.831, true);
  B(-72.183, 24.491, wokEave + 0.204, -69.719, 24.877, wokEave + 0.517, zinc);
  B(-70.071, 24.731, wokEave + 0.212, -69.682, 27.925, wokEave + 0.541, tin);
  for (let p of [-74.629, -71.221, -68.911]) {
    pole(p, 12.703, wokEave, wokEave + 0.373, 0.144, iron, 8);
    pole(p, 12.703, wokEave + 0.363, wokEave + 0.454, 0.205, tin, 8);
  }
  block(-85.41, 4.56, -75.251, 34.973);
  block(-75.29, 6.06, -64.053, 34.973);
}
function ktvSign(x, y, z, w, h, m) {
  const a = x - w * 0.477,
    b = a + h,
    p = (a + b) / 2;
  surround(a, b, z - h * 0.5, z + h * 0.499, y, y + 0.037, m, h * 0.062);
  for (const side of [-1, 1]) rod(v(p - 0.098 * h, y, z), v(p + 0.289 * h, y, z + side * h * 0.372), 0.039 * h, m, 5);
  mould(p - 0.224 * h, p - 0.162 * h, y, y + 0.038, z - h * 0.329, z + h * 0.351, m);
  letters('K-ONE KTV', (b + x + w * 0.487) / 2, y, z, w - h - 0.129, h * 0.633, m, 1, 0.023);
}
function ktvRoom(l, r, t, parlor) {
  const x = (l + r) / 2;
  mould(l, r, 3.491, 3.786, 0.142, t, noir);
  if (parlor) {
    for (const z of [1.222, 2.446]) mould(l, r, 3.274, 3.457, z, z + 0.069, jade);
    mould(l + 0.023, r - 0.028, 3.121, 3.406, 1.288, 2.419, leaf);
    ktvSign(x, 3.071, 1.874, (r - l) * 0.741, 0.371, jade);
    booth(x, 2.433, 0.148, r - l - 0.113, leaf, noir);
    mould(l + 0.374, r - 0.378, 0.816, 1.934, 0.156, 0.564, noir);
    mould(l + 0.263, r - 0.262, 0.758, 2.069, 0.571, 0.645, black);
    for (let p of [l + 0.463, r - 0.471]) mould(p - 0.019, p + 0.018, 0.717, 1.933, 0.255, 0.676, jade);
    mould(l + 0.244, r - 0.246, 0.736, 0.796, 0.612, 0.652, jade);
    for (let p of [l + 0.849, x, r - 0.813]) overhead(p, 1.838, t, 2.286);
  } else {
    for (let z of [0.882, 1.365, 1.917, 2.511]) mould(l, r, 3.063, 3.441, z, z + 0.046, azure);
    for (let p of [l + 0.154, l + 0.661, r - 0.658, r - 0.152])
      mould(p - 0.018, p + 0.017, 2.966, 3.306, 0.163, t - 0.199, azure);
    mould(l + 0.687, r - 0.696, 2.837, 3.186, 1.205, 2.362, slate);
    mould(l + 0.726, r - 0.737, 2.724, 2.962, 1.299, 2.266, black);
    for (let j = 0; j < 19; j++) {
      const u = x - 0.687 + j * 0.076,
        s = 0.121 + 0.271 * (1 + Math.cos(j * 1.743));
      panel(u, u + 0.053, 2.696, 1.416, 1.416 + s, j < 6 ? azure : j < 13 ? jade : violet);
    }
    B(l + 0.233, 0.987, 0.159, r - 0.226, 1.539, 1.113, iron);
    flutes(l + 0.237, r - 0.23, 0.343, 1.086, 0.958, 19, gunmetal, slate);
    mould(l + 0.136, r - 0.129, 0.848, 1.732, 1.071, 1.157, marble);
    mould(l + 0.166, r - 0.177, 0.912, 1.019, 1.019, 1.066, azure);
    B(x - 0.215, 1.174, 1.149, x + 0.221, 1.291, 1.469, gunmetal);
    panel(x - 0.194, x + 0.196, 1.168, 1.191, 1.451, blue);
    florist(l + 0.434, 1.11, 1.162, 7);
  }
}
function overhead(x, y, t, b) {
  pole(x, y, b, t, 0.012, tin, 5);
  bevel(x, y, b - 0.117, 0.104, 0.163, brass, 8);
  pole(x, y, b - 0.132, b - 0.114, 0.085, daylight, 8);
}
function ktvFront(w) {
  const l = 4.972,
    r = 7.029;
  chamber(0.129, w - 0.148, 0.162, 3.237, 0, 4.169, shale, deep, noir, tin);
  for (const [a, b] of [
    [0.211, l],
    [r, w - 0.219],
  ]) {
    ktvRoom(a, b, 3.212, a < 1);
    mould(a, b, -0.09, 0.204, 0.157, 0.408, graphite);
    panel(a, b, 0.089, 0.409, 3.211, glass);
    surround(a, b, 0.401, 3.225, 0.004, 0.129, iron, 0.069);
    for (let j = 1; j < 3; j++) {
      const p = a + ((b - a) * j) / 3;
      mould(p - 0.022, p + 0.021, 0.031, 0.176, 0.422, 3.191, iron);
    }
    mould(a, b, 0.005, 0.184, 2.674, 2.737, iron);
  }
  for (let p of [0, l - 0.191, r - 0.003, w - 0.197]) {
    B(p, -0.113, 0.151, p + 0.198, 0.313, 3.301, noir);
    B(p + 0.031, -0.128, 0.271, p + 0.168, -0.102, 3.209, mouse);
  }
  chamber(l, r, 0.149, 3.235, 0, 4.336, shale, noir, iron, black);
  springDoor(l + 0.041, r - 0.038, 0.609, 0.159, 2.879, noir, '526', true);
  panel(l, r, 0.273, 2.832, 3.225, blue);
  for (let j = 0; j < 5; j++) {
    const y = 1.221 + j * 0.612;
    B(l + 0.197, y, 2.826, r - 0.203, y + 0.119, 2.932, j % 2 ? jade : azure);
    for (let p of [l + 0.088, r - 0.083])
      mould(p - 0.016, p + 0.014, y, y + 0.093, 0.166, 2.852, j % 2 ? blue : gunmetal);
  }
  utility(0.253, -0.244, 0.881, 0.618);
}
function ktvUpper(w) {
  mould(0.012, w - 0.026, -0.218, 0.107, 3.197, 4.163, noir);
  mould(0.037, w - 0.039, -0.261, 0.022, 3.188, 3.244, zinc);
  ktvSign(6.089, -0.292, 3.658, 5.091, 0.587, milk);
  projecting(1.077, -0.241, 1.187, 3.692, 6.833, deep, (d, b, t) => {
    mould(0.052, d - 0.047, -0.018, 0.012, b + 0.061, t - 0.068, dusky);
    surround(0.065, d - 0.072, b + 0.076, t - 0.089, -0.029, 0.007, milk, 0.015);
    for (let i = 0; i < 7; i++)
      letters('KONEKTV'[i], d * 0.574, -0.057, t - 0.397 - i * 0.319, d * 0.388, 0.247, milk, 1, 0.038);
    for (const s of [-1, 1])
      rod(v(d * 0.293, -0.047, b + 0.36), v(d * 0.706, -0.047, b + 0.352 + s * 0.224), 0.033, jade, 5);
  });
  // A higher, narrow front volume stands over the lobby, not a third
  // storey over the long, low kitchen wing. Height from 140632.
  for (let [b, t, finish] of [
    [4.163, 7.264, 'lounge'],
    [7.264, stairEave, 'sheer'],
  ]) {
    northWindow(0, 3.478, b, t, 3, graphite, black, finish);
    northWindow(3.478, 8.468, b, t, 4, graphite, black, b === 4.163 ? 'sheer' : 'blind');
    northWindow(8.468, w, b, t, 2, graphite, black, finish);
    for (let p of [3.478, 8.468]) mould(p - 0.134, p + 0.142, -0.137, 0.049, b, t, slate);
    mould(0, w, -0.102, 0.043, t - 0.222, t - 0.079, black);
  }

  coping(0, w, stairEave, zinc, black);
}
function ktvShell() {
  section(lobbyParty, lobbyEast, ktvFront);
  section(party, east, ktvUpper);
  soffit(party, east, recess, 3.197, noir, [0.152, 0.535, 0.858]);
  section(lobbyEast, highBack, (w) => {
    panel(0, w, 0, 0.049, 4.175, graphite);
    flutes(0.057, w - 0.212, 0.517, 2.393, -0.093, 19, iron, noir);
    ventilator(w * 0.472, -0.142, 3.063, 1.914, 0.615);
  });
  section(east, lobbyEast, (w) => panel(0, w, 0, 3.197, 4.175, graphite));
  section(east, highBack, (w) => {
    northWindow(0, w, 4.175, 7.264, 3, graphite, slate, 'screen');
    northWindow(0, w, 7.264, stairEave, 3, graphite, slate, 'blind');
    risers(w - 0.187, -0.14, 0.174, stairEave - 0.053, black);
    coping(0, w, stairEave, cast, iron);
  });
  section(highBack, towerLeft, (w) => {
    panel(0, w, 0, wokEave - 0.029, stairEave, lightBrick);
    for (const x of [1.431, 6.723]) ventilator(x, -0.118, 8.678, 1.167, 0.613, gunmetal, 8);
    scupper(w - 0.291, -0.117, stairEave, iron, wokEave);
    coping(0, w, stairEave, cast, iron);
  });
  section(towerLeft, party, (w) => panel(0, w, 0, wokEave - 0.012, stairEave, graphite));
  section(towerLeft, lobbyParty, (w) => panel(0, w, 0, 0.115, wokEave, graphite));
  section(lobbyParty, party, (w) => panel(0, w, 0, 2.923, wokEave, graphite));
  const lift = Z.scale(stairEave);
  quad(party.add(lift), east.add(lift), highBack.add(lift), towerLeft.add(lift), slate);
  plant(-69.523, 4.174, stairEave, 1.382, 1.734, true);
  block(-75.054, 3.985, -64.021, 6.268);
}
function annex(w) {
  // Loading projection and the west service bay at the bank. West end is
  // lower (3.005 m city solid). The small eastern part spans to the pre-
  // existing bank at x -50.5. Deliberately leave the loading court open.
  const fold = 5.085,
    tail = w - 1.321,
    base = 3.004;
  panel(0, fold, 0, 0.076, 3.018, lightBrick);
  mould(0.189, fold - 0.121, -0.098, 0.208, 0.168, 0.524, cast);
  for (const p of [1.046, 3.713]) {
    ventilator(p, -0.095, 1.598, 1.488, 0.862, gunmetal, 8);
    mould(p - 0.825, p + 0.826, -0.221, 0.033, 2.118, 2.247, limestone);
  }
  risers(4.837, -0.142, 0.191, base - 0.011, iron);
  mould(0.017, fold + 0.072, -0.237, 0.164, base - 0.231, base - 0.083, mouse);
  mould(0.014, fold + 0.047, -0.272, 0.114, base - 0.074, base + 0.024, zinc);
  serviceDoor(fold, tail, base, slate);
  mould(tail, w, -0.061, 0.211, 0.097, 3.072, honey);
  // The service door is set back from the two grey rooftop enclosures.
}
function bankUpper(w) {
  const fold = 5.085,
    tail = w - 1.321,
    base = 3.004;
  panel(fold, w, 0, base, 3.571, lightBrick);
  mould(fold, w, -0.297, 0.059, 3.499, 3.651, ruby);
  northWindow(fold, w, 3.643, 6.3, 3, lightBrick, slate, 'blind');
  mould(fold, w, -0.181, 0.096, 6.133, 6.306, cast);
  // Corner cap beside the mitred Scotiabank wing.
  B(tail, 0.011, 6.295, w, 7.397, bankEave, lightBrick);
  mould(tail, w, -0.238, 0.152, bankEave - 0.124, bankEave + 0.018, iron);
}
function bankShell() {
  const end = v(-50.5, 1.94),
    rear = v(-50.5, 9.34),
    left = v(-60.2, 9.34);
  const street = v(-60.21, 3.493),
    town = v(-50.5, 3.493);
  section(street, town, annex);
  section(court, end, bankUpper);
  section(left, street, (w) => {
    panel(0, w, 0, 0.031, 3.023, lightBrick);
    mould(0, w, -0.047, 0.028, 0.14, 0.423, cast);
    mould(0, w, -0.084, 0.079, 2.872, 3.028, zinc);
    utility(w * 0.384, -0.087, 0.904, 0.767);
    risers(w - 0.211, -0.112, 0.256, 2.983, slate);
  });
  // The bank corner is mitred farther back. Complete both reveals so
  // the small step between the bank and the service entrance remains
  // closed from the side and from beneath the eaves.
  section(town, v(-50.5, 5.011), (w) => {
    panel(0, w, 0, 0.091, 7.154, lightBrick);
    mould(0, w, -0.052, 0.013, 0.14, 0.414, cast);
    mould(0, w, -0.057, 0.054, 3.596, 3.717, ruby);
    risers(0.18, -0.144, 0.228, 6.45, zinc);
  });
  section(end, town, (w) => panel(0, w, 0, 2.938, 7.154, lightBrick));
  section(street, court, (w) => panel(0, w, 0, 2.938, 3.026, zinc));
  B(-60.209, 1.94, 2.938, -55.109, 6.804, 3.005, mouse);
  B(-60.207, 6.771, 2.939, -53.076, 9.341, 3.005, mouse);
  B(-55.107, 1.943, 2.936, -50.495, 3.499, 3.015, iron);
  B(-55.193, 1.938, 3.011, -55.101, 6.801, 6.299, lightBrick);
  B(-55.144, 6.723, 3.005, -53.034, 6.823, 6.299, honey);
  B(-53.079, 6.796, 3.005, -52.973, 9.339, 6.299, lightBrick);
  B(-55.107, 1.941, 6.266, -51.817, 6.805, 6.3, slate);
  B(-53.077, 6.799, 6.265, -51.817, 9.336, 6.3, slate);
  for (const x of [-58.829, -54.041]) {
    B(x - 0.345, 2.371, 2.899, x + 0.351, 2.692, 2.953, iron);
    B(x - 0.319, 2.41, 2.887, x + 0.318, 2.64, 2.912, daylight);
  }
  B(-60.199, 1.835, 3.016, -55.109, 1.963, 3.091, zinc);
  B(-55.179, 6.785, 3.005, -53.075, 6.843, 3.084, zinc);
  plant(-58.399, 7.416, 3.021, 1.662, 1.441, false);
  section(rear, left, (w) => {
    panel(0, w, 0, 0.129, 3.026, lightBrick);
    panel(0, 2.58, 0, 3.002, 6.301, honey);
    ductwork(1.921, 2.911, 3.912);
    ventilator(w - 1.67, -0.094, 2.118, 1.578, 0.714);
    utility(4.493, -0.141, 1.132, 0.981);
    mould(0.002, w - 0.006, -0.172, 0.062, 0.118, 0.398, cast);
  });
  // C-shaped rear wing encloses the shallow apron in the orthophoto.
  const a = v(-58.924, 17.31),
    b = v(-51.289, 17.29),
    c = v(-51.27, 22.94),
    d = v(-58.901, 22.94);
  section(a, b, (w) => {
    serviceDoor(0.024, 4.137, 3.635, mouse, true);
    serviceDoor(4.137, 5.672, 3.635, iron);
    panel(0, 0.026, 0, 0.14, 3.636, lightBrick);
    panel(5.672, w, 0, 0.14, 3.636, lightBrick);
    mould(0.017, 5.94, -0.484, 0.069, 3.379, 3.596, zinc);
    for (let p of [0.681, 3.769, 4.983]) overhead(p, -0.25, 3.434, 3.293);
    northWindow(0, 4.117, 3.632, bankEave, 3, lightBrick, slate, 'blind');
    northWindow(4.117, w, 3.632, bankEave, 3, lightBrick, slate, 'screen');
    coping(0, w, bankEave, zinc, iron);
  });
  section(d, a, (w) => {
    panel(0, w, 0, 0, bankEave, lightBrick);
    scupper(1.146, -0.162, bankEave, iron);
    for (let x of [2.136, 3.702]) ventilator(x, -0.084, 2.227, 1.21, 0.811, gunmetal, 7);
    ductwork(4.783, 3.119, 4.4);
    coping(0, w, bankEave, zinc, iron);
  });
  B(-51.301, 9.298, 0.113, -50.494, 22.947, bankEave, honey);
  // The annex roof meets the surveyed 0.9 m strip in the parent district.
  section(c, d, (w) => panel(0, w, 0, 0.061, bankEave, lightBrick));
  for (let x of [11.386, 15.219]) {
    B(-51.384, x - 0.107, 0.128, -51.23, x + 0.107, bankEave, lightBrick);
    B(-51.446, x - 0.192, 0.126, -51.187, x + 0.197, 0.546, cast);
  }
  const lift = Z.scale(bankEave);
  quad(a.add(lift), b.add(lift), c.add(lift), d.add(lift), mouse);
  block(-60.16, 3.632, -50.5, 9.283);
  block(-58.862, 17.696, -51.202, 22.932);
  block(-51.266, 9.282, -50.5, 17.701);
}
// The preceding city generator fixes these three group names. Their limits
// have been resurveyed; the middle entry now identifies the high stair volume.
export function dundasWest(a) {
  if (a === -76) restaurantShell();
  else if (a === -67.5) ktvShell();
  else if (a === -59) bankShell();
  else throw Error('unexpected west Dundas parcel ' + a);
}
export function northServiceLane() {
  const sidewalk = tile('sidewalk', 1.91, 0xf5f5f4);
  // Toronto Edge of Road 50055 and 50139 confirm the open throat
  // at Kensington. The surveyed northbound strip starts at local y=4.01.
  // Stop the old sidewalk at the east kerb, then follow the outside
  // of the first 21 m of its slanted footway without crossing the road.
  const lip = -152.17, tie = 4.01, edge = y => lip + 2.2 - (y-tie)*1.14/150.44;
  B(lip, 1.064, -.009, -125, tie, .127, shale);
  B(edge(tie), tie, -.009, -125, 24.991, .127, shale);
  B(lip, 1.02, .025, lip+.21, tie, .145, tile('curb', 2.35));
  for (let j = 0; j < 20; j++) {
    const a = -158 + 1.65*j, b = a + 1.65;
    if (b <= lip) continue;
    if (b > lip+.21) B(Math.max(lip+.21,a), 1.02, .025, b, 1.254, .145, tile('curb', 2.35));
    for (let i = 0; i < 3; i++) {
      const bottom = 1.265 + 1.67*i, top = 2.921 + 1.67*i;
      for (const [lo, hi, x] of [[bottom, Math.min(tie,top), lip+.21], [Math.max(tie,bottom), top, edge(tie)]]) {
        if (hi > lo && b-.012 > x) B(Math.max(a,x),lo,.126,b-.012,hi,.145,sidewalk);
      }
    }
  }
  const grit = tile('grit', 3.2);
  const at = (y,h) => v(edge(y),y,h);
  quad(at(6.261,.14), v(-125,6.261,.14), v(-125,25.02,.14), at(25.02,.14), grit);
  quad(at(25.02,.14), v(-125,25.02,.14), v(-125,25.02,.02), at(25.02,.02), grit);
  quad(at(6.261,.126), v(-125,6.261,.126), v(-125,6.261,.14), at(6.261,.14), grit);
  quad(v(-125,6.261,.126), v(-125,25.02,.126), v(-125,25.02,.14), v(-125,6.261,.14), grit);
  // The stepped parking apron does not cross the accessible throat.
  // Existing sidewalk slab reaches y=6.261. Existing grit ends at y=25.02.
  const tar = paint(0x665f59, 0.0213),
    seam = paint(0x453f3b, 0.0213);
  // Each pour owns its full section once. Meet the falling rear
  // apron exactly at the 145 mm edge.
  roofPanel(-63.941, -60.03, 6.273, 9.332, 0.147, tar);
  quad(v(-63.941,9.332,.147),v(-51.257,9.332,.147),
    v(-51.257,17.351,.145),v(-63.941,17.351,.145),tar);
  roofPanel(-63.941, -58.858, 17.351, 23.94, 0.145, tar);
  roofPanel(-63.941, -51.277, 23.94, 25.038, 0.145, tar);
  for (const p of [-63.491, -60.453]) roofPanel(p - 0.046, p + 0.048, 6.278, 9.32, 0.151, seam);
  for (const p of [-63.273, -59.341]) roofPanel(p - 0.048, p + 0.044, 17.38, 23.893, 0.148, seam);
  for (const p of [9.919, 12.157, 14.392, 16.701]) roofPanel(-56.113, -51.769, p - 0.037, p + 0.033, 0.153, cream);
  for (const p of [10.968, 13.244, 15.53]) {
    B(-52.309, p - 0.687, 0.143, -52.08, p + 0.684, 0.269, cast);
    for (const a of [p - 0.52, p + 0.413]) pole(-52.222, a, 0.268, 0.283, 0.037, iron, 5);
  }
  for (const y of [8.137, 21.965]) {
    B(-62.629, y - 0.189, 0.143, -61.884, y + 0.187, 0.153, iron);
    for (let x = -62.593; x < -61.899; x += 0.061) roofPanel(x, x + 0.027, y - 0.162, y + 0.161, 0.155, slate);
  }
  // Sloped transition below the brick aprons into the pre-existing rear lane.
  quad(v(-64.013, 25.038, 0.145), v(-51.176, 25.038, 0.145), v(-51.176, 25.827, 0.021), v(-64.013, 25.827, 0.021), tar);
  for (let p of [-63.293, -58.922]) roofPanel(p - 0.036, p + 0.043, 25.848, 35.561, 0.022, seam);
}
// Kensington end: 558 and its neighbours have one continuous civic roof.
// The city and OSM establish the wall and shop order, not exact unit widths.
export function kensingtonEnd(site, side, w, h) {
  if (+site.id !== 140122 || side.midpoint.y > 5 || w < 21.2) return false;
  const door = (l, r, dl, num, frm) => {
    chamber(l + 0.118, r - 0.116, 0.153, 2.982, 0, 2.697, cast, honey, cream, milk);
    for (const [a, b] of [
      [l + 0.116, dl],
      [dl + 1.159, r - 0.116],
    ]) {
      mould(a, b, -0.082, 0.089, 0.146, 0.578, frm);
      panel(a, b, 0.109, 0.578, 2.979, glass);
      surround(a, b, 0.526, 2.989, 0.039, 0.138, frm, 0.047);
      if (b - a > 2.123) mould((a + b) / 2 - 0.038, (a + b) / 2 + 0.042, 0.027, 0.158, 0.557, 2.968, frm);
    }
    for (let p of [l, r - 0.113]) mould(p, p + 0.115, -0.119, 0.217, 0.147, 2.997, honey);
    springDoor(dl, dl + 1.159, 0.144, 0.152, 2.971, frm, num);
  };
  door(0, 4.909, 3.393, '', slate);
  mould(0.012, 4.911, -0.191, 0.098, 2.94, 3.687, cream);
  letters('PEOPLE HAIR SALON', 2.395, -0.247, 3.33, 4.176, 0.27, black, 1, 0.056);
  roundel(1.634, 1.796, 1.594, 0.706, bronze, 17);
  roundel(1.634, 1.784, 1.594, 0.634, tin, 17);
  stool(1.621, 0.872, 0.155, gunmetal);
  mould(0.619, 2.913, 1.315, 1.878, 0.891, 0.971, oak);
  bottles(1.889, 2.819, 1.488, 0.978, 6, [honey, graphite, jade]);
  door(4.909, 11.748, 5.28, '', deep);
  mould(4.914, 11.754, -0.151, 0.044, 2.928, 3.693, deep);
  letters('BETTER FUTBOL SHOP', 8.317, -0.214, 3.317, 5.489, 0.295, milk, 1, 0.066);
  mould(6.747, 11.384, 1.683, 1.847, 0.198, 2.796, noir);
  for (const [x, m] of [
    [7.423, cream],
    [8.714, azure],
    [10.326, wine],
  ]) {
    mould(x - 0.272, x + 0.264, 1.281, 1.364, 1.2, 2.027, m);
    for (let d of [-1, 1]) rod(v(x + d * 0.192, 1.316, 1.938), v(x + d * 0.431, 1.296, 1.691), 0.112, m, 6);
    mould(x - 0.116, x + 0.113, 1.274, 1.349, 1.981, 2.092, iron);
  }
  mould(6.756, 11.333, 0.517, 1.213, 0.319, 0.723, leaf);
  for (let p of [7.193, 8.242, 10.474]) {
    roundel(p, 0.727, 0.956, 0.217, milk, 12);
    roundel(p, 0.72, 0.954, 0.061, black, 5);
    for (let j = 0; j < 5; j++)
      roundel(p + 0.141 * Math.cos(j * 1.2566), 0.721, 0.959 + 0.141 * Math.sin(j * 1.2566), 0.045, black, 5);
  }
  door(11.748, w, 16.326, '558', mahogany);
  mould(11.759, w, -0.238, 0.104, 2.957, 3.717, wine);
  letters('HU CHUN TANG', 16.851, -0.318, 3.447, 5.298, 0.32, cream, 4, 0.079);
  letters('CHINESE HERBS', 16.85, -0.272, 3.123, 2.881, 0.145, honey);
  for (let j = 0; j < 4; j++) {
    const z = 0.394 + 0.412 * j;
    for (let p = 12.192; p < 15.861; p += 0.529) {
      mould(p - 0.247, p + 0.246, 0.874, 1.478, z, z + 0.378, mahogany);
      panel(p - 0.111, p + 0.104, 0.857, z + 0.185, z + 0.287, cream);
      roundel(p, 0.818, z + 0.127, 0.051, brass, 7);
    }
  }
  mould(17.731, w - 0.243, 0.813, 1.582, 0.17, 0.994, redOak);
  for (let p = 18.197; p < w - 0.388; p += 0.829) {
    bevel(p, 1.064, 1.013, 0.202, 0.463, honey, 11);
    pole(p, 1.062, 1.441, 1.498, 0.156, mahogany, 9);
    roundel(p, 0.872, 1.236, 0.087, ruby, 12);
  }
  scupper(w - 0.133, -0.146, h, iron);
  upperDundas(140122, w, h, 3.706, honey, () => {
    for (const [a, b, z0, n] of [
      [0, 4.909, 3.684, 2],
      [4.909, 11.748, 3.692, 3],
      [11.748, w, 3.712, 4],
    ]) {
      for (let j = 0; j < n; j++) {
        const l = a + ((b - a) * j) / n,
          r = a + ((b - a) * (j + 1)) / n;
        northWindow(l, r, z0, 6.396, 2, honey, iron, j === 0 ? 'sheer' : 'blind');
        northWindow(l, r, 6.396, h, 2, honey, iron, j === 1 ? 'blind' : 'sheer');
      }
      for (const z of [6.344, h - 0.259]) mould(a, b, -0.173, 0.029, z, z + 0.162, cream);
    }
    coping(0, w, h, honey, cast);
  });
  return true;
}
