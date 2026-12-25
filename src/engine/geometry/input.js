const sources = new Map();
export function supply(key, data) {
  sources.set(key, data);
}
export function asset(key) {
  let name = key.replace(/[^/]+\/\.\.\//, '').replace(/^\//, '');
  let a = sources.get(name);
  if (!a) throw Error('Missing input ' + name);
  return a;
}
export class Data {
  constructor(key, header) {
    let a = asset(key);
    this.data = new DataView(a.buffer, a.byteOffset, a.byteLength);
    this.i = 0;
    if (header && this.text(4) !== header) throw Error(key + ' invalid header');
  }
  get done() {
    return this.i >= this.data.byteLength;
  }
  bytes(n) {
    let v = this.data,
      r = new Uint8Array(v.buffer, v.byteOffset + this.i, n);
    this.i += n;
    return r;
  }
  text(n) {
    return new TextDecoder().decode(this.bytes(n));
  }
  i8() {
    return this.data.getInt8(this.i++);
  }
  u8() {
    return this.data.getUint8(this.i++);
  }
  u16() {
    return this.data.getUint16((this.i += 2) - 2, true);
  }
  i16() {
    return this.data.getInt16((this.i += 2) - 2, true);
  }
  u32() {
    return this.data.getUint32((this.i += 4) - 4, true);
  }
  i32() {
    return this.data.getInt32((this.i += 4) - 4, true);
  }
  f32() {
    return this.data.getFloat32((this.i += 4) - 4, true);
  }
  floats(n) {
    return Array.from({ length: n }, () => this.f32());
  }
}
export class Tokens {
  constructor(key) {
    this.items = new TextDecoder().decode(asset(key)).trim().split(/\s+/);
    this.i = 0;
  }
  next() {
    return Number(this.items[this.i++]);
  }
  good() {
    return this.i < this.items.length;
  }
}
