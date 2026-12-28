// 55 Harbord. Side lights and transoms have independent panes. Deeper
// rooms end behind the inner door line. The short, solid returns facing
// Classic Avenue frame the fan of three glass double doors.
import { vestibule } from './athletics-lobby.js';
import { M, rod, quad, glazing, zinc, black, lamp, sign } from '../robarts/cast.js';
import { emitter } from '../design.js';
import { exposedAggregate } from '../../../../engine/materials/masonry.js';

const oxide = new M(0x8e2825, 0.352);
const steel = new M(0x52575a, 0.45);
const stone = new M(0xa29c8e, exposedAggregate);
const yellow = new M(0xe0af42, 0.22);
const maple = new M(0xb7845c, 0.0218);
const pad = new M(0x27546a, 0.182);
const dark = new M(0x252628, 0.211);
const wall = new M(0x9b968a, 0.0214);
const sky = new M(0x669ea4, 0.316);
const paper = new M(0xe0decf, 0.152);
const navy = new M(0x1d304a, 0.268);
const floor = new M(0x635c56, 0.0213);

function pull(f, x, z, d) {
  const p = (u, h, s) => f.at(x + u, z + h, d + s);
  rod(p(0, 0.732, 0.186), p(0, 1.565, 0.186), 0.025, zinc, 9);
  for (const h of [0.831, 1.456]) {
    rod(p(0, h, 0.046), p(0, h, 0.19), 0.019, zinc, 7);
    rod(p(0, h, 0.069), p(0, h, 0.079), 0.05, steel, 9);
  }
}

// Glazed vestibule. Preserve the survey door centre, the side screens
// and the uninterrupted pavement leading up to the fixed threshold.
export function doors(f, x, w, h, d, z = 0.135) {
  const l = x - w / 2,
    r = x + w / 2;
  const bar = z + 2.316;
  for (const s of [-1, 1]) {
    const j = x + (s * w) / 2;
    f.ledge(j - 0.067, j + 0.067, z, h, d - 0.061, d + 0.081, steel);
    f.ledge(j - 0.031, j + 0.031, z, h, d + 0.078, d + 0.129, zinc);
    const centre = x + (s * w) / 4;
    f.ledge(centre - w / 4 + 0.017, centre + w / 4 - 0.017, z, z + 0.193, d - 0.022, d + 0.044, zinc);
    f.ledge(centre - w / 4 + 0.058, centre + w / 4 - 0.058, z + 1.018, z + 1.089, d - 0.024, d + 0.054, steel);
    f.panel(centre - w / 4 + 0.065, centre + w / 4 - 0.065, z + 1.415, z + 1.447, d + 0.012, paper);
    f.ledge(x + s * 0.036 - 0.027, x + s * 0.036 + 0.027, z, bar, d - 0.059, d + 0.069, steel);
    f.ledge(centre - 0.21, centre + 0.21, bar - 0.115, bar - 0.039, d + 0.053, d + 0.136, black);
    rod(f.at(centre, bar - 0.062, d + 0.109), f.at(j, bar + 0.043, d + 0.122), 0.014, zinc, 5);
    for (const y of [z + 0.181, z + 1.122, z + 1.991]) {
      rod(f.at(j, y, d + 0.09), f.at(j, y + 0.14, d + 0.09), 0.022, zinc, 8);
    }
    pull(f, x + s * 0.142, z, d);
  }
  f.ledge(l, r, bar - 0.039, bar + 0.071, d - 0.092, d + 0.097, black);
  f.ledge(l, r, z - 0.061, z + 0.012, d - 0.42, 0.307, steel);
  f.ledge(l, r, z - 0.029, z + 0.018, 0.23, 0.344, zinc);
  f.ledge(r + 0.084, r + 0.197, z + 0.88, z + 1.073, d + 0.03, d + 0.129, navy);
  rod(f.at(r + 0.14, z + 0.974, d + 0.14), f.at(r + 0.14, z + 0.974, d + 0.16), 0.037, zinc, 8);
}

