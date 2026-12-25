// The entrance is against the old masonry return, not in the middle of the
// podium. 138723 is the low wing, 138719 the set-back tower and south drum.
// See docs/facades.md for viewpoints and the limits of the measurements.
import { M, group, block } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { bahenStair as stair } from '../../../simulation/campus/bahen.js';
import { B, face, rod, pole } from '../core/geometry.js';
import { place, label, emitter } from './design.js';
import { curtain, southStair } from './portals.js';
import { rail } from './landmarks.js';
import { glazing, railPane, upperPane } from './interiors.js';
import { reveal, aluminium, bronze } from './reveals.js';

const buff = new M(0xd4bf95, 0.0215),
  cream = new M(0xe0d7c4, 0.0214);
const granite = new M(0x635f5e, 0.0212),
  charcoal = new M(0x363536, 0.26);
const dark = new M(0x263033, 0.35),
  white = new M(0xe0dfd8, 0.43);
const teal = new M(0x567d7b, 0.48),
  glow = new M(0xffe6c1, 1.54);

function eastDoors() {
  const { radius, run, rise, tread } = stair;
  southStair(radius, -run, 5, rise, tread, granite);
  for (const x of [-3.52, 3.52]) {
    rail(new V(x, -5.9, 0.21), new V(x, -4.15, 0.801), Y);
    B(x - 0.35, -3.96, 0.795, x + 0.35, -0.14, 1.01, granite);
  }
  // Stone side return against the old brick building, and the shallow
  // stainless control pedestal beside the southernmost door.
  B(-4.54, -0.22, 0.1, -3.96, 1.87, 12.98, buff);
  B(-3.72, -0.94, 0.802, -3.08, -0.47, 1.835, aluminium);
  B(-3.74, -0.96, 1.83, -3.06, -0.45, 1.96, white);
  B(-3.59, -0.967, 1.86, -3.22, -0.955, 1.91, charcoal);
  B(3.13, -3.8, 0.8, 4.23, -2.97, 1.96, granite);
  B(3.12, -3.815, 1.96, 4.24, -2.96, 2.01, aluminium);
  B(3.26, -3.824, 0.89, 3.91, -3.806, 1.88, white);
  for (const z of [1.01, 1.69]) B(3.26, -3.832, z, 3.91, -3.82, z + 0.035, dark);
  // Five narrow, light-coloured doors in a deep stainless transom.
  B(-3.97, 0.005, 0.04, 3.97, 6, 0.8, granite);
  B(-3.99, 0.16, 0.8, -3.95, 6, 12.97, buff);
  B(-3.98, 5.97, 0.78, 4, 6.04, 12.99, new M(0x60625c, -1.35));
  for (let j = 0; j < 5; j++) {
    const x = -2.96 + j * 1.07;
    curtain(x, 1.07, 0.08, 0.801, 3.22, white, true, j % 2 === 0);
    for (const a of [x, x + 0.965]) B(a, -0.02, 0.8, a + 0.105, 0.074, 3.23, white);
    B(x, -0.022, 0.8, x + 1.07, 0.077, 1.07, white);
    B(x, -0.022, 3.015, x + 1.07, 0.077, 3.225, white);
    curtain(x, 1.07, 3.72, 0.801, 3.22, aluminium, true, j % 2 === 0);
  }
  for (const [a, b] of [
    [-4, -2.96],
    [2.39, 3.98],
  ])
    curtain(a, b - a, 0.08, 0.8, 3.22, bronze, false, false);
  B(-3.99, -0.11, 3.22, 3.99, 3.95, 3.42, aluminium);
  for (const x of [-2, 0, 2]) B(x - 0.38, 1.93, 3.184, x + 0.38, 2.05, 3.22, glow);
  // Clear skylight behind the projecting canopy, with transverse bridges.
  face(new V(-3.98, 0.087, 3.42), X.scale(7.96), Z.scale(9.56), glazing());
  for (let i = 0; i <= 4; i++) {
    const x = -3.98 + i * 1.99;
    B(x - 0.046, -0.028, 3.42, x + 0.046, 0.34, 13, aluminium);
  }
  for (const z of [4.84, 8.69, 12.86]) {
    B(-4, -0.032, z, 4, 0.28, z + 0.13, aluminium);
    B(-4, 2.94, z - 0.17, 4, 6, z + 0.035, cream);
    B(-4, 3.03, z - 0.215, 4, 3.2, z - 0.177, glow);
  }
  for (let i = 0; i <= 8; i++) {
    const x = -3.98 + i * 0.995;
    B(x - 0.048, -4.36, 3.773, x + 0.048, 0.25, 3.925, bronze);
    B(x - 0.083, -4.39, 3.729, x + 0.083, 0.12, 3.777, charcoal);
    if (i < 8) face(new V(x, -4.42, 3.937), X.scale(0.995), Y.scale(4.48), glazing(railPane));
    if (i % 2 === 0) rod(new V(x, -2.76, 3.54), new V(x, -2.76, 3.782), 0.025, bronze);
  }
  B(-4, -4.43, 3.892, 4, -4.376, 3.97, teal);
  B(-3.99, -2.862, 3.28, 4, -2.68, 3.664, new M(0x302725, 0.27));
  label(
    'BAHEN CENTRE FOR INFORMATION TECHNOLOGY',
    new V(0, -2.868, 3.475),
    X,
    7.48,
    0.184,
    0.028,
    new M(0xf8eee0, -1.42),
  );
  emitter(new V(0, 1.5, 2.99), 5, 1.21, 0xffdfb0);
}

