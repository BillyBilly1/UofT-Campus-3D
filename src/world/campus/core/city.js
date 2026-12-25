import { V } from '../../../engine/geometry/math.js';

export class Controls {
  constructor(
    poleStart = 0,
    poleEnd = 0,
    seed = 517,
    bevel = 0.008,
    nearN = 44,
    midN = 14,
    farN = 4,
    nearLimit = 8.7,
    midLimit = 24,
    scale = 2.1,
  ) {
    this.poleStart = poleStart;
    this.poleEnd = poleEnd;
    this.seed = seed;
    this.bevel = bevel;
    this.nearN = nearN;
    this.midN = midN;
    this.farN = farN;
    this.nearLimit = nearLimit;
    this.midLimit = midLimit;
    this.scale = scale;
  }
  lod(a, eye) {
    let r = a
      .add(new V(0.812, 0.828, 0))
      .sub(eye)
      .len();
    return r < this.nearLimit ? 0 : r < this.midLimit ? 1 : 2;
  }
}

export class Placement {
  constructor(origin = new V(), tint = 0) {
    this.origin = origin;
    this.tint = tint;
  }
}

export class Emitter {
  constructor(bulb = new V(), radius = 0, power = 0, color = 0, kind = 0) {
    this.bulb = bulb;
    this.radius = radius;
    this.power = power;
    this.color = color;
    this.kind = kind;
  }
}
