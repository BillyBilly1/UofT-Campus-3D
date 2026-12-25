import { V } from './math.js';
export class Vertex {
  constructor(p = new V(), n = new V(), u = 0, v = 0, rgb = 0, layer = 0, gloss = 0, joint = 0) {
    Object.assign(this, { p, n, u, v, rgb, layer, gloss, joint });
  }
  clone() {
    return new Vertex(this.p.clone(), this.n.clone(), this.u, this.v, this.rgb, this.layer, this.gloss, this.joint);
  }
}
// Pages keep large districts off the JS heap. Views live until the page is recycled.
class PointView {
  constructor(f, i) {
    this.f = f;
    this.i = i;
  }
  get x() {
    return this.f[this.i];
  }
  set x(v) {
    this.f[this.i] = v;
  }
  get y() {
    return this.f[this.i + 1];
  }
  set y(v) {
    this.f[this.i + 1] = v;
  }
  get z() {
    return this.f[this.i + 2];
  }
  set z(v) {
    this.f[this.i + 2] = v;
  }
}
Object.setPrototypeOf(PointView.prototype, V.prototype);
class VertexView {
  constructor(f, u, i) {
    this.f = f;
    this.words = u;
    this.i = i;
  }
  get p() {
    return new PointView(this.f, this.i);
  }
  set p(v) {
    let i = this.i,
      f = this.f;
    f[i] = v.x;
    f[i + 1] = v.y;
    f[i + 2] = v.z;
  }
  get n() {
    return new PointView(this.f, this.i + 3);
  }
  set n(v) {
    let i = this.i,
      f = this.f;
    f[i + 3] = v.x;
    f[i + 4] = v.y;
    f[i + 5] = v.z;
  }
  get u() {
    return this.f[this.i + 6];
  }
  set u(v) {
    this.f[this.i + 6] = v;
  }
  get v() {
    return this.f[this.i + 7];
  }
  set v(v) {
    this.f[this.i + 7] = v;
  }
  get rgb() {
    return this.words[this.i + 8];
  }
  set rgb(v) {
    this.words[this.i + 8] = v;
  }
  get layer() {
    return this.f[this.i + 9];
  }
  set layer(v) {
    this.f[this.i + 9] = v;
  }
  get gloss() {
    return this.f[this.i + 10];
  }
  set gloss(v) {
    this.f[this.i + 10] = v;
  }
  get joint() {
    return this.words[this.i + 11];
  }
  set joint(v) {
    this.words[this.i + 11] = v;
  }
  clone() {
    return Vertex.prototype.clone.call(this);
  }
}
const lookup = {
  set(a, k, v) {
    if (typeof k === 'string' && k >>> 0 == k) {
      const row = a.at(+k);
      for (let key of ['p', 'n', 'u', 'v', 'rgb', 'layer', 'gloss', 'joint']) row[key] = v[key];
    } else a[k] = v;
    return true;
  },
  get(a, k) {
    if (typeof k === 'string' && k >>> 0 == k) return a.at(+k);
    return a[k];
  },
};
export class VertexBuffer {
  length = 0;
  pages = [];
  words = [];
  constructor(size = 2048) {
    this.raw = this;
    this.size = size;
    this.put = this.put.bind(this);
    this.push = this.push.bind(this);
    this.at = this.at.bind(this);
    return new Proxy(this, lookup);
  }
  at(i) {
    let j = Math.floor(i / this.size);
    return new VertexView(this.pages[j], this.words[j], (i % this.size) * 12);
  }
  put(p, n, u, v, rgb, layer, gloss, joint) {
    if (!Number.isFinite(rgb) || !Number.isFinite(layer) || !Number.isFinite(gloss) || !Number.isFinite(joint))
      throw Error('Invalid vertex material ' + [rgb, layer, gloss, joint]);
    const j = this.length++,
      s = this.size,
      k = Math.floor(j / s),
      i = (j % s) * 12;
    let a = this.pages[k];
    if (!a) {
      a = this.pages[k] = new Float32Array(s * 12);
      this.words[k] = new Uint32Array(a.buffer);
    }
    const w = this.words[k];
    a[i] = p.x;
    a[i + 1] = p.y;
    a[i + 2] = p.z;
    a[i + 3] = n.x;
    a[i + 4] = n.y;
    a[i + 5] = n.z;
    a[i + 6] = u;
    a[i + 7] = v;
    w[i + 8] = rgb;
    a[i + 9] = layer;
    a[i + 10] = gloss;
    w[i + 11] = joint;
  }
  push(q) {
    this.put(q.p, q.n, q.u, q.v, q.rgb, q.layer, q.gloss, q.joint);
  }
  clone() {
    return this.slice();
  }
  slice(start = 0, end = this.length) {
    let b = new VertexBuffer();
    for (let i = start; i < end; i++) b.push(this.at(i));
    return b;
  }
  *[Symbol.iterator]() {
    for (let i = 0; i < this.length; i++) yield this.at(i);
  }
}
