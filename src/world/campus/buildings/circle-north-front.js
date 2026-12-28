// UC's south range. The western and eastern halls share a roof line, not
// a bay module. See ERA 2025 photo 1 and street-level clip 171 at 806 s.
import { flue } from './flues.js';
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { B, quad, face, rod, pole } from '../core/geometry.js';
import { Dice, place, emitter } from './design.js';
import { polar } from './botany.js';
import { quarryGable } from './trail-stone.js';
import { southBelfry } from './college-carving.js';
import {
  masonry,
  arch,
  windowBay,
  shaft,
  sill,
  corbels,
  ironwork,
  stripes,
  vent,
  roofStrip,
  stone,
  salt,
  shadow,
  soot,
  honey,
  cream,
  flash,
  lead,
  iron,
} from './circle-north-stone.js';

const pi = Math.PI,
  both = [-1, 1];
const white = new M(0xd5c6ac, 0.0212),
  steel = new M(0x8a8681, 0.329);

// Diamond-shaped stone inlay is cut to each arch. The two outside
// spandrels on the west face run in opposite directions.
function lozenges(x, y, z, w, h, check, step = 0.284, hand = 1) {
  const d = new Dice(Math.round(261 + x * 733 + y * 17));
  const paint = [0x85776a, 0x656058, 0xada18c, 0xb9ab96, 0x70665d];
  for (let j = 0; j * step < h; j++) {
    for (let i = -Math.ceil(w / step); i <= w / step; i++) {
      const u = (i + 0.5 * (j % 2)) * step,
        v = j * step;
      if (!check(u, v)) continue;
      const p = new V(x + u, y, z + v);
      const tone = (i + hand * Math.floor(j * 0.5)) % 7 === 0 ? 0xc9b89c : d.pick(paint);
      const material = new M(d.tint(tone, 0.055), 0.0212);
      const dx = X.scale(step * 0.481),
        dz = Z.scale(step * 0.896);
      quad(p.add(dx), p.add(dz), p.sub(dx), p.sub(dz), material);
    }
  }
}

function insetSpandrel(x, i) {
  arch(x, -0.303, 3.659, 2.728, 2.64, 0.213, 0.33, shadow, 25);
  arch(x, -0.245, 3.659, 2.479, 2.391, 0.25, 0.277, salt, 25);
  arch(x, -0.268, 3.659, 2.446, 2.362, 0.054, 0.105, honey, 25);
  for (const side of both) {
    const c = x + side * 1.105;
    shaft(x + side * 0.115, -0.235, 1.713, 3.642, 0.103);
    shaft(x + side * 2.161, -0.235, 1.713, 3.642, 0.126);
    arch(c, -0.275, 3.658, 0.792, 0.852, 0.088, 0.127, white, 16);
    B(x + side * 2.382, -0.132, 1.574, x + side * 2.72, 0.08, 3.656, stone);
  }
  sill(x - 2.677, x + 2.677, 1.475, 0.288);
  lozenges(
    x,
    -0.065,
    3.61,
    2.424,
    2.337,
    (u, v) => Math.hypot(u, v) < 2.27 && Math.hypot(Math.abs(u) - 1.105, v) > 1.284,
    0.243,
    i === 1 ? 1 : -1,
  );
  for (const s of both) {
    const a = new V(x + s * 0.01, -0.146, 4.697),
      b = new V(x + s * 1.211, -0.146, 5.766);
    rod(a, b, 0.077, i === 1 ? salt : honey, 5);
  }
}

function downpipe(x, h) {
  pole(x, -0.245, 0.522, h, 0.054, lead, 7);
  for (let z = 1; z < h - 0.1; z += 2.24) {
    B(x - 0.113, -0.265, z, x + 0.113, 0.035, z + 0.064, iron);
    pole(x, -0.245, z - 0.02, z + 0.075, 0.072, lead, 7);
  }
  rod(new V(x, -0.245, 0.531), new V(x, -0.429, 0.224), 0.066, lead, 7);
}

