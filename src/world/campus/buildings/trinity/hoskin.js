import { centre, front, landing } from '../../../../simulation/campus/trinity.js';
import {
  B,
  v,
  X,
  Y,
  Z,
  place,
  along,
  quad,
  rod,
  pole,
  ash,
  light,
  honey,
  bed,
  grey,
  dark,
  lead,
  oak,
  iron,
  patina,
  copper,
  sides,
  windowBay,
  opening as o,
  elevation,
  arch,
  spandrel,
  stonework,
} from './stone.js';
import { portal, passage, arms } from './porch.js';
import { lantern, turret, gable, chimney, pinnacle, drain } from './skyline.js';
import { pitch as slatePitch } from './pitched.js';

function central() {
  const cuts = [
    o(0, 1.953, 0.07, 4.79, 0),
    o(-3.473, 0.658, landing, 4.171, 0),
    o(3.472, 0.694, 1.747, 4.024, 2),
    o(0, 1.025, 10.414, 12.473, 3, 'transom'),
    o(-3.19, 0.704, 10.414, 12.473, 2, 'transom'),
    o(3.19, 0.704, 10.414, 12.473, 2, 'transom'),
    // The sill of each attic pair lies below the spring of the raking mould.
    o(-1.023, 0.633, 13.959, 14.782, 0),
    o(1.023, 0.633, 13.959, 14.782, 0),
  ];
  elevation(-5.14, 5.14, 0.07, 14.566, 874, cuts);
  const x = -3.473;
  for (const s of sides) {
    B(x + 0.63 * s, -0.32, 0.139, x + 0.866 * s, 0.264, landing, grey);
    B(x + 0.616 * s, -0.367, landing - 0.085, x + 0.893 * s, 0.267, landing + 0.014, bed);
  }
  spandrel(x, -0.046, 3.612, 0.658, 0.417, 4.18, 0.35, ash);
  arch(x, -0.164, 3.612, 0.658, 0.417, 0.106, 0.302, ash);
  for (const s of sides) B(x + s * 0.623, -0.137, 0.104, x + s * 0.759, 0.266, 3.622, ash);
  for (let j = -4; j <= 4; j++)
    B(
      x + j * 0.14 - 0.068,
      0.061,
      0.133,
      x + j * 0.14 + 0.068,
      0.204,
      3.63 + 0.408 * Math.sqrt(1 - (j / 4.5) ** 2),
      oak,
    );
  for (const z of [1.768, 3.438]) B(x - 0.56, 0.012, z, x + 0.537, 0.081, z + 0.052, iron);
  B(-4.186, -0.526, 0.057, -2.728, 0.24, landing, bed);
  portal();
  for (const s of sides) {
    turret(5.097 * s, -0.091, 21.502, true);
    B(5.14 * s, 0, 0.066, 4.866 * s, 3.62, 14.577, grey);
    place(v(5.102 * s, s > 0 ? 0.123 : 3.126), Y.scale(s), () => stonework(0, 3.016, 0.139, 14.562, 2111 + s));
    B(1.96 * s, s > 0 ? 0.934 : 0.364, 0.078, 5.094 * s, 2.689, 4.801, grey);
    B(2.172 * s, 1.118, 4.803, 5.085 * s, 3.276, 14.568, grey);
    B(4.917 * s, 2.18, 12.432, 5.079 * s, 17.48, 14.568, grey);
  }
  // Tall paired, two-light gable windows, recessed behind the raking course.
  B(-4.856, 1.073, 12.288, 4.856, 19.015, 14.566, grey);
  gable(5.156, 14.565, 20.115, 20.128, true);
}
function battlement(a, b, y) {
  place(v(a, y), X, () => {
    const w = b - a;
    const west = a < centre;
    // The high three-light is east of the portal. The west return is
    // blind above the paired hall window in the spring front photograph.
    elevation(0, w, 0.077, 14.241, 126, [
      o(w / 2, 1.293, 1.462, 3.812, 4),
      o(w / 2, 1.059, 5.292, 7.367, 3),
      ...(west ? [] : [o(w / 2, 1.068, 10.047, 11.915, 3, 'transom')]),
    ]);
    for (const z of [0.541, 1.165, 12.436, 12.631, 13.972])
      B(0, -0.177, z, w, 0.483, z + 0.103, z === 13.972 ? dark : bed);
    B(0, -0.141, 14.181, w, 0.659, 14.303, dark);
    const x = w / 2;
    for (const s of sides) {
      B(x + s * 0.243, -0.208, 13.541, x + s * 0.392, 0.062, 14.311, bed);
      const line = [
        [0, 0.361],
        [0.146, 0.357],
        [0.278, 0.318],
        [0.392, 0.194],
        [0.469, 0.072],
        [0.597, 0.018],
        [0.774, 0],
      ];
      for (let i = 1; i < line.length; i++) {
        const point = (k) => v(x + s * line[k][0], -0.19, 14.256 + line[k][1]);
        rod(point(i - 1), point(i), 0.114, dark, 7);
      }
      B(x + s * 0.458, -0.079, 14.19, x + s * 0.093, 0.396, 14.377, grey);
    }
    arch(x, -0.237, 13.91, 0.236, 0.324, 0.059, 0.238, ash, 10);
    for (let i = 0; i < 7; i++) {
      const u = 0.258 + (i * (w - 0.484)) / 6;
      B(u - 0.087, -0.249, 12.185, u + 0.087, -0.051, 12.452, bed);
      for (let k = 0; k < 5; k++) {
        const a = (k * 2 * Math.PI) / 5;
        rod(
          v(u, -0.269, 12.316),
          v(u + 0.075 * Math.cos(a), -0.274, 12.316 + 0.075 * Math.sin(a)),
          0.036,
          ash,
          5,
          0.021,
        );
      }
      if (i === 0 || i === 6 || i === 3) continue;
      B(u - 0.087, -0.209, 13.867, u + 0.087, 0.062, 14.224, dark);
      B(u - 0.124, -0.221, 13.862, u + 0.124, 0.021, 13.962, bed);
    }
    B(0, 0.261, 12.221, w, 2.152, 14.194, grey);
    const edge = a > centre ? w : 0;
    // The crocketed finial springs from the stepped corner merlon.
    const spire = edge + (west ? 0.131 : -0.131);
    for (const h of [13.819, 14.108, 14.326]) {
      B(spire - 0.319, -0.288, h, spire + 0.318, 0.259, h + 0.113, bed);
      B(spire - 0.277, -0.243, h + 0.112, spire + 0.276, 0.217, h + 0.239, dark);
    }
    pinnacle(spire, -0.069, 14.256, 3.981, dark);
    for (let i = 0; i < 3; i++) {
      const h = 4.297 + i * 4.103;
      const d = 0.667 - i * 0.117;
      B(edge - 0.334, -d, 0.127 + i * 4.103, edge + 0.331, 0.138, h, grey);
      B(edge - 0.377, -d - 0.061, h - 0.136, edge + 0.375, 0.171, h, bed);
      quad(
        v(edge - 0.374, -d - 0.064, h),
        v(edge + 0.374, -d - 0.064, h),
        v(edge + 0.374, -d + 0.14, h + 0.193),
        v(edge - 0.374, -d + 0.14, h + 0.193),
        dark,
      );
    }
    B(edge - 0.177, -0.246, 0.088, edge + 0.181, 0.312, 14.334, grey);
    B(edge - 0.161, 0.17, 0.086, edge + 0.163, 2.273, 14.277, grey);
  });
}

