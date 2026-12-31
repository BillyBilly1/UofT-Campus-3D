import { queenReturn } from './market-returns.js';
// Heritage corner at Peter / Queen. The display windows and the entrance
// all look into one room. Separate window boxes would intersect the line
// of the mitred door, especially on the two oblique views across Peter.
import { ShapeUtils, Vector2 } from 'three';
import { block, group } from '../../../engine/geometry/context.js';
import {
  B,
  v,
  section,
  quad,
  panel,
  roofPanel,
  pole,
  rod,
  letters,
  roundel,
  cast,
  cream,
  tin,
  slate,
  iron,
  oak,
  bronze,
  zinc,
  glass,
  windowGlass,
  daylight,
} from './kit.js';
import { paint, chamber, mould, surround, curved, sill, brass, redOak, black, limestone } from './joinery.js';
import { light } from './market-row-detail.js';
import { peterDoors, peterLots } from './peter20-plan.js';
const red = paint(0x984934, 0.0215),
  russet = paint(0x783832, 0.0215),
  brick = paint(0xb65e4f, 0.0215),
  claret = paint(0x8a3540, 0.308),
  coal = paint(0x252a2d, 0.262),
  forest = paint(0x213931, 0.26),
  butter = paint(0xebe2cc, 0.0214),
  pale = paint(0xd3c2a8, 0.0214),
  maple = paint(0xb67a44, 0.0218),
  walnut = paint(0x56362b, 0.0218),
  shale = paint(0x52504d, 0.143),
  veil = paint(0x9da4a1, 0.33),
  blue = paint(0x1d455e, 0.296),
  amber = paint(0xe3af54, 0.316),
  ruby = paint(0xe95a31, 1.66),
  jeweled = paint(0x527c78, 0.31);