// A glazed run can contain a vestibule. Mullions split at the outer door
// jambs, leaving the opening and door hardware clear.
export function gallery(f, a, b, z, h, d, depth, kind = 'pool', door) {
  const upper = z > 5.2;
  const back = d - depth;
  const w = b - a;
  const p = (x, y, t) => f.at(x, y, t);
  const frame = upper || kind === 'sport' ? oxide : steel;
  const finish = kind === 'pool' ? sky : wall;
  const through = upper ? 0.63 : 0.697;
  const bar = z + (h - z) * through;
  const glass = glazing(upper || kind === 'office' || kind === 'pool' ? -7 : -6);
  // Rebates from the opening to the glass and a continuous lined room.
  quad(p(a, z, back), p(b, z, back), p(b, z, 0), p(a, z, 0), floor);
  quad(p(a, h, 0), p(b, h, 0), p(b, h, back), p(a, h, back), wall);
  for (const x of [a, b]) {
    const t = [p(x, z, 0), p(x, z, back), p(x, h, back), p(x, h, 0)];
    quad(...(x === a ? t.reverse() : t), stone);
  }
  f.panel(a, b, z, h, back, finish);
  f.ledge(a, b, z, z + 0.123, back, back + 0.091, steel);
  for (const t of [z + 0.024, h - 0.054]) {
    f.ledge(a, b, t - 0.031, t + 0.033, d - 0.096, d + 0.092, frame);
    f.panel(a, b, t - 0.014, t - 0.003, d + 0.096, zinc);
  }
  const bays = door ? [a, door - 1.234, door + 1.234, b] : [a, b];
  for (let j = 1; j < bays.length; j++) {
    const l = bays[j - 1],
      r = bays[j];
    const entry = door && j === 2;
    if (r - l <= 0.05) continue;
    const T = entry ? z + 2.316 : bar;
    f.panel(l, r, z, T, d, glass);
    f.panel(l, r, T, h, d, glass);
    if (entry) {
      doors(f, door, 2.468, h, d, z);
      continue;
    }
    f.ledge(l, r, T - 0.037, T + 0.041, d - 0.088, d + 0.071, frame);
    const count = Math.max(1, Math.round((r - l) / (upper ? 1.529 : kind === 'office' ? 1.462 : 1.33)));
    for (let i = 0; i <= count; i++) {
      const x = l + (i * (r - l)) / count;
      f.ledge(x - 0.039, x + 0.039, z, h, d - 0.074, d + 0.061, frame);
      f.ledge(x - 0.028, x + 0.028, z + 0.057, h - 0.019, d + 0.057, d + 0.086, frame);
      for (const side of [-1, 1])
        f.panel(x + side * 0.048 - 0.009, x + side * 0.048 + 0.009, z + 0.094, h - 0.072, d + 0.023, black);
      if (i < count) {
        const u = x + (r - l) / count / 2;
        f.panel(u - 0.055, u + 0.055, z + 0.014, z + 0.043, d + 0.098, black);
      }
    }
  }

  if (kind === 'harbord' || kind === 'classic') {
    vestibule(f, a, b, door, z, h, d, back, kind === 'harbord');
    const main = kind === 'harbord';
    if (main) {
      f.ledge(door - 1.33, door + 1.33, z + 2.423, z + 2.836, d + 0.001, d + 0.123, navy);
      sign(f, 'ATHLETIC CENTRE', door, z + 2.544, 2.288, 0.158, d + 0.126, paper);
    }
    const u = door + (main ? -0.633 : 0.609);
    f.ledge(u - 0.16, u + 0.16, z + 1.203, z + 1.534, d + 0.017, d + 0.033, main ? paper : navy);
    for (let j = 0; j < 5; j++) {
      const y = z + 1.254 + j * 0.049;
      f.panel(u - 0.118, u + (j % 2 ? 0.082 : 0.121), y, y + 0.017, d + 0.038, main ? navy : paper);
    }
    emitter(p(door, h - 0.533, d - 1.114), 4.76, 61, 0xffefce);
    return;
  }
  const n = Math.max(1, Math.round(w / 3.32));
  for (let i = 0; i < n; i++) {
    const x = a + (w * (i + 0.5)) / n;
    if (i) {
      const j = a + (i * w) / n;
      f.ledge(j - 0.062, j + 0.062, z + 0.056, h - 0.037, back - 0.043, back + 0.178, stone);
    }
    f.ledge(x - 0.661, x + 0.661, h - 0.23, h - 0.18, back + depth * 0.527, back + depth * 0.527 + 0.146, steel);
    f.ledge(
      x - 0.605,
      x + 0.605,
      h - 0.267,
      h - 0.225,
      back + depth * 0.527 + 0.022,
      back + depth * 0.527 + 0.126,
      lamp,
    );
    if (door && Math.abs(door - x) < 2.258) continue;
    if (kind === 'office') {
      const height = z + 0.624;
      f.ledge(x - 0.947, x + 0.969, height, height + 0.047, back + 0.114, back + 0.946, maple);
      for (const dx of [-0.802, 0.812])
        f.ledge(x + dx - 0.038, x + dx + 0.038, z, height, back + 0.181, back + 0.862, steel);
      f.ledge(x - 0.639, x + 0.683, z + 1.981, z + 2.552, back - 0.017, back + 0.388, wall);
      f.panel(x - 0.012, x + 0.013, z + 2.006, z + 2.491, back + 0.392, steel);
      f.ledge(x - 0.286, x + 0.326, height + 0.206, height + 0.624, back + 0.221, back + 0.329, dark);
      f.ledge(x - 0.034, x + 0.062, height + 0.038, height + 0.293, back + 0.215, back + 0.302, steel);
      f.panel(x - 0.267, x + 0.307, height + 0.223, height + 0.607, back + 0.333, i % 3 ? navy : sky);
      for (let k = 0; k < 5; k++) {
        const l = x - 0.83 + k * 0.079;
        f.ledge(
          l,
          l + 0.066,
          height + 0.049,
          height + 0.302 + k * 0.017,
          back + 0.511,
          back + 0.776,
          k % 2 ? navy : oxide,
        );
        f.panel(l + 0.008, l + 0.059, height + 0.145, height + 0.167, back + 0.782, paper);
      }
      rod(p(x, z, back + 1.283), p(x, z + 0.325, back + 1.283), 0.051, zinc, 8);
      f.ledge(x - 0.254, x + 0.254, z + 0.314, z + 0.393, back + 1.058, back + 1.551, pad);
      f.ledge(x - 0.253, x + 0.253, z + 0.334, z + 0.941, back + 1.527, back + 1.609, pad);
    } else if (kind === 'pool' || kind === 'sport') {
      // Seating facing the pool and the blue acoustic panels behind it.
      for (let j = 0; j < 3; j++) {
        const t = back + 0.17 + 0.441 * j;
        f.ledge(x - 1.216, x + 1.216, z, z + 0.663 - 0.197 * j, t, t + 0.464, stone);
        f.ledge(
          x - 1.245,
          x + 1.245,
          z + 0.646 - 0.197 * j,
          z + 0.727 - 0.197 * j,
          t - 0.032,
          t + 0.487,
          j === 0 ? pad : maple,
        );
      }
      for (let j = 0; j < 3; j++)
        f.ledge(
          x - 1.278 + j * 0.858,
          x - 0.44 + j * 0.858,
          z + 0.953,
          h - 0.459,
          back,
          back + 0.073,
          j === 1 ? sky : pad,
        );
      if (w > 5) {
        rod(p(x - 1.173, z + 0.678, d - 0.776), p(x + 1.173, z + 0.678, d - 0.776), 0.021, zinc, 6);
        for (const u of [x - 1.173, x + 1.173]) rod(p(u, z, d - 0.776), p(u, z + 0.678, d - 0.776), 0.021, zinc, 6);
      }
    } else {
      f.ledge(x - 0.939, x + 0.939, z + 0.353, z + 0.412, back + 0.344, back + 0.796, maple);
      for (const u of [x - 0.717, x + 0.717])
        f.ledge(u - 0.04, u + 0.04, z, z + 0.384, back + 0.41, back + 0.741, steel);
      f.ledge(x - 0.576, x + 0.576, z + 1.186, z + 2.063, back + 0.054, back + 0.098, navy);
      for (let j = 0; j < 3; j++)
        f.panel(
          x - 0.445,
          x + 0.112 + (j % 2) * 0.277,
          z + 1.327 + j * 0.219,
          z + 1.393 + j * 0.219,
          back + 0.102,
          paper,
        );
    }
  }
  if (door) {
    f.ledge(door - 1.181, door + 1.181, z + 0.023, z + 0.036, back + 0.116, d - 0.155, dark);
    sign(f, 'ATHLETIC CENTRE', door, z + 2.593, 1.945, 0.14, d + 0.073, paper);
    emitter(p(door, h - 0.336, d + 0.41), 4.21, 63, 0xffedd0);
  }
}

