import { SurveyView } from './survey-view.js';
import { makeSkyData, supportsTint } from './horizon-data.js';
import { handoffDistance, silhouette, silhouetteMaterial, woodlands, woodMaterial } from './distance.js';
import { buildings, forest } from './horizon-cells.js';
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
  fwidth,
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
  vec4,
} from 'three/tsl';
import survey from '../../../assets/skyline.json';
import { patina } from '../materials/surfaces.js';

export function makeSkyGeometry(zone, data = makeSkyData(zone, survey)) {
  const { positions, paint, courses, ids } = data;
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(positions, 3));
  geo.setAttribute('hue', new T.BufferAttribute(paint, 4));
  geo.setAttribute('bays', new T.BufferAttribute(courses, 4));
  geo.setIndex(new T.BufferAttribute(ids, 1));
  geo.computeBoundingSphere();
  return geo;
}

function skylineMaterial(view, range, regional=false, local=false) {
  const material = new T.MeshBasicNodeMaterial({ fog: false, side: T.DoubleSide });
  const colour = attribute('hue', 'vec4');
  const p = positionWorld;
  const ray = p.sub(cameraPosition);
  const d = ray.xy.length();
  const landmark = step(1.6, colour.w);
  const margin = d.div(range);
  // Unclaimed parcels use ONE geometry, with the same colour at both
  // depths. In the local pass their roofs must depth-test against the
  // ground and other nearby surfaces. The distant pass keeps a guard
  // band for the filtered survey texture and camera reprojection.
  if (regional) {
    const distance = handoffDistance(range);
    material.maskNode = local ? distance.lessThanEqual(range.mul(.965)) : distance.greaterThan(range.mul(.935));
  } else material.maskNode = margin.greaterThan(0.73);
  const known = regional ? float(1) : smoothstep(0.73, 0.872, margin);
  const facade = attribute('bays', 'vec4');
  const high = step(0.6, colour.w).mul(landmark.oneMinus());
  const y = fract(facade.y);
  const x = abs(fract(facade.x).sub(0.5));
  const field = step(0.5, facade.w).mul(step(facade.y, facade.z));
  const edge = smoothstep(0, 0.124, facade.y).mul(landmark.oneMinus());
  const height = smoothstep(0.127, 0.24, y).mul(smoothstep(0.694, 0.798, y).oneMinus());
  const width = mix(0.294, 0.418, high);
  const lite = smoothstep(width.sub(0.065), width.add(0.054), x).oneMinus();
  // Suppress window shimmer as individual storeys become sub-pixel.
  const fade = smoothstep(586, 1340, d)
    .oneMinus()
    .mul(smoothstep(0.31, 1.05, fwidth(facade.xy).length()).oneMinus());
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
    .div(d.mul(mix(0.00162, 0.00084, view.noon)).add(1))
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
    this.regional = skylineMaterial(view, this.range, true);
    this.street = skylineMaterial(view, this.range, true, true);
    this.branches = woodMaterial(view, this.range);
    this.nearby = silhouetteMaterial(view, this.range);
    this.compact = silhouetteMaterial(view, this.range, true);
    // Reproject the wider survey along the same rays as the street.
    this.survey = new SurveyView(this.camera);
    this.warp = uniform(this.survey.matrix);
    const clip = screenUV.mul(vec2(2, -2)).add(vec2(-1, 1));
    const projected = this.warp.mul(vec4(clip, 0.5, 1));
    const uv = projected.xy.div(projected.w.max(0.00001)).mul(vec2(0.5, -0.5)).add(0.5);
    const background = texture(this.target.texture, uv).rgb;
    const dist = handoffDistance(this.range);
    const fraction = dist.div(this.range);
    // A block seen from 75 metres away should have the same air column
    // on every quality setting. Only the geometry hand-off depends on LOD.
    const far = smoothstep(0.793, 0.998, fraction);
    const extinction = dist.mul(0.00032);
    const haze = mix(smoothstep(0.058, 0.96, fraction).mul(0.156), extinction.div(extinction.add(1)), view.noon);
    const fogTint = mix(view.horizon, background, smoothstep(0.73, 0.897, fraction).mul(this.local));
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
  stage(district) {
    if (!district.background) {
      const group = new T.Group();
      group.matrixAutoUpdate = false;
      const mesh = new T.Mesh(makeSkyGeometry(district.zone, district.outline?.city), district.zone === 'Campus' ? this.regional : this.landscape);
      group.add(mesh);
      const nearby = supportsTint(district.outline?.blocks) ? this.compact : this.nearby;
      // Store the source solely for CPU flight and lifecycle ownership.
      const outline = district.outline ? new T.Mesh(silhouette(district.outline), this.nearby) : null;
      if (outline) buildings(group, outline.geometry, nearby, district.outline?.blocks);
      const blocks = group.children.slice(1).map(m=>m.geometry);
      const trees = forest(group, woodlands(district), this.branches);
      district.background = { group, mesh, outline, blocks, trees };
    }
  }
  draw(view, district, cam = view.cam, output = view.canvas) {
    const { renderer } = view;
    const c = this.camera;
    if (this.zone !== district.zone || this.blocks !== district.background?.group) {
      this.blocks?.removeFromParent();
      this.stage(district);
      const { group, mesh, outline, trees } = district.background;
      this.scene.add(group);
      this.blocks = group;
      this.mesh = mesh;
      this.outline = outline;
      this.trees = trees;
      this.zone = district.zone;
      this.dirty = true;
    }
    view.sky.material = this.screen;
    this.local.value = 1;
    // The radio feed and pilot alternate on one skyline target. Cache only
    // within the same camera and measure reprojection in its output pixels.
    if (!this.dirty && this.source === cam && this.time === view.time && this.survey.reuse(cam, this.range.value)) return false;
    const guard = cam === view.cam && view.gpu && view.quality === 2 && !cam.view?.enabled ? 1.09 : 1;
    this.survey.reset(cam, output.height, guard);
    for (const tree of this.trees) {
      const { center, radius } = tree.geometry.boundingSphere;
      tree.visible = (center.x - cam.position.x) ** 2 + (center.y - cam.position.y) ** 2 < (538 + radius) ** 2;
    }
    c.position.copy(cam.position);
    c.quaternion.copy(cam.quaternion);
    c.zoom = cam.zoom / guard;
    c.fov = cam.fov;
    c.aspect = cam.aspect;
    c.updateProjectionMatrix();
    this.sky.position.copy(c.position);
    // A background texture alone cannot occlude a nearer pass's ground.
    // Move the same indexed object back into the active district for the
    // street camera (also for the radio and the offline photo renderer).
    // A cached survey skips this section and leaves the object local.
    if (district.campus) {
      this.blocks.add(this.mesh);
      this.mesh.material = this.regional;
    }
    renderer.setRenderTarget(this.target);
    try {
      renderer.render(this.scene, c);
    } finally {
      if (district.campus) {
        this.mesh.material = this.street;
        district.group.add(this.mesh);
      }
      renderer.setRenderTarget(null);
    }
    this.source = cam;
    this.dirty = false;
    this.time = view.time;
    return true;
  }
}