function range(w, west) {
  const pitch = w / 3,
    windows = [];
  const upper = (c, count) => {
    for (let j = 0; j < count; j++)
      windows.push([c + (j - (count - 1) / 2) * 1.923, 9.396, 11.7, 0.694, 0.767, 'grand']);
  };
  if (west) {
    for (let i = 0; i < 3; i++) {
      const x = (i + 0.5) * pitch;
      for (const s of both) windows.push([x + 1.105 * s, 1.749, 3.658, 0.788, 0.846, i ? 'blind' : 'grand']);
      upper(x, i === 1 ? 2 : 3);
    }
  } else {
    upper(1.982, 2);
    upper(6.33, 1);
    upper(10.198, 1);
    upper(14.229, 1);
    upper(20.28, 3);
    // The narrow service door and five treads at x=671.103 are supplied
    // by collegeSide. Neither plinth nor glazing crosses that threshold.
    for (let j = 0; j < 7; j++) {
      const x = [1.874, 5.17, 8.405, 11.528, 14.681, 17.62, 22.47][j];
      for (const s of both) windows.push([x + s * 0.648, 1.727, 3.521, 0.432, 0.248, 'plain']);
    }
    for (let j = 0; j < 7; j++) windows.push([1.518 + j * 3.527, 6.172, 7.266, 0.349, 0.162, 'vent']);
  }
  masonry(0, w, 0, 0.042, 14.32, windows, west ? 930271 : 871233);
  B(0, 1.067, -0.118, w, 1.125, 14.32, shadow);
  for (const x of [0, w]) B(x - 0.035, -0.021, -0.118, x + 0.036, 1.127, 14.278, stone);
  for (const [i, opening] of windows.entries()) windowBay(opening, 1371 + i + (west ? 0 : 109), 0.97);
  if (west) {
    for (let i = 0; i < 3; i++) {
      insetSpandrel((i + 0.5) * pitch, i);
      const x = i * pitch;
      corbels(x + 0.205, x + pitch - 0.205, 7.237, 7.237, 6, salt, 0.124);
      if (i) {
        B(x - 0.261, -0.351, 0.044, x + 0.261, 0.101, 6.175, shadow);
        masonry(x - 0.248, x + 0.25, -0.354, 0.165, 6.154, [], 7724 + i, 0x494345);
        B(x - 0.302, -0.401, 5.658, x + 0.302, -0.043, 5.849, salt);
        for (const s of both) {
          const bottom = new V(x + s * 0.287, -0.387, 6.092);
          rod(bottom, new V(bottom.x, -0.136, 6.726), 0.068, lead, 5);
        }
      }
    }
  } else {
    for (let j = 0; j < 6; j++) {
      const x = 3.12 + j * 3.52;
      B(x - 0.163, -0.146, 5.524, x + 0.161, 0.055, 7.794, stone);
      sill(x - 0.212, x + 0.211, 7.746);
    }
    sill(0, w, 5.157);
  }
  for (const [a, b] of west
    ? [[0, w]]
    : [
        [0, 18.874],
        [21.488, w],
      ]) {
    sill(a, b, 1.395);
    B(a, -0.167, 0.042, b, 0.065, 0.533, stone);
  }
  sill(0, w, 8.969, 0.258);
  sill(0, w, 8.739, 0.187);
  corbels(0.119, w - 0.119, 13.418, 13.418, Math.round(w / 0.538), salt, 0.197);
  B(-0.046, -0.256, 13.731, w + 0.049, 0.318, 14.109, stone);
  B(-0.106, -0.334, 14.07, w + 0.103, 0.33, 14.26, lead);
  for (const x of [pitch, pitch * 2]) downpipe(x, 14.204);
}

