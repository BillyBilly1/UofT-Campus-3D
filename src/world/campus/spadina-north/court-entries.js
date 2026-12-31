import { louvres } from './room-fittings.js';
import { block } from '../../../engine/geometry/context.js';
// Local repairs on Walmer, Kendal and Lowther. Angled walls are keyed by
// municipal ring order. Door centres, stairs, and the clear tongue at the
// pavement are shared with the collision code. Metalwork, leaded lights,
// frame colours and garden planting are inferred, not measured millwork.
import {
  B,
  v,
  quad,
  tri,
  rod,
  panel,
  sash,
  glazing,
  inscription,
  archCourse,
  lead,
  iron,
  oak,
  brass,
  concrete,
  bronze,
  cream,
  white,
  sill,
  timber,
  plum,
  russet,
  band,
  redbrick,
  moss,
  stone,
  shingles,
  lamp,
  soil,
} from './parts.js';
import { pairDoors, bracket, quoin, hood } from './joinery.js';
import { westLeaf } from './paired-vestibules.js';
import { border, shrub, species } from './gardens-detail.js';
import { railing } from './verandah.js';

function nameplate(x, y, z, no, m = iron) {
  if (!no) return;
  B(x - 0.182, y, z, x + 0.182, y + 0.124, z + 0.187, m);
  inscription(no, x - 0.127, y - 0.013, z + 0.04, 0.254, 0.113, cream);
}
function lampbox(x, y, z, m) {
  B(x - 0.064, y, z, x + 0.064, 0.051, z + 0.347, m);
  B(x - 0.087, y - 0.099, z + 0.034, x + 0.087, y + 0.008, z + 0.238, lamp);
  for (const h of [z, z + 0.242]) B(x - 0.109, y - 0.138, h, x + 0.109, 0.041, h + 0.044, m);
}
function trapezoid(l, r, d, z, up, m, skin, boxed=false) {
  const a = v(l, -d, z),
    b = v(r, -d, z),
    c = v(r - 0.242, 0.025, z + up),
    e = v(l + 0.242, 0.025, z + up);
  quad(a, b, c, e, skin);
  tri(a, e, v(l, 0.04, z), skin);
  tri(b, v(r, 0.04, z), c, skin);
  if(boxed){
    // Close the view from the stoop, including the two triangular hips.
    quad(a,v(l,.04,z),v(r,.04,z),b,m);
  }
  B(l, -d - 0.051, z - 0.124, r, -d + 0.061, z + 0.017, m);
  for (const u of [l + 0.171, r - 0.171])
    rod(v(u, 0.023, z - 0.678), v(u, -d + 0.104, z - 0.103), 0.042, m, 4);
}
// Interior paired-light folding screen behind a centred wide opening.
// Unlike the paired panelled leaf, it has a glazed transom, vertical
// centre stop and narrow vertical brass pull on the active half.
function screen(x, r, z, t, no, y, m, hand) {
  const l = x - r,
    b = x + r;
  for (const u of [l, b]) {
    B(u - 0.038, -0.023, z, u + 0.038, y + 1.941, t, lead);
    B(u - 0.066, -0.094, z, u + 0.066, 0.053, t, m);
  }
  B(l, 0, z, b, y + 1.941, z + 0.061, stone);
  B(l, 0, t - 0.084, b, y + 1.941, t, m);
  panel(l, b, y + 1.899, z, t, band);
  B(l + 0.167, y + 1.309, z + 0.021, b - 0.166, y + 1.863, z + 0.813, oak);
  panel(l, b, y + 0.053, z + 0.083, t - 0.047, glazing(-7));
  for (const u of [l + 0.053, x, b - 0.053]) B(u - 0.039, y - 0.046, z, u + 0.039, y + 0.074, t, m);
  for (const h of [z + 0.122, z + 0.479, t - 0.561, t - 0.098])
    B(l, y - 0.064, h, b, y + 0.091, h + 0.079, m);
  for (const u of [x - r * 0.5, x + r * 0.5]) {
    B(u - r * 0.464, y - 0.026, z + 0.017, u + r * 0.464, y + 0.06, z + 0.489, m);
    panel(u - r * 0.362, u + r * 0.362, y - 0.032, z + 0.086, z + 0.391, timber);
  }
  for (let j = 1; j < 6; j++)
    panel(l + (2 * r * j) / 6 - 0.013, l + (2 * r * j) / 6 + 0.014, y - 0.026, t - 0.51, t - 0.079, brass);
  const u = x + 0.12 * hand;
  B(u - 0.021, y - 0.162, z + 0.811, u + 0.021, y - 0.123, z + 1.542, brass);
  for (const q of [z + 0.863, z + 1.489]) B(u - 0.018, y - 0.154, q, u + 0.018, y + 0.066, q + 0.036, brass);
  nameplate(x, y - 0.081, t - 0.411, no);
}
function individual(x, r, z, t, no, y, m) {
  pairDoors(x, 2 * r, z, t - z, y, m, oak);
  nameplate(x, y - 0.147, t - 0.287, no, m);
}
function stoneReveal(x, r, z, t) {
  for (const q of [x - r - 0.102, x + r + 0.102])
    quoin(q - 0.099, q + 0.099, 0, z, t + 0.062, band, 6, 0.182);
  B(x - r - 0.261, -0.223, t - 0.076, x + r + 0.261, 0.102, t + 0.101, sill);
}
function glazingBar(l, b, z, t, n, m) {
  for (let j = 1; j < n; j++)
    panel(l + ((b - l) * j) / n - 0.016, l + ((b - l) * j) / n + 0.016, 0.036, z, t, m);
}
function pairedBay(l, b, z, t, colour) {
  for (const u of [l, b]) {
    B(u - 0.081, -0.139, z - 0.028, u + 0.081, 0.047, t + 0.184, colour);
    B(u - 0.109, -0.186, z - 0.192, u + 0.109, 0.061, z - 0.074, band);
  }
  B(l - 0.158, -0.217, t + 0.092, b + 0.181, 0.031, t + 0.192, colour);
  B(l - 0.136, -0.252, z - 0.124, b + 0.124, 0.026, z - 0.034, stone);
}
export function eastReturn(id, r, x, w, z, t, no, c) {
  const rad = w * 0.5,
    p = r.ordinal;
  switch (id) {
    case 357819:
      if (c !== 'p') return false;
      screen(x, rad, z, t, '', 0.52, timber, -1);
      for (const u of [x - 0.472, x + 0.472])
        B(u - 0.046, -0.117, z + 0.723, u + 0.046, 0.078, t + 0.061, timber);
      lampbox(x - 0.683, -0.116, z + 1.194, bronze);
      break;
    case 359909:
      // Only one municipal address, on the west half of the L-plan.
      if (c === 'd') {
        screen(x, rad, z, t, '', 0.373, iron, 1);
        B(x - 1.364, -1.173, t + 0.029, x + 1.048, 0.059, t + 0.189, lead);
        B(x - 1.401, -1.216, t + 0.172, x + 1.072, 0.057, t + 0.247, iron);
        B(x - 0.366, -1.263, t - 0.159, x + 0.356, -1.078, t + 0.209, lead);
        inscription('6A', x - 0.241, -1.274, t - 0.103, 0.487, 0.255, white);
        B(x - 0.622, -0.572, z - 0.092, x + 0.703, 0.03, z + 0.032, concrete);
        sideScreen(x + 0.909, -0.861, z, t + 0.074, iron, concrete, 1);
        B(x - rad - 0.417, -0.132, z, x - rad - 0.151, 0.034, t + 0.162, lead);
        B(x - rad - 0.406, -0.176, z + 1.148, x - rad - 0.165, -0.118, z + 1.269, lamp);
        for (const f of [1.531, 1.726, 1.92])
          B(x - rad - 0.382, -0.154, z + f, x - rad - 0.181, -0.091, z + f + 0.054, bronze);
      } else {
        westLeaf(x, rad, z, t, '', 0.277, lead, 0.167);
        lampbox(x-rad-.143,-.086,z+1.456,iron);
        B(x+.036,.207,z+.91,x+.376,.278,z+1.008,bronze);
        panel(x+.063,x+.351,.204,z+.949,z+.986,lead);
        B(x - 0.899, -0.529, t - 0.064, x + 0.931, 0.049, t + 0.131, iron);
        for (const u of [x - 0.811, x + 0.852])
          rod(v(u, -0.027, t - 0.489), v(u, -0.497, t - 0.071), 0.032, lead, 5);
        for (let i = 0; i < 5; i++)
          panel(x - rad + 0.211, x + rad - 0.017, 0.129, z + 0.145 + 0.141 * i, z + 0.194 + 0.141 * i, oak);
      }
      break;
    case 357638:
      if (no === '65') {
        screen(x, rad, z, t, no, 0.378, timber, -1);
        lampbox(x - 0.899, -0.084, z + 1.41, timber);
      } else {
        westLeaf(x, rad, z, t, no, 0.278, oak, -0.204);
        ridgeCap(x, 1.081, -1.401, t + 0.14, 0.492, cream);
        for (const u of [x - 0.902, x + 0.903]) {
          pier(u, -1.061, z + 0.484, t + 0.077, band, cream, 0.139);
          rod(v(u, -1.091, t - 0.506), v(x + (u - x) * 0.476, -1.091, t + 0.088), 0.045, cream, 5);
        }
        stoneReveal(x, rad, z, t);
      }
      break;
    case 357675:
      if (no === '121') {
        individual(x, rad, z, t, no, 0.577, oak);

      } else {
        screen(x, rad, z, t, no, 0.252, bronze, 1);
        for (const u of [x - 0.751, x + 0.751]) B(u - 0.078, -0.176, z, u + 0.078, 0.127, t + 0.043, cream);
      }
      break;
    case 357502:
      if (!p) {
        westLeaf(x, rad, z, t, no, 0.371, moss, -0.178);
        for (const u of [x - 0.829, x + 0.829])
          B(u - 0.115, -1.22, z - 0.184, u + 0.115, -1.016, z + 0.721, band);
      } else {
        individual(x, rad, z, t, no, 0.287, timber);
        sideScreen(x + 0.908, -1.104, z, t + 0.123, oak, band, 1);
        trapezoid(x - 1.21, x + 1.108, 1.384, t + 0.223, 0.376, timber, lead,true);
        pier(x - 0.847, -1.064, z + 0.599, t + 0.143, band, oak, 0.149);
        B(x - 0.625, -0.242, t + 0.082, x + 0.625, -0.017, t + 0.164, brass);
      }
      break;
    case 357569:
      if (!p) {
        individual(x, rad, z, t, '141', 0.447, timber);
        for (const u of [x - 0.902, x + 0.899]) pier(u, -1.127, z + 0.591, t + 0.117, russet, white, 0.156);
        ridgeCap(x, 1.199, -1.399, t + 0.181, 0.589, white);
        stoneReveal(x, rad, z, t);
      } else if (c === 'a') {
        screen(x, rad, z, t, '139', 0.367, moss, -1);
        for (const u of [x - 0.833, x + 0.839]) {
          quoin(u - 0.14, u + 0.14, 0.064, z - 0.046, t, sill, 7, 0.339);
          B(u - 0.176, -0.371, t - 0.156, u + 0.177, 0.055, t + 0.034, band);
        }
        archCourse(x, -0.273, t, 0.828, 0.509, 0.164, russet, 13);
        B(x - 0.701, -0.351, z - 0.073, x + 0.689, 0.39, z + 0.059, stone);
      } else {
        westLeaf(x, rad, z, t, '', 0.269, lead, -0.175);
      }
      break;
    case 357610:
      if (no === '151') {
        westLeaf(x, rad, z, t, no, 0.219, timber, 0.232);
        trapezoid(x - 1.16, x + 1.276, 1.479, t + 0.212, 0.426, moss, shingles);
        sideScreen(x - 0.903, -1.082, z, t + 0.108, moss, russet, -1);
        B(x - 1.082, -1.254, t - 0.093, x + 1.026, -1.063, t + 0.126, moss);
        for (const s of [-1, 1])
          rod(v(x + s * 0.937, -1.133, t - 0.468), v(x + s * 0.417, -1.133, t - 0.017), 0.066, oak, 4);
        for (const u of [x - 0.84, x + 0.84]) lampbox(u, -0.112, z + 1.443, bronze);
      } else if (no === '149') {
        screen(x, rad, z, t, no, 0.419, moss, 1);
        B(x - 1.151, -1.286, t + 0.037, x + 1.129, 0.058, t + 0.237, white);
        B(x - 1.216, -1.362, t + 0.218, x + 1.183, 0.064, t + 0.324, sill);
        for (const u of [x - 0.881, x + 0.894]) {
          pier(u, -1.087, z + 0.563, t + 0.105, russet, cream, 0.146);
          B(u - 0.116, -1.116, z - 0.074, u + 0.116, 0.05, z + 0.452, redbrick);
          B(u - 0.137, -1.103, z + 0.439, u + 0.135, 0.068, z + 0.534, sill);
        }
        B(x - 0.943, -0.204, t + 0.047, x + 0.943, 0.176, t + 0.167, sill);
      } else return false;
      break;
    case 357665:
      if (c === 'd') {
        westLeaf(x, rad, z, t, '157', 0.463, iron, 0.153);
        trapezoid(x - 0.983, x + 0.954, 0.739, t + 0.127, 0.298, lead, shingles);
      } else {
        individual(x, rad, z, t, '159', 0.297, timber);
        B(x - 0.817, -0.247, z, x + 0.818, 0.079, z + 0.046, sill);
      }
      break;
    default:
      return false;
  }
  return true;
}
export function easternWall(id, r, z, d) {
  const { w, cells, ordinal: p } = r,
    c = w / cells.length,
    t = z + d,
    a = z + d * 0.183;
  switch (id) {
    case 359909:
      for (const q of [0.127, w - 0.128]) B(q - 0.098, -0.22, 0.187, q + 0.098, 0.049, t, band);
      B(-0.051, -0.343, t - 0.384, w + 0.067, 0.084, t - 0.302, iron);
      B(-0.076, -0.364, t - 0.298, w + 0.078, 0.112, t - 0.129, lead);
      if (p !== 1) {
        const x = p === 0 ? w * 0.5 : c * 1.5;
        // Clear the masonry face. Both slat packs are inside the actual sash.
        const head=z+.793*d-.06;
        louvres(x-.837,x+.837,.2,head-(p ? .397 : .81),head,p ? 5 : 9);
        B(x - 1.006, -0.279, a - 0.373, x + 1.006, 0.057, a - 0.189, concrete);
      }
      break;
    case 357638:
      // The gallery now spans the full left half. Retain a single
      // opening at the stair rather than the freestanding centre porch.
      for(const [l,r] of [[.109,c*1.5-1.059],[c*1.5+1.063,w*.577]]){
        B(l,-1.308,z-.177,r,.046,z,stone);
        railing(l+.057,r-.059,-1.24,z,cream);
        latticeSkirt(l+.03,r-.03,-1.104,z-.167);
      }
      break;
    case 357675:
      for (const u of [c * 1.5, c * 2.5]) glazingBar(u - 0.686, u + 0.686, a, t - 0.367, 5, timber);
      B(c + 0.007, -0.291, a - 0.246, c * 3.827, 0.064, a - 0.177, oak);
      for (const u of [1.25 * c, 2.5 * c, 3.542 * c]) bracket(u, -0.093, a - 0.215, 0.109, 0.212, band);
      break;
    case 357502:
      if (!p) {
        // Tie the two columns to the underside of the actual balcony.
        // The door head is capped independently and sits well below it.
        const x=.5*c;
        B(x-.954,-1.212,t-.189,x+.957,-1.015,t-.047,oak);
        for(const u of [x-.829,x+.829]){
          rod(v(u,-1.112,z+.694),v(u,-1.112,t-.271),.079,moss,8,.059);
          B(u-.108,-1.223,t-.287,u+.106,-1.009,t-.183,oak);
          B(u-.099,-1.214,z+.709,u+.099,-1.022,z+.767,stone);
          B(u-.076,-1.154,t-.158,u+.077,.043,t-.041,timber);
        }
        B(0.071, -1.357, t - 0.053, c - 0.036, 0.037, t + 0.093, concrete);
        railing(0.135, c - 0.152, -1.223, t + 0.095, iron);
        for (const u of [0.145, c - 0.164])
          B(u - 0.051, -1.289, t + 0.833, u + 0.051, 0.062, t + 0.916, iron);
      } else {
        pairedBay(2.5 * c - 1.04, 2.5 * c + 1.043, a, t - 0.388, timber);
      }
      break;
    case 357569:
      if (!p) {
        B(0.027, -0.168, a - 0.594, c * 2 - 0.034, 0.031, a - 0.513, timber);
        B(0.019, -0.23, a - 0.517, c * 2 - 0.042, 0.097, a - 0.431, band);
        for (const q of [c * 0.5, c * 1.5]) {
          const dx = q < c ? 1.115 : 0.91;
          pairedBay(q - dx, q + dx, a, q < c ? z + 0.868 * d : z + 0.793 * d, white);
          for (const u of [q - dx * 0.769, q + dx * 0.769])
            panel(u - 0.117, u + 0.117, 0.023, a + 0.201, a + 0.323, brass);
        }
      }
      break;
    case 357610:
      for (const u of [1.007 * c, 3.962 * c]) {
        B(u - 0.126, -1.168, 0.14, u + 0.126, -0.927, z + 0.489, redbrick);
        B(u - 0.154, -1.201, z + 0.437, u + 0.154, -0.889, z + 0.584, sill);
        B(u - 0.068, -1.109, z + 0.582, u + 0.068, -0.962, t - 0.141, white);
      }
      latticeSkirt(c + 0.142, c * 3.91, -0.119, z - 0.037);
      B(c - 0.02, -1.182, t - 0.267, c * 4.056, 0.042, t - 0.135, sill);
      B(c - 0.108, -1.229, t - 0.152, c * 4.116, 0.113, t - 0.072, lead);
      B(c + 0.062, -0.253, z - 0.061, c * 3.981, -0.038, z + 0.022, cream);
      break;
    case 357665:
      for (const u of [c * 0.5, c * 3.5]) {
        const dx = u < c ? 0.632 : 0.534;
        for (const x of [u - dx - 0.121, u + dx + 0.112]) {
          for (let j = 0; j < 9; j++)
            panel(x - 0.093, x + 0.088, -0.098, a + 0.032 + j * 0.144, a + 0.132 + j * 0.144, moss);
          B(x - 0.096, -0.052, a, x + 0.1, 0.013, a + 1.393, lead);
        }
      }
      break;
  }
}
function latticeSkirt(l, r, y, z) {
  for (let x = l + 0.048; x < r; x += 0.16) panel(x - 0.029, x + 0.029, y, 0.161, z, cream);
}
export function shortRun(r, x, w, z, h, no) {
  const t = z + Math.min(2.39, h - 0.21),
    a = Math.min(0.635, w * 0.35),
    id = r.id;
  switch (id) {
    case 359953:
      screen(x, a, z, t, '', 0.521, iron, -1);
      for (const u of [x - 0.836, x + 0.841]) {
        B(u - 0.081, -0.692, z - 0.117, u + 0.081, 0.084, t + 0.077, redbrick);
        B(u - 0.122, -0.748, z + 0.019, u + 0.123, 0.042, z + 0.194, stone);
        B(u - 0.133, -0.728, t - 0.156, u + 0.124, 0.093, t + 0.023, band);
      }
      B(x - 0.72, -0.481, z - 0.062, x + 0.721, 0.542, z + 0.063, band);
      B(x - 0.634, -0.409, z + 0.027, x + 0.638, 0.466, z + 0.085, brass);
      quoin(x - a - 0.179, x - a - 0.039, 0, z, t, band, 7, 0.141);
      B(x+.736,-.703,z+1.133,x+1.04,-.544,z+1.349,iron);
      inscription('173',x+.765,-.719,z+1.17,.252,.123,cream);
      for(const u of [x+1.433,x+2.924])lampbox(u,-.124,z+1.626,iron);
      break;
    case 357761:
      westLeaf(x, a, z, t, '169', 0.476, moss, 0.208);
      stoneReveal(x, a, z, t);
      trapezoid(x - 1.293, x + 1.26, 0.977, t + 0.118, 0.442, lead, shingles);
      for (const u of [x - 1.118, x + 1.109]) lampbox(u, -0.131, z + 1.438, iron);
      break;
    case 357597:
      if (r.j === 5) {
        screen(x, a, z, t, '15', 0.377, timber, -1);
        stoneReveal(x, a, z, t);
      } else {
        westLeaf(x, a, z, t, '11', 0.217, moss, -0.217);
        B(x - 0.812, -0.136, z, x + 0.833, 0.043, z + 0.078, redbrick);
      }
      break;
    case 357680:
      if (no === '19') {
        individual(x, a, z, t, no, 0.427, oak);
        ridgeCap(x, 1.205, -1.441, t + 0.186, 0.638, oak);
        for (const u of [x - 0.851, x + 0.851]) {
          B(u - 0.164, -1.298, z + 0.704, u + 0.164, -0.998, z + 0.844, sill);
          rod(v(u, -1.154, z + 0.806), v(u, -1.154, t + 0.136), 0.1, timber, 8, 0.078);
          B(u - 0.159, -1.311, t - 0.096, u + 0.159, -1.003, t + 0.105, timber);
        }
        for (const u of [x - 0.851, x + 0.851])
          B(u - 0.126, -1.271, z, u + 0.126, -1.007, z + 0.757, redbrick);
      } else {
        westLeaf(x, a, z, t, no, 0.292, lead, 0.237);
        sideScreen(x - 0.905, -1.137, z, t + 0.096, iron, stone, -1);
        B(x - 0.994, -1.389, t + 0.037, x + 1.029, 0.049, t + 0.164, band);
        for (const u of [x - 0.812, x + 0.86])
          rod(v(u, -0.057, t - 0.687), v(u, -1.27, t + 0.061), 0.046, lead, 4);
        lampbox(x + 0.819, -0.117, z + 1.487, timber);
        B(x - 0.956, -1.486, t + 0.138, x + 0.974, -1.146, t + 0.237, lead);
      }
      break;
    case 357623:
      if (r.j === 0) {
        screen(x, a, z, t, '21', 0.443, moss, 1);
        stoneReveal(x, a, z, t);
      } else {
        individual(x, a, z, t, '23', 0.238, timber);
        hood(
          x,
          -1.26,
          t + 0.094,
          a + 0.199,
          0.316,
          [
            [0, 0.014],
            [0.062, 0.093, cream],
            [0.112, 0.041, moss],
          ],
          9,
        );
      }
      break;
    case 359967:
      if (no === '27') {
        westLeaf(x, a, z, t, no, 0.474, iron, -0.242);
        B(x - 0.914, -0.536, t - 0.036, x + 0.913, 0.038, t + 0.161, sill);
        B(x - 0.986, -0.613, t + 0.149, x + 0.994, 0.093, t + 0.23, lead);
        for (const u of [x - 0.749, x + 0.749]) bracket(u, -0.183, t - 0.029, 0.134, 0.332, band);
        for (const u of [x - a - 0.162, x + a + 0.162])
          B(u - 0.087, -0.208, z, u + 0.087, 0.087, t + 0.218, cream);
      } else {
        individual(x, a, z, t, no, 0.279, oak);
        trapezoid(x - 1.147, x + 1.223, 1.406, t + 0.361, 0.573, timber, shingles);
        for (const u of [x - 0.851, x + 0.851])
          pier(u, -1.105, z + 0.423, t + 0.267, redbrick, timber, 0.137);
        B(x - 0.96, -1.256, t + 0.188, x + 0.964, 0.041, t + 0.304, oak);
        B(x - 0.852, -1.317, t + 0.077, x + 0.864, -1.087, t + 0.261, timber);
        for (const u of [x - 0.846, x + 0.846])
          rod(v(u, -1.108, t - 0.296), v(x + (u - x) * 0.618, -1.108, t + 0.072), 0.041, timber, 4);
      }
      break;
    case 359961:
      if (x < 4) {
        individual(x, a, z, t, '47', 0.486, oak);
        for (const u of [x - 0.846, x + 0.846]) {
          B(u - 0.14, -1.234, z - 0.053, u + 0.142, -1.019, t + 0.25, russet);
          B(u - 0.179, -1.303, t + 0.018, u + 0.182, -0.951, t + 0.226, sill);
          B(u - 0.162, -1.307, t + 0.161, u + 0.157, 0.073, t + 0.327, moss);
        }
        B(x - 0.961, -1.481, t + 0.212, x + 0.962, -1.295, t + 0.407, moss);
        trapezoid(x - 1.061, x + 1.07, 1.473, t + 0.423, 0.377, moss, shingles);
      } else if (no === '45') {
        screen(x, a, z, t, no, 0.32, timber, 1);
        for (const u of [x - 0.759, x + 0.754])
          B(u - 0.13, -0.358, t - 0.233, u + 0.139, 0.057, t + 0.111, stone);
        archCourse(x, -0.246, t - 0.132, 0.781, 0.383, 0.166, sill, 13);
        B(x - 0.591, -0.259, z - 0.072, x + 0.604, 0.338, z + 0.039, sill);
        stoneReveal(x, a, z, t);
      } else westLeaf(x, a, z, t, '', 0.261, lead, -0.162);
      break;
    case 357620:
      if (no === '115') {
        screen(x, a, z, t, no, 0.431, moss, 1);
        for (const u of [x - 0.838, x + 0.827])
          B(u - 0.089, -1.217, z, u + 0.089, -1.013, t + 0.196, redbrick);
      } else {
        westLeaf(x, a, z, t, no, 0.241, oak, -0.168);
        hood(
          x,
          -0.227,
          t - 0.087,
          a + 0.069,
          0.229,
          [
            [0, 0.019],
            [0.103, 0.092, sill],
            [0.144, 0.087, stone],
          ],
          11,
        );
      }
      break;
    case 357601:
      if (no === '119') {
        individual(x, a, z, t, no, 0.27, oak);
        for (const u of [x - 0.836, x + 0.834]) quoin(u - 0.093, u + 0.093, 0, z, t, sill, 6, 0.174);
      } else {
        westLeaf(x, a, z, t, no, 0.433, iron, 0.221);
        B(x - 0.798, -1.459, t + 0.119, x + 0.8, -1.081, t + 0.287, moss);
        lampbox(x - 0.816, -0.091, z + 1.381, lead);
      }
      break;
    case 357896:
      screen(x, a, z, t, '128', 0.371, moss, -1);
      for (const u of [x - 0.774, x + 0.813]) {
        rod(v(u, -1.123, z + 0.634), v(u, -1.123, t + 0.269), 0.102, moss, 8, 0.074);
        B(u - 0.145, -1.28, t + 0.033, u + 0.145, -0.956, t + 0.298, cream);
      }
      sideScreen(x - 0.799, -1.146, z + 0.614, t + 0.224, moss, timber, -1);
      B(x - 0.878, -1.356, t + 0.134, x + w * 1.247, -1.003, t + 0.289, cream);
      trapezoid(x - w * 0.49, x + w * 1.299, 1.508, t + 0.348, 0.615, oak, shingles);
      for (const u of [x - 0.774, x + 0.813]) {
        B(u - 0.111, -1.247, 0.139, u + 0.111, -1.027, z + 0.606, redbrick);
        B(u - 0.152, -1.296, z + 0.512, u + 0.152, -0.993, z + 0.66, sill);
      }
      break;
    case 357615:
      if (no === '79') {
        screen(x, a, z, t, no, 0.436, timber, -1);
        sideScreen(x - 0.861, -1.192, z, t + 0.152, timber, band, -1);
        B(x - 0.997, -1.401, t + 0.047, x + 0.991, 0.064, t + 0.216, stone);
        B(x - 1.036, -1.502, t + 0.283, x + 1.037, 0.061, t + 0.371, lead);
        pier(x + 0.861, -1.069, z + 0.592, t + 0.15, band, iron, 0.144);
        B(x - 0.944, -1.471, t + 0.094, x + 0.941, -1.213, t + 0.299, band);
      } else {
        westLeaf(x, a, z, t, '77', 0.259, moss, 0.151);
        ridgeCap(x, 0.984, -1.382, t + 0.171, 0.542, moss);
        for (const u of [x - 0.841, x + 0.822]) {
          B(u - 0.151, -1.294, z + 0.459, u + 0.151, -0.996, z + 0.556, sill);
          B(u - 0.076, -1.22, z + 0.55, u + 0.076, -1.076, t + 0.081, moss);
        }
        for (const u of [x - 0.841, x + 0.822])
          B(u - 0.101, -1.27, 0.13, u + 0.101, -1.04, z + 0.491, russet);
      }
      break;
    case 358004:
      screen(x, a, z, t, '', 0.456, iron, 1);
      B(x - 1.038, -1.716, t - 0.116, x + 1.027, -1.083, t + 0.218, lead);
      nameplate(x, -1.734, t - 0.097, '83', iron);
      break;
    case 357806:
      individual(x, a, z, t, '', 0.471, timber);
      B(x - 1.034, -1.413, t + 0.073, x + 1.026, 0.045, t + 0.299, oak);
      nameplate(x, -1.429, t + 0.088, '154', bronze);
      for (const u of [x - 0.832, x + 0.832]) {
        B(u - 0.145, -1.31, t - 0.038, u + 0.145, -1.043, t + 0.182, timber);
        rod(v(u, -1.173, t - 0.445), v(x + (u - x) * 0.462, -1.173, t + 0.105), 0.059, oak, 5);
      }
      for (const u of [x - 0.832, x + 0.832]) {
        B(u - 0.127, -1.302, z, u + 0.127, -1.083, z + 0.618, band);
        rod(v(u, -1.173, z + 0.616), v(u, -1.173, t + 0.175), 0.093, oak, 7, 0.072);
      }
      trapezoid(x - 1.166, x + 1.166, 1.523, t + 0.361, 0.494, timber, shingles);
      break;
    default:
      return false;
  }
  return true;
}
// 173 Lowther. The historic listing describes the south fenced garden,
// main-floor French doors and second-floor balcony. Opening sizes and
// its turned posts are approximated on the 9.30 m rear wall.
export function lowtherRear(w, h, n, m, t) {
  const pitch = (h - 0.6) / n;
  panel(0, w, 0, 0.085, 0.6, band);
  for (let j = 0; j < n; j++) {
    const z = 0.6 + j * pitch,
      top = z + pitch;
    const cuts =
      j === 2
        ? [
            [0.846, 2.032],
            [3.478, 4.623],
            [6.48, 7.861],
          ]
        : [
            [0.998, 2.428],
            [3.851, 5.871],
            [7.303, 8.316],
          ];
    let p = 0;
    for (const [i, [l, b]] of cuts.entries()) {
      const door = i === 1 && j !== 2;
      const lo = z + (door ? 0.029 : 0.618),
        hi = top - (door ? 0.396 : 0.539);
      panel(p, l, 0, z, top, m);
      panel(l, b, 0, z, lo, m);
      panel(l, b, 0, hi, top, m);
      if (door) {
        pairDoors((l + b) * 0.5, b - l, lo, hi - lo, 0.29, timber, cream);
        for (const a of [l + 0.1, b - 0.1]) {
          for (let k = 0; k < 4; k++)
            panel(a - 0.06, a + 0.084, -0.028, lo + 0.15 + k * 0.157, lo + 0.227 + k * 0.157, oak);
        }
      } else {
        sash(l, b, 0, lo, hi, 1, t, j === 0);
        B(l - 0.065, -0.117, lo - 0.094, b + 0.065, 0.033, lo, sill);
      }
      p = b;
    }
    panel(p, w, 0, z, top, m);
  }
  const top = 0.654 + pitch;
  B(3.116, -1.935, top - 0.216, 6.416, 0.109, top, timber);
  railing(3.238, 6.305, -1.821, top, cream);
  for (const x of [3.227, 6.317]) {
    B(x - 0.141, -1.953, 0.116, x + 0.141, -1.689, 0.751, band);
    B(x - 0.091, -1.903, 0.74, x + 0.091, -1.731, top + 1.032, cream);
    B(x - 0.061, -1.813, top + 0.887, x + 0.061, 0.082, top + 1.007, cream);
    for (let i = 1; i < 12; i++)
      B(x - 0.018, -1.829 + i * 0.151, top, x + 0.018, -1.798 + i * 0.151, top + 0.944, cream);
    for (const f of [-1, 1])
      rod(v(x, -1.817, top - 0.834), v(x + 0.564 * f, -1.816, top - 0.223), 0.041, timber, 4);
  }
  B(3.22, -2.04, 0.116, 6.337, 0.072, 0.636, stone);
  B(3.549, -2.369, 0.103, 6.129, -2.019, 0.472, concrete);
  B(3.401, -2.687, 0.103, 6.241, -2.343, 0.307, concrete);
}
function lowtherBackyard() {
  B(-94.421, 847.354, 0.108, -86.604, 852.807, 0.172, concrete);
  for (const y of [848.91, 850.517, 852.121]) B(-94.416, y, 0.153, -86.617, y + 0.029, 0.177, band);
  for (const x of [-94.793, -85.638]) {
    block(x, 833.855, x + 0.105, 852.562);
    B(x, 833.855, 0.178, x + 0.105, 852.562, 1.212, timber);
    for (let k = 0; k < 11; k++) {
      const u = 833.916 + k * 1.862;
      B(x - 0.04, u - 0.078, 0.108, x + 0.141, u + 0.079, 1.314, oak);
    }
    for (const z of [0.261, 1.116]) B(x - 0.021, 833.886, z, x + 0.131, 852.595, z + 0.076, oak);
  }
  block(-94.776, 833.827, -89.443, 833.944);
  block(-87.632, 833.827, -85.52, 833.944);
  block(-91.895, 850.492, -88.635, 853.239);
  B(-94.776, 833.827, 0.145, -89.443, 833.944, 1.19, timber);
  B(-87.632, 833.827, 0.145, -85.52, 833.944, 1.19, timber);
  border([-93.657, 834.927], [-93.657, 846.658], species.Yew, 1.168, 1.41, 1.696);
  border([-86.68, 835.163], [-86.68, 846.879], species.Hydrangea, 1.009, 1.106, 1.263);
  B(-89.345, 833.07, 0.112, -87.659, 847.451, 0.168, band);
  B(-94.421, 829.795, 0.134, -85.361, 833.715, 0.174, concrete);
}
export function courtGarden(id) {
  switch (id) {
    case 359953:
      lowtherBackyard();
      B(-95.762, 852.473, 0.111, -95.224, 863.947, 0.183, band);
      border([-96.658, 853.898], [-96.658, 863.471], species.Yew, 1.136, 1.276, 1.678);
      border([-86.721, 852.309], [-88.048, 852.309], species.Spirea, 0.718, 0.981, 1.024);
      border([-91.971, 852.292], [-94.713, 852.291], species.Spirea, 0.938, 1.109, 1.102);
      break;
    case 357761:
      border([12.126, 880.917], [16.174, 880.941], species.Spirea, 0.883, 1.137, 0.983);
      border([20.76, 880.877], [23.689, 880.931], species.Sedge, 0.639, 0.817, 0.994);
      break;
    case 359909:
      B(49.245, 1041.32, 0.102, 51.39, 1042.275, 0.387, band);
      border([49.343, 1041.751], [51.234, 1041.817], species.Box, 0.611, 0.823, 0.978, 0.381);
      break;
    case 357638:
      border([37.408, 1093.194], [37.419, 1095.337], species.Hydrangea, 0.829, 0.971, 1.076);
      break;
    case 357675:
      B(40.223,1330.138,.115,40.329,1334.654,.284,band);
      border([40.909,1330.171],[40.984,1331.63],species.Yew,.873,.922,1.197);
      border([40.837,1331.864],[40.961,1333.423],species.Hydrangea,.824,1.116,.817);
      border([40.724,1333.611],[40.941,1334.513],species.Box,.925,1.044,.904);
      break;
    case 357502:
      border([37.514,1373.589],[37.388,1376.129],species.Spirea,.958,1.112,.819);
      border([37.618,1376.383],[37.569,1379.098],species.Hosta,.73,.971,.671);
      break;
    case 357569:
      B(40.481, 1407.921, 0.096, 41.436, 1412.27, 0.418, band);
      B(40.559,1408.036,.391,41.362,1412.178,.451,soil);
      for(const [x,y,k,s]of [[40.861,1408.51,'Spirea',.887],[41.065,1409.196,'Sedge',.716],
        [40.87,1409.972,'Hydrangea',1.022],[41.093,1410.913,'Lily',.673],[40.807,1411.697,'Box',.871]])
        shrub(x,y,species[k],s,s,.451,y);
      break;
    case 357610:
      border([40.987,1419.093],[41.029,1420.893],species.Box,.912,1.097,1.133,.148);
      shrub(40.868,1421.385,species.Striped,.785,.561,.147);
      shrub(40.976,1422.274,species.Hydrangea,1.239,.973,.151);
      border([40.894,1422.98],[41.029,1424.391],species.Sedge,.684,.783,.697,.148);
      shrub(40.957,1424.856,species.Spirea,1.043,.892,.153);
      break;
    case 357665:
      shrub(40.678,1449.161,species.Sedge,.851,.777,.154);
      shrub(40.841,1449.878,species.Hosta,.753,.538,.156);
      shrub(40.664,1450.639,species.Spirea,1.107,.941,.153);
      break;
    case 357680:
      B(-56.981, 1111.084, 0.121, -55.289, 1113.169, 0.326, band);
      border([-56.193, 1111.181], [-56.213, 1113.061], species.Hydrangea, 0.781, 1.007, 1.124, 0.311);
      break;
    case 357623:
      border([-58.818, 1124.136], [-58.82, 1127.364], species.Spirea, 0.912, 0.991, 0.929);
      break;
    case 359967:
      border([-59.124, 1145.911], [-59.118, 1147.892], species.Lily, 0.519, 1.016, 1.031);
      break;
    case 359961:
      border([-57.436, 1217.785], [-57.444, 1219.68], species.Box, 0.579, 0.769, 0.964);
      break;
    case 357620:
      border([-41.06, 1256.415], [-44.937, 1256.392], species.Hydrangea, 0.914, 0.988, 1.182);
      break;
    case 357896:
      border([9.727, 1346.114], [9.742, 1350.788], species.Lily, 0.691, 0.918, 1.072);
      break;
    case 357615:
      border([-59.615, 1386.129], [-59.644, 1390.049], species.Box, 0.768, 1.041, 1.229);
      break;
    case 358004:
      border([-60.311, 1409.501], [-60.326, 1412.231], species.Spirea, 0.854, 1.032, 1.139);
      break;
    case 357806:
      border([15.127, 1449.734], [15.142, 1452.578], species.Hydrangea, 1.032, 1.151, 1.26);
      break;
  }
}

