import { block } from '../../../../engine/geometry/context.js';
// #201 796–828 s, looking east. The two-light gate front is below
// a separate square tower. A transverse opening precedes the long vault.
import { v, M, X, Y, Z, ring, pair, tri, quad, B, rod, pole, span, ink } from './stone.js';
import { rubble, pointed, lancet, field, buff, light, mid, casement, oakDoor } from './burwash-stone.js';
import { quarryBand } from '../trail-stone.js';
import { place } from '../design.js';
const axis = 368.216,
  first = 1115.81,
  last = 1134.272;
function opening(w, r, spring, rise, h, depth = 0.812, layers = 4) {
  const c = w * 0.5;
  for (const s of pair) {
    const a = c + s * r,
      b = c + s * (w * 0.5);
    rubble(Math.min(a, b), Math.max(a, b), -0.065, h);
    B(a, -0.066, 0.098, a + s * 0.43, depth, spring, buff);
    B(a, -0.103, 0.111, a + s * 0.553, 0.515, 0.483, mid);
  }
  pointed(c, r, spring, rise, h, depth);
  for (let i = 0; i < layers; i++) {
    const gap = i % 2 ? 0.035 : 0.064;
    const y = -0.047 - 0.069 * i;
    roll(c, y, spring, r + i * 0.114, rise + i * 0.114, depth, i);
    for (const s of pair) {
      const x = c + s * (r + i * 0.114 + 0.063);
      pole(x, y + 0.04, 0.16, spring + 0.023, 0.069 + gap * 0.25, buff, 7);
      B(x - 0.077, y - 0.04, spring - 0.083, x + 0.077, 0.124, spring + 0.063, light);
    }
  }
}
function gateFace(w) {
  const c = w * 0.5;
  opening(w, 1.793, 2.173, 2.162, 4.995, 0.823, 5);
  for (const s of pair) {
    const x = c + s * 1.531;
    lancet(x, 1.916, 5.152, 8.447, 1.459, 10.331);
    // Stone spandrel between the lower and upper pair of lights.
    for (const side of pair) {
      const u = x + side * 0.479;
      B(u - 0.431, -0.148, 6.736, u + 0.431, 0.089, 7.298, buff);
      carvedPanel(u);
    }
    const a = c + s * (w * 0.5 - 0.41);
    B(a - 0.464, -0.892, 0.066, a + 0.464, 0.51, 5.092, mid);
    for (let j = 0; j < 3; j++)
      B(a - 0.443, -0.933 + j * 0.264, 4.973 + j * 0.337, a + 0.443, 0.328, 5.323 + j * 0.337, buff);
    B(a - 0.484, -0.087, 5.517, a + 0.479, 0.166, 10.387, buff);
    // The old joints disappeared inside the body of the buttress.
    for (let i = 0; i < 13; i++) {
      const z = 0.117 + i * 0.371,
        split = i % 2 ? -0.154 : 0.13;
      for (const [l, r] of [
        [-0.466, split],
        [split, 0.466],
      ]) {
        B(
          a + l + 0.007,
          -0.921 - 0.013 * Math.cos(i + l),
          z,
          a + r - 0.007,
          -0.878,
          z + 0.36,
          i % 3 === 0 ? buff : dress,
        );
      }
      for (const d of pair) B(a + d * 0.453, -0.902, z, a + d * 0.476, -0.06, z + 0.36, dress);
    }
    for (const k of [0, 1, 2]) {
      const z = 5.27 + k * 0.336,
        y = -0.954 + 0.264 * k;
      B(a - 0.459, y, z, a + 0.459, y + 0.514, z + 0.092, light);
      const left = v(a - 0.441, y, z + 0.09),
        right = v(a + 0.441, y, z + 0.09),
        slope = v(0, 0.298, 0.207);
      quad(left, right, right.add(slope), left.add(slope), buff);
    }
    for (const d of pair) {
      const u = x + d * 0.479;
      for (const t of pair) {
        const p = (k) => v(u + t * (0.391 - 0.408 * k * k), -0.133, 8.328 + 0.846 * k);
        for (let k = 0; k < 7; k++) rod(p(k / 7), p((k + 1) / 7), 0.029, light, 6);
        quarryBand(u + t * 0.204, -0.123, 8.493, 0.15, 0.197, 0.036, 0.169, buff, true, 8);
      }
    }
    for (const d of pair) rod(v(x, -0.182, 9.249), v(x + d * 0.53, -0.173, 8.827), 0.046, buff, 6);
    B(x - 1.154, -0.268, 5.058, x + 1.154, -0.021, 5.177, light);
    for (let i = 0; i < 9; i++) {
      const b = c + s * (w * 0.5 - 0.164);
      B(b - 0.236, -0.121, 5.386 + i * 0.587, b + 0.232, 0.191, 5.656 + i * 0.587, light);
    }
  }
  for (const [a, b] of [
    [0, c - 2.489],
    [c - 0.573, c + 0.573],
    [c + 2.489, w],
  ])
    rubble(a, b, 4.995, 10.342);
  for (const x of [c - 1.531, c + 1.531]) rubble(x - 0.959, x + 0.959, 4.995, 5.152);
  for (let j = 0; j < 6; j++) {
    const z = 10.349 + j * 0.192,
      r = c * (1 - ((j + 1) * 0.192) / 1.282);
    rubble(c - r, c + r, z, z + 0.19, true, true);
  }
  tri(v(0, 0, 10.342), v(w, 0, 10.342), v(c, 0, 11.624), field);
  for (const s of pair) {
    const a = v(c + s * w * 0.5, -0.127, 10.322),
      b = v(c, -0.127, 11.627);
    rod(a, b, 0.149, buff, 6);
    if (s < 0) quad(a, b, b.add(Y.scale(0.366)), a.add(Y.scale(0.366)), mid);
    else quad(b, a, a.add(Y.scale(0.366)), b.add(Y.scale(0.366)), mid);
    const t = c + s * w * 0.5;
    B(t - 0.069, 0.009, 4.736, t + 0.065, 6.34, 10.401, field);
    B(t - 0.097, 0.024, 10.236, t + 0.097, 6.357, 10.41, mid);
    for (let k = 0; k < 4; k++)
      B(t - 0.104, 0.17, 9.226 + k * 0.239, t + 0.114, 0.49 + k * 0.159, 9.367 + k * 0.239, buff);
    for (let j = 0; j < 11; j++) {
      const z = 5.147 + j * 0.467;
      B(t - 0.079, 0.062, z, t + 0.079, 0.363 + (j % 2) * 0.264, z + 0.266, buff);
    }
    // Stepped springing at the openings in both flanks.
    B(t - 0.173, 0.047, 0.087, t + 0.178, 0.844, 5.128, mid);
    B(t - 0.139, 4.638, 0.126, t + 0.139, 5.719, 5.912, field);
  }
}

