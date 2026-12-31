// 710 Spadina Avenue, south of the concrete slab tower. The two planted
// containers and entrance number are documented at Apartments.com.
// 720 is a separate building. See north10/refs14 for photo references.
import {
  B,
  M,
  v,
  rod,
  panel,
  quad,
  tri,
  line,
  side,
  under,
  pull,
  flood,
  door,
  emitter,
  zinc,
  paint,
  brass,
  glass,
  glow,
  wall,
  stone,
  lead,
  iron,
  cream,
  ink,
  concrete,
  ash,
  oak,
  bronze,
} from '../spadina-link/detail.js';
const gold = new M(0xe8b967, 0.5),
  tessera = new M(0x33343b, 0.412),
  blueTile = new M(0x262a31, 0.479),
  marble = new M(0xd0c6b0, 0.378),
  silver = new M(0xa5afaf, 0.486),
  rubber = new M(0x201f23, 0.278);
function branches(x, sign) {
  const root = v(x, -0.95, 0.873),
    top = v(x, -0.95, 0.91);
  rod(v(x, -0.95, 0.181), root, 0.272, iron, 8, 0.433);
  rod(v(x, -0.95, 0.824), v(x, -0.95, 0.919), 0.459, tessera, 8);
  rod(root, top.add(v(0, 0, 0.013)), 0.413, wall.brown, 8);
  // Flowers on high, forked stems, with the shorter white blossom and
  // leaves spilling over the rim. The right and left planters face in.
  const stalks = [
    [-0.412, 0.08, 0.76],
    [-0.228, -0.05, 1.054],
    [0.164, 0.17, 0.961],
    [0.423, -0.083, 0.61],
    [0.036, -0.151, 1.171],
  ];
  for (const [u, d, h] of stalks) {
    const tip = root.add(v(u * sign, d, h));
    rod(root, tip, 0.014, paint.bronze, 4, 0.007);
    for (const k of [-1, 1]) {
      const a = root.add(tip.sub(root).scale(k < 0 ? 0.47 : 0.68)),
        b = a.add(v(sign * k * 0.141, 0.035 * k, 0.242));
      rod(a, b, 0.009, paint.bronze, 4, 0.005);
      for (const [p, r] of [
        [b, 0.071],
        [tip, 0.063],
        [b.add(v(-k * 0.037, 0, -0.088)), 0.049],
      ]) {
        const l = p.add(v(-r, 0, -0.033)),
          m = p.add(v(r, 0, -0.019));
        tri(l, m, p.add(v(-0.034, -0.032, r)), paint.yellow);
        tri(m, l, p.add(v(0.018, -0.052, -r)), paint.mango);
      }
    }
  }
  for (let j = 0; j < 15; j++) {
    const angle = (j * 2 * Math.PI) / 15;
    const dir = v(Math.cos(angle), Math.sin(angle), 0);
    const cross = v(-dir.y, dir.x, 0).scale(0.083);
    const mid = root.add(dir.scale(0.346)).add(v(0, 0, 0.247)),
      end = mid.add(dir.scale(0.215)).add(v(0, 0, -0.135));
    quad(root, mid.sub(cross), end, mid.add(cross), paint.bottle);
    quad(root, mid.add(cross), end, mid.sub(cross), paint.spruce);
    if (j % 2) continue;
    const bud = mid.add(v(0, 0, 0.036));
    for (const s of [-1, 1])
      tri(bud.add(v(-0.084, 0, 0)), bud.add(v(0.073, 0, 0.026)), bud.add(v(0, -0.061, 0.094 * s)), cream);
  }
}
function lobbyShell(w, c, h, skin, liner, base, flanks = false) {
  const a = c - 2.17,
    b = c + 2.17;
  for (const [l, r] of [
    [0, a],
    [b, w],
  ]) {
    if (flanks) {
      const lo = l + 0.31,
        hi = r - 0.31;
      panel(lo, hi, 2.687, 0.407, 2.702, marble);
      panel(lo, hi, 0.106, 0.405, 2.708, glass);
      under(lo, hi, 0.036, 2.713, 0.417, stone);
      under(lo, hi, 0.083, 2.713, 2.688, marble, true);
      B(l, 0, 0.102, lo, 2.764, base, tessera);
      B(hi, 0, 0.102, r, 2.764, base, tessera);
      B(lo, 0.001, 2.682, hi, 0.351, base, tessera);
      for (const x of [lo, (lo + hi) / 2, hi]) B(x - 0.037, 0.019, 0.411, x + 0.037, 0.182, 2.699, ink);
      for (const t of [0.401, 2.319, 2.641]) B(lo, 0.027, t, hi, 0.148, t + 0.061, ink);
      B(lo + 0.21, 0.76, 0.409, hi - 0.12, 1.324, 0.778, oak);
      B(lo + 0.12, 0.71, 0.777, hi - 0.07, 1.38, 0.824, brass);
      panel(lo + 0.031, hi - 0.031, 2.674, 1.942, 2.521, cream);
      B(lo + 0.39, 1.208, 2.616, hi - 0.39, 1.466, 2.697, glow);
    } else B(l, 0.001, 0.101, r, 0.414, base, skin);
    B(l, -0.027, 0.118, r, 0.143, 0.418, concrete);
  }
  B(a, -0.048, 0.102, b, 5.871, 0.196, liner);
  B(a, 0, h, b, 5.906, base, skin);
  side(a, 0.001, 5.853, 0.192, h, liner);
  side(b, 0.001, 5.853, 0.192, h, liner, true);
  panel(a, b, 5.839, 0.189, h, liner);
}
export function avenue710(w, base) {
  const c = w / 2,
    h = 3.051;
  lobbyShell(w, c, h, wall.grey, stone, base, true);
  for (const sign of [-1, 1]) {
    const x = c + sign * 2.157;
    B(x - 0.232, -0.177, 0.171, x + 0.232, 1.391, 3.544, ink);
    for (let j = 0; j < 24; j++)
      for (let i = 0; i < 4; i++) {
        const left = x - 0.228 + i * 0.114,
          z = 0.21 + j * 0.117;
        panel(left, left + 0.106, -0.182, z, z + 0.109, (j + i) % 2 ? tessera : blueTile);
      }
    branches(c + sign * 2.827, sign);
    for (const u of [x - sign * 0.017, c + sign * (c - 0.215)]) {
      B(u - 0.1, -0.233, 2.262, u + 0.1, 0.019, 2.812, ink);
      B(u - 0.068, -0.251, 2.312, u + 0.068, -0.212, 2.767, glow);
    }
    flood(c + sign * 0.989, 0.193, h - 0.053, 0.118);
  }
  B(c - 2.403, -0.253, 2.963, c + 2.403, 1.337, 3.58, ink);
  B(c - 2.466, -0.369, 3.563, c + 2.466, 0.309, 3.638, lead);
  for (const z of [3.014, 3.499]) panel(c - 2.329, c + 2.329, -0.256, z, z + 0.016, tessera);
  line('710', c, -0.27, 3.071, 1.201, 0.372, gold, 1, 0.029);
  // Paired glass entrance, fixed sidelights and a second set of doors.
  panel(c - 1.936, c + 1.936, 1.288, 0.201, h, glass);
  for (const x of [c - 1.91, c - 1.054, c, c + 1.054, c + 1.91])
    B(x - 0.038, 1.208, 0.196, x + 0.038, 1.325, h, iron);
  for (const z of [0.202, 2.521, 2.943]) B(c - 1.941, 1.209, z, c + 1.941, 1.311, z + 0.08, iron);
  for (const u of [c - 0.131, c + 0.131]) pull(u, 1.214, 1.052, silver, 0.631);
  B(c - 1.04, 1.193, 0.217, c + 1.04, 1.296, 0.391, zinc);
  const call = c - 2.585;
  B(call - 0.147, -0.113, 1.091, call + 0.142, 0.051, 1.626, zinc);
  panel(call - 0.111, call + 0.111, -0.118, 1.388, 1.574, ink);
  for (let i = -1; i < 2; i++)
    for (let j = 0; j < 4; j++) {
      const x = call + i * 0.064,
        y = 1.138 + j * 0.06;
      panel(x - 0.024, x + 0.024, -0.121, y, y + 0.041, iron);
    }
  // Small parcel-locker notice on the leaf, not an additional street sign.
  panel(c + 0.439, c + 0.797, 1.276, 1.468, 1.788, paint.white);
  panel(c + 0.454, c + 0.782, 1.27, 1.695, 1.758, paint.red);
  line('PARCELS', c + 0.617, 1.265, 1.576, 0.278, 0.052, paint.blue);
  panel(c + 0.474, c + 0.752, 1.268, 1.518, 1.543, paint.indigo);
  B(c - 1.261, -1.656, 0.185, c + 1.261, 3.716, 0.208, rubber);
  for (let j = 0; j < 29; j++)
    B(c - 1.191, -1.573 + j * 0.093, 0.207, c + 1.191, -1.552 + j * 0.093, 0.215, tessera);
  door(c, 3.796, 0.197, 2.13, 2.366, zinc);
  panel(c - 2.17, c + 2.17, 3.808, 2.52, h, glass);
  for (const [l, r] of [
    [c - 2.17, c - 1.068],
    [c + 1.068, c + 2.17],
  ])
    panel(l, r, 3.797, 0.202, 2.521, glass);
  B(c - 2.164, 4.233, 0.198, c - 0.656, 4.856, 2.207, iron);
  for (let j = 0; j < 6; j++)
    for (let i = 0; i < 5; i++) {
      const u = c - 2.134 + i * 0.29,
        t = 0.379 + j * 0.281;
      panel(u, u + 0.274, 4.22, t, t + 0.267, zinc);
      panel(u + 0.114, u + 0.223, 4.215, t + 0.119, t + 0.172, cream);
    }
  B(c + 0.12, 5.617, 0.193, c + 1.351, 5.798, 2.559, oak);
  B(c - 0.829, 1.667, h - 0.027, c + 0.883, 2.115, h + 0.005, glow);
  emitter(v(c, 0.222, h - 0.239), 7.1, 34, 0xffdfb5, 2);
}
export function avenue720(w, base) {
  const c = w / 2,
    h = 3.547;
  lobbyShell(w, c, h, concrete, marble, base);
  // Deep, squared-off concrete portal and recessed luminous ceiling,
  // with a thin bronze strip over the glazing rather than a metal awning.
  B(0.046, -0.659, h, w - 0.046, 0.417, base, concrete);
  B(0.009, -0.713, base - 0.115, w - 0.009, 0.114, base, ash);
  B(0.852, -0.671, h, w - 0.852, 0.019, h + 0.119, bronze);
  for (const x of [0.318, w - 0.318]) {
    B(x - 0.296, -0.531, 0.151, x + 0.296, 0.071, h, concrete);
    B(x - 0.324, -0.576, 0.147, x + 0.324, 0.033, 0.437, ash);
    for (const z of [1.257, 2.416, 3.412]) panel(x - 0.298, x + 0.298, -0.536, z, z + 0.019, ash);
  }
  line('720', c, -0.687, (h + base) / 2, 1.19, 0.407, bronze, 1, 0.032);
  for (const s of [-1, 1]) {
    const x = c + s * 2.174;
    B(x - 0.185, -0.214, 0.191, x + 0.185, 1.337, h, marble);
    for (const z of [1.017, 1.863, 2.709]) panel(x - 0.181, x + 0.181, -0.219, z, z + 0.014, stone);
    B(x - 0.189, -0.23, 0.192, x + 0.189, 1.33, 0.363, bronze);
  }
  panel(c - 2.012, c + 2.012, 1.288, 0.23, h, glass);
  for (const x of [c - 1.981, c - 1.037, c, c + 1.037, c + 1.981])
    B(x - 0.031, 1.226, 0.205, x + 0.031, 1.321, h, bronze);
  for (const z of [0.214, 2.628, h - 0.087]) B(c - 2.012, 1.212, z, c + 2.012, 1.31, z + 0.079, bronze);
  for (const s of [-1, 1]) {
    const x = c + s * 0.133;
    B(x - 0.022, 1.095, 0.845, x + 0.022, 1.144, 1.845, brass);
    for (const z of [0.938, 1.726]) B(x - 0.019, 1.101, z, x + 0.018, 1.291, z + 0.044, bronze);
  }
  B(c - 1.031, 1.209, 0.218, c + 1.031, 1.291, 0.417, bronze);
  // Recessed lift lobby at the rear with mirror panels on the left and
  // the concierge window and directory to the right of the blue runner.
  for (const [l, r] of [
    [c - 1.911, c - 0.543],
    [c - 0.419, c + 0.861],
  ]) {
    B(l, 5.62, 0.194, r, 5.843, 2.562, bronze);
    panel(l + 0.06, r - 0.056, 5.607, 0.229, 2.503, silver);
    B((l + r) / 2 - 0.016, 5.597, 0.223, (l + r) / 2 + 0.016, 5.619, 2.511, iron);
    B((l + r) / 2 - 0.101, 5.581, 2.634, (l + r) / 2 + 0.101, 5.861, 2.748, glow);
  }
  B(c - 1.893, 1.526, 0.199, c - 1.574, 1.913, h, marble);
  for (let j = 0; j < 4; j++) {
    const a = 1.91 + j * 0.94;
    side(c - 2.147, a, a + 0.912, 0.39, 2.924, silver);
    side(c - 2.139, a, a + 0.912, 0.39, 2.924, glass);
    B(c - 2.17, a, 0.271, c - 2.126, a + 0.019, 2.961, brass);
  }
  B(c + 0.847, 3.279, 0.197, c + 2.177, 4.151, 1.192, marble);
  B(c + 0.752, 3.117, 1.187, c + 2.173, 4.223, 1.268, stone);
  B(c + 0.797, 4.514, 0.172, c + 2.181, 5.837, h, oak);
  // The illuminated directory faces the street. The second board
  // sits over the concierge pass-through, inside the vestibule.
  for(const u of [c+.986,c+1.728])B(u,4.369,1.277,u+.361,4.531,2.143,bronze);
  B(c+.876,3.914,2.344,c+2.048,4.1,2.382,glow);
  B(c+1.016,3.289,1.265,c+1.423,3.512,1.357,ink);
  B(c+1.094,3.346,1.335,c+1.297,3.414,1.561,silver);
  panel(c+1.125,c+1.269,3.342,1.375,1.521,blueTile);
  B(c-1.994,5.472,2.807,c+.926,5.84,2.968,bronze);
  B(c-1.926,5.452,2.768,c+.876,5.616,2.822,glow);
  panel(c + 0.874, c + 2.164, 3.8, 1.268, 2.387, glass);
  for (const x of [c + 0.829, c + 2.13]) B(x - 0.04, 3.78, 1.255, x + 0.04, 4.562, 2.429, bronze);
  B(c + 0.777, 3.782, 2.374, c + 2.171, 4.556, 2.48, bronze);
  B(c + 1.189, 1.07, 1.08, c + 1.823, 1.251, 2.224, bronze);
  panel(c + 1.228, c + 1.785, 1.061, 1.138, 2.166, ink);
  for (let j = 0; j < 10; j++)
    panel(c + 1.261, c + 1.736, 1.054, 1.569 + j * 0.059, 1.591 + j * 0.059, cream);
  B(c + 1.323, 1.011, 1.176, c + 1.663, 1.081, 1.488, silver);
  panel(c + 1.365, c + 1.629, 1.003, 1.216, 1.416, iron);
  B(c - 1.032, 0.106, 0.195, c + 1.032, 5.451, 0.207, paint.indigo);
  for (const x of [c - 0.978, c + 0.96]) B(x, 0.111, 0.207, x + 0.019, 5.418, 0.209, paint.blue);
  for (const [a, b] of [
    [0.111, 1.077],
    [1.418, 3.384],
    [3.56, 5.497],
  ]) {
    B(c - 1.239, a, h - 0.062, c + 1.239, b, h + 0.008, stone);
    under(c - 1.172, c + 1.172, a + 0.064, b - 0.064, h - 0.067, glow, true);
  }
  emitter(v(c, 1.601, h - 0.329), 7.1, 34, 0xffdfb5, 2);
}
// 710, VID_20260422_154533_001 at 398s. Six full-width balcony slabs on
// the short east end. The side lights are from VID_20260319_210817_002,
// 1283s. The west face and south return use the opposite wall's openings.
const roman = new M(0x56403d, 0.0215),
  buff = new M(0xab947a, 0.0215),
  frost = new M(0x475360, -8),
  smoke = new M(0x44474f, 0.37911);
