import {churchRoof} from '../spadina-south/first-baptist.js';
import { darcyRoof, terraceTar, terraceSheet } from '../spadina-south/darcy-roofs.js';
import { ShapeUtils, Vector2 } from 'three';
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { Z } from '../../../simulation/chinatown/coordinates.js';
import { quad, B, pole } from '../core/geometry.js';
import { extensions } from './laneway-sites.js';

// Ring winding determines which side gets windows. The 2025 context file
// is predominantly clockwise. The clipped shop extensions use CCW rings.
export function footprint(id, height, points, paint) {
  const ring = points.filter((p, i) => p.sub(points.at(i - 1)).len() > 0.002);
  const ccw = ring.reduce((sum, p, i) => sum + ring.at(i - 1).cross(p).z, 0) > 0;
  if (!ccw) ring.reverse();
  const xs = ring.map((p) => p.x),
    ys = ring.map((p) => p.y);
  const l = Math.min(...xs),
    r = Math.max(...xs),
    b = Math.min(...ys),
    t = Math.max(...ys);
  const near = Math.hypot(Math.max(0, l - 218, -155 - r), Math.max(0, b - 112, -680 - t));
  return { id, height, ring, l, r, b, t, near, paint };
}

export function addExtensions(sites) {
  for (const [id, h, vertices] of extensions) {
    const p = [];
    for (let i = 0; i < vertices.length; i += 2) p.push(new V(vertices[i], vertices[i + 1]));
    sites.push(footprint(id, h, p, null));
  }
}

export function interior(site, x, y) {
  if (x < site.l || x > site.r || y < site.b || y > site.t) return false;
  let inside = false;
  const p = site.ring;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    if (p[i].y > y !== p[j].y > y && x < ((p[j].x - p[i].x) * (y - p[i].y)) / (p[j].y - p[i].y) + p[i].x)
      inside = !inside;
  }
  return inside;
}

// Adjacent shop masses are authored separately from the context, so the
// invisible seam where the extension joins the counter cannot be glazed.
function seam(site, p, normal) {
  if (site.paint) return false;
  if (Math.abs(normal.y) > 0.86) {
    if (p.y > 20 && p.y < 23.18 && normal.y < 0) return true;
    if (p.y < -31 && p.y > -35.62 && normal.y > 0) return true;
    if (site.id === 141317 && normal.y < 0 && p.y <= 39.44) return true;
  }
  if (site.id === 141303 && normal.x < -0.9 && p.x < 180.6) return true;
  if (Math.abs(p.x - 213.42) < 0.04 && normal.x < -0.9) return true;
  return false;
}

export function frontage(site, sites, a, b) {
  const midpoint = a.add(b).scale(0.5);
  const normal = b.sub(a).cross(Z).unit();
  const neighbours = sites.filter(
    (q) =>
      q !== site &&
      q.l < Math.max(a.x, b.x) + 1.24 &&
      q.r > Math.min(a.x, b.x) - 1.24 &&
      q.b < Math.max(a.y, b.y) + 1.24 &&
      q.t > Math.min(a.y, b.y) - 1.24,
  );
  const joined = seam(site, midpoint, normal);
  const distance = Math.hypot(
    Math.max(0, midpoint.x - 218, -155 - midpoint.x),
    Math.max(0, midpoint.y - 112, -680 - midpoint.y),
  );
  const road =
    (normal.x > 0.73 && (Math.abs(midpoint.x + 25) < 3.45 || Math.abs(midpoint.x - 144) < 2.05)) ||
    (normal.x < -0.73 && (Math.abs(midpoint.x - 15.4) < 3.31 || Math.abs(midpoint.x - 164) < 2.62)) ||
    (midpoint.x > 209 && Math.abs(midpoint.y + 5) < 13 && Math.abs(normal.y) > 0.77);
  const covered = (fraction) => {
    if (joined) return 1e4;
    const q = a.add(b.sub(a).scale(fraction)).add(normal.scale(0.24));
    let height = 0;
    for (const other of neighbours) if (interior(other, q.x, q.y)) height = Math.max(height, other.height);
    return height;
  };
  const pocket = (fraction, halfWidth, depth) => {
    const axis = b.sub(a),
      start = a.add(axis.scale(fraction)),
      u = axis.unit();
    for (const x of [-halfWidth, 0, halfWidth]) {
      const p = start.add(u.scale(x));
      for (const d of [0.23, depth]) {
        const q = p.sub(normal.scale(d));
        if (!interior(site, q.x, q.y)) return false;
      }
    }
    return true;
  };
  return { distance, road, covered, pocket, normal, midpoint };
}

