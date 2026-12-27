// Edward Johnson, 80 Queen's Park. The 2024 city ortho resolves eight
// satellite domes around each larger light over the two foyer openings.
import {
  M,
  B,
  v,
  quad,
  rod,
  pole,
  segment,
  metal,
  zinc,
  aluminium,
  lamp,
  letters,
  pair,
  emitter,
} from '../park-east/common.js';
import { glazing } from '../interiors.js';
import { block } from '../../../../engine/geometry/context.js';
const seam = new M(0x696562, 0.28),
  foil = new M(0xbdbdba, 0.48),
  base = new M(0x625d59, 0.23),
  gravel = new M(0x827970, 0.0214),
  brick = new M(0x994d38, 0.0215),
  concrete = new M(0xada090, 0.0214),
  dark = new M(0x272829, 0.31),
  ochre = new M(0xad7b33, 0.17),
  caution = new M(0xddd4bf, 0.21);
function dome(x, y, z, r) {
  pole(x, y, z, z + 0.163, r + 0.071, metal, 16);
  pole(x, y, z + 0.163, z + 0.235, r + 0.044, aluminium, 16);
  // Opal glazing on an aluminium curb. End with a shallow circular cap.
  const mat = new M(0xd0d8d8, 0.48);
  const at = (j, t) =>
    v(
      x + Math.cos((j * Math.PI) / 8) * r * Math.cos(t),
      y + Math.sin((j * Math.PI) / 8) * r * Math.cos(t),
      z + 0.236 + r * 0.441 * Math.sin(t),
    );
  for (let i = 0; i < 16; i++) {
    for (let k = 0; k < 5; k++) {
      const t = (k * Math.PI) / 12,
        u = t + Math.PI / 12;
      quad(at(i, t), at(i + 1, t), at(i + 1, u), at(i, u), mat);
    }
    const tip = v(x, y, z + 0.236 + 0.441 * r);
    quad(at(i, (5 * Math.PI) / 12), at(i + 1, (5 * Math.PI) / 12), tip, tip, mat);
  }
}
function ventilator(x, y, z, r) {
  pole(x, y, z, z + 0.112, r * 1.246, metal, 12);
  pole(x, y, z + 0.106, z + 0.424, r, foil, 12);
  for (let i = 0; i < 4; i++)
    pole(x, y, z + 0.427 + i * 0.082, z + 0.489 + i * 0.082, r * 1.096, i % 2 ? foil : dark, 12);
  rod(v(x, y, z + 0.711), v(x, y, z + 0.892), r * 1.272, foil, 16, r * 0.411);
}
function tray(path, z) {
  for (let k = 1; k < path.length; k++) {
    const f = segment(path[k - 1], path[k]);
    for (const i of pair) f.ledge(0, f.width, z + 0.151, z + 0.23, i * 0.127 - 0.041, i * 0.127 + 0.041, foil);
    const n = Math.ceil(f.width / 1.567);
    for (let j = 0; j < n; j++) {
      const x = (j * f.width) / n;
      f.ledge(x, x + 0.283, z - 0.033, z + 0.076, -0.276, 0.271, seam);
      f.ledge(x + 0.076, x + 0.203, z + 0.075, z + 0.182, -0.247, 0.249, zinc);
    }
  }
}
export function roofWorks() {
  B(828.86, 382.21, 17.66, 846.78, 391.49, 18.93, gravel);
  B(828.788, 382.1, 18.93, 846.85, 391.67, 19.063, aluminium);
  B(829.079, 382.39, 19.06, 846.55, 391.372, 19.102, gravel);
  for (const zone of [
    [816.52, 858.57, 391.85, 411.36],
    [826.94, 849.04, 376.43, 391.53],
    [826.17, 848.854, 411.948, 435.65],
  ]) {
    const [l, r, a, b] = zone;
    for (let y = a; y < b; y += 0.797) B(l, y, 17.696, r, y + 0.027, 17.712, seam);
  }
  for (const [x, y] of [
    [831.27, 401.676],
    [844.053, 401.941],
  ]) {
    B(x - 3.421, y - 3.42, 17.69, x + 3.421, y + 3.419, 17.889, metal);
    B(x - 3.352, y - 3.353, 17.882, x + 3.352, y + 3.353, 17.923, base);
    for (let j = -5; j < 6; j++) B(x + j * 0.61, y - 3.31, 17.92, x + j * 0.61 + 0.021, y + 3.31, 17.964, seam);
    dome(x, y, 17.924, 0.947);
    for (let j = 0; j < 8; j++) {
      const a = (j * Math.PI) / 4;
      dome(x + Math.cos(a) * 1.963, y + Math.sin(a) * 1.963, 17.924, 0.598);
    }
  }
  for (const [x, y, z, r] of [
    [835.76, 428.77, 17.7, 0.534],
    [838.7, 418.19, 17.7, 0.613],
    [837.79, 443.941, 28.014, 0.692],
    [824.29, 388.34, 12.187, 0.373],
  ])
    ventilator(x, y, z, r);
  for (const [x, y, z] of [
    [826.08, 443.64, 28.01],
    [837.69, 447.67, 28.01],
    [848.92, 444.39, 28.01],
    [830.08, 419.75, 17.7],
    [844.61, 419.85, 17.7],
    [841.36, 408.42, 17.7],
  ]) {
    const w = z > 20 ? 1.018 : 0.524;
    B(x - w, y - 0.619 * w, z - 0.022, x + w, y + 0.629 * w, z + 0.356, seam);
    B(x - w - 0.041, y - 0.646 * w, z + 0.352, x + w + 0.041, y + 0.659 * w, z + 0.463, foil);
    for (const i of pair)
      B(x + i * 0.62 * w - 0.034, y - 0.61 * w, z + 0.461, x + i * 0.62 * w + 0.034, y + 0.607 * w, z + 0.52, zinc);
  }
  tray(
    [
      [838.72, 436.29],
      [838.68, 445.21],
      [852.82, 445.37],
      [852.93, 440.65],
    ],
    28.013,
  );
  tray(
    [
      [817.66, 438.99],
      [817.74, 436.6],
      [823.37, 436.64],
    ],
    28.014,
  );
  for (const [x, y] of [
    [818.25, 437.39],
    [822.49, 437.02],
    [852.9, 440.61],
  ]) {
    B(x - 0.352, y - 0.23, 28.016, x + 0.353, y + 0.23, 28.824, metal);
    for (let j = 0; j < 5; j++)
      B(x - 0.35, y - 0.271, 28.119 + j * 0.117, x + 0.35, y - 0.229, 28.147 + j * 0.117, zinc);
    pole(x, y, 28.813, 30.064, 0.046, metal, 6);
  }
  // Fixed service ladder at the re-entrant southwest corner.
  for (const t of pair) pole(825.96 + t * 0.319, 391.004, 12.16, 18.567, 0.029, metal, 6);
  for (let j = 0; j < 21; j++)
    rod(v(825.641, 391.004, 12.4 + j * 0.291), v(826.28, 391.004, 12.4 + j * 0.291), 0.018, zinc, 5);
}

