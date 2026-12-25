// Lossless, byte-aligned prefilter for the 32-bit mesh packets. Deflate has a
// 32 KiB window. Keep repeated coordinate references and topology together,
// instead of spending that window on alternating XYZ mantissas or 00 bytes.
const magic = -0x54570901;
const maxBytes = 256 * 1024 * 1024;

export function filterGeometry(bytes, firstWalker) {
  if (bytes.byteLength > maxBytes || (bytes.byteOffset | bytes.length) & 3) throw Error('Invalid geometry packet');
  const data = new Int32Array(bytes.buffer, bytes.byteOffset, bytes.byteLength / 4);
  // Worst case is five bytes per word (literal with tag or escaped index).
  const out = new Uint8Array(12 + 5 * data.length);
  const view = new DataView(out.buffer);
  let w = 0,
    r = 1;
  function write(n) {
    view.setInt32(w, n, true);
    w += 4;
  }
  write(magic);
  write(data.length);
  write(firstWalker);
  write(data[0]);
  let deltas = new Int32Array(0);
  const recent = new Int32Array(1024);
  for (let m = 0; m < data[0]; m++) {
    const tag = data[r],
      n = data[r + 2],
      size = data[r + 3];
    for (let h = 0; h < 4; h++) write(data[r++]);
    if (deltas.length < n) deltas = new Int32Array(n);
    for (let axis = 0; axis < 3; axis++) {
      recent.fill(0);
      let last = 0,
        used = 0;
      for (let i = 0; i < n; i++) {
        const value = data[r + 3 * i + axis];
        const key = Math.imul(value ^ (value >>> 16), 12434537) >>> 22;
        const prev = recent[key] - 1;
        recent[key] = i + 1;
        if (prev >= 0 && i - prev <= 255 && data[r + 3 * prev + axis] === value) {
          out[w++] = i - prev - 1;
        } else {
          out[w++] = 255;
          const d = value - last;
          deltas[used++] = (d << 1) ^ (d >> 31);
        }
        last = value;
      }
      for (let b = 0; b < 32; b += 8) for (let i = 0; i < used; i++) out[w++] = deltas[i] >>> b;
    }
    r += n * 3;
    for (let f = 0; f < (tag === firstWalker ? 4 : 3); f++) {
      const end = r + n;
      while (r < end) {
        const start = r,
          val = data[r++];
        while (r < end && data[r] === val && r - start < 256) r++;
        out[w++] = r - 1 - start;
        write(val);
      }
    }
    let next = 0;
    for (let i = 0; i < size; i++) {
      const delta = next - data[r++];
      if (delta < 0) throw Error('Vertices need first-use order');
      if (delta === 0) next++;
      if (delta < 255) out[w++] = delta;
      else {
        out[w++] = 255;
        write(delta);
      }
    }
    if (next !== n) throw Error('Unused vertices');
  }
  if (r !== data.length) throw Error('Invalid geometry size');
  return out.subarray(0, w);
}

export function restoreGeometry(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (view.getInt32(0, true) !== magic) return bytes; // Stand-alone previews, sites and previous exports.
  const length = view.getInt32(4, true),
    firstWalker = view.getInt32(8, true),
    parts = view.getInt32(12, true);
  const invalid = () => {
    throw Error('几何数据编码异常');
  };
  if (length < 1 || length > maxBytes / 4 || parts < 0 || parts > (length - 1) / 4) invalid();
  const data = new Int32Array(length);
  data[0] = parts;
  let r = 16,
    w = 1;
  for (let m = 0; m < parts; m++) {
    const tag = view.getInt32(r, true),
      n = view.getInt32(r + 8, true),
      size = view.getInt32(r + 12, true);
    const fields = tag === firstWalker ? 4 : 3;
    if (n < 0 || size < 0 || size % 3 || w + 4 + (3 + fields) * n + size > length) invalid();
    for (let h = 0; h < 4; h++, r += 4) data[w++] = view.getInt32(r, true);
    for (let axis = 0; axis < 3; axis++) {
      let used = 0;
      for (let i = r; i < r + n; i++) used += +(bytes[i] === 255);
      let j = r + n,
        last = 0;
      if (j + used * 4 > bytes.length) invalid();
      for (let i = 0, p = w + axis; i < n; i++, p += 3) {
        const back = bytes[r++] + 1;
        if (back === 256) {
          const z = bytes[j] | (bytes[j + used] << 8) | (bytes[j + used * 2] << 16) | (bytes[j + used * 3] << 24);
          j++;
          last = (last + ((z >>> 1) ^ -(z & 1))) | 0;
        } else {
          if (back > i) invalid();
          last = data[p - 3 * back];
        }
        data[p] = last;
      }
      r += used * 4;
    }
    w += n * 3;
    for (let f = 0; f < fields; f++) {
      const end = w + n;
      while (w < end) {
        const stop = w + bytes[r++] + 1;
        const val = view.getInt32(r, true);
        r += 4;
        if (stop > end) invalid();
        while (w < stop) data[w++] = val;
      }
    }
    let next = 0;
    for (let i = 0; i < size; i++) {
      let delta = bytes[r++];
      if (delta === 255) {
        delta = view.getInt32(r, true);
        r += 4;
      }
      if (delta > next || delta < 0) invalid();
      data[w++] = next - delta;
      if (!delta) next++;
    }
    if (next !== n) invalid();
  }
  if (r !== bytes.length || w !== length) invalid();
  return new Uint8Array(data.buffer);
}