function shoulder(w, side) {
  const c = w * 0.5;
  const openings = [
    [c, 10.748, 12.205, 0.652, 0.655, 'grand'],
    [c - 0.583, 6.573, 7.804, 0.408, 0.438, 'grand'],
    [c + 0.583, 6.573, 7.804, 0.408, 0.438, 'grand'],
  ];
  masonry(0, w, 0, 0.021, 14.295, openings, side > 0 ? 7139 : 7153, 0x57504d);
  for (const [i, row] of openings.entries()) windowBay(row, 876 + i);
  B(0, 0.807, -0.131, w, 4.737, 14.293, stone);
  for (const x of [0, w]) B(x - 0.055, -0.022, 0.034, x + 0.054, 1.237, 14.296, stone);
  for (const level of [0.774, 5.742]) sill(-0.058, w + 0.053, level, 0.273);
  B(-0.011, -0.154, 5.424, w + 0.011, 0.011, 5.687, shadow);
  corbels(0.068, w - 0.068, 5.358, 5.358, Math.round(w / 0.29), salt, 0.113);
  for (const s of both) {
    shaft(c + s * 0.086, -0.24, 6.497, 7.766, 0.074);
    shaft(c + s * 0.872, -0.205, 10.665, 12.182, 0.089);
  }
  arch(c, -0.184, 7.797, 1.238, 1.006, 0.217, 0.229, salt, 14);
  arch(c, -0.225, 7.797, 1.454, 1.222, 0.1, 0.271, soot, 14);
  lozenges(
    c,
    -0.067,
    7.829,
    1.238,
    0.957,
    (u, v) => Math.hypot(u, v * 1.16) < 1.12 && Math.hypot(Math.abs(u) - 0.58, v) > 0.65,
    0.148,
  );
  arch(c, -0.177, 12.2, 0.952, 0.954, 0.245, 0.249, stone, 15);
  const low = 14.38,
    high = 17.251;
  const z0 = side > 0 ? high : low,
    z1 = side > 0 ? low : high;
  const start = new V(0, 0, z0),
    end = new V(w, 0, z1);
  quad(new V(0, 0, 14.282), new V(w, 0, 14.282), end, start, stone);
  const back = Y.scale(5.44);
  // The two shoulders drain away from the tower. Lay from the low
  // drip edge up to the masonry, with the slates facing the sky.
  if (z0 < z1) stripes(start.add(back), start, end, end.add(back), 21, false);
  else stripes(end, end.add(back), start.add(back), start, 21, false);
  const left = new V(0, 0, 14.27), right = new V(w, 0, 14.27);
  quad(left, start, start.add(back), left.add(back), stone);
  quad(right, right.add(back), end.add(back), end, stone);
  quad(left.add(back), start.add(back), end.add(back), right.add(back), stone);
  for (const pt of [start, end]) rod(pt, pt.add(back), 0.062, flash, 7);
  const slope = (z1 - z0) / w;
  for (let j = 0; j < 8; j++) {
    const x = (w * (j + 0.5)) / 8,
      h = z0 + slope * x - 0.366;
    B(x - 0.053, -0.169, h - 0.614, x + 0.054, 0.01, h + 0.055, salt);
    B(x - 0.096, -0.184, h - 0.571, x + 0.098, 0.02, h - 0.459, honey);
  }
  corbels(0, w, z0 - 0.808, z1 - 0.808, 8, salt, 0.164);
  for (const [dz, r, material] of [
    [-0.188, 0.139, cream],
    [-0.013, 0.148, honey],
    [0.146, 0.076, lead],
  ]) {
    const delta = new V(0, -0.188, dz);
    rod(start.add(delta), end.add(delta), r, material, 6);
  }
}

