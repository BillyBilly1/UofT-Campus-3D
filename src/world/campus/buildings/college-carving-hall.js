import { northLift } from '../../../simulation/campus/circle-north.js';
// Interior interpretation in the existing central bay. Sources include
// Toronto heritage report 264800, pp.17–19, 74–76 (wood, paired stair,
// polychrome floor). Routing and precise tile motifs are reconstructed.
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import {
  collegeAxis,
  collegeFloor,
  stepRun,
  stepRise,
  treadCount,
  stepStart,
} from '../../../simulation/campus/college-entry.js';
import { B, quad, face, rod, ring, pole } from '../core/geometry.js';
import { Dice, emitter, place } from './design.js';
import { quarryBand } from './trail-stone.js';

const basalt = new M(0x3d4144, 0.23),
  honey = new M(0xa47444, 0.0218),
  chestnut = new M(0x683f2d, 0.0218);
const walnut = new M(0x492f24, 0.0218),
  beech = new M(0x7b4f31, 0.0218),
  zinc = new M(0x544f42, 0.42);
const stone = new M(0xb8ae9c, 0.0212),
  ivory = new M(0xe3cda6, 0.0212);
const gold = new M(0xb98b48, 0.681),
  lead = new M(0x34312d, 0.339);
const cream = new M(0xd3bd91, 0.232),
  rust = new M(0x955037, 0.256),
  marine = new M(0x2b5355, 0.34);
const w = 2.5,
  floor = collegeFloor + stepRise * treadCount;
const high = stepStart + treadCount * stepRun;
const sides = [-1, 1];

function encaustic(y0, y1, h, columns) {
  if (!Number.isInteger(columns) || h < 0 || h > 1) throw Error('UC tile span or elevation');
  B(-2.98, y0, 0.066, 2.98, y1, h - 0.004, basalt);
  const d = 4.84 / columns,
    n = Math.ceil((y1 - y0) / d),
    dy = (y1 - y0) / n;
  const variation = new Dice(914868);
  const paint = [0xb5966f, 0xc4a478, 0xbf9b70];
  for (let i = 0; i < columns; i++)
    for (let j = 0; j < n; j++) {
      const y = y0 + j * dy + dy * 0.5,
        x = -2.42 + (i + 0.5) * d;
      const tone = variation.pick(paint);
      face(new V(x - 0.494 * d, y - dy * 0.494, h), X.scale(d * 0.988), Y.scale(dy * 0.988), new M(tone, 0.173));
      const edge = i === 0 || j === 0 || i === columns - 1 || j === n - 1;
      const motif = edge ? marine : (i + j) % 2 === 0 ? rust : cream;
      const center = new V(x, y, h + 0.0016);
      const diamond = (p, rx, ry, mat) =>
        quad(p.add(X.scale(rx)), p.add(Y.scale(ry)), p.sub(X.scale(rx)), p.sub(Y.scale(ry)), mat);
      diamond(center, d * 0.487, dy * 0.487, motif);
      diamond(center.add(Z.scale(0.001)), d * 0.334, dy * 0.334, edge ? cream : basalt);
      if (!edge)
        for (const u of sides)
          for (const v of sides) {
            const p = center.add(new V(u * d * 0.161, v * dy * 0.161, 0.0022));
            diamond(p, d * 0.123, dy * 0.123, (i + j) % 2 === 0 ? cream : rust);
          }
      face(
        center.add(new V(-0.046 * d, -0.046 * dy, 0.0032)),
        X.scale(0.092 * d),
        Y.scale(0.092 * dy),
        edge ? rust : marine,
      );
    }
  for (let s of sides) for (let x of [2.04, 2.443]) B(x * s, y0, h - 0.003, (x + 0.016) * s, y1, h + 0.004, gold);
}
function twinFlights() {
  const toe = stepStart;
  for (let s of sides) {
    for (let j = 0; j < treadCount; j++) {
      let y = toe + j * stepRun,
        z = collegeFloor + stepRise * (j + 1);
      B(0.004 * s, y, 0.161, 2.816 * s, y + stepRun - 0.004, z, stone);
      B(0.012 * s, y - 0.017, z - 0.035, 2.759 * s, y + 0.049, z + 0.0018, ivory);
      B(0.012 * s, y + 0.05, z, 2.759 * s, y + 0.062, z + 0.0024, basalt);
    }
    const x = s * 2.182;
    for (let j = 0; j <= 10; j++) {
      const y = toe - 0.213 + j * 0.245,
        z = collegeFloor + Math.max(0, j - 0.885) * 0.0625;
      pole(x, y, z - 0.115, z + 0.884, j % 5 === 0 ? 0.042 : 0.019, lead, 6);
      if (j % 5 === 0) pole(x, y, z + 0.777, z + 0.829, 0.06, gold, 7);
    }
    rod(new V(x, toe - 0.261, 1.029), new V(x, high + 0.044, floor + 0.819), 0.048, chestnut, 9);
    rod(new V(x, toe - 0.246, 0.744), new V(x, high + 0.025, floor + 0.535), 0.017, zinc, 6);
  }
}
function pendulum(y) {
  const top = 4.26;
  pole(0, y, 3.861, top, 0.019, lead, 8);
  for (let i = 0; i < 8; i++) {
    const a = (Math.PI * i) / 4;
    const x = 0.213 * Math.cos(a),
      q = 0.213 * Math.sin(a);
    rod(new V(0, y, 3.918), new V(x, y + q, 3.728), 0.014, gold, 5);
    pole(x, y + q, 3.466, 3.74, 0.014, lead, 5);
  }
  pole(0, y, 3.463, 3.745, 0.211, new M(0xffe6b6, 2.056), 8);
  for (let z of [3.473, 3.749]) ring(new V(0, y, z), X, Y, 0.217, 0.022, lead, 8);
  emitter(new V(0, y, 3.397), 8.4, 29.6, 0xffdeb9, 3);
}

