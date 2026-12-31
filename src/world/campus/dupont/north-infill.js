import { furnish, volumes, readingLight } from '../spadina-north/room-fittings.js';
// Street interiors cut into the surveyed ground floors. All furniture is
// interpretive. Reuse a single glass type and opaque finishes across cuts.
import {
  B,
  M,
  v,
  rod,
  panel,
  label,
  quad,
  zinc,
  lamp,
  cream,
  oak,
  brass,
  iron,
  lead,
  ink,
  ash,
  stone,
  chalk,
  fern,
  glazing,
  door,
} from '../buildings/axis-north/fabric.js';
import { room, screen, sill, timber, archCourse, moss, band, Z } from '../spadina-north/parts.js';
import { davenportStair,davenportRail } from './walmer-crescent.js';
import { parapet,rainline } from './terrace-stone.js';
import { species, shrub } from '../spadina-north/gardens-detail.js';
import { connection } from '../spadina-north/walks.js';
const offBlack = new M(0x343237, 0.36),
  copper = new M(0x994d39, 0.29),
  oat = new M(0xd4b993, 0.0218),
  sky = new M(0x668490, 0.32),
  linen = new M(0xb6ac96, 0.25);
const pane = glazing(-7);

function table(x, y, z, w, m = oak, top = 0.774) {
  const a = x - w * 0.5,
    b = x + w * 0.5;
  B(a, y, z + top - 0.056, b, y + 0.662, z + top, m);
  for (const q of [a + 0.103, b - 0.103]) B(q - 0.028, y + 0.051, z, q + 0.028, y + 0.59, z + top - 0.05, iron);
}
function chair(x, y, z, m) {
  for (const q of [x - 0.196, x + 0.196]) B(q - 0.021, y, z, q + 0.021, y + 0.456, z + 0.422, iron);
  B(x - 0.239, y - 0.02, z + 0.405, x + 0.239, y + 0.475, z + 0.48, m);
  B(x - 0.24, y + 0.407, z + 0.479, x + 0.24, y + 0.494, z + 0.862, m);
}
function pendant(x, y, h, base, m) {
  rod(v(x, y, base + 0.11), v(x, y, h), 0.015, iron, 4);
  rod(v(x, y, base), v(x, y, base + 0.165), 0.184, m, 8);
  rod(v(x, y, base - 0.026), v(x, y, base + 0.015), 0.154, lamp, 8);
}
function banquette(a, b, y, z, m) {
  B(a, y + 0.063, z, b, y + 0.569, z + 0.362, oak);
  B(a - 0.035, y, z + 0.36, b + 0.023, y + 0.622, z + 0.485, m);
  B(a - 0.045, y + 0.538, z + 0.48, b + 0.026, y + 0.678, z + 0.957, m);
  for (let q = a + 0.66; q < b - 0.12; q += 0.66)
    panel(q - 0.01, q + 0.01, y + 0.532, z + 0.514, z + 0.907, lead);
}
function slatted(a, b, y, z, t, d, m = oak) {
  B(a, y, z, b, y + 0.044, t, lead);
  for (let x = a + 0.04; x < b - 0.042; x += d) B(x - 0.024, y - 0.038, z, x + 0.024, y + 0.024, t, m);
}
function directory(x, z, m) {
  B(x - 0.159, -0.159, z, x + 0.164, 0.092, z + 0.542, m);
  for (let i = 0; i < 4; i++)
    panel(x - 0.119, x + 0.112, -0.167, z + 0.055 + 0.061 * i, z + 0.091 + 0.061 * i, zinc);
  panel(x - 0.089, x + 0.094, -0.171, z + 0.344, z + 0.453, sky);
}
function vitrine(a, b, h, n, idx, d, m) {
  room(a, b, h, d, m, ash);
  screen(a, b, h, n, idx, ink, 0.114, 0.287, 0.177);
  B(a, -0.075, 0.104, b, 0.218, 0.195, concretePlinth);
  for (const x of [a + 0.08, b - 0.08]) B(x - 0.09, -0.115, 0.141, x + 0.091, 0.16, h, iron);
}
const concretePlinth = new M(0x95887a, 0.0214);

// CBRE marketing plan, pp. 2–3. Three adjoining western shops (40',28',28')
// and a separate east retail suite (42'). No tenant signs inferred.
export function gallery(i, w) {
  if (i === 3) {
    const c = 12.192,
      d = c + 8.5344,
      e = d + 8.5344;
    vitrine(0, c, 3.993, 8, 6, 5.461, oak);
    banquette(0.51, 7.842, 2.317, 0.202, copper);
    for (const x of [1.452, 3.761, 6.085]) {
      table(x, 1.331, 0.203, 1.357, oat);
      chair(x - 0.247, 0.671, 0.201, fern);
      pendant(x, 1.632, 3.943, 2.362, brass);
    }
    for(const [x,m] of [[1.671,ash],[3.535,cream],[3.934,ash],[5.89,copper]]) {
      rod(v(x,1.656,.977),v(x,1.656,1.003),.121,cream,9);
      rod(v(x,1.656,1.003),v(x,1.656,1.118),.049,m,9,.063);
      rod(v(x,1.656,1.118),v(x,1.656,1.121),.052,walnut,9);
    }
    slatted(0.411, 4.186, 5.207, 0.208, 3.868, 0.147);
    B(7.93, 3.93, 0.206, 11.788, 4.677, 1.163, offBlack);
    B(7.86, 3.828, 1.153, 11.833, 4.712, 1.228, cream);
    for(const z of [1.595,2.204]){
      B(7.946,4.961,z,11.68,5.454,z+.055,walnut);
      for(const [x,r,h,m] of [[8.372,.089,.276,cream],[8.653,.119,.318,sky],[9.417,.157,.381,copper],[10.242,.112,.273,ink],[10.561,.11,.283,cream],[11.283,.099,.295,brass]]){
        rod(v(x,5.145,z+.055),v(x,5.145,z+.055+h),r,m,7,r*.79);
        rod(v(x,5.145,z+.055+h),v(x,5.145,z+.092+h),r*.86,walnut,7);
      }
    }
    B(8.112,4.041,1.228,9.441,4.603,1.302,iron);
    for(const x of [8.196,9.33])B(x,4.24,1.302,x+.069,4.566,1.64,brass);
    B(8.117,4.049,1.629,9.425,4.571,1.821,ash);
    for(const x of [8.443,8.776,9.11])rod(v(x,4.236,1.49),v(x,4.236,1.645),.066,ink,6);
    vitrine(c, d, 3.995, 6, 1, 4.86, linen);
    for (const [x, y, z, k] of [
      [c + 3.882, 1.836, 0.683, stone],
      [c + 5.214, 2.315, 1.016, oat],
      [c + 6.518, 1.726, 0.392, cream],
    ]) {
      B(x - 0.534, y - 0.437, 0.204, x + 0.535, y + 0.453, 0.204 + z, k);
      B(x - 0.504, y - 0.401, 0.202 + z, x + 0.501, y + 0.423, 0.257 + z, ink);
    }
    // Three studies in different media on the actual pedestals.
    rod(v(c+3.882,1.836,.94),v(c+3.882,1.836,1.503),.194,copper,9,.317);
    rod(v(c+3.882,1.836,1.503),v(c+3.882,1.836,1.832),.317,copper,9,.117);
    for(const i of [-1,0,1]){
      const q=c+5.214+i*.178;
      rod(v(q,2.315,1.273),v(q+.123,2.221,2.169-i*i*.311),.093,i?brass:oak,4,.026);
    }
    for(const [q,u,t]of [[-.291,.268,1.361],[.284,-.271,1.713]])
      rod(v(c+6.518+q,1.726,.649),v(c+6.518+u,1.771,t),.126,fern,5,.065);
    B(c + 0.345, 4.482, 0.221, c + 2.153, 4.729, 3.889, sky);
    vitrine(d, e, 3.992, 6, 4, 5.255, cream);
    table(d + 2.43, 1.761, 0.206, 3.531, timber);
    for (const x of [d + 1.004, d + 2.155, d + 3.318]) chair(x, 2.539, 0.204, sky);
    for (const x of [d + 1.36, d + 3.434]) pendant(x, 1.884, 3.935, 2.114, ink);
    for (const z of [0.712, 1.329, 1.946]) B(d + 0.37, 4.707, z, d + 4.852, 5.201, z + 0.068, walnut);
    // Recess the reading area beyond the third demising wall.
    B(d+4.888,2.593,.204,d+5.017,5.171,3.551,ash);
    for (const [x,z]of [[.726,.78],[1.228,.78],[3.719,.78],[2.525,1.397],[3.021,1.397],[1.161,2.014],[3.912,2.014]])
      volumes(d+x,4.752,z,.481);
    for (const [x,w,n] of [[1.161,.45,3],[2.167,.296,2],[3.378,.46,5]])
      for(let i=0;i<n;i++) B(d+x+i*.028,1.867,.98+i*.058,d+x+w+i*.028,2.259,1.038+i*.058,i%2?walnut:cream);
    // Bring the third suite's book display out of the shadow of the pier.
    // Keep a clear path at the recessed entrance in bay five.
    for (const side of [d+.314,d+4.783])
      B(side,4.681,.201,side+.071,5.191,2.441,oak);
    for(const [x,z] of [[1.886,.78],[.551,2.014],[2.948,2.014]]) volumes(d+x,4.724,z,.383);
    for(const q of [d+.641,d+2.491]) {
      B(q,.478,.201,q+.069,1.164,1.572,walnut);
      B(q+.069,.514,.221,q+.082,1.101,1.553,oak);
    }
    for(const [i,z] of [.341,.928,1.537].entries()){
      B(d+.681,.482,z,d+2.518,1.164,z+.054,oak);
      if(i<2) for (const off of (i?[.748,1.354]:[1.553,1.965]))
        volumes(d+off,.522,z+.054,.387);
    }
    readingLight(d+1.996,.889,1.591,.509);
    // A screened service return separates retail from the residential hall.
    slatted(e, 34.555, 0.064, 0.153, 3.999, 0.122, zinc);
    for (const z of [0.159, 2.452, 3.911]) B(e, -0.096, z, 34.555, 0.142, z + 0.086, ink);
    lobby(34.555, w, 39, true);
  } else {
    const s = w - 12.8016;
    // The former x=5 door straddles the demising pier. Centre the glass
    // return behind it, keeping the landing on the old approach axis.
    lobby(0, 6.442, 5, false);
    vitrine(6.442, w, 3.992, 8, 1, 4.872, ash);
    B(s + 3.823, 3.115, 0.203, w - 0.402, 3.944, 1.088, cream);
    B(s + 3.76, 2.998, 1.077, w - 0.294, 4.006, 1.146, oak);
    monitor(s+5.342,3.381,1.146);
    for(const q of [11.284,14.591,16.924]) {
      const y=q>14.7?4.566:4.697;
      B(q-.319,y,1.334,q+.319,4.801,2.498,iron);
      panel(q-.278,q+.278,y-.003,1.376,2.449,sill);
      panel(q-.247,q+.247,y-.008,1.44,2.075,q<13?copper:sky);
    }
    readingLight(10.421,1.116,.979);
    readingLight(15.213,1.24,.979,.77);
    slatted(w - 3.414, w - 0.266, 4.661, 0.204, 3.814, 0.152);
    for (const x of [10.354, 12.888, 15.492]) {
      table(x, 0.838, 0.205, 1.141, oat);
      chair(x, 1.622, 0.202, offBlack);
      pendant(x, 1.375, 3.936, 2.427, copper);
    }
  }
}
const walnut = new M(0x754834, 0.0218);
function lobby(a, b, x, west) {
  const m = west ? oak : stone;
  room(a, b, 4.011, 5.811, west ? oat : ash);
  for (const [l, u] of [
    [a, x - 1.291],
    [x + 1.291, b],
  ]) {
    if (u - l > 0.07) screen(l, u, 3.988, Math.ceil((u - l) / 1.584), -1, ink, 0.086, 0.318, 0.189);
  }
  door(x, 0.402, 0.165, 2.544, 2.569, ink);
  panel(x - 1.29, x + 1.29, 0.402, 2.728, 4.005, pane);
  B(x - 1.391, -0.479, 0.117, x + 1.392, 0.481, 0.181, stone);
  for (const q of [x - 1.309, x + 1.309]) B(q - 0.086, -0.108, 0.153, q + 0.084, 0.502, 4.028, iron);
  directory(x - 1.421, 1.019, ink);
  B(x - 3.299, -1.696, 3.578, x + 3.393, 0.183, 4.142, ink);
  for (const q of [-1.592, -0.735]) B(x - 3.148, q, 3.52, x + 3.119, q + 0.068, 3.61, lamp);
  label(west ? 'ANX' : '318', x, -1.708, 3.701, 1.017, 0.299, chalk);
  const l = west ? x + 1.774 : a + 0.223,
    u = west ? b - 0.367 : x - 1.641;
  slatted(l, u, 5.513, 0.192, 3.887, 0.156, m);
  B(l, 2.276, 0.217, u, 3.029, 1.227, west ? stone : ink);
  B(l - 0.076, 2.172, 1.209, u + 0.043, 3.089, 1.314, m);
  B(l + 0.34, 2.449, 1.284, l + 0.927, 2.509, 1.672, iron);
  panel(l + 0.103, u - 0.106, 2.263, 0.345, 0.414, brass);
  for (const q of [l + 0.501, u - 0.563]) pendant(q, 2.669, 3.89, 2.153, brass);
  if (west) {
    banquette(a + 0.347, x - 1.764, 1.695, 0.207, fern);
    label('328', x + 2.226, -1.708, 3.738, 0.661, 0.215, stone);
  }
}

