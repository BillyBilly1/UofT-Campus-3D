// 135 St George, George Gooderham's Waveney. The existing exposed lots
// separate the 16-sided corner tower from the principal house. The west
// gable, split portico and north drive-through porch follow ACO 3975,
// ACORN Fall 2018 and the current clubhouse photographs.
import {
  B,
  M,
  v,
  Z,
  rod,
  quad,
  tri,
  segment,
  shift,
  letters,
  sash,
  plate,
  reveal,
  pair,
  metal,
  lamp,
  emitter,
  place,
} from '../park-east/common.js';
import { hip, chimney, archBand, arcade } from '../park-east/heritage.js';
import { glazing } from '../interiors.js';
import { shrubs } from './music-yard.js';
const sandstone = new M(0x965a42, 0.0216),
  terra = new M(0xb67558, 0.0216),
  rock = new M(0x884c3a, 0.0216),
  red = new M(0x934c38, 0.0215),
  clay = new M(0x9f5848, 0.0215),
  shingle = new M(0x784544, 0.0214),
  cornice = new M(0x49615b, 0.37),
  frame = new M(0x432f2a, 0.28),
  lead = new M(0x554442, 0.38),
  slate = new M(0x4c4645, 0.0214),
  dressed = new M(0xb09783, 0.0216),
  shadow = new M(0x312620, 0.0218),
  glazed = glazing(-7),
  gate = new M(0x323335, 0.38);
const spring = 3.039,
  lintel = 4.98,
  sill = 5.489,
  attic = 8.961,
  parapet = 9.939;
