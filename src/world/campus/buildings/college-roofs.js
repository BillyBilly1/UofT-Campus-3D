// University College, the parts of the roof visible from Back Campus.
// City orthophoto (2024): high north strip, gravel main deck, two upstands,
// bank of fans and broad sheet-metal return over the east bay. Heights,
// fan guards and flashing profiles are inferred. Local +Y points south.
import { openPot } from './flues.js';
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { B, quad, rod, pole } from '../core/geometry.js';
import { Dice } from './design.js';
import { tri } from './botany.js';
import { lead, flash, shadow, salt, stone, iron, stripes } from './circle-north-stone.js';

const p = (x, y, z) => new V(x, y, z);
const zinc = new M(0x94968f, 0.32),
  cap = new M(0x617970, 0.388);
const grille = new M(0x383d40, 0.31),
  blade = new M(0x797f7f, 0.31);

function fan(x, y, z, r) {
  const at = (angle, radius, dz) => p(x + radius * Math.cos(angle), y + radius * Math.sin(angle), z + dz);
  pole(x, y, z - 0.014, z + 0.052, r, grille, 20);
  for (let j = 0; j < 8; ++j) {
    const a = (Math.PI * j) / 4;
    quad(
      at(a, r * 0.14, 0.08),
      at(a + 0.15, r * 0.91, 0.075),
      at(a + 0.56, r * 0.86, 0.126),
      at(a + 0.43, r * 0.17, 0.116),
      blade,
    );
    rod(at(a, r * 0.16, 0.175), at(a, r, 0.175), 0.012, iron, 4);
  }
  pole(x, y, z + 0.043, z + 0.206, 0.18 * r, zinc, 9);
  for (let j = 0; j < 20; ++j) {
    const a = (j * Math.PI) / 10,
      b = a + Math.PI / 10;
    quad(at(a, r, 0.042), at(b, r, 0.042), at(b, r, 0.184), at(a, r, 0.184), lead);
    for (const t of [0.54, 0.99]) rod(at(a, r * t, 0.189), at(b, r * t, 0.189), 0.014, iron, 4);
  }
}

function curb(l, b, r, t, z) {
  for (const x of [l, r]) B(x - 0.064, b - 0.083, 14.074, x + 0.064, t + 0.083, z, cap);
  for (const y of [b, t]) B(l, y - 0.074, 14.088, r, y + 0.074, z + 0.006, cap);
}