// Abstract sporting colours on the campus banner, without figures or
// baked-in photographs. Curved lane markings are individual strips.
export function pennant(f, x, z, d, w, h, vertical = true) {
  const l = x - w / 2,
    r = x + w / 2;
  f.ledge(l, r, z, z + h, d, d + 0.035, vertical ? paper : oxide);
  const face = d + 0.045;
  const v = (u, t) => f.at(l + w * u, z + h * t, face);
  const arc = (u, t, sx, sy, a, rise, m) => {
    const pt = (i, s) =>
      v(u + (sx + s) * Math.cos(a + (i * rise) / 16), t + (sy + (s * w) / h) * Math.sin(a + (i * rise) / 16));
    for (let i = 0; i < 16; i++) quad(pt(i, 0), pt(i + 1, 0), pt(i + 1, 0.034), pt(i, 0.034), m);
  };
  if (vertical) {
    for (const [j, m] of [navy, sky, yellow, oxide].entries()) {
      arc(0.277, 0.826, 0.116 + j * 0.095, 0.046 + j * 0.039, -2.243, 2.852, m);
    }
    for (let i = 0; i < 4; i++) {
      const u = 0.161 + i * 0.126;
      quad(v(u, 0.491), v(u + 0.261, 0.713), v(u + 0.327, 0.713), v(u + 0.062, 0.491), i % 2 ? navy : sky);
    }
    sign(f, 'ATHLETIC', x, z + h * 0.333, w * 0.814, h * 0.053, face + 0.011, navy);
    sign(f, 'CENTRE', x, z + h * 0.25, w * 0.715, h * 0.06, face + 0.011, navy);
    sign(f, 'U OF T', x, z + h * 0.075, w * 0.512, h * 0.039, face + 0.011, oxide);
    for (const y of [z, z + h]) rod(f.at(l - 0.049, y, d + 0.021), f.at(r + 0.049, y, d + 0.021), 0.038, zinc, 7);
  } else {
    for (const [j, m] of [pad, sky, navy, yellow].entries()) {
      const a = l + (w * (j + 0.06)) / 4;
      f.panel(a, a + w * 0.22, z + 0.173, z + h - 0.166, face, m);
      sign(
        f,
        ['SWIM', 'TRAIN', 'MOVE', 'PLAY'][j],
        a + 0.11 * w,
        z + h * 0.421,
        0.157 * w,
        0.198,
        face + 0.061,
        paper,
      );
    }
  }
}
