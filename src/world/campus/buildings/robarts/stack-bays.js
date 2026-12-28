// The outer line of the stacks follows the splays in the 14th floor plan
// (ERA, p. 55). Three hanging study bays read as one unit. The middle
// bay projects another step, with two extra flights of windows BELOW its
// precast fins. The six end bays have a separate, lower skyline.
import {
  M,
  Z,
  lid,
  wall,
  taper,
  quad,
  curtain,
  stone,
  sill,
  warm,
  pebbles,
  grout,
  zinc,
  black,
  bronze,
  lamp,
  glazing,
  upperPane,
} from './cast.js';
import { fluting } from './aggregate.js';
import { pours, readingBay } from './formwork.js';
import { exposedAggregate } from '../../../../engine/materials/masonry.js';

const silver = new M(0xa09e97, exposedAggregate);
const shell = new M(0x92918f, exposedAggregate);
const ridge = new M(0xbab6ae, exposedAggregate);
const shade = new M(0x4c4d4d, exposedAggregate);
const lead = new M(0x444343, 0.42);
const slat = new M(0x948575, 0.0218);
const mat = new M(0x282e32, 0.354);
const light = new M(0xffe7bc, 1.89);
const sight = glazing(upperPane);
const amber = new M(0xae9073, 0.37931);
const ink = new M(0x3e4346, 0.15);

// Outboard offsets (positive d) in the coordinates of an individual
// curtain. The window and the angled cheeks share the same arris.
function coords(f, list) {
  return list.map(([x, d]) => {
    const p = f.at(x, 0, d);
    return [p.x, p.y];
  });
}
function facet(f, left, right) {
  const [a, b] = coords(f, [left, right]);
  return wall(a, b);
}

// The pale returns under each lantern are tapered in both axes. The
// underside has board widths along the slope and a small shadow drip.
function hanging(f, x, back, w, h, deep, z, high, corner) {
  const footprint = (width, nose, bevel) =>
    coords(f, [
      [x - width, back],
      [x - width, nose - bevel * 1.76],
      [x - width + bevel, nose],
      [x + width - bevel, nose],
      [x + width, nose - bevel * 1.76],
      [x + width, back],
    ]);
  const lower = footprint(w - 0.185, 0.31, 0.096);
  const upper = footprint(w, deep, w - h);
  taper(lower, upper, z - (corner ? 2.872 : 1.688), z, stone, 0.205);
  lid(lower, z - (corner ? 2.872 : 1.688), pebbles, true);
  const under = z + 0.762;
  const head = high - 0.691;
  const l = x - h + 0.314,
    r = x + h - 0.314;
  const glass = deep - 0.221;
  // Do not shell the glazed centre. The two canted stone blocks
  // continue into the tapered underside of the hanging room.
  for (const s of [-1, 1]) {
    const cheek = facet(
      f,
      ...(s < 0
        ? [
            [x - w, deep - (w - h) * 1.76],
            [x - h, deep],
          ]
        : [
            [x + h, deep],
            [x + w, deep - (w - h) * 1.76],
          ]),
    );
    cheek.ledge(0, cheek.width, z, high, -0.246, 0, stone);
    pours(cheek, 0, cheek.width, z + 0.063, high - 0.049, 0);
    const jamb = x + s * h,
      root = x + s * w;
    f.ledge(Math.min(root, jamb), Math.max(root, jamb), z, high, back, deep - (w - h) * 1.76, stone);
    const a = s < 0 ? jamb : r,
      b = s < 0 ? l : jamb;
    f.ledge(a, b, z, high, back, deep, warm);
    for (let q = z + 0.821; q < high - 0.28; q += 0.829) f.panel(a, b, q, q + 0.018, deep + 0.004, grout);
    // Drainage slots and bronze gaskets at the bottom of the reveal.
    const k = s < 0 ? l : r;
    f.ledge(k - 0.043, k + 0.043, under - 0.023, head, glass + 0.014, deep - 0.034, black);
    f.ledge(k - 0.058, k + 0.058, under - 0.125, under - 0.083, deep - 0.064, deep + 0.032, lead);
  }
  f.ledge(x - h, x + h, z, under, back, deep, warm);
  f.ledge(x - h, x + h, head, high, back, deep, warm);
  f.ledge(x - h - 0.03, x + h + 0.03, high - 0.137, high, back, deep + 0.041, sill);
  f.ledge(x - h, x + h, z - 0.014, z + 0.076, deep - 0.21, deep + 0.025, sill);
  f.ledge(l - 0.054, r + 0.054, under - 0.093, under + 0.006, glass - 0.12, deep + 0.073, zinc);
  f.panel(l, r, head - 0.106, head - 0.015, deep - 0.032, shade);
  const count = corner ? 1 : 2;
  const mid = (under + head) / 2;
  for (let j = 0; j < count; j++) {
    const a = j ? mid + 0.284 : under;
    const b = count === 1 || j === 1 ? head : mid - 0.297;
    curtain(f, l, r, a, b, 1, glass, 1.935, { split: corner ? 0 : 0.639, light: false, tint: 0x67645e });
    readingBay(f, l, r, a, b, glass, j + Math.floor(x));
    if ((Math.round(x * 8) + j) % 3 !== 0)
      f.panel(l + 0.085, r - 0.085, a + 0.193, b - 0.217, glass - 1.841, amber);
    // Parallel fluorescent housings are visible in the higher window.
    if (j) {
      f.ledge(x - 0.049, x + 0.049, b - 0.281, b - 0.221, glass - 1.866, glass - 0.282, lamp);
      f.ledge(x - 0.066, x + 0.066, b - 0.225, b - 0.173, glass - 1.865, glass - 0.249, lead);
    }
  }
  if (count > 1) {
    f.ledge(l, r, mid - 0.304, mid + 0.296, back, glass + 0.083, mat);
    for (const t of [-0.29, 0.259]) f.ledge(l, r, mid + t, mid + t + 0.041, glass + 0.081, glass + 0.113, bronze);
  }
  // A narrow strip of roofing remains visible between the front of
  // the precast screen and the leading edge of the boxed window.
  lid(upper, high + 0.006, lead);
}

