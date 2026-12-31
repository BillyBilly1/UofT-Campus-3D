import * as T from 'three/webgpu';
import { dot, float, mix, screenUV, smoothstep, texture, uniform, vec2, vec3, vec4 } from 'three/tsl';
import { contacts } from '../renderer/ambient.js';

function quad(rgb, additive = false) {
  const m = new T.MeshBasicNodeMaterial({ depthTest: false, depthWrite: false });
  m.fragmentNode = vec4(rgb, 1);
  if (additive) {
    m.transparent = true;
    m.blending = T.AdditiveBlending;
  }
  return new T.QuadMesh(m);
}
const target = () => new T.RenderTarget(1, 1, { type: T.HalfFloatType, depthBuffer: false });
const luma = (c) => dot(c, vec3(0.2126, 0.7152, 0.0722));

function blur(source, stride) {
  let c = texture(source.texture, screenUV).rgb.mul(0.2);
  for (const [i, w] of [
    [1.4, 0.29],
    [3.35, 0.095],
    [5.32, 0.015],
  ]) {
    const d = stride.mul(i);
    c = c.add(
      texture(source.texture, screenUV.sub(d))
        .rgb.add(texture(source.texture, screenUV.add(d)).rgb)
        .mul(w),
    );
  }
  return quad(c);
}

// Exposure accumulation is in scene-linear HDR. One fixed-size sum target,
// independent of the number of aperture samples. All processing stays on GPU.
export class Film {
  constructor(v) {
    this.v = v;
    this.sum = target();
    this.glow = target();
    this.scratch = target();
    this.shift = uniform(new T.Vector2());
    this.phase = uniform(0);
    this.haze = uniform(0);
    this.weight = uniform(1);
    this.tile = uniform(new T.Vector4());
    this.stride = uniform(new T.Vector2());
    this.gain = uniform(new T.Vector3());
    this.bloom = uniform(0.2);
    this.style = uniform(new T.Vector3());
  }
  compile() {
    // Dust samples the sun depth attachment, allocated at first scene draw.
    const v = this.v,
      a = v.air;
    const visibility = contacts(a.target.depthTexture, a.viewport, a.halfFov, a.nearFar, a.strength, this.shift, 32);
    const light = a.dust.resolve(visibility, a.viewport, 24, this.phase);
    const raw = texture(a.target.texture, screenUV).rgb;
    const scene = raw.mul(mix(vec3(1), vec3(visibility.w), vec3(0.92, 1, 1))).add(light);
    const fog = float(1).sub(visibility.z.mul(this.haze).negate().exp());
    const air = mix(scene, v.horizon, fog);
    this.add = quad(air.max(0).min(80).mul(this.weight), true);

    const negative = texture(this.sum.texture, screenUV).rgb;
    let highlights = vec3(0);
    for (const x of [-1, 1])
      for (const y of [-1, 1]) {
        const sample = texture(this.sum.texture, screenUV.add(this.stride.mul(vec2(x, y)).mul(0.25))).rgb;
        highlights = highlights.add(sample.mul(smoothstep(0.42, 1.4, luma(sample))).mul(0.25));
      }
    this.bright = quad(highlights);
    this.blurX = blur(this.glow, vec2(this.stride.x, 0));
    this.blurY = blur(this.scratch, vec2(0, this.stride.y));

    // Use full-frame UV for the lens falloff, including non-central tiles.
    const delta = screenUV.mul(this.tile.zw).add(this.tile.xy).sub(0.5);
    const glow = texture(this.glow.texture, screenUV).rgb.mul(this.bloom);
    const c = negative.add(glow).mul(this.gain).mul(dot(delta, delta).mul(-0.48).add(1));
    const y = luma(c);
    const key = mix(y, c.r.max(c.g).max(c.b), 0.69);
    const roll = key.sub(0.55).max(0);
    const shoulder = key
      .min(0.55)
      .add(roll.mul(0.44).div(roll.add(0.44)))
      .div(key.max(0.00001));
    const mapped = c
      .mul(shoulder)
      .mul(mix(0.92, 1.05, smoothstep(0.018, 0.237, y)))
      .max(0);
    const rec = mapped.pow(1 / 2.2);
    const l = luma(rec);
    const low = smoothstep(0.055, 0.48, l).oneMinus();
    const high = smoothstep(0.46, 0.85, l);
    const tint = vec3(-0.009, 0.004, 0.02)
      .mul(low)
      .add(vec3(0.009, 0.003, -0.008).mul(high));
    const tones = mix(vec3(l), rec, this.style.x)
      .add(smoothstep(0.11, 0.78, l).sub(0.47).mul(this.style.y))
      .add(tint.mul(this.style.z))
      .max(0)
      .pow(2.2);
    this.output = new T.RenderPipeline(v.renderer, vec4(tones, 1));
  }
  size(p, w, h) {
    this.sum.setSize(w, h);
    const gw = Math.ceil(w / 4),
      gh = Math.ceil(h / 4);
    this.glow.setSize(gw, gh);
    this.scratch.setSize(gw, gh);
    this.stride.value.set(1 / gw, 1 / gh);
    const correction = (p.kelvin - 6500) / 3500;
    this.gain.value
      .set(1 + 0.24 * correction, 1 - 0.034 * Math.abs(correction), 1 - 0.255 * correction)
      .multiplyScalar(2 ** p.ev);
    this.bloom.value = p.bloom;
    const styles = { film: [1.09, 0.072, 1], clean: [1, 0, 0], chrome: [0.82, 0.105, 1.8], mono: [0, 0.115, 0] };
    this.style.value.fromArray(styles[p.grade]);
    this.v.air.strength.value = p.ao;
    this.weight.value = 1 / p.samples;
  }
  sample(first) {
    const { renderer: r, scene, cam, air: a } = this.v;
    const m = cam.projectionMatrix.elements;
    a.halfFov.value.set(1 / m[0], -1 / m[5]);
    this.shift.value.set(m[8] / m[0], m[9] / m[5]);
    a.nearFar.value.set(1 / cam.near, 1 / cam.far - 1 / cam.near);
    try {
      r.setRenderTarget(a.target);
      r.render(scene, cam);
      if (!this.add) this.compile();
      a.dust.update(cam);
      r.setRenderTarget(this.sum);
      r.autoClear = first;
      this.add.render(r);
    } finally {
      r.autoClear = true;
      r.setRenderTarget(null);
    }
  }
  resolve() {
    const r = this.v.renderer;
    try {
      r.setRenderTarget(this.glow);
      this.bright.render(r);
      r.setRenderTarget(this.scratch);
      this.blurX.render(r);
      r.setRenderTarget(this.glow);
      this.blurY.render(r);
    } finally {
      r.setRenderTarget(null);
    }
    this.output.render();
  }
}
