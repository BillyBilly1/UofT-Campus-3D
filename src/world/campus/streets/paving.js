import { clamp, V, duplicate, append, floatBits, copyRows } from '../../../engine/geometry/math.js';
import { axis, spadina, huron, george } from '../../../simulation/campus/plan.js';
import { quad, PI, tile } from '../core/geometry.js';
import { Z, X, Y } from '../../../simulation/campus/coordinates.js';
import { unit, pulse, blend, west, east } from '../../../simulation/campus/grade.js';
import { M, scene } from '../../../engine/geometry/context.js';
import { VertexBuffer } from '../../../engine/geometry/buffer.js';
import { Tree } from '../landscape/grove.js';
import { fields } from '../landscape/turf.js';
import { carriageway, neighbourhood, transverse } from './junctions.js';
import { commonLand } from '../buildings/common.js';

export class pavingRandom {
  constructor(seed = 0) {
    this.seed = seed;
  }
  bits() {
    let n = (this.seed += 0x9e3779b9);
    n = Math.imul((n ^ (n >>> 16)) >>> 0, 0x21f0aaad) >>> 0;
    n = Math.imul((n ^ (n >>> 15)) >>> 0, 0x735a2d97) >>> 0;
    return (n ^ (n >>> 15)) >>> 0;
  }
  get(a = 0, b = 1) {
    return a + ((b - a) * (this.bits() >>> 8)) / 16777216;
  }
  choose(colors) {
    return colors[this.bits() % colors.length];
  }
}

export function shade(c, f) {
  let a = 0;
  for (let i of [0, 8, 16]) {
    a |= clamp(Math.trunc(((c >> i) & 255) * f + 0.5), 0, 255) << i;
  }
  return a;
}

export function blendColor(c, d, t) {
  let a = 0;
  for (let i of [0, 8, 16]) {
    a |= clamp(Math.trunc(((c >> i) & 255) * (1 - t) + ((d >> i) & 255) * t + 0.5), 0, 255) << i;
  }
  return a;
}

export function along(x, offset, z) {
  return new V(x, axis(x) + offset, z);
}

export function pavingCap(a, b, c, d, m) {
  if (b.sub(a).cross(d.sub(a)).z < 0) {
    quad(a.clone(), d.clone(), c.clone(), b.clone(), m);
  } else {
    quad(a.clone(), b.clone(), c.clone(), d.clone(), m);
  }
}

export function wedge(a, b, c, m) {
  if (b.sub(a).cross(c.sub(a)).z < 0) {
    quad(a.clone(), c.clone(), b.clone(), b.clone(), m);
  } else {
    quad(a.clone(), b.clone(), c.clone(), c.clone(), m);
  }
}

export function rib(a, b, half, m) {
  let t = Z.cross(b.sub(a)).unit().scale(half);
  quad(a.sub(t), b.sub(t), b.add(t), a.add(t), m);
}

export function apron(x0, x1, a, b, z, m) {
  let part = (l, h) => {
    pavingCap(along(l, a, z), along(h, a, z), along(h, b, z), along(l, b, z), m);
  };
  for (let knot of [64.305, 90.974, spadina, huron, george]) {
    if (x0 < knot && x1 > knot) {
      part(x0, knot);
      x0 = knot;
    }
  }
  part(x0, x1);
}

export function pavingLevel(x0, x1, y0, y1, z, m) {
  pavingCap(new V(x0, y0, z), new V(x1, y0, z), new V(x1, y1, z), new V(x0, y1, z), m);
}

export function chip(r, p, size, height, m, count = 5, aspect = 1) {
  let a = r.get(-PI, PI);
  let e = X.scale(Math.cos(a)).add(Y.scale(Math.sin(a))),
    n = Z.cross(e).scale(aspect);
  let top = p.add(Z.scale(height)).add(e.scale(size * 0.07));
  let start = new V(),
    prev = new V();
  for (let i = 0; i <= count; i++) {
    let t = ((i + r.get(-0.16, 0.16)) * 2 * PI) / count;
    let q =
      i == count
        ? start.clone()
        : p
            .add(
              e
                .scale(Math.cos(t))
                .add(n.scale(Math.sin(t)))
                .scale(size * r.get(0.66, 1.17)),
            )
            .sub(Z.scale(height * 0.54 + 0.0005));
    if (i) {
      wedge(top.clone(), prev.clone(), q.clone(), m);
    } else {
      start = q;
    }
    prev = q;
  }
}

