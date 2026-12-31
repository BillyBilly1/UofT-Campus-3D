import { History } from './history.js';
// Screen-space contact darkening. Reconstruct the local tangent from the
// nearer of the left/right and up/down differences. A railing silhouetted
// against the sky must not become the normal of the wall behind it.
import { Dust } from './dust.js';
import * as T from 'three/webgpu';
import {
  Fn,
  If,
  abs,
  cross,
  dot,
  float,
  ivec2,
  mix,
  normalize,
  screenUV,
  smoothstep,
  texture,
  textureLoad,
  uniform,
  vec2,
  vec3,
  vec4,
} from 'three/tsl';

export function contacts(depthMap, viewport, halfFov, nearFar, strength, shift, count = 18) {
  return Fn(() => {
    const pixel = ivec2(screenUV.mul(viewport)).toVar();
    const rayXY = screenUV.mul(2).sub(1).mul(halfFov);
    const slope = (shift ? rayXY.add(shift) : rayXY).toVar();
    const perPixel = halfFov.mul(2).div(viewport).toVar();
    // 1/z is linear in the depth attachment on both backends. Use depth
    // sample 0 when the source has hardware MSAA, leaving colour AA intact.
    const read = (delta) => {
      const q = pixel.add(delta).clamp(ivec2(0), ivec2(viewport).sub(1));
      const d = textureLoad(depthMap, q).x;
      return float(1).div(nearFar.x.add(d.mul(nearFar.y)));
    };
    const z = read(ivec2(0)).toVar();
    const ray = vec3(slope, -1).toVar();
    const ao = float(1).toVar();
    If(z.lessThan(70).and(strength.greaterThan(0)), () => {
      function span(dx) {
        const w = read(ivec2(dx)).toVar();
        return vec3(dx.mul(perPixel).mul(w), 0).add(ray.mul(w.sub(z)));
      }
      function tangent(axis) {
        const a = span(axis).toVar(),
          b = span(axis.negate()).toVar();
        return abs(a.z).lessThan(abs(b.z)).select(a, b.negate());
      }
      const normal = normalize(cross(tangent(vec2(0, 1)), tangent(vec2(1, 0)))).toVar();
      const radius = float(1.48).div(z.mul(perPixel.x)).clamp(9, 68).toVar();
      const bias = z.mul(perPixel.x).mul(0.13).add(0.003).toVar();
      const sum = float(0).toVar();
      // A fixed sunflower kernel has neither temporal grain nor a history
      // buffer to ghost across a teleport or an abrupt change in lighting.
      for (let i = 0; i < count; i++) {
        const angle = (i + 0.11) * 2.39996323;
        const length = radius.mul(((i + 0.8) / count) ** 1.65).add(1.75);
        const offset = vec2(Math.cos(angle), Math.sin(angle)).mul(length).round().toVar();
        const diff = span(offset).toVar();
        const d2 = dot(diff, diff).toVar();
        const facing = dot(normal, diff).sub(bias).div(d2.add(0.00002).sqrt()).sub(0.055).max(0);
        sum.addAssign(facing.mul(smoothstep(0.018, 1.93, d2).oneMinus()));
      }
      const amount = sum
        .mul(2.58 / count)
        .min(0.52)
        .mul(smoothstep(32, 70, z).oneMinus());
      ao.assign(amount.mul(strength).oneMinus());
    });
    return vec4(slope, z, ao);
  })();
}

export class Atmosphere {
  constructor(view) {
    const depth = new T.DepthTexture(1, 1, T.UnsignedIntType);
    this.target = new T.RenderTarget(1, 1, {
      depthTexture: depth,
      samples: 4,
      type: T.HalfFloatType,
      minFilter: T.NearestFilter,
      magFilter: T.NearestFilter,
    });
    this.target.texture.name = 'Street HDR';
    this.viewport = uniform(new T.Vector2());
    this.halfFov = uniform(new T.Vector2());
    this.rayOffset = uniform(new T.Vector2());
    this.nearFar = uniform(new T.Vector2());
    this.strength = uniform(1);
    this.dust = new Dust(view);
    this.field = new T.RenderTarget(1, 1, {
      type: T.HalfFloatType,
      depthBuffer: false,
      minFilter: T.NearestFilter,
      magFilter: T.NearestFilter,
    });
    this.field.texture.name = 'Contact and air';
    this.grid = uniform(new T.Vector2());
  }

  // Integrate the 18 contact and 12 light taps on a smaller grid. Fetch
  // the original full-res depth at each grid centre, rejecting silhouettes
  // in the reconstruction rather than letting a roof bleed into the sky.
  reconstruct() {
    const depth = this.target.depthTexture,
      size = this.viewport,
      grid = this.grid;
    const linear = (uv) => {
      const q = ivec2(uv.mul(size)).clamp(ivec2(0), ivec2(size).sub(1));
      return this.nearFar.x.add(textureLoad(depth, q).x.mul(this.nearFar.y)).reciprocal();
    };
    return Fn(() => {
      const p = screenUV.mul(grid).sub(0.5).toVar();
      const uv = p.floor().toVar(),
        f = p.fract().toVar();
      const z = linear(screenUV).toVar();
      const tolerance = z.mul(0.013).add(0.056).toVar();
      const sum = vec4(0).toVar(),
        weights = float(0).toVar();
      for (const x of [0, 1])
        for (const y of [0, 1]) {
          const q = uv.add(vec2(x, y)).clamp(vec2(0), grid.sub(1)).toVar();
          const delta = abs(linear(q.add(0.5).div(grid)).sub(z));
          const w = (x ? f.x : f.x.oneMinus())
            .mul(y ? f.y : f.y.oneMinus())
            .mul(smoothstep(tolerance, tolerance.mul(3), delta).oneMinus())
            .toVar();
          weights.addAssign(w);
          sum.addAssign(textureLoad(this.field.texture, ivec2(q)).mul(w));
        }
      const fallback = float(0.035).sub(weights).max(0);
      return sum.add(vec4(0, 0, 0, fallback)).div(weights.max(0.035));
    })();
  }