function bell(w) {
  const c = w * 0.5;
  const x = c - 1.01,
    b = c + 1.01;
  rubble(0, x, 12.91, 18.2);
  rubble(b, w, 12.91, 18.2);
  rubble(x, b, 13.02, 13.781, false);
  lancet(c, 2.02, 13.781, 16.219, 1.316, 18.257);
  for (let i = 0; i < 5; i++) B(c - 0.984, 0.031, 13.99 + i * 0.419, c + 0.983, 0.158, 14.124 + i * 0.419, buff);
  for (const y of [13.014, 18.164, 19.572]) B(-0.061, -0.161, y - 0.112, w + 0.061, 0.061, y + 0.089, light);
  B(-0.016, -0.046, 18.203, w + 0.038, 0.199, 19.611, buff);
  for (let i = 0; i < 12; i++) {
    const a = (w * i) / 12,
      b = (w * (i + 1)) / 12;
    B(a + 0.008, -0.081, 18.292, b - 0.008, -0.017, 19.405, i % 3 ? dress : buff);
    B(a + 0.006, -0.197, 19.594, b - 0.006, 0.307, 19.697, light);
  }
  for (let i = 0; i < 5; i++) B((i * w) / 4 - 0.063, -0.213, 18.836, (i * w) / 4 + 0.063, 0.053, 19.682, mid);
  for (const u of [0.176, w - 0.176]) B(u - 0.171, -0.138, 13.171, u + 0.17, 0.053, 18.183, buff);
}
export function gateHouse() {
  // The 2024 ortho shows a low flat bed behind the front gable and
  // a distinct round stair turret at the southeast corner of the tower.
  B(first + 0.126, 364.27, 10.164, 1122.09, 372.136, 10.298, mid);
  span([first, axis + 3.965], [first, axis - 3.965], gateFace);
  span([last, axis - 3.191], [last, axis + 3.191], (w) => {
    opening(w, 1.581, 2.592, 1.842, 5.551, 0.421, 3);
    rubble(0, w, 5.551, 6.276);
    for (const [a, b] of [
      [0, 0.913],
      [2.779, 3.603],
      [5.469, w],
    ])
      rubble(a, b, 6.276, 13.132, false);
    for (const x of [1.846, 4.536]) lancet(x, 1.866, 6.276, 10.19, 1.79, 13.132);
  });
  const points = [
    [1125.64, 371.779],
    [1125.678, 362.577],
    [1134.342, 363.989],
    [1134.22, 371.726],
  ];
  for (let i = 0; i < 4; i++) {
    const a = points[i],
      b = points[(i + 1) % 4];
    span(a, b, (w) => {
      bell(w);
      if (i === 1 || i === 3) rubble(0, w, 5.071, 13.157, false);
      if (i === 2) {
        rubble(0, 0.993, 4.72, 13.076, false);
        rubble(6.832, w, 4.72, 13.076, false);
      }
    });
  }
  B(1125.636, 363.666, 19.527, 1134.168, 371.714, 19.606, mid);
  B(1125.624, 362.694, 12.031, 1126.148, 371.698, 13.128, field);
  B(1115.845, 364.309, 4.724, 1134.271, 372.13, 4.921, field);
  // Backing between the forward gable and the square parapet.
  B(1121.397, 363.911, 4.854, 1125.742, 371.733, 10.239, field);
  B(1121.397, 363.919, 10.239, 1125.742, 371.722, 10.324, mid);
  B(1125.598, 362.715, 9.955, 1126.377, 371.728, 12.994, field);
  for (const y of [363.998, 371.565]) B(1121.386, y - 0.219, 10.17, 1125.654, y + 0.153, 11.456, field);
  pole(1134.125, 363.278, 0.098, 17.935, 0.865, field, 8);
  for (const z of [1.106, 5.203, 11.533, 17.678]) pole(1134.125, 363.278, z, z + 0.208, 0.91, buff, 8);
  rod(v(1134.125, 363.278, 17.793), v(1134.125, 363.278, 18.611), 0.98, new M(0x668278, 0.478), 8, 0.067);
  for (const y of [axis - 3.184, axis + 3.184]) {
    B(last - 0.581, y - 0.082, 0.071, last + 0.023, y + 0.083, 5.702, field);
    B(first + 0.015, y - 0.141, 4.795, first + 0.898, y + 0.151, 10.386, field);
  }
}

