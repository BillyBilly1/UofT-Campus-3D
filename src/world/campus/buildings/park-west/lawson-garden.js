// 2026 Trinity aerial and RDHA court photographs. The campus survey
// already supplies the diagonal path and the axis to the residence door.
import { B, M, v, rod, tri, quad, plate, place, pair, ash, metal, light, lamp, emitter } from '../park-east/common.js';

const soil = new M(0x584735, 0.0217),
  blade = new M(0x556f3d, 0.0217),
  straw = new M(0x86934d, 0.0217),
  pink = new M(0xbe7777, 0.0217),
  ochre = new M(0xd8a855, 0.0217),
  leaf = new M(0x51703e, 0.0217),
  sand = new M(0xbeb7aa, 0.0214),
  wood = new M(0x94633f, 0.0218),
  rail = new M(0x665745, 0.37);
// Beds follow curving drifts in the finished garden. One coarse height
// field closes the soil, then groups of four blades and flower heads sit
// above it along the two diagonal walks. Nothing grows onto the paving.
const fern = new M(0x42582c, 0.0217),
  groundleaf = new M(0x65733d, 0.0217),
  maroon = new M(0x764c45, 0.0217);
function grass(p, h, t, seed) {
  const u = v(0.221 * Math.cos(seed), 0.218 * Math.sin(seed)),
    b = v(-u.y * 0.84, u.x * 0.84);
  const q = p.add(v(u.y * 0.514, u.x * 0.313, h));
  const r = p.add(v(u.x * 0.812, -u.y * 0.716, h * 0.754));
  tri(p.add(u), p.sub(u), q, blade);
  tri(p.sub(u), p.add(u), q, fern);
  tri(p.add(b), p.sub(b), r, straw);
  tri(p.sub(b), p.add(b), r, blade);
  if (t) {
    const a = q.add(u.scale(0.406)),
      c = q.sub(u.scale(0.39)),
      l = q.add(b.scale(0.429)),
      e = q.add(v(0, 0, 0.095));
    tri(a, e, l, t);
    tri(l, e, c, t);
    tri(c, e, a, t);
  }
}
function bed(poly) {
  const xs = poly.map((r) => r[0]),
    ys = poly.map((r) => r[1]);
  function inside(x, y) {
    let b = poly.at(-1),
      inBed = false;
    for (const a of poly) {
      if (a[1] > y !== b[1] > y && x < a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1])) inBed = !inBed;
      b = a;
    }
    return inBed;
  }
  const step = 0.669,
    top = Math.max(...ys),
    end = Math.max(...xs);
  for (let a = Math.min(...xs); a < end; a += step)
    for (let b = Math.min(...ys); b < top; b += step) {
      const phase = a * 1.643 + b * 1.149;
      const x = a + 0.179 * Math.sin(phase * 8),
        y = b + 0.157 * Math.cos(phase * 19);
      if (!inside(x, y)) continue;
      const shade = Math.sin(x * 0.793 + y * 0.381) + 0.516 * Math.sin(y * 1.8 - x * 0.682);
      const density = 0.464 + 0.352 * Math.sin(0.533 * x - 0.994 * y) + 0.207 * Math.sin(x * 1.37 + y * 0.465);
      const h = 0.107 + 0.333 * density + 0.046 * Math.cos(phase * 8.371);
      const centre = v(x, y, 0.158 + h);
      const mat = shade > 0.986 ? maroon : shade < -0.165 ? blade : groundleaf;
      let last;
      for (let i = 0; i <= 5; i++) {
        const angle = (i * 2 * Math.PI) / 5 + phase;
        const q = v(x + 0.552 * Math.cos(angle), y + 0.556 * Math.sin(angle), 0.144);
        if (last) tri(centre, last, q, mat);
        last = q;
      }
      if (density > 0.25)
        grass(
          centre.sub(v(0, 0, h * 0.419)),
          0.273 + 0.386 * density,
          shade > 0.173 ? pink : shade < -0.796 ? ochre : null,
          phase * 7,
        );
      if (density > 0.68) grass(centre.add(v(0.137, 0.189, -h * 0.579)), 0.622, shade > 0.24 ? pink : null, phase * 5);
    }
}
function bench() {
  for (const x of [-0.777, 0.777]) {
    B(x - 0.073, -0.218, 0.156, x + 0.081, 0.207, 0.561, light);
    B(x - 0.071, -0.259, 0.47, x + 0.082, -0.186, 1.137, light);
    B(x - 0.092, -0.271, 0.51, x + 0.097, 0.296, 0.577, ash);
  }
  for (let i = 0; i < 5; i++) B(-1.048, -0.209 + i * 0.102, 0.566, 1.048, -0.117 + i * 0.102, 0.622, wood);
  for (let j = 0; j < 3; j++) B(-1.048, -0.216, 0.71 + j * 0.13, 1.048, -0.176, 0.817 + j * 0.13, wood);
}
function gardens() {
  // Planting stays on ways 1567164509–12 to leave the cross routes,
  // bench locations and hardstanding around each door unobstructed.
  const west = [
    [676.12, 394.1],
    [712.79, 393.77],
    [712.74, 385.5],
    [712.15, 384.1],
    [691.3, 371.79],
    [690.43, 371.83],
    [676.2, 383.55],
  ];
  const middle = [
    [712.06, 381.53],
    [712.69, 381.41],
    [712.84, 365.37],
    [711.55, 363.95],
    [700.87, 363.85],
    [693.01, 369.67],
  ];
  const small = [
    [695.88, 363.9],
    [682.6, 363.83],
    [682.57, 364.52],
    [689.86, 368.83],
    [690.43, 368.94],
  ];
  const east = [
    [717.64, 396.56],
    [717.65, 388.32],
    [718.68, 388],
    [727.73, 391.66],
    [737.17, 392.68],
    [746.49, 391.47],
    [751.9, 391.56],
    [753.24, 392.25],
    [753.27, 396.29],
  ];
  for (const ring of [west, middle, small, east]) {
    plate(ring, 0.147, soil);
    bed(ring);
  }
  // Thin gravel skirt against the dark weep course, and the pale
  // concrete walk connecting the three entrances on the garden side.
  B(676.118, 393.145, 0.103, 712.81, 394.17, 0.184, ash);
  B(717.61, 395.562, 0.114, 752.944, 396.57, 0.186, ash);
  for (const [x, u, y, t] of [
    [676.6, 690.65, 362.1, 370.36],
    [690.65, 715.33, 370.36, 384.85],
    [700.62, 690.65, 362.13, 370.36],
    [690.65, 674.95, 370.36, 383.3],
  ]) {
    const n = Math.hypot(u - x, t - y),
      dx = (0.952 * (t - y)) / n,
      dy = (-0.952 * (u - x)) / n;
    const z = x === 690.65 ? 0.181 : 0.177;
    const a = v(x + dx, y + dy, z),
      b = v(u + dx, t + dy, z),
      d = v(-2 * dx, -2 * dy, 0);
    quad(a, b, b.add(d), a.add(d), sand);
  }
  B(712.783, 385.171, 0.084, 717.691, 396.747, 0.173, sand);
  B(712.832, 365.071, 0.089, 717.586, 383.723, 0.172, sand);
  B(673.188, 366.128, 0.064, 676.218, 394.251, 0.172, sand);
  for (const [x, y, dx, dy] of [
    [713.424, 390.361, 0, -1],
    [717.102, 368.991, 0, 1],
    [717.081, 372.503, 0, 1],
    [717.111, 380.234, 0, 1],
  ]) {
    place(v(x, y), v(dx, dy).unit(), bench);
  }
  for (const [x, y] of [
    [690.261, 372.117],
    [712.174, 385.31],
    [718.66, 389.388],
    [713.226, 382.09],
    [701.084, 364.227],
    [688.271, 367.528],
    [721.64, 390.794],
    [681.728, 380.232],
    [730.121, 392.646],
    [740.312, 392.763],
    [708.87, 363.917],
    [677.195, 384.046],
  ]) {
    B(x - 0.081, y - 0.071, 0.134, x + 0.084, y + 0.07, 0.817, metal);
    B(x - 0.084, y - 0.086, 0.803, x + 0.088, y + 0.081, 0.871, lamp);
    B(x - 0.098, y - 0.079, 0.863, x + 0.093, y + 0.071, 0.919, rail);
    emitter(v(x, y, 0.857), 2.8, 1.054, 0xffe7b3, 3);
  }
  B(630.067, 379.396, 0.089, 653.999, 401.742, 0.163, sand);
  B(632.014, 383.467, 0.127, 648.818, 398.611, 0.172, new M(0x63803f, 0.0217));
  for (const x of [634.394, 639.644]) place(v(x, 381.473), v(1, 0), bench);
  for (const y of [386.079, 392.421, 396.763]) place(v(650.216, y), v(0, 1), bench);
  B(649.514, 367.824, 0.066, 654.317, 397.687, 0.164, sand);
  B(601.339, 398.793, 0.038, 632.164, 401.668, 0.174, sand);
  B(617.13, 393.491, 0.057, 625.446, 411.718, 0.163, sand);
  // Garden in the north roof. Square-edged beds sit on both sides of
  // the central paved aisle. This rooftop is not part of the walk mesh.
  for (const [x, u, y, t, z] of [
    [674.138, 711.939, 395.271, 409.971, 15.77],
    [716.619, 751.933, 397.117, 410.311, 14.467],
  ]) {
    B(x - 0.436, y - 0.394, z - 0.027, u + 0.354, t + 0.104, z + 0.137, sand);
    const c = (y + t) / 2;
    for (let j = 0; j < 11; j++) {
      const a = x + 0.59 + (j * (u - x - 0.677)) / 11,
        b = a + (u - x - 0.677) / 11 - 0.396;
      for (const s of pair) {
        const l = s < 0 ? y + 0.604 : c + 0.815,
          r = s < 0 ? c - 0.814 : t - 0.614;
        B(a, l, z + 0.108, b, r, z + 0.457, soil);
        B(a - 0.044, l - 0.074, z + 0.105, b + 0.039, l + 0.061, z + 0.539, rail);
        B(a - 0.051, r - 0.067, z + 0.11, b + 0.03, r + 0.057, z + 0.531, rail);
        for (let i = 0; i < 6; i++) {
          const y0 = l + 0.338 + ((r - l - 0.628) * i) / 6;
          const h = z + 0.689 + 0.274 * Math.sin(i * 3.773 + j);
          const q = v((a + b) / 2, y0, h);
          tri(v(a, y0 - 0.357, z + 0.449), v(b, y0 - 0.37, z + 0.462), q, i % 2 ? straw : blade);
          tri(v(a, y0 + 0.389, z + 0.462), v(a, y0 - 0.357, z + 0.449), q, leaf);
          tri(v(b, y0 + 0.382, z + 0.449), v(a, y0 + 0.389, z + 0.462), q, blade);
          tri(v(b, y0 - 0.37, z + 0.462), v(b, y0 + 0.382, z + 0.449), q, leaf);
        }
      }
    }
    for (const w of [x - 0.521, u + 0.382])
      B(w - 0.133, y - 0.219, z - 0.043, w + 0.115, t + 0.214, z + 0.921, stoneTrim);
    for (const w of [y - 0.314, t + 0.209])
      B(x - 0.611, w - 0.126, z - 0.02, u + 0.438, w + 0.133, z + 0.941, stoneTrim);
  }
}
const stoneTrim = new M(0xbaa997, 0.0216);
function roofArray(x, y, u, n, z) {
  const pitch = 1.864,
    cols = Math.ceil((u - x) / 1.494),
    glass = new M(0x344b65, 0.391);
  for (let j = 0; j < n; j++) {
    const t = y + j * pitch;
    const a = v(x, t, z + 0.227),
      b = v(u, t, z + 0.227),
      c = v(u, t + 1.622, z + 0.671),
      d = v(x, t + 1.622, z + 0.671);
    quad(a, b, c, d, glass);
    quad(d, c, b, a, metal);
    for (let k = 0; k <= cols; k++) {
      const p = v(x + ((u - x) * k) / cols, t, z + 0.242);
      rod(p, p.add(v(0, 1.629, 0.441)), 0.017, light, 4);
    }
    B(x, t + 1.552, z - 0.013, u, t + 1.617, z + 0.632, metal);
  }
}
export function lawsonLandscape() {
  gardens();
  roofArray(602.708, 403.197, 647.962, 7, 15.773);
  roofArray(656.563, 375.918, 668.844, 15, 15.773);
  B(649.184, 406.347, 15.755, 656.771, 414.719, 17.348, stoneTrim);
  B(649.109, 406.292, 17.334, 656.871, 414.802, 17.522, metal);
  for (let j = 0; j < 4; j++) {
    const x = 649.81 + 1.741 * j;
    B(x, 406.216, 16.061, x + 1.277, 406.354, 16.989, metal);
    for (let t = 16.138; t < 16.941; t += 0.139) B(x, 406.141, t, x + 1.277, 406.249, t + 0.042, ash);
  }
}
