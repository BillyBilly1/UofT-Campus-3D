import { Building } from '../architecture/index.js';
import { RandomStream } from '../../engine/geometry/math.js';
export class Garden extends Building {
  lawn(o = {}) {
    return this.box({ width: 8, depth: 5, height: 0.08, material: 'grass', ...o });
  }
  shrub(o = {}) {
    const { height = 1, width = 1.5, depth = 1.3 } = o;
    return this.local(o).sphere({
      position: [0, 0, height * 0.46],
      scale: [width, depth, height],
      material: o.material ?? 'foliage',
      segments: 14,
      rings: 9,
    });
  }
  tree(o = {}) {
    const { seed = 617, height: h = 8, crown = 3, branches = 15 } = o,
      b = this.local(o),
      rng = new RandomStream(seed);
    b.cylinder({ position: [0, 0, h * 0.3], height: h * 0.6, top: 0.008 * h, bottom: 0.026 * h, material: 'bark' });
    for (let i = 0; i < branches; i++) {
      const f = i / branches,
        t = i * 2.39996 + rng.fraction(),
        r = crown * (1 - f * 0.54) * (0.59 + rng.fraction() * 0.31);
      const x = r * Math.cos(t),
        y = r * Math.sin(t),
        z = h * (0.49 + f * 0.4);
      b.sweep({
        path: [
          [0, 0, h * (0.31 + 0.21 * f)],
          [x * 0.7, y * 0.7, z - h * 0.112],
          [x, y, z],
        ],
        segments: 7,
        radius: h * 0.0072,
        material: 'bark',
      });
      b.sphere({
        position: [x, y, z],
        scale: [r * 1.29, r * 1.21, h * 0.27],
        material: o.material ?? [0x577039, 0x475f33, 0x809143][i % 3],
        segments: 11,
        rings: 8,
      });
    }
    return b;
  }
}
