// ERA photographs of the attic and square pier caps, pp. 100–102.
// The symmetrical stone curls are a relief study of the photographed motif.
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { B, quad, rod, face, PI } from '../core/geometry.js';
import { glazing, upperPane } from './interiors.js';
import { shade, limestone, highlight } from './trail-hall-portico.js';

const carved = new M(0xd2c9be, 0.0212);
const recess = new M(0x777064, 0.0212);
const oldGlass = new M(0x393c42, 0.239);

// A tapered stone scroll rises from the plane and curls down into the eye.
function tendril(side, top) {
  const sign = top ? 1 : -1;
  const centre = top ? 0.446 : 0.394;
  const at = (t, d) => {
    const a = t * PI * (top ? 2.95 : 2.2) - 0.142;
    const r = (1 - t) * 0.204 + 0.032 + d * (1 - t * 0.75);
    return new V(side * (centre + Math.cos(a) * r), -0.281 + d * 0.043 - 0.028 * t, sign * (0.441 + Math.sin(a) * r));
  };
  const back = Y.scale(0.148);
  for (let j = 0; j < 16; ++j) {
    const a = at(j / 16, 0),
      b = at(j / 16, 0.096);
    const c = at((j + 1) / 16, 0.096),
      d = at((j + 1) / 16, 0);
    const winding = (...points) => (side * sign === 1 ? points : points.reverse());
    quad(...winding(a, b, c, d), highlight);
    quad(...winding(d, a, a.add(back), d.add(back)), shade);
    quad(...winding(b, b.add(back), c.add(back), c), carved);
  }
  const c = new V(side * centre, -0.303, sign * 0.441);
  rod(c.add(back), c, 0.051, highlight, 7);
}

export function escutcheon(oculus) {
  // Square corners on the tablet, round daylight opening through its centre.
  const at = (j, r, y) => {
    const a = (j * PI) / 12;
    const x = Math.cos(a),
      z = Math.sin(a);
    return new V(r * x, y, r * z);
  };
  const corner = (j) => {
    const a = at(j, 1, 0);
    const r = Math.max(Math.abs(a.x) / 0.971, Math.abs(a.z) / 0.807);
    return at(j, 1 / r, -0.171);
  };
  for (let j = 0; j < 24; ++j) {
    const a = at(j, 0.403, -0.174),
      b = at(j + 1, 0.403, -0.174);
    const c = corner(j + 1),
      d = corner(j);
    quad(a, d, c, b, carved);
    quad(d, d.add(Y.scale(0.251)), c.add(Y.scale(0.251)), c, limestone);
    quad(a, b, b.add(Y.scale(0.343)), a.add(Y.scale(0.343)), shade);
    const p = at(j, 0.383, -0.228),
      q = at(j + 1, 0.383, -0.228);
    quad(p, at(j, 0.437, -0.228), at(j + 1, 0.437, -0.228), q, highlight);
    quad(a, p, q, b, carved);
    if (!oculus) continue;
    quad(at(j, 0.406, 0.085), at(j + 1, 0.406, 0.085), new V(0, 0.085), new V(0, 0.085), glazing(upperPane));
  }
  if (oculus) {
    face(new V(-0.499, 0.488, -0.509), X.scale(0.998), Z.scale(1.018), oldGlass);
    B(-0.019, 0.023, -0.421, 0.019, 0.088, 0.421, shade);
    B(-0.412, 0.023, -0.019, 0.412, 0.088, 0.019, shade);
  } else {
    B(-0.411, -0.223, -0.528, 0.411, -0.101, 0.585, recess);
    B(-0.369, -0.253, -0.459, 0.369, -0.203, 0.552, carved);
    B(-0.292, -0.263, -0.557, 0.292, -0.181, -0.398, limestone);
  }
  for (const s of [-1, 1]) {
    tendril(s, true);
    tendril(s, false);
    for (let i = 0; i < 10; i++) {
      const a = (i - 5) / 5,
        b = (i - 4) / 5;
      const p = (t, w) => new V(s * (0.747 - 0.128 * t * t + w), -0.27, t * 0.498);
      const u = p(a, -0.062),
        v = p(a, 0.066),
        w = p(b, 0.066),
        z = p(b, -0.062);
      const winding = (...points) => (s === 1 ? points : points.reverse());
      quad(...winding(u, v, w, z), limestone);
      quad(...winding(z, u, u.add(Y.scale(0.117)), z.add(Y.scale(0.117))), shade);
      quad(...winding(v, v.add(Y.scale(0.117)), w.add(Y.scale(0.117)), w), carved);
    }
    for (const t of [-1, 1]) {
      const p = new V(s * 0.85, -0.152, t * 0.68);
      rod(p, p.sub(Y.scale(0.109)), 0.068, limestone, 8, 0.025);
    }
  }
  B(-0.143, -0.289, 0.472, 0.143, -0.131, 0.706, limestone);
  B(-0.165, -0.317, 0.635, 0.165, -0.115, 0.725, highlight);
  B(-0.087, -0.308, -0.641, 0.087, -0.12, -0.461, shade);
}
