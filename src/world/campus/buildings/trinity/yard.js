// The 138551 survey has a 21 m blind return next to the chapel. The
// orthos show the cross-ridge, two setbacks and the service aprons.
// The opening rhythm is interpolated from the college's other returns.
import {
  B,
  v,
  X,
  Y,
  Z,
  place,
  rod,
  pole,
  quad,
  M,
  opening as o,
  elevation,
  stonework,
  lead,
  bed,
  copper,
  patina,
  iron,
  grey,
  ash,
  light,
  sides,
  along,
  turn,
  oak,
  lamp,
} from './stone.js';
import { hip } from './pitched.js';
import { chimney, drain } from './skyline.js';
import { flue } from '../flues.js';
const gravel = new M(0x78746e, 0.0213),
  drive = new M(0x87827b, 0.0213);
const seal = new M(0x494746, 0.0213),
  chalk = new M(0xb4aa90, 0.0214);
const curb = new M(0xa7a195, 0.0214),
  slab = new M(0xa6a198, 0.0214);
const folded = new M(0x585d59, 0.42),
  handle = new M(0xb69c68, 0.499);

function masonry(w, n, seed, door = -1) {
  const pitch = w / n,
    holes = [];
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * pitch;
    for (let j = 0; j < 3; j++) {
      const z = 1.419 + j * 3.594;
      if (!j && i === door) holes.push(o(x, 0.814, 0.139, 2.796, 0));
      else
        holes.push(o(x, Math.min(pitch * 0.258, j === 1 ? 0.864 : 0.753), z, z + 1.912, j === 1 ? 3 : 2, 'plain'));
    }
  }
  elevation(0, w, 0.086, 12.69, seed, holes);
  for (const z of [0.384, 1.179, 11.838, 12.348]) {
    const x = (door + 0.5) * pitch;
    if (door >= 0 && z < 3) {
      B(0, -0.088, z, x - 0.837, 0.157, z + 0.103, bed);
      B(x + 0.837, -0.088, z, w, 0.157, z + 0.103, bed);
    } else B(0, -0.102, z, w, 0.191, z + 0.116, z < 1 ? ash : bed);
  }
  for (let x = 0.151; x < w - 0.056; x += 0.721) B(x - 0.067, -0.158, 12.086, x + 0.074, 0.115, 12.349, grey);
  B(-0.036, -0.193, 12.469, w + 0.042, 0.611, 12.637, patina);
  B(-0.051, -0.235, 12.607, w + 0.046, 0.684, 12.707, copper);
  if (door < 0) return;
  const c = (door + 0.5) * pitch;
  place(v(c, 0), X, () => {
    B(-0.813, 0.074, 0.097, 0.813, 0.472, 2.806, oak);
    for (let j = 0; j < 8; j++) {
      const x = -0.671 + j * 0.168;
      B(x, 0.038, 0.198, x + 0.159, 0.078, 2.694, j % 3 ? oak : new M(0x694536, 0.0218));
    }
    for (const s of sides) {
      B(s * 0.697, -0.112, 0.127, s * 0.907, 0.276, 2.771, ash);
      B(s * 0.771, -0.144, 0.218, s * 0.828, 0.016, 2.767, bed);
      for (const z of [0.419, 0.935, 1.446, 1.957, 2.468])
        B(s * 0.731, -0.156, z, s * 0.912, 0.078, z + 0.017, grey);
      B(s * 0.091, -0.041, 1.684, s * 0.544, 0.076, 2.408, lead);
      B(s * 0.279, -0.063, 1.665, s * 0.315, 0.014, 2.395, oak);
      rod(v(s * 0.79, -0.092, 2.48), v(s * 0.79, -0.679, 2.941), 0.033, iron, 5);
    }
    B(-0.951, -0.189, 2.739, 0.951, 0.261, 2.927, ash);
    B(-1.026, -0.817, 2.911, 1.026, 0.114, 3.017, patina);
    B(-1.04, -0.84, 2.911, 1.04, -0.798, 2.981, copper);
    B(-0.167, -0.476, 2.857, 0.167, -0.28, 2.923, lamp);
    B(-0.878, -0.361, 0.115, 0.878, 0.162, 0.211, ash);
    pole(0.563, -0.052, 1.003, 1.403, 0.031, handle, 7);
    for (const z of [1.016, 1.382]) rod(v(0.563, -0.057, z), v(0.563, 0.094, z), 0.026, handle, 6);
  });
}

