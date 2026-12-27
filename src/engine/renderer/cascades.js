// Three independent depth caches, combined on the one directional light.
// No extra direct irradiance. The distant caster is the district's surveyed
// large-face mesh, independent of street packet residency.
import * as T from 'three/webgpu';
import {
  Fn,
  abs,
  lightShadowMatrix,
  max,
  mix,
  positionWorld,
  shadow,
  smoothstep,
  reference,
  texture,
  vec2,
  vec4,
} from 'three/tsl';
import { shadowFrame, sunlightFilter } from './daylight.js';

const inner = Fn(({ depthTexture, shadowCoord, shadow }) => {
  const s = reference('mapSize', 'vec2', shadow).x.reciprocal().mul(0.71);
  const tap = (a, b) => texture(depthTexture, shadowCoord.xy.add(vec2(a, b).mul(s))).compare(shadowCoord.z);
  return tap(-1, -1).add(tap(1, -1)).add(tap(1, 1)).add(tap(-1, 1)).mul(0.25);
});

function source(size, layer, bias, offset, filter) {
  const light = new T.DirectionalLight();
  light.castShadow = true;
  const map = light.shadow;
  map.mapSize.setScalar(size);
  map.camera.layers.set(layer);
  map.filterNode = filter;
  map.normalBias = offset;
  map.bias = bias;
  map.autoUpdate = false;
  map.needsUpdate = true;
  return light;
}

export class SunCache {
  constructor(view) {
    const { sun, renderer } = view;
    const limit =
      renderer.backend.device?.limits.maxTextureDimension2D ??
      renderer.backend.gl.getParameter(renderer.backend.gl.MAX_TEXTURE_SIZE);
    const maxSize = Math.min(limit, view.gpu ? 5120 : 4096);
    this.moving = source(2048, 3, -0.000078, 0.013, sunlightFilter);
    this.outer = source(2048, 4, -0.00019, 0.052, sunlightFilter);
    this.moving.name = 'Wind and traffic';
    this.outer.name = 'Distant buildings';
    sun.name = 'Architecture';
    sun.shadow.camera.layers.set(2);
    sun.shadow.filterNode = inner;
    // Filter widths use uniforms, since the user may change quality in place.
    this.limit = maxSize;
    const uv = lightShadowMatrix(sun).mul(vec4(positionWorld, 1)).xy;
    const edge = abs(uv.sub(0.5));
    const fade = smoothstep(0.36, 0.493, max(edge.x, edge.y));
    sun.shadow.shadowNode = mix(shadow(sun), shadow(this.outer), fade).min(shadow(this.moving));
  }
  update(view, district, x, y, z) {
    const { sun, sunVector, quality, frame, city } = view,
      dir = sunVector.value;
    const high = quality === 2;
    const fresh = !frame || this.zone !== district.zone || this.quality !== quality;
    const shifted = (l, n) => (l.target.position.x - x) ** 2 + (l.target.position.y - y) ** 2 > n * n;
    if (fresh) {
      this.zone = district.zone;
      this.quality = quality;
      sun.shadow.mapSize.setScalar(Math.min(this.limit, [3072, 4096, 5120][quality]));
      this.moving.shadow.mapSize.setScalar(high ? 3072 : 2048);
      sun.shadow.bias = high ? -0.000047 : -0.000061;
      sun.shadow.normalBias = high ? 0.006 : 0.008;
      if (this.proxy?.geometry !== city.outline?.geometry) {
        this.proxy?.removeFromParent();
        this.proxy = null;
        if (city.outline) {
          this.depthOnly ??= new T.MeshBasicNodeMaterial({ side: T.DoubleSide });
          // Keep the draw object with its parked geometry. New wrappers on
          // each round trip would stay bound to the shared depth material.
          this.proxy = district.background.caster ??= new T.Mesh(city.outline.geometry, this.depthOnly);
          this.proxy.layers.set(4);
          this.proxy.castShadow = true;
          view.scene.add(this.proxy);
        }
      }
    }
    const lift = T.MathUtils.smoothstep(z, 11, 32);
    const fixed =
      fresh || shifted(sun, 8) || Math.abs(lift - this.lift) > 0.16 || this.revision !== district.casterRevision;
    if (fixed) {
      this.revision = district.casterRevision;
      this.lift = lift;
      shadowFrame(sun, dir, x, y, z, quality);
    }
    if (fresh || shifted(this.outer, 32)) {
      const l = this.outer,
        c = l.shadow.camera,
        w = high ? 228 : 170;
      Object.assign(c, { left: -w, right: w, bottom: -w, top: w, near: 0.5, far: 720 });
      c.updateProjectionMatrix();
      l.target.position.set(Math.round(x / 8) * 8, Math.round(y / 8) * 8, 14);
      l.position.copy(l.target.position).addScaledVector(dir, 355);
      l.target.updateMatrixWorld();
      l.updateMatrixWorld();
      l.shadow.needsUpdate = true;
    }
    // Offset periodic traffic updates from the expensive static refresh.
    if (fresh || shifted(this.moving, 6) || (frame - this.last >= 3 && (!fixed || frame - this.last >= 4))) {
      shadowFrame(this.moving, dir, x, y, z, quality);
      this.moving.target.updateMatrixWorld();
      this.moving.updateMatrixWorld();
      this.last = frame;
    }
    return fixed;
  }
}
