import { clamp } from '../../engine/geometry/math.js';

export class Segment {
  constructor(x = 0, y = 0, u = 0, v = 0, inv = 0, radius = 0, ax = 0, ay = 0, bx = 0, by = 0, kind = 0) {
    this.x = x;
    this.y = y;
    this.u = u;
    this.v = v;
    this.inv = inv;
    this.radius = radius;
    this.ax = ax;
    this.ay = ay;
    this.bx = bx;
    this.by = by;
    this.kind = kind;
  }
  square(px, py) {
    let dx = px - this.x,
      dy = py - this.y;
    let t = clamp((dx * (this.u - this.x) + dy * (this.v - this.y)) * this.inv, 0, 1);
    dx -= t * (this.u - this.x);
    dy -= t * (this.v - this.y);
    return dx * dx + dy * dy;
  }
}