const labels = [
  '彼得潘餐厅 · Peter Pan Bistro / 371–373 Queen Street West',
  '彼得潘宴会厅入口 · Peter Pan / 145 Peter Street',
  '彼得街西立面 · 129–139 Peter Street / 342 Richmond West',
  '皇后街西369号 · 369 Queen Street West',
];
function cap(p, z, m, reverse = false) {
  for (const [i, j, k] of ShapeUtils.triangulateShape(
    p.map((a) => new Vector2(...a)),
    [],
  )) {
    const t = v(...p[k], z);
    quad(v(...p[reverse ? j : i], z), v(...p[reverse ? i : j], z), t, t, m);
  }
}
function edge(p, k, f) {
  section(v(...p[k]), v(...p[(k + 1) % p.length]), f);
}
function pane(l, r, b, t, y, m, f = glass) {
  panel(l, r, y, b, t, f);
  surround(l + 0.025, r - 0.025, b + 0.025, t - 0.025, y - 0.063, y + 0.025, m, 0.027);
}
function floorTrim(l, r, b, t, m) {
  B(l, -0.042, b, r, 0.136, t, m);
  mould(l - 0.009, r + 0.009, -0.077, 0.134, t - 0.046, t, iron);
  mould(l, r, -0.055, 0.073, b, b + 0.064, slate);
}
function diamond(x, y, z, w, h, m) {
  quad(v(x - w, y, z), v(x, y, z - h), v(x + w, y, z), v(x, y, z + h), m);
}
function lead(l, r, z, t, y) {
  const n = Math.ceil((r - l) / 0.182),
    u = (r - l) / n;
  pane(l, r, z, t, y, coal);
  for (let j = 0; j < n; j++) {
    const a = l + j * u,
      x = a + u / 2;
    const h = (z + t) / 2;
    diamond(x, y - 0.016, h, u * 0.5, (t - z) * 0.46, bronze);
    diamond(x, y - 0.018, h, u * 0.441, (t - z) * 0.415, [jeweled, amber, jeweled, claret][j % 4]);
    mould(a - 0.006, a + 0.006, y - 0.026, y + 0.011, z, t, iron);
  }
  for (const a of [z + 0.05, t - 0.061]) mould(l, r, y - 0.021, y + 0.018, a, a + 0.014, brass);
}
function shoplight(l, r, m = coal) {
  floorTrim(l, r, 0.066, 0.665, m);
  pane(l, r, 0.665, 3.134, 0.074, m);
  lead(l, r, 3.134, 3.544, 0.074);
  for (const x of [l + 0.032, r - 0.032]) B(x - 0.035, -0.059, 0.127, x + 0.035, 0.118, 3.574, m);
}
function door(no, m, top, wood = false, split = false) {
  const { d, w, z, u } = peterDoors[no],
    l = u - w * 0.5,
    r = u + w * 0.5;
  B(l - 0.05, -0.053, 0.082, r + 0.05, d + 0.052, z, cast);
  for (const a of [l - 0.055, r + 0.055]) B(a - 0.055, -0.03, z, a + 0.055, d + 0.051, top + 0.046, coal);
  B(l, -0.042, top, r, d + 0.062, top + 0.075, coal);
  const count = split ? 2 : 1;
  for (let i = 0; i < count; i++) {
    const a = l + (w * i) / count,
      b = a + w / count;
    const low = wood ? z + 0.918 : z + 0.225,
      high = top - (wood ? 0.174 : 0.076);
    const sw = wood ? 0.155 : 0.071;
    for (const s of [a, b - sw]) B(s, d - 0.045, z, s + sw, d + 0.047, top, m);
    B(a + sw, d - 0.045, z, b - sw, d + 0.047, low, m);
    B(a + sw, d - 0.045, high, b - sw, d + 0.047, top, m);
    pane(a + sw, b - sw, low, high, d, m);
    if (wood) {
      surround(a + sw, b - sw, low, high, d - 0.073, d - 0.041, maple, 0.021);
      for (const x of [u - 0.16, u + 0.16]) {
        surround(x - 0.126, x + 0.126, z + 0.135, z + 0.765, d - 0.068, d - 0.044, walnut, 0.019);
        mould(x - 0.102, x + 0.102, d - 0.055, d - 0.045, z + 0.163, z + 0.735, maple);
      }
    }
    if(no===129) continue;
    const hand = i ? a + sw * 0.55 : b - sw * 0.55,
      metal = wood ? brass : tin;
    for (const h of [z + 0.92, z + 1.18]) rod(v(hand, d - 0.042, h), v(hand, d - 0.132, h), 0.016, metal, 6);
    pole(hand, d - 0.133, z + 0.91, z + 1.19, 0.017, metal, 7);
  }
}
function benchTable(x, y, z = 0) {
  pole(x, y, z + 0.147, z + 0.212, 0.259, iron, 10);
  pole(x, y, z + 0.21, z + 0.878, 0.038, bronze, 8);
  pole(x, y, z + 0.871, z + 0.922, 0.343, butter, 14);
  for (const a of [-0.56, 0.56]) {
    B(x + a - 0.174, y - 0.211, z + 0.565, x + a + 0.174, y + 0.211, z + 0.625, claret);
    for (const k of [-0.141, 0.141])
      for (const j of [-0.17, 0.17]) pole(x + a + k, y + j, z + 0.15, z + (k * a > 0 ? 0.99 : 0.569), 0.017, walnut, 5);
    B(x + a * 1.25 - 0.021, y - 0.189, z + 0.84, x + a * 1.25 + 0.021, y + 0.189, z + 1, walnut);
  }
  pole(x, y, z + 0.923, z + 1.069, 0.05, forest, 8);
  pole(x, y, z + 1.065, z + 1.162, 0.021, forest, 6);
  pole(x + 0.172, y, z + 0.922, z + 0.947, 0.093, cream, 9);
}
function pendant(x, y, z, t) {
  pole(x, y, z + 0.131, t, 0.009, bronze, 5);
  pole(x, y, z + 0.095, z + 0.166, 0.059, brass, 8);
  rod(v(x, y, z - 0.027), v(x, y, z + 0.107), 0.155, daylight, 12, 0.085);
  rod(v(x, y, z - 0.114), v(x, y, z - 0.027), 0.047, daylight, 12, 0.156);
}
function cellar(l, y, z, n) {
  for (let j = 0; j < n; j++) {
    const x = l + 0.104 * j,
      m = j % 3 ? forest : claret;
    pole(x, y, z, z + 0.201, 0.041, m, 6);
    pole(x, y, z + 0.094, z + 0.167, 0.042, cream, 6);
    rod(v(x, y, z + 0.2), v(x, y, z + 0.239), 0.041, m, 6, 0.016);
    pole(x, y, z + 0.238, z + 0.296, 0.015, m, 6);
  }
}
function rooms() {
  // Coordinates referenced to the full Queen wall. The open splay and
  // the west display share the same floor, ceiling and double-sided screen.
  B(0.029, 4.708, 0.135, 8.752, 4.861, 3.6, walnut);
  B(4.263, 0.024, 0.15, 4.345, 4.771, 3.574, forest);
  B(0.008, 0.044, 0.146, 0.151, 4.764, 3.605, walnut);
  B(0.026, 0.013, 0.111, 7.609, 4.782, 0.149, walnut);
  B(7.608, 1.136, 0.105, 8.708, 4.784, 0.149, walnut);
  // Neverland, the shop before the Bistro. Flying Books wall, communal
  // reading table, wine and the low book easel in the Queen display.
  for (const u of [0.179, 1.48, 2.758, 4.186]) B(u, 4.33, 0.151, u + 0.046, 4.721, 3.211, maple);
  const book = [redOak, claret, blue, cream, forest, amber, russet, iron];
  // Bookshop side. Stack a selection on the reading table, with the
  // till on its far end. Keep the sightline through the splayed door.
  for (const [u,v,n] of [[.744,1.947,3],[1.259,2.202,2],[2.041,1.931,5]]) {
    for(let i=0;i<n;i++) {
      const x=u+.021*(i%2),z=1.036+i*.046;
      B(x-.146,v-.103,z,x+.146,v+.103,z+.046,book[(n+2*i)%8]);
      B(x-.133,v-.106,z+.009,x+.14,v-.098,z+.039,butter);
    }
  }
  B(2.51,1.903,1.036,2.946,2.296,1.185,coal);
  B(2.681,1.984,1.177,2.786,2.145,1.491,zinc);
  B(2.521,1.949,1.394,2.926,2.029,1.642,coal);
  panel(2.556,2.884,1.944,1.423,1.617,slate);
  for (let j = 0; j < 7; j++) {
    const h = 0.358 + j * 0.374;
    B(0.181, 4.326, h, 4.202, 4.72, h + 0.041, maple);
    if(j===2||j===5)B(.232,4.339,h-.028,4.133,4.39,h,daylight);
    if(j===4)cellar(.394,4.417,h+.04,7);
    for (let i = 0; i < 38; i++) {
      if((j===4&&i<12)||[12,25].includes(i)||((i+3*j)%13===5))continue;
      const x = 0.271 + i * 0.099,
        ht = [0.246, 0.318, 0.292, 0.235, 0.277][(j + i) % 5];
      B(x, 4.36, h + 0.042, x + 0.082, 4.6, h + ht, book[(j * 3 + i) % book.length]);
      panel(x + 0.015, x + 0.072, 4.355, h + ht - 0.089, h + ht - 0.074, brass);
    }
  }
  B(0.336, 1.713, 0.957, 3.096, 2.437, 1.036, maple);
  for (const x of [0.497, 2.92])
    for (const y of [1.789, 2.364]) B(x - 0.034, y, 0.147, x + 0.034, y + 0.06, 0.963, walnut);
  for (let j = 0; j < 3; j++) {
    const x = 0.697 + j * 0.877;
    B(x - 0.176, 0.647, 0.682, x + 0.176, 0.991, 0.73, redOak);
    for (const k of [-0.13, 0.13]) pole(x + k, 0.912, 0.149, 0.685, 0.017, brass, 5);
    B(x - 0.121, 0.737, 0.729, x + 0.121, 0.795, 1.043, [claret, cream, jeweled][j]);
    panel(x - 0.096, x + 0.096, 0.731, 0.915, 0.967, brass);
    pendant(x, 2.096, 2.438, 3.55);
  }
  // Marble bar return, brass rail, bottle wells and two window tables.
  B(4.479, 3.835, 0.147, 8.589, 4.48, 1.196, redOak);
  for (let j = 0; j < 10; j++) {
    const x = 4.544 + j * 0.394;
    surround(x, x + 0.331, 0.317, 1.065, 3.791, 3.839, walnut, 0.023);
  }
  B(4.446, 3.744, 1.194, 8.624, 4.524, 1.274, cream);
  rod(v(4.556, 3.681, 0.379), v(8.476, 3.681, 0.379), 0.026, brass, 9);
  for(const x of [4.514,6.422,8.43]) B(x,4.291,1.274,x+.061,4.707,2.871,oak);
  for (const h of [1.432, 1.853, 2.273]) {
    B(4.471, 4.393, h, 8.534, 4.756, h + 0.041, oak);
    B(4.594,4.411,h-.031,8.366,4.477,h,daylight);
    cellar(h===1.853?5.064:4.636,4.477,h+.04,h===1.853?7:10);
    cellar(h===2.273?7.168:6.659,4.493,h+.04,h===2.273?6:11);
  }
  benchTable(5.674, 1.328);
  benchTable(7.646, 2.728);
  pendant(5.638, 1.342, 2.579, 3.551);
  pendant(7.596, 2.642, 2.6, 3.551);
}
function quarterColumn(x, y, h = 3.608) {
  pole(x, y, 0.146, h, 0.085, butter, 12);
  for (const a of [0.19, 0.257, h - 0.136, h - 0.064]) pole(x, y, a, a + 0.06, 0.111, butter, 12);
  rod(v(x, y, h - 0.149), v(x, y, h - 0.041), 0.087, butter, 12, 0.132);
}
function moulds(w, z) {
  for (const [h, b, d, m] of [
    [0, 0.078, 0.096, coal],
    [0.078, 0.216, 0.147, iron],
    [0.216, 0.26, 0.169, slate],
    [0.26, 0.303, 0.217, coal],
  ]) {
    B(-0.016, -d, z + h, w + 0.016, 0.123, z + b, m);
  }
  for (let i = 0.06; i < w - 0.06; i += 0.147) B(i, -0.176, z + 0.187, i + 0.044, -0.118, z + 0.228, coal);
}
function fanlight(l, r, z, t, b, a, h, plinth) {
  const top = a + h,
    x = (l + r) / 2;
  panel(l, r, 0, z, b, red);
  panel(l, r, 0, top + 0.232, t, red);
  chamber(l, r, b, top, 0.001, r - l < 1.3 ? 0.473 : 1.38, oak, pale, butter, butter);
  pane(l, r, b, a, 0.164, forest, windowGlass);
  for (const f of [0.222, 0.785]) mould(l + (r - l) * f - 0.028, l + (r - l) * f + 0.028, 0.081, 0.186, b, a, forest);
  sill(l, r, b, plinth);
  curved(l, r, a, h, -0.099, 0, 0.185, brick, russet, 23);
  const dy = (p) => a + h * 4 * p * (1 - p);
  for (let i = 0; i < 18; i++) {
    const u = i / 18,
      f = (i + 1) / 18,
      L = l + (r - l) * u,
      R = l + (r - l) * f;
    quad(v(L, 0.143, a), v(R, 0.143, a), v(R, 0.143, dy(f)), v(L, 0.143, dy(u)), windowGlass);
    rod(v(L, 0.091, dy(u)), v(R, 0.091, dy(f)), 0.023, forest, 5);
    if (i % 2 === 1) rod(v(L, 0.108, a), v(L, 0.108, dy(u)), 0.01, brass, 5);
  }
  for (const i of [0.255, 0.5, 0.745])
    diamond(l + (r - l) * i, 0.093, a + h * 0.312, 0.09, h * 0.22, i === 0.5 ? jeweled : amber);
  diamond(x, 0.086, a + h * 0.463, 0.267, h * 0.409, amber);
  diamond(x, 0.077, a + h * 0.463, 0.218, h * 0.348, jeweled);
  roundel(x, 0.073, a + h * 0.463, 0.086, brass, 10);
  roundel(x, 0.067, a + h * 0.463, 0.048, claret, 10);
  for (const u of [l - 0.078, r + 0.078]) {
    B(u - 0.091, -0.111, b, u + 0.081, 0.033, a, russet);
    B(u - 0.137, -0.164, a - 0.104, u + 0.133, 0.026, a + 0.066, pale);
    roundel(u, -0.168, a - 0.027, 0.062, slate, 10);
    roundel(u, -0.17, a - 0.027, 0.037, cast, 10);
  }
  if (r - l > 1.3) B(l + 0.152, 0.866, b + 0.254, r - 0.157, 1.231, b + 0.321, maple);
  if (r - l > 1.2) pendant(x, 0.951, a - 0.535, top);
}
function queen(w) {
  section(v(0, 0.004), v(1.002, 0.004), (len) => shoplight(0, len, forest));
  section(v(1.002, 0.004), v(2.849, 0.737), (len) => shoplight(0, len, forest));
  const { u, w: width, d } = peterDoors[371];
  const left = u - width * 0.5,
    right = u + width * 0.5;
  B(left - 0.104, 0.739, 0.147, left, d + 0.035, 3.558, forest);
  B(right, -0.029, 0.144, 4.289, d + 0.038, 3.554, forest);
  door(371, forest, 2.452);
  pane(left, right, 2.526, 3.196, d, forest);
  lead(left, right, 3.191, 3.547, d);
  B(2.768, 0.688, 2.552, 4.141, 0.751, 2.798, forest);
  letters('NEVERLAND', u, 0.68, 2.672, 1.216, 0.137, butter, 1, 0.006);
  letters('371', u, 0.733, 0.28, 0.227, 0.093, brass);
  shoplight(4.286, w);
  for (const x of [0.093, 4.267]) quarterColumn(x, -0.055);
  pendant(3.442, 0.421, 3.318, 3.557);
  B(5.516, -0.023, 3.173, 6.371, 0.044, 3.423, butter);
  letters('QUEEN ST W', 5.941, -0.032, 3.3, 0.718, 0.086, coal);
  letters('PETER PAN', 5.947, 0.06, 2.161, 1.603, 0.112, butter);
  rooms();
}
function bistroDoor(w) {
  const e = peterDoors[373],
    { d, u } = e,
    l = u - e.w * 0.5,
    r = u + e.w * 0.5;
  for (const a of [0, r]) B(a, -0.018, 0.137, a + l, 0.375, 3.594, coal);
  quarterColumn(0.137, -0.066);
  quarterColumn(w - 0.137, -0.066);
  door(373, maple, 2.461, true);
  B(l, -0.051, 2.528, r, 0.209, 2.627, coal);
  pane(l, r, 2.626, 3.56, 0.167, coal);
  for (const [s, h] of [
    ['Peter', 3.223],
    ['Pan', 2.962],
  ])
    letters(s, u, 0.092, h, 0.719, 0.215, ruby, 1, 0.009);
  pole(u, 0.104, 2.425, 2.462, 0.056, daylight);
  B(l, -0.014, 0.15, r, d, 0.155, slate);
  for (let j = 0; j < 5; j++)
    for (let i = 0; i < 19; i++)
      if ((j + i) % 2 === 0)
        roofPanel(l + 0.01 + i * 0.053, l + 0.059 + i * 0.053, j * 0.05, j * 0.05 + 0.045, 0.158, cast);
}
function peterWall(w) {
  shoplight(0, 3.405);
  for (const x of [1.126, 2.263]) mould(x - 0.022, x + 0.022, 0.018, 0.101, 0.667, 3.131, coal);
  panel(3.405, w, 0, 0.048, 2.167, brick);
  floorTrim(3.412, w, 0.084, 0.289, red);
  panel(3.405, 10.684, 0, 2.167, 3.574, brick);
  for (const [a, b] of [
    [10.684, 13.794],
    [13.794, 16.686],
    [16.686, 19.733],
  ])
    light(a, b, 2.167, 3.572, 2.35, 3.008, red, coal, '', 0.132, 2, 0.33);
  panel(19.733, w, 0, 2.167, 3.572, red);
  for (let i = 0; i < 12; i++) mould(3.57 + i * 0.23, 3.67 + i * 0.23, -0.094, 0.045, 3.132, 3.582, red);
  for (const a of [7.922, 16.378]) {
    pole(a, -0.094, 0.163, 10.968, 0.053, coal, 7);
    for (let h = 0.665; h < 10.55; h += 2.33) B(a - 0.102, -0.157, h, a + 0.102, 0.014, h + 0.057, iron);
  }
  rod(v(4.384, -0.083, 0.189), v(4.384, -0.083, 2.116), 0.033, walnut, 7);
  rod(v(4.384, -0.083, 2.116), v(5.376, -0.083, 2.116), 0.033, walnut, 7);
  B(5.222, -0.155, 1.838, 5.526, 0.011, 2.268, redOak);
}
function roof(id, p, h) {
  cap(p, h - 0.197, shale);
  for (let k = 0; k < p.length; k++)
    edge(p, k, (w) => {
      B(0, -0.044, h - 0.215, w, 0.226, h - 0.048, id === 137084 ? russet : slate);
      B(-0.016, -0.096, h - 0.05, w + 0.016, 0.268, h, tin);
    });
  const [x, y] = p[0];
  const u = id === 137084 ? x - 3.16 : id === 10486300 ? x - 3.43 : x + 4.184;
  const a = id === 137084 ? y - 15.88 : id === 137049 ? y - 4.764 : y - 19.04;
  B(u - 0.823, a - 1.03, h - 0.198, u + 0.792, a + 1.017, h + 0.13, slate);
  B(u - 0.693, a - 0.907, h + 0.111, u + 0.697, a + 0.933, h + 0.91, zinc);
  for (let j = 0; j < 6; j++)
    mould(u - 0.562, u + 0.57, a - 0.945, a - 0.906, h + 0.272 + j * 0.078, h + 0.307 + j * 0.078, iron);
  pole(u, a, h + 0.891, h + 0.972, 0.526, iron, 14);
  for (let i = -4; i < 5; i++) B(u - 0.476, a + i * 0.097, h + 0.97, u + 0.476, a + i * 0.097 + 0.028, h + 0.993, tin);
  B(u + 1.343, a - 0.255, h - 0.211, u + 1.94, a + 0.276, h + 1.292, red);
  B(u + 1.284, a - 0.301, h + 1.29, u + 2.026, a + 0.324, h + 1.407, pale);
  for (const x of [u + 1.497, u + 1.814]) pole(x, a, h + 1.4, h + 1.617, 0.102, coal, 8);
}
function peterPan(h, p) {
  cap(p, 3.555, coal, true);
  for (let k = 0; k < p.length; k++)
    edge(p, k, (w) => {
      if (k > 2) {
        panel(0, w, 0, 0.049, h - 0.185, k === 8 ? russet : red);
        if (k === 8)
          for (const a of [4.657, 7.745, 16.844]) mould(a - 0.23, a + 0.268, -0.078, 0.019, 3.73, 11.76, red);
        return;
      }
      if (k === 0) queen(w);
      else if (k === 1) bistroDoor(w);
      else peterWall(w);
      const shop = k === 2 ? 3.436 : w;
      if (k === 2) {
        letters('Peter Pan', 2.682, 0.058, 2.236, 0.766, 0.131, brass);
        letters('BRUNCH LUNCH', 2.688, 0.058, 2.039, 0.831, 0.069, brass);
        letters('AND DINNER', 2.688, 0.058, 1.916, 0.771, 0.069, brass);
      }
      moulds(shop, 3.555);
      panel(shop, w, 0, 3.555, 3.858, red);
      if (k === 0) {
        panel(0, 0.437, 0, 3.858, 7.861, red);
        panel(3.541, 4.32, 0, 3.858, 7.861, red);
        panel(w - 0.461, w, 0, 3.858, 7.861, red);
        fanlight(0.437, 3.541, 3.858, 7.861, 4.23, 6.51, 0.961, pale);
        fanlight(4.32, w - 0.461, 3.858, 7.861, 4.23, 6.511, 0.961, pale);
      } else if (k === 1) {
        panel(0, 0.25, 0, 3.858, 7.861, red);
        panel(w - 0.25, w, 0, 3.858, 7.861, red);
        fanlight(0.25, w - 0.25, 3.858, 7.861, 4.23, 6.63, 0.594, pale);
      } else {
        const cuts = [0, 3.411, 6.564, 9.466, 12.597, 15.295, 18.405, w];
        for (let j = 0; j < cuts.length - 1; j++)
          light(
            cuts[j],
            cuts[j + 1],
            3.858,
            7.861,
            4.291,
            j < 2 ? 6.516 : 6.883,
            red,
            forest,
            j === 1 ? 'warm' : '',
            j < 2 ? 0.52 : 0.134,
            j < 2 ? 2 : 1,
            j < 2 ? 0.192 : 0.296,
          );
      }
      const xs =
        k === 0 ? [0, 1.981, 3.912, 5.692, w] : k === 1 ? [0, w] : [0, 3.418, 6.456, 9.466, 12.606, 15.296, 18.405, w];
      for (let i = 0; i < xs.length - 1; i++) {
        light(
          xs[i],
          xs[i + 1],
          7.861,
          h - 0.195,
          8.282,
          10.354,
          red,
          coal,
          i === 2 ? 'shade' : '',
          k < 2 ? 0.409 : 0.169,
          1,
          k === 2 ? 0.308 : 0.215,
        );
        if (i > 0) mould(xs[i] - 0.094, xs[i] + 0.091, -0.092, 0.041, 7.888, 11.421, russet);
      }
      mould(0, w, -0.109, 0.047, 7.791, 7.913, russet);
      if (k < 2) {
        for (let x = 0.111; x < w - 0.169; x += 0.438) {
          mould(x, x + 0.238, -0.106, 0.027, 10.989, 11.354, russet);
          mould(x - 0.025, x + 0.266, -0.128, 0.022, 11.184, 11.266, brick);
        }
      }
      moulds(w, 11.359);
    });
}
function eventEntry(p) {
  // 145 Peter is the side entrance to the upstairs room. The measured
  // minimum elevation is 3.748 m. The translucent roof bars visible in the
  // 2025 ortho span the patio, not an opaque new three-storey façade.
  edge(p, 0, (w) => {
    B(0.012, -0.03, 0.107, 0.714, 8.996, 3.8, red);
    B(2.078, -0.029, 0.122, 2.276, 8.962, 3.748, red);
    chamber(0.722, 2.039, 0.151, 3.7, 0, 8.079, walnut, red, pale, butter);
    door(145, coal, 2.519);
    pane(0.768, 2.018, 2.593, 3.613, 0.161, coal);
    for (const z of [1.173, 1.297, 1.461, 1.623]) mould(0.192, 0.524, -0.062, 0.011, z, z + 0.026, brass);
    B(0.703, -0.076, 2.591, 2.078, 0.131, 2.925, forest);
    letters('145', 1.392, -0.082, 2.754, 0.511, 0.191, butter, 1, 0.005);
    letters('PETER PAN', 1.396, 0.41, 1.775, 0.693, 0.09, cream);
    // The previous straight stair and rail passed through the roof.
    // End the seen flight at an inferred return within the existing wall.
    for (let j = 0; j < 8; j++) {
      const y = 1.695 + j * 0.293;
      B(0.762, y, 0.145, 2.035, y + 0.299, 0.345 + j * 0.182, walnut);
      B(0.763, y - 0.019, 0.337 + j * 0.182, 2.037, y + 0.219, 0.381 + j * 0.182, maple);
    }
    B(.731,4.039,.145,2.038,5.532,1.655,walnut);
    B(.744,5.421,1.655,2.037,5.538,3.608,red);
    B(.711,4.241,1.655,.785,5.316,3.558,forest);
    B(.776,4.342,2.528,.838,4.491,2.607,brass);
    rod(v(0.852, 1.721, 1.35), v(0.852, 4.04, 2.717), 0.025, iron, 8);
    for(const y of [1.743,2.869,3.997]){
      const z=1.35+(y-1.721)*.5895;
      rod(v(.685,y,z),v(.857,y,z),.017,iron,6);
    }
    for(const y of [.961,3.733]) {
      B(.972,y-.194,3.502,1.791,y+.19,3.62,forest);
      B(1.042,y-.145,3.467,1.711,y+.149,3.506,daylight);
    }
    B(.159,-.086,.143,.596,.05,.377,cast);
    B(.178,-.058,.364,.561,.024,1.768,walnut);
    B(.209,-.067,1.662,.526,-.046,1.714,brass);
    // Front and alley-side brackets land on the existing steel supports.
    for(const x of [2.267,3.506,4.896,w-.102]){
      B(x-.088,.023,.132,x+.087,.209,.341,zinc);
      B(x-.097,.013,3.582,x+.095,.198,3.783,slate);
      rod(v(x,.089,3.263),v(x,.628,3.837),.037,zinc,6);
      for(const z of [3.636,3.722])roundel(x,.008,z,.018,brass,7);
    }
    for(const y of [.66,2.547,4.527,6.513]) {
      B(2.239,y,1.238,2.311,y+.347,2.104,forest);
      B(2.304,y+.023,1.317,2.323,y+.315,2.037,cream);
      rod(v(2.247,y+.153,2.627),v(2.569,y+.153,2.581),.021,iron,6);
      pole(2.569,y+.153,2.437,2.613,.107,brass,8);
      pole(2.569,y+.153,2.419,2.449,.087,daylight,8);
    }
    B(0.021, 0.015, 3.606, 2.174, 8.994, 3.748, slate);
    B(2.186, 8.782, 0.039, w, 9.001, 4.476, red);
    // Painted trellis screen, metal escape stair and the terrace tables.
    B(2.229, 0.042, 0.091, w, 0.224, 0.996, forest);
    B(2.354, 0.077, 0.997, w, 0.287, 1.192, walnut);
    for (const a of [2.267, 3.506, 4.896, w - 0.102]) B(a - 0.068, -0.032, 0.047, a + 0.063, 0.157, 3.82, iron);
    for (let j = 0; j < 19; j++) {
      const x = 2.415 + j * 0.191;
      rod(v(x, 0.083, 1.181), v(x + 0.256, 0.083, 1.548), 0.011, jeweled, 4);
      rod(v(x + 0.238, 0.08, 1.17), v(x, 0.08, 1.572), 0.012, forest, 4);
      if (j % 3 === 0) pole(x + 0.061, 0.083, 1.435, 1.521, 0.047, j % 2 ? claret : butter, 6);
    }
    for (const y of [1.599, 3.821, 5.874]) benchTable(3.8, y);
    for (let j = 0; j < 19; j++) {
      const y = 2.386 + j * 0.281;
      B(5.236, y, 0.148 + j * 0.183, w - 0.02, y + 0.281, 0.203 + j * 0.183, iron);
      if (j % 2 === 0) pole(5.239, y, 0.171 + j * 0.183, 1.192 + j * 0.183, 0.017, iron, 5);
    }
    for (const x of [5.24, w - 0.13]) {
      rod(v(x, 2.389, 0.091), v(x, 7.723, 3.578), 0.077, coal, 5);
      rod(v(x, 2.391, 1.192), v(x, 7.723, 4.674), 0.026, iron, 6);
    }
    B(5.232, 7.57, 3.49, w, 8.868, 3.706, iron);
    for (let j = 0; j < 3; j++) pendant(3.579, 1.564 + 2.278 * j, 2.993, 3.872);
    // Retractable skylight with a raked edge, hollow eaves and downspout.
    for (let j = 0; j <= 4; j++) {
      const y = 0.04 + j * 2.22;
      const end=j<2?w:5.12;
      B(0.006, y, 3.748, end, y + 0.096, 3.983, iron);
      if (j === 4) break;
      roofPanel(0.017, end, y + 0.093, y + 2.22, 3.958, veil);
      roofPanel(0.017, end, y + 2.22, y + 0.093, 3.933, pale);
      for (let k = 1; k < 5; k++) B(0.025, y + k * 0.444, 3.913, end, y + k * 0.444 + 0.053, 3.994, tin);
    }
    for (let j = 0; j <= 12; j++) {
      const x = 0.01 + (j * (w - 0.106)) / 12;
      B(x, 0.012, 3.838, x + 0.083, x>5.09?4.496:8.992, 4.044, coal);
    }
    B(5.039,4.367,3.813,5.151,8.969,4.047,coal);
    B(5.056,4.376,3.796,w,4.464,3.995,iron);
    B(w-.117,4.435,3.778,w,8.961,3.87,iron);
    B(0, -0.101, 3.692, w, 0.156, 3.961, iron);
    pole(w - 0.129, -0.099, 0.154, 3.802, 0.054, coal, 7);
    // Low fence along the alley frames the external stair.
    B(w - 0.094, 0.051, 0.11, w, 8.943, 1.165, slate);
    for (let j = 0; j <= 7; j++) B(w - 0.113, 0.1 + j * 1.224, 1.149, w - 0.025, 0.177 + j * 1.224, 3.823, iron);
    rod(v(w - 0.081, 0.066, 1.202), v(w - 0.081, 8.871, 1.202), 0.036, zinc, 7);
  });
}
const rust = paint(0x783d30, 0.216),
  denim = paint(0x374050, 0.0214),
  ochre = paint(0xcd9856, 0.0214),
  alloy = paint(0xdfddd5, 0.417),
  cloud = paint(0xe1ddce, 0.214);
