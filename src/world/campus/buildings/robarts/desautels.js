// Desautels Hall and the double-height lobby. The edge of the tiered
// seating, the terrace and both colours of the folded stairs are visible
// through the glass. All furniture and balustrades are at building depth.
import { sedum } from './sedum.js';
import { rect } from './cast.js';
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { vision, spandrel } from '../../../../engine/materials/solar-control.js';
import { boardForm } from '../../../../engine/materials/masonry.js';
import { B, quad, rod, pole } from '../../core/geometry.js';
import { panel, sides } from '../circle-west-masonry.js';
import { clear, lead, lamp, iron, west } from './george-craft.js';
import { warm, black, charcoal, wall, satin, soft, zinc, maple } from './george-glass.js';

const v = (x, y, z) => new V(x, y, z);
const gold = new M(0xc9914b, 0.0218);
const strip = new M(0xf6c482, 1.234);
const gunmetal = new M(0x454549, 0.44);
const cement = new M(0xa7a49c, boardForm);
const plywood = new M(0xb68d69, 0.0218);
const pink = new M(0xd12565, 0.192);
const frosted = new M(0xc7cabc, -7.2);
const desks = new M(0xe4dfd0, 0.21);
const boards = [0x956f5b, 0x92715c, 0x94725e, 0xa37d66, 0x977869].map((c) => new M(c, 0.0218));
const insulated = [0x87a7b8, 0x7898a9, 0x94b0be].map((c) => new M(c, spandrel));
const exposed = [0x87a0a8, 0xa4b7bd, 0x9bafb7, 0x96a6ad].map((c) => new M(c, vision));

// Extrude mullions once through all five floors. Only the glazing,
// spandrels and the roller blinds stop at the edge of each slab.
export function towerStiles(a, narrow, wide, z, top) {
  for (const [u, m, r] of [
    [a, black, 0.022],
    [narrow, gunmetal, 0.012],
    [wide, zinc, 0.013],
  ]) {
    B(u - r, -0.044, z, u + r, -0.01, top, m);
    B(u - 0.017, 0.079, z, u + 0.019, 0.19, top, gunmetal);
  }
}

export function curtainPane(a, narrow, wide, b, z, step, code) {
  // Neutral low-E units wrap the office strip. The two narrower panes
  // in each module stand just in front of the insulated backs.
  panel(a + 0.011, narrow, 0.011, z + 0.03, z + step - 0.014, insulated[code % 3]);
  panel(narrow, wide, 0.007, z + 0.03, z + step - 0.014, insulated[(code + 1) % 3]);
  panel(wide, b - 0.007, 0.006, z + 0.03, z + step - 0.014, exposed[code % 4]);
  B(a + 0.017, -0.039, z + 0.084, b - 0.012, 0.036, z + 0.102, gunmetal);
  B(wide, 0.063, z + 0.598, b, 0.322, z + 0.648, lead);
  B(wide, 0.028, z + step - 0.126, b, 0.208, z + step - 0.082, gunmetal);
  // Face of the interior roller blind and weighted hem.
  if (code < 9) {
    const h = z + 1.138 + 0.249 * code;
    B(wide + 0.013, 0.328, h - 0.028, b - 0.013, 0.382, h + 0.012, satin);
    B(wide + 0.042, 0.361, h, b - 0.037, 0.42, z + step - 0.077, new M(code % 2 ? 0x93a5ae : 0xb1b7b1, 0.17));
  } else if (code % 3 === 0) {
    B(wide + 0.074, 0.423, z + step - 0.189, b - 0.09, 0.578, z + step - 0.124, soft);
  }
}

// The backs have a folded top lip with a bevel under the upholstery.
// The varnished aisle arms follow 16 rows, interrupted by two aisles.
export function seatEnd(x, y, z, k) {
  const l = x - 0.01,
    r = x + 0.019;
  B(l, y - 0.844, z + 0.514, r, y - 0.38, z + 0.587, gold);
  B(l, y - 0.484, z + 0.056, r, y - 0.42, z + 0.516, iron);
  const p = v(x + 0.021, y - 0.932, z + 0.916);
  const q = v(x + 0.021, y - 0.877, z + 0.978);
  const dx = v(0.392, 0, 0);
  quad(p, p.add(dx), q.add(dx), q, gunmetal);
  if (k === 11 || k === 24) B(x + 0.434, y - 0.841, z + 0.506, x + 0.469, y - 0.381, z + 0.588, gold);
}

