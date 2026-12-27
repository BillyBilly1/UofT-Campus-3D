// Yonge retail wing of The Memphis. Five tangent panes at the ramp,
// a deep shared entry and segmented bowed-edge glass canopies. Film 53.
import {
  B,
  M,
  place,
  v,
  X,
  Y,
  rod,
  span,
  quad,
  tri,
  lights,
  panel,
  glazing,
  plant,
  emitter,
  label as run,
  slate,
  cream,
  stone,
  ash,
  iron,
  ink,
  brass,
  bronze,
  zinc,
  lamp,
  teal,
  pewter,
  lead,
} from '../axis-north/fabric.js';
import { snow, glowing, ruby, cobalt } from '../bloor-mink/fittings.js';
import { lettering } from '../yonge-letters.js';
import { frame } from './interiors.js';
const label = lettering(run, false),
  granite = new M(0xb49e91, 0.0216),
  foot = new M(0x81685f, 0.0216),
  wash = new M(0xc7c4ba, 0.445),
  green = new M(0x166536, 0.35),
  yellow = new M(0xffb638, 0.53),
  park = new M(0xf5ae21, 0.275),
  blue = new M(0x212039, 0.379),
  wine = new M(0x931932, 0.33),
  wall = new M(0x773934, 0.0215);
function letteringPair(x, y, z, h) {
  for (let t of [-1, 1]) label(t < 0 ? 'SUB' : 'WAY', x + t * 1.234 * h, y, z, h * 2.439, h, t < 0 ? yellow : snow);
}
function arrow(x, y, z, r) {
  const p = (u, t) => v(x + u * r, y, z + t * r);
  tri(p(-0.67, -0.52), p(-0.561, -0.085), p(-0.291, -0.37), wine);
  rod(p(-0.286, -0.085), p(-0.551, -0.341), 0.069 * r, wine, 4);
}
function roundP(x, y, z, r) {
  const p = (t) => v(x + r * 0.892 * Math.cos((t * Math.PI) / 16), y, z + r * 0.892 * Math.sin((t * Math.PI) / 16));
  for (let j = 0; j < 32; j++) rod(p(j), p(j + 1), 0.034 * r, wine, 5);
  label('P', x, y - 0.01, z - 0.49 * r, r * 1.011, 1.126 * r, wine);
  arrow(x + 0.76 * r, y - 0.02, z - 0.218 * r, r);
}
// The still-visible Linden School tenant panel is a remnant.
export function formerSchoolPanel() {
  const width = 1.452,
    d = 0.148;
  B(-0.796, -d, 0.832, 0.796, d, 7.262, ink);
  const tile = (a, b, m) => B(-width / 2, -d - 0.038, a, width / 2, -d, b, m);
  const text = (line, z, h, col = blue, w = 1.341, q = 0) => label(line, q, -d - 0.052, z, w, h, col);
  tile(6.814, 7.212, snow);
  text('920', 6.911, 0.202);
  tile(5.287, 6.728, snow);
  for (let i = 0; i < 3; i++) text('VEC'[i], 6.321, 0.311, i === 1 ? wine : blue, 0.311, (i - 1) * 0.296);
  text('24 HOUR', 6.162, 0.107, wine);
  text('VETERINARY', 5.981, 0.117);
  text('EMERGENCY', 5.817, 0.139, wine);
  text('CLINIC', 5.536, 0.224);
  B(-0.711, -d - 0.049, 5.288, 0.025, -d - 0.017, 5.494, wine);
  B(0.023, -d - 0.05, 5.288, 0.717, -d - 0.02, 5.494, blue);
  text('ENTER', 5.347, 0.102, snow, 0.545, 0.374);
  tile(3.763, 5.216, park);
  roundP(0, -d - 0.079, 4.593, 0.592);
  text('PUBLIC PARKING', 3.85, 0.103, wine);
  tile(3.014, 3.693, snow);
  for (let j = 0; j < 5; j++)
    B(-0.198, -d - 0.059, 3.123 + 0.106 * j, 0.596 - 0.09 * (j % 2), -d - 0.014, 3.157 + 0.106 * j, slate);
  for (let j of [-1, 1]) rod(v(-0.435 + j * 0.161, -d - 0.068, 3.521), v(-0.435, -d - 0.068, 3.174), 0.028, blue, 5);
  B(-0.612, -d - 0.082, 3.48, -0.269, -d - 0.047, 3.525, blue);
  tile(2.253, 2.962, snow);
  text('THE', 2.781, 0.068, blue, 0.248, 0.044);
  text('LINDEN', 2.562, 0.131, blue, 0.769, 0.226);
  text('SCHOOL', 2.391, 0.128, blue, 0.769, 0.226);
  for (let i = 0; i < 7; i++) {
    const a = 0.176 + i * 0.464;
    rod(
      v(-0.419, -d - 0.069, 2.407),
      v(-0.419 + 0.183 * Math.cos(a), -d - 0.074, 2.543 + 0.242 * Math.sin(a)),
      0.032,
      [wine, blue, teal, green][i % 4],
      7,
      0.077,
    );
  }
  tile(0.934, 2.185, blue);
  text('JK   GRADE 12', 1.992, 0.093, snow);
  for (let [j, val] of ['WHERE', 'INSPIRATION', 'GROWS'].entries()) text(val, 1.717 - j * 0.197, 0.128, snow);
  B(-0.811, -0.196, 0.849, 0.812, 0.186, 0.946, lead);
  for (let t of [2.213, 2.981, 3.725, 5.235, 6.759, 7.24])
    B(-0.814, -d - 0.061, t - 0.022, 0.819, d + 0.026, t + 0.019, iron);
}
export function courtDirectory() {
  // Dedicated raised planter, wood-coloured ramp parapet and parking wayfinding.
  place(v(0, -2.6, 0), X, () => {
    B(1533.52, 1106.83, -0.41, 1538.53, 1110.427, 1.027, wall);
    B(1533.473, 1106.788, 1.019, 1538.615, 1110.46, 1.091, foot);
    B(1533.68, 1106.931, 1.084, 1538.456, 1110.308, 1.106, bronze);
    for (let x = 1534.16; x < 1538.434; x += 0.812)
      for (let y of [1107.347, 1109.756]) {
        const p = (z) => v(x, y, z);
        rod(p(1.08), p(1.34), 0.279, new M(0x334826, 0.022), 8, 0.352);
        rod(p(1.34), p(1.583), 0.353, new M(0x485b32, 0.022), 8, 0.14);
      }
    place(v(1537.78, 1108.377, 0), Y, formerSchoolPanel);
    place(v(1538.536, 1106.86, 0), Y, () => label('920', 1.773, -0.046, 0.373, 1.681, 0.466, snow));
    for (let i = 0; i < 5; i++) {
      const x = 1533.98 + i * 1.062;
      rod(v(x, 1106.616, 0.129), v(x, 1106.616, 1.047), 0.023, zinc, 7);
    }
    rod(v(1533.944, 1106.616, 1.055), v(1538.344, 1106.616, 1.055), 0.033, zinc, 7);
  });
  lunarCourt();
  B(1539.67, 1111.019, -0.211, 1539.847, 1111.189, 2.602, iron);
  place(v(1539.768, 1111.107, 0), v(0.564, 0.826), () => {
    rod(v(0, 0.103, 2.612), v(0, -0.113, 2.612), 0.567, park, 20);
    roundP(0, -0.121, 2.612, 0.609);
    B(-0.205, -0.152, 1.44, 0.202, -0.032, 2.013, park);
    for (let z = 1.526; z < 1.936; z += 0.076) B(-0.158, -0.174, z, 0.156, -0.115, z + 0.016, wine);
  });
}
// Curve from the blank south return into the shop window. Radius estimated
// between the two tangent points in the 359102 municipal envelope.
export function sandwichShop(w, h) {
  const r = 2.667;
  const p = (j) => [r - r * Math.cos((j * Math.PI) / 10), r - r * Math.sin((j * Math.PI) / 10)];
  for (let j = 0; j < 5; j++)
    span(p(j), p(j + 1), (t) => {
      B(0, 0, -1.354, t, 0.316, 0.37, foot);
      B(0, -0.044, 10.022, t, 0.264, h, granite);
      panel(0, t, 0.024, 0.339, 10.078, glazing(-7));
      panel(0, t, 0.276, 2.712, 10.186, blue);
      B(-0.052, -0.118, 0.194, 0.042, 0.139, 10.1, wash);
      for (let a of [-0.043, 0.031]) B(a - 0.014, -0.147, 0.228, a + 0.013, 0.068, 10.038, zinc);
      for (let z of [0.333, 2.712, 5.211, 7.976, 10.033]) B(0, -0.069, z - 0.032, t, 0.134, z + 0.026, wash);
      B(0.009, -0.034, 2.737, t - 0.018, 0.018, 5.165, ink);
      for (let k = 0; k < 6; k++) {
        const letter = 'SUBWAY'[k],
          z = 4.789 - k * 0.383;
        for (let a of [-0.009, 0.009]) label(letter, t * 0.495 + a, -0.056, z, 0.387, 0.267, k < 3 ? yellow : snow);
      }
    });
  B(0, r, -1.21, r + 0.335, r + 0.176, h, granite);
  B(r - 0.225, -0.048, 0.132, r + 0.336, 0.326, h, granite);
  B(r - 0.277, -0.117, 0.199, r - 0.165, 0.241, 10.057, wash);
  B(0.764, 0.512, 0.193, r + 0.261, 4.467, 0.227, stone);
  B(0.455, 1.376, 2.604, r + 0.778, 4.417, 2.687, cream);
  for (let x of [0.983, 1.925, 2.606]) {
    B(x, 1.928, 2.571, x + 0.106, 3.798, 2.619, lamp);
    B(x, 2.849, 0.232, x + 0.481, 3.464, 0.955, oakColour);
  }
  const left = r + 0.296,
    spanW = w - left;
  place(v(left, 0, 0), X, () => {
    frame(spanW, 3.93, 932, 'SUBWAY', 'diner', green, 4, 3, 'stripe');
    B(0.014, -0.144, 3.094, spanW - 0.013, 0.051, 3.842, green);
    letteringPair(spanW * 0.52, -0.179, 3.261, 0.418);
    B(0.174, -1.277, 3.923, 0.243, -0.012, 4.603, green);
    place(v(0.171, -1.276, 0), Y, () => letteringPair(0.633, -0.096, 4.137, 0.205));
    B(0.036, -0.206, 3.526, 0.124, 0.216, 4.814, iron);
    rod(v(0.082, 0.033, 4.668), v(0.082, -1.274, 4.668), 0.029, iron, 5);
    B(0.431, -0.103, 1.288, 1.809, -0.041, 2.506, green);
    label('SUB', 1.117, -0.136, 2.086, 1.206, 0.241, yellow);
    for (let j = 0; j < 3; j++)
      rod(
        v(0.651, -0.139, 1.559 + 0.099 * j),
        v(1.613, -0.139, 1.559 + 0.099 * j),
        0.077,
        [yellow, green, cream][j],
        8,
      );
    B(spanW - 1.531, -0.038, 2.031, spanW - 0.482, 0.044, 2.532, ink);
    label('OPEN', spanW - 1.002, -0.052, 2.181, 0.841, 0.153, glowing);
    label('S', spanW - 0.949, -0.092, 1.565, 0.434, 0.413, yellow);
    emitter(v(spanW * 0.551, 0.579, 2.418), 5, 36, 0xffeba3, 2);
    upperWing(spanW, h, 932);
  });
}
const oakColour = new M(0xba8a52, 0.0218);
export function southReturn(w, h) {
  B(0, 0.001, -1.14, w - 2.667, 0.329, h, granite);
  B(0, -0.027, -0.03, w - 2.637, 0.216, 1.156, cream);
  for (let j = 0; j < 3; j++) {
    const z = 7.336 + j * 1.126;
    B(0.084, -0.042, z, w - 3.084, 0.093, z + 0.058, foot);
  }
  for (let i = 0; i < 6; i++) rod(v(2.104 + i * 1.57, 0, 6.721), v(2.104 + i * 1.57, -0.338, 6.721), 0.028, iron, 6);
}
export function upperWing(w, h, id) {
  B(0, 0.016, 3.929, w, 0.326, h, granite);
  lights(0.344, w - 0.334, 5.163, 8.436, 5, iron, -0.231, 0.181);
  for (let t of [9.457, 10.614]) B(0, -0.027, t, w, 0.103, t + 0.059, stone);
  for (let side of [-1, 1]) {
    const x = w / 2 + side * (w / 2 - 0.121);
    B(x - 0.102, -0.145, 0.204, x + 0.102, 0.161, 5.467, granite);
    B(x - 0.112, -0.166, 0.126, x + 0.113, 0.162, 0.799, foot);
    rod(v(x, -0.223, 3.344), v(x, -0.223, 2.999), 0.156, ink, 4, 0.041);
    rod(v(x, -0.219, 3.314), v(x, 0.083, 3.314), 0.038, iron, 5);
  }
  const n = 5;
  for (let j = 0; j < n; j++) {
    const a = 0.051 + ((w - 0.102) * j) / n,
      b = 0.051 + ((w - 0.102) * (j + 1)) / n;
    const depth = (u) => 1.384 + 0.09 * Math.sin((Math.PI * u) / n);
    const lip = (u) => 3.579 + 0.214 * Math.sin((Math.PI * u) / n);
    const p = (x, t) => v(x, -depth(t), 3.984),
      q = (x, t) => v(x, -depth(t), lip(t));
    quad(p(a, j), p(b, j + 1), v(b, 0, 5.271), v(a, 0, 5.271), glazing(-7));
    quad(q(a, j), q(b, j + 1), p(b, j + 1), p(a, j), glazing(-8));
    quad(v(a, -0.026, lip(j)), v(b, -0.026, lip(j + 1)), q(b, j + 1), q(a, j), glazing(-7));
    rod(p(a, j), v(a, 0, 5.271), 0.044, wash, 5);
    rod(p(a, j), p(b, j + 1), 0.053, wash, 5);
    rod(q(a, j), q(b, j + 1), 0.043, wash, 5);
    rod(q(a, j), p(a, j), 0.043, wash, 5);
    if (j === 0 || j === n - 1) {
      const x = j ? b : a,
        t = j ? j + 1 : j;
      rod(q(x, t), v(x, 0.087, lip(t)), 0.038, wash, 6);
      quad(q(x, t), p(x, t), v(x, 0, 5.271), v(x, 0, lip(t)), glazing(-7));
      if (j) rod(p(x, t), v(x, 0, 5.271), 0.044, wash, 5);
    }
  }
}

