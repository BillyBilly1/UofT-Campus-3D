// Medical Sciences. City of Toronto, Heritage Planning 2025, figures 8–18.
// Keep the east tower's precast relief, the laboratory's ribbon lights
// and the windowless auditorium walls as three distinct constructions.
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { B, face, quad } from '../core/geometry.js';
import { inscription } from '../../chinatown/buildings/dundas-inscriptions.js';
import { Front } from './context-skin.js';
import { place, emitter, Dice } from './design.js';
import { reveal, aluminium, bronze } from './reveals.js';
import { glazing, shopPane } from './interiors.js';
import { welcomeCourt, medicalPlant } from './circle-south-court.js';
import { base, door, shop, cap } from './survey/components.js';

const cast = new M(0xbdb9b0, 0.0214),
  lintel = new M(0xc7c3b8, 0.0214),
  weathered = new M(0xaaa79f, 0.0214),
  fillet = new M(0xa19e97, 0.0212),
  seam = new M(0x767672, 0.0212),
  dark = new M(0x272b2c, 0.32),
  ink = new M(0x1d2329, 0.27),
  lamp = new M(0xffe1ae, 1.67);
const facade = (x, y, u, v) => new Front(new V(x, y), new V(u, v));
const glass = glazing(shopPane);

// Full-depth window seats and drop ceilings, including raised laboratory
// equipment behind the glass. No opaque facade runs through these openings.
function ribbon(f, a, b, lo, hi, spacing, seed, office = false) {
  if (b - a < 0.12) return;
  const bays = Math.max(1, Math.round((b - a) / spacing));
  const dice = new Dice(seed);
  for (let i = 0; i < bays; ++i) {
    const left = a + (i * (b - a)) / bays,
      right = a + ((i + 1) * (b - a)) / bays;
    const r = Math.min(office ? 0.32 : 0.25, (right - left) / 8);
    const l = left + r,
      h = right - r;
    f.ledge(left, l, lo, hi, -0.29, -0.062, cast);
    f.ledge(h, right, lo, hi, -0.29, -0.062, cast);
    reveal(f, l, h, lo, hi, {
      frame: dark,
      depth: 2.56,
      plane: -0.221,
      divisions: Math.round((h - l) / 1.96),
      tint: dice.pick([0x37474e, 0x4c5154, 0x3c4746, 0x45555c]),
      blind: false,
    });
    f.ledge(l, h, hi - 0.062, hi + 0.017, -0.245, -0.046, dark);
    f.ledge(l, h, lo, lo + 0.041, -0.242, -0.023, aluminium);
    if (h - l < 1.22) continue;
    const lit = (seed + i) % 5 !== 2;
    f.ledge(l + 0.42, h - 0.42, hi - 0.27, hi - 0.227, -2.25, -0.96, lit ? lamp : cast);
    if (office && i % 3 !== 0) {
      const end = h - (h - l) * dice.sample(0.15, 0.54);
      f.panel(l + 0.023, end, lo + 0.06, hi, -0.44, new M(i % 2 ? 0x97a69f : 0x8f9c9b, 0.0218));
      f.ledge(l, end, lo + 0.032, lo + 0.068, -0.47, -0.4, aluminium);
    } else if (!office && lo < 4.2) {
      f.ledge(l, h, lo + 0.095, lo + 0.163, -1.91, -0.89, weathered);
      for (let x = l + 0.21; x < h - 0.43; x += 0.71) {
        const z = dice.sample(0.32, 0.63);
        f.ledge(x, x + 0.401, lo + 0.159, lo + z, -1.61, -1.18, dice.pick([weathered, bronze, seam]));
        f.panel(x + 0.056, x + 0.195, lo + z - 0.101, lo + z - 0.039, -1.17, lintel);
      }
    }
  }
}