// The two-storey, pre-redevelopment school at the west corner, not the
// proposed apartments. Reveal, office partitions and furniture are estimates.
const campusBlue = new M(0x24567e, 0.33);
export function framedLight(l, r, z, t, cols, bar, d, finish, back, floor = z < 1.15 ? 0.197 : z) {
  panel(l, r, d, floor, t, back);
  panel(l, r, 0.164, z, t, pane);
  for (const q of [l, r]) {
    // Face the return into the room on both jambs. A single winding
    // leaves the right side open in a raking view along Davenport.
    if (q === l) quad(v(q, 0, floor), v(q, d, floor), v(q, d, t), v(q, 0, t), linen);
    else quad(v(q, 0, floor), v(q, 0, t), v(q, d, t), v(q, d, floor), linen);
    B(q - 0.078, -0.071, z - 0.042, q + 0.076, 0.092, t + 0.04, finish);
  }
  quad(v(l, 0, floor), v(r, 0, floor), v(r, d, floor), v(l, d, floor), stone);
  quad(v(l, 0, t), v(l, d, t), v(r, d, t), v(r, 0, t), cream);
  if (floor !== z) {
    panel(l, r, 0.154, floor, z, stone);
    B(l, -0.007, z - 0.063, r, 0.213, z + 0.039, finish);
  }
  for (let j = 1; j < cols; j++) {
    const q = l + ((r - l) * j) / cols;
    // The ends meet the sill and soffit and the back lies beyond
    // the glass. Keep the front and both reveals.
    const a = q - 0.028,
      b = q + 0.028;
    panel(a, b, 0.067, z, t, finish);
    quad(v(a, 0.067, z), v(a, 0.067, t), v(a, 0.197, t), v(a, 0.197, z), finish);
    quad(v(b, 0.067, z), v(b, 0.197, z), v(b, 0.197, t), v(b, 0.067, t), finish);
  }
  if (bar) B(l, 0.049, z + (t - z) * bar - 0.037, r, 0.186, z + (t - z) * bar + 0.025, finish);
  B(l - 0.106, -0.157, z - 0.142, r + 0.106, 0.171, z - 0.012, sill);
}
function monitor(x, y, z) {
  B(x - 0.129, y - 0.029, z, x + 0.121, y + 0.132, z + 0.038, ink);
  B(x - 0.045, y + 0.073, z, x + 0.045, y + 0.129, z + 0.312, zinc);
  B(x - 0.292, y - 0.082, z + 0.143, x + 0.292, y + 0.019, z + 0.503, iron);
  panel(x - 0.086, x + 0.083, y - 0.086, z + 0.267, z + 0.334, ash);
}
function classroom(w, h, m) {
  const width = (w - 2.6) / 6;
  for (let j = 0; j < 6; j++) {
    const a = 2.6 + j * width,
      b = a + width,
      l = a + 0.214,
      r = b - 0.218;
    const u = (l + r) * 0.5;
    for (const k of [0, 1]) {
      const z = (k * h) / 2,
        t = z + h / 2,
        base = z + (k ? 0.872 : 0.713),
        head = t - 0.506;
      panel(a, l, 0, z, t, m);
      panel(r, b, 0, z, t, m);
      panel(l, r, 0, z, base, m);
      panel(l, r, 0, head, t, m);
      framedLight(l, r, base, head, 3, 0.734, k ? 1.917 : 3.993, iron, [chalk, oat, linen, ash, cream, sky][j]);
      B(l - 0.104, -0.065, head + 0.059, r + 0.106, 0.083, head + 0.16, band);
      const shade = [0.447, 0.058, 0.263, 0.064, 0.55, 0.169][j];
      panel(l + 0.055, r - 0.055, 0.426, head - shade * (k ? 1.39 : 1), head - 0.012, linen);
      B(l + 0.144, 0.824, head - 0.114, r - 0.124, 1.04, head - 0.059, lamp);
      if (k) continue;
      if (j === 0) {
        // low admissions counter and projecting directory case
        B(l + 0.064, 0.941, base, r - 0.172, 1.652, 1.209, oak);
        B(l + 0.041, 0.866, 1.202, r - 0.119, 1.79, 1.283, cream);
        monitor(u + 0.446, 1.514, 1.277);
        panel(l + 0.223, l + 1.107, 0.852, 0.895, 1.127, campusBlue);
        B(l + 0.213, 2.963, 0.719, l + 1.432, 3.365, 2.638, lead);
        for (let i = 0; i < 5; i++)
          B(l + 0.293, 2.933, 0.854 + i * 0.34, l + 1.343, 3.067, 1.161 + i * 0.34, ash);
      } else if (j === 1 || j === 3 || j === 4) {
        table(u, 1.041, 0.209, 2.761, oak);
        for (const q of [u - 0.756, u + 0.756]) {
          chair(q, 1.816, 0.213, j === 3 ? campusBlue : offBlack);
          if (j !== 3) monitor(q, 1.231, 0.98);
        }
        B(l + 0.247, 3.794, 1.143, r - 0.21, 3.996, 2.574, j === 3 ? sky : stone);
        panel(l + 0.302, r - 0.252, 3.787, 1.218, 2.5, j === 4 ? campusBlue : chalk);
      } else if (j === 2) {
        B(l + 0.428, 3.061, base, r - 0.382, 3.946, 2.54, oak);
        for (let q = 0; q < 3; q++) {
          const x = l + 0.521 + 0.776 * q;
          B(x, 3.016, 0.856, x + 0.718, 3.083, 2.489, oat);
          B(x + 0.574, 2.951, 1.411, x + 0.611, 3.047, 1.729, iron);
        }
        banquette(l + 0.167, r - 0.213, 1.109, 0.447, sky);
      } else {
        table(u, 2.207, 0.204, 2.676, stone, 1.004);
        B(l + 0.232, 1.302, base, l + 0.797, 1.633, 2.651, campusBlue);
        for (const q of [u - 0.491, u + 0.489]) {
          B(q - 0.329, 2.239, 1.206, q + 0.339, 2.741, 1.438, oak);
          B(q - 0.284, 2.414, 1.437, q + 0.242, 2.679, 1.678, cream);
        }
      }
    }
  }
}
export function school(w, h, m) {
  classroom(w, h, m);
  panel(0, 2.6, 0, 2.65, h, m);
  room(0.051, 2.36, 2.684, 4.38, ash);
  screen(0.058, 2.353, 2.669, 1, 0, ink, 0.091, 0.271, 0.184);
  panel(0, 0.058, 0, 0.12, 2.659, m);
  panel(2.353, 2.6, 0, 0.12, 2.669, m);
  B(-0.07, -1.358, 2.623, 2.741, 0.126, 2.871, ink);
  B(0.162, -1.205, 2.595, 2.306, -1.122, 2.647, lamp);
  for (const x of [0.184, 2.252]) rod(v(x, -1.282, 2.836), v(x, 0.032, 3.589), 0.027, zinc, 5);
  B(0.186, 3.783, 0.216, 2.238, 4.083, 2.529, lead);
  panel(0.344, 2.078, 3.772, 0.876, 2.268, stone);
  directory(2.481, 1.185, iron);
  // Campus lettering is geometry, not a photo of a sign.
  B(0.107, -0.269, 2.949, 2.314, 0.093, 5.926, campusBlue);
  label('F', 1.197, -0.29, 4.598, 0.853, 0.966, chalk);
  label('CASA LOMA', 1.193, -0.291, 4.029, 1.838, 0.251, chalk);
  label('500', 1.189, -0.291, 3.343, 1.026, 0.421, cream);
  B(2.741, -0.234, 3.064, 10.447, 0.078, 3.846, campusBlue);
  label('GEORGE BROWN COLLEGE', 6.584, -0.252, 3.249, 6.824, 0.368, chalk);
  B(-0.084, -0.129, h - 0.149, w + 0.106, 0.135, h + 0.021, lead);
  B(0, -0.186, 0.096, w, 0.071, 0.429, concretePlinth);
  for (const x of [0.058, w - 0.133]) {
    rod(v(x, -0.258, 0.226), v(x, -0.258, h - 0.141), 0.057, lead, 6);
    for (const z of [0.429, 2.307, 4.512, 6.541]) B(x - 0.076, -0.346, z, x + 0.076, 0.054, z + 0.038, iron);
  }
}

