// One tree species can occupy the entire street. Its aggregate sphere may
// enclose the viewer even though only a single crown is on screen. Keep the
// original transforms for shadows and mirrors. For the main camera share
// the model but upload only the subset of visible transforms when it changes.
import * as T from 'three/webgpu';
import { releaseGeometry } from '../geometry/lifetime.js';

function subset(part) {
  const source = part.geo,
    geo = new T.InstancedBufferGeometry();
  const buffer = new T.InstancedInterleavedBuffer(new Float32Array(part.buffer.array.length), part.buffer.stride);
  for (const [name, a] of Object.entries(source.attributes)) {
    geo.setAttribute(
      name,
      a.data === part.buffer ? new T.InterleavedBufferAttribute(buffer, a.itemSize, a.offset, a.normalized) : a,
    );
  }
  geo.setIndex(source.index);
  const mesh = new T.Mesh(geo, part.mesh.material);
  mesh.matrixAutoUpdate = false;
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  part.mesh.parent.add(mesh);
  return { mesh, buffer };
}

export function retireSubset(part) {
  if (!part.subset) return;
  const { mesh } = part.subset;
  mesh.removeFromParent();
  releaseGeometry(mesh.geometry);
  part.subset = null;
}

const selected = [],
  bound = new T.Sphere();
export function selectInstances(part, frustum, eye, range = Infinity) {
  const { geo, mesh, buffer, sphere } = part,
    count = geo.instanceCount;
  if (part.subset) part.subset.mesh.visible = false;
  mesh.layers.enable(0);
  if (!mesh.visible || count < 2 || count * geo.index.count < 36000 || !frustum.intersectsSphere(geo.boundingSphere))
    return;
  const v = buffer.array,
    stride = buffer.stride,
    c = sphere.center;
  selected.length = 0;
  for (let i = 0; i < count * stride; i += stride) {
    const cos = v[i + 4],
      sin = v[i + 5],
      xy = v[i + 6],
      z = v[i + 3];
    bound.center.set(v[i] + xy * (cos * c.x - sin * c.y), v[i + 1] + xy * (sin * c.x + cos * c.y), v[i + 2] + z * c.z);
    bound.radius = sphere.radius * Math.max(Math.abs(xy), Math.abs(z)) + 0.12;
    if (eye && (bound.center.x - eye[0]) ** 2 + (bound.center.y - eye[1]) ** 2 > (range + bound.radius) ** 2) continue;
    if (frustum.intersectsSphere(bound)) selected.push(i);
  }
  if (!selected.length) {
    mesh.layers.disable(0);
    return;
  }
  if ((count - selected.length) * geo.index.count < 18000) return;
  mesh.layers.disable(0);
  const visible = (part.subset ??= subset(part));
  const out = visible.buffer,
    dst = out.array;
  let first = Infinity,
    n = 0;
  for (const i of selected)
    for (let k = 0; k < stride; k++, n++) {
      if (v[i + k] !== dst[n]) {
        first = Math.min(first, n);
        dst[n] = v[i + k];
      }
    }
  visible.mesh.visible = true;
  visible.mesh.geometry.instanceCount = selected.length;
  if (first < n) {
    const start = Math.min(first, out.updateRanges[0]?.start ?? Infinity);
    out.clearUpdateRanges();
    out.addUpdateRange(start, n - start);
    out.needsUpdate = true;
  }
}