// A continuous, jointed field. The narrow panel joints are cut into the
// rhythm of the bay, while the coping projects both forward and backward.
function panels(f, a, b, lo, hi, count, levels, colour = 0xbdb8b0) {
  if (b - a < 0.018 || hi - lo < 0.02) return;
  const dice = new Dice(Math.abs(Math.round(f.o.x * 6187 + lo * 131)));
  f.panel(a, b, lo, hi, -0.015, seam);
  for (let j = 0; j < levels; ++j) {
    const z = lo + (j * (hi - lo)) / levels;
    for (let i = 0; i < count; ++i) {
      const x = a + ((b - a) * i) / count;
      const w = (b - a) / count;
      f.panel(
        x + 0.009,
        x + w - 0.009,
        z + 0.012,
        z + (hi - lo) / levels - 0.012,
        0,
        new M(dice.tint(colour, 0.024), 0.0214),
      );
      if (w > 1.1 && (i % 3 === 0 || j === 0))
        f.panel(x + 0.027, x + 0.052, z + 0.022, z + (hi - lo) / levels - 0.019, 0.004, fillet);
    }
  }
}

// Slender vertical strakes with cast returns and staggered ends. The facade
// uses the same moulds above the soffit and on the office tower parapets.
function relief(f, a, b, lo, hi, scale = 1) {
  if (hi - lo < 0.21 || b - a < 0.19) return;
  f.panel(a, b, lo, hi, 0, weathered);
  const count = Math.max(1, Math.round((b - a) / (0.42 * scale)));
  const centre = (hi + lo) * 0.5;
  const h = (hi - lo) / 2;
  const w = (b - a) / count;
  for (let i = 0; i < count; ++i) {
    const x = a + i * w;
    const along = i % 7,
      high = along === 1 || along === 5;
    const depth = (high ? 0.166 : 0.11) * scale;
    const l = x + 0.11 * w,
      r = x + (high ? 0.48 : 0.67) * w;
    const lower = lo + h * [0.09, 0.0, 0.24, 0.04, 0.16, 0.13, 0.3][along];
    const upper = hi - h * [0.18, 0.32, 0.08, 0.13, 0.0, 0.16, 0.09][along];
    if (along === 0 || along === 4) {
      f.ledge(l, r, lower, upper, -0.024, depth + 0.043, cast);
    } else {
      f.ledge(l, r, lower, centre - 0.013, -0.024, depth, i % 2 ? cast : lintel);
      f.ledge(l, r, centre + 0.012, upper, -0.024, depth + 0.022, cast);
    }
    if (high) f.ledge(x + 0.671 * w, x + 0.879 * w, lo, hi, -0.012, 0.23 * scale, lintel);
  }
}

function fascia(f, a, b, z, w, h) {
  place(f.at((a + b) * 0.5, z, 0.062), f.u.scale(-1), () => {
    inscription('TEMERTY FACULTY OF MEDICINE', -w * 0.5, -0.035, 0, w, h, ink);
  });
}

function laboratory(f) {
  const w = f.width,
    stair = w - 10.54;
  panels(f, stair, w, -0.14, 15.07, 6, 5, 0xbcb9b3);
  const levels = [
    [1.65, 3.04],
    [6.55, 7.94],
    [11.45, 12.84],
  ];
  let last = -0.14;
  for (let j = 0; j < levels.length; ++j) {
    const [lo, hi] = levels[j];
    panels(f, 0, stair, last, lo, 27, 1, j === 0 ? 0x9a9992 : 0xaaa79f);
    f.ledge(0, stair, lo - 0.162, lo, -0.19, 0.082, weathered);
    f.ledge(0, stair, hi, hi + 0.119, -0.32, 0.103, fillet);
    ribbon(f, 0, stair, lo, hi, 7.52, 138699 + j);
    last = hi + 0.117;
  }
  panels(f, 0, stair, last, 15.07, 27, 1, 0xaaa79f);
  cap(f, 15.07, weathered, 0.098);
  f.ledge(w - 1.68, w - 0.48, 1.57, 1.83, 0, 0.029, new M(0x793b36, 0.21));
  f.panel(w - 1.59, w - 0.54, 1.686, 1.714, 0.031, lintel);
}