// A vertical reveal looks into a series of rooms. Each recess is deeper
// than its own width, with a slab, a desk light and a bronze ventilator.
function lightwell(f, x, width, base, pitch, count, d, phase) {
  const a = x - width * 0.5,
    b = x + width * 0.5;
  const h = base + count * pitch;
  const room = d - 1.353;
  for (const k of [a, b]) {
    f.ledge(k - 0.022, k + 0.022, base, h, room, d + 0.071, bronze);
    f.panel(k - 0.012, k + 0.012, base, h, d + 0.074, lead);
  }
  for (let i = 0; i < count; i++) {
    const z = base + pitch * i,
      up = z + pitch;
    const occupied = (i + phase) % 4 !== 1;
    f.panel(a, b, z, up, room, occupied ? amber : ink);
    f.panel(a + 0.016, b - 0.016, z + 0.166, up - 0.061, d, sight);
    f.ledge(a, b, z - 0.028, z + 0.168, room, d + 0.032, black);
    f.panel(a, b, up - 0.067, up + 0.023, d + 0.048, bronze);
    f.panel(a, b, z + pitch * 0.581, z + pitch * 0.592, d + 0.013, bronze);
    if (occupied) {
      const u = up - 0.357;
      f.ledge(a + 0.059, b - 0.058, u - 0.094, u, room + 0.061, d - 0.164, light);
      f.panel(a + 0.02, b - 0.024, z + 0.734, z + 0.837, d - 0.274, slat);
    }
  }
}

// Trace the facets from left to right. Only the slits are glass. The
// horizontal edges wrap the pleated surface at a shared floor height.
function rib(f, a, b, base, pitch, floors, corner, seed) {
  const g = facet(f, a, b);
  const w = g.width;
  if (w < 0.04) return;
  const h = base + pitch * floors;
  g.ledge(0, w, base, h, -0.156, 0, pebbles);
  fluting(g, 0, w, base + 0.032, h - 0.025, 0.004, corner ? 0.132 : 0.119, seed % 3 === 0 ? silver : shell, ridge);
  for (let j = 1; j < floors; j++) {
    const z = base + j * pitch;
    const r = corner ? 0.218 : 0.062;
    g.ledge(0, w, z - r, z + r, -0.027, 0.085, stone);
    g.panel(0, w, z - r - 0.034, z - r, 0.082, shade);
    g.panel(0, w, z + r - 0.012, z + r, 0.089, warm);
  }
}