  compose(view) {
    const offset = view.cascades && view.gpu && !this.reduced ? this.rayOffset : null;
    const visibility = contacts(this.target.depthTexture, this.viewport, this.halfFov, this.nearFar, this.strength, offset);
    const hdr = texture(this.target.texture, screenUV);
    const optical = vec4(this.dust.resolve(visibility, this.viewport), visibility.w);
    let field = optical;
    // Integrate the costly lighting kernel once for a 2x2 footprint on
    // WebGPU High too. The history test below must read the *original*
    // depth, without evaluating the contact kernel again at full size.
    if (this.reduced || view.gpu) {
      const m = new T.MeshBasicNodeMaterial({ depthTest: false, depthWrite: false });
      m.fragmentNode = optical;
      this.integrate = new T.QuadMesh(m);
      field = this.reconstruct();
    }
    const ambient = hdr.rgb.mul(mix(vec3(1), vec3(field.w), vec3(0.92, 1, 1)));
    let column = ambient.add(field.rgb);
    if (offset) {
      const pixel = ivec2(screenUV.mul(this.viewport));
      const depth = textureLoad(this.target.depthTexture, pixel).x;
      const z = this.nearFar.x.add(depth.mul(this.nearFar.y)).reciprocal();
      const ray = screenUV.mul(2).sub(1).mul(this.halfFov).add(offset);
      this.history = new History(column, vec3(ray, z));
      column = this.history.result.rgb;
    }
    // Compress highlights in proportion to scene luminance. A warm
    // limestone wall retains its hue when only red passes the shoulder.
    const Y = dot(column, vec3(0.2126, 0.7152, 0.0722));
    const peak = column.r.max(column.g).max(column.b);
    const key = mix(Y, peak, 0.69);
    const roll = key.sub(0.57).max(0);
    const scale = key
      .min(0.57)
      .add(roll.mul(0.41).div(roll.add(0.41)))
      .div(key.max(0.00001));
    const daylight = column.mul(scale).mul(mix(0.928, 1.058, smoothstep(0.018, 0.237, Y)));
    const toe = 0.68;
    const bright = column.sub(toe).max(0);
    const mapped = column.min(toe).add(bright.mul(1 - toe).div(bright.add(1 - toe)));
    let output = mix(mapped, daylight, view.noon);
    if (view.cascades) {
      // The offline resolve uses display-referred split toning. Fold it into
      // this pass, preserving black and the luminance of emissive signs.
      const v = screenUV.sub(0.5);
      const rec = output
        .max(0)
        .mul(dot(v, v).mul(-0.46).add(1))
        .pow(1 / 2.2);
      const l = dot(rec, vec3(0.2126, 0.7152, 0.0722));
      const toe = smoothstep(0.026, 0.15, l);
      const grade = rec
        .sub(l)
        .mul(0.052)
        .add(smoothstep(0.11, 0.78, l).sub(0.47).mul(0.064))
        .add(vec3(-0.009, 0.004, 0.02).mul(smoothstep(0.07, 0.48, l).oneMinus()))
        .add(vec3(0.007, 0.002, -0.006).mul(smoothstep(0.46, 0.85, l)));
      const tones = rec.add(grade.mul(toe)).max(0).pow(2.2);
      output = mix(output, tones, view.night.oneMinus().mul(view.rain.mul(-0.45).add(1)));
    }
    this.pipeline = new T.RenderPipeline(view.renderer, vec4(output, 1));
  }

  resize(view) {
    const { width, height } = view.canvas;
    this.target.setSize(width, height);
    this.viewport.value.set(width, height);
    const reduced = view.quality !== 2;
    if (this.reduced !== reduced) {
      this.reduced = reduced;
      this.pipeline?.dispose();
      this.history?.dispose();
      this.history = null;
      this.integrate?.material.dispose();
      this.integrate = this.pipeline = null;
    }
    const w = Math.ceil(width * 0.5),
      h = Math.ceil(height * 0.5);
    this.field.setSize(w, h);
    this.grid.value.set(w, h);
    this.strength.value = [0.64, 1, 1.08][view.quality];
  }

  draw(renderer, scene, camera) {
    const { near, far } = camera;
    const projection = camera.projectionMatrix.elements;
    this.nearFar.value.set(1 / near, 1 / far - 1 / near);
    this.halfFov.value.set(1 / projection[0], -1 / projection[5]);
    this.rayOffset.value.set(projection[8] / projection[0], projection[9] / projection[5]);
    renderer.setRenderTarget(this.target);
    try {
      renderer.render(scene, camera);
    } finally {
      renderer.setRenderTarget(null);
    }
    if (!this.pipeline) this.compose(this.dust.view);
    this.dust.update(camera);
    if (this.integrate) {
      renderer.setRenderTarget(this.field);
      try {
        this.integrate.render(renderer);
      } finally {
        renderer.setRenderTarget(null);
      }
    }
    this.history?.draw(this.dust.view, camera);
    this.pipeline.render();
  }
}
