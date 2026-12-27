import { blocksFor } from './horizon-data.js';
import * as T from 'three/webgpu';
import { releaseGeometry } from '../geometry/lifetime.js';

// Keep the original unindexed positions for flight collision queries and
// the distant shadow camera. All display cells share the same attributes.
export function buildings(group, source, material, blocks = blocksFor(source.attributes.position.array)) {
  const indices = new T.BufferAttribute(blocks.indices, 1);
  for (const b of blocks.bins) {
    const g = new T.BufferGeometry();
    for (const [name, a] of Object.entries(source.attributes)) g.setAttribute(name, a);
    g.setIndex(indices);
    g.setDrawRange(b.start, b.count);
    g.boundingSphere = new T.Box3(new T.Vector3().copy(b.box.min), new T.Vector3().copy(b.box.max)).getBoundingSphere(
      new T.Sphere(),
    );
    group.add(new T.Mesh(g, material));
  }
}

// The woodland shader shrinks clusters to zero beyond 537 metres. Cull
// whole blocks before submission, with a conservative bound for rotation.
export function forest(group, source, material) {
  if (!source) return [];
  const a = source.attributes,
    p = a.grove.array,
    s = a.extent.array;
  const bins = new Map(),
    blocks = [];
  for (let i = 0; i < p.length; i += 4) {
    const key = Math.floor(p[i] / 192) + 65536 * Math.floor(p[i + 1] / 192);
    let b = bins.get(key);
    if (!b) bins.set(key, (b = { indices: [], box: new T.Box3() }));
    b.indices.push(i);
    const r = 1.06 * Math.max(s[i], s[i + 1], s[i + 2]);
    b.box.expandByPoint(new T.Vector3(p[i] - r, p[i + 1] - r, p[i + 2] - r));
    b.box.expandByPoint(new T.Vector3(p[i] + r, p[i + 1] + r, p[i + 2] + r));
  }
  for (const { indices, box } of bins.values()) {
    const g = new T.InstancedBufferGeometry();
    g.setAttribute('position', a.position);
    for (const name of ['grove', 'extent', 'pigment']) {
      const attr = a[name],
        src = attr.array,
        buf = new src.constructor(indices.length * 4);
      let j = 0;
      for (const i of indices) for (let k = 0; k < 4; k++) buf[j++] = src[i + k];
      g.setAttribute(name, new T.InstancedBufferAttribute(buf, 4, attr.normalized));
    }
    g.instanceCount = indices.length;
    g.boundingSphere = box.getBoundingSphere(new T.Sphere());
    const mesh = new T.Mesh(g, material);
    group.add(mesh);
    blocks.push(mesh);
  }
  return blocks;
}

export function retireHorizon({ group, outline }) {
  group.removeFromParent();
  // Shared attributes always retire together, never one block at a time.
  for (const m of group.children) releaseGeometry(m.geometry);
  if (outline) releaseGeometry(outline.geometry);
  group.clear();
}