function glassBox() {
  // Suspended two-level reading bay, glazed on three sides, point fixings.
  const a = 3.94,
    b = 8.72,
    d = -3.08;
  B(a, 0.91, 4.5, b, 1.1, 14.42, new M(0x425965, 0.32));
  face(new V(a, d, 4.54), X.scale(b - a), Z.scale(9.87), glazing());
  for (const x of [a, b]) {
    face(new V(x, d, 4.54), Y.scale(3.99), Z.scale(9.87), glazing(railPane));
    for (const y of [d, d + 1.48, -0.06]) B(x - 0.018, y, 4.54, x + 0.018, y + 0.034, 14.43, teal);
  }
  for (const z of [4.36, 8.74, 13.04]) {
    B(a, d, z, b, 1, z + 0.238, aluminium);
    B(a, d + 0.06, z - 0.052, b, 1, z, cream);
    if (z > 5) B(a + 0.63, d + 0.76, z - 0.124, b - 0.77, d + 0.93, z - 0.05, glow);
  }
  for (const z of [4.75, 6.69, 8.85, 10.97, 13.14, 14.39]) {
    B(a, d - 0.024, z, b, d + 0.019, z + 0.027, teal);
    for (let j = 0; j <= 3; j++) {
      const x = a + ((b - a) * j) / 3;
      B(x - 0.055, d - 0.068, z - 0.05, x + 0.055, d + 0.18, z + 0.052, aluminium);
    }
  }
  for (let i = 1; i < 3; i++) {
    const x = a + ((b - a) * i) / 3;
    B(x - 0.015, d - 0.022, 4.57, x + 0.015, d + 0.01, 14.41, teal);
    face(new V(x, d, 4.61), Y.scale(0.36), Z.scale(9.77), glazing(railPane));
  }
  for (const z of [4.62, 9]) {
    for (let i = 0; i < 3; i++) {
      const x = 4.82 + 1.44 * i;
      B(x - 0.42, -2.22, z + 0.36, x + 0.42, -1.49, z + 0.53, bronze);
      B(x - 0.42, -1.6, z + 0.4, x + 0.42, -1.46, z + 1.05, new M(i === 1 ? 0x925043 : 0x334650, 0.0218));
      for (const s of [-1, 1]) B(x + s * 0.32 - 0.024, -2.1, z, x + s * 0.32 + 0.024, -1.54, z + 0.39, charcoal);
    }
    pole(6.41, -1.31, z + 2.48, z + 4.12, 0.016, bronze);
    pole(6.41, -1.31, z + 2.24, z + 2.58, 0.144, glow);
  }
}