export function triangulate(site) {
  const ring = site.ring.map((p) => new Vector2(p.x, p.y));
  return ShapeUtils.triangulateShape(ring, []);
}

// Keep the surveyed roof on the rear rooms only. The front bays have
// steep cross-gables, plus two single-storey shop extensions. The old
// 5.35 m sheet must not cut through upper panes along the street.
function behindGables(a,b,c,m,cut=-141.255){
  const points=[];
  let prev=c;
  for(const p of [a,b,c]){
    if((p.x<cut)!==(prev.x<cut))points.push(prev.add(p.sub(prev).scale((cut-prev.x)/(p.x-prev.x))));
    if(p.x>=cut)points.push(p);
    prev=p;
  }
  if(points.length>2)quad(points[0],points[1],points[2],points.at(-1),m);
}
export function roof(site) {
  const { id, height: h, ring } = site;
  if (+id===140925) return churchRoof(h,ring);
  const tar = terraceTar(+id) ?? new M(id % 2 ? 0x68615b : 0x595653, 0.141);
  const lift = Z.scale(h);
  let best = 0,
    center;
  for (const [i, j, k] of triangulate(site)) {
    const a = ring[i].add(lift),
      b = ring[j].add(lift),
      c = ring[k].add(lift);
    const area = b.sub(a).cross(c.sub(a)).z;
    if (area < 1e-5) continue;
    if (+id===140130||+id===140624) behindGables(a,b,c,tar);
    // The third west-facing bay of 87 Huron spans the roof datum.
    else if (+id===141677) behindGables(a,b,c,tar,173.421);
    else if (+id===141267 || +id===141298) terraceSheet(a,b,c,+id);
    else quad(a, b, c, c, tar);
    // The incircle fits even on a concave plan. Keep machinery and roof
    // access entirely inside the roof edge and off the adjoining building.
    if (site.near > 48 || h < 3.5) continue;
    const l = b.sub(c).len(),
      m = c.sub(a).len(),
      n = a.sub(b).len();
    const perimeter = l + m + n;
    const radius = area / perimeter;
    if (radius > best) {
      best = radius;
      center = a
        .scale(l)
        .add(b.scale(m))
        .add(c.scale(n))
        .scale(1 / perimeter);
    }
  }
  if (darcyRoof(+id,h,ring) || best < 1.46) return;
  const { x, y } = center;
  const cap = new M(0xb6b5a9, 0.352),
    steel = new M(0x757675, 0.338),
    iron = new M(0x383c3d, 0.23);
  const span = Math.min(2.25, best * 0.67);
  B(x - span, y - 0.873, h - 0.074, x + span, y + 0.873, h + 0.176, iron);
  if (id % 4 === 1) {
    // Raised wired-glass skylight and flashing.
    B(x - span + 0.073, y - 0.811, h + 0.156, x + span - 0.073, y + 0.811, h + 0.457, new M(0x536970, 0.38));
    for (let j = 0; j <= 6; j++) {
      const q = x - span + 0.073 + (j * (span - 0.073)) / 3;
      B(q - 0.033, y - 0.812, h + 0.16, q + 0.033, y + 0.812, h + 0.491, steel);
    }
    for (const j of [-1, 1])
      B(x - span, y + j * 0.803 - 0.037, h + 0.392, x + span, y + j * 0.803 + 0.037, h + 0.495, cap);
  } else {
    const top = h + (0.715 + (id % 7) * 0.099);
    B(x - span + 0.054, y - 0.777, h + 0.158, x + span - 0.054, y + 0.777, top, steel);
    B(x - span + 0.026, y - 0.834, top - 0.055, x + span - 0.026, y + 0.834, top + 0.042, cap);
    for (let i = 0; i < 5; i++)
      B(x - span + 0.159, y - 0.804, h + 0.18 + i * 0.077, x + span - 0.139, y - 0.751, h + 0.217 + i * 0.077, iron);
    for (const s of [-1, 1]) {
      const q = x + s * span * 0.51;
      pole(q, y, top + 0.014, top + 0.152, 0.366, iron, 9);
      pole(q, y, top + 0.138, top + 0.197, 0.396, steel, 9);
    }
  }
}
