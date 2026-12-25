// Sites in the older municipal layer. The wall passed here is the exposed
// interval after clipping against all adjacent solids. Tower and roof details
// are emitted once from the unsplit plan.
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { rod, pole, quad } from '../../core/geometry.js';
import { place } from '../design.js';
import { quarryBand, quarryHip, quarryChimney } from '../trail-stone.js';
import { aluminium, bronze, precast, limestone, reveal } from '../reveals.js';
import { black, zinc, ashlar, red, shop, masonry, cap, gable } from './components.js';
import { Front } from '../context-skin.js';

const stone = new M(0x897e70, 0.0216),
  slate = new M(0x4c4f52, 0.22);
const brick = new M(0x894531, 0.0215),
  buff = new M(0xb2976f, 0.0215);
const paint = new M(0xe5dac2, 0.0213),
  green = new M(0x446558, 0.27);
const wood = new M(0x743720, 0.0214),
  white = new M(0xe4e3db, 0.33);

function lancet(f, x, y, r, spring, rise, portal = false) {
  const lo = spring - y,
    top = spring + rise;
  const a = x - r,
    b = x + r;
  reveal(f, a, b, y, spring, {
    frame: bronze,
    divisions: portal ? 2 : 3,
    depth: 1.17,
    plane: 0.096,
    transom: 0.51,
    tint: 0x2d3139,
    blind: false,
  });
  for (let j = 0; j < 2; j++) {
    const d = 0.26 + 0.118 * j;
    for (const u of [a - 0.144 * (j + 1), b + 0.144 * j]) f.ledge(u, u + 0.145, y, spring, -0.02, d, limestone);
    place(f.at(x, 0, d), f.u.scale(-1), () =>
      quarryBand(0, 0, spring, r + j * 0.144, rise + j * 0.144, 0.144, d + 0.01, limestone, true, 18),
    );
  }
  for (let i = -10; i < 10; i++) {
    const peak = (t) => spring + rise * Math.sqrt(1 - Math.abs(t)) * (1 + 0.233 * Math.abs(t));
    const l = i / 10,
      u = (i + 1) / 10;
    quad(
      f.at(x + r * u, spring, 0.084),
      f.at(x + r * l, spring, 0.084),
      f.at(x + r * l, peak(l), 0.084),
      f.at(x + r * u, peak(u), 0.084),
      black,
    );
  }
  for (const k of [-1, 1]) {
    const u = x + (k * r) / 3;
    f.ledge(u - 0.057, u + 0.057, y, spring + 0.13, -0.04, 0.213, stone);
    rod(f.at(u, spring, 0.162), f.at(x, top - 0.21, 0.162), 0.052, ashlar, 6);
    rod(f.at(u, spring, 0.162), f.at(x + k * r * 0.74, spring + rise * 0.54, 0.162), 0.043, ashlar, 6);
  }
  if (!portal) return;
  for (const s of [-1, 1]) {
    const u = x + s * r * 0.5;
    f.ledge(u - r * 0.48, u + r * 0.48, y, y + lo * 0.85, 0.086, 0.16, wood);
    for (const off of [-0.26, 0, 0.26]) f.panel(u + off - 0.012, u + off + 0.012, y, y + lo * 0.85, 0.163, bronze);
    f.ledge(u - s * 0.34 - 0.03, u - s * 0.34 + 0.03, y + 0.91, y + 1.19, 0.16, 0.25, bronze);
    rod(f.at(x + s * (r + 0.45), spring + 0.36, 0.49), f.at(x, top + 1.3, 0.49), 0.129, limestone, 6);
  }
  f.ledge(a - 0.29, b + 0.29, spring - 0.32, spring + 0.05, -0.04, 0.48, limestone);
}

