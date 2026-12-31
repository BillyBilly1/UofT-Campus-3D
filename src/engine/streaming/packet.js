import { orderStreet } from './street-range.js';
import { screens } from './screens.js';
import { restoreGeometry } from '../geometry/codec.js';
import { measurePanes } from './panes.js';
import { gunzipSync } from 'three/examples/jsm/libs/fflate.module.js';

// Decode the embedded packet in memory. Avoid the Blob stream read path
// in WebKit workers, and check both gzip trailer fields before parsing.
const crcTable = Uint32Array.from({ length: 256 }, (_, n) => {
  for (let i = 0; i < 8; i++) n = (n >>> 1) ^ (n & 1 ? 0xedb88320 : 0);
  return n;
});
// A direct ReadableStream avoids the Blob worker read path. Native gzip
// checks both the CRC and size trailer and the read stops at the first
// excess byte. Main-thread fallback and older browsers use fflate below.
async function nativeGzip(bytes, length) {
  const source = new ReadableStream({
    start(controller) {
      controller.enqueue(bytes);
      controller.close();
    },
  });
  const reader = source.pipeThrough(new DecompressionStream('gzip')).getReader();
  const raw = new Uint8Array(length);
  let start = 0;
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    if (start + value.byteLength > length) {
      await reader.cancel();
      throw Error('解压数据超过预期');
    }
    raw.set(value, start);
    start += value.byteLength;
  }
  if (start !== length) throw Error('解压长度异常');
  return raw;
}

async function inflatePacket(bytes) {
  if (bytes.length < 18) throw new Error('压缩数据不完整');
  const end = new DataView(bytes.buffer, bytes.byteOffset + bytes.length - 8, 8);
  const length = end.getUint32(4, true);
  if (length > 256 * 1024 * 1024) throw new Error('数据长度异常');
  if (
    length >= 128 * 1024 &&
    typeof self !== 'undefined' &&
    typeof document === 'undefined' &&
    typeof DecompressionStream === 'function' &&
    typeof ReadableStream === 'function'
  ) {
    return nativeGzip(bytes, length);
  }
  const raw = gunzipSync(bytes);
  if (raw.byteLength !== length) throw new Error('解压长度异常');
  let crc = -1;
  for (let i = 0; i < raw.length; i++) crc = (crc >>> 8) ^ crcTable[(crc ^ raw[i]) & 255];
  if (~crc >>> 0 !== end.getUint32(0, true)) throw new Error('数据校验失败');
  return raw;
}

// Keep decoding independent of the DOM and Three.js so it can run in a worker.
export class Reader {
  constructor(buffer) {
    this.buffer = buffer;
    this.view = new DataView(buffer);
    this.offset = 0;
  }
  number() {
    this.offset += 4;
    return this.view.getInt32(this.offset - 4, true);
  }
  array(Type, length) {
    const a = new Type(this.buffer, this.offset, length);
    this.offset += a.byteLength;
    return a;
  }
  check() {
    if (this.offset !== this.buffer.byteLength) throw new Error('街区数据长度异常');
  }
}

