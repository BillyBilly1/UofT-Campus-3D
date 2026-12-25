import * as T from 'three/webgpu';
import { Fn, abs, dot, float, max, mix, normalize, positionLocal, smoothstep, texture, vec2, vec3 } from 'three/tsl';
import { patina } from '../materials/surfaces.js';

export function daylight(view) {
  // Directional layer with a soft horizon and a second, higher layer.
  // Work in sky directions so the clouds have no parallax on a long walk.
  const ray = normalize(positionLocal);
  const haze = smoothstep(0.013, 0.17, ray.z);
  const plane = ray.xy.div(ray.z.max(0.026).add(0.1)).mul(vec2(1.62, 2.66));
  const base = patina(plane);
  const n = patina(plane.mul(2.37).add(base.mul(0.87)));
  const ridges = patina(plane.mul(5.41).add(n.mul(1.43)));
  const wave = patina(plane.mul(13.1).sub(ridges.mul(1.5)));
  const fine = patina(plane.mul(29.68));
  const density = base.mul(0.77).add(n.mul(0.44)).add(ridges.mul(0.22)).add(wave.mul(0.128)).add(fine.mul(0.071));
  const cirrus = patina(plane.mul(vec2(0.77, 2.98)).add(ridges.mul(0.26))).add(n.mul(0.23));
  const deck = smoothstep(0.04, 0.31, density).mul(haze);
  const veil = smoothstep(0.035, 0.54, cirrus).mul(0.175).mul(haze);
  const sky = mix(view.horizon, view.zenith, smoothstep(-0.048, 0.91, ray.z.max(0).pow(0.62)));
  const cosine = dot(ray, view.sunVector).clamp(0, 1);
  const day = view.night.oneMinus();
  const sun = cosine
    .pow(9)
    .mul(0.087)
    .add(cosine.pow(71).mul(0.17))
    .add(cosine.pow(1500).mul(0.44))
    .add(smoothstep(0.99989, 0.99997, cosine).mul(2.08));
  const light = view.sunColor.mul(day);
  const soft = view.horizon.mul(0.93).add(light.mul(0.18));
  const cover = mix(view.zenith.mul(0.56).add(view.horizon.mul(0.48)), soft, smoothstep(-0.06, 0.39, density));
  const tone = cover.mul(n.mul(0.125).add(ridges.mul(0.097)).add(0.97)).mul(view.night.mul(-0.4).add(1));
  return mix(mix(sky, soft, veil), tone, deck.mul(0.86)).add(light.mul(sun).mul(deck.mul(-0.76).add(1)));
}

// A stationary 2x2 footprint of bilinear depth comparisons. Unlike a
// screen-space rotated kernel the sample pattern moves with the street.
// Ease out to direct light at the actual light frustum, including roofs.
export const sunlightFilter = Fn(({ depthTexture, shadowCoord, shadow }) => {
  const uv = shadowCoord.xy;
  const radius = 0.75 / shadow.mapSize.x;
  const tap = (s, t) => texture(depthTexture, uv.add(vec2(s * radius, t * radius))).compare(shadowCoord.z);
  const visible = tap(-1, -1).add(tap(1, -1)).add(tap(1, 1)).add(tap(-1, 1)).mul(0.25);
  const edge = abs(uv.sub(0.5));
  return mix(visible, float(1), smoothstep(0.402, 0.496, max(edge.x, edge.y)));
});

export function shadowFrame(light, direction, x, y) {
  // Snap the orthographic map in its own basis instead of moving it in
  // two-metre world increments. This keeps the same sub-texel coverage.
  const camera = light.shadow.camera;
  const unit = (camera.right - camera.left) / light.shadow.mapSize.x;
  const right = new T.Vector3().crossVectors(camera.up, direction).normalize();
  const up = new T.Vector3().crossVectors(direction, right);
  const center = light.target.position.set(x, y, 1.8);
  for (const axis of [right, up]) {
    const projected = axis.dot(center);
    center.addScaledVector(axis, Math.round(projected / unit) * unit - projected);
  }
  light.position.copy(center).addScaledVector(direction, 134);
  light.shadow.needsUpdate = true;
}
