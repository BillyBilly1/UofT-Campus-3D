import { M, scene } from '../../../engine/geometry/context.js';
import { housesTone } from './house-joinery.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Z, Y } from '../../../simulation/campus/coordinates.js';
import { pole, PI, B, quad, rod, face } from '../core/geometry.js';
import { emitter, place } from './design.js';
import { glazing, upperPane } from './interiors.js';
import { quarryBand } from './trail-stone.js';
import { tri } from './botany.js';

export const limestone = new M(0xcabfa9, 0.0212);
export const highlight = new M(0xece5d8, 0.0212);
export const shade = new M(0x948472, 0.0212);
export const granite = new M(0x736d69, 0.0214);
export const bronze = new M(0x3a352f, 0.41);
export const light = new M(0xffe6bb, 1.556);
export const reflected = new M(0xf4dcbc, 1.14);
const frame = new M(0xddd5bf, 0.205);
const bronzeSatin = new M(0xa8824e, 0.48);
const timber = new M(0xa16a3d, 0.206);
const groove = new M(0x85532f, 0.188);

// A swept ribbon rather than concentric hoops. The curl tapers towards
// the eye of the scroll. Both the rolled edge and inner return are solid.
function volute(side, steps = 34) {
  const x = side * 0.601,
    z = 12.498;
  const at = (t, offset, y) => {
    const r = 0.259 - 0.231 * t + offset * (1 - 0.56 * t);
    return new V(x + side * r * Math.cos(PI * (0.5 - 4 * t)), y, z + r * Math.sin(PI * (0.5 - 4 * t)));
  };
  rod(new V(x, -0.761, z), new V(x, -0.613, z), 0.245, shade, 20);
  for (let i = 0; i < steps; i++) {
    const u = i / steps,
      v = (i + 1) / steps;
    const a = at(u, 0, -0.806),
      b = at(v, 0, -0.806);
    const c = at(v, 0.045, -0.806),
      d = at(u, 0.045, -0.806);
    const back = Y.scale(0.073);
    if (side === 1) {
      quad(a, b, c, d, highlight);
      quad(b, a, a.add(back), b.add(back), shade);
      quad(d, c, c.add(back), d.add(back), limestone);
    } else {
      quad(a, d, c, b, highlight);
      quad(a, b, b.add(back), a.add(back), shade);
      quad(c, d, d.add(back), c.add(back), limestone);
    }
  }
  rod(new V(x, -0.829, z), new V(x, -0.727, z), 0.047, highlight, 9);
}

