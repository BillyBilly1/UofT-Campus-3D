import { Visibility } from '../streaming/visibility.js';
import { marquee } from '../materials/marquee.js';
import { shower } from './rain.js';
import { WallHistory } from './wall-history.js';
import { undergrowth } from '../materials/undergrowth.js';
import { glazing } from '../materials/glazing.js';
import { samePlane } from '../streaming/panes.js';
import { canopy } from '../materials/canopy.js';
import { trackDraws } from '../geometry/lifetime.js';
import { Skyline } from './skyline.js';
import { surfaces } from '../materials/surfaces.js';
import { SunCache } from './cascades.js';
import { daylight, sunlightFilter } from './daylight.js';
import { Lanterns, lightRig } from './lanterns.js';
import { Atmosphere } from './ambient.js';
import * as T from 'three/webgpu';
import {
  Fn,
  normalLocal,
  cameraPosition,
  reflectVector,
  abs,
  attribute,
  dot,
  float,
  mix,
  modelViewProjection,
  normalWorld,
  normalize,
  positionLocal,
  positionWorld,
  smoothstep,
  sin,
  step,
  uniform,
  vec2,
  vec3,
  vec4,
} from 'three/tsl';

// Same linear-light rig as the seven takes in tools/film/camera.js.
// Keep compass bearings independent of the player's heading and position.
const lights = {
  day: [[-0.51, -0.72, 0.64], 0xffedcd, 4.52, 0xcfe4ff, 0xbbb2a6, 1.69, 0x28679f, 0xb9dbf4, 0.92],
  east: [[0.89, 0.34, 0.6], 0xffe6bd, 4.65, 0xcddfff, 0xbfb39b, 1.65, 0x26659e, 0xbddbf4, 0.87],
  late: [[-0.71, -0.63, 0.51], 0xffdda8, 4.56, 0xccdeff, 0xc9ad95, 1.74, 0x386699, 0xffdfbd, 0.65],
  gold: [[-0.81, -0.54, 0.39], 0xffce8d, 4.72, 0xc9deff, 0xc2a593, 1.55, 0x416a9d, 0xffdab3, 0.46],
  night: [[-1, -0.14, 0.24], 0xb3c8f2, 0.39, 0x9eb8ed, 0x9a86a2, 0.87, 0x142853, 0x80768b, 0],
};
const baseFov = (2 * Math.atan(1 / 1.49) * 180) / Math.PI;

