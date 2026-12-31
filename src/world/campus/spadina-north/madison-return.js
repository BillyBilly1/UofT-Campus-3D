import {monogram51} from './madison-court.js';
import { furnish } from './room-fittings.js';
import { block } from '../../../engine/geometry/context.js';
import { connection } from './walks.js';
// Cross-checks against the photographs from MM160011. See madison.js
// for each inventory page and date. Photographs govern openings, entries
// and finishes. Stained glass, stair dressings and hardware are inferred.
import {
  B,
  bark,
  Z,
  stoop,
  v,
  quad,
  tri,
  rod,
  lights,
  panel,
  sash,
  glazing,
  inscription,
  archCourse,
  concrete,
  timber,
  oak,
  lead,
  iron,
  white,
  stone,
  redbrick,
  sill,
  band,
  cream,
  bronze,
  moss,
  shingles,
  lamp,
  brass,
  russet,
  soil,
  plum,
  clay,
} from './parts.js';
import { pairDoors, quoin, hood, bracket, fanlight } from './joinery.js';
import { westLeaf } from './paired-vestibules.js';
import { border, species, shrub } from './gardens-detail.js';
const reed = (x, y, z, h, r, m) => {
  const p = (i, t) => v(x + r * (i === 0 || i === 3 ? -1 : 1), y + r * (i < 2 ? -1 : 1), t);
  for (let j = 0; j < 4; j++) quad(p(j, z), p((j + 1) % 4, z), p((j + 1) % 4, h), p(j, h), m);
};
function lattice(l, r, y, z, h, m, spacing = 0.123) {
  const n = Math.ceil((r - l) / spacing);
  for (const t of [z, h]) B(l, y - 0.045, t - 0.013, r, y + 0.051, t + 0.041, m);
  for (let j = 1; j < n; j++) reed(l + ((r - l) * j) / n, y, z, h, 0.017, m);
}
function tablet(x, y, z, s, m) {
  B(x - 0.213, y, z, x + 0.213, y > 0 ? y + 0.114 : 0.038, z + 0.187, m);
  inscription(s, x - 0.142, y - 0.013, z + 0.038, 0.284, 0.124, cream);
}
// In the survey these are masonry porch openings, not two fanlights
// stacked above one another. Suppress the square door's external trim.
export function brickPorch(id, p) {
  return id === 359848 || id === 359830 || (id === 359828 && p === 1) || (id === 356981 && p !== 2);
}
function deepHead(x, r, z, t, y, m) {
  // Cover the rectangular outer reveal with a semicircular soffit.
  const base = t - 0.512;
  // The spandrel wraps onto the face of the wall between the two piers.
  // Its nose projects 153 mm. Return it over the whole length of the head.
  B(x - r - 0.108, -0.153, t + 0.047, x + r + 0.108, 0.042, t + 0.203, m);
  const at = (j, d) =>
    v(x + r * Math.cos((j * Math.PI) / 12), d, base + 0.526 * Math.sin((j * Math.PI) / 12));
  for (let j = 0; j < 12; j++) {
    const a = at(j, -0.153),
      b = at(j + 1, -0.153);
    quad(b, a, v(a.x, -0.153, t + 0.047), v(b.x, -0.153, t + 0.047), m);
    quad(a, b, at(j + 1, y), at(j, y), band);
  }
  archCourse(x, -0.177, base, r, 0.518, 0.139, m, 11);
  for (const u of [x - r - 0.053, x + r + 0.053]) {
    B(u - 0.079, -0.179, z, u + 0.079, y, base + 0.046, m);
    B(u - 0.056, -0.164, base, u + 0.056, 0.064, t + 0.097, m);
  }
}
function rake(l, r, d, t, h, paint, skin) {
  const a = v(l, -d, t),
    b = v(r, -d, t),
    c = v((l + r) * 0.5, 0.096, t + h);
  tri(a, b, c, skin);
  for (const u of [a, b]) {
    tri(u, c, v(u.x, 0.093, t), skin);
    rod(u, c, 0.052, paint, 4);
  }
  B(l, -d - 0.038, t - 0.117, r, -d + 0.071, t + 0.019, paint);
}
// Differentiate a doorway behind a masonry arch from porch screens.
export function madisonDoor(id, r, x, rad, z, t, no) {
  const p = r.ordinal,
    l = x - rad,
    b = x + rad;
  switch (id) {
    case 359903:
      // 28. Right return with upper, open railing over a deep oak door.
      westLeaf(x, rad, z, t, '28', 0.421, oak, 0.169);
      B(l + 0.201, 0.226, z + 0.151, b - 0.091, 0.363, z + 0.256, brass);
      B(x - 0.126, 0.194, z + 0.556, x + 0.289, 0.371, z + 0.668, brass);
      B(x - 0.092, 0.173, z + 0.608, x + 0.252, 0.222, z + 0.638, iron);
      B(l - 0.195, -0.427, z - 0.137, b + 0.192, 0.465, z + 0.031, stone);
      for (const u of [l - 0.16, b + 0.16]) {
        quoin(u - 0.131, u + 0.131, -0.094, z, t + 0.058, stone, 6, 0.384);
        B(u - 0.192, -0.531, t - 0.157, u + 0.191, 0.056, t + 0.02, band);
      }
      for (const u of [l - 0.099, b + 0.099]) quoin(u - 0.119, u + 0.119, 0, z, t + 0.107, band, 7, 0.176);
      B(l - 0.253, -0.439, t + 0.063, b + 0.256, 0.043, t + 0.226, timber);
      B(l - 0.289, -0.539, t + 0.207, b + 0.273, 0.041, t + 0.283, stone);
      break;
    case 356981:
      if (p === 2) {
        pairDoors(x, rad * 2, z, t - z, 0.681, oak, white);
        tablet(x, 0.602, t - 0.267, no, timber);
      } else {
        westLeaf(x, rad, z, t, no, 0.519, moss, 0.144);
        deepHead(x, rad, z, t, 0.32, redbrick);
      }
      break;
    case 357291:
      pairDoors(x, rad * 2, z, t - z, 0.618, timber, moss);
      tablet(x, 0.51, t - 0.234, '60', moss);
      for (const u of [l - 0.133, b + 0.133]) B(u - 0.067, -0.194, z, u + 0.067, 0.359, t + 0.084, moss);
      break;
    case 359828:
      if (p === 1) {
        westLeaf(x, rad, z, t, '70', 0.562, iron, -0.191);
        deepHead(x, rad, z, t, 0.371, russet);
      } else {
        pairDoors(x, rad * 2, z, t - z, 0.437, moss, timber);
        tablet(x, 0.332, t - 0.411, '72', bronze);
        B(l - 0.337, -0.459, t - 0.061, b + 0.318, 0.068, t + 0.129, sill);
        B(l - 0.387, -0.493, t + 0.117, b + 0.381, 0.04, t + 0.194, lead);
        for (const u of [l - 0.237, b + 0.239]) bracket(u, -0.175, t - 0.058, 0.118, 0.283, stone);
        for (const u of [l - 0.126]) {
          quoin(u - 0.114, u + 0.114, 0.093, z, t, sill, 8, 0.341);
          B(u - 0.153, -0.322, z, u + 0.153, 0.111, z + 0.342, stone);
        }
      }
      break;
    case 359830:
      // 84 and 86 have similar right-hand brick arches. 84 is in a
      // wider recessed portico with a slender masonry divider.
      pairDoors(x, rad * 2, z, t - z, 0.685, iron, timber);
      deepHead(x, rad, z, t, 0.52, russet);
      for (const u of [l - 0.314, b + 0.314]) {
        B(u - 0.141, -0.319, z, u + 0.141, 0.107, t - 0.231, clay);
        for (const h of [z + 0.106, t - 0.656, t - 0.487])
          B(u - 0.162, -0.359, h, u + 0.162, 0.063, h + 0.103, redbrick);
      }
      tablet(x, 0.578, t - 0.676, no, bronze);
      break;
    case 359848:
      westLeaf(x, rad, z, t, no, 0.556, timber, 0.167);
      deepHead(x, rad, z, t, 0.431, redbrick);
      B(l - 0.265, -0.305, z, b + 0.248, 0.324, z + 0.035, sill);
      break;
    case 359826:
      westLeaf(x, rad, z, t, '102', 0.469, lead, -0.281);
      B(l + 0.093, 0.247, z + 0.104, b - 0.379, 0.414, z + 0.247, brass);
      B(l + 0.079, 0.254, z + 0.714, b - 0.393, 0.41, z + 0.828, oak);
      B(l - 0.24, -0.274, z - 0.031, b + 0.227, 0.494, z + 0.069, stone);
      for (const u of [l + 0.071, b - 0.317])
        B(u - 0.042, 0.212, z + 0.046, u + 0.036, 0.466, t - 0.393, bronze);
      for (let j = 1; j < 5; j++)
        panel(b - 0.231, b - 0.043, 0.382, z + 0.491 + j * 0.259, z + 0.519 + j * 0.259, cream);
      B(l - 0.353, -0.368, t + 0.081, b + 0.344, 0.088, t + 0.259, redbrick);
      for (const u of [l - 0.269, b + 0.269]) {
        B(u - 0.112, -0.333, z, u + 0.112, 0.023, t + 0.119, russet);
        for (const a of [z + 0.068, t - 0.176]) B(u - 0.171, -0.441, a, u + 0.171, 0.028, a + 0.189, stone);
      }
      break;
    case 359857:
      pairDoors(x, rad * 2, z, t - z, 0.531, timber, iron);
      B(l - 0.179, -0.263, z - 0.078, b + 0.179, 0.549, z + 0.051, stone);
      B(l - 0.071, -0.218, z + 0.049, b + 0.071, 0.534, z + 0.09, brass);
      for (const u of [l - 0.122, b + 0.122]) {
        quoin(u - 0.113, u + 0.113, 0.016, z - 0.011, z + 0.582, stone, 3, 0.34);
        for (const a of [t - 0.142, t + 0.081]) B(u - 0.154, -0.349, a, u + 0.158, 0.104, a + 0.13, band);
      }
      for (const u of [x - 0.462, x - 0.197, x + 0.197, x + 0.462])
        B(u - 0.018, 0.367, t - 0.388, u + 0.018, 0.56, t - 0.086, brass);
      B(l - 0.246, -0.213, t + 0.012, b + 0.249, 0.022, t + 0.236, russet);
      for (const u of [l - 0.194, b + 0.194]) B(u - 0.087, -0.249, z, u + 0.087, 0.149, t + 0.13, russet);
      tablet(x, -0.261, t + 0.038, no, lead);
      monogram51(x,t+.362);
      break;
    case 357088:
      if (!p) pairDoors(x, rad * 2, z, t - z, 0.428, timber, iron);
      else westLeaf(x, rad, z, t, '', 0.289, oak, 0.174);
      tablet(x, -0.144, t + 0.039, no, timber);
      break;
    case 357349:
      westLeaf(x, rad, z, t, '164', 0.403, iron, -0.243);
      for (const a of [l - 0.118, b + 0.118]) {
        B(a - 0.147, -0.231, z, a + 0.147, 0.049, t + 0.124, russet);
        for (const u of [a - 0.073, a, a + 0.073]) reed(u, -0.244, z + 0.38, t - 0.149, 0.018, oak);
        B(a - 0.191, -0.271, t - 0.176, a + 0.196, 0.046, t + 0.147, band);
      }
      B(l + 0.059, 0.197, z + 0.107, b - 0.332, 0.363, z + 0.274, brass);
      B(l - 0.133, -0.251, z - 0.053, b + 0.14, 0.419, z + 0.044, band);
      B(l - 0.332, -0.551, t + 0.129, b + 0.315, 0.102, t + 0.265, lead);
      B(l - 0.317, -0.558, t + 0.137, b + 0.303, -0.471, t + 0.17, lamp);
      break;
    case 357168:
      if (!p) pairDoors(x, rad * 2, z, t - z, 0.417, moss, timber);
      else westLeaf(x, rad, z, t, no, 0.521, oak, -0.241);
      if (!p) tablet(x, 0.312, t - 0.272, no, iron);
      break;
    case 357207:
      if (p === 2) pairDoors(x, rad * 2, z, t - z, 0.307, oak, cream);
      else westLeaf(x, rad, z, t, no, 0.401, timber, 0.234);
      if (p === 2) tablet(x, 0.204, t - 0.277, no, timber);
      break;
    default:
      return false;
  }
  return true;
}
// Both 1970 wings have a built-in garage (MM160011 p.96, ACO 10574 and
// the 183 listing). The aerial shows a car on the south apron and an
// independent northern drive. The 2.20 m central recess is for the two
// front doors. Their positions within the recess are reconstructed.
export function madison181(r, h) {
  const north = r.ordinal === 0;
  const { a, d, w } = r;
  if (r.ordinal !== 1) {
    const trim = north ? timber : lead;
    B(0.014, -0.606, 0.108, w - 0.015, 0.418, 0.194, stone);
    for (const u of [0.159, w - 0.159]) {
      B(u - 0.16, -0.068, 0.137, u + 0.16, 0.334, 2.812, bark);
      B(u - 0.119, -0.124, 0.154, u + 0.122, 0.046, 0.476, concrete);
      B(u - 0.134, -0.137, 2.062, u + 0.139, 0.017, 2.316, trim);
      B(u - 0.065, -0.158, 2.091, u + 0.067, -0.114, 2.274, lamp);
    }
    const left = 0.308,
      right = w - 0.308;
    const width = right - left;
    B(left, 0.267, 0.174, right, 1.634, 0.207, stone);
    panel(left, right, 1.621, 0.199, 2.602, iron);
    // Only the north door has a vision band. Keep the track and the
    // storage ledge behind it. Fittings are inferred, not surveyed.
    if (north) {
      for (const u of [left+.102,right-.102]) {
        B(u-.035,.342,2.272,u+.035,1.634,2.354,lead);
        B(u-.025,.442,2.345,u+.025,.493,2.62,iron);
      }
      B(left+.087,1.166,1.969,right-.299,1.632,2.009,timber);
      for (const q of [.162,.419,.725])
        B(left+q*width,1.197,1.72,left+q*width+.027,1.623,1.97,lead);
      for(const [f,h,m] of [[.206,.187,cream],[.281,.219,russet],[.417,.147,clay]]){
        const x=left+f*width;
        rod(v(x,1.349,2.009),v(x,1.349,2.009+h),.083,m,8);
        rod(v(x,1.349,2.009+h),v(x,1.349,2.022+h),.089,lead,8);
      }
      const x=left+.606*width;
      B(x,1.224,2.009,x+.428,1.593,2.181,redbrick);
      B(x-.009,1.215,2.177,x+.437,1.599,2.201,iron);
      for(const u of [x+.048,x+.363]) B(u,1.201,2.133,u+.029,1.226,2.198,brass);
    }
    for (let j = 0; j < 8; j++) {
      const z = 0.183 + j * 0.296;
      if (j === 6 && north) {
        panel(left, right, 0.159, z, z + 0.291, glazing(-7));
        for (let i = 1; i < 4; i++) {
          const x = left + i * width * 0.25;
          B(x - 0.031, 0.124, z, x + 0.031, 0.188, z + 0.291, lead);
        }
      } else {
        B(left, 0.123, z, right, 0.277, z + 0.277, north ? band : cream);
        if (j > 0 && j < 6)
          for (let i = 0; i < 3; i++) {
            const x = left + (i * width) / 3;
            B(x + 0.071, 0.113, z + 0.052, x + width / 3 - 0.071, 0.124, z + 0.224, north ? oak : sill);
          }
      }
      B(left, 0.149, z + 0.274, right, 0.327, z + 0.294, trim);
    }
    B(w * 0.5 - 0.114, 0.073, 1.109, w * 0.5 + 0.117, 0.127, 1.143, lead);
    B(-0.033, -0.243, 2.523, w + 0.031, 0.203, 2.769, trim);
    panel(0, w, 0, 2.754, 3.758, bark);
    panel(0, 0.33, 0, 3.758, h, bark);
    panel(w - 0.33, w, 0, 3.758, h, bark);
    sash(0.33, w - 0.33, 0, 3.758, h - 0.847, north ? 2 : 3, trim, true);
    furnish(north?'B':'T',.33,w-.33,0,3.758,h-.847,1.24);
    if(north)for(const q of [left+.174,right-.174]) B(q-.037,.108,.293,q+.037,.14,1.883,trim);
    else B(left+.047,.077,2.415,right-.05,.132,2.452,lead);
    panel(0.33, w - 0.33, 0, h - 0.847, h, bark);
    B(-0.09, -0.353, h - 0.168, w + 0.092, 0.151, h + 0.046, lead);
    B(0.201, -0.178, 3.519, w - 0.202, 0.069, 3.664, trim);
    return;
  }
  const dir = d.unit(),
    k = Z.cross(dir),
    rise = 0.859,
    top = 3.342;
  const parts = [
    ['181', 0.75, lead, 0.122],
    ['183', 0.25, timber, -0.117],
  ];
  for (const [no, f, trim, side] of parts) {
    const x = w * f,
      mid = x - w * 0.25,
      right = x + w * 0.25;
    const r = 0.462;
    panel(mid, x - r, 0, 0.102, top, bark);
    panel(x + r, right, 0, 0.102, top, bark);
    panel(x - r, x + r, 0, 0.103, rise, bark);
    westLeaf(x, r, rise, top, no, 0.228, trim, side);
    B(x - 0.462, -0.877, top + 0.027, x + 0.462, 0.091, top + 0.163, trim);
    B(x - 0.177, -0.676, top + 0.008, x + 0.177, -0.543, top + 0.041, lamp);
    const p = a.add(dir.scale(mid + 0.038)).sub(k.scale(2.231));
    const q = a.add(dir.scale(right - 0.038));
    block(p.x, p.y, q.x, q.y);
    connection(357190, a, k, x, w * 0.5, 2.211, 0.185);
  }
  stoop(w * 0.5, -1.084, w - 0.027, 1.084, 4, rise);
  B(w * 0.5 - 0.042, -0.381, rise, w * 0.5 + 0.042, 0.142, top + 0.19, lead);
  for (let i = 0; i < 8; i++)
    B(0.017, -0.127, top + i * 0.113, w - 0.012, 0.081, top + 0.095 + i * 0.113, oak);
  panel(0.017, w - 0.017, 0, top, h, bark);
  B(-0.038, -0.776, h - 0.154, w + 0.044, 0.091, h + 0.041, lead);
  for (const u of [0.042, w - 0.041]) B(u - 0.042, -0.412, top, u + 0.042, 0.093, h, lead);
}
export function photoWall(id, r, z, d, h) {
  const p = r.ordinal,
    w = r.w,
    x = w * 0.5,
    t = z + d;
  if (id === 359903 && p === 2) {
    B(-0.036, -0.616, t - 0.146, w + 0.017, 0.114, t + 0.039, timber);
    lattice(0.016, w - 0.018, -0.554, t + 0.047, t + 0.86, timber);
    for (const u of [0.077, w - 0.074]) B(u - 0.054, -0.629, t, u + 0.054, 0.038, t + 0.901, timber);
  } else if (id === 356981 && p === 2) {
    // Broad glazed southern ground opening with a low crosshead, as on p.56.
    const c = w * 0.375;
    B(c - 1.296, -0.391, z + 0.437, c + 1.309, 0.065, z + 0.571, sill);
    lattice(c - 1.16, c + 1.169, -0.297, z + 0.606, z + 1.068, iron, 0.194);
    for (const u of [c - 1.017, c + 1.018]) bracket(u, -0.062, z + 0.517, 0.111, 0.327, stone);
    B(c - 1.238, -0.268, t - 0.447, c + 1.238, 0.021, t - 0.338, lead);
  } else if (id === 357291 && p === 1) {
    rake(-0.185, w + 0.208, 1.688, t - 0.039, 0.807, moss, plum);
    for (const u of [0.143, w - 0.16])
      rod(v(u, -1.108, z + 0.412), v(u, -1.108, t - 0.238), 0.122, moss, 8, 0.093);
    B(-0.176, -1.717, t - 0.178, w + 0.179, -1.561, t - 0.081, plum);
  } else if (id === 359830 && p === 1) {
    // Deep masonry string spanning only the projecting section at 84.
    const a = w * 0.606;
    B(-0.047, -0.349, t - 0.091, a + 0.041, 0.076, t + 0.117, russet);
    for (let i = 0; i < 18; i++) {
      const x0 = 0.155 + (i * (a - 0.212)) / 18;
      B(x0 - 0.071, -0.319, t - 0.277, x0 + 0.071, -0.018, t - 0.073, clay);
    }
    for (const u of [0.078, a - 0.114]) B(u - 0.116, -0.231, z, u + 0.116, 0.067, t - 0.196, russet);
  } else if (id === 359848) {
    B(-0.078, -0.292, z - 0.121, w + 0.066, 0.072, z + 0.017, sill);
    for (let j = 0; j < 4; j++) panel(0.029, w * 0.721, -0.122, 0.239 + j * 0.223, 0.441 + j * 0.223, stone);
    // Three pale sashes share one stone water table on the wide front at 86.
    // Their single brick arch is fitted at the opening in houses.js.
    B(0.241, -0.23, z + 0.322, w * 0.75 - 0.211, 0.051, z + 0.421, stone);
    for (const u of [w * 0.125, w * 0.375, w * 0.625]) {
      B(u - 0.738, -0.291, z + 0.416, u + 0.738, 0.051, z + 0.509, sill);
      const low = z + d * 0.183,
        high = z + d * 0.793;
      for (const a of [u - 0.553, u + 0.553]) B(a - 0.024, -0.055, low, a + 0.024, 0.081, high, cream);
      for (const k of [0.33, 0.72]) {
        const t = low + (high - low) * k;
        B(u - 0.536, -0.019, t, u + 0.536, 0.059, t + 0.047, cream);
      }
      panel(u - 0.557, u + 0.557, 0.402, high - 0.443, high, stone);
    }
  } else if (id === 359826 && p === 2) {
    for (const u of [0.199, w - 0.196]) {
      B(u - 0.182, -0.182, t + 0.111, u + 0.182, 0.093, h + 0.386, redbrick);
      B(u - 0.219, -0.269, h + 0.333, u + 0.219, 0.122, h + 0.443, band);
    }
    for (let i = 0; i < 6; i++)
      B(0.468 + 0.543 * i, -0.149, h - 0.183, 0.804 + 0.543 * i, 0.131, h + 0.164, redbrick);
  } else if (id === 359857) {
    const x0 = w * 0.5;
    B(x0 - 1.057, -0.316, z + 0.37, x0 + 1.069, 0.052, z + 0.53, stone);
    for (let j = 0; j < 10; j++)
      panel(x0 - 0.884 + 0.184 * j, x0 - 0.854 + 0.184 * j, 0.014, z + 0.573, z + d * 0.421, cream);
    for (const u of [x0 - 0.973, x0 + 0.974])
      B(u - 0.084, -0.141, z + 0.337, u + 0.084, 0.018, t - 0.418, russet);
  } else if (id === 357088 && p !== 1) {
    const y = p === 2 ? 1.46 : 1.247;
    rake(-0.21, w + 0.259, y, t - 0.129, 0.453, cream, shingles);
    for (const u of [0.113, w - 0.109]) {
      B(u - 0.182, -1.282, 0.133, u + 0.182, -0.951, z + 0.644, redbrick);
      B(u - 0.214, -1.313, z + 0.59, u + 0.214, -0.906, z + 0.746, stone);
      if (p === 2) B(u - 0.149, -1.253, z + 0.732, u + 0.149, -0.973, t - 0.107, redbrick);
      else rod(v(u, -1.112, z + 0.741), v(u, -1.112, t - 0.16), 0.093, cream, 8);
      B(u - 0.177, -1.281, t - 0.327, u + 0.184, -0.938, t - 0.106, p === 2 ? stone : cream);
      B(u - 0.083, -y - 0.016, t - 0.225, u + 0.087, 0.06, t - 0.132, cream);
    }
  } else if (id === 357349) {
    // The outer upper floor was reclad: the brick ground storey remains.
    B(-0.054, -0.132, t - 0.204, w + 0.048, 0.073, t + 0.091, lead);
    if (p === 0)
      for (let j = 0; j < 7; j++)
        panel(0.111, w - 0.142, -0.031, t + 0.132 + 0.076 * j, t + 0.19 + 0.076 * j, band);
  } else if (id === 357168 && p !== 1) {
    if (!p) {
      // Open gallery over 166, partly glazed end at 168.
      B(0.108, -1.302, t - 0.087, w - 0.14, 0.137, t + 0.043, oak);
      // The projecting oak deck sits on the white verandah beams.
      // MM160011 p.70 shows the gallery. Beam sections, diagonal
      // braces and drainage are inferred. Do not lower it over the door.
      B(.103,-1.303,t-.229,w-.136,-.947,t-.072,white);
      for(const u of [.17,w-.17]){
        B(u-.089,-1.247,t-.418,u+.089,-.104,t-.252,cream);
        rod(v(u,-1.095,t-.97),v(u,-.528,t-.342),.059,white,6);
      }
      B(.049,-1.369,t-.124,w-.082,-1.28,t-.042,lead);
      rod(v(.103,-1.338,t-.085),v(.103,-1.293,t-.454),.051,lead,6);
      rod(v(.103,-1.293,t-.454),v(.103,-.173,t-.586),.051,lead,6);
      rod(v(.103,-.173,t-.565),v(.103,-.173,.247),.044,lead,6);
      lattice(0.164, w - 0.194, -1.241, t + 0.13, t + 0.947, moss);
      for (const u of [0.195, w - 0.217]) B(u - 0.064, -1.305, t, u + 0.064, -1.139, t + 0.981, oak);
    } else {
      B(0.036, -1.227, z + 0.03, w * 0.202, -0.069, z + 1.017, russet);
      B(w * 0.806, -1.227, z + 0.03, w - 0.038, -0.069, z + 1.017, russet);
      for (const u of [0.21, w - 0.213]) {
        // Carry the front of each projecting white post back to its
        // masonry pier. The old return stopped short of the column face.
        B(u-.163,-1.324,.135,u+.163,-1.168,z+.904,russet);
        B(u-.185,-1.362,z+.882,u+.185,-1.012,z+1.035,sill);
        B(u-.151,-1.341,z+1.023,u+.151,-1.064,z+1.174,cream);
        B(u-.122,-1.319,z+1.154,u+.122,-1.096,t-.231,white);
        B(u-.154,-1.349,t-.475,u+.154,-.953,t-.347,cream);
        rod(v(u,-1.219,t-.951),v(u,-.593,t-.291),.057,white,6);
        B(u-.094,-1.123,t-.349,u+.094,-.031,t-.208,white);
      }
      B(.032,-1.381,t-.196,w-.027,-1.205,t-.103,lead);
      rod(v(w-.145,-1.347,t-.148),v(w-.145,-.282,t-.507),.044,lead,6);
      rod(v(w-.145,-.282,t-.507),v(w-.145,-.282,.287),.044,lead,6);
      B(0.114, -1.31, t - 0.361, w - 0.115, -1.107, t - 0.17, cream);
      for (let j = 0; j < 9; j++)
        panel(0.2 + (j * (w - 0.334)) / 9, 0.24 + (j * (w - 0.334)) / 9, -1.324, t - 0.337, t - 0.198, white);
    }
  } else if (id === 357207 && p === 1) {
    for (const u of [w * 0.25, w * 0.75]) {
      const left = u - 1.124,
        right = u + 1.124;
      for (const [a, b] of [
        [z - 0.869, z + 0.612],
        [t - 0.434, t + 0.427],
      ]) {
        B(left, -0.984, a, right, -0.868, b, plum);
        for (let j = 1; j < 10; j++) panel(left + 0.219 * j, left + 0.219 * j + 0.029, -0.991, a, b, russet);
        B(left - 0.052, -1.029, b - 0.039, right + 0.052, -0.819, b + 0.047, cream);
      }
    }
  } else if (id === 357207) {
    rake(0.031, w - 0.037, 1.613, t - 0.106, 0.489, timber, shingles);
    for (const u of [0.217, w - 0.212]) B(u - 0.113, -1.223, z, u + 0.113, -0.977, t - 0.107, timber);
  }
}
export function inventoryYard(id) {
  switch (id) {
    case 359848:
      B(208.041,1106.181,.142,209.214,1112.337,.382,band);
      B(208.219,1106.325,.379,209.048,1112.196,.409,soil);
      for(const [x,y,k,w,t] of [[208.571,1106.744,'Box',.89,1.113],[208.777,1107.529,'Hosta',.782,.714],
         [208.479,1108.48,'Spirea',.93,.936],[208.704,1109.266,'Striped',.721,1.157],
         [208.461,1110.423,'Sedge',.628,.591],[208.66,1111.63,'Hydrangea',1.091,1.006]])
        shrub(x,y,species[k],w,t,.409,y*.72);
      break;
    case 357190:
      for (const [y, b, x] of [
        [1420.392, 1423.874, 239.624],
        [1425.832, 1429.081, 238.804],
      ]) {
        B(226.793, y, 0.101, x, b, 0.164, concrete);
        for (const end of [229.315, 231.834, 234.312, 236.812])
          B(end, y + 0.01, 0.163, end + 0.027, b - 0.007, 0.166, band);
        for (const d of [y + 0.037, b - 0.164]) B(226.782, d, 0.124, x, d + 0.122, 0.174, band);
      }
      border([230.412, 1429.426], [236.073, 1429.426], species.Yew, 0.673, 0.714, 1.111);
      border([229.903, 1419.987], [235.172, 1419.98], species.Hosta, 0.637, 0.638, 0.822);
      // 183's second-storey rear deck overlooks the private yard.
      B(260.124, 1425.346, 3.475, 261.673, 1428.613, 3.699, oak);
      for (const y of [1425.451, 1428.541]) {
        B(261.434, y - 0.061, 0.131, 261.596, y + 0.062, 4.686, timber);
        B(260.131, y - 0.037, 4.598, 261.633, y + 0.041, 4.694, timber);
      }
      for (let n = 0; n <= 18; n++) {
        const y = 1425.49 + n * 0.167;
        B(261.513, y - 0.019, 3.671, 261.566, y + 0.019, 4.617, lead);
      }
      B(261.467, 1425.411, 4.596, 261.639, 1428.619, 4.702, timber);
      break;
    case 357207:
      B(209.453, 1539.173, 0.123, 213.431, 1546.077, 0.166, concrete);
      B(209.574,1542.389,.166,213.415,1542.431,.174,stone);
      for(const y of [1539.306,1545.878]){
        B(209.443,y,.156,213.441,y+.122,.229,band);
        for(const x of [210.55,211.863])B(x,y-.015,.211,x+.019,y+.136,.233,stone);
      }
      B(209.584,1539.643,.16,210.043,1545.592,.213,soil);
      for(const [y,k,s,h]of [[1540.02,'Hosta',.721,.632],[1540.828,'Box',.765,1.17],
        [1543.149,'Hydrangea',.864,1.031],[1544.041,'Sedge',.737,.571],[1545.074,'Lily',.652,.778]])
        shrub(209.811,y,species[k],s,h,.213,y*.693);
      break;
  }
}