export function aisle(edge, z, row) {
  for (const a of [480.231, 486.591, 493.463]) {
    B(a, edge - 0.038, z + 0.013, a + 0.689, edge + 0.032, z + 0.047, satin);
    if (row) {
      B(a, edge + 0.011, z - 0.294, a + 0.697, edge + 0.503, z - 0.151, gunmetal);
      B(a, edge + 0.504, z - 0.182, a + 0.689, edge + 0.54, z - 0.143, satin);
    }
  }
  B(480.22, edge - 1.071, z + 0.059, 480.361, edge - 0.141, z + 0.203, black);
  B(480.213, edge - 0.903, z + 0.105, 480.233, edge - 0.341, z + 0.156, strip);
}

export function hall() {
  // Flat acoustic wall beside the presentation screen and glazed gallery
  // on the opposite side of the hall, set into the warm interior lining.
  for (let i = 0; i < 10; i++) {
    const x = 479.31 + i * 1.49;
    for (let j = 0; j < 4; j++) {
      const z = 4.864 + j * 2.101;
      if (i > 0 && i < 9 && j > 0 && j < 3) continue;
      B(x, 305.668, z, x + 1.479, 305.715, z + 2.079, cement);
    }
  }
  for (let j = 0; j < 30; j++) {
    const y = 276.611 + j * 0.965;
    const full = j < 10 || j > 25;
    const h = full ? 13.279 : 9.063;
    B(494.174, y, 4.636, 494.249, y + 0.94, h, j % 4 === 0 ? plywood : warm);
    for (let t = 0; t < 5; t++)
      B(494.143, y + 0.114 + t * 0.177, 5.159, 494.184, y + 0.127 + t * 0.177, h - 0.249, maple);
  }
  B(493.413, 286.26, 8.967, 494.196, 301.647, 9.126, black);
  B(493.424, 286.273, 10.119, 494.184, 301.661, 10.158, gunmetal);
  B(494.123, 286.216, 9.153, 494.214, 301.712, 13.413, lead);
  for (let j = 0; j < 12; j++) {
    const y = 286.226 + 1.284 * j;
    B(493.423, y, 9.101, 493.491, y + 0.036, 13.361, black);
    const p = v(493.461, y + 0.01, 9.108),
      r = v(0, 1.276, 0),
      d = v(0, 0, 4.199);
    quad(p, p.add(d), p.add(d).add(r), p.add(r), clear);
    B(493.872, y + 0.046, 9.416, 494.131, y + 1.234, 9.504, desks);
    if (j % 3 === 0) B(493.513, y + 0.124, 13.065, 494.166, y + 0.937, 13.118, soft);
  }
  // Ceiling baffles, trim and the luminous edge along the glass side.
  for (let j = 0; j < 12; j++) {
    const y = 277.226 + 2.475 * j;
    for (const t of [-0.071, 0.372]) B(479.101, y + t, 12.972, 494.141, y + t + 0.046, 13.176, wall);
    B(479.11, y + 0.054, 12.958, 479.421, y + 0.267, 13.153, satin);
    for (let k = 0; k < 5; k++) {
      const x = 480.456 + 2.988 * k;
      B(x, y + 0.579, 13.17, x + 0.022, Math.min(y + 2.231, 305.845), 13.195, gunmetal);
      if (j % 2 === 0) pole(x + 0.394, y + 1.07, 13.072, 13.209, 0.087, soft, 8);
    }
  }
  for (const z of [4.548, 13.323]) B(478.823, 276.53, z - 0.035, 479.112, 305.893, z + 0.063, black);
  for (let i = 0; i <= 20; i++) {
    const y = 305.885 - (i * 29.353) / 20;
    for (const z of [5.173, 8.686, 12.526]) {
      B(478.464, y - 0.087, z - 0.056, 478.577, y + 0.087, z + 0.053, gunmetal);
      for (const t of sides) rod(v(478.445, y + t * 0.044, z), v(478.491, y + t * 0.044, z), 0.013, satin, 5);
    }
    if (i < 20) {
      B(478.564, y - 1.463, 4.156, 478.873, y - 0.012, 4.465, black);
      B(478.584, y - 1.461, 13.282, 478.837, y - 0.011, 13.626, black);
    }
  }
}