// Low, tapered tactile domes. Match the local slope of each iron sector.
export function button(p, normal, radius, base, worn) {
  let u = normal.cross(Y).unit(),
    v = normal.cross(u);
  let top = p.add(normal.scale(0.0059));
  let radial = (i) => {
    let a = (i * 2 * PI) / 5;
    return u.scale(Math.cos(a)).add(v.scale(Math.sin(a)));
  };
  for (let i = 0; i < 5; i++) {
    let a = radial(i),
      b = radial(i + 1);
    let l = top.add(a.scale(radius * 0.59)),
      h = top.add(b.scale(radius * 0.59));
    quad(
      p.add(a.scale(radius)).sub(Z.scale(0.0007)),
      p.add(b.scale(radius)).sub(Z.scale(0.0007)),
      h.clone(),
      l.clone(),
      duplicate(base),
    );
    wedge(top.clone(), l.clone(), h.clone(), duplicate(worn));
  }
}

// Three physical sizes of poured sidewalk panel. The exposed gravel sits
// in the same piecewise planar relief as the concrete, even on a panel
// turned end-for-end. The placement keeps the main deck's survey pitch.
export class PanelSize {
  constructor(w = 0, h = 0) {
    this.w = w;
    this.h = h;
  }
}

export const panels = [new PanelSize(1.715, 2.04), new PanelSize(1.584, 1.64), new PanelSize(1.97, 2.12)];

export const finishes = 3;

export const aggregateSites = [];

export function cementRise(finish, u, t) {
  let height = (i, j) => {
    if (!i || !j || i == 4 || j == 4) {
      return 0;
    }
    let cup = finish == 0 ? -0.00174 : finish == 1 ? 0.00085 : 0.00196;
    return (
      cup * Math.sin(0.25 * PI * i) * Math.sin(0.25 * PI * j) + 0.00089 * Math.sin(2.19 * i + 1.81 * j + 2.5 * finish)
    );
  };
  let x = 4 * unit(u),
    y = 4 * unit(t);
  let i = Math.min(3, Math.trunc(x)),
    j = Math.min(3, Math.trunc(y));
  x -= i;
  y -= j;
  let a = height(i, j),
    b = height(i + 1, j + 1);
  let c = y > x ? height(i, j + 1) : height(i + 1, j);
  return (1 - Math.max(x, y)) * a + Math.min(x, y) * b + Math.abs(x - y) * c;
}

// Flat, broken facets of light limestone and dark chert. Only the high
// tips protrude by a millimetre or two. The rest is buried in the paste.
export function mineral(r, p, size, height, tint) {
  let angle = r.get(-PI, PI),
    aspect = r.get(0.43, 0.97);
  let u = X.scale(Math.cos(angle)).add(Y.scale(Math.sin(angle))),
    w = Z.cross(u).scale(aspect);
  let flat = r.get(0.38, 0.79);
  let n = 4 + (r.bits() % 2 | 0);
  let low = Array.from({ length: 5 }, () => new V()),
    top = Array.from({ length: 5 }, () => new V());
  for (let j = 0; j < n; j++) {
    let a = ((j + r.get(-0.17, 0.17)) * 2 * PI) / n;
    let t = u
      .scale(Math.cos(a))
      .add(w.scale(Math.sin(a)))
      .scale(size * r.get(0.72, 1.11));
    low[j] = p.add(t).sub(Z.scale(0.0011));
    top[j] = p.add(t.scale(flat)).add(Z.scale(height * r.get(0.62, 1.13)));
  }
  for (let j = 0; j < n; j++) {
    let k = (j + 1) % n;
    quad(low[j].clone(), low[k].clone(), top[k].clone(), top[j].clone(), new M(shade(tint, r.get(0.84, 1.02))));
  }
  for (let j = 1; j < n - 1; j++) {
    wedge(top[0].clone(), top[j].clone(), top[j + 1].clone(), new M(shade(tint, r.get(0.96, 1.09))));
  }
}

// Inset the instanced middle from the saw cut. Both meshes close against
// exactly the same flat perimeter. The older slabs have slight dishing,
// shallow spalls and isolated, harder aggregates standing proud of it.
export const border = 0.047;

export function finishColor(f) {
  let shades = [0xf5efeb, 0xf6f4f1, 0xefece8];
  return tile('sidewalk', 2.1, shades[f]);
}

export const finePitch = 40;