function ribbon(l, r, b, t, n, m, trans = 0.764, depth = 0.094) {
  const bar = b + (t - b) * trans;
  pane(l, r, b, t, depth, m);
  for (let i = 1; i < n; i++) {
    const a = l + ((r - l) * i) / n;
    mould(a - 0.025, a + 0.025, depth - 0.067, depth + 0.053, b, t, m);
  }
  mould(l, r, depth - 0.069, depth + 0.036, bar - 0.027, bar + 0.031, m);
}
function westPub() {
  // Bar Hop Brewco. Counts and alignment of both storeys from the
  // Toronto Life exterior. Rust-coloured piers, recessed single leaf,
  // black window bands. The roof is an open terrace with steel rafters.
  const end = 13.742;
  chamber(0, end, 0.142, 4.215, 0.006, 6.779, walnut, redOak, denim, pale);
  for (const [a, b] of [
    [0, 0.705],
    [3.623, 4.09],
    [6.266, 7.683],
    [13.155, end],
  ])
    B(a, -0.014, 0.049, b, 0.236, 4.257, rust);
  for (const [a, b, n] of [
    [0.705, 3.623, 2],
    [7.683, 13.155, 4],
  ]) {
    floorTrim(a, b, 0.067, 0.293, iron);
    ribbon(a, b, 0.292, 4.237, n, coal, 0.716);
    B(a, -0.015, 1.293, b, 0.025, 1.808, coal);
    for (let j = 0; j < n; j++) {
      const x = a + ((b - a) * (j + 0.5)) / n;
      if (j === 0) {
        for (let h = 0; h < 3; h++) diamond(x, -0.02, 1.428 + h * 0.071, 0.108 - h * 0.022, 0.074, cream);
      } else letters('BAR HOP', x, -0.022, 1.537, 0.718, 0.122, cream, 1, 0.006);
    }
  }
  door(137, iron, 2.691);
  B(4.029, -0.015, 0.081, 4.506, 0.701, 2.843, coal);
  B(5.644, 0.018, 0.067, 5.717, 0.74, 2.846, coal);
  pane(5.71, 6.256, 0.273, 2.848, 0.661, iron);
  B(5.702, 0.131, 0.112, 6.275, 0.696, 0.273, iron);
  B(4.095, -0.061, 2.763, 6.271, 0.746, 2.884, iron);
  ribbon(4.086, 6.271, 2.884, 4.247, 2, coal, 0.84);
  // Opaque address plate on the glazed leaf. The back-bar lettering
  // used to overlap the number optically from the opposite curb.
  B(4.821,.627,2.366,5.309,.66,2.572,coal);
  for(const q of [4.863,5.267])B(q-.009,.62,2.538,q+.012,.648,2.638,tin);
  letters('137', 5.065, 0.615, 2.47, 0.317, 0.117, cream,1,.014);
  B(4.682,.202,2.733,5.497,.479,2.778,iron);
  B(4.739,.227,2.722,5.453,.426,2.742,daylight);
  roundel(6.891, -0.043, 3.105, 0.137, daylight, 14);
  panel(0, end, 0, 4.21, 5.136, denim);
  panel(0, end, 0, 7.782, 9.237, denim);
  chamber(0.465, 13.449, 5.128, 7.811, 0.02, 3.825, oak, redOak, pale, butter);
  for (const [a, b] of [
    [0, 0.708],
    [3.647, 4.094],
    [6.302, 7.668],
    [13.152, end],
  ])
    B(a, -0.004, 5.116, b, 0.32, 7.803, denim);
  for (const [l, r, n] of [
    [0.707, 3.648, 2],
    [4.093, 6.303, 2],
    [7.666, 13.155, 4],
  ])
    ribbon(l, r, 5.131, 7.798, n, iron, 0.818);
  B(0.676, -0.085, 8.023, 13.146, 0.062, 9.13, coal);
  for (const [x, t] of [
    [3.712, 'BAR'],
    [9.054, 'HOP'],
  ])
    letters(t, x, -0.092, 8.573, 3.289, 0.811, cream, 1, 0.009);
  for (const [x, s] of [
    [1.601, 'WATER'],
    [5.968, 'BARLEY'],
    [12.502, 'YEAST'],
  ])
    for (let i = 0; i < s.length; i++)
      letters(s[i], x, -0.093, 8.572 + (0.5 * (s.length - 1) - i) * 0.158, 0.237, 0.131, cream);
  for (const [x, z] of [
    [11.344, 8.799],
    [11.16, 8.614],
    [11.541, 8.614],
    [11.334, 8.436],
  ])
    diamond(x, -0.093, z, 0.174, 0.151, cream);
  for (const x of [1.867, 4.617, 8.944, 11.723]) {
    rod(v(x, -0.02, 9.141), v(x, -0.394, 9.242), 0.026, coal, 6);
    pole(x, -0.391, 9.111, 9.232, 0.093, iron, 8);
    pole(x, -0.39, 9.082, 9.113, 0.076, daylight, 8);
    pendant(x, 1.971, 6.925, 7.748);
  }
  // Upper room behind the clear sash. Service bench with a baffle
  // against the back, two small tables and a window ledge with stools.
  benchTable(1.936,1.865,4.981);
  benchTable(4.96,1.846,4.981);
  B(1.172,3.221,5.125,5.891,3.78,6.191,redOak);
  B(1.131,3.158,6.184,5.928,3.811,6.247,oak);
  B(1.17,3.691,6.239,5.899,3.789,7.337,walnut);
  for(const h of [6.298,6.769,7.246])B(1.281,3.423,h,5.779,3.713,h+.053,oak);
  for(const [x,z,n] of [[1.426,6.351,5],[3.745,6.351,7],[2.046,6.822,9],[4.948,6.822,5]])
    cellar(x,3.546,z,n);
  B(7.748,.239,6.086,13.041,.723,6.149,oak);
  for(const x of [7.829,9.495,11.319,12.94])
    B(x-.036,.303,5.126,x+.041,.614,6.097,iron);
  for(const x of [8.231,9.094,10.526,12.021,12.646]){
    pole(x,1.116,5.127,5.179,.218,iron,9);
    pole(x,1.116,5.177,5.899,.031,tin,6);
    pole(x,1.116,5.815,5.916,.211,claret,10);
  }
  // Back bar and menu board are visible through the central entry.
  B(3.975, 6.499, 1.341, 6.572, 6.697, 3.252, walnut);
  B(4.069, 6.45, 1.426, 6.465, 6.574, 3.16, coal);
  letters('BAR HOP', 5.272, 6.435, 2.92, 1.413, 0.184, butter);
  for (let j = 0; j < 6; j++) {
    const z = 2.633 - 0.186 * j;
    panel(4.281, 5.448 + 0.142 * (j % 3), 6.441, z, z + 0.038, pale);
    panel(5.978, 6.243, 6.441, z, z + 0.032, cream);
  }
  for (const x of [1.371, 2.843]) {
    pole(x, 0.985, 0.125, 1.388, 0.499, walnut, 14);
    for (const a of [0.267, 0.513, 1.142, 1.322]) pole(x, 0.985, a, a + 0.053, 0.516, iron, 14);
    pole(x, 0.985, 1.379, 1.41, 0.466, oak, 14);
  }
  B(7.687, 2.415, 0.11, 13.431, 3.612, 1.299, redOak);
  B(7.628, 2.344, 1.292, 13.478, 3.712, 1.38, oak);
  for (let j = 0; j < 9; j++) {
    const x = 8.107 + j * 0.488;
    pole(x, 2.823, 1.373, 1.803, 0.037, brass, 8);
    rod(v(x, 2.828, 1.726), v(x, 2.661, 1.693), 0.026, tin, 6);
    pole(x, 2.754, 1.747, 1.934, 0.024, j % 2 ? forest : cream, 5);
  }
  // A backbar beyond the taps, broken by the aisle and chalkboard.
  // Stock and brassware are inferred, no added brands or menu text.
  for(const [l,r,h] of [[7.932,10.36,2.349],[10.863,12.962,2.793]]){
    B(l,6.13,.142,r,6.742,1.054,walnut);
    for(const x of [l,r-.087])B(x,6.392,1.054,x+.087,6.751,h,oak);
    for(const z of [1.054,1.598,2.107]){
      B(l,6.147,z,r,6.723,z+.082,oak);
      B(l+.134,6.159,z-.026,r-.126,6.217,z,daylight);
      if(z+.478>h)continue;
      const n=Math.floor((r-l)/.216);
      for(let j=0;j<n;j++){
        if(j===4||j===6&&z>1.9)continue;
        const x=l+.198+.202*j,t=z+.277+.031*(j%3);
        const m=[forest,amber,claret][j%3];
        pole(x,6.324,z+.082,t,.069,m,7);
        rod(v(x,6.324,t),v(x,6.324,t+.073),.069,m,7,.031);
        pole(x,6.324,t+.072,t+.13,.031,m,7);
        panel(x-.043,x+.043,6.254,z+.126,z+.216,j%2?butter:pale);
      }
    }
    B(l-.021,6.073,h-.042,r+.029,6.741,h+.029,iron);
  }
  for (const x of [8.425, 10.44, 12.421]) benchTable(x, 1.28);
  for (const y of [3.628, 4.957]) for (const x of [1.313, 3.202, 5.113]) pendant(x, y, 2.956, 4.198);
  for (let j = 0; j < 7; j++) {
    const y = 0.212 + 2.03 * j;
    for (const a of [0.21, end - 0.212]) {
      B(a - 0.052, y, 9.318, a + 0.052, y + 0.104, 10.583, coal);
      rod(v(a, y, 10.547), v(8.223, y, 11.412), 0.062, coal, 4);
    }
  }
  for (const [x, h] of [
    [0.192, 10.521],
    [8.223, 11.412],
    [end - 0.202, 10.521],
  ])
    rod(v(x, 0, h), v(x, 12.513, h), 0.073, coal, 4);
  for (const a of [9.643, 9.884, 10.164]) rod(v(0.186, 0.133, a), v(end - 0.193, 0.133, a), 0.031, iron, 6);
  for (const x of [3.233, 6.979, 10.617]) benchTable(x, 2.511, 9.115);
}
function intakeWalk() {
  const { u, d, z, half, run, w } = peterDoors[129];
  const l = u - half,
    r = u + half;
  B(l, -run, 0.106, r, d + 0.046, z - 0.038, cast);
  B(l, -run, z - 0.038, r, d + 0.046, z, limestone);
  for (const a of [l + 0.061, r - 0.052]) {
    pole(a, -run + 0.046, z, z + 0.963, 0.026, iron, 7);
    pole(a, -0.081, z, z + 0.963, 0.026, iron, 7);
    rod(v(a, -run + 0.034, z + 0.963), v(a, -0.064, z + 0.963), 0.023, iron, 7);
  }
  // Main entry clear, two short rail returns at the outside corners only.
  for (const [a, b] of [
    [l + 0.061, u - 1.876],
    [u + 1.884, r - 0.052],
  ]) {
    rod(v(a, -run + 0.042, z + 0.963), v(b, -run + 0.042, z + 0.963), 0.023, iron, 7);
    pole(a, -run + 0.042, z, z + 0.963, 0.026, iron, 7);
    pole(b, -run + 0.042, z, z + 0.963, 0.026, iron, 7);
  }
  for (const i of [-2, -1, 0, 1, 2]) {
    const a = u + i * 1.167;
    roofPanel(a, a + 0.012, -run, 0.094, z + 0.002, cast);
  }
}
function intake(w) {
  const a = 13.742;
  const { u, d, z, w: span } = peterDoors[129];
  const l = u - span / 2,
    r = u + span / 2;
  panel(a, w, 0, 0.062, 0.349, ochre);
  panel(a, w, 0, 4.329, 5.384, ochre);
  panel(a, w, 0, 7.604, 9.251, ochre);
  for (const [x, b] of [
    [a, 14.435],
    [18.137, 18.765],
    [28.906, w],
  ]) {
    B(x, 0.001, 0.224, b, 0.246, 4.362, ochre);
  }
  chamber(14.33, 29.152, 0.335, 4.347, 0.018, 5.764, slate, pale, cloud, butter);
  B(14.432, 0.001, 0.265, 18.139, 0.224, 1.686, ochre);
  ribbon(14.428, 18.14, 1.686, 4.326, 4, alloy, 0.76);
  mould(14.34, 18.183, -0.089, 0.098, 1.592, 1.686, tin);
  for (const [x, b, n] of [
    [18.762, l - 0.246, 4],
    [r + 0.246, 28.91, 4],
  ]) {
    // New Canadian Media (Dec 2023) shows opaque white lower lights,
    // two sand-coloured inner upper panes and a circular base vent.
    // Film versus opaque backing is not discernible in the photo.
    pane(x,b,.309,2.429,.095,alloy);
    B(x,.233,.309,b,.318,2.429,cloud);
    for (const h of [.347,2.363]) B(x,-.017,h,b,.246,h+.048,alloy);
    ribbon(x, b, 2.431, 4.333, n, alloy, 0.045);
    const pitch=(b-x)/n, count=x<l?1:2;
    for(let j=0;j<count;j++){
      const q=x<l?b-pitch*(j+1):x+pitch*j;
      B(q+.021,.238,2.447,q+pitch-.024,.278,4.328,butter);
    }
    if(x>r){
      const q=x+pitch*1.331;
      roundel(q,.046,.567,.088,veil,14);
      for(let j=-2;j<=2;j++)B(q-.062,.034,.562+j*.021,q+.059,.051,.573+j*.021,alloy);
    }
    for (let i = 0; i <= n; i++) {
      const a = x + ((b - x) * i) / n;
      B(a - 0.027, -0.022, 0.309, a + 0.027, 0.117, 2.437, alloy);
    }
  }
  for (const a of [l - 0.239, r + 0.093]) pane(a, a + 0.155, 0.336, 2.479, d, alloy);
  B(l - 0.259, -0.067, 2.475, r + 0.246, 0.527, 2.772, cloud);
  letters('TORONTO', u - 0.644, -0.073, 2.619, 0.573, 0.112, blue, 1, 0.003);
  letters('129 Peter Street', u + 0.517, -0.074, 2.621, 1.207, 0.116, blue, 1, 0.003);
  for (let j = 0; j < 4; j++)
    panel(u - 1.136 + j * 0.041, u - 1.111 + j * 0.041, -0.073, 2.566, 2.68 + 0.021 * j, blue);
  ribbon(l - 0.237, r + 0.238, 2.763, 4.331, 2, alloy, 0.162);

  for (let i = 0; i < 6; i++)
    panel(
      l - 0.192,
      u - 0.046,
      0.369,
      3.415 + i * 0.121,
      3.538 + i * 0.121,
      paint([0x755185, 0x435997, 0x488158, 0xeaba33, 0xe28d39, 0xba3f39][i]),
    );
  for(const [j,col]of [iron,paint(0x6d4236),paint(0x70b6d5),paint(0xce8f9e),cream].entries()){
    const x=l-.192,t=x+.446-.064*j;
    const q=.361-j*.004,d=.368-.044*j;
    quad(v(x,q,3.781-d),v(t,q,3.781),v(x,q,3.781+d),v(x,q,3.781+d),col);
  }
  door(129, alloy, 2.47, false, true);
  for(const q of [l-.18,r+.101]){
    B(q,d+.078,.331,q+.075,2.076,2.553,alloy);
    B(q-.015,d+.079,.331,q+.095,2.108,.499,slate);
  }
  for(const q of [l,u]) {
    B(q,2.012,.33,q+span/2,2.101,1.132,slate);
    pane(q,q+span/2,1.126,2.47,2.066,alloy);
    B(q+.058,1.953,1.306,q+span/2-.063,2.024,1.382,zinc);
  }
  B(l-.176,d+.068,2.471,r+.17,2.221,2.607,alloy);
  B(l+.139,.813,2.407,r-.137,1.322,2.475,daylight);
  B(l-.031,d+.073,.334,r+.031,2.151,.35,slate);
  for(const q of [u-.171,u+.171]){
    for(const h of [1.203,1.614])B(q-.025,d-.127,h,q+.026,d+.012,h+.027,coal);
    pole(q,d-.119,1.2,1.637,.022,iron,7);
  }
  for (const a of [l, r - span * 0.5])
    B(a + 0.057, d - 0.072, z + 0.11, a + span * 0.5 - 0.061, d - 0.053, z + 1.025, cloud);
  B(u - 0.108, d - 0.104, z + 0.203, u + 0.114, d - 0.061, 2.414, alloy);
  B(u - 0.079, d - 0.115, 2.147, u + 0.079, d - 0.1, 2.372, blue);
  letters('CCTV', u, d - 0.12, 2.201, 0.121, 0.053, cream);
  B(r + 0.043, 0.011, 1.287, r + 0.131, 0.165, 1.5, zinc);
  for (const x of [22.938, 24.261]) {
    B(x, 5.557, 0.329, x + 0.996, 5.797, 2.549, alloy);
    panel(x + 0.115, x + 0.879, 5.534, 1.292, 2.385, veil);
    B(x + 0.845, 5.419, 1.048, x + 0.917, 5.627, 1.183, iron);
  }
  B(17.762, 2.907, 0.335, 21.412, 3.582, 1.371, alloy);
  B(17.708, 2.838, 1.356, 21.449, 3.692, 1.429, blue);
  for (const x of [18.441, 20.564]) {
    B(x - 0.312, 3.124, 1.723, x + 0.312, 3.206, 2.119, slate);
    B(x - 0.055, 3.142, 1.419, x + 0.055, 3.185, 1.726, iron);
  }
  for (const x of [14.988, 18.384, 22.894, 27.478]) B(x - 0.148, 2.153, 4.171, x + 0.148, 3.611, 4.33, daylight);
  for (const [l, r, n] of [
    [a, 19.268, 4],
    [19.268, 25.414, 5],
    [25.414, w, 3],
  ]) {
    panel(l, l + 0.491, 0, 5.384, 7.604, ochre);
    panel(r - 0.435, r, 0, 5.384, 7.604, ochre);
    ribbon(l + 0.49, r - 0.433, 5.381, 7.606, n, alloy, 0.748);
    mould(l + 0.39, r - 0.311, -0.128, 0.127, 5.302, 5.384, alloy);
    chamber(l + 0.491, r - 0.431, 5.38, 7.613, 0.002, 2.937, slate, veil, cloud, butter);
    for (let j = 0; j < 5; j++) B(l + 0.524, 0.265, 7.524 - j * 0.176, r - 0.447, 0.309, 7.691 - j * 0.176, veil);
  }
  intakeWalk();
}
function southBlock(h, p) {
  // Both rooms are display interiors. Back the closed leaves all the
  // way to their room walls, including direct map probes behind the
  // glass. Keep each world-axis box inside its slightly skewed chamber.
  for (const [no, l, r, back] of [[137, 0, 13.742, 6.779], [129, 14.33, 29.152, 5.764]]) {
    const { c, s, d } = peterDoors[no];
    const [x, y] = p[0];
    const front = d + 0.06;
    block(x + c * l - s * front, y + s * r + c * front, x + c * r - s * back, y + s * l + c * back);
  }
  edge(p, 0, (w) => {
    westPub();
    intake(w);
  });
  edge(p, 1, (w) => {
    const xs = [0, 5.682, 10.983, 16.542, w];
    for (let i = 0; i < xs.length - 1; i++) {
      const l = xs[i],
        r = xs[i + 1];
      light(l, r, 0.061, 4.763, 1.557, 3.913, ochre, alloy, i === 2 ? 'shade' : '', 0, 4, 0.149);
      light(l, r, 4.763, 9.238, 5.378, 7.768, ochre, alloy, i === 1 ? 'office' : '', 0, 4, 0.152);
    }
    B(0.033, -0.046, 0.096, w, 0.139, 0.514, cast);
    for (const x of [3.029, 10.902, 18.639]) pole(x, -0.058, 0.354, 9.368, 0.041, zinc, 7);
  });
  for (let k = 2; k < p.length; k++)
    edge(p, k, (w) => {
      const m = k === 7 ? denim : paint(0x716d62, 0.0214);
      if (k === 2) {
        for (const [a, b] of [
          [0, 5.017],
          [5.017, 11.734],
          [11.734, w],
        ]) {
          light(a, b, 0.065, 4.654, 2.166, 3.775, m, iron, '', 0, 3, 0.214);
          light(a, b, 4.654, h - 0.175, 5.492, 7.522, m, iron, 'shade', 0, 3, 0.217);
        }
      } else panel(0, w, 0, 0.049, h - 0.178, m);
      if (k === 7) {
        for (let i = 1; i < 9; i++) {
          const x = i * 2.091;
          mould(x - 0.065, x + 0.065, -0.101, 0.011, 0.071, 9.175, denim);
        }
        pole(w - 0.368, -0.069, 0.127, 9.205, 0.051, iron, 8);
      }
    });
}
export function peterEast() {
  for (let i = 0; i < peterLots.length; i++) {
    const [id, h, p] = peterLots[i];
    group(labels[i]);
    if (id === 137049) {
      eventEntry(p);
      continue;
    }
    roof(id, p, h);
    if (id === 137084) peterPan(h, p);
    else if (id === 137023) southBlock(h, p);
    else queen369(h, p);
  }
  queenReturn();
}
function queen369(h, p) {
  // 2026-08-13 street photo, not the brown-brick leasing rendering.
  // The end bay is a deeper, unglazed return in front of a second door.
  const hearth = paint(0x393739, 0.0215),
    charcoal = paint(0x242327, 0.0215);
  edge(p, 0, (w) => {
    for (const [a, b] of [
      [0, 0.883],
      [2.64, 3.164],
      [6.09, 6.639],
      [9.225, w],
    ])
      B(a, 0, 0.076, b, 0.226, 3.734, hearth);
    panel(0, w, 0, 3.734, 4.651, hearth);
    for (const [a, b, low, top] of [
      [4.651, 8.114, 4.899, 6.967],
      [8.114, h - 0.177, 8.392, 10.385],
    ]) {
      panel(0, w, 0, a, low, hearth);
      panel(0, w, 0, top, b, hearth);
      for (const [l, r] of [
        [0, 0.934],
        [2.749, 3.955],
        [5.926, 7.098],
        [8.972, w],
      ])
        B(l, 0, low, r, 0.198, top, hearth);
      chamber(0.669, 9.21, low, top, -0.004, 4.714, slate, pale, pale, cream);
      for (const [l, r] of [
        [0.934, 2.749],
        [3.955, 5.926],
        [7.098, 8.972],
      ]) {
        pane(l, r, low, top, 0.169, iron, windowGlass);
        mould(l + (r - l) * 0.373, l + (r - l) * 0.381 + 0.025, 0.076, 0.197, low, top, coal);
        mould(l - 0.034, r + 0.033, -0.073, 0.189, top - 0.021, top + 0.31, coal);
        B(l + 0.188, 1.32, top - 0.239, r - 0.189, 1.375, top - 0.178, daylight);
        sill(l, r, low, coal, 0.061);
        for (let j = 0; j < 8; j++)
          mould(
            l + (j * (r - l)) / 8,
            l + ((j + 1) * (r - l)) / 8 - 0.007,
            -0.034,
            0.016,
            top + 0.318,
            top + 0.53,
            charcoal,
          );
      }
    }
    const entry = peterDoors['369A'];
    chamber(0.879, 2.649, 0.149, 3.737, 0.009, 4.342, slate, walnut, charcoal, iron);
    door('369A', coal, 2.698);
    // Separate the stair return visually from the adjacent vacant shell.
    // 369A is an internal key only, not additional address lettering.
    B(.934,entry.d+.071,.14,1.047,4.329,3.711,slate);
    B(2.497,entry.d+.072,.14,2.637,4.337,3.711,walnut);
    B(1.051,entry.d-.039,.139,2.436,entry.d+.118,.176,tin);
    for(const q of [1.027,2.422]){
      B(q<1.5?.877:2.418,.515,1.579,q<1.5?1.035:2.657,.749,2.203,slate);
      B(q-.071,.471,1.533,q+.064,.78,2.293,coal);
      B(q-.046,.454,1.594,q+.044,.48,2.225,daylight);
    }
    rod(v(1.153,1.878,1.319),v(1.153,4.167,2.873),.031,brass,7);
    for(const y of [1.921,3.127,4.089]) {
      const z=1.319+(y-1.878)*.679;
      rod(v(1.023,y,z),v(1.157,y,z),.017,brass,6);
    }
    B(1.27,2.326,3.617,2.23,2.561,3.741,daylight);
    for(let j=0;j<9;j++){
      const y=1.813+j*.267,t=.339+j*.177;
      B(1.062,y-.015,t-.021,2.483,y+.031,t+.006,maple);
    }
    pane(1.169, 2.32, 2.753, 3.696, entry.d, iron);
    B(0.882, 1.154, 0.112, 1.124, 1.309, 3.738, coal);
    B(2.384, 1.161, 0.107, 2.651, 1.302, 3.737, coal);
    pole(1.762, 0.593, 3.657, 3.73, 0.062, daylight);
    B(1.593, -0.076, 3.828, 1.992, 0.059, 3.964, cloud);
    letters('369', 1.787, -0.086, 3.894, 0.277, 0.091, coal);
    for (let j = 0; j < 9; j++) B(1.059, 1.813 + j * 0.267, 0.13, 2.485, 2.088 + j * 0.267, 0.339 + j * 0.177, cast);
    chamber(3.144, 9.272, 0.141, 3.754, 0.004, 6.286, shale, veil, pale, butter);
    door('369', iron, 2.678);
    pane(3.16, 4.611, 0.234, 2.728, 0.308, iron);
    pane(5.926, 6.116, 0.234, 2.728, 0.308, iron);
    ribbon(3.161, 6.131, 2.744, 3.731, 1, iron, 0.097, 0.315);
    floorTrim(3.126, 4.631, 0.059, 0.239, coal);
    floorTrim(6.584, 9.231, 0.042, 0.359, iron);
    pane(6.624, 9.234, 0.354, 3.727, 0.18, iron);
    for (let i = 0; i < 4; i++) {
      const x = 3.495 + 1.674 * i;
      B(x, 1.419, 3.485, x + 0.092, 5.323, 3.53, daylight);
    }
    // The photos show an unrented shell. Keep the floor and partitioning,
    // without importing the proposed tenant or the rendering's fixtures.
    B(3.387, 5.223, 0.15, 4.983, 6.275, 3.711, cloud);
    B(3.552, 5.15, 0.166, 4.616, 5.243, 2.722, walnut);
    B(7.454, 5.731, 1.264, 8.915, 6.248, 1.783, butter);
    // Vacant 369. Fit out the return, ceiling tracks and service riser
    // behind the west window. No assumed tenant or product displays.
    B(9.031,.425,.182,9.149,5.968,.273,walnut);
    B(6.181,.279,.153,6.552,1.067,3.741,cast);
    B(6.105,1.032,.164,6.596,1.159,3.641,pale);
    B(8.566,3.139,.156,9.251,4.031,3.722,cloud);
    for(const y of [1.051,2.465,3.864,5.259]){
      B(6.548,y,3.294,9.034,y+.044,3.351,iron);
      for(const p of [6.947,8.743]){
        B(p-.021,y+.011,3.123,p+.017,y+.038,3.293,iron);
        pole(p,y+.016,3.031,3.148,.071,coal,8);
        pole(p,y+.016,3.017,3.036,.057,daylight,8);
      }
    }
    B(8.682,3.081,.719,9.171,3.159,1.802,slate);
    B(8.727,3.069,.774,9.122,3.082,1.763,pale);
    B(9.021,3.042,1.159,9.066,3.076,1.287,coal);
    for(const x of [7.213,8.137,8.973])
      B(x,.241,.143,x+.013,3.089,.158,cast);
    for (let j = 0; j < 3; j++) B(6.457, 4.443 + j * 0.474, 0.15, 6.754, 4.84 + j * 0.474, 3.689, cast);
  });
  for (const k of [1, 3])
    edge(p, k, (w) => {
      panel(0, w, 0, 0.058, h - 0.184, charcoal);
      for (let j = 1; j < 6; j++) mould(j * 4.701 - 0.044, j * 4.701 + 0.043, -0.009, 0.014, 0.152, h - 0.188, hearth);
    });
  edge(p, 2, (w) => {
    for (let j = 0; j < 3; j++) {
      const l = (j * w) / 3,
        r = l + w / 3;
      light(l, r, 0.049, 4.363, 1.697, 3.373, hearth, coal, '', 0, 2);
      light(l, r, 4.363, 8.031, 4.994, 7.166, hearth, coal, 'office', 0, 2);
      light(l, r, 8.031, h - 0.177, 8.637, 10.673, hearth, coal, '', 0, 2);
    }
  });
}