function link() {
  // Short chapel return, transverse ridge, then the dining hall.
  hip(675.042, 287.847, Y, 10.833, 5.293, 12.714, 15.557, 1.867, [], [286.917]);
  // Stop at the recessed west wall. The short ridge beyond the
  // chimney turns south, leaving the windowed court open to the sky.
  hip(678.48, 293.354, X, 12.161, 5.934, 12.726, 15.538, 0, [682.913], []);
  hip(687.205, 291.31, X, 5.474, 2.538, 12.726, 14.093, 0.962);
  hip(689.626, 291.317, Y, 7.789, 1.103, 12.726, 13.336, 0.42);
  B(687.873, 287.621, 12.523, 689.233, 290.176, 12.719, gravel);
  hip(678.466, 299.997, Y, 11.053, 12.197, 12.718, 16.452, 1.571);
  hip(685.149, 287.261, Y, 7.611, 5.516, 12.712, 15.491, 1.796, [], []);
  hip(682.552, 302.636, X, 8.812, 2.774, 12.729, 14.172, 1.251);
  // One more set of clay pots against the short perpendicular ridge.
  const pitch = (u, t) => 15.538 - (2.812 * Math.abs(t - 293.354)) / 2.967;
  chimney(683.883, 293.443, 16.949, pitch, Y);
  B(676.734, 282.012, 12.083, 682.556, 290.436, 12.674, gravel);
  B(682.408, 288.104, 12.129, 687.976, 290.452, 12.672, gravel);
  B(682.119, 283.64, 12.664, 682.553, 289.736, 12.899, lead);
  for (let j = 0; j < 5; j++) B(677.152, 284.076 + j * 1.075, 12.671, 682.351, 284.093 + j * 1.075, 12.691, seal);
  // A slate eave and return meet the southwest wall, clear of the
  // splayed window openings against the chapel transept.
  place(v(672.656, 304.016), Y.scale(-1), () => {
    masonry(21.391, 6, 831, 1);
    for (const x of [0.102, 7.136, 14.254, 21.246]) drain(x, 0, 12.628);
  });
  place(v(669.563, 303.932), X, () => masonry(3.343, 1, 842));
  place(v(669.572, 306.697), Y.scale(-1), () => masonry(2.757, 1, 853));
  place(v(665.688, 306.539), X, () => masonry(3.896, 1, 869));
  place(v(672.731, 282.78), X.scale(-1), () => stonework(0, 1.672, 0.089, 12.682, 872, [], true, 0.467));
  B(670.942, 282.471, 12.074, 673.437, 283.152, 12.707, lead);
  // Copper-jacketed duct boot on the low stepped roof below the hall.
  pole(671.229, 305.221, 12.683, 12.941, 0.422, lead, 10);
  turn(671.229, 305.221, 12.938, 13.375, 0.374, 0.199, patina, 10);
  flue(671.229, 305.221, 13.346, 0.604, 0.154, { metal: true, material: folded });
}

// Keep the service apron flush with the 0.16 m walk. The far edge
// follows the flanking walk and leaves both approaches unobstructed.
function paving() {
  const top = 0.163;
  for (const [x, y, a, b] of [
    [654.156, 305.17, 665.963, 344.73],
    [665.901, 298.963, 672.966, 306.814],
    [660.173, 298.976, 665.94, 305.206],
  ])
    B(x, y, 0.076, a, b, top, drive);
  function pour(x, y, w, d, n, m) {
    B(x, y, 0.125, x + w, y + d, 0.169, seal);
    for (let j = 0; j < m; j++)
      for (let k = 0; k < n; k++) {
        const a = x + (k * w) / n,
          b = y + (j * d) / m;
        B(
          a + 0.014,
          b + 0.014,
          0.167,
          a + w / n - 0.014,
          b + d / m - 0.014,
          0.188,
          (j + k) % 3 === 1 ? curb : slab,
        );
      }
  }
  pour(656.468, 324.921, 9.242, 3.812, 4, 2);
  pour(656.468, 336.561, 9.242, 3.717, 4, 2);
  pour(665.804, 301.27, 6.736, 2.632, 4, 1);
  pour(670.621, 296.271, 2.149, 4.985, 1, 3);
  for (let j = 0; j < 10; j++) {
    const y = 305.339 + j * 3.915;
    B(653.982, y, 0.083, 654.225, y + 3.888, 0.218, curb);
    B(654.187, y + 0.025, 0.092, 654.506, y + 3.89, 0.174, slab);
  }
  for (let j = 0; j < 3; j++) {
    const x = 657.29 + j * 2.933;
    B(x, 319.42, top, x + 0.078, 324.889, top + 0.012, chalk);
    for (let k = 0; k < 3; k++) {
      const y = 320.06 + 0.344 * k;
      B(x, y, top + 0.009, x + 0.078, y + 0.023, top + 0.014, gravel);
    }
  }
  for (const y of [324.651, 340.454]) {
    B(658.482, y - 0.108, top, 660.855, y + 0.139, 0.181, iron);
    for (let j = 0; j < 34; j++)
      B(658.492 + j * 0.069, y - 0.106, 0.178, 658.521 + j * 0.069, y + 0.139, 0.197, folded);
  }
  // Joints and isolated patches from the service runs.
  B(661.891, 308.495, top - 0.006, 662.482, 319.701, top + 0.009, gravel);
  B(658.761, 308.504, top - 0.003, 661.971, 309.313, top + 0.009, gravel);
  pole(661.053, 313.424, 0.147, 0.178, 0.492, rolledCast, 16);
  pole(661.053, 313.424, 0.169, 0.184, 0.418, iron, 16);
  for (let i = -3; i < 4; i++) {
    const a = 0.064 * i;
    B(660.777, 313.404 + a, 0.181, 661.322, 313.422 + a, 0.193, folded);
  }
}
const rolledCast = new M(0x4d4b48, 0.38);

export function westYard() {
  link();
  paving();
}
