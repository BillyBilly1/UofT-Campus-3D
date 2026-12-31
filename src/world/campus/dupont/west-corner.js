// West of the Kendal dog-leg. Six street numbers, in the three mapped
// pairs, opposite the long north elevation of 539 Brunswick. The footprint
// returns and roof orientation follow 2025 massing and the City orthophoto.
// Trim and visible interiors are interpretations; see dupont12/revision13.
import {
  B,
  v,
  panel,
  plate,
  perimeter,
  rod,
  quad,
  hip,
  tri,
  label,
  oriel,
  group,
  chalk,
  cream,
  iron,
  lead,
  oak,
  stone,
  brass,
  bronze,
  zinc,
  claret,
  ink,
  lamp,
  fern,
} from '../buildings/axis-north/fabric.js';
import {
  Z,
  band,
  sill,
  timber,
  moss,
  redbrick,
  russet,
  buff,
  copper,
  gravel,
  shingles,
  soil,
  concrete,
  sash,
  entrance,
  stoop,
  archCourse,
  gable,
  chimney,
} from '../spadina-north/parts.js';
import { block } from '../../../engine/geometry/context.js';
import { pairedMansard, mansard, rakeEnd, capPair, porch, west370, backyards } from './duplex-roofs.js';
import { edgeLots } from './edge-lots.js';
import { connection } from '../spadina-north/walks.js';
import { shrub, species } from '../spadina-north/gardens-detail.js';
import { rear, lightwell, tar, roof, stucco } from './details.js';
import { brunswickCorner } from './brunswick-corner.js';
import { framedLight, bayInterior } from './north-infill.js';

