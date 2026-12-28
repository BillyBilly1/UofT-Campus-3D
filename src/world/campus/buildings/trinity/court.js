import { centre, base, northStair, northTreads } from '../../../../simulation/campus/trinity.js';
import {
  B,
  v,
  X,
  Y,
  Z,
  place,
  rod,
  pole,
  ash,
  light,
  bed,
  grey,
  dark,
  lead,
  oak,
  iron,
  copper,
  patina,
  slate,
  sides,
  opening as o,
  elevation,
  arch,
  spandrel,
  stonework,
  turn,
  chain,
  along,
  quad,
  cut,
  tau,
} from './stone.js';
import { arms } from './porch.js';
import { gable, pinnacle, drain, chimney } from './skyline.js';
import { hip } from './pitched.js';
import { diningHall } from './dining.js';
import { serviceWing } from './service.js';
import { northRange, courtStairs } from './north.js';
import { trinityWestCourt, trinityWestReturns } from '../trinity-return.js';

// From the north lawn the exit has a lintel, a low green coping and
// polychrome shield. The two south-front turrets do not repeat here.
function southReturn() {
  const openings = [
    o(0, 1.781, 0.072, 4.51, 0),
    o(0, 2.116, 5.399, 8.428, 6, 'hall'),
    o(0, 1.974, 10.072, 12.094, 5),
  ];
  for (const s of sides) {
    openings.push(
      o(3.491 * s, 0.746, 1.537, 3.685),
      o(3.463 * s, 0.741, 5.349, 7.672),
      o(3.46 * s, 0.661, 10.061, 11.907),
    );
    B(4.93 * s, 0, 0.072, 5.146 * s, 4.28, 14.571, grey);
    B(4.748 * s, -0.298, 0.062, 5.172 * s, 0.142, 15.617, grey);
    for (const z of [0.618, 4.419, 9.332, 14.827, 15.339])
      B(4.673 * s, -0.346, z, 5.236 * s, 0.168, z + 0.147, bed);
    pinnacle(s * 4.934, -0.064, 15.334, 1.393);
    B(1.86 * s, -0.234, 0.081, 2.104 * s, 1.931, 4.835, grey);
    for (const [z, h, r, R] of [
      [0.111, 0.392, 0.336, 0.337],
      [0.392, 0.596, 0.325, 0.239],
      [0.599, 3.996, 0.239, 0.221],
      [3.996, 4.17, 0.257, 0.34],
    ])
      turn(1.748 * s, -0.561, z, h, r, R, ash, 12);
    B(1.514 * s, -0.438, 0.123, 2.069 * s, 0.11, 4.161, bed);
    B(1.312 * s, -0.521, 0.126, 1.568 * s, 0.081, 3.376, ash);
    B(1.243 * s, 0.004, 0.129, 1.416 * s, 0.213, 3.279, oak);
  }
  elevation(-5.109, 5.109, 0.066, 14.567, 926, openings);
  // The glazed screen stands inside the vault. Its hood and carved
  // stops face the garden across the short outer reveal.
  for (const s of sides) {
    B(s * 1.332, -0.475, 3.213, s * 1.846, 0.621, 4.527, ash);
    for (let j = 0; j < 11; j++) {
      const z = 0.189 + j * 0.288;
      B(s * 1.377, -0.497, z, s * 1.594, -0.114, z + 0.279, j % 3 === 0 ? light : ash);
    }
    B(s * 1.353, -0.588, 0.169, s * 1.43, -0.471, 3.324, bed);
    B(s * 1.266, -0.632, 3.239, s * 1.619, -0.381, 3.344, light);
    for (let k = 1; k < 9; k++) {
      const angle = (k * Math.PI) / 18;
      const pt = (r) =>
        v(s * r * Math.sin(angle), -0.624, 3.309 + (r - 0.678) * Math.cos(angle) * (1 - 0.28 * Math.sin(angle)));
      rod(pt(1.378), pt(1.537), 0.009, bed, 4);
    }
    for (const z of [4.066, 4.203, 4.486]) B(1.569 * s, -0.704, z, 1.962 * s, -0.19, z + 0.051, bed);
    for (let i = 0; i < 5; i++) {
      const x = 0.407 + i * 0.318;
      B(s * (x - 0.082), -0.819, 4.438, s * (x + 0.082), -0.685, 4.593, bed);
      B(s * (x - 0.09), -0.881, 4.552, s * (x + 0.09), -0.634, 4.594, light);
    }
  }
  spandrel(0, -0.484, 3.313, 1.337, 0.649, 4.513, 1.325, ash);
  arch(0, -0.661, 3.309, 1.426, 0.748, 0.082, 0.218, bed, 22);
  arch(0, -0.677, 3.309, 1.498, 0.82, 0.031, 0.192, light, 22);
  arch(0, -0.594, 3.309, 1.314, 0.636, 0.124, 0.211, light, 20);
  B(-2.067, -0.769, 4.128, 2.067, 0.481, 4.672, ash);
  B(-2.238, -0.859, 4.584, 2.238, 0.51, 4.741, bed);
  B(-5.326, -0.797, 4.737, 5.326, 0.176, 4.863, patina);
  B(-2.341, -0.925, 4.768, 2.341, 0.18, 4.921, copper);
  arms(0, -0.82, 5.321, 0.414, patina);
  for (const s of sides) {
    B(1.264 * s, -0.423, 5.018, 1.421 * s, -0.216, 8.645, bed);
  }
  B(-2.313, -0.342, 12.172, 2.313, 0.081, 12.657, grey);
  B(-2.382, -0.448, 12.656, 2.382, 0.107, 12.769, copper);
}
function residence(w, n, seed, outer = false) {
  const lights = [],
    pitch = w / n;
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * pitch,
      r = Math.min(1.008, pitch * 0.239);
    for (let j = 0; j < 3; j++)
      lights.push(o(x, r, 1.408 + j * 3.543, 3.35 + j * 3.543, 2, outer ? 'small' : 'plain'));
  }
  elevation(0, w, 0.084, 12.739, seed, lights, true);
  for (const z of [0.423, 1.133, 12.303]) B(-0.012, -0.157, z, w + 0.012, 0.326, z + 0.13, bed);
  B(-0.018, -0.273, 12.496, w + 0.018, 0.612, 12.701, patina);
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) * pitch;
    for (let k = 0; k < 4; k++) {
      const x = u + (pitch * (k - 1.5)) / 4;
      B(x - 0.084, -0.234, 12.114, x + 0.084, -0.036, 12.312, bed);
      B(x - 0.111, -0.266, 12.267, x + 0.111, -0.026, 12.356, dark);
    }
  }
  for (let u = 0.481; u < w; u += pitch * 4) drain(u, 0, 12.651);
}
function passageGate(w, outer) {
  elevation(-w, w, 0.065, 15.94, 683, [
    o(0, 1.788, 0.066, 4.507, 0),
    o(-1.68, 0.795, 5.602, 7.555),
    o(1.68, 0.795, 5.602, 7.555),
    o(0, 1.921, 9.74, 13.32, 4, 'hall'),
  ]);
  for (const s of sides) {
    B(s * 1.574, -0.183, 0.088, s * 1.924, 0.637, 3.271, ash);
    B(s * (w - 0.154), -0.542, 0.078, s * (w + 0.173), 0.344, 14.747, grey);
    for (const z of [0.36, 1.84, 7.573, 11.069, 14.66])
      B(s * (w - 0.208), -0.613, z, s * (w + 0.226), 0.36, z + 0.141, bed);
    pinnacle(s * w, -0.227, 14.755, 1.374);
  }
  spandrel(0, -0.114, 3.246, 1.58, 0.887, 4.606, 0.727, grey);
  arch(0, -0.246, 3.246, 1.556, 0.868, 0.193, 0.334, ash);
  B(-1.934, -0.282, 4.311, 1.934, 0.358, 4.5, light);
  B(-w, -0.212, 15.771, w, 0.661, 15.979, bed);
  arms(0, -0.162, 5.016, 0.29, outer ? bed : ash);
  for (let j = -3; j <= 3; j++) B(j * 1.042 - 0.288, -0.201, 15.969, j * 1.042 + 0.288, 0.426, 16.421, grey);
}
function northEntry() {
  // Two landings and a dark, recessed door beneath the vertical window.
  const { door, half, rise } = northStair;
  for (let i = 0; i < northTreads.length; i++) {
    const a = northTreads[i] - door,
      b = (northTreads[i + 1] ?? door) - door,
      z = base + (i + 1) * rise;
    B(-half, a, 0.071, half, b, z - 0.037, bed);
    for (let j = -1; j <= 1; j++) {
      const x = (j * half * 2) / 3;
      B(x - half / 3 + 0.003, a - 0.014, z - 0.048, x + half / 3 - 0.003, b, z, ash);
    }
    for (const s of sides) {
      B(s * half, a, 0.091, s * (half + 0.289), b, z + 0.411, grey);
      B(s * (half - 0.017), a - 0.018, z + 0.407, s * (half + 0.314), b, z + 0.498, bed);
    }
  }
}
export function court() {
  trinityWestCourt();
  // Back the retained west attic from beyond its surveyed glass plane.
  place(v(697.341, 288.029), X.scale(-1), () => gable(4.392, 14.261, 18.57, 6.846));
  trinityWestReturns();
  place(v(centre, 291.088), X.scale(-1), southReturn);
  const wall = (x, y, u, w, n, key, ext = false) => place(v(x, y), u, () => residence(w, n, key, ext));
  wall(731.126, 289.534, X.scale(-1), 10.206, 3, 342);
  serviceWing();
  // The separate east hips die against the masonry of the gate.
  // Each face has its own window centres, measured from the atrium
  // and the park, independent of the bays on the floors below.
  hip(
    737.632,
    305.835,
    Y,
    40.41,
    14.226,
    12.774,
    17.249,
    5.641,
    [290.372, 293.847, 301.056, 305.649, 310.214, 314.732, 319.188],
    [290.395, 293.89, 301.037, 305.617, 310.193, 314.715, 319.386],
  );
  hip(737.632, 338.724, Y, 25.368, 14.226, 12.774, 17.249, 5.641, [333.829, 339.362], [333.716, 339.483]);
  northRange();
  courtStairs();
  diningHall();
  wall(690.049, 287.541, Y, 7.616, 2, 25);
  wall(730.376, 322.233, Y.scale(-1), 32.856, 8, 429);
  wall(730.462, 343.298, Y.scale(-1), 13.546, 4, 822);
  place(v(northStair.x, northStair.door), X, northEntry);
  wall(718.48, 342.933, X, 12.97, 4, 317);
  wall(688.261, 356.521, X.scale(-1), 22.411, 6, 61, true);
  wall(747.111, 356.957, X.scale(-1), 33.86, 9, 63, true);
  wall(665.721, 356.488, Y.scale(-1), 49.938, 13, 199, true);
  wall(744.917, 288.309, Y, 33.932, 8, 411, true);
  wall(744.874, 329.79, Y, 14.941, 4, 1141, true);
  place(v(730.296, 326.006), Y.scale(-1), () => passageGate(3.835, false));
  place(v(744.954, 326.006), Y, () => passageGate(3.835, true));
  for (const y of [322.164, 329.696]) B(730.296, y, 12.493, 744.967, y + 0.221, 15.964, grey);
  B(730.282, 322.163, 15.77, 744.947, 329.927, 16.086, lead);
  // Cap both returns of the gate tower over the two slopes. The
  // previous square shoulder projected into the nearest dormer.
  for (const s of sides) {
    const a = 326.044 + s * 3.783;
    B(730.282, a - 0.143, 15.919, 744.971, a + 0.142, 16.193, bed);
    for (let j = 0; j < 14; j++) {
      const x = 730.637 + 1.076 * j;
      B(x - 0.278, a - 0.137, 16.183, x + 0.278, a + 0.139, 16.397, grey);
      B(x - 0.312, a - 0.16, 16.389, x + 0.312, a + 0.161, 16.453, bed);
    }
  }
  for (const s of sides) {
    const y = 326.011 + s * 1.607;
    B(730.588, y, 0.042, 744.846, y + s * 0.344, 4.816, grey);
    B(730.588, y - 0.044, 0.411, 744.846, y + 0.044, 0.568, ash);
    for (const x of [732.189, 736.982, 741.752]) pole(x, y, 0.114, 3.127, 0.158, bed, 8);
  }
  B(730.391, 324.21, 0.063, 745.049, 327.763, 0.17, bed);
  B(730.496, 324.209, 4.214, 744.948, 327.667, 4.804, grey);
  for (const x of [732.189, 736.982, 741.752])
    place(v(x, 326.011), Y, () => arch(0, -0.156, 3.108, 1.511, 1.049, 0.161, 0.321, ash));
  for (const s of sides) {
    place(v(690.217, s === 1 ? 342.883 : 356.965), X.scale(s), () => {
      if (s === 1) {
        for (const t of sides) B(1.672 * t, 0.096, 0.092, 2.219 * t, 1.231, 4.539, grey);
        return;
      }
      // OID 138551 steps away below 4.8 m over the north-west walk.
      // Keep that opening clear and continue both upper floors across it.
      elevation(-2.16, 2.16, 4.509, 12.743, 632 + s, [o(0, 1.124, 5.091, 6.929, 3), o(0, 1.124, 8.519, 10.438, 3)]);
      for (const z of [4.627, 12.263, 12.551]) B(-2.176, -0.17, z, 2.178, 0.42, z + 0.149, z > 12.5 ? patina : bed);
      spandrel(0, -0.056, 2.866, 1.641, 1.581, 4.568, 1.246, grey);
      arch(0, -0.193, 2.866, 1.64, 1.581, 0.228, 0.519, ash);
      arch(0, -0.217, 2.866, 1.596, 1.54, 0.059, 0.256, light);
      for (const t of sides) {
        B(1.62 * t, -0.122, 0.093, 1.905 * t, 1.14, 2.873, ash);
        B(1.904 * t, -0.018, 0.093, 2.16 * t, 1.161, 4.545, grey);
        B(1.583 * t, -0.232, 2.779, 1.986 * t, 0.377, 2.941, bed);
      }
    });
  }
  // Soffit and paired wall returns meet the north lawn.
  B(688.371, 343.119, 4.516, 692.207, 356.916, 4.814, bed);
  for (const s of sides) {
    const x = 690.217 + s * 1.743;
    B(x - 0.111, 343.899, 0.103, x + 0.111, 355.914, 4.61, grey);
    B(x - 0.164, 343.906, 0.168, x + 0.157, 355.902, 0.43, bed);
  }
  for (const y of [345.171, 349.892, 354.683])
    place(v(690.217, y), X, () => {
      arch(0, -0.088, 2.863, 1.566, 1.551, 0.114, 0.199, ash);
      for (const s of sides) pole(1.596 * s, 0, 0.104, 2.894, 0.091, bed, 7);
    });
  // Low return and the square roof ventilator immediately north of
  // the elbow. The two crowns can be seen separately from the court.
  const eastPitch = (x) => 17.249 - (Math.abs(x - 737.632) * 4.475) / 7.113;
  chimney(740.926, 296.458, 17.843, eastPitch, Y);
  const x = 737.632,
    y = 296.644;
  B(x - 0.642, y - 0.651, 16.413, x + 0.642, y + 0.651, 17.759, grey);
  for (let j = 0; j < 4; j++) {
    const axis = [X, Y, X.scale(-1), Y.scale(-1)][j];
    place(v(x, y).add(axis.cross(Z).scale(0.658)), axis, () => {
      for (let i = 0; i < 5; i++) {
        const z = 17.248 + i * 0.086;
        B(-0.483, -0.033, z, 0.483, 0.083, z + 0.081, dark);
        quad(
          v(-0.511, -0.097, z),
          v(0.511, -0.097, z),
          v(0.511, -0.038, z + 0.044),
          v(-0.511, -0.038, z + 0.044),
          patina,
        );
      }
      for (const s of sides) B(s * 0.507, -0.067, 16.933, s * 0.642, 0.038, 17.731, bed);
    });
  }
  B(x - 0.739, y - 0.744, 17.717, x + 0.739, y + 0.744, 17.821, lead);
  B(x - 0.694, y - 0.695, 17.818, x + 0.694, y + 0.695, 17.868, patina);
}
