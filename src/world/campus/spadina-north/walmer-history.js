import { furnish } from './room-fittings.js';
// Individual features of the Walmer east row. Page numbers refer to the
// 2022 West Annex report. Revised handedness at 169 and 177 is shared with
// the porch outline and the stair centres in dupont/plan.js.
import {
  B,
  v,
  span,
  rod,
  quad,
  tri,
  face,
  panel,
  lights,
  X,
  Y,
  Z,
  place,
  archCourse,
  stone,
  sill,
  timber,
  oak,
  cream,
  white,
  redbrick,
  plum,
  iron,
  lead,
  brass,
  bronze,
  shingles,
  roofBrown,
  M,
  lamp,
  glazing,
} from './parts.js';
import { fanlight, hood, coursedPlinth, apron } from './joinery.js';
import { railing } from './verandah.js';
export const blueBrick = new M(0x434755, 0.0215);
const shingleTan = new M(0x8c6d55, 0.29);
function roman(x, y, z, r, rise, m) {
  archCourse(x, y, z, r, rise, 0.194, m, 19);
  hood(
    x,
    y,
    z,
    r + 0.197,
    rise + 0.196,
    [
      [0, 0.049],
      [0.037, 0.128, m],
      [0.082, 0.13, m],
      [0.133, 0.045, m],
    ],
    19,
  );
}
function wing(x, r, z, d, paint, y = 0.56) {
  const peak = v(x, y, z + d);
  const ring = (i) => v(x + r * Math.cos((i * Math.PI) / 4), y + r * 0.876 * Math.sin((i * Math.PI) / 4), z);
  for (let i = 0; i < 8; i++) {
    const a = ring(i),
      b = ring(i + 1);
    tri(a, b, peak, paint);
    tri(b, a, v(x, y, z), lead);
    rod(a, peak, 0.027, lead, 5);
    rod(a, b, 0.075, timber, 4);
  }
}
function portico(a, b, depth, h, material) {
  B(a, -depth, h - 0.195, b, 0.094, h, material);
  B(a - 0.066, -depth - 0.083, h - 0.038, b + 0.066, 0.083, h + 0.061, lead);
  const ridge = v((a + b) * 0.5, 0.018, h + 0.529);
  const p = v(a, -depth - 0.067, h + 0.061),
    q = v(b, -depth - 0.067, h + 0.061);
  tri(p, q, ridge, roofBrown);
  tri(p, ridge, v(a, 0.018, h + 0.061), roofBrown);
  tri(q, v(b, 0.018, h + 0.061), ridge, roofBrown);
  for (let x = a + 0.128; x < b - 0.079; x += 0.173)
    B(x - 0.022, -depth - 0.029, h - 0.16, x + 0.022, -depth + 0.041, h - 0.012, material);
}
export function walmerEast(id, r, z, step, h) {
  const { cells, w } = r,
    c = w / cells.length;
  if (id === 357518) {
    // Fig. 16, p. 70. Red arches over a rocky plinth, gabled northern
    // half; a distinct short octagonal stage below a steep roof on the south.
    const north = r.index === 0,
      x = north ? 1.5 * c : 0.5 * c;
    const spring = z + 2.107;
    for (const s of [-1, 1]) {
      const u = x + s * 0.933;
      B(u - 0.165, -0.277, 0.121, u + 0.165, 0.037, spring, redbrick);
      coursedPlinth(u - 0.159, u + 0.159, -0.282, 0.157, z + 1.193, stone, 5, 0.344);
      B(u - 0.193, -0.317, spring - 0.114, u + 0.193, 0.057, spring + 0.029, plum);
    }
    roman(x, -0.176, spring, 0.78, 0.867, redbrick);
    if (x > 0.881) B(0.011, -0.186, z + 1.043, x - 0.862, 0.028, z + 1.165, plum);
    if (!north&&w > x + 0.887) B(x + 0.862, -0.186, z + 1.043, w - 0.012, 0.028, z + 1.165, plum);
    B(0.031, -0.136, z + step - 0.131, w - 0.026, 0.056, z + step - 0.058, plum);
    if (!north) {
      const u = c * 1.5;
      B(u - 1.129, -0.71, h - 0.042, u + 1.129, 1.742, h + 0.804, redbrick);
      for (const v of [u - 0.728, u, u + 0.728]) {
        B(v - 0.312, -0.763, h + 0.094, v + 0.312, -0.687, h + 0.708, timber);
        panel(v - 0.256, v + 0.256, -0.771, h + 0.134, h + 0.659, glazing(-7));
      }
      wing(u, 1.889, h + 0.792, 2.937, shingles);
      rod(v(u, 0.56, h + 3.715), v(u, 0.56, h + 4.182), 0.049, bronze, 6);
    }
  }
  if (id === 359970) {
    // P.123. Pale alternating quoins, stacked broad sashes, round lamps.
    for (const u of [0.184, w - 0.184]) {
      for (let q = 0; q < 12; q++) {
        const t = z + 0.106 + (q * (h - z - 0.21)) / 12;
        B(u - 0.205, -0.143, t, u + 0.205, 0.02, t + 0.235, sill);
      }
    }
    const x = c * 1.5;
    B(x - 0.967, -0.198, z + step - 0.491, x + 0.967, 0.041, z + step + 0.207, sill);
    for (const u of [x - 0.867, x - 0.289, x + 0.289, x + 0.867]) {
      B(u - 0.038, -0.152, z + 0.479, u + 0.038, 0.067, h - 0.581, cream);
    }
    B(x - 0.974, -0.191, h - 0.664, x + 0.974, 0.054, h - 0.481, cream);
    const pole = c - 0.041;
    rod(v(pole,-1.275,.145),v(pole,-1.275,.313),.129,iron,8,.093);
    rod(v(pole,-1.275,.313),v(pole,-1.275,1.858),.048,iron,7);
    rod(v(pole,-1.275,1.497),v(pole,-1.275,1.594),.081,brass,7);
    rod(v(pole-.223,-1.275,1.646),v(pole+.223,-1.275,1.646),.029,iron,6);
    for (const s of [-1, 0, 1]) {
      const p = v(pole + s * 0.209, -1.275, 1.858 - Math.abs(s) * 0.189);
      rod(v(pole, -1.275, 1.524), p, 0.033, iron, 5);
      rod(p.sub(Z.scale(.038)),p.add(Z.scale(.021)),.063,brass,7);
      rod(p, p.add(Z.scale(0.094)), 0.044, lamp, 8, 0.121);
      rod(p.add(Z.scale(0.094)), p.add(Z.scale(0.15)), 0.121, lamp, 8);
      rod(p.add(Z.scale(0.15)), p.add(Z.scale(0.233)), 0.121, lamp, 8, 0.03);
    }
  }
  if (id === 359908 && r.index === 2) {
    // p. 227. A deep upper string course aligns with the round wing.
    for (const level of [z + step - 0.141, h - 0.275])
      B(-0.019, -0.249, level, w + 0.019, 0.081, level + 0.206, cream);
    B(0.105, -0.49, z + step + 0.138, w - 0.028, 0.01, z + step + 0.22, sill);
  }
  if (id === 357640 && cells === 'p') {
    portico(0.036, w - 0.037, 1.213, z + 2.82, timber);
    for (const u of [0.223, w - 0.223]) {
      B(u - 0.104, -1.106, z, u + 0.104, -0.944, z + 1.074, sill);
      rod(v(u, -1.035, z + 1.067), v(u, -1.035, z + 2.691), 0.084, cream, 10, 0.064);
    }
  }
}
export function northWalmer(id, i, w, z, h, m) {
  const t = z + (h - z) * 0.5;
  if (id === 357954) {
    // 169 Walmer, street elevation in the BHTours listing. Charcoal
    // brickwork, conical brown shingle roof, porch on square posts.
    if (i === 11) {
      portico(0.016, w - 0.031, 0.991, z + 2.595, blueBrick);
      B(0.063, -0.889, 0.12, w - 0.089, 0.063, z, stone);
      const x = w * 0.5;
      for (const u of [0.168, w - 0.216]) {
        B(u - 0.083, -0.891, z, u + 0.083, -0.721, z + 2.518, blueBrick);
        B(u - 0.119, -0.921, z + 2.19, u + 0.119, -0.711, z + 2.457, lead);
      }
      for (let j = 0; j < 4; j++)
        panel(x - 0.345 + j * 0.201, x - 0.318 + j * 0.201, 0.029, z + 1.159, z + 1.853, sill);
      railing(x + 1.044, w - 0.198, -0.879, z, iron);
    } else {
      // The northern cheek overlaps the measured 1.4 m step in the plan.
      // Follow five facets around the room instead of centring a stock
      // three-sided window on the narrow rear edge.
      const line = [
        [-1.39, -1.442],
        [-0.461, -1.897],
        [1.257, -1.897],
        [w, -1.178],
        [w, 0.008],
      ];
      for (let j = 0; j < 4; j++)
        span(line[j], line[j + 1], (d) => {
          if (j === 3) panel(0, d, 0, 0.098, h, blueBrick);
          else
            for (const [bottom, end] of [
              [0.109, t],
              [t, h],
            ]) {
              const lo = bottom === t ? t + 0.478 : z + 0.447,
                hi = end - 0.573,
                dx = j === 1 ? 0.117 : 0.158;
              panel(0, dx, 0, bottom, end, blueBrick);
              panel(d - dx, d, 0, bottom, end, blueBrick);
              panel(dx, d - dx, 0, bottom, lo, blueBrick);
              panel(dx, d - dx, 0, hi, end, blueBrick);
              lights(dx, d - dx, lo, hi, 1, iron, 0, 1.503);
              furnish((bottom===t?'SVL':'HTR')[j],dx,d-dx,0,lo,hi,1.503);
              B(dx - 0.079, -0.086, lo - 0.111, d - dx + 0.069, 0.065, lo, sill);
            }
          B(-0.033, -0.145, h - 0.161, d + 0.036, 0.094, h + 0.066, lead);
        });
      for (const z of [0.18, t, h]) B(-1.381, -1.442, z - 0.078, w, 0.076, z, blueBrick);
      wing(0.443, 2.153, h + 0.018, 2.381, shingleTan, -0.329);
      B(0.329, -1.974, h - 0.104, 1.216, 0.031, h - 0.005, lead);
    }
  }
  if (id === 357876 && i === 0) {
    // Centre house in the 171–175 historic group (p. 173).
    const x = w * 0.5;
    fanlight(x, w * 0.392, h + 0.057, 1.139, h + 1.281, redbrick, cream, 0.318, 3);
    roman(x, -0.047, h + 0.057, w * 0.391, 1.119, cream);
    B(0.09, -0.182, h - 0.091, w - 0.09, 0.051, h + 0.078, cream);
  }
  if (id === 357970) {
    const c = w / 3;
    portico(c + 0.013, w - 0.067, 1.293, z + 2.787, cream);
    B(c, -1.203, 0.141, w - 0.119, -0.027, z, stone);
    railing(c * 2 + 0.041, w - 0.202, -1.15, z, cream);
    for (const x of [c + 0.183, c * 2.056, w - 0.25]) {
      B(x - 0.095, -1.221, z, x + 0.095, -1.004, z + 2.617, cream);
      B(x - 0.148, -1.236, z + 2.462, x + 0.148, -0.946, z + 2.603, white);
    }
  }
  if (id === 359822) {
    // 177 Walmer, Figure 46. Broad porch and three-part dormer in a
    // white gable. The middle oriel belongs on the upper floor.
    const c = w / 3;
    B(0.063, -1.012, 0.118, w - 0.089, 0.043, z, redbrick);
    portico(0.008, w - 0.022, 1.217, t - 0.059, timber);
    railing(0.217, 2 * c + 0.017, -0.971, z, cream);
    for (const u of [0.199, 2 * c + 0.044, w - 0.227]) {
      B(u - 0.141, -1.109, z, u + 0.141, -0.805, z + 0.834, redbrick);
      B(u - 0.184, -1.152, z + 0.824, u + 0.184, -0.751, z + 0.939, sill);
      rod(v(u, -0.95, z + 0.939), v(u, -0.95, t - 0.331), 0.111, white, 10, 0.079);
      B(u - 0.151, -1.109, t - 0.392, u + 0.151, -0.79, t - 0.204, cream);
    }
    const x = w * 0.5;
    B(x - 1.691, 0.301, h - 0.041, x + 1.691, 1.693, h + 1.306, cream);
    for (let j = -1; j <= 1; j++) {
      const u = x + j * 0.779;
      panel(u - 0.343, u + 0.343, 0.278, h + 0.096, h + 1.193, glazing(-7));
      B(u - 0.023, 0.251, h + 0.106, u + 0.023, 0.313, h + 1.209, white);
    }
    const apex = v(x, 0.124, h + 2.669),
      back = Y.scale(2.026);
    const a = v(x - 1.981, 0.124, h + 1.28),
      b = v(x + 1.981, 0.124, h + 1.28);
    tri(a, b, apex, sill);
    for (const u of [a, b]) {
      quad(u, u.add(back), apex.add(back), apex, shingles);
      rod(u, apex, 0.077, white, 4);
    }
    for (let j = -2; j <= 2; j++) {
      const u = x + j * 0.456;
      B(u - 0.037, 0.021, h + 1.273, u + 0.037, 0.138, h + 2.567 - Math.abs(j) * 0.312, white);
    }
  }
}
