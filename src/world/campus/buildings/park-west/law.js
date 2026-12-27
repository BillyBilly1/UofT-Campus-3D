// 78 Queen's Park. The Faculty of Law is three generations of buildings.
// Survey sections 138571/3/4 form the library, 138575/6 the low links and
// 138577/8 the curved wing. North is the dark glass of the Flavelle court.
import {
  B,
  M,
  v,
  rod,
  Z,
  tri,
  quad,
  place,
  pair,
  segment,
  shift,
  reveal,
  door,
  base,
  metal,
  bronze,
  aluminium,
  ash,
  pale,
  light,
  limestone,
  slate,
  zinc,
  lamp,
  emitter,
  letters,
} from '../park-east/common.js';
import { glazing } from '../interiors.js';
import { lawWalk } from './law-walk.js';
import { shrubs } from './music-yard.js';
import { lawDoor, stairTop } from '../../../../simulation/campus/park-west.js';

const dark = new M(0x212527, 0.353),
  seal = new M(0x484039, 0.317),
  nickel = new M(0x766f65, 0.496),
  white = new M(0xded8cb, 0.0216),
  mortar = new M(0x867e70, 0.0216),
  warm = new M(0x91714c, 0.0212),
  bed = new M(0x4e4138, 0.0217),
  cool = new M(0x3b444a, 0.363),
  grille = new M(0x5e6668, 0.359);
const shades = [0xb6a995, 0xbbb09f, 0xa69e90, 0xb7ac9f, 0xc3b8a1].map((c) => new M(c, 0.0216));

