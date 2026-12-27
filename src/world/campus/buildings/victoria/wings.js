// Individual walls follow 139269–73. The southwest corner is chamfered
// through two storeys. Only the upper triple arches reach the square
// corners, supported on the corbel courses at each end.
import { flue, flashing } from '../flues.js';
import {
  B,
  v,
  X,
  M,
  pair,
  tri,
  quad,
  rod,
  pole,
  panel,
  span,
  rock,
  buff,
  red,
  edge,
  lead,
  slate,
  row,
  stone,
  frieze,
  belt,
  gable,
  ink,
  frame,
  shadow,
} from './stone.js';
import { place } from '../design.js';
import { pinnacle } from './towers.js';
import { entrance } from './portal.js';
const eave = 17.5;
function base(w, lights, detail = true) {
  row(
    w,
    -0.066,
    6.37,
    lights.map(([x, r, n]) => [x, r, 2.152, 5.254, n]),
    rock,
    detail,
  );
  for (const [x, r] of lights)
    if (r > 2.17) {
      B(x - 0.811, -0.094, 0.265, x + 0.811, 0.009, 1.047, red);
      panel(x - 0.69, x + 0.69, -0.111, 0.392, 0.931, ink);
      for (let i = 0; i < 10; i++) B(x - 0.656 + i * 0.145, -0.15, 0.389, x - 0.632 + i * 0.145, -0.104, 0.942, frame);
    }
  for (const j of [1.397, 6.298]) belt(w, j);
}
function centre(w, lights, detail = true) {
  row(
    w,
    6.37,
    11.411,
    lights.map(([x, r, n]) => [x, r, 7.351, 10.593, n, 0, true]),
    buff,
    detail,
  );
  belt(w, 11.321, 0.233);
}
function triple(w) {
  const x = w * 0.5;
  row(
    w,
    11.412,
    eave,
    [-1, 0, 1].map((j) => [x + j * 2.228, 1.88, 12.337, 15.51, 1, 0.966, false, 0.342]),
  );
  belt(w, 12.217, 0.171);
  for (let j = -1; j <= 1; j++) B(x + j * 2.228 - 1.075, -0.282, 15.261, x + j * 2.228 + 1.075, 0.11, 15.427, red);
}
function eastLight(w) {
  const x = w * 0.5;
  row(w, 11.411, eave, [[x, 6.732, 12.275, 14.082, 3, 3.135, false, 0.56]]);
  for (const s of [-1, 0, 1]) frieze(x + s * 2.264, 2.278, 11.47);
}
function halfRound(w, z = 11.411, h = eave, width = 3.86, detail = true) {
  const r = width * 0.5,
    x = w * 0.5;
  row(w, z, h, [[x, width, z + 0.863, h - r - 0.623, 2, r, false, 0.417]], buff, detail);
  frieze(x, width + 0.58, z + 0.081);
  for (const s of pair) {
    const a = x + s * (r + 0.23);
    pole(a, -0.084, z - 0.021, h - r - 0.6, 0.133, red, 8);
    pole(a, -0.087, h - r - 0.892, h - r - 0.604, 0.181, edge, 8);
  }
}
function dormer(x, w, roof, projection = 1.237) {
  place(v(x - w / 2, -projection), X, () => {
    halfRound(w, 12.413, 18.031, Math.min(3.714, w * 0.574), false);
    B(-0.12, -0.204, 12.146, w + 0.122, projection + 0.152, 12.462, red);
    for (const a of [0, w]) B(a - 0.076, -0.034, 12.335, a + 0.077, projection + 0.108, 17.541, buff);
    for (let j = 0; j < 12; j++) B((j * w) / 12, -0.074, 11.971, (j * w) / 12 + 0.146, projection + 0.036, 12.196, red);
    gable(w * 0.5, w + 0.046, 18.021, roof, 5.57, 0, false);
  });
}
function cornerBracket(x, side) {
  for (let i = 0; i < 6; i++) {
    const d = (6 - i) * 0.22;
    const h = 9.806 + i * 0.252;
    B(x + d * side, 0.338 + d * 0.349, h, x + 2.303 * side, 2.351, h + 0.265, rock);
    B(x + d * side - 0.022, 0.293 + d * 0.346, h + 0.201, x + 2.22 * side, 2.353, h + 0.265, edge);
  }
}
export function lawn() {
  // The west bay has a square cap above a five-sided base.
  const chamfers = [
    [[1030.86, 374.127], [1033.224, 371.716], 1, 1.987],
    [[1033.224, 371.716], [1037.894, 371.569], 2, 3.174],
    [[1037.894, 371.569], [1040.102, 373.935], 1, 1.928],
  ];
  for (const [a, b, n, total] of chamfers)
    span(a, b, (w) => {
      base(w, [[w * 0.5, total, n]]);
      centre(w, [[w * 0.5, total, n]]);
    });
  span([1030.786, 371.773], [1040.054, 371.492], (w) => {
    triple(w);
    gable(w / 2, w + 0.088, eave, 22.286, 8.366, 3, true);
    B(-0.085, -0.124, 11.239, w + 0.09, 2.846, 11.443, red);
    B(-0.082, -0.139, 11.441, w + 0.082, 2.349, 11.567, edge);
    for (const s of pair) {
      const x = s < 0 ? 0.08 : w - 0.08;
      cornerBracket(x, s < 0 ? 1 : -1);
      pinnacle(x, -0.187, 11.569, 18.82, 0.434);
    }
  });
  span([1040.054, 371.492], [1040.102, 373.935], (w) => stone(0, w, 11.365, eave, buff));
  // Small paired windows under the chimney abut the centre gable.
  span([1040.102, 373.935], [1046.61, 373.837], (w) => {
    base(w, [[w * 0.473, 3.212, 2]]);
    centre(w, [[w * 0.473, 3.319, 2]]);
    row(w, 11.411, eave, [
      [1.211, 0.802, 12.67, 13.98],
      [2.911, 1.182, 12.67, 14.492, 1, 0.65],
      [4.578, 0.797, 12.67, 13.98],
    ]);
    gable(w * 0.512, w + 0.197, eave, 22.378, 6.042);
    pinnacle(w - 0.711, -0.121, 10.754, 17.836, 0.472);
  });
  span([1046.61, 373.837], [1055.509, 373.798], (w) => {
    centre(w, [[4.724, 4.971, 3]]);
    halfRound(w, 11.411, eave, 4.027);
    gable(w * 0.5, w + 0.031, eave, 21.374, 7.6);
  });
  entrance();
  span([1062.182, 371.922], [1065.052, 371.794], (w) => stone(0, w, -0.076, 7.145, rock));
  span([1065.052, 371.794], [1065.068, 373.623], (w) => stone(0, w, -0.064, 7.092, rock));
  span([1063.582, 373.573], [1074.001, 373.943], (w) => {
    base(w, [
      [3.667, 2.659, 2],
      [7.251, 2.745, 2],
    ]);
    centre(w, [[w * 0.5, 6.781, 3]]);
    eastLight(w);
    gable(w * 0.5, w + 0.122, eave, 22.587, 7.78, 3, true);
    pinnacle(w - 0.086, -0.094, 10.817, 18.934, 0.453);
  });
}

