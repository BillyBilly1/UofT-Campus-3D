import { hoskin } from './trinity/hoskin.js';
import { court } from './trinity/court.js';
import { approach } from './trinity/grounds.js';
import { chapel } from './trinity/chapel.js';
import { group, M } from '../../../engine/geometry/context.js';
import { B, quad, face } from '../core/geometry.js';
import { duplicate, V } from '../../../engine/geometry/math.js';
import { X, Y } from '../../../simulation/campus/coordinates.js';
import { place } from './design.js';

export function trinityCollege() {
  group('Trinity / south front, octagonal turrets and copper lanterns');
  hoskin();
  approach();
  group('Trinity / inner quad, carved porch and wall walks');
  court();
  chapel();
}

export function knotGarden() {
  group('Trinity / knotted limestone garden walks');
  let limestone = new M(0xb1a792, 0.0214),
    iron = new M(0x423e37, 0.267),
    teak = new M(0x816447, 0.0218);
  // Four columns of crossed, rounded knots on the 2024 orthophoto.
  // Offset each rail along the normal to keep a constant stone width.
  for (let col = 0; col < 4; col++)
    for (let row = 0; row < 4; row++) {
      // Y 307–309 and 328–329 are the cross walks. At the south
      // end, two pairs of smaller parterres flank the diagonal path.
      const x = row ? 702.08 + col * 6.108 : [698.934, 705.283, 718.431, 723.942][col],
        y = [302.861, 312.037, 318.112, 324.187][row];
      const radius = row ? 2.765 : 2.537,
        half = radius + 0.143;
      const origin = new V(x, y, 0.158);
      for (const sign of [-1, 1]) {
        face(origin.add(new V(-half, sign * radius - 0.143)), X.scale(half * 2), Y.scale(0.286), limestone);
        face(
          origin.add(new V(sign * radius - 0.143, -radius + 0.143)),
          X.scale(0.286),
          Y.scale(radius * 2 - 0.286),
          limestone,
        );
      }
      const centre = (t) => {
        const r = radius * (0.655 - 0.306 * Math.cos(4 * t));
        return origin.add(new V(r * Math.cos(t), r * Math.sin(t), 0.002));
      };
      const rim = (j, w) => {
        const t = (Math.PI * j) / 48,
          p = centre(t);
        const tangent = centre(t + 0.001)
          .sub(centre(t - 0.001))
          .unit();
        return p.add(new V(tangent.y * w, -tangent.x * w));
      };
      for (let j = 0; j < 96; j++)
        quad(rim(j, 0.157), rim(j + 1, 0.157), rim(j + 1, -0.157), rim(j, -0.157), limestone);
    }
  for (const d of [-1, 1]) {
    for (const s of [-1, 1]) {
      const o = new V(709.92 + 7.241 * d, 319.689 + 4.751 * s, 0.127);
      place(new V(o.x + 1.61, 319.85 + s * 13.31, 0.143), X.scale(s), () => {
        for (let j = -3; j <= 3; j++) {
          B(-1.136, j * 0.078, 0.417, 1.131, j * 0.078 + 0.069, 0.461, duplicate(teak));
          if (j < 2) {
            B(-1.148, 0.226, 0.876 + j * 0.084, 1.156, 0.274, 0.939 + j * 0.084, duplicate(teak));
          }
        }
        for (let s of [-1, 1]) {
          for (let j of [-1, 1]) {
            let x = 0.942 * s;
            B(x - 0.036, j * 0.197, -0.041, x + 0.033, j * 0.197 + 0.043, j > 0 ? 1.062 : 0.414, duplicate(iron));
          }
        }
      });
    }
  }
}
