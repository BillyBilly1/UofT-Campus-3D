import * as T from 'three/webgpu';
import {
  abs,
  attribute,
  cameraPosition,
  cubeTexture,
  dot,
  mix,
  normalWorld,
  normalize,
  positionWorld,
  reflectVector,
  smoothstep,
  texture,
  uniform,
  vec2,
  vec4,
} from 'three/tsl';
import { isFinish, patina } from '../materials/surfaces.js';
import { surface as campusGrade } from '../../simulation/campus/grade.js';
import { surface as streetGrade } from '../../simulation/chinatown/scene.js';

// A six-direction environment for metals and lacquer. Film water on roads
// instead uses the planar camera, with world-space breakup and roughness.
// Only the final lens uses these materials, never the reflection passes.
export class Reflections {
  constructor(v) {
    this.cube = new T.CubeRenderTarget(256, { type: T.HalfFloatType });
    this.probe = new T.CubeCamera(0.16, 160, this.cube);
    this.probe.layers.set(5);
    this.floor = uniform(0);
    this.wet = uniform(0);
    this.polish = uniform(0);
    const p = positionWorld,
      tag = attribute('finish', 'float');
    const n = normalWorld,
      eye = normalize(cameraPosition.sub(p));
    const grazing = abs(dot(n, eye)).clamp().oneMinus().pow(4);
    const road = isFinish(tag, 0.0213).add(isFinish(tag, 0.0214).mul(0.47));
    const asphalt = road
      .mul(smoothstep(0.82, 0.99, n.z))
      .mul(this.wet)
      .mul(smoothstep(0.16, 0.47, abs(p.z.sub(this.floor))).oneMinus());
    const patch = patina(p.xy.mul(0.95)).add(patina(p.xy.mul(3.75)).mul(0.36));
    const detail = patina(p.xy.mul(vec2(13, 25))).add(patina(p.xy.mul(31)).mul(0.58));
    const clip = v.poolMatrix.mul(vec4(p, 1));
    const uv = clip.xy.div(clip.w.max(0.001)).mul(vec2(0.5, -0.5)).add(0.5);
    const bounds = abs(uv.sub(0.5));
    const mask = smoothstep(0.41, 0.499, bounds.x.max(bounds.y))
      .oneMinus()
      .mul(smoothstep(0, 0.1, clip.w));
    const wobble = vec2(detail, detail.add(patch)).mul(vec2(0.002, 0.019));
    const mirrored = texture(v.waterReflection.texture, uv.add(wobble)).rgb.min(3);
    const fresnel = grazing.mul(0.27).add(0.043);
    const ponds = smoothstep(-0.36, 0.32, patch).mul(0.83).add(0.17);
    const film = mirrored.mul(mask).mul(fresnel).mul(ponds).mul(asphalt);

    const ray = reflectVector;
    const map = cubeTexture(this.cube.texture, ray);
    const metal = smoothstep(0.48, 0.9, tag).mul(smoothstep(1, 1.01, tag).oneMinus());
    const coat = metal.mul(0.18).add(isFinish(tag, 0.0219).mul(0.064)).mul(this.polish);
    const polished = map.rgb.min(2.5).mul(grazing.mul(0.65).add(0.35)).mul(coat);
    this.pairs = new Map();
    for (const mat of [v.materials.solid, v.materials.model]) {
      const copy = mat.clone();
      copy.emissiveNode = mat.emissiveNode.add(film).add(polished);
      this.pairs.set(mat, copy);
    }
  }
  plan(v, p, preview) {
    const target = p.metal ? (preview ? 256 : 1024) * p.metal : 1;
    if (this.cube.width !== target) {
      this.cube.setSize(target, target);
      // Three r183 also reads the per-face image size when it allocates
      // a cube attachment (in addition to RenderTarget.width/height).
      for (const face of this.cube.texture.image) face.width = face.height = target;
    }
    this.polish.value = +!!p.metal;
    const { x, y, z } = p;
    const wet = v.rain.value && p.water && z < 26;
    const grade = wet ? (v.d.campus ? campusGrade : streetGrade)(x, y) : 0;
    this.wet.value = 0;
    if (wet && Number.isFinite(grade) && z > grade + 0.18 && p.pitch < p.fov / 2 - 1) {
      // A modelled basin has priority over the generic road plane.
      v.planes.pool ??= { nx: 0, ny: 0, nz: 1, d: grade };
      this.floor.value = v.planes.pool.d;
      this.wet.value = 1;
    }
    this.meshes = [];
    if (p.metal || this.wet.value)
      v.d.group.traverse((obj) => {
        const substitute = this.pairs.get(obj.material);
        if (substitute) this.meshes.push([obj, obj.material, substitute]);
      });
  }
  capture(v) {
    if (!this.polish.value) {
      if (this.wet.value) v.renderer.initRenderTarget(this.cube);
      return;
    }
    v.city.local.value = 0;
    v.sky.material = v.materials.sky;
    this.probe.position.copy(v.anchor);
    try {
      this.probe.update(v.renderer, v.scene);
    } finally {
      v.city.local.value = 1;
      v.sky.material = v.city.screen;
    }
  }
  draw(v, first) {
    for (const [mesh, , copy] of this.meshes) mesh.material = copy;
    try {
      v.film.sample(first);
    } finally {
      for (const [mesh, original] of this.meshes) mesh.material = original;
    }
  }
}