function cap(w) {
  belt(w, eave - 0.332, 0.19);
  B(-0.074, -0.291, eave - 0.15, w + 0.073, 0.149, eave + 0.092, lead);
  const count = Math.round(w / 0.456);
  for (let i = 0; i < count; i++)
    B((i * w) / count, -0.227, eave - 0.511, (i * w) / count + 0.116, -0.032, eave - 0.277, lead);
}
function upperOblong(w, lights) {
  row(
    w,
    11.411,
    eave,
    lights.map(([x, r, n]) => [x, r, 12.398, 15.822, n]),
    buff,
    false,
  );
  cap(w);
}
export function courtFront() {
  span([1074.001, 373.943], [1073.409, 382.729], (w) => {
    base(w, [[w * 0.537, 4.054, 3]]);
    centre(w, [[w * 0.537, 4.13, 3]]);
    stone(0, w, 11.411, eave, buff);
    cap(w);
    dormer(w * 0.528, 5.533, 20.891, 0.736);
  });
  span([1073.409, 392.031], [1074.092, 404.537], (w) => {
    base(w, [[w * 0.495, 8.166, 5]]);
    centre(w, [[w * 0.495, 7.387, 4]]);
    row(w, 11.411, eave, [[w * 0.5, 7.417, 12.122, 13.932, 3, 3.16, false, 0.514]]);
    frieze(w * 0.5, 7.551, 11.463);
    gable(w * 0.5, w + 0.047, eave, 22.493, 8.31, 3, true);
    pinnacle(w - 0.101, -0.127, 10.793, 18.972, 0.468);
  });
}

