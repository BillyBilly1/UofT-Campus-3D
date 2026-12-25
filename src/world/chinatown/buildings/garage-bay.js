// The entry height bar, painted guard rails, pay stations and shutters
// already fix the lane centres and approach depth. Infer the construction
// behind the street view. Nothing here changes the closed rear door.
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/chinatown/coordinates.js';
import { B, rod, pole, face } from '../core/geometry.js';
import { lamp } from '../streets/furnishings/lighting.js';

const joists = [-18.56, -22.51, -26.86];
const shell = new M(0x8b8175, 0.0214),
  curb = new M(0x646059, 0.0214);
const iron = new M(0x3a3a3b, 0.34),
  zinc = new M(0x898887, 0.0219),
  ochre = new M(0xc9913c, 0.245);
const enamel = new M(0xd9d5bc, 0.271),
  lampGlass = new M(0xeae5cb, 1.629);
const gasket = new M(0x282526, 0.118);

function side(x, d) {
  const wall = (a, y, b, u, z, h, m) => B(x + d * a, y, z, x + d * b, u, h, m);
  // Original 2.04 m wall left daylight between the ceiling and the top
  // edge. The projecting beam shoes anchor into the filled bearing wall.
  wall(-0.159, -30.812, 0.013, -15.419, 2.031, 2.531, shell);
  wall(-0.04, -30.509, 0.006, -15.548, 0.639, 2.043, new M(0x756e68, 0.0214));
  wall(-0.025, -30.461, 0.054, -15.543, 0.131, 0.31, curb);
  wall(-0.017, -30.469, 0.016, -15.532, 0.413, 0.452, ochre);
  for (const y of joists) {
    for (const [lo, hi, w, l, mat] of [
      [1.854, 2.453, 0.231, 0.082, iron],
      [1.903, 2.278, 0.087, 0.199, zinc],
      [2.211, 2.277, 0.176, 0.261, iron],
    ])
      wall(-0.05, y - w, l, y + w, lo, hi, mat);
    for (const t of [-0.159, 0.159])
      rod(new V(x + d * 0.07, y + t, 2.004), new V(x + d * 0.103, y + t, 2.004), 0.027, zinc, 6);
    wall(0.008, y - 0.018, 0.013, y + 0.011, 0.648, 1.737, gasket);
  }
  // Mount junction boxes around the existing armoured cable. The small
  // wall lenses sit below it so the conduit never crosses the diffuser.
  for (const y of [-20.516, -25.265]) {
    wall(0.002, y - 0.112, 0.106, y + 0.112, 1.688, 1.876, zinc);
    wall(0.102, y - 0.092, 0.119, y + 0.092, 1.705, 1.856, iron);
    pole(x + d * 0.056, y, 1.512, 1.716, 0.019, zinc, 7);
    wall(-0.004, y - 0.227, 0.089, y + 0.227, 1.293, 1.539, iron);
    wall(0.072, y - 0.188, 0.129, y + 0.188, 1.331, 1.498, lampGlass);
    for (const off of [-0.147, -0.047, 0.047, 0.147])
      wall(0.079, y + off - 0.008, 0.144, y + off + 0.008, 1.324, 1.51, zinc);
    lamp(x + d * 0.243, y, 1.35, 3.267, 1.91, 0xffe5bf);
    wall(0.007, y - 0.491, 0.041, y - 0.338, 0.975, 1.761, new M(0x8b3834, 0.321));
    for (let i = 0; i < 6; i++) wall(0.028, y - 0.493, 0.047, y - 0.336, 1.018 + i * 0.128, 1.071 + i * 0.128, enamel);
  }
  for (let i = 0; i < 9; i++) {
    const y = -28.461 + 1.194 * i;
    wall(-0.024, y - 0.069, 0.038, y + 0.069, 1.71, 1.847, iron);
  }
}

function rail(x) {
  for (let i = 0; i < 4; i++) {
    const y = -16.66 - i * 2.65;
    B(x - 0.116, y - 0.102, 0.129, x + 0.116, y + 0.102, 0.185, iron);
    pole(x, y, 0.179, 0.257, 0.071, ochre, 10);
    pole(x, y, 0.773, 0.835, 0.054, enamel, 10);
    pole(x, y, 0.855, 0.969, 0.058, new M(0xc08221, 0.28), 10);
    pole(x, y, 0.986, 1.003, 0.052, iron, 10);
    for (const s of [-1, 1]) {
      pole(x + s * 0.087, y + s * 0.068, 0.181, 0.201, 0.012, zinc, 6);
      if ((i === 0 && s > 0) || (i === 3 && s < 0)) continue;
      rod(new V(x, y + s * 0.058, 0.912), new V(x, y + s * 0.135, 0.912), 0.048, iron, 9);
    }
  }
}

export function garageBays() {
  B(76.684, -18.539, 2.459, 88.349, -15.443, 2.763, shell);
  side(76.81, 1);
  side(88.1, -1);
  // Formwork lining under the original slab. Its joints follow the joists.
  for (let i = 0; i < 8; i++) {
    const a = 76.828 + i * 1.406;
    B(a, -28.701, 2.445, a + 1.392, -15.508, 2.465, new M(i % 3 ? 0x675f53 : 0x6f655b, 0.0214));
  }
  for (const x of [77.33, 82.44, 87.68]) rail(x);
  const pipe = new M(0x863c35, 0.316);
  for (const x of [77.137, 87.687]) {
    rod(new V(x, -28.712, 2.137), new V(x, -15.539, 2.137), 0.042, pipe, 10);
    for (const y of joists) {
      pole(x, y, 2.179, 2.312, 0.017, zinc, 7);
      rod(new V(x, y - 0.034, 2.137), new V(x, y + 0.034, 2.137), 0.055, zinc, 9);
    }
    for (const y of [-17.427, -21.416, -25.318, -27.504]) {
      pole(x, y, 2.054, 2.147, 0.025, zinc, 7);
      pole(x, y, 2.041, 2.064, 0.039, pipe, 9);
    }
    for (const y of [-28.709, -15.577]) pole(x, y, 2.106, 2.512, 0.044, pipe, 9);
  }
  for (const x of [79.52, 85.33]) {
    for (const y of joists) {
      lamp(x, y, 2.105, 4.751, 5.385, 0xfff0d6);
      for (const t of [-0.817, -0.47, 0, 0.47, 0.817])
        B(x + t - 0.009, y - 0.083, 2.188, x + t + 0.009, y + 0.082, 2.212, zinc);
    }
    // Preserve the existing chevrons, stop stripe and transverse drain.
    // Track wear and edge marks occupy separate strips between them.
    for (const s of [-1, 1]) {
      for (let i = 0; i < 13; i++) {
        const y = -16.419 - i * 0.73;
        const a = x + 0.829 * s + 0.043 * Math.sin(0.671 * i);
        face(
          new V(a - 0.128, y - 0.665, 0.153),
          X.scale(0.264 + 0.034 * Math.cos(2 * i)),
          Y.scale(0.647),
          new M(0x373536 - i * 0x020202, 0.0213),
        );
        face(new V(x + 1.679 * s, y - 0.394, 0.159), X.scale(0.062), Y.scale(0.382), new M(0x988875, 0.177));
      }
    }
  }
}