// Split-face limestone at the foot of the smooth vertical panels. Narrow
// mortar joints are revealed between the varying stone courses.
function veneer(f, a, b, z, t, rows) {
  if (b - a < 0.09) return;
  f.panel(a, b, z, t, -0.034, mortar);
  const h = (t - z) / rows;
  for (let i = 0; i < rows; i++) {
    const lo = z + i * h;
    let u = a,
      j = i * 7;
    while (u < b - 0.002) {
      const n = (j++ * 13 + i) % 7;
      let r = u + (0.53 + n * 0.106) * (u === a && i % 2 ? 0.53 : 1);
      if (r > b - 0.279) r = b;
      const d = 0.016 + 0.008 * n;
      f.panel(u + 0.006, r - 0.006, lo + 0.005, lo + h - 0.006, d, shades[(n + j) % 5]);
      quad(
        f.at(u, lo + h - 0.006, -0.04),
        f.at(r, lo + h - 0.006, -0.04),
        f.at(r, lo + h - 0.006, d),
        f.at(u, lo + h - 0.006, d),
        light,
      );
      quad(f.at(r, lo, -0.032), f.at(r, lo, d), f.at(r, lo + h, d), f.at(r, lo + h, -0.032), mortar);
      u = r;
    }
  }
}
function panes(f, a, b, z, t, span, entry = false, corner = 0) {
  const n = Math.max(1, Math.round((b - a) / span));
  if (corner) {
    // Two acute intersecting elevations share one room. Trim the shadow
    // wall and ceiling in plan, so they do not slice through the other
    // glass face or through the exterior landing.
    const depth = entry ? 4.317 : 2.413;
    const l = a + (corner < 0 ? depth * 0.604 : 0),
      r = b - (corner > 0 ? depth * 0.604 : 0);
    f.panel(l, r, z, t, -depth, new M(entry ? 0x775d44 : 0x38332d, 0.172));
    f.panel(a, b, z, t, -0.056, glazing(entry ? -6 : -7));
    for (let i = 0; i <= n; i++) {
      const x = a + ((b - a) * i) / n;
      f.ledge(x - 0.033, x + 0.033, z, t, -0.119, -0.01, dark);
    }
    for (const [y, up, m] of [
      [z, true, ash],
      [t, false, warm],
    ]) {
      const points = [f.at(l, y, -depth), f.at(r, y, -depth), f.at(b, y), f.at(a, y)];
      quad(...(up ? points : points.reverse()), m);
    }
    f.ledge(a, b, z, z + 0.064, -0.157, 0.024, dark);
    f.ledge(a, b, t - 0.069, t, -0.157, 0.024, dark);
    if (entry) f.ledge(l + 0.156, r - 0.29, t - 0.177, t - 0.131, -depth + 0.392, -depth + 0.577, lamp);
    return;
  }
  reveal(f, a, b, z, t, {
    plane: -0.149,
    depth: entry ? 4.187 : 2.21,
    frame: dark,
    divisions: n,
    blind: false,
    sill: false,
    tint: entry ? 0x8f7454 : 0x373634,
    glass: glazing(entry ? -6 : -7),
  });
  f.ledge(a, b, z, z + 0.067, -0.206, 0.012, dark);
  f.ledge(a, b, t - 0.062, t, -0.206, 0.012, dark);
  for(let j=0;j<=n;j++){
    const u=a+(b-a)*j/n;
    f.ledge(u-.019,u+.019,z+.08,t-.082,-.022,.029,nickel);
    if(entry)f.ledge(u-.042,u+.042,t-.253,t-.081,-.23,-.034,bronze);
  }
  if (entry) {
    f.ledge(a + 0.136, b - 0.136, t - 0.214, t - 0.157, -3.409, -3.227, lamp);
    for (let j = 1; j < n; j += 3) {
      const x = a + ((b - a) * j) / n;
      if (x > b - 0.81) break;
      rod(f.at(x, z, -2.671), f.at(x, t, -2.671), 0.169, pale, 9);
      f.ledge(x - 0.632, x + 0.632, z + 0.249, z + 0.764, -3.849, -3.073, warm);
      f.ledge(x - 0.749, x + 0.749, z + 0.762, z + 0.831, -3.912, -3.022, ash);
    }
  }
}
// Angular sections project about one metre. The lower seam is a deep break
// and the remaining joints are flush. Sloped side returns and the shadowed
// gap behind each slab can be seen from the pavement.
function screen(f, low, h, count, corner = 0, courtEnd = false) {
  const w = f.width,
    p = w / count;
  panes(f, 0, w, low, h, p, false, corner);
  const joint = low + 0.318 * (h - low);
  for (const y of [joint, (joint + h) / 2, h - 0.14]) f.ledge(0, w, y - 0.072, y + 0.018, -0.173, 0.041, nickel);
  for (let i = 0; i < count; i++) {
    // Viewed end-on from the lawn, the fins at the north-west return
    // point back towards the stairs. The gaps carry glass to the ground.
    const a = (i + (courtEnd ? 0.117 : 0.169)) * p,
      reach = courtEnd ? 0.31 : Math.min(0.426, p * 0.291);
    const l = a + (courtEnd ? 0.936 : 0.163),
      r = l + reach;
    const k = a + (courtEnd ? 0.193 : 0.282);
    const point = (u, d, y) => f.at(u, y, d);
    for (let j = 0; j < 4; j++) {
      const z = j === 0 ? low + 0.047 : joint + ((j - 1) * (h - joint)) / 3 + (j === 1 ? 0.071 : 0.009);
      const t = (j === 0 ? joint : joint + (j * (h - joint)) / 3) - 0.012;
      const pa = point(a, -0.089, z),
        pb = point(l, 0.998, z),
        pc = point(r, 0.958, z),
        pd = point(k, -0.086, z),
        dz = Z.scale(t - z);
      const A = pa.add(dz),
        B = pb.add(dz),
        C = pc.add(dz),
        D = pd.add(dz);
      quad(pa, A, B, pb, j === 0 ? ash : light);
      quad(pb, B, C, pc, j === 0 ? light : white);
      quad(pc, C, D, pd, limestone);
      if (j === 1 || j === 0) quad(pa, pb, pc, pd, mortar);
      if (j === 3 || j === 0) quad(D, C, B, A, aluminium);
    }
    if (courtEnd) continue;
    // The opaque infill changes sides at the horizontal glazing breaks.
    const q = a + 0.673 * p;
    for (const [z, t, start, end] of [
      [low, joint, k, q],
      [joint, (joint + h) / 2, q, a + 0.831 * p],
      [(joint + h) / 2, h, k, q - 0.14],
    ]) {
      f.panel(start, end, z + 0.047, t - 0.075, -0.052, pale);
      f.ledge(start - 0.015, start + 0.047, z + 0.03, t - 0.06, -0.161, 0.137, nickel);
    }
  }
  f.ledge(0, w, low - 0.097, low + 0.043, -0.18, 0.297, light);
  f.ledge(0, w, h - 0.104, h + 0.051, -0.247, 0.173, zinc);
}
function mechanical(f, z, h) {
  const w = f.width;
  f.panel(0, w, z, h, -0.043, cool);
  for (let x = 0; x < w; x += 1.62) f.ledge(x, x + 0.042, z, h, -0.061, 0.093, zinc);
  for (let y = z + 0.23; y < h - 0.09; y += 0.197) f.ledge(0, w, y, y + 0.067, -0.057, 0.077, grille);
  f.ledge(0, w, h - 0.092, h + 0.077, -0.129, 0.119, aluminium);
}
function ravine(f, z, h) {
  const w = f.width,
    west = f.n.x < -0.96,
    n = west ? 32 : 17;
  const marks = west ? [0, 1, 5, 6, 10, 11, 15, 16, 20, 21, 25, 26, 31, 32] : [0, 1, 6, 7, 11, 12, 16, 17];
  for (let i = 1; i < marks.length; i++) {
    const a = (marks[i - 1] * w) / n,
      b = (marks[i] * w) / n;
    if (i % 2 === 1) veneer(f, a, b, z, 3.041, 16);
    else {
      veneer(f, a, b, z, 0.486, 3);
      panes(f, a, b, 0.486, 3.041, 1.391);
      f.ledge(a, b, 2.567, 2.627, -0.16, 0.026, seal);
    }
  }
  veneer(f, 0, w, 3.041, 4.455, 7);
  screen(f, 4.492, h, n);
}
function court(f, z, h, p) {
  const w = f.width;
  if (z < 0.1) {
    const station = p[0] ?? 15.001;
    f.panel(0, w, z, 0.262, 0, ash);
    panes(f, 0, station - 1.128, 0.259, 3.482, 1.741, true);
    door(f, station, 0.248, 3.482, 1.128, nickel);
    panes(f, station + 1.128, w, 0.259, 3.482, 1.741, true);
    f.ledge(0, w, 3.482, 3.603, -0.187, 0.078, nickel);
    panes(f, 0, w, 3.602, h, 1.748);
    f.ledge(0, w, 5.226, 5.294, -0.173, -0.07, seal);
    f.ledge(0, w, h - 0.092, h + 0.088, -0.134, 0.101, dark);
  } else {
    panes(f, 0, w, z, h, 1.747);
    f.ledge(0, w, 10.44, 10.502, -0.175, -0.054, metal);
    f.ledge(0, w, h - 0.069, h + 0.039, -0.154, 0.071, zinc);
  }
}
export function library(f, z, h, p, id) {
  if (id === 138574) return mechanical(f, z, h);
  const w = f.width;
  if (id === 138573) {
    if (w > 30) return court(f, z, h, p);
    // Two tiny return walls are coincident with the main stack.
    return;
  }
  if (w > 30 && f.n.y > 0.95) return court(f, z, h, p);
  if (f.n.y > 0.95 && f.o.x < 807) {
    veneer(f, 0, w, z, 0.34, 2);
    screen(f, 0.352, h, 7, 0, true);
    return;
  }
  if ((f.o.x < 807 && f.n.x < -0.92) || (f.n.y < -0.98 && f.o.y < 295)) return ravine(f, z, h);
  if (w < 1.61) return f.panel(0, w, z, h, 0, metal);
  if (f.n.x > 0.98 && f.o.x < 832) {
    veneer(f, 0, w, z, 1.179, 6);
    panes(f, 0, w, 1.179, 4.394, 1.611);
    screen(f, 4.394, h, 11);
    return;
  }
  if (f.n.y < -0.73 && f.o.y < 312) {
    veneer(f, 0, w, z, 2.31, 11);
    screen(f, 2.316, h, 11);
    return;
  }
  if (z > 0) return panes(f, 0, w, z, h, 1.517);
  if (f.o.x > 846 && f.o.x < 862 && f.n.x > 0.68 && w > 22) {
    f.panel(0, w, z, h, 0, ash);
    return;
  }
  panes(f, 0, w, z, h, 1.43);
  for (const y of [3.497, 5.253, 7.937, 10.447]) f.ledge(0, w, y, y + 0.088, -0.192, 0.073, dark);
}
function seat(a, b, y) {
  const n = Math.max(1, Math.round((b - a) / 1.816));
  for (let j = 0; j < n; j++) {
    const l = a + ((b - a) * j) / n,
      u = a + ((b - a) * (j + 1)) / n;
    B(l, y, 0.039, u - 0.009, y + 0.502, 0.596, ash);
    B(l, y - 0.012, 0.595, u - 0.009, y + 0.519, 0.623, light);
    if (j) B(l - 0.056, y - 0.014, 0.537, l + 0.049, y + 0.526, 0.634, zinc);
  }
}
export function libraryCourt() {
  // Keep the historic stair from Philosopher's Walk open. The interruption
  // in the two continuous stone benches lines up with the mapped doors.
  B(807.122, 337.672, 0.027, 848.21, 345.53, 0.171, new M(0x978f84, 0.0222));
  B(816.954, 337.697, 0.173, 848.21, 341.422, 0.231, new M(0x827d79, 0.0222));
  for (let x = 816.954; x < 848.08; x += 1.187) {
    B(x, 341.403, 0.164, Math.min(x + 1.177, 848.208), 341.804, 0.234, pale);
    B(x, 337.802, 0.229, x + 0.017, 341.42, 0.235, ash);
  }
  for (let j = 0; j < 7; j++) {
    const x = 806.756 + j * 1.457;
    B(x, 337.722, 0.045, x + 1.448, 339.311, 0.337, light);
    B(x, 339.309, 0.037, x + 1.451, 339.671, 0.245, ash);
    B(x + 1.398, 339.251, 0.306, x + 1.443, 339.334, 0.353, zinc);
  }
  seat(823.717, 829.947, 342.416);
  seat(834.244, 840.726, 342.416);
  seat(823.261, 831.147, 347.937);
  lawWalk();
  for (const x of [824.009, 832.89, 841.471]) {
    B(x - 2.97, 319.009, 16.25, x + 2.97, 327.173, 16.358, grille);
    B(x - 2.719, 319.274, 16.358, x + 2.719, 326.913, 16.571, zinc);
    for (let y = 319.484; y < 326.86; y += 0.417) B(x - 2.601, y, 16.555, x + 2.601, y + 0.143, 16.613, aluminium);
  }
}
function entrance(f) {
  const w = f.width,
    floor = stairTop(lawDoor);
  f.panel(0, w, -0.143, floor, 0, ash);
  reveal(f, 0, w, floor, floor + 2.831, {
    frame: seal,
    plane: -0.138,
    depth: 4.18,
    transom: 0.838,
    divisions: 2,
    blind: false,
    sill: false,
    glass: glazing(-6),
    tint: 0x946846,
  });
  for (const s of pair) {
    const x = w * 0.5 + s * 0.107;
    rod(f.at(x, floor + 0.776, -0.024), f.at(x, floor + 1.599, -0.024), 0.022, nickel, 7);
  }
  f.ledge(-0.336, w + 0.427, floor + 2.831, floor + 3.247, -0.173, 2.057, limestone);
  letters(f, 'JACKMAN LAW BUILDING', w * 0.5, floor + 2.953, w + 0.232, 0.141, 2.092, dark);
  for (const x of [0.316, w - 0.316]) {
    for (const d of [0.524, 1.543]) rod(f.at(x, floor + 2.79, d), f.at(x, floor + 2.833, d), 0.072, lamp, 8);
  }
  panes(f, 0, w, floor + 3.247, 8, 1.432);
  emitter(f.at(w * 0.5, 3.205, 1.229), 4.261, 9.441, 0xffd79b, 2);
}
function approach() {
  const p = lawDoor,
    floor = stairTop(p),
    w = p.half,
    d = p.depth;
  const u = v(p.dy, -p.dx);
  place(v(p.x, p.y), u, () => {
    B(-1.939, 6.542, 0.038, 2.511, 12.538, 0.181, new M(0x988e83, 0.0222));
    for (let t = 7.688; t < 12.51; t += 0.672) B(-1.891, t, 0.178, 2.488, t + 0.012, 0.186, ash);
    B(-w, -0.34, 0.072, w, d, floor, ash);
    B(-w, -0.34, floor - 0.045, w, d, floor + 0.003, light);
    for (let i = 0; i < p.count; i++) {
      const y = d + i * p.tread,
        z = floor - i * p.rise;
      B(-w, y, 0.068, w, y + p.tread, z, ash);
      B(-w, y, z - 0.04, w, y + p.tread + 0.011, z + 0.002, light);
    }
    for (const s of pair) {
      const x = s * (w + 0.15),
        d1 = d + p.count * p.tread;
      const from = v(x - 0.151, d - 0.15, floor + 0.612),
        to = v(x - 0.151, d1, 0.738),
        a = v(0.302, 0);
      B(x - 0.154, 1.792, 0.071, x + 0.154, d - 0.13, floor + 0.618, light);
      B(x - 0.151, d - 0.181, 0.063, x + 0.151, d1, 0.721, ash);
      quad(from, from.add(a), to.add(a), to, pale);
      for (const sign of pair) {
        const b = sign < 0 ? from : from.add(a),
          c = sign < 0 ? to : to.add(a);
        const points = [b, c, v(c.x, d1, 0.699), v(b.x, d - 0.15, 0.699)];
        quad(...(sign < 0 ? points : points.reverse()), light);
      }
      for (const i of [1, p.count - 1]) {
        const q = v(s * (w - 0.017), d + p.tread * i, floor + 0.157 - p.rise * i);
        rod(q, q.sub(v(0.063 * s, 0)), 0.072, lamp, 8);
      }
    }
  });
}
function tip(f, w, h) {
  // At the pointed end the conditioned ground floor pulls back from the
  // upper floor. Its four tall bays face the lit bronze soffit.
  const edge = 10.677,
    arm = shift(f, -2.783);
  const west = shift(f, -0.219);
  veneer(arm, 1.617, edge, -0.12, 1.173, 6);
  panes(arm, 1.617, edge, 1.173, 4.136, 2.129, true, -1);
  arm.ledge(1.613, edge, 1.083, 1.209, -0.154, 0.16, light);
  const a = f.at(edge, 0, -2.779),
    b = f.at(edge, 0);
  const ret = segment([a.x, a.y], [b.x, b.y]);
  veneer(ret, 0, ret.width, -0.137, 4.19, 19);
  veneer(f, edge, edge + 0.557, -0.139, 4.206, 19);
  panes(west, edge + 0.557, edge + 2.746, 0.193, 3.864, 1.097, true);
  west.ledge(edge + 0.557, edge + 2.746, 3.864, 4.253, -0.217, 0.219, seal);
  veneer(f, edge + 2.746, w, -0.142, 4.209, 19);
  f.ledge(2.043, w, 4.146, 4.303, -3.514, 0.186, warm);
  tri(f.at(0, 4.146, 0.186), f.at(2.043, 4.146, 0.186), f.at(2.043, 4.146, -3.514), warm);
  f.ledge(0, w, 4.126, 4.301, 0.184, 0.253, aluminium);
  for (let x = 0.838; x < edge; x += 1.428)
    for (const d of [-0.586, -2.094]) {
      if (x < -0.6 * d) continue;
      rod(f.at(x, 4.096, d), f.at(x, 4.166, d), 0.082, lamp, 8);
      if (d > -0.7 && x < 7.5) emitter(f.at(x, 3.98, d), 2.871, 3.213, 0xffd59d, 2);
    }
  rod(f.at(1.657, 0.157, -2.114), f.at(1.657, 4.151, -2.114), 0.236, ash, 12);
  // Free-standing sign sits behind the low planting strip, outside the
  // sidewalk. The small recessed lights are on the building side.
  place(f.o, f.u, () => {
    // Continuous stone court below the cantilever, with the planter and
    // benches set into the paving. The uphill path meets the low end.
    B(-0.946, -2.791, 0.023, 14.213, 2.792, 0.183, new M(0x958a7f, 0.0222));
    for (let x = -0.59; x < 14.173; x += 0.972) B(x, -2.776, 0.182, x + 0.012, 2.774, 0.187, ash);
    B(0.973, 2.089, 0.078, 7.641, 2.69, 1.024, mortar);
    B(0.914, 2.039, 0.899, 7.699, 2.734, 1.306, light);
    B(0.837, 1.988, 1.305, 7.788, 2.783, 1.401, pale);
    B(2.667, 2.716, 0.041, w, 3.929, 0.23, bed);
    B(2.553, 2.789, 0.164, 2.711, 4.04, 0.326, ash);
    B(2.554, 3.917, 0.164, w, 4.079, 0.317, ash);
    shrubs(6.349, 10.181, 3.298, 0.236, 0.339);
    shrubs(13.038, w - 0.316, 3.322, 0.236, 0.351);
    for (let x = 3.031; x < 7.66; x += 1.007) {
      rod(v(x, 3.395, 0.227), v(x, 3.395, 0.344), 0.023, metal, 5);
      rod(v(x, 3.428, 0.309), v(x, 3.296, 0.433), 0.069, dark, 7, 0.092);
    }
    B(2.103, -2.803, 0.139, 9.984, -2.316, 0.534, light);
    B(2.168, -2.793, 0.531, 9.943, -2.37, 0.546, bed);
    shrubs(2.539, 9.434, -2.619, 0.553, 0.219);
    for (const x of [3.583, 6.147]) {
      for (const u of [x - 0.889, x + 0.889]) B(u - 0.077, -2.119, 0.183, u + 0.076, -1.68, 0.564, nickel);
      B(x - 1.162, -2.199, 0.554, x + 1.164, -1.593, 0.646, ash);
    }
  });
  letters(f, 'JACKMAN LAW BUILDING', 4.307, 0.963, 5.994, 0.268, 2.758, dark);
  veneer(shift(f, 2.701), 0.979, 7.641, 0.133, 0.901, 5);
  screen(f, 4.314, h, 10, -1);
}
function arcade(f, w, p, h) {
  const count = Math.max(1, Math.round(w / 6.611));
  for (let i = 0; i < count; i++) {
    const a = (i * w) / count,
      b = ((i + 1) * w) / count;
    const station = p.find((x) => x > a && x < b);
    let l = a + 0.416;
    if (station !== undefined) {
      const r = Math.min(station - a - 0.041, 1.149);
      veneer(f, a, station - r, -0.144, 4.234, 21);
      door(f, station, 0.172, 3.127, r, nickel);
      f.ledge(station - r, station + r, 3.125, 4.247, -0.138, 0.013, seal);
      l = station + r + 0.418;
      veneer(f, station + r, l, -0.141, 4.233, 21);
    } else veneer(f, a, l, -0.147, 4.23, 21);
    const inner = shift(f, -0.573);
    veneer(inner, l, b, -0.14, 0.983, 6);
    panes(inner, l, b, 0.983, 3.87, 1.527, true);
    f.ledge(l, b, 0.941, 1.086, -0.692, 0.044, light);
    f.ledge(l, b, 3.84, 4.234, -0.676, 0.084, light);
    f.ledge(l - 0.043, l + 0.02, 0.98, 3.827, -0.67, 0.061, ash);
    f.ledge(b - 0.047, b, 0.984, 3.832, -0.681, 0.06, ash);
    if (f.n.x > 0.413) {
      f.ledge(l + 0.129, b - 0.352, 0.081, 0.317, 1.999, 3.431, ash);
      f.ledge(l + 0.231, b - 0.46, 0.284, 0.321, 2.076, 3.318, bed);
      place(f.o, f.u, () => shrubs(l + 0.455, b - 0.712, 2.644, 0.322, 0.416));
    }
  }
  screen(f, 4.232, h, Math.max(1, Math.round(w / 1.594)));
}
function pointedReturn(f, w, h) {
  panes(f, 0, w, 8.021, h, 2.006, false, 1);
  for (const t of [10.556, 13.087, h - 0.118]) f.ledge(0, w, t, t + 0.082, -0.173, 0.022, dark);
  // Gallery roof and the low link conceal the bottom half on the west.
  panes(f, 0, w, 4.213, 8.021, 1.683, false, 1);
  panes(f, 0, 32.975, 0.266, 4.213, 1.692, true, 1);
  f.ledge(0, 32.975, -0.117, 0.269, -0.198, 0.017, ash);
  for (const y of [4.163, 8.009]) f.ledge(0, w, y, y + 0.132, -0.15, 0.019, dark);
}
export function jackman(f, z, h, p, id) {
  const w = f.width;
  if (id === 138578) return mechanical(f, z, h);
  if (id === 138576) {
    if (Math.abs(f.o.x - 886.49) < 0.032) return entrance(f);
    if (w < 1.29) return f.panel(0, w, z, h, 0, ash);
    panes(f, 0, w, 0.158, h, 1.526);
    f.ledge(0, w, 3.631, 3.89, -0.173, 0.136, metal);
    f.ledge(0, w, 7.893, 8.074, -0.172, 0.133, zinc);
    return;
  }
  if (id === 138575) {
    panes(f, 0, w, 0.19, h, 1.641);
    for (const y of [4.174, 7.973, 11.594]) f.ledge(0, w, y, y + 0.156, -0.138, 0.17, metal);
    return;
  }
  if (w < 1.821) return f.panel(0, w, z, h, 0, metal);
  if (z > 10) return panes(f, 0, w, z, h, 1.41);
  if (f.n.y > 0.79 && w > 30) return pointedReturn(f, w, h);
  if (f.o.x > 896) return tip(f, w, h);
  if (f.n.y > 0.48 && f.n.x < -0.71) {
    // Court entrance near the junction to the library. No stand-alone
    // piers across the mapped pedestrian route.
    base(
      f,
      z,
      4.228,
      p,
      light,
      (a, b) => {
        veneer(f, a, b, z, 1.072, 6);
        panes(f, a, b, 1.072, 4.228, 1.68, true);
      },
      nickel,
    );
    screen(f, 4.226, h, 36);
    return;
  }
  return arcade(f, w, p, h);
}
export function lawRoof() {
  approach();
  const roof = segment([843.87, 299.36], [862.77, 323.56]);
  place(roof.o, roof.u, () => {
    for (const [a, b] of [
      [2.78, 10.166],
      [12.816, 19.062],
      [21.012, 27.368],
    ]) {
      B(a, -8.106, 19.973, b, -2.317, 20.268, grille);
      for (const y of [-6.811, -3.887])
        for (const x of [a + 1.359, b - 1.359]) {
          rod(v(x, y, 20.239), v(x, y, 20.645), 1.138, aluminium, 12, 1.073);
          rod(v(x, y, 20.638), v(x, y, 20.699), 0.961, slate, 12);
        }
    }
  });
}
