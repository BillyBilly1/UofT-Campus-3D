// 4 Devonshire. The 2025 orthophoto shows the lower north-west light
// well, parapets, patches of white membrane and the two offset pipe runs.
// The single 9.51 m municipal outline also wraps the low projection.
// TRCA 2023 returns on the latter are at 4.6–5.4 m.
import { ShapeUtils, Vector2 } from 'three';
import { B, M, v, Z, quad, tri, rod, pole, segment, reveal, bronze } from '../park-east/common.js';
import { block } from '../../../../engine/geometry/context.js';
import { diameter, Elm, Norway, Sugar } from '../../landscape/tree-sites.js';
import { Tree } from '../../landscape/grove.js';
import { glazing, upperPane } from '../interiors.js';

const curb = new M(0x796958, 0.0216),
  liner = new M(0x514a42, 0.0214),
  stone = new M(0xc1b198, 0.0216),
  bronzeCap = new M(0x635439, 0.412),
  gravel = new M(0x948e81, 0.0213),
  brick = new M(0xa56845, 0.0215),
  flashing = new M(0x8c8b7d, 0.402),
  white = new M(0xccc8bb, 0.367),
  top = 4.776,
  x = 537.622,
  y = 330.374;
const at = (i, r, h) =>
  v(x + r * Math.cos(((i + 0.5) * Math.PI) / 4), y + r * Math.sin(((i + 0.5) * Math.PI) / 4), h);
const edge = [533.19, 327.324],
  corner = [541.79, 327.324];
