import { flue } from './flues.js';
import { roofSlate } from '../../../engine/materials/masonry.js';
import { housesWall, Random, housesTone, turned, sash } from './house-joinery.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { Y, X, Z } from '../../../simulation/campus/coordinates.js';
import { spadina, axis } from '../../../simulation/campus/plan.js';
import { quad, rod, face, tile } from '../core/geometry.js';
import { M } from '../../../engine/geometry/context.js';

export const McBean = 0;

export const Clements = 1;

export const McCurdy = 2;

export const Turner = 3;

export const Volkes = 4;

export const EastLane = 5;

export const PaintedPair = 6;

export const CarvedPair = 7;

export const OLeary = 8;

export const Robert = 9;

export const StCroix = 10;

export const Doctors = 11;

// Front and lot widths use the survey's east/north coordinates in metres.
// 'exposed' marks walkable flanks as viewed from the street (1 left, 2 right).
export class Plot {
  constructor(
    no = 0,
    kind = 0,
    low = 0,
    high = 0,
    front = 0,
    cutoff = 0,
    rear = 0,
    plate = 0,
    peak = 0,
    bayLow = 0,
    bayHigh = 0,
    bayOut = 0,
    porch = 0,
    exposed = 0,
  ) {
    this.no = no;
    this.kind = kind;
    this.low = low;
    this.high = high;
    this.front = front;
    this.cutoff = cutoff;
    this.rear = rear;
    this.plate = plate;
    this.peak = peak;
    this.bayLow = bayLow;
    this.bayHigh = bayHigh;
    this.bayOut = bayOut;
    this.porch = porch;
    this.exposed = exposed;
  }
  west() {
    return this.kind == Robert || this.kind == StCroix || this.kind == Doctors;
  }
  south() {
    return !this.west() && this.front < 0;
  }
  simple() {
    return this.kind == Robert || this.kind == StCroix;
  }
  facing() {
    if (this.west()) {
      return new housesWall(new V(this.front, this.low, 0), Y.clone());
    }
    if (this.south()) {
      return new housesWall(new V(this.high, this.front, 0), X.scale(-1));
    }
    return new housesWall(new V(this.low, this.front, 0), X.clone());
  }
  width() {
    return this.high - this.low;
  }
  depth() {
    return Math.abs(this.front - this.cutoff);
  }
  length() {
    return Math.abs(this.front - this.rear);
  }
  a() {
    return this.south() ? this.high - this.bayHigh : this.bayLow - this.low;
  }
  b() {
    return this.south() ? this.high - this.bayLow : this.bayHigh - this.low;
  }
  portal() {
    return this.a() > this.width() - this.b() ? this.a() * 0.5 : (this.b() + this.width()) * 0.5;
  }
  limit(u, inset = 9.836) {
    if (this.simple()) {
      return -7.78 - this.front;
    }
    if (this.west()) {
      return spadina - 16 - this.front;
    }
    let p = this.facing().at(u, 0, 0);
    return Math.abs(p.y - axis(p.x)) - inset;
  }
}

// The front slope continues under the intersecting cross-gable. Its valleys
// are cut along the exact line of intersection with the two smaller pitches.
export function roofSlope(a, b, c, d, shade, strips, seed) {
  // a-b is always the eave and d-c the ridge. Change the direction
  // along the eave on opposite pitches, retaining the shingle lap.
  if (b.sub(a).cross(c.sub(a)).z < 0) [a,b,c,d]=[b,a,d,c];
  let rng = new Random(seed >>> 0);
  quad(a,b,c,d,new M(housesTone(shade,0.77),roofSlate));
  let pt = (s, h, z) => {
    return a
      .scale(1 - s)
      .add(b.scale(s))
      .scale(1 - h)
      .add(
        d
          .scale(1 - s)
          .add(c.scale(s))
          .scale(h),
      )
      .add(Z.scale(z));
  };
  for (let j = 0; j < strips; j++) {
    let lo = j / strips,
      hi = (j + 1) / strips;
    let p = pt(0, lo, 0.025),
      q = pt(1, lo, 0.025),
      r = pt(1, hi, 0.006),
      s = pt(0, hi, 0.006);
    quad(p.clone(), q.clone(), r.clone(), s.clone(), new M(housesTone(shade,rng.sample(0.936,1.067)),roofSlate));
    quad(p.sub(Z.scale(0.019)), q.sub(Z.scale(0.019)), q.clone(), p.clone(), new M(housesTone(shade, 0.615)));
    if (j % 4 == 2) {
      let u = rng.sample(0.17, 0.76);
      quad(
        pt(u, lo, 0.026),
        pt(u + 0.094, lo, 0.026),
        pt(u + 0.094, hi, 0.007),
        pt(u, hi, 0.007),
        new M(housesTone(shade,rng.sample(0.89,1.13)),roofSlate),
      );
    }
  }
}

