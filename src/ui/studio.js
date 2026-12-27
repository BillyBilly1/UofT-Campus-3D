import * as T from 'three/webgpu';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { View } from '../engine/renderer/render.js';
import { geometry } from '../engine/geometry/renderable.js';
import { unpack } from '../engine/streaming/packet.js';
import { choose, initLanguage } from './language.js';
import { modelNames } from './model-names.js';
import { t } from './messages.js';

const language = document.createElement('button');
language.dataset.language = '';
language.style.cssText = 'display:inline-flex;align-items:center;gap:6px;vertical-align:middle';
language.append(document.createElement('span'));
document.querySelector('aside').append(language);
const names = modelNames(window.preview.name);
let dimensions, failed = false;
function render() {
  const canvas = document.querySelector('canvas');
  document.title = t('app') + choose(' · 独立模型', ' · Model preview');
  canvas.setAttribute('aria-label', choose(...names));
  document.querySelector('#name').textContent = failed ? t('failed') : dimensions ? choose(...names) : t('loading');
  document.querySelectorAll('[data-light]').forEach(b => b.textContent = t(['day', 'sunset', 'night'][+b.dataset.light]));
  document.querySelector('#wire').textContent = choose('线框', 'Wireframe');
  document.querySelector('#reset').textContent = choose('复位', 'Reset');
  document.querySelector('#save').textContent = choose('截图', 'Screenshot');
  document.querySelector('footer').textContent = choose('拖动旋转　右键平移　滚轮缩放', 'Drag to orbit · Right-drag to pan · Scroll to zoom');
  const info = document.querySelector('small');
  if (failed) info.textContent = choose('无法载入模型', 'Model unavailable');
  else if (dimensions) {
    info.textContent = window.preview.triangles.toLocaleString(document.documentElement.lang) +
      choose(' 个三角面 · ', ' triangles · ') + dimensions + choose(' 米 · ', ' m · ') +
      choose(canvas.dataset.backend === 'WebGPU' ? '标准渲染' : '兼容渲染', canvas.dataset.backend);
  }
}
initLanguage(render);

async function start() {
  const { encoded, bounds, layout } = window.preview;
  const view = new View(document.querySelector('canvas'));
  await view.init({direct:true});
  const { scene, cam, sun, renderer } = view;
  const parts = await unpack({ encoded, layout });
  const pane = new T.MeshStandardMaterial({
    transparent: true,
    opacity: 0.36,
    color: 0xb1d9ee,
    side: T.DoubleSide,
    roughness: 0.14,
    depthWrite: false,
  });
  for (let part of parts) {
    const geo = geometry(part);
    const mesh = new T.Mesh(geo, part.pane ? pane : view.materials.solid);
    mesh.castShadow = !part.pane;
    mesh.receiveShadow = true;
    scene.add(mesh);
  }
  const boundsBox = new T.Box3(new T.Vector3(...bounds), new T.Vector3(...bounds.slice(3)));
  const sphere = boundsBox.getBoundingSphere(new T.Sphere()),
    center = sphere.center,
    r = Math.max(0.4, sphere.radius);
  const controls = new OrbitControls(cam, view.canvas);
  controls.target.copy(center);
  const direction = new T.Vector3(0.51, -1, 0.42).normalize();
  const right = cam.up.clone().cross(direction).normalize(),
    up = direction.clone().cross(right);
  const tangent = Math.tan((cam.fov * Math.PI) / 360);
  let distance = 0;
  for (let x of [bounds[0], bounds[3]])
    for (let y of [bounds[1], bounds[4]])
      for (let z of [bounds[2], bounds[5]]) {
        const delta = new T.Vector3(x, y, z).sub(center);
        distance = Math.max(
          distance,
          delta.dot(direction) +
            (1.25 * Math.max(Math.abs(delta.dot(right)) / cam.aspect, Math.abs(delta.dot(up)))) / tangent,
        );
      }
  const initial = direction.multiplyScalar(Math.max(distance, 1.26 * r)).add(center);
  cam.position.copy(initial);
  controls.update();
  controls.saveState();
  const draw = () => {
    view.sky.position.copy(cam.position);
    renderer.render(scene, cam);
  };
  const light = (i) => {
    view.light(i);
    sun.target.position.copy(center);
    sun.position.copy(center).addScaledVector(view.sunVector.value, 3 * r);
    Object.assign(sun.shadow.camera, { near: 0.01, far: 6 * r, left: -r, right: r, bottom: -r, top: r });
    sun.shadow.camera.updateProjectionMatrix();
    sun.shadow.needsUpdate = true;
    draw();
  };
  const resize = () => {
    view.resize();
    cam.far = 24 * r;
    cam.near = Math.max(0.008, r * 0.0001);
    cam.updateProjectionMatrix();
    view.sky.scale.setScalar((18 * r) / 172);
    scene.fog.near = r * 10;
    scene.fog.far = r * 18;
    // Prepare the shadow map before the first draw. Otherwise the glass
    // pass may keep a reference to a temporary, already disposed texture.
    light(view.time);
  };
  controls.maxDistance = r * 9;
  controls.addEventListener('change', draw);
  window.addEventListener('resize', resize);
  dimensions = boundsBox.getSize(new T.Vector3()).toArray().map((q) => q.toFixed(2)).join(' × ');
  render();
  document.querySelectorAll('[data-light]').forEach((b) => (b.onclick = () => light(+b.dataset.light)));
  document.querySelector('#reset').onclick = () => controls.reset();
  document.querySelector('#wire').onclick = () => {
    const m = view.materials.solid;
    m.wireframe = !m.wireframe;
    m.needsUpdate = true;
    draw();
  };
  document.querySelector('#save').onclick = () => {
    draw();
    const a = document.createElement('a');
    a.download = choose('模型.png', 'model.png');
    a.href = view.canvas.toDataURL();
    a.click();
  };
  resize();
  view.canvas.dataset.ready = 'true';
}
start().catch((e) => {
  failed = true;
  render();
  console.error(e);
});