const vector = ([a, b]) => new Vector2(a, b);
export function cutNorthWest(ring) {
  const result = ring.slice();
  // Keep the original numbering for the southern passage and clock.
  result.splice(51, 1, vector(edge), vector(corner));
  return result;
}
export function northWestWalls(f, build) {
  build(segment([f.o.x, f.o.y], edge), 50, false);
  const end = f.at(f.width, 0);
  for (const side of [segment(edge, [end.x, end.y]), segment([end.x, end.y], [541.79, 333.9])]) {
    const w = side.width;
    side.panel(0, w, -0.11, 0.362, 0, curb);
    side.panel(0, w, 0.361, 3.686, 0, brick);
    side.panel(0, w, 4.246, top, 0, brick);
    const pitch = w / 4;
    for (let i = 0; i < 4; i++) {
      const a = i * pitch,
        b = a + pitch;
      side.panel(a, a + 0.134, 3.686, 4.246, 0, brick);
      side.panel(b - 0.134, b, 3.686, 4.246, 0, brick);
      reveal(side, a + 0.134, b - 0.134, 3.686, 4.246, {
        frame: bronze,
        plane: -0.174,
        depth: 1.55,
        divisions: 2,
        blind: false,
      });
      side.ledge(a + 0.092, b - 0.092, 3.624, 3.688, -0.116, 0.103, stone);
      side.ledge(a + 0.041, a + 0.149, 0.346, 4.709, -0.055, 0.087, brick);
    }
    side.ledge(-0.009, w + 0.012, 4.651, top + 0.144, -0.21, 0.048, curb);
    side.ledge(-0.04, w + 0.04, top + 0.137, top + 0.194, -0.246, 0.081, bronzeCap);
  }
  for (const side of [segment(edge, corner), segment(corner, [541.79, 333.9])]) {
    side.panel(0, side.width, top - 0.089, 9.51, 0, brick);
    side.ledge(-0.017, side.width + 0.021, 9.429, 9.685, -0.146, 0.021, curb);
    side.ledge(-0.042, side.width + 0.04, 9.663, 9.741, -0.185, 0.074, bronzeCap);
    side.ledge(0, side.width, top - 0.02, top + 0.173, -0.03, 0.111, flashing);
  }
}
function lightWell() {
  const outer = [edge, [533.21, 333.92], [541.79, 333.9], corner].map(vector);
  const rim = Array.from({ length: 8 }, (_, i) => at(i, 2.235, top));
  const hole = rim.map((p) => new Vector2(p.x, p.y));
  const pts = [...outer, ...hole].map((p) => v(p.x, p.y, top));
  for (const [a, b, c] of ShapeUtils.triangulateShape(outer, [hole])) tri(pts[a], pts[b], pts[c], gravel);
  const glass = glazing(upperPane);
  // Eight facets taper to the central ventilator. A separate inner drum
  // forms the recess below the glass. No roof plate through the lantern.
  const crown = (i) => at(i, 0.497, 5.802);
  const heel = (i) => at(i, 2.325, 5.021);
  for (let i = 0; i < 8; i++) {
    const j = i + 1;
    const a = at(i, 2.233, 3.112),
      b = at(j, 2.233, 3.112);
    quad(a, heel(i), heel(j), b, liner);
    tri(v(x, y, 3.113), a, b, curb);
    quad(at(i, 2.346, top - 0.083), at(j, 2.346, top - 0.083), heel(j), heel(i), flashing);
    quad(heel(i), heel(j), crown(j), crown(i), glass);
    rod(heel(i), heel(j), 0.086, white, 6);
    rod(heel(i), crown(i), 0.048, white, 6);
    rod(heel(i).add(heel(j)).scale(0.5), crown(i).add(crown(j)).scale(0.5), 0.027, bronzeCap, 5);
    for (const r of [1.145, 1.816]) {
      const h = 5.802 - ((r - 0.497) * 0.781) / 1.828;
      rod(at(i, r, h), at(j, r, h), 0.027, white, 5);
    }
    rod(crown(i), crown(j), 0.074, stone, 6);
  }
  pole(x, y, 5.676, 5.91, 0.501, bronzeCap, 8);
  pole(x, y, 5.9, 5.974, 0.571, white, 8);
}
export function masseyDeck() {
  lightWell();
  // Raised perimeter on Ondaatje Hall. Only the inset deck is pale.
  B(545.944, 255.002, 14.44, 565.86, 263.837, 14.477, white);
  for (const a of [545.88, 565.87]) B(a - 0.061, 254.94, 14.391, a + 0.09, 263.919, 14.679, bronzeCap);
  for (const a of [254.984, 263.856]) B(545.867, a - 0.068, 14.391, 565.903, a + 0.069, 14.672, bronzeCap);
  for (let i = 0; i < 11; i++)
    B(546.896 + i * 1.727, 255.055, 14.476, 546.922 + i * 1.727, 263.762, 14.489, flashing);
  B(548.966, 259.534, 14.475, 550.1, 260.771, 14.674, bronzeCap);
  B(548.869, 259.451, 14.642, 550.166, 260.797, 14.735, stone);
  pole(549.56, 260.134, 14.729, 15.319, 0.335, flashing, 8);
  pole(549.56, 260.134, 15.28, 15.565, 0.442, bronzeCap, 8, 0.177);
  for (const [a, b, u, t] of [
    [539.94, 277.77, 540.36, 294.316],
    [538.224, 277.77, 540.167, 278.107],
    [537.335, 312.587, 537.758, 318.452],
    [537.624, 314.761, 539.232, 315.123],
    [574.897, 277.235, 575.313, 287.588],
    [574.921, 287.151, 576.221, 287.643],
    [569.198, 314.053, 573.275, 314.463],
    [573.159, 312.844, 573.534, 317.021],
    [548.718, 252.443, 563.575, 252.879],
    [548.712, 252.464, 549.181, 254.939],
    [571.251, 258.236, 576.375, 258.616],
    [571.296, 258.442, 571.735, 265.192],
  ]) {
    B(a, b, 9.573, u, t, 9.844, white);
    const horiz = u - a > t - b;
    const n = Math.max(1, Math.round(Math.max(u - a, t - b) / 1.49));
    for (let j = 0; j < n; j++) {
      const x1 = horiz ? a + ((u - a) * (j + 0.5)) / n : a,
        y1 = horiz ? b : b + ((t - b) * (j + 0.5)) / n;
      B(
        x1 - 0.022,
        y1 - 0.021,
        9.469,
        horiz ? x1 + 0.039 : u + 0.021,
        horiz ? t + 0.023 : y1 + 0.038,
        9.872,
        flashing,
      );
    }
  }
  for (const [u, t, w, d] of [
    [538.406, 284.21, 1.171, 2.252],
    [538.355, 316.423, 1.438, 1.169],
    [555.411, 333.184, 1.127, 1.72],
    [569.862, 328.91, 2.195, 1.673],
    [573.947, 315.672, 1.421, 1.964],
    [574.523, 294.881, 1.693, 1.364],
    [574.542, 285.578, 1.507, 1.143],
    [574.27, 262.395, 1.719, 1.563],
    [540.233, 262.09, 1.329, 2.29],
  ]) {
    B(u - w / 2, t - d / 2, 9.46, u + w / 2, t + d / 2, 9.952, liner);
    B(u - w / 2 - 0.026, t - d / 2 - 0.021, 9.921, u + w / 2 + 0.023, t + d / 2 + 0.026, 10.007, flashing);
    pole(u, t, 10.001, 10.112, 0.359, bronzeCap, 10);
    for (let k = -3; k <= 3; k++) {
      const a = Math.sqrt(0.32 ** 2 - (k * 0.086) ** 2);
      B(u - a, t + k * 0.086 - 0.013, 10.094, u + a, t + k * 0.086 + 0.017, 10.123, stone);
    }
  }
}
export function masseyTrees(grove) {
  // The west-side gate-to-pool line and the central garden walk stay clear.
  // Species and exact trunk positions are inferred from the crown centres.
  for (const [type, x, y, a, r, h] of [
    [Norway, 552.08, 289.141, 1.626, 0.878, 0.951],
    [Elm, 566.427, 291.852, 2.833, 0.841, 1.003],
    [Sugar, 557.47, 297.84, 3.251, 1.017, 1.041],
    [Elm, 549.91, 304.618, 4.126, 0.989, 1.06],
    [Norway, 566.314, 306.33, 1.947, 0.941, 0.972],
    [Sugar, 556.38, 313.901, 0.715, 1.021, 1.043],
    [Norway, 564.166, 318.34, 1.221, 0.804, 0.929],
    [Elm, 549.721, 319.07, 5.039, 0.907, 0.994],
  ]) {
    grove.placements.push(new Tree(type, v(x, y, 0.144), a, r, h, 73, true));
    // The narrowest elm is smaller than a 1/6 metre navigability cell.
    // Use the same diameter as the trunk mesh for continuous collision.
    const radius = 0.005 * diameter[type] * r;
    block(x - radius, y - radius, x + radius, y + radius);
  }
}
