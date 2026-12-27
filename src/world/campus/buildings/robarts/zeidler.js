// Rotman North. Bronze-green metalwork, red-brick returns and limestone
// bands meet at the faceted reading bay. The butterfly canopies have a
// deep central valley and tapered outriggers on both sides.
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B, quad, rod, pole } from '../../core/geometry.js';
import { sides } from '../circle-west-masonry.js';
import { honedMarble } from '../../../../engine/materials/masonry.js';
import { lamp, iron, lead, stone } from './george-craft.js';
import { zinc, satin, black, maple, chair, charcoal } from './george-glass.js';

const v = (x, y, z) => new V(x, y, z);
const patina = new M(0x6d8180, 0.491);
const seal = new M(0x3b4648, 0.127);
const gold = new M(0x9b7851, 0.365);
const red = new M(0xa45b44, 0.0212);
const green = new M(0x709696, 0.359);
const ladder = new M(0xb2baba, 0.44);
const stoneTones = [0xc9b49b, 0xcebea4, 0xdbc9b0, 0xd6c3ad, 0xcab79e].map((c) => new M(c, honedMarble));
const binds = [0x53595d, 0xb24e4a, 0x887558, 0xa39679, 0x74797e, 0x4f675d].map((c) => new M(c, 0.197));

export function dressedBand(a, b, y, z, h, n) {
  const w = (b - a) / n;
  for (let i = 0; i < n; i++) {
    const u = a + w * i;
    const m = stoneTones[(i * 13 + Math.round(67 * z)) % 5];
    B(u + 0.004, y, z, u + w - 0.005, y + 0.064, h - 0.021, m);
    const A = v(u + 0.004, y, h - 0.022),
      T = v(w - 0.009, 0, 0),
      L = v(0, 0.021, 0.025);
    quad(A, A.add(T), A.add(T).add(L), A.add(L), m);
  }
  B(a, y - 0.016, z - 0.018, b, y + 0.056, z + 0.026, stone);
}

// Pressed soldier courses, sill return and the inner line of caulk at
// each opening. Keep the small, projecting office strip free of headers.
export function frameSlot(a, b, y, z, h, n, brick, ceiling) {
  const pitch = (b - a) / n;
  const depth = Math.min(-0.037, y - 0.093);
  B(a - 0.032, depth - 0.046, z - 0.106, b + 0.032, y + 0.153, z - 0.073, lead);
  B(a - 0.058, depth - 0.083, z - 0.074, b + 0.058, y + 0.172, z - 0.031, patina);
  B(a - 0.029, depth - 0.09, z - 0.054, b + 0.029, depth - 0.054, z - 0.02, satin);
  B(a - 0.027, depth - 0.016, h + 0.013, b + 0.027, y + 0.038, h + 0.072, patina);
  for (const u of [a, b]) {
    B(u - 0.034, depth - 0.014, z - 0.055, u + 0.036, y + 0.064, h + 0.042, patina);
    B(u - 0.024, depth - 0.032, z - 0.039, u + 0.022, depth - 0.009, h + 0.077, zinc);
  }
  if (brick && h < ceiling - 0.227 && y >= 0) {
    const count = Math.ceil((b - a) / 0.098);
    // Bevels catch sunlight on the head. Leave the mortar face between.
    for (let i = 0; i < count; i++) {
      const x = a + ((i + 0.042) * (b - a)) / count,
        w = (0.916 * (b - a)) / count;
      const A = v(x, -0.034, h + 0.063),
        T = v(w, 0, 0),
        up = v(0, 0, 0.15),
        back = v(0, 0.037, 0);
      const m = i % 4 === 1 ? red : brick;
      quad(A, A.add(T), A.add(T).add(up), A.add(up), m);
      quad(A, A.add(back), A.add(back).add(T), A.add(T), red);
      if (i % 3 === 0) quad(A.add(up), A.add(T).add(up), A.add(T).add(up).add(back), A.add(up).add(back), m);
    }
  }
  for (let i = 0; i < n; i++) {
    const u = a + i * pitch;
    if (i) B(u - 0.024, y - 0.083, z, u + 0.024, y - 0.036, h, satin);
    if (pitch > 0.651 && h - z > 1.73) {
      const t = z + 0.651 * (h - z);
      for (const x of [u + 0.064, u + pitch - 0.08]) B(x, y - 0.022, t, x + 0.017, y + 0.013, h - 0.044, seal);
      for (const r of [t, h - 0.059]) B(u + 0.051, y - 0.023, r, u + pitch - 0.05, y + 0.021, r + 0.016, seal);
      B(u + pitch * 0.387, y - 0.035, t - 0.008, u + pitch * 0.613, y + 0.049, t + 0.031, patina);
    }
  }
}