// Three narrow strips between the two blind staircases. The smaller central
// bays have projecting balcony slabs and dark internal doors.
function westLaboratory(f, z, h, points) {
  const w = f.width,
    a = w * 0.366,
    b = w * 0.626;
  base(f, z, 3.24, points, cast, (l, r) => panels(f, l, r, z, 3.24, Math.max(1, Math.round((r - l) / 1.6)), 1));
  for (const [l, r] of [
    [0, a],
    [b, w],
  ])
    panels(f, l, r, 3.24, h, 12, 4, 0xb5b1ac);
  let start = 3.24;
  for (const hi of [5.24, 9.73, 14.22]) {
    const lo = Math.max(start, hi - 2.33);
    panels(f, a, b, start, lo, 9, 1);
    ribbon(f, a, b, lo, hi, 7.4, 138659 + Math.floor(lo));
    f.ledge(a - 0.238, b + 0.138, lo - 0.13, lo + 0.218, -0.14, 0.719, weathered);
    f.ledge(a - 0.238, b + 0.138, lo + 0.18, lo + 0.89, 0.53, 0.715, cast);
    start = hi;
  }
  panels(f, a, b, start, h, 9, 1);
  cap(f, h, cast, 0.109);
}

// The north-east corner turns the window and fascia around Queen's Park.
// The eastern faculty name sits beside the Welcome Path.
// The ground-level wall below the ribbon
// is deliberately blind on the ramp side (U of T, Landmark, Nov. 2021).
function eastPlinth(f, end) {
  const w = f.width,
    span = end ? 13.34 : 15.328;
  const a = end ? 0 : w - span,
    b = end ? span : w;
  const n = end ? 3 : 4;
  f.ledge(0, w, -0.138, 0.818, -0.24, -0.066, weathered);
  f.ledge(0, w, 0.741, 1.096, -0.138, 0.056, cast);
  relief(f, a, b, 1.061, 3.138, 0.981);
  for (const [l, r] of [
    [0, a],
    [b, w],
  ]) {
    if (r - l < 0.01) continue;
    panels(f, l, r, 1.077, 3.138, Math.ceil((r - l) / 1.496), 1);
  }
  ribbon(f, 0, w, 3.133, 5.527, w / Math.round(w / 5.87), 138688, true);
  f.ledge(0, w, 3.087, 3.24, -0.315, 0.161, cast);
  f.ledge(0, w, 5.494, 6.867, -0.234, 0.078, lintel);
  f.ledge(0, w, 6.759, 6.941, -0.236, 0.142, cast);
  if (end) fascia(f, 0.28, span - 0.122, 5.972, 9.96, 0.513);
  for (let i = 0; i < n; i++) {
    const x = a + ((i + 0.5) * span) / n;
    f.ledge(x - 0.951, x + 0.83, 5.072, 5.186, -2.541, -0.827, i % 2 ? lamp : cast);
  }
}

// OID 138688. A projecting bank of four-light windows between the taller
// ribbed piers. Its top is below the tower's continuous ventilation slots.
function eastProjection() {
  const f = facade(838.79, -253.67, 839.2, -271.1);
  const qs = [facade(835.76, -253.72, 838.79, -253.67), facade(839.2, -271.1, 835.88, -271.18)];
  const w = f.width;
  for (const q of qs) {
    panels(q, 0, q.width, -0.141, 5.551, 2, 1);
    relief(q, 0, q.width, 5.551, 28.328, 1.204);
    cap(q, 28.55, cast, 0.076);
  }
  panels(f, 0, w, -0.141, 1.436, 8, 1);
  ribbon(f, 0, w, 1.436, 4.317, 5.58, 138688);
  f.ledge(0, w, 4.314, 5.346, -0.183, 0.087, cast);
  const pitch = 4.614;
  for (let j = 0; j < 5; ++j) {
    const lo = 5.335 + j * pitch;
    relief(f, 0, w, lo, lo + 1.766, 1.15);
    for (let k = 0; k < 2; ++k) {
      const a = (w * k) / 2,
        b = (w * (k + 1)) / 2;
      const l = a + 0.721,
        r = b - 0.721;
      relief(f, a, l, lo + 1.766, lo + pitch, 1.079);
      relief(f, r, b, lo + 1.766, lo + pitch, 1.079);
      reveal(f, l, r, lo + 1.766, lo + 4.126, {
        frame: aluminium,
        plane: -0.228,
        divisions: 4,
        depth: 1.737,
        tint: 0x465156,
      });
      f.ledge(l, r, lo + 4.125, lo + pitch, -0.247, 0.024, weathered);
      f.ledge(l, r, lo + 1.712, lo + 1.768, -0.231, 0.096, fillet);
    }
  }
  cap(f, 28.55, cast, 0.161);
}

