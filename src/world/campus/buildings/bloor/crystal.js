// Lee-Chin Crystal. Five intersecting, closed polyhedra with separate
// glazing and reveal planes. All coordinates refer to the city's street
// grid. The out-of-plumb folds are estimates from oblique views, not a scan.
import { M, v, rod, quad, tri, mix, glazing, upperPane, charcoal, zinc, lamp } from './detail.js';
const cladding = [0xb8bfc5, 0xc6c9cb, 0xa7b1bc, 0xc9ced0, 0xb0b6ba, 0xb6bfc9].map((c) => new M(c, 0.48));
const soffit = new M(0x45494e, 0.43),
  gasket = new M(0x283440, 0.42);
const dot = (p, q) => p.x * q.x + p.y * q.y + p.z * q.z;
const sheet = (poly, m, shift = v(0, 0)) => {
  for (let i = 2; i < poly.length; i++) {
    // Crossing a seam within a millimetre of an aperture can produce a
    // sliver too narrow to maintain its normal after float packing.
    if (poly[i-1].sub(poly[0]).cross(poly[i].sub(poly[0])).len() < 0.000002) continue;
    tri(poly[0].add(shift), poly[i - 1].add(shift), poly[i].add(shift), m);
  }
};
function clip(points, value) {
  const out = [];
  for (let i = 0; i < points.length; i++) {
    const a = points[i],
      b = points[(i + 1) % points.length],
      u = value(a),
      w = value(b);
    if (u >= 0) out.push(a);
    if (u * w < 0) out.push(mix(a, b, u / (u - w)));
  }
  return out;
}
// Intersect the panel plane with parallel station planes. This also works
// on the upside-down soffits and avoids painting lines onto the metal.
function bars(poly, dir, step, depth, width, m) {
  const s = poly.map((p) => dot(p, dir)),
    start = Math.min(...s),
    end = Math.max(...s);
  for (let d = Math.ceil(start / step) * step; d < end; d += step) {
    const nodes = [];
    for (let i = 0; i < s.length; i++) {
      const j = (i + 1) % s.length;
      if (s[i] < d !== s[j] < d) nodes.push(mix(poly[i], poly[j], (d - s[i]) / (s[j] - s[i])).add(depth));
    }
    if (nodes.length === 2 && nodes[0].sub(nodes[1]).len() > 0.08) rod(nodes[0], nodes[1], width, m, 4);
  }
}
// Folded aluminium rainscreen. Cut each standing seam at both edges of a
// ribbon, with a shadow joint behind each individual projecting return.
const alloy = [0xb6bfc6, 0xbfc8cc, 0xc5cace, 0xb5bdc2, 0xc0c7ca, 0xc4c9cc].map((c) => new M(c, 0.48));
function fins(piece, axis, normal, k) {
  const limits = piece.map((p) => dot(p, axis));
  const low = Math.floor(Math.min(...limits) / 0.419),
    high = Math.ceil(Math.max(...limits) / 0.419);
  for (let i = low; i < high; i++) {
    const a = i * 0.419 + 0.01,
      b = (i + 1) * 0.419 - 0.009;
    const part = clip(
      clip(piece, (p) => dot(p, axis) - a),
      (p) => b - dot(p, axis),
    );
    if (part.length < 3) continue;
    const skin = part.map((p) => p.add(normal.scale(0.008 + (dot(p, axis) - a) * 0.043)));
    // End joints on the long folded strips stagger from course to course.
    // Clip the return to the actual triangular opening, not its bounding box.
    const along=normal.cross(axis).unit(), offset=(i&1)*1.953;
    const ends=skin.map(p=>dot(p,along)+offset);
    for(let seam=Math.ceil(Math.min(...ends)/3.906)*3.906;seam<Math.max(...ends);seam+=3.906){
      const pts=[];
      for(let j=0;j<skin.length;j++){
        const t=(j+1)%skin.length;
        if((ends[j]<seam)!==(ends[t]<seam))pts.push(mix(skin[j],skin[t],(seam-ends[j])/(ends[t]-ends[j])));
      }
      if(pts.length===2 && pts[1].sub(pts[0]).len()>.064){
        const [p,q]=pts.map(t=>t.add(normal.scale(.004))), edge=along.scale(.012);
        quad(p.sub(edge),p.add(edge),q.add(edge),q.sub(edge),zinc);
        quad(p.add(edge),p.add(normal.scale(.009)),q.add(normal.scale(.009)),q.add(edge),alloy[k%6]);
      }
    }
    sheet(skin, alloy[Math.abs(i * 7 + Math.trunc(i / 7) + k * 3) % alloy.length]);
    for (let j = 0; j < part.length; j++) {
      const n = (j + 1) % part.length;
      if (Math.abs(dot(part[j], axis) - b) < 0.0001 && Math.abs(dot(part[n], axis) - b) < 0.0001)
        quad(part[j], part[n], skin[n], skin[j], zinc);
    }
  }
}
function facet(a, b, c, centre, k, style, next, mitre = false) {
  let normal = b.sub(a).cross(c.sub(a)).unit();
  if (dot(a.sub(centre), normal) < 0) {
    [b, c] = [c, b];
    normal = normal.scale(-1);
  }
  const poly = next ? [a, b, c, next] : [a, b, c];
  const tangent = b.sub(a).unit(),
    cross = normal.cross(tangent);
  const along = style === 4 ? cross : tangent.add(cross.scale(style % 2 ? 0.25 : -0.68)).unit();
  const paint = normal.z < -0.55 ? soffit : cladding[k % cladding.length];
  if (style === 5) {
    sheet(poly, soffit);
    bars(poly, along, 0.411, normal.scale(0.013), 0.022, zinc);
    return;
  }
  if (!style) {
    sheet(poly, paint);
    if (normal.z > 0.26) bars(poly, along, 0.83, normal.scale(0.008), 0.018, zinc);
    return;
  }
  const dir = tangent.add(cross.scale(style === 1 ? -0.39 : style === 2 ? 0.62 : 1.61)).unit();
  const stations = poly.map((p) => dot(p, dir)),
    d = Math.min(...stations),
    w = Math.max(...stations) - d;
  const cuts =
    style === 1
      ? [
          [0.15, 0.193],
          [0.285, 0.32],
          [0.51, 0.679],
        ]
      : style === 2
        ? [
            [0.22, 0.46],
            [0.725, 0.756],
          ]
        : [
            [0.18, 0.24],
            [0.46, 0.514],
            [0.73, 0.887],
          ];
  const band = (l, r) =>
    clip(
      clip(poly, (p) => dot(p, dir) - d - w * l),
      (p) => d + w * r - dot(p, dir),
    );
  const rib = normal.cross(dir).unit();
  // Perpendicular reveals poke through the underside of the east tip.
  // Taper the lining towards a shared interior point on those folds.
  const reach = dot(a.sub(centre), normal);
  const inset = (p, z) => mitre ? mix(p, centre, z / reach) : p.sub(normal.scale(z));
  function ribbon(glass, broad = false) {
    if (glass.length < 3) return;
    const plane = z => glass.map(p => inset(p, z));
    sheet(plane(0.147), glazing(upperPane));
    sheet(plane(1.99), new M(k % 2 ? 0x385362 : 0x314754, 0.3791 + k * 0.00001));
    const beam = (d, u, step, w, m) => bars(plane(d), u, step, v(0,0), w, m);
    beam(0.105, rib, 1.72, 0.073, gasket);
    beam(.041,rib,1.72,.036,zinc);
    beam(.077,dir,1.43,.027,alloy[k%6]);
    // Glazing beads follow the actual rake into the deep reveal.
    for(let i=0;i<glass.length;++i){
      const p=glass[i],q=glass[(i+1)%glass.length];
      if(p.sub(q).len()>.12)rod(inset(p,.153),inset(q,.153),.038,alloy[(k+2)%6],6);
    }
    beam(0.112, dir, 1.43, 0.052, charcoal);
    beam(0.97, dir.add(rib).unit(), 3.9, 0.11, zinc);
    if (broad) beam(1.29, dir, 5.61, 0.054, lamp);
    for (let i = 0; i < glass.length; i++) {
      const p = glass[i],
        q = glass[(i + 1) % glass.length];
      quad(p, q, inset(q, 2), inset(p, 2), gasket);
      if (p.sub(q).len() > 0.01) rod(p, q, 0.119, gasket, 5);
    }
  }
  // On the street-facing folds a second, narrow diagonal window cuts
  // across the metal courses. Subdivide only solid panels at crossings.
  const diagonal = rib.add(dir.scale(k % 2 ? 0.53 : -0.61)).unit();
  const line = dot(mix(a, mix(b, c, 0.5), 0.63), diagonal);
  function clad(piece) {
    if (piece.length < 3) return;
    if (style === 4 || (normal.y > 0.27 && normal.z > -0.55 && k < 4)) {
      sheet(piece, zinc);
      fins(piece, along, normal, k);
    } else {
      sheet(piece, paint);
      bars(piece, along, 0.476, normal.scale(0.006), 0.016, zinc);
    }
  }
  // One continuous plane facing Queen's Park. Two wider lights step
  // down to the lower fold. Clip the three narrower slots on both sides
  // of each crossing, so their reveals cannot mask the wider glass.
  if (style === 4) {
    const u = p => dot(p.sub(a), tangent);
    const t = p => dot(p.sub(a), cross);
    let pieces = [poly];
    function slot(...limits) {
      const next = [];
      for (let face of pieces) {
        const offcuts = [];
        const start = face;
        for (const fn of limits) {
          const off = clip(face, p => -fn(p));
          if (off.length >= 3) offcuts.push(off);
          face = clip(face, fn);
          if (face.length < 3) break;
        }
        if (face.length < 3) next.push(start);
        else {
          ribbon(face, true);
          next.push(...offcuts);
        }
      }
      pieces = next;
    }
    for (const x of [6.1, 17.52]) {
      const d = p => u(p) + t(p) * 0.327 - x;
      slot(p => d(p) - 2.493, p => 8.378 - d(p), p => t(p) + 0.935 * d(p) - 20.989);
    }
    for (const x of [4.42, 15.84, 26.61]) {
      const d = p => u(p) - 0.706 * t(p) - x;
      slot(p => d(p) + 0.373, p => 0.367 - d(p));
    }
    for (const x of [14.64, 25.937]) {
      const d = p => u(p) + 0.359 * t(p) - x;
      slot(p => d(p) + 0.307, p => 0.289 - d(p), p => t(p) - 1.741);
    }
    for (const part of pieces) clad(part);
    return;
  }
  function between(l, r) {
    const metal = band(l, r);
    if (k > 1 || normal.y < 0.27 || w < 18 || style === 1) return clad(metal);
    const offset = (p) => dot(p, diagonal) - line;
    clad(clip(metal, (p) => offset(p) - 0.36));
    clad(clip(metal, (p) => -0.36 - offset(p)));
    ribbon(
      clip(
        clip(metal, (p) => offset(p) + 0.36),
        (p) => 0.36 - offset(p),
      ),
    );
  }
  let last = -0.01;
  for (const [l, r] of cuts) {
    between(last, l);
    ribbon(band(l, r), r - l > 0.13);
    last = r;
  }
  between(last, 1.01);
}
// The first four points describe the base, the second four describe its
// independent high corners. The front seam runs from the low west corner
// to the high east one, or vice versa according to the actual fold.
function shard(base, top, styles, flip = false, mitre = false) {
  const p = [...base, ...top].map((q) => v(...q));
  const ctr = p.reduce((a, b) => a.add(b)).scale(1 / 8);
  const planes = [
    [0, 1, 5, 4],
    [1, 2, 6, 5],
    [2, 3, 7, 6],
    [3, 0, 4, 7],
    [4, 5, 6, 7],
    [3, 2, 1, 0],
  ];
  for (let i = 0; i < planes.length; i++) {
    const corners = planes[i].map((j) => p[j]);
    if (flip && (i === 0 || i === 4)) corners.push(corners.shift());
    const [a, b, c, d] = corners;
    facet(a, b, c, ctr, 2 * i, styles[2 * i], null, mitre);
    facet(a, c, d, ctr, 2 * i + 1, styles[2 * i + 1], null, mitre);
    if (i < 5) {
      rod(a, c, 0.072, zinc, 5);
      rod(a, b, 0.09, zinc, 5);
      rod(b, c, 0.09, zinc, 5);
    }
  }
}
// OID 139776 is the eastern slope of the transverse gallery. Its city
// outline describes the eave of a slanted return. The 32 m ridge is shared
// by the second polyhedron below. No vertical building occupies this court.
function easternReturn() {
  const a = v(867.35, 568.44, 28.62), b = v(882.27, 575.33, 29.07),
    c = v(889.39, 568.81, 21.32), d = v(886.7, 541.5, 32.1),
    e = v(888.7, 542, 17.82), f = v(888.81, 568.23, 17.79),
    h = v(872.56, 567.15, 17.77), centre = v(882, 563, 22.91);
  for (const [i, points] of [[a,b,d],[b,c,d],[c,e,d],[c,f,e],[c,b,f],[b,h,f],[b,a,h],[h,a,d],[h,d,e]].entries())
    facet(...points, centre, i + 8, 0);
  for (const [s,t] of [[b,c],[a,b],[b,d],[c,d],[d,e]]) rod(s,t,0.076,zinc,6);
}
// The city polygon describes the edge of the overhang, not a vertical
// footprint. Lift its east corner to the fold and turn the soffit back
// towards the existing wall below the old triple lights.
function prow() {
  const a = v(879.91,618.2,27.34), b = v(874.55,571.82,35.18);
  const c = v(889.31,571.825,20.440275), d = v(897.561,610.771,10.112);
  const e = v(864.9,604.6,0.19), f = v(887.36,601.246,0.19);
  const g = v(888.401,558,0.19), h = v(866,561,0.19);
  const i = v(863.7,603,19.1), j = v(860.2,564.8,24.7);
  const origin = v(877,585,15);
  facet(a,b,c,origin,2,4,d,true);
  for (const [k, [u,v,w,s]] of [
    [a,d,f,2],[a,f,e,1],[a,e,i,2],[d,c,f,5],[c,g,f,5],[c,b,g,0],
    [b,j,g,0],[g,j,h,0],[e,h,j,0],[e,j,i,1],[a,i,b,0],[b,i,j,0],
    [e,f,g,0],[e,g,h,0],
  ].entries()) facet(u,v,w,origin,k,s,null,true);
  for (const [u,w] of [[a,b],[b,c],[c,d],[d,a],[d,f],[f,a],[a,e],[a,i],[i,b]])
    rod(u,w,0.108,zinc,6);
}
export function crystal() {
  easternReturn();
  // Eastern prow, the high transverse gallery, the projecting entrance
  // fold, the western theatre and the sloping return to the south.
  prow();
  shard(
    [
      [843, 585, 0.18],
      [865.3, 590, 0.18],
      [888.7, 542, 0.18],
      [846, 541, 0.18],
    ],
    [
      [836.7, 589.2, 25.3],
      [868.8, 596.4, 30.8],
      [886.7, 541.5, 32.1],
      [854.9, 552.7, 30.2],
    ],
    [1, 0, 3, 0, 0, 0, 0, 0, 0, 0],
    true,
  );
  shard(
    [
      [846.78, 598.78, 4.81],
      [862.66, 599.1, 5.1],
      [872, 579, 4.86],
      [843, 578, 4.8],
    ],
    [
      [832.26, 599, 19.8],
      [862.65, 610.16, 24.7],
      [861.16, 584.1, 25.02],
      [836.68, 577, 19.3],
    ],
    [2, 3, 0, 2, 0, 0, 0, 1, 1, 0],
    true,
    true,
  );
  shard(
    [
      [814.68, 600.67, 0.19],
      [846.78, 598.78, 0.19],
      [854, 552, 0.19],
      [824.44, 579.91, 0.19],
    ],
    [
      [811.1, 598.2, 15.4],
      [828.94, 604.8, 32.5],
      [855.45, 551.24, 25.3],
      [829.41, 564.7, 20.2],
    ],
    [3, 2, 1, 0, 0, 0, 1, 3, 0, 1],
  );
  shard(
    [
      [822, 575, 0.21],
      [843.8, 570, 0.21],
      [852.9, 541.6, 0.18],
      [819.8, 522.3, 0.18],
    ],
    [
      [835.3, 578.6, 20.4],
      [841.9, 572, 29.3],
      [851.4, 531.1, 33.7],
      [808.46, 520.42, 30.116],
    ],
    [0, 1, 0, 0, 1, 3, 2, 0, 0, 0],
  );
}
