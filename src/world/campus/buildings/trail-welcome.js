import { group, M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { pole, quad } from '../core/geometry.js';
import { medicalFront } from './circle-south-concrete.js';
import { bicycleRings } from './circle-south-terrace.js';
import { mcMurrich } from './circle-south-anatomy.js';

// Temerty Plaza. Two tiers of flared precast shells with a narrow base.
// The sculpture is a geometric study, not an exact survey of the artwork.
function plazaSculpture() {
  const centre = new V(710.518, -172.642, 0.167);
  const colours = [0xaca69c, 0x999389, 0xa69f91].map((c) => new M(c, 0.0214));
  const inside = new M(0x76736b, 0.0214);
  pole(centre.x, centre.y, 0.121, 0.266, 0.81, new M(0x8e897d, 0.0214), 20);
  for (let tier = 0; tier < 2; ++tier) {
    for (let i = 0; i < 3; ++i) {
      const point = (t, u, depth = 0) => {
        const angle = (i * 2 * Math.PI) / 3 + ((tier + t) * Math.PI * 2) / 3;
        const beta = angle + u * 1.061;
        const sign = t < 0.5 ? -1 : 1;
        const r = 0.584 + 0.334 * Math.sin(t * Math.PI) - depth + 0.118 * u * sign * Math.cos(Math.PI * t);
        const h = 0.083 + 3.571 * (tier + t) - (tier === 1 ? 0.68 * u * t : 0);
        return centre.add(new V(Math.cos(beta) * r, Math.sin(beta) * r, h));
      };
      for (let k = 0; k < 14; ++k) {
        const a = k / 14,
          b = (k + 1) / 14;
        for (let l = 0; l < 7; ++l) {
          const u = (2 * l) / 7 - 1,
            v = (2 * (l + 1)) / 7 - 1;
          quad(point(a, u), point(a, v), point(b, v), point(b, u), colours[i]);
          quad(point(a, u, 0.076), point(b, u, 0.076), point(b, v, 0.076), point(a, v, 0.076), inside);
          if (k === 13) quad(point(b, u), point(b, v), point(b, v, 0.076), point(b, u, 0.076), colours[i]);
          if (k === 0) quad(point(a, v), point(a, u), point(a, u, 0.076), point(a, v, 0.076), inside);
        }
        for (const edge of [-1, 1]) {
          const v = [point(a, edge), point(b, edge), point(b, edge, 0.076), point(a, edge, 0.076)];
          if (edge < 0) v.reverse();
          quad(...v, inside);
        }
      }
    }
  }
}

export function welcome() {
  group('Medical Sciences / vertically ribbed concrete, ribbon lights and soffit');
  medicalFront();
  group('McMurrich / coursed stone, recessed entrance and green copper hood');
  mcMurrich();
  group('Temerty / ring stands and concrete sculpture');
  bicycleRings();
  plazaSculpture();
}
