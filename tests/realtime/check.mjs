// Small deterministic guards for display pacing, occlusion and horizon partitions.
import assert from 'node:assert/strict';
import * as T from 'three/webgpu';
import { Pacing } from '../../src/ui/pacing.js';
import { screens } from '../../src/engine/streaming/screens.js';
import { behind, Visibility } from '../../src/engine/streaming/visibility.js';
import { buildings, retireHorizon } from '../../src/engine/renderer/horizon-cells.js';
import { unpack } from '../../src/engine/streaming/packet.js';
import { stats } from './stats.mjs';

for (const [hz, limit, want] of [
  [60, 60, 60],
  [120, 60, 60],
  [60, 48, 60],
  [96, 48, 48],
  [144, 48, 48],
  [60, 30, 30],
  [120, 30, 30],
  [120, 0, 120],
  [144, 60, 144],
]) {
  const pacing = new Pacing();
  pacing.set(limit);
  const list = [];
  for (let k = 1; k <= hz * 8; k++) {
    if (pacing.due(Math.round((k * 10000) / hz) / 10) && k > hz * 4) list.push(k);
  }
  assert.equal(list.length, 4 * want);
  for (let i = 1; i < list.length; i++) assert.equal(list[i] - list[i - 1], hz / want);
  assert(pacing.due(9000));
}
const xyz = new Float32Array([0, -4, -1, 0, 4, -1, 0, 4, 7, 0, -4, 7]),
  ids = [0, 1, 2, 0, 2, 3];
const [wall] = screens(xyz, ids);
assert(behind([-8, -2, 1, -7, 2, 4], wall, [3, 0, 2]));
assert(!behind([-8, -2, 1, 1, 2, 4], wall, [3, 0, 2]));
assert(!behind([-8, -2, 1, -7, 20, 4], wall, [3, 0, 2]));
assert(!behind([7, -2, 1, 8, 2, 4], wall, [-3, 0, 2]));
assert.equal(screens(xyz, [0, 1, 2, 0, 3, 2]), null);
assert.equal(screens(xyz, [0, 1, 2, 1, 2, 3]), null);
const g = new T.Group(),
  a = new T.Mesh(),
  b = new T.Mesh();
a.userData = { screens: [wall], bounds: [0, -4, -1, 0, 4, 7] };
b.userData = { bounds: [-8, -2, 1, -7, 2, 4] };
for (const m of [a, b]) {
  m.layers.enable(2);
  m.layers.enable(5);
  g.add(m);
}
const visibility = new Visibility(),
  cam = new T.PerspectiveCamera(74, 1.5, 0.1, 100);
cam.up.set(0, 0, 1);
cam.position.set(3, 0, 2);
cam.lookAt(-1, 0, 2);
const district = { cells: new Map([[0, g]]) };
visibility.select(district, cam);
assert.equal(b.layers.mask, 36); // casts and reflects
visibility.select(district, cam, true);
assert.equal(b.layers.mask, 36);
g.remove(a);
visibility.select(district, cam);
assert.equal(b.layers.mask, 37);
const original = new T.BufferGeometry();
original.setAttribute(
  'position',
  new T.Float32BufferAttribute([10, 1, 0, 20, 2, 1, 11, 1, 0, 400, 2, 0, 401, 2, 0, 399, 3, 1], 3),
);
const group = new T.Group();
buildings(group, original, a.material);
assert.equal(group.children.length, 2);
const seen = group.children.flatMap((m) => {
  const { index, drawRange: r } = m.geometry;
  return Array.from(index.array.slice(r.start, r.start + r.count));
});
assert.deepEqual(seen, [0, 1, 2, 3, 4, 5]);
retireHorizon({ group, outline: { geometry: original } });
const packet = new Uint32Array(5 + 4 * 6 + 6);
packet.set([1, 0, 0, 4, 6]);
new Float32Array(packet.buffer, 20, 12).set(xyz);
packet.set(ids, packet.length - 6);
const [part] = await unpack({ raw: packet.buffer, layout: { firstWalker: 20 } });
assert(part.indices instanceof Uint16Array);
assert.deepEqual([...part.indices], ids);
assert.deepEqual(part.bounds, [0, -4, -1, 0, 4, 7]);
const summary = stats({
  rows: [{ dt: 0 }, ...Array.from({ length: 999 }, () => ({ dt: 16 })), { dt: 100, t: 16084 }],
  config: {},
  before: {},
  after: {},
});
assert.equal(summary.low01, 10);
assert.equal(summary.low1, 40.984);
assert.equal(summary.p999, 16);
console.log('Pacing, occlusion, horizon coverage, packet indices and low frames OK');