export class PanelCore {
  constructor(size, f, fine) {
    this.w = size.w - 2 * border;
    this.h = size.h - 2 * border;
    this.n = fine ? finePitch : 4;
    this.vertices = Array.from({ length: 41 }, () => Array.from({ length: 41 }, () => new V()));
    {
      let r = new pavingRandom((3471029 + 623 * f + 317 * this.w) >>> 0);
      let m = finishColor(f);
      for (let i = 0; i <= this.n; i++) {
        for (let j = 0; j <= this.n; j++) {
          let u = i / this.n,
            t = j / this.n;
          let x = (u - 0.5) * this.w,
            y = (t - 0.5) * this.h;
          let z = cementRise(f, u, t);
          if (fine && i && i < this.n && j && j < this.n) {
            let a = x + 0.24 * (f - 1),
              b = y - 0.046 * f;
            let chip = pulse((a - 0.21) / 0.051) * pulse((b - 0.26) / 0.041);
            let pit = pulse((a + 0.43) / 0.057) * pulse((b + 0.22) / 0.094);
            z += 0.00034 * Math.sin(33.1 * a + 2.51 * t) * Math.cos(17.51 * b + f);
            z += r.get(-0.00054, 0.00046) - 0.00163 * chip - 0.00121 * pit;
          }
          this.vertices[i][j] = new V(x, y, z);
          if (i && j) {
            let a = this.vertices[i - 1][j - 1].clone(),
              b = this.vertices[i][j - 1].clone(),
              c = this.vertices[i][j].clone(),
              d = this.vertices[i - 1][j].clone();
            wedge(a.clone(), b.clone(), c.clone(), m);
            wedge(a.clone(), c.clone(), d.clone(), m);
          }
        }
      }
    }
  }
  point(u, t) {
    let a = unit(u) * this.n,
      b = unit(t) * this.n;
    let i = Math.min(this.n - 1, Math.trunc(a)),
      j = Math.min(this.n - 1, Math.trunc(b));
    let x = a - i,
      y = b - j;
    let c = (y > x ? this.vertices[i][j + 1] : this.vertices[i + 1][j]).clone();
    return this.vertices[i][j]
      .scale(1 - Math.max(x, y))
      .add(this.vertices[i + 1][j + 1].scale(Math.min(x, y)))
      .add(c.scale(Math.abs(x - y)));
  }
}

export function aggregate(dest) {
  let first = dest.high.length >>> 0;
  let hold = new VertexBuffer();
  [hold, scene.v] = [scene.v, hold];
  for (let size = 0; size < 3; size++) {
    for (let f = 0; f < finishes; f++) {
      let { w: w, h: h } = panels[size];
      for (let fine of [1, 0]) {
        let r = new pavingRandom((579849 + 881 * size + 3571 * f) >>> 0);
        let core = new PanelCore(panels[size], f, fine);
        let count = fine ? Math.trunc(w * h * 635) : 4;
        let x = 0,
          d = 0;
        for (let i = 0; i < count; i++) {
          let cluster = i > 13 && r.get() < 0.24;
          if (cluster) {
            x = clamp(x + r.get(-0.068, 0.068), 0.019, core.w - 0.019);
            d = clamp(d + r.get(-0.053, 0.053), 0.019, core.h - 0.019);
          } else {
            x = r.get(0.023, core.w - 0.023);
            d = r.get(0.022, core.h - 0.022);
          }
          let p = core.point(x / core.w, d / core.h);
          let flat = i < 4 || r.get() < 0.116;
          let radius = flat ? r.get(0.0034, 0.0104) : r.get(0.0041, 0.0134);
          let height = flat ? r.get(0.00062, 0.00185) : r.get(0.00071, 0.00162);
          let tint = r.choose([
            0x98887b, 0xbbae9d, 0x766a60, 0xcabbac, 0x918780, 0x6e6760, 0xd6c9b8, 0x888079, 0x695a50, 0xd1c3ae,
            0x887261, 0x645a52, 0x514940, 0x837973,
          ]);
          if (flat) {
            mineral(r, p.clone(), radius, height, tint);
          } else {
            chip(r, p.clone(), radius, height, new M(tint), 5, r.get(0.38, 0.94));
          }
        }
        let list = fine ? dest.high : dest.low;
        append(list, new VertexBuffer());
        [list[list.length - 1], scene.v] = [scene.v, list[list.length - 1]];
      }
    }
  }
  [hold, scene.v] = [scene.v, hold];
  for (let site of aggregateSites) {
    site.model += first;
    dest.placements.push(site);
  }
}

// Find the actual receiving triangle before setting a small stone or
// scar into a panel. The finish can vary several millimetres across it.
export function deckHeight(first, last, p) {
  let z = p.z;
  for (let i = first; i < last; i += 3) {
    let a = scene.v[i].p.clone(),
      u = scene.v[i + 1].p.sub(a),
      w = scene.v[i + 2].p.sub(a),
      q = p.sub(a);
    let area = u.cross(w).z;
    if (Math.abs(area) < 1e-8) {
      continue;
    }
    let x = q.cross(w).z / area,
      y = u.cross(q).z / area;
    if (Math.min(x, y, 1 - x - y) < -0.0001) {
      continue;
    }
    z = Math.max(z, a.z + x * u.z + y * w.z);
  }
  return z;
}