function knox(f, id, i, z, h) {
  const w = f.width;
  const tower = id === 138949;
  // Leave the three doorway and stained glass recesses open to the nave.
  if (id === 138950 && i === 11 && w > 13) {
    for (const [y, head, r] of [
      [z, 3.29, 1.28],
      [6.97, 13.07, 1.52],
    ]) {
      let prev = 0;
      for (let k = -1; k <= 1; k++) {
        const x = w / 2 + k * 4.29;
        f.panel(prev, x - r, y, head, -0.045, stone);
        if (k && y > 6) f.panel(x - r, x + r, 12.06, head, -0.045, stone);
        prev = x + r;
      }
      f.panel(prev, w, y, head, -0.045, stone);
    }
    f.panel(0, w, 3.29, 6.97, -0.045, stone);
    f.panel(0, w, 13.07, h, -0.045, stone);
  } else f.panel(0, w, z, h, -0.045, stone);
  if (w < 1.3) return;
  f.ledge(0, w, z, Math.min(h, z + 0.56), -0.08, 0.16, ashlar);
  if (tower) {
    if (w > 4) {
      for (const y of [6.28, 15.9]) f.ledge(0, w, y, y + 0.36, -0.08, 0.24, limestone);
      for (const a of [0.13, w - 0.64]) f.ledge(a, a + 0.51, z, h, -0.09, 0.29, ashlar);
      if (z < 0.5) {
        for (const u of [-1, 0, 1]) lancet(f, w * 0.5 + u * 1.23, 3.53, 0.36, 4.44, 0.63);
        lancet(f, w * 0.5, 9.22, 0.42, 10.93, 0.82);
      }
    }
    return;
  }
  if (i === 11 && w > 13) {
    gable(f, 0, w, h, 6.3, 30.3, stone, slate);
    for (const k of [-1, 0, 1]) {
      const a = w * 0.5 + k * 4.29;
      lancet(f, a, 0.25, 1.28, 3.29, 1.46, true);
      lancet(f, a, 6.97, 1.52, k === 0 ? 13.07 : 12.06, 2.32);
    }
    for (const x of [0.36, w - 0.98]) {
      f.ledge(x, x + 0.62, 0.09, h + 0.51, -0.13, 0.57, ashlar);
      f.ledge(x - 0.09, x + 0.71, h + 0.41, h + 0.68, -0.21, 0.68, limestone);
      rod(f.at(x + 0.31, h + 0.68, 0.2), f.at(x + 0.31, h + 2.03, 0.2), 0.48, stone, 4, 0.028);
    }
    for (const y of [6.48, 6.77]) f.ledge(0, w, y, y + 0.142, -0.17, 0.36, limestone);
    for (let j = -2; j <= 2; j++) lancet(f, w * 0.5 + j * 1.18, 17.14, 0.33, 17.92, 0.49);
    rod(f.at(w * 0.5, h + 6.3, 0.08), f.at(w * 0.5, h + 7.41, 0.08), 0.093, bronze);
    rod(f.at(w * 0.5 - 0.42, h + 6.96, 0.08), f.at(w * 0.5 + 0.42, h + 6.96, 0.08), 0.087, bronze);
  } else if (w > 3.7 && z < 1) {
    const count = Math.max(1, Math.round(w / 4.8)),
      step = w / count;
    for (let j = 0; j < count; j++) {
      const a = j * step;
      lancet(f, a + step / 2, 5.42, Math.min(1.22, step * 0.29), 10.63, 1.93);
      f.ledge(a, a + 0.53, 0.14, 13.58, -0.121, 0.59, stone);
      f.ledge(a - 0.061, a + 0.59, 5.13, 5.31, -0.081, 0.68, limestone);
    }
    f.ledge(0, w, 13.76, 14.01, -0.12, 0.31, limestone);
    cap(f, h, stone);
  }
}