// Mansard pavilions have a slight flare at the gutter and a narrower
// iron crown than the field below. The city boxes at 612.9 and 669.6
// correspond to the raised ridge, not to pairs of massive chimneys.
function pavilion(x, y) {
  const levels = [
    [4.265, 7.465, 14.26],
    [3.512, 6.55, 15.813],
    [1.921, 4.418, 22.48],
  ];
  for (let i = 0; i < 4; i++) {
    const turn = polar((i * pi) / 2);
    place(new V(x, y, 0), turn, () => {
      const corners = levels.map(([a, b, z]) => {
        const w = i % 2 ? b : a,
          d = i % 2 ? a : b;
        return [new V(-w, -d, z), new V(w, -d, z)];
      });
      stripes(...corners[0], corners[1][1], corners[1][0], 7, false);
      stripes(...corners[1], corners[2][1], corners[2][0], 30);
      for (const [u, v] of [
        [0, 1],
        [1, 2],
      ]) {
        const [a, b] = corners[u],
          [c, d] = corners[v];
        rod(a, c, 0.069, flash, 6);
        if (i === 0) {
          const count = u ? 40 : 9;
          for (let j = 0; j < count; j++) {
            const t = j / count;
            const row = a.add(c.sub(a).scale(t));
            const edge = b.add(d.sub(b).scale(t));
            const F = X.scale(0.018),
              Y0 = Y.scale(-0.019);
            for (let k = (j % 2) * 0.158; k < edge.x - row.x; k += 0.316) {
              const p = row.add(X.scale(k)).add(Y0);
              const q = p.add(c.sub(a).scale(0.913 / count));
              quad(p, p.add(F), q.add(F), q, new M(0x676570, 0.173));
            }
          }
        }
      }
      if (i === 0 || i === 2) {
        for (const j of both) vent(j * 1.486, -6.974, 15.322, 1.449, 2.253);
        vent(0, -5.746, 18.861, 1.255, 2.027);
      }
      const [l, r] = corners[2];
      ironwork(l.x, r.x, l.y, 22.495, true);
      rod(l, r, 0.078, lead, 6);
    });
  }
  B(x - 1.918, y - 4.426, 22.356, x + 1.918, y + 4.427, 22.481, lead);
}

function chimney(x, y, low, top) {
  B(x - 0.441, y - 0.571, low, x + 0.441, y + 0.571, top, stone);
  for (const dir of [-1, 1]) {
    const seed = Math.round(x * 117);
    place(new V(x, y), X.scale(dir), () =>
      masonry(-0.439, 0.439, -0.58, low, top - 0.162, [], seed + dir, 0x494347, 0.218));
    place(new V(x, y), Y.scale(dir), () =>
      masonry(-0.579, 0.579, -0.447, low, top - 0.162, [], seed + 49 * dir, 0x554e4c, 0.218));
    for (let i = -1; i <= 1; i++) {
      const a = x + i * 0.264, b = y + i * 0.348;
      B(a - 0.064, y + dir * 0.554, top - 0.57, a + 0.064, y + dir * 0.645, top - 0.278, honey);
      B(x + dir * 0.421, b - 0.077, top - 0.57, x + dir * 0.533, b + 0.077, top - 0.278, salt);
    }
  }
  B(x - 0.497, y - 0.632, top - 0.771, x + 0.497, y + 0.632, top - 0.559, shadow);
  B(x - 0.549, y - 0.67, top - 0.294, x + 0.549, y + 0.67, top - 0.156, salt);
  B(x - 0.594, y - 0.713, top - 0.136, x + 0.594, y + 0.713, top + 0.031, lead);
  B(x - 0.53, y - 0.646, top - 0.169, x + 0.53, y + 0.646, top - 0.122, shadow);
  B(x - 0.252, y - 0.253, top + 0.022, x + 0.252, y + 0.253, top + 0.078, stone);
  flue(x, y, top + 0.074, 0.343, 0.141, { material: new M(0x794735, 0.18), sides: 12 });
}

