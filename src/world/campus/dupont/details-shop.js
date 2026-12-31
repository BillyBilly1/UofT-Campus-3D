// A display or a brass kick panel belongs to the same rotated elevation
// as the room it serves. No photographed artwork is embedded.
import {
  B,
  rod,
  v,
  panel,
  glazing,
  stone,
  cream,
  iron,
  ash,
  oak,
  brass,
  lead,
  navy,
  white,
  green,
  bronze,
  red,
  lamp,
  slate,
  band,
  zinc,
  archCourse,
} from '../spadina-north/parts.js';

import { bracket } from '../spadina-north/joinery.js';
function entry(a, b, count, door, wash, accent) {
  const step = (b - a - 0.35) / count,
    l = a + 0.175 + door * step,
    r = l + step;
  B(l + 0.024, -0.551, 0.126, r - 0.024, 0.527, 0.203, stone);
  B(l + 0.091, -0.433, 0.193, r - 0.092, 0.44, 0.211, ash);
  for (let i = 0; i < 8; i++) B(l + 0.129, -0.427 + i * 0.098, 0.209, r - 0.129, -0.421 + i * 0.098, 0.215, lead);
  for (const q of [l, r]) {
    B(q - 0.052, -0.074, 0.112, q + 0.051, 0.481, 0.318, accent);
    B(q - 0.047, -0.076, 0.332, q + 0.043, 0.038, 2.658, accent);
    B(q - 0.061, -0.093, 2.447, q + 0.059, 0.081, 2.717, accent);
  }
  B(r - 0.298, 0.381, 1.449, r - 0.12, 0.399, 1.716, wash);
  for (let j = 0; j < 4; j++) panel(r - 0.28, r - 0.143, 0.379, 1.481 + j * 0.058, 1.49 + j * 0.058, accent);
}
function transom(l, r, top, wood, glass) {
  B(l, -0.059, top - 0.562, r, 0.067, top - 0.488, wood);
  B(l, -0.061, top - 0.031, r, 0.051, top + 0.035, wood);
  const count = Math.ceil((r - l) / 0.512);
  for (let j = 0; j < count; j++) {
    const x = l + (j * (r - l)) / count,
      d = (r - l) / count;
    panel(x + 0.011, x + d - 0.014, 0.077, top - 0.488, top, glass);
    B(x - 0.015, -0.052, top - 0.534, x + 0.015, 0.083, top, wood);
  }
}
function ticket(x, z, w) {
  B(x - w * 0.5, 0.289, z, x + w * 0.5, 0.352, z + 0.43, bronze);
  panel(x - w * 0.464, x + w * 0.461, 0.286, z + 0.021, z + 0.412, cream);
  for (let j = 0; j < 5; j++)
    panel(x - w * 0.387, x + w * 0.352, 0.279, z + 0.067 + j * 0.062, z + 0.082 + j * 0.062, lead);
}
// The east end of the sign is a perpendicular blade. Brace its housing to
// the old brick wall, and set the roller cabinets into the shop interior.
export function laundry(w, h) {
  entry(0, w, 5, 1, white, navy);
  ticket(1.107, 1.262, 0.542);
  B(0.579, 0.491, 0.21, 1.408, 1.197, 0.973, white);
  B(0.522, 0.455, 0.954, 1.47, 1.243, 1.042, oak);
  for (const z of [3.11, 4.067]) B(w - 0.285, -1.389, z, w - 0.159, 0.047, z + 0.066, iron);
  for (let j = 0; j < 3; j++) {
    const a = 3.263 + j * 0.991;
    B(a + 0.048, 1.08, 1.236, a + 0.853, 1.161, 1.355, slate);
    panel(a + 0.107, a + 0.343, 1.068, 1.263, 1.328, cream);
    rod(v(a + 0.689, 1.087, 1.295), v(a + 0.689, 1.033, 1.295), 0.047, white, 8);
    B(a + 0.572, 1.092, 0.248, a + 0.819, 1.941, 0.316, lead);
    B(a + 0.05, 1.11, 0.251, a + 0.262, 1.933, 0.316, lead);
    B(a + 0.06, 1.152, 1.419, a + 0.836, 1.882, 1.469, white);
    archCourse(((j + 0.5) * w) / 3, -0.031, 6.218, 0.721, 0.186, 0.153, stone, 9);
  }
  B(0.248, 0.74, 3.194, w - 0.25, 0.864, 3.242, lamp);
  for (let x = 0.2; x < w - 0.13; x += 0.644) bracket(x, 0, h - 0.267, 0.147, 0.174, bronze);
}
export function pastry(w) {
  entry(0, w, 5, 0, white, red);
  transom(0.183, w - 0.198, 3.131, cream, glazing(-7));
  B(2.076, 0.973, 0.716, w - 0.721, 1.557, 0.914, cream);
  for (const x of [2.089, w - 0.748]) {
    B(x - 0.026, 0.916, 0.817, x + 0.026, 0.977, 1.643, iron);
    B(x - 0.03, 0.914, 1.623, x + 0.031, 1.559, 1.673, iron);
  }
  for (const z of [0.932, 1.253, 1.613]) B(2.068, 0.963, z, w - 0.709, 1.563, z + 0.029, zinc);
  for (let j = 0; j < 2; j++)
    for (let k = 0; k < 9; k++) {
      const p = v(2.29 + 0.446 * k, 1.248, 0.992 + 0.327 * j);
      rod(p, p.add(v(0, 0, 0.092)), 0.145, k < 5 ? oak : bronze, 8);
      rod(p.add(v(0, 0, 0.088)), p.add(v(0, 0, 0.116)), 0.133, j ? cream : band, 8);
      rod(p.add(v(0, 0, 0.113)), p.add(v(0, 0, 0.118)), 0.043, bronze, 7);
    }
  panel(2.07, w - 0.71, 0.957, 0.932, 1.643, glazing(-8));
  for (const x of [1.332, 3.514, 5.807]) {
    B(x - 0.038, -0.146, 3.914, x + 0.038, -0.074, 4.244, zinc);
    B(x - 0.041, -0.764, 4.136, x + 0.04, -0.081, 4.189, zinc);
    rod(v(x, -0.648, 4.048), v(x, -0.648, 4.167), 0.16, green, 10, 0.037);
    rod(v(x, -0.648, 4.011), v(x, -0.648, 4.057), 0.086, lamp, 8);
  }
}
export function mart(w) {
  entry(0, 5.038, 3, 0, white, red);
  entry(5.038, 10.19, 3, 2, white, bronze);
  entry(10.19, w, 4, 2, cream, green);
  for (let i = 0; i < 2; i++) {
    const x = 5.918 + i * 1.383;
    B(x - 0.483, 0.328, 0.682, x + 0.477, 0.446, 1.843, oak);
    panel(x - 0.426, x + 0.417, 0.321, 0.744, 1.78, cream);
    panel(x - 0.342, x + 0.334, 0.316, 0.868, 1.674, i ? slate : band);
    panel(x - 0.217, x + 0.249, 0.312, 0.937, 1.421, i ? ash : bronze);
  }
  ticket(3.775, 1.218, 0.522);
  for (let i = 0; i < 4; i++)
    B(10.209, -0.094, 0.502 + i * 0.043, w - 0.176, -0.044, 0.521 + i * 0.043, i < 2 ? green : cream);
}
export function salon(w) {
  entry(0, 4.97, 3, 2, white, bronze);
  entry(4.97, w, 4, 1, cream, iron);
  for (let i = 0; i < 4; i++) {
    const z = 0.933 + i * 0.249;
    B(0.441, 0.405, z, 2.884, 0.752, z + 0.043, oak);
    for (let j = 0; j < 10; j++) {
      const x = 0.572 + 0.231 * j;
      B(x - 0.055, 0.463, z + 0.046, x + 0.056, 0.561, z + 0.152, [cream, red, navy, bronze][i]);
      B(x - 0.036, 0.481, z + 0.147, x + 0.036, 0.552, z + 0.211, inkTrim);
    }
  }
  ticket(8.677, 1.293, 0.481);
  for (const x of [5.284, w - 0.235]) rod(v(x, -1.017, 2.77), v(x, 0.001, 3.454), 0.023, lead, 6);
}
const inkTrim = iron;
export function coffee(w) {
  entry(0, w * 0.47, 3, 2, white, ash);
  entry(w * 0.47, w, 4, 0, cream, green);
  transom(w * 0.47 + 0.169, w - 0.194, 3.037, oak, glazing(-8));
  for (let j = 0; j < 3; j++) {
    const x = w * 0.47 + 1.769 + j * 1.078;
    rod(v(x, 1.316, 2.211), v(x, 1.316, 3.686), 0.014, iron, 4);
    rod(v(x, 1.316, 2.19), v(x, 1.316, 2.396), 0.159, brass, 9, 0.048);
    rod(v(x, 1.316, 2.143), v(x, 1.316, 2.196), 0.09, lamp, 8);
  }
  ticket(w - 0.749, 1.114, 0.511);
}
export function pharmacyFront(stop) {
  entry(0, stop, 13, 8, cream, zinc);
  for (const x of [0.814, 7.41, 12.35, 16.912, 20.94]) {
    B(x - 0.246, 0.612, 1.688, x + 0.246, 0.671, 2.294, red);
    panel(x - 0.211, x + 0.213, 0.606, 1.758, 2.225, white);
    for (let i = 0; i < 3; i++) panel(x - 0.17, x + 0.158, 0.604, 1.814 + i * 0.113, 1.858 + i * 0.113, red);
  }
  for (let x = 0.61; x < stop - 1.27; x += 2.159) B(x, 0.589, 3.127, x + 1.487, 0.782, 3.171, lamp);
  for (const x of [12.677, 15.974]) {
    B(x - 0.077, -0.971, 2.813, x + 0.072, 0.169, 3.026, zinc);
    rod(v(x, -0.871, 3.126), v(x, -0.24, 3.747), 0.039, lead, 6);
  }
}
