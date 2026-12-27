import { approach, westWall, stonework } from '../victoria/frye.js';
import {
  v,
  M,
  B,
  rod,
  shift,
  ash,
  metal,
  brown,
  bronze,
  light,
  zinc,
  brass,
  charcoal,
  letters,
  reveal,
} from './common.js';
import { band } from './heritage.js';

const pearl = new M(0xcecbc3, 0.0214),
  gold = new M(0xb09771, 0.39),
  oak = new M(0x9d7450, 0.0218);
function panelCourse(f, a, b, z, h, d = 0, mat = pearl, spacing = 1.27) {
  const n = Math.max(1, Math.round((b - a) / spacing));
  f.panel(a, b, z, h, d - 0.02, ash);
  for (let i = 0; i < n; i++)
    f.panel(a + ((b - a) * i) / n + 0.007, a + ((b - a) * (i + 1)) / n - 0.007, z + 0.006, h - 0.006, d, mat);
}
export function frye(f, z, h) {
  const w = f.width,
    { x, y } = f.o,
    entry = f.n.y > 0.96 && y > 351;
  if (f.n.x < -0.96 && w > 13 && x < 1005) return westWall(f, z, h);
  if (entry) {
    // The broad blind front of the stairwell is carried by two oak-lined
    // cheeks. Keep 5.2 m of continuous glass beneath the cantilever.
    const a = 0.71,
      b = w - a,
      s = shift(f, -0.96);
    for (const [u, t] of [
      [0, a],
      [b, w],
    ]) {
      f.ledge(u, t, z, 3.51, -1.13, 0.006, oak);
      for (let p = u + 0.033; p < t; p += 0.079) f.ledge(p, p + 0.026, z, 3.51, 0, 0.04, gold);
    }
    f.ledge(a, b, 3.31, 3.54, -1.42, 0.04, light);
    s.ledge(a, b, z, 0.093, -0.42, 1.18, ash);
    reveal(s, a, b, 0.09, 3.34, {
      divisions: 6,
      transom: 0.784,
      plane: -0.093,
      depth: 3.18,
      frame: charcoal,
      blind: false,
    });
    for (let i = 0; i <= 6; i++) {
      const q = a + (i * (b - a)) / 6;
      s.ledge(q - 0.039, q + 0.039, 0.08, 3.32, -0.119, 0.031, metal);
      if (i === 2 || i === 4) rod(s.at(q, 1.04, 0.094), s.at(q, 1.71, 0.094), 0.026, brass, 7);
    }
    for (let i = 0; i < 3; i++) {
      s.ledge(a + 0.17, b - 0.17, 0.87 + i * 0.57, 0.933 + i * 0.57, -2.88, -2.39, brown);
    }
    stonework(f, 0, w, 3.51, h, 0.025);
    f.ledge(-0.028, w + 0.031, h - 0.858, h - 0.807, -0.011, 0.058, bronze);
    letters(f, 'NORTHROP FRYE HALL', w * 0.5, 3.941, 3.017, 0.241, 0.08, bronze);
  } else if (w < 5.88 || (x < 1003 && w < 8)) {
    for (let low = z; low < h; low += 2.61) panelCourse(f, 0, w, low, Math.min(h, low + 2.61));
  } else {
    // Three continuous bronze-edged ribbons; only the spandrels have
    // panel joints. Narrow gold strips divide the larger office modules.
    let last = z;
    if (f.n.y > 0.94) {
      f.ledge(0, w, z, 1.739, -0.137, 0.026, new M(0x928d84, 0.0216));
      f.ledge(0, w, 1.691, 1.802, -0.112, 0.139, ash);
      last = 1.802;
    }
    const n = Math.max(1, Math.round((w - 1.23) / 4.53)),
      pitch = (w - 1.23) / n;
    for (const [lo, hi] of [
      [2.47, 4.36],
      [6.43, 8.34],
      [10.37, 12.26],
    ]) {
      stonework(f, 0, w, last, lo);
      for (const [a, b] of [
        [0, 0.615],
        [w - 0.615, w],
      ])
        f.panel(a, b, lo, hi, 0, pearl);
      for (let i = 0; i < n; i++) {
        const a = 0.615 + i * pitch,
          b = a + pitch;
        reveal(f, a, b, lo, hi, {
          frame: bronze,
          plane: -0.147,
          divisions: 3,
          transom: 0,
          depth: 2.37,
          tint: 0x44505c,
          sill: false,
        });
        if (!i) f.ledge(a - 0.117, a + 0.117, lo, hi, -0.18, 0.022, gold);
        f.ledge(b - 0.117, b + 0.117, lo, hi, -0.18, 0.022, gold);
      }
      f.ledge(0.54, w - 0.54, lo - 0.052, lo + 0.011, -0.19, 0.053, bronze);
      last = hi;
    }
    stonework(f, 0, w, last, h);
  }
  band(f, h - 0.097, 0.134, zinc, 0.105);
}
export function fryeGarden() {
  approach();
  for (let i = 0; i < 6; i++) {
    const x = 1033.46 + i * 0.93;
    rod(v(x, 351.97, 0.04), v(x, 351.97, 0.82), 0.024, metal, 6);
    rod(v(x, 352.74, 0.04), v(x, 352.74, 0.82), 0.024, metal, 6);
    rod(v(x, 351.97, 0.82), v(x, 352.74, 0.82), 0.026, metal, 6);
  }
  for (let j = 0; j < 3; j++) B(1025.66 + j * 0.082, 340.21, 13.57 + j * 0.44, 1033.18, 346.47, 14.04 + j * 0.44, ash);
}
export { birgeEast as birge, birgeEastRoof } from '../victoria/birge.js';