function bayWindow(x, y, z, h, divisions, style) {
  place(v(x, y), X, () => {
    for (const [a, b, c, d, n] of [
      [-1.063, -0.901, 1.063, -0.901, divisions],
      [-1.791, -0.138, -1.063, -0.901, 1],
      [1.063, -0.901, 1.791, -0.138, 1],
    ]) {
      along(a, b, c, d, (len) => {
        B(-0.058, -0.051, z - 0.427, len + 0.057, 0.821, z, grey);
        windowBay(o(len / 2, len / 2, z, h, n, style), 951 + n, 0.721);
        B(-0.084, -0.174, h + 0.161, len + 0.089, 1.184, h + 0.27, bed);
        B(-0.09, -0.213, h + 0.272, len + 0.091, 1.197, h + 0.348, patina);
      });
    }
    B(-1.746, -0.091, z - 0.406, 1.746, 0.273, h + 0.31, dark);
  });
}
// The outer gables are about 27 m either side of the entry. The west
// reading-room window spans two storeys. The east bay has its own floor.
function outer(x, y, west) {
  place(v(x, y), X, () => {
    const cuts = [o(0, 2.252, 1.65, 3.924, 5), o(0, 2.263, 5.023, west ? 10.933 : 7.633, 5, 'hall')];
    if (!west) cuts.push(o(0, 1.467, 9.742, 11.658, 3));
    elevation(-4.196, 4.196, 0.071, 13.418, 361, cuts);
    if (west) {
      for (const s of sides) {
        B(s * 2.346, -0.363, 4.671, s * 2.591, 0.141, 11.506, ash);
        B(s * 2.25, -0.417, 11.459, s * 2.704, 0.471, 11.874, bed);
      }
      for (let i = -2; i <= 2; i++) B(i * 0.91 - 0.064, -0.233, 4.237, i * 0.91 + 0.064, 0.111, 4.927, bed);
      B(-2.61, -0.267, 11.085, 2.61, 0.25, 11.723, grey);
      B(-2.649, -0.332, 11.672, 2.649, 0.29, 11.769, ash);
    } else {
      bayWindow(0, 0, 5.092, 7.796, 3, 'hall');
      arms(0, -0.803, 8.637, 0.193, ash);
      B(-0.414, -0.763, 8.207, 0.414, 0.042, 8.814, bed);
    }
    gable(4.212, 13.418, 17.519, 14.287);
    place(v(0, -0.513), X, () => windowBay(o(0, 1.097, 13.897, 15.227, 3), 743, 0.446));
    for (const s of sides) {
      turret(s * 4.104, 0, 17.986, false);
      B(s * 4.196, 0.072, 0.074, s * 3.923, 2.849, 13.428, grey);
      B(s * 4.196, 2.842, 12.56, s * 3.968, 14.251, 13.424, grey);
    }
    B(-4.192, 0.983, 12.551, 4.187, 14.27, 13.418, grey);
    B(-4.207, -0.189, 1.129, 4.207, 0.067, 1.291, bed);
  });
}
function range(a, b, y, bay) {
  place(v(a, y), X, () => {
    const w = b - a,
      lights = [];
    if (bay) {
      const x = w / 2;
      lights.push(o(x, 1.461, 1.519, 3.791, 4), o(x, 1.67, 5.138, 10.616, 0));
      for (const s of sides)
        lights.push(
          o(x + s * w * 0.326, 0.938, 1.521, 3.816, 3),
          o(x + s * w * 0.326, 0.764, 5.411, 10.498, 2, 'hall'),
        );
      bayWindow(x, 0, 5.09, 10.762, 2, 'hall');
      B(x - 1.789, -0.285, 4.014, x + 1.789, 0.512, 5.098, grey);
      B(x - 1.871, -0.351, 11.076, x + 1.871, 0.635, 12.692, grey);
      gablet(x);
      for (const s of sides) drain(x + s * 2.49, 0, 12.612);
    } else {
      const n = Math.max(1, Math.round(w / 3.367));
      for (let j = 0; j < n; j++) {
        const x = ((j + 0.5) * w) / n,
          r = Math.min(0.968, (w / n) * 0.298);
        for (let k = 0; k < 3; k++) lights.push(o(x, r, 1.566 + k * 3.579, 3.681 + k * 3.579, k === 0 ? 3 : 2));
      }
      drain(w - 0.22, 0, 12.626);
    }
    elevation(0, w, 0.079, 12.708, Math.floor(a * 29), lights);
    for (const z of [0.413, 1.208, 12.196, 12.394]) B(0, -0.166, z, w, 0.267, z + 0.138, z > 12 ? bed : grey);
    for (let u = 0.241; u < w - 0.1; u += 0.621) {
      B(u - 0.103, -0.246, 12.022, u + 0.103, 0.087, 12.193, bed);
      B(u - 0.118, -0.299, 12.161, u + 0.118, 0.047, 12.269, dark);
    }
    B(-0.07, -0.346, 12.471, w + 0.067, 0.849, 12.691, patina);
    B(-0.081, -0.381, 12.631, w + 0.076, 0.671, 12.711, copper);
  });
}
function gablet(x) {
  place(v(x, -0.324), X, () => {
    gable(1.876, 12.646, 14.357, 3.798);
    arms(0, -0.067, 12.471, 0.204, ash);
    for (const s of sides) B(s * 1.66, -0.023, 1.233, s * 1.889, 0.342, 12.616, bed);
  });
}
function slates() {
  const a = 681.36,
    b = 759.71;
  // Only the two pitches have dormers. The east gable used to get
  // another pair when the whole wall was turned through 90 degrees.
  const frontLights = [729.1835, 736.6875, 753.704];
  const gardenLights = [727.154, 750.636, 756.418];
  place(v(a, 274.445, 12.645), X, () =>
    slatePitch(
      b - a,
      6.845,
      4.31,
      0,
      0,
      frontLights.map((x) => x - a),
      true,
    ),
  );
  place(v(b, 288.135, 12.645), X.scale(-1), () =>
    slatePitch(
      b - a,
      6.845,
      4.31,
      0,
      0,
      gardenLights.map((x) => b - x),
      true,
    ),
  );
  B(a, 274.469, 12.406, b, 288.131, 12.637, lead);
  rod(v(a, 281.29, 16.96), v(b, 281.29, 16.96), 0.119, copper);
  // Read the individual stack centres against the 2022 and 2024
  // orthos. One is tight to the chapel, two stand on the returns of
  // the gatehouse, and the short stack at the elbow runs east-west.
  const pitch = (x, y) =>
    Math.max(
      16.955 - (Math.abs(y - 281.29) * 4.31) / 6.845,
      Math.abs(x - centre) <= 5.156 ? 20.115 - (Math.abs(x - centre) * 5.55) / 5.156 : 0,
      Math.abs(x - 743.697) <= 4.212 ? 17.519 - (Math.abs(x - 743.697) * 4.101) / 4.212 : 0,
      Math.abs(x - 688.512) <= 4.212 ? 17.519 - (Math.abs(x - 688.512) * 4.101) / 4.212 : 0,
    );
  chimney(683.116, 278.856, 17.951, pitch);
  chimney(710.657, 275.579, 17.209, pitch);
  chimney(725.597, 277.672, 18.363, pitch);
  chimney(740.19, 278.127, 17.855, pitch);
  chimney(720.927, 286.024, 17.477, pitch);
  chimney(741.489, 286.109, 17.909, pitch, Y);
  chimney(750.361, 283.527, 17.898, pitch);
}
export function hoskin() {
  place(v(centre, front), X, central);
  passage();
  battlement(705.18, 710.911, 273.76);
  battlement(721.006, 726.38, 273.424);
  outer(688.512, 272.996, true);
  outer(743.697, 272.549, false);
  range(681.456, 684.396, 274.11, false);
  range(692.61, 705.202, 274.546, true);
  range(726.22, 739.591, 274.427, true);
  range(747.832, 759.576, 274.692, false);
  slates();
  // The copper drum presents a flat louvred bay to Hoskin. Its ribs
  // are offset by half a facet from the octagonal corner turrets.
  place(v(centre, 279.814), v(Math.cos(Math.PI / 8), Math.sin(Math.PI / 8)), () =>
    lantern(0, 0, 30.598, 1.816, true),
  );
  lantern(688.525, 280.911, 23.951, 1.626, false);
  lantern(743.667, 280.864, 23.986, 1.648, false);
  place(v(759.757, 274.643), Y, () => {
    range(0, 13.833, 0, false);
  });
  place(v(759.649, 281.29), Y, () => gable(6.86, 12.625, 16.959, 1.174));
  place(v(759.739, 288.799), X.scale(-1), () => range(0, 16.911, 0, false));
}
