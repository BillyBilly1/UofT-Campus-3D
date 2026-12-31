// Local construction kit. Plans use Campus X,Y and all elevations are absolute.
// On a directed baseline the room is to the left. Tangents and insets are
// re-evaluated at each bend, including the roofs and the lighting positions.
import { ShapeUtils, Vector2 } from 'three';
import { v, B, quad, tri, X, Y, Z, rod, face, M, group, panel, span, emitter } from '../../buildings/bloor/detail.js';
export { v, B, quad, tri, X, Y, Z, rod, face, M, group, panel, span, emitter };
export { Dice } from '../../buildings/design.js';
export { typeLine as type } from '../../buildings/bloor-annex/shop-type.js';
export { tube } from '../../spadina-link/detail.js';
export { pole, ring } from '../../core/geometry.js';
export const concrete = new M(0xbebbb0, 0.0214),
  porcelain = new M(0xe6dfcd, 0.0212), soffit = new M(0x8d8a81, 0.0214),
  sand = new M(0xcfc8bb, 0.0214), grout = new M(0x7d7b76, 0.0214),
  brass = new M(0x957541, 0.49), nickel = new M(0x82868b, 0.47),
  steel = new M(0x485159, 0.38), aluminium = new M(0xbec2bd, 0.44),
  white = new M(0xedeadf, 0.29), bitumen = new M(0x514f50, 0.0213),
  gasket = new M(0x252829, 0.26), bronze = new M(0x4f483e, 0.41),
  warm = new M(0xffdfab, 1.67), led = new M(0xe8f3ff, 1.71),
  teak = new M(0x8b5e40, 0.0218), elm = new M(0xb98357, 0.0218),
  pane = new M(0xc5d8df, -6), vision = new M(0x92b0c0, -7), guard = new M(0xc9dedd, -8);
import {TAU,near,between,disk,inset} from './lines.js';
export {TAU,near,between,disk,inset};
export const ccw = (p) => p.reduce((sum, [x, y], i) => {
  const [u, t] = p[(i + 1) % p.length];
  return sum + x * t - y * u;
}, 0) < 0 ? [...p].reverse() : p;
export const sides = (p, fn) => p.forEach((a, i) => fn(a, p[(i + 1) % p.length], i));

// Subdivide long triangles instead of forcing an entire building into a
// shared horizon cell. Triangulation retains nonconvex corners and courts.
export function plate(contour, z, paint, down = false, voids = []) {
  const [r, ...holes] = [contour, ...voids].map(p => p.map(([x, y]) => new Vector2(x, y)));
  const indices = ShapeUtils.triangulateShape(r, holes);
  const pts = [r, ...holes].flat().map(({ x, y }) => v(x, y, z));
  function cut(a, b, c) {
    const x = b.sub(a).len(), y = c.sub(b).len(), t = a.sub(c).len();
    if (Math.max(x, y, t) < 30.5) return tri(a, b, c, paint);
    if (y >= x && y >= t) [a, b, c] = [b, c, a];
    else if (t > x) [a, b, c] = [c, a, b];
    const mid = a.add(b).scale(0.5);
    cut(a, mid, c);
    cut(mid, b, c);
  }
  for (const [a, b, c] of indices) cut(pts[a], pts[down ? c : b], pts[down ? b : c]);
}
export function curtain(a, b, base, head, paint) {
  const nx = Math.max(1, Math.ceil(near(a,b) / 23)), nz = Math.max(1, Math.ceil((head - base) / 23));
  for (let i = 0; i < nx; i++) {
    const p = between(a,b,i/nx), q = between(a,b,(i+1)/nx);
    for (let j = 0; j < nz; j++) {
      const z = base + (head - base) * j / nz, t = base + (head - base) * (j+1) / nz;
      quad(v(...p,z), v(...q,z), v(...q,t), v(...p,t), paint);
    }
  }
}
export function slab(shape, z, top, cap, edge = cap, lower = edge, voids = []) {
  const p = ccw(shape);
  plate(p, top, cap, false, voids);
  if (lower !== null) plate(p, z, lower, true, voids);
  sides(p, (a,b) => curtain(a,b,z,top,edge));
  for (const hole of voids) sides(ccw(hole), (a,b) => curtain(b,a,z,top,edge));
}
export function course(p, pitch, fn, gap = 0) {
  const n = Math.max(1, Math.round(near(p[0],p[1])/pitch));
  for (let i=0;i<n;i++) fn(between(...p,i/n), between(...p,(i+1)/n), i, n, gap);
}
export function stations(line, count) {
  const lengths = [0];
  for (let i = 1; i < line.length; i++) lengths.push(lengths[i-1] + near(line[i-1], line[i]));
  const out = [line[0]];
  for (let j=1, i=0; j<count; j++) {
    const u = lengths.at(-1) * j / count;
    while (lengths[i+1] < u) i++;
    out.push(between(line[i],line[i+1],(u-lengths[i])/(lengths[i+1]-lengths[i])));
  }
  out.push(line.at(-1));
  return out;
}
// Widths are measured to either side of one surveyed line. Supplying
// varying elevations creates a sloped stringer, ramp or raking handrail.
export function strip(line, left, right, base, top, m, skin=m, underside=m, closed=false) {
  const l=inset(line,left,closed), r=inset(line,right,closed);
  const z = (level, i) => Array.isArray(level) ? level[i] : level;
  const pt = (side,i,level) => v(...side[i],z(level,i));
  for (let i=0; i<line.length-(closed?0:1); i++) {
    const j=(i+1)%line.length;
    const a=pt(r,i,base), b=pt(r,j,base), c=pt(l,j,base), d=pt(l,i,base),
      u=pt(r,i,top), t=pt(r,j,top), w=pt(l,j,top), q=pt(l,i,top);
    quad(u,t,w,q,m);
    quad(a,b,t,u,skin); quad(c,d,q,w,skin);
    if (underside) quad(d,c,b,a,underside);
    if (!closed && i===0) quad(d,a,u,q,skin);
    if (!closed && j===line.length-1) quad(b,c,w,t,skin);
  }
}
export function beam(a,b,w,z,t,m) {
  strip([a,b],w*0.5,-w*0.5,z,t,m);
}
// Low-overhead local frame for repetitive structural elements on facades.
// There is no shared random stream and no mesh-wide post-transform here.
export function bay(a,b) {
  const n = near(a,b), u=(b[0]-a[0])/n, t=(b[1]-a[1])/n;
  const p=(x,y,z)=>v(a[0]+x*u-y*t,a[1]+x*t+y*u,z);
  const front=(l,r,y,z,h,m)=>quad(p(l,y,z),p(r,y,z),p(r,y,h),p(l,y,h),m);
  const bed=(l,r,y,d,z,m)=>quad(p(l,y,z),p(r,y,z),p(r,d,z),p(l,d,z),m);
  const jamb=(x,y,d,z,h,m)=>quad(p(x,y,z),p(x,d,z),p(x,d,h),p(x,y,h),m);
  const box=(l,y,z,r,d,h,m) => {
    front(l,r,y,z,h,m); front(r,l,d,z,h,m);
    jamb(l,d,y,z,h,m); jamb(r,y,d,z,h,m);
    bed(l,r,y,d,h,m); bed(l,r,d,y,z,m);
  };
  return {n,p,front,bed,jamb,box};
}