function endBlock(w, west) {
  const center = west ? 4.432 : 8.231;
  const secondary = west ? 10.712 : 2.111;
  const windows = [];
  for (const s of both) {
    windows.push([center + s * 2.004, 1.582, 3.701, 0.579, 0.607, 'plain']);
    windows.push([center + s * 1.887, 7.186, 8.937, 0.463, 0.568, 'plain']);
    windows.push([secondary + s * 0.666, 1.644, 3.637, 0.465, 0.303, 'grid']);
    windows.push([secondary + s * 0.641, 7.181, 8.497, 0.376, 0.405, 'grand']);
  }
  windows.push([center, west ? 7.106 : 6.494, west ? 10.037 : 11.647, 0.802, 0.925, 'grand']);
  masonry(0, w, 0, 0.027, 14.199, windows, west ? 3137 : 3237, 0x504c4c);
  for (const [i, row] of windows.entries()) windowBay(row, 117 + i);
  B(0, 0.78, -0.134, w, 2.15, 14.203, stone);
  for (const x of [0, w]) B(x - 0.036, -0.017, 0.02, x + 0.036, 1.188, 14.229, stone);
  for (const z of [0.834, 5.726]) sill(0, w, z);
  for (const s of both) {
    const x = center + s * 3.215;
    B(x - 0.113, -0.149, 0.121, x + 0.113, 0.091, 13.696, stone);
    if (s === 1)
      for (let k = 0; k < 9; k++) {
        const side = west ? 1 : -1;
        const x = center + side * (3.705 + 0.028 * (k % 2));
        B(x - 0.165, -0.14, k * 1.511 + 0.48, x + 0.171, 0.138, k * 1.511 + 0.781, shadow);
      }
    downpipe(x, 13.654);
  }
  const cap = west ? 17.759 : 17.412;
  quarryGable(center, -0.116, 8.306, 10.411, 14.131, cap, stone);
  for (const s of both) {
    rod(new V(center + s * 4.135, -0.298, 14.172), new V(center, -0.298, cap), 0.108, shadow, 6);
    const a = center + s * 0.832;
    arch(a, -0.211, 14.664, 0.252, 0.387, 0.105, 0.111, salt, 9);
    face(new V(a - 0.241, -0.142, 14.188), X.scale(0.482), Z.scale(0.541), soot);
  }
  const v = west ? 1 : -1;
  roofStrip(secondary - 2.221, secondary + 2.219, -0.167, 10.364, 14.207, 16.468);
  vent(secondary, -0.019, 14.356, 1.726, 1.873);
  chimney(center + 3.661 * v, 0.375, 10.611, 18.358);
}

export function southRange() {
  // Low warm floods on the late-evening facade. Model the housings
  // inside the planting strips. Use the existing occlusion baker and
  // the same discrete night state as the lamps in the main hall.
  for (const [x, y] of [
    [597.104, -1.166],
    [603.615, -1.321],
    [608.273, -1.236],
    [612.648, 2.569],
    [617.088, 2.814],
    [622.224, 2.581],
    [627.851, 2.672],
    [634.189, -0.387],
    [649.148, -1.079],
    [653.423, 1.136],
    [659.68, 1.076],
    [666.213, 1.179],
    [673.917, 0.894],
    [678.176, -0.541],
    [683.984, -0.638],
  ]) {
    B(x - 0.251, y - 0.123, 0.066, x + 0.254, y + 0.148, 0.249, lead);
    const a = new V(x - 0.226, y - 0.079, 0.298);
    face(a, X.scale(0.452), new V(0, 0.19, -0.072), new M(0xffe4bb, 1.57));
    emitter(new V(x, y, 0.416), 11.64, 66.25, 0xffdaa7, 2);
  }
  for (const s of both) emitter(new V(641.72 + s * 2.37, -2.887, 8.363), 8.662, 29.45, 0xffce8c, 2);
  // Match the angular differences between the measured wall segments.
  for (const [x, y, u, v, fn] of [
    [595.421, 1.067, 609.76, 1.078, (w) => endBlock(w, true)],
    [609.678, 5.087, 631.565, 5.266, (w) => range(w, true)],
    [631.51, 2.098, 637.32, 2.148, (w) => shoulder(w, -1)],
    [646.195, 1.389, 650.993, 1.414, (w) => shoulder(w, 1)],
    [650.897, 3.532, 674.98, 3.742, (w) => range(w, false)],
    [674.923, 1.761, 687.087, 1.857, (w) => endBlock(w, false)],
  ]) {
    const along = new V(u - x, v - y, 0);
    place(new V(x, y, 0), along.unit(), () => fn(along.len()));
  }
  // Short, visibly oblique masonry returns. The independent preview
  // must close the same four offsets that are present in the survey.
  for (const [x, y, end, dir] of [
    [609.808, 1.056, 5.183, 1],
    [631.432, 5.353, 2.088, -1],
    [651.045, 1.379, 3.606, 1],
    [674.901, 3.831, 1.75, -1],
  ]) {
    const w = Math.abs(end - y);
    place(new V(x, y, 0), Y.scale(dir), () => {
      masonry(-0.033, w + 0.034, 0, 0.023, 14.231, [], Math.round(x * 53));
      B(-0.048, 0.012, 0.017, w + 0.045, 0.225, 14.243, stone);
      for (const z of [0.877, 5.734, 14.104]) sill(-0.042, w + 0.045, z, 0.137);
    });
  }
  roofStrip(609.477, 636.994, 4.823, 18.645, 14.261, 18.919);
  roofStrip(646.31, 675.307, 3.337, 19.571, 14.261, 18.946);
  ironwork(617.04, 636.281, 11.734, 18.894, false);
  ironwork(647.084, 665.741, 11.456, 18.927, false);
  pavilion(612.892, 11.929);
  pavilion(669.513, 12.603);
  for (const [x, y] of [
    [608.371, 8.659],
    [632.485, 7.735],
    [651.603, 7.239],
    [674.463, 9.034],
  ])
    chimney(x, y, 12.408, 19.657);
}