function materials(view) {
  const sky = new T.MeshBasicNodeMaterial({ side: T.BackSide, depthWrite: false, fog: false });
  // The reflected camera has a 72 m, oblique far plane. Project the sky
  // at optical infinity so its physical radius cannot clip the reflection.
  sky.vertexNode = vec4(modelViewProjection.xy, modelViewProjection.w.mul(0.99999), modelViewProjection.w);
  sky.colorNode = daylight(view);

  const solid = new T.MeshStandardNodeMaterial();
  const p = positionWorld,
    n = normalWorld,
    tag = attribute('finish', 'float');
  const tint = attribute('color', 'vec3');
  const { leaves, metal, wetness, enamel } = surfaces(solid, tag, tint, view.night, view.rain);
  const { screen, rgb } = marquee(tag, tint, view.elapsed, view.night);
  solid.colorNode = solid.colorNode.mul(screen.oneMinus());
  const signal = step(1.5, tag.negate()).mul(2.5);
  const lantern = tag.sub(1).clamp(0, 2.5).mul(view.night.mul(1.86).add(0.19));
  const signed = step(1.39, tag.negate()).mul(step(1.5, tag.negate()).oneMinus());
  const window = step(0.37909, tag).mul(step(0.37974, tag).oneMinus()).mul(view.night);
  // Local light transport approximation. A wall facing the two court
  // openings receives warm stone bounce; the vault sees a wider sky.
  const dx = abs(p.x.sub(379.48)),
    dy = abs(p.y.add(54.868));
  const passage = smoothstep(5.25, 6.24, dx)
    .oneMinus()
    .mul(smoothstep(2.35, 2.7, dy).oneMinus())
    .mul(smoothstep(3.15, 3.45, p.z).oneMinus())
    .mul(view.night.oneMinus());
  const exit = smoothstep(0.15, 5.52, dx);
  const vault = n.z.negate().max(0);
  const bounce = vec3(1, 0.83, 0.689)
    .mul(exit.mul(0.49).add(0.09))
    .mul(abs(n.y))
    .add(vec3(0.83, 0.87, 0.96).mul(vault).mul(exit.mul(0.37).add(0.21)))
    .mul(passage);
  const transmission = leaves
    .mul(float(0.13).add(dot(view.sunVector, n).negate().max(0).mul(0.48)))
    .mul(mix(1, 0.78, view.noon));
  const avenue = smoothstep(6, 12, abs(p.x.sub(390)))
    .oneMinus()
    .mul(smoothstep(24, 35, abs(p.y.add(151))).oneMinus())
    .mul(smoothstep(2, 6, p.z).oneMinus());
  const scatter = vec3(0.88, 0.96, 1)
    .mul(avenue.mul(mix(0.266, 0.105, view.noon)).add(transmission))
    .mul(view.night.oneMinus());
  const warmth = smoothstep(2.1, 4.9, p.z).mul(smoothstep(5.2, 9.95, p.z).oneMinus());
  const litRoom = tag.sub(0.37909).mul(990).add(0.26).mul(warmth.mul(0.74).add(0.372));
  const indirect = view.lanterns.indirect(p, n, view.night);
  solid.emissiveNode = tint
    .mul(signal.add(lantern).add(signed.mul(view.night).mul(0.57)))
    .add(vec3(0.618, 0.316, 0.127).mul(window).mul(litRoom))
    .add(tint.mul(bounce.add(scatter).add(indirect)));
  // Wide, low-frequency bounce from the two overlapping banks at Dundas.
  // Keep the baked sources for occlusion, add only their changing hue.
  const spill = smoothstep(8, 49, p.sub(vec3(1598, -993, 11)).length())
    .oneMinus()
    .add(smoothstep(5, 27, p.sub(vec3(1572, -1006, 9)).length()).oneMinus())
    .mul(view.night)
    .mul(view.rain.mul(0.138).add(0.124));
  const wash = mix(vec3(0.21, 0.484, 0.92), vec3(1, 0.332, 0.129), sin(view.elapsed.mul(0.45)).mul(0.5).add(0.5));
  solid.emissiveNode = mix(solid.emissiveNode.add(tint.mul(wash).mul(spill)), rgb, screen);
  // A rough sky lobe has finite energy even outside the planar cameras.
  // Tint only the conductor response. The diffuse bounce is strongest on
  // downward-facing stone, keeping recessed soffits legible in daylight.
  const toEye = normalize(cameraPosition.sub(p));
  const incidence = dot(toEye, n).abs().clamp(0, 1);
  const grazing = incidence.oneMinus().pow(5);
  const reflected = reflectVector;
  const skyLobe = mix(view.horizon.mul(0.42), view.zenith, smoothstep(0.04, 0.86, reflected.z));
  const exposed = smoothstep(-0.35, 0.24, reflected.z);
  const coat = metal.mul(0.21).add(enamel.mul(0.06)).add(wetness.mul(0.037));
  const spec = skyLobe
    .mul(exposed)
    .mul(coat)
    .mul(grazing.mul(0.79).add(0.31))
    .mul(mix(vec3(1), tint.mul(0.78).add(0.22), metal));
  const soffit = n.z.negate().max(0).mul(0.055).add(0.013);
  solid.emissiveNode = solid.emissiveNode.add(spec).add(
    tint
      .mul(vec3(1, 0.85, 0.69))
      .mul(soffit)
      .mul(view.night.oneMinus())
      .mul(leaves.oneMinus()),
  );
  const glass = glazing(view);
  // All placed models share a vertex layout and shader. InstancedMesh in
  // r183 otherwise creates a separate shader graph per mesh, including on
  // the first frame an LOD crosses into the shadow or reflection camera.
  const offset = attribute('siteOffset', 'vec4');
  const basis = attribute('siteBasis', 'vec3');
  const rotate = (v) => vec2(basis.x.mul(v.x).sub(basis.y.mul(v.y)), basis.y.mul(v.x).add(basis.x.mul(v.y)));
  const placed = Fn(() => {
    normalLocal.assign(vec3(rotate(normalLocal).div(basis.z), normalLocal.z.div(offset.w)));
    return vec3(rotate(positionLocal).mul(basis.z), positionLocal.z.mul(offset.w)).add(offset.xyz);
  })();
  const model = solid.clone(),
    modelGlass = glass.clone();
  model.positionNode = modelGlass.positionNode = placed;
  model.colorNode = model.colorNode.mul(attribute('siteTint', 'vec3'));
  const crown = canopy(view, offset, basis, rotate, false);
  const sprays = canopy(view, offset, basis, rotate, true);
  return { solid, glass, sky, model, modelGlass, crown, sprays, undergrowth: undergrowth(view) };
}

