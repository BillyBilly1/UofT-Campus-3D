// Three r183.2's RenderObject retains its mesh through the dispose event on
// the shared material, even after geometry.dispose() frees the GPU buffers.
// A single streamed mesh can have separate colour, shadow and mirror passes.
// Retire every pass, without invalidating other users of the same material.
const passes = new WeakMap();
const warmed = new WeakMap();

// r183 expands all unnormalized shorts to 32 bits in createAttribute,
// even in its index-only path. Index binding consumes the integer type,
// never a normalized vertex format. Preserve normal CPU getX semantics.
function compactIndices(backend) {
  const make = backend.createIndexAttribute;
  backend.createIndexAttribute = function (attribute) {
    if (!(attribute.array instanceof Uint16Array) || attribute.isStorageBufferAttribute)
      return make.call(this, attribute);
    const flag = attribute.normalized;
    attribute.normalized = true;
    try {
      return make.call(this, attribute);
    } finally {
      attribute.normalized = flag;
    }
  };
}

// Prime a small amount of immutable geometry outside the current frustum.
// A cell may leave without ever being drawn. Track these allocations too.
export function primeGeometry(renderer, geometry) {
  const attrs = renderer._attributes;
  if (!attrs || passes.has(geometry) || warmed.has(geometry)) return 0;
  warmed.set(geometry, attrs);
  let bytes = 0;
  for (const stream of Object.values(geometry.attributes)) {
    attrs.update(stream, 1);
    bytes += stream.array.byteLength;
  }
  if (!geometry.index) return bytes;
  attrs.update(geometry.index, 2);
  return bytes + geometry.index.array.byteLength;
}

export function trackDraws(renderer) {
  if (renderer.backend.isWebGPUBackend) compactIndices(renderer.backend);
  if (renderer.backend.isWebGLBackend) trackVertexArrays(renderer.backend);
  const objects = renderer._objects;
  const create = objects?.createRenderObject;
  if (typeof create !== 'function') throw Error('请核对 Three.js 版本及街区渲染资源释放接口');
  objects.createRenderObject = function (...args) {
    const draw = create.apply(this, args);
    const geometry = draw.geometry;
    let draws = passes.get(geometry);
    if (!draws) passes.set(geometry, (draws = new Set()));
    draws.add(draw);
    const retire = draw.onDispose;
    draw.onDispose = function () {
      draws.delete(draw);
      return retire.call(this);
    };
    return draw;
  };
}

export function releaseGeometry(geometry) {
  // Geometry listeners still need the attribute list to delete GPU resources.
  geometry.dispose();
  const primed = warmed.get(geometry);
  if (primed) {
    if (geometry.index) primed.delete(geometry.index);
    for (const stream of Object.values(geometry.attributes)) primed.delete(stream);
    warmed.delete(geometry);
  }
  const draws = passes.get(geometry);
  if (draws) {
    // The first pass to bind this geometry could have been a shadow
    // pass. Delete any additional colour-pass streams Three didn't visit.
    const attributes = draws.values().next().value?.renderer._attributes;
    if (attributes) for (const stream of Object.values(geometry.attributes)) attributes.delete(stream);
    for (const draw of draws) draw.dispose();
    passes.delete(geometry);
  }
}

// WebGL retains buffers referenced by even an unbound VAO. Three r183.2
// caches VAOs by ordered attribute IDs for the lifetime of the renderer.
// Index the small set of layouts when first used, never on a normal draw.
function trackVertexArrays(backend) {
  const layouts = new WeakMap();
  const { _createVao, destroyAttribute } = backend;
  backend._createVao = function (streams) {
    const vao = _createVao.call(this, streams);
    const key = this._getVaoKey(streams);
    for (const stream of streams) {
      let keys = layouts.get(stream);
      if (!keys) layouts.set(stream, (keys = new Set()));
      keys.add(key);
    }
    return vao;
  };
  backend.destroyAttribute = function (stream) {
    const keys = layouts.get(stream);
    if (keys) {
      for (const key of keys) {
        const vao = this.vaoCache[key];
        if (!vao) continue;
        if (this.state.currentVAO === vao) this.state.resetVertexState();
        this.gl.deleteVertexArray(vao);
        delete this.vaoCache[key];
      }
      layouts.delete(stream);
    }
    return destroyAttribute.call(this, stream);
  };
}