// The corner house 537 faces the separate, angled 2.80 m return. The
// walk serving 539 retains the original threshold axis. Widths distribute
// the seven remaining address points along the 33.49 m Davenport wall.
// Street photographic views C4313695 / C5181995. Nos.541 and 543
// share four stone risers. No.539 opens on the opposite side of its window.
const homes = [
  [539,0,4.577,true,.354,species.Yew],
  [541,4.577,9.41,true,.639,species.Hosta],
  [543,9.41,14.7,false,.127,species.Hydrangea],
  [545,14.7,19.123,true,.841,null],
  [547,19.123,23.676,false,.574,species.Yew],
  [549,23.676,28.825,true,.208,species.Box],
  [551,28.825,33.49,false,.544,species.Spirea],
];
export function davenport(r,i,w,h){
  const list=i===5?[[537,0,w,false,.692,null]]:homes;
  const o=v(...r[i]),u=v(...r[(i+1)%r.length]).sub(o).unit(),k=Z.cross(u);
  for(const [no,l,end,right,shade,plant] of list){
    const b=no===551?w:end,corner=no===537,top=3.869,mid=(l+b)/2;
    const x=corner?1.399:right?b-1.119:l+1.119;
    const left=corner||!right?l:mid,upper=corner||right?b:mid;
    const m=no===539?ink:no===545?iron:offBlack;
    davenportStair(x,left,upper,o,k,no,right,top);
    const a = right ? l : mid,
      c = right ? mid : b;
    if (!corner) {
      const f = a + 0.481,
        g = c - 0.482;
      panel(a, f, 0, 0.094, top, stone);
      panel(g, c, 0, 0.094, top, stone);
      panel(f, g, 0, 0.094, 1.274, stone);
      panel(f, g, 0, 3.291, top, stone);
      // Retain the high limestone sill but lower the interior floor to
      // the landing. Seat, chair and bookcase feet are below the sill.
      framedLight(f, g, 1.274, 3.291, 2, 0, 2.474, cream, no === 541 || no === 547 ? oat : linen,.804);
      panel(f + 0.074, g - 0.085, 0.37, 3.251 - shade, 3.254, sill);
      if (no === 543 || no === 551) {
        table((f + g) / 2, 0.652, 0.804, g - f - 0.186, oak, 0.816);
        pendant(f + 0.511, 1.071, 3.297, 2.249, brass);
        chair(g - 0.48, 1.399, 0.804, fern);
      } else if (no === 539 || no === 545) banquette(f + 0.128, g - 0.147, 1.021, 0.804, m);
      else {
        for (const z of [0.972, 1.419, 1.866]) B(f + 0.039, 1.781, z, g - 0.048, 2.403, z + 0.049, walnut);
        for(const q of [f+.035,g-.073]) B(q,1.792,.804,q+.033,2.417,2.376,oak);
        volumes(no===541?f+.142:g-.611,1.798,1.915,.461);
        for (let q = 0; q < 4; q++)
          B(f + 0.122 + q * 0.137, 1.803, 1.468, f + 0.236 + q * 0.137, 2.202, 1.767, q === 2 ? sky : oak);
      }
      davenportRail(a,c);
      if([539,545,551].includes(no)){
        // Socketed return of the short apron rail, on the planted side.
        const x=right?a+.146:c-.146;
        B(x-.039,-1.949,.524,x+.039,-1.547,1.01,iron);
        for(const z of [.613,.882])B(x-.047,-1.981,z,x+.047,-1.519,z+.041,brass);
      }
      if(no===539||no===545){
        const x=no===539?g-.414:f+.414;
        B(x-.22,.516,.804,x+.22,.94,1.42,oak);
        B(x-.248,.481,1.417,x+.248,.977,1.477,cream);
        readingLight(x,.746,1.477,no===539?.62:.804);
      }
      if(no===549){
        table((f+g)*.5,.673,.804,g-f-.304,oak,.712);
        readingLight(g-.478,.957,1.516,.694);
        volumes(f+.349,.841,1.516,.384);
      }else if(no===541){
        const u=f+.402;
        for(let z=2.073;z<2.698;z+=.077)B(f+.034,.496,z,u,.573,z+.022,oak);
        B(u-.035,.534,2.063,u-.019,.563,3.29,brass);
        B(f+.063,.534,2.063,f+.079,.563,3.29,brass);
      }else if(no===547){
        B(g-.761,.609,.804,g-.184,1.109,1.399,oak);
        B(g-.789,.578,1.399,g-.165,1.134,1.473,cream);
        volumes(g-.692,.641,1.473,.398);
      }
      if(no===543||no===551)volumes(f+.213,.79,1.62,.346);
      if (plant) {
        const wide = no === 543 || no === 549,
          depth = wide ? 1.169 : 0.726;
        B(a + 0.231, -depth - 0.431, 0.122, c - 0.236, -0.318, 0.334, sill);
        B(a + 0.283, -depth - 0.379, 0.322, c - 0.287, -0.384, 0.382, timber);
        const q = o.add(u.scale((a + c) / 2)).sub(k.scale(0.372 + depth * 0.5));
        // Place the root ball on the rim. The former call supplied a
        // canopy size as absolute elevation, suspending the whole plant.
        const n=wide?3:2,span=c-a-.673;
        for(let m=0;m<n;m++){
          const pos=q.add(u.scale(span*((m+.5)/n-.5))).add(k.scale((m%2?1:-1)*(wide?.136:.064)));
          const type=wide&&m===0?species.Striped:no===547&&m===1?species.Hosta:plant;
          shrub(pos.x,pos.y,type,Math.min(span/n,.889),m===0?.739:m===1?1.127:.818,.383,.247+m*1.94);
        }
      }
      for (const z of [0.264, 0.546, 3.417]) panel(a + 0.034, c - 0.034, -0.018, z, z + 0.023, band);
    }
    for (const [f, g] of corner
      ? [[l, b]]
      : [
          [l, mid],
          [mid, b],
        ]) {
      for (const j of [0, 1]) {
        const z = top + (j * (h - top)) / 2,
          t = z + (h - top) / 2,
          base = z + (j ? 0.827 : 0.439),
          head = t - 0.637;
        const left = f + (j ? 0.471 : 0.359),
          right = g - (j ? 0.471 : 0.359);
        panel(f, left, 0, z, t, linen);
        panel(right, g, 0, z, t, linen);
        panel(left, right, 0, z, base, linen);
        panel(left, right, 0, head, t, linen);
        const rooms={537:'TV',539:'RBSL',541:'LTVS',543:'BCHV',545:'NHRS',547:'CLVT',549:'HTLS',551:'TLVR'};
        const style=rooms[no][corner?j:(f===l?0:1)+j*2];
        const d={B:1.72,L:1.31,R:1.44,H:1.52,T:1.82,N:1.66,S:1.37,C:1.59,V:1.19}[style];
        framedLight(left, right, base, head, 2, 0, d, cream, offBlack);
        furnish(style,left,right,0,base,head,d);
        // The iron fronts repeat along the row. Interior screens and
        // book storage are estimates, inside the original glazing.
        const width=right-left,centre=(left+right)/2,height=head-base;
        const slot=corner?j:(f===l?0:1)+j*2;
        const treatment={537:'WR',539:'SCTP',541:'RPWL',543:'PLCS',
          545:'CWRS',547:'TLPR',549:'RLWC',551:'WCST'}[no][slot];
        if(treatment==='S'||treatment==='R'){
          const u=treatment==='S'?left+.056:right-.508;
          const top=head-.302;
          for(const q of [u,u+.416])B(q,.846,base+.079,q+.033,1.084,top,oak);
          for(let k=0;k<3;k++){
            const z=top-.442*k;
            B(u-.019,.826,z-.03,u+.479,1.089,z,walnut);
            if(k!==0)volumes(u+.051,.827,z,.317);
          }
        }else if(treatment==='W'||treatment==='C'){
          const span=width*(treatment==='W'?.603:.397);
          const a=treatment==='W'?left+.026:right-span-.026;
          const p=(i,z)=>v(a+span*i/12,.194+(i%2)*.038,z);
          for(let i=0;i<12;i++)quad(p(i,base+.097),p(i+1,base+.097),
            p(i+1,head-.028),p(i,head-.028),i%2?linen:no===549?sky:oat);
          B(a-.014,.192,head-.046,a+span+.014,.242,head-.021,brass);
        }else if(treatment==='P'){
          const low=head-height*(j?.753:.43);
          for(let k=0;k<7;k++){
            const a=left+.043+k*(width-.086)/7;
            panel(a,a+(width-.086)/7-.006,.202+.024*(k%2),low,head-.031,k%2?oat:linen);
          }
          B(left+.028,.193,low,right-.028,.239,low+.037,oak);
        }else{
          const lo=base+height*(j?.38:.584),u=centre+(treatment==='L'?.233:-.249);
          B(left+.006,.474,lo-.036,right-.006,.753,lo,oak);
          for(const x of [left+.033,right-.035])B(x-.028,.491,lo-.137,x+.028,.733,lo,brass);
          if(treatment==='L')volumes(u-.146,.485,lo,.307);
          else{
            rod(v(u,.602,lo),v(u,.602,lo+.189),.11,sky,8,.063);
            rod(v(u,.602,lo+.182),v(u,.602,lo+.303),.059,oak,8,.036);
          }
        }
        const glowBay={537:0,539:2,541:1,543:3,547:0,551:1}[no];
        if(glowBay===(corner?j:(f===l?0:1)+j*2)){
          const cx=(left+right)/2+(j?-.183:.157);
          pendant(cx,.814,head,head-.607-.28*shade,brass);
        }
        if (!j) {
          for (const z of [base + 0.048, base + 0.449])
            B(left - 0.069, -0.32, z, right + 0.072, -0.248, z + 0.049, iron);
          for (let x = left - 0.066; x <= right + 0.071; x += 0.146)
            panel(x - 0.014, x + 0.015, -0.286, base + 0.051, base + 0.471, iron);
          for (const x of [left - 0.065, right + 0.069])
            B(x - 0.028, -0.316, base + 0.429, x + 0.028, 0.043, base + 0.479, iron);
        } else {
          B(left - 0.058, -0.14, head, right + 0.085, 0.056, head + 0.163, sill);
          panel(left + 0.064, right - 0.067, 0.386, head - 0.491 * shade, head - 0.021, linen);
        }
      }
    }
    B(l, -0.209, top - 0.113, b, 0.106, top + 0.089, sill);
    B(l, -0.307, h - 0.323, b, 0.108, h - 0.166, cream);
    if([537,539,541,545,549].includes(no))rainline(l+.07,top,h);
    if(!corner)parapet(l,b,h,6,false,false);
  }
}