export class View {
  constructor(canvas) {
    this.canvas = canvas;
    this.scene = new T.Scene();
    this.scene.fog = new T.Fog(0xc7d9e6, 82, 165);
    this.cam = new T.PerspectiveCamera(baseFov, 1, 0.068, 200);
    this.cam.up.set(0, 0, 1);
    this.mirror = this.cam.clone();
    this.mirror.far = 72;
    this.mirror.layers.set(5);
    this.direction = new T.Vector3();
    this.aim = new T.Vector3();
    this.visibility = new Visibility();
    this.mirrorReady = false;
    this.lastReflection = new WeakMap();
    this.cam.layers.enable(1);
    this.wallHistory = new WallHistory();
    this.wallImages = [0, 1].map(() => ({
      image: new T.RenderTarget(768, 432, { type: T.HalfFloatType }),
      matrix: uniform(new T.Matrix4()),
      plane: uniform(new T.Vector4()),
      strength: uniform(0),
    }));
    this.waterReflection = new T.RenderTarget(640, 360, { type: T.HalfFloatType });
    this.poolMatrix = uniform(new T.Matrix4());
    this.poolMirror = uniform(0);
    this.night = uniform(0);
    this.noon = uniform(1);
    this.breeze = uniform(0);
    this.elapsed = uniform(0);
    this.rain = uniform(0);
    this.shower = shower(this);
    this.scene.add(this.shower);
    this.horizon = uniform(new T.Color());
    this.zenith = uniform(new T.Color());
    this.sunColor = uniform(new T.Color());
    this.sunVector = uniform(new T.Vector3());
    this.lanterns = new Lanterns();
    this.materials = materials(this);
    this.sky = new T.Mesh(new T.SphereGeometry(172, 40, 20), this.materials.sky);
    this.sky.frustumCulled = false;
    this.sky.layers.enable(5);
    this.sky.renderOrder = -100;
    this.fill = new T.HemisphereLight();
    this.fill.position.set(0, 0, 1);
    this.sun = new T.DirectionalLight();
    this.sun.castShadow = true;
    const shadow = this.sun.shadow;
    shadow.mapSize.set(3072, 3072);
    shadow.filterNode = sunlightFilter;
    Object.assign(shadow.camera, { left: -48, right: 48, top: 48, bottom: -48, near: 0.5, far: 320 });
    shadow.camera.updateProjectionMatrix();
    shadow.normalBias = 0.009;
    shadow.bias = -0.00008;
    shadow.autoUpdate = false;
    this.lamps = Array.from({ length: 5 }, () => new T.PointLight(0xffbc73, 0, 17, 2));
    // One active shadow map and three neighbouring shielded lights.
    // Capped luminaires must not light the soffit above their housing.
    this.spill = Array.from({ length: 3 }, () => new T.SpotLight(0xffce91, 0, 12, 1.199, 0.61, 2));
    for (const source of this.spill) {
      source.position.z = 4;
      this.scene.add(source, source.target);
    }
    this.down = new T.SpotLight(0xffce91, 0, 12, 1.199, 0.61, 2);
    this.down.castShadow = true;
    this.down.position.z = 4;
    this.down.shadow.mapSize.set(512, 512);
    this.down.shadow.camera.near = 0.15;
    this.down.shadow.normalBias = 0.009;
    this.down.shadow.bias = -0.0002;
    this.down.shadow.camera.layers.set(2);
    this.down.shadow.camera.layers.enable(3);
    this.down.shadow.autoUpdate = false;
    this.down.shadow.needsUpdate = true;
    this.scene.add(this.sky, this.fill, this.sun, this.sun.target, this.down, this.down.target, ...this.lamps);
    // r183 shares one LightsNode per *scene*. All camera layers must see
    // the same lights, or each shadow draw invalidates the main pipelines.
    for (const o of this.scene.children) if (o.isLight) o.layers.enableAll();
    this.quality = 1;
    this.reflections = true;
    this.frame = 0;
    this.zoom = false;
    this.light(0);
  }

