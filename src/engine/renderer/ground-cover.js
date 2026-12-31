import * as T from 'three/webgpu';

const signature = 0x47525732;
const stride = 10,
  capacity = 32768,
  tileSize = 8,
  ring = 7;
const maxReach = 13.4,
  travel = 1.23;
const address = (x, y) => (x << 16) | (y & 65535);
const index = (x, y) => (((x % ring) + ring) % ring) * ring + (((y % ring) + ring) % ring);
function hash(v) {
  v = Math.imul(v ^ (v >>> 16), 0x7feb352d);
  v = Math.imul(v ^ (v >>> 15), 0x846ca68b);
  return (v ^ (v >>> 16)) >>> 0;
}

// The geometry is never billboarded. Longer blades change direction at the
// shoulder; shorter ones taper directly from the base to the windward tip.
function rosette() {
  const xyz = [],
    normal = [],
    paint = [],
    indices = [];
  for (let blade = 0; blade < 16; blade++) {
    const a = blade * 2.39996 + 0.287 * Math.sin(blade * 4.36);
    // Root distribution and lean are independent. Otherwise a patch of
    // ordinary clipped park grass reads as an array of little agaves.
    const leanAngle = a + 2.84 * Math.sin(blade * 1.93);
    const x = Math.cos(leanAngle),
      y = Math.sin(leanAngle);
    const radial = 0.063 * Math.sqrt((blade + 0.31) / 16);
    const rx = Math.cos(a) * radial,
      ry = Math.sin(a) * radial;
    const away = 0;
    const w = blade % 4 ? 0.0037 : 0.0057;
    const h = 0.036 + 0.018 * Math.sin(0.54 + blade * 1.25) + 0.005 * Math.cos(blade * 6.16);
    const lean = 0.016 + 0.011 * Math.cos(blade * 0.863);
    const gold = blade === 5 ? 0.76 : blade === 3 ? 0.21 : 0;
    const seed = xyz.length / 3;
    function vertex(v, b, z, k, curl = 0) {
      xyz.push(rx + x * v - y * b, ry + y * v + x * b, z);
      normal.push(0.28 * x - curl * y, 0.28 * y + curl * x, 0.96);
      paint.push((0.172 + gold * 0.136) * k, (0.257 - gold * 0.017) * k, (0.068 + gold * 0.023) * k);
    }
    vertex(away, -w, -0.005, 0.519);
    vertex(away, w, -0.005, 0.51);
    if (blade % 7 === 0) {
      vertex(away + lean * 0.33, -w * 0.65, h * 0.64, 0.87, -0.16);
      vertex(away + lean * 0.33, w * 0.65, h * 0.64, 1.01, 0.16);
      vertex(away + lean, -0.004, h, 1.37, 0.22);
      indices.push(seed, seed + 1, seed + 2, seed + 2, seed + 1, seed + 3, seed + 2, seed + 3, seed + 4);
    } else {
      vertex(away + lean, 0.002, h, 1.29, 0.24);
      indices.push(seed, seed + 1, seed + 2);
    }
  }
  const geometry = new T.InstancedBufferGeometry();
  geometry.setAttribute('position', new T.Float32BufferAttribute(xyz, 3));
  geometry.setAttribute('normal', new T.Float32BufferAttribute(normal, 3));
  geometry.setAttribute('grassPigment', new T.Float32BufferAttribute(paint, 3));
  geometry.setIndex(indices);
  geometry.boundingSphere = new T.Sphere();
  return geometry;
}

// RLE of only the 8 m squares carrying actual green ground. The whole
// raster never has to be allocated in the browser.
export class Pasture {
  constructor(bytes) {
    this.words = new Uint32Array(bytes);
    const words = this.words;
    if (words[0] !== signature || words.length < 2) throw Error('草坪数据版本异常');
    this.table = new Map();
    let p = 2;
    for (let i = 0; i < words[1]; i++) {
      const key = words[p++],
        n = words[p++];
      if (!n || n > 8192 || p + n > words.length) throw Error('草坪分块长度异常');
      this.table.set(key | 0, p - 1);
      p += n;
    }
    if (p !== words.length) throw Error('草坪索引长度异常');
    this.heights = new Uint16Array(4096);
    this.slopes = new Uint16Array(4096);
    this.cache = Array.from({ length: ring * ring }, () => ({ key: null, used: 0 }));
  }

  read(offset) {
    const end = offset + 1 + this.words[offset];
    let first = 0;
    for (let i = offset + 1; i < end; i++) {
      const code = this.words[i],
        stop = first + ((code >>> 16) & 32767);
      const slope = code >>> 31 ? this.words[++i] : 0;
      if (i >= end || slope > 65535 || stop > 4096 || stop === first) throw Error('草坪坡度数据错误');
      this.slopes.fill(slope, first, stop);
      this.heights.fill(code & 65535, first, stop);
      first = stop;
    }
    if (first !== 4096) throw Error('草坪分块尺寸异常');
    return this.heights;
  }