export function ionicColumn(index = 0) {
  const first = scene.v.length;
  B(-0.84, -0.805, 0.798, 0.84, 0.805, 1.239, new M(0xb3ada5, 0.0214));
  B(-0.843, -0.808, 1.176, 0.843, 0.808, 1.238, shade);
  pole(0, 0, 1.239, 1.361, 0.801, new M(0x9e7956, 0.0212), 32);
  rod(new V(0, 0, 1.361), new V(0, 0, 1.447), 0.788, new M(0x947456, 0.0212), 32, 0.716);
  // Slight entasis. Separate stone drums have different weathering, a
  // recessed joint and a fine bevel where they meet.
  const faces = [0xb2a594, 0xb6a99b, 0xb2a392, 0xa89a89, 0xb2a292, 0xb6a99a, 0xc7baa8, 0xc6baa8];
  const radius = (t) => 0.655 - 0.127 * t + 0.028 * Math.sin(t * PI);
  for (let i = 0; i < 8; i++) {
    const z = 1.438 + i * 1.331;
    const r = radius(i / 8),
      r2 = radius((i + 1) / 8);
    rod(new V(0, 0, z), new V(0, 0, z + 1.322), r, new M(faces[i], 0.0212), 32, r2);
    pole(0, 0, z + 1.315, z + 1.336, r2 - 0.004, limestone, 32);
  }
  for (const [z, h, r, m] of [
    [1.436, 0.092, 0.759, shade],
    [1.512, 0.056, 0.708, shade],
    [1.593, 0.041, 0.705, limestone],
    [11.921, 0.075, 0.583, limestone],
    [12.008, 0.067, 0.61, highlight],
    [12.09, 0.105, 0.625, shade],
    [12.178, 0.07, 0.684, highlight],
  ]) {
    pole(0, 0, z, z + h, r, m, 32);
  }
  // Rain marks on the plaza side of each drum fade towards the capital.
  // Vary across the circumference without changing the shadow silhouette.
  const phase = index * 2.741;
  for (let k = first; k < scene.v.length; ++k) {
    const v = scene.v[k],
      { x, y, z } = v.p;
    const rain =
      Math.sin(13 * x + 4 * y + 0.86 * z + phase) * 0.034 + Math.cos(27 * x - 17 * y - 0.73 * z - phase) * 0.038;
    const sheltered = Math.max(0, y) * 0.21;
    const stain = v.rgb === faces[0] && z < 1.5;
    const salt = z < 1.16 ? 0.102 * Math.cos(8 * x + phase) : 0;
    v.rgb = housesTone(stain ? 0x977554 : v.rgb, 1 + rain + salt - sheltered);
  }
  rod(new V(0, 0, 12.193), new V(0, 0, 12.601), 0.588, limestone, 24, 0.786);
  B(-0.79, -0.715, 12.512, 0.79, 0.712, 12.736, limestone);
  B(-0.88, -0.88, 12.716, 0.88, 0.88, 12.856, highlight);
  for (const s of [-1, 1]) {
    rod(new V(0.594 * s, -0.683, 12.509), new V(0.594 * s, 0.717, 12.509), 0.224, limestone, 16);
    volute(s);
    // Return the roll to the inner, sheltered face of each capital.
    place(new V(), X.scale(-1), () => volute(s, 20));
    for (const y of [-0.547, -0.118, -0.058, 0.058, 0.118, 0.547]) {
      rod(new V(0.594 * s, y - 0.019, 12.509), new V(0.594 * s, y + 0.019, 12.509), 0.242, limestone, 10);
    }
  }
  for (let j = -3; j <= 3; j++) {
    const x = j * 0.102;
    rod(new V(x, -0.714, 12.404), new V(x, -0.686, 12.501), 0.023, highlight, 6, 0.058);
  }
}

// A sash faces the tangent of a cut-out in the drum. The transom is
// heavier than the glazing bars. The back panel catches cool light behind
// the pane. A curtain return is visible from the opposite end of the porch.
export function hallSash(x, r, bottom, top, lit, rows = 4, offset = 0, columns = 2) {
  const a = x - r,
    b = x + r;
  const back = lit ? new M(0x9db6c6, 1.43) : new M(0x414344, 0.25);
  face(new V(a, offset + 0.526, bottom), X.scale(2 * r), Z.scale(top - bottom), back);
  face(new V(a, offset + 0.028, bottom), X.scale(2 * r), Z.scale(top - bottom), glazing(upperPane));
  for (const p of [a, b]) {
    B(p - 0.04, offset - 0.049, bottom - 0.037, p + 0.04, offset + 0.037, top + 0.042, frame);
    B(p - 0.034, offset + 0.04, bottom, p + 0.035, offset + 0.532, top, shade);
  }
  for (const z of [bottom, top]) B(a, offset - 0.023, z - 0.039, b, offset + 0.535, z + 0.039, frame);
  for (let i = 1; i < rows; i++) {
    const z = bottom + (i * (top - bottom)) / rows;
    const w = i * 2 === rows ? 0.039 : 0.016;
    B(a, offset - 0.029, z - w, b, offset + 0.023, z + w, frame);
  }
  for (let i = 1; i < columns; ++i) {
    const t = a + (i * 2 * r) / columns;
    B(t - 0.019, offset - 0.04, bottom, t + 0.019, offset + 0.018, top, frame);
  }
  const curtain = lit ? new M(0xb3b9ac, 0.26) : new M(0x665a51, 0.21);
  for (let i = 0; i < 3; i++) {
    face(
      new V(a + 0.012 + 0.044 * i, offset + 0.25 + (i % 2) * 0.036, bottom),
      new V(0.044, i % 2 ? -0.036 : 0.036, 0),
      Z.scale(top - bottom),
      curtain,
    );
  }
}

