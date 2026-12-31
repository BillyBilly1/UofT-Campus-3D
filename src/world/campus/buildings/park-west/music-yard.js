// Edward Johnson. Pillars, risers and rails all use the same axes as the
// solver. The drive is level, the library forecourt is backed by a half-disc.
import { housesPlace, Hosta, Lily, Spirea, Hydrangea } from '../../landscape/house-flora.js';
import { block } from '../../../../engine/geometry/context.js';
import { Tree } from '../../landscape/grove.js';
import { Crimson, Linden, BlueSpruce } from '../../landscape/tree-sites.js';
import { musicDoor, edwards, approach, stairTop } from '../../../../simulation/campus/park-west.js';
import { B, M, v, quad, tri, rod, place, pair, Z, charcoal, zinc } from '../bloor/detail.js';
import { aluminium, ash, lamp, light } from '../park-east/common.js';
const warm = new M(0xb9aa96, 0.0214),
  aggregate = new M(0xa59785, 0.0214),
  edge = new M(0xb99b57, 0.0214);
export function lawTrees(g) {
  // Devonshire: edge trees leave the middle of the reflecting pool clear.
  for (const [x, y, r, z=.165, yaw=(x%1)*6.284] of [
    [600.504, 268.822, 0.798],
    [604.242, 273.157, 0.673],
    [613.319, 269.266, 0.864],
    [622.116, 269.753, 0.731],
    [631.289, 269.673, 0.643],
    [600.114, 310.939, 0.876],
    [612.777, 310.435, 0.829],
    [624.244, 311.028, 0.712],
    [632.644, 310.992, 0.581],
    // Tree beside the 44 Devonshire portico. Keep its orientation
    // and scale in the grass between the carriage loop and street.
    [578.736, 381.61, 0.729, .089, (571.417%1)*6.284],
    [575.154, 399.748, 0.612],
  ])
    g.placements.push(new Tree(Linden, v(x, y, z), yaw, r, r, 52));
  for (const [x, y, r] of [
    [566.781, 387.996, 0.461],
    [566.813, 398.211, 0.534],
  ])
    g.placements.push(new Tree(BlueSpruce, v(x, y, 0.17), (x % 1) * 6.261, r, r, 54));
  // The York Club and station garden are beyond the old planting layer.
  // Keep the driveway and the sightline between both TTC doors clear.
  for (const [x, y, r, z=.129, solid=false] of [
    [477.338, 665.428, 1.069],
    [478.063, 680.628, 0.921],
    [474.942, 653.218, 0.853],
    [486.129, 655.639, 0.987],
    [497.337, 654.491, 1.137],
    [518.134, 650.088, 1.117],
    [523.117, 656.61, 0.854],
    [521.591, 669.003, 0.503],
    [483.148, 695.794, 0.806],
    // York Club, 2025 city ortho. Place the trunk under the crown
    // north of OSM aisle 158614894, clear of the east TTC service lane.
    [497.763, 697.762, .767, .125, true],
    [508.902, 701.113, 0.757],
    [538.481, 650.183, 0.776],
    [453.128, 710.24, 0.711],
  ]) {
    g.placements.push(new Tree(Linden, v(x, y, z), (y % 1) * 5.761, r, r, 48, solid));
  }
  // Single retained canopy in RDHA's academic court, off the east walk.
  g.placements.push(new Tree(Linden, v(641.215, 395.068, 0.174), 2.176, 0.827, 0.856, 54));
  for (const [x, y, r] of [
    [565.834, 650.313, 0.516],
    [565.887, 664.601, 0.714],
    [566.314, 672.182, 0.662],
    [566.391, 691.74, 0.813],
    [602.107, 655.321, 0.546],
    [601.911, 669.639, 0.611],
    [602.366, 691.047, 0.72],
    [626.752, 656.031, 0.913],
    [631.043, 647.752, 0.533],
    [632.401, 670.19, 0.516],
  ]) {
    g.placements.push(new Tree(Linden, v(x, y, 0.16), (x % 1) * 6.2, r, r, 46));
  }
  // Hoskin. Tall paired evergreens on either side of the raised vestibule
  // and a third beside the college name board (#171, 477 and 549 s).
  for (const [x, y, r] of [
    [710.63, 215.601, 0.911],
    [718.439, 214.704, 0.812],
    [735.917, 215.424, 0.897],
  ])
    g.placements.push(new Tree(BlueSpruce, v(x, y, 0.16), (x % 1) * 6.2, r, r, 56));
  // Gardiner's plaza trees stand behind the inscriptions, above the
  // street. The seasonal canopy is separate from the empty umbrellas.
  for (const [x, y, z, scale] of [
    [962.48, 544.12, 1.083, 0.409],
    [965.08, 527.37, 1.054, 0.298],
  ])
    g.placements.push(new Tree(Linden, v(x, y, z), 1.321, scale, scale, 46));
  // Smaller ornamental red maples in the planters, independent of the
  // larger municipal canopy. Positions from the entrance photographs.
  for (const [x, y, z, scale] of [
    [861.19, 410.38, 0.571, 0.286],
    [870.25, 359.31, 0.142, 0.351],
  ])
    g.placements.push(new Tree(Crimson, v(x, y, z), 0.94, scale, scale, 46));
}
// The circular soffit lights are separate from the two twin-head standards
// on the outer corners of the landing. Keep them outside the ramp clearance.
function entryLighting() {
  for (const [x, y] of [
    [862.196, 399.752],
    [862.104, 407.006],
  ]) {
    const pos = (h) => v(x, y, h);
    rod(pos(0.17), pos(0.374), 0.139, charcoal, 9);
    rod(pos(0.358), pos(5.301), 0.048, zinc, 8);
    for (const s of pair) {
      const m = y + 0.342 * s;
      B(x - 0.051, Math.min(y, m), 5.188, x + 0.054, Math.max(y, m), 5.263, zinc);
      B(x - 0.325, m - 0.228, 5.156, x + 0.249, m + 0.228, 5.339, zinc);
      B(x - 0.309, m - 0.221, 5.151, x + 0.239, m + 0.221, 5.192, charcoal);
      B(x - 0.291, m - 0.201, 5.122, x + 0.207, m + 0.201, 5.153, lamp);
    }
    block(x - 0.11, y - 0.11, x + 0.11, y + 0.11);
  }
}
function approachStairs() {
  entryLighting();
  const p = musicDoor,
    h = stairTop(p),
    d = p.depth,
    w = p.half;
  const depth = p.count * p.tread,
    run = p.run;
  place(v(p.x, p.y), v(p.slope, -1).unit(), () => {
    B(-w, -0.18, 0.026, w, d, h, aggregate);
    for (let i = 0; i < p.count; i++) {
      const y = d + i * p.tread,
        z = h - i * p.rise;
      B(-w, y, 0.04, w, y + p.tread, z, aggregate);
      B(-w, y, z - 0.037, w, y + p.tread + 0.014, z + 0.004, warm);
    }
    for (const u of [-w + 0.06, 0, w - 0.06]) {
      const top = v(u, d, h + 1.035),
        foot = v(u, d + depth, approach + 1.035);
      rod(top, foot, 0.038, zinc, 8);
      rod(top.sub(Z.scale(0.392)), foot.sub(Z.scale(0.392)), 0.026, zinc, 7);
      rod(foot, foot.add(v(0, 0.327)), 0.036, zinc, 8);
      for (const i of [0, 0.5, 1]) {
        const x = top.add(foot.sub(top).scale(i));
        rod(x.sub(Z.scale(1.05)), x, 0.032, zinc, 7);
      }
    }
    // Accessible east ramp with parallel upper and lower rails.
    const step = (x, y) => v(w + x, y, h - ((h - approach) * x) / run);
    const a = step(0, p.ramp),
      b = step(run, p.ramp),
      c = step(run, d),
      e = step(0, d);
    quad(a, b, c, e, warm);
    quad(e, v(w, d, 0.02), v(w + run, d, 0.02), c, aggregate);
    quad(a, b, v(w + run, p.ramp, 0.02), v(w, p.ramp, 0.02), aggregate);
    for (const side of [p.ramp + 0.046, d - 0.046])
      for (let i = 0; i <= 12; i++) {
        const t = (i * run) / 12,
          x = step(t, side);
        rod(x, x.add(Z.scale(1.023)), 0.026, aluminium, 6);
        if (i === 0) continue;
        const y = step(t - run / 12, side);
        for (const level of [0.11, 0.61, 1]) rod(y.add(Z.scale(level)), x.add(Z.scale(level)), 0.032, aluminium, 6);
      }
    // Widen the low apron to meet the measured drive, leaving the head
    // of the steps open. The planting runs along the two shoulders.
    B(-10.58, 1.01, 0.09, 24.56, 5.93, 0.178, ash);
    for (let x = -10.47; x < 24.36; x += 1.217) B(x, 1.09, 0.178, x + 0.012, 5.89, 0.182, aggregate);
    for (const [l, r] of [
      [-10.25, -w - 0.32],
      [w + 0.49, 15.6],
    ]) {
      const front = l > 0 ? 3.014 : 1.69;
      B(l, front, 0.14, r, front + 1.309, 0.45, aggregate);
      B(l - 0.045, front - 0.08, 0.45, r + 0.045, front + 1.379, 0.545, warm);
      B(l + 0.13, front + 0.15, 0.546, r - 0.13, front + 1.246, 0.558, new M(0x4c4032, 0.0217));
      shrubs(l + 0.41, r - 0.28, front + 0.626, 0.556, 0.57);
    }
    for (const x of [-9.04, -6.64, -4.29, 5.516]) {
      rod(v(x, 4.953, 0.179), v(x, 4.953, 0.777), 0.299, aggregate, 12, 0.517);
      rod(v(x, 4.953, 0.756), v(x, 4.953, 0.829), 0.535, warm, 12);
      shrubs(x, x + 0.16, 4.95, 0.827, 0.396);
    }
    B(-10.54, 5.846, 0.071, 8.536, 5.941, 0.228, edge);
    B(-10.54, 5.93, 0.077, 8.536, 6.003, 0.184, edge);
    for (let i = 0; i < 5; i++) {
      const x = 17.49 + i * 1.16;
      for (const side of pair) rod(v(x + side * 0.33, 3.8, 0.17), v(x + side * 0.33, 3.8, 0.93), 0.026, zinc, 6);
      rod(v(x - 0.33, 3.8, 0.93), v(x + 0.33, 3.8, 0.93), 0.026, zinc, 6);
    }
  });
}
const greens = [0x62773c, 0x4b6332, 0x526a35, 0x839749, 0x5f7835].map((c) => new M(c, 0.0217));
export function shrubs(a, b, y, z, h) {
  // Overlapping crowns carry the foliage onto an irregular edge. Each
  // low outer branch closes against the ground instead of a flat side.
  const count = Math.max(1, Math.ceil((b - a) / 0.583));
  for (let i = 0; i < count; i++) {
    const phase = 2.793 * i + y * 1.63;
    const x = a + (Math.max(0.013, b - a) * (i + 0.42)) / count,
      yy = y + 0.079 * Math.cos(phase * 3);
    const high = h * (0.952 + 0.107 * Math.cos(phase)),
      p = v(x + 0.09 * Math.sin(phase), yy + 0.081 * Math.cos(phase), z + high);
    let prev;
    for (let j = 0; j <= 7; j++) {
      const t = phase + (j * 2 * Math.PI) / 7,
        angle = phase + (j % 7) * 1.871;
      const d = v(Math.cos(t), Math.sin(t)),
        radius = 0.457 + 0.078 * Math.cos(angle * 2);
      const lower = v(x, yy, z - 0.035).add(d.scale(0.68 * radius));
      const edge = v(x, yy, z + high * (0.555 + 0.139 * Math.cos(angle))).add(d.scale(radius));
      const top = v(x, yy, z + high * (0.838 + 0.099 * Math.sin(angle * 2))).add(d.scale(0.718 * radius));
      if (prev) {
        const green = greens[(i + j) % greens.length];
        quad(prev.lower, lower, edge, prev.edge, greens[(j + i) % 3]);
        quad(prev.edge, edge, top, prev.top, green);
        tri(prev.top, top, p, greens[(i * j + 3) % 5]);
        const tip = top.add(d.scale(0.11)).add(v(0, 0, 0.131));
        tri(prev.top, top, tip, green);
      }
      prev = { lower, edge, top };
    }
  }
}
function terrace() {
  const p = edwards,
    top = stairTop(p);
  const point = (r, t, z) => v(p.x - r * Math.cos(t), p.y - r * Math.sin(t), z);
  const tip = v(p.x, p.y, top);
  const n = 42;
  B(p.x - 5.2, p.y - 0.02, 0.099, p.x + 5.2, p.y + 0.25, top, aggregate);
  for (let j = 0; j < n; j++) {
    const t = (Math.PI * j) / n,
      u = (Math.PI * (j + 1)) / n;
    tri(tip, point(p.radius, t, top), point(p.radius, u, top), aggregate);
    for (let i = 0; i < p.count; i++) {
      const z = top - i * p.rise,
        r = p.radius + p.tread * i;
      if (t > 2.147 && i > 1 && p.y - r * Math.sin(t) < 368.745) continue;
      const a = point(r, t, z),
        b = point(r, u, z),
        c = point(r + p.tread, u, z),
        d = point(r + p.tread, t, z);
      quad(a, d, c, b, warm);
      quad(d.sub(Z.scale(p.rise)), c.sub(Z.scale(p.rise)), c, d, aggregate);
    }
  }
  // Orthogonal joints on the stone landing, not a radial mosaic.
  for (let i = -5; i < 6; i++) {
    const a = 0.958 * i,
      d = Math.sqrt(p.radius * p.radius - a * a);
    B(p.x + a - 0.009, p.y - d, top - 0.015, p.x + a + 0.009, p.y, top + 0.005, ash);
    if (i <= 0) B(p.x - d, p.y + a - 0.008, top - 0.016, p.x + d, p.y + a + 0.008, top + 0.007, ash);
  }
  const r = p.x + p.return;
  B(p.x + 4.52, p.y - 1.82, 0.078, r, p.y + 0.08, top, warm);
  for (let i = 0; i < p.count; i++) {
    const x = r + i * p.tread,
      h = top - p.rise * i;
    B(x, p.y - 1.82, 0.032, x + p.tread, p.y + 0.08, h, aggregate);
    B(x, p.y - 1.82, h - 0.037, x + p.tread + 0.013, p.y + 0.08, h + 0.003, light);
  }
  for (const y of [p.y - 1.77, p.y + 0.023]) {
    const start = v(r, y, top + 0.93),
      end = v(r + p.tread * p.count, y, approach + 0.93);
    rod(start, end, 0.037, charcoal, 8);
    for (const q of [start, end]) rod(q.sub(Z.scale(0.93)), q, 0.033, charcoal, 7);
    const last = start.sub(v(0.81, 0));
    rod(last, start, 0.037, charcoal, 8);
    rod(last.sub(Z.scale(0.94)), last, 0.033, charcoal, 7);
  }
  // The side entrance sits on the terrace above the reading rooms.
  for (const [x, u] of [
    [824, 830.87],
    [846.434, 855.211],
  ]) {
    B(x, 371.08, 0.042, u, 373.656, 0.431, aggregate);
    B(x - 0.054, 371.04, 0.43, u + 0.055, 373.636, 0.512, warm);
    shrubs(x + 0.312, u - 0.284, 371.514, 0.497, 0.814);
    shrubs(x + 0.341, u - 0.213, 372.128, 0.493, 0.952);
    shrubs(x + 0.419, u - 0.339, 372.783, 0.484, 0.966);
    shrubs(x + 0.431, u - 0.356, 373.281, 0.482, 0.899);
  }
}
export function musicYard() {
  B(859.497, 375.952, 0.077, 865.228, 379.786, 0.179, ash);
  // The long hedge and wall meet the projecting Edwards wing at the
  // curved return shown in the northbound approach.
  B(845.276, 373.626, 0.046, 858.868, 375.161, 0.385, aggregate);
  B(845.218, 373.592, 0.365, 858.901, 375.21, 0.457, warm);
  shrubs(845.674, 858.647, 374.053, 0.435, 0.861);
  shrubs(845.832, 858.381, 374.681, 0.429, 0.779);
  // Curved plinth and guard wall backing the lower half of the flight.
  const point = (a, r, z) => v(844.537 + r * Math.sin(a), 372.537 - r * Math.cos(a), z);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 24,
      b = ((i + 1) * Math.PI) / 24;
    quad(point(a, 1.974, 0.035), point(b, 1.974, 0.035), point(b, 1.974, 2.171), point(a, 1.974, 2.171), aggregate);
    quad(point(a, 1.974, 2.171), point(b, 1.974, 2.171), point(b, 0.923, 2.171), point(a, 0.923, 2.171), warm);
    if (i % 4 === 0) rod(point(a, 1.978, 0.16), point(a, 1.978, 2.163), 0.014, ash, 4);
  }
  B(843.135, 370.556, 0.044, 844.549, 370.84, 2.167, aggregate);
  B(845.367, 372.493, 0.043, 846.524, 374.276, 2.156, aggregate);
  // Hanging perennials in the four stone pots. Use actual world coordinates
  // for vegetation instances, which are emitted after the local mesh pass.
  const p = musicDoor;
  const anchor = v(p.x, p.y);
  const along = v(p.slope, -1).unit(),
    out = Z.cross(along);
  for (const x of [-9.04, -6.64, -4.29, 5.516]) {
    const c = anchor.add(along.scale(x)).add(out.scale(4.953)).add(Z.scale(0.812));
    housesPlace(Spirea, c, 0.304, 0.992, 0.951);
    for (let j = 0; j < 5; j++) {
      const a = (j * 2 * Math.PI) / 5;
      housesPlace(j % 2 === 0 ? Lily : Hosta, c.add(v(0.355 * Math.cos(a), 0.355 * Math.sin(a))), a, 0.893, 0.818);
    }
  }
  for (let j = 0; j < 20; j++) {
    const q = anchor
      .add(along.scale(4.335 + 0.553 * j))
      .add(out.scale(3.989))
      .add(Z.scale(0.552));
    housesPlace(j % 3 ? Hosta : Hydrangea, q, j * 1.624, 0.943, j % 3 ? 1.465 : 0.947);
  }
  for (const x of [836.122, 840.244]) {
    B(x - 0.137, 367.566, stairTop(edwards) - 0.009, x + 0.137, 367.764, stairTop(edwards) + 0.009, zinc);
    for (let i = 0; i < 4; i++)
      B(
        x - 0.105,
        367.588 + i * 0.043,
        stairTop(edwards) + 0.004,
        x + 0.104,
        367.604 + i * 0.043,
        stairTop(edwards) + 0.013,
        charcoal,
      );
  }
  approachStairs();
  terrace();
}
