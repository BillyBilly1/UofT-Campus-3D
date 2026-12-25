import { V } from '../../engine/geometry/math.js';

export const X = new V(1, 0, 0);

export const Y = new V(0, 1, 0);

export const Z = new V(0, 0, 1);

export class Collider {
  constructor(left = 0, bottom = 0, right = 0, top = 0) {
    this.left = left;
    this.bottom = bottom;
    this.right = right;
    this.top = top;
  }
}

export class Spawn {
  constructor(x = 0, y = 0, yaw = 0, pitch = 0) {
    this.x = x;
    this.y = y;
    this.yaw = yaw;
    this.pitch = pitch;
  }
}
