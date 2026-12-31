// Repeated eviction/re-entry with an actual decoded tree. No DOM, game
// writes, renderer or network required. Check wrapper replacement separate
// from immutable vertex storage and the retained one-hop history.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import * as T from 'three/webgpu';
import { unpack } from '../src/engine/streaming/packet.js';
globalThis.window = {
  Toronto: JSON.parse(readFileSync('data/catalogue.js', 'utf8').split(' = ')[1].trim().slice(0, -1)),
};
const { District } = await import('../src/engine/streaming/district.js');
const mat = new T.MeshBasicMaterial();
const d = new District('Campus', { crown: mat, sprays: mat });
d.tiles = [];
for (const key of d.meta.packs) {
  const encoded = readFileSync('data/Campus/' + key + '.js', 'ascii').split('"')[1];
  const models = await unpack({ encoded, layout: d.layout });
  const part = models.find((p) => p.tag === -1);
  if (part) {
    d.decode([part], d.group);
    break;
  }
}
const part = d.prototypes.get(0)[0];
const position = part.geo.attributes.position.array;
const initialIndex = part.geo.index.array;
const indices = initialIndex.slice(),
  coords = position.slice();
d.sites = new Float32Array([0, 0, 0, 0, 1, 1, 32, 0, 0]);
d.indexSites();
async function move(x, loading = true) {
  d.updateInstances(x, 0, 156);
  await d.refresh(x, 0, 156, loading ? () => {} : undefined);
}
let resets = 0;
for (let cycle = 0; cycle < 12; cycle++) {
  await move(1);
  const original = part.mesh;
  const geo = part.geo;
  const attr = geo.attributes.position;
  assert.equal(geo.instanceCount, 1);
  assert(original.visible);
  assert.equal(geo.attributes.position.array, position);
  assert.equal(geo.index.array, initialIndex);
  geo.addEventListener('dispose', () => resets++);
  // Moving normally or taking a single jump must not evict anything.
  await move(230, false);
  await move(340, false);
  assert.equal(part.mesh, original);
  await move(1);
  await move(220);
  assert.equal(part.mesh, original);
  assert(!original.visible);
  if (cycle % 2) d.suspend();
  else await move(320);
  assert.equal(original.parent, null);
  assert.equal(part.mesh, null);
  assert.notEqual(part.geo, geo);
  assert.notEqual(part.geo.attributes.position, attr);
  assert.equal(resets, cycle + 1);
  await move(1);
  assert.equal(d.group.children.length, 1);
  assert.equal(part.mesh.parent, d.group);
}
assert.deepEqual(initialIndex, indices);
assert.deepEqual(position, coords);
// A large cell that does not fit may not crowd out nearby small cells.
// Check priority independently of insertion order.
const mib = 1024 * 1024;
for (const [key, distance, size] of [
  ['far', 7, 8],
  ['fit', 4, 3],
  ['oversized', 3, 24],
  ['near', 1, 5],
  ['middle', 2, 8],
]) {
  const tile = new T.Group();
  tile.userData.bytes = size * mib;
  d.tiles.push({ key, distance });
  d.cells.set(key, tile);
  d.group.add(tile);
}
d.suspend();
assert.deepEqual([...d.cells.keys()].sort(), ['fit', 'middle', 'near']);
const parkedMiB = [...d.cells.values()].reduce((sum, tile) => sum + tile.userData.bytes / mib, 0);
assert.equal(parkedMiB, 16);
console.log(JSON.stringify({ resets, vertices: position.length / 3, indices: initialIndex.length, parkedMiB }));
d.dispose();
mat.dispose();
