import { blocksFor, localIndices, pagePositions, pageScale, supportsTint } from './horizon-data.js';
import * as T from 'three/webgpu';
import { releaseGeometry } from '../geometry/lifetime.js';

// The depth-only caster and the display mesh must restore the same page.
// A positive uniform scale leaves the normal direction unchanged.
export function buildingMesh(geometry, material) {
  const mesh = new T.Mesh(geometry, material);
  const origin = geometry.userData.outlineOrigin;
  if (origin) {
    mesh.position.fromArray(origin);
    mesh.scale.setScalar(pageScale);
    mesh.updateMatrix();
    mesh.matrixAutoUpdate = false;
  }
  return mesh;
}

// The full-resolution source remains in world metres for CPU flight.
export function buildings(group, source, material, blocks = blocksFor(source.attributes.position.array)) {
  const tone = supportsTint(blocks) ? source.attributes.tone?.array : null;
  const shared = !blocks.pages && new T.BufferAttribute(blocks.indices, 1);
  for (const b of blocks.pages ?? blocks.bins) {
    const g = new T.BufferGeometry();
    const bounds = new T.Box3(new T.Vector3().copy(b.box.min), new T.Vector3().copy(b.box.max));
    if (blocks.pages) {
      const packed = pagePositions(source.attributes.position.array, b, tone);
      if (packed) {
        g.setAttribute('position', new T.BufferAttribute(packed.array, 4, true));
        g.userData.outlineOrigin = packed.origin;
        // Three culls after applying matrixWorld. Store both bounds in
        // local coordinates, allowing 1 mm for float matrix arithmetic.
        bounds.expandByScalar(.001).translate(new T.Vector3().fromArray(packed.origin).negate());
        bounds.min.divideScalar(pageScale);
        bounds.max.divideScalar(pageScale);
      }
      for (const [name, a] of Object.entries(source.attributes)) {
        if ((packed && name === 'position') || (tone && name === 'tone')) continue;
        const n = a.itemSize;
        const view = a.array.subarray(n * b.base, n * b.limit);
        g.setAttribute(name, new T.BufferAttribute(view, n, a.normalized));
      }
      g.setIndex(new T.BufferAttribute(localIndices(blocks,b), 1));
    } else {
      for (const [name, a] of Object.entries(source.attributes)) g.setAttribute(name, a);
      g.setIndex(shared);
      g.setDrawRange(b.start, b.count);
    }
    g.boundingBox = bounds;
    g.boundingSphere = bounds.getBoundingSphere(new T.Sphere());
    group.add(buildingMesh(g, material));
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

export function retireHorizon(background) {
  const { group, outline, mesh, caster } = background;
  // The shadow group sits directly in the scene. Detach it before
  // disposing the shared display pages, without releasing them twice.
  if (caster) {
    caster.removeFromParent();
    caster.clear();
    background.caster = null;
  }
  // Skyline.draw parks the sole regional mesh in the street group.
  // Bring it back before releasing either owner, exactly once.
  if (mesh && mesh.parent !== group) group.add(mesh);
  group.removeFromParent();
  // Shared attributes always retire together, never one block at a time.
  for (const m of group.children) releaseGeometry(m.geometry);
  if (outline) releaseGeometry(outline.geometry);
  group.clear();
}