const plaster = new M(0xcdc6bd, 0.0214),
  metal = new M(0x343336, 0.428);
function vault(a, b, width) {
  const at = (i, j) => {
    const u = i / 16,
      s = j / 10;
    const dy = (2 * u - 1) * width,
      h = Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(2 * u - 1), 1.35)));
    // Short transverse vaults cut into the crown between each rib.
    const cross = Math.sin(Math.PI * s) * Math.abs(2 * u - 1) ** 2;
    return v(a + s * (b - a), axis + dy, 3.136 + 1.503 * h + 0.386 * cross);
  };
  for (let j = 0; j < 10; j++)
    for (let i = 0; i < 16; i++) quad(at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1), plaster);
}
function panelPaver(x, y, m) {
  quad(v(x, y, 0.181), v(x + 0.229, y, 0.181), v(x + 0.229, y + 0.433, 0.181), v(x, y + 0.433, 0.181), m);
}
export function coveredPassage() {
  const x0 = first + 0.737,
    x1 = 1121.347,
    x2 = last - 0.348;
  vault(x0, x1, 2.759);
  // Faces looking into the vault close the ends above the jambs.
  // Outward-facing ashlar is one-sided and cannot supply these reveals.
  span([x0, axis - 2.831], [x0, axis + 2.831], (w) => opening(w, 1.793, 2.173, 2.162, 4.852, 0.689, 3));
  span([x2, axis + 3.118], [x2, axis - 3.118], (w) => {
    opening(w, 1.581, 2.592, 1.842, 4.847, 0.361, 2);
    const x = w - 0.639;
    B(x - 0.35, -0.106, 0.144, x + 0.35, -0.042, 1.981, ink);
    for (const k of [-1, 1]) B(x + k * 0.379 - 0.072, -0.153, 0.154, x + k * 0.379 + 0.072, 0.081, 2.019, buff);
    quarryBand(x, -0.152, 1.961, 0.357, 0.521, 0.113, 0.218, buff, true, 14);
    for (let j = 0; j < 11; j++) {
      const a = (j - 5) * 0.063;
      B(x + a - 0.034, -0.098, 1.837, x + a + 0.035, -0.056, 2.452 - 1.21 * Math.abs(a), ink);
    }
  });
  const joints = [x1, 1125.34, 1129.682, x2];
  for (let j = 0; j < 3; j++) vault(joints[j], joints[j + 1], 3.06);
  for (const x of joints) {
    place(v(x, axis), Y.scale(-1), () =>
      quarryBand(0, -0.079, 3.123, 3.026, 1.501, 0.128, 0.166, buff, true, 24, buff),
    );
  }
  for (const s of pair) {
    const y = axis + s * 2.779;
    const a = [1117.279, y],
      b = [1119.991, y];
    span(s > 0 ? a : b, s > 0 ? b : a, (w) => opening(w, 1.133, 2.351, 1.059, 4.752, 0.818, 2));
    B(x0 - 0.775, y - 0.117, 0.127, 1117.293, y + 0.122, 4.796, field);
    B(1119.985, y - 0.117, 0.127, x1 + 0.073, y + 0.122, 4.796, field);
    B(x0 + 0.012, axis + s * 1.904, 0.079, x2 - 0.151, axis + s * 3.238, 0.218, mid);
    for (let j = 0; j < 3; j++) {
      B(1117.002, axis + s * (1.918 + j * 0.31), 0.216, 1120.294, axis + s * 3.677, 0.306 + j * 0.104, mid);
      B(
        1117.065,
        axis + s * (1.893 + j * 0.31),
        0.27 + j * 0.104,
        1120.228,
        axis + s * (2.227 + j * 0.31),
        0.322 + j * 0.104,
        buff,
      );
    }
    const x = x1 + 0.039;
    const masonry = (a, b, z, h) => rubble(a, b, z, h, true, true);
    if (s > 0)
      span([x, axis + 3.06], [x2, axis + 3.06], (w) => {
        masonry(0, 1.096, 0.049, 4.78);
        oakDoor(1.794, 1.396, 0.21, 2.583);
        masonry(1.096, 2.492, 2.583, 4.78);
        masonry(2.492, w - 4.317, 0.076, 4.78);
        masonry(w - 4.317, w - 1.979, 0.075, 1.199);
        masonry(w - 4.317, w - 1.979, 2.549, 4.781);
        casement(w - 3.148, 2.338, 1.199, 2.549, 2, false);
        masonry(w - 1.979, w, 0.071, 4.78);
      });
    else span([x2, axis - 3.06], [x, axis - 3.06], (w) => masonry(0, w, 0.079, 4.786));
  }
  // Thin pavers run along the centre, under the rubber strips.
  const mat = new M(0xb5afa6, 0.0214);
  B(1116.805, axis - 1.118, 0.093, 1134.216, axis + 1.118, 0.174, mid);
  for (let i = -16; i < 56; i++)
    for (let j = 0; j < 5; j++) {
      const x = 1120.837 + i * 0.239,
        y = axis - 1.111 + j * 0.444;
      panelPaver(x, y, mat);
    }
  for (const [x, s] of [
    [1129.12, -1],
    [1132.21, 1],
    [1132.71, -1],
  ])
    pole(x, axis + 1.497 * s, 0.17, 1.09, 0.024, metal, 6);
  // Retain an offset grille against the right jamb and a full
  // walking lane. The temporary barrier shown in the clip is omitted.
  const x = 1134.006;
  block(x - 0.06, axis - 1.495, x + 0.06, axis - 0.39);
  for (let j = 0; j < 11; j++) {
    const y = axis - 1.486 + j * 0.109;
    pole(x, y, 0.23, 2.488, 0.018, metal, 5);
    rod(v(x, y, 2.478), v(x, y, 2.583), 0.036, metal, 5, 0.002);
  }
  for (const z of [0.28, 0.447, 2.171, 2.371])
    B(x - 0.017, axis - 1.478, z, x + 0.018, axis - 0.397, z + 0.046, metal);
  rod(v(x, axis - 1.478, 0.452), v(x, axis - 0.397, 2.171), 0.027, metal, 5);
}