  async init({ direct = false, forceWebGL = new URLSearchParams(location.search).has('webgl') } = {}) {
    this.renderer = new T.WebGPURenderer({
      canvas: this.canvas,
      // HDR geometry and skyline explicitly request 4x. The presentation
      // triangle has no interior edges that need another MSAA resolve.
      antialias: direct,
      powerPreference: 'high-performance',
      forceWebGL,
    });
    await this.renderer.init();
    trackDraws(this.renderer);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = T.PCFShadowMap;
    this.gpu = this.renderer.backend.isWebGPUBackend;
    this.canvas.dataset.backend = this.gpu ? 'WebGPU' : 'WebGL 2';
    this.air = new Atmosphere(this);
    this.resize();
  }

  resize() {
    if (!innerWidth || !innerHeight) return;
    this.range = [98, 156, 226][this.quality];
    // CSS pixels and DOM labels remain native. Limit just the 3D
    // attachments, retaining the window aspect on non-16:9 displays.
    const budget = [960000, 1584000, 1920 * 1080][this.quality];
    const ratio = Math.min(devicePixelRatio, Math.sqrt(budget / (innerWidth * innerHeight)));
    // Assigning canvas.width even to the same value discards the drawing
    // buffer, including a frame the browser compositor may still be using.
    const width = Math.max(1, Math.round(innerWidth * ratio));
    const height = Math.max(1, Math.round(innerHeight * ratio));
    if (this.canvas.width !== width || this.canvas.height !== height || !this.reflectionsReady)
      this.renderer.setSize(width, height, false);
    const reflectionSize = (target, scale) => {
      const w = Math.max(1, Math.round(this.canvas.width * scale));
      const h = Math.max(1, Math.round(this.canvas.height * scale));
      if (w === target.width && h === target.height && this.reflectionsReady) return;
      target.setSize(w, h);
      // setSize destroys the backing texture. Glass still binds all three
      // samplers on a frame with no active plane, even with strength zero.
      this.renderer.initRenderTarget(target);
    };
    for (const slot of this.wallImages) reflectionSize(slot.image, this.quality === 2 ? 0.5625 : 0.5);
    reflectionSize(this.waterReflection, this.quality === 2 ? 0.6 : 0.4);
    this.reflectionsReady = true;
    this.cam.aspect = this.mirror.aspect = innerWidth / innerHeight;
    this.scene.fog.near = this.range * 0.38;
    this.scene.fog.far = this.range;
    this.cam.far = this.range + 22;
    this.air.resize(this);
    this.city?.resize(this);
    this.sky.scale.setScalar(this.range / 172);
    this.frame = 0;
  }

