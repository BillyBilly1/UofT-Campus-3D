// A camera-local volume of world-locked streaks. Clip to scene depth in
// the HDR pass. Fractional wrapping avoids CPU geometry uploads.
import * as T from 'three/webgpu';
import { attribute, cameraPosition, vec3, fract, positionLocal, smoothstep } from 'three/tsl';
export function shower(view) {
  const positions = [],
    tails = [];
  for (let i = 1; i <= 3520; i++) {
    const p = [(i * 0.754877666) % 1, (i * 0.569840291) % 1, (i * 0.43871) % 1];
    positions.push(...p, ...p);
    tails.push(0, 1);
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  g.setAttribute('tail', new T.Float32BufferAttribute(tails, 1));
  const m = new T.LineBasicNodeMaterial({ transparent: true, depthWrite: false, fog: false });
  const wind = vec3(-1.62, 0.37, -9.18);
  const p = fract(positionLocal.add(wind.mul(view.elapsed).sub(cameraPosition).div(28)))
    .sub(0.5)
    .mul(28);
  m.positionNode = p.add(cameraPosition).add(wind.mul(attribute('tail', 'float')).mul(0.021));
  m.colorNode = vec3(0.65, 0.78, 0.9);
  m.opacityNode = smoothstep(0.54, 2.8, p.length()).mul(0.24).mul(view.rain);
  const obj = new T.LineSegments(g, m);
  obj.frustumCulled = false;
  obj.visible = false;
  obj.renderOrder = 12;
  return obj;
}