// A shared panel section. The bevel rolls down to the recessed sealant. A
// slab with a split gets two fracture faces and an exposed bottom to the cut.
export function pavingSlab(r, x0, x1, a, b, tint, broken, fine = true, cut0 = 0, cut1 = 0) {
  let w = x1 - x0,
    h = b - a;
  let top = tile('sidewalk', 2.1, tint);
  let bias = r.get(-0.0012, 0.0012),
    cup = r.get(-0.0021, 0.0025);
  let details = fine && !broken;
  let finish = 0;
  let flip = false;
  if (details) {
    let size = x0 < spadina ? 0 : x0 < huron ? 1 : 2;
    let pick = new pavingRandom(((Math.imul(floatBits(x0), 318361) >>> 0) + floatBits(a)) >>> 0);
    finish = pick.bits() % (finishes >>> 0) | 0;
    flip = (pick.bits() & 1) >>> 0;
    let x = (x0 + x1) * 0.5;
    let yaw = Math.atan2(axis(x1) - axis(x0), w) + (flip ? PI : 0);
    aggregateSites.push(
      new Tree((size * finishes + finish) >>> 0, along(x, (a + b) * 0.5, 0.145 + bias), yaw, 1, 1, 8.8),
    );
  }
  let p = (dx, dy) => {
    let d = Math.min(dx, w - dx, dy, h - dy);
    let z = 0.145 + bias - 0.0065 * (1 - unit(d / 0.009));
    if (details) {
      let u = (dx - 0.009) / (w - 0.018),
        t = (dy - 0.009) / (h - 0.018);
      z += cementRise(finish, flip ? 1 - u : u, flip ? 1 - t : t);
    } else {
      z +=
        cup * Math.sin((PI * dx) / w) * Math.sin((PI * dy) / h) +
        0.00079 * Math.sin(7.1 * (x0 + dx) + dy) * Math.cos(13.9 * dy) * unit(d / 0.047);
    }
    return along(x0 + dx, a + dy, z);
  };
  if (details) {
    let site = aggregateSites[aggregateSites.length - 1];
    let cs = Math.cos(site.yaw),
      sn = Math.sin(site.yaw);
    let u = new V(cs, sn, 0),
      t = new V(-sn, cs, 0);
    let size = panels[Math.trunc(site.model / (finishes >>> 0))];
    let outside = [p(0, 0), p(w, 0), p(w, h), p(0, h)];
    let corners = Array.from({ length: 4 }, () => new V()),
      inset = Array.from({ length: 4 }, () => new V());
    for (let k = 0; k < 4; k++) {
      let right = k == 1 || k == 2,
        near = k < 2;
      corners[k] = p(right ? w - 0.009 : 0.009, near ? 0.009 : h - 0.009);
      let x = (Math.trunc(right) == Math.trunc(flip) ? -1 : 1) * (0.5 * size.w - border);
      let y = (Math.trunc(near) == Math.trunc(flip) ? 1 : -1) * (0.5 * size.h - border);
      inset[k] = site.origin.add(u.scale(x)).add(t.scale(y));
    }
    let first = scene.v.length;
    for (let k = 0; k < 4; k++) {
      let j = (k + 1) % 4;
      pavingCap(outside[k].clone(), outside[j].clone(), corners[j].clone(), corners[k].clone(), finishColor(finish));
      pavingCap(corners[k].clone(), corners[j].clone(), inset[j].clone(), inset[k].clone(), finishColor(finish));
    }
    for (let i = first; i < scene.v.length; i++) {
      let q = scene.v[i].p.sub(site.origin.clone());
      scene.v[i].u = (q.x * cs + q.y * sn) / 2.1;
      scene.v[i].v = (q.y * cs - q.x * sn) / 2.1;
    }
  } else {
    if (!broken) {
      let n = 3;
      let t = (i, size) => {
        if (i == 0 || i == n) {
          return i ? size : 0;
        }
        return 0.009 + ((size - 0.018) * (i - 1)) / (n - 2);
      };
      let previous = Array.from({ length: 4 }, () => new V()),
        row = Array.from({ length: 4 }, () => new V());
      for (let i = 0; i <= n; i++) {
        for (let j = 0; j <= n; j++) {
          row[j] = p(t(i, w), t(j, h));
          if (i && j) {
            pavingCap(previous[j - 1].clone(), row[j - 1].clone(), row[j].clone(), previous[j].clone(), duplicate(top));
          }
        }
        copyRows(row, n + 1, previous);
      }
    } else {
      let cut = r.get(0.32, 0.72) * w,
        slope = r.get(-0.19, 0.19),
        walk = 0;
      let previous = Array.from({ length: 10 }, () => new V()),
        row = Array.from({ length: 10 }, () => new V());
      for (let j = 0; j <= 24; j++) {
        let v = j == 0 ? 0 : j == 24 ? h : 0.009 + ((h - 0.018) * (j - 1)) / 22;
        walk = 0.81 * walk + r.get(-0.019, 0.019);
        let d = clamp(cut + v * slope + walk + 0.039 * Math.sin(v * 8.2 + x0), 0.11, w - 0.11);
        if (cut0 > 0) {
          let shift = walk + 0.048 * Math.sin(v * 7.18 + x0) + r.get(-0.008, 0.009);
          d = cut0 + ((cut1 - cut0) * v) / h + shift * blend(0, 0.215, Math.min(v, h - v));
        }
        let t = r.get(0.00063, 0.0023) * (cut0 > 0 ? 1.56 : 1);
        row[0] = p(0, v);
        row[1] = p(0.009, v);
        row[8] = p(w - 0.009, v);
        row[9] = p(w, v);
        for (let s of [-1, 1]) {
          let k = s > 0 ? 5 : 4;
          row[k] = p(d + t * s, v).sub(Z.scale(0.009));
          row[k + s] = p(d + t * s, v).sub(Z.scale(0.0026));
          row[k + 2 * s] = p(d + t * s * r.get(1.6, 3.8), v);
        }
        if (j) {
          for (let i = 0; i < 9; i++) {
            let type = Math.abs(i - 4);
            let m =
              type == 0 ? new M(0x282323) : type == 1 ? new M(0x554739) : type == 2 ? new M(0x938779) : duplicate(top);
            pavingCap(previous[i].clone(), previous[i + 1].clone(), row[i + 1].clone(), row[i].clone(), m);
          }
        }
        copyRows(row, 10, previous);
      }
    }
  }
  for (let [c, d] of [
    [p(0, 0), p(w, 0)],
    [p(w, 0), p(w, h)],
    [p(w, h), p(0, h)],
    [p(0, h), p(0, 0)],
  ]) {
    quad(c.sub(Z.scale(0.036)), d.sub(Z.scale(0.036)), d.clone(), c.clone(), new M(0x786a5e));
  }
  if (!fine) {
    return;
  }
  let n = Math.trunc(r.get(5, 13));
  for (let i = 0; i < n; i++) {
    let gum = r.get() < 0.19;
    let size = gum ? r.get(0.011, 0.029) : r.get(0.004, 0.014);
    let q = p(r.get(0.037, w - 0.037), r.get(0.037, h - 0.037));
    let c = gum ? r.choose([0x66584d, 0x463d38, 0x74665d]) : r.choose([0xcabfa9, 0xe2d5ba, 0x8c8070, 0x54483f]);
    chip(r, q.clone(), size, r.get(0.0014, 0.0031), new M(c), gum ? 7 : 4, r.get(0.49, 1.1));
  }
}

