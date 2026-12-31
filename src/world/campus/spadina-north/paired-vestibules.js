// Return depths and aperture widths from the measured Annex frontages.
// The address points distinguish the principal entrances at 221 and 223.
// Period joinery, stained glass colours, boxes and fittings are inferred.
// These recesses are behind the front plane. No extra collision is added.
import {
  B,
  panel,
  v,
  quad,
  tri,
  rod,
  face,
  X,
  Y,
  Z,
  glazing,
  inscription,
  lead,
  iron,
  oak,
  brass,
  cream,
  sill,
  stone,
  white,
  timber,
  lamp,
  bronze,
  moss,
  shingles,
  redbrick,
  band,
} from './parts.js';
import { pairDoors, quoin, hood } from './joinery.js';
import { border, species } from './gardens-detail.js';

const glass = glazing(-7);
function recess(l, r, z, t, y, m) {
  face(v(l, 0, z), X.scale(r - l), Y.scale(y + 1.944), stone);
  face(v(l, 0, t), Y.scale(y + 1.944), X.scale(r - l), cream);
  for (const u of [l, r]) {
    // The inside of the right reveal faces left, including behind the
    // glass. Identical winding here exposed sky at 121 Bernard.
    if (u === l) face(v(l, 0, z), Y.scale(y + 1.944), Z.scale(t - z), m);
    else face(v(r, 0, z), Z.scale(t - z), Y.scale(y + 1.944), m);
    B(u - 0.057, y - 0.088, z, u + 0.057, y + 0.041, t, m);
  }
  B(l, y - 0.066, z, r, y + 0.099, z + 0.066, m);
  B(l, y - 0.116, t - 0.086, r, y + 0.133, t, m);
  panel(l, r, y + 1.931, z, t, stone);
  panel(l, r, y + 0.056, z + 0.047, t - 0.054, glass);
  B(l + 0.061, y + 1.341, z, r - 0.04, y + 1.912, z + 0.868, timber);
  B(l + 0.013, y + 1.289, z + 0.813, r - 0.013, y + 1.924, z + 0.897, oak);
  B(l + 0.112, y + 0.771, t - 0.083, r - 0.112, y + 1.181, t, lamp);
}
function number(no, x, y, z, m = bronze) {
  if (!no) return;
  B(x - 0.213, y, z, x + 0.213, y + 0.062, z + 0.213, m);
  inscription(no, x - 0.159, y - 0.011, z + 0.048, 0.318, 0.132, cream);
}
function pull(x, y, z, m = brass) {
  for (const q of [z, z + 0.286]) B(x - 0.023, y - 0.082, q, x + 0.023, y + 0.081, q + 0.052, m);
  rod(v(x, y - 0.071, z - 0.021), v(x, y - 0.071, z + 0.364), 0.024, m, 6);
}
function inset(x, r, y, z, t, m, trim) {
  B(x - r, y, z, x + r, y + 0.106, t, m);
  B(x - r + 0.037, y - 0.025, z + 0.067, x + r - 0.037, y + 0.037, t - 0.061, trim);
  B(x - r + 0.068, y - 0.041, z + 0.11, x + r - 0.068, y - 0.016, t - 0.103, m);
}
function muntins(l, r, y, z, t, count, m) {
  for (let j = 1; j < count; j++) {
    const a = l + ((r - l) * j) / count;
    B(a - 0.018, y, z, a + 0.018, y + 0.083, t, m);
  }
}
// At 120 the whole door fits in the narrow 1.26 m return. The former
// white joinery read as just another upper window when viewed head-on.
export function sideRecess(x, w, z, h) {
  const l = x - w * 0.5,
    r = x + w * 0.5,
    t = z + h;
  recess(l, r, z, t, 0.253, timber);
  inset(x, w * 0.5, 0.172, z, z + 0.944, moss, oak);
  for (const a of [l, r]) {
    B(a - 0.072, -0.189, z, a + 0.072, 0.056, t, oak);
    for (const p of [z, z + 0.211, t - 0.241, t - 0.093])
      B(a - 0.089, -0.227, p, a + 0.089, 0.127, p + 0.069, cream);
    B(a - 0.037, -0.211, z + 0.282, a + 0.037, -0.161, t - 0.249, timber);
    rod(v(a, -0.167, z + 1.849), v(a, -1.063, z + 2.479), 0.049, oak, 4);
    B(a - 0.048, -1.193, z + 2.37, a + 0.048, 0.087, z + 2.473, timber);
  }
  B(l, 0.106, t - 0.538, r, 0.271, t - 0.446, oak);
  B(l, 0.107, z + 0.918, r, 0.268, z + 1.014, moss);
  muntins(l, r, 0.182, z + 0.933, t - 0.477, 3, moss);
  B(l, 0.155, t - 0.881, r, 0.249, t - 0.837, moss);
  // The masonry face turns through a narrow dogleg alongside No. 124.
  // Run the lining to the door and through the soffit on both sides.
  for (const a of [l, r]) {
    B(a - 0.061, -0.297, z, a + 0.061, 0.244, t + 0.176, timber);
    B(a - 0.071, -0.305, z, a + 0.077, 0.169, z + 0.481, band);
    B(a - 0.083, -0.343, z + 0.437, a + 0.081, 0.132, z + 0.507, sill);
    B(a - 0.067, -0.338, z + 0.496, a + 0.061, -0.286, t - 0.196, oak);
    B(a - 0.049, -0.377, z + 0.517, a + 0.052, -0.337, t - 0.23, timber);
    B(a - 0.092, -0.347, t - 0.267, a + 0.087, 0.064, t - 0.086, brass);
    B(a - 0.079, -0.399, t - 0.194, a + 0.077, 0.068, t - 0.066, oak);
  }
  B(l - 0.061, -0.331, z - 0.031, r + 0.071, 0.217, z + 0.027, stone);
  B(l - 0.044, -0.296, z + 0.021, r + 0.039, 0.188, z + 0.054, brass);
  for (const a of [l + 0.056, r - 0.147]) B(a, 0.022, z + 0.047, a + 0.084, 0.131, t - 0.402, oak);
  B(r - 0.279, -0.064, z + 0.744, r - 0.103, 0.132, z + 1.319, brass);
  B(r - 0.254, -0.073, z + 0.811, r - 0.127, 0.079, z + 1.213, bronze);
  pull(r - 0.193, -0.122, z + 0.853);
  rod(v(r - 0.193, -0.077, z + 1.255), v(r - 0.193, -0.129, z + 1.255), 0.03, iron, 8);
  B(x - 0.174, 0.073, z + 0.634, x + 0.1, 0.157, z + 0.731, brass);
  panel(x - 0.141, x + 0.071, 0.071, z + 0.652, z + 0.678, iron);
  B(l - 0.056, -0.354, t - 0.118, r + 0.056, 0.261, t + 0.136, oak);
  B(l + 0.164, 0.042, z + 0.139, r - 0.166, 0.18, z + 0.252, brass);
  B(x - 0.291, -1.478, z + 2.205, x + 0.291, -1.276, z + 2.488, oak);
  B(x - 0.252, -1.494, z + 2.226, x + 0.252, -1.464, z + 2.467, bronze);
  inscription('120', x - 0.202, -1.51, z + 2.266, 0.404, 0.158, cream);
  B(l - 0.088, -1.282, z + 2.237, r + 0.092, -1.131, z + 2.422, timber);
  B(l - 0.104, -1.314, z + 2.336, r + 0.112, -1.149, z + 2.394, oak);
  B(l - 0.02, -1.274, z + 2.242, r + 0.02, -1.115, z + 2.287, brass);
  B(l - 0.128, -1.416, z + 2.403, r + 0.125, 0.086, z + 2.518, lead);
  B(l - 0.131, -1.443, z + 2.486, r + 0.123, -1.36, z + 2.579, band);
  for (let j = 0; j < 8; j++) {
    const u = l - 0.05 + (j * (w + 0.013)) / 7;
    B(u, -1.322, z + 2.23, u + 0.078, -1.284, z + 2.324, oak);
  }
  B(x - 0.142, -0.773, z + 2.317, x + 0.142, -0.501, z + 2.469, lamp);
}
export function bayGarden120() {
  // Offsetting along the wider north light leaves both the bay return
  // and the shared fence line with 124 clear.
  B(112.509, 1310.742, 0.157, 113.829, 1312.061, 0.284, band);
  B(112.542, 1310.791, 0.277, 113.781, 1312.02, 0.306, stone);
  border([112.738, 1311.354], [113.643, 1311.388], species.Hydrangea, 0.528, 0.754, 0.966, 0.304);
}
export function joinedDoors(x, w, z, h, no) {
  const l = x - w * 0.5,
    r = x + w * 0.5,
    t = z + h;
  if (no === '193') {
    // Wider glazed leaf with one narrow side light on the projecting
    // bay side. A separate roof post carries the shared header.
    recess(l, r, z, t, 0.215, moss);
    inset(x - 0.128, w * 0.5 - 0.128, 0.144, z, z + 0.771, moss, oak);
    B(r - 0.293, 0.051, z, r - 0.207, 0.262, t - 0.032, moss);
    for (const b of [z + 0.353, z + 0.966, t - 0.902, t - 0.443])
      B(r - 0.224, 0.119, b, r, 0.226, b + 0.043, brass);
    B(l, 0.056, t - 0.439, r, 0.216, t - 0.344, moss);
    B(l, 0.078, z + 0.699, r - 0.216, 0.209, z + 0.803, moss);
    muntins(l, r - 0.249, 0.129, z + 0.765, t - 0.413, 3, brass);
    B(l, 0.123, t - 0.729, r - 0.253, 0.211, t - 0.678, moss);
    pull(r - 0.441, 0.051, z + 0.862);
    number(no, x - 0.082, 0.008, t - 0.303);
  } else {
    pairDoors(x, w, z, h, 0.463, oak, timber);
    for (const u of [l - 0.107, r + 0.107]) quoin(u - 0.098, u + 0.098, 0, z, t, sill, 7, 0.171);
    B(l - 0.235, -0.223, t - 0.018, r + 0.235, 0.019, t + 0.083, band);
    B(l - 0.271, -0.292, t + 0.054, r + 0.272, 0.041, t + 0.135, sill);
    number(no, x, -0.239, t - 0.292);
  }
}
export function centrePost(x, d, z, t) {
  B(x - 0.103, -d - 0.017, 0.141, x + 0.103, 0.035, z, stone);
  B(x - 0.124, -d - 0.049, z - 0.092, x + 0.124, 0.093, z + 0.019, sill);
  B(x - 0.081, -d + 0.013, z, x + 0.081, -d + 0.154, t - 0.093, cream);
  for (const b of [z, z + 0.573, t - 0.413, t - 0.28])
    B(x - 0.114, -d - 0.035, b, x + 0.114, -d + 0.19, b + 0.119, sill);
  for (const s of [-1, 1]) {
    rod(v(x, -d + 0.056, t - 0.764), v(x + s * 0.568, -d + 0.056, t - 0.16), 0.059, oak, 4);
    B(x + s * 1.214 - 0.124, -d * 0.68, t - 0.263, x + s * 1.214 + 0.124, -d * 0.473, t - 0.141, lamp);
  }
  B(x - 2.334, -d - 0.146, t - 0.228, x + 2.334, -d - 0.092, t - 0.122, timber);
}
function eyebrow(x, r, t, depth, m) {
  const peak = v(x, -depth, t + 0.462);
  const edge = v(x, 0.044, t + 0.462);
  for (const s of [-1, 1]) {
    const a = v(x + r * s, -depth, t + 0.047),
      b = v(x + r * s, 0.055, t + 0.047);
    tri(a, peak, v(x, -depth, t + 0.047), m);
    quad(a, b, edge, peak, shingles);
    rod(peak, a, 0.063, m, 4);
  }
  for (const h of [0.106, 0.169, 0.232])
    B(x - 0.145, -depth - 0.041, t + h, x + 0.145, -depth + 0.018, t + h + 0.035, oak);
  B(x - r, -depth - 0.041, t - 0.089, x + r, 0.052, t + 0.062, m);
}
// Facet 8 at 160 sits ~half a metre behind its bay. At the opposite
// return 162 faces the north path beside a narrower bay. Keep the original
// stair and brick massing of the two halves.
function endDoors(i, x, r, z, t, no) {
  const l = x - r,
    b = x + r;
  if (i === 8) {
    pairDoors(x, 2 * r, z, t - z, 0.514, timber, oak);
    eyebrow(x, r + 0.206, t + 0.107, 0.928, oak);
    for (const a of [l - 0.057, b + 0.057]) {
      rod(v(a, -0.096, t - 0.548), v(a, -0.78, t + 0.054), 0.056, timber, 4);
      B(a - 0.063, -0.872, t - 0.036, a + 0.063, 0.082, t + 0.041, timber);
    }
    number(no, x, -0.128, t - 0.268);
  } else {
    recess(l, b, z, t, 0.157, iron);
    inset(x + 0.097, r - 0.097, 0.051, z, z + 0.868, iron, moss);
    B(l + 0.162, 0.062, z, l + 0.248, 0.189, t - 0.039, iron);
    B(l, 0.029, t - 0.388, b, 0.147, t - 0.319, iron);
    B(l + 0.205, 0.021, z + 0.818, b, 0.168, z + 0.892, iron);
    for (const h of [z + 0.314, z + 0.826, z + 1.384, t - 0.371])
      panel(l, l + 0.183, 0.031, h, h + 0.036, cream);
    B(l + 0.218, 0.052, t - 0.916, b, 0.166, t - 0.863, iron);
    pull(l + 0.39, 0.039, z + 0.921);
    number(no, x, 0.014, t - 0.294);
    B(l - 0.156, -0.542, t + 0.109, b + 0.153, 0.04, t + 0.213, iron);
    B(l - 0.183, -0.581, t + 0.207, b + 0.177, 0.034, t + 0.282, lead);
    for (const a of [l - 0.107, b + 0.107]) {
      rod(v(a, -0.484, t + 0.258), v(a, 0.039, t + 0.51), 0.019, lead, 5);
      B(a - 0.093, -0.192, z, a + 0.093, 0.025, z + 0.425, stone);
      B(a - 0.126, -0.231, z + 0.408, a + 0.126, 0.017, z + 0.527, sill);
    }
  }
}
function offsetDoors(i, x, r, z, t, no) {
  const l = x - r,
    b = x + r;
  if (i === 18) {
    // 172 has a stair and reveals inside the set-back. A timber arch
    // frames the rectangular door without cutting through the floor above.
    recess(l, b, z, t, 0.369, timber);
    inset(x, r, 0.293, z, z + 1.052, timber, oak);
    const spring = t - 0.616;
    B(l, 0.21, z + 1.006, b, 0.407, z + 1.089, oak);
    B(l, 0.19, spring - 0.007, b, 0.438, spring + 0.061, timber);
    hood(
      x,
      0.147,
      spring,
      r - 0.063,
      0.407,
      [
        [0, 0],
        [0.042, 0.06, oak],
        [0.099, 0.08, timber],
        [0.134, 0.024, oak],
      ],
      14,
    );
    for (let j = 1; j < 6; j++) {
      const a = (Math.PI * j) / 6;
      rod(v(x, 0.171, spring), v(x + 0.48 * Math.cos(a), 0.171, spring + 0.379 * Math.sin(a)), 0.015, oak, 4);
    }
    pull(b - 0.184, 0.139, z + 0.849);
    number(no, x, -0.162, t + 0.088);
    B(l - 0.126, -0.399, t + 0.316, b + 0.126, 0.033, t + 0.446, lead);
    for (const q of [l - 0.081, b + 0.081]) {
      B(q - 0.073, -0.27, z, q + 0.073, 0.072, t + 0.317, timber);
      rod(v(q, -0.206, t - 0.318), v(q, -0.794, t + 0.256), 0.044, oak, 4);
      B(q - 0.053, -0.826, t + 0.205, q + 0.053, 0.016, t + 0.328, oak);
    }
    B(l - 0.14, -0.904, t + 0.259, b + 0.14, -0.209, t + 0.418, lead);
  } else {
    // At 174 only 0.96 m separates brick and walk. Deepen the room, not
    // the stoop, and turn the lintel back into a rusticated stone portal.
    pairDoors(x, 2 * r, z, t - z, 0.528, moss, oak);
    for (const a of [l - 0.186, b + 0.186]) {
      quoin(a - 0.142, a + 0.142, 0.015, z, t + 0.094, stone, 8, 0.261);
      B(a - 0.183, -0.298, z - 0.108, a + 0.183, 0.029, z + 0.238, band);
      B(a - 0.189, -0.296, t - 0.115, a + 0.189, 0.084, t + 0.076, sill);
    }
    B(l - 0.389, -0.277, t + 0.193, b + 0.389, 0.083, t + 0.419, sill);
    B(l - 0.439, -0.383, t + 0.408, b + 0.439, 0.132, t + 0.498, stone);
    number(no, x, -0.296, t + 0.193);
    for (const h of [z + 0.965, t - 0.772]) panel(l, b, 0.403, h, h + 0.039, brass);
  }
}
function northPair(i, x, r, z, t, no, deep) {
  const l = x - r,
    b = x + r;
  if (i === 11) {
    // Main door of 223, on the recessed north part of the parcel.
    pairDoors(x, r * 2, z, t - z, 0.414, timber, cream);
    number('223', x, -0.138, t - 0.331);
    B(l - 0.206, -0.247, t + 0.121, b + 0.206, 0.032, t + 0.317, timber);
    for (const u of [l - 0.132, b + 0.132]) {
      B(u - 0.107, -0.189, z, u + 0.107, 0.073, t + 0.179, timber);
      for (const a of [z + 0.276, t - 0.183]) B(u - 0.141, -0.218, a, u + 0.141, 0.084, a + 0.104, cream);
    }
  } else if (deep) {
    // Address 221 is at y=1525.00 on the south projection.
    recess(l, b, z, t, 0.257, moss);
    inset(x, r, 0.141, z, z + 0.898, moss, iron);
    B(l, 0.052, z + 0.843, b, 0.221, z + 0.939, moss);
    B(l, 0.069, t - 0.423, b, 0.247, t - 0.32, moss);
    for (const u of [l + 0.221, b - 0.221]) B(u - 0.039, 0.061, z, u + 0.039, 0.241, t, moss);
    for (const u of [l, b - 0.201])
      for (let j = 0; j < 5; j++)
        panel(u, u + 0.191, 0.048, z + 0.248 + j * 0.354, z + 0.296 + j * 0.354, brass);
    number(no, x, 0.048, t - 0.306);
    pull(b - 0.391, 0.006, z + 0.856);
  } else {
    // Secondary leaf, no extra civic number.
    recess(l, b, z, t, 0.433, oak);
    inset(x, r, 0.366, z, z + 1.486, timber, oak);
    muntins(l, b, 0.327, z + 1.463, t - 0.048, 4, oak);
    B(l, 0.199, z + 1.412, b, 0.472, z + 1.557, timber);
    B(l, 0.241, t - 0.444, b, 0.433, t - 0.381, oak);
    pull(l + 0.182, 0.206, z + 0.914, iron);
    B(l - 0.156, -0.189, z, b + 0.158, 0.081, z + 0.083, band);
  }
}
export function dupontRecess({ id, i }, x, r, z, t, no, deep) {
  if (id === 359820) endDoors(i, x, r, z, t, no);
  else if (id === 357644) offsetDoors(i, x, r, z, t, no);
  else if (id === 357109) northPair(i, x, r, z, t, no, deep);
  else return false;
  return true;
}
// The two ground floor windows remain the widths and heights of the survey
// apertures. Furnish behind the glass, with the blind recessed and a framed
// flower box carried on brackets under the southern opening.
export function returnedSill(id, i, x, r, z, t) {
  if (id === 359820 && i === 10) {
    B(x - r - 0.076, -0.384, z - 0.313, x + r + 0.076, -0.214, z - 0.138, oak);
    for (let n = 0; n < 9; n++)
      panel(x - r + 0.046 + n * 0.224, x - r + 0.225 + n * 0.224, -0.393, z - 0.294, z - 0.151, timber);
    for (const a of [x - r + 0.251, x + r - 0.251])
      rod(v(a, -0.114, z - 0.546), v(a, -0.351, z - 0.303), 0.047, lead, 4);
    for (const q of [x - r - 0.079, x + r + 0.079])
      B(q - 0.097, -0.216, z - 0.063, q + 0.097, 0.048, t + 0.113, timber);
  }
  if (id === 359820 && i === 14) {
    for (let j = 0; j < 6; j++)
      panel(x - r + 0.058, x + r - 0.051, 0.024, t - 0.069 - j * 0.095, t - 0.022 - j * 0.095, cream);
    for (const a of [x - r - 0.039, x + r + 0.039]) B(a - 0.039, -0.104, z, a + 0.039, 0.044, t, iron);
  }
  if (id === 357644 && i === 0) {
    for (const a of [x - r - 0.136, x + r + 0.136])
      quoin(a - 0.119, a + 0.119, 0, z - 0.367, t + 0.121, stone, 6, 0.224);
    B(x - r - 0.294, -0.294, z - 0.319, x + r + 0.294, 0.029, z - 0.201, sill);
    B(x - r - 0.322, -0.323, t + 0.203, x + r + 0.322, 0.1, t + 0.341, band);
    B(x - r - 0.391, -0.371, t + 0.331, x + r + 0.391, 0.111, t + 0.43, stone);
    for (const u of [x - r + 0.126, x + r - 0.126]) B(u - 0.042, -0.097, z, u + 0.042, 0.086, t, oak);
  }
}

// One operating leaf and an offset fixed side light at the tight returns.
export function westLeaf(x, r, z, t, no, y, m, side) {
  const l = x - r,
    u = x + r;
  recess(l, u, z, t, y, m);
  const split = side > 0 ? l + side : u + side,
    mid = x + side * 0.5;
  B(split - 0.036, y - 0.121, z, split + 0.036, y + 0.029, t, m);
  B(l, y - 0.171, t - 0.427, u, y + 0.033, t - 0.329, m);
  inset(mid, r - Math.abs(side) * 0.5, y - 0.104, z, z + 1.078, m, oak);
  for (const h of [z + 0.416, z + 1.024, t - 0.824]) {
    const a = side > 0 ? l : split,
      b = side > 0 ? split : u;
    B(a, y - 0.056, h, b, y + 0.067, h + 0.046, brass);
  }
  pull(split + Math.sign(side) * 0.123, y - 0.134, z + 0.841);
  number(no, mid, y - 0.117, t - 0.282);
}
