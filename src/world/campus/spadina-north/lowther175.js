// 175 Lowther on the east side of Dalton. City Massing 357880 and
// One Address, 2025 aerial. The adjoining 171–175 planning application
// concerns a future replacement. Keep the brick house and southern wing
// visible in the aerial. Sashes and the porch detailing are conjectural.
import { block } from '../../../engine/geometry/context.js';
import {
  B,
  v,
  Z,
  perimeter,
  panel,
  stoop,
  gable,oriel,
  chimney,
  rod,
  inscription,
  timber,
  concrete,
  band,
  stone,
  sill,
  russet,
  cream,
  plum,
  iron,
  oak,
  lead,
  shingles,
  white,
} from './parts.js';
import { lowther175Ring } from './plan.js';
import { connection } from './walks.js';
import { wall } from './survey-houses.js';
import { westLeaf } from './paired-vestibules.js';
import { border, species } from './gardens-detail.js';
import { apron,quoin } from './joinery.js';

function front(w) {
  const base = 0.986;
  wall(w, 0.115, base, stone, [
    [3.892, 4.854, 0.338, 0.777, 1, timber],
    [6.024, 7.32, 0.338, 0.777, 2, timber],
  ]);
  wall(w, base, 3.819, russet, [
    [1.281, 2.582, base, 3.456, 0],
    [3.743, 5.02, 1.494, 3.267, 1, cream],
    [5.799, 7.796, 1.494, 3.267, 2, cream, -0.188],
  ]);
  wall(w, 3.819, 6.623, russet, [
    [0.927, 2.682, 4.431, 6.152, 2, cream],
    [3.352, 5.35, 4.431, 6.152, 0],
    [5.977, 7.435, 4.431, 6.152, 2, cream],
  ]);
  // Returning second storey above the centre sash and a small pointed
  // rain hood. Keep the measured footprint and upper western window.
  oriel(4.351,0,4.431,6.152,.999,.637,cream,1.947,true);
  apron(4.351,.999,.637,3.851,4.431,cream,sill);
  apron(4.351,.999,.637,6.152,6.544,cream,sill);
  B(3.618,-.673,3.827,5.091,.023,3.878,cream);
  B(3.609,-.659,6.537,5.11,.021,6.609,lead);
  gable(1.9315,-1.296,3.658,2.206,.637,1.339,cream,shingles,timber,false);
  westLeaf(1.9315, 0.6505, base, 3.456, '', 0.427, plum, 0.294);
  for (const u of [1.127, 2.737]) {
    quoin(u - 0.143, u + 0.143, 0.047, base, 3.477, band, 7, 0.254);
    B(u - 0.133, -1.126, base - 0.133, u + 0.136, -0.865, base + 0.541, russet);
    B(u - 0.173, -1.167, base + 0.467, u + 0.187, -0.826, base + 0.607, sill);
    rod(v(u, -0.994, base + 0.592), v(u, -0.994, 3.474), 0.081, oak, 8, 0.063);
    B(u - 0.124, -1.114, 3.317, u + 0.125, -0.876, 3.545, oak);
    rod(v(u, -0.993, 2.881), v((u + 1.9315) * 0.5, -0.993, 3.423), 0.041, oak, 4);
  }
  B(0.851, -1.271, 3.384, 3.01, 0.071, 3.568, oak);
  B(0.769, -1.337, 3.551, 3.101, 0.083, 3.658, lead);
  B(1.664, -1.389, 3.307, 2.206, -1.246, 3.592, timber);
  inscription('175', 1.731, -1.399, 3.376, 0.402, 0.147, white);
  for (const [l, r, h] of [
    [3.623, 5.139, 1.494],
    [0.835, 2.767, 4.431],
    [5.868, 7.574, 4.431],
  ]) {
    B(l, -0.215, h - 0.131, r, 0.069, h, sill);
    B(l, -0.133, h + 1.727, r, 0.045, h + 1.863, band);
  }
  for (const u of [3.159, 5.429, 7.959]) {
    B(u - 0.121, -0.12, base, u + 0.126, 0.082, 3.872, russet);
    B(u - 0.166, -0.171, 3.564, u + 0.166, 0.061, 3.797, stone);
  }
  B(-0.024, -0.165, 3.779, w + 0.024, 0.071, 3.866, band);
  gable(4.157, -0.01, 6.623, 8.36, 2.076, 13.586, russet, shingles, cream);
  const a = v(...lowther175Ring[0]),
    dir = v(...lowther175Ring[1])
      .sub(a)
      .unit(),
    k = Z.cross(dir);
  stoop(1.9315, -1.132, 1.952, 1.132, 5, base, stone);
  for(const side of [-1,1]){
    const q=a.add(dir.scale(1.9315+side*.896)),f=q.sub(k.scale(2.623));
    block(Math.min(f.x,q.x)-.033,Math.min(f.y,q.y)-.033,Math.max(f.x,q.x)+.033,Math.max(f.y,q.y)+.033);
    const u=a.add(dir.scale(1.9315+side*.805)).sub(k.scale(.997));
    block(u.x-.181,u.y-.172,u.x+.181,u.y+.172);
  }
  connection(357880, a, k, 1.9315, 1.612, 2.54, 0.181);
}
function west(w, i) {
  const openings =
    i === 2
      ? [
          [1.003, 2.115],
          [3.416, 4.522],
          [5.336, 6.455],
        ]
      : [[0.928, 2.278]];
  for (const [lo, hi] of [
    [0.884, 3.819],
    [3.819, 6.623],
  ]) {
    wall(
      w,
      lo,
      hi,
      russet,
      openings.map(([a, b]) => [a, b, lo + 0.757, hi - 0.571, 1, cream]),
    );
    for (const [l, r] of openings) {
      B(l - 0.11, -0.209, lo + 0.601, r + 0.111, 0.066, lo + 0.757, sill);
      B(l - 0.141, -0.142, hi - 0.568, r + 0.139, 0.047, hi - 0.381, stone);
      for (const u of [l + 0.073, r - 0.073])
        B(u - 0.036, -0.072, lo + 0.764, u + 0.036, 0.078, hi - 0.574, oak);
    }
  }
}
export function lowther175() {
  perimeter(lowther175Ring, (w, i) => {
    if (!i) return front(w);
    const back = i >= 5 && i <= 7,
      top = back ? 5.953 : 6.623;
    panel(0, w, 0, 0.117, 0.884, band);
    if (i < 4) west(w, i);
    else if (i === 6) {
      wall(w, 0.884, 3.391, russet, [
        [0.461, 1.601, 1.516, 3.004, 1, timber],
        [2.233, 3.967, 1.516, 3.004, 2, timber],
      ]);
      wall(w, 3.391, top, russet, [[1.251, 3.169, 3.918, 5.59, 2, timber]]);
    } else if (i === 9) {
      wall(w, 0.884, 3.819, russet, [
        [1.458, 2.534, 1.826, 3.071, 1, cream],
        [8.981, 9.933, 1.816, 2.912, 1, cream],
      ]);
      wall(w, 3.819, top, russet, [
        [3.286, 4.492, 4.578, 6.017, 1, cream],
        [10.711, 11.728, 4.61, 6.03, 1, cream],
      ]);
    } else panel(0, w, 0, 0.884, top, russet);
    B(-0.04, -0.164, top - 0.152, w + 0.033, 0.173, top + 0.024, timber);
  });
  B(-104.379, 850, 6.537, -96.064, 863.642, 6.622, timber);
  B(-103.05, 846.502, 5.923, -98.423, 850.137, 6.024, lead);
  panel(-103.01, -98.485, 850.006, 5.991, 6.626, russet);
  chimney(-103.165, 856.437, 6.711, 8.169, 0.664, russet);
  // The Dalton sidewalk now reaches Lowther. Terminate the doorway apron
  // at its east face rather than running a second slab down the lane.
  B(-108.22, 846.428, 0.104, -104.245, 847.643, 0.159, band);
  B(-104.262, 846.401, 0.097, -103.249, 850.127, 0.173, band);
  B(-104.487, 829.78, 0.127, -95.363, 834.172, 0.171, concrete);
  B(-108.906, 829.734, 0.121, -104.346, 832.493, 0.163, band);
  border([-105.864, 848.213], [-105.864, 857.284], species.Yew, 1.128, 1.356, 1.215);
  border([-105.93, 859.218], [-105.93, 863.916], species.Spirea, 1.039, 1.161, 0.938);
  border([-95.947, 835.515], [-95.947, 844.956], species.Hydrangea, 1.213, 1.291, 1.224);
  border([-104.308, 864.783], [-99.569, 864.783], species.Box, 0.872, 1.139, 0.848);
  border([-106.368, 835.949], [-106.368, 843.391], species.Yew, 1.542, 1.428, 1.667);
}