// Address-specific furnishings in the 0.72 m-wide bay lightwells. Pull
// the table, shutters and curtain hem behind the glass's 0.139 m setback.
export function pairedLight(id, x, dx, depth, z, h, bay, floor) {
  const e = dx * 0.592,
    y = -depth,
    t = h - 0.201,
    base = z + 0.214;
  if (id === 357168) {
    // Paired street lights have separate reveals. The wall shelves
    // begin behind the old 0.72 m return and stop short of the back.
    const rear=y+(floor?1.131:1.428);
    const l=bay===0?x-e+.097:x+e-.587;
    B(l,rear-.384,base-.186,l+.483,rear,base+.394,oak);
    B(l-.024,rear-.417,base+.39,l+.524,rear+.037,base+.439,sill);
    if(bay===0)for(let k=0;k<5;k++){
      const u=l+.041+k*.074;
      B(u,rear-.373,base+.439,u+.061,rear-.162,base+.594+.039*(k%3),k===1?plum:cream);
    }else B(l+.114,rear-.273,base+.44,l+.386,rear-.061,base+.626,lead);
    if (bay === 0) {
      B(x - e - 0.11, y - 0.168, z - 0.131, x + e + 0.11, y + 0.074, z - 0.044, moss);
      if (floor) {
        B(x - e - 0.047, y - 0.105, z - 0.796, x + e + 0.047, y + 0.068, z - 0.135, plum);
        for (const u of [x - e, x - e * 0.485, x, x + e * 0.485, x + e])
          B(u - 0.038, y - 0.146, z - 0.814, u + 0.038, y - 0.066, z - 0.099, moss);
      }
      for (const sign of [-1, 1]) {
        const u = x + (e - 0.259) * sign;
        const point = (k, level) =>
          v(
            u + sign * (k * 0.052 - 0.182) * (1 - level * 0.136),
            y + 0.351 + Math.cos(k * 2.7) * 0.051,
            base + (t - base) * level,
          );
        for (let k = 0; k < 7; k++) quad(point(k, 0), point(k + 1, 0), point(k + 1, 1), point(k, 1), cream);
      }
      if (!floor) {
        B(x - 0.429, y + 0.371, base, x + 0.453, y + 0.649, base + 0.233, oak);
        B(x - 0.473, y + 0.34, base + 0.216, x + 0.482, y + 0.683, base + 0.283, timber);
        B(x - 0.341, y + 0.417, base + 0.287, x - 0.193, y + 0.574, base + 0.482, white);
      }
    } else {
      B(x - e - 0.126, y - 0.19, z - 0.153, x + e + 0.126, y + 0.064, z - 0.036, cream);
      B(x - 0.058, y - 0.121, z, x + 0.058, y + 0.109, h, white);
      for (let n = 0; n < (floor ? 5 : 10); n++) {
        const a = t - 0.092 * n;
        quad(
          v(x - e, y + 0.276, a - 0.089),
          v(x + e, y + 0.276, a - 0.089),
          v(x + e, y + 0.311, a - 0.017),
          v(x - e, y + 0.311, a - 0.017),
          sill,
        );
      }
      if (!floor) B(x - e, y + 0.417, base + 0.064, x + e, y + 0.678, base + 0.317, oak);
    }
  } else if (id === 357207) {
    // The two bays now have one continuous floor behind all three
    // panes. Keep each shade in front of its own furnishings.
    const head = t - (t - base) * (bay===1?(floor?.231:.172):(floor?.338:.294));
    B(x - e, y + 0.352, head, x + e, y + 0.428, t, cream);
    B(x - e, y + 0.287, head - 0.051, x + e, y + 0.437, head + 0.011, oak);
    if (bay === 1) {
      for (let n = 0; n < 8; n++) {
        const q = x - e + n * e * 0.25;
        panel(q, q + e * 0.198, y + 0.281, head - (floor ? 0.491 : 0.227), head - 0.049, white);
      }
    }else{
      for(const u of [x-e+.103,x+e-.103])B(u-.032,y+.243,base,u+.032,y+.318,head,oak);
    }
  }
}

