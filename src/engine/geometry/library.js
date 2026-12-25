import { Data } from './input.js';
export class Lettering {
  labels = Object.create(null);
  constructor(path) {
    const r = new Data(path);
    while (!r.done) {
      const length = r.u16(),
        count = r.u32() * 3,
        aspect = r.f32(),
        word = r.text(length);
      this.labels[word] = { aspect, p: Array.from({ length: count }, () => ({ u: r.u16(), v: r.u16(), d: r.u16() })) };
    }
  }
}
function points(r, actor) {
  const n = r.u32(),
    indices = r.u32();
  const points = Array.from({ length: n }, () => {
    const p = [r.i16(), r.i16(), r.i16()],
      normal = [r.i8(), r.i8(), r.i8()],
      id = r.u8(),
      uv = [r.u16(), r.u16()];
    return actor
      ? { p, n: normal, surface: id, uv, primary: r.u8(), blend: r.u8() }
      : { p, n: normal, material: id, uv };
  });
  if (actor) {
    const ao = r.bytes(n),
      palette = Array.from({ length: n }, () => (r.u8() << 16) | (r.u8() << 8) | r.u8());
    return { points, ao, palette, elements: Array.from({ length: indices }, () => r.u16()) };
  }
  return { points, indices: Array.from({ length: indices }, () => r.u16()) };
}
export class Fleet {
  constructor(path) {
    let r = new Data(path, 'DAU1');
    this.shell = [points(r, false), points(r, false)];
  }
}
export class Wardrobe {
  constructor(path) {
    let r = new Data(path, 'DCA2');
    this.actors = Array.from({ length: r.u32() }, () => points(r, true));
  }
}