function base(f, z, h = 1.043) {
  const w = f.width;
  f.ledge(-0.039, w + 0.039, z, h, -0.103, 0.108, rock);
  for (let t = 0.181; t < h - 0.194; t += 0.281) {
    f.panel(0, w, t, t + 0.027, 0.117, terra);
    for (let x = 0.41 * (t < 0.4 ? 1 : 2); x < w; x += 0.79) f.panel(x, x + 0.021, t, t + 0.249, 0.121, sandstone);
  }
  f.ledge(-0.081, w + 0.081, h - 0.127, h + 0.011, -0.093, 0.19, sandstone);
}
function stoneBay(f, l, r, z, h, a, b, t, n = 1) {
  const x = (l + r) / 2,
    w = r - l;
  sash(f, l, r, z, h, a, b, red, sandstone, {
    head: true,
    jamb: true,
    ratio: t,
    divisions: n,
    plane: -0.238,
    frame,
    transom: 0.717,
    sill: false,
  });
  for (const d of [-1, 1]) {
    const p = x + d * (w * t * 0.5 + 0.088);
    rod(f.at(p, a - 0.068, 0.122), f.at(p, b - 0.108, 0.122), 0.077, terra, 7);
    rod(f.at(p, b - 0.074, 0.126), f.at(p, b + 0.063, 0.126), 0.101, terra, 7, 0.156);
    f.ledge(p - 0.113, p + 0.123, a - 0.126, a + 0.071, -0.043, 0.198, rock);
  }
}
function abaci(f) {
  const w = f.width;
  for (const [z, d, k, m] of [
    [lintel - 0.129, 0.176, 0.107, sandstone],
    [attic - 0.234, 0.171, 0.208, rock],
    [attic - 0.066, 0.247, 0.148, terra],
    [attic + 0.046, 0.321, 0.089, cornice],
  ])
    f.ledge(-0.048, w + 0.048, z, z + k, -0.19, d, m);
  for (let x = 0.199; x < w - 0.11; x += 0.309)
    f.ledge(x - 0.085, x + 0.089, attic - 0.401, attic - 0.214, -0.046, 0.124, sandstone);
}
// Stone voussoirs, thick imposts and recessed drum. The smaller inner
// opening really is blind around the second arch, as seen at the curb.
function fan(f, x, z, r, d, m) {
  const a = (i) => f.at(x - r * Math.cos((i * Math.PI) / 16), z + r * Math.sin((i * Math.PI) / 16), d);
  for (let i = 0; i < 16; i++) tri(a(i), a(i + 1), f.at(x, z, d), m);
}
function ring(f, x, z, r, k, d) {
  archBand(f, x, z, r, k, 0.128, terra, d);
  for (let i = 0; i <= 18; i++) {
    const a = (Math.PI * i) / 18,
      s = Math.sin(a),
      c = Math.cos(a);
    const p = (radius, shift) => f.at(x + c * radius - shift * s, z + s * radius + shift * c, d + 0.153);
    quad(p(r, -0.017), p(r, 0.017), p(r + k, 0.026), p(r + k, -0.026), i === 9 ? terra : new M(0x623829, 0.0216));
  }
  f.ledge(x - 0.161, x + 0.161, z + r - 0.081, z + r + k + 0.074, d + 0.081, d + 0.211, terra);
}
function portal(f, x, w, blind) {
  const l = x - w / 2,
    r = x + w / 2,
    arch = w / 2 - 0.28;
  arcade(f, l, r, 0.149, spring, lintel, sandstone, terra, 1.014);
  ring(f, x, spring, arch, 0.357, 0.098);
  for (const sign of pair) {
    const c = x + sign * (arch + 0.136);
    for (const u of [-0.113, 0.117]) {
      rod(f.at(c + u, 0.797, 0.176), f.at(c + u, 2.797, 0.176), 0.087, sandstone, 7);
      rod(f.at(c + u, 2.722, 0.177), f.at(c + u, 2.899, 0.177), 0.092, terra, 7, 0.157);
    }
    f.ledge(c - 0.184, c + 0.184, 0.123, 0.847, -0.12, 0.272, rock);
    f.ledge(c - 0.221, c + 0.216, 0.759, 0.949, -0.081, 0.321, terra);
    f.ledge(c - 0.259, c + 0.253, 2.824, 3.047, -0.081, 0.328, terra);
  }
  const g = shift(f, -1.006, l, r);
  fan(g, w / 2, spring, arch, 0, blind ? rock : shadow);
  if (!blind) g.panel(0.275, w - 0.275, spring, spring + arch, -0.288, shadow);
  if (blind) {
    g.panel(0, w, 0.163, spring, 0, sandstone);
    const a = w / 2 - 0.648,
      b = w / 2 + 0.648;
    const h = shift(g, 0.117, a, b);
    reveal(h, 0, b - a, 1.497, 2.573, { frame, plane: -0.051, transom: 0.62, sill: false });
    h.ledge(0, b - a, 1.381, 1.523, -0.118, 0.069, terra);
    fan(h, 0.648, 2.572, 0.648, -0.051, glazed);
    archBand(h, 0.648, 2.572, 0.648, 0.226, 0.169, rock);
  } else {
    // Deep inner vestibule. Only a narrow transom reflects the sky.
    g.panel(0.272, w - 0.271, 1.04, spring, -0.439, shadow);
    for (const s of pair) {
      const x = w * 0.5 + s * 0.594;
      g.ledge(x - 0.619, x + 0.617, 1.042, 2.749, -0.646, -0.311, shadow);
      g.panel(x - 0.421, x + 0.419, 1.731, 2.606, -0.302, glazed);
      g.ledge(x - 0.479, x + 0.477, 1.161, 1.552, -0.364, -0.281, frame);
      rod(g.at(x - s * 0.483, 1.746, -0.241), g.at(x - s * 0.483, 2.063, -0.241), 0.029, terra, 6);
    }
    for (const x of [0.297, w - 0.286]) g.ledge(x - 0.035, x + 0.035, 1.038, spring, -0.541, 0.008, rock);
    g.ledge(0.28, w - 0.28, spring - 0.258, spring, -0.473, 0.012, shadow);
    g.ledge(0.256, w - 0.257, 0.161, 1.044, -0.141, 0.127, shadow);
    g.ledge(0.175, w - 0.175, 3.041, 3.226, -0.174, 0.128, frame);
    g.ledge(0.277, w - 0.276, 1.147, 1.63, -0.107, 0.064, frame);
    for (let j = 0; j < 6; j++) {
      const z = 1.039 - 0.149 * j,
        d = 0.416 * j;
      f.ledge(l + 0.197, r - 0.197, 0.122, z, d - 0.123, d + 0.428, dressed);
    }
    f.ledge(l + 0.274, r - 0.274, 0.124, 1.042, -1.025, -0.038, dressed);
    emitter(f.at(x, 3.869, -0.529), 2.62, 1.447, 0xffdda5, 3);
  }
}
function westGable(f, z) {
  const w = f.width,
    r = w - 2.34;
  // The return to the tower has a single deep arch above a square
  // opening. The gabled portal itself contains the full pair of arches.
  f.panel(0, 2.34, z, 1.022, 0, rock);
  reveal(f, 0.169, 2.172, 1.022, 3.577, { frame, plane: -0.656, depth: 1.819 });
  for (const x of [0, 2.172]) f.ledge(x, x + 0.169, z, 3.579, -0.624, 0.081, sandstone);
  f.ledge(0, 2.34, 3.561, 4.563, -0.663, 0.251, rock);
  arcade(f, 0, 2.34, 4.563, 6.289, attic, sandstone, rock, 0.686);
  const a = shift(f, -0.681);
  reveal(a, 0.275, 2.06, 4.562, 6.293, { frame, plane: -0.146 });
  fan(a, 1.17, 6.289, 0.89, -0.134, glazed);
  ring(f, 1.17, 6.289, 0.89, 0.193, 0.047);
  const g = shift(f, 0.124, 2.34, w);
  g.panel(0, r, z, 0.165, 0, rock);
  for (const [a, b] of [
    [0, 0.828],
    [r - 0.83, r],
  ])
    g.ledge(a, b, 0.164, lintel, -0.253, 0.015, rock);
  portal(g, 0.828 + (r - 1.658) * 0.25, (r - 1.658) * 0.5, true);
  portal(g, 0.828 + (r - 1.658) * 0.75, (r - 1.658) * 0.5, false);
  const width = (r - 1.795) / 3;
  g.panel(0, 0.895, lintel, attic, 0, red);
  g.panel(r - 0.9, r, lintel, attic, 0, red);
  for (let i = 0; i < 3; i++) {
    const x = 0.895 + width * (i + 0.5);
    stoneBay(g, x - width / 2, x + width / 2, lintel, attic, sill, 7.97, 0.66);
    rod(g.at(x - width * 0.33, 5.496, 0.172), g.at(x - width * 0.33, 8.628, 0.172), 0.093, terra, 7);
    g.ledge(x - 0.818, x + 0.818, 8.286, 8.935, -0.113, 0.139, sandstone);
    for (let j = -2; j <= 2; j++) g.panel(x + 0.267 * j - 0.094, x + 0.267 * j + 0.094, 8.417, 8.787, 0.149, rock);
  }
  for (const x of [0.16, r - 0.156]) {
    g.ledge(x - 0.17, x + 0.17, 0.144, attic + 0.193, -0.278, 0.179, rock);
    for (let i = 0; i < 19; i++)
      g.ledge(x - 0.19, x + 0.19, 0.35 + 0.443 * i, 0.58 + 0.443 * i, -0.064, 0.247, sandstone);
  }
  const peak = 12.264;
  g.wedge(0, r, attic, peak, 0, red);
  const top = g.at(r * 0.5, peak, 0.293);
  for (const x of [0, r]) {
    const t = g.at(x, attic, 0.293),
      back = g.at(x, attic, -6.875),
      ridge = g.at(r * 0.5, peak, -6.875);
    if (x === 0) quad(top, t, back, ridge, shingle);
    else quad(t, top, ridge, back, shingle);
    rod(t, top, 0.16, rock, 6);
    rod(g.at(x, attic + 0.17, 0.286), g.at(r * 0.5, peak + 0.172, 0.286), 0.11, sandstone, 6);
  }
  for (let j = -1; j <= 1; j++) {
    const x = r * 0.5 + j * 1.487;
    g.panel(x - 0.522, x + 0.522, 8.953, 9.568, 0.043, glazed);
    fan(g, x, 9.568, 0.522, 0.048, glazed);
    archBand(g, x, 9.568, 0.522, 0.173, 0.179, terra, 0.052);
    for (const s of pair)
      g.ledge(x + 0.519 * s - 0.062, x + 0.513 * s + 0.065, 8.943, 9.587, -0.061, 0.168, sandstone);
    g.panel(x - 0.039, x + 0.036, 8.984, 10.083, 0.097, frame);
    g.ledge(x - 0.72, x + 0.72, 8.822, 9.012, -0.074, 0.241, terra);
    g.ledge(x - 0.741, x + 0.746, 5.236, 5.482, -0.072, 0.232, terra);
  }
  for (let i = 0; i < 4; i++) archBand(g, r * 0.5 + (i - 1.5) * 0.626, 10.531, 0.248, 0.071, 0.079, terra);
  rod(g.at(r * 0.5, 12.039, 0.251), g.at(r * 0.5, 12.714, 0.251), 0.172, sandstone, 7, 0.054);
  abaci(shift(f, 0, 0, 2.34));
}
function turret(f, z) {
  const w = f.width,
    mid = f.at(w / 2, 0),
    t = Math.atan2(mid.y - 663.036, mid.x - 487.28);
  const theta = (t + 2 * Math.PI) % (2 * Math.PI);
  // Rounded southwest rooms. Narrow lights around the third floor drum
  // continue on the two returns above the hip of the adjoining house.
  const band = Math.round(((theta - 3.013) * 8) / Math.PI);
  const front = band >= -1 && band <= 6;
  base(f, z);
  // Three adjacent chords are replaced by one arched sandstone frame.
  if (theta < 2.58 || theta > 3.586) f.panel(0, w, 1.043, lintel, 0, red);
  if (theta > 2.59 && theta < 3.18) stoneBay(f, 0, w, lintel, attic, 5.419, 7.921, 0.889);
  else f.panel(0, w, lintel, attic, 0, red);
  if ((front && band % 2 === 0) || (theta > 2.61 && theta < 2.805) || (theta > 1.788 && theta < 2.043))
    stoneBay(f, 0, w, attic, 11.829, 9.264, 11.017, 0.798);
  else f.panel(0, w, attic, 11.829, 0, clay);
  for (const [h, d] of [
    [1.163, 0.136],
    [5.057, 0.128],
    [8.743, 0.183],
    [11.286, 0.116],
    [11.584, 0.184],
  ])
    f.ledge(-0.041, w + 0.048, h - 0.117, h, -0.194, d, sandstone);
}
function service(f, z, dormer) {
  const w = f.width;
  base(f, z);
  if (w < 1.466) {
    f.panel(0, w, 1.043, attic, 0, red);
  } else if (f.n.y > 0.94 && w > 19) {
    // The main north doorway is centred under the roof of the drive.
    f.panel(0, 2.498, 1.043, lintel, 0, red);
    reveal(f, 2.499, 5.329, 1.153, 4.106, { depth: 2.779, divisions: 3, frame, transom: 0.718, plane: -0.32 });
    f.panel(2.497, 5.331, 4.106, lintel, 0, red);
    f.panel(5.329, 7.211, 1.043, lintel, 0, red);
    for (let j = 0; j < 4; j++) {
      const a = 7.21 + ((w - 7.21) * j) / 4,
        b = 7.21 + ((w - 7.21) * (j + 1)) / 4;
      sash(f, a, b, 1.043, lintel, 1.874, 3.927, red, sandstone, { ratio: 0.411, jamb: true, head: true, frame });
    }
    sash(f, 0, 7.21, lintel, attic, 5.752, 7.798, red, rock, { ratio: 0.428, divisions: 2, frame });
    for (let j = 0; j < 5; j++)
      sash(
        f,
        7.21 + ((w - 7.21) * j) / 5,
        7.21 + ((w - 7.21) * (j + 1)) / 5,
        lintel,
        attic,
        5.532,
        7.624,
        red,
        sandstone,
        { ratio: 0.423, head: true, frame },
      );
  } else {
    const k = w > 10 ? 3 : w > 6.8 ? 2 : 1;
    for (let i = 0; i < k; i++) {
      const a = (w * i) / k,
        b = (w * (i + 1)) / k;
      sash(f, a, b, 1.043, lintel, 1.717, 4.052, red, sandstone, {
        ratio: k === 1 ? 0.526 : 0.631,
        divisions: w > 6.8 ? 2 : 1,
        head: true,
        frame,
        jamb: true,
      });
      sash(f, a, b, lintel, attic, 5.667, 7.882, red, sandstone, { ratio: 0.496, head: true, frame });
    }
  }
  if (dormer && w > 8) {
    const g = shift(f, 0.201, 0.5 * w - 2.021, 0.5 * w + 2.021);
    const c = g.width * 0.5;
    sash(g, 0, g.width, attic, 10.927, 9.112, 10.681, clay, rock, { frame, ratio: 0.463, head: true, jamb: true });
    g.wedge(0, g.width, 10.927, 12.327, 0, red);
    for (const x of [0, g.width]) {
      const a = g.at(x, 10.928, 0.183),
        b = g.at(c, 12.413, 0.18),
        u = g.at(x, 10.928, -3.949),
        v = g.at(c, 12.413, -3.949);
      rod(a, b, 0.145, sandstone, 6);
      if (x === 0) quad(b, a, u, v, shingle);
      else quad(a, b, v, u, shingle);
      quad(g.at(x, attic, 0.14), a, u, g.at(x, attic, -3.931), red);
    }
  }
  abaci(f);
}
export function clubhouse(f, z, h, p, id) {
  if (id === 359583) return turret(f, z);
  const w = f.width,
    x = f.o.x,
    y = f.o.y;
  if (f.n.x < -0.95 && w > 9) return westGable(f, z);
  if (f.n.x < -0.99 && w > 5.3 && w < 5.6) {
    base(f, z);
    stoneBay(f, 0, w, 1.043, lintel, 1.417, 4.012, 0.672, 3);
    stoneBay(f, 0, w, lintel, attic, 5.627, 8.034, 0.551, 2);
    for (const u of [0.142, w - 0.133]) f.ledge(u - 0.157, u + 0.159, 0.027, attic - 0.214, -0.111, 0.157, sandstone);
    abaci(f);
    return;
  }
  // Along the shared chord the circular brick drum already closes the
  // west corner. No openings in this hidden party wall.
  if (x >= 485.55 && x <= 490.142 && y < 666.14 && w < 1.131) {
    f.panel(0, w, z, attic, 0, red);
    return;
  }
  service(f, z, f.n.y < -0.95);
}
function towerArch() {
  const chord = segment([484.752, 661.672], [485.004, 664.783]),
    f = shift(chord, 0.334);
  const x = f.width * 0.5,
    l = x - 1.218,
    r = x + 1.218;
  const z = 1.418,
    h = 3.421;
  for (const [a, b] of [
    [0, l],
    [r, f.width],
  ])
    f.ledge(a, b, 1.042, lintel, -0.414, 0.023, red);
  arcade(f, l, r, z, h, lintel, sandstone, terra, 0.294);
  const g = shift(f, -0.281);
  reveal(g, l + 0.243, r - 0.242, z, h, {
    frame,
    plane: -0.068,
    depth: 1.781,
    transom: 0,
    divisions: 1,
    blind: false,
    sill: false,
  });
  f.ledge(l, r, 1.043, z, -0.391, 0.107, sandstone);
  f.ledge(l + 0.094, r - 0.099, h - 0.057, h + 0.068, -0.393, 0.065, frame);
  fan(g, x, h, 0.975, -0.038, glazed);
  fan(g, x, h, 0.978, -0.165, shadow);
  ring(f, x, h, 0.975, 0.272, 0.052);
  for (const k of [-1, 1]) f.ledge(x + k * 0.994 - 0.05, x + k * 0.994 + 0.051, z - 0.04, h, -0.271, 0.103, terra);
}
function drumCap() {
  towerArch();
  const p = (z) => v(487.282, 663.034, z);
  for (const [z, h, r, u, m] of [
    [8.605, 8.743, 2.914, 3.046, rock],
    [8.749, 8.871, 3.017, 3.104, terra],
    [8.872, 8.973, 3.104, 3.052, cornice],
    [11.52, 11.773, 3.079, 3.172, sandstone],
    [11.766, 11.891, 3.203, 3.223, cornice],
    [11.89, 12.292, 3.067, 2.604, shingle],
    [12.283, 15.212, 2.618, 0.119, shingle],
    [15.211, 15.312, 0.188, 0.084, cornice],
  ])
    rod(p(z), p(h), r, m, 24, u);
  for (let i = 0; i < 18; i++) {
    const a = (i * Math.PI) / 9,
      o = v(Math.cos(a), Math.sin(a));
    rod(p(12.284).add(o.scale(2.608)), p(15.148).add(o.scale(0.151)), 0.018, lead, 4);
  }
}
function stoneColumn(x, y, h) {
  B(x - 0.371, y - 0.37, 0.021, x + 0.372, y + 0.368, 1.044, rock);
  B(x - 0.427, y - 0.402, 0.898, x + 0.424, y + 0.402, 1.105, terra);
  for (const [a, b, r, t, m] of [
    [1.079, 1.271, 0.321, 0.273, sandstone],
    [1.269, h - 0.471, 0.269, 0.221, terra],
    [h - 0.483, h - 0.411, 0.259, 0.267, rock],
    [h - 0.412, h - 0.238, 0.266, 0.36, sandstone],
    [h - 0.266, h, 0.367, 0.406, terra],
  ])
    rod(v(x, y, a), v(x, y, b), r, m, 8, t);
  B(x - 0.391, y - 0.388, h - 0.144, x + 0.391, y + 0.395, h + 0.084, rock);
}
function stoneParapet(f, n, z) {
  const w = f.width;
  f.ledge(0, w, z, z + 0.12, -0.229, 0.044, sandstone);
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) * w) / n,
      d = w / (2 * n),
      r = d - 0.101;
    f.ledge(x - d, x - r, z + 0.083, z + 0.382, -0.232, 0.034, terra);
    f.ledge(x + r, x + d, z + 0.085, z + 0.381, -0.232, 0.034, terra);
    const p = (j, h) => f.at(x - r * Math.cos((j * Math.PI) / 7), z + 0.379 + r * Math.sin((j * Math.PI) / 7), h);
    for (let j = 0; j < 7; j++) {
      const a = p(j, 0.038),
        b = p(j + 1, 0.038);
      quad(b, a, v(a.x, a.y, z + 0.617), v(b.x, b.y, z + 0.617), sandstone);
      quad(a, b, p(j + 1, -0.221), p(j, -0.221), rock);
    }
  }
  f.ledge(-0.083, w + 0.081, z + 0.577, z + 0.673, -0.304, 0.063, rock);
}
function drive() {
  // Covered drive on the north. The lower arches are segmental, unlike
  // the round arcs of the principal west entrance.
  const x0 = 492.72,
    x1 = 499.26,
    y0 = 685.633,
    y1 = 693.554;
  for (const x of [x0, x1]) {
    for (const y of [686.782, 693.195]) for (const d of pair) stoneColumn(x + 0.297 * d, y, 3.711);
    const f = x === x0 ? segment([x, 686.748], [x, 693.198]) : segment([x, 693.198], [x, 686.748]);
    const c = f.width / 2;
    for (let j = 0; j < 18; j++) {
      const p = (i, h, d) => {
        const t = i / 9 - 1;
        return f.at(c + c * t, h ?? 3.593 + 0.803 * (1 - t * t), d);
      };
      quad(p(j + 1, null, 0.564), p(j, null, 0.564), p(j, 4.854, 0.564), p(j + 1, 4.854, 0.564), sandstone);
      quad(p(j, null, 0.564), p(j + 1, null, 0.564), p(j + 1, null, -0.562), p(j, null, -0.562), rock);
      quad(p(j, null, -0.562), p(j + 1, null, -0.562), p(j + 1, 4.854, -0.562), p(j, 4.854, -0.562), red);
      const a = p(j, null, 0.584),
        b = p(j + 1, null, 0.584);
      quad(b, a, a.add(Z.scale(0.263)), b.add(Z.scale(0.263)), j % 2 ? terra : rock);
    }
    stoneParapet(shift(f, 0.594), 14, 4.869);
  }
  B(x0 - 0.721, y0, 4.748, x1 + 0.719, y1 + 0.111, 4.912, rock);
  B(x0 - 0.38, y1 - 0.649, 3.691, x1 + 0.393, y1 + 0.061, 4.813, sandstone);
  B(x0 - 0.51, y0 - 0.227, 3.317, x1 + 0.343, y0 + 0.672, 4.807, rock);
  stoneParapet(segment([492.136, 693.651], [499.814, 693.651]), 16, 4.873);
  B(494.34, 687.225, 4.728, 497.53, 688.449, 4.787, lead);
  for (let i = 0; i < 6; i++) B(494.831, 685.52, 0.137, 500.437, 686.126 + i * 0.318, 1.174 - 0.163 * i, dressed);
  for (const x of [491.971, 499.831]) {
    B(x - 0.311, 693.104, 4.748, x + 0.311, 693.732, 5.617, sandstone);
    rod(v(x, 693.421, 5.561), v(x, 693.421, 5.843), 0.334, terra, 7, 0.091);
  }
  B(495.103, 689.642, 4.632, 495.688, 690.228, 4.757, lamp);
  emitter(v(495.369, 689.889, 4.544), 3.817, 2.459, 0xffd791, 4);
  const tar = new M(0x646060, 0.0214);
  const way = [
    [469.011, 685.719],
    [489.672, 686.737],
    [492.843, 687.928],
    [500.341, 688.416],
    [510.301, 688.629],
    [510.798, 697.54],
    [469.101, 692.487],
  ];
  plate(way, 0.178, tar);
}
function veranda() {
  // The Bloor porch and the low terrace east of the turret are below
  // the height at which the survey picks up the main house.
  B(489.264, 659.452, 0.026, 499.822, 662.899, 1.086, rock);
  B(489.132, 659.318, 1.004, 499.994, 662.903, 1.221, terra);
  for (let i = 0; i < 5; i++) stoneColumn(489.371 + i * 2.527, 659.782, 4.167);
  B(489.164, 659.171, 4.079, 500.221, 662.933, 4.457, sandstone);
  B(489.033, 659.099, 4.414, 500.274, 662.994, 4.553, cornice);
  for (let x = 489.128; x < 499.998; x += 0.29) B(x, 659.139, 4.495, x + 0.046, 662.844, 4.592, lead);
  for (let i = 0; i < 3; i++) B(490.618 + i * 2.744, 661.01, 4.05, 491.035 + i * 2.744, 661.323, 4.108, lamp);
  B(499.977, 659.478, 0.011, 515.393, 671.48, 0.796, rock);
  B(499.942, 659.42, 0.684, 515.397, 671.431, 0.915, dressed);
  const g = segment([515.3, 659.48], [499.96, 659.48]);
  const planters = [0, 6.617, 10.922, 15.34];
  for (let i = 0; i < 3; i++) {
    const a = planters[i],
      b = planters[i + 1];
    g.ledge(a, b, 0.916, 1.581, -0.482, 0.031, red);
    g.ledge(a - 0.078, b + 0.078, 1.562, 1.66, -0.531, 0.082, sandstone);
  }
  B(507.943, 659.52, 0.886, 515.337, 669.732, 3.488, red);
  B(507.781, 659.456, 3.487, 515.341, 669.66, 3.634, slate);
  for (const y of [661.407, 664.912, 667.623]) {
    B(507.749, y, 1.59, 507.956, y + 1.354, 2.762, lead);
    B(507.712, y - 0.033, 2.726, 507.979, y + 1.394, 2.863, sandstone);
  }
  B(509.647, 664.846, 3.571, 511.348, 666.822, 3.863, metal);
}
function gatepost(x, y) {
  B(x - 0.359, y - 0.355, 0.111, x + 0.354, y + 0.351, 1.311, sandstone);
  for (const z of [0.123, 0.331, 1.125, 1.359]) B(x - 0.442, y - 0.437, z, x + 0.446, y + 0.429, z + 0.136, terra);
  rod(v(x, y, 1.47), v(x, y, 1.881), 0.526, sandstone, 4, 0.094);
}
function grounds() {
  // The low iron fence and stone piers face St George. The high, capped
  // brick privacy wall wraps around the Bloor garden.
  for (const [a, b] of [
    [644.378, 655.021],
    [682.912, 686.674],
    [693.429, 695.087],
  ]) {
    B(474.069, a, 0.044, 474.487, b, 2.088, red);
    B(474.035, a, 1.983, 474.499, b, 2.142, rock);
    B(474.018, a, 2.107, 474.531, b, 2.24, terra);
    for (const y of [a, b]) gatepost(474.26, y);
  }
  B(474.24, 644.379, 0.037, 537.48, 644.76, 2.213, red);
  B(474.19, 644.312, 2.201, 537.616, 644.829, 2.311, terra);
  for (let x = 474.46; x < 537.14; x += 7.829) {
    B(x - 0.326, 644.24, 0.082, x + 0.304, 644.881, 2.416, red);
    B(x - 0.389, 644.16, 2.218, x + 0.377, 644.943, 2.516, sandstone);
  }
  for (const [a, b] of [
    [655.033, 667.088],
    [667.097, 679.271],
    [679.281, 682.919],
  ]) {
    B(474.063, a, 0.057, 474.463, b, 0.472, rock);
    B(474.006, a, 0.449, 474.521, b, 0.541, sandstone);
    for (const z of [0.577, 0.714, 1.313, 1.423]) rod(v(474.31, a, z), v(474.31, b, z), 0.023, gate, 5);
    const n = Math.round((b - a) / 0.512);
    for (let j = 0; j <= n; j++) {
      const y = a + ((b - a) * j) / n;
      rod(v(474.311, y, 0.531), v(474.311, y, 1.526), 0.022, gate, 5);
      if (j < n) {
        const u = v(474.313, y, 1.194),
          t = v(474.313, y + (b - a) / n, 0.731);
        rod(u, t, 0.026, gate, 4);
        rod(v(474.313, t.y, u.z), v(474.313, u.y, t.z), 0.025, gate, 4);
      }
    }
  }
  const f = segment([473.867, 685.943], [473.867, 686.808]);
  f.ledge(0.13, 0.71, 0.827, 1.096, -0.087, 0.061, frame);
  letters(f, '135', 0.41, 0.897, 0.39, 0.146, 0.076, dressed);
  B(481.014, 670.791, 0.057, 485.149, 675.737, 0.194, dressed);
  B(474.372, 672.024, 0.039, 481.019, 674.927, 0.171, dressed);
  for (const [a, b] of [
    [662.537, 671.829],
    [675.811, 684.029],
  ])
    place(v(481.476, a), v(0, 1), () => shrubs(0, b - a, 0.016, 0.161, 1.234));
  shrubs(486.035, 496.577, 657.812, 0.172, 1.123);
  shrubs(502.167, 518.843, 657.16, 0.156, 0.847);
  place(v(476.241, 663.111), v(0, 1), () => {
    shrubs(0, 7.251, 0.442, 0.097, 0.47);
    shrubs(12.615, 19.931, 0.561, 0.098, 0.641);
  });
  shrubs(476.071, 482.713, 684.371, 0.092, 0.779);
  shrubs(476.316, 483.221, 685.123, 0.107, 0.861);
  shrubs(480.164, 500.182, 694.239, 0.099, 0.812);
  // Private paved court and its east parking aisle (OSM way 62003380).
  const tar = new M(0x656162, 0.0214);
  plate(
    [
      [507.83, 707.2],
      [564.85, 707.39],
      [565.17, 644.9],
      [537.37, 644.81],
      [537.29, 661.32],
      [525.31, 661.29],
      [525.21, 680.22],
      [528.77, 680.24],
      [528.73, 689.07],
      [507.93, 689],
    ],
    0.127,
    tar,
  );
  for (const x of [537.681, 557.463])
    for (let i = 0; i < 19; i++) {
      const y = 646.319 + 2.786 * i;
      B(x, y, 0.119, x + 5.794, y + 0.064, 0.138, dressed);
    }
  for (let i = 0; i < 17; i++) B(512.913 + i * 2.779, 701.969, 0.122, 512.982 + i * 2.779, 706.893, 0.139, dressed);
  B(483.11, 685.711, 0.045, 511.635, 688.485, 0.157, tar);
}
export function clubRoof() {
  drumCap();
  hip(492.286, 673.543, 15.472, 22.46, attic, 12.187, 5.37, shingle);
  hip(507.041, 677.669, 25.328, 16.712, attic + 0.033, 12.19, 4.887, shingle);
  hip(521.012, 677.272, 8.119, 12.116, attic + 0.016, 10.963, 3.11, shingle);
  chimney(494.566, 663.219, 8.053, 13.105, red, 4, false, 'octagon');
  chimney(486.537, 682.743, 8.713, 11.682, clay, 3, true, 'octagon');
  chimney(507.788, 683.327, 8.877, 11.437, clay, 3, false, 'octagon');
  B(518.183, 674.578, 10.793, 523.016, 678.442, 11.281, lead);
  B(519.012, 675.573, 11.117, 520.047, 676.61, 11.69, slate);
  veranda();
  drive();
  grounds();
}