function tower(f, z, h, points) {
  const w = f.width,
    front = f.n.y > 0.95,
    end = f.n.x > 0.95;
  if (w < 3 || h - z < 2.3) {
    panels(f, 0, w, z, h, 1, Math.max(1, Math.round((h - z) / 4.2)));
    return;
  }
  const corner = (end && f.o.x > 830 && w > 35) || (front && f.o.x > 795 && w > 35);
  if (corner) eastPlinth(f, end);
  else if (z < 0.25) {
    if (front || end) shop(f, z, 4.53, points, bronze, 2.19, 0x786958);
    else base(f, z, 4.53, points, cast);
    for (let x = 0.26; x < w; x += 7.74) f.ledge(x - 0.27, Math.min(w, x + 0.32), 0, 4.86, -0.67, 0.085, cast);
  }
  if (!corner && z < 5.18) f.ledge(0, w, Math.max(z, 4.53), 5.18, -0.18, 0.136, lintel);
  // Five occupied floors. A recessed horizontal mechanical slot forms a
  // clean shadow below the final row of cast panels.
  const levels = 5,
    pitch = 4.64,
    step = w / Math.max(1, Math.round(w / 4.04));
  const bays = Math.round(w / step);
  for (let j = 0; j < levels; ++j) {
    const lo = Math.max(z, 5.18 + j * pitch, corner ? 6.94 : 0);
    const hi = 5.18 + (j + 1) * pitch;
    if (hi - lo <= 0.02) continue;
    if ((end && !front && j > 0) || (!front && !end && f.n.x < -0.9)) {
      relief(f, 0, w, lo + 0.015, hi, 1.28);
      f.panel(0, w, lo, lo + 0.015, 0, seam);
      continue;
    }
    for (let i = 0; i < bays; ++i) {
      const l = i * step,
        r = l + step,
        c = (l + r) / 2;
      const a = c - 0.319 * step,
        b = c + 0.319 * step;
      const band = Math.max(lo, hi - 2.61);
      if (hi - band < 1.54) {
        relief(f, l, r, lo, hi);
        continue;
      }
      relief(f, l, a, lo, hi, 1.15);
      relief(f, b, r, lo, hi, 1.15);
      if (band - lo > 0.21) relief(f, a, b, lo, band, 1.2);
      else f.panel(a, b, lo, band, 0, cast);
      reveal(f, a, b, band, hi - 0.48, { frame: aluminium, divisions: 2, depth: 1.84, plane: -0.142, tint: 0x53616a });
      f.ledge(a, b, hi - 0.48, hi, -0.117, 0.03, cast);
      if ((i + j) % 7 === 1) f.panel(a + 0.17, b - 0.24, hi - 0.95, hi - 0.89, -1.34, lamp);
    }
  }
  const vent = 5.18 + levels * pitch;
  f.ledge(0, w, vent, vent + 0.472, -0.126, 0.101, cast);
  f.panel(0, w, vent + 0.472, vent + 2.45, -1.212, dark);
  for (let k = 0; k < 5; ++k)
    f.panel(0, w, vent + 0.588 + k * 0.37, vent + 0.745 + k * 0.37, -0.956, new M(0x484946, 0.37));
  const vents = Math.ceil(w / 8.42);
  for (let k = 0; k <= vents; ++k) {
    const x = (w * k) / vents;
    f.ledge(Math.max(0, x - 0.326), Math.min(w, x + 0.326), vent + 0.45, vent + 2.45, -1.29, 0.083, cast);
  }
  f.ledge(0, w, vent + 2.45, vent + 2.95, -1.29, 0.139, lintel);
  relief(f, 0, w, vent + 2.95, h - 0.394);
  cap(f, h, cast, 0.121);
  f.panel(0, w, h - 0.398, h - 0.225, 0, cast);
}