// The arch at the shared entrance is open all the way to the set-back glass.
export function passage(w, h) {
  const x = w * 0.5,
    r = x - 0.279,
    z = 6.349,
    depth = 2.384;
  B(0, -0.04, 0.131, w, depth + 0.526, 0.203, granite);
  B(0.129, 5.07, 0.118, w - 0.123, 5.216, h - 0.256, slate);
  B(0, 0.082, 8.446, w, 5.091, h, granite);
  B(0.184, depth - 0.2, 0.172, w - 0.179, depth + 0.565, 0.247, zinc);
  B(0.227, depth + 0.112, 0.19, w - 0.224, 5.146, 0.231, stone);
  B(0.331, depth - 0.633, 0.203, w - 0.333, depth - 0.171, 0.224, slate);
  for (let i = 0; i < 7; i++)
    B(0.337, depth - 0.62 + i * 0.059, 0.222, w - 0.335, depth - 0.59 + i * 0.059, 0.228, iron);
  for (let side of [-1, 1]) {
    const l = side < 0 ? 0 : w - 0.279;
    B(l, -0.013, 0.19, l + 0.279, depth + 0.74, h, granite);
    B(l - 0.014, -0.049, 0.178, l + 0.292, depth + 0.041, 0.89, foot);
    for (let i = 0; i < 3; i++) {
      const a = l + (side < 0 ? 0.217 - 0.071 * i : 0.012 + 0.071 * i);
      B(a, -0.137 + i * 0.03, 0.198, a + 0.055, 0.058, z, i === 1 ? stone : granite);
    }
    const off = side < 0 ? 0.331 : w - 0.33;
    B(off - 0.08, 1.117, 2.769, off + 0.077, 1.429, 3.258, ink);
    B(off - 0.106, 1.136, 2.816, off + 0.104, 1.41, 3.187, lamp);
    B(off - 0.123, 1.109, 2.792, off + 0.119, 1.159, 3.293, iron);
    for (let t of [2.807, 3.148, 3.211]) B(off - 0.103, 1.115, t, off + 0.105, 1.45, t + 0.035, iron);
    for (let i = 0; i < 6; i++)
      B(off - 0.074, 0.025, 1.131 + i * 0.831, off + 0.068, depth - 0.104, 1.143 + i * 0.831, foot);
  }
  const q = (i, y, b = 0) =>
    v(x + (r + b) * Math.cos((i * Math.PI) / 40), y, z + (r + b) * Math.sin((i * Math.PI) / 40));
  for (let i = 0; i < 40; i++) {
    const a = q(i, 0),
      b = q(i + 1, 0);
    quad(b, a, v(a.x, 0, h), v(b.x, 0, h), granite);
    quad(a, b, q(i + 1, depth + 0.165), q(i, depth + 0.165), granite);
    for (let k = 0; k < 3; k++) {
      const d = -0.138 + 0.036 * k,
        r0 = 0.071 * k;
      quad(q(i, d, r0), q(i, d, r0 + 0.067), q(i + 1, d, r0 + 0.067), q(i + 1, d, r0), k === 1 ? stone : granite);
      quad(q(i, d, r0), q(i + 1, d, r0), q(i + 1, 0.052, r0), q(i, 0.052, r0), foot);
    }
    tri(v(x, depth + 0.156, z), q(i, depth + 0.156), q(i + 1, depth + 0.156), ink);
  }
  panel(x - r, x + r, depth, 0.214, z, glazing(-7));
  for (let j = 0; j <= 4; j++) {
    const a = x - r + j * r * 0.5;
    B(a - 0.046, depth - 0.022, 0.198, a + 0.047, depth + 0.167, 6.373, zinc);
    if (j % 2 === 1) B(a - 0.021, depth - 0.035, 3.092, a + 0.019, depth + 0.102, 6.445, wash);
  }
  for (let a of [0.246, 2.576, 3.002, 6.295]) B(x - r, depth - 0.048, a, x + r, depth + 0.172, a + 0.087, iron);
  for (let a of [0.984, 1.266, 1.568])
    B(x - r + 0.059, depth - 0.083, a, x + r - 0.083, depth + 0.069, a + 0.061, wash);
  for (let a of [x - 0.091, x + 0.091]) {
    B(a - 0.023, depth - 0.149, 0.945, a + 0.021, depth - 0.089, 1.541, zinc);
    for (let t of [0.953, 1.526]) rod(v(a, depth - 0.153, t), v(a, depth + 0.006, t), 0.026, zinc, 7);
  }
  // The small tenant card is illegible. Model its typography as linework.
  B(w - 1.074, depth - 0.089, 1.807, w - 0.391, depth - 0.033, 2.52, snow);
  for (let j = 0; j < 3; j++)
    B(w - 1.001, depth - 0.104, 2.281 - j * 0.137, w - 0.458 - j * 0.023, depth - 0.068, 2.303 - j * 0.137, iron);
  B(w - 0.335, 0.742, 1.266, w - 0.201, 1.219, 1.761, brass);
  for (let j = 0; j < 4; j++) B(w - 0.349, 0.789, 1.351 + j * 0.083, w - 0.288, 1.118, 1.371 + j * 0.083, iron);
  emitter(v(x, 1.625, 3.373), 3, 17, 0xffda95, 2);
}
export function fascia(w, id) {
  if (id === 936) {
    B(0.083, -0.262, 3.117, w - 0.077, 0.024, 3.893, cream);
    label('EXPEDIA', w * 0.389, -0.291, 3.328, 2.135, 0.318, blue);
    label('CRUISES', w * 0.781, -0.29, 3.329, 1.758, 0.263, wine);
    const p = (t) =>
      v(0.631 + 0.245 * Math.cos((t * Math.PI) / 10), -0.288, 3.496 + 0.245 * Math.sin((t * Math.PI) / 10));
    for (let j = 0; j < 20; j++) rod(p(j), p(j + 1), 0.031, blue, 5);
    rod(v(0.412, -0.309, 3.406), v(0.909, -0.309, 3.596), 0.042, blue, 5);
    for (let i = 0; i < 3; i++) {
      const x = 0.59 + i * 1.319;
      B(x, 0.057, 1.117, x + 0.868, 0.103, 2.438, [cream, cobalt, wash][i]);
      for (let j = 0; j < 3; j++) B(x + 0.084, 0.022, 1.262 + j * 0.119, x + 0.638, 0.061, 1.291 + j * 0.119, iron);
    }
  }
  if (id === 944) {
    B(0.088, -0.217, 3.217, w - 0.081, 0.036, 3.834, ink);
    let x = (w - 4.522) / 2;
    const letters = 'DavidMitchell';
    for (let a of letters) {
      const capital = a === a.toUpperCase(),
        narrow = a === 'i',
        width = narrow ? 0.155 : capital ? 0.369 : 0.308;
      const h = capital ? 0.396 : 0.287;
      label(a.toUpperCase(), x + width * 0.5, -0.248, 3.316, width, h, snow);
      x += width + 0.052;
    }
    for (let t of [1.01, 1.192, 1.376]) B(3.37, 0.026, t, 4.723, 0.077, t + 0.048, wash);
  }
  if (id === 946) {
    B(0.068, -0.216, 3.161, w - 0.119, 0.042, 3.826, snow);
    label('ROLLSTAR', w * 0.346, -0.266, 3.357, w * 0.339, 0.273, blue);
    label('SUSHI', w * 0.622, -0.259, 3.361, w * 0.207, 0.276, wine);
    for (let q of [3.312, 3.474]) B(w * 0.746, -0.253, q, w * 0.913, -0.181, q + 0.036, ink);
    B(0.513, 0.079, 0.402, 2.823, 0.114, 1.326, park);
    label('TAO HANA', 1.653, 0.03, 1.395, 1.843, 0.196, cream);
  }
}
export function shoppingRoof(w, d, h) {
  B(3.221, 1.21, h, 3.354, d - 0.336, h + 0.269, granite);
  for (let y = 1.71; y < d - 1.911; y += 1.259) B(3.16, y, h + 0.203, 3.426, y + 0.044, h + 0.328, iron);
  B(6.228, 7.203, h, 9.177, d - 0.411, h + 1.629, stone);
  B(6.128, 7.133, h + 1.623, 9.298, d - 0.312, h + 1.704, granite);
  for (let i = 0; i < 8; i++) B(6.628, 7.074, h + 0.427 + i * 0.119, 8.735, 7.247, h + 0.489 + i * 0.119, lead);
  plant(14.267, 5.183, h, 3.975, 2.538, 1.267, ash);
  plant(w - 8.913, 5.026, h, 3.141, 2.147, 0.926, iron);
  for (const [x, y] of [
    [5.337, 9.223],
    [30.31, 5.823],
    [32.221, 5.845],
  ]) {
    rod(v(x, y, h), v(x, y, h + 0.769), 0.263, zinc, 9);
    rod(v(x, y, h + 0.751), v(x, y, h + 0.981), 0.388, iron, 9, 0.274);
  }
}