// Each porch has its own measured return depth to the Dupont sidewalk.
// The westernmost stair has only 1.3 m before the sidewalk starts.
function entry(id, face, l, r, x, m, floor, no, trim, d, n, z) {
  const p = edgeLots[id][1];
  const origin = v(...p[face]),
    u = v(...p[face + 1])
      .sub(origin)
      .unit(),
    k = Z.cross(u);
  const width = no === 362 ? 1.185 : no === 364 ? 1.014 : no === 368 ? 1.112 : 0.973;
  const a = x - width / 2,
    b = x + width / 2,
    top = z + (no === 362 ? 2.436 : 2.233);
  panel(l, a, 0, 0.076, floor, m);
  panel(b, r, 0, 0.076, floor, m);
  panel(a, b, 0, top, floor, m);
  panel(a, b, 0, 0.087, z, band);
  entrance(x, 0, z, width, top - z, trim, String(no));
  // Keep the old timber panels on 366. At the adjacent office addresses
  // mount metal guarding and pulls outside the glazed leaves.
  if (no === 362) {
    for (const u of [a + 0.136, b - 0.133]) {
      B(u - 0.018, -0.089, z + 0.584, u + 0.018, -0.038, z + 1.655, iron);
      for (const dz of [0.623, 1.616]) B(u - 0.019, -0.052, z + dz, u + 0.019, 0.138, z + dz + 0.04, zinc);
    }
    B(a + 0.024, 0.031, z + 0.047, b - 0.024, 0.087, z + 0.671, lead);
    B(a + 0.094, 0.009, z + 0.101, b - 0.083, 0.033, z + 0.183, zinc);
    panel(a + 0.041, b - 0.041, 0.013, z + 0.838, z + 0.906, ink);
  } else if (no === 360) {
    panel(a + 0.073, b - 0.073, 0.059, z + 0.09, z + 0.732, moss);
    for (const q of [0.19, 0.486]) B(a + 0.128, 0.019, z + q, b - 0.128, 0.064, z + q + 0.194, cream);
    for (const q of [1.202, 1.536]) B(a + 0.079, 0.08, z + q, b - 0.079, 0.127, z + q + 0.027, timber);
    B(a + 0.147, -0.087, z + 0.801, a + 0.185, 0.028, z + 1.149, bronze);
  } else if (no === 364) {
    panel(a + 0.081, b - 0.081, 0.075, z + 0.148, z + 0.747, copper);
    for (const u of [a + 0.187, x, b - 0.187])
      B(u - 0.042, 0.052, z + 0.192, u + 0.042, 0.081, z + 0.699, cream);
    const t = z + 1.384;
    quad(
      v(x - 0.216, 0.027, t),
      v(x, 0.027, t - 0.283),
      v(x + 0.216, 0.027, t),
      v(x, 0.027, t + 0.282),
      brass,
    );
    quad(
      v(x - 0.177, 0.018, t),
      v(x, 0.018, t - 0.223),
      v(x + 0.177, 0.018, t),
      v(x, 0.018, t + 0.222),
      moss,
    );
  } else if (no === 370) {
    for (let j = 0; j < 5; j++) {
      const u = a + 0.08 + j * 0.168;
      B(u, 0.049, z + 0.041, u + 0.158, 0.119, z + 0.709, moss);
    }
    for (const u of [a + 0.211, b - 0.211]) B(u - 0.014, 0.061, z + 1.036, u + 0.014, 0.104, z + 1.804, moss);
  } else if (no === 368) {
    B(a + 0.026, 0.057, z + 0.044, b - 0.024, 0.131, z + 0.733, zinc);
    B(a + 0.082, 0.026, z + 0.096, b - 0.082, 0.067, z + 0.689, iron);
    B(a + 0.152, 0.007, z + 0.19, b - 0.149, 0.036, z + 0.605, lead);
    B(a + 0.146, -0.099, z + 0.831, a + 0.196, -0.04, z + 1.548, zinc);
    for (const h of [0.862, 1.477]) B(a + 0.147, -0.044, z + h, a + 0.195, 0.112, z + h + 0.04, iron);
  }
  const side = no === 362 || no === 366 || no === 370 ? 1 : -1;
  const q = x + side * (width / 2 + 0.184);
  for (const j of [a, b]) {
    B(j - 0.073, -0.092, z - 0.049, j + 0.071, 0.161, top + 0.105, trim);
    B(j - 0.104, -0.164, z - 0.034, j + 0.118, 0.134, z + 0.198, stone);
  }
  B(a - 0.153, -0.157, top, b + 0.153, 0.149, top + 0.129, trim);
  B(a - 0.064, -0.124, z - 0.037, b + 0.055, 0.137, z + 0.029, sill);
  const step = no === 360 || no === 362 ? 1.678 : width + 0.451;
  stoop(x, -d, step, d, n, z);
  const run = d + n * 0.288;
  block(...box(origin, u, k, x, step * 0.472, run));
  connection(id, origin, k, x, step - 0.062, run - 0.039, 0.183);
  B(q - 0.062, -0.157, z + 1.093, q + 0.064, -0.046, z + 1.319, brass);
  for (const f of [1.153, 1.242]) panel(q - 0.027, q + 0.028, -0.162, z + f, z + f + 0.028, ink);
  B(q - 0.071, -0.152, z + 1.646, q + 0.059, 0.047, z + 2.031, trim);
  B(q - 0.082, -0.268, z + 1.663, q + 0.076, -0.157, z + 1.961, lamp);
  B(q - 0.117, -0.309, z + 1.954, q + 0.108, -0.093, z + 2.026, trim);
  // Narrow foyer, with a stair rising behind the transom.
  for (let j = 0; j < 4; j++)
    B(a + 0.082, 0.753 + j * 0.269, z, b - 0.068, 1.022 + j * 0.269, z + 0.176 * (j + 1), oak);
  B(a + 0.12, 1.764, z + 0.691, b - 0.156, 1.942, z + 0.816, stone);
  panel(a + 0.072, b - 0.081, 1.961, z + 0.84, z + 1.743, no === 370 ? timber : no === 366 ? band : cream);
  if (no === 366) {
    B(l + 0.077, -0.168, z + 0.824, l + 0.393, 0.034, z + 1.157, iron);
    B(l + 0.038, -0.202, z + 1.135, l + 0.412, 0.038, z + 1.198, zinc);
  } else if (no === 360) {
    B(r - 0.416, -0.199, z + 0.671, r - 0.075, -0.061, z + 1.137, moss);
    B(r - 0.451, -0.244, z + 1.122, r - 0.048, 0.015, z + 1.178, brass);
  }
}
function box(o, u, k, x, r, d) {
  const a = o.add(u.scale(x - r)).sub(k.scale(d)),
    b = o.add(u.scale(x + r));
  return [a.x, a.y, b.x, b.y];
}
// No. 366 has a documented main-floor brick fireplace and an upstairs bay.
// No. 362 was marketed as mixed-use. The furnishing visible through each of
// the other four is a legible residential interpretation of the plan.
function room(no, a, b, top, m, trim) {
  const x = (a + b) / 2,
    s = no === 362 ? 0.532 : no === 368 ? 0.607 : 0.819;
  const l = a + 0.239,
    r = b - 0.226,
    h = top - (no === 366 ? 0.548 : 0.423);
  panel(a, l, 0, 0.081, top, m);
  panel(r, b, 0, 0.081, top, m);
  panel(l, r, 0, 0.081, s, m);
  panel(l, r, 0, h, top, m);
  framedLight(
    l,
    r,
    s,
    h,
    no === 370 ? 1 : no === 360 || no === 362 ? 3 : 2,
    no === 362 ? 0 : no === 364 ? 0.595 : 0.761,
    2.914,
    trim,
    no === 370 ? buff : cream,
  );
  B(l - 0.157, -0.257, s - 0.13, r + 0.137, 0.012, s - 0.053, sill);
  if (no === 366 || no === 370) archCourse(x, -0.041, h + 0.072, (r - l) / 2 + 0.037, 0.129, 0.118, band, 9);
  else B(l - 0.121, -0.144, h + 0.094, r + 0.135, 0.052, h + 0.224, no === 368 ? iron : stone);
  if (no === 362) {
    B(l + 0.22, 0.863, 0.211, r - 0.144, 1.539, 0.971, oak);
    B(l + 0.166, 0.819, 0.967, r - 0.11, 1.584, 1.049, sill);
    B(x - 0.094, 1.286, 1.04, x + 0.086, 1.401, 1.332, lead);
    B(x - 0.428, 1.236, 1.204, x + 0.408, 1.341, 1.679, ink);
    for (const j of [l + 0.219, r - 0.227]) B(j - 0.069, 2.135, 0.217, j + 0.061, 2.417, h - 0.187, oak);
    for (const y of [1.178, 1.739, 2.267]) B(l + 0.153, 2.015, y, r - 0.166, 2.397, y + 0.041, oak);
    B(l + 0.211, 0.711, h - 0.169, r - 0.17, 0.878, h - 0.114, lamp);
  } else if (no === 366) {
    B(l + 0.238, 2.217, 0.201, r - 0.125, 2.865, 1.528, russet);
    B(l + 0.163, 2.129, 1.492, r - 0.047, 2.871, 1.573, oak);
    panel(l + 0.472, r - 0.38, 2.211, 0.431, 1.232, ink);
    for (const q of [l + 0.362, r - 0.266]) B(q - 0.092, 2.134, 0.226, q + 0.107, 2.311, 1.51, claret);
    B(l + 0.121, 0.692, 0.254, l + 0.749, 1.455, 0.824, timber);
    B(l + 0.098, 0.627, 0.811, l + 0.788, 1.468, 0.92, band);
    B(l + 0.101, 1.226, 0.854, l + 0.753, 1.474, 1.346, fern);
    for (const q of [l + 0.217, x, r - 0.242])
      B(q - 0.061, 0.329, h - 0.147, q + 0.061, 2.817, h - 0.021, timber);
  } else if (no === 364) {
    B(l + 0.117, 1.171, 0.232, r - 0.141, 1.845, 0.966, buff);
    B(l + 0.051, 1.124, 0.948, r - 0.092, 1.927, 1.052, cream);
    for (const u of [l + 0.226, r - 0.704]) {
      B(u, 2.192, 1.651, u + 0.487, 2.826, h - 0.062, timber);
      panel(u + 0.037, u + 0.449, 2.186, 1.707, h - 0.124, oak);
    }
    rod(v(x, 1.767, 1.926), v(x, 1.767, h), 0.017, iron, 4);
    rod(v(x, 1.767, 1.747), v(x, 1.767, 1.932), 0.184, lamp, 7);
  } else if (no === 368) {
    for (const q of [l + 0.223, r - 0.196]) {
      B(q - 0.158, 0.804, 0.204, q + 0.144, 1.427, 0.539, oak);
      B(q - 0.159, 1.353, 0.496, q + 0.148, 1.493, 1.141, fern);
    }
    B(x - 0.282, 1.192, 0.266, x + 0.263, 1.648, 0.781, stone);
    B(x - 0.682, 2.677, 1.187, x + 0.662, 2.891, 2.159, timber);
    panel(x - 0.604, x + 0.594, 2.666, 1.263, 2.101, buff);
    panel(x - 0.211, x + 0.281, 2.659, 1.489, 2.014, copper);
    panel(l + 0.065, r - 0.051, 0.33, h - 0.306, h - 0.056, cream);
  } else {
    B(l + 0.11, 1.138, 0.233, r - 0.174, 1.749, 0.756, oak);
    B(l + 0.103, 1.11, 0.743, r - 0.168, 1.822, 0.867, no === 360 ? moss : buff);
    B(l + 0.14, 1.725, 0.852, r - 0.156, 1.899, 1.376, no === 360 ? moss : buff);
    const u = no === 370 ? l + 0.241 : r - 0.273;
    rod(v(u, 0.831, 0.207), v(u, 0.831, 1.824), 0.026, brass, 5);
    rod(v(u, 0.831, 1.613), v(u, 0.831, 1.911), 0.173, lamp, 8);
    if (no === 370)
      for (let k = 0; k < 7; k++)
        panel(l + 0.067, r - 0.072, 0.29, h - 0.135 - 0.099 * k, h - 0.077 - 0.099 * k, cream);
    else B(l + 0.044, 0.429, s + 0.018, l + 0.451, 0.524, h - 0.063, sill);
  }
}
function upper(l, r, z, t, wall, trim, cols, projecting = false) {
  const x = (l + r) / 2,
    d = (r - l) * 0.349;
  panel(l, x - d, 0, z, t, wall);
  panel(x + d, r, 0, z, t, wall);
  panel(x - d, x + d, 0, z, z + 0.541, wall);
  panel(x - d, x + d, 0, t - 0.412, t, wall);
  if (projecting) {
    bayInterior(x, d, z + 0.541, t - 0.412);
    oriel(x, 0, z + 0.541, t - 0.412, d, 0.546, trim);
    B(x - d * 0.731, -0.632, t - 0.507, x + d * 0.731, 0.063, t - 0.375, lead);
    for (const u of [x - d * 0.511, x + d * 0.511])
      rod(v(u, -0.546, z + 0.525), v(u, 0.021, z + 0.144), 0.039, timber, 4);
  } else sash(x - d, x + d, 0, z + 0.541, t - 0.412, cols, trim, true);
  B(x - d - 0.098, -0.147, t - 0.404, x + d + 0.089, 0.051, t - 0.302, trim === iron ? zinc : sill);
}
function twins(id, name, face, m, side) {
  const [h, r] = edgeLots[id];
  group('杜邦街西端 · ' + name + ' Dupont');
  const eave = id === 357856 ? 5.583 : id === 357814 ? 6.212 : 6.295;
  perimeter(r, (w, i) => {
    panel(0, w, -0.013, -0.016, 0.167, band);
    if (i === face - 1 || i === face + 1) {
      rakeEnd(w, eave, h, i === face - 1, m);
      return;
    }
    if (i !== face) {
      if (id === 357834 && i === 2) {
        west370(w, h);
        return;
      }
      if (w < 2.47 || (w > 8 && side !== i)) panel(0, w, 0, 0.071, h, m);
      else rear(w, h, m, w > 6 ? 3 : 2);
      B(-0.022, -0.096, h - 0.127, w + 0.027, 0.121, h + 0.011, stone);
      return;
    }
    if (id === 357856) {
      // Green projecting windows, broad shared flight. The doorway pair
      // lies between the windows in the 284 overhead, not at the ends.
      const f = 3.142;
      room(362, 0, 3.03, f, redbrick, moss);
      entry(id, i, 3.03, 4.868, 3.927, redbrick, f, 362, ink, 1.027, 4, 0.724);
      entry(id, i, 4.868, 6.621, 5.657, redbrick, f, 360, moss, 1.027, 4, 0.724);
      room(360, 6.621, w, f, redbrick, moss);
      upper(0.0, 3.423, f, eave, redbrick, moss, 2, true);
      panel(3.423, 6.103, 0, f, eave, redbrick);
      upper(6.103, w, f, eave, redbrick, moss, 2, true);
      B(2.706, -1.372, f + 0.013, 6.803, 0.058, f + 0.143, moss);
      for (const q of [2.836, 6.636]) {
        B(q - 0.063, -1.226, 0.139, q + 0.066, -1.109, f + 0.055, moss);
        B(q - 0.134, -1.281, 0.121, q + 0.137, -1.061, 0.566, stone);
      }
      B(2.967, -1.437, f - 0.141, 6.638, -1.173, f + 0.036, cream);
      for (const x of [3.076, 6.494]) rod(v(x, -1.354, f + 0.138), v(x, 0.055, f + 0.563), 0.032, lead, 5);
    } else if (id === 357814) {
      const f = 3.239;
      room(366, 0, 2.229, f, claret, cream);
      entry(id, i, 2.229, 3.917, 3.088, claret, f, 366, timber, 0.547, 3, 0.592);
      entry(id, i, 3.917, 5.527, 4.709, redbrick, f, 364, copper, 0.547, 3, 0.592);
      room(364, 5.527, w, f, redbrick, timber);
      upper(0, 3.07, f, eave, claret, cream, 2, true);
      panel(3.07, 3.919, 0, f, eave, claret);
      panel(3.919, w - 3.135, 0, f, eave, redbrick);
      upper(w - 3.135, w, f, eave, redbrick, timber, 2, true);
      porch(w, 0.853, 0.592, 3.127, 3.498, cream, shingles);
    } else {
      const f = 3.266;
      room(370, 0, 1.973, f, redbrick, cream);
      entry(id, i, 1.973, 3.569, 2.765, redbrick, f, 370, cream, 0.422, 2, 0.463);
      entry(id, i, 3.569, 5.227, 4.373, redbrick, f, 368, cream, 0.422, 2, 0.463);
      room(368, 5.227, w, f, redbrick, cream);
      upper(0, 3.131, f, eave, redbrick, cream, 2, true);
      panel(3.131, w - 3.089, 0, f, eave, redbrick);
      upper(w - 3.089, w, f, eave, redbrick, cream, 2, true);
      porch(w, 0.953, 0.463, 3.124, 3.705, cream, timber);
    }
    pairedMansard(id, w, eave, h);
    const o = v(...r[i]),
      u = v(...r[i + 1])
        .sub(o)
        .unit(),
      k = Z.cross(u);
    if (id !== 357856) {
      for (const x of [w * 0.25 - 0.786, w * 0.75 + 0.786])
        block(...box(o, u, k, x, w * 0.25 - 0.785, id === 357814 ? 0.853 : 0.953));
    } else {
      for (const x of [2.836, 6.636]) block(...box(o, u, k, x, 0.13, 1.247));
    }
  });
  capPair(id, face, r, h);
}
// The west-facing porch is on Brunswick Avenue outside the walk boundary.
// The north side, rather than an invented second front, is seen from Dupont.
function brunswick() {
  const [h, r] = edgeLots[359994];
  group('布伦瑞克街转角 · 539 Brunswick');
  perimeter(r, (w, i) => {
    panel(0, w, -0.013, -0.016, 0.166, band);
    if (i === 3) {
      // The 2025 north wall is exposed red brick with an irregular set
      // of small openings, a full-height downpipe and a truncated gable.
      const body = 3.374;
      const runs = [0, 2.348, 4.722, 6.866, 9.486, 11.004, 14.792, w];
      for (let j = 0; j < runs.length - 1; j++) {
        const l = runs[j],
          b = runs[j + 1],
          x = (l + b) / 2;
        if (j === 4 || j === 5) {
          const a = x - (j === 4 ? 0.507 : 0.629),
            u = x + (j === 4 ? 0.507 : 0.629);
          const z = j === 4 ? 0.813 : 1.097,
            t = j === 4 ? 2.849 : 2.664;
          panel(l, a, 0, 0.081, body, redbrick);
          panel(u, b, 0, 0.081, body, redbrick);
          panel(a, u, 0, 0.081, z, redbrick);
          panel(a, u, 0, t, body, redbrick);
          framedLight(a, u, z, t, j === 4 ? 2 : 1, 0.564, 2.813, cream, stucco);
          if (j === 4) {
            B(a + 0.053, 1.152, 0.204, u - 0.084, 1.996, 0.862, oak);
            B(a + 0.029, 1.13, 0.828, u - 0.041, 2.047, 0.939, cream);
            panel(a + 0.078, u - 0.088, 2.758, 1.326, 2.141, oak);
            B(a + 0.126, 2.636, 1.413, u - 0.137, 2.788, 2.069, copper);
          } else {
            B(a + 0.083, 0.818, 0.204, u - 0.165, 1.564, 0.692, timber);
            B(a + 0.067, 0.782, 0.661, u - 0.146, 1.607, 0.772, cream);
            B(a + 0.106, 1.498, 0.742, u - 0.209, 1.729, 1.258, fern);
            for (const d of [a + 0.173, u - 0.208])
              B(d - 0.112, 0.394, z, d + 0.108, 0.545, t - 0.018, stone);
          }
        } else if (j === 1 || j === 2)
          lightwell(l, b, 0.079, body, redbrick, 0.665, 1.381, 2.783, cream, 1, 2);
        else panel(l, b, 0, 0.081, body, redbrick);
        if ([1, 2, 4].includes(j))
          lightwell(l, b, body, h, redbrick, j === 4 ? 0.993 : 0.658, 4.242, 5.921, cream, 1, 2);
        else panel(l, b, 0, body, h, redbrick);
      }
      B(0, -0.118, 0.074, w, 0.016, 0.271, band);
      for (const q of [0.134, 8.951, 14.616, 18.83]) {
        rod(v(q, -0.126, 0.312), v(q, -0.126, h - 0.181), 0.041, lead, 5);
        rod(v(q, -0.126, 0.332), v(q, -0.468, 0.219), 0.042, lead, 5);
      }
      // Two surface-mounted service lines, basement grilles and brick
      // quoin. Keep the reach clear beside the Brunswick crossing.
      B(0, -0.099, 3.299, 12.937, 0.021, 3.377, lead);
      for (const x of [7.634, 9.827, 13.927]) {
        B(x - 0.321, -0.143, 0.239, x + 0.29, 0.025, 0.681, iron);
        for (let j = 0; j < 6; j++)
          panel(x - 0.296, x + 0.266, -0.148, 0.271 + 0.062 * j, 0.29 + 0.062 * j, zinc);
      }
      B(w - 0.919, -0.097, 0.149, w, 0.066, h, cream);
      const e = 1.668,
        u = w - 2.21,
        top = 9.735;
      tri(v(0, 0, h), v(e, 0, h), v(e, 0, top), redbrick);
      tri(v(u, 0, h), v(w, 0, h), v(u, 0, top), redbrick);
      lightwell(e, u, h, top, redbrick, 0.849, 7.518, 8.937, cream, 1, 2);
      for (const [a, z, b, t] of [
        [0, h, e, top],
        [e, top, u, top],
        [u, top, w, h],
      ])
        rod(v(a, -0.089, z), v(b, -0.089, t), 0.066, stone, 5);
    } else if (i === 0) {
      const x = 1.834;
      panel(0, x - 0.608, 0, 0.081, 3.326, russet);
      panel(x + 0.608, 2.831, 0, 0.081, 3.326, russet);
      panel(x - 0.608, x + 0.608, 0, 2.927, 3.326, russet);
      entrance(x, 0, 0.579, 1.221, 2.348, moss, '539');
      stoop(x, -0.992, 1.766, 0.992, 3, 0.579);
      const o = v(...r[i]),
        u = v(...r[i + 1])
          .sub(o)
          .unit(),
        k = Z.cross(u);
      const run = 0.992 + 3 * 0.288;
      block(...box(o, u, k, x, 0.823, run));
      connection(359994, o, k, x, 1.73, run - 0.039, 0.177);
      panel(x - 0.608, x + 0.608, 0, 0.085, 0.579, band);
      B(x - 0.659, -0.139, 0.558, x + 0.659, 0.221, 0.605, sill);
      B(0.743, -0.148, 1.417, 1.056, 0.044, 1.784, moss);
      B(0.716, -0.207, 1.742, 1.079, -0.038, 1.806, brass);
      B(2.566, -0.081, 1.697, 2.659, 0.029, 1.861, brass);
      panel(2.59, 2.635, -0.086, 1.764, 1.797, ink);
      B(0.722, -0.268, 2.297, 0.915, 0.037, 2.586, lamp);
      for (const z of [2.267, 2.579]) B(0.686, -0.305, z, 0.961, 0.013, z + 0.058, lead);
      B(1.277, 1.185, 0.579, 2.281, 1.593, 1.477, timber);
      B(1.244, 1.133, 1.466, 2.314, 1.631, 1.548, oak);
      panel(1.478, 2.186, 1.974, 1.694, 2.417, cream);
      panel(1.521, 2.137, 1.968, 1.743, 2.374, copper);
      lightwell(2.831, w, 0.11, 3.326, russet, 2.074, 0.811, 2.738, cream, 3, 2);
      upper(0, 2.592, 3.326, h, russet, moss, 2);
      upper(2.592, w, 3.326, h, russet, moss, 2, true);
      B(0.127, -1.348, 3.061, w, 0.064, 3.268, cream);
      for (const q of [0.104, 2.92, w - 0.093]) {
        B(q - 0.072, -1.272, 0.121, q + 0.074, -1.094, 6.596, cream);
        B(q - 0.124, -1.319, 0.104, q + 0.126, -1.056, 0.721, stone);
        B(q - 0.118, -1.339, 2.931, q + 0.119, -1.062, 3.158, cream);
      }
      B(0, -1.392, 3.29, w, 0.02, 3.414, oak);
      for (let x = 0.153; x < w - 0.094; x += 0.143)
        B(x - 0.017, -1.321, 3.399, x + 0.019, -1.267, 4.309, lead);
      for (const z of [3.428, 4.291]) B(0.054, -1.356, z, w - 0.017, -1.259, z + 0.073, cream);
      for (const x of [0.051, w - 0.065]) {
        B(x - 0.03, -1.353, 4.283, x + 0.029, 0.021, 4.361, cream);
        for (let y = -1.221; y < 0; y += 0.137)
          B(x - 0.017, y - 0.019, 3.372, x + 0.016, y + 0.021, 4.317, lead);
      }
      B(-0.14, -1.558, 6.459, w + 0.108, 0.117, 6.593, cream);
      quad(
        v(-0.14, -1.558, 6.591),
        v(w + 0.113, -1.558, 6.591),
        v(w + 0.113, 0.027, 7.157),
        v(-0.14, 0.027, 7.157),
        shingles,
      );
      for (const x of [0, w]) {
        const u = v(x, -1.553, 6.588),
          p = v(x, 0.027, 7.157),
          q = v(x, 0.027, 6.588);
        if (x === 0) tri(u, p, q, cream);
        else tri(u, q, p, cream);
      }
      mansard(0, w, h, 9.735, w * 0.49, 2.264, shingles, cream, lead, cream, 2, 2.21);
      for (const u of [0.091, 2.92, w - 0.101])
        block(
          ...box(
            o,
            v(...r[1])
              .sub(o)
              .unit(),
            k,
            u,
            0.099,
            1.312,
          ),
        );
    } else if (i === 2) {
      rear(w, h, redbrick, 2);
      quad(v(0, 0, h), v(w, 0, h), v(w, 1.668, 9.735), v(0, 1.668, 9.735), shingles);
    } else {
      rear(w, h, russet, 2);
      tri(v(0, 0, h), v(2.21, 0, h), v(2.21, 0, 9.735), redbrick);
      panel(2.21, w - 1.668, 0, h, 9.735, redbrick);
      tri(v(w - 1.668, 0, h), v(w, 0, h), v(w - 1.668, 0, 9.735), redbrick);
    }
    B(-0.032, -0.157, h - 0.113, w + 0.017, 0.073, h + 0.058, lead);
  });
  plate(
    [
      [-150.982, 1545.72],
      [-151.027, 1539.901],
      [-135.904, 1539.807],
      [-135.844, 1545.585],
    ],
    9.735,
    roof,
  );
  chimney(-149.135, 1541.93, 9.71, 10.377, 0.627, russet);
  B(-153.467, 1545.767, 0.069, -134.215, 1546.812, 0.161, concrete);
  B(-134.181, 1539.774, 0.081, -126.119, 1545.572, 0.16, tar);
  B(-134.162, 1545.554, 0.119, -126.115, 1546.691, 0.176, gravel);
}
export function westCorner() {
  twins(357856, '360–362', 1, redbrick, 2);
  chimney(-116.628, 1572.274, 7.483, 8.517, 0.31, cream);
  chimney(-120.417, 1578.45, 7.49, 8.697, 0.468, redbrick);
  B(-124.227, 1578.867, 7.55, -123.401, 1579.784, 7.856, iron);
  B(-124.293, 1578.795, 7.852, -123.326, 1579.854, 7.966, stone);
  B(-125.132, 1566.411, 0.079, -115.694, 1569.827, 0.164, gravel);
  B(-124.994, 1567.127, 0.153, -123.871, 1569.454, 0.408, band);
  B(-124.923, 1567.185, 0.391, -123.945, 1569.388, 0.439, soil);
  shrub(-124.479, 1568.648, species.Box, 1.108, 0.787, 0.425);
  shrub(-124.453, 1567.654, species.Hosta, 0.979, 0.613, 0.436);
  twins(357814, '364–366', 4, claret, 8);
  chimney(-133.771, 1570.826, 8.604, 9.607, 0.594, redbrick);
  chimney(-130.319, 1577.266, 8.612, 10.153, 0.62, claret);
  B(-134.541, 1566.437, 0.092, -126.114, 1568.392, 0.158, band);
  B(-134.148, 1566.832, 0.153, -133.124, 1568.118, 0.521, stone);
  B(-134.071, 1566.901, 0.46, -133.193, 1568.043, 0.539, soil);
  shrub(-133.614, 1567.496, species.Spirea, 1.342, 0.854, 0.515);
  twins(357834, '368–370', 5, russet, 2);
  chimney(-136.573, 1570.028, 9.113, 10.065, 0.595, redbrick);
  chimney(-142.64, 1570.24, 9.092, 10.146, 0.449, cream);
  B(-143.174, 1574.872, 9.103, -142.155, 1577.201, 9.614, claret);
  B(-143.216, 1574.829, 9.586, -142.129, 1577.246, 9.719, stone);
  B(-144.636, 1566.462, 0.072, -135.413, 1567.941, 0.153, concrete);
  shrub(-137.116, 1567.207, species.Hosta, 1.046, 0.69, 0.161);
  shrub(-142.343, 1567.19, species.Yew, 0.828, 1.187, 0.155);
  brunswick();
  group('杜邦街西端 · Brunswick to Kendal lanes');
  B(-115.731, 1566.362, 0.094, -109.873, 1595.624, 0.162, tar);
  B(-115.731, 1566.51, 0.159, -115.514, 1589.782, 0.299, stone);
  B(-110.156, 1566.584, 0.159, -109.948, 1586.061, 0.241, concrete);
  B(-126.138, 1541.017, 0.073, -106.132, 1546.769, 0.166, tar);
  B(-114.36, 1524.91, 0.09, -110.294, 1546.696, 0.168, tar);
  for (const x of [-126.019, -123.634, -121.232, -118.901, -116.479])
    B(x, 1541.083, 0.164, x + 0.079, 1545.531, 0.173, chalk);
  for (const x of [-124.748, -122.483, -120.068, -117.726])
    B(x - 0.641, 1541.739, 0.158, x + 0.648, 1541.929, 0.302, concrete);
  backyards();
  brunswickCorner();
}