// Madison View. The west wing faces the shared landscaped court. Its
// unnumbered garden door is an inferred secondary access, not a street
// entrance. The public portal stays in bay 12 at the Madison sidewalk.
const burnt = new M(0xbe582d, 0.321);
export function courtPortal(a, b, t) {
  const x = (a + b) * 0.5;
  room(a + 0.041, b - 0.041, t - 0.142, 4.49, oat);
  screen(a + 0.065, b - 0.065, 2.583, 3, 1, ink, 0.087, 0.481, 0.161);
  B(a, -0.17, 2.551, b, 0.271, t, iron);
  B(a, -0.429, 0.112, b, 0.672, 0.196, stone);
  for (const q of [a + 0.134, b - 0.143]) B(q - 0.114, -0.632, 0.173, q + 0.114, 0.217, t - 0.074, burnt);
  B(a - 0.143, -1.287, t - 0.14, b + 0.169, 0.11, t + 0.047, burnt);
  B(a + 0.156, -1.229, t - 0.179, b - 0.158, -1.142, t - 0.128, lamp);
  directory(a + 0.343, 1.127, iron);
  B(x - 1.318, 2.858, 0.191, x + 1.287, 3.72, 1.117, oak);
  B(x - 1.372, 2.79, 1.112, x + 1.362, 3.807, 1.186, stone);
  B(x - 0.629, 4.15, 1.499, x + 0.668, 4.447, 2.243, iron);
  panel(x - 0.536, x + 0.545, 4.143, 1.565, 2.173, linen);
  for (const q of [x - 0.341, x + 0.341]) B(q - 0.088, 4.089, 1.711, q + 0.089, 4.149, 2.072, sky);
  // Fit the stair-free landing to the existing garden path at X=193.25.
  B(a + 0.204, -3.39, 0.119, b - 0.204, 0.16, 0.195, sill);
  for (const s of [-0.821, -1.77, -2.722]) B(a + 0.211, s, 0.191, b - 0.207, s + 0.017, 0.2, ash);
}
function curtain(l, r, z, t, wide, m) {
  const d = r - l,
    w = wide ? d * 0.561 : d * 0.214;
  for (const [x, s] of [
    [l + 0.066, 1],
    [r - 0.054, -1],
  ]) {
    const p = (j, h) =>
      v(x + s * w * (j * 0.125) * (h ? 0.924 : 1), 0.384 + (j % 2) * 0.094, h ? t - 0.034 : z + 0.023);
    for (let j = 0; j < 8; j++) quad(p(j, 0), p(j + 1, 0), p(j + 1, 1), p(j, 1), m);
  }
}
function shelfBay(l, r, z, m, d = 1.752) {
  const width = r - l;
  B(l, d, z, r, d + 0.329, z + 1.376, m);
  for (const h of [0.319, 0.808, 1.31]) B(l - 0.025, d - 0.261, z + h, r + 0.017, d + 0.012, z + h + 0.06, oak);
  for (const q of [l + 0.014, r - 0.014]) B(q - 0.021, d - 0.257, z, q + 0.026, d + 0.012, z + 1.367, m);
  const w = width * 0.103;
  for (const [j, h, cover] of [
    [0, 0.336, sky],
    [1, 0.363, cream],
    [2, 0.279, fern],
    [3, 0.331, offBlack],
    [5, 0.288, linen],
    [6, 0.279, copper],
  ]) {
    const q = l + 0.092 + w * j;
    B(q, d - 0.228, z + 0.869, q + w - 0.017, d, z + 0.869 + h, cover);
  }
}
export function apartmentRoom(id, i, j, l, r, z, t) {
  const west = id === 360367,
    court = west && i === 1;
  const kind = (
    court
      ? ['shelf', 'seat', 'study', 'drape', 'court', 'dine']
      : west
        ? ['seat', 'drape', 'shelf', 'desk', 'shade', 'study', 'dine', 'drape', 'dine']
        : [
            'dine',
            'seat',
            'shade',
            'study',
            'drape',
            'shelf',
            'desk',
            'seat',
            'dine',
            'shade',
            'study',
            'mail',
            'door',
            'mail2',
            'seat',
          ]
  )[j];
  const width = r - l,
    x = (l + r) * 0.5;
  const m = court ? timber : ink;
  framedLight(
    l,
    r,
    z,
    t,
    kind === 'shade' || kind === 'study' ? 3 : 2,
    kind === 'seat' ? 0.812 : 0,
    2.744,
    m,
    kind === 'dine' ? linen : kind === 'desk' ? oat : kind === 'shelf' ? ash : cream,
  );
  if (!west && (j===4||j===7||j===9||j===11||j===13)){
    const side=j===7||j===11?l+.24:r-.27;
    B(side-.042,1.684,.203,side+.042,2.731,t-.079,oak);
    B(l+.129,.709,t-.093,r-.118,.836,t-.036,lamp);
    if(j===7){
      B(l+.153,1.029,.214,x-.254,1.542,.792,timber);
      B(l+.117,.991,.784,x-.218,1.596,.849,cream);
      volumes(l+.22,1.08,.849,.416);
    }else if(j===11||j===13){
      for(const q of [l+.092,r-.082])B(q-.025,.637,.214,q+.025,1.78,t-.03,iron);
      panel(l+.078,r-.087,2.711,1.108,t-.201,j===11?sky:timber);
    }
  }
  if (!west && (j === 3 || j === 7)) {
    if (j === 3) {
      shelfBay(x - 0.194, r - 0.086, 0.206, sky, 2.276);
      chair(x + 0.486, 1.347, 0.197, oak);
      pendant(x + 0.604, 1.077, t, 1.875, brass);
      for (let q = 0; q < 5; q++)
        panel(x - 0.344, r - 0.063, 0.419, t - 0.137 - q * 0.114, t - 0.089 - q * 0.114, linen);
    } else {
      banquette(x - 0.167, r - 0.101, 1.481, 0.217, sky);
      lampTable(x + 0.627, 0.211, oak);
      panel(x - 0.044, r - 0.211, 2.69, 1.342, 2.114, walnut);
      panel(x + 0.023, r - 0.274, 2.682, 1.406, 2.046, copper);
    }
    return;
  }
  if (kind === 'drape' || kind === 'shade' || kind === 'seat' || kind === 'dine')
    curtain(l, r, z, t, kind === 'drape', kind === 'shade' ? sky : linen);
  if (kind === 'drape'){
    if(!west)readingLight(x,1.124,z,.814);
    return;
  }
  if (kind === 'shade') {
    panel(l + 0.43, r - 0.43, 0.602, t - 0.981, t - 0.069, stone);
    B(l + 0.323, 0.573, t - 0.993, r - 0.322, 0.619, t - 0.951, iron);
  } else if (kind === 'dine') {
    table(x, 1.181, 0.237, width - 0.343, walnut);
    chair(x - 0.448, 1.895, 0.233, fern);
    chair(x + 0.491, 1.895, 0.233, fern);
    pendant(x, 1.461, t - 0.053, t - 0.612, brass);
  } else if (kind === 'seat') {
    banquette(l + 0.13, r - 0.173, 1.155, 0.33, west ? copper : sky);
    B(x - 0.434, 0.715, z + 0.038, x + 0.418, 1.156, z + 0.13, oak);
    B(l + 0.441, 2.613, 1.373, r - 0.445, 2.738, 2.118, timber);
    panel(l + 0.501, r - 0.502, 2.608, 1.425, 2.073, fern);
  } else if (kind === 'shelf') {
    shelfBay(l + 0.218, r - 0.588, z, oak);
    pendant(r - 0.442, 0.661, t - 0.073, t - 0.71, offBlack);
  } else if (kind === 'mail' || kind === 'mail2') {
    const high = kind === 'mail' ? 4 : 3;
    for (let row = 0; row < high; row++) {
      for (let col = 0; col < 4; col++) {
        const a = l + 0.163 + col * (width - 0.257) * 0.25,
          s = (width - 0.257) * 0.25 - 0.073;
        const h = 0.789 + row * 0.291;
        B(a, 1.203, h, a + s, 1.531, h + 0.269, ash);
        panel(a + 0.068, a + s - 0.069, 1.197, h + 0.128, h + 0.158, iron);
      }
    }
    B(l + 0.076, 1.276, 0.491, r - 0.092, 1.814, 0.823, oak);
    B(l + 0.076, 1.385, 0.818, r - 0.092, 1.79, high * 0.291 + 0.903, lead);
  } else {
    table(x, 0.878, 0.241, width - 0.339, kind === 'desk' ? stone : oak);
    chair(x + 0.176, 1.693, 0.246, kind === 'desk' ? copper : offBlack);
    if (kind === 'desk') monitor(x - 0.419, 1.221, 1.01);
    else shelfBay(l + 0.083, r - 0.218, z, sky, 2.357);
    for (let k = 0; k < 4; k++)
      panel(l + 0.081, r - 0.083, 0.31, t - 0.078 - 0.094 * k, t - 0.041 - 0.094 * k, linen);
  }
}