// Cant the clerestory outward between the column slab and the brick shell.
export function roofLight(f) {
  const w = f.width,
    n = Math.max(1, Math.round(w / 2.042));
  const p = (x, t) => f.at(x, 12.144 + t * 1.341, 0.042 - (1 - t) * 0.637);
  f.panel(0, w, 12.132, 13.528, -1.825, base);
  for (let j = 0; j < n; j++) {
    const a = (w * j) / n,
      b = (w * (j + 1)) / n;
    quad(p(b, 0), p(a, 0), p(a, 1), p(b, 1), glazing(-7));
    for (const x of [a, b]) rod(p(x, 0), p(x, 1), j % 2 === 0 && x === a ? 0.091 : 0.037, metal, 6);
  }
  for (const x of [0, w]) {
    const side = [p(x, 0), p(x, 1), f.at(x, 13.49, -1.846), f.at(x, 12.125, -1.846)];
    quad(...(x === 0 ? side.reverse() : side), metal);
  }
  f.ledge(0, w, 13.37, 13.534, -0.581, 0.238, aluminium);
  f.ledge(0, w, 12.142, 12.231, -0.788, -0.406, metal);
}

// North loading bay between the ROM and the fly tower. The building's
// entrance faces east. The dock itself faces north and opens off the lane.
export function fly(f, z, h) {
  const w = f.width;
  if (f.n.y > 0.99) {
    const a = w - 8.212,
      b = w - 1.294;
    f.panel(0, w, 4.433, h, 0, brick);
    for (const [l, r] of [
      [0, a],
      [b, w],
    ]) {
      f.panel(l, r, z, 1.743, 0, concrete);
      f.panel(l, r, 1.743, 4.433, 0, brick);
    }
    f.ledge(a, b, z, 0.964, -0.351, 1.864, concrete);
    f.ledge(a - 0.032, b + 0.032, 0.956, 1.122, -0.396, 2.073, metal);
    f.ledge(a, b, 1.121, 4.433, -0.647, -0.32, dark);
    f.ledge(a, a + 2.193, 1.121, 4.433, -0.56, 0.051, brick);
    f.ledge(a + 0.563, a + 1.652, 1.127, 3.674, 0.014, 0.119, dark);
    f.ledge(a + 0.679, a + 0.973, 2.184, 2.221, 0.107, 0.155, foil);
    const middle = a + 3.56;
    for (const x of [a + 2.228, middle, b - 0.034]) f.ledge(x - 0.093, x + 0.098, 1.112, 4.473, -0.374, 0.094, metal);
    for (let j = 0; j < 20; j++)
      f.ledge(middle + 0.095, b - 0.123, 1.154 + j * 0.162, 1.198 + j * 0.162, -0.32, -0.28, base);
    f.ledge(a, b, 4.393, 4.516, -0.283, 0.144, dark);
    for (let j = 0; j < 9; j++) {
      const x = a + 0.096 + j * 0.804;
      f.ledge(x, x + 0.377, 1.045, 1.119, 2.074, 2.098, ochre);
    }
    for (const x of [a + 0.875, b - 0.647]) {
      f.ledge(x - 0.188, x + 0.185, 5.98, 6.311, -0.024, 0.297, metal);
      f.ledge(x - 0.144, x + 0.144, 5.924, 6.005, 0.106, 0.322, lamp);
    }
    emitter(f.at(b - 0.68, 5.873, 0.416), 5.67, 13, 0xffe3b7);
    const p = f.at(a, 0),
      q = f.at(b, 0, 2.074);
    block(p.x, p.y, q.x, q.y);
    f.ledge(0, w + 4.801, 0.037, 0.159, 0.002, 3.281, gravel);
    f.ledge(w - 1.324, w + 1.243, 0.161, 0.19, 0.006, 1.218, concrete);
    f.ledge(w + 1.19, w + 1.262, 0.177, 0.201, 0.004, 1.224, ochre);
    f.ledge(w - 1.258, w + 1.24, 0.177, 0.201, 1.183, 1.262, ochre);
  } else {
    const plinth = f.n.y < -0.98 ? 12.05 : 1.743;
    f.panel(0, w, z > 0 ? 12.05 : z, plinth, 0, concrete);
    f.panel(0, w, plinth, h, 0, brick);
    if (z < 0) for (let x = 1.52; x < w; x += 1.52) f.panel(x, x + 0.016, 0.12, plinth, 0.01, base);
    if (f.n.x > 0.96) {
      B(858.47, 432.66, 0.034, 862.71, 436.249, 0.149, gravel);
      f.ledge(0, w, 0.031, 0.157, -0.119, 4.76, gravel);
      f.ledge(0, w, 0.154, 0.193, -0.048, 1.237, concrete);
      f.ledge(0, w, 0.176, 0.207, 1.189, 1.261, ochre);
      for (let x = 0.12; x < w; x += 1.638) f.ledge(x, x + 0.016, 0.19, 0.198, 0.046, 1.152, base);
      for (const x of [0.731, w - 1.723]) {
        f.ledge(x - 0.367, x + 0.37, 2.914, 3.59, -0.032, 0.034, caution);
        letters(f, 'LOADING', x, 3.385, 0.626, 0.105, 0.051, dark);
        letters(f, 'DOCK', x, 3.228, 0.421, 0.099, 0.051, dark);
        f.panel(x - 0.222, x + 0.213, 3.034, 3.099, 0.051, ochre);
      }
      for (const x of [2.158, w - 2.241]) {
        f.ledge(x - 0.217, x + 0.237, 5.82, 6.259, -0.034, 0.394, metal);
        f.ledge(x - 0.176, x + 0.164, 5.788, 5.836, 0.151, 0.337, lamp);
      }
    }
  }
  f.ledge(-0.046, w + 0.046, h - 0.183, h + 0.194, -0.254, 0.132, aluminium);
  f.ledge(-0.058, w + 0.058, h + 0.187, h + 0.218, -0.288, 0.173, metal);
}
