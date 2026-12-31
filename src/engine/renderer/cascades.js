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
import { selectInstances } from '../streaming/view-instances.js';
import { buildingMesh } from './horizon-cells.js';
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
    this.moving = source(2048, 6, -0.000078, 0.013, sunlightFilter);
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
  update(view, district, x, y, z, redrewSky = false) {
    const { sun, sunVector, quality, frame, city } = view,
      dir = sunVector.value;
    const high = quality === 2;
    // Retiring and reloading a district can replace its mesh while the
    // zone name, quality and frame counter all remain unchanged. On the
    // first frame both proxy references can still be undefined.
    const changed = city.outline
      ? !this.proxy || this.proxy !== district.background.caster || this.proxy.parent !== view.scene
      : !!this.proxy;
    const fresh = changed || !frame || this.zone !== district.zone || this.quality !== quality;
    const shifted = (l, n) => (l.target.position.x - x) ** 2 + (l.target.position.y - y) ** 2 > n * n;
    if (fresh) {
      this.zone = district.zone;
      this.quality = quality;
      sun.shadow.mapSize.setScalar(Math.min(this.limit, [3072, 4096, 5120][quality]));
      this.moving.shadow.mapSize.setScalar(high ? 3072 : 2048);
      sun.shadow.bias = high ? -0.000047 : -0.000061;
      sun.shadow.normalBias = high ? 0.006 : 0.008;
      if (changed) {
        this.proxy?.removeFromParent();
        this.proxy = null;
        if (city.outline) {
          this.depthOnly ??= new T.MeshBasicNodeMaterial({ side: T.DoubleSide });
          // Share display buffers and indexed draw ranges. An entire district
          // used to be submitted for even the smallest shadow frustum.
          this.proxy = district.background.caster ??= new T.Group();
          this.proxy.layers.set(4);
          if (!this.proxy.children.length) for (const geometry of district.background.blocks) {
            const tile = buildingMesh(geometry, this.depthOnly);
            tile.layers.set(4);
            tile.castShadow = true;
            this.proxy.add(tile);
          }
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
    // Keep the nominal three-frame cadence. If a survey refresh falls on
    // the very same frame, borrow at most one frame and repay it on the
    // next clear slot. Never defer a translation, cut or quality change.
    const urgent = fresh || shifted(this.moving, 6);
    const age = frame - this.last;
    if (urgent || windDue(age, this.borrowed, fixed, high && redrewSky)) {
      this.borrowed = !urgent && (age === 4 || (this.borrowed && age === 3));
      shadowFrame(this.moving, dir, x, y, z, quality);
      this.moving.target.updateMatrixWorld();
      this.moving.updateMatrixWorld();
      if (district.batches?.size) {
        const shadow = this.moving.shadow;
        shadow.updateMatrices(this.moving);
        const frustum = shadow.getFrustum();
        for (const part of district.batches) selectInstances(part, frustum, null, Infinity, 6);
      }
      this.last = frame;
    }
    return fixed;
  }
}


// A continuously changing skyline (e.g. FPV) must not starve the pass.
// Do not defer twice in succession. The old four-frame ceiling still
// applies even when a static refresh coincides with a survey render.
export function windDue(age, borrowed, fixed, survey) {
  if (age >= 4) return true;
  if (age < 2 || fixed) return false;
  if (borrowed) return age >= 3 || !survey;
  return age >= 3 && !survey;
}