  light(mode, preset) {
    this.time = mode;
    this.preset =
      mode === 2 ? 'night' : mode === 1 ? (preset === 'late' ? 'late' : 'gold') : preset === 'east' ? 'east' : 'day';
    const [direction, sunlight, sun, sky, ground, ambient, zenith, horizon, clarity] = lights[this.preset];
    this.noon.value = clarity;
    this.sun.color.setHex(sunlight);
    this.sun.intensity = sun * (this.rain.value ? 0.41 : 1);
    this.fill.color.setHex(sky);
    this.fill.groundColor.setHex(ground);
    this.fill.intensity = ambient;
    this.zenith.value.setHex(zenith);
    if (this.rain.value) this.zenith.value.lerp(new T.Color(mode === 2 ? 0x1b2331 : 0x8998ad), 0.75);
    this.horizon.value.setHex(horizon);
    this.scene.fog.color.copy(this.horizon.value);
    this.sunVector.value.fromArray(direction).normalize();
    this.sunColor.value.copy(this.sun.color);
    this.night.value = mode === 2 ? 1 : 0;
    if (this.city) this.city.dirty = true;
    this.frame = 0;
  }

  reflect(dir, patch, wall) {
    this.city.local.value = 0;
    this.sky.material = this.materials.sky;
    const mirror = this.mirror;
    const ground = !!patch.nz;
    const normal = new T.Vector3(patch.nx, patch.ny, patch.nz);
    const plane = new T.Plane(normal, -patch.d);
    const distance = plane.distanceToPoint(this.cam.position);
    mirror.coordinateSystem = this.cam.coordinateSystem;
    mirror.position.copy(this.cam.position).addScaledVector(normal, -2 * distance);
    mirror.up.copy(this.cam.up).reflect(normal);
    mirror.lookAt(dir.clone().reflect(normal).add(mirror.position));
    mirror.updateMatrixWorld();
    mirror.updateProjectionMatrix();
    if (distance < 0) plane.negate();
    plane.applyMatrix4(mirror.matrixWorldInverse);
    const clip = new T.Vector4(...plane.normal.toArray(), plane.constant);
    const q = new T.Vector4(Math.sign(clip.x), Math.sign(clip.y), 1, 1).applyMatrix4(mirror.projectionMatrixInverse);
    clip.multiplyScalar((this.gpu ? 1 : 2) / clip.dot(q));
    const p = mirror.projectionMatrix.elements;
    p[2] = clip.x;
    p[6] = clip.y;
    p[10] = clip.z + (this.gpu ? 0 : 1);
    p[14] = clip.w;
    mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert();
    if (this.activeDistrict) this.visibility.select(this.activeDistrict, mirror, true);
    const transform = ground ? this.poolMatrix : wall.matrix;
    transform.value.multiplyMatrices(mirror.projectionMatrix, mirror.matrixWorldInverse);
    this.sky.position.copy(mirror.position);
    this.renderer.setRenderTarget(ground ? this.waterReflection : wall.image);
    try {
      this.renderer.render(this.scene, mirror);
      this.mirrorReady = true;
    } finally {
      this.renderer.setRenderTarget(null);
      this.sky.position.copy(this.cam.position);
      this.city.local.value = 1;
      this.sky.material = this.city.screen;
    }
  }