export function walk(r, x0, x1, a, b, length, fine = true) {
  if (b < a) {
    [a, b] = [b, a];
  }
  apron(x0, x1, a, b, 0.136, new M(0x695f57));
  let n = Math.max(1, Math.trunc(Math.round((x1 - x0) / length)));
  for (let i = 0; i < n; i++) {
    let left = x0 + ((x1 - x0) * i) / n,
      right = x0 + ((x1 - x0) * (i + 1)) / n;
    let gap = r.get(0.006, 0.011);
    let color = r.choose([0xf3efec, 0xf7f7f5, 0xf5f4f2, 0xe9e9e7, 0xf8f3ed]);
    pavingSlab(r, left + 0.003, right - gap * 0.5, a, b, color, fine && r.get() < 0.106, fine);
    if (fine) {
      let y = a;
      for (let k = 1; k <= 8; k++) {
        let end = a + ((b - a) * k) / 8;
        let z = 0.1392 + r.get(-0.0009, 0.00067);
        apron(right - gap * 0.5 - 0.001, right + 0.0035, y, end, z, new M(r.choose([0x51473f, 0x5c5147, 0x64574c])));
        y = end;
      }
    }
  }
}

export function pavingBuild() {
  fields.length = 0;
  aggregateSites.length = 0;
  for (let b of [west, east]) {
    carriageway(b);
    for (let side of [-1, 1]) {
      neighbourhood(b, side);
    }
  }
  transverse();
  commonLand();
}
