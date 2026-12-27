// The university residences at Charles are low, paired, and have narrow
// arched lights. Across the street the two St Thomas towers use different
// material systems and distinct entrance proportions.
import {
  B,
  M,
  metal,
  bronze,
  ash,
  slate,
  light,
  pale,
  brass,
  flat,
  letters,
  sash,
  shop,
  shift,
  reveal,
  segment,
  faces,
  rectangle,
  plate,
} from './common.js';
import { band } from './heritage.js';
export {stephenson,houseRoof} from './stephenson.js';

const dark = new M(0x463b36, 0.32);
export {one,oneRoof,two,twoRoof} from './st-thomas.js';
export {charlesBay} from './charles55.js';

const roseBrick = new M(0xaf7161, 0.0215),
  stone = new M(0xd6cfbf, 0.0216);
export function residence(f, z, h, pts, id) {
  const w = f.width,
    south = f.n.y < -0.94 && w > 53;
  if (z > 13 || h - z < 2.1) {
    f.panel(0, w, z, h, 0, ash);
    if (w > 3) for (let j = z + 0.242; j < h - 0.068; j += 0.244) band(f, j, 0.074, metal, 0.077);
    return flat(f, h, metal, 0.07);
  }
  if (w < 1.73 || id === 139211 || id === 139788 || id === 139793) {
    f.panel(0, w, z, h, 0, roseBrick);
    if (w > 1.86)
      for (let a = 1.173; a < h - 1.6; a += 3.218) f.ledge(0.33, w - 0.32, a, a + 0.83, 0.024, 0.126, metal);
    flat(f, h, slate);
    return;
  }
  if (f.n.x < -0.93 && f.o.x < 1184) {
    f.panel(0, w, z, 2.43, 0, stone);
    f.panel(0, w, 2.43, h, 0, roseBrick);
    for (const x of [0.43, w - 0.45]) f.ledge(x - 0.084, x + 0.084, z, h, -0.116, 0.121, dark);
    flat(f, h, slate, 0.433);
    return;
  }
  const n = Math.max(1, Math.round(w / 3.118)),
    b = w / n;
  const index = Math.round(n * 0.247),
    x = b * index;
  for (let j = 0; j < n; j++) {
    const a = j * b,
      u = a + b;
    if (south && (j === index - 1 || j === index)) {
      const g = shift(f, -0.26, a, u);
      shop(g, z, 4.943, [b / 2], bronze);
      f.ledge(a, u, 4.917, 5.574, -0.43, 0.073, stone);
      for (const v of [a, u]) f.ledge(v - 0.178, v + 0.178, z, 5.543, -0.39, 0.183, stone);
    } else {
      sash(f, a, u, z, 2.362, 0.53, 1.974, stone, ash, { ratio: 0.416, divisions: 1, frame: bronze });
      f.ledge(a, u, 2.263, 2.441, -0.161, 0.148, stone);
      sash(f, a, u, 2.364, 5.575, 2.931, 5.12, roseBrick, ash, {
        ratio: 0.41,
        divisions: 1,
        transom: 0.61,
        frame: bronze,
      });
    }
    for (let i = 0; i < 5; i++) {
      const lo = 5.574 + ((h - 5.574) * i) / 5,
        t = 5.574 + ((h - 5.574) * (i + 1)) / 5;
      sash(f, a, u, lo, t, lo + 0.436, t - 0.442, roseBrick, ash, {
        ratio: 0.396,
        divisions: 1,
        transom: 0.58,
        frame: bronze,
      });
    }
  }
  if (south) {
    f.ledge(x - 3.28, x + 3.28, 3.603, 3.974, -0.18, 1.734, stone);
    letters(f, 'LORETTO COLLEGE', x, 3.651, 3.117, 0.202, 1.763, bronze);
  }
  flat(f, h, metal, 0.387);
}