export function libraryBay(w, n) {
  dressedBand(0, w, -0.062, 0.169, 1.293, Math.max(1, Math.round(w / 1.164)));
  for (const h of [4.031, 8.423, 11.96]) {
    B(-0.022, -0.132, h + 0.024, w + 0.032, -0.058, h + 0.098, satin);
    for (let j = 0; j < n; j++) {
      const l = (w * j) / n,
        r = (w * (j + 1)) / n;
      B(l + 0.007, -0.143, h + 0.106, r - 0.009, -0.076, h + (h > 11 ? 0.338 : 0.44), j % 3 === 1 ? green : patina);
      B(l - 0.031, -0.129, h - 2.807, l + 0.027, -0.014, h + 0.085, patina);
      for (const z of [h - 2.696, h - 0.109]) B(l - 0.05, -0.147, z, l + 0.05, -0.102, z + 0.086, zinc);
    }
  }
}

export function studyAlcoves() {
  for (const z of [1.31, 4.337, 8.675]) {
    for (const y of [375.613, 378.871]) {
      B(483.434, y, z + 0.184, 485.918, y + 0.289, z + 1.386, black);
      for (let j = 0; j < 4; j++)
        B(483.405, y - 0.019, z + 0.211 + j * 0.391, 485.946, y + 0.314, z + 0.255 + j * 0.391, maple);
      for (let i = 0; i < 16; i++) {
        const x = 483.483 + i * 0.147;
        if (i % 5 === 2) continue;
        B(x, y - 0.041, z + 1.032, x + 0.14, y + 0.136, z + 1.22 + (i % 4) * 0.042, binds[i % 6]);
      }
    }
    chair(481.967, 377.223, z, -1, iron);
    B(481.019, 377.544, z + 0.694, 482.118, 377.976, z + 0.751, maple);
    for (const x of [481.09, 482.056]) pole(x, 377.794, z, z + 0.712, 0.043, zinc, 6);
    pole(481.724, 377.842, z + 0.753, z + 1.211, 0.027, iron, 6);
    rod(v(481.724, 377.842, z + 1.161), v(481.724, 377.842, z + 1.369), 0.161, lamp, 10, 0.082);
  }
}