function belfry(p) {
  const corners = p.p.slice(0, 4);
  corners[3] = p.p[4];
  for (let i = 0; i < 4; i++) {
    const f = new Front(corners[i], corners[(i + 1) % 4]),
      w = f.width;
    f.panel(0, w, p.height, 26.26, -0.043, stone);
    for (let j = -1; j <= 1; j++) {
      const x = w / 2 + 1.67 * j;
      lancet(f, x, 18.62, 0.569, 23.39, 1.35);
      for (let y = 18.67; y < 23.35; y += 0.185) f.ledge(x - 0.504, x + 0.504, y, y + 0.048, 0.102, 0.16, bronze);
    }
    for (const x of [0.14, w - 0.66]) f.ledge(x, x + 0.52, p.height, 26.31, -0.096, 0.36, ashlar);
    for (const y of [18.07, 25.64, 26.05]) f.ledge(-0.21, w + 0.21, y, y + 0.19, -0.14, 0.51, limestone);
  }
  quarryHip(113.93, 166.75, 8.85, 8.69, 26.24, 27.73, 4.25, slate);
  pole(113.93, 166.75, 27.68, 28.54, 0.061, bronze);
}

function steam(f, id, i, z, h) {
  const w = f.width;
  if (id === 138726 && i === 0 && w > 30) {
    const l = 4.14,
      r = w - 2.49;
    f.panel(0, w, z, 3.61, 0, brick);
    f.panel(0, l, 3.61, 13.59, 0, brick);
    f.panel(r, w, 3.61, 13.59, 0, brick);
    f.panel(0, w, 13.59, h, 0, brick);
    for (let j = 0; j < 10; j++) {
      const a = l + (j * (r - l)) / 10,
        b = a + (r - l) / 10;
      f.ledge(a - 0.13, a + 0.13, 3.46, 13.72, -0.1, 0.27, zinc);
      reveal(f, a + 0.129, b - 0.129, 3.61, 13.59, {
        frame: zinc,
        divisions: 3,
        plane: -0.23,
        depth: 3.4,
        blind: false,
        tint: 0x58493d,
      });
      for (let y = 4.44; y < 13.56; y += 0.832) f.panel(a + 0.12, b - 0.12, y, y + 0.052, -0.154, zinc);
      for (let y of [6.92, 10.23]) f.ledge(a + 0.12, b - 0.12, y, y + 0.126, -0.25, 0.139, zinc);
    }
    f.ledge(r - 0.124, r + 0.131, 3.47, 13.69, -0.1, 0.27, zinc);
    f.ledge(l - 0.24, r + 0.24, 3.34, 3.64, -0.18, 0.352, ashlar);
    f.ledge(l - 0.81, r + 0.77, 14.12, 14.49, -0.16, 1.05, green);
    f.ledge(l - 0.79, r + 0.76, 14.49, 14.57, -0.16, 1.07, zinc);
    f.ledge(l + 14, l + 15.4, 0.08, 2.67, -0.08, 0.07, bronze);
  } else {
    f.panel(0, w, z, h, 0, brick);
    if (w > 3 && h - z > 3) {
      for (let x = 1.13; x < w - 1; x += 3.87) {
        f.ledge(x - 0.45, x + 0.46, h - 2.17, h - 0.81, -0.06, 0.106, black);
        for (let y = h - 2.17; y < h - 0.79; y += 0.14) f.panel(x - 0.44, x + 0.43, y, y + 0.035, 0.12, zinc);
      }
    }
  }
  cap(f, h, bronze);
}

function fields(f, id, i, z, h) {
  const w = f.width;
  if (z > 1 || w < 1.24) return f.panel(0, w, z, h, 0, z > 1 ? zinc : red);
  if (id === 138736 && (i === 16 || i === 21)) {
    reveal(f, 0, w, 0.14, h - 0.18, { frame: zinc, divisions: 3, depth: 1.88, tint: 0x4a656b });
    for (let y = 1.13; y < h; y += 1.42) f.ledge(0, w, y, y + 0.057, -0.12, 0.08, zinc);
    f.panel(0, w, z, 0.14, 0, ashlar);
    cap(f, h, zinc);
    return;
  }
  const n = Math.max(1, Math.round(w / 3.96));
  if (id === 138736 && i === 23) {
    const x = w * 0.69;
    shop(f, z, 4.51, [x], bronze);
    f.ledge(x - 3.28, x + 3.28, 4.15, 4.47, -0.08, 3.18, black);
    for (let u = -2.91; u <= 3; u += 0.73) f.ledge(x + u, x + u + 0.096, 3.99, 4.18, 0, 3.19, zinc);
  } else masonry(f, z, 4.51, [], precast, limestone, 1, n, 0.67, zinc);
  f.ledge(0, w, 4.27, 4.51, -0.09, 0.18, limestone);
  masonry(f, 4.51, h, [], red, ashlar, 3, n, 0.48, zinc);
  cap(f, h, zinc);
}