// Ground-floor lights on individual surveyed facets of the older semis.
// No procedural room selection. The furniture and finishes below are
// interpretations. Base measurements, projections and addresses are retained.
function cut(l, r, z, t, d, trim, back, bar, columns = 1) {
  const width = r - l;
  panel(l, r, 0.146, z, t, pane);
  panel(l, r, d, z, t, back);
  for (const q of [l, r]) {
    if (q === l) quad(v(q, 0, z), v(q, d, z), v(q, d, t), v(q, 0, t), sill);
    else quad(v(q, 0, z), v(q, 0, t), v(q, d, t), v(q, d, z), sill);
    B(q - 0.043, -0.036, z - 0.018, q + 0.044, 0.184, t + 0.052, trim);
  }
  quad(v(l, 0, z), v(r, 0, z), v(r, d, z), v(l, d, z), oak);
  quad(v(l, 0, t), v(l, d, t), v(r, d, t), v(r, 0, t), linen);
  B(l - 0.081, -0.167, z - 0.105, r + 0.087, 0.19, z, sill);
  B(l - 0.056, -0.092, t, r + 0.057, 0.064, t + 0.084, trim);
  for (let j = 1; j < columns; j++) {
    const q = l + (width * j) / columns;
    B(q - 0.029, 0.052, z, q + 0.029, 0.159, t, trim);
  }
  if (bar) B(l, 0.04, z + (t - z) * bar - 0.029, r, 0.163, z + (t - z) * bar + 0.028, trim);
}
function valance(l, r, z, t, m, count) {
  B(l - 0.063, -0.212, t + 0.061, r + 0.058, 0.083, t + 0.136, m);
  B(l - 0.12, -0.264, t + 0.132, r + 0.117, 0.044, t + 0.198, sill);
  for (let j = 0; j < count; j++) {
    const q = l + ((r - l) * (j + 0.5)) / count;
    B(q - 0.037, -0.157, t - 0.067, q + 0.034, -0.031, t + 0.079, m);
  }
}
function colouredLight(l, r, z, t, m, n) {
  const y = t - (t - z) * 0.236;
  for (let i = 0; i < n; i++) {
    const x = l + ((r - l) * (i + 0.5)) / n;
    const width = ((r - l) / n) * 0.476;
    const a = (t + y) * 0.5;
    panel(x - width - 0.014, x - width + 0.013, 0.077, y, t, m);
    quad(
      v(x - width * 0.613, 0.113, a),
      v(x, 0.113, t - 0.027),
      v(x + width * 0.613, 0.113, a),
      v(x, 0.113, y + 0.029),
      i === 1 ? copper : sky,
    );
  }
  B(l, 0.067, y, r, 0.151, y + 0.044, m);
}
function readingRoom(l, r, z, t, m) {
  const x = (l + r) * 0.5;
  B(l + 0.066, 0.819, z, r - 0.059, 1.438, z + 0.283, oak);
  B(l + 0.042, 0.715, z + 0.265, r - 0.04, 1.413, z + 0.389, m);
  B(l + 0.071, 1.284, z + 0.359, r - 0.075, 1.543, z + 0.765, m);
  panel(x - 0.246, x + 0.244, 2.106, z + 0.673, t - 0.091, timber);
  panel(x - 0.214, x + 0.211, 2.091, z + 0.712, t - 0.136, sill);
}
function lampTable(x, z, m) {
  B(x - 0.217, 0.422, z, x + 0.216, 0.893, z + 0.224, m);
  rod(v(x, 0.667, z + 0.196), v(x, 0.667, z + 0.665), 0.021, brass, 5);
  rod(v(x, 0.667, z + 0.563), v(x, 0.667, z + 0.782), 0.174, lamp, 7);
}
export function walmerLight(id, i, a, b, lo, top, w, z, t, wall, count) {
  if (id !== 357718 && id !== 357876 && id !== 357783) return false;
  const x = (a + b) * 0.5,
    r = Math.min(w * 0.5, (b - a) * 0.425),
    l = x - r,
    u = x + r;
  panel(a, l, 0, lo, top, wall);
  panel(u, b, 0, lo, top, wall);
  panel(l, u, 0, lo, z, wall);
  panel(l, u, 0, t, top, wall);
  if (id === 357718) {
    const north = i === 7;
    cut(l, u, z, t, 2.281, north ? cream : timber, north ? oat : linen, north ? 0.412 : 0.63, count);
    if (north) {
      archCourse(x, -0.048, t + 0.013, r + 0.053, 0.195, 0.121, cream, 9);
      curtain(l, u, z, t, false, sky);
      readingRoom(l, u, z, t, copper);
      B(l - 0.097, -0.244, z - 0.169, u + 0.109, 0.077, z - 0.098, band);
    } else {
      shelfBay(l + 0.054, u - 0.116, z, walnut, 1.567);
      valance(l, u, z, t, cream, 6);
      panel(l + 0.063, u - 0.065, 0.537, t - 0.244, t - 0.04, sill);
    }
  } else if (id === 357783) {
    const small = i === 1;
    cut(l, u, z, t, 2.567, small ? moss : cream, small ? ash : linen, small ? 0.483 : 0.668, count);
    if (small) {
      lampTable(x, z, walnut);
      curtain(l, u, z, t, false, cream);
      archCourse(x, -0.048, t + 0.015, r + 0.033, 0.134, 0.108, band, 9);
    } else {
      readingRoom(l, u, z, t, moss);
      valance(l, u, z, t, oak, 4);
      for (const q of [l + 0.084, u - 0.091])
        B(q - 0.034, -0.163, z + 0.022, q + 0.041, 0.066, t - 0.036, sill);
    }
  } else {
    cut(l, u, z, t, 2.316, timber, cream, 0.421, count);
    if (i === 0) {
      colouredLight(l, u, z, t, brass, 6);
      readingRoom(l, u, z, t, sky);
      curtain(l, u, z, t, false, oat);
      B(l - 0.14, -0.189, z - 0.177, u + 0.146, 0.098, z - 0.092, oak);
      for (const q of [l - 0.038, u + 0.038])
        rod(v(q, 0.012, z - 0.347), v(q, -0.174, z - 0.166), 0.043, timber, 4);
    } else {
      lampTable(x, z, oak);
      B(l - 0.047, -0.057, t + 0.041, u + 0.051, 0.071, t + 0.127, sill);
    }
  }
  return true;
}

