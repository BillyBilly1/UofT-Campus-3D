// ERA Architects, 2022 exterior survey, PDF pp. 39–43:
// https://www.toronto.ca/legdocs/mmis/2024/cc/bgrd/backgroundfile-250655.pdf
// 44 is the Flower Tower. Its contemporary railing is clear glazing.
// The old circular pattern survives only in the skylights over the drive.
import {block} from '../../../engine/geometry/context.js';
import {routeEdges,pathLevel,pathHalfWidth} from '../../../simulation/campus/flower-route.js';
import {
  M,
  B,
  v,
  place,
  quad,
  tri,
  X,
  Y,
  Z,
  rod,
  plate,
  panel,
  lights,
  glazing,
  white,
  sill,
  concrete,
  lead,
  iron,
  cream,
  lamp,
  brass,
  stone,
  oak,
  bronze,
  inscription,
} from './parts.js';
const balustrade = glazing(-8);
function arch(p, q, z, m) {
  const tangent = q.sub(p).unit(),
    axis = Z.cross(tangent);
  const half = q.sub(p).len() * 0.5;
  const at = (i, s, u) => {
    const t = (i * Math.PI) / 28;
    const base = p.add(tangent.scale(half)).add(axis.scale(u));
    return base.add(tangent.scale(-(half + s) * Math.cos(t))).add(Z.scale(0.13 + (z + s) * Math.sin(t)));
  };
  for (let i = 0; i < 28; i++) {
    const a = at(i, -0.131, -0.121),
      b = at(i, 0.131, -0.121),
      c = at(i + 1, 0.131, -0.121),
      d = at(i + 1, -0.131, -0.121);
    const shift = axis.scale(0.242);
    quad(a, b, c, d, m);
    quad(a.add(shift), d.add(shift), c.add(shift), b.add(shift), m);
    quad(a, d, d.add(shift), a.add(shift), sill);
    quad(b, b.add(shift), c.add(shift), c, m);
  }
}
function lightWell(x, y, z) {
  const radius = 0.269;
  const pt = (i, out, h) => {
    const a = (i * Math.PI) / 8;
    const r = out ? 0.373 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))) : radius;
    return v(x + Math.cos(a) * r, y + Math.sin(a) * r, h);
  };
  for (let i = 0; i < 16; i++) {
    quad(pt(i, 1, z), pt(i, 0, z), pt(i + 1, 0, z), pt(i + 1, 1, z), cream);
    quad(pt(i, 1, z + 0.214), pt(i + 1, 1, z + 0.214), pt(i + 1, 0, z + 0.214), pt(i, 0, z + 0.214), white);
    quad(pt(i, 0, z), pt(i, 0, z + 0.214), pt(i + 1, 0, z + 0.214), pt(i + 1, 0, z), sill);
  }
}
// Heritage Toronto, Capturing Mid-Century Toronto, The Flower Tower.
// The 2025 ortho records an elongated pool and a crossing canopy.
// Its west edge is pulled clear of the model’s measured lobby threshold.
function fountain(){
  const cx=-16.366,cy=954.794,rx=2.939,ry=4.729;
  const still=new M(0x54879e,.442), spray=new M(0xacd8e7,.427);
  const point=(s,i,z)=>v(cx+rx*s*Math.cos(i*Math.PI/32),cy+ry*s*Math.sin(i*Math.PI/32),z);
  for(let i=0;i<64;i++){
    const profile=[[.09,.353],[.922,.353],[.922,.497],[.99,.497],[1,.453],[1,.165],[1.139,.165]];
    for(let j=1;j<profile.length;j++){
      const [a,l]=profile[j-1],[b,h]=profile[j];
      quad(point(b,i,h),point(b,i+1,h),point(a,i+1,l),point(a,i,l),
        [null,still,sill,white,cream,concrete,stone][j]);
    }
  }
  // Bound each straight face of the rim by horizontal collision strips.
  // The corner of a strip of width dx and height dy misses its diagonal
  // by |dx*dy|/hypot(dx,dy). Subdivide the east half by that distance
  // and mirror it. Tiny overlaps cover Float32 rounding of rim and box.
  for(let i=48;i<80;i++){
    const a=point(1,i,.165),b=point(1,i+1,.165);
    const dx=b.x-a.x,dy=b.y-a.y;
    const n=Math.ceil(Math.abs(dx*dy)/(.024*Math.hypot(dx,dy)));
    for(let j=0;j<n;j++){
      const r=a.x-cx+dx*(dx>0?j+1:j)/n+.00002;
      block(cx-r,a.y+dy*j/n-.00008,cx+r,a.y+dy*(j+1)/n+.00008);
    }
  }
  const center=h=>v(cx,cy,h);
  for(const [z,h,a,b,m]of [
    [.151,.428,.653,.601,concrete],[.427,.508,.574,.491,white],
    [.505,.961,.327,.244,cream],[.957,1.224,.244,.401,white],
    [1.221,1.616,.401,1.045,white],[1.613,1.748,1.045,1.19,cream],
    [1.744,1.806,1.194,1.203,white],[1.805,1.813,1.169,1.162,still],
    [1.811,1.857,.098,.079,brass]
  ])rod(center(z),center(h),a,m,32,b);
  // Fine overflow and a central spray. The water geometry is static.
  for(let j=0;j<24;j++){
    const a=j*Math.PI/12;
    const ring=(r,h)=>v(cx+r*Math.cos(a),cy+r*Math.sin(a),h);
    rod(ring(1.193,1.8),ring(1.246,.353),j%3?.012:.021,spray,5,.008);
    if(j%2)continue;
    let p=ring(.032,1.849);
    for(let k=1;k<=8;k++){
      const t=k/8,q=ring(.034+t*.579,1.849+3.44*t*(1-t)-.043*t);
      rod(p,q,.014,spray,4,.012);p=q;
    }
  }
}
function approach(){
  // Mitre each pair of segments at its common perpendicular bisector.
  const nodes=routeEdges.map(edge=>d=>v(...edge(d),pathLevel));
  for(let i=1;i<nodes.length;i++){
    const a=nodes[i-1],b=nodes[i];
    for(const [l,r,m] of [[-pathHalfWidth,-.711,bronze],[-.711,.711,concrete],[.711,pathHalfWidth,bronze]])
      quad(a(l),b(l),b(r),a(r),m);
    for(const d of [-pathHalfWidth,pathHalfWidth]){
      const x=d>0?a(d):b(d),y=d>0?b(d):a(d),s=Z.scale(-.094);
      quad(y,x,x.add(s),y.add(s),sill);
    }
  }
}
function drive() {
  const y=954.418,z=2.779;
  // Two crossing ribs land on the inside of the pool, clear of the route.
  for(const d of [-1,1]){
    const a=y+d*2.097;
    arch(v(-21.678,a),v(-15.419,y-d*2.097),5.176,white);
    // Land on the full five-cell width of the skylight slab. The arch
    // axis and the exterior fascia stay on the original survey frame.
    const inner=y+d*.746*2.5,outer=a+d*.177;
    B(-22.345,Math.min(inner,outer),z,-18.786,Math.max(inner,outer),z+.223,white);
    block(-21.807,a-.121,-21.532,a+.121);
    rod(v(-15.419,y-d*2.097,.18),v(-15.419,y-d*2.097,.483),.221,sill,12);
  }
  const left=-21.839;
  for(let j=0;j<4;j++){
    const u=left+.373+.746*j;
    for(let k=-2;k<=2;k++)lightWell(u,y+k*.746,z);
  }
  B(left-.382,y-1.865,z,left,y+1.865,z+.215,white);
  B(left+2.984,y-2.213,z-.014,-18.721,y+2.213,z+.235,white);
  place(v(-18.71,y),Y,()=>inscription('44',-.216,-.016,z+.017,.432,.167,bronze));
  fountain();
  approach();
}
// All balconies share the measured perimeter at slab edge. The wall line
// steps back behind it. The two end walls are solid white with a vertical
// service stack; only the east and west elevations carry ribbons.
export function flowerTower(p, h) {
  const inner = p.map(([x, y], i) => {
    const west = i >= 3 && i <= 13,
      east = i >= 17;
    const d = west ? 1.557 : east ? -1.517 : 0;
    return [x + d, y - (east || west ? (y - 954.75) * 0.023 : 0)];
  });
  const base = 3.071,
    dz = (h - base) / 12;
  for (let i = 0; i < p.length; i++) {
    const j = (i + 1) % p.length;
    const a = v(...p[i]),
      b = v(...p[j]),
      c = v(...inner[i]),
      d = v(...inner[j]);
    const delta = d.sub(c),
      w = delta.len();
    const flat = i === 0 || i === 15;
    place(c, delta.unit(), () => {
      for (let f = 0; f < 12; f++) {
        const z = base + dz * f,
          t = z + dz;
        if (flat) {
          const x = i === 0 ? w * 0.443 : w * 0.569;
          panel(0, x - 1.224, 0, z, t, white);
          panel(x + 1.224, w, 0, z, t, white);
          panel(x - 1.224, x + 1.224, 0, z, z + 1.204, white);
          panel(x - 1.224, x + 1.224, 0, t - 0.629, t, white);
          lights(x - 1.224, x + 1.224, z + 1.204, t - 0.629, 3, iron);
          continue;
        }
        if (w < 0.946) {
          panel(0, w, 0, z, t, white);
          continue;
        }
        const landing = [6, 10, 22, 27, 31].includes(i);
        const s = landing ? z + 0.132 : z + 0.637;
        panel(0, w, 0, z, s, white);
        panel(0, w, 0, t - 0.293, t, white);
        const x = w * 0.093;
        panel(0, x, 0, s, t - 0.293, white);
        panel(w - x, w, 0, s, t - 0.293, white);
        lights(x, w - x, s, t - 0.293, Math.ceil(w / 1.346), lead, 0, 0.756);
      }
      if (flat) for (const x of [0.108, w - 0.108]) B(x - 0.073, -0.204, base, x + 0.073, 0.066, h, white);
    });
    if (flat) continue;
    const front = b.sub(a),
      normal = Z.cross(front.unit()).scale(-0.046);
    const point = (p, t) => p.add(Z.scale(t));
    for (let f = 0; f < 12; f++) {
      const z = base + dz * f;
      quad(point(a, z - 0.079), point(b, z - 0.079), point(b, z + 0.074), point(a, z + 0.074), white);
      quad(point(a, z + 0.074), point(b, z + 0.074), point(d, z + 0.074), point(c, z + 0.074), concrete);
      quad(point(a, z - 0.079), point(c, z - 0.079), point(d, z - 0.079), point(b, z - 0.079), sill);
      quad(point(a, z + 0.119), point(b, z + 0.119), point(b, z + 1.041), point(a, z + 1.041), balustrade);
      for (const lo of [z + 0.083, z + 1.041]) {
        const l = point(a, lo).add(normal),
          r = point(b, lo).add(normal);
        quad(l, r, r.add(Z.scale(0.057)), l.add(Z.scale(0.057)), lead);
      }
      if (front.len() > 0.41)
        quad(
          point(a, z + 0.072),
          point(a.add(front.unit().scale(0.032)), z + 0.072),
          point(a.add(front.unit().scale(0.032)), z + 1.064),
          point(a, z + 1.064),
          lead,
        );
    }
  }
  plate(p, h, concrete);
  drive();
}
// 35 Walmer's long white walls sweep outward in the first four floors.
// Keep the narrow entry and footpath on the west wall at their existing
// location while defining the two photographed balcony elevations.
export function vincennes(w, z, h) {
  const n = 10,
    d = w / n,
    step = (h - z) / 16;
  const projection = (height) =>
    height > step * 4.3 ? 1.103 : 0.186 + 0.917 * Math.pow(height / (step * 4.3), 1.63);
  for (let j = 0; j < 16; j++) {
    const a = z + step * j,
      t = a + step,
      s = projection(a),
      top = projection(t);
    const y = 0.441;
    panel(0, w, y, a, a + 0.205, cream);
    panel(0, w, y, t - 0.328, t, cream);
    for (let k = 0; k < n; k++) {
      const u = k * d;
      panel(u, u + 0.438, y, a + 0.205, t - 0.328, white);
      lights(u + 0.438, u + d, a + 0.205, t - 0.328, 4, lead, y, 0.773);
      for (const x of [u, u + 0.161]) {
        quad(v(x, -s - 0.229, a), v(x, -top - 0.229, t), v(x, y + 0.017, t), v(x, y + 0.017, a), concrete);
      }
      quad(
        v(u, -s - 0.23, a),
        v(u + 0.161, -s - 0.23, a),
        v(u + 0.161, -top - 0.23, t),
        v(u, -top - 0.23, t),
        white,
      );
    }
    const depth = j < 4 ? 0.761 : 1.223;
    B(0, -depth, a - 0.063, w, y + 0.051, a + 0.098, white);
    if (j > 0) {
      B(0, -depth - 0.01, a + 0.921, w, -depth + 0.027, a + 0.99, iron);
      panel(0, w, -depth + 0.037, a + 0.121, a + 0.914, balustrade);
      for (let k = 0; k <= n; k++) B(k * d - 0.069, -depth - 0.092, a, k * d + 0.069, -s + 0.081, t, white);
    }
  }
  for (const x of [0, w]) B(x - 0.17, -1.307, z, x + 0.17, 0.713, h, white);
}
