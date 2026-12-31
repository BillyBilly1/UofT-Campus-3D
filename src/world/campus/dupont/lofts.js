// Madison Avenue Lofts, former Toronto Hydro warehouse. The five high
// industrial window bands, stepped corner piers, recessed loggias and
// cylindrical entry were checked against both corner views, and the roof
// was located on the city orthophoto. Interior partitions are illustrative.
import {
  B,
  M,
  X,
  Y,
  Z,
  v,
  quad,
  place,
  panel,
  group,
  plate,
  perimeter,
  side,
  under,
  pipe,
  rod,
  line,
  glazing,
  zinc,
  cream,
  brass,
  lamp,
  stone,
  oak,
  iron,
  ink,
  lead,
} from '../spadina-link/detail.js';
import { connection, doorPaths } from '../spadina-north/walks.js';
import { border, species } from '../spadina-north/gardens-detail.js';
import { concrete, soil } from '../spadina-north/parts.js';
import { northCourt } from './macpherson-rings.js';

const porcelain = new M(0xc3bcae, 0.0216),
  whiteBrick = new M(0xc7c2b6, 0.0215),
  enamel = new M(0x2c5554, 0.383),
  viridian = new M(0x477579, 0.384),
  smoke = new M(0x4e6064, 0.379),
  anodized = new M(0xb3b6b7, 0.466),
  glass = glazing(-7),
  rail = glazing(-8);
