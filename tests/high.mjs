import assert from 'node:assert/strict';
import * as T from 'three/webgpu';
import { SurveyView } from '../src/engine/renderer/survey-view.js';
import { Visibility } from '../src/engine/streaming/visibility.js';
import { packViews } from '../src/engine/streaming/packet.js';

// Compare the cached survey ray against projecting a point in the
// original camera. Check both clip-depth conventions, zoom and roll.
for (const system of [T.WebGPUCoordinateSystem, T.WebGLCoordinateSystem]) {
  const cam = new T.PerspectiveCamera(68, 16 / 9, 0.068, 248);
  cam.coordinateSystem = system;
  cam.position.set(200, 240, 3);
  cam.lookAt(270, 265, 17);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
  const fixed = cam.clone();
  const cache = new SurveyView(fixed);
  cache.reset(cam, 1080, 1.09);
  fixed.zoom /= 1.09;
  fixed.near = 2;
  fixed.far = 7250;
  fixed.updateProjectionMatrix();
  fixed.updateMatrixWorld();
  cam.rotateY(0.015);
  cam.rotateZ(-0.004);
  cam.updateMatrixWorld();
  assert(cache.reuse(cam, 226));
  for (const x of [-1, 0, 1]) for (const y of [-1, 0, 1]) {
    const ndc = new T.Vector3(x, y, 0.5);
    const uv = ndc.clone().applyMatrix4(cache.matrix);
    const expected = ndc.unproject(cam).project(fixed);
    assert(Math.hypot(uv.x - expected.x, uv.y - expected.y) < 1e-10);
  }
  cam.position.z += 0.25;
  assert(!cache.reuse(cam, 226));
  cam.position.copy(fixed.position);
  cam.zoom *= 2;
  assert(!cache.reuse(cam, 226));
  cam.zoom = 1;
  cam.rotateY(0.2);
  assert(!cache.reuse(cam, 226));
}

// A roof straddles the fog boundary. Hiding the entire tile must
// preserve its shadow layer and the other camera's independent mask.
const cam = new T.PerspectiveCamera(72, 1, 0.05, 248);
const group = new T.Group();
const mesh = new T.Mesh();
mesh.layers.mask = 37;
mesh.userData.bounds = group.userData.bounds = [225, -1, -1, 231, 1, 1];
group.add(mesh);
const vis = new Visibility();
const district = { cells: new Map([['tile', group]]) };
function select(x, mirror = false) {
  cam.lookAt(x, 0, 0);
  vis.select(district, cam, mirror, 226);
  return mesh.layers.mask;
}
assert.equal(select(1), 37);
mesh.userData.bounds[0] = 227;
assert.equal(select(1), 36);
mesh.userData.bounds[0] = 225;
assert.equal(select(-1), 36);
assert.equal(select(-1, true), 4);
assert.equal(select(1), 5);
assert.equal(select(1, true), 37);

// Odd numbers of triangles leave a half-word at the end of an index
// stream. All following attributes still need aligned addresses.
const original = new ArrayBuffer(262144);
const views = [0, 131072].map((offset) => ({
  positions: new Float32Array(original, offset, 9000).fill(0.325),
  normals: new Int8Array(original, offset + 36000, 12000).fill(-127),
  colors: new Uint8Array(original, offset + 48000, 12000).fill(241),
  finish: new Float32Array(original, offset + 60000, 3000).fill(5.2),
  indices: new Uint16Array(original, offset + 72000, 9003).fill(2999),
}));
const copy = structuredClone(views);
packViews(views);
assert.deepEqual(views, copy);
assert(views[0].positions.buffer.byteLength < original.byteLength);
for (const part of views) for (const a of Object.values(part)) assert.equal(a.buffer, views[0].positions.buffer);
console.log('Survey reprojection, visibility layers and worker packing passed.');