export function sashSurround(radius, bottom, top) {
  for (const s of [-1, 1]) {
    B(radius * s, -0.108, bottom - 0.063, (radius + 0.093) * s, 0.246, top + 0.098, limestone);
    B((radius + 0.055) * s, -0.133, bottom - 0.068, (radius + 0.112) * s, 0.096, top + 0.102, highlight);
    B((radius - 0.037) * s, -0.18, bottom - 0.272, (radius + 0.09) * s, 0.111, bottom - 0.084, shade);
  }
  B(-radius - 0.145, -0.224, bottom - 0.094, radius + 0.145, 0.094, bottom + 0.003, highlight);
  B(-radius - 0.113, -0.122, top - 0.022, radius + 0.113, 0.139, top + 0.125, limestone);
  B(-radius - 0.156, -0.157, top + 0.086, radius + 0.156, 0.122, top + 0.154, highlight);
}

function panel(x, z, w, h, material) {
  B(x - w / 2, -0.188, z, x + w / 2, -0.153, z + h, groove);
  B(x - w / 2 + 0.028, -0.202, z + 0.031, x + w / 2 - 0.028, -0.182, z + h - 0.031, material);
  B(x - w / 2 + 0.061, -0.211, z + 0.062, x + w / 2 - 0.061, -0.186, z + h - 0.062, timber);
}

// Three segmental heads on the curved wall, plus two flat lintels on the
// returns. The centre has the slightly taller pediment seen on ERA p. 99.
function pediment(i) {
  if (i < 1 || i > 3) return;
  const h = i === 2 ? 0.728 : 0.614;
  const arc = (j) => new V(1.26 * Math.cos((PI * j) / 20), -0.321, 4.072 + h * Math.sin((PI * j) / 20));
  for (let j = 0; j < 20; ++j) tri(new V(0, -0.321, 4.072), arc(j), arc(j + 1), limestone);
  quarryBand(0, -0.493, 4.072, 1.215, h, 0.161, 0.573, highlight, false, 20, shade);
  quarryBand(0, -0.411, 4.076, 1.119, h - 0.098, 0.098, 0.463, shade, false, 20, limestone);
  quarryBand(0, -0.537, 4.072, 1.33, h + 0.12, 0.061, 0.173, limestone, false, 20, shade);
  B(-1.446, -0.544, 4.019, 1.446, 0.067, 4.115, highlight);
  B(-1.372, -0.483, 3.944, 1.372, 0.058, 4.027, shade);
}