function eastWing() {
  const end = 34.13;
  B(3.98, 0.01, 0.028, end, 3.47, 0.36, granite);
  B(3.98, 0.14, 4.21, end, 3.52, 4.39, cream);
  B(3.98, 3.47, 0.36, end, 3.61, 4.24, new M(0x725843, -1.38));
  for (let i = 0; i < 20; i++) {
    const x = 3.98 + ((end - 3.98) * i) / 20,
      w = (end - 3.98) / 20;
    face(new V(x, 0.07, 0.36), X.scale(w), Z.scale(3.85), glazing());
    B(x - 0.046, -0.05, 0.36, x + 0.046, 0.18, 4.22, bronze);
    B(x, 0.86, 3.13, x + w, 1, 3.4, new M(0x70291f));
    B(x + 0.23, -0.09, 3.75, x + 0.51, 0.31, 4.2, new M(0xf9d093, 1.25));
    if (i % 3 !== 0) {
      B(x + 0.14, 0.79, 1.07, x + 1.34, 1.58, 1.17, new M(0xb88454, 0.0218));
      for (const a of [x + 0.21, x + 1.21]) B(a, 0.84, 0.36, a + 0.058, 1.53, 1.08, charcoal);
      B(x + 0.46, 1.71, 0.36, x + 0.97, 2.05, 1.35, bronze);
    }
  }
  for (const x of columns) {
    pole(x, -0.74, 0.14, 4.39, 0.346, charcoal, 20);
    pole(x, -0.74, 0.14, 0.33, 0.375, granite, 18);
    B(x - 0.27, -1.36, 4.025, x + 0.27, 1.62, 4.39, precastBeam);
  }
  B(end - 0.08, -0.698, 0.04, end + 0.04, 2.17, 13, buff);
  B(8.72, -0.69, 4.36, end, 1.13, 5.28, buff);
  B(8.72, -0.69, 12.37, end, 1.13, 13, buff);
  B(8.69, -0.754, 12.99, end + 0.04, 1.14, 13.1, bronze);
  for (const [a, b] of [
    [8.72, 10.63],
    [12.66, 14.28],
    [16.31, 19.15],
    [24.44, 27.45],
    [31.22, end],
  ]) {
    B(a, -0.69, 5.28, b, 0.05, 12.37, buff);
    B(a, -0.699, 5.246, b, -0.682, 5.29, buff);
  }
  for (const [a, b, n] of [
    [10.63, 12.66, 1],
    [14.28, 16.31, 1],
    [19.15, 24.44, 3],
    [27.45, 31.22, 2],
  ]) {
    const tall = n === 3;
    const z = tall ? 5.28 : 6.05,
      head = tall ? 12.37 : 10.15;
    if (!tall) {
      B(a, -0.69, 5.28, b, 0, z, buff);
      B(a, -0.69, head, b, 0, 12.37, buff);
    }
    face(new V(a, -0.44, z), X.scale(b - a), Z.scale(head - z), glazing(upperPane));
    B(a, 1.08, z, b, 1.14, head, new M(0x475153, 0.23));
    for (let j = 0; j <= n; j++) {
      const x = a + ((b - a) * j) / n;
      B(x - 0.05, -0.708, z, x + 0.05, 1.11, head, bronze);
    }
    B(a, -0.73, z, b, 1.15, z + 0.14, aluminium);
    B(a, -0.68, head - 0.12, b, 1.1, head, bronze);
    if (tall)
      for (let j = 0; j < 13; j++) {
        const h = z + 0.31 + j * 0.53;
        face(new V(a, -1.32, h), X.scale(b - a), new V(0, 0.61, 0.124), glazing(railPane));
        B(a, -1.36, h - 0.045, b, -1.29, h + 0.045, teal);
        for (const x of [a + 0.29, b - 0.29]) B(x - 0.026, -1.32, h - 0.05, x + 0.026, -0.61, h + 0.028, aluminium);
      }
  }
}
const precastBeam = new M(0xb8afa0, 0.0214);
const columns = [4.27, 7.47, 10.67, 13.87, 17.07, 20.27, 23.47, 26.67, 29.87, 33.07];

