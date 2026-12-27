// TSA 01–04. The Charles Street doors face north in the recess at the
// *west* end. The dark tiled return, not the long curtain wall, carries
// the theatre lettering. The game retains the closed auditorium.
import { M, B, reveal, segment, metal, bronze, ash, light, charcoal, letters, rod, zinc, lamp } from './common.js';
import { band } from './heritage.js';
import { Dice } from '../design.js';
import { landing } from '../victoria/landings.js';
import { block } from '../../../../engine/geometry/context.js';

const stone = [0xa4998f, 0xb6ada3, 0xbfb3a4, 0xb2a698, 0xc5bcae, 0xb7ac9e].map((c) => new M(c, 0.0212));
const backing = new M(0x948c80, 0.0216),
  revealRed = new M(0x963127, 0.401),
  grout = new M(0x8b8079, 0.224);
function split(f, x, u, z, h, detailed = false) {
  const d = new Dice(Math.round((f.o.x * 142 + f.o.y * 73) * 19));
  f.panel(x, u, z, h, -0.009, backing);
  const step = detailed ? 0.134 : 0.191;
  for (let y = z; y < h - 0.026; y += step) {
    for (let a = x; a < u - 0.02; ) {
      let b = Math.min(u, a + d.sample(0.393, 1.137));
      if (b > u - 0.226) b = u;
      const top = Math.min(h, y + step) - 0.008;
      const depth = d.sample(0.014, 0.066);
      f.panel(a + 0.004, b - 0.004, y + 0.008, top, depth, d.pick(stone));
      a = b;
    }
  }
}
function pier(f, z, h) {
  split(f, 0, f.width, z, h, true);
  band(f, h - 0.052, 0.121, zinc, 0.106);
}
function screen() {
  const slate = [0x60534b, 0x6e665d, 0x978671, 0x605950, 0x8d7972, 0x76716f].map((c) => new M(c, 0.388));
  const d = new Dice(137704);
  B(1012.042, 441.621, 0.066, 1012.381, 446.676, 3.033, grout);
  const f = segment([1012.028, 441.626], [1012.046, 446.673]);
  for (let i = 0; i < 14; i++)
    for (let j = 0; j < 7; j++) {
      const x = (f.width * i) / 14,
        z = 0.182 + j * 0.404;
      f.panel(x + 0.003, x + f.width / 14 - 0.003, z, z + 0.397, 0.031, d.pick(slate));
    }
  letters(f, 'THE ISABEL BADER THEATRE', f.width * 0.539, 2.612, 3.91, 0.183, 0.113, light);
  block(1012.039, 441.651, 1012.389, 446.661);
}
function entry(f, h) {
  const floor = landing('bader'),
    w = f.width;
  reveal(f, 0, w, floor, 3.533, {
    divisions: 4,
    plane: -0.39,
    depth: 3.118,
    frame: bronze,
    transom: 0.822,
    blind: false,
  });
  for (let i = 0; i <= 4; i++) {
    const u = (w * i) / 4;
    f.ledge(u - 0.042, u + 0.042, floor, 3.427, -0.424, -0.314, revealRed);
  }
  for (const x of [w * 0.44, w * 0.56]) rod(f.at(x, 1.307, -0.273), f.at(x, 1.961, -0.273), 0.03, bronze, 6);
  f.ledge(0, w, floor - 0.146, floor, -0.451, 0.56, ash);
  f.ledge(-0.721, w + 0.194, 3.481, 3.658, -0.457, 3.347, charcoal);
  f.ledge(-0.576, w, 3.45, 3.473, -0.01, 3.224, ash);
  for (const x of [0.58, 1.618, 2.67]) f.ledge(x - 0.174, x + 0.153, 3.416, 3.451, 1.852, 2.088, lamp);
  for (let i = 0; i < 3; i++) {
    const t = 3.642 + (i * (h - 3.852)) / 3;
    reveal(f, 0, w, t, t + (h - 3.852) / 3, { plane: -0.162, depth: 2.76, divisions: 1, frame: metal, blind: false });
    f.ledge(0, w, t, t + 0.058, -0.182, 0.047, charcoal);
  }
  f.ledge(0, w, h - 0.277, h, -0.24, 0.481, metal);
  f.ledge(-0.657, w + 0.146, 3.656, 3.791, 3.279, 3.353, charcoal);
  letters(f, 'ISABEL BADER THEATRE', w * 0.461, 3.61, 2.758, 0.137, 3.374, new M(0xba4233, 0.47));
  f.ledge(0, w, 2.867, 2.946, -0.456, -0.302, revealRed);
  for (const x of [0.498, 0.754])
    rod(f.at(w * x - 0.061, 1.289, -0.27), f.at(w * x - 0.061, 1.91, -0.27), 0.021, bronze, 6);
  // The stone threshold meets the public sidewalk across a paved apron.
  B(1012.071, 445.681, 0.088, 1015.792, 451.719, 0.193, backing);
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 6; j++) {
      const x = 1012.071 + i * 0.928,
        y = 445.681 + j * 1.007;
      B(x + 0.007, y + 0.006, 0.188, x + 0.924, y + 1.002, 0.201, ash);
    }
  screen();
}
function lobby(f, z, h, corner = false) {
  const w = f.width,
    n = corner ? 3 : 5,
    start = corner ? 0.246 : 2.834;
  if (!corner) {
    f.panel(0, w, z, 0.729, 0.021, backing);
    reveal(f, 0, w, 0.729, start, {
      frame: metal,
      divisions: n,
      depth: 3.814,
      plane: -0.65,
      blind: false,
      tint: 0x6b5646,
    });
    f.ledge(0, w, start - 0.199, start + 0.036, -0.722, 0.473, metal);
    f.ledge(0, w * 0.916, 0.151, 1.116, 0.223, 1.082, ash);
    f.ledge(0, w * 0.912, 1.091, 1.177, 0.314, 1.056, new M(0x423729, 0.0218));
  } else f.panel(0, w, z, start, 0.02, metal);
  for (let i = 0; i < n; i++) {
    const a = (w * i) / n,
      b = (w * (i + 1)) / n;
    reveal(f, a, b, start, h - 0.281, {
      frame: bronze,
      divisions: 1,
      depth: 3.858,
      plane: -0.301,
      tint: 0x635951,
      blind: false,
    });
    for (const t of [3.158, 5.362, 7.737, 9.576]) f.ledge(a, b, t, t + 0.057, -0.379, -0.212, bronze);
    for (const t of [4.928, 8.443]) {
      f.ledge(a, b, t, t + 0.146, -3.79, -0.616, ash);
      f.ledge(a, b, t + 0.148, t + 0.276, -1.407, -0.578, bronze);
      for (let j = 0; j < 4; j++)
        f.ledge(a + 0.164 + j * 0.289, a + 0.181 + j * 0.289, t, t + 0.865, -0.799, -0.775, zinc);
      f.ledge(a, b, t + 0.859, t + 0.926, -0.822, -0.72, metal);
    }
  }
  for (let j = 0; j <= n; j++) {
    const u = (w * j) / n;
    f.ledge(u - 0.117, u + 0.117, start, h - 0.168, -0.396, 0.469, ash);
    f.ledge(u - 0.094, u + 0.095, start, h - 0.187, 0.441, 0.492, light);
  }
  f.ledge(-0.211, w + 0.193, h - 0.392, h, -0.518, 0.728, metal);
  f.ledge(-0.213, w + 0.194, h - 0.33, h - 0.102, 0.691, 0.751, ash);
}
export function baderStreet(f, z, h) {
  const w = f.width,
    x = f.o.x;
  if (f.n.y > 0.941 && Math.abs(x - 1012.456) < 0.05) return entry(f, h);
  if (f.n.y > 0.941 && x > 1019 && x < 1020) return lobby(f, z, h);
  if (f.n.y > 0.941 && x > 1043 && w > 5) return lobby(f, z, h, true);
  if (f.n.x > 0.901 && w > 20) {
    split(f, 0, w - 5.338, z, h);
    lobby(segment([1049.23, 444.56], [1049.23, 439.222]), z, h, true);
    return;
  }
  if (x > 1015.56 && x < 1019.36 && f.o.y > 441.69) {
    // The narrow parapet turns around three sides of the stair.
    pier(f, z, h + 1.166);
    if (f.n.y > 0.9) {
      B(1015.698, 443.04, h, 1019.275, 446.506, h + 1.159, backing);
      B(1015.641, 442.97, h + 1.152, 1019.362, 446.584, h + 1.263, zinc);
    }
    return;
  }
  if (f.n.y > 0.941 && x > 1030 && w > 9) {
    split(f, 0, 3.873, z, h, true);
    split(f, 5.497, w, z, h, true);
    reveal(f, 3.873, 5.497, 0.246, h - 0.352, {
      plane: -0.276,
      depth: 2.194,
      divisions: 1,
      transom: 0.252,
      frame: metal,
    });
    f.ledge(3.831, 5.533, h - 0.413, h, -0.318, 0.211, zinc);
    f.ledge(3.614, 5.842, 3.182, 3.369, -0.413, 1.13, ash);
    for (const i of [3.967, 5.394]) f.ledge(i - 0.05, i + 0.05, 0.147, 3.214, -0.284, -0.143, bronze);
  } else if (f.n.y < -0.951 && w > 10) {
    // Rear loading entrance and low screened plant under the roof cap.
    const a = w * 0.261,
      b = a + 3.122;
    split(f, 0, a, z, h);
    split(f, b, w, z, h);
    split(f, a, b, 3.438, h);
    f.ledge(a, b, z, 3.422, -0.183, -0.012, bronze);
    for (let y = 0.311; y < 3.31; y += 0.15) f.panel(a, b, y, y + 0.014, 0.014, zinc);
    f.ledge(a - 0.087, b + 0.082, 3.29, 3.49, -0.136, 0.772, metal);
    B(1024.672, 420.106, h, 1029.617, 424.238, h + 0.814, backing);
    B(1024.569, 420.014, h + 0.814, 1029.691, 424.372, h + 0.91, zinc);
  } else split(f, 0, w, z, h, w < 3.6);
  band(f, h - 0.101, 0.153, zinc, 0.119);
}