export function medicalSurvey(f, z, h, points, id) {
  const w = f.width;
  if (id === 138708) return tower(f, z, h, points);
  if (id === 138699 && f.n.x < -0.97 && w > 50) return westLaboratory(f, z, h, points);
  const n = Math.max(1, Math.round(w / 1.73));
  let lo = z;
  if (points.length && z < 0.1) {
    base(f, z, 3.47, points, cast);
    lo = 3.47;
  }
  if (id === 138699 && f.n.y < -0.98 && w > 30) {
    panels(f, 0, w, lo, 11.39, n, 4);
    let l = 0;
    for (const pc of [0.129, 0.197, 0.331, 0.398, 0.462]) {
      const a = pc * w - 0.59;
      f.panel(l, a, 11.39, 12.57, 0, cast);
      reveal(f, a, a + 1.18, 11.39, 12.57, { frame: dark });
      l = a + 1.18;
    }
    f.panel(l, w, 11.39, 12.57, 0, cast);
    lo = 12.57;
  }
  panels(f, 0, w, lo, h, n, Math.max(1, Math.round((h - lo) / 3.68)), id === 138698 ? 0xb5b2ac : 0xbeb9b1);
  cap(f, h, cast, 0.091);
}

function wallLamp(f, x, h) {
  f.ledge(x - 0.106, x + 0.106, h, h + 0.28, 0, 0.151, bronze);
  f.ledge(x - 0.091, x + 0.091, h - 0.039, h, 0.014, 0.139, lamp);
  emitter(f.at(x, h - 0.093, 0.094), 5.6, 11, 0xffdea4, 5);
}

// OID 138690. Viewed from the plaza there are two deep offsets on the west
// face. Only the south court, beyond the bridge, has two rows of tall fins.
function auditorium() {
  const plain = (x, y, u, v) => {
    const f = facade(x, y, u, v);
    panels(f, 0, f.width, -0.14, 12.61, Math.max(1, Math.round(f.width / 1.36)), 5, 0xc5c0b7);
    cap(f, 12.61, cast, 0.08);
    return f;
  };
  plain(743.93, -161.87, 774.72, -161.63);
  plain(774.72, -161.63, 774.74, -164.56);
  plain(774.74, -164.56, 779.88, -164.51);
  plain(779.88, -164.51, 780.03, -183.59);
  plain(780.03, -183.59, 782.33, -183.58);
  plain(782.33, -183.58, 782.36, -187.94);
  plain(782.36, -187.94, 776.03, -187.99);
  plain(776.03, -187.99, 776.03, -188.34);
  wallLamp(plain(744.04, -176.09, 743.93, -161.87), 5.91, 2.79);
  wallLamp(plain(746.6, -182.44, 746.55, -176.07), 3.07, 2.75);
  plain(748.6, -188.41, 748.61, -182.43);
  for (const [x, y, u, v] of [
    [746.55, -176.07, 744.04, -176.09],
    [748.61, -182.43, 746.6, -182.44],
  ]) {
    const f = facade(x, y, u, v);
    const w = f.width;
    const l = w - 0.98,
      r = w - 0.174;
    panels(f, 0, l, -0.14, 12.61, 1, 5);
    panels(f, r, w, -0.14, 12.61, 1, 5);
    panels(f, l, r, -0.14, 0.54, 1, 1);
    panels(f, l, r, 10.95, 12.61, 1, 1);
    reveal(f, l, r, 0.54, 10.95, { plane: -0.192, depth: 1.39, frame: dark, transom: 0.5 });
    for (const x of [l, r]) f.ledge(x - 0.034, x + 0.036, 0.49, 11.046, -0.198, 0.073, lintel);
    cap(f, 12.61, cast, 0.08);
  }
  const f = facade(776.03, -188.34, 748.6, -188.41);
  const w = f.width,
    count = 14,
    pitch = 1.248,
    start = 2.39,
    end = start + pitch * count;
  panels(f, 0, start, -0.14, 12.61, 2, 5, 0xc3bdb2);
  panels(f, end, w, 4.42, 12.61, 6, 3, 0xb9b6b0);
  const bays = [
    [1.12, 3.29],
    [5.18, 8.69],
  ];
  let lower = -0.14;
  for (const [lo, hi] of bays) {
    panels(f, start, end, lower, lo, count, 1);
    for (let i = 0; i < count; ++i) {
      const a = start + i * pitch,
        b = a + pitch;
      f.panel(a, a + 0.443, lo, hi, 0, cast);
      f.panel(b - 0.446, b, lo, hi, 0, cast);
      reveal(f, a + 0.443, b - 0.446, lo, hi, { plane: -0.195, frame: dark, blind: false, tint: 0x314046 });
      for (const l of [a + 0.318, b - 0.452]) {
        f.ledge(l, l + 0.137, lo - 0.106, hi + 0.13, -0.061, 0.261, lintel);
        f.panel(l, l + 0.018, lo - 0.057, hi + 0.034, 0.264, fillet);
      }
    }
    lower = hi;
  }
  panels(f, start, end, lower, 12.61, count, 2);
  cap(f, 12.61, cast, 0.083);
}