export function reveal(a, b, z, t, d, m, back) {
  panel(a, b, d, z, t, back);
  side(a, 0, d, z, t, m);
  side(b, 0, d, z, t, m, true);
  under(a, b, 0, d, z, m);
  under(a, b, 0, d, t, m, true);
}
// A single pane covers the actual factory opening; the extruded corner
// post and sash returns sit between the two faces of its reveal.
export function grid(a, b, z, t, c, r, m, back, d = 1.024) {
  reveal(a, b, z, t, d, m, back);
  panel(a, b, 0.134, z, t, glass);
  for (const x of [a, b - 0.057]) B(x, 0.025, z, x + 0.057, 0.162, t, m);
  for (let k = 1; k < c; k++) {
    const u = a + ((b - a) * k) / c;
    panel(u - 0.029, u + 0.031, 0.045, z, t, m);
    side(u - 0.029, 0.045, 0.156, z, t, m, true);
    side(u + 0.031, 0.045, 0.156, z, t, m);
  }
  for (let j = 0; j <= r; j++) {
    const h = z + 0.031 + ((t - z - 0.062) * j) / r;
    panel(a, b, 0.04, h - 0.03, h + 0.03, m);
    under(a, b, 0.04, 0.147, h - 0.03, m, true);
  }
}
function lobbyDoor(x, w, z, t) {
  const l = x - w / 2,
    r = x + w / 2;
  grid(l, r, z, t, 2, 1, anodized, lead, 2.541);
  for (const p of [x - 0.142, x + 0.142]) {
    pipe(p, -0.03, z + 0.801, z + 1.486, 0.021, zinc, 6);
    for (const u of [z + 0.849, z + 1.438]) B(p - 0.018, -0.044, u, p + 0.019, 0.159, u + 0.033, zinc);
  }
  B(l, 0.011, z, r, 0.171, z + 0.169, iron);
  B(l - 0.017, -0.178, z - 0.093, r + 0.017, 0.281, z + 0.018, stone);
  B(l + 0.126, 1.578, z + 0.041, r - 0.116, 2.087, z + 0.831, oak);
  B(l + 0.045, 1.518, z + 0.811, r - 0.05, 2.128, z + 0.891, stone);
  B(x - 0.467, 0.657, t - 0.121, x + 0.467, 1.324, t - 0.044, lamp);
}
export function walk(id, i, x, w, d = 0.125) {
  const ring = northCourt[id][1],
    p = v(...ring[i]),
    u = v(...ring[(i + 1) % ring.length])
      .sub(p)
      .unit();
  if (id === 356499 && i === 0) {
    // Kendal bends east before this door. Continue the pedestrian apron
    // south of the carriageway and join the west sidewalk at the bend.
    doorPaths.push({
      id,
      entry: p.add(u.scale(x)),
      k: Z.cross(u),
      width: w,
      yStart: d,
      road: 'Kendal Ave Campus',
      d: 3.185,
      bend: 0,
    });
    B(x - w / 2, -3.317, 0.088, x + w / 2, -0.024, 0.177, concrete);
  } else connection(id, p, Z.cross(u), x, w, d, 0.177, concrete);
}
function loftEntry(w) {
  const x = w / 2;
  panel(0, 1.662, 0, 0.061, 9.672, porcelain);
  panel(w - 1.662, w, 0, 0.061, 9.672, porcelain);
  B(1.662, -1.729, 0.106, w - 1.662, 0.06, 0.197, stone);
  for (const s of [-1, 1]) {
    const l = s < 0 ? 1.662 : x,
      b = s < 0 ? x : w - 1.662,
      m = x + s * 2.194;
    panel(l, m - 0.998, 0, 0.114, 2.782, viridian);
    panel(m + 0.998, b, 0, 0.114, 2.782, viridian);
    lobbyDoor(m, 1.996, 0.194, 2.782);
    grid(l, b, 2.782, 4.667, 5, 2, enamel, smoke);
    panel(l, b, 0, 4.667, 5.436, whiteBrick);
    grid(l, b, 5.436, 8.824, 5, 3, enamel, smoke);
    panel(l, b, 0, 8.824, 9.672, porcelain);
    walk(358468, 25, m, 2.753, 1.679);
    B(m - 1.322, -3.818, 0.063, m + 1.322, -3.794, 0.182, lead);
  }
  // The canopy has a shallow folded edge, two slim posts and the
  // silver central drum, which is also the surface of the street number.
  for (const [p, r] of [
    [1.947, 0.231],
    [x, 1.127],
    [w - 1.947, 0.231],
  ]) {
    pipe(p, -0.487, 0.115, 9.679, r, anodized, r > 1 ? 22 : 9);
    for (const h of [0.364, 2.969, 5.719, 8.99])
      pipe(p, -0.487, h, h + 0.048, r + 0.009, zinc, r > 1 ? 22 : 9);
  }
  for (let j = 0; j < 8; j++) {
    const pt = (k, z) =>
      v(x + (k - 4) * 1.132, -2.611 + (k - 4) ** 2 * 0.047, 3.888 + z + (k - 4) ** 2 * 0.021);
    const a = pt(j, 0),
      b = pt(j + 1, 0),
      c = pt(j + 1, 0.242),
      d = pt(j, 0.242),
      u = v(a.x, 0.006, 4.139),
      t = v(b.x, 0.006, 4.139);
    quad(a, b, c, d, anodized);
    quad(d, c, t, u, zinc);
    quad(a, u, t, b, lead);
  }
  B(x - 0.491, -1.647, 3.194, x + 0.492, -1.488, 3.673, anodized);
  line('380', x, -1.653, 3.312, 0.631, 0.228, ink, 1, 0.012);
}
const stories = [
  [0.127, 5.273],
  [5.273, 9.672],
  [9.672, 14.188],
  [14.188, 18.56],
  [18.56, 23.62],
];
function mainBay(l, b, j, balcony, div, cornerGlass, shade) {
  const [s, t] = stories[j];
  const z = s + (j ? 0.196 : 0.581),
    h = t - (j === 4 ? 1.318 : 0.864);
  const left = l + (cornerGlass === -1 ? 0.038 : 0.443),
    right = b - (cornerGlass === 1 ? 0.038 : 0.443);
  panel(l, left, 0, s, t, porcelain);
  panel(right, b, 0, s, t, porcelain);
  panel(left, right, 0, s, z, whiteBrick);
  panel(left, right, 0, h, t, whiteBrick);
  const d = balcony ? 1.402 : 0;
  if (d) {
    side(left, 0, d, z, h, porcelain);
    side(right, 0, d, z, h, porcelain, true);
    under(left, right, 0, d, z, concrete);
    under(left, right, 0, d, h, stone, true);
    panel(left, right, 0.086, z + 0.037, z + 1.011, rail);
    B(left, 0.032, z + 0.998, right, 0.131, z + 1.042, zinc);
    for (let u = left + 0.151; u < right; u += 1.897)
      B(u - 0.016, 0.036, z, u + 0.017, 0.142, z + 1.039, iron);
    B(left + 0.273, 0.638, z, right - 0.354, 0.953, z + 0.324, lead);
  }
  place(v(0, d, 0), X, () => {
    grid(left, right, z, h, div, j ? 4 : 5, enamel, j ? viridian : smoke);
    if (shade) panel(left + 0.088, right - 0.087, 0.452, h - shade, h - 0.063, cream);
    if (!j) {
      B(left + 0.22, 0.744, z + 0.092, right - 0.238, 0.939, z + 0.447, oak);
      B(left + 0.177, 0.716, z + 0.449, right - 0.186, 0.971, z + 0.524, stone);
      for (let u = left + 0.667; u < right - 0.171; u += 1.413)
        B(u - 0.037, 0.431, h - 0.491, u + 0.033, 0.892, h - 0.395, lamp);
    }
  });
}
function steppedPost(x, h) {
  B(x - 0.221, -0.204, 0.094, x + 0.222, 0.209, h + 0.381, porcelain);
  B(x - 0.161, -0.178, h + 0.377, x + 0.158, 0.221, h + 0.627, whiteBrick);
  B(x - 0.095, -0.134, h + 0.621, x + 0.097, 0.15, h + 0.789, porcelain);
}
function loftFace(w, i, h) {
  if (w < 1.229) {
    panel(0, w, 0, 0.078, h, porcelain);
    return;
  }
  if (i === 25) loftEntry(w);
  const loggia = [18, 23, 26, 30].includes(i),
    corners = [0, 4, 15, 20, 21, 28, 29].includes(i);
  const width = loggia ? (w < 20 ? 1 : w < 30 ? 2 : 5) : w > 35 ? 6 : w > 18 ? 3 : 1;
  for (let j = i === 25 ? 2 : 0; j < 5; j++) {
    if (i === 25) {
      mainBay(0, 2.674, j, false, 2, 0, 0);
      mainBay(2.674, w - 2.674, j, false, 9, 0, 0);
      mainBay(w - 2.674, w, j, false, 2, 0, 0);
    } else if (corners) {
      const left = [0, 20, 28].includes(i),
        a = left ? 2.817 : w - 2.817;
      mainBay(0, a, j, false, left ? 2 : 5, left ? 0 : -1, j === 2 ? 0.468 : 0);
      mainBay(a, w, j, false, left ? 5 : 2, left ? 1 : 0, 0);
    } else {
      for (let k = 0; k < width; k++) {
        const l = (w * k) / width,
          b = (w * (k + 1)) / width;
        mainBay(l, b, j, loggia && j > 0, Math.max(2, Math.floor((b - l) / 1.119)), 0, 0);
      }
    }
  }
  if (corners || i === 25) {
    const x =
      i === 25 ? [0.322, w - 0.328] : [0, 20, 28].includes(i) ? [0.276, 2.819] : [w - 2.819, w - 0.276];
    for (const p of x) steppedPost(p, h);
  }
  B(0, -0.042, h - 0.102, w, 0.217, h + 0.094, stone);
}
export function lofts() {
  const [h, r] = northCourt[358468];
  group('麦克弗森大道 · Madison Avenue Lofts / 380 Macpherson');
  perimeter(r, (w, i) => loftFace(w, i, h));
  plate(r, h, concrete);
  // Rooftop stair and former industrial lift cores, the set-back
  // mechanical penthouse and the two circular corner drums.
  B(239.08, 1706.181, h - 0.04, 307.154, 1718.933, h + 0.208, stone);
  B(278.82, 1717.34, h - 0.05, 306.99, 1766.94, h + 0.217, stone);
  B(263.143, 1708.784, h + 0.191, 281.712, 1717.51, h + 1.823, cream);
  B(262.918, 1708.639, h + 1.818, 281.949, 1717.641, h + 1.934, zinc);
  for (const [x, y, l, d] of [
    [239.814, 1726.437, 4.861, 4.802],
    [282.554, 1736.291, 12.727, 3.419],
    [285.857, 1757.823, 8.217, 5.533],
    [297.781, 1722.551, 6.111, 4.301],
  ]) {
    B(x, y, h, x + l, y + d, h + 1.367, stone);
    B(x - 0.129, y - 0.102, h + 1.351, x + l + 0.128, y + d + 0.094, h + 1.493, lead);
  }
  for (const [x, y] of [
    [237.271, 1706.383],
    [307.694, 1706.831],
    [238.756, 1731.629],
  ]) {
    pipe(x, y, h - 0.019, h + 1.935, 1.896, stone, 18);
    pipe(x, y, h + 1.923, h + 2.121, 2.034, zinc, 18);
  }
  for (const [l, b] of [
    [234.443, 265.235],
    [280.259, 311.539],
  ]) {
    B(l, 1699.387, 0.121, b, 1700.151, 0.207, soil);
    border([l + 0.13, 1699.706], [b - 0.113, 1699.706], species.Box, 1.397, 1.267, 0.817, 0.207);
  }
  B(228.946, 1738.172, 0.062, 261.775, 1742.358, 0.168, concrete);
  B(245.229, 1741.58, 0.067, 258.663, 1773.935, 0.161, concrete);
  for (let y = 1745.735; y <= 1772; y += 3.2) B(245.522, y, 0.152, 249.925, y + 0.121, 0.169, cream);
  B(260.125, 1742.936, 0.101, 265.01, 1773.45, 0.174, soil);
  border([261.13, 1743.704], [262.735, 1772.268], species.Yew, 1.862, 1.961, 1.758, 0.174);
}
