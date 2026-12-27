// A sparse, world-locked irradiance volume carries local light from every
// luminaire. Near the viewer a few real lights add highlights and a moving
// shadow. Their contribution fades *before* selection changes at the edge.
import * as T from 'three/webgpu';
import { Fn, If, uniform, texture, texture3D, vec3, dot, smoothstep, step } from 'three/tsl';
import { tile, samples, levels, bottom, height, gridWords } from '../geometry/light-grid.js';

function atlas(index, bricks, bounds, side) {
  index.needsUpdate = true;
  bricks.minFilter = bricks.magFilter = T.LinearFilter;
  bricks.needsUpdate = true;
  return {
    index,
    bricks,
    bounds,
    side,
    dispose() {
      index.dispose();
      bricks.dispose();
    },
  };
}
export function readLightField(buffer) {
  const [x, y, w, h, side, depth, cols, count] = new Int32Array(buffer, 0, gridWords);
  if (
    !(
      w > 0 &&
      h > 0 &&
      cols > 0 &&
      cols * cols > count &&
      depth === levels &&
      side === samples * cols &&
      side <= 2048 &&
      4 * (gridWords + w * h + side * side * depth * 2) === buffer.byteLength
    )
  )
    throw Error('灯光分块不完整');
  const tiles = new T.DataTexture(new Uint8Array(buffer, 4 * gridWords, w * h * 4), w, h);
  const bricks = new T.Data3DTexture(new Uint8Array(buffer, 4 * (gridWords + w * h)), side, side, levels * 2);
  return atlas(tiles, bricks, new T.Vector4(x, y, w, h), side);
}
export class Lanterns {
  constructor() {
    const fallback = (this.fallback = atlas(
      new T.DataTexture(new Uint8Array(4), 1, 1),
      new T.Data3DTexture(new Uint8Array(4), 1, 1, 1),
      new T.Vector4(0, 0, 1, 1),
      1,
    ));
    this.index = texture(fallback.index);
    this.bricks = texture3D(fallback.bricks);
    this.bounds = uniform(fallback.bounds.clone());
    this.inverse = uniform(1);
  }
  assign(field = this.fallback) {
    if (this.current === field) return;
    this.current = field;
    this.index.value = field.index;
    this.bricks.value = field.bricks;
    this.bounds.value.copy(field.bounds);
    this.inverse.value = 1 / field.side;
  }
  indirect(p, n, night) {
    return Fn(() => {
      const illumination = vec3(0).toVar();
      If(night.greaterThan(0.5), () => {
        const position = p.add(n.mul(0.26)).toVar();
        const grid = position.xy.div(tile).toVar();
        const slot = grid.floor().sub(this.bounds.xy);
        const uv = slot.add(0.5).div(this.bounds.zw);
        const page = this.index.sample(uv).level(0).xy.mul(255).round().toVar();
        const xy = page.mul(samples).add(grid.fract().mul(tile)).add(0.5).mul(this.inverse).toVar();
        const z = position.z
          .sub(bottom)
          .div(height)
          .clamp(0, levels - 1)
          .add(0.5)
          .div(levels * 2)
          .toVar();
        const energy = this.bricks
          .sample(vec3(xy, z))
          .level(0)
          .rgb.mul(255 / 116)
          .toVar();
        const direction = this.bricks
          .sample(vec3(xy, z.add(0.5)))
          .level(0)
          .toVar();
        const mean = direction.xyz.mul(2).div(direction.w.max(0.045)).sub(1);
        const diffuse = dot(n, mean).clamp(0, 1).mul(0.71).add(0.155);
        const upper = smoothstep(10.75, 13.2, position.z).oneMinus();
        const lower = smoothstep(-1.96, -0.72, position.z);
        const inside = step(0, uv.x.min(uv.y).min(uv.x.oneMinus()).min(uv.y.oneMinus()));
        illumination.assign(energy.mul(energy).mul(diffuse).mul(upper).mul(lower).mul(inside));
      });
      return illumination;
    })();
  }
}

const isCone = (p) => p[6] === 1 || p[6] === 3 || p[6] === 5;
export function lightRig(view, district, x, y, z) {
  const night = view.time === 2;
  // The whole campus has over ten thousand fixtures. Include the same
  // 34 m square as before, but inspect just the neighbouring bins.
  const grid = (district.fixtureGrid ??= new Map());
  if (!grid.size)
    for (const p of district.meta.lights ?? []) {
      const key = Math.floor(p[0] / 34) + 65536 * Math.floor(p[1] / 34);
      let bin = grid.get(key);
      if (!bin) grid.set(key, (bin = []));
      bin.push(p);
    }
  const near = [];
  const index = Math.floor(x / 34) + 65536 * Math.floor(y / 34);
  for (let i = -1; i <= 1; i++)
    for (let j = -1; j <= 1; j++) {
      const bin = grid.get(index + i + 65536 * j);
      if (!bin) continue;
      for (const p of bin)
        if ((night || p[6] === 3) && Math.abs(x - p[0]) < 34 && Math.abs(y - p[1]) < 34) near.push(p);
    }
  const distance = (p) => Math.sqrt((p[0] - x) ** 2 + (p[1] - y) ** 2 + 0.28 * (p[2] - z) ** 2);
  near.sort((a, b) => distance(a) - distance(b));
  view.air.dust.nearby(near);
  function set(sources, lamps, cone) {
    const extra = sources[lamps.length];
    const clip = extra ? Math.min(distance(extra), 30) : 30;
    const fade = T.MathUtils.smoothstep;
    for (let i = 0; i < lamps.length; i++) {
      const lamp = lamps[i],
        point = sources[i];
      if (!point) {
        lamp.intensity = 0;
        continue;
      }
      const dist = distance(point);
      const weight = fade(clip - dist, 0, Math.min(4, clip * 0.43));
      lamp.position.fromArray(point);
      if (cone) {
        lamp.target.position.set(point[0], point[1], point[2] - 1);
        if (i === 0 && (lamp.userData.source !== point || !view.frame || view.frame % 9 === 0)) {
          lamp.userData.source = point;
          lamp.shadow.needsUpdate = true;
        }
      }
      lamp.distance = point[3];
      lamp.color.setHex(point[5] ?? 0xffc388);
      const power = point[4] ?? (point[3] < 7 ? 14 : 36);
      const beam = point[6] === 1 ? (cone ? 0.87 : 0.13) : 1;
      lamp.intensity = power * beam * weight * (night && district.irradiance ? 0.37 : 1);
    }
  }
  set(near.filter(isCone), [view.down, ...view.spill], true);
  set(
    near.filter((p) => p[6] !== 3 && p[6] !== 5),
    view.lamps,
    false,
  );
}