export function parkFront() {
  // Garden elevation with a two-storey projecting bay and a continuous
  // stone balustrade. The windows return onto the two oblique cheeks.
  span([1031.584, 405.28], [1031.188, 391.586], (w) => {
    const lights = [
      [3.503, 4.063, 3],
      [10.081, 4.569, 3],
    ];
    base(w, lights, false);
    centre(w, lights, false);
    upperOblong(w, lights);
    dormer(3.408, 5.521, 20.348, 0.436);
    dormer(10.289, 5.622, 20.593, 0.436);
  });
  const bay = [
    [1031.188, 391.586],
    [1029.098, 390.452],
    [1028.898, 385.57],
    [1030.69, 384.341],
  ];
  for (let i = 0; i < 3; i++)
    span(bay[i], bay[i + 1], (w) => {
      const lights = [[w * 0.5, i === 1 ? 3.473 : 1.297, i === 1 ? 2 : 1]];
      base(w, lights);
      centre(w, lights);
      B(-0.061, -0.259, 11.296, w + 0.058, 2.234, 11.515, red);
      for (let j = 0; j < w - 0.035; j += 0.296) {
        pole(j, -0.054, 11.484, 12.262, 0.079, edge, 6);
        pole(j, -0.054, 11.57, 12.061, 0.107, red, 6);
      }
      B(-0.108, -0.245, 12.203, w + 0.111, 0.131, 12.426, red);
    });
  span([1031.188, 391.586], [1030.69, 384.341], (w) => {
    row(w, 11.411, eave, [[w * 0.5, w * 0.637, 12.597, 15.106, 3, 1.92]], buff, false);
    gable(w * 0.5, w, eave, 21.719, 7.553, 3);
  });
  span([1030.69, 384.341], [1030.86, 374.127], (w) => {
    const lights = [
      [2.43, 2.836, 2],
      [7.369, 3.722, 2],
    ];
    base(w, lights);
    centre(w, lights);
    stone(0, w, 11.411, eave, buff, false);
    cap(w);
    dormer(5.559, 5.192, 21.086, 0.418);
  });
  span([1030.86, 374.127], [1030.786, 371.773], (w) => stone(0, w, 11.39, eave, buff));
}
export function serviceFront() {
  span([1074.092, 404.537], [1056.896, 404.64], (w) => {
    const lights = [
      [3.437, 3.658, 2],
      [10.08, 3.838, 2],
      [14.615, 2.454, 2],
    ];
    base(w, lights, false);
    centre(w, lights, false);
    upperOblong(w, lights);
    for (const x of [3.44, 10.082]) dormer(x, 5.143, 20.741, 0.326);
  });
  span([1045.464, 404.64], [1031.584, 405.28], (w) => {
    row(
      w,
      -0.06,
      6.37,
      [
        [2.446, 2.577, 1.87, 5.117, 2],
        [6.909, 2.361, 1.87, 5.117, 2],
        [10.636, 2.03, 0.227, 3.427, 2],
      ],
      rock,
      false,
    );
    B(9.656, 0.169, 0.206, 11.619, 0.232, 2.637, shadow);
    B(9.469, -0.82, 3.591, 11.813, 0.121, 3.726, lead);
    centre(
      w,
      [
        [2.45, 2.856, 2],
        [6.91, 2.534, 2],
        [10.619, 2.623, 2],
      ],
      false,
    );
    upperOblong(w, [
      [2.45, 2.221, 2],
      [6.91, 2.821, 2],
      [10.62, 2.448, 2],
    ]);
    pinnacle(w - 0.117, -0.066, 11.577, 18.497, 0.416);
  });
}

