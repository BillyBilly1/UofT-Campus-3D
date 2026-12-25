import * as T from 'three/webgpu';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { View } from '../engine/renderer/render.js';
import { geometry } from '../engine/geometry/renderable.js';
import { unpack } from '../engine/streaming/packet.js';
async function start() {
  const { name, encoded, bounds, layout, triangles } = window.preview;
  const view = new View(document.querySelector('canvas'));
  await view.init();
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
  document.querySelector('#name').textContent = name;
  document.querySelector('small').textContent =
    triangles.toLocaleString() +
    ' 三角面 · ' +
    boundsBox
      .getSize(new T.Vector3())
      .toArray()
      .map((q) => q.toFixed(2))
      .join(' × ') +
    ' m · ' +
    view.canvas.dataset.backend;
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
    a.download = 'model.png';
    a.href = view.canvas.toDataURL();
    a.click();
  };
  resize();
  view.canvas.dataset.ready = 'true';
}
start().catch((e) => {
  document.querySelector('small').textContent = e.stack;
  console.error(e);
});