export function canopy(a, b, y, rise, reach, posts, n) {
  const z = 3.509;
  // Separate the translucent laminated edge and the zinc drip from the
  // steel fork beneath. Joints interrupt the glass every canopy bay.
  for (const s of sides) {
    const uy = y + s * reach;
    B(a, uy - 0.063, z + rise - 0.019, b, uy + 0.061, z + rise + 0.032, green);
    for (let j = 0; j < n; j++) {
      const u = a + ((b - a) * j) / n,
        t = a + ((b - a) * (j + 1)) / n;
      const p = v(u + 0.057, uy, z + rise - 0.055),
        q = v(t - 0.011, uy, z + rise - 0.055);
      const d = v(0, 0, 0.109);
      quad(p, q, q.add(d), p.add(d), green);
      const F = v(u, y, z + 0.033),
        T = v(u, uy, z + rise + 0.033);
      const line = T.sub(F);
      for (const m of [0.079, 0.516, 0.942]) {
        const r = F.add(line.scale(m));
        rod(r, r.add(v(0.077, 0, 0)), 0.058, lead, 6);
        rod(r.add(v(-0.014, 0, 0)), r.add(v(0.093, 0, 0)), 0.024, satin, 6);
      }
      B(u + 0.023, uy - 0.082, z + rise - 0.149, u + 0.109, uy + 0.083, z + rise + 0.046, patina);
      rod(T.add(v(0.021, 0, -0.082)), T.add(v(0.021, 0, -0.143)), 0.043, iron, 5);
      const pitch = t - u;
      for (let k = 0; k < 3; k++) {
        const q = F.add(v(pitch * (0.129 + 0.327 * k), 0, -0.016));
        rod(q, q.add(line), 0.011, green, 4);
      }
    }
  }
  for (const x of posts) {
    for (const s of sides) {
      for (const t of [0.24, 2.809, 3.121]) {
        B(x - 0.203, y + s * 0.158 - 0.031, t, x + 0.208, y + s * 0.158 + 0.028, t + 0.081, zinc);
        for (const i of sides) {
          const u = x + i * 0.131;
          rod(v(u, y + s * 0.134, t + 0.041), v(u, y + s * 0.211, t + 0.041), 0.025, satin, 6);
        }
      }
      rod(v(x + s * 0.164, y + 0.153, 2.051), v(x + 1.146 * s, y + 0.153, 3.143), 0.027, iron, 6);
    }
    pole(x - 0.204, y, 0.176, 3.348, 0.036, patina, 8);
  }
  for (let j = 0; j <= n; j++) {
    const u = a + ((b - a) * j) / n;
    for (const s of sides)
      B(u - 0.016, y + s * 0.116 - 0.041, z - 0.369, u + 0.076, y + s * 0.116 + 0.037, z + 0.085, charcoal);
  }
}

export function entryBay(w) {
  // Louvred green kick panels and horizontal stone string wrapping the
  // angular projecting glass bay over the entrance.
  for (const z of [4.791, 9.028, 13.214]) {
    for (let j = 0; j < 4; j++) {
      const x = j * 0.865;
      B(x + 0.041, -0.145, z + 0.068, x + 0.817, -0.098, z + 0.917, j % 2 ? green : patina);
      B(x + 0.042, -0.242, z + 0.126, x + 0.812, -0.173, z + 0.151, satin);
      B(x + 0.051, 1.891, z + 0.135, x + 0.799, 2.177, z + 0.974, maple);
    }

    B(1.296, 1.063, z + 2.868, 3.022, 1.141, z + 2.901, lamp);
  }
  for (const t of [0, 0.862, 1.725, 2.592, 3.458]) {
    B(t - 0.024, -0.271, 4.733, t + 0.025, -0.177, 17.359, satin);
    B(t - 0.039, -0.221, 4.758, t + 0.038, -0.131, 17.38, patina);
  }
  for (const z of [4.34, 8.747, 12.97]) dressedBand(3.467, w, -0.101, z, z + 0.376, 4);
  dressedBand(0, 3.459, -0.188, 0.171, 1.268, 3);
  B(0, -0.174, 4.131, 3.473, 0.166, 4.213, lead);
  for (let j = 0; j < 4; j++) {
    const x = j * 0.867;
    B(x + 0.007, -0.216, 4.229, x + 0.857, -0.13, 4.739, j % 2 ? patina : zinc);
  }
  for (const x of [4.491, 6.563]) {
    B(x - 0.961, 0.167, 2.751, x + 0.963, 0.391, 2.844, patina);
    B(x - 0.393, 0.124, 2.773, x + 0.392, 0.242, 2.881, gunmetal);
    for (const s of sides) {
      const t = x + s * 0.502;
      for (let j = 0; j < 5; j++)
        B(t - 0.318 + j * 0.131, 0.391, 1.469, t - 0.269 + j * 0.131, 0.402, 1.516, stone);
      B(t - 0.388, 0.332, 0.357, t + 0.387, 0.376, 0.383, satin);
    }
  }
  B(3.44, -0.028, 0.168, 7.652, 0.303, 0.172, lead);
  for (let j = 0; j < 21; j++) {
    const u = 3.617 + 0.183 * j;
    B(u, -0.037, 0.17, u + 0.127, 0.294, 0.177, seal);
  }
  for (const x of [0.753, 1.725, 2.558]) {
    pole(x, 0.438, 3.434, 3.509, 0.115, lead, 10);
    pole(x, 0.438, 3.422, 3.451, 0.094, lamp, 10);
  }
}