// Four distinct rooms face Dupont. The decision on 125 Kendal records
// residential rooms on two storeys here, also along the south elevation.
export function returnLight(id, l, r, z, t, trim, frame) {
  const x = (l + r) * 0.5,
    w = r - l;
  switch (id) {
    case 357835: {
      const deep = x < 7.2 ? 3.17 : 2.855;
      framedLight(
        l,
        r,
        z,
        t,
        x < 4 || x > 14 ? 3 : 2,
        x < 7.2 ? 0.786 : 0,
        deep,
        x < 7.2 ? cream : iron,
        x < 4 ? oat : x < 7.2 ? ash : x < 14 ? linen : sky,
      );
      B(l - 0.13, -0.206, t + 0.071, r + 0.131, 0.082, t + 0.204, band);
      if (x < 4) {
        banquette(l + 0.236, r - 0.51, 1.055, 0.209, fern);
        lampTable(r - 0.331, 0.202, walnut);
        B(l + 0.294, 2.695, 0.946, r - 0.261, 3.147, 1.933, timber);
        panel(l + 0.349, r - 0.317, 2.683, 1.014, 1.868, sky);
        panel(x - 0.531, x + 0.218, 2.675, 1.178, 1.673, oat);
        curtain(l, r, z, t, false, linen);
      } else if (x < 7.2) {
        // Peninsula, two cabinet runs and a stainless extractor.
        rod(v(x+.196,.94,1.112),v(x+.196,.94,1.283),.127,sky,8,.154);
        B(l+.323,2.262,1.353,r-.31,2.405,1.469,iron);
        B(l + 0.112, 1.901, 0.206, r - 0.119, 2.946, 0.969, oak);
        B(l + 0.077, 1.862, 0.946, r - 0.081, 2.992, 1.037, cream);
        for (const q of [l + 0.367, x - 0.072, r - 0.513]) {
          B(q - 0.206, 2.414, 1.539, q + 0.207, 2.972, 2.22, linen);
          B(q + 0.123, 2.367, 1.595, q + 0.152, 2.423, 1.829, brass);
        }
        B(l + 0.167, 0.613, 0.215, x + 0.242, 1.287, 1.068, walnut);
        B(l + 0.073, 0.54, 1.012, x + 0.337, 1.369, 1.112, sill);
        pendant(x - 0.469, 0.967, t, 1.894, copper);
      } else if (x < 14) {
        table(x, 0.771, 0.202, w - 0.381, walnut);
        chair(x - 0.474, 1.662, 0.203, copper);
        chair(x + 0.502, 1.662, 0.203, copper);
        volumes(l+.312,.846,.976,.493);
        pendant(x, 0.961, t, 1.645, brass);
        B(r - 0.51, 1.974, 0.2, r - 0.102, 2.718, t - 0.041, oak);
        curtain(l, r, z, t, false, cream);
      } else {
        shelfBay(l + 0.081, r - 0.181, 0.196, timber, 2.274);
        table(x - 0.187, 0.749, 0.196, w - 0.721, oak);
        monitor(x - 0.514, 1.047, 0.97);
        chair(x + 0.63, 1.538, 0.199, sky);
        B(l + 0.081, 0.416, t - 0.395, r - 0.083, 0.462, t - 0.069, linen);
      }
      break;
    }
    case 357787: {
      // The narrow south return and the broad projecting centre window are
      // perpendicular to the north wall. Do not run the same shelving behind them.
      const east = Math.abs(frame.k.x) > 0.9;
      const narrow = w < 1.8;
      const trimHere = east && narrow ? cream : trim;
      framedLight(
        l,
        r,
        z,
        t,
        narrow ? 1 : east ? 3 : 2,
        east ? 0 : 0.728,
        east ? 2.526 : 2.217,
        trimHere,
        narrow ? oat : linen,
      );
      B(l - 0.157, -0.172, t + 0.037, r + 0.15, 0.047, t + 0.171, east ? band : walnut);
      if (east && narrow) {
        B(l + 0.132, 0.846, 0.213, r - 0.151, 1.58, 0.634, walnut);
        B(l + 0.093, 0.794, 0.617, r - 0.117, 1.612, 0.694, oak);
        const u = x - 0.173;
        rod(v(u, 1.081, 0.687), v(u, 1.081, 1.579), 0.033, brass, 6);
        rod(v(u, 1.081, 1.468), v(u, 1.081, 1.882), 0.267, lamp, 8);
        B(l + 0.244, 2.199, 1.061, r - 0.147, 2.433, 2.162, timber);
        panel(l + 0.304, r - 0.213, 2.188, 1.137, 2.096, fern);
        for (let i = 0; i < 6; i++)
          B(
            r - 0.362 + i * 0.049,
            0.316 + (i % 2) * 0.057,
            z + 0.017,
            r - 0.32 + i * 0.049,
            0.366 + (i % 2) * 0.057,
            t - 0.049,
            sky,
          );
      } else if (east) {
        B(l + 0.106, 1.671, 0.217, r - 0.134, 2.419, 1.037, fern);
        B(l + 0.059, 1.623, 1.006, r - 0.089, 2.48, 1.079, sill);
        for (const a of [l + 0.223, x - 0.299, r - 0.766]) {
          B(a, 1.916, 1.643, a + 0.537, 2.493, t - 0.044, cream);
          panel(a + 0.066, a + 0.476, 1.91, 1.714, t - 0.107, oat);
          B(a + 0.425, 1.861, 1.766, a + 0.454, 1.947, 1.943, brass);
        }
        for (const u of [x - 0.488, x + 0.545]) pendant(u, 1.136, t, 1.923, copper);
        table(x, 0.608, 0.205, w - 0.283, oak, 0.913);
        rod(v(x - 0.315, 0.867, 1.112), v(x - 0.315, 0.867, 1.372), 0.112, sky, 7);
      } else if (x < 4) {
        curtain(l, r, z, t, false, sky);
        banquette(l + 0.093, r - 0.122, 0.746, 0.22, linen);
      } else if (x < 12) {
        table(x, 0.615, 0.219, w - 0.219, walnut, 0.783);
        monitor(x - 0.375, 0.856, 1.004);
        B(r - 0.677, 1.223, 1.023, r - 0.213, 1.547, 2.199, oak);
        pendant(x + 0.237, 0.817, t, 1.786, brass);
      } else {
        curtain(l, r, z, t, false, cream);
        readingRoom(l, r, z, t, fern);
      }
      break;
    }
    case 358469:
      cut(l, r, z, t, 2.69, iron, x < 4 ? oat : x < 14 ? cream : linen, x < 14 ? 0.761 : 0, x < 4 ? 2 : 3);
      if (x < 4) {
        readingRoom(l, r, z, t, sky);
        pendant(l + 0.537, 1.016, t - 0.087, t - 0.552, iron);
      } else if (x < 8) {
        shelfBay(l + 0.055, r - 0.049, z, oak);
        curtain(l, r, z, t, false, linen);
      } else if (x < 17) {
        chair(x + 0.178, 1.398, z, sky);
        if(x<13){
          B(l+.083,1.097,z,r-.619,1.262,z+.413,timber);
          B(l+.072,1.033,z+.407,r-.614,1.347,z+.481,cream);
          readingLight(l+.299,1.184,z+.481);
        }else{
          shelfBay(l+.097,r-.178,z,walnut,1.971);
          pendant(l+.463,.781,t-.069,t-.638,brass);
        }
        B(l + 0.118, 2.451, z + 0.387, r - 0.128, 2.601, t - 0.26, timber);
        panel(l + 0.201, r - 0.193, 2.441, z + 0.45, t - 0.326, stone);
      } else {
        banquette(l + 0.161, r - 0.134, 1.047, z, fern);
        lampTable(l + 0.401, z, walnut);
      }
      for (const u of [l - 0.063, r + 0.063])
        B(u - 0.083, -0.155, z - 0.164, u + 0.083, 0.071, t + 0.198, x < 8 ? band : iron);
      B(l - 0.123, -0.179, t + 0.082, r + 0.126, 0.075, t + 0.218, x < 8 ? cream : lead);
      return true;
    case 356047:
      cut(l, r, z, t, 2.266, x < 6 ? moss : timber, x < 6 ? linen : oat, x < 6 ? 0.523 : 0.371, 1);
      if (x < 6) {
        curtain(l, r, z, t, false, cream);
        readingRoom(l, r, z, t, fern);
      } else {
        panel(l + 0.061, r - 0.054, 0.404, t - 0.241, t - 0.042, linen);
        lampTable(x, z, oak);
        B(l - 0.091, -0.232, z - 0.159, r + 0.089, 0.027, z - 0.093, timber);
      }
      break;
    case 357993:
      cut(l, r, z, t, 2.35, timber, cream, 0.433, 2);
      readingRoom(l, r, z, t, fern);
      curtain(l, r, z, t, false, oat);
      break;
    default:
      return false;
  }
  return true;
}

