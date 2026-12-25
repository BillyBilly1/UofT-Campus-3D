import { WallHistory } from './wall-history.js';
import { undergrowth } from '../materials/undergrowth.js';
import { glazing } from '../materials/glazing.js';
import { samePlane } from '../streaming/panes.js';
import { canopy } from '../materials/canopy.js';
import { trackDraws } from '../geometry/lifetime.js';
import { Skyline } from './skyline.js';
import { surfaces } from '../materials/surfaces.js';
import { daylight, shadowFrame, sunlightFilter } from './daylight.js';
import { Lanterns, lightRig } from './lanterns.js';
import { Atmosphere } from './ambient.js';
import * as T from 'three/webgpu';
import {
  Fn,
  normalLocal,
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
  step,
  uniform,
  vec2,
  vec3,
  vec4,
} from 'three/tsl';

const lights = [
  {
    zenith: 0x326fa8,
    horizon: 0xcaddf0,
    sky: 0xd8eaff,
    ground: 0xb8aa9a,
    sunlight: 0xfff2dc,
    sun: 2.76,
    ambient: 1.92,
    direction: [-0.42, -0.37, 0.76],
  },
  {
    zenith: 0x486f9d,
    horizon: 0xffd1a3,
    sky: 0xc6d8fc,
    ground: 0xbd866d,
    sunlight: 0xffc37d,
    sun: 3.2,
    ambient: 1.5,
    direction: [-1, -0.24, 0.36],
  },
  {
    zenith: 0x142853,
    horizon: 0x80768b,
    sky: 0x9eb8ed,
    ground: 0x9a86a2,
    sunlight: 0xb3c8f2,
    sun: 0.39,
    ambient: 0.87,
    direction: [-1, -0.14, 0.24],
  },
];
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
  const { leaves } = surfaces(solid, tag, tint, view.night);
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
  const transmission = leaves.mul(float(0.13).add(dot(view.sunVector, n).negate().max(0).mul(0.48)));
  const avenue = smoothstep(6, 12, abs(p.x.sub(390)))
    .oneMinus()
    .mul(smoothstep(24, 35, abs(p.y.add(151))).oneMinus())
    .mul(smoothstep(2, 6, p.z).oneMinus());
  const scatter = vec3(0.88, 0.96, 1).mul(avenue.mul(0.266).add(transmission)).mul(view.night.oneMinus());
  const warmth = smoothstep(2.1, 4.9, p.z).mul(smoothstep(5.2, 9.95, p.z).oneMinus());
  const litRoom = tag.sub(0.37909).mul(990).add(0.26).mul(warmth.mul(0.74).add(0.372));
  const indirect = view.lanterns.indirect(p, n, view.night);
  solid.emissiveNode = tint
    .mul(signal.add(lantern).add(signed.mul(view.night).mul(0.57)))
    .add(vec3(0.618, 0.316, 0.127).mul(window).mul(litRoom))
    .add(tint.mul(bounce.add(scatter).add(indirect)));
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
    this.breeze = uniform(0);
    this.horizon = uniform(new T.Color());
    this.zenith = uniform(new T.Color());
    this.sunColor = uniform(new T.Color());
    this.sunVector = uniform(new T.Vector3());
    this.lanterns = new Lanterns();
    this.materials = materials(this);
    this.sky = new T.Mesh(new T.SphereGeometry(172, 40, 20), this.materials.sky);
    this.sky.frustumCulled = false;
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
    shadow.normalBias = 0.012;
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
    this.down.shadow.autoUpdate = false;
    this.down.shadow.needsUpdate = true;
    this.scene.add(this.sky, this.fill, this.sun, this.sun.target, this.down, this.down.target, ...this.lamps);
    this.quality = 1;
    this.reflections = true;
    this.frame = 0;
    this.zoom = false;
    this.light(0);
  }

  async init() {
    this.renderer = new T.WebGPURenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: 'high-performance',
      forceWebGL: new URLSearchParams(location.search).has('webgl'),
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
    const budget = [960000, 1584000, 3800000][this.quality];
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
    for (const slot of this.wallImages) reflectionSize(slot.image, 0.5);
    reflectionSize(this.waterReflection, 0.4);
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

  light(mode) {
    this.time = mode;
    const l = lights[mode];
    this.sun.color.setHex(l.sunlight);
    this.sun.intensity = l.sun;
    this.fill.color.setHex(l.sky);
    this.fill.groundColor.setHex(l.ground);
    this.fill.intensity = l.ambient;
    this.zenith.value.setHex(l.zenith);
    this.horizon.value.setHex(l.horizon);
    this.scene.fog.color.copy(this.horizon.value);
    this.sunVector.value.fromArray(l.direction).normalize();
    this.sunColor.value.copy(this.sun.color);
    this.night.value = mode === 2 ? 1 : 0;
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
    const transform = ground ? this.poolMatrix : wall.matrix;
    transform.value.multiplyMatrices(mirror.projectionMatrix, mirror.matrixWorldInverse);
    this.sky.position.copy(mirror.position);
    this.renderer.setRenderTarget(ground ? this.waterReflection : wall.image);
    try {
      this.renderer.render(this.scene, mirror);
    } finally {
      this.renderer.setRenderTarget(null);
      this.sky.position.copy(this.cam.position);
      this.city.local.value = 1;
      this.sky.material = this.city.screen;
    }
  }

  async prepare(district) {
    // Prime buffers on all sides, including glass that is invisible to the
    // shadow camera. Restore culling before yielding control to the browser.
    const hidden = [];
    district.group.traverseVisible((mesh) => {
      if (!mesh.isMesh || !mesh.frustumCulled) return;
      hidden.push(mesh);
      mesh.frustumCulled = false;
    });
    try {
      this.renderer.setRenderTarget(this.air.target);
      return this.renderer.compileAsync(this.scene, this.cam);
    } finally {
      this.renderer.setRenderTarget(null);
      for (const mesh of hidden) mesh.frustumCulled = true;
    }
  }

  draw(state, district) {
    const [x, y, z, yaw, pitch] = state;
    const a = (yaw * Math.PI) / 180,
      b = (pitch * Math.PI) / 180;
    const dir = new T.Vector3(Math.cos(a) * Math.cos(b), Math.sin(a) * Math.cos(b), Math.sin(b));
    const cam = this.cam;
    cam.position.set(x, y, z);
    cam.lookAt(cam.position.clone().add(dir));
    cam.zoom = this.mirror.zoom = this.zoom ? 2 : 1;
    cam.updateProjectionMatrix();
    this.sky.position.copy(cam.position);
    if (!this.city) {
      this.city = new Skyline(this);
      this.city.resize(this);
    }
    this.city.draw(this, district);
    if (this.frame % (this.quality === 0 ? 6 : 3) === 0) {
      shadowFrame(this.sun, this.sunVector.value, x, y);
    }
    this.lanterns.assign(district.irradiance);
    if (this.frame % 3 === 0) lightRig(this, district, x, y, z);
    const enabled = this.reflections && this.quality > 0;
    const refresh = this.frame === 0;
    const { glass, pool, alternate, fill } = enabled
      ? district.reflectors.select(
          cam.position,
          dir,
          refresh ? null : this.wallPatch,
          this.time === 2,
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
    const both = slots.every((s) => s.request);
    for (let i = 0; i < 2; i++) {
      const slot = slots[i],
        wall = this.wallImages[i],
        patch = slot.request;
      const due = both ? (this.frame & 1) === i : this.frame % 2 === 0;
      if (patch && (refresh || slot.fresh || moved || due)) {
        this.reflect(dir, patch, wall);
        wall.plane.value.set(patch.nx, patch.ny, patch.nz, patch.d);
      }
      wall.strength.value = slot.strength;
    }
    this.wallPatch = glass;
    if (pool && (refresh || moved || !samePlane(this.wetPatch, pool) || this.frame % 2 === 1)) {
      this.reflect(dir, pool);
      this.wetPatch = pool;
    } else if (!pool) this.wetPatch = null;
    this.previousDir = dir;
    this.poolMirror.value = pool ? 1 : 0;
    this.air.draw(this.renderer, this.scene, cam);
    this.frame++;
  }
}