// Glazed cabinets within the thickness of each old stone jamb. Vary
// spine widths and shelf occupancy without affecting any other random stream.
const clearPane = new M(0x948c7c, -8.411);
function shelfCase(a, b, y, bottom, top, seed, filled) {
  const d = new Dice(seed);
  const wood = new M(0x543423, 0.0218);
  const pages = new M(0xd6c49c, 0.22);
  const rows = Math.max(1, Math.round((top - bottom) / 0.387));
  const stride = (top - bottom) / rows;
  const at = (y0, x0, x1, z0, z1, t, mat) => B(x0, y0, z0, x1, y0 + t, z1, mat);
  at(y + 0.253, a - 0.014, b + 0.014, bottom, top, 0.05, wood);
  for (const x of [a, b]) at(y + 0.016, x - 0.021, x + 0.021, bottom, top, 0.248, beech);
  for (let k = 0; k <= rows; k++) {
    const h = bottom + k * stride;
    if (!filled && k > 0 && k < rows) continue;
    at(y + 0.017, a, b, h - 0.033, h, 0.248, chestnut);
    at(y + 0.012, a, b, h - 0.025, h - 0.018, 0.007, gold);
    if (k === rows || !filled) continue;
    const stop = b - d.sample(0.01, 0.22);
    for (let x = a + 0.023; x < stop; ) {
      let w = d.sample(0.036, 0.077),
        depth = d.sample(0.039, 0.097);
      if (x + w >= b - 0.031) break;
      let high = h + d.sample(0.52, 0.858) * stride;
      const book = new M(
        d.pick([0x594135, 0x382827, 0x7a452c, 0x2d5254, 0x995348, 0x4f5843, 0x372125, 0xa58554]),
        0.238,
      );
      at(y + depth, x, x + w, h, high, 0.143, book);
      at(y + depth + 0.006, x + 0.005, x + w - 0.005, high, high + 0.002, 0.128, pages);
      for (let z of [high - 0.03, h + 0.016])
        face(new V(x + 0.005, y + depth - 0.001, z), X.scale(w - 0.01), Z.scale(0.006), gold);
      x += w + 0.004;
    }
  }
  face(new V(a, y, bottom), X.scale(b - a), Z.scale(top - bottom), clearPane);
}
function sideRange(s) {
  // A continuous wainscot below the existing hall's arched windows.
  for (let j = 0; j < 4; j++) {
    const y = 1.568 + j * 3.81,
      base = j ? floor : collegeFloor;
    const x = s * 2.534;
    B(x - 0.071, y - 0.209, base, x + 0.071, y + 0.209, 4.428, chestnut);
    B(x - 0.136, y - 0.237, base, x + 0.136, y + 0.237, base + 0.373, walnut);
    for (const z of [3.819, 4.071, 4.298]) B(x - 0.132, y - 0.25, z, x + 0.132, y + 0.25, z + 0.089, honey);
    for (let k of sides) {
      rod(new V(x, y, 3.62), new V(x, y + k * 0.65, 4.338), 0.093, chestnut, 6);
    }
    B(x - 0.097, y + 0.185, base - 0.014, x + 0.097, y + 3.622, base + 0.787, walnut);
    B(x - 0.119, y + 0.167, base + 0.685, x + 0.119, y + 3.632, base + 0.784, beech);
    for (let k = 0; k < 6; k++) {
      const a = y + 0.227 + k * 0.565;
      B(x - 0.105, a, base + 0.101, x + 0.105, a + 0.493, base + 0.657, beech);
      B(x - 0.107, a + 0.043, base + 0.15, x + 0.107, a + 0.451, base + 0.594, chestnut);
    }
    const archY = y + 1.93;
    place(new V(s * 2.489, archY, 0), Y.scale(-s), () => {
      B(-1.659, 0.288, base + 0.778, 1.659, 0.376, 4.441, new M(0x87553a, 0.0218));
      B(-1.643, -0.002, 3.284, 1.643, 0.304, 4.441, walnut);
      for (const q of [-1, 1]) {
        B(q * 1.368, 0, base + 0.793, q * 1.647, 0.307, 3.294, chestnut);
        B(q * 0.425, 0, base + 0.816, q * 0.523, 0.308, 3.3, walnut);
      }
      for (let i = -1; i <= 1; i++) {
        const u = i * 0.938;
        const seed = 338687 + j * 15973 + s * 931 + i * 773;
        shelfCase(u - 0.421, u + 0.421, -0.028, base + 0.928, 3.285, seed, i === 0 || (j % 2 === 0 && i === s));
        for (let l of [-1, 0, 1])
          B(u + l * 0.211 - 0.009, -0.057, base + 0.89, u + l * 0.211 + 0.009, 0.011, 3.292, lead);
        for (let z = base + 0.968; z < 3.293; z += 0.33) B(u - 0.432, -0.052, z, u + 0.432, 0.002, z + 0.011, lead);
        quarryBand(u, -0.123, 3.268, 0.431, 0.365, 0.079, 0.151, honey, false, 12);
      }
      B(-1.519, -0.129, base + 0.787, 1.52, 0.09, base + 0.903, honey);
      for (let x of [-1.463, -0.469, 0.469, 1.463]) pole(x, -0.062, base + 0.92, 3.324, 0.053, beech, 9);
    });
  }
}
export function hallInterior() {
  place(new V(collegeAxis, 0, 0), X, () => {
    encaustic(-1.971, stepStart, collegeFloor, 12);
    twinFlights();
    encaustic(high, 16.742, floor, 14);
    // The porch floor rises to the new landing. The surveyed tower
    // soffit stays put, so keep clear of it and of the south tympanum.
    place(new V(0, 0, 0.144 - northLift), X, () => {
      B(-2.99, -1.116, 4.441, 2.99, 16.93, 4.708, new M(0xcbb598, 0.0214));
      for (let j = 0; j < 5; j++) {
        const y = 1.568 + j * 3.81;
        B(-2.871, y - 0.126, 4.21, 2.873, y + 0.126, 4.498, walnut);
        B(-2.873, y - 0.133, 4.253, 2.874, y + 0.134, 4.308, beech);
        if (j < 4) pendulum(y);
        for (let s of sides) rod(new V(2.539 * s, y, 3.316), new V(1.316 * s, y, 4.34), 0.112, chestnut, 6);
      }
      for (let i = -4; i <= 4; i++) B(i * 0.542 - 0.056, -1.119, 4.341, i * 0.542 + 0.056, 16.92, 4.461, chestnut);
    });
    for (let s of sides) sideRange(s);
    // The old full-height wall bounds the north end of this bay. A glazed
    // reading recess terminates the public route short of it.
    B(-2.916, 16.637, floor, 2.917, 16.712, 4.445, chestnut);
    for (let i = -2; i <= 2; i++) {
      let x = i * 0.864;
      shelfCase(x - 0.392, x + 0.392, 16.323, 1.71, 3.538, 761 + 79 * i, true);
      B(x - 0.458, 16.318, 1.62, x - 0.388, 16.663, 3.531, beech);
      quarryBand(x, 16.299, 3.527, 0.388, 0.425, 0.084, 0.187, beech);
    }
    B(-2.335, 16.26, 1.625, 2.325, 16.654, 1.714, beech);
    for (let s of sides) {
      const x = s * 1.273;
      B(x - 0.857, 15.801, 1.184, x + 0.85, 16.246, 1.261, beech);
      for (let j of sides) B(x + j * 0.638 - 0.052, 15.925, floor, x + j * 0.638 + 0.052, 16.196, 1.193, walnut);
    }
  });
}
