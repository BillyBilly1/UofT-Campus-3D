// Municipal envelopes span several shop numbers. The Drom, Raku,
// Bling and Affordable Textiles openings follow photographs. Other
// door axes and subdivisions are inferred from frontage and addresses.
// The storefronts all start at the actual collision ring, including the
// offset 452/454 pair. Interior arrangements are a reconstruction.
import {
  B,
  v,
  section,
  panel,
  pole,
  rod,
  letters,
  roundel,
  glass,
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
  black,
  brass,
  chalk,
  redOak,
  limestone,
  mould,
  chamber,
  surround,
  sill,
  rail,
  curved,
  flutes,
  scupper,
  springDoor,
} from './joinery.js';
import { inset, door } from './darcy-court.js';
const saffron = paint(0xfbc837),
  ruby = paint(0xbe2337),
  bottle = paint(0x20403d),
  fig = paint(0x753587),
  pink = paint(0xe8898c),
  berry = paint(0x8a3553),
  aqua = paint(0x458b8a),
  cobalt = paint(0x344a7b),
  tan = paint(0xb58661, 0.0215),
  brown = paint(0x61443b, 0.0215),
  russet = paint(0xa64535, 0.0215),
  tile = paint(0xd6ccb4, 0.0214),
  ivory = paint(0xf4efe4),
  shadow = paint(0x564941),
  forest = paint(0x2e554d),
  wine = paint(0x842833);