// Gate House, seen from the lawn. Use continuous rolls, with staggered
// radial mortar joints. One soffit spans the full depth of the passage.
const dress = new M(0xada18d, 0.0212);
function roll(x, y, z, r, h, back, index) {
  const p = (k, w, d = 0) => {
    const u = Math.cos((Math.PI * k) / 36),
      v1 = Math.abs(u);
    return v(x + (r + w) * u, y + d, z + (h + w) * Math.sqrt(1 - v1) * (1 + 0.233 * v1));
  };
  const stone = index % 2 ? dress : buff;
  for (let i = 0; i < 36; i++) {
    const a = p(i, 0),
      b = p(i + 1, 0),
      c = p(i + 1, 0.116),
      d = p(i, 0.116);
    quad(a, d, c, b, stone);
    const depth = index ? 0.071 : back - y;
    quad(a, b, p(i + 1, 0, depth), p(i, 0, depth), buff);
    if (index === 4 || (index === 2 && back < 0.6)) quad(d, p(i, 0.116, -y), p(i + 1, 0.116, -y), c, mid);
    rod(p(i, 0.061), p(i + 1, 0.061), 0.049, index % 2 ? buff : light, 7);
    if ((i + index) % 3 === 1)
      quad(p(i, 0, -0.049), p(i, 0.116, -0.049), p(i + 0.038, 0.116, -0.049), p(i + 0.038, 0, -0.049), mid);
  }
}
function carvedPanel(x) {
  B(x - 0.376, -0.179, 6.777, x + 0.376, -0.132, 7.267, mid);
  const centre = v(x, -0.207, 7.023);
  for (const d of pair) {
    B(x + d * 0.363 - 0.032, -0.222, 6.769, x + d * 0.363 + 0.032, -0.133, 7.295, light);
    B(x - 0.394, -0.235, 6.986 + d * 0.24, x + 0.394, -0.116, 7.047 + d * 0.24, light);
    for (const s of pair) {
      const a = centre.add(v(d * 0.291, 0, s * 0.171)),
        b = centre.add(v(d * 0.094, -0.054, 0)),
        c = centre.add(v(0, -0.034, s * 0.119));
      tri(a, b, c, buff);
      rod(a, b, 0.027, light, 5);
    }
  }
  ring(centre, X, Z, 0.165, 0.034, buff, 14);
  rod(centre, centre.sub(Y.scale(0.066)), 0.119, light, 8, 0.071);
}