export function chimney(w, left, d, base, top, brick) {
  w.slab(left, left + 0.52, d, d + 0.811, base, top, duplicate(brick));
  w.slab(left - 0.038, left + 0.562, d - 0.038, d + 0.85, top - 0.267, top - 0.192, new M(0x6e4430));
  w.slab(left - 0.081, left + 0.604, d - 0.096, d + 0.916, top - 0.165, top - 0.082, new M(0x995745));
  w.slab(left - 0.102, left + 0.621, d - 0.114, d + 0.934, top - 0.088, top + 0.018, new M(0x8a7c72));
  for (let t of [d + 0.197, d + 0.603]) {
    const p = w.at(left + 0.27, t, top + 0.014);
    flue(p.x, p.y, p.z, 0.282, 0.159, { compact: true });
  }
}

export function gutter(w, a, b, d, z, m) {
  if (b - a < 0.028) {
    return;
  }
  w.slab(a, b, d - 0.033, d + 0.072, z - 0.104, z, m);
  w.slab(a, b, d + 0.061, d + 0.084, z - 0.033, z + 0.009, m);
  for (let x = a + 0.261; x < b - 0.11; x += 0.985) {
    w.slab(x, x + 0.023, d + 0.041, d + 0.094, z - 0.087, z + 0.011, new M(0x524f4b));
  }
}

export function mainRoof(p, w, f) {
  let width = p.width(),
    depth = p.depth(),
    e = p.plate,
    s = p.peak * 1.04,
    r = depth * 0.472;
  let sideA = p.exposed & 1 ? -0.137 : 0,
    sideB = width + (p.exposed & 2 ? 0.137 : 0);
  let z = e - (0.201 * s) / r;
  let a = w.at(sideA, 0.201, z),
    b = w.at(sideB, 0.201, z),
    c = w.at(sideB, -r, e + s),
    d = w.at(sideA, -r, e + s);
  roofSlope(a.clone(), b.clone(), c.clone(), d.clone(), f.roof, p.simple() ? 14 : 28, p.no);
  const rear=-depth-0.18;
  roofSlope(w.at(sideA,rear,e-0.12),w.at(sideB,rear,e-0.12),c,d,housesTone(f.roof,0.97),p.simple()?15:29,11147+p.no);
  const zinc=new M(0x5b5c5b,0.348);
  gutter(w,sideA,sideB,rear-0.069,e-0.158,zinc);
  // Capping over the party wall descends on both sides of the ridge.
  const peak=w.at(sideA,-r,e+s+0.043);
  rod(peak,w.at(sideA,0.201,z+0.032),0.038,zinc,5);
  rod(peak,w.at(sideA,rear,e-0.085),0.038,zinc,5);
  rod(c.add(Z.scale(0.013)), d.add(Z.scale(0.013)), 0.083, new M(f.roof, 0.132), 6);
  w.slab(sideA, sideB, -depth - 0.183, -depth + 0.04, e - 0.221, e - 0.091, new M(f.trim));
  let extent = p.kind == McCurdy ? 0.01 : 0.119;
  w.slab(sideA, sideB, -0.033, 0.181, e - 0.213, e - 0.032, new M(f.trim));
  w.slab(sideA, sideB, 0.157, 0.221, e - 0.128, e - 0.051, new M(f.sash));
  if (p.kind == McCurdy || p.kind == Turner || p.kind == Volkes) {
    gutter(w, sideA, p.a(), 0.231, e - 0.112, new M(0x565858));
    gutter(w, p.b(), sideB, 0.231, e - 0.112, new M(0x565858));
  } else {
    gutter(w, sideA, p.a() - extent, 0.231, e - 0.112, new M(0x514c48));
    gutter(w, p.b() + extent, sideB, 0.231, e - 0.112, new M(0x514c48));
  }
  for (let side = 0; side < 2; side++) {
    let x = side ? width : 0;
    const gable=(x,m)=>{
      const l=w.at(x,0,e), h=w.at(x,-r,e+s), t=w.at(x,-depth,e);
      if(side)quad(l,t,h,h,m);
      else quad(l,h,t,t,m);
    };
    gable(x,new M(housesTone(0x826958,0.87)));
    if (p.exposed & (1 << side)) {
      let edge = side ? sideB : sideA;
      let u = w.at(edge, 0.201, z),
        v = w.at(edge, -r, e + s),
        t = w.at(edge, -depth - 0.18, e - 0.12);
      face(u.clone(), v.sub(u), Z.scale(-0.149), new M(f.trim));
      face(v.clone(), t.sub(v), Z.scale(-0.149), new M(f.trim));
      face(u.sub(Z.scale(0.149)), v.sub(u), w.u.scale(x - edge), new M(0x61584f));
      face(v.sub(Z.scale(0.149)), t.sub(v), w.u.scale(x - edge), new M(0x61584f));
      let out = x + (side ? 0.018 : -0.018);
      gable(out,duplicate(f.brick));
      let g = side
        ? new housesWall(w.at(out, -r, 0), w.out.scale(-1))
        : new housesWall(w.at(out, -r, 0), w.out.clone());
      g.slab(-0.42, 0.42, -0.014, 0.04, e + 0.28, e + 1.127, new M(0x755f4d));
      g.flat(-0.365, 0.365, 0.043, e + 0.318, e + 1.056, new M(0x262627));
      for (let k = e + 0.36; k < e + 1.056; k += 0.095) {
        g.slab(-0.37, 0.37, 0.039, 0.091, k, k + 0.034, new M(f.sash));
      }
    }
  }
  if (p.no % 5 != 2) {
    const left=p.a()<0.82 ? width-0.695 : 0.184;
    chimney(w,left,-r-0.95,e+0.582*s,e+s+0.59,duplicate(f.brick));
    const height=t=>e+s+(t+r)*(s+0.12)/(depth+0.18-r);
    for(const x of [left,left+0.52]){
      for(let k=0;k<5;k++){
        const t=-r-1.036+0.191*k;
        const h=height(t);
        w.slab(x-0.049,x+0.049,t,t+0.215,h-0.048,h+0.183,zinc);
      }
    }
    for(const t of [-r-0.964,-r-0.123]){
      const h=height(t);
      w.slab(left-0.054,left+0.578,t-0.047,t+0.046,h-0.02,h+0.192,zinc);
    }
  }
}