  tile(a, b) {
    const x = a * tileSize,
      y = b * tileSize,
      key = address(x, y);
    const offset = this.table.get(key);
    if (offset === undefined) return null;
    const entry = this.cache[index(a, b)];
    if (entry.key === key) return entry;
    const roots = this.read(offset);
    const out = (entry.placements ??= new Float32Array(4096 * stride));
    const seed = hash(key);
    let t = 0;
    for (let j = 0; j < 4096; j++) {
      const site = roots[j];
      if (!site) continue;
      const m = j & 63,
        n = j >>> 6;
      const h = hash(seed + j),
        q = hash(h + 1);
      const dx = ((h & 255) - 127.5) * 0.00344,
        dy = (((h >>> 8) & 255) - 127.5) * 0.00344;
      const z = site & 8191;
      const slope = this.slopes[j];
      const sx = (slope << 24) >> 24,
        sy = (slope << 16) >> 24;
      const px = x + (m + 0.5 + dx) * 0.125,
        py = y + (n + 0.5 + dy) * 0.125;
      const moisture =
        Math.sin(px * 1.213 + py * 0.476) +
        0.609 * Math.sin(py * 2.914 - px * 0.463) +
        0.371 * Math.cos(px * 5.655 + py * 3.158);
      const age = ((q >>> 16) & 255) / 255;
      if (moisture < -1.197 && age < 0.37) continue;
      const size = 0.72 + age * 0.55 + moisture * 0.092;
      const spin = (h >>> 16) * 0.0000958738;
      const life = (q & 65535) / 65535;
      out[t++] = px;
      out[t++] = py;
      out[t++] = (z - 1024 + dx * sx + dy * sy) * 0.001;
      out[t++] = 3.9 + (maxReach - 3.9) * life ** 3;
      out[t++] = Math.cos(spin) * size;
      out[t++] = Math.sin(spin) * size;
      out[t++] = size * (0.77 + life * 0.42);
      out[t++] = (site >>> 13) * 0.202 + 0.339 + ((q >>> 24) - 127) * 0.0013 + moisture * 0.069;
      out[t++] = sx * 0.008;
      out[t++] = sy * 0.008;
    }
    entry.used = t;
    entry.key = key;
    return entry;
  }

  gather(x, y, scale, destination) {
    const radius = maxReach * scale + travel;
    let count = 0;
    for (let a = Math.floor((x - radius) / 8); a <= Math.floor((x + radius) / 8); a++) {
      for (let b = Math.floor((y - radius) / 8); b <= Math.floor((y + radius) / 8); b++) {
        const edgeX = Math.max(0, Math.abs(a * 8 + 4 - x) - 4),
          edgeY = Math.max(0, Math.abs(b * 8 + 4 - y) - 4);
        if (edgeX * edgeX + edgeY * edgeY > radius * radius) continue;
        const tile = this.tile(a, b);
        if (!tile) continue;
        const roots = tile.placements;
        for (let i = 0; i < tile.used; i += stride) {
          const dx = roots[i] - x,
            dy = roots[i + 1] - y,
            reach = roots[i + 3] * scale + travel;
          if (dx * dx + dy * dy >= reach * reach) continue;
          if (count >= destination.length) throw Error('草坪实例容量不足');
          for (let k = 0; k < stride; k++) destination[count++] = roots[i + k];
        }
      }
    }
    return count / stride;
  }
}

export class GroundCover {
  constructor(bytes, group, style) {
    this.lawn = new Pasture(bytes);
    this.viewer = style.viewer;
    const fields = (this.fields = new T.InstancedInterleavedBuffer(new Float32Array(capacity * stride), stride));
    fields.setUsage(T.DynamicDrawUsage);
    const geometry = rosette();
    geometry.setAttribute('grassRoot', new T.InterleavedBufferAttribute(fields, 4, 0));
    geometry.setAttribute('grassShape', new T.InterleavedBufferAttribute(fields, 4, 4));
    geometry.setAttribute('grassSlope', new T.InterleavedBufferAttribute(fields, 2, 8));
    const mesh = (this.mesh = new T.Mesh(geometry, style.material));
    mesh.matrixAutoUpdate = false;
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.layers.enable(3);
    mesh.layers.enable(6);
    mesh.layers.enable(5);
    mesh.visible = false;
    group.add(mesh);
    this.lastX = this.lastY = Infinity;
  }
  update(x, y, range) {
    const factor = range < 120 ? 0.63 : range > 200 ? 1.2 : 1;
    this.viewer.value.set(x, y, factor);
    if (this.priming) {
      this.priming = false;
      this.mesh.visible = false;
      this.mesh.geometry.instanceCount = 0;
    }
    if (this.range === range && (x - this.lastX) ** 2 + (y - this.lastY) ** 2 < travel ** 2) return;
    const first = this.lastX === Infinity;
    this.lastX = x;
    this.lastY = y;
    this.range = range;
    const fields = this.fields,
      geometry = this.mesh.geometry;
    let count = this.lawn.gather(x, y, factor, fields.array);
    // A paved start such as M38 may have no lawn until halfway down a
    // block. Prime the real shadow and main pipelines during the loading
    // frame with a zero-area tuft, then hide it before the first walk.
    if (!count && first) {
      this.priming = true;
      fields.array[0] = x;
      fields.array[1] = y;
      fields.array[3] = 1;
      count = 1;
    }
    this.mesh.visible = count > 0;
    geometry.instanceCount = count;
    if (!count) return;
    geometry.boundingSphere.center.set(x, y, 1);
    geometry.boundingSphere.radius = maxReach * factor + travel + 1;
    fields.clearUpdateRanges();
    fields.addUpdateRange(0, count * stride);
    fields.needsUpdate = true;
  }
}