export function bahen() {
  group('Bahen Centre / St George portico');
  const { x, y, radius, run } = stair;
  place(new V(x, y, 0), Y, () => {
    eastDoors();
    glassBox();
    eastWing();
  });
  block(x - 0.19, y - radius, x + 0.13, y + 34.13);
  for (const offset of [-3.52, 3.52]) block(x + 3.95, y + offset - 0.055, x + run, y + offset + 0.055);
  block(x + 0.47, y - 3.72, x + 0.94, y - 3.08);
  block(x + 2.97, y + 3.13, x + 3.82, y + 4.23);
  for (const offset of columns) block(x + 0.414, y + offset - 0.324, x + 1.07, y + offset + 0.324);
}

// The drum has six continuous slit windows, with a vertical cut back into
// the east end. Treat the dozens of small chords as one curved building.
function drum(f, i, h) {
  const w = f.width;
  const slot = i >= 14 && i < 22;
  if (i < 14 || (i >= 22 && i < 25)) {
    f.panel(0, w, 7.38, h, 0, cream);
    return;
  }
  const sill = 9.23,
    pitch = 4.14;
  let z = 7.38;
  for (let j = 0; j < 6; j++) {
    const lo = sill + j * pitch - (slot ? 0.85 : 0),
      hi = lo + (slot ? 3.63 : 1.67);
    f.ledge(0, w, z, lo, -0.49, 0, cream);
    f.panel(0, w, lo, hi, -0.88, new M(j % 3 ? 0x3c464a : 0x655c4a, 0.21));
    f.panel(0, w, lo, hi, -0.14, glazing(upperPane));
    if (i % 2 === 0) f.ledge(0, 0.048, lo, hi, -0.86, -0.085, aluminium);
    if (slot) f.panel(0, w, lo + 1.14, lo + 1.22, -0.078, bronze);
    z = hi;
  }
  f.ledge(0, w, z, h, -0.52, 0, cream);
  f.panel(0, w, h - 3.26, h - 3.15, 0.018, granite);
  f.ledge(0, w, h - 0.15, h + 0.075, -0.32, 0.065, aluminium);
}

function laboratory(f, low, h, bays) {
  const w = f.width,
    bay = w / bays;
  let z = low;
  for (let j = 0; j < 8; j++) {
    const a = 1.03 + 4.13 * j,
      b = a + 3.28;
    if (b <= low || a >= h) continue;
    f.panel(0, w, z, a, 0, cream);
    reveal(f, 0, w, Math.max(low, a), b, {
      divisions: bays * 3,
      transom: 0.71,
      frame: aluminium,
      depth: 1.48,
      tint: 0x546473,
    });
    f.ledge(0, w, b - 0.05, b + 0.16, -0.17, 0.44, cream);
    f.panel(0, w, Math.max(a, low), a + 0.71, -0.044, new M(0x617382, 0.29));
    for (let k = 0; k < bays; k++) {
      const x = (k + 0.82) * bay;
      f.panel(x - 0.16, x + 0.16, Math.max(a + 0.9, low), b - 0.29, -0.052, new M(0x394758, 0.4));
    }
    z = b + 0.16;
  }
  f.panel(0, w, z, h, 0, cream);
  for (let k = 0; k < bays; k++) {
    const x = k * bay;
    f.ledge(x, x + 0.22, low, 33.98, -0.19, 0.47, cream);
    f.ledge(x + 0.224, x + 0.294, low, 33.98, -0.04, 0.365, aluminium);
  }
  f.ledge(w - 0.17, w, low, 33.98, -0.13, 0.46, cream);
  f.ledge(0, w, 33.89, h, -0.13, 0.35, buff);
  f.ledge(0, w, h - 0.13, h + 0.075, -0.14, 0.46, bronze);
}