export function stackBay(f, a, b, kind) {
  const w = (b - a) / 2,
    x = (a + b) / 2;
  const centre = kind === 'raised',
    corner = kind === 'corner';
  const pitch = corner ? 3.268 : 2.972;
  const z = corner ? 29.446 : centre ? 26.132 : 21.747;
  const low = corner ? 34.271 : 30.726 + (centre ? 2 * pitch : 0);
  const floors = corner ? 7 : centre ? 8 : 10;
  const top = low + pitch * floors;
  const deep = centre ? 2.521 : corner ? 2.992 : 1.378;
  const width = corner ? Math.min(2.701, w * 0.829) : w * 0.919;
  const half = width * (centre ? 0.683 : corner ? 0.695 : 0.841);
  const tip = deep - 0.134,
    back = centre ? 0.929 : corner ? 0.438 : 0.857;
  const seed = Math.abs(Math.floor(f.o.x + x * 11));
  hanging(f, x, -0.697, width, half, deep, z, low, corner);
  const recess = corner ? 0.347 : 0.336;
  const cap = corner ? 58.471 : centre ? 61.348 : 61.252;
  // A wide centre rib flanked by a pair of narrow bronze slits on
  // the projecting lights, a plain pleat over the lower two studies.
  const flank = width - 0.023;
  const nose = half - 0.03;
  const contour = [
    [x - flank, back],
    [x - nose, tip],
    [x + nose, tip],
    [x + flank, back],
  ];
  const outer = coords(f, [[x - flank, -0.523], ...contour, [x + flank, -0.523]]);
  const e = low + 0.018;
  if (centre || corner) {
    const gap = corner ? nose * 0.735 : nose * 0.573;
    for (const s of [-1, 1]) {
      const m = x + s * gap;
      lightwell(f, m, recess, e, pitch, floors, tip - 0.096, seed + s);
      const p = [m + s * recess * 0.5, tip],
        q = [x + s * nose, tip];
      rib(f, s < 0 ? q : p, s < 0 ? p : q, e, pitch, floors, corner, seed);
    }
    rib(f, [x - gap + recess / 2, tip], [x + gap - recess / 2, tip], e, pitch, floors, corner, seed + 1);
  } else rib(f, contour[1], contour[2], e, pitch, floors, false, seed);
  for (const i of [0, 2]) rib(f, contour[i], contour[i + 1], e, pitch, floors, corner, seed + i);
  // Flank windows fall in the gaps between two adjacent fold lines.
  for (const s of [-1, 1]) {
    const L = x + s * flank,
      R = x + s * w;
    const aperture = Math.abs(R - L);
    const middle = (L + R) / 2;
    const d = Math.min(0.452, back - 0.142);
    f.ledge(L - 0.024, L + 0.024, e, cap, -0.531, back, shade);
    if (aperture > 0.105) lightwell(f, middle, aperture, e, pitch, floors, d, seed + s * 3);
    else f.panel(Math.min(L, R), Math.max(L, R), e, cap, 0.019, black);
    f.ledge(Math.min(L, R), Math.max(L, R), top, cap, -0.551, 0.516, grout);
  }
  // Cast spandrels and sheet metal over the upstand.
  for (let j = 0; j < 3; j++) {
    const g = facet(f, contour[j], contour[j + 1]);
    g.ledge(0, g.width, top, cap, -0.134, 0.06, centre ? warm : stone);
    g.ledge(-0.006, g.width + 0.006, cap - 0.077, cap + 0.063, -0.195, 0.121, sill);
    g.panel(0, g.width, top + 0.032, top + 0.061, 0.068, grout);
  }
  lid(outer, cap + 0.019, zinc);
  if (!corner) {
    f.ledge(a, b, cap - 0.086, 61.719, -0.464, 0.631, warm);
    f.ledge(a, b, 61.69, 61.792, -0.22, 0.722, sill);
  } else {
    // A recessed level between the lowered corner bay and the top
    // horizontal beam leaves a visible pocket of sky at the side.
    f.ledge(a, b, cap - 0.371, 61.701, -0.756, -0.376, shade);
    for (const u of [a, b - 0.566]) {
      f.ledge(u, u + 0.566, 22.72, 60.392, -0.56, 0.53, stone);
      pours(f, u, u + 0.566, 23.07, 60.502, 0.534);
    }
    f.ledge(a, b, 60.25, 61.728, -0.661, 0.559, warm);
    f.ledge(a, b, 61.673, 61.798, -0.07, 0.611, sill);
    f.ledge(a, b, 60.857, 60.896, 0.559, 0.569, shade);
  }
}

// Deep, square-edged triangular coffers under the public floors. The
// recessed centre and sloping returns remain visible from the terrace.
export function soffit(f, l, r, z, depth) {
  const n = Math.max(1, Math.round((r - l) / 1.17)),
    dx = (r - l) / n;
  for (let j = 0; j < n; j++) {
    const x = l + dx * (j + 0.5);
    for (const sign of [-1, 1]) {
      const p = (a, b) => f.at(x + a * dx, z, 0.414 - b * (depth + 0.414));
      const A = p(-0.461 * sign, 0.5 - 0.433 * sign),
        B = p(0.46 * sign, 0.5 - 0.433 * sign),
        C = p(0.455 * sign, 0.5 + 0.367 * sign);
      const ctr = A.add(B)
        .add(C)
        .scale(1 / 3);
      const inside = (q) => ctr.add(q.sub(ctr).scale(0.671)).add(Z.scale(0.078));
      const corners = [A, B, C];
      for (let k = 0; k < 3; k++) {
        const a = corners[k],
          b = corners[(k + 1) % 3];
        quad(a, b, inside(b), inside(a), grout);
      }
      quad(inside(A), inside(B), inside(C), inside(C), shade);
    }
  }
}
