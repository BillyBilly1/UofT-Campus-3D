// Madison, OMB MM160011 pp. 53–100. Keyed to the actual projection index,
// then to a single opening on that plane. The salt-and-pepper limestone,
// sandstone belt and painted bays are relief, never a solid sheet over
// a glazed storey. Tenancies, dimensions and interior fittings inferred.
import {
  B,
  v,
  rod,
  panel,
  quad,
  tri,
  archCourse,
  band,
  sill,
  stone,
  cream,
  white,
  redbrick,
  shingles,
  plum,
  copper,
  moss,
  bronze,
  timber,
  iron,
  brass,
  soot, lead,
} from './parts.js';
import { bracket, coursedPlinth, hood } from './joinery.js';
import { railing } from './verandah.js';
import { madison } from './madison.js';
import { brickPorch } from './madison-return.js';
function rock(l, r, z, h) {
  if (r - l < 0.112 || h - z < 0.158) return;
  // Alternating stretcher/half-course joints in the rough-faced dado.
  const n = Math.max(1, Math.round((h - z) / 0.318));
  for (let j = 0; j < n; j++) {
    const low = z + (j * (h - z)) / n,
      high = z + ((j + 1) * (h - z)) / n;
    let a = l;
    while (a < r - 0.031) {
      const b = Math.min(r, a + (a === l && j & 1 ? 0.417 : 0.862));
      panel(a + 0.009, b - 0.008, -0.035, low + 0.009, high - 0.009, stone);
      a = b;
    }
  }
}
function fascia(l, r, z, w, t) {
  B(l - 0.042, -w, z - 0.172, r + 0.041, 0.031, z - 0.009, t);
  B(l - 0.091, -w - 0.054, z - 0.057, r + 0.096, 0.052, z + 0.021, sill);
  for (const u of [l + 0.114, r - 0.114]) bracket(u, -0.05, z - 0.147, 0.151, w - 0.023, t);
}
function shade(l, r, d, z, t, skin) {
  if (r - l < 1.1) return;
  const h = z + Math.min(0.72, (r - l) * 0.196),
    x = 0.5 * (l + r);
  quad(v(l, -d, z), v(r, -d, z), v(r - 0.33, 0.025, h), v(l + 0.33, 0.025, h), skin);
  for (const [u, s] of [
    [l, 1],
    [r, -1],
  ])
    tri(v(u, -d, z), v(u + 0.33 * s, 0.025, h), v(u, 0.037, z), skin);
  B(l, -d - 0.033, z - 0.115, r, -d + 0.089, z + 0.028, t);
  for (const u of [l + 0.093, r - 0.093]) B(u - 0.051, -d + 0.022, z - 0.102, u + 0.051, 0.035, z + 0.017, t);
}
function field(l, r, z, h, t) {
  if (r - l < 0.262 || h - z < 0.218) return;
  panel(l, r, -0.079, z, h, t);
  for (const u of [l + 0.041, r - 0.041]) B(u - 0.034, -0.127, z, u + 0.034, 0.016, h, t);
  for (const q of [z, h - 0.055]) B(l, -0.145, q, r, 0.046, q + 0.059, t);
  const n = Math.max(1, Math.round((r - l) / 0.584));
  for (let j = 0; j < n; j++) {
    const a = l + ((r - l) * j) / n,
      b = a + (r - l) / n;
    panel(a + 0.103, b - 0.103, -0.088, z + 0.083, h - 0.077, bronze);
    if (b - a > 0.29) panel(a + 0.132, b - 0.132, -0.099, z + 0.109, h - 0.109, t);
  }
}
function tracery(x, y, z, r, t) {
  // Three small leaded diamonds inside the existing transom.
  for (let i = -1; i <= 1; i++) {
    const u = x + 0.552 * r * i;
    for (const s of [-1, 1])
      for (const f of [-1, 1]) {
        const a = v(u, y, z + 0.143 * s),
          b = v(u + f * 0.219 * r, y, z);
        quad(a, b, b.add(v(0.016, 0, 0.012)), a.add(v(0.016, 0, 0.012)), t);
      }
  }
}
export function inventoryWall(id, r, z, step, h, t) {
  if (!madison[id]) return;
  const w = r.w,
    p = r.ordinal,
    key = r.cells,
    b = z + step,
    dx = w / key.length,
    note = madison[id][6];
  const stoneBase = note.includes('stone base');
  const tudor = note.includes('timber gable') || note.includes('stucco');
  const arcade = note.includes('brick arch') || note.includes('arcade') || note.includes('brick heads');
  const column = note.includes('Tuscan');
  const warm = [
    357086, 357104, 359830, 359848, 357110, 357172, 357419, 356985, 359854, 356967, 359828, 357054,
  ].includes(id);
  for (let i = 0; i < key.length; i++) {
    const c = key[i],
      x = dx * (i + 0.5),
      L = dx * i,
      R = L + dx;
    const door = 'apd'.includes(c),
      bay = c === 'b' && dx > 1.79;
    const half = door
      ? Math.min(0.645, dx * 0.37)
      : bay
        ? Math.min(1.51, dx * 0.445)
        : Math.min(dx * 0.406, c === 's' || c === 'h' ? 0.573 : c === 'w' ? 0.917 : 1.21);
    const l = x - half,
      u = x + half;
    const top = door ? z + Math.min(step - 0.28, 2.54) : z + step * (c === 't' ? 0.868 : 0.793);
    if (c === 'r'||(id===359828&&p===2&&i===1)||(id===359830&&p===1&&i===1)||
        (id===357518&&p===0&&i>=2)||(id===359971&&p===1&&!i))continue;
    if (stoneBase) {
      for (const [a, e] of [
        [L, l - 0.054],
        [u + 0.054, R],
      ])
        rock(a, e, z + 0.011, b - 0.222);
      if (!door && !bay) rock(l - 0.056, u + 0.056, z + 0.011, z + step * 0.183 - 0.139);
    }
    if (door) {
      if (id===356968||brickPorch(id, p)) continue;
      if (c === 'a' && (arcade || warm || id === 357257 || id === 359831 || id === 357080)) {
        for (const a of [l - 0.116, u + 0.116]) {
          B(a - 0.113, -0.187, z, a + 0.113, 0.034, top, warm ? plum : band);
          B(a - 0.142, -0.221, top - 0.118, a + 0.142, 0.031, top + 0.016, warm ? redbrick : sill);
          B(a - 0.143, -0.216, z, a + 0.143, 0.031, z + 0.232, stone);
        }
        // The fanlight already supplies a continuous voussoir course and hood.
      }
      if (
        column ||
        [
          357010, 357308, 359826, 359857, 359903, 357257, 359854, 357110, 357172, 357141, 357168, 357207,
          357384, 357189,
        ].includes(id)
      ) {
        const m = column || [357384, 357308, 357168, 357207].includes(id) ? white : t;
        for (const a of [l - 0.113, u + 0.113]) {
          B(a - 0.08, -0.139, z, a + 0.08, 0.037, top, m);
          B(a - 0.129, -0.183, z, a + 0.129, 0.063, z + 0.296, stone);
          B(a - 0.111, -0.155, top - 0.173, a + 0.111, 0.079, top, m);
        }
        if (c !== 'a') B(l - 0.246, -0.219, top, u + 0.246, 0.068, top + 0.128, m);
      }
      if ([357424, 357275, 357091, 358052, 359849].includes(id)) {
        const y = id === 358052 ? -0.703 : -0.518;
        B(l - 0.101, y, top + 0.047, u + 0.101, 0.102, top + 0.127, bronze);
        for (const a of [l - 0.044, u + 0.044])
          rod(v(a, y + 0.029, top + 0.109), v(a, 0.01, top + 0.46), 0.018, iron, 4);
        B(l - 0.142, -0.183, z + 1.103, l + 0.006, 0.037, z + 1.466, iron);
        for (let k = 0; k < 4; k++)
          panel(l - 0.116, l - 0.026, -0.189, z + 1.145 + k * 0.062, z + 1.168 + k * 0.062, stone);
      }
      continue;
    }
    if (bay) {
      const depth = Math.min(half * 0.618, 0.91),
        lo = z + step * 0.197,
        hi = b - step * 0.161;
      const paint = id===359853?lead:
        id === 357189
          ? moss
          : [356968, 359853, 357100, 359829, 357049, 357236, 357207, 357168, 357415, 357399, 357062].includes(
                id,
              )
            ? white
            : t;
      const y = -depth - 0.064;
      B(x - half * 0.642, y, hi - 0.011, x + half * 0.642, y + 0.101, hi + 0.077, paint);
      B(x - half * 0.637, y, lo - 0.141, x + half * 0.637, y + 0.082, lo + 0.002, paint);
      for (const s of [-1, 1]) {
        const u = x + s * 0.601 * half;
        B(u - 0.048, y, lo, u + 0.048, y + 0.102, hi, paint);
        B(u - 0.058, y - 0.009, hi - 0.164, u + 0.058, y + 0.119, hi + 0.027, paint);
      }
      if (tudor || id === 359841 || id === 357308 || id === 357174) {
        tracery(x, y + 0.053, hi - 0.217, half * 0.587, paint);
        panel(x - 0.59 * half, x + 0.59 * half, y + 0.042, hi - 0.423, hi - 0.389, paint);
      }
      continue;
    }
    if ((tudor || id === 357010 || id === 357104 || id === 357086) && c !== 'h' && half > 0.68)
      tracery(x, 0.012, top - 0.21, half, t);
    if (warm && c === 'h') {
      // On the narrow return of 84 the extrados meets the outer
      // corner. Keep each end of the brick ring inside that corner.
      const bandWidth = Math.min(0.094, l - 0.155, w - u - 0.155);
      if (bandWidth > 0.028) archCourse(x, -0.087, top, half + 0.151, 0.371, bandWidth, redbrick, 11);
      for (const a of [l, u]) B(a - 0.083, -0.151, top - 0.064, a + 0.083, 0.045, top + 0.019, band);
    }
    if (
      id === 356981 ||
      id === 357091 ||
      id === 357275 ||
      id === 357320 ||
      id === 357424 ||
      id === 357190 ||
      id === 358052
    ) {
      const base = z + step * 0.183;
      for (const a of [l, u]) B(a - 0.059, -0.131, base - 0.122, a + 0.059, 0.081, top + 0.128, t);
      B(l - 0.144, -0.218, base - 0.141, u + 0.144, 0.031, base - 0.077, sill);
      if (id === 358052 || id === 357275 || id === 357091)
        field(l, u, Math.max(0.181, z - 0.329), base - 0.177, id === 358052 ? band : soot);
    }
  }
  // Inventory photographs show rectilinear stone bases at 28–38; the
  // projecting arch at 34 and the shared recessed arch at 36/38 are distinct.
  if (id === 359903 && p === 1) {
    fascia(0.028, w - 0.028, b - 0.072, 0.413, timber);
    for (const u of [w * 0.5 - 0.12, w * 0.5 + 0.12])
      B(u - 0.036, -0.128, b + 0.224, u + 0.036, 0.026, h - 0.221, timber);
  }
  if (id === 359898 && p === 1) {
    const x = 0.5 * w;
    archCourse(x, -0.204, z + 2.026, 1.025, 0.882, 0.246, stone, 17);
    for (const a of [x - 1.11, x + 1.11]) {
      B(a - 0.163, -0.256, z, a + 0.163, 0.041, z + 2.047, band);
      rock(a - 0.131, a + 0.131, z, z + 1.92);
    }
    fascia(0.059, w - 0.059, b, 0.477, timber);
  }
  if (id === 359902 && p === 2)
    hood(
      w * 0.5,
      -0.162,
      z + 1.93,
      w * 0.438,
      0.923,
      [
        [0, 0],
        [0.173, 0.122, stone],
        [0.217, 0.159, band],
      ],
      19,
    );
  if (id === 357337 && p === 0) shade(0.08, w*.501, 1.476, b-.173, iron, lead);
  if (id === 357291 && p === 0) {
    // Light painted half-timber upper facade, dark green vertical battens.
    for (const u of [0.127, w - 0.127]) B(u - 0.069, -0.167, b, u + 0.069, 0.066, h - 0.156, moss);
    B(0, -0.108, b + 0.013, w, 0.033, b + 0.157, moss);
    hood(
      0.5 * w,
      -0.151,
      z + step * 0.871,
      w * 0.292,
      0.367,
      [
        [0, 0],
        [0.144, 0.085, cream],
        [0.194, 0.127, sill],
      ],
      13,
    );
  }

  if (id === 357320) shade(0.022, w * 0.701, 1.264, b - 0.093, moss, shingles);
  if (id === 357010 && p === 1) {
    // The bands over the lower triplet at 101–103 are continuous.
    for (const z of [b - 0.106, b + 0.126]) B(0, -0.149, z, w, 0.049, z + 0.101, sill);
    for (const x of [0.22, w - 0.22]) B(x - 0.087, -0.12, z + 0.013, x + 0.087, 0.053, b - 0.144, redbrick);
  }
  if (id === 357189 || id === 357398 || id === 357399) {
    // 135, 170 and 172. Dark full-width header runs between the front
    // masonry piers on the last two houses. Below the cap the aprons differ.
    const d = id === 357189 ? 1.14 : 1.466;
    const paint = id === 357398 ? timber : id === 357399 ? white : moss;
    const l = id === 357189 ? 0.031 : w * 0.693,
      r = id === 357189 ? w * 0.327 : w - 0.03;
    shade(l, r, d, b - 0.134, paint, shingles);
    if (id !== 357189) {
      railing(0.221, w * 0.574, -1.143, z, paint);
      B(0.149, -1.165, z - 0.169, w * 0.615, -0.03, z - 0.017, band);
      for (const a of [0.19, w * 0.578]) B(a - 0.1, -1.225, 0.129, a + 0.1, -1.036, b - 0.142, paint);
    }
  }
  if (id === 357110 && p === 0) {
    const x = w * 0.5;
    for (const a of [x - 0.642, x + 0.642]) {
      archCourse(a, -0.201, h - 0.72, 0.509, 0.51, 0.132, redbrick, 11);
      B(a - 0.579, -0.193, b + 0.264, a - 0.491, 0.037, h - 0.721, redbrick);
      B(a + 0.491, -0.193, b + 0.264, a + 0.579, 0.037, h - 0.721, redbrick);
    }
    fascia(x - 1.533, x + 1.533, b + 0.279, 0.348, redbrick);
  }
  if ([357104, 357086, 359830, 359848, 359828, 357172, 359854].includes(id) && w > 3) {
    for (let x = 0.13; x < w - 0.13; x += 0.267)
      panel(x - 0.079, x + 0.079, -0.123, b + 0.103, b + 0.202, plum);
    B(0, -0.17, b + 0.191, w, 0.068, b + 0.251, redbrick);
  }
  if (id === 357253) {
    for (const x of [0.124, w - 0.124])
      for (const z of [b - 0.181, b + 0.206, h - 0.466])
        B(x - 0.127, -0.147, z, x + 0.127, 0.064, z + 0.239, sill);
  }
  if (id === 357308 && p === 0) shade(w * 0.499, w - 0.051, 1.193, b - 0.008, cream, shingles);
  if (id === 357349 && p === 0) fascia(0, w, h - 0.153, 0.29, band);
  if (id === 357088 && p === 1) {
    for (const u of [w * 0.32, w * 0.66]) B(u - 0.053, -0.128, b - 0.092, u + 0.053, 0.123, h - 0.17, timber);
    field(0, w, b - 0.082, b + 0.248, cream);
  }
  if ([357141, 357114].includes(id) && key.includes('p'))
    shade(0.027, w - 0.023, 1.322, b - 0.093, t, shingles);
  if (id === 357419 && p === 0) railing(0.091, w - 0.099, -1.223, b + 0.011, timber);
  if (
    [
      357112, 357427, 357378, 357257, 359857, 357175, 357393, 357151, 357265, 357239, 357178, 357049, 359841,
      357819,
    ].includes(id) &&
    w > 2.79
  ) {
    fascia(0.026, w - 0.032, h - 0.211, id === 357049 ? 0.369 : 0.297, t);
  }
}