const bolts = [pink, cobalt, cream, ruby, aqua, fig, brass, bottle, oak, berry, ivory];
function cornice(l, r, z, finish) {
  mould(l, r, -0.141, 0.044, z - 0.18, z - 0.071, finish);
  mould(l - 0.022, r + 0.022, -0.224, 0.023, z - 0.063, z + 0.033, cast);
  for (let i = l + 0.155; i < r - 0.115; i += 0.424)
    mould(i - 0.064, i + 0.064, -0.103, 0.016, z - 0.284, z - 0.166, finish);
}
function upper(l, r, b, t, wall, sash, finishes, arch = false) {
  const dx = (r - l) / finishes.length;
  for (const [i, f] of finishes.entries()) {
    const a = l + dx * i,
      d = a + dx,
      low = b + 0.54,
      high = Math.min(low + 2.727, t - (arch ? 0.989 : 0.704));
    inset(a, d, b, t, low, high, wall, sash, f, dx > 2.38 ? 2 : 1);
    if (arch)
      curved(
        a + 0.137 * dx - 0.083,
        d - 0.137 * dx + 0.083,
        high + 0.018,
        0.396,
        -0.163,
        0.015,
        0.124,
        sash,
        limestone,
      );
  }
  cornice(l, r, t, sash);
}
function room(l, r, h, wall, floor = redOak, back = shadow) {
  chamber(l + 0.001, r - 0.001, 0.144, h, 0, 4.469, floor, back, wall);
  panel(l, l + 0.132, -0.014, 0.048, h, wall);
  panel(r - 0.132, r, -0.014, 0.048, h, wall);
  mould(l, l + 0.134, -0.07, 0.2, 0.106, h, wall);
  mould(r - 0.134, r, -0.07, 0.2, 0.106, h, wall);
  B(l + 0.224, 1.71, h - 0.142, r - 0.225, 1.874, h - 0.063, daylight);
}
function light(l, r, h, base, trim, panes, head = 2.416, y = 0.139) {
  if (r <= l) return;
  mould(l, r, -0.022, 0.221, 0.053, base, trim);
  panel(l, r, y, base, h, glass);
  surround(l + 0.034, r - 0.034, base + 0.027, h - 0.038, y - 0.069, y + 0.04, trim, 0.042);
  for (let i = 1; i < panes; i++) {
    const x = l + ((r - l) * i) / panes;
    mould(x - 0.026, x + 0.026, y - 0.07, y + 0.066, base, h, trim);
  }
  if (head > 0) mould(l, r, y - 0.075, y + 0.058, head - 0.028, head + 0.034, trim);
  if (base > 0.32) sill(l + 0.055, r - 0.055, base, tin);
}
function shop(l, r, t, base, x, n, wall, trim, panes, head = 2.416, depth = 0.16) {
  room(l, r, t, wall);
  light(l + 0.132, x - 0.556, t, base, trim, panes[0], head);
  light(x + 0.556, r - 0.132, t, base, trim, panes[1], head);
  if (depth > 0.18) {
    for (const q of [x - 0.556, x + 0.556]) B(q - 0.043, 0.075, 0.14, q + 0.043, depth + 0.051, t, trim);
  }
  springDoor(x - 0.556, x + 0.556, depth, 0.151, t, trim, n);
}
function fascia(l, r, b, t, name, ground, ink, size, style = 1) {
  const mid = (l + r) / 2;
  mould(l, r, -0.183, 0.146, b, t, ground);
  mould(l - 0.026, r + 0.026, -0.236, 0.018, t - 0.013, t + 0.068, zinc);
  if (name) letters(name, mid, -0.209, (b + t) / 2, r - l - 0.391, size, ink, style, 0.009);
}
function stack(l, r, y, z, rows, cols, order) {
  const d = (r - l) / cols;
  B(l, y, z - 0.071, r, y + 0.681, z, oak);
  for (let j = 0; j < cols; j++) {
    const x = l + d * j;
    for (let i = 0; i < rows; i++) {
      const a = z + 0.129 * i,
        o = order[(i + j * 2) % order.length];
      B(x + 0.012, y + (i % 3) * 0.022, a, x + d - 0.024, y + 0.52, a + 0.124, bolts[o]);
      if (i % 3 === 1) panel(x + d * 0.31, x + d * 0.414, y + 0.017, a + 0.036, a + 0.098, ivory);
    }
  }
}
function reels(x, y, m, cloth) {
  pole(x, y, 0.147, 0.723, 0.293, m, 10);
  for (const z of [0.188, 0.653]) pole(x, y, z, z + 0.033, 0.306, tin, 10);
  for (const [i, u] of cloth.entries()) {
    const a = x + (i - 1.5) * 0.119,
      b = x + (i - 1.5) * 0.201,
      z = [1.49, 1.784, 1.376, 1.673][i],
      q = y + (i % 2) * 0.203 - 0.1;
    rod(v(a, q, 0.69), v(b, q + 0.08, z), 0.099, u, 7);
    pole(b, q + 0.08, z, z + 0.044, 0.056, cream, 6);
  }
}
function print(x, y, z, w, h, c) {
  B(x - w * 0.5, y, z, x + w * 0.5, y + 0.043, z + h, redOak);
  panel(x - w * 0.45, x + w * 0.45, y - 0.004, z + 0.06, z + h - 0.06, cream);
  panel(x - w * 0.362, x + w * 0.362, y - 0.007, z + 0.16 * h, z + 0.83 * h, c);
  roundel(x - 0.072 * w, y - 0.012, z + 0.626 * h, w * 0.114, saffron, 8);
  panel(x - w * 0.362, x + w * 0.362, y - 0.016, z + 0.16 * h, z + 0.355 * h, bottle);
}
function beads(a, d, y, drops) {
  B(a, y, 0.259, d, y + 0.139, 2.226, brown);
  for (const z of [0.698, 1.429]) {
    B(a - 0.052, y - 0.119, z, d + 0.051, y + 0.094, z + 0.058, brass);
    for (let i = 0; i < drops; i++) {
      const x = a + ((i + 0.5) * (d - a)) / drops,
        c = bolts[i % bolts.length];
      for (const j of [-0.022, 0.022]) pole(x + j, y - 0.094, z + 0.076, z + 0.687, 0.014, c, 4);
      roundel(x, y - 0.118, z + 0.108, 0.042, c, 6);
    }
  }
}
function indian() {
  shop(0, 6, 2.996, 0.492, 4.982, 507, tan, bronze, [3, 1]);
  fascia(0, 6, 2.996, 3.934, 'THE GRAND', bottle, brass, 0.431, 0);
  for (const x of [0.591, 1.35, 2.109, 2.868, 3.627, 4.386, 5.145]) {
    rod(v(x, 4.41, 0.453), v(x + 0.212, 4.41, 2.913), 0.016, brass, 4);
    for (const z of [0.936, 1.67, 2.18]) roundel(x + 0.033, 4.38, z, 0.127, tan, 7, 0.064);
  }
  for (const x of [1.181, 3.195])
    for (const y of [1.256, 2.998]) {
      pole(x, y, 0.144, 0.903, 0.067, black, 6);
      B(x - 0.397, y - 0.556, 0.894, x + 0.398, y + 0.556, 0.957, tile);
      for (const d of [-0.352, 0.352]) {
        pole(x, y + d, 0.959, 0.986, 0.154, ivory, 9);
        const a = y + d * 2;
        B(x - 0.218, a - 0.196, 0.552, x + 0.218, a + 0.193, 0.6, redOak);
        for (const u of [x - 0.177, x + 0.177]) pole(u, a + d * 0.433, 0.147, 1.079, 0.021, redOak, 5);
        B(x - 0.201, a + d * 0.433 - 0.032, 1.009, x + 0.201, a + d * 0.433 + 0.031, 1.107, oak);
      }
    }
}
function seamstress() {
  shop(6, 10.214, 2.794, 0.268, 9.363, 509, limestone, tin, [2, 1]);
  fascia(6, 10.214, 2.794, 3.934, 'WORLDSEW', saffron, black, 0.378);
  B(6.231, 0.447, 0.161, 8.684, 1.208, 0.867, cast);
  for (const x of [6.564, 7.393, 8.176]) {
    B(x - 0.296, 0.524, 0.87, x + 0.305, 0.921, 0.936, cream);
    B(x + 0.098, 0.539, 0.935, x + 0.296, 0.914, 1.28, ivory);
    B(x - 0.267, 0.548, 1.135, x + 0.246, 0.91, 1.306, ivory);
    pole(x - 0.206, 0.65, 0.952, 1.173, 0.016, iron, 5);
    roundel(x + 0.184, 0.527, 1.189, 0.052, pink, 8);
  }
  reels(6.513, 1.741, iron, [aqua, saffron, fig, cobalt]);
  shop(10.214, 14.407, 2.887, 0.672, 11.058, 511, cream, forest, [1, 2], 0);
  fascia(10.214, 14.407, 2.887, 3.934, 'THE BLOOM ROOM', cream, forest, 0.272, 0);
  B(11.744, 0.693, 0.161, 14.202, 1.305, 1.031, oak);
  flutes(11.78, 14.18, 0.217, 0.987, 0.661, 19, tan, redOak);
  for (const x of [12.019, 12.43, 13.043, 13.799]) {
    pole(x, 0.877, 1.037, 1.237, 0.105, chalk, 7);
    for (const j of [-1, 0, 1]) {
      rod(v(x, 0.899, 1.237), v(x + j * 0.11, 0.875, 1.535), 0.013, forest, 4);
      roundel(x + j * 0.11, 0.863, 1.568 - 0.031 * j, 0.082, j ? pink : cream, 7);
    }
  }
}
function studio() {
  shop(14.407, 20.08, 3.064, 0.59, 15.423, 513, cast, slate, [1, 3], 0);
  fascia(14.407, 20.08, 3.064, 3.811, '', slate, ivory, 0.24);
  print(16.782, 0.801, 0.709, 1.022, 1.318, aqua);
  print(18.041, 1.543, 0.926, 1.23, 1.653, wine);
  print(19.361, 0.86, 0.662, 0.772, 1.109, cobalt);
  shop(20.08, 25.221, 2.949, 0.318, 24.239, 515, ivory, black, [2, 1], 2.456);
  fascia(20.08, 25.221, 2.949, 3.811, 'ORIGINAL', black, ivory, 0.447, 0);
  rod(v(20.544, 1.12, 2.144), v(23.354, 1.12, 2.144), 0.021, brass);
  for (const [x, c, h] of [
    [20.976, berry, 0.486],
    [21.88, ivory, 0.694],
    [22.864, forest, 0.432],
  ]) {
    for (const d of [-0.265, 0.265]) rod(v(x, 1.12, 2.156), v(x + d, 1.12, 1.936), 0.016, oak, 4);
    B(x - 0.208, 1.035, 1.358, x + 0.208, 1.224, 1.949, c);
    rod(v(x, 1.12, h), v(x, 1.12, 1.394), 0.364, c, 8, 0.184);
  }
}
function oldUnits() {
  shop(25.221, 30, 2.824, 0.753, 26.243, 519, brown, oak, [1, 2]);
  fascia(25.221, 30, 2.824, 3.811, '', brown, redOak, 0.24);
  panel(27.387, 28.694, 0.225, 1.237, 1.933, cream);
  letters('FOR LEASE', 28.042, 0.194, 1.59, 1.108, 0.217, wine);
  for (const z of [0.5, 1.086, 1.723, 2.3]) B(25.469, 3.74, z, 29.682, 4.433, z + 0.057, oak);
  door(30, 32.984, 3.811, brown, bottle, 521, 0.208, true);
  shop(32.984, 38.228, 2.792, 0.412, 37.198, 523, tile, brass, [3, 1], 2.362);
  fascia(32.984, 38.228, 2.792, 3.811, 'ARTON BEADS', wine, cream, 0.357);
  beads(33.384, 36.433, 1.656, 23);
  B(33.297, 0.558, 0.393, 36.517, 0.984, 0.872, oak);
  for (let j = 0; j < 11; j++) pole(33.533 + j * 0.265, 0.72, 0.873, 1.044, 0.091, bolts[j], 6);
  shop(38.228, 42.822, 3.046, 0.371, 40.236, 525, ruby, black, [1, 1], 0);
  fascia(38.228, 42.822, 3.046, 3.811, '525', redOak, brass, 0.268);
  flutes(38.412, 39.634, 0.418, 2.925, 0.471, 15, cream, cast);
  flutes(40.901, 42.637, 0.418, 2.925, 0.473, 19, cream, cast);
  shop(42.822, 46.61, 2.893, 0.658, 43.664, 527, slate, cream, [1, 2]);
  fascia(42.822, 46.61, 2.893, 3.811, '', forest, brass, 0.253);
  beads(44.498, 45.249, 1.219, 6);
  beads(45.334, 46.37, 1.531, 9);
}
function affordable(w) {
  shop(46.61, 52.129, 2.881, 0.287, 49.476, 529, black, black, [2, 2], 2.312, 0.321);
  fascia(46.61, 52.129, 2.881, 3.968, 'AFFORDABLE TEXTILES', ruby, saffron, 0.396);
  stack(46.86, 48.786, 0.382, 0.333, 14, 3, [1, 2, 10, 3, 4, 7, 2, 6, 10]);
  stack(50.147, 51.924, 0.365, 0.333, 15, 3, [9, 8, 4, 5, 2, 6, 1, 5]);
  shop(52.129, w, 2.803, 0.277, 53.047, 531, ivory, cream, [1, 3], 2.333);
  fascia(52.129, w, 2.803, 3.968, 'AFFORDABLE TEXTILES', saffron, ruby, 0.368);
  stack(53.777, w - 0.242, 1.323, 0.287, 14, 6, [2, 10, 7, 3, 8, 6, 5, 4, 9, 10]);
  reels(54.09, 0.654, cream, [berry, cobalt, brass, pink]);
  reels(56.886, 0.64, tin, [ivory, forest, ruby, aqua]);
}
function textileSouth(w, h) {
  indian();
  seamstress();
  studio();
  oldUnits();
  affordable(w);
  for (const [a, b, z, m, s, c] of [
    [0, 6, 3.934, tan, black, 3],
    [6, 14.407, 3.934, brown, cream, 4],
    [14.407, 20.08, 3.811, slate, cream, 2],
    [20.08, 25.221, 3.811, russet, black, 2],
    [25.221, 32.984, 3.811, tan, cream, 4],
    [32.984, 38.228, 3.811, brown, cream, 3],
    [38.228, 42.822, 3.811, russet, slate, 2],
    [42.822, 46.61, 3.811, cream, black, 2],
  ]) {
    const f =
      c === 4 ? ['blind', 'curtain', 'desk', 'shade'] : c === 3 ? ['curtain', 'books', 'shade'] : ['shade', 'desk'];
    upper(a, b, z, 6.672, m, s, f);
    upper(a, b, 6.672, h, m, s, f.slice().reverse());
    scupper(a + 0.143, -0.161, h, tin, z + 0.084);
  }
  // Four arched sashes survive above the western half of the fabric
  // store. The darker eastern parapet has two flat heads.
  mould(46.61, 52.129, -0.147, 0.016, 7.776, 7.943, black);
  mould(52.129, w, -0.18, 0.021, 8.048, 8.186, cream);
  for (const x of [46.729, 52.117, w - 0.123]) {
    mould(x - 0.11, x + 0.11, -0.093, 0.031, 4.016, h - 0.22, x < 50 ? brown : russet);
    mould(x - 0.121, x + 0.121, -0.143, 0.027, 8.106, 8.273, cream);
  }
  upper(46.61, 52.129, 3.968, h, brown, cream, ['curtain', 'blind']);
  upper(52.129, w, 3.968, h, russet, ivory, ['desk', 'shade', 'curtain', 'blind'], true);
}
function dromColumn(x) {
  mould(x - 0.209, x + 0.209, -0.092, 0.176, 0.078, 3.129, bottle);
  for (let i = 0.433; i < 2.91; i += 0.103) panel(x - 0.212, x + 0.212, -0.096, i, i + 0.008, forest);
  for (const z of [0.373, 2.964]) {
    mould(x - 0.237, x + 0.237, -0.143, 0.116, z, z + 0.124, ivory);
    mould(x - 0.254, x + 0.254, -0.174, 0.097, z + 0.111, z + 0.169, cream);
  }
}
// Facing Augusta. The last 1.23 m below the cornice turns across the
// corner, with the same glazed approach as the Queen side.
function augusta(w, h) {
  const a = w - 5.174,
    b = w - 1.229;
  panel(0, a, 0, 0, 3.125, brown);
  mould(0, a, -0.054, 0.065, 0.092, 1.79, bottle);
  for (const x of [1.547, 4.405, 7.263, 10.121]) {
    curved(x - 1.005, x + 1.004, 1.832, 0.698, -0.134, 0.027, 0.104, cream, tan);
    panel(x - 0.889, x + 0.891, -0.073, 0.386, 1.855, forest);
    mould(x - 0.962, x + 0.962, -0.124, 0.017, 0.379, 0.479, iron);
  }
  mould(a - 3.977, a - 0.692, -0.107, 0.042, 0.928, 2.313, cream);
  letters('DROM', a - 2.336, -0.133, 1.818, 2.369, 0.441, wine, 0);
  letters('TABERNA', a - 2.336, -0.133, 1.273, 2.141, 0.243, black, 0);
  chamber(a, b, 0.142, 3.156, 0, 1.486, oak, brown, redOak);
  light(a, b, 3.139, 0.423, bottle, 2, 2.43);
  dromColumn(a + 0.1);
  dromColumn(b - 0.193);
  fascia(0, w, 3.125, 3.574, '', ivory, black, 0.228);
  panel(0, a, 0, 3.574, h, brown);
  cornice(0, a, h, limestone);
  inset(a, w, 3.574, h, 4.274, 6.242, brown, cream, 'shade', 2);
  cornice(a, w, h, cream);
  B(3.496, -0.937, 3.911, 9.919, 0.11, 4.019, iron);
  rail(3.577, 9.872, -0.884, 4.019, 0.98, iron);
  for (const x of [3.642, 5.158, 7.992, 9.863]) rod(v(x, -0.876, 3.956), v(x, -0.024, 3.249), 0.048, iron, 5);
  scupper(a - 0.244, -0.112, h, tin);
}
function drom(w, h) {
  const r = 9.414;
  // Corner jambs flank the diagonal reveal. The upper room spans both.
  chamber(1.203, r, 0.147, 3.164, 0, 3.865, oak, brown, brown);
  B(0.009, 0.006, 3.112, 1.258, 1.267, 3.167, forest);
  section(v(0.019, 1.231), v(1.234, 0.013), (d) => {
    chamber(0, d, 0.14, 3.146, 0, 0.849, cast, forest, forest);
    springDoor(0.212, d - 0.212, 0.155, 0.156, 2.522, forest, 458);
    mould(0.012, 0.214, -0.041, 0.301, 0.16, 2.568, bottle);
    mould(d - 0.212, d, -0.041, 0.301, 0.143, 2.568, bottle);
    fascia(0.064, d - 0.063, 2.527, 3.142, 'DROM', wine, cream, 0.245);
    panel(0.396, d - 0.391, 0.129, 1.107, 2.138, shadow);
    for (let y = 1.274; y < 2.092; y += 0.083) panel(0.521, d - 0.543, 0.123, y, y + 0.013, cream);
  });
  for (const [a, d, b, n] of [
    [1.22, 3.915, 0.399, 1],
    [3.915, 6.612, 0.572, 2],
    [6.612, r, 0.474, 2],
  ]) {
    light(a, d, 3.155, b, bottle, n, 2.427);
    for (const x of [a + 0.726, d - 0.789]) {
      pole(x, 1.308, 0.147, 1.023, 0.054, iron, 6);
      pole(x, 1.308, 0.977, 1.03, 0.357, redOak, 10);
      pole(x, 1.308, 2.282, 3.154, 0.011, brass, 5);
      pole(x, 1.308, 2.124, 2.315, 0.134, daylight, 8);
    }
  }
  for (const x of [1.361, 3.915, 6.612, 9.171]) dromColumn(x);
  fascia(0, r, 3.125, 3.574, '', ivory, black, 0.22);
  upper(0, r, 3.574, h, brown, slate, ['curtain', 'desk', 'blind', 'shade']);
  // Raku has a solid white elevation, a square grille and a noren
  // rather than a retail display. The upper windows have a low transom.
  panel(r, 12.166, 0, 0.046, 3.366, ivory);
  panel(13.654, w, 0, 0.046, 3.366, ivory);
  chamber(12.166, 13.654, 0.14, 2.865, 0, 3.781, slate, redOak, cream);
  panel(12.166, 13.654, 0, 2.865, 3.371, ivory);
  springDoor(12.166, 13.654, 0.199, 0.148, 2.858, brown, 456);
  for (const x of [12.178, 12.916]) {
    panel(x, x + 0.723, 0.046, 2.012, 2.742, redOak);
    roundel(x + 0.349, 0.031, 2.382, 0.262, cream, 12);
  }
  letters('RAKU', 12.911, -0.051, 3, 1.173, 0.21, black, 0, 0.033);
  mould(11.488, 11.724, -0.086, 0.018, 1.071, 1.774, iron);
  panel(11.513, 11.697, -0.089, 1.122, 1.723, cream);
  mould(14.233, 14.806, -0.053, 0.016, 1.365, 1.923, black);
  for (const p of [14.416, 14.618]) mould(p - 0.012, p + 0.012, -0.076, -0.041, 1.372, 1.918, cream);
  mould(14.233, 14.806, -0.074, -0.049, 1.631, 1.659, cream);
  cornice(r, w, 3.367, cream);
  upper(r, w, 3.366, h, ivory, black, ['shade', 'curtain']);
  scupper(9.782, -0.143, h, tin);
}
function wallArt(w, h) {
  shop(0, w, 2.962, 0.458, 1.062, 450, cream, black, [1, 3], 0);
  fascia(0, w, 2.962, 3.752, 'OFF THE WALL', black, ivory, 0.355, 0);
  print(2.469, 0.452, 0.621, 1.133, 1.372, berry);
  print(3.862, 1.207, 0.614, 1.402, 2.027, cobalt);
  print(5.601, 0.516, 0.777, 1.395, 1.088, forest);
  print(5.438, 1.334, 1.689, 1.119, 0.983, ruby);
  upper(0, w, 3.752, h, tan, black, ['desk', 'books', 'shade']);
}
function barber(w, h) {
  shop(0, 4.716, 2.859, 0.498, 3.773, 454, black, black, [2, 1]);
  fascia(0, 4.716, 2.859, 3.627, 'JD BARBERS', black, cream, 0.401);
  for (const x of [0.882, 2.317]) {
    B(x - 0.492, 2.431, 0.73, x + 0.491, 2.844, 0.819, oak);
    panel(x - 0.376, x + 0.376, 2.627, 1.012, 2.319, tin);
    surround(x - 0.382, x + 0.382, 0.999, 2.34, 2.583, 2.749, bronze);
    pole(x, 1.276, 0.148, 0.589, 0.127, zinc);
    B(x - 0.299, 0.947, 0.554, x + 0.299, 1.568, 0.761, black);
    B(x - 0.282, 0.921, 0.761, x + 0.28, 1.098, 1.31, redOak);
    for (const d of [-0.332, 0.332]) B(x + d - 0.041, 1.012, 0.752, x + d + 0.041, 1.499, 0.956, tin);
  }
  for (let i = 0; i < 10; i++)
    pole(0.16, -0.158, 1.282 + i * 0.1, 1.382 + i * 0.1, 0.091, [cobalt, cream, ruby, ivory][i % 4], 8);
  shop(4.716, w, 2.761, 0.263, 5.524, 452, slate, tin, [1, 2]);
  fascia(4.716, w, 2.761, 3.627, 'FABRIC BY DESIGNERS', slate, cream, 0.249, 0);
  for (const [i, c] of [bottle, pink, berry, fig, cream, aqua].entries()) {
    const x = 6.548 + i * 0.42;
    rod(v(x, 1.014, 0.286), v(x, 1.166, 2.109), 0.144, c, 8);
    pole(x, 1.166, 2.077, 2.193, 0.098, cream, 6);
  }
  upper(0, 4.716, 3.627, h, brown, cream, ['shade', 'curtain']);
  upper(4.716, w, 3.627, h, tan, slate, ['fern', 'blind']);
}
function bling(w, h) {
  shop(0, 6.214, 2.872, 0.616, 1.113, 448, brown, ivory, [1, 3], 0);
  fascia(0, 6.214, 2.872, 3.896, 'BLING BLING', fig, saffron, 0.538);
  letters('PEARLS   CRYSTAL   GEM STONES', 3.076, -0.203, 3.057, 4.985, 0.103, cream, 0);
  B(1.882, 0.654, 0.564, 5.853, 1.127, 1.147, tile);
  for (const x of [2.319, 3.523, 4.781, 5.419]) {
    pole(x, 0.812, 1.151, 1.337, 0.091, brass, 5);
    rod(v(x, 0.819, 1.263), v(x, 0.91, 1.674), 0.212, ivory, 7, 0.084);
    for (const i of [-1, 1]) rod(v(x, 0.654, 1.341), v(x + 0.118 * i, 0.812, 1.622), 0.014, brass, 5);
  }
  beads(2.199, 5.44, 2.117, 17);
  upper(0, 6.214, 3.896, h, tan, wine, ['desk', 'shade', 'blind']);
  // Former Beadery. Keep the orange brackets without the obsolete lettering.
  shop(6.214, 12.591, 2.848, 0.544, 10.73, 446, russet, redOak, [3, 1], 0, 0.288);
  fascia(6.214, 12.591, 2.848, 3.896, '', brown, cream, 0.288);
  for (const x of [6.52, 7.755, 9.113, 10.081, 11.431, 12.392]) {
    mould(x - 0.048, x + 0.048, -0.142, 0.149, 0.414, 2.898, oak);
    for (const d of [-0.334, 0.334])
      if (x + d > 6.214 && x + d < 12.59) rod(v(x, -0.12, 2.435), v(x + d, -0.12, 2.846), 0.049, tan, 5);
  }
  for (let i = 0; i < 4; i++) print(6.931 + i * 0.892, 1.413, 0.852, 0.688, 1.023, [cream, wine, slate, forest][i]);
  upper(6.214, 12.591, 3.896, h, brown, cream, ['curtain', 'desk', 'shade'], true);
  shop(12.591, 17.923, 2.797, 0.331, 13.622, 444, cast, slate, [1, 2]);
  fascia(12.591, 17.923, 2.797, 3.566, 'QUEEN TEXTILES', cobalt, ivory, 0.343);
  stack(14.374, 17.719, 1.147, 0.364, 12, 4, [7, 2, 5, 4, 8, 3, 6]);
  reels(15.002, 0.575, saffron, [ivory, berry, ruby, aqua]);
  upper(12.591, 17.923, 3.566, h, russet, ivory, ['fern', 'shade']);
  shop(17.923, 24.205, 3.067, 0.299, 23.067, 442, black, black, [3, 1], 0);
  fascia(17.923, 24.205, 3.067, 3.782, 'HEATCHECK', black, ivory, 0.355, 0);
  for (const x of [18.642, 19.786, 20.93, 21.946])
    for (const [j, c] of [ruby, cobalt, forest].entries()) {
      const z = 0.657 + j * 0.512;
      B(x - 0.329, 0.677, z, x + 0.329, 0.964, z + 0.042, iron);
      B(x - 0.197, 0.71, z + 0.053, x + 0.181, 0.922, z + 0.097, ivory);
      B(x - 0.186, 0.715, z + 0.096, x + 0.162, 0.917, z + 0.149, c);
      B(x - 0.169, 0.716, z + 0.146, x - 0.017, 0.911, z + 0.223, j === 1 ? cream : c);
    }
  upper(17.923, 24.205, 3.782, h, cream, black, ['desk', 'shade', 'blind']);
  shop(24.205, w, 2.681, 0.47, 25.158, 440, tan, bottle, [1, 3]);
  fascia(24.205, w, 2.681, 3.657, 'CHU SHING TEXTILES', wine, cream, 0.327);
  for (const [x, m] of [
    [26.522, black],
    [27.781, ruby],
    [29.164, saffron],
    [30.557, ivory],
  ])
    reels(x, 0.765, m, [aqua, ivory, cobalt, redOak]);
  stack(26.087, 30.877, 2.424, 0.316, 14, 6, [1, 3, 5, 6, 8, 2, 4, 7]);
  upper(24.205, w, 3.657, h, brown, cream, ['curtain', 'curtain', 'desk', 'shade']);
}
// The first four metres are visible from the end of the footway.
// A solid masonry return prevents competing reveals with the Queen shop.
function laneAt531(w, h) {
  panel(0, 5.066, 0, 0.026, h, russet);
  mould(0, 5.066, -0.056, 0.015, 0.055, 0.519, brown);
  mould(0, 5.066, -0.095, 0.018, 3.817, 3.97, limestone);
  mould(0, 5.066, -0.166, 0.02, 8.048, 8.186, cream);
  cornice(0, 5.066, h, cream);
  for (const z of [0.887, 1.612, 2.347, 3.073, 4.684, 5.333, 6.921, 7.642])
    for (const x of [0.398, 3.614]) mould(x - 0.153, x + 0.153, -0.067, 0.027, z, z + 0.084, tan);
  scupper(4.807, -0.135, h, tin);
  inset(5.066, 8.11, 0, 4.146, 1.766, 3.424, brown, bronze, 'blind', 3);
  inset(8.11, 12.814, 0, 4.146, 1.731, 3.197, brown, iron, 'books', 3);
  panel(12.814, w, 0, 0, 4.146, brown);
  mould(13.231, 16.996, -0.124, 0.032, 0.146, 3.082, slate);
  for (let z = 0.173; z < 3.06; z += 0.125) mould(13.291, 16.936, -0.142, -0.11, z, z + 0.023, zinc);
  upper(5.066, w, 4.146, h, brown, cream, ['shade', 'books', 'blind', 'desk', 'shade']);
}
export function textileStreet(id, k, w, h) {
  if (id === 136552 && k === 2) {
    laneAt531(w, h);
    return true;
  }
  if (id === 140797 && k === 0) {
    augusta(w, h);
    return true;
  }
  if (id === 136552 && k === 1) textileSouth(w, h);
  else if (id === 140797 && k === 1) drom(w, h);
  else if (id === 140801 && k === 17) barber(w, h);
  else if (id === 140801 && k === 0) wallArt(w, h);
  else if (id === 140801 && k === 2) bling(w, h);
  else return false;
  B(0.001, id === 136552 ? -1.42 : -1.657, 0.021, w - 0.001, 0.136, 0.136, tile);
  return true;
}