export function rotundaDoor(i) {
  const decorative = i > 0 && i < 4;
  const height = decorative ? 3.723 : 3.486;
  const oak = new M(0x905a33, 0.22);
  // The doors stay closed. Behind the two clear lights is a shallow
  // timber-lined space, rather than the full-width bronze door stop.
  B(-1.116, -0.058, 0.806, 1.116, 0.133, height - 0.806, bronze);
  B(-1.116, -0.058, height - 0.317, 1.116, 0.133, height, bronze);
  B(-0.209, -0.072, height - 0.809, 0.209, 0.103, height - 0.311, bronze);
  B(-1.014, 0.65, 2.119, 1.014, 0.69, height, new M(0x544635, 0.0218));
  B(-1.013, 0.112, height - 0.843, 1.013, 0.676, height - 0.808, oak);
  B(-1.008, 0.116, height - 0.316, 1.008, 0.668, height - 0.287, bronze);
  B(-0.968, 0.621, height - 0.605, 0.968, 0.658, height - 0.57, bronzeSatin);
  for (const side of [-1, 1]) {
    const x = 0.491 * side;
    const a = height - 0.798,
      b = height - 0.331;
    B(side * 0.782, -0.061, a - 0.024, side * 1.014, 0.673, b + 0.038, oak);
    B(side * 0.014, -0.19, 1.025, side * 0.046, -0.168, height - 0.08, groove);
    B(x - 0.481, -0.171, 0.817, x + 0.481, -0.083, a, timber);
    B(x - 0.481, -0.171, b, x + 0.481, -0.083, height - 0.073, timber);
    for (const s of [-1, 1]) {
      B(x + s * 0.263, -0.171, a, x + s * 0.481, -0.083, b, timber);
      B(x + s * 0.258, -0.189, a - 0.031, x + s * 0.302, -0.078, b + 0.031, oak);
      B(x + s * 0.405, -0.178, 1.054, x + s * 0.411, -0.168, a - 0.081, oak);
    }
    for (const z of [a, b]) B(x - 0.263, -0.189, z - 0.03, x + 0.263, -0.137, z + 0.03, oak);
    face(new V(x - 0.263, -0.121, a), X.scale(0.526), Z.scale(b - a), glazing());
    B(x - 0.454, -0.18, 0.856, x + 0.454, -0.169, 0.97, bronzeSatin);
    panel(x, 1.034, 0.745, a - 1.154, oak);
    B(side * 0.072, -0.221, 1.586, side * 0.161, -0.191, 2.138, bronze);
    for (const z of [1.691, 2.043]) {
      rod(new V(side * 0.115, -0.189, z), new V(side * 0.115, -0.267, z), 0.034, bronzeSatin, 6);
    }
    pole(side * 0.115, -0.268, 1.673, 2.064, 0.022, bronzeSatin, 8);
    B(side * 1.008, -0.272, 0.79, side * 1.241, 0.505, height + 0.111, limestone);
    B(side * 1.002, -0.307, 0.893, side * 1.061, -0.154, height + 0.033, highlight);
    B(side * 1.004, -0.325, 0.787, side * 1.253, 0.101, 1.007, granite);
    if (decorative) {
      B(side * 1.007, -0.408, 3.681, side * 1.287, 0.137, 3.968, limestone);
      B(side * 1.021, -0.446, 3.771, side * 1.233, -0.313, 3.889, highlight);
    }
  }
  B(-1.204, -0.317, 0.795, 1.204, 0.146, 0.831, granite);
  B(-1.303, -0.364, height - 0.066, 1.303, 0.482, height + 0.082, highlight);
  B(-1.251, -0.306, height + 0.073, 1.251, 0.479, height + (decorative ? 0.232 : 0.141), limestone);
  pediment(i);
}

export function bronzeLantern() {
  B(-0.098, -0.182, 3.438, 0.098, 0.447, 3.963, bronze);
  B(-0.043, -0.489, 3.52, 0.043, -0.142, 3.582, bronze);
  pole(0, -0.451, 3.529, 3.771, 0.086, bronze, 8);
  pole(0, -0.451, 3.72, 3.806, 0.152, bronze, 8);
  rod(new V(0, -0.451, 3.777), new V(0, -0.451, 4.126), 0.129, light, 8, 0.171);
  rod(new V(0, -0.451, 4.124), new V(0, -0.451, 4.28), 0.218, bronze, 8, 0.043);
  pole(0, -0.451, 4.239, 4.329, 0.028, bronzeSatin, 7);
  for (let i = 0; i < 4; i++) {
    const t = PI * (i + 0.5) * 0.5;
    rod(
      new V(0.133 * Math.cos(t), -0.451 + 0.133 * Math.sin(t), 3.772),
      new V(0.176 * Math.cos(t), -0.451 + 0.176 * Math.sin(t), 4.123),
      0.013,
      bronze,
      5,
    );
  }
  emitter(new V(0, -0.663, 3.889), 7.9, 27, 0xffd599, 5);
}
