// #164, looking east at 68, 72 and 75 s. Use a separate west datum
// for the three visible setbacks. Roof plant, room and side returns
// are inferred. Lettering recreates the state at the time of filming.
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/chinatown/coordinates.js';
import { B, quad, face, rod } from '../core/geometry.js';
import { place } from '../../campus/buildings/design.js';
import { inscription } from './dundas-inscriptions.js';

const red = new M(0xaa1b2c, 0.223),
  pink = new M(0xc02438, 0.248),
  shadow = new M(0x341e2b),
  rim = new M(0x6b6765, 0.378),
  metal = new M(0xbcb5ad, 0.462),
  dark = new M(0x262126, 0.356),
  glass = new M(0x4e525c, -6.27),
  white = new M(0xfcf0da, 1.096),
  wine = new M(0x631633, 0.248),
  grey = new M(0x696769, 0.288);

function caps(x0, x1, z, y, depth) {
  B(x0 - 0.056, y - 0.052, z, x1 + 0.056, y + depth, z + 0.083, metal);
  B(x0 - 0.032, y - 0.036, z - 0.033, x1 + 0.037, y + 0.018, z, rim);
}
function lettering(t, x, y, z, w, h) {
  inscription(t, x + 0.035, y + 0.019, z - 0.032, w, h, dark, 0.168);
  inscription(t, x, y, z, w, h, white, 0.168);
}
function setBacks() {
  // Four stepped walls above the bank fascia, with real sloped returns.
  B(0.02, 2.246, 4.398, 6.921, 12.48, 7.419, red);
  B(1.667, 1.491, 4.433, 6.929, 2.531, 6.601, shadow);
  for (const [a, b, c, d, y] of [
    [-2.017, 1.79, 4.611, 6.318, 1.68],
    [-0.78, 2.684, 4.54, 5.672, 0.534],
  ]) {
    const p = new V(a, y, c),
      q = new V(b, y, d),
      depth = Y.scale(1.126);
    quad(new V(a, y, 4.442), new V(b, y, 4.442), q, p, pink);
    quad(q, q.add(depth), p.add(depth), p, red);
    face(p, depth, Z.scale(4.442 - c), red);
    face(q, Z.scale(4.442 - d), depth, red);
    quad(p.add(depth), q.add(depth), new V(b, y + 1.126, 4.442), new V(a, y + 1.126, 4.442), red);
    rod(p, q, 0.035, metal, 5);
  }
  for (let i = 0; i < 7; i++) {
    const a = 1.782 + i * 0.709;
    B(a, 1.38, 4.45, a + 0.044, 1.568, 6.654, dark);
    face(new V(a, 1.432, 4.448), X.scale(0.696), Z.scale(2.18), glass);
  }
  B(1.78, 1.296, 6.325, 6.929, 2.479, 7.364, rim);
  for (let j = 0; j < 6; j++)
    B(1.802 + j * 0.845, 1.265, 6.371, 2.632 + j * 0.845, 1.303, 7.351, new M(j % 2 ? 0x9d9187 : 0xaa9f98, 0.32));
  caps(1.755, 6.865, 7.37, 1.288, 1.15);
  B(2.386, 1.153, 6.322, 6.079, 1.331, 7.371, dark);
  B(2.421, 1.101, 6.363, 6.046, 1.164, 7.339, wine);
  inscription('ONTARIO COLLEGE', 3.393, 1.079, 7.085, 1.527, 0.123, white);
  inscription('OF TRADITIONAL CHINESE MEDICINE', 3.393, 1.078, 6.892, 2.464, 0.118, white);
  inscription('安大略中醫學院', 3.371, 1.077, 6.514, 1.91, 0.225, white);
  // Round medallion and its simple relief.
  const p = new V(2.935, 1.057, 6.874);
  rod(p, p.add(Y.scale(0.052)), 0.309, metal, 20);
  rod(p.sub(Y.scale(0.021)), p, 0.281, wine, 20);
  inscription('醫', 2.734, 1.023, 6.703, 0.377, 0.367, white);
  B(2.645, 0.518, 4.87, 6.91, 1.524, 5.671, dark);
  for (let i = 0; i < 13; i++) {
    const z = 4.898 + i * 0.059;
    face(new V(2.668, 0.474, z), X.scale(4.2), new V(0, 0.052, 0.061), i % 4 === 0 ? grey : rim);
  }
  caps(2.644, 6.913, 5.672, 0.515, 0.993);
  B(2.688, 0.411, 4.823, 6.899, 1.478, 4.916, grey);
  for (let x of [3.08, 4.729, 6.316]) {
    B(x, 0.546, 4.444, x + 0.055, 0.61, 4.842, dark);
    rod(new V(x, 0.554, 4.805), new V(x, 1.376, 4.466), 0.026, rim, 7);
  }
  for (let i = 0; i < 3; i++)
    face(
      new V(2.814 + i * 0.093, 0.369, 5.494 - i * 0.126),
      X.scale(0.462 - i * 0.089),
      new V(0.095, 0, -0.082),
      white,
    );
  lettering('B', 3.306, 0.328, 5.04, 0.366, 0.496);
  lettering('BOSS', 3.961, 0.365, 5.037, 1.628, 0.498);
  lettering('KTV', 5.829, 0.363, 5.091, 0.804, 0.284);
}
function tower() {
  B(6.734, 1.661, 0, 13.821, 12.55, 8.432, red);
  B(6.752, 0.441, 0.083, 10.033, 5.863, 11.521, dark);
  B(6.749, 0.011, 0.097, 8.991, 3.809, 11.749, red);
  B(9.483, 0.013, 0.097, 10.014, 3.854, 11.755, pink);
  for (let j = 0; j < 6; j++) {
    const z = 0.116 + 1.931 * j;
    B(6.772, -0.035, z, 8.963, 0.052, z + 1.912, j % 2 ? red : pink);
    if (j < 4) {
      face(new V(9.013, 0.079, z), X.scale(0.478), Z.scale(1.931), glass);
      B(8.989, 0.048, z, 9.527, 0.415, z + 0.069, rim);
    }
  }
  B(8.938, 0.001, 7.82, 9.516, 0.509, 11.768, pink);
  caps(6.756, 10.014, 11.755, 0, 4);
  B(10.018, 0.081, 3.629, 13.817, 5.319, 4.287, dark);
  B(10.026, 0.324, 7.091, 13.802, 3.705, 8.467, dark);
  for (let j = 0; j < 5; j++) {
    const x = 10.022 + 0.755 * j;
    for (const [a, b] of [
      [0.17, 3.642],
      [4.321, 7.098],
    ]) {
      B(x, 0.398, a, x + 0.055, 1.687, b, grey);
      face(new V(x, 0.432, a), X.scale(0.746), Z.scale(b - a), glass);
      B(x, 0.38, a, x + 0.759, 1.656, a + 0.12, dark);
    }
  }
  B(10.058, 0.024, 3.673, 13.786, 0.111, 4.235, wine);
  inscription('安大略中醫學院', 10.862, 0.009, 3.828, 2.203, 0.271, white);
  for (const z of [3.654, 4.219, 7.079, 8.432]) caps(10.023, 13.8, z, 0.086, 1.961);
  // Penthouse ribs and access door on the return.
  for (let j = 0; j < 6; j++) {
    const t = 3.901 + 0.32 * j;
    B(6.723, t, 8.436, 6.939, t + 0.088, 11.433, grey);
  }
  B(10.152, 5.929, 8.43, 12.102, 7.292, 9.402, grey);
  for (let j = 0; j < 11; j++) B(10.127, 5.903, 8.509 + j * 0.072, 12.142, 5.942, 8.549 + j * 0.072, metal);
}
export function collegeCorner() {
  place(new V(15.45, -18.18, 0), Y.scale(-1), () => {
    setBacks();
    tower();
    // Close the former gap behind the west glazing. The bank counters
    // stop at -22.2; a freestanding screen creates a second waiting bay.
    B(3.991, 0.031, 0.031, 6.792, 12.451, 0.151, rim);
    B(3.982, 0.033, 3.227, 6.791, 12.45, 3.396, dark);
    B(4.01, 2.651, 0.117, 6.791, 2.768, 3.411, rim);
    for (let j = 0; j < 20; j++)
      B(4.263 + 0.119 * j, 2.589, 0.18, 4.33 + 0.119 * j, 2.672, 3.176, new M(0x8e6756, 0.0218));
    for (let j = 0; j < 3; j++) {
      const x = 4.552 + j * 0.724;
      B(x, 1.441, 0.159, x + 0.633, 2.053, 0.512, dark);
      B(x, 1.401, 0.511, x + 0.633, 2.079, 0.627, grey);
      B(x, 1.969, 0.621, x + 0.636, 2.104, 1.026, grey);
    }
    for (let i = 0; i < 5; i++) {
      const a = 0.149 + 1.29 * i;
      for (const z of [0.921, 2.119, 2.971]) B(a, -0.035, z, a + 1.282, 0.034, z + 0.032, dark);
    }
    for (const z of [3.382, 4.442]) B(-2.973, -0.262, z, 6.28, -0.207, z + 0.051, metal);
    for (let j = 0; j < 5; j++) B(-1.584 + j * 1.598, -0.237, 3.422, -1.569 + j * 1.598, -0.206, 4.421, dark);
  });
}

