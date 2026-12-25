import { silhouette, silhouetteMaterial, woodlands, woodMaterial } from './distance.js';
import { releaseGeometry } from '../geometry/lifetime.js';
// The distant city has its own depth range. It is drawn before the local
// street and used for the very end of the fog transition. This retains
// nearby depth precision (rails are millimetres above the track bed).
import * as T from 'three/webgpu';
import {
  abs,
  attribute,
  cameraPosition,
  dot,
  float,
  fog,
  fract,
  mix,
  normalize,
  positionWorld,
  screenUV,
  smoothstep,
  step,
  texture,
  uniform,
  vec2,
  vec3,
} from 'three/tsl';
import survey from '../../../assets/skyline.json';
import { patina } from '../materials/surfaces.js';

// Source geometry, including ground reference, is stored as decimetres.
// Keep the city mesh separate from the high-detail near-field model.
export function makeSkyGeometry(zone) {
  const { rows, tower, ground } = survey[zone];
  const positions = [],
    paint = [],
    courses = [],
    ids = [];
  function quad(a, b, c, d, colour, kind = 0, length = 0, height = 0, unit = 1, storey = 1) {
    const v = positions.length / 3;
    positions.push(...a, ...b, ...c, ...d);
    // Count bays along the wall itself to avoid stretching diagonals.
    const bays = length < 1.72 ? 0 : Math.max(1, Math.round(length / unit));
    const floors = Math.max(1, Math.round(height / storey));
    const depth = ((d[2] - a[2]) * floors) / Math.max(1, height);
    courses.push(0, depth, floors, bays, bays, depth, floors, bays, bays, 0, floors, bays, 0, 0, floors, bays);
    for (let k = 0; k < 4; k++) paint.push(...colour, kind);
    ids.push(v, v + 1, v + 2, v, v + 2, v + 3);
  }
  const paints = [
    [0.132, 0.164, 0.208],
    [0.228, 0.263, 0.283],
    [0.196, 0.184, 0.174],
    [0.19, 0.232, 0.24],
    [0.145, 0.187, 0.223],
    [0.26, 0.236, 0.194],
  ];
  for (const row of rows) {
    const [id, h, s] = row;
    const z = (h + s - ground) * 0.1;
    if (z < 5) continue;
    const base = Math.min(-18, z - h / 10 - 10);
    const colour = paints[id % paints.length];
    const tower = h > 420;
    const bay = tower ? 1.82 + (id % 5) * 0.125 : 2.45 + (id % 6) * 0.242;
    const storey = tower ? 3.15 + (id % 7) * 0.077 : 3.6 + (id % 6) * 0.229;
    for (let i = 3, j = row.length - 2; i < row.length; j = i, i += 2) {
      const x = row[j] / 10,
        y = row[j + 1] / 10,
        u = row[i] / 10,
        v = row[i + 1] / 10;
      const l = Math.hypot(u - x, v - y);
      if (l < 0.06) continue;
      const shade = 0.94 + (0.13 * (u - x)) / l - (0.22 * (v - y)) / l;
      quad(
        [x, y, base],
        [u, v, base],
        [u, v, z],
        [x, y, z],
        colour.map((c) => c * shade),
        tower ? 1 : 0,
        l,
        h / 10,
        bay,
        storey,
      );
    }
  }

  // CN Tower. The City's massing stops at its upper pod. Preserve its
  // survey centre and build the three leg fins, pod, shaft and mast here.
  const [tx, ty, tz] = tower.map((v) => v / 10);
  const pt = (a, r, z) => [tx + r * Math.cos(a), ty + r * Math.sin(a), tz - ground / 10 + z];
  const band = (z0, r0, z1, r1, tint, segments = 18, kind = 2) => {
    for (let j = 0; j < segments; j++) {
      const a = (2 * Math.PI * j) / segments,
        b = (2 * Math.PI * (j + 1)) / segments;
      quad(
        pt(a, r0, z0),
        pt(b, r0, z0),
        pt(b, r1, z1),
        pt(a, r1, z1),
        tint.map((c) => c * (0.69 + 0.24 * Math.cos(a - 2))),
        kind,
      );
    }
  };
  const concrete = [0.274, 0.263, 0.252],
    metal = [0.229, 0.225, 0.227],
    glass = [0.092, 0.148, 0.176];
  band(0, 11.4, 333, 6.8, concrete);
  for (let i = 0; i < 3; i++) {
    const a = ((i * 2) / 3 + 0.167) * Math.PI;
    for (const s of [-1, 1]) {
      quad(
        pt(a + s * 0.62, 10, 0),
        pt(a + s * 0.125, 32, 0),
        pt(a + s * 0.19, 8.6, 332),
        pt(a + s * 0.54, 6.6, 332),
        concrete,
        2,
      );
    }
    quad(pt(a - 0.125, 32, 0), pt(a + 0.125, 32, 0), pt(a + 0.19, 8.6, 332), pt(a - 0.19, 8.6, 332), metal, 3);
  }
  band(329, 8.6, 339, 20.6, concrete);
  band(339, 20.6, 342, 21.4, metal);
  band(342, 21.4, 350, 22.8, glass, 24, 4);
  band(350, 22.8, 352, 23.2, concrete);
  band(352, 23.2, 357, 22.4, metal);
  band(357, 22.4, 365, 14.6, concrete);
  band(365, 14.6, 368, 6.65, metal);
  band(365, 6.8, 441, 4.1, concrete, 18, 3);
  band(441, 4.2, 446, 8.6, concrete);
  band(446, 8.6, 451, 8.6, glass, 18, 4);
  band(451, 8.6, 456, 3.8, metal);
  for (let i = 0; i < 12; i++) {
    const z = 456 + i * 8.11;
    band(
      z,
      3.69 - 0.212 * i,
      Math.min(553.33, z + 8.11),
      3.69 - 0.212 * (i + 1),
      i % 2 ? [0.44, 0.1, 0.072] : concrete,
      10,
      i === 11 ? 4 : 2,
    );
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geo.setAttribute('hue', new T.Float32BufferAttribute(paint, 4));
  geo.setAttribute('bays', new T.Float32BufferAttribute(courses, 4));
  geo.setIndex(ids);
  geo.computeBoundingSphere();
  return geo;
}

function skylineMaterial(view, range) {
  const material = new T.MeshBasicNodeMaterial({ fog: false, side: T.DoubleSide });
  const colour = attribute('hue', 'vec4');
  const p = positionWorld;
  const ray = p.sub(cameraPosition);
  const d = ray.xy.length();
  const landmark = step(1.6, colour.w);
  const margin = d.div(range);
  material.maskNode = margin.greaterThan(0.73);
  const known = smoothstep(0.74, 0.976, margin);
  const facade = attribute('bays', 'vec4');
  const high = step(0.6, colour.w).mul(landmark.oneMinus());
  const y = fract(facade.y);
  const x = abs(fract(facade.x).sub(0.5));
  const field = step(0.5, facade.w).mul(step(facade.y, facade.z));
  const edge = smoothstep(0, 0.124, facade.y).mul(landmark.oneMinus());
  const height = smoothstep(0.127, 0.24, y).mul(smoothstep(0.694, 0.798, y).oneMinus());
  const width = mix(0.294, 0.418, high);
  const lite = smoothstep(width.sub(0.065), width.add(0.054), x).oneMinus();
  const fade = smoothstep(586, 1340, d).oneMinus();
  const pane = lite.mul(height).mul(field).mul(edge).mul(fade);
  const facing = mix(0.72, 1.09, view.sunVector.z);
  const blocks = patina(facade.xy.floor().add(colour.rg.mul(129).floor()));
  const courses = smoothstep(0.018, 0.15, y).mul(smoothstep(0.92, 1, y).oneMinus());
  const sill = courses.oneMinus().mul(field).mul(fade).mul(0.22);
  const stone = colour.rgb
    .mul(facing)
    .mul(sill.add(1))
    .mul(mix(1, 0.137, view.night));
  const tint = mix(vec3(0.041, 0.062, 0.088), vec3(0.082, 0.153, 0.203), high);
  const glazing = tint.mul(blocks.mul(0.54).add(1)).mul(mix(1, 0.068, view.night));
  const mass = mix(stone, glazing, pane);
  const offices = smoothstep(0.228, 0.43, blocks).mul(pane);
  const deck = step(3.6, colour.w);
  const strips = step(2.6, colour.w).mul(deck.oneMinus());
  const lamps = vec3(0.61, 0.43, 0.25)
    .mul(offices)
    .add(vec3(0.96, 0.42, 0.18).mul(deck))
    .add(vec3(0.17, 0.066, 0.19).mul(strips));
  const backlight = dot(normalize(ray), view.sunVector).max(0).pow(12).mul(0.13).mul(view.night.oneMinus());
  const haze = view.horizon.mul(mix(0.815, 0.414, view.night)).add(view.sunColor.mul(backlight));
  const clear = float(1)
    .div(d.mul(0.00162).add(1))
    .mul(mix(0.91, 1.53, landmark))
    .add(landmark.mul(0.156));
  material.colorNode = mix(haze, mass, known.mul(clear)).add(lamps.mul(known).mul(view.night).mul(0.254));
  return material;
}

export class Skyline {
  constructor(view) {
    this.target = new T.RenderTarget(1, 1, { type: T.HalfFloatType, samples: 4 });
    this.target.texture.name = 'Toronto horizon';
    this.camera = view.cam.clone();
    this.camera.near = 2;
    this.camera.far = 7250;
    this.range = uniform(156);
    this.local = uniform(1);
    this.scene = new T.Scene();
    this.sky = new T.Mesh(view.sky.geometry, view.materials.sky);
    this.sky.scale.setScalar(6400 / 172);
    this.sky.renderOrder = -10;
    this.scene.add(this.sky);
    this.landscape = skylineMaterial(view, this.range);
    this.branches = woodMaterial(view, this.range);
    this.nearby = silhouetteMaterial(view, this.range);
    const background = texture(this.target.texture, screenUV).rgb;
    const dist = positionWorld.xy.sub(cameraPosition.xy).length();
    const fraction = dist.div(this.range);
    const far = smoothstep(0.746, 1, fraction);
    const haze = smoothstep(0.058, 0.96, fraction).mul(0.156);
    const fogTint = mix(view.horizon, background, smoothstep(0.683, 0.93, fraction).mul(this.local));
    view.scene.fogNode = fog(fogTint, mix(haze, 1, far));
    const backdrop = new T.MeshBasicNodeMaterial({ side: T.BackSide, depthWrite: false, fog: false });
    backdrop.colorNode = mix(view.horizon, background, this.local);
    this.screen = backdrop;
  }
  resize(view) {
    const scale = [0.53, 0.77, 0.85][view.quality];
    this.target.setSize(
      Math.max(1, Math.round(view.canvas.width * scale)),
      Math.max(1, Math.round(view.canvas.height * scale)),
    );
    this.range.value = view.range;
    this.dirty = true;
  }
  draw(view, district) {
    const { cam, renderer } = view;
    const c = this.camera;
    if (this.zone !== district.zone) {
      if (this.mesh) {
        this.mesh.removeFromParent();
        releaseGeometry(this.mesh.geometry);
      }
      this.mesh = new T.Mesh(makeSkyGeometry(district.zone), this.landscape);
      this.scene.add(this.mesh);
      if (this.outline) {
        this.outline.removeFromParent();
        releaseGeometry(this.outline.geometry);
        this.outline = null;
      }
      if (district.outline) {
        this.outline = new T.Mesh(silhouette(district.outline), this.nearby);
        this.scene.add(this.outline);
      }
      if (this.grove) {
        this.grove.removeFromParent();
        releaseGeometry(this.grove.geometry);
        this.grove = null;
      }
      const wood = woodlands(district);
      if (wood) {
        this.grove = new T.Mesh(wood, this.branches);
        this.grove.frustumCulled = false;
        this.scene.add(this.grove);
      }
      this.zone = district.zone;
      this.dirty = true;
    }
    view.sky.material = this.screen;
    this.local.value = 1;
    if (
      !this.dirty &&
      this.time === view.time &&
      c.position.equals(cam.position) &&
      c.quaternion.equals(cam.quaternion) &&
      c.zoom === cam.zoom
    )
      return;
    c.position.copy(cam.position);
    c.quaternion.copy(cam.quaternion);
    c.zoom = cam.zoom;
    c.aspect = cam.aspect;
    c.updateProjectionMatrix();
    this.sky.position.copy(c.position);
    renderer.setRenderTarget(this.target);
    try {
      renderer.render(this.scene, c);
    } finally {
      renderer.setRenderTarget(null);
    }
    this.dirty = false;
    this.time = view.time;
  }
}