export function bracket(w, x, d, z, size, col, carved) {
  let l = x - 0.065 * size,
    r = x + 0.065 * size;
  w.slab(l, r, d - 0.01, d + 0.14 * size, z - 0.53 * size, z, new M(col));
  w.slab(l, r, d, d + 0.432 * size, z - 0.124 * size, z, new M(col));
  w.slab(l - 0.022, r + 0.022, d + 0.002, d + 0.45 * size, z - 0.079 * size, z + 0.017, new M(col));
  let a = w.at(x, d + 0.079 * size, z - 0.454 * size),
    b = w.at(x, d + 0.381 * size, z - 0.109 * size);
  rod(a.clone(), b.clone(), 0.059 * size, new M(col), 6);
  if (carved) {
    turned(w, x, d + 0.369 * size, z - 0.468 * size, 0.393 * size, 0.046 * size, col, true);
    w.wallEdge(x, d + 0.353 * size, z - 0.484 * size, z - 0.411 * size, 0.051 * size, new M(col), 6);
    w.slab(l - 0.019, r + 0.019, d, d + 0.177 * size, z - 0.54 * size, z - 0.476 * size, new M(col));
  }
}

export function vergeBoard(w, left, low, right, high, d, thick, paint) {
  // Both bargeboards are drawn from the eave to the apex. Exchange
  // the endpoints on the right so the exposed edge faces up and the
  // painted moulding returns to the gable without an open back.
  let a = w.at(left, d, low), b = w.at(right, d, high);
  if (left > right) [a, b] = [b, a];
  const t = Z.scale(-thick), s = w.out.scale(-0.078), u = b.sub(a);
  const timber = new M(paint, 0.0218), soffit = new M(housesTone(paint, 0.83), 0.0218);
  face(a.add(t), u, t.scale(-1), timber);
  face(a, u, s, timber);
  face(a.add(t), s, u, soffit);
  face(a.add(s), u, t, soffit);
  face(a, s, t, timber);
  face(b, t, s, timber);
}