export function laidlawRoof() {
  const left = -0.232,
    right = 50.837,
    eave = 14.229,
    ridge = 16.62,
    start = -0.406,
    end = 5.49;
  B(left, start, 14.014, right, 22.712, eave, lead);
  const rng = new Dice(138609);
  for (let i = 0; i < 25; i++) {
    const x = left + ((right - left) * i) / 25;
    for (let j = 0; j < 4; j++) {
      const y = end + 4.292 * j;
      B(
        x + 0.005,
        y + 0.007,
        14.201,
        x + (right - left) / 25 - 0.006,
        y + 4.287,
        14.247,
        new M(rng.tint(0x877f76, 0.064), 0.0214),
      );
    }
  }
  stripes(p(left, start, eave), p(right, start, eave), p(right, end, ridge), p(left, end, ridge), 25, false);
  B(left, end - 0.127, eave, right, end, ridge, stone);
  for (const x of [left, right]) {
    const a = p(x, start, eave),
      b = p(x, end, ridge),
      c = p(x, end, eave);
    if (x === left) tri(a, b, c, stone);
    else tri(a, c, b, stone);
    rod(a, b, 0.112, salt, 5);
  }
  // Rolled copper crest. Sheet joints turn down the inner face.
  B(left - 0.031, end - 0.17, ridge - 0.046, right + 0.028, end + 0.109, ridge + 0.123, cap);
  for (let j = 0; j <= 50; j++) {
    const x = left + ((right - left) * j) / 50;
    B(x - 0.026, end - 0.067, eave, x + 0.025, end + 0.059, ridge + 0.018, lead);
  }
  for (const x of [left + 0.123, right - 0.123]) curb(x - 0.08, end, x + 0.08, 22.554, 14.666);
  B(left, 22.328, 14.201, right, 22.662, 14.662, stone);
  B(left - 0.056, 22.303, 14.641, right + 0.063, 22.747, 14.738, flash);
  for (const [l, b, r, t] of [
    [1.34, 8.36, 11.6, 14.19],
    [39.21, 8.21, 49.05, 14.26],
  ]) {
    curb(l, b, r, t, 14.63);
    B(l + 0.064, b + 0.07, 14.225, r - 0.064, t - 0.07, 14.332, new M(0x777470, 0.0214));
  }
  // Light-coloured rectangular housing inside the western curb.
  B(40.202, 10.411, 14.287, 47.002, 11.883, 14.948, zinc);
  B(40.146, 10.343, 14.916, 47.066, 11.966, 15.032, new M(0xbab6ab, 0.33));
  for (let i = 0; i < 8; i++) B(40.263 + i * 0.855, 10.356, 14.951, 40.3 + i * 0.855, 11.956, 15.074, lead);
  for (const [x, y, w, d] of [
    [25.57, 12.9, 5.96, 4.026],
    [31.27, 12.63, 2.226, 4.35],
    [35.77, 12.63, 2.226, 4.35],
  ]) {
    for (const s of [-1, 1])
      B(x + s * w * 0.418 - 0.103, y - d / 2, 14.206, x + s * w * 0.418 + 0.103, y + d / 2, 14.663, lead);
    const large = w > 4,
      top = large ? 15.888 : 15.013;
    B(x - w / 2, y - d / 2, 14.488, x + w / 2, y + d / 2, top, zinc);
    for (const s of [-1, 1]) {
      const u = y + (s * d) / 2;
      for (let h = 14.649; h < top - 0.084; h += 0.126)
        B(x - w / 2 + 0.074, u - 0.046, h, x + w / 2 - 0.074, u + 0.046, h + 0.081, grille);
    }
    if (large) fan(x, y, top, 1.782);
    else for (const s of [-1, 1]) for (const j of [-1, 0, 1]) fan(x + s * 0.503, y + j * 1.197, top, 0.42);
  }
  for (const d of [0, 0.245]) {
    const y = 10.51 + d;
    rod(p(25.14, y, 14.667), p(38.21, y, 14.667), 0.071, lead, 6);
    for (let j = 0; j < 4; j++) pole(26.3 + j * 3.9, y, 14.23, 14.65, 0.063, zinc, 5);
  }
  // At the museum corner the masonry continues above a lower flat deck.
  B(-7.821, -0.161, 14.07, -0.186, 23.334, 14.291, new M(0x817d74, 0.0214));
  curb(-7.687, 0.042, -0.379, 6.01, 14.748);
  curb(-7.684, 6.176, -0.361, 23.14, 14.574);
  for (let i = 1; i < 10; i++) B(-7.606 + i * 0.709, 6.276, 14.273, -7.569 + i * 0.709, 23.066, 14.315, lead);
}

// Western chimneys have a shallow head on individual corbel blocks.
// These stacks belong to the old dormitory range, not the modern addition.
export function chimneyHead(x) {
  const y = 4.455;
  B(x - 0.442, y - 0.636, 16.42, x + 0.442, y + 0.636, 21.124, new M(0xa3937b, 0.0215));
  for (const s of [-1, 1]) {
    for (let i = -1; i <= 1; i++) {
      B(x + i * 0.331 - 0.075, y + s * 0.601, 20.674, x + i * 0.331 + 0.075, y + s * 0.727, 20.982, salt);
      B(x + s * 0.399, y + i * 0.494 - 0.076, 20.674, x + s * 0.537, y + i * 0.494 + 0.076, 20.982, salt);
    }
    const a = y + s * 0.303;
    openPot(x, a, 21.284, 0.134, 0.248, 0.223, shadow, lead);
  }
  B(x - 0.514, y - 0.728, 20.937, x + 0.514, y + 0.728, 21.054, salt);
  B(x - 0.562, y - 0.761, 21.046, x + 0.562, y + 0.761, 21.209, stone);
  B(x - 0.583, y - 0.783, 21.206, x + 0.583, y + 0.783, 21.289, salt);
  // Skirt follows the inclined roof and turns up the flue.
  const edge = (u, v) => p(x + u, v, 14.251 + ((v + 0.25) * 5.466) / 6.2635 + 0.053);
  quad(edge(-0.62, 3.626), edge(0.62, 3.626), edge(0.62, 5.3), edge(-0.62, 5.3), lead);
}