export function archEntry(id, num, x, d, z, top) {
  if (id === 358469) {
    const m = num === '361' ? ink : num === '363' ? timber : lead;
    if (num === '361') {
      B(x - 0.961, -0.437, top + 0.101, x + 0.966, 0.101, top + 0.238, m);
      B(x - 0.864, -0.391, top + 0.059, x + 0.891, -0.324, top + 0.133, lamp);
    } else if (num === '363') {
      for (const s of [-1, 1])
        rod(v(x + s * 0.696, -0.647, top + 0.282), v(x + s * 0.713, 0.023, top + 0.509), 0.023, iron, 5);
    } else {
      B(x - 1.116, -0.792, top + 0.036, x + 1.08, 0.049, top + 0.21, stone);
      B(x - 0.922, -0.821, top + 0.093, x + 0.914, -0.748, top + 0.19, m);
    }
    return true;
  }
  if (id === 357849 && num === '350') {
    for (const s of [-1, 1]) {
      const u = x + s * 0.839;
      B(u - 0.082, -0.965, z + 0.694, u + 0.082, -0.819, top + 0.187, oak);
      for (const q of [z + 0.684, top + 0.064]) B(u - 0.14, -1.001, q, u + 0.142, -0.766, q + 0.119, sill);
    }
    B(x - 0.918, -1.028, top + 0.124, x + 0.93, -0.011, top + 0.224, cream);
    B(x - 0.957, -1.144, top + 0.482, x + 0.941, -0.024, top + 0.538, lead);
    return true;
  }
  if (id === 356047 && num === '515') {
    for (const s of [-1, 1]) {
      const q = x + s * 0.852;
      B(q - 0.086, -0.412, z, q + 0.082, 0.069, top + 0.116, walnut);
      B(q - 0.127, -0.459, 0.116, q + 0.127, 0.075, z + 0.406, sill);
    }
    B(x - 1.051, -0.81, top + 0.097, x + 1.043, 0.082, top + 0.218, moss);
    B(x - 0.211, -0.496, top + 0.051, x + 0.221, -0.191, top + 0.124, lamp);
    return true;
  }
  if (id === 359987 && num === '178') {
    B(x - 1.024, -0.979, top + 0.141, x + 1.037, 0.071, top + 0.276, oak);
    for (const s of [-1, 1]) {
      const u = x + s * 0.886;
      B(u - 0.082, -0.891, 0.15, u + 0.082, -0.651, top + 0.159, timber);
      B(u - 0.129, -0.922, 0.128, u + 0.129, -0.609, z + 0.621, band);
      B(u - 0.139, -0.944, z + 0.607, u + 0.139, -0.566, z + 0.691, cream);
      rod(v(u, -0.782, top - 0.368), v(u - 0.352 * s, -0.782, top + 0.142), 0.035, oak, 4);
    }
    return true;
  }
  if ((id === 357993 && num === '301') || (id === 357849 && num === '352')) {
    const m = id === 357993 ? iron : lead;
    const radius = d + 0.281;
    for (const s of [-1, 1]) {
      const q = x + s * radius;
      B(q - 0.056, -0.253, z, q + 0.057, 0.052, top + 0.094, m);
      B(q - 0.103, -0.302, z - 0.076, q + 0.112, 0.081, z + 0.36, sill);
      rod(v(q, -0.209, top - 0.364), v(q, -0.641, top + 0.127), 0.038, m, 4);
    }
    archCourse(x, -0.639, top + 0.032, radius, 0.291, 0.134, m, 11);
    for (let j = 0; j < 10; j++) {
      const p = (n, y) =>
        v(
          x + (radius + 0.111) * Math.cos((Math.PI * n) / 10),
          y,
          top + 0.039 + 0.42 * Math.sin((Math.PI * n) / 10),
        );
      quad(p(j, -0.749), p(j + 1, -0.749), p(j + 1, 0.042), p(j, 0.042), m);
    }
    return true;
  }
  return false;
}

// Join the three sheets of the projecting bay around one continuous room.
// The short angled faces are windows too. No separate blackout planes.
export function walmerBay(id, x, z, t, r, d, m) {
  const a = x - r,
    b = x + r,
    q = x - r * 0.69,
    p = x + r * 0.69;
  const points = [
    [a, 0],
    [q, -d],
    [p, -d],
    [b, 0],
  ];
  for (let i = 0; i < 3; i++) {
    const [l, y] = points[i],
      [u, s] = points[i + 1];
    const span = (lower, upper, offset, material) =>
      quad(
        v(l, y + offset, lower),
        v(u, s + offset, lower),
        v(u, s + offset, upper),
        v(l, y + offset, upper),
        material,
      );
    span(z, t, 0.084, pane);
    span(z, z + 0.106, 0.021, m);
    span(t - 0.104, t, 0.021, m);
    span(t - 0.501, t - 0.453, 0.024, m);
  }
  for (const [l, y] of points) B(l - 0.043, y - 0.027, z, l + 0.049, y + 0.149, t, m);
  if (id === 357976) {
    for (const u of [x - r * 0.278, x + r * 0.278]) B(u - 0.029, -d + 0.013, z, u + 0.029, -d + 0.117, t, m);
  } else B(x - 0.041, -d + 0.013, z, x + 0.041, -d + 0.117, t, m);
  quad(v(a, 0, z), v(q, -d, z), v(p, -d, z), v(b, 0, z), oak);
  quad(v(a, 0, t), v(b, 0, t), v(p, -d, t), v(q, -d, t), cream);
  quad(v(a, 0, z), v(b, 0, z), v(b, 2.057, z), v(a, 2.057, z), oak);
  quad(v(a, 0, t), v(a, 2.057, t), v(b, 2.057, t), v(b, 0, t), cream);
  quad(v(a, 0, z), v(a, 2.048, z), v(a, 2.048, t), v(a, 0, t), stone);
  quad(v(b, 0, z), v(b, 0, t), v(b, 2.048, t), v(b, 2.048, z), stone);
  panel(a, b, 2.045, z, t, id === 357976 ? ash : oat);
  if (id === 357849) {
    if (x < 5) {
      curtain(a, b, z, t, false, oat);
      shelfBay(a + 0.116, b - 0.152, z, walnut, 1.429);
    } else {
      readingRoom(a, b, z, t, copper);
      B(q, -d - 0.164, z - 0.142, p, -d + 0.095, z - 0.034, cream);
    }
  } else if (id === 357976) {
    readingRoom(a, b, z, t, fern);
    curtain(a, b, z, t, false, linen);
    B(q, -d - 0.228, z - 0.154, p, -d + 0.119, z - 0.056, sill);
  } else if (x < 5) {
    shelfBay(a + 0.106, b - 0.101, z, walnut, 1.596);
    lampTable(q + 0.229, z, oak);
  } else {
    readingRoom(a, b, z, t, copper);
    curtain(a, b, z, t, false, cream);
  }
}

// Sculpted precast edge on the south residential elevation at 328. Knot
// locations and projection depths are interpreted from the published
// 3/4 views. Tie the end tangents to the existing west corner and office.
const quiet = glazing(-8);
export function precast(w, z, t, m, k) {
  const outline = [
    [0, 0.93],
    [0.082, 1.14],
    [0.213, 1.181],
    [0.264, 1.12],
    [0.303, 0.823],
    [0.339, 0.476],
    [0.378, 0.359],
    [0.44, 0.349],
    [0.493, 0.476],
    [0.536, 0.811],
    [0.594, 1.281],
    [0.641, 1.361],
    [0.777, 1.363],
    [0.812, 1.237],
    [0.861, 0.713],
    [0.898, 0.342],
    [0.946, 0.202],
    [1, 0.147],
  ];
  for (let j = 0; j + 1 < outline.length; j++) {
    const [f, d] = outline[j],
      [g, e] = outline[j + 1],
      a = w * f,
      b = w * g;
    const span = (u, vv, h, hh, l, r, mat) => quad(v(a, u, h), v(b, vv, h), v(b, r, hh), v(a, l, hh), mat);
    span(-d, -e, t - 0.381, t, -d, -e, m);
    span(-d, -e, t, t, 0.096, 0.096, m);
    span(-d, -e, t - 0.381, t - 0.381, 0.083, 0.083, stone);
    span(-d + 0.034, -e + 0.034, t - 0.466, t - 0.384, -d, -e, cream);
    if (k === 0) continue;
    span(-d + 0.066, -e + 0.066, z, z + 1.015, -d + 0.066, -e + 0.066, quiet);
    span(-d + 0.042, -e + 0.042, z + 1.014, z + 1.057, -d + 0.042, -e + 0.042, iron);
  }
  for (const x of [w * 0.119, w * 0.242, w * 0.415, w * 0.612, w * 0.736, w * 0.89])
    B(x - 0.051, -0.382, z, x + 0.055, 0.082, t - 0.367, lead);
}