// Suspended gallery stairs, with the matte black returning round the
// magenta inner wall at each landing as in the architect's section.
export function foldingStairs() {
  const levels = [0.222, 4.56, 8.718, 12.663];
  const x = 495.476;
  for (let j = 0; j < levels.length - 1; j++) {
    const z = levels[j],
      h = levels[j + 1],
      s = j % 2 ? -1 : 1;
    const a = s > 0 ? 308.026 : 315.611;
    const pos = (t) => v(x, a + 7.585 * s * t, z + (h - z) * t);
    const p = pos(0),
      q = pos(1),
      width = v(3.097, 0, 0);
    const d = v(0, 0, -0.218);
    const up = v(0, 0, 1.123);
    for (let i = 0; i < 24; i++) {
      const a = pos(i / 24),
        b = pos((i + 1) / 24);
      B(a.x, a.y, a.z - 0.144, b.x + 3.097, b.y, b.z, wall);
      B(a.x, b.y - 0.018, b.z - 0.035, b.x + 3.075, b.y + 0.024, b.z + 0.012, satin);
    }
    quad(p.add(d), p.add(d).add(width), q.add(d).add(width), q.add(d), black);
    for (const t of [0, 3.097]) {
      const u = p.add(v(t, 0, 0)),
        w = q.add(v(t, 0, 0));
      const inner = v(t === 0 ? 0.028 : -0.027, 0, 0);
      const face = t === 0 ? gunmetal : pink;
      const inside = t === 0 ? pink : gunmetal;
      quad(u.add(d), w.add(d), w.add(up), u.add(up), face);
      quad(u.add(d).add(inner), u.add(up).add(inner), w.add(up).add(inner), w.add(d).add(inner), inside);
      rod(u.add(up), w.add(up), 0.042, satin, 6);
      rod(u.add(up).add(v(0, 0, -0.074)), w.add(up).add(v(0, 0, -0.074)), 0.035, pink, 6);
    }
    const end = q.y + 1.391 * s;
    B(x, q.y, h - 0.214, x + 3.1, end, h + 0.016, wall);
    B(x - 0.042, q.y, h - 0.142, x + 0.022, end, h + 1.126, gunmetal);
    B(x, end - 0.047, h - 0.167, x + 3.098, end + 0.044, h + 1.129, pink);
    rod(q.add(up), v(x, end, h + 1.123), 0.037, satin, 6);
  }
}

// The fifth-floor terrace is recessed behind the continuous black fascia.
// Keep the skyline visible through the guard, with a thin shoe below.
export function terrace() {
  const z = 16.911;
  const lay = (x, y, w, n) => {
    for (let i = 0; i < n; i++) {
      const u = x + i * 0.146;
      B(u, y, z - 0.032, u + 0.138, y + w, z + 0.021, boards[(i * 13 + Math.floor(i / 4)) % 5]);
      for (let j = 2.6 + ((0.71 * i) % 2); j < w; j += 4.78)
        B(u, y + j, z + 0.021, u + 0.138, y + j + 0.012, z + 0.025, lead);
    }
  };
  lay(494.414, 292.448, 39.454, 43);
  // South setback. A narrow deck follows the two long edges and the
  // low planting stops short of the window-washing path under the tower.
  lay(494.43, 272.88, 19.518, 9);
  lay(510.645, 272.88, 19.518, 8);
  lay(495.754, 272.88, 1.106, 102);
  lay(495.754, 287.621, 4.779, 102);
  B(495.721, 274.047, 16.872, 510.643, 287.557, z + 0.032, lead);
  sedum(rect(495.721, 274.047, 510.643, 287.557), z + 0.017, 0.518);
  for (const x of [496.073, 510.305])
    for (const y of [275.074, 281.016, 286.664]) {
      pole(x, y, z, z + 0.184, 0.128, lead, 9);
      pole(x, y, z + 0.171, z + 0.223, 0.15, satin, 9);
    }
  const guard = (x, y, r, t, n) => {
    const a = v(x, y, z),
      d = v((r - x) / n, (t - y) / n, 0);
    const u = v(0, 0, 1.123);
    for (let i = 0; i < n; i++) {
      const p = a.add(d.scale(i + 0.004)),
        q = a.add(d.scale(i + 0.996));
      quad(p, q, q.add(u), p.add(u), clear);
      rod(p.add(u), q.add(u), 0.019, satin, 5);
      rod(p.add(u), p, 0.011, zinc, 4);
      B(p.x - 0.032, p.y - 0.042, z - 0.082, q.x + 0.032, q.y + 0.044, z + 0.149, black);
    }
  };
  guard(494.409, 272.843, 494.409, 331.942, 39);
  guard(494.409, 272.843, 512.033, 272.843, 12);
  guard(494.409, 331.942, 500.79, 331.942, 5);
  guard(512.011, 272.845, 512.011, 292.291, 13);
  for (let j = 0; j < 26; j++) {
    const y = 292.41 + j * 1.521;
    B(495.915, y, 20.255, 500.857, y + 1.504, 20.308, j % 2 ? zinc : satin);
    B(495.916, y + 1.495, 20.218, 500.884, y + 1.52, 20.259, black);
    if (j % 3 === 0) B(496.238, y + 0.58, 20.197, 500.361, y + 0.621, 20.276, lamp);
  }
  for (const [x, y] of [
    [499.197, 300.681],
    [499.197, 308.503],
    [499.197, 317.248],
    [499.197, 325.734],
  ]) {
    for (const h of [16.924, 20.202]) pole(x, y, h, h + 0.084, 0.302, gunmetal, 16);
  }
  // Cantilever bench ends meet the underside of the reveal.
  for (const x of [496.293, 504.45]) {
    for (let i = 0; i < 6; i++)
      B(x, 288.111 + i * 0.099, z + 0.408, x + 3.464, 288.202 + i * 0.099, z + 0.474, boards[i % 5]);
    for (const t of [x + 0.348, x + 3.118]) B(t, 288.164, z, t + 0.074, 288.679, z + 0.431, lead);
  }
}

