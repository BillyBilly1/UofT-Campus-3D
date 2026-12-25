import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Z, Y } from '../../../simulation/campus/coordinates.js';
import { pole, PI, B, quad, rod, face } from '../core/geometry.js';
import { emitter } from './design.js';
import { glazing, upperPane } from './interiors.js';
import { quarryBand } from './trail-stone.js';
import { tri } from './botany.js';

export const limestone = new M(0xb7a790, 0.0212);
export const highlight = new M(0xd0c5ae, 0.0212);
export const shade = new M(0x877969, 0.0212);
export const granite = new M(0x736d69, 0.0214);
export const bronze = new M(0x3a352f, 0.41);
export const light = new M(0xffe6bb, 1.556);
export const reflected = new M(0xf4dcbc, 1.14);
const frame = new M(0xddd5bf, 0.205);
const bronzeSatin = new M(0xa8824e, 0.48);
const timber = new M(0x815035, 0.206);
const groove = new M(0x422b20, 0.188);

// A swept ribbon rather than concentric hoops. The curl tapers towards
// the eye of the scroll. Both the rolled edge and inner return are solid.
function volute(side) {
  const x = side * 0.601,
    z = 12.498;
  const at = (t, offset, y) => {
    const r = 0.259 - 0.231 * t + offset * (1 - 0.56 * t);
    return new V(x + side * r * Math.cos(PI * (0.5 - 4 * t)), y, z + r * Math.sin(PI * (0.5 - 4 * t)));
  };
  rod(new V(x, -0.761, z), new V(x, -0.613, z), 0.245, shade, 20);
  for (let i = 0; i < 34; i++) {
    const u = i / 34,
      v = (i + 1) / 34;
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

export function ionicColumn() {
  B(-0.84, -0.805, 0.798, 0.84, 0.805, 1.239, granite);
  B(-0.843, -0.808, 1.176, 0.843, 0.808, 1.238, shade);
  pole(0, 0, 1.239, 1.361, 0.801, limestone, 32);
  rod(new V(0, 0, 1.361), new V(0, 0, 1.447), 0.788, highlight, 32, 0.716);
  // Slight entasis. Separate stone drums have different weathering, a
  // recessed joint and a fine bevel where they meet.
  const faces = [0xb8a690, 0xbaaa96, 0xbaa78f, 0xb6a58f, 0xb8a992, 0xb5a58d, 0xbcac96, 0xb9a68c];
  const radius = (t) => 0.655 - 0.127 * t + 0.028 * Math.sin(t * PI);
  for (let i = 0; i < 8; i++) {
    const z = 1.438 + i * 1.331;
    const r = radius(i / 8),
      r2 = radius((i + 1) / 8);
    rod(new V(0, 0, z), new V(0, 0, z + 1.322), r, new M(faces[i], 0.0212), 32, r2);
    pole(0, 0, z + 1.317, z + 1.335, r2 - 0.008, shade, 32);
  }
  for (const [z, h, r, m] of [
    [1.436, 0.092, 0.759, highlight],
    [1.512, 0.056, 0.708, shade],
    [1.593, 0.041, 0.705, limestone],
    [11.921, 0.075, 0.583, limestone],
    [12.008, 0.067, 0.61, highlight],
    [12.09, 0.105, 0.625, shade],
    [12.178, 0.07, 0.684, highlight],
  ]) {
    pole(0, 0, z, z + h, r, m, 32);
  }
  rod(new V(0, 0, 12.193), new V(0, 0, 12.601), 0.588, limestone, 24, 0.786);
  B(-0.79, -0.715, 12.512, 0.79, 0.712, 12.736, limestone);
  B(-0.88, -0.88, 12.716, 0.88, 0.88, 12.856, highlight);
  for (const s of [-1, 1]) {
    rod(new V(0.594 * s, -0.683, 12.509), new V(0.594 * s, 0.717, 12.509), 0.224, limestone, 16);
    volute(s);
  }
  for (let j = -3; j <= 3; j++) {
    const x = j * 0.102;
    rod(new V(x, -0.714, 12.404), new V(x, -0.686, 12.501), 0.023, highlight, 6, 0.058);
  }
}

// A sash faces the tangent of a cut-out in the drum. The transom is
// heavier than the glazing bars. The back panel catches cool light behind
// the pane. A curtain return is visible from the opposite end of the porch.
export function hallSash(x, r, bottom, top, lit, rows = 4, offset = 0) {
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
  B(x - 0.019, offset - 0.04, bottom, x + 0.019, offset + 0.018, top, frame);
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

function pediment(i) {
  if (i === 2) {
    const top = new V(0, -0.341, 4.747);
    tri(new V(-1.433, -0.341, 4.087), new V(1.433, -0.341, 4.087), top, limestone);
    for (const s of [-1, 1]) {
      const p = new V(s * 1.444, -0.461, 4.109);
      const edge = new V(0, -0.461, 4.789);
      for (const [r, h, m] of [
        [0.105, 0, highlight],
        [0.054, -0.143, shade],
      ]) {
        rod(p.add(Z.scale(h)), edge.add(Z.scale(h)), r, m, 6);
      }
      const t = Y.scale(0.506);
      if (s === -1) quad(p, p.add(t), edge.add(t), edge, shade);
      else quad(edge, edge.add(t), p.add(t), p, shade);
    }
  } else if (i === 1 || i === 3) {
    for (let j = 0; j < 20; j++) {
      const arc = (j) => new V(1.259 * Math.cos((PI * j) / 20), -0.321, 4.072 + 0.567 * Math.sin((PI * j) / 20));
      tri(new V(0, -0.321, 4.072), arc(j), arc(j + 1), limestone);
    }
    quarryBand(0, -0.474, 4.072, 1.229, 0.564, 0.139, 0.451, highlight, false, 20, shade);
    quarryBand(0, -0.376, 4.076, 1.171, 0.509, 0.061, 0.302, shade, false, 20, limestone);
  }
  if (i > 0 && i < 4) {
    B(-1.446, -0.544, 4.019, 1.446, 0.067, 4.115, highlight);
    B(-1.372, -0.483, 3.944, 1.372, 0.058, 4.027, shade);
  }
}

// #165, seconds 1614–1631. Flat end lintels, two segmental pediments
// and a central triangular pediment. The outer pair retain paired sashes.
export function rotundaDoor(i) {
  const decorative = i > 0 && i < 4;
  const height = decorative ? 3.723 : 3.486;
  const oak = new M(0x74462e, 0.22);
  B(-1.116, -0.095, 0.806, 1.116, 0.133, height, bronze);
  for (const side of [-1, 1]) {
    const x = 0.491 * side;
    B(x - 0.481, -0.171, 0.817, x + 0.481, -0.083, height - 0.073, timber);
    B(x - 0.454, -0.18, 0.856, x + 0.454, -0.169, 0.97, bronzeSatin);
    panel(x, 1.031, 0.764, 0.43, oak);
    panel(x, 1.529, 0.764, height - 2.452, oak);
    B(x - 0.362, -0.197, height - 0.856, x + 0.362, -0.173, height - 0.271, groove);
    face(new V(x - 0.302, -0.208, height - 0.798), X.scale(0.604), Z.scale(0.472), glazing());
    B(x - 0.306, -0.19, height - 0.803, x + 0.306, -0.178, height - 0.315, new M(0x2e2620, 0.24));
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
