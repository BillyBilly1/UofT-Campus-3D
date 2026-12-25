import { Garden } from '../vegetation/index.js';
export class Streetscape extends Garden {
  road(o = {}) {
    const {
        path = [
          [0, 0, 0],
          [24, 0, 0],
        ],
        width = 7,
        thickness = 0.16,
      } = o,
      b = this.local(o);
    for (let i = 1; i < path.length; i++) {
      const [x, y, z = 0] = path[i - 1],
        [X, Y, Z = 0] = path[i];
      const dx = X - x,
        dy = Y - y,
        dz = Z - z,
        l = Math.hypot(dx, dy);
      b.box({
        position: [(x + X) / 2, (y + Y) / 2, (z + Z - thickness) / 2],
        rotation: [0, (-Math.atan2(dz, l) * 180) / Math.PI, (Math.atan2(dy, dx) * 180) / Math.PI],
        width: Math.hypot(l, dz) + 0.003,
        depth: width,
        height: thickness,
        material: o.material ?? 'asphalt',
      });
    }
    return b;
  }
  sidewalk(o = {}) {
    return this.road({ material: 'concrete', width: 2.4, ...o });
  }
  curb(o = {}) {
    return this.road({ material: 'limestone', width: 0.19, thickness: 0.25, ...o });
  }
  lamp(o = {}) {
    const b = this.local(o),
      h = o.height ?? 5;
    b.cylinder({ bottom: 0.102, top: 0.059, height: h, position: [0, 0, h / 2], material: 'steel' });
    b.sweep({
      path: [
        [0, 0, h - 0.48],
        [0.16, 0, h - 0.13],
        [0.98, 0, h],
      ],
      material: 'steel',
    });
    b.box({ position: [1, 0, h], width: 0.72, height: 0.15, depth: 0.34, radius: 0.09, material: 'light' });
    return b;
  }
  trafficLight(o = {}) {
    const b = this.local(o);
    b.cylinder({ radius: 0.08, height: 4, position: [0, 0, 2], material: 'steel' });
    b.box({ width: 0.4, height: 1.18, depth: 0.33, position: [0, -0.2, 3.43], material: 0xe19923 });
    for (let i = 0; i < 3; i++)
      b.cylinder({
        radius: 0.142,
        height: 0.071,
        rotation: [90, 0, 0],
        position: [0, -0.38, 3.79 - i * 0.36],
        material: (o.active ?? 0) === i ? [0xff3818, 0xffc208, 0x29dd91][i] : 0x21262b,
      });
    return b;
  }
  utilityPole(o = {}) {
    const b = this.local(o),
      h = o.height ?? 8;
    b.cylinder({ bottom: 0.167, top: 0.098, height: h, position: [0, 0, h / 2], material: 'wood' });
    b.box({ width: 2.38, depth: 0.153, height: 0.16, position: [0, 0, h - 0.39], material: 'wood' });
    for (let s of [-1, 0, 1])
      b.cylinder({ radius: 0.056, height: 0.24, position: [s, 0, h - 0.21], material: 'glass' });
    return b;
  }
  bench(o = {}) {
    const b = this.local(o);
    for (let x of [-0.69, 0.69])
      b.box({ width: 0.083, depth: 0.45, height: 0.423, position: [x, 0, 0.211], material: 'steel' });
    for (let i = 0; i < 5; i++)
      b.box({
        width: 1.84,
        depth: 0.081,
        height: 0.046,
        position: [0, -0.2 + 0.1 * i, 0.439],
        material: o.material ?? 'wood',
      });
    return b;
  }
  bin(o = {}) {
    const b = this.local(o);
    b.cylinder({ height: 0.81, radius: 0.289, position: [0, 0, 0.408], material: 'steel' });
    b.lathe({
      profile: [
        [0.29, 0.782],
        [0.309, 0.81],
        [0.26, 0.91],
        [0.15, 0.91],
        [0.15, 0.805],
      ],
      material: 0x303234,
    });
    return b;
  }
  bikeRack(o = {}) {
    return this.local(o).sweep({
      path: [
        [-0.44, 0, 0],
        [-0.44, 0, 0.61],
        [-0.31, 0, 0.82],
        [0.31, 0, 0.82],
        [0.44, 0, 0.61],
        [0.44, 0, 0],
      ],
      radius: 0.032,
      material: 'steel',
    });
  }
  sign(o = {}) {
    const { width = 4, height = 0.72, depth = 0.16, paint = 0x9e372e, draw } = o,
      b = this.local(o);
    b.box({ width, height, depth, material: paint });
    draw?.(b.local({ position: [0, -depth / 2, 0] }));
    return b;
  }
  storefront(o = {}) {
    const { width = 7, height = 4 } = o,
      b = this.local(o);
    b.door({ position: [(-width + 1.5) / 2, 0, 0], width: 1.5, height: height - 0.8, paint: 'glass' });
    b.curtainWall({ position: [0.75, 0, 0], width: width - 1.5, height: height - 0.8, columns: 3, rows: 1 });
    b.sign({ position: [0, -0.1, height - 0.4], width, ...o.sign });
    return b;
  }
}