export function cafeFitout() {
  // Translucent pendants and slatted counter. Retain the sight line
  // from both sets of doors through to the espresso equipment.
  for (let j = 0; j < 25; j++) {
    const y = 292.511 + j * 0.316;
    B(491.571, y, 0.236, 491.686, y + 0.274, 1.166, j % 3 === 0 ? plywood : maple);
    B(491.56, y, 1.074, 491.698, y + 0.024, 1.188, gold);
  }
  for (const y of [290.196, 293.913, 297.583, 301.312]) {
    for (const x of [482.083, 486.032]) {
      pole(x, y, 2.696, 4.059, 0.014, black, 6);
      pole(x, y, 2.489, 2.692, 0.194, soft, 10);
      pole(x, y, 2.468, 2.496, 0.17, strip, 10);
    }
  }
  for (let i = 0; i < 12; i++) {
    const y = 288.58 + i * 1.449;
    B(479.31, y, 4.019, 479.733, y + 1.438, 4.086, black);
    B(479.323, y + 0.079, 3.984, 479.505, y + 0.227, 4.067, lamp);
  }
  for (let j = 0; j < 5; j++) {
    const y = 291.6 + j * 2.923;
    B(494.129, y, 1.15, 494.234, y + 2.731, 2.879, gunmetal);
    for (let k = 0; k < 3; k++) B(494.021, y, 1.471 + k * 0.478, 494.242, y + 2.735, 1.52 + k * 0.478, maple);
  }
  west(479.647, 306.198, () => {
    for (const h of [0.799, 1.093]) {
      for (let i = 0; i < 34; i++) {
        const x = 0.126 + i * 0.508;
        B(x, 0.025, h, x + 0.249, 0.037, h + 0.025, frosted);
      }
    }
  });
}

export function upperRoom(x, y, z, code) {
  // A desk with recessed cable grommet, monitor stand and sliding files
  // visible through open bays on all three free faces of the projecting box.
  B(x - 0.727, y - 0.409, z + 0.872, x + 0.731, y + 0.381, z + 0.934, desks);
  for (const s of sides)
    B(x + 0.627 * s - 0.034, y - 0.327, z + 0.117, x + 0.627 * s + 0.034, y + 0.314, z + 0.889, gunmetal);
  B(x - 0.041, y + 0.188, z + 0.921, x + 0.046, y + 0.23, z + 1.229, satin);
  B(x - 0.289, y + 0.139, z + 1.112, x + 0.296, y + 0.194, z + 1.495, black);
  B(x + 0.362, y - 0.186, z + 0.934, x + 0.573, y + 0.236, z + 1.008, code % 2 ? maple : iron);
  B(x - 0.228, y + 0.416, z + 0.549, x + 0.229, y + 0.866, z + 0.62, lead);
  B(x - 0.22, y + 0.82, z + 0.583, x + 0.22, y + 0.902, z + 1.117, gunmetal);
  pole(x, y + 0.64, z + 0.126, z + 0.57, 0.054, satin, 5);
  B(x - 0.234, y + 0.595, z + 0.142, x + 0.234, y + 0.691, z + 0.199, black);
}