export function crossGable(p, f, w) {
  let plain = p.kind == McCurdy,
    wide = p.kind == Turner || p.kind == Volkes;
  let mid = wide ? p.width() * 0.5 : (p.a() + p.b()) * 0.5;
  let radius = wide ? p.width() * 0.482 : (p.b() - p.a()) * 0.5;
  if (plain) {
    radius += 0.087;
  }
  let depth = plain ? 0.096 : wide ? 0.184 : p.bayOut + 0.062;
  let over = Math.min(0.214, Math.min(mid, p.width() - mid) - radius + 0.047);
  let e = p.plate,
    s = p.peak,
    h = e + s,
    run = (p.depth() * 0.472) / 1.04;
  let head = depth + 0.267;
  let trim = f.trim,
    accent = f.sash;
  w.slab(mid - radius, mid + radius, -0.006, depth, e - 0.131, e + 0.007, new M(trim));
  w.slab(mid - radius - 0.037, mid + radius + 0.037, 0.024, depth + 0.091, e - 0.226, e - 0.127, new M(accent));
  w.slab(mid - radius - 0.056, mid + radius + 0.056, depth + 0.061, depth + 0.127, e - 0.163, e - 0.096, new M(trim));
  if (!plain && !wide) {
    let detailed = p.kind == McBean || p.kind == Clements || p.kind == Doctors;
    for (let u of [-1, 1]) {
      bracket(w, mid + u * (radius - 0.769), depth - 0.239, e - 0.219, 0.844, trim, detailed);
      bracket(w, mid + u * (radius - 0.941), depth - 0.113, e - 0.219, 0.652, accent, false);
    }
    if (p.kind == Clements) {
      bracket(w, mid, depth - 0.091, e - 0.219, 0.891, trim, true);
    }
  }
  let top = w.at(mid, depth, h);
  let infill =
    plain && p.no % 4 ? tile('grit', 1.7, 0xf4e9db) : p.kind == Clements ? new M(0x89614b) : duplicate(f.brick);
  if (wide || p.kind == Robert || plain) {
    infill = p.no % 3 ? duplicate(infill) : new M(housesTone(trim, 0.873));
  }
  let half = wide ? 0.404 : 0.375;
  let level = h - (s * half) / radius;
  let t = w.at(mid - half, depth, level),
    u = w.at(mid + half, depth, level);
  quad(w.at(mid - radius, depth, e), w.at(mid - half, depth, e), t.clone(), t.clone(), duplicate(infill));
  quad(w.at(mid + half, depth, e), w.at(mid + radius, depth, e), u.clone(), u.clone(), duplicate(infill));
  quad(t.clone(), u.clone(), top.clone(), top.clone(), duplicate(infill));
  let g = w.move(mid, depth);
  if (s >= 2.21 && level > e + 1.454 && p.kind != McCurdy) {
    let attic = duplicate(f);
    attic.brick = infill;
    sash(g, attic, -half, half, e, level, 0, 0.612, e + 0.24, Math.min(e + 1.385, level - 0.192), 0.106, p.no, false);
  } else {
    g.flat(-half, half, 0, e, level, duplicate(infill));
    let topZ = Math.min(h - 0.612, level - 0.081);
    g.slab(-0.246, 0.246, -0.02, 0.039, e + 0.314, topZ, new M(trim));
    g.flat(-0.182, 0.182, 0.044, e + 0.376, topZ - 0.056, new M(0x272628));
    for (let z = e + 0.405; z < topZ - 0.055; z += 0.074) {
      g.slab(-0.182, 0.182, 0.036, 0.082, z, z + 0.028, new M(accent));
    }
  }
  for (let sign of [-1, 1]) {
    let x = mid + sign * (radius + over),
      z = e - (over * s) / radius;
    let a = w.at(x, head, z),
      b = w.at(mid, head, h),
      c = w.at(mid, -run, h),
      d = w.at(x, 0.028, z);
    roofSlope(a, d, c, b, f.roof, p.simple() ? 11 : 19, 17 * p.no + Math.trunc(sign));
    rod(c.clone(), w.at(mid + sign * radius, 0, e), 0.048, new M(0x595c58, 0.218), 6);
    vergeBoard(w, x, z, mid, h, head + 0.038, 0.164, trim);
    vergeBoard(w, x, z, mid, h, head + 0.061, 0.053, accent);
    face(a.clone(), d.sub(a), Z.scale(-0.134), new M(trim));
    let inset = head - 0.041;
    if (p.kind == McBean || p.kind == Doctors) {
      for (let k = 0; k < 5; k++) {
        let t = 0.119 + 0.124 * k;
        let start = mid + sign * radius * t,
          end = mid + sign * radius * (t + 0.121),
          height = h - s * (t + 0.127);
        g.slab(
          Math.min(start, end) - mid,
          Math.max(start, end) - mid,
          inset - depth - 0.042,
          inset - depth + 0.017,
          height - 0.098,
          height,
          new M(trim),
        );
        turned(w, (start + end) * 0.5, inset, height - 0.239, 0.145, 0.025, accent, false);
      }
    }
  }
  rod(w.at(mid, head + 0.078, h + 0.016), w.at(mid, -run, h + 0.016), 0.057, new M(f.roof, 0.162), 7);
  if (p.kind == McBean || p.kind == Clements || p.kind == Doctors) {
    let low = h - 0.742;
    w.slab(mid - radius * 0.266, mid + radius * 0.266, head - 0.088, head + 0.008, low, low + 0.089, new M(trim));
    turned(w, mid, head - 0.063, low - 0.326, 1.164, 0.048, trim, true);
    for (let dir of [-1, 1]) {
      let a = w.at(mid, head - 0.089, h - 0.177),
        b = w.at(mid + dir * radius * 0.183, head - 0.089, low + 0.068);
      rod(a.clone(), b.clone(), 0.041, new M(accent), 6);
    }
  }
}
