// Count only materialized GPU buffers, once per underlying stream.
export function residency(view, current, parked, watch = false) {
  const backend = view.renderer.backend;
  const glError = backend.gl?.getError();
  if (glError) throw Error('WebGL buffer validation error ' + glError);
  function inventory(d) {
    if (!d) return null;
    const seen = new Set(),
      sum = { drawn: 0, hidden: 0, static: 0, tiles: 0, indices: 0, all: 0, meshes: 0, hiddenMeshes: 0 };
    function visit(mesh, kind) {
      if (!mesh.geometry) return;
      const geo = mesh.geometry;
      let bytes = 0;
      for (const a of [geo.index, ...Object.values(geo.attributes)]) {
        if (!a) continue;
        const attr = a.isInterleavedBufferAttribute ? a.data : a;
        if (seen.has(attr) || !backend.has(attr)) continue;
        seen.add(attr);
        const item = backend.get(attr);
        const n = item.buffer?.size ?? (item.bufferGPU ? attr.array.byteLength : 0);
        bytes += n;
        if (a === geo.index) sum.indices += n;
      }
      if (bytes) {
        sum.meshes++;
        if (kind === 'hidden') sum.hiddenMeshes++;
      }
      sum[kind] += bytes;
      sum.all += bytes;
    }
    for (const [id, parts] of d.prototypes)
      for (const part of parts) if (part.mesh) visit(part.mesh, part.mesh.visible ? 'drawn' : 'hidden');
    for (const group of d.cells.values()) group.traverse((m) => visit(m, 'tiles'));
    d.group.traverse((m) => visit(m, 'static'));
    for (const k of ['drawn', 'hidden', 'static', 'tiles', 'indices', 'all']) sum[k] = +(sum[k] / 1048576).toFixed(2);
    return sum;
  }
  return {
    lifecycle: watch ? retirement(current, parked) : undefined,
    geometries: view.renderer.info.memory.geometries,
    active: inventory(current),
    parked: inventory(parked),
  };
}
// Optional diagnostic. Trace old JS shells without keeping a mesh, attribute
// or large typed array alive across measurements.
const known = new WeakSet();
const tracked = [];
function retirement(current, parked) {
  const visiting = new Set();
  for (const d of [current, parked]) {
    if (!d?.campus) continue;
    for (let id = 0; id < d.meta.far; id++)
      for (const part of d.prototypes.get(id) ?? []) {
        const mesh = part.mesh;
        if (!mesh) continue;
        visiting.add(mesh.geometry);
        if (known.has(mesh)) continue;
        known.add(mesh);
        tracked.push({
          mesh: new WeakRef(mesh),
          geo: new WeakRef(mesh.geometry),
          array: new WeakRef(part.buffer.array),
          bytes: part.buffer.array.byteLength,
        });
      }
  }
  let retained = 0,
    meshes = 0,
    geometries = 0,
    bytes = 0;
  for (const q of tracked) {
    const geo = q.geo.deref();
    if (geo && visiting.has(geo)) continue;
    retained += !!q.array.deref();
    meshes += !!q.mesh.deref();
    geometries += !!geo;
    if (q.array.deref()) bytes += q.bytes;
  }
  return { created: tracked.length, owned: visiting.size, retained, meshes, geometries, bytes };
}