// A sharp return in the entrance glass. Independent square-ended window
// seats would stick through the adjacent facade. Mitre the two pieces at
// every depth instead, meeting on the bisector down to the back wall.
function foldedGlazing(f, other, atStart, a, b) {
  const cos = f.n.x * other.n.x + f.n.y * other.n.y;
  const tangent = Math.sqrt((1 - cos) / (1 + cos));
  const lo = 0.312,
    hi = 3.527,
    depth = 0.862;
  const bounds = (d) => (atStart ? [a + d * tangent, b] : [a, b - d * tangent]);
  const [l, r] = bounds(0.092),
    [u, v] = bounds(depth);
  const lining = new M(0x9c9286, 0.0214);
  f.panel(l, r, lo, hi, -0.092, glass);
  f.panel(u, v, lo, hi, -depth, new M(0x635951, 0.217));
  for (const z of [lo, hi]) {
    const ends = [f.at(a, z), f.at(b, z), f.at(v, z, -depth), f.at(u, z, -depth)];
    if (z === lo) ends.reverse();
    quad(...ends, lining);
  }
  const end = atStart ? b : a;
  const side = [f.at(end, lo), f.at(end, lo, -depth), f.at(end, hi, -depth), f.at(end, hi)];
  if (atStart) side.reverse();
  quad(...side, lining);
  for (let j = 0; j <= 3; ++j) {
    const x = l + ((r - l) * j) / 3;
    f.ledge(x - 0.036, x + 0.036, lo, hi, -0.108, -0.047, dark);
  }
  for (const z of [lo, lo + 0.348, 2.64, hi - 0.053]) f.ledge(l, r, z, z + 0.049, -0.123, -0.043, dark);
  f.panel(u + 0.051, v - 0.051, 3.113, 3.203, -depth + 0.02, lamp);
  f.ledge(u + 0.061, v - 0.061, 0.882, 0.95, -depth + 0.01, -0.41, lining);
}