// 40 Walmer, the east-facing walk-up on the bend beside the church.
// A separate inner lobby behind the stepped entrance slab, with a
// mailbox bank at the side. No extra access point in the window wall.
export function courtyard40(x, r, z, h) {
  const l = x - r,
    b = x + r;
  screen(x, r, z, h, '', 0.674, lead, 1);
  for (const u of [l - 0.259, b + 0.259]) {
    quoin(u - 0.139, u + 0.139, 0.074, z, h + 0.213, band, 7, 0.361);
    B(u - 0.205, -0.334, z, u + 0.205, 0.053, z + 0.447, stone);
    B(u - 0.177, -0.313, h - 0.177, u + 0.177, 0.079, h + 0.026, cream);
  }
  for (const a of [l + 0.141, b - 0.739]) {
    B(a, 1.018, z + 0.326, a + 0.603, 1.38, z + 1.723, oak);
    for (let j = 0; j < 6; j++)
      for (let col = 0; col < 3; col++) {
        // 33 mail slots. Keep the three lowest on the right for a return
        // bin and a building notice, below the regular letter slots.
        const base = z + 0.426 + j * 0.194,
          lft = a + 0.024 + col * 0.189;
        if (a > x && !j) continue;
        panel(lft, lft + 0.177, 1.009, base, base + 0.169, bronze);
        panel(lft + 0.032, lft + 0.137, 1.006, base + 0.108, base + 0.13, cream);
      }
  }
  B(l - 0.366, -1.938, h - 0.231, b + 0.367, -1.728, h + 0.083, redbrick);
  B(l - 0.496, -2.037, h + 0.017, b + 0.497, -1.674, h + 0.17, band);
  B(x - 0.456, -2.088, h - 0.378, x + 0.456, -1.431, h + 0.059, lead);
  inscription('40', x - 0.272, -2.103, h - 0.341, 0.544, 0.304, white);
  for (const u of [l + 0.073, b - 0.073]) {
    B(u - 0.143, -1.512, 0.127, u + 0.143, -1.173, z + 0.693, redbrick);
    B(u - 0.191, -1.561, z + 0.63, u + 0.191, -1.125, z + 0.784, sill);
    rod(v(u, -1.322, z + 0.799), v(u, -1.322, h - 0.103), 0.086, lead, 8);
    B(u - 0.138, -1.466, h - 0.203, u + 0.138, -1.183, h + 0.106, stone);
  }
}
export function courtWing(i, x, r, z, t) {
  if (i === 10) {
    B(x - r - 0.218, -0.321, z - 0.289, x + r + 0.219, 0.034, z - 0.097, stone);
    B(x - r - 0.285, -0.354, z - 0.119, x + r + 0.285, 0.039, z - 0.007, sill);
    for (const k of [-1, 1]) {
      const a = x + k * (r + 0.121);
      B(a - 0.08, -0.199, z - 0.128, a + 0.08, 0.086, t + 0.122, russet);
      B(a - 0.119, -0.214, t + 0.069, a + 0.119, 0.074, t + 0.178, band);
    }
  } else if (i === 6) {
    B(x - r - 0.138, -0.529, z - 0.229, x + r + 0.138, 0.039, z - 0.127, sill);
    railing(x - r - 0.024, x + r + 0.024, -0.415, z - 0.116, iron);
  }
}
export function historicalPorch(id, x, r, z, t, no) {
  if (id === 357718) {
    if (no === '183') {
      westLeaf(x, r, z, t, no, 0.268, iron, 0.23);
      lampbox(x - 0.841, -0.169, z + 1.274, lead);
      B(x - 1.071, -1.174, t + 0.028, x + 1.063, -0.897, t + 0.181, timber);
    } else {
      screen(x, r, z, t, no, 0.488, timber, -1);
      stoneReveal(x, r, z, t);
    }
  } else if (id === 357783) {
    screen(x, r, z, t, no, 0.472, moss, 1);
    trapezoid(x - 0.981, x + 1.139, 0.816, t + 0.184, 0.377, lead, shingles);
    quoin(x - r - 0.221, x - r - 0.088, 0, z, t, band, 7, 0.183);
    lampbox(x + 0.81, -0.147, z + 1.267, oak);
  } else if (id === 357876) {
    individual(x, r, z, t, '173', 0.475, timber);
    B(x - 0.858, -0.877, t + 0.071, x + 0.859, 0.078, t + 0.236, lead);
    for (const u of [x - 0.696, x + 0.696]) {
      bracket(u, 0.056, t + 0.083, 0.141, 0.827, oak);
      B(u - 0.061, -0.217, z, u + 0.061, 0.079, t + 0.192, oak);
    }
  } else return false;
  return true;
}
export function serviceEntry(id, x, r, z, t, no) {
  switch (id) {
    case 357835:
      screen(x, r, z, t, '', 0.654, lead, 1);
      for (const u of [x - r - 0.185, x + r + 0.185]) {
        B(u - 0.138, -0.227, 0.142, u + 0.138, 0.077, t + 0.151, redbrick);
        lampbox(u, -0.327, z + 1.362, lead);
      }
      B(x - 0.371, -1.199, t - 0.317, x + 0.371, -0.296, t + 0.195, iron);
      inscription('305', x - 0.258, -1.214, t - 0.212, 0.516, 0.216, white);
      break;
    case 356047:
      if (no === '513') {
        westLeaf(x, r, z, t, no, 0.364, moss, -0.166);
        for (const u of [x - r - 0.108, x + r + 0.108])
          B(u - 0.062, -0.202, z, u + 0.062, 0.047, t + 0.119, sill);
      } else {
        screen(x, r, z, t, no, 0.521, oak, -1);
        B(x - r - 0.237, -0.305, t - 0.039, x + r + 0.237, 0.044, t + 0.117, timber);
      }
      break;
    case 357787:
      westLeaf(x, r, z, t, '124', 0.492, iron, 0.174);
      stoneReveal(x, r, z, t);
      lampbox(x + 0.923, -0.156, z + 1.495, lead);
      break;
    case 357849:
      if (no === '352') {
        screen(x, r, z, t, no, 0.376, lead, -1);
        quoin(x - r - 0.211, x - r - 0.059, 0, z, t, sill, 7, 0.176);
      } else {
        individual(x, r, z, t, no, 0.572, timber);
        for (const u of [x - 0.839, x + 0.837])
          B(u - 0.137, -0.993, 0.137, u + 0.137, -0.748, z + 0.73, redbrick);
        B(x - 0.949, -1.139, t + 0.157, x + 0.928, -0.847, t + 0.486, russet);
      }
      break;
    case 357976:
      screen(x, r, z, t, '', 0.441, moss, 1);
      nameplate(x, -1.118, t + 0.219, '172', moss);
      B(x - 0.964, -1.127, t + 0.389, x + 0.968, 0.035, t + 0.498, shingles);
      break;
    case 357993:
      if (no === '301') {
        individual(x, r, z, t, no, 0.515, lead);
        B(x - r - 0.234, -0.209, z + 0.767, x - r - 0.071, 0.025, z + 1.586, iron);
        for (let i = 0; i < 3; i++)
          panel(x - r - 0.223, x - r - 0.097, -0.213, z + 0.82 + i * 0.213, z + 0.931 + i * 0.213, brass);
      } else {
        westLeaf(x, r, z, t, no, 0.239, timber, -0.223);
        stoneReveal(x, r, z, t);
      }
      break;
    case 358469:
      if (no === '361') {
        screen(x, r, z, t, no, 0.251, iron, 1);
        lampbox(x + 0.84, -0.133, z + 1.371, iron);
      } else if (no === '363') {
        westLeaf(x, r, z, t, no, 0.496, oak, -0.238);
        B(x - r - 0.227, -0.718, t + 0.213, x + r + 0.227, 0.082, t + 0.389, lead);
      } else {
        individual(x, r, z, t, no, 0.36, timber);
        for (const u of [x - r - 0.142, x + r + 0.142])
          B(u - 0.111, -0.248, 0.126, u + 0.111, 0.08, t + 0.274, concrete);
      }
      break;
    case 359987:
      if (no === '178') {
        westLeaf(x, r, z, t, no, 0.394, timber, 0.193);
        B(x - 0.841, -0.234, t + 0.071, x + 0.832, 0.142, t + 0.204, oak);
      } else {
        screen(x, r, z, t, no, 0.242, moss, -1);
        quoin(x + r + 0.088, x + r + 0.209, 0, z, t, stone, 7, 0.153);
      }
      break;
    default:
      return false;
  }
  return true;
}
export function studioLight(id, x, l, b, z, t) {
  const d = b - l;
  if (id === 357835) {
    // Angled one-storey body on Dupont. No storefront name assumed.
    if (x < 7.2) {
      B(l + 0.094, 0.328, z + 0.267, b - 0.101, 0.873, z + 0.482, timber);
      B(l + 0.078, 0.811, z + 0.464, b - 0.098, 0.969, z + 0.911, oak);
      for (const u of [x - d * 0.222, x + d * 0.222])
        B(u - 0.452, 0.326, z + 0.477, u + 0.45, 0.772, z + 0.59, cream);
      for (const u of [l + 0.18, b - 0.18]) B(u - 0.039, 0.441, z, u + 0.039, 0.823, z + 0.338, lead);
      B(l + 0.069, 0.234, t - 0.141, b - 0.065, 0.539, t - 0.068, lamp);
    } else {
      for (let k = 0; k < 7; k++)
        panel(l + 0.071, b - 0.069, 0.197, t - 0.139 - k * 0.135, t - 0.061 - k * 0.135, cream);
      for (const u of [l + 0.146, b - 0.144]) B(u - 0.076, 0.671, z, u + 0.076, 0.821, z + 1.464, timber);
      for (const h of [0.483, 0.972, 1.435]) B(l + 0.059, 0.451, z + h, b - 0.059, 0.932, z + h + 0.064, oak);
      for (let j = 0; j < 5; j++)
        B(x - 0.663 + j * 0.16, 0.484, z + 1.042, x - 0.549 + j * 0.16, 0.671, z + 1.332, lead);
    }
    B(l - 0.123, -0.331, z - 0.198, b + 0.121, 0.046, z - 0.081, sill);
    for (const q of [l - 0.053, b + 0.053])
      B(q - 0.107, -0.229, z - 0.095, q + 0.107, 0.089, t + 0.143, iron);
    B(l - 0.15, -0.293, t + 0.052, b + 0.149, 0.09, t + 0.193, lead);
  } else if (id === 357787) {
    pairedBay(l, b, z, t, oak);
    B(l + 0.093, 0.467, z + 0.15, b - 0.09, 0.913, z + 0.247, timber);
    for (const q of [l + 0.212, b - 0.211]) {
      B(q - 0.053, 0.567, z, q + 0.053, 0.689, z + 0.154, iron);
      B(q - 0.089, 0.529, z + 0.262, q + 0.089, 0.677, z + 0.476, white);
    }
  } else if (id === 358469) {
    if (x > 17) {
      for (let k = 0; k < 8; k++)
        panel(l + 0.08, b - 0.071, 0.178, t - 0.159 - k * 0.096, t - 0.106 - k * 0.096, cream);
    } else if (x > 8) {
      B(l + 0.124, 0.343, z + 0.431, b - 0.121, 0.748, z + 0.526, oak);
      B(x - 0.244, 0.519, z + 0.618, x + 0.244, 0.578, z + 0.933, iron);
      B(x - 0.038, 0.534, z + 0.521, x + 0.038, 0.592, z + 0.662, lead);
    }
  } else if (id === 356047 && x < 5) {
    B(l - 0.078, -0.296, z - 0.187, b + 0.079, 0.052, z - 0.022, timber);
    for (const u of [l + 0.091, b - 0.089])
      rod(v(u, -0.037, z - 0.466), v(u, -0.287, z - 0.171), 0.044, oak, 4);
  }
}
export function northReturnBeds(id) {
  switch (id) {
    case 357718:
      border([41.947, 1552.235], [41.947, 1555.263], species.Yew, 1.106, 1.127, 1.438);
      border([41.98, 1562.129], [41.98, 1564.927], species.Hydrangea, 0.967, 1.139, 0.856);
      break;
    case 357783:
      border([42.248, 1466.163], [42.311, 1468.184], species.Hosta, 0.714, 0.816, 0.946);
      break;
    case 357876:
      border([42.953, 1514.397], [42.984, 1516.882], species.Spirea, 0.978, 1.038, 1.054);
      break;
    case 358480:
      B(-56.936, 1700.112, 0.114, -35.167, 1703.427, 0.168, concrete);
      B(-56.78, 1700.411, 0.14, -46.293, 1701.833, 0.431, band);
      for(const [x,d,k,s] of [
        [-55.887,.046,'Spirea',1.266],[-54.664,-.109,'Violet',.711],[-53.821,.171,'Box',.923],
        [-52.674,-.151,'Hydrangea',1.284],[-51.341,.099,'Sedge',.929],[-50.295,-.163,'Lily',.844],
        [-49.103,.071,'Box',1.154],[-48.141,.011,'Spirea',.912],[-47.041,-.093,'Hosta',.937],
      ])shrub(x,1701.104+d,species[k],s,s,.429,x);
      border([-43.394,1702.412],[-41.461,1702.389],species.Yew,1.049,1.179,1.368,.168);
      shrub(-40.867,1702.172,species.Box,.957,.773,.156);
      shrub(-39.81,1702.604,species.Hydrangea,1.314,1.127,.159);
      shrub(-38.632,1702.237,species.Sedge,.883,.757,.16);
      shrub(-37.863,1702.429,species.Spirea,.949,.907,.161);
      shrub(-36.58,1702.535,species.Yew,1.231,1.588,.169);
      break;
    case 358469:
      B(234.38, 1756.936, 0.123, 235.635, 1759.313, 0.428, concrete);
      border([235.023, 1757.021], [235.03, 1759.232], species.Hosta, 0.746, 0.915, 1.107, 0.421);
      border([234.89, 1762.974], [234.89, 1765.699], species.Box, 0.789, 0.945, 1.19);
      break;
    case 360369:
      // Keep Madison View's orange frames. Replace repeated tubs with
      // continuous beds ending before the lobby and a divided paved forecourt.
      for (const [a, b, h, k] of [
        [1703.983, 1713.42, 1.127, species.Spirea],
        [1717.165, 1726.381, 1.274, species.Yew],
        [1729.91, 1740.296, 0.913, species.Hydrangea],
        [1751.802, 1755.593, 0.946, species.Box],
      ]) {
        B(214.156, a, 0.117, 215.527, b, 0.354, band);
        B(214.208, a + 0.061, 0.347, 215.48, b - 0.066, 0.388, soil);
        border([214.864, a + 0.214], [214.864, b - 0.218], k, 1.166, 1.316, h, 0.379);
      }
      for (const [a, b] of [
        [1713.54, 1717.104],
        [1726.436, 1729.817],
        [1741.156, 1746.486],
        [1749.412, 1751.612],
      ])
        B(213.908, a, 0.116, 217.995, b, 0.169, concrete);
      for (const y of [1742.342, 1744.627]) {
        B(214.511, y, 0.098, 215.212, y + 0.341, 0.544, lead);
        B(214.423, y - 0.081, 0.534, 215.296, y + 0.427, 0.632, oak);
      }
      break;
  }
}

