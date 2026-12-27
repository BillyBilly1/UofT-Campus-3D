import { exposedAggregate } from '../../../../engine/materials/masonry.js';
import { readingBay } from './formwork.js';
// The two outer faces of a pointed reading bay are asymmetric in the
// ACO street photographs. Exposed aggregate wraps onto one return. The
// opposite point has a bronze window strip, not another stack panel.
import { M, rod, quad, stone, warm, pebbles, grout, bronze, sill, curtain } from './cast.js';
const tooth = new M(0x716e6b, exposedAggregate);
const dark = new M(0x413f3d, exposedAggregate);
const arris = new M(0x92918b, exposedAggregate);
const face = new M(0x838381, exposedAggregate);
const drip = new M(0x716859, 0.0214);

// One V-cut per casting line. Only the broad faces are ribbed. The
// short returns close against the side of the window recess.
export function fluting(f, a, b, z, h, d, pitch, mat = face, outer = arris) {
  const n = Math.max(1, Math.round((b - a) / pitch)),
    step = (b - a) / n;
  for (let k = 0; k < n; k++) {
    const x = a + k * step;
    const p = (s, t, dx) => f.at(x + s * step, t, d + dx);
    const strip = (u, x0, w, x1, m) => quad(p(w, z, x1), p(u, z, x0), p(u, h, x0), p(w, h, x1), m);
    strip(0, 0, 0.23, 0.049, outer);
    // Split the exposed crown into two broken bevels. Alternate the
    // aggregate batch subtly along the zig-zag of each form.
    const k0 = 0.421 + 0.117 * Math.sin(k*18.97 + a);
    strip(0.23, 0.049, k0, 0.063, k%7 === 2 ? outer : mat);
    strip(k0, 0.063, 0.71, 0.049, (k+3)%9 === 1 ? tooth : mat);
    strip(0.71, 0.049, 1, 0, dark);
  }
}

export function pointedStudy(f, mirrored, z) {
  const w = f.width;
  const left = mirrored ? w * 0.48 : 0.15;
  const right = mirrored ? w - 0.17 : w * 0.43;
  const a = mirrored ? 0.1 : right,
    b = mirrored ? left : w - 0.11;
  for (const x of [0, w - 0.139]) f.ledge(x, x + 0.139, z, 59.83, -0.27, 0.139, warm);
  f.ledge(a, b, z, 59.62, -0.31, 0.096, pebbles);
  fluting(f, a, b, z + 0.04, 59.59, 0.097, 0.148);
  for (let i = 0; i < 6; i++) {
    const y = z + i * 4.045;
    curtain(f, left, right, y, y + 3.786, 2, -0.126, 1.03, { split: 0, light: false });
    readingBay(f,left,right,y,y+3.786,-0.126,i+Number(mirrored));
    f.ledge(left, right, y + 3.785, y + 4.061, -0.29, 0.098, bronze);
    f.ledge(a, b, y + 3.935, y + 4.063, 0.081, 0.16, stone);
  }
  f.ledge(-0.055, w + 0.055, 58.982, 59.711, -0.29, 0.185, warm);
  f.ledge(0.008, w - 0.007, 59.676, 59.808, -0.148, 0.22, stone);
  // High frame above the recessed triangular floor. Leave the two
  // side apertures open above the roof of the six glazed floors.
  for (const x of [0, w - 0.532]) f.ledge(x, x + 0.532, 59.681, 61.734, -0.319, 0.17, stone);
  f.ledge(-0.027, w + 0.027, 61.19, 61.761, -0.322, 0.172, warm);
  f.ledge(-0.05, w + 0.05, 61.723, 61.829, -0.349, 0.191, sill);
  for (let x = 0.15; x < w; x += 1.37) f.panel(x, x + 0.018, 61.205, 61.733, 0.177, grout);
}

export function bracket(f, x, half, reach, z, h) {
  const dripY = reach + 0.038;
  f.ledge(x - half - 0.039, x + half + 0.039, z - 0.043, z + 0.126, reach - 0.174, dripY, stone);
  f.ledge(x - half + 0.015, x + half - 0.015, h - 0.579, h - 0.447, reach - 0.276, reach + 0.019, drip);
  for (const side of [-1, 1]) {
    const t = x + side * (half - 0.164);
    for (let y = z + 0.835; y < h - 0.586; y += 0.83) f.panel(t - 0.165, t + 0.165, y, y + 0.018, reach + 0.012, grout);
    f.ledge(t - 0.206, t + 0.206, h - 0.119, h + 0.115, -0.006, reach + 0.067, sill);
    f.ledge(t - 0.173, t + 0.173, z + 0.588, z + 0.669, reach - 0.124, reach + 0.029, warm);
  }
  const dx = half - 0.344;
  f.ledge(x - dx, x + dx, z + 1.445, z + 1.561, reach - 0.215, reach + 0.047, warm);
  fluting(f, x - dx, x + dx, z + 0.625, z + 1.448, reach - 0.119, 0.122, tooth);
  const pane = reach - 0.215;
  f.ledge(x - dx + 0.124, x + dx - 0.124, z + 1.883, z + 1.977, pane - 0.865, pane - 0.268, warm);
  for (const s of [-1, 1]) {
    const t = x + s * (dx - 0.225);
    f.ledge(t - 0.045, t + 0.045, z + 1.484, z + 1.902, pane - 0.719, pane - 0.608, bronze);
  }
}

// Board joints turn underneath the cantilever. Lines follow the inclined
// planes, very slightly outside their faces, all the way to the mitre.
export function boardMarks(a, b, c, d) {
  for (let j = 1; j < 10; j++) {
    const q = j / 10;
    const l = a.add(d.sub(a).scale(q)),
      r = b.add(c.sub(b).scale(q));
    rod(l, r, 0.017, drip, 4);
  }
  rod(b, c, 0.055, stone, 5);
}

// ERA east door and ACO street detail. Ceiling pans under the smooth
// lintel and narrow backlit glass transoms, not a second awning.
export function eastDoor(f, a, b) {
  f.ledge(a + 0.014, b - 0.014, 3.265, 3.355, -0.466, 0.487, grout);
  for (let i = 0; i < 9; i++) {
    const x = a + ((b - a) * (i + 0.5)) / 9;
    f.ledge(x - 0.026, x + 0.026, 3.224, 3.289, -0.435, 0.485, bronze);
  }
  for (const x of [a, b - 0.138]) {
    f.ledge(x, x + 0.138, 0.155, 3.307, -0.448, 0.082, bronze);
    f.ledge(x - 0.009, x + 0.151, 0.241, 0.477, -0.39, 0.126, stone);
    for (let k = 0; k < 5; k++) f.ledge(x + 0.046, x + 0.092, 0.511 + 0.52 * k, 0.572 + 0.52 * k, -0.018, 0.108, warm);
  }
  f.ledge(a, b, 0.162, 0.183, -0.155, 0.237, grout);
  for (let k = 0; k < 4; k++) f.ledge(a, b, 0.182, 0.194, -0.111 + 0.086 * k, -0.081 + 0.086 * k, stone);
}