// Main entrance and the open passage are separate. The second lobby to the
// south continues to use the original jointed Macleod doors in streetscape.
function canopy() {
  const mouth = facade(723.43, -187.98, 755.83, -188.4);
  const front = facade(731.87, -184.79, 748.62, -184.66);
  const w = front.width;
  const left = facade(733.9, -188.16, 731.87, -184.79);
  // The back of the glazing abuts the established Macleod vestibule.
  // Keep its floor and two rows of articulated doors unobstructed.
  base(front, 0.164, 3.531, [4.55, 10.27], dark, (a, b) => {
    front.ledge(a, b, -0.13, 0.319, -0.19, 0.087, seam);
    if (a === 0) {
      foldedGlazing(front, left, true, a, b);
      return;
    }
    reveal(front, a, b, 0.283, 3.543, {
      plane: -0.1,
      frame: bronze,
      depth: 0.57,
      divisions: Math.ceil((b - a) / 1.45),
      blind: false,
      transom: 0.713,
      tint: 0x554e42,
      glass,
    });
    if (b - a > 0.3) front.panel(a + 0.1, b - 0.1, 2.984, 3.031, -0.501, lamp);
  });
  front.ledge(0, w, 3.49, 4.53, -0.172, 0.107, weathered);
  const right = facade(726.64, -184.83, 728.59, -188.07);
  for (const f of [left, right]) {
    f.ledge(0, f.width, -0.122, 0.341, -0.075, 0.013, weathered);
    if (f === left) foldedGlazing(left, front, false, 0, left.width);
    else reveal(f, 0, f.width, 0.34, 3.517, { frame: dark, divisions: 3, transom: 0.72, depth: 1.02, glass });
    f.ledge(0, f.width, 3.517, 4.56, -0.091, 0.043, cast);
  }
  B(731.866, -184.933, 0.258, 732.087, -184.744, 3.573, dark);
  const jamb = facade(723.34, -184.85, 726.64, -184.83);
  // OSM entrance 14190739474. Set into the west stair return.
  panels(jamb, 0, 0.198, -0.13, 3.239, 1, 2);
  door(jamb, 0.984, 0.169, 3.239, 0.786, dark);
  panels(jamb, 1.77, jamb.width, -0.13, 3.239, 1, 2);
  panels(jamb, 0, jamb.width, 3.239, 4.58, 3, 1);
  for (let i = 0; i < 3; ++i) {
    const x = 723.43 + i * 7.66;
    B(x - 0.253, -188.25, -0.09, x + 0.242, -187.51, 4.676, cast);
  }
  // The two strips of exposed aggregate are separated from the upper
  // ribbon window by a dark drip mould and the projecting stone sill.
  const parapet = (f, title = false) => {
    const w = f.width;
    f.ledge(0, w, 3.992, 4.188, -0.16, 0.228, seam);
    relief(f, 0, w, 4.188, 6.041, 0.87);
    f.ledge(0, w, 6.041, 6.222, -0.23, 0.212, fillet);
    ribbon(f, 0, w, 6.222, 8.109, 6.54, 138691, true);
    panels(f, 0, w, 8.109, 9.49, Math.ceil(w / 2.7), 1, 0xbebbb5);
    cap(f, 9.49, cast, 0.152);
    if (title) fascia(f, 0, Math.min(22, w), 8.431, 10.74, 0.513);
  };
  parapet(mouth, true);
  const end = facade(755.83, -188.4, 756.09, -201.71);
  parapet(end);
  const small = facade(757.77, -188.39, 758.26, -201.69);
  small.ledge(0, small.width, 4.72, 6.445, -1.95, 0.04, cast);
  relief(small, 0, small.width, 4.815, 6.39, 0.94);
  for (const f of [facade(755.83, -188.4, 757.77, -188.39), facade(758.26, -201.69, 756.09, -201.71)])
    panels(f, 0, f.width, 4.685, 6.445, 2, 1);
  B(723.54, -201.717, 4.452, 756.095, -188.032, 4.81, cast);
  B(723.54, -188.437, 4.049, 748.646, -184.76, 4.556, weathered);
  B(723.515, -201.674, 9.211, 755.848, -188.027, 9.273, seam);
  B(723.515, -201.674, 9.273, 755.848, -188.027, 9.49, weathered);
  for (const x of [727.5, 730.456, 734.845, 741.128, 746.231]) {
    B(x - 0.141, -186.301, 3.901, x + 0.141, -186.012, 4.152, dark);
    B(x - 0.101, -186.259, 3.843, x + 0.101, -186.056, 3.914, lamp);
    emitter(new V(x, -186.151, 3.752), 6.68, 21, 0xffddb7, 5);
  }
  // Short returns framing the existing operable double door.
  for (const f of [facade(735.09, -188.18, 733.9, -188.16), facade(748.6, -188.41, 745.32, -188.35)]) {
    f.ledge(0, f.width, -0.121, 0.284, -0.071, 0.103, weathered);
    reveal(f, 0, f.width, 0.284, 3.72, {
      plane: -0.067,
      depth: 1.38,
      divisions: Math.ceil(f.width / 1.38),
      frame: dark,
      glass,
    });
    panels(f, 0, f.width, 3.72, 4.49, 2, 1);
  }
  const court = facade(756.18, -188.966, 748.6, -188.98);
  court.ledge(0, court.width, -0.1, 0.311, -0.624, 0.089, weathered);
  reveal(court, 0, court.width, 0.309, 4.462, {
    glass,
    depth: 2.94,
    frame: dark,
    transom: 0.61,
    divisions: 5,
    tint: 0x584e44,
  });
  for (let i = 0; i < 5; ++i) {
    const x = i * 1.496;
    court.ledge(x + 0.121, x + 1.352, 3.716, 3.784, -2.47, -0.721, lamp);
    court.ledge(x + 0.171, x + 1.069, 0.945, 1.039, -2.331, -1.881, bronze);
  }
  // Original, staggered relief to suggest the scale and shadow of the
  // passage artwork. Kept clear of the walking line and service portal.
  const recess = facade(727.43, -188.03, 727.43, -201.94);
  panels(recess, 0, recess.width, -0.14, 4.81, 7, 2);
  const dice = new Dice(9915);
  for (let j = 0; j < 7; ++j) {
    for (let i = 0; i < 12; ++i) {
      const u = 3.26 + i * 0.701 + (j % 2) * 0.321,
        z = 0.202 + j * 0.568;
      const D = dice.sample(0.084, 0.53);
      recess.ledge(u, u + 0.681, z, z + 0.557, -0.023, D, dice.pick([weathered, fillet, cast, lintel]));
      if ((j + i) % 4 === 0) recess.ledge(u + 0.115, u + 0.617, z + 0.125, z + 0.451, D - 0.056, D + 0.174, cast);
    }
  }
  for (let j = 0; j < 6; ++j) {
    const y = -191.47 - j * 1.58;
    B(728.541, y - 0.083, 4.389, 728.713, y + 0.083, 4.493, bronze);
    B(728.553, y - 0.081, 4.359, 728.706, y + 0.081, 4.393, lamp);
    if (j % 2 === 0) emitter(new V(728.536, y, 4.216), 5.1, 14, 0xffd7a3, 3);
  }
}