// Madison HCD inventory MM160011, pp. 53, 56, 61, 63, 79.
// Windows in the upper storeys do not always line up with the ground
// floor. Cut a separate ribbon of masonry per floor so the paired lights,
// deep third-storey parapet and half-height attic windows have real reveals.
import { wall } from './survey-houses.js';
export function inventoryOpenings(id, r, j, b, z, d, m) {
  const { w, ordinal: p } = r,
    lo = z + j * d,
    t = lo + d;
  if (!j) return false;
  let windows;
  if (id === 356981 && p === 2) {
    windows =
      j === 1
        ? [
            [0.67, 1.91, lo + 0.524, t - 0.411, 1, white],
            [2.88, 4.11, lo + 0.524, t - 0.411, 1, white],
            [5.777, 6.926, lo + 0.624, t - 0.489, 1, cream],
            [8.37, 9.629, lo + 0.622, t - 0.492, 1, cream],
          ]
        : [
            [0.779, 2.136, lo + 0.79, t - 0.572, 2, white],
            [4.63, 5.426, lo + 0.936, t - 0.733, 1, white, -0.177],
            [5.57, 6.509, lo + 0.863, t - 0.724, 1, white, -0.177],
            [6.65, 7.467, lo + 0.936, t - 0.733, 1, white, -0.177],
          ];
    if (!b && j === 2) {
      B(4.129, -0.313, lo + 0.552, 8.054, 0.064, lo + 0.742, stone);
      B(4.082, -0.369, t - 0.638, 8.109, 0.091, t - 0.552, cream);
      for (const u of [4.268, 7.991]) B(u - 0.134, -0.26, lo + 0.683, u + 0.134, 0.082, t - 0.562, redbrick);
    }
  } else if (id === 359903 && p === 1) {
    windows = [
      [1.084, 2.509, lo + 0.487, t - 0.512, 1, timber],
      [2.912, 4.333, lo + 0.487, t - 0.512, 1, timber],
    ];
  } else if (id === 359848) {
    windows = [
      [1.448, 2.682, lo + 0.532, t - 0.476, 1, cream],
      [2.944, 4.19, lo + 0.532, t - 0.476, 1, cream],
      [5.124, 5.835, lo + 1.02, t - 0.573, 1, moss],
      [6.433, 7.206, lo + 0.939, t - 0.573, 1, moss],
    ];
    if (!b) {
      B(1.127, -0.294, lo + 0.367, 4.499, 0.081, lo + 0.531, stone);
      B(4.939, -0.198, lo + 0.833, 7.356, 0.051, lo + 0.952, band);
    }
  } else if (id === 359826 && p === 2) {
    windows = [
      [0.576, 1.838, lo + 0.546, t - 0.561, 1, cream],
      [2.129, 3.426, lo + 0.546, t - 0.561, 1, cream],
    ];
  } else if (id === 359857) {
    windows = [
      [2.813, 3.926, lo + 0.772, t - 0.562, 1, timber],
      [4.128, 5.268, lo + 0.772, t - 0.562, 1, timber],
    ];
    if (!b) {
      B(2.574, -0.22, lo + 0.613, 5.549, 0.047, lo + 0.772, band);
      for (const x of [3.369, 4.697]) archCourse(x, -0.155, t - 0.559, 0.603, 0.223, 0.134, russet, 9);
    }
  } else return false;
  if (!b) {
    wall(w, lo, t, m, windows);
    if([356981,359826,359854,359830].includes(id)){
      const order=j===1?'VLRS':'SRHL';
      windows.forEach(([l,r,z,h,,,dy=0],i)=>furnish(order[i],l,r,dy,z,h,1.24));
    }
    for (const [l, r, a, h] of windows) {
      B(l - 0.092, -0.184, a - 0.114, r + 0.091, 0.053, a, stone);
      B(l - 0.119, -0.142, h, r + 0.112, 0.041, h + 0.114, band);
    }
  }
  return true;
}