  // r183 caches render objects by mesh, material, render context and the
  // scene's LightsNode. A throwaway Scene would prime a different cache.
  // Compile a shallow view of the arriving meshes under the live lights.
  // Do not reparent any mesh or leave the origin hidden across an await.
  async primeArrival(district) {
    const { scene, renderer } = this;
    const lights = scene.children.filter((o) => o.isLight);
    const queue = [];
    let head = 0, scanned = 0;
    const add = (o) => {
      if (o.isMesh && o !== district.grass?.mesh) queue.push(o);
    };
    const compile = (batch) => {
      const children = scene.children;
      const target = renderer.getRenderTarget();
      const culled = batch.filter((o) => o.frustumCulled);
      try {
        scene.children = lights.concat(batch);
        for (const o of culled) o.frustumCulled = false;
        renderer.setRenderTarget(this.air.target);
        const main = renderer.compileAsync(scene, this.cam);
        if (!this.reflections || !this.quality) return main;
        renderer.setRenderTarget(this.wallImages[0].image);
        return Promise.all([main, renderer.compileAsync(scene, this.mirror)]);
      } finally {
        renderer.setRenderTarget(target);
        scene.children = children;
        for (const o of culled) o.frustumCulled = true;
      }
    };
    // New tiles arrive near-to-far. Walk only newly appended children.
    // Bound the work even on a large district or a slow compiler.
    const deadline = performance.now() + 195;
    while (performance.now() < deadline) {
      await new Promise(requestAnimationFrame);
      const children = district.group.children;
      while (scanned < children.length) children[scanned++].traverseVisible(add);
      if (head >= queue.length) break;
      const end = performance.now() + 2.6;
      do {
        const next = Math.min(head + 24, queue.length);
        await compile(queue.slice(head, next));
        head = next;
      } while (head < queue.length && performance.now() < end);
    }
  }

  async prepare(district) {
    // Prime buffers on all sides, including glass that is invisible to the
    // shadow camera. Restore culling before yielding control to the browser.
    const hidden = [];
    const saved = [];
    const sky = this.sky.material;
    district.group.traverseVisible((mesh) => {
      if (!mesh.isMesh || !mesh.frustumCulled) return;
      if (mesh.userData.bounds) {
        saved.push([mesh, mesh.layers.mask]);
        mesh.layers.enable(mesh.userData.pane ? 1 : 0);
        if (!mesh.userData.pane) mesh.layers.enable(5);
      }
      hidden.push(mesh);
      mesh.frustumCulled = false;
    });
    try {
      this.renderer.setRenderTarget(this.air.target);
      const scene = this.renderer.compileAsync(this.scene, this.cam);
      // The first pane can enter reflection range well into a walk, e.g.
      // approaching Robarts from Harbord. Compile the mirror pass once
      // during loading, without drawing into the live reflection texture.
      if (!this.mirrorReady && this.reflections && this.quality > 0) {
        this.renderer.setRenderTarget(this.wallImages[0].image);
        this.sky.material = this.materials.sky;
        const reflection = this.renderer.compileAsync(this.scene, this.mirror);
        this.mirrorReady = true;
        return Promise.all([scene, reflection]);
      }
      return scene;
    } finally {
      this.sky.material = sky;
      this.renderer.setRenderTarget(null);
      for (const [mesh, mask] of saved) mesh.layers.mask = mask;
      for (const mesh of hidden) mesh.frustumCulled = true;
    }
  }