function terraceWing() {
  const f = facade(723.84, -201.97, 766.84, -201.62),
    w = f.width;
  const side = facade(766.84, -201.62, 767.08, -229.95);
  for (const [wall, entries] of [
    [f, [13.45]],
    [side, [14.4]],
  ]) {
    shop(wall, -0.184, 4.296, entries, dark, 1.66, 0x796f59);
    wall.ledge(0, wall.width, 4.296, 4.79, -0.18, 0.113, weathered);
    panels(wall, 0, wall.width, 4.79, 12.04, Math.ceil(wall.width / 1.47), 3, 0xc2bdb2);
    cap(wall, 12.04, cast, 0.077);
    const n = Math.floor(wall.width / 3.12);
    for (let i = 0; i < n; ++i) {
      const x = ((i + 0.5) * wall.width) / n;
      wall.ledge(x - 0.7, x + 0.7, 3.79, 3.881, -2.277, -0.66, i % 4 === 0 ? cast : lamp);
    }
  }
  const infill = facade(754.8, -230.09, 754.73, -231.98);
  panels(infill, 0, infill.width, -0.14, 12.04, 1, 3);
}

export function medicalFront() {
  laboratory(facade(667.29, -185.29, 723.34, -184.85));
  auditorium();
  canopy();
  terraceWing();
  eastProjection();
  medicalPlant();
  welcomeCourt();
}

// Keep the service returns on the same cast panel grid as the main tower.
export { panels as medicalPanels, relief as medicalRelief };
