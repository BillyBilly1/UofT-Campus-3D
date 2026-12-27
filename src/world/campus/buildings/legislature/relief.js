// Credit Valley sandstone, porch and north library. Carving silhouettes
// follow TOBuilt OntarioLegislature2, 4 and 5. The relief is interpreted:
// no lettering or heraldic charges have been guessed from the photos.
import { V } from '../../../../engine/geometry/math.js';
import { M } from '../../../../engine/geometry/context.js';
import { B, pole, rod } from '../../core/geometry.js';
import { bead, cast, cord } from '../../landscape/queens/grounds.js';
import { brown, cut, trim, shadow, sides, mould, bronze, panel } from './stone.js';
const honed = new M(0xbe9782, 0.0212);
const flute = new M(0x674235, 0.0212);
function leaf(x, y, z, dx, dz, w) {
  const a = new V(x, y, z),
    b = new V(x + dx * 0.68, y - 0.11, z + dz * 0.51),
    c = new V(x + dx, y - 0.036, z + dz);
  rod(a, b, w * 0.212, trim, 6, w);
  rod(b, c, w, cut, 6, w * 0.113);
  rod(a.add(new V(0, -0.038, 0)), b.add(new V(0, -w, 0)), 0.019, honed, 4);
}
function mask(x, y, z, s) {
  const stone = (a, b, c, r, d, h, m = cut) => bead(x + a * s, y + b * s, z + c * s, r * s, d * s, h * s, m, 7);
  stone(0, 0, 0, 0.382, 0.315, 0.431, trim);
  stone(0, -0.217, -0.211, 0.227, 0.211, 0.233);
  for (const side of sides) {
    stone(side * 0.164, -0.297, -0.193, 0.146, 0.126, 0.128);
    stone(side * 0.145, -0.293, 0.067, 0.068, 0.043, 0.046, flute);
    stone(side * 0.313, -0.063, 0.263, 0.113, 0.122, 0.155, cut);
    rod(
      new V(x + side * 0.046 * s, y - 0.348 * s, z + 0.139 * s),
      new V(x + side * 0.309 * s, y - 0.221 * s, z + 0.203 * s),
      0.073 * s,
      cut,
      6,
      0.036 * s,
    );
    for (let j = 0; j < 5; j++)
      leaf(
        x + side * 0.312 * s,
        y - 0.043 * s,
        z + (0.252 - j * 0.138) * s,
        side * (0.196 - 0.019 * j) * s,
        -0.237 * s,
        0.089 * s,
      );
  }
  stone(0, -0.432, -0.079, 0.112, 0.096, 0.087, shadow);
  stone(0, -0.29, -0.337, 0.152, 0.135, 0.054, brown);
}
export function bosses(y) {
  for (const s of sides) {
    const x = 3.776 * s;
    mask(x, y - 0.412, 7.088, 1.163);
    for (let k = 0; k < 4; k++) {
      for (const t of sides) leaf(x, y - 0.192, 5.289 + k * 0.327, t * 0.158, 0.348, 0.088);
    }
    B(x - 0.513, y - 0.586, 7.495, x + 0.513, y - 0.042, 7.662, trim);
    for (let j = 0; j < 7; j++) {
      const a = (j - 3) * 0.153;
      bead(x + a, y - 0.599, 7.621, 0.069, 0.083, 0.095, cut, 6);
    }
    // Enriched springing blocks; fluted inner order inside the wider arch ring.
    for (let j = -8; j <= 8; j++) leaf(x + j * 0.119, y - 0.435, 4.789, j % 2 ? 0.051 : -0.056, 0.226, 0.079);
    for (const t of [3.785, 10.09]) {
      const a = t * s;
      pole(a, -5.271, 1.53, 1.873, 0.419, trim, 12);
      pole(a, -5.271, 1.873, 1.982, 0.496, cut, 12, 0.403);
      bead(a, -5.271, 2.347, 0.459, 0.459, 0.48, trim, 14);
      for (let k = 0; k < 10; k++) {
        const u = (k * Math.PI) / 5;
        const pr = (r, z) => [a + Math.cos(u) * r, -5.271 + Math.sin(u) * r, z];
        cord([pr(0.308, 2.058), pr(0.483, 2.311), pr(0.434, 2.526), pr(0.241, 2.759)], cut, 0.047, 5);
      }
      pole(a, -5.271, 2.726, 2.836, 0.183, cut, 9, 0.092);
    }
  }
}
export function shield(y) {
  // Tapering shield in front of the archivolt, with opposed foliage and
  // sculpted corner figures on either end of the upper loggia.
  cast(
    [
      [0, y - 0.567, 5.725, 0.141, 0.066],
      [0, y - 0.562, 6.027, 0.52, 0.142],
      [0, y - 0.546, 6.902, 0.636, 0.143],
      [0, y - 0.502, 7.086, 0.533, 0.186],
    ],
    trim,
    12,
  );
  for (const s of sides) {
    cord(
      [
        [0, y - 0.648, 5.731],
        [s * 0.546, y - 0.682, 6.064],
        [s * 0.66, y - 0.675, 6.975],
        [0, y - 0.677, 7.097],
      ],
      cut,
      0.048,
      6,
    );
    cord(
      [
        [s * 0.458, y - 0.356, 7.271],
        [s * 0.847, y - 0.403, 6.682],
        [s * 1.237, y - 0.266, 6.179],
        [s * 1.773, y - 0.209, 5.921],
      ],
      cut,
      0.134,
      7,
    );
    for (let j = 0; j < 7; j++) {
      const x = s * (0.638 + 0.142 * j),
        z = 6.856 - 0.161 * j;
      leaf(x, y - 0.371, z, s * 0.398, 0.125, 0.123);
      leaf(x, y - 0.339, z, s * 0.212, -0.322, 0.105);
    }
    const x = s * 2.611;
    B(x - 0.394, y - 0.43, 7.136, x + 0.394, y + 0.572, 8.244, brown);
    cast(
      [
        [x, y - 0.11, 8.071, 0.372, 0.438],
        [x, y + 0.02, 8.847, 0.426, 0.526],
        [x, y - 0.127, 9.323, 0.344, 0.431],
      ],
      trim,
      10,
    );
    mask(x, y - 0.345, 9.449, 0.853);
    for (const j of sides) {
      const t = x + j * 0.227;
      rod(new V(t, y - 0.441, 8.232), new V(t, y - 0.327, 9.015), 0.109, cut, 7, 0.159);
      bead(t, y - 0.483, 8.241, 0.137, 0.202, 0.112, cut);
    }
  }
  B(-0.492, y - 0.701, 7.096, 0.492, y - 0.273, 7.313, cut);
  for (let i = -2; i <= 2; i++) pole(i * 0.205, y - 0.536, 7.306, 7.583 - 0.03 * Math.abs(i), 0.096, trim, 6, 0.031);
  for (let k = 0; k < 2; k++)
    for (let i = -1; i <= 1; i++) leaf(i * 0.257, y - 0.713, 6.118 + 0.435 * k, i * 0.042, 0.348, 0.096);
}
export function oak(z, y) {
  const wood = new M(0x975932, 0.0218),
    dark = new M(0x63321e, 0.0218),
    brass = new M(0xb58745, 0.57);
  for (const s of sides) {
    const x = 0.621 * s;
    B(x - 0.573, y - 0.21, z + 0.011, x + 0.573, y - 0.133, z + 2.826, wood);
    for (const dx of [-0.237, 0.237])
      for (const [a, b] of [
        [0.186, 0.676],
        [0.799, 2.581],
      ]) {
        B(x + dx - 0.203, y - 0.234, z + a, x + dx + 0.203, y - 0.207, z + b, dark);
        B(x + dx - 0.157, y - 0.251, z + a + 0.042, x + dx + 0.157, y - 0.224, z + b - 0.049, wood);
      }
    const handle = 0.159 * s;
    pole(handle, y - 0.376, z + 0.959, z + 1.678, 0.032, brass, 7);
    for (const t of [0.961, 1.676])
      rod(new V(handle, y - 0.191, z + t), new V(handle, y - 0.372, z + t), 0.042, brass, 6);
  }
}