// Deliberately put two copies of a detailed model on opposing sides of
// the eye. Its main view may shrink, but shadows and mirrors must not.
const { selectInstances, retireSubset } = await import('../../src/engine/streaming/view-instances.js');
const inst = new T.InstancedBufferGeometry();
const buffer = new T.InstancedInterleavedBuffer(new Float32Array(20), 10);
buffer.array.set([-9, 0, 2, 1, 1, 0, 1, 0.5, 0.5, 0.5, 12, 0, 2, 1, 1, 0, 1, 1, 1, 1]);
inst.setIndex(new T.BufferAttribute(new Uint16Array(42000), 1));
inst.setAttribute('position', new T.BufferAttribute(xyz, 3));
inst.setAttribute('siteOffset', new T.InterleavedBufferAttribute(buffer, 4, 0));
inst.instanceCount = 2;
inst.boundingSphere = new T.Sphere(new T.Vector3(0, 0, 2), 14);
const partView = { mesh: new T.Mesh(inst, a.material), geo: inst, buffer, sphere: new T.Sphere(new T.Vector3(), 1) };
partView.mesh.layers.enable(3);
partView.mesh.layers.enable(5);
g.add(partView.mesh);
const f = new T.Frustum().setFromProjectionMatrix(
  new T.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse),
);
selectInstances(partView, f);
assert.equal(partView.mesh.layers.mask, 40);
assert.equal(inst.instanceCount, 2);
assert.equal(partView.subset.mesh.geometry.instanceCount, 1);
assert.equal(partView.subset.buffer.array[0], -9);
assert.equal(partView.subset.mesh.geometry.index, inst.index);
const version = partView.subset.buffer.version;
selectInstances(partView, f);
assert.equal(partView.subset.buffer.version, version);
buffer.array[10] = -12;
selectInstances(partView, f);
assert.equal(partView.mesh.layers.mask, 41);
assert(!partView.subset.mesh.visible);
retireSubset(partView);
console.log('Shared instances retain shadow and mirror coverage');

const {workerBudget,lightest}=await import('../../src/engine/streaming/parallelism.js');
assert.equal(workerBudget(18,8),8);
assert.equal(workerBudget(18,4),2);
assert.equal(workerBudget(1),1);
const lanes=[{bytes:1024},{bytes:256},{bytes:0}];
assert.equal(lightest(lanes,0),lanes[2]);
lanes[2].bytes=65536;
assert.equal(lightest(lanes,2),lanes[1]);
const {siteIndex}=await import('../../src/engine/streaming/sites.js');
const layout=siteIndex(new Float32Array([0,3,5,0,1,2,0,0,19, 999,-3,2,0,3,4,0,1,0, 1000,-3,1,0,2,4,1,1,0]),2,1);
assert.deepEqual([...layout.capacity],[1,2]);
assert.deepEqual([...layout.trees],[0]);
assert.deepEqual([...layout.blocks[0].offsets],[9,18]);
assert.equal(layout.blocks[0].offsets.buffer, layout.trees.buffer);
assert.equal(layout.placements[13],4);
assert.equal(layout.placements[16],3);
assert.equal(layout.placements[18],1);
console.log('Worker allocation, load balancing and transferable instance grid OK');
