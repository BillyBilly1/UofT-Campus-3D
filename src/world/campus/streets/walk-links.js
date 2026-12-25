// Add {points:[[x,y],[x,y],...],width:2.4,z:0.166} here to extend both
// the paved surface and the walkable guide. Elevation in metres above datum.
import { V } from '../../../engine/geometry/math.js';
import { M, emitQuad, group } from '../../../engine/geometry/context.js';
export const links = [];
export function walkLinks() {
  for (const { name = 'Connector', points, width, z } of links) {
    group(name);
    for (let j = 1; j < points.length; j++) {
      const a = new V(...points[j - 1], z),
        b = new V(...points[j], z);
      const d = b.sub(a).unit(),
        n = new V(-d.y, d.x).scale(width / 2);
      emitQuad(a.sub(n), b.sub(n), b.add(n), a.add(n), new M(0xb8afa4, 0.0214));
    }
  }
}