// The clockless square tower has one stair turret at the northeast,
// behind the low caps when seen obliquely from Front Campus.
function stairTurret() {
  const x = 4.091,
    y = 4.274;
  pole(x, y, 14.173, 30.843, 1.207, stone, 16);
  for (const [z, r] of [
    [18.372, 1.264],
    [25.952, 1.24],
    [30.622, 1.376],
  ])
    pole(x, y, z, z + 0.137, r, shadow, 16);
  for (let j = 0; j < 18; j++) {
    const z = 30.751 + j * 0.313;
    const r = (1.424 * (18 - j)) / 18;
    rod(new V(x, y, z), new V(x, y, z + 0.316), r, stone, 16, Math.max(0.009, r - 0.091));
    pole(x, y, z - 0.023, z + 0.003, r + 0.012, salt, 16);
    const count = Math.round(r * 8) + 1;
    for (let k = 0; k < count; k++) {
      const angle = ((k + (j % 2) * 0.5) * pi * 2) / count;
      const p = new V(x, y, z);
      rod(p.add(polar(angle).scale(r)), p.add(polar(angle).scale(r - 0.076)).add(Z.scale(0.292)), 0.008, salt, 4);
    }
  }
  pole(x, y, 36.291, 37.23, 0.023, iron, 6);
}