export function bahenWall(f, id, i, base, h) {
  const w = f.width;
  if (id === 138723) {
    // Projecting entrance and the full east wall are built as a single group.
    if (i >= 10 && i <= 15) return true;
    f.panel(0, w, base, h, 0, buff);
    if (w > 3.2 && base < 0.2) {
      f.ledge(0, w, 0.06, 0.77, 0, 0.09, granite);
      f.ledge(0, w, 4.2, 4.45, -0.1, 0.08, cream);
    }
    return true;
  }
  if (id === 138725) {
    // Existing brick link between the glass staircase and Koffler.
    f.panel(0, w, base, h, 0, new M(0x927253, 0.0215));
    f.ledge(0, w, h - 0.45, h + 0.05, -0.06, 0.24, teal);
    if (w > 2.2 && base < 1 && i !== 5) {
      f.ledge(0, w, 0.04, 1.04, -0.06, 0.09, cream);
      for (const z of [2, 6.34, 10.68]) {
        const n = Math.max(1, Math.round(w / 3.7));
        for (let j = 0; j < n; j++) {
          const x = ((j + 0.5) * w) / n;
          f.ledge(x - 0.78, x + 0.78, z - 0.12, z + 0.02, 0, 0.21, cream);
          f.panel(x - 0.66, x + 0.66, z, z + 2.53, 0.013, dark);
          f.panel(x - 0.59, x + 0.59, z + 0.12, z + 2.42, 0.036, new M(0x465156, 0.47));
          f.panel(x - 0.028, x + 0.028, z, z + 2.53, 0.06, bronze);
          f.panel(x - 0.66, x + 0.66, z + 1.69, z + 1.77, 0.065, bronze);
        }
      }
    }
    return true;
  }
  if (id !== 138719 && id !== 138724) return false;
  if (id === 138719 && i >= 12 && i < 47) {
    drum(f, i, h);
    return true;
  }
  // #174 105–178 s. The south lobby and western wall below the strip
  // windows are separate from the upper floors. Do not close the recess.
  if (id === 138719 && i === 47) {
    f.panel(0, w, 7.38, h, 0, cream);
    for (let j = 0; j < 6; j++) {
      const z = 9.17 + j * 4.14;
      f.ledge(0, w, z - 0.68, z - 0.47, 0, 0.26, cream);
      f.panel(0, w, z - 0.46, z + 2.84, 0.031, new M(0x354048, 0.13));
      f.panel(0, w, z - 0.46, z + 2.84, 0.32, glazing(upperPane));
      for (let x = 0.28; x < w; x += 1.49) f.ledge(x, x + 0.067, z - 0.48, z + 2.89, 0.017, 0.42, aluminium);
      f.panel(0, w, z + 1.81, z + 1.88, 0.399, aluminium);
    }
    return true;
  }
  if (id === 138719 && i === 48) {
    // Two service doors inset in a largely blank, pale brick lane.
    const x = w * 0.46;
    f.panel(0, x - 1.6, base, 7.38, 0, buff);
    f.panel(x + 1.6, w, base, 7.38, 0, buff);
    f.panel(x - 1.6, x + 1.6, 3.58, 7.38, 0, buff);
    f.panel(x - 1.6, x + 1.6, 0, 0.2, 0, granite);
    reveal(f, x - 1.6, x + 1.6, 0.2, 3.58, { divisions: 2, frame: white, transom: 0.74, blind: false, tint: 0xb09870 });
    for (const s of [-1, 1]) f.ledge(x + s * 0.13 - 0.02, x + s * 0.13 + 0.02, 0.89, 1.57, -0.12, 0.055, aluminium);
    laboratory(f, 7.38, h, Math.round(w / 4.46));
    return true;
  }
  if (w > 2.3 && base < 33 && id === 138719 && (i >= 49 || i === 0 || i === 5)) {
    laboratory(f, base, h, Math.max(1, Math.round(w / 3.68)));
  } else {
    f.panel(0, w, base, h, 0, cream);
    f.ledge(0, w, h - 0.16, h + 0.062, -0.15, 0.086, aluminium);
  }
  return true;
}
