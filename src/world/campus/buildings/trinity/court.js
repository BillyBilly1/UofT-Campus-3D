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
import { gable, pinnacle, drain, dormer, chimney } from './skyline.js';
import { quarryHip } from '../trail-stone.js';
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
    B(1.221 * s, 0.222, 0.153, 1.353 * s, 1.426, 3.097, oak);
    for (const j of [0, 1, 2]) B(1.211 * s, 0.251, 0.309 + j * 0.928, 1.26 * s, 1.397, 0.398 + j * 0.928, iron);
  }
  elevation(-5.109, 5.109, 0.066, 14.567, 926, openings);
  spandrel(0, -0.484, 3.313, 1.337, 0.649, 4.513, 1.325, ash);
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
    if (i % 2 === 0) dormer(x, 0.716);
  }
  elevation(0, w, 0.084, 12.739, seed, lights, true);
  for (const z of [0.423, 1.133, 12.303]) B(-0.012, -0.157, z, w + 0.012, 0.326, z + 0.13, bed);
  B(-0.018, -0.273, 12.496, w + 0.018, 0.612, 12.701, patina);
  for (let i = 0; i < n; i++) {
    const u = (i+0.5)*pitch;
    for (let k = 0; k < 4; k++) {
      const x = u + pitch*(k-1.5)/4;
      B(x-0.084,-0.234,12.114,x+0.084,-0.036,12.312,bed);
      B(x-0.111,-0.266,12.267,x+0.111,-0.026,12.356,dark);
    }
  }
  for (let u = 0.481; u < w; u += pitch * 4) drain(u, 0, 12.651);
}
function strachan() {
  const lights = [];
  for (let i = 0; i < 6; i++) {
    const x = 2.17 + 4.553 * i;
    lights.push(o(x, 1.567, 4.092, 10.683, 4, 'hall'));
    for (let j = 0; j < 2; j++) {
      const a = x - 2.241;
      B(a - 0.223, -0.498 + j * 0.176, 0.126 + j * 7.284, a + 0.223, 0.134, 7.416 + j * 5.341, grey);
      B(a - 0.274, -0.573 + j * 0.173, 7.266 + j * 5.161, a + 0.274, 0.161, 7.429 + j * 5.161, ash);
    }
    for (let j = 0; j < 10; j++) {
      const a = x - 2.251 + j * 0.447;
      turn(a, -0.841, 1.762, 2.22, 0.079, 0.108, ash, 6);
      turn(a, -0.841, 2.22, 2.674, 0.116, 0.063, ash, 6);
    }
  }
  elevation(0, 27.396, 0.099, 12.731, 922, lights);
  B(0, -0.911, 0.085, 27.39, 0.131, 1.72, grey);
  B(0, -1.036, 1.617, 27.39, 0.096, 1.798, bed);
  B(0, -1.019, 2.634, 27.39, -0.661, 2.768, ash);
  B(0, -0.39, 12.529, 27.39, 0.661, 12.768, patina);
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
  for (const z of [4.026, 6.109, 8.043, 10.213]) {
    B(-2.114, -0.221, z, 2.114, 0.15, z + 0.141, light);
    B(-2.119, -0.229, z - 0.061, 2.119, -0.113, z, bed);
  }
  for (const x of [-1.222, -0.406, 0.406, 1.222]) B(x - 0.067, -0.183, 3.851, x + 0.067, 0.12, 12.291, ash);
  for (const s of sides) {
    const x = 3.724 * s;
    place(v(x, -0.105), X, () => {
      gable(1.676, 12.695, 14.581, 3.394);
      for (let i = -1; i <= 1; i++) {
        const u = i * 0.259;
        B(u - 0.117, -0.117, 12.951, u + 0.117, 0.036, 13.648, dark);
        B(u - 0.023, -0.132, 12.972, u + 0.023, 0.043, 13.639, lead);
      }
      for (const z of [12.857, 13.642]) B(-0.489, -0.167, z, 0.489, 0.103, z + 0.101, bed);
    });
  }
  const openings = [o(0, 1.98, 0.12, 3.726, 0), o(0, 2.029, 4.086, 12.169, 5, 'hall')];
  elevation(-2.67, 2.67, 0.081, 12.741, 832, openings);
  for (const s of sides) {
    B(1.969 * s, -0.336, 0.082, 2.381 * s, 0.451, 12.704, ash);
    B(0.943 * s, -0.03, 0.128, 1.975 * s, 0.16, 3.819, oak);
    B(0.099 * s, -0.073, 0.132, 0.929 * s, 0.114, 3.794, oak);
    B(0.953 * s, -0.223, 0.101, 1.078 * s, 0.411, 3.791, bed);
    for (const u of [0.516, 1.517]) {
      B((u - 0.309) * s, -0.089, 1.11, (u + 0.309) * s, -0.043, 3.377, dark);
      for (const q of [1.953, 2.672]) B((u - 0.339) * s, -0.117, q, (u + 0.339) * s, -0.069, q + 0.057, oak);
    }
  }
  B(-2.377, -0.281, 3.671, 2.377, 0.22, 4.054, bed);
  B(-2.54, -0.311, 12.276, 2.54, 0.331, 12.741, ash);
  B(-2.634, -0.393, 12.65, 2.634, 0.451, 12.834, patina);
}
export function court() {
  trinityWestCourt();
  // Back the retained west attic from beyond its surveyed glass plane.
  place(v(697.341, 288.029), X.scale(-1), () => gable(4.392, 14.261, 18.57, 6.846));
  trinityWestReturns();
  place(v(centre, 291.088), X.scale(-1), southReturn);
  const wall = (x, y, u, w, n, key, ext = false) => place(v(x, y), u, () => residence(w, n, key, ext));
  wall(731.126, 289.534, X.scale(-1), 10.206, 3, 342);
  place(v(680.413, 317.614), Y, () => quarryHip(0, 0, 64.291, 17.911, 12.728, 17.541, 7.913, slate));
  // Two hip ends run down behind the gate parapet. A single ridge
  // would emerge through the lead deck, splitting the flat roof in two.
  for (const [a, b] of [
    [285.63, 326.04],
    [326.04, 351.408],
  ]) {
    place(v(737.632, (a + b) / 2), Y, () => quarryHip(0, 0, b - a, 14.226, 12.774, 17.249, 5.641, slate));
  }
  quarryHip(706.752, 350.013, 81.271, 12.491, 12.613, 17.773, 7.052, slate);
  place(v(690.014, 303.533), Y, strachan);
  wall(690.049, 287.541, Y, 7.616, 2, 25);
  wall(730.376, 322.233, Y.scale(-1), 32.856, 8, 429);
  wall(730.462, 343.298, Y.scale(-1), 13.546, 4, 822);
  wall(692.38, 342.876, X, 20.871, 6, 37);
  place(v(northStair.x, northStair.door), X, northEntry);
  wall(718.48, 342.933, X, 12.97, 4, 317);
  wall(688.261, 356.521, X.scale(-1), 22.411, 6, 61, true);
  wall(747.111, 356.957, X.scale(-1), 55.019, 15, 63, true);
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
  // The projecting bay and two returns at the north end of Strachan.
  place(v(690.261, 331.067), Y, () => {
    elevation(0, 9.475, 0.067, 12.734, 114, [
      o(2.21, 1.127, 4.12, 9.962, 3, 'hall'),
      o(6.521, 1.207, 4.08, 9.961, 3, 'hall'),
    ]);
    B(0, -0.334, 12.397, 9.524, 0.624, 12.777, patina);
  });
  place(v(692.787, 332.93), X.scale(-1), () => {
    elevation(0, 2.787, 0.136, 13.441, 14, [o(1.38, 0.711, 4.257, 10.136, 2, 'hall')]);
    B(-0.09, -0.326, 13.417, 2.88, 0.41, 13.564, bed);
  });
  place(v(692.779, 329.89), Y, () => {
    elevation(0, 3.039, 0.126, 13.446, 995, [o(1.525, 0.822, 4.238, 10.15, 2, 'hall')]);
    B(-0.084, -0.329, 13.386, 3.192, 3.312, 13.586, bed);
  });
  for (const s of sides) {
    place(v(690.217, s === 1 ? 342.883 : 356.965), X.scale(s), () => {
      // OID 138551 steps away below 4.8 m over the north-west walk.
      // Keep that opening clear and continue both upper floors across it.
      elevation(-2.16, 2.16, 4.509, 12.743, 632 + s, [
        o(0, 1.124, 5.091, 6.929, 3),
        o(0, 1.124, 8.519, 10.438, 3),
      ]);
      for (const z of [4.627, 12.263, 12.551])
        B(-2.176, -0.17, z, 2.178, 0.42, z + 0.149, z > 12.5 ? patina : bed);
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
  for (const x of [676.03, 690.455, 712.539, 725.211, 742.232]) chimney(x, 351.27, 18.253);
}
