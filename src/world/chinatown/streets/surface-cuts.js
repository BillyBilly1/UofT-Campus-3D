// Offline footprints in the Chinatown frame. Convex paint strokes,
// pavement joints and bitumen repairs retain their original outlines.
// The first surface owns its footprint, including at acute corners.
import { difference } from '../../spadina/corridor-lots.js';
import { V } from '../../../engine/geometry/math.js';
import { bounds, trim } from '../../spadina/road-ribbons.js';
import { packedTop } from '../../spadina/court-boundaries.js';
import { east, north } from '../../../simulation/spadina-origin.js';
import { quad } from '../core/geometry.js';

export function surfaceCuts() {
  const masks = [];
  return (points, material) => {
    const [a,b,c,d = c] = points;
    trim([a,b,c,d], masks, ([p,q,r,s]) => {
      if (packedTop(p,q,r,east,north)) quad(p,q,r,s,material);
    });
    masks.push(bounds(points.map(p => [p.x,p.y])));
  };
}

// Flat paint can be cut as one convex polygon. Keep the gradient-aware
// split in surfaceCuts for kerb ramps and other sloped work.
export function flatCuts(z, reserved = []) {
  const masks = reserved.slice(), pieces = [];
  const touches = (a,b) => a.l < b.r && b.l < a.r && a.b < b.t && b.b < a.t;
  const draw = (points, material, reserve = true) => {
    const area = bounds(points.map(p => [p.x,p.y]));
    let parts = [area];
    for (const mask of masks) {
      if (!touches(area,mask)) continue;
      parts = parts.flatMap(p => touches(p,mask) ? difference(p.poly,mask.poly).map(bounds) : p);
      if (!parts.length) return;
    }
    for (const {poly} of parts) pieces.push([poly.map(([x,y]) => new V(x,y,z)),material]);
    if (reserve) masks.push(area);
  };

  // A chip can touch the middle of a differently coloured edge. Split
  // that edge before either district is packed to Float32, so both sides
  // round the same points. The list is local to one 679 mm stripe.
  function finish() {
    const vertices = pieces.flatMap(([poly]) => poly);
    for (const [poly,material] of pieces) {
      const ring = [], split = [];
      for (let i=0; i<poly.length; i++) {
        const a=poly[i], b=poly[(i+1)%poly.length];
        const dx=b.x-a.x, dy=b.y-a.y, len=Math.hypot(dx,dy);
        if (len<1e-7) continue;
        const inline = [];
        if (Math.abs(dx)>1e-8 && Math.abs(dy)>1e-8) {
          for (const p of vertices) {
            const u=p.x-a.x, v=p.y-a.y;
            if (Math.abs(u*dy-v*dx)>len*1e-8) continue;
            const t=(u*dx+v*dy)/len;
            if (t>1e-7 && t<len-1e-7) inline.push([t,p]);
          }
        }
        ring.push(a);
        split.push(inline.length>0);
        let last = 0;
        for (const [t,p] of inline.sort((a,b)=>a[0]-b[0])) {
          if (t-last>1e-7) {
            ring.push(p);
            split.push(true);
            last=t;
          }
        }
      }
      const n=ring.length;
      if (n<3) continue;
      const root=split.findIndex((s,i)=>!s && !split[(i+n-1)%n]);
      const a=root<0 ? ring.reduce((p,q)=>p.add(q),new V()).scale(1/n) : ring[root];
      for (let i=0; i<n; i++) {
        const b=ring[i], c=ring[(i+1)%n];
        if (root===i || root===(i+1)%n) continue;
        if (packedTop(a,b,c,east,north)) quad(a,b,c,c,material);
      }
    }
  }
  return { draw, finish };
}
