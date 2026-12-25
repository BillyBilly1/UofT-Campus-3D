export class V {
  constructor(x = 0, y = 0, z = 0) {
    this.x = x;
    this.y = y;
    this.z = z;
  }
  clone() {
    return new V(this.x, this.y, this.z);
  }
  add(b) {
    return new V(this.x + b.x, this.y + b.y, this.z + b.z);
  }
  sub(b) {
    return new V(this.x - b.x, this.y - b.y, this.z - b.z);
  }
  scale(k) {
    return new V(this.x * k, this.y * k, this.z * k);
  }
  cross(b) {
    return new V(this.y * b.z - this.z * b.y, this.z * b.x - this.x * b.z, this.x * b.y - this.y * b.x);
  }
  len() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  unit() {
    return this.scale(1 / Math.max(1e-6, this.len()));
  }
}
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const nearest = (x) => Math.sign(x) * Math.round(Math.abs(x));
export const code = (x) => (typeof x === 'number' ? x : x.charCodeAt(0));
export const lerp = (a, b, t) => a + (b - a) * t;
export const copySign = (x, y) => (y < 0 ? -Math.abs(x) : Math.abs(x));
export const append = (a, x) => {
  a.push(x);
  return x;
};
export function resize(a, n, f) {
  if (a.length > n) a.length = n;
  else while (a.length < n) a.push(f());
}
export function extend(a, b, end) {
  for (let i = 0; i < end; i++) a.push(b[i]);
}
export function duplicate(p) {
  if (!p || typeof p !== 'object') return p;
  if (Array.isArray(p)) return p.map(duplicate);
  if (p.clone) return p.clone();
  return Object.assign(Object.create(Object.getPrototypeOf(p)), p);
}
export function copyRows(a, n, b) {
  for (let j = 0; j < n; j++) b[j] = duplicate(a[j]);
}
export function lowerBound(a, key, less = (a, b) => a < b) {
  let lo = 0,
    hi = a.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (less(a[mid], key)) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}
export function upperBound(a, key, less = (a, b) => a < b) {
  return lowerBound(a, key, (x, y) => !less(y, x));
}
export const compare = (f) => (a, b) => (f(a, b) ? -1 : f(b, a) ? 1 : 0);
export function partitionRange(a, left, right, less) {
  const list = a.slice(left, right).sort(compare(less));
  for (let k = 0; k < list.length; k++) a[left + k] = list[k];
}
const bits = new Float32Array(1),
  words = new Uint32Array(bits.buffer);
export function floatBits(x) {
  bits[0] = x;
  return words[0];
}
export class RandomStream {
  constructor(seed = 5489) {
    this.seed(seed);
  }
  seed(x) {
    let s = (this.s = new Uint32Array(624));
    s[0] = x;
    for (let i = 1; i < s.length; i++) s[i] = Math.imul(1812433253, s[i - 1] ^ (s[i - 1] >>> 30)) + i;
    this.i = s.length;
  }
  sample() {
    let s = this.s;
    if (this.i === 624) {
      for (let j = 0; j < 624; j++) {
        let u = (s[j] & 0x80000000) | (s[(j + 1) % 624] & 0x7fffffff);
        s[j] = s[(j + 397) % 624] ^ (u >>> 1) ^ (u & 1 ? 0x9908b0df : 0);
      }
      this.i = 0;
    }
    let x = s[this.i++];
    x ^= x >>> 11;
    x ^= (x << 7) & 0x9d2c5680;
    x ^= (x << 15) & 0xefc60000;
    return (x ^ (x >>> 18)) >>> 0;
  }
  fraction() {
    return Math.fround(this.sample() / 4294967296);
  }
}
export class MinHeap {
  data = [];
  empty() {
    return !this.data.length;
  }
  top() {
    return this.data[0];
  }
  before(a, b) {
    return a.lower < b.lower || (a.lower === b.lower && a.g > b.g);
  }
  push(x) {
    let a = this.data,
      i = a.length;
    while (i > 0) {
      let j = (i - 1) >> 1;
      if (!this.before(x, a[j])) break;
      a[i] = a[j];
      i = j;
    }
    a[i] = x;
  }
  pop() {
    let a = this.data,
      x = a.pop();
    if (!a.length) return;
    let i = 0;
    for (;;) {
      let j = 2 * i + 1;
      if (j >= a.length) break;
      if (j + 1 < a.length && this.before(a[j + 1], a[j])) j++;
      if (!this.before(a[j], x)) break;
      a[i] = a[j];
      i = j;
    }
    a[i] = x;
  }
}
