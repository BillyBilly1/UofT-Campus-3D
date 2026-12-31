// West Annex Heritage Project, 2022, pp.90,234. The continuous hipped
// porch is enclosed on the east by the five white lights. On the west
// the same roof shelters the steps to a green, round-headed door.
import {
  B,
  M,
  quad,
  tri,
  span,
  perimeter,
  v,
  Z,
  rod,
  sash,
  panel,
  plate,
  lights,
  inscription,
  cream,
  iron,
  stone,
  sill,
  oak,
  white,
  band,
  moss,
  brass,
  lamp,
  lead,
  russet,
  shingles,
} from './parts.js';
import { block } from '../../../engine/geometry/context.js';
import { fanlight, coursedPlinth } from './joinery.js';
import { pitched } from './roofs.js';
import { connection } from './walks.js';
import { border, species } from './gardens-detail.js';
const leaf = new M(0x788778, 0.32),
  brown = new M(0x8d5943, 0.0215),
  eaves = 6.104;
function upper(w) {
  let start = 0;
  for (const x of [1.914, 4.489]) {
    const l = x - 0.739,
      r = x + 0.739;
    panel(start, l, 0, 3.589, eaves, brown);
    panel(l, r, 0, 3.589, 4.113, brown);
    panel(l, r, 0, 5.651, eaves, brown);
    sash(l, r, 0, 4.113, 5.651, 2, white, true);
    panel(l, r, 0.032, 5.038, 5.091, white);
    B(x - 0.043, -0.056, 4.092, x + 0.043, 0.097, 5.691, white);
    start = r;
  }
  panel(start, w, 0, 3.589, eaves, brown);
  B(-0.037, -0.186, 5.93, w + 0.072, 0.013, eaves, lead);
}
function leafAndStairs(x, z, base, k) {
  const r = 0.546,
    b = z + 1.862,
    l = x - r,
    u = x + r,
    d = 1.123;
  B(l, 0.109, z, u, 0.198, b, leaf);
  for (const q of [x - 0.241, x + 0.241]) {
    for (const [a, t] of [
      [0.192, 1.033],
      [1.19, 1.616],
    ]) {
      B(q - 0.207, 0.091, z + a, q + 0.207, 0.12, z + t, white);
      B(q - 0.156, 0.069, z + a + 0.046, q + 0.156, 0.103, z + t - 0.046, leaf);
    }
  }
  for (const u of [l, x + r]) {
    B(u - 0.043, -0.078, z, u + 0.043, 0.148, b, white);
    B(u - 0.098, -0.132, z, u + 0.098, 0.116, z + 0.236, sill);
  }
  B(x + 0.339, 0.022, z + 0.908, x + 0.413, 0.111, z + 1.19, brass);
  B(x - 0.077, -0.021, z + 1.066, x + 0.077, 0.117, z + 1.106, brass);
  fanlight(x, r, b, 0.452, 3.598, brown, white, 0.133, 5);
  B(l - 0.534, -0.128, z + 1.458, l - 0.343, 0.018, z + 1.734, iron);
  B(l - 0.508, -0.172, z + 1.477, l - 0.369, -0.121, z + 1.699, lamp);
  B(l - 0.513, -0.039, z + 0.927, l - 0.328, 0.018, z + 1.127, oak);
  inscription('4', l - 0.465, -0.051, z + 0.956, 0.104, 0.124, white);
  const width = 2.056;
  B(x - width * 0.5, -d, 0.104, x + width * 0.5, 0.115, z, stone);
  for (let j = 0; j < 4; j++) {
    const y = -d - (j + 1) * 0.288,
      h = z - 0.158 * (j + 1);
    B(x - width * 0.5, y, 0.117, x + width * 0.5, y + 0.29, h, band);
    B(x - width * 0.5 - 0.03, y - 0.017, h - 0.047, x + width * 0.5 + 0.03, y + 0.056, h, stone);
  }
  for (const s of [-1, 1]) {
    const a = x + s * 0.966;
    for (let i = 0; i <= 8; i++) {
      const y = -d - 0.144 * i,
        h = z - 0.079 * i,
        dx = i === 8 || i === 0 ? 0.054 : 0.019;
      B(a - dx, y - dx, h - 0.196, a + dx, y + dx, h + 0.887, white);
    }
    B(a - 0.059, -1.191, z + 0.802, a + 0.059, 0.03, z + 0.899, white);
    for (const h of [0.176, 0.848]) rod(v(a, -d, z + h), v(a, -d - 1.153, z + h - 0.632), 0.043, white, 4);
  }
  connection(358027, base, k, x, 1.857, 2.254, 0.182);
  const at = (u, y) => base.add(v(k.y, -k.x).scale(u)).add(k.scale(y));
  const a = at(x - 0.992, -2.267),
    b0 = at(x + 0.992, 0.031);
  block(a.x, a.y, b0.x, b0.y);
}
function porch(w, p) {
  const a = v(...p[5]),
    k = Z.cross(
      v(...p[0])
        .sub(a)
        .unit(),
    ),
    x = w * 0.735;
  upper(w);
  panel(0, 0.387, 0, 0.131, 3.602, brown);
  panel(3.627, x - 0.546, 0, 0.131, 3.602, brown);
  panel(0.387, 3.627, 0, 0.091, 1.2, brown);
  panel(0.387, 3.627, 0, 3.034, 3.602, brown);
  panel(x + 0.546, w - 0.758, 0, 0.097, 3.602, brown);
  panel(w - 0.758, w - 0.173, 0, 0.089, 2.116, brown);
  panel(w - 0.758, w - 0.173, 0, 2.987, 3.602, brown);
  panel(w - 0.173, w, 0, 0.074, 3.602, brown);
  lights(w - 0.758, w - 0.173, 2.116, 2.987, 1, white);
  B(w - 0.809, -0.126, 2.05, w - 0.087, 0.098, 2.116, white);
  leafAndStairs(x, 0.963, a, k);
  B(0.207, -1.257, 0.098, 3.771, 0.038, 1.247, band);
  B(0.138, -1.343, 1.18, 3.859, 0.071, 1.281, sill);
  coursedPlinth(0.181, 3.782, -1.265, 0.18, 1.173, stone, 5, 0.754);
  B(0.18, -1.223, 3.052, 3.809, 0.062, 3.25, iron);
  const q = a.add(v(k.y, -k.x).scale(0.197)).sub(k.scale(1.259)),
    r = a.add(v(k.y, -k.x).scale(3.772));
  block(q.x, q.y, r.x, r.y);
  for (const [a, b, n] of [
    [[0.209, 0], [0.21, -1.193], 2],
    [[0.21, -1.193], [3.729, -1.193], 5],
    [[3.729, -1.193], [3.729, 0.009], 2],
  ]) {
    span(a, b, (d) => {
      lights(0, d, 1.262, 3.091, n, white, 0, 1.447);
      for (let j = 0; j <= n; j++) {
        const x = (d * j) / n;
        B(x - 0.061, -0.079, 1.203, x + 0.061, 0.082, 3.096, white);
      }
      B(-0.018, -0.041, 2.662, d + 0.017, 0.061, 2.728, cream);
    });
  }
  B(-0.082, -1.501, 3.102, w + 0.112, 0.066, 3.291, lead);
  B(-0.086, -1.53, 3.206, w + 0.119, -1.404, 3.309, iron);
  const l = v(-0.081, -1.496, 3.285),
    b = v(w + 0.117, -1.496, 3.285),
    c = v(w - 0.73, 0.062, 3.937),
    u = v(0.791, 0.061, 3.937);
  quad(l, b, c, u, shingles);
  tri(l, u, v(l.x, 0.061, l.z), shingles);
  tri(b, v(b.x, 0.061, b.z), c, shingles);
  for (const u of [0.103, w - 0.153]) {
    B(u - 0.05, -1.479, 2.989, u + 0.05, 0.053, 3.139, white);
    rod(v(u, -1.274, 3.081), v(u, 0.038, 2.219), 0.051, white, 4);
  }
}
export function kendal4(p, side) {
  perimeter(p, (w, i) => {
    if (i === 5) return porch(w, p);
    side(w, eaves, 2, brown, i === 1, false, white);
  });
  plate(p, eaves, shingles);
  pitched(358027, p, eaves, 1.867, shingles, brown, lead);
  // The driveway occupies the door half. The opposite edge is the
  // low stone planter visible from the Kendal bend.
  B(72.39, 1040.011, 0.106, 75.449, 1044.173, 0.17, stone);
  B(75.944, 1042.664, 0.108, 78.517, 1043.897, 0.378, band);
  B(75.872, 1042.601, 0.367, 78.602, 1043.956, 0.443, stone);
  border([76.147, 1043.253], [78.33, 1043.253], species.Hosta, 0.56, 0.754, 0.824, 0.441);
}
