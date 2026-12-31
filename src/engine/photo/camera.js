import * as T from 'three/webgpu';
import { uniform } from 'three/tsl';
import { View } from '../renderer/render.js';
import { FlightGround } from '../renderer/flight-ground.js';
import { Skyline } from '../renderer/skyline.js';
import { lightRig } from '../renderer/lanterns.js';
import { canopyBands } from '../materials/canopy.js';
import { District } from '../streaming/district.js';
import { Reflections } from './reflections.js';
import { Film } from './film.js';
import { defaults, studioSky, lighting, penumbra, pupil, rad } from './optics.js';

const tick = () => new Promise((resolve) => setTimeout(resolve, 0));
const abort = () => {
  throw new DOMException('Cancelled', 'AbortError');
};
const overlap = 80; // AO footprint <= 70 px, separable bloom <= 25 px
export function layout(width, height, limit) {
  const cols = Math.ceil(width / limit),
    rows = Math.ceil(height / limit);
  const pad = cols * rows > 1 ? overlap : 0;
  // Maintain the quarter-resolution bloom lattice across tile boundaries.
  const w = cols === 1 ? width : 4 * Math.ceil(width / cols / 4);
  const h = rows === 1 ? height : 4 * Math.ceil(height / rows / 4);
  return { cols, rows, pad, w, h };
}

