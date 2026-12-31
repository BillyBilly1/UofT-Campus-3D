import {cosmo} from './nassau-corner.js';
import {
  B,
  v,
  rod,
  wall,
  paint,
  lit,
  pipe,
  shade,
  lead,
  cream,
  brass,
  iron,
  ink,
  stone,
  limestone,
  satin,
  casing,
  lights,
  panel,
  ledge,
  line,
  chinese,
  flood,
  pair,
  fir,
  maple,
  glow,
} from './detail.js';
import { sash } from './upper.js';

// Each record is a known street-facing return in the surveyed footprint.
// A lower-case cell is one homologous bay, not a hidden loading door.
const crossStreet = {
  '140473/5': ['Nassau', 'ox', 'charcoal', 4.213, 'itggg', 'wtwww', 'wawaa'],
  '140478/7': ['Oxford', 'gold', 'maroon', 4.178, 'ggiwgw', 'wwtwtw', 'wiwwtw'],
  '140513/3': ['Baldwin', 'red', 'maroon', 4.213, 'wggi', 'twtw', 'atat'],
  '140641/19': ['St Andrew', 'cream', 'charcoal', 4.21, 'tgtiwt', 'wtgwit', 'wtgwit'],
  '140641/21': ['St Andrew', 'cream', 'charcoal', 4.21, 'igwgw', 'wttgw', 'wttgw'],
  '140651/3': ['Baldwin', 'brown', 'maroon', 3.88, 'ggwig'],
  '140654/1': ['St Andrew', 'ox', 'maroon', 4.213, 'gggwi', 'rraww', 'aaaaw'],
  '141156/3': ['Cecil', 'red', 'ink', 4.213, 'gtgiwi', 'tawwow', 'wtwitt'],
  '141240/1': ['Baldwin', 'brown', 'leaf', 3.883, 'ggiwi', 'wwgwt'],
  '141319/8': ['D’Arcy', 'brick', 'leaf', 3.81, 'ggwgiwg', 'tiwtigw'],
};
function counter(x, w, wood, meal) {
  const half = Math.min(w * 0.298, 0.93);
  B(x - half, 0.371, 0.422, x + half, 0.938, 0.887, wood);
  B(x - half - 0.021, 0.338, 0.887, x + half + 0.022, 0.955, 0.976, cream);
  if (meal) {
    for (const s of pair) {
      const u = x + s * half * 0.51;
      pipe(u, 0.584, 0.976, 1.056, 0.121, cream, 8);
      rod(v(u - 0.066, 0.431, 0.991), v(u + 0.079, 0.761, 0.993), 0.009, fir, 4);
    }
  } else
    for (let j = 0; j < 5; j++) {
      const u = x - half * 0.84 + j * half * 0.42;
      B(u - 0.071, 0.592, 0.977, u + 0.073, 0.862, 1.178, j % 2 ? paint.red : cream);
      panel(u - 0.046, u + 0.047, 0.582, 1.019, 1.063, brass);
    }
}
function donutBay(a, b, z, t) {
  const w = b - a,
    l = a + 0.244,
    r = b - 0.244;
  panel(a, l, 0, z, t, wall.ink);
  panel(r, b, 0, z, t, wall.ink);
  panel(l, r, 0, z, 0.697, wall.ink);
  panel(l, r, 0, 3.138, t, wall.ox);
  ledge(a, b, 0.13, 0.591, 0.128, iron);
  lights(l, r, 0.697, 3.138, 3, iron, 0, 1.716);
  casing(l, r, 0.033, 0.703, 3.144, iron, 0.082);
  B(l, -0.01, 2.653, r, 0.081, 2.721, iron);
  counter((a + b) / 2, w, maple, false);
  for (const x of [a + 0.097, b - 0.095]) {
    B(x - 0.113, -0.132, 0.145, x + 0.112, 0.074, t, wall.ink);
    for (let s = 2.779; s < t; s += 0.319) B(x - 0.141, -0.191, s, x + 0.142, 0.081, s + 0.293, wall.ox);
  }
}
function missionRail(a, b, z, h) {
  ledge(a, b, 0.236, z - 0.033, 0.153, stone);
  for (let u = a + 0.231; u < b - 0.13; u += 2.109) {
    B(u - 0.117, -0.168, z, u + 0.128, 0.061, z + h, wall.cream);
    B(u - 0.157, -0.195, z + h - 0.216, u + 0.151, -0.042, z + h - 0.076, limestone);
  }
}
export function returnWall(id, i, w, h) {
  if(id===140509&&i===3)return cosmo(w,h);
  const row = crossStreet[id + '/' + i];
  if (!row) return false;
  const [street, skin, frame, top, ground, ...levels] = row;
  const m = wall[skin],
    trim = paint[frame];
  const cell = w / ground.length;
  for (let k = 0; k < ground.length; k++) {
    const c = ground[k],
      a = k * cell,
      b = a + cell,
      x = 0.5 * (a + b);
    if (id === 140473 && k > 0) donutBay(a, b, 0.036, top);
    else {
      sash(a, b, 0.036, top, m, c, trim, stone);
      if (c === 'g' && id !== 140641) {
        counter(x, cell, maple, [140654, 141240, 141156, 140478].includes(id));
        if (id === 141156 || id === 141240) {
          pipe(x, 0.589, 2.362, top - 0.261, 0.014, iron, 4);
          pipe(x, 0.589, 2.224, 2.361, 0.149, glow, 8);
        }
      }
      if (c === 'i') {
        const count = Math.round(cell / 0.53);
        for (let j = 0; j < count; j++)
          B(
            a + (j * cell) / count + 0.036,
            -0.043,
            0.311,
            a + (j * cell) / count + 0.078,
            0.053,
            top - 0.172,
            wall[skin],
          );
      }
    }
  }
  for (let f = 0; f < levels.length; f++) {
    const z = top + (f * (h - top)) / levels.length,
      t = z + (h - top) / levels.length;
    for (let j = 0; j < levels[f].length; j++) {
      const a = (j * w) / levels[f].length,
        b = ((j + 1) * w) / levels[f].length;
      sash(a, b, z, t, m, levels[f][j], id === 140641 ? trim : cream, limestone);
    }
  }
  if (id === 140473) {
    B(cell, -0.236, 3.055, w, 0.054, 3.893, iron);
    line('Krispy Kreme', w * 0.608, -0.271, 3.493, w * 0.554, 0.571, lit.white, 4, 0.022, 0.13);
    line('CAFE', w * 0.906, -0.27, 3.414, w * 0.136, 0.223, cream, 1, 0.017);
    ledge(cell, w, 0.157, 3.881, 0.121, lead);
  } else if (id === 140654) {
    B(w - 8.201, -0.218, 3.019, w, 0.048, 4.092, paint.yellow);
    casing(w - 8.166, w - 0.018, -0.231, 3.063, 4.04, paint.red, 0.052);
    chinese('興牛肉粉餐廳', w - 2.524, -0.249, 3.596, 4.373, 0.475, paint.red);
    line('PHO HUNG', w - 6.437, -0.247, 3.606, 2.739, 0.349, paint.red, 3, 0.014);
    for (const x of [w - 0.61, w - 3.314, w - 6.424]) flood(x, -0.139, 4.349, 0.095);
  } else if (id === 141156 || id === 140513) {
    const w1 = id === 141156 ? w * 0.474 : w * 0.634;
    const a = id === 140513 ? w - w1 : 0;
    B(a, -0.143, 2.914, a + w1, 0.053, 3.546, id === 141156 ? paint.red : id === 140513 ? paint.blue : ink);
    const caption = id === 141156 ? 'SIZZLER KABAB' : 'B&J TRADING';
    line(caption, a + w1 * 0.5, -0.149, 3.241, w1 * 0.839, 0.293, cream, 1);
    if (id === 140513) shade(a, a + w1, -0.119, 2.916, 0.751, 0.286, paint.maroon, cream);
  } else if (id === 140641) {
    missionRail(0, w, top, h - top);
    if (i === 19) {
      B(0.276, -0.284, 2.966, 6.223, 0.048, 3.879, iron);
      line('SCOTT MISSION', 3.24, -0.297, 3.418, 5.213, 0.416, cream, 1);
    }
  } else if (id === 140651) {
    shade(0, w * 0.442, -0.13, 3.137, 0.713, 0.32, paint.maroon, cream);
  } else if (id === 141240) {
    for (let j = 0; j < 2; j++)
      shade(j * cell + 0.046, (j + 1) * cell - 0.046, -0.032, 3.125, 0.816, 0.295, trim, stone);
  }
  ledge(0, w, 0.136, top - 0.141, 0.107, stone);
  ledge(0, w, 0.188, h - 0.154, 0.143, limestone);
  if (levels.length) {
    for (let u = 0.16; u < w - 0.09; u += 0.601)
      B(u - 0.052, -0.171, h - 0.267, u + 0.056, 0.009, h - 0.144, m);
    pipe(i === 3 ? w - 0.092 : 0.104, -0.133, 0.226, h, 0.039, satin, 6);
  }
  return true;
}