// Side screens use open panes above wainscot, behind the stair rail.
// Sizes follow each landing. The forms are interpretations of porch
// construction described for the West Annex, not surveyed millwork.
function sideScreen(x, y, z, t, frame, base, hand) {
  const at = (u, h) => v(x, u, h);
  B(x - 0.089, y, z, x + 0.089, 0.022, z + 0.729, base);
  B(x - 0.128, y - 0.044, z + 0.691, x + 0.128, 0.058, z + 0.797, frame);
  for (const h of [t - 0.061, t - 0.388]) B(x - 0.064, y - 0.016, h, x + 0.064, 0.054, h + 0.072, frame);
  for (const u of [y + 0.053, y * 0.65, y * 0.322, -0.012])
    B(x - 0.052, u - 0.047, z + 0.788, x + 0.052, u + 0.047, t, frame);
  for (const s of [-1, 1]) {
    const p = at(s === 1 ? y : 0, z + 0.768),
      q = at(s === 1 ? 0 : y, z + 0.768);
    quad(p, q, at(q.y, t), at(p.y, t), glazing(-7));
  }
  for (let i = 1; i < 6; i++) {
    const u = (y * i) / 6;
    B(x + hand * 0.099 - 0.022, u - 0.031, z + 0.048, x + hand * 0.099 + 0.022, u + 0.031, z + 0.709, frame);
  }
}
function pier(x, y, z, t, m, top, r) {
  B(x - r, y - r, 0.139, x + r, y + r, z, m);
  B(x - r - 0.048, y - r - 0.042, z - 0.071, x + r + 0.048, y + r + 0.053, z + 0.069, sill);
  B(x - r * 0.601, y - r * 0.603, z, x + r * 0.601, y + r * 0.603, t, top);
  B(x - r, y - r, t - 0.171, x + r, y + r, t + 0.041, top);
}
function ridgeCap(x, w, y, t, h, m) {
  const a = v(x - w, y, t),
    b = v(x + w, y, t),
    c = v(x, y, t + h);
  const back = (p) => v(p.x, 0.083, p.z);
  tri(a, b, c, m);
  quad(a, c, back(c), back(a), shingles);
  quad(c, b, back(b), back(c), shingles);
  for (const u of [a, b]) rod(u, c, 0.055, sill, 4);
  B(x - w - 0.053, y - 0.034, t - 0.112, x + w + 0.064, 0.045, t + 0.022, m);
  for (let i = 0; i < 3; i++) {
    const d = w * (0.479 - 0.122 * i);
    panel(x - d, x + d, y - 0.021, t + h * (0.201 + i * 0.153), t + h * (0.268 + i * 0.153), lead);
  }
}
