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

function contacts(depthMap, viewport, halfFov, nearFar, strength) {
  return Fn(() => {
    const pixel = ivec2(screenUV.mul(viewport)).toVar();
    const slope = screenUV.mul(2).sub(1).mul(halfFov).toVar();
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
      const count = 18;
      for (let i = 0; i < count; i++) {
        const angle = (i + 0.11) * 2.39996323;
        const length = radius.mul(((i + 0.8) / count) ** 1.65).add(1.75);
        const offset = vec2(Math.cos(angle), Math.sin(angle)).mul(length).round().toVar();
        const diff = span(offset).toVar();
        const d2 = dot(diff, diff).toVar();
        const facing = dot(normal, diff).sub(bias).div(d2.add(0.00002).sqrt()).sub(0.055).max(0);
        sum.addAssign(facing.mul(smoothstep(0.04, 2.65, d2).oneMinus()));
      }
      const amount = sum
        .mul(2.35 / count)
        .min(0.55)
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
    this.nearFar = uniform(new T.Vector2());
    this.strength = uniform(1);
    this.dust = new Dust(view);
  }

  compose(view) {
    const visibility = contacts(this.target.depthTexture, this.viewport, this.halfFov, this.nearFar, this.strength);
    const hdr = texture(this.target.texture, screenUV);
    const ambient = hdr.rgb.mul(mix(vec3(1), vec3(visibility.w), vec3(0.94, 1, 1)));
    // Saturate bright sky and illuminated shop lettering gradually.
    const column = ambient.add(this.dust.resolve(visibility, this.viewport));
    const toe = 0.68;
    const bright = column.sub(toe).max(0);
    const mapped = column.min(toe).add(bright.mul(1 - toe).div(bright.add(1 - toe)));
    this.pipeline = new T.RenderPipeline(view.renderer, vec4(mapped, 1));
  }

  resize(view) {
    const { width, height } = view.canvas;
    this.target.setSize(width, height);
    this.viewport.value.set(width, height);
    this.strength.value = [0.64, 1, 1.08][view.quality];
  }

  draw(renderer, scene, camera) {
    const { near, far } = camera;
    const projection = camera.projectionMatrix.elements;
    this.nearFar.value.set(1 / near, 1 / far - 1 / near);
    this.halfFov.value.set(1 / projection[0], -1 / projection[5]);
    renderer.setRenderTarget(this.target);
    try {
      renderer.render(scene, camera);
    } finally {
      renderer.setRenderTarget(null);
    }
    if (!this.pipeline) this.compose(this.dust.view);
    this.dust.update(camera);
    this.pipeline.render();
  }
}