function return710(w, h, base, sideIndex) {
  const pitch = (h - base) / 6;
  if (w < 5) {
    panel(0, w, 0, 0.082, h, buff);
    return;
  }
  const north = sideIndex === 1;
  // The visible north-east bay has two bedroom pairs and two narrow
  // bathroom shafts, not the balcony procession formerly on this wall.
  const openings = [
    [2.38, 4.11],
    [4.763, 5.313],
    [6.032, 7.284],
    [7.347, 8.728],
    [9.264, 10.886],
    [12.77, 13.313],
    [14.05, 15.317],
    [15.379, 16.807],
    [18.465, 20.11],
    [21.064, 21.61],
    [22.28, 23.611],
    [23.675, 25.08],
    [27.86, 29.18],
    [29.248, 30.49],
    [31.012, 31.572],
    [32.62, 34.332],
  ];
  for (let j = -1; j < 6; j++) {
    const z = j < 0 ? 0.071 : base + pitch * j,
      t = j < 0 ? base : z + pitch;
    const s = z + (j < 0 ? 1.428 : 0.841),
      a = t - (j < 0 ? 0.722 : 0.374);
    panel(0, w, 0, z, s, j < 0 ? roman : buff);
    panel(0, w, 0, a, t, buff);
    let end = 0;
    for (const [u, r] of openings) {
      if (r > w - 0.114) break;
      if (j < 0 && u > 12) break;
      const x = north ? u : w - r,
        b = north ? r : w - u;
      panel(north ? end : w - u, north ? x : w - end, 0, s, a, buff);
      panel(x, b, 1.26, s, a, smoke);
      under(x, b, -0.051, 1.31, s, ash);
      under(x, b, 0.006, 1.31, a, lead, true);
      side(x, 0, 1.31, s, a, lead);
      side(b, 0, 1.31, s, a, lead, true);
      panel(x, b, 0.107, s, a, glass);
      for (const p of [x, b - 0.033]) panel(p, p + 0.033, 0.081, s, a, ink);
      if (b - x > 1.45) panel(x, b, 0.083, s + 0.292, s + 0.332, ink);
      end = r;
    }
    panel(north ? end : 0, north ? w : w - end, 0, s, a, buff);
  }
  B(0, -0.062, base - 0.196, w, 0.006, base, stone);
  B(0, -0.047, h - 0.093, w, 0.017, h, ash);
}
export function avenue710Walls(w, i, h, base) {
  if (i === 1 || i === 8 || w < 3) {
    return710(w, h, base, i);
    return;
  }
  const pitch = (h - base) / 6,
    c = w / 2;
  if (i === 4) avenue710(w, base);
  else {
    panel(0, w, 0, 0.081, base, buff);
    B(0.65, -0.063, 0.122, 2.44, 0.04, 2.758, ink);
    panel(0.741, 2.363, -0.072, 0.183, 2.664, zinc);
  }
  const setback = i === 4 ? 1.288 : 0.84;
  const railY = -setback + 0.065;
  for (let j = 0; j < 6; j++) {
    const z = base + pitch * j,
      t = z + pitch;
    // One lobby serving both sides. Each balcony has a tall light at the
    // centre divide, a thin post, and a wide pair of panes beyond.
    B(0.147, -setback, z - 0.151, w - 0.147, 0.21, z + 0.064, stone);
    B(0.18, -setback + 0.046, z + 0.062, w - 0.18, 0.19, z + 0.083, ash);
    B(c - 0.027, -setback + 0.31, z + 0.067, c + 0.027, 0.06, t - 0.15, iron);
    for (const s of [-1, 1]) {
      const l = s < 0 ? 0.994 : c + 0.814,
        r = s < 0 ? c - 0.814 : w - 0.994;
      const split = s < 0 ? r - 0.734 : l + 0.734,
        post = s < 0 ? (l + split) / 2 : (r + split) / 2;
      const f = s < 0 ? 0 : c,
        g = s < 0 ? c : w;
      const winL = s < 0 ? l : split,
        winR = s < 0 ? split : r;
      const bot = z + 0.067,
        top = t - 0.41;
      panel(f, l, 0, z, t, roman);
      panel(r, g, 0, z, t, roman);
      panel(l, r, 0, top, t, roman);
      panel(winL, winR, 0, bot, z + 0.764, roman);
      panel(l, r, 0.108, bot, top, glass);
      panel(l, r, 2.067, bot, top, smoke);
      side(l, 0, 2.081, bot, top, iron);
      side(r, 0, 2.081, bot, top, iron, true);
      under(l, r, 0.02, 2.11, bot, lead);
      under(l, r, 0.02, 2.11, top, ash, true);
      B(winL, -0.058, z + 0.738, winR, 0.187, z + 0.807, ink);
      for (const p of [l, split, post, r])
        B(p - 0.037, -0.016, p === post ? z + 0.776 : bot, p + 0.037, 0.164, top, ink);
      B(l, -0.041, top - 0.071, r, 0.118, top, ink);
      B(split - s * 0.123, -0.047, z + 0.961, split - s * 0.123 + 0.028, 0.073, z + 1.181, silver);
    }
    for (let n = 0; n < 10; n++) {
      const x = 0.198 + (n * (w - 0.396)) / 10,
        r = 0.198 + ((n + 1) * (w - 0.396)) / 10;
      panel(x + 0.012, r - 0.012, railY, z + 0.156, z + 0.941, frost);
      B(x - 0.014, railY - 0.023, z + 0.077, x + 0.014, railY + 0.036, z + 1.062, iron);
    }
    for (const x of [0.198, w - 0.198]) {
      side(x, railY, -0.013, z + 0.152, z + 0.941, frost, x < c);
      B(x - 0.017, railY, z + 1.036, x + 0.018, -0.027, z + 1.079, ink);
    }
    for (const a of [0.127, 0.927, 1.035])
      B(0.183, railY - 0.022, z + a, w - 0.183, railY + 0.028, z + a + 0.041, ink);
  }
  B(0.121, -setback, h - 0.277, w - 0.121, 0.055, h, stone);
  B(0.091, -setback - 0.021, h - 0.05, w - 0.098, 0.092, h + 0.014, iron);
}