export class Camera extends View {
  constructor(canvas) {
    // This module runs in its own document. These LOD thresholds cannot
    // change the masks or streaming distance of the live game.
    Object.assign(canopyBands, { crownStart: 48, crownEnd: 54, sprayStart: 131, sprayEnd: 139 });
    super(canvas);
    this.anchor = this.cam.position;
    this.cam = this.cam.clone();
    this.cam.near = 0.16;
    this.mirror.near = 0.12;
    this.mirror.far = 114;
    this.range = 240;
    this.cam.far = this.range + 24;
    this.sky.scale.setScalar(this.range / 172);
    this.quality = 2;
    this.coverage = studioSky(this);
    this.penumbra = uniform(0.0002);
    this.sun.shadow.filterNode = penumbra(this.penumbra);
    this.sun.shadow.camera.layers.set(2);
    this.sun.shadow.camera.layers.enable(3);
    this.down.shadow.mapSize.setScalar(1024);
  }
  resize() {
    this.city = new Skyline(this);
    this.city.range.value = this.range;
    this.film = new Film(this);
    this.gloss = new Reflections(this);
  }
  async load({ zone, forceWebGL, elapsed, breeze, state, matrices }, progress) {
    await this.init({ forceWebGL });
    this.breeze.value = breeze;
    this.elapsed.value = elapsed;
    const device = this.renderer.backend.device;
    const limit =
      device?.limits.maxTextureDimension2D ??
      this.renderer.backend.gl.getParameter(this.renderer.backend.gl.MAX_TEXTURE_SIZE);
    this.maxShadow = Math.min(8192, limit);
    if (device) {
      device.addEventListener('uncapturederror', (e) => {
        this.fault = e.error;
      });
      device.lost.then((e) => {
        this.fault = new Error(e.message || 'GPU device lost');
      });
    }
    const d = (this.d = new District(zone, this.materials));
    this.scene.add(d.group);
    await d.open(progress);
    // Keep traffic and the signal cycle at the exact instant of entry.
    // The still camera only needs the two read methods used by District.tick.
    d.w = { step: () => state, matrices: () => matrices };
    new FlightGround(this).attach(this.city, d);
    this.lanterns.assign(d.irradiance);
    this.originalDetail = d.sites.slice();
  }
  async stage(p, preview) {
    const { d, cam, mirror } = this,
      { x, y, z } = p;
    this.anchor.set(x, y, z);
    if (!this.centre || this.centre.distanceTo(this.anchor) > 6 || !preview) {
      for (let k = 0; k < d.sites.length; k += 9) {
        if (d.sites[k + 7] >= d.meta.far)
          d.sites[k + 6] = Math.hypot(d.sites[k] - x, d.sites[k + 1] - y) < 84 ? 0 : this.originalDetail[k + 6];
      }
      this.centre = this.anchor.clone();
      await d.refresh(x, y, this.range, () => {});
    }
    d.updateInstances(x, y, this.range, z);
    lighting(this, p);
    d.tick(0, 0, true, this.time);
    lightRig(this, d, x, y, z);
    const yaw = p.yaw * rad,
      pitch = p.pitch * rad;
    const dir = this.direction.set(Math.cos(yaw) * Math.cos(pitch), Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch));
    cam.position.copy(this.anchor);
    cam.lookAt(this.aim.copy(cam.position).add(dir));
    cam.rotateZ(p.roll * rad);
    cam.clearViewOffset();
    cam.aspect = mirror.aspect = p.width / p.height;
    cam.zoom = mirror.zoom = 1 / (1.49 * Math.tan((p.fov * rad) / 2));
    cam.updateProjectionMatrix();
    mirror.updateProjectionMatrix();
    const sh = this.sun.shadow;
    const size = Math.min(this.maxShadow, p.shadow, preview ? 3072 : 8192);
    sh.mapSize.setScalar(size);
    const r = p.distance;
    const caster = this.sun.target.position.set(x, y, Math.max(5, z * 0.55));
    caster.addScaledVector(dir, 0.33 * r);
    this.sun.position.copy(caster).addScaledVector(this.sunVector.value, 280);
    Object.assign(sh.camera, { left: -r, right: r, top: r, bottom: -r, near: 0.5, far: 580 });
    sh.camera.updateProjectionMatrix();
    sh.bias = -0.000023;
    sh.normalBias = Math.max(0.005, (r / size) * 0.48);
    this.penumbra.value = p.softness * Math.max(0.032 / (2 * r), 0.8 / size);
    sh.needsUpdate = true;
    this.planes =
      p.reflections || p.water
        ? d.reflectors.select(
            cam.position,
            dir,
            null,
            this.time === 2 || !!this.rain.value,
            cam.aspect,
            cam.zoom,
            mirror.far,
          )
        : {};
    if (!p.reflections) this.planes.glass = this.planes.alternate = null;
    if (!p.water) this.planes.pool = null;
    this.gloss.plan(this, p, preview);
    const cap = Math.min(1, (preview ? 1024 : 4096) / Math.max(p.width, p.height));
    for (const [i, target] of [this.wallImages[0].image, this.wallImages[1].image, this.waterReflection].entries()) {
      const scale = cap * (i === 2 ? p.water : p.reflections);
      const used = [this.planes.glass, this.planes.alternate, this.planes.pool][i];
      const width = used ? Math.ceil(p.width * scale) : 1;
      const height = used ? Math.ceil(p.height * scale) : 1;
      if (!this.ready || target.width !== width || target.height !== height) {
        target.setSize(width, height);
        this.renderer.initRenderTarget(target);
      }
    }
    this.ready = true;
  }
  expose(p, i, left, top, w, h, first) {
    const [x, y, s, t] = pupil(i, p.samples, p);
    const { cam, city, film, planes } = this;
    cam.position.copy(this.anchor);
    cam.translateX(x);
    cam.translateY(y);
    for (const lens of [cam, city.camera]) lens.setViewOffset(p.width, p.height, left + s, top + t, w, h);
    this.sky.position.copy(cam.position);
    city.dirty = true;
    city.draw(this, this.d);
    if (first) this.gloss.capture(this);
    // Reflections always project the full lens, never a tile-local frustum.
    for (const [j, patch] of [planes.glass, planes.alternate].entries()) {
      const wall = this.wallImages[j];
      if (patch) {
        this.reflect(this.direction, patch, wall);
        wall.plane.value.set(patch.nx, patch.ny, patch.nz, patch.d);
      }
      wall.strength.value = patch ? 1 : 0;
    }
    if (planes.pool) this.reflect(this.direction, planes.pool);
    this.poolMirror.value = planes.pool ? 1 : 0;
    this.shower.visible = p.weather === 'rain';
    film.phase.value = i * 0.61803399;
    try {
      this.gloss.draw(this, !i);
    } finally {
      this.shower.visible = false;
    }
  }
  async shoot(settings, { preview = false, signal, progress = () => {}, limit } = {}) {
    const p = { ...defaults, ...settings };
    const { width, height, samples } = p;
    if (
      ![width, height, samples].every((n) => Number.isInteger(n) && n > 0) ||
      Math.max(width, height) > 12288 ||
      width * height > 40000000 ||
      samples > 64
    )
      throw new RangeError('1–12288 px · 40 MP');
    const { cols, rows, w, h, pad } = layout(width, height, limit || (this.gpu ? 2048 : 1280));
    const tw = w + 2 * pad,
      th = h + 2 * pad;
    const check = () => {
      if (signal?.aborted) abort();
      if (this.fault) throw this.fault;
    };
    check();
    let output;
    if (!preview) {
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      output = canvas.getContext('2d', { alpha: false, willReadFrequently: true });
      if (!output) throw Error('Unavailable image buffer');
    }
    try {
      await this.stage(p, preview);
      check();
      if (this.canvas.width !== tw || this.canvas.height !== th) this.renderer.setSize(tw, th, false);
      this.air.resize(this);
      this.city.target.setSize(tw, th);
      this.film.size(p, tw, th);
      const total = cols * rows * samples;
      let done = 0;
      for (let j = 0; j < rows; j++)
        for (let k = 0; k < cols; k++) {
          const left = k * w - pad,
            top = j * h - pad;
          this.film.tile.value.set(left / width, top / height, tw / width, th / height);
          for (let i = 0; i < samples; i++) {
            check();
            this.expose(p, i, left, top, tw, th, !done);
            progress((++done / total) * 0.96);
            if (!preview && (i % 2 || i === samples - 1)) {
              await this.renderer.backend.device?.queue.onSubmittedWorkDone();
              await tick();
            }
          }
          check();
          this.film.resolve();
          if (output) output.drawImage(this.canvas, pad, pad, w, h, k * w, j * h, w, h);
        }
      if (preview) return;
      progress(0.98);
      await tick();
      check();
      const image = await new Promise((resolve) => output.canvas.toBlob(resolve, 'image/png'));
      check();
      if (!image) throw Error('PNG encoding failed');
      progress(1);
      return image;
    } finally {
      if (output) output.canvas.width = output.canvas.height = 1;
    }
  }
}