// Council-report height: 13 storeys, with the tallest bays along Yonge.
// Use 359109 for the base and the 359099 curve and 359107 riser above.
export function pinkWing(w, h, n, i, primary) {
  const pink = new M(0xc2978a, 0.0216),
    chalk = new M(0xc7b4a7, 0.0216),
    sea = new M(0x639f9d, 0.407),
    base = i === 0 || i === 2;
  const bays = base ? 5 : 4;
  for (let j = 0; j < n; j++) {
    const a = (h * j) / n,
      t = (h * (j + 1)) / n;
    B(0, -0.043, a, w, 0.294, a + 0.583, pink);
    B(0, -0.034, t - 0.319, w, 0.286, t, pink);
    for (let u = 0; u < bays; u++) {
      const l = (w * u) / bays,
        r = (w * (u + 1)) / bays;
      const s = u === 0 || u === bays - 1 ? 0.69 : 0.371;
      B(l, -0.11, a + 0.452, l + s, 0.301, t - 0.302, chalk);
      B(r - 0.172, -0.146, a, r, 0.241, t, pink);
      B(l + s, 0.478, a + 0.52, r - 0.142, 0.614, t - 0.319, sea);
      panel(l + s, r - 0.167, 0.038, a + 0.526, t - 0.306, glazing(-7));
      B(l + s, -0.029, a + 0.582, r - 0.168, 0.222, a + 0.651, wash);
      for (let k = 1; k < 5; k++) {
        const x = l + s + ((r - l - s - 0.176) * k) / 5;
        B(x - 0.026, -0.024, a + 0.609, x + 0.022, 0.134, t - 0.295, wash);
      }
      if (u % 2 === 0) B(l + s, -0.011, a + 1.267, r - 0.179, 0.197, a + 1.309, wash);
    }
  }
  if (!primary || i !== 1) return;
  // South-east corner, turned from the City arc towards Yonge.
  const crest = 38.09,
    baseZ = 10.954;
  B(0.034, -1.161, baseZ, 0.076, 0.071, crest, pink);
  B(0.045, -1.166, baseZ, 3.147, 0.121, crest - 0.054, teal);
  // Keep the arc's centre in the block frame. Local span frames rotate
  // independently at each panel and cannot share a nominal local apex.
  const cx = 3.136,
    cy = -1.16,
    radius = 3.036,
    deck = crest + 0.036;
  const pt = (k) => [cx - radius * Math.cos((k * Math.PI) / 12), cy - radius * Math.sin((k * Math.PI) / 12)];
  const hub = v(cx, cy, deck),
    rim = (k) => v(...pt(k), deck);
  for (let j = 0; j < 6; j++) {
    tri(hub, rim(j), rim(j + 1), slate);
    const low = v(cx, cy, baseZ);
    tri(low, v(...pt(j + 1), baseZ), v(...pt(j), baseZ), lead);

    span(pt(j), pt(j + 1), (width) => {
      B(0, 0.233, baseZ, width, 0.394, crest, sea);
      panel(0, width, 0.042, baseZ, crest, glazing(-7));
      B(-0.032, -0.047, baseZ, 0.031, 0.121, crest, wash);
      for (let k = 0; k < 9; k++) {
        const z = baseZ + ((crest - baseZ) * k) / 9;
        B(0, -0.034, z, width, 0.226, z + 0.42, slate);
        B(0, -0.042, z + 0.41, width, 0.117, z + 0.466, teal);
        B(0, 0.021, z + 1.174, width, 0.176, z + 1.216, wash);
      }
      B(0, -0.076, crest - 0.241, width, 0.151, crest + 0.113, chalk);
      B(-0.013, -0.082, crest + 0.104, width + 0.014, 0.164, crest + 0.157, zinc);
      for (const u of [0, width]) {
        B(u - 0.028, -0.037, baseZ, u + 0.025, 0.298, crest - 0.206, wash);
      }
    });
  }
  // Complete the two tangent returns without coplanar overlapping top faces.
  B(cx, cy - radius, crest - 0.102, 6.284, 1.183, deck, slate);
  B(0.034, cy, crest - 0.102, cx, 1.183, deck, slate);
  const coping = (x, y, r, t, z) => {
    B(x, y, z - 0.037, r, t, z + 0.073, granite);
    B(x - 0.012, y - 0.011, z + 0.068, r + 0.013, t + 0.014, z + 0.121, zinc);
  };
  coping(0.022, cy, 0.179, 1.183, deck);
  coping(0.163, 1.039, 6.275, 1.183, deck);
  coping(cx, cy - radius - 0.033, 6.293, cy - radius + 0.102, deck);
  coping(6.167, cy - radius + 0.109, 6.286, 1.061, deck);
  B(3.133, -4.191, baseZ, 6.284, 0.148, crest - 0.018, pink);
  B(6.138, -6.844, baseZ, 13.091, 0.142, 37.035, pink);
  B(13.078, -4.52, baseZ, 16.273, 0.081, h, pink);
  B(6.05, -6.921, 36.891, 13.196, 0.14, 37.192, granite);
  B(0.074, -1.169, h, 6.192, 1.183, crest - 0.058, granite);
  B(6.122, -6.88, 37.181, 13.166, 0.118, 37.214, ash);
  coping(6.046, -6.919, 6.18, -4.262, 37.214);
  coping(6.156, -6.915, 13.198, -6.803, 37.214);
  coping(13.039, -6.798, 13.192, 0.092, 37.214);
  coping(6.286, 0.033, 13.076, 0.141, 37.214);
  B(13.126, -4.476, h - 0.023, 16.249, 0.033, h + 0.039, ash);
  coping(13.14, -4.525, 16.291, -4.39, h + 0.037);
  coping(16.16, -4.367, 16.29, 0.039, h + 0.037);

  for (let k = 0; k < 9; k++) {
    const a = baseZ + (k * (37.035 - baseZ)) / 9;
    for (let [x, r, y] of [
      [3.379, 5.842, -4.191],
      [6.81, 12.443, -6.85],
      [13.484, 15.847, -4.519],
    ]) {
      if (x > 13 && k === 8) continue;
      B(x, y - 0.031, a + 0.239, r, y + 0.101, a + 2.334, sea);
      panel(x, r, y - 0.081, a + 0.256, a + 2.319, glazing(-7));
      const panes = x === 6.81 ? 5 : 2;
      for (let i = 0; i <= panes; i++) {
        const u = x + ((r - x) * i) / panes;
        B(u - 0.022, y - 0.109, a + 0.226, u + 0.028, y + 0.053, a + 2.355, wash);
      }
      B(x, y - 0.132, a + 0.976, r, y + 0.066, a + 1.017, wash);
    }
  }
  for (let u of [6.133, 13.1])
    for (let k = 0; k < 9; k++) {
      const a = baseZ + (k * (37.035 - baseZ)) / 9;
      B(u - 0.069, -6.501, a + 0.381, u + 0.072, -4.662, a + 2.423, sea);
      B(u - 0.103, -5.489, a + 0.387, u + 0.108, -5.423, a + 2.416, wash);
    }
}
export function lunarCourt() {
  // Retaining walls frame only the visible approach to the garage.
  const ramp = (x, y, d = 0) => v(x, y, 0.255 + Math.max(0, x - 1531.97) * 0.021 + d);
  B(1529.212, 1108.002, 0.172, 1541.382, 1111.901, 0.239, slate);
  for (const [a, b] of [
    [1529.212, 1531.97],
    [1531.97, 1539.764],
  ]) {
    quad(ramp(a, 1108.002), ramp(b, 1108.002), ramp(b, 1111.902), ramp(a, 1111.902), slate);
  }
  quad(
    ramp(1539.764, 1108.002),
    v(1541.382, 1108.002, 0.24),
    v(1541.382, 1111.901, 0.24),
    ramp(1539.764, 1111.901),
    slate,
  );

  for (let j = 0; j < 19; j++)
    rod(ramp(1530.067 + j * 0.482, 1108.183), ramp(1530.067 + j * 0.482, 1111.68), 0.012, iron, 5);
  for (let j = 0; j < 13; j++) {
    const x = 1529.31 + j * 0.816;
    B(x, 1111.677, 0.198, x + 0.816, 1111.996, 1.715 - j * 0.094, cream);
  }
  B(1529.202, 1108.352, 0.19, 1529.326, 1111.712, 2.916, ink);
  B(1529.202, 1108.164, 2.827, 1532.216, 1111.707, 3.018, lead);
  for (let j = 0; j < 9; j++) B(1529.32, 1108.423, 0.281 + j * 0.274, 1529.416, 1111.546, 0.363 + j * 0.274, iron);
  for (let j = 0; j < 12; j++)
    B(1532.19, 1108.314 + j * 0.271, 2.776, 1532.23, 1108.536 + j * 0.271, 3.012, j % 2 ? ink : park);
  B(1529.176, 1104.158, 0.103, 1533.526, 1107.928, 1.065, wall);
  B(1529.164, 1104.142, 1.029, 1533.554, 1107.933, 1.115, foot);
  B(1529.172, 1107.903, 0.166, 1538.42, 1108.056, 0.841, wall);
  for (let x of [1530.021, 1531.046, 1532.056, 1533.092])
    rod(v(x, 1104.734, 1.09), v(x, 1104.734, 1.554), 0.491, teal, 8, 0.204);
  B(1525.918, 1092.41, 0.182, 1533.441, 1104.112, 0.878, stone);
  for (let j = 0; j < 5; j++) {
    const x = 1535.275 - j * 0.371;
    B(x - 0.391, 1092.403, 0.153, x, 1104.113, 0.352 + j * 0.132, ash);
    B(x - 0.036, 1092.41, 0.34 + j * 0.132, x + 0.012, 1104.101, 0.363 + j * 0.132, granite);
  }
  for (let y of [1092.526, 1096.375, 1100.228, 1104.017]) {
    rod(v(1535.333, y, 1.207), v(1533.457, y, 1.907), 0.037, wash, 6);
    rod(v(1533.46, y, 1.904), v(1530.167, y, 1.904), 0.039, wash, 6);
    for (let [x, z] of [
      [1535.311, 1.216],
      [1533.461, 1.915],
      [1530.157, 1.901],
    ])
      rod(v(x, y, z - 0.979), v(x, y, z), 0.035, wash, 6);
  }
  B(1529.544, 1091.441, 0.183, 1535.404, 1092.401, 0.867, wall);
  B(1529.566, 1091.361, 0.851, 1535.461, 1092.463, 0.931, granite);
}
