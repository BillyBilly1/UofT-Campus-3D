// Dupont Towns, 353–363. UrbanToronto #66, #75 and #80: the cross-street
// end has a stair from Brunswick. The leaf faces north inside its landing.
// See north10/refs16.json for the two elevations and the entrance close-ups.
import {
  B,
  M,
  v,
  X,
  Y,
  place,
  panel,
  pipe,
  rod,
  side,
  under,
  ellipse,
  quad,
  iron,
  lead,
  ink,
  cream,
  stone,
  lamp,
  zinc,
  oak,
} from '../spadina-link/detail.js';
import { concrete, timber, soil } from '../spadina-north/parts.js';
import { shrub, species } from '../spadina-north/gardens-detail.js';
import { edgeLots } from './edge-lots.js';

const rust = new M(0xad5940, 0.0215),
  cedar = new M(0xb57944, 0.0218),
  dark = new M(0x28282b, 0.413),
  folded = new M(0x434043, 0.413),
  matte = new M(0x202027, 0.227);
const quarterSawn = new M(0xa46536, 0.0218),
  openGrain = new M(0xc78a50, 0.0218);
const head = 9.227,
  ledge = 1.098,
  grade = 0.181,
  landing = 1.315;
function louvre(x, h) {
  B(x - 0.099, -0.037, h - 0.097, x + 0.099, 0.011, h + 0.098, dark);
  for (let i = 0; i < 4; i++)
    panel(x - 0.077, x + 0.077, -0.041, h - 0.078 + 0.042 * i, h - 0.066 + 0.042 * i, iron);
}
function conduit(x, y, top) {
  pipe(x, y, 0.831, top, 0.019, zinc, 6);
  for (const h of [1.152, 2.771, 4.551, 6.244])
    if (h < top) B(x - 0.032, y - 0.025, h, x + 0.032, 0.018, h + 0.034, iron);
  B(x - 0.156, y - 0.074, 1.143, x + 0.157, 0.018, 1.587, zinc);
  B(x - 0.144, y - 0.103, 1.159, x + 0.145, y - 0.061, 1.565, stone);
  ellipse(x, y - 0.107, 1.377, 0.188, 0.188, iron, 14);
  ellipse(x, y - 0.109, 1.377, 0.162, 0.162, cream, 14);
  panel(x - 0.047, x + 0.044, y - 0.113, 1.368, 1.392, lead);
}
function transom(l, b, z, t, ratio) {
  const h = t - (t - z) * 0.236;
  B(l + 0.053, 0.032, h - 0.028, b - 0.055, 0.151, h + 0.029, dark);
  if (!ratio) return;
  const u = l + ratio * (b - l);
  B(u - 0.031, 0.021, z + 0.045, u + 0.031, 0.156, t - 0.045, dark);
  const a = ratio < 0.5 ? l : u,
    e = ratio < 0.5 ? u : b;
  B(a + 0.033, 0.046, z + 0.062, e - 0.039, 0.152, z + 0.1, ink);
}
// A leaf, a narrow stop, and a vertical pull. The wood is horizontal
// below the recessed cedar soffit, with a small round light in its centre.
function solidDoor(x, y) {
  B(x - 0.513, y, landing, x + 0.513, y + 0.057, 3.539, timber);
  B(x - 0.459, y - 0.017, landing + 0.061, x + 0.455, y + 0.032, 3.494, cedar);
  for (let i = 1; i <= 5; i++)
    panel(x - 0.45, x + 0.438, y - 0.019, landing + 0.073 + 0.347 * i, landing + 0.081 + 0.347 * i, lead);
  B(x - 0.521, y - 0.044, landing, x + 0.521, y + 0.041, landing + 0.042, ink);
  pipe(x + 0.319, y - 0.086, 1.731, 3.053, 0.017, ink, 7);
  for (const z of [1.756, 3.029]) B(x + 0.306, y - 0.093, z, x + 0.332, y + 0.006, z + 0.036, iron);
  ellipse(x + 0.396, y - 0.021, 2.171, 0.033, 0.033, zinc, 8);
}
function stair(x, corner) {
  // The two upper risers sit inside the building line. Keep the four
  // projecting treads inside the same world-space collision as the walk.
  const l = x - 0.684,
    b = x + 0.684;
  const run = corner ? 0.143 : 0.261;
  for (let j = 0; j < 6; j++) {
    const y = -4 * run + j * 0.261,
      hi = grade + ((landing - grade) * (j + 1)) / 6;
    B(l, y, 0.121, b, y + 0.264, hi, concrete);
    B(l - 0.007, y - 0.011, hi - 0.043, b + 0.007, y + 0.247, hi + 0.002, stone);
  }
  if (corner) return;
  // Open balusters left, angled solid sheet right, both continue up
  // the stairs. The solid fin has two faces for views from either unit.
  const y = -4 * run;
  for (let j = 0; j < 6; j++) {
    const t = y + 0.049 + j * 0.197,
      z = grade + 0.189 * (Math.floor((t - y) / 0.261) + 1);
    B(l - 0.009, t, z - 0.036, l + 0.018, t + 0.026, 1.176 + (t - y) * 0.724, ink);
  }
  for (const p of [l, b]) {
    rod(v(p, y, 1.176), v(p, -0.022, 1.916), 0.025, ink, 5);
    rod(v(p, -0.022, 1.916), v(p, 0.482, 2.282), 0.019, ink, 5);
    B(p - 0.027, 0.462, 2.203, p + 0.027, 0.507, 2.282, ink);
  }
  const q = [v(b, y, 0.155), v(b, -0.008, 0.155), v(b, -0.008, 1.912), v(b, y, 1.176)];
  quad(...q, matte);
  quad(...q.reverse(), matte);
}
// The north-east bay is a shadowed recess over a continuous plinth.
// It has no stairs or second entrance. Keep the run of six cedar recesses.
function recess(x, corner, closed) {
  const l = x - 0.683,
    b = x + 0.683,
    z = closed ? ledge : landing,
    y = corner ? 1.716 : 1.114;
  side(l, 0, y, 0.122, 3.963, dark);
  side(b, 0, y, 0.122, 3.963, dark, true);
  under(l, b, 0, y, 3.963, cedar, true);
  under(l, b, closed ? 0 : corner ? 0.731 : 0.477, y, z, stone);
  panel(l, b, y, 0.131, 3.963, dark);
  for (let j = 1; j <= 7; j++) panel(l + 0.17 * j, l + 0.17 * j + 0.009, y - 0.004, z, 3.963, ink);
  if (!closed) {
    stair(x, corner);
    if (corner) {
      // X along the stairs, local -Y looks towards north in world space.
      place(v(l, 1.075, 0), Y, () => solidDoor(0, -0.071));
    } else solidDoor(x, y - 0.069);
    rod(v(x, 0.571, 3.96), v(x, 0.571, 3.933), 0.063, iron, 10);
    rod(v(x, 0.571, 3.932), v(x, 0.571, 3.93), 0.049, lamp, 10);
  }
  const d = 0.328;
  side(l, 0, d, 3.963, head, dark);
  side(b, 0, d, 3.963, head, dark, true);
  under(l, b, 0, d, head, ink, true);
  B(l, -0.022, head - 0.021, b, 0.114, head + 0.009, dark);
  // Horizontal cedar boards are visible across the whole storey and a half.
  // Sloped drip edge and darker bed behind the joints keep the shadow readable
  // even from the opposite side of Dupont Street. Signet, Oct 17 2025.
  panel(l, b, d, 3.963, head, timber);
  const pitch = (head - 3.963) / 33;
  for (let j = 0; j < 33; j++) {
    const z = 3.963 + j * pitch,
      h = z + pitch - 0.012;
    const face =
      j < 3 || j === 7 || j === 19 || j === 25
        ? quarterSawn
        : j === 8 || j === 12 || j === 20 || j === 22 || j === 30
          ? openGrain
          : cedar;
    quad(v(l, d - 0.048, z), v(b, d - 0.048, z), v(b, d - 0.024, h), v(l, d - 0.024, h), face);
    under(l, b, d - 0.048, d, z, timber, true);
  }
  for (const q of [l, b]) B(q - 0.014, d - 0.061, 3.963, q + 0.015, d + 0.008, head, dark);
  if (!closed) under(l, b, 0, y, 0.134, concrete);
  for (const u of [l, b]) B(u - 0.019, -0.013, ledge, u + 0.018, 0.041, head + 0.011, ink);
}
function parapet(w, h, top, wall) {
  B(0, 0, h, w, 0.208, top, wall);
  B(0, -0.03, top - 0.033, w, 0.235, top + 0.036, lead);
}
function hedge(r, a, b, nearDoor) {
  if (b - a < 0.39) return;
  B(a, -1.015, 0.122, b, -0.031, 0.189, soil);
  const q = v(...r.at(-1)),
    u = v(...r[0])
      .sub(q)
      .unit();
  function plant(x, y, k, w, h) {
    const p = q.add(u.scale(x)).add(v(u.y, -u.x).scale(y));
    shrub(p.x, p.y, k, w, h, 0.19);
  }
  if (nearDoor) plant(b - 0.288, 0.529, species.Yew, 0.687, 1.439);
  if (b - a > 1.563) plant(a + 0.284, 0.522, species.Yew, 0.651, 1.418);
  for (let t = a + 0.513; t < b - 0.32; t += 0.469) plant(t, 0.763, species.Box, 0.498, 0.431);
}
export function northPortal(id, i, no, x, w, a, approach) {
  const closed = no === 353,
    r = edgeLots[id][1];
  panel(0, x - 0.683, 0, ledge, head, rust);
  panel(x + 0.683, a, 0, ledge, head, rust);
  panel(0, a, 0, head, 9.62, rust);
  B(0, -0.01, head - 0.014, a, 0.024, head + 0.026, rust);
  if (closed) {
    B(0, 0, 0.073, w, 0.16, ledge, concrete);
    hedge(r, 0.03, w, true);
    // Dupont Street service riser and the short gas manifold wrapping
    // around to the eastern landing in the March 27 construction view.
    B(0.244, -0.219, 0.51, 0.568, -0.028, 0.763, zinc);
    ellipse(0.423, -0.223, 0.685, 0.127, 0.125, iron, 10);
    pipe(0.317, -0.083, 0.712, 0.979, 0.023, lead, 5);
    pipe(0.526, -0.154, 0.71, 0.917, 0.018, iron, 5);
    rod(v(0.524, -0.154, 0.917), v(0.822, -0.154, 0.917), 0.021, iron, 5);
    pipe(0.819, -0.154, 0.143, 0.925, 0.019, iron, 5);
    rod(v(0.313, -0.083, 0.973), v(1.284, -0.083, 0.973), 0.024, zinc, 6);
    B(1.254, -0.102, 0.939, 1.316, 0.013, 1.011, zinc);
  } else {
    B(0, 0, 0.073, x - 0.682, 0.16, ledge, concrete);
    B(x + 0.68, 0, 0.073, w, 0.16, ledge, concrete);
    approach(id, i, x, 1.469, 1.055);
    hedge(r, 0, x - 0.733, true);
    hedge(r, x + 0.738, w, true);
  }
  recess(x, false, closed);
  // One exposed service to each suite at the right edge of the glazing.
  const u = w - 0.231;
  conduit(u, -0.054, 6.383);
  rod(v(u, -0.059, 0.831), v(x + 0.879, -0.059, 0.831), 0.021, zinc, 6);
  rod(v(x + 0.879, -0.059, 0.831), v(x + 0.879, -0.059, ledge), 0.021, zinc, 6);
  ellipse(u - 0.433, -0.092, 0.918, 0.159, 0.159, cream, 12);
}
export function northTrim(w, l, b, h) {
  transom(l, b, 1.397, 3.868, 0.746);
  transom(l, b, 4.429, 6.643, 0.746);
  transom(l, b, 7.158, head, 0.746);
  B(l - 0.024, -0.027, head - 0.03, b + 0.028, 0.148, head + 0.037, dark);
  for (const u of [l - 0.104, b + 0.102]) louvre(u, 9.421);
  parapet(w, h, 10.336, rust);
}
function eastWindows(w, h, opening, metal) {
  const l = metal ? 0.642 : 0.497,
    b = metal ? w - 0.419 : 1.742;
  const floor = metal
    ? [
        [ledge, 4.196, 1.935, 3.846],
        [4.196, 6.958, 4.738, 6.492],
        [6.958, h, 7.37, 9.131],
      ]
    : [
        [ledge, 4.91, 2.637, 4.578],
        [4.91, 7.838, 5.867, 7.608],
        [7.838, h, 7.973, 9.498],
      ];
  const wall = metal ? folded : rust;
  for (const [z, t, s, top] of floor) {
    opening(0, w, z, t, l, b, s, top, wall, dark, 1, lead, 1.27, stone);
    transom(l, b, s, top, metal ? 0.255 : 0);
    B(l + 0.133, 0.512, s + 0.066, b - 0.112, 1.205, s + 0.45, oak);
    panel(l + 0.12, b - 0.12, 0.457, top - 0.239, top - 0.038, cream);
    if (metal)
      for (let u = 0.192; u < w - 0.064; u += 0.228) {
        if (u < l - 0.024 || u > b + 0.024) B(u, -0.033, z, u + 0.016, 0.009, t, dark);
        else {
          B(u, -0.033, z, u + 0.016, 0.009, s - 0.063, dark);
          B(u, -0.033, top, u + 0.016, 0.009, t, dark);
        }
      }
  }
}
export function eastTown(id, i, w, h, opening, approach) {
  if (i < 5 || i > 9) return false;
  if (i === 9) {
    const x = w - 1.116,
      u = 2.389;
    B(0, 0, 0.076, x - 0.683, 0.166, ledge, concrete);
    B(x + 0.683, 0, 0.076, w, 0.166, ledge, concrete);
    eastWindows(u, h, opening, false);
    B(0, -0.024, h + 0.921, u, 0.168, h + 1.012, lead);
    B(0, 0, h + 0.716, u, 1.414, h + 0.936, rust);
    panel(u, x - 0.683, 0, ledge, h, rust);
    panel(x + 0.683, w, 0, ledge, h, rust);
    panel(x - 0.683, x + 0.683, 0, head, h, rust);
    for (const z of [3.236, 6.427, 9.423]) louvre(3.233, z);
    recess(x, true, false);
    approach(id, i, x, 1.469, 0.584);
    B(x + 0.689, -0.623, 0.116, w + 0.618, 0.021, 1.055, dark);
    B(0.023, -0.08, 0.13, 0.102, 0.019, h + 0.91, dark);
    B(0.284, -0.962, 0.115, x - 0.744, -0.069, 0.197, soil);
    for (let y = 1539.68; y < 1543.091; y += 0.429) shrub(-179.658, y, species.Box, 0.401, 0.438, 0.201);
    parapet(w, h, 10.336, rust);
  } else {
    B(0, 0, 0.072, w, 0.157, ledge, concrete);
    if (i === 7) {
      eastWindows(w, h, opening, true);
      parapet(w, h, 9.97, folded);
    } else {
      panel(0, w, 0, ledge, h, i === 8 ? folded : rust);
      parapet(w, h, i === 8 ? 10.336 : 9.78, i === 8 ? folded : rust);
    }
    if (i === 5) {
      B(0.314, -0.117, 3.264, 0.603, 0.026, 3.489, stone);
      for (const x of [0.413, 0.542]) B(x - 0.037, -0.152, 3.289, x + 0.036, -0.099, 3.365, lamp);
      panel(0.121, w - 0.159, -0.008, 0.14, 1.048, dark);
    }
  }
  return true;
}