function cumberland(f, id, i, z, h) {
  const w = f.width;
  if (w < 1.28) return f.panel(0, w, z, h, 0, buff);
  const main = i === 12;
  const n = Math.max(1, Math.round(w / 3.4));
  masonry(f, z, h, main ? [w * 0.5] : [], buff, paint, 2, n, 0.51, paint);
  for (const y of [0.48, 4.41, h - 0.41]) f.ledge(0, w, y, y + 0.216, -0.04, 0.21, paint);
  cap(f, h, paint, 0.38);
  if (f.n.x < -0.92 && w > 4) {
    f.ledge(-0.11, w + 0.12, 3.72, 3.99, -0.22, 0.81, green);
    for (let x = 0.31; x < w; x += 2.66) f.ledge(x - 0.062, x + 0.062, 0.17, 3.85, -0.076, 0.38, paint);
    for (let j = 0; j < n; j++)
      for (const s of [-1, 1]) {
        const a = ((j + 0.5 + s * 0.327) * w) / n;
        f.ledge(a - 0.19, a + 0.19, 5.46, 8.09, -0.026, 0.071, bronze);
      }
  }
}

// The glazed recess is modelled behind both the lower block and the
// cantilever. Keep the two perpendicular returns rather than painting a band.
function schwartz(f, id, i, z, h) {
  const w = f.width;
  if (z > 52 || w < 0.55) {
    f.panel(0, w, z, h, 0, zinc);
    if (w > 1) for (let x = 0.19; x < w; x += 0.39) f.ledge(x, x + 0.059, z, h, -0.072, 0.196, aluminium);
    return;
  }
  const south = f.n.y < -0.95;
  const box = south && f.o.x > 1059;
  const n = Math.max(1, Math.round(w / 1.63)),
    pitch = w / n;
  if (z < 1) {
    shop(f, z, 7.61, south && f.o.x > 1045 && !box ? [w * 0.36] : [], aluminium, 1.49);
    f.ledge(0, w, 7.59, 7.98, -0.11, box ? 2.1 : 0.68, white);
    z = 7.98;
  }
  const dy = (h - z) / 11;
  for (let j = 0; j < 11; j++) {
    const lo = z + dy * j,
      hi = lo + dy;
    const d = box && j >= 7 ? 1.92 : box && j === 6 ? -1.41 : 0.09;
    f.ledge(0, w, lo, lo + 0.51, Math.min(-0.23, d - 0.63), d + 0.36, white);
    reveal(f, 0, w, lo + 0.51, hi, {
      frame: aluminium,
      divisions: n,
      plane: d - 0.31,
      depth: 1.48,
      blind: false,
      tint: 0x36516b,
    });
    for (let k = 0; k < n; k++) {
      const a = k * pitch;
      f.ledge(a, a + 0.294, lo + 0.51, hi, d - 0.35, d + 0.39, white);
      f.panel(a + 0.28, a + 0.319, lo + 0.51, hi, d + 0.396, precast);
    }
  }
  if (box) {
    const low = z + dy * 7;
    for (const a of [0, w - 0.15]) f.ledge(a, a + 0.15, z + dy * 6, low, -1.76, 0.45, white);
    f.ledge(0, w, z + dy * 6 - 0.12, z + dy * 6, -1.76, 0.45, white);
    f.ledge(-0.09, w + 0.06, low - 0.23, low + 0.16, -1.96, 2.36, white);
    for (const a of [0, w - 0.27]) f.ledge(a, a + 0.27, low, h, -1.95, 2.32, white);
    f.ledge(0, w, h - 0.23, h + 0.19, -0.31, 2.31, white);
  } else cap(f, h, white, 0.51);
}

