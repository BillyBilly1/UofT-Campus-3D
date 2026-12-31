// Lossless packaging for the two aligned RGBA8 probe volumes. One bit
// describes a pair of texels. Dark pairs decode as eight zero bytes.
// Preserve every 13th border sample and all original UVs including tile 0.
import { gridWords, samples, levels } from './light-grid.js';

export function checkLightGrid(buffer) {
  if (buffer.byteLength < 4 * gridWords) throw Error('灯光分块不完整');
  const [x, y, w, h, side, depth, cols, tag] = new Int32Array(buffer, 0, gridWords);
  // The sign bit distinguishes sparse records from older baked volumes.
  const sparse = tag < 0, count = sparse ? ~tag : tag;
  const size = side * side * depth, start = gridWords + w * h;
  if (!(w > 0 && h > 0 && w <= 4096 && h <= 4096 && cols > 0 && count > 0 &&
        count <= w * h && cols * cols > count && depth === levels &&
        side === samples * cols && side <= 2048 && start * 4 <= buffer.byteLength &&
        buffer.byteLength % 4 === 0)) throw Error('灯光分块不完整');
  return { x,y,w,h,side,size,start,count,sparse };
}
export function compactLightGrid(bytes) {
  const buffer = bytes.buffer;
  if (bytes.byteOffset || bytes.byteLength !== buffer.byteLength) throw Error('Expected complete light grid');
  const { size,start,count,sparse } = checkLightGrid(buffer);
  const source = new Uint32Array(buffer);
  if (sparse || source.length !== start + 2 * size) throw Error('Expected raw light field');
  const bitWords = Math.ceil(size / 32);
  const flags = new Uint32Array(bitWords);
  let active = 0;
  for (let k = 0; k < size; k++) {
    if (!(source[start + k] | source[start + size + k])) continue;
    flags[k >>> 5] |= 1 << (k & 31);
    active++;
  }
  if (2 * active + bitWords >= size * 2) return bytes;
  const result = new Uint32Array(start + bitWords + 2 * active);
  result.set(source.subarray(0,start));
  result[gridWords - 1] = ~count;
  result.set(flags,start);
  // Keep irradiance contiguous for better gzip matches, then directions.
  let to = start + bitWords;
  for (let j = 0; j < bitWords; j++) {
    for (let bits = flags[j]; bits; bits &= bits - 1) {
      const k = j * 32 + 31 - Math.clz32(bits & -bits);
      result[to] = source[start + k];
      result[to + active] = source[start + size + k];
      to++;
    }
  }
  if (to + active !== result.length) throw Error('Light page count mismatch');
  return new Uint8Array(result.buffer);
}
export function probeBytes(buffer, { size,start,sparse }) {
  if (!sparse) {
    if (buffer.byteLength !== (start + size * 2) * 4) throw Error('灯光分块不完整');
    return new Uint8Array(buffer, start * 4, size * 8);
  }
  const src = new Uint32Array(buffer);
  const first = start + Math.ceil(size / 32);
  const active = (src.length - first) / 2;
  if (!(active >= 0 && active <= size && Number.isInteger(active))) throw Error('灯光探针长度异常');
  if ((size & 31) && src[first-1] >>> (size & 31)) throw Error('灯光探针越界');
  let pop = 0;
  for (let i = start; i < first; i++) {
    let b = src[i] - ((src[i] >>> 1) & 0x55555555);
    b = (b & 0x33333333) + ((b >>> 2) & 0x33333333);
    pop += Math.imul((b + (b >>> 4)) & 0x0f0f0f0f,0x01010101) >>> 24;
  }
  if (pop !== active) throw Error('灯光探针数不符');
  // Allocate only after checking bounded dimensions and the whole bitmap.
  const field = new Uint32Array(size * 2);
  let n = first;
  for (let j = start; j < first; j++) {
    for (let bits = src[j]; bits; bits &= bits - 1) {
      const k = (j-start) * 32 + 31 - Math.clz32(bits & -bits);
      field[k] = src[n];
      field[size+k] = src[n+active];
      n++;
    }
  }
  return new Uint8Array(field.buffer);
}