const linear = Uint8Array.from({ length: 256 }, (_, i) => {
  const c = i / 255;
  return Math.round(255 * (c < 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
});

function bounds(p) {
  let x0 = Infinity,
    y0 = Infinity,
    z0 = Infinity,
    x1 = -Infinity,
    y1 = -Infinity,
    z1 = -Infinity;
  for (let i = 0; i < p.length; i += 3) {
    x0 = Math.min(x0, p[i]);
    x1 = Math.max(x1, p[i]);
    y0 = Math.min(y0, p[i + 1]);
    y1 = Math.max(y1, p[i + 1]);
    z0 = Math.min(z0, p[i + 2]);
    z1 = Math.max(z1, p[i + 2]);
  }
  const x = (x0 + x1) / 2,
    y = (y0 + y1) / 2,
    z = (z0 + z1) / 2;
  let r2 = 0;
  for (let i = 0; i < p.length; i += 3) {
    r2 = Math.max(r2, (p[i] - x) ** 2 + (p[i + 1] - y) ** 2 + (p[i + 2] - z) ** 2);
  }
  return { sphere: [x, y, z, Math.sqrt(r2)], bounds: [x0, y0, z0, x1, y1, z1] };
}

function readMesh(input, { firstWalker, stride, campus }) {
  const tag = input.number(),
    pane = input.number(),
    count = input.number(),
    indexCount = input.number();
  if ((pane !== 0 && pane !== 1) || count <= 0 || indexCount < count || indexCount % 3 !== 0)
    throw Error('模型批次长度异常');
  const skin = tag === firstWalker;
  const positions = input.array(Float32Array, count * 3);
  const normals = input.array(Int8Array, count * 4);
  const rgb = input.array(Uint32Array, count);
  const finish = input.array(Float32Array, count);
  const joints = skin && input.array(Uint32Array, count);
  let indices = input.array(Uint32Array, indexCount);
  // Shrink only the index view in place. No copy of the packet, no
  // quantization of vertex data, no change to topology or triangle order.
  if (count <= 65535) {
    const compact = new Uint16Array(indices.buffer, indices.byteOffset, indexCount);
    for (let i = 0; i < indexCount; i++) {
      const v = indices[i];
      if (v >= count) throw Error('索引越界');
      compact[i] = v;
    }
    indices = compact;
  }
  // Reuse packed color storage, and leave normals as signed normalized bytes.
  const colors = new Uint8Array(rgb.buffer, rgb.byteOffset, rgb.byteLength);
  const base = skin && firstWalker + Math.floor((joints[0] - firstWalker) / stride) * stride;
  const ids = skin && new Uint16Array(count * 4);
  const weights = skin && new Float32Array(count * 4);
  const signals = new Map();
  for (let i = 0; i < count; i++) {
    const v = rgb[i],
      a = i * 4;
    colors[a] = linear[(v >>> 16) & 255];
    colors[a + 1] = linear[(v >>> 8) & 255];
    colors[a + 2] = linear[v & 255];
    colors[a + 3] = 255;
    if (finish[i] < -1.5 && finish[i] > -5) {
      // Side 5 uses absolute simulation time for the Yonge scramble.
      const x = positions[i * 3],
        y = positions[i * 3 + 1];
      const yonge =
        campus &&
        ((Math.abs(x - 1555.91) < 12 && Math.abs(y - 626.75) < 12) ||
          (Math.abs(x - 1579.09) < 13 && Math.abs(y + 988.73) < 13));
      const side = campus && y < -880 && x < 560 ? (x < 202.17 ? 6 : 7) : yonge ? 5 : positions[i * 3] < (campus ? 250 : 50) ? 8 : 9;
      const channel = Math.round(-finish[i] * 100),
        key = channel * 10 + side;
      if (!signals.has(key)) signals.set(key, { side, channel, pixels: [] });
      signals.get(key).pixels.push(a, colors[a], colors[a + 1], colors[a + 2]);
    }
    if (skin) {
      const weight = ((v >>> 24) & 15) / 30;
      ids[a] = joints[i] - base;
      ids[a + 1] = weight ? v >>> 28 : ids[a];
      if (ids[a] >= stride || ids[a + 1] >= stride) throw new Error('行人模型版本不匹配，请重新生成街区数据');
      weights[a] = 1 - weight;
      weights[a + 1] = weight;
    }
  }
  return {
    tag,
    pane,
    positions,
    normals,
    colors,
    finish,
    indices,
    base,
    ids,
    weights,
    patches: pane && tag <= 0 ? measurePanes(positions, indices, finish) : null,
    ...bounds(positions),
    screens: !pane && !tag ? screens(positions, indices) : null,
    lamps: [...signals.values()],
  };
}

// The 16-bit index views above still pin the unused half of every
// original 32-bit stream. Pack a single transferable buffer on the
// worker for long-lived tiles. Keep the main-thread fallback zero-copy.
export function packViews(meshes) {
  if (!meshes.length) return;
  const source = meshes[0].positions.buffer;
  if (source.byteLength < 131072) return;
  const keys = ['positions', 'normals', 'colors', 'finish', 'indices'];
  let size = 0;
  for (const mesh of meshes) {
    for (const key of keys) size += (mesh[key].byteLength + 3) & ~3;
  }
  if (size > source.byteLength * 0.94) return;
  const target = new ArrayBuffer(size);
  let offset = 0;
  for (const mesh of meshes) {
    for (const key of keys) {
      const a = mesh[key];
      const dest = new a.constructor(target, offset, a.length);
      dest.set(a);
      mesh[key] = dest;
      offset += (a.byteLength + 3) & ~3;
    }
  }
}

export async function unpack({ encoded, layout, raw }) {
  if (!raw) {
    const bytes = Uint8Array.fromBase64
      ? Uint8Array.fromBase64(encoded)
      : Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0));
    raw = await inflatePacket(bytes);
    if (layout) raw = restoreGeometry(raw);
  }
  // Buffer.slice() in Node aliases the complete allocation. Only pass the
  // intended byte range to Reader, even for a pooled and unaligned view.
  const buffer =
    raw instanceof ArrayBuffer
      ? raw
      : raw.byteLength === raw.buffer.byteLength
        ? raw.buffer
        : raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength);
  if (!layout) return buffer;
  const input = new Reader(buffer);
  const count = input.number();
  if (count < 0 || count > (buffer.byteLength - 4) / 16) throw Error('模型批次数量异常');
  const meshes = Array.from({ length: count }, () => readMesh(input, layout));
  input.check();
  if (layout.street) for (const part of meshes) orderStreet(part, layout.campus);
  return meshes;
}
