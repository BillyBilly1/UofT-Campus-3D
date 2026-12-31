// Single scattering through the visible air column only. The sun samples
// the same orthographic shadow atlas as stone and vegetation. For a short
// lamp the density is integrated along the ray near the lamp axis.
import * as T from 'three/webgpu';
import {
  Fn,
  If,
  dot,
  float,
  fract,
  mix,
  normalize,
  screenUV,
  smoothstep,
  texture,
  uniform,
  vec2,
  vec3,
  vec4,
} from 'three/tsl';

const lampVolume = Fn(([delta, ray, limit, fixture]) => {
  const height = fixture.x;
  const axial = fixture.y;
  // Closest approach in a prolate ellipsoid centred below the luminaire.
  const centre = delta.sub(vec3(0, 0, height.mul(0.35))).toVar();
  const stretch = vec3(1, 1, 0.61);
  const v = ray.mul(stretch);
  const t = dot(centre.mul(stretch), v).div(dot(v, v)).toVar();
  const radius = height.mul(mix(0.48, 0.35, axial)).toVar();
  const a = t.sub(radius).clamp(0, limit).toVar();
  const span = t.add(radius).clamp(0, limit).sub(a).toVar();
  const integral = float(0).toVar();
  for (const offset of [0.135, 0.5, 0.865]) {
    const p = delta
      .sub(ray.mul(a.add(span.mul(offset))))
      .div(height)
      .toVar();
    const d = p.z;
    const r2 = dot(p.xy, p.xy);
    const sigma = d
      .max(0)
      .mul(mix(0.56, 0.383, axial))
      .add(0.044)
      .toVar();
    const halo = float(1)
      .div(float(1).add(dot(p, p).mul(517)))
      .mul(0.645);
    const taper = smoothstep(-0.025, 0.065, d).mul(smoothstep(0.12, 1.05, d).oneMinus());
    const beam = smoothstep(0.03, 1, r2.div(sigma.mul(sigma)))
      .oneMinus()
      .mul(taper);
    integral.addAssign(halo.add(beam.mul(0.475)));
  }
  return integral.mul(span).div(height);
}).setLayout({
  name: 'luminaireScattering',
  type: 'float',
  inputs: [
    { name: 'delta', type: 'vec3' },
    { name: 'ray', type: 'vec3' },
    { name: 'limit', type: 'float' },
    { name: 'fixture', type: 'vec2' },
  ],
});

const count = 6;

export class Dust {
  constructor(view) {
    this.view = view;
    this.pose = uniform(new T.Matrix4());
    this.shadow = uniform(new T.Matrix4());
    this.power = uniform(1);
    this.ports = Array.from({ length: count }, () => ({
      source: uniform(new T.Vector4()),
      tint: uniform(new T.Vector4()),
    }));
    this.candidates = [];
  }
  nearby(lamps) {
    this.candidates = lamps.filter((p) => p[2] > 1.54 && p[6] !== 2).slice(0, count + 1);
  }
  update(camera) {
    this.pose.value.copy(camera.matrixWorld);
    this.shadow.value.copy(this.view.sun.shadow.matrix);
    const night = this.view.time === 2;
    this.power.value = [0.73, 1, 1.04][this.view.quality];
    const { x, y, z } = camera.position;
    const distance = (p) => Math.hypot(p[0] - x, p[1] - y);
    const edge = this.candidates[count];
    const radius = edge ? Math.min(24, distance(edge)) : 24;
    this.ports.forEach(({ source, tint }, i) => {
      const p = this.candidates[i];
      if (!p) {
        tint.value.set(0, 0, 0, 0);
        source.value.set(0, 0, 0, 1);
        return;
      }
      const shielded = p[6] === 1 || p[6] === 3 || p[6] === 5;
      const u = T.MathUtils.smoothstep(radius - distance(p), 0, Math.min(5, radius * 0.4));
      const power = Math.min(1.64, Math.sqrt((p[4] ?? 32) / 38));
      const gain = u * power * (night ? (shielded ? 0.064 : 0.032) : 0.011);
      const color = new T.Color(p[5] ?? 0xffc388);
      tint.value.set(color.r * gain, color.g * gain, color.b * gain, shielded ? 1 : 0);
      source.value.set(p[0] - x, p[1] - y, p[2] - z, Math.min(p[3] * 0.51, 6.8));
    });
  }
  resolve(sight, viewport, steps = 12, phaseOffset) {
    const { sun, sunVector, sunColor, night } = this.view;
    const depthTexture = sun.shadow.map.depthTexture;
    return Fn(() => {
      const cameraRay = vec3(sight.xy, -1).toVar();
      const direction = normalize(this.pose.mul(vec4(cameraRay, 0)).xyz).toVar();
      const reach = cameraRay.length().mul(sight.z).toVar();
      const scattered = vec3(0).toVar();
      If(night.lessThan(0.5), () => {
        const origin = this.shadow.mul(this.pose.mul(vec4(0, 0, 0, 1))).xyz.toVar();
        const path = reach.min(34).toVar();
        const step = this.shadow.mul(vec4(direction.mul(path), 0)).xyz.toVar();
        const incident = dot(sunVector, direction).max(0).toVar();
        const phase = incident.pow(6).mul(0.695).add(incident.pow(32).mul(0.19)).add(0.115);
        const jitter = fract(fract(dot(screenUV.mul(viewport), vec2(0.06711056, 0.00583715))).mul(52.982)).toVar();
        const exposure = float(0).toVar();
        if (phaseOffset) jitter.assign(fract(jitter.add(phaseOffset)));
        for (let j = 0; j < steps; j++) {
          const uvz = origin.add(step.mul(jitter.add(j).div(steps))).toVar();
          const visibility = texture(depthTexture, vec2(uvz.x, uvz.y.oneMinus())).compare(uvz.z.sub(0.00003));
          exposure.addAssign(visibility);
        }
        const opacity = exposure
          .mul(path)
          .mul(mix(0.00183 / steps, 0.00048 / steps, this.view.noon))
          .mul(phase);
        scattered.addAssign(sunColor.mul(opacity));
      });
      for (const { source, tint } of this.ports) {
        If(tint.x.greaterThan(0), () => {
          const density = lampVolume(source.xyz, direction, reach, vec2(source.w, tint.w));
          scattered.addAssign(tint.rgb.mul(density));
        });
      }
      return scattered.mul(this.power);
    })();
  }
}
