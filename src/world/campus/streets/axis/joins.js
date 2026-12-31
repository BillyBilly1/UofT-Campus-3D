// Shared road contours. A strip station carries a full offset vector, shared by the
// adjoining spans. A turn between two separately authored streets is still
// a two-valent node (St Patrick–Michael Sweet, the bend south of Elm).
import { v, quad } from '../../buildings/bloor/detail.js';

import {branchSections} from '../../../../simulation/campus/axis-joins.js';
export function branchSpans(roads) {
  const routes=branchSections(roads);
  for (const {spans} of routes) for (const span of spans)
    span.road=mask(span.outline());
  return routes;
}

function bounds(points) {
  const x = points.map(p => p.x), y = points.map(p => p.y);
  return { left: Math.min(...x), right: Math.max(...x), bottom: Math.min(...y), top: Math.max(...y) };
}

export function mask(points) {
  return {
    ...bounds(points),
    sides: points.map((a, i) => {
      const b = points[(i + 1) % points.length], d = b.sub(a);
      return p => d.x * (p.y - a.y) - d.y * (p.x - a.x);
    }),
  };
}

// Clip the actual curb wall as well as its top. Centre-point tests alone
// leave a step across T-junctions and miss skew crossings entirely.
export function outside(points, material, masks) {
  const box = bounds(points);
  let pieces = [points];
  for (const m of masks) {
    if (m.left >= box.right || m.right <= box.left || m.bottom >= box.top || m.top <= box.bottom) continue;
    const next = [];
    for (let polygon of pieces) {
      if (m.sides.some(side => polygon.every(p => side(p) <= 1e-8))) {
        next.push(polygon);
        continue;
      }
      for (const side of m.sides) {
        const keep = [], cut = [];
        for (let i = 0; i < polygon.length; i++) {
          const a = polygon[i], b = polygon[(i + 1) % polygon.length];
          const da = side(a), db = side(b);
          if (da <= 1e-8) keep.push(a);
          if (da >= -1e-8) cut.push(a);
          if ((da > 1e-8 && db < -1e-8) || (da < -1e-8 && db > 1e-8)) {
            const at = a.add(b.sub(a).scale(da / (da - db)));
            keep.push(at);
            cut.push(at);
          }
        }
        if (keep.length > 2) next.push(keep);
        if (cut.length < 3) break;
        polygon = cut;
      }
    }
    pieces = next;
    if (!pieces.length) return;
  }
  for (const piece of pieces) {
    if (piece === points) quad(...piece, material);
    else {
      // A new split closer than one Float32 position cannot survive packing.
      const pts = piece.map(p => v(Math.fround(p.x), Math.fround(p.y), Math.fround(p.z)));
      // A collinear cut can flip by a fraction of one Float32 unit
      // (Simcoe at Dundas). Never emit the sliver back over its neighbour.
      // Compare to the source polygon, not a fixed +Z: walls and the
      // intentional undersides of other districts use this clipper too.
      let az = 0;
      for (let i = 2; i < piece.length; i++)
        az += piece[i-1].sub(piece[0]).cross(piece[i].sub(piece[0])).z;
      for (let i = 2; i < pts.length; i++) {
        const a = pts[0], b = pts[i-1], c = pts[i];
        const cross=b.sub(a).cross(c.sub(a));
        // Twice area after packing. Reject sub-millimetre facets from
        // successive coincident cuts before encoding their normals.
        if (cross.len() < .000001 || (Math.abs(az)>1e-8 && cross.z*az<=0)) continue;
        quad(a, b, c, c, material);
      }
    }
  }
}