const gunmetal = new M(0x44494c, 0.361);
export function pennant(x, index) {
  // Axially curved, sewn edges on both sides below the flag spars.
  for (const h of [1.614, 4.383]) {
    B(x - 0.089, -0.126, h - 0.097, x + 0.091, 0.043, h + 0.137, lead);
    for (const s of sides) rod(v(x + s * 0.046, -0.137, h), v(x + s * 0.046, -0.09, h), 0.019, satin, 6);
    rod(v(x, -1.251, h), v(x, -1.312, h), 0.064, gold, 8);
  }
  const red = new M(index === 1 ? 0x991335 : 0xa21a42, 0.193);
  const seam = new M(0x801738, 0.16);
  for (let i = 0; i < 9; i++) {
    const p = (j, z) => v(x + Math.sin((j * Math.PI) / 9) * 0.032, -1.18 + (j * 1.052) / 9, z);
    const a = p(i, 1.617),
      b = p(i + 1, 1.617),
      h = v(0, 0, 2.784);
    for (const s of sides) {
      const t = v(s * 0.018, 0, 0);
      quad(a.add(t), b.add(t), b.add(h).add(t), a.add(h).add(t), red);
    }
    for (const z of [0.06, 2.704]) rod(p(i, 1.617 + z), p(i + 1, 1.617 + z), 0.011, seam, 4);
  }
}

export function serviceEntry(pitch) {
  const w = (pitch - 1.892) / 2;
  for (let j = 0; j < 2; j++) {
    const x = 0.879 + w * j;
    for (let k = 0; k < 7; k++) {
      B(x + 0.211, -0.19, 0.428 + k * 0.114, x + w - 0.211, -0.147, 0.462 + k * 0.114, zinc);
    }
    const t = x + (j === 0 ? w - 0.146 : 0.142);
    rod(v(t, -0.226, 1.373), v(t, -0.226, 2.034), 0.034, satin, 7);
    for (const z of [1.418, 2]) rod(v(t, -0.241, z), v(t, -0.139, z), 0.027, satin, 6);
    for (const z of [1.476, 1.948, 2.386]) B(x + 0.271, -0.196, z, x + w - 0.249, -0.142, z + 0.031, zinc);
    for (const u of [x + w * 0.389, x + w * 0.633]) B(u, -0.209, 1.353, u + 0.032, -0.136, 2.507, iron);
  }
  for (const x of [0.629, pitch - 0.756]) {
    B(x - 0.064, -0.211, 0.114, x + 0.066, 0.055, 3.653, lead);
    rod(v(x, -0.097, 3.354), v(x, -0.817, 3.75), 0.061, patina, 6);
    B(x - 0.101, -0.297, 0.144, x + 0.106, 0.023, 0.294, iron);
  }
}

// Concealed gutter at the low edge and seam clips on the zinc folds.
// The direction follows the actual two unequal sides of each taper.
export function foldTrim(p, q, r, s, count) {
  const u = q.sub(p),
    v1 = r.sub(s);
  const up = v(0, 0, 0.019);
  for (const [a, b] of [
    [p, q],
    [s, r],
  ]) {
    rod(a.add(up), b.add(up), 0.064, patina, 6);
    rod(a.sub(v(0, 0, 0.089)), b.sub(v(0, 0, 0.089)), 0.061, lead, 6);
  }
  for (let j = 0; j < count; j++) {
    const a = p.add(u.scale((j + 0.5) / count)),
      b = s.add(v1.scale((j + 0.5) / count));
    const axis = b.sub(a),
      norm = u.cross(axis).unit();
    for (let k = 1; k < 4; k++) {
      const t = k * 0.25;
      const c = a.add(axis.scale(t)).add(norm.scale(0.009));
      const h = u.add(v1.sub(u).scale(t)).scale(0.46 / count);
      const w = axis.unit().scale(0.019);
      quad(c.sub(h), c.add(h), c.add(h).add(w), c.sub(h).add(w), j % 4 === 1 ? satin : patina);
    }
    const t = p.add(u.scale(j / count));
    rod(t.add(up), t.add(v(0, 0, 0.077)), 0.057, ladder, 5);
  }
}