function topDetail(i) {
  for (const s of both) {
    const x = s * 4.186;
    B(x - 0.564, -5.016, 0.009, x + 0.564, -3.915, 18.992, stone);
    masonry(x - 0.56, x + 0.56, -5.024, 1.302, 18.814, [], 1721 + i * 221 + s, 0x575150, 0.227, 0xab9e83);
    for (const z of [1.145, 10.981, 18.637]) B(x - 0.594, -5.134, z - 0.181, x + 0.594, -4.818, z + 0.074, shadow);
    B(x - 0.636, -5.196, 18.963, x + 0.636, -4.805, 19.151, lead);
    B(x - 0.72, -5.237, 0.032, x + 0.72, -4.603, 1.052, stone);
  }
  // The third storey is a five-light band under triple louvres.
  for (let j = -2; j <= 2; j++) {
    const x = j * 0.904;
    arch(x, -5.111, 19.522, 0.326, 0.328, 0.111, 0.278, cream, 9);
    B(x - 0.328, -4.962, 18.708, x + 0.328, -4.826, 19.553, soot);
    for (const s of both) shaft(x + 0.359 * s, -5.032, 18.752, 19.498, 0.064, salt);
    B(x - 0.203, -5.018, 18.763, x + 0.201, -4.967, 19.234, stone);
  }
  for (const z of [18.261, 18.515, 20.351, 21.136]) {
    B(-2.852, -5.052, z, 2.852, -4.782, z + 0.099, z < 20 ? shadow : salt);
  }
  for (let j = -1; j <= 1; j++) {
    const x = j * 1.792;
    B(x - 0.731, -4.982, 21.473, x + 0.731, -4.837, 23.934, soot);
    arch(x, -5.133, 23.999, 0.701, 0.824, 0.137, 0.299, cream, 14);
    arch(x, -5.069, 23.999, 0.837, 0.96, 0.141, 0.226, salt, 14);
    for (let k = 0; k < 15; k++) {
      const z = 21.482 + k * 0.2;
      const half = 0.636 * Math.sqrt(1 - Math.max(0, (z - 23.824) / 0.895) ** 2);
      const p = new V(x - half, -5.084, z);
      face(p, X.scale(2 * half), new V(0, 0.09, 0.131), k % 4 === 0 ? salt : steel);
      face(p, X.scale(2 * half), Z.scale(0.045), cream);
    }
    B(x - 0.782, -5.186, 21.248, x + 0.791, -4.741, 21.453, salt);
    for (const side of both) shaft(x + side * 0.777, -5.121, 21.462, 23.971, 0.125, honey);
  }
  lozenges(
    0,
    -4.931,
    24.13,
    2.863,
    1.843,
    (x, z) => Math.abs(x) < 2.808 && Math.hypot(x - Math.round(x / 1.792) * 1.792, z) > 1.132,
    0.188,
  );
  place(new V(0, -4.842, 0), X, () => corbels(-2.998, 2.998, 26.162, 26.162, 10, salt, 0.164));
  B(-3.064, -5.049, 26.474, 3.064, -4.798, 26.794, salt);

  B(-4.928, -5.022, 28.478, 4.928, -4.311, 30.594, stone);
  masonry(-4.814, 4.814, -5.042, 28.48, 30.497, [], 3611 + i, 0x423d3b, 0.348, 0xc1b69f);
  for (const s of both) {
    const x = 4.194 * s;
    masonry(x - 0.832, x + 0.816, -5.116, 28.522, 30.529, [], 64221 + i + s, 0x998b78, 0.337);
  }
  for (let j = -7; j <= 7; j++) {
    const x = j * 0.633;
    B(x - 0.135, -5.118, 28.026, x + 0.135, -4.727, 28.546, salt);
    B(x - 0.172, -5.176, 28.352, x + 0.172, -4.721, 28.579, honey);
  }
  B(-5.073, -5.168, 30.499, 5.073, -4.424, 30.682, lead);
}

export function ucTower() {
  B(-4.711, -4.663, 4.641, 4.711, 4.672, 29.765, stone);
  for (let i = 0; i < 4; i++) {
    place(new V(), polar((i * pi) / 2), () => {
      B(-4.728, -4.826, 4.701, 4.728, -4.483, 29.811, shadow);
      masonry(-4.689, 4.689, -4.832, 4.828, 28.483, [], 1703 + i, 0x5a5652, 0.237, 0xada893);
      topDetail(i);
      if (i === 0) southBelfry();
    });
  }
  B(-4.631, -4.616, 29.683, 4.633, 4.612, 30.212, lead);
  for (const x of [-4.071, 4.071])
    for (const y of [-4.071, 4.071]) {
      if (x > 0 && y > 0) continue;
      for (let j = 0; j < 4; j++) {
        const r = 1.052 - 0.145 * j;
        B(x - r, y - r, 30.648 + j * 0.222, x + r, y + r, 30.866 + j * 0.222, shadow);
      }
    }
  stairTurret();
}
