import { M, emitQuad } from '../../../engine/geometry/context.js';
import { relief } from './relief.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/chinatown/coordinates.js';

export const white = 0xffffff;

export const iron = 0x343337;

export const black = 0x1c1b1e;

export const silver = 0xaaa9a3;

export const steel = 0x737477;

export const cream = 0xe1dacc;

export const red = 0xad2026;

export const yellow = 0xfeb421;

export const blue = 0x18385a;

export const PI = 3.14159265;

export function tile(k, size = 0, c = white, g = 0) {
  return new M(k, size, c, g);
}

export function quad(a, b, c, d, m) {
  if (m.tex) m = m.clone();
  if (m.tex) relief(a, b, c, d, m);
  emitQuad(a, b, c, d, m);
}

export function face(a, w, h, m) {
  quad(a.clone(), a.add(w), a.add(w).add(h), a.add(h), m);
}

export function box(a, b, m) {
  let o = new V(Math.min(a.x, b.x), Math.min(a.y, b.y), Math.min(a.z, b.z)),
    u = X.scale(Math.abs(a.x - b.x)),
    t = Y.scale(Math.abs(a.y - b.y)),
    h = Z.scale(Math.abs(a.z - b.z));
  face(o.clone(), u.clone(), h.clone(), m);
  face(o.add(u), t.clone(), h.clone(), m);
  face(o.add(u).add(t), u.scale(-1), h.clone(), m);
  face(o.add(t), t.scale(-1), h.clone(), m);
  face(o.add(h), u.clone(), t.clone(), m);
  face(o.clone(), t.clone(), u.clone(), m);
}

export function B(a, b, c, x, y, z, m) {
  box(new V(a, b, c), new V(x, y, z), m);
}

export function rod(a, b, r, m, seg = 8, end = -1) {
  // Cylindrical column drums and carved trim have physical seams. Retain
  // coursed stone on full-scale rotundas, without mutating the shared paint.
  if (m?.g === 0.0216 && Math.max(r, end) < 1.1) m = new M(m.col, 0.0212);
  let axis = b.sub(a).unit(),
    u = axis.cross((Math.abs(axis.z) > 0.9 ? Y : Z).clone()).unit(),
    w = axis.cross(u);
  if (end < 0) {
    end = r;
  }
  let at = (i) => {
    return u.scale(Math.cos((i * 2 * PI) / seg)).add(w.scale(Math.sin((i * 2 * PI) / seg)));
  };
  for (let i = 0; i < seg; i++) {
    let p = at(i),
      q = at(i + 1);
    quad(a.add(p.scale(r)), a.add(q.scale(r)), b.add(q.scale(end)), b.add(p.scale(end)), m);
    quad(b.clone(), b.add(p.scale(end)), b.add(q.scale(end)), b.add(q.scale(end)), m);
    quad(a.clone(), a.add(q.scale(r)), a.add(p.scale(r)), a.add(p.scale(r)), m);
  }
}

export function pole(x, y, a, b, r, m, n = 12) {
  rod(new V(x, y, a), new V(x, y, b), r, m, n);
}

export function ring(a, u, w, r, thickness, m, n = 20) {
  let at = (i) => {
    return a.add(u.scale(r * Math.cos((i * 2 * PI) / n))).add(w.scale(r * Math.sin((i * 2 * PI) / n)));
  };
  for (let i = 0; i < n; i++) {
    rod(at(i), at(i + 1), thickness, m, 6);
  }
}

export function xf(x, y, z, w, h, k, s = 1) {
  face(new V(x, y - (s * w) / 2, z), Y.scale(s * w), Z.scale(h), tile(k));
}

export function front(x, y, z, w, h, m, s = 1) {
  face(new V(x - s * w * 0.5, y, z), X.scale(s * w), Z.scale(h), m);
}

export class Shop {
  constructor(a = 0, b = 0, y = 0, h = 0, name = '', brick = '', trim = 0, step = 0, floors = 0) {
    this.a = a;
    this.b = b;
    this.y = y;
    this.h = h;
    this.name = name;
    this.brick = brick;
    this.trim = trim;
    this.step = step;
    this.floors = floors;
  }
}
