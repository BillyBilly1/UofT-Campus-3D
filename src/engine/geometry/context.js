import { VertexBuffer } from './buffer.js';
import { RandomStream } from './math.js';
export const scene = {
  gen: new RandomStream(517),
  groups: [],
  obstacles: [],
  tiles: [],
  ids: Object.create(null),
  pbr: Object.create(null),
  v: new VertexBuffer(65536),
  joint: 0,
  carltonRun: false,
  queenRun: false,
  sourceDir: '',
  currentCity: null,
};
export function group(name) {
  scene.groups.push([name, scene.v.length]);
  scene.observe?.(name, scene.v.length);
}
export function block(a, b, c, d) {
  if (!Number.isFinite(a + b + c + d)) throw Error('Invalid block ' + [a, b, c, d]);
  scene.obstacles.push({ left: Math.min(a, c), right: Math.max(a, c), bottom: Math.min(b, d), top: Math.max(b, d) });
}
export function rnd(a = 0, b = 1) {
  return a + (b - a) * scene.gen.fraction();
}
export function choose(colors) {
  return colors[scene.gen.sample() % colors.length];
}
export class M {
  constructor(c = 0xffffff, d = 0, tint = 0xffffff, finish = 0) {
    if (typeof c === 'string') {
      this.col = tint;
      this.tex = scene.ids[c];
      this.size = d;
      this.g = finish;
      if (this.tex === undefined) throw Error('Unknown layer ' + c);
    } else {
      this.col = c;
      this.tex = 0;
      this.size = 0;
      this.g = d;
    }
  }
  clone() {
    let m = new M(this.col, this.g);
    m.tex = this.tex;
    m.size = this.size;
    return m;
  }
}
export function emitQuad(a, b, c, d, m) {
  if (typeof m === 'number') m = new M(m);
  let ab = b.sub(a),
    ac = c.sub(a),
    ad = d.sub(a),
    n = ab.cross(ad);
  if (n.len() < 1e-10) n = ac.cross(d.sub(b));
  n = n.scale(1 / Math.max(1e-20, n.len()));
  let u = m.size ? ab.len() / m.size : 1,
    v = m.size ? ad.len() / m.size : 1;
  const buffer = scene.v,
    scale = scene.pbr[m.tex];
  function point(p, x, y) {
    if (scale) {
      x = (Math.abs(n.z) > 0.65 || Math.abs(n.y) > Math.abs(n.x) ? p.x : p.y) / scale;
      y = (Math.abs(n.z) > 0.65 ? p.y : p.z) / scale;
    }
    buffer.put(p, n, x, y, m.col, m.tex, m.g, scene.joint);
  }
  if (ab.cross(ac).len() > 1e-9) {
    point(a, 0, 0);
    point(b, u, 0);
    point(c, u, v);
  }
  if (ac.cross(ad).len() > 1e-9) {
    point(a, 0, 0);
    point(c, u, v);
    point(d, 0, v);
  }
}