// 138818 is the 3.4 m deep Spadina projection in front of the surveyed
// gymnasium (138815). It used to render as a freestanding brick apartment.
function athleticsWest(f, id, i, z, h) {
  const w = f.width,
    concrete = new M(0xada69d, 0.0214),
    redPanel = new M(0x922331, 0.24);
  if (f.n.x > -0.94 || z > 1 || w < 6) return f.panel(0, w, z, h, 0, concrete);
  const n = Math.max(1, Math.round(w / 14.5));
  for (let j = 0; j < n; j++) {
    const a = (w * j) / n,
      b = (w * (j + 1)) / n,
      l = a + 2.92,
      r = b - 0.043;
    f.ledge(a, l, z, 11.14, -1.56, 0.048, concrete);
    f.ledge(l, r, z, 0.41, -1.6, 0, ashlar);
    reveal(f, l, r, 0.41, 5.41, {
      frame: black,
      divisions: 6,
      plane: -1.43,
      depth: 1.38,
      transom: 0.74,
      blind: false,
      tint: 0x302a28,
    });
    f.ledge(l, b, 5.41, 11.14, -1.62, 0.045, concrete);
    f.ledge(r, b, z, 5.41, -1.5, 0.01, concrete);
    f.ledge(a, a + 1.8, 11.14, h, -1.09, 0.041, concrete);
    f.panel(a + 1.8, b, 11.14, h, -0.95, redPanel);
    for (let u = a + 1.87; u < b - 0.07; u += 0.215)
      f.ledge(u, u + 0.043, 11.14, h, -0.958, -0.89, new M(0x6e1c27, 0.31));
    f.panel(a, a + 0.037, z, 11.14, 0.054, ashlar);
    for (const k of [1.07, 2.17, 3.27, 4.37]) f.panel(a, l, k, k + 0.038, 0.057, ashlar);
  }
  for (const k of [6.4, 7.98, 9.56]) f.panel(0, w, k, k + 0.04, 0.059, ashlar);
}

export const districtProjects = [
  ['Warren Stevens Building', athleticsWest, [138818]],
  ['Knox Presbyterian Church', knox, [138949, 138950]],
  ['Central Steam Plant', steam, [138726, 138727, 138728, 138729, 138730, 138731, 138732]],
  ['Fields Institute', fields, [138733, 138736]],
  ['Cumberland House', cumberland, [137750]],
  [
    'Schwartz Reisman Innovation Centre',
    schwartz,
    [139607, 139608, 139609, 139610, 139611, 139612, 139613, 139614, 139615],
  ],
];
const lookup = new Map(districtProjects.flatMap(([, fn, ids]) => ids.map((id) => [id, fn])));
export function districtWall(f, id, i, z, h) {
  const fn = lookup.get(id);
  if (!fn) return false;
  fn(f, id, i, z, h);
  return true;
}
export function districtRoof(p) {
  if (p.id === 138949) belfry(p);
  if (p.id === 138726) {
    const x = 378.31,
      y = -234.52;
    // Taper and height are visual estimates. The survey ends at the plinth.
    rod(new V(x, y, 16.79), new V(x, y, 65.9), 3.21, precast, 36, 1.97);
    for (let j = 1; j <= 11; j++) pole(x, y, 16.8 + 4.09 * j, 16.91 + 4.09 * j, 3.248 - j * 0.103, ashlar, 36);
    pole(x, y, 65.89, 66.13, 2.09, zinc, 36);
    pole(x, y, 66.12, 66.16, 1.68, black, 36);
  }
  if (p.id === 137750) {
    quarryHip(510.44, -318.81, 19.54, 25.95, p.height, p.height + 2.36, 6.52, slate);
    for (const x of [503.16, 515.81])
      for (const y of [-328.23, -309.42]) quarryChimney(x, y, p.height - 0.16, p.height + 3.46, 2);
  }
}