  draw(state, district, lens) {
    const [x, y, z, yaw, pitch] = state;
    this.elapsed.value = performance.now() * 0.001;
    const a = (yaw * Math.PI) / 180,
      b = (pitch * Math.PI) / 180;
    const dir = this.direction.set(Math.cos(a) * Math.cos(b), Math.sin(a) * Math.cos(b), Math.sin(b));
    const cam = this.cam;
    cam.position.set(x, y, z);
    cam.lookAt(this.aim.copy(cam.position).add(dir));
    if (lens?.roll) cam.rotateZ(lens.roll);
    cam.zoom = this.mirror.zoom = lens?.zoom ?? (this.zoom ? 2 : 1);
    cam.updateProjectionMatrix();
    this.sky.position.copy(cam.position);
    if (!this.city) {
      this.city = new Skyline(this);
      this.city.resize(this);
    }
    if (this.quality === 2) this.air.history?.shift(cam, this);
    const redrewSky = this.city.draw(this, district);
    this.activeDistrict = district;
    this.visibility.select(district, cam, false, this.range);
    this.cascades ??= new SunCache(this);
    const staticUpdate = this.cascades.update(this, district, x, y, z, redrewSky);
    this.lanterns.assign(district.irradiance);
    if (this.frame % 3 === 0) lightRig(this, district, x, y, z);
    const enabled = this.reflections && this.quality > 0;
    const refresh = this.frame === 0;
    const { glass, pool, alternate, fill } = enabled
      ? district.reflectors.select(
          cam.position,
          dir,
          refresh ? null : this.wallPatch,
          this.time === 2 || !!this.rain.value,
          cam.aspect,
          cam.zoom,
          this.mirror.far,
        )
      : {};
    // Alternate water and wall updates, except after a teleport, a change
    // of plane, or a fast turn. Cache the matching projection per pass.
    const moved = this.previousDir && this.previousDir.dot(dir) < 0.995;
    const now = performance.now();
    const seconds = Math.min(0.067, (now - (this.wallTime ?? now)) / 1000);
    this.wallTime = now;
    const slots = this.wallHistory.update(glass, alternate, fill, seconds, refresh || !enabled);
    // Refresh the two distinct corners in turn. Retain the last image
    // while a missing surface fades out, without drawing it again.
    // Reproject the previous exposure on its original plane. Give small
    // head movements a translation budget and bound staleness for traffic.
    const due = (target, cadence) => {
      const record = this.lastReflection.get(target);
      if (!record) return true;
      const age = this.frame - record.frame;
      if (age < 1 || age >= 7) return true;
      if (age < cadence || (staticUpdate && age < 4)) return false;
      return record.pos.distanceToSquared(cam.position) > 0.0016 || record.dir.dot(dir) < 0.99985;
    };
    const record = (target) => {
      let entry = this.lastReflection.get(target);
      if (!entry) this.lastReflection.set(target, (entry = { pos: new T.Vector3(), dir: new T.Vector3() }));
      entry.pos.copy(cam.position);
      entry.dir.copy(dir);
      entry.frame = this.frame;
    };
    const both = slots.every((s) => s.request);
    let renderedWall = false;
    for (let i = 0; i < 2; i++) {
      const slot = slots[i],
        wall = this.wallImages[i],
        patch = slot.request;
      const turn = both ? (this.frame & 1) === i : this.frame % 2 === 0;
      if (patch && (refresh || slot.fresh || moved || (turn && due(wall, this.quality === 2 ? 2 : 3)))) {
        this.reflect(dir, patch, wall);
        renderedWall = true;
        record(wall);
        wall.plane.value.set(patch.nx, patch.ny, patch.nz, patch.d);
      }
      wall.strength.value = slot.strength;
    }
    this.wallPatch = glass;
    // Prefer separate frames for two costly reflections. Never delay
    // a plane change, a rapid turn, or the water's age deadline.
    const waterDue = () => {
      const age = this.frame - (this.lastReflection.get(this.waterReflection)?.frame ?? -8);
      return this.frame % 2 === 1 && (!renderedWall || age >= 6) && due(this.waterReflection, 2);
    };
    if (pool && (refresh || moved || !samePlane(this.wetPatch, pool) || waterDue())) {
      this.reflect(dir, pool);
      record(this.waterReflection);
      this.wetPatch = pool;
    } else if (!pool) this.wetPatch = null;
    (this.previousDir ??= new T.Vector3()).copy(dir);
    this.poolMirror.value = pool ? 1 : 0;
    this.shower.visible = !!this.rain.value;
    this.air.draw(this.renderer, this.scene, cam);
    this.shower.visible = false;
    if (!staticUpdate) district.prewarm(this.renderer);
    this.frame++;
  }
}