// The survey axes on Dundas turn 45 degrees into the corner. Reuse
// the actual glazed door endpoints; preserve the real sightline inside.
export function bankJambs(origin, axis) {
  place(origin, axis, () => {
    for (let x of [0.039, 0.813, 1.872, 2.931, 3.721]) {
      B(x - 0.044, -0.049, 0.014, x + 0.047, 0.083, 2.023, dark);
      B(x - 0.058, -0.058, 0.014, x + 0.064, 0.101, 0.279, rim);
    }
    B(0.006, -0.043, 1.941, 3.756, 0.067, 2.065, dark);
    for (let x of [0.039, 0.838, 1.912, 2.98]) {
      const w = x < 0.8 || x > 2.94 ? 0.735 : 0.98;
      B(x, -0.037, 0.014, x + w, 0.084, 0.118, dark);
      B(x, -0.028, 0.821, x + w, 0.026, 0.859, rim);
      if (w > 0.8) {
        B(x + 0.132, -0.044, 0.123, x + w - 0.132, -0.026, 0.239, metal);
        B(x + 0.277, -0.017, 1.146, x + 0.726, 0.026, 1.252, dark);
        inscription('PULL', x + 0.396, -0.032, 1.168, 0.214, 0.055, white);
      }
    }
    for (let x of [1.72, 2.04])
      for (let z of [0.813, 1.26]) rod(new V(x, -0.071, z), new V(x, 0.006, z), 0.019, metal, 8);
    B(3.133, -0.032, 2.062, 3.701, 0.091, 3.162, dark);
    inscription('283', 3.15, -0.054, 2.327, 0.538, 0.279, white);
    B(0.014, -0.083, 0.001, 3.744, 0.132, 0.019, metal);
  });
}