function stack(x, y, w, d, z, h) {
  B(x - w * 0.5, y - d * 0.5, z, x + w * 0.5, y + d * 0.5, h, rock);
  for (const t of [h - 0.464, h - 0.112])
    B(x - w * 0.5 - 0.11, y - d * 0.5 - 0.09, t, x + w * 0.5 + 0.11, y + d * 0.5 + 0.096, t + 0.148, edge);
  // The south stack sits across the 22.378 m gable, above the
  // continuous mansard. Carry the lead apron up both slate returns.
  if (y < 380) {
    const peak = 22.378, ridge = 1043.478, pitch = (peak - eave) / 3.353;
    const height = (u) => peak - Math.abs(u - ridge) * pitch;
    for (const s of pair) {
      const u = x + s * (w * 0.5 + 0.039);
      B(u - 0.041, y - 0.633, height(u) - 0.101, u + 0.041, y + 0.641, height(u) + 0.206, lead);
      for (let j = 0; j < 6; j++) {
        const a = x + (j / 6 - 0.5) * (w + 0.123);
        const t = height(a + w / 12);
        B(a, y + s * 0.545, t - 0.268, a + w / 6 + 0.032, y + s * 0.643, t + 0.328, lead);
      }
    }
  } else flashing(x, y, 20.602, w * 0.5, d * 0.5, lead);
  B(x - w / 2 - 0.051, y - d / 2 - 0.05, h - 0.36, x + w / 2 + 0.051, y + d / 2 + 0.05, h - 0.091, red);
  const n = Math.max(2, Math.round(w / 0.41));
  for (let i = 0; i < n; i++) {
    const u = x + w * ((i + 0.5) / n - 0.5);
    flue(u, y, h + 0.03, 0.412, Math.min(0.172, w * 0.447 / n), { material: red, rim: lead });
  }
}
export function roof() {
  // Municipal massing provides the heights of the low eaves (17.50)
  // and central roof (20.88). The 2024 orthophoto shows a flat centre,
  // with four separately pitched strips and equipment on the west side.
  const inside = [
    [1041.56, 381.44],
    [1068.15, 380.71],
    [1068.06, 398.98],
    [1041.78, 399.08],
  ];
  const outside = [
    [1030.923, 373.93],
    [1073.209, 374.061],
    [1073.276, 404.524],
    [1031.631, 405.19],
  ];
  const roofing = new M(0x807c77, 0.138);
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4,
      a = v(...outside[i], 17.471),
      b = v(...outside[j], 17.471);
    const p = v(...inside[i], 20.879),
      q = v(...inside[j], 20.879);
    quad(a, b, q, p, slate);
    tri(p, q, v(1054.73, 390.12, 20.879), roofing);
    rod(a, p, 0.073, lead, 6);
    rod(p, q, 0.068, lead, 6);
    rod(a, b, 0.084, lead, 7);
  }
  // Close the returns between the four roof planes and the gable corbels.
  B(1030.907, 373.95, 17.397, 1073.408, 404.544, 17.516, slate);
  B(1030.89, 371.813, 17.393, 1039.991, 381.69, 17.534, slate);
  B(1041.06, 373.91, 17.417, 1055.651, 381.51, 17.528, slate);
  stack(1043.274, 376.625, 1.716, 1.124, 17.211, 23.547);
  stack(1040.356, 394.371, 1.46, 1.14, 17.146, 21.883);
  const metal = new M(0xb2aaa2, 0.282);
  for (let i = 0; i < 5; i++) {
    B(1043.64, 384.517 + i * 1.09, 20.874, 1045.472, 385.464 + i * 1.09, 21.875, metal);
    B(1043.57, 384.499 + i * 1.09, 21.839, 1045.544, 385.474 + i * 1.09, 21.941, lead);
  }
  for (const [x, y, w, d] of [
    [1054.58, 387.687, 2.59, 1.743],
    [1058.785, 392.397, 1.41, 3.23],
    [1047.407, 396.732, 1.843, 0.92],
  ]) {
    B(x, y, 20.88, x + w, y + d, 21.62, lead);
    B(x - 0.064, y - 0.063, 21.59, x + w + 0.068, y + d + 0.064, 21.737, metal);
    for (let i = 0; i < 4; i++)
      B(x + 0.112, y - 0.023, 20.99 + i * 0.147, x + w - 0.117, y + 0.073, 21.051 + i * 0.147, metal);
  }
}