// The west return is exposed in the diagonal view along Macpherson.
export function schoolReturn(w, h, m) {
  const bounds = [0, 3.384, 7.157, 10.772, 14.537, 18.048, 21.814, 25.921, w];
  for (let j = 0; j < 8; j++) {
    const a = bounds[j],
      b = bounds[j + 1],
      l = a + 0.403,
      r = b - 0.427;
    if (j === 0 || j === 4 || j === 7) {
      panel(a, b, 0, 0.076, h, m);
      if (j === 7) {
        B(a + 0.396, -0.138, 2.446, b - 0.296, 0.067, 4.084, campusBlue);
        label('500', (a + b) * 0.5, -0.152, 3.343, 0.947, 0.378, chalk);
        label('F', (a + b) * 0.5, -0.152, 2.709, 0.396, 0.406, chalk);
      }
      continue;
    }
    for (const f of [0, 1]) {
      const base = f * h * 0.5,
        top = base + h * 0.5,
        z = base + 0.842,
        t = top - 0.538;
      panel(a, l, 0, base, top, m);
      panel(r, b, 0, base, top, m);
      panel(l, r, 0, base, z, m);
      panel(l, r, 0, t, top, m);
      cut(l, r, z, t, 1.518, iron, j === 2 || j === 5 ? linen : ash, 0.752, 3);
      panel(l + 0.08, r - 0.08, 0.354, t - [0, 0.67, 0.165, 0.416, 0, 0.416, 0.757][j], t - 0.04, stone);
      if (!f && j === 6) B(l + 0.214, 0.395, z, r - 0.172, 0.939, z + 0.316, oak);
    }
  }
  B(-0.066, -0.112, h - 0.192, w + 0.093, 0.161, h + 0.119, lead);
  B(-0.023, -0.112, 0.08, w + 0.037, 0.052, 0.371, band);
}

// Continuous upper glass of ANX. One full floor behind the mullion line,
// with demising walls, an office meeting room and an art gallery, per Jablonsky.
// The fit-out is an interpretation, never a tenant or occupancy claim.
export function secondFloor(w, z, t, office) {
  const stops = office ? [0, 5.67, 12.702, w] : [0, 6.117, 13.443, 20.932, 27.127, 34.761, 40.261, w];
  const depth = office ? 5.81 : 4.173;
  const pitch = w / Math.ceil(w / 1.58);
  panel(0, w, 0.139, z, t, pane);
  panel(0, w, depth, z, t, office ? linen : oat);
  for (const q of stops) {
    B(q - 0.052, 0.294, z, q + 0.052, depth, t, office ? ash : cream);
    B(q - 0.121, 0.008, z, q + 0.128, 0.443, t, iron);
  }
  quad(v(0, 0, z), v(w, 0, z), v(w, depth, z), v(0, depth, z), ash);
  quad(v(0, 0, t), v(0, depth, t), v(w, depth, t), v(w, 0, t), cream);
  for (let q = pitch; q < w - 0.101; q += pitch) B(q - 0.04, 0.02, z, q + 0.04, 0.179, t, ink);
  B(0, 0.04, t - 0.581, w, 0.193, t - 0.519, ink);
  for (let j = 0; j < stops.length - 1; j++) {
    const a = stops[j],
      b = stops[j + 1],
      x = (a + b) / 2;
    if (office) {
      B(a + 0.345, 0.948, t - 0.146, b - 0.319, 1.096, t - 0.077, lamp);
      B(a + 0.616, 3.718, t - 0.146, b - 0.529, 3.826, t - 0.073, lamp);
      if (j === 1) {
        B(a + 0.323, 5.398, z + 0.702, b - 0.427, 5.724, z + 2.341, walnut);
        panel(a + 0.747, b - 0.833, 5.39, z + 0.986, z + 2.168, ink);
        table(x, 1.729, z, b - a - 2.144, walnut);
        for (const u of [x - 1.5, x - 0.491, x + 0.491, x + 1.5]) chair(u, 2.57, z, ink);
      } else {
        for (const q of [a + 1.449, b - 1.522]) {
          table(q, 0.938, z, 2.109, stone);
          monitor(q, 1.272, z + 0.777);
          chair(q, 1.882, z, lead);
        }
        if (!j) panel(a + 0.139, b - 0.142, 0.633, t - 1.27, t - 0.048, linen);
        else slatted(b - 2.733, b - 0.752, 4.768, z, t - 0.066, 0.208, walnut);
      }
    } else {
      // Borrows the use of the second storey, not an exhibition: the
      // freestanding panels and folded planar sculptures are original.
      B(a + 0.413, 1.193, t - 0.131, b - 0.472, 1.274, t - 0.062, ink);
      for (const q of [a + 1.212, x, b - 1.139]) {
        rod(v(q, 1.244, t - 0.102), v(q, 1.612, t - 0.327), 0.094, iron, 6);
        rod(v(q, 1.611, t - 0.326), v(q, 1.651, t - 0.361), 0.087, lamp, 6);
      }
      const [partition,inset,width,drop]=[
        [3.641,.49,1.177,.546],[2.888,1.632,.653,.892],[3.709,.736,1.343,.26],
        [2.391,1.018,.738,.734],[3.462,.827,1.475,.592],[3.135,.986,.823,.36],[3.519,.686,.634,.483]
      ][j];
      const wallEnd=j%2?a+inset:b-width;
      B(a+inset,partition,z,b-width,partition+.128,t-drop,cream);
      B(wallEnd-.064,partition-.789,z,wallEnd+.064,partition+.127,t-drop-.022,oat);
      if(j===0||j===3||j===6) {
        const q=j===3?x+.42:x-.6;
        for(const u of [q-.837,q+.837])B(u-.054,.706,z,u+.054,1.169,z+.462,iron);
        B(q-1.027,.691,z+.456,q+1.027,1.187,z+.544,walnut);
      }
      if (j === 1 || j === 4) {
        const left = j === 1 ? copper : sky;
        for (const [q, m, r] of [
          [x - 0.992, left, 0.404],
          [x + 0.639, fern, 0.579],
        ]) {
          B(q - r, 1.137, z, q + r, 2.004, z + 0.913, stone);
          B(q - r - 0.039, 1.094, z + 0.906, q + r + 0.039, 2.078, z + 0.989, chalk);
          const u = v(q - r * 0.659, 1.338, z + 0.986),
            p = v(q + r * 0.348, 1.267, z + 1.872);
          const v1 = v(q + r * 0.701, 1.788, j === 1 ? z + 2.312 : z + 2.123),
            e = v(q - r * 0.331, 1.871, z + 1.413);
          quad(u, p, v1, e, m);
          quad(u, v(q - r * 0.912, 1.828, z + 1.551), v(q + r * 0.044, 1.877, z + 2.252), p, brass);
        }
      } else {
        const works = [
          [
            [0.35, 0.972, copper],
            [0.67, 0.604, fern],
          ],
          null,
          [[0.486, 1.497, iron]],
          [
            [0.29, 0.408, sky],
            [0.484, 0.396, fern],
            [0.681, 0.417, oat],
          ],
          null,
          [
            [0.392, 0.788, fern],
            [0.642, 0.485, oat],
          ],
          [[0.525, 1.209, sky]],
        ][j];
        for (const [u, r, paint] of works) {
          const q = a + u * (b - a),
            y = partition - 0.107;
          B(q - r, y, z + 0.631, q + r, partition + 0.017, z + 2.427, walnut);
          panel(q - r + 0.062, q + r - 0.062, y - 0.007, z + 0.701, z + 2.363, linen);
          panel(q - r + 0.123, q + r - 0.123, y - 0.016, z + 0.847, z + 2.217, paint);
          quad(
            v(q - r * 0.542, y - 0.021, z + 0.897),
            v(q + r * 0.547, y - 0.021, z + 1.079),
            v(q + r * 0.397, y - 0.021, z + 1.867),
            v(q - r * 0.317, y - 0.021, z + 1.563),
            j === 3 ? cream : brass,
          );
        }
        if (j === 2 || j === 6) {
          B(x - 1.611, 1.071, z + 0.402, x + 1.62, 1.563, z + 0.501, walnut);
          for (const u of [x - 1.19, x + 1.19]) B(u - 0.092, 1.127, z, u + 0.124, 1.497, z + 0.412, iron);
        }
      }
    }
  }
}

// Continue the reveals behind the short angled panes of projecting bays.
// Adjacent panes are fitted in distinct frames. The strip at a mitre must
// look into the same room as its neighbours.
export function bayInterior(x, d, z, t) {
  const a = x - d,
    b = x + d;
  panel(a, b, 1.57, z, t, linen);
  quad(v(a, 0, z), v(a, 1.57, z), v(a, 1.57, t), v(a, 0, t), cream);
  quad(v(b, 0, z), v(b, 0, t), v(b, 1.57, t), v(b, 1.57, z), cream);
  quad(v(a, 0, z), v(b, 0, z), v(b, 1.57, z), v(a, 1.57, z), oak);
  quad(v(a, 0, t), v(a, 1.57, t), v(b, 1.57, t), v(b, 0, t), cream);
}
