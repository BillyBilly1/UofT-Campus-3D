// The survey divides the old Physics Laboratory into vertical sections.
// Keep those sections for the two unequal wings and the Galbraith joint.
// Only the segmented east hemicycle is replaced in its entirety.
import { rod, quad } from '../../core/geometry.js';
import { drum } from './fleming-drum.js';
import { plant } from './fleming-plant.js';
import { rustication, oakDoor, sash, brown, block, smooth, trim, chalk, drip, metal, mortar } from './fleming-stone.js';

function band(f, z, h, depth, m, over = 0) {
  f.ledge(-over, f.width + over, z, h, -0.122, depth, m);
}

function cornice(f, top, major) {
  const d = major ? 0.77 : 0.526;
  for (const [base, thick, k, t] of [
    [-1.912, 0.119, 0.387, trim],
    [-1.798, 0.365, 0.303, block],
    [-1.462, 0.133, 0.533, drip],
    [-1.342, 0.176, 0.954, chalk],
    [-1.173, 0.125, 1.0, trim],
    [-1.054, 0.073, 0.834, metal],
    [-0.916, 0.091, 0.256, smooth],
    [0.016, 0.183, 0.357, trim],
    [0.19, 0.076, 0.419, metal],
  ])
    band(f, top + base, top + base + thick, d * k, t, d * k * 0.26);
  const count = Math.max(1, Math.round(f.width / 0.708));
  for (let i = 0; i < count; i++) {
    const x = ((i + 0.5) * f.width) / count;
    f.ledge(x - 0.113, x + 0.113, top - 1.625, top - 1.327, 0.138, d * 0.835, trim);
  }
  // Rear of parapet visible from above.
  band(f, top - 0.037, top + 0.087, 0.11, brown);
  f.ledge(-0.071, f.width + 0.071, top - 0.101, top + 0.181, -0.318, 0.071, block);
}

function fill(f, a, b, z, h, base) {
  if (b - a < 0.006 || h - z < 0.002) return;
  if (base) rustication(f, a, b, z, Math.min(h, 6.11));
  if (h > 6.1) f.panel(a, b, Math.max(z, 6.1), h, 0, brown);
}

function openings(f, z, h, holes) {
  // Each column is a strip of wall cut independently. A sash above a
  // basement light shares the same axis, but often has a different width.
  const columns = new Map();
  for (const hole of holes) {
    if (!columns.has(hole[0])) columns.set(hole[0], []);
    columns.get(hole[0]).push(hole);
  }
  let p = 0;
  for (const [x, panes] of [...columns].sort(([a], [b]) => a - b)) {
    const radius = Math.max(...panes.map(([, r]) => r));
    if (x - radius < p - 0.001 || x + radius > f.width + 0.001) continue;
    fill(f, p, x - radius, z, h, z < 6.1);
    let bottom = z;
    for (const [, r, a, b, door, tall] of panes.sort((l, r) => l[2] - r[2])) {
      if (a < bottom - 0.001 || b > h) continue;
      fill(f, x - radius, x + radius, bottom, a, bottom < 6.1);
      fill(f, x - radius, x - r, a, b, a < 6.1);
      fill(f, x + r, x + radius, a, b, a < 6.1);
      if (door) oakDoor(f, x, r, a, b, true);
      else sash(f, x, r, a, b, tall, h < 6);
      bottom = b;
    }
    fill(f, x - radius, x + radius, bottom, h, bottom < 6.1);
    p = x + radius;
  }
  fill(f, p, f.width, z, h, z < 6.1);
}

// ACO aerial view: the southern pavilion has a tall centre light and
// segmental pediment. The northern return is one storey lower.
function segmental(f, c, h) {
  const p = (t, d, k = 0) => f.at(c + 2.664 * Math.sin(t), h - 2.701 + (2.87 + k) * Math.cos(t), d);
  for (let j = 0; j < 28; j++) {
    const a = -1 + (2 * j) / 28,
      b = a + 1 / 14;
    quad(p(b, 0.347), p(a, 0.347), p(a, 0.347, 0.342), p(b, 0.347, 0.342), trim);
    quad(p(a, 0.346, 0.343), p(a, -0.071, 0.343), p(b, -0.071, 0.343), p(b, 0.346, 0.343), metal);
    rod(p(a, 0.421), p(b, 0.421), 0.089, chalk, 6);
    rod(p(a, 0.416, 0.325), p(b, 0.416, 0.325), 0.097, chalk, 6);
    if (j % 2 === 0) rod(p(a, 0.351), p(a, 0.351, 0.352), 0.014, drip, 4);
  }
  for (const s of [-1, 1]) {
    const x = c + s * 1.967;
    f.ledge(x - 0.304, x + 0.304, 6.039, h - 1.217, 0.042, 0.289, trim);
    f.ledge(x - 0.39, x + 0.39, h - 1.42, h - 1.221, 0.043, 0.458, block);
    for (const dx of [-0.122, 0.122]) f.ledge(x + dx - 0.027, x + dx + 0.027, 6.825, h - 1.54, 0.251, 0.304, smooth);
  }
  f.ledge(c - 0.29, c + 0.29, h - 0.576, h + 0.071, -0.057, 0.493, block);
}

function ground(f, z, h, p) {
  const w = f.width;
  const holes = p
    .filter((x) => x > 0.58 && x < w - 0.58)
    .map((x) => [x, Math.min(1.103, x - 0.248, w - x - 0.248), 0.192, 3.363, true]);
  const n = Math.max(1, Math.round(w / 3.674));
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) * w) / n;
    if (w / n < 2.19 || p.some((t) => Math.abs(t - x) < 2.077)) continue;
    holes.push([x, 0.596, 0.658, 2.089], [x, 0.699, 2.937, 4.447]);
  }
  openings(f, z, h, holes);
  for (const x of p) {
    if (x < 0.5 || x > w - 0.5) continue;
    const a = Math.max(0, x - 1.586),
      b = Math.min(w, x + 1.586);
    f.ledge(a, b, 3.793, 4.076, -0.163, 0.356, block);
    f.ledge(a - 0.028, b + 0.028, 4.045, 4.151, -0.174, 0.469, trim);
    for (const t of [a + 0.11, b - 0.11])
      for (let j = 0; j < 8; j++)
        f.ledge(t - 0.096, t + 0.096, 0.174 + j * 0.447, 0.608 + j * 0.447, -0.036, 0.19, trim);
  }
}

function level(f, z, h, id) {
  const w = f.width;
  const south = id === 138634 && f.n.x > 0.98 && w > 11;
  const lower = id === 138633;
  const major = id === 138639;
  const holes = [];
  const n = south ? 3 : Math.max(1, Math.round(w / (major ? 3.642 : 3.827)));
  if (w / n > 1.93) {
    for (let j = 0; j < n; j++) {
      const t = (w * (j + 0.5)) / n;
      let x = south ? w / 2 + (j - 1) * 4.867 : t;
      const r = Math.min(0.743, (w / n) * 0.274);
      if (south && j === 1) holes.push([x, 1.217, 6.992, 11.733, false, true]);
      else if (lower) holes.push([x, r, 5.897, 8.036]);
      else if (major) {
        // The Pratt bridge terminates on this floor at +6.40 m.
        // Keep the upper light on the same axis as the glazed doors.
        const p = f.at(x, 0);
        const bridge = Math.abs(p.x - 590.68) < 1.28 && Math.abs(p.y + 295.38) < 0.2;
        if (bridge) x = (590.68 - f.o.x) / f.u.x;
        if (z < 7.168) holes.push(bridge ? [x, 0.966, 6.4, 9.292, true] : [x, r, 7.168, 10.543]);
        if (z < 12.092) holes.push([x, r - 0.069, 12.092, 14.731]);
        else if (z < 15 && h - z > 4.4) holes.push([x, r - 0.083, 15.167, 16.995]);
      } else holes.push([x, r, 7.528, 10.737]);
    }
  }
  openings(f, z, h, holes);
  if (z < 5.59 && !lower) {
    band(f, 5.52, 5.754, 0.164, smooth);
    band(f, 5.753, 5.888, 0.284, trim);
    band(f, 5.885, 6.139, 0.412, chalk, 0.073);
  }
  if (major && z < 11.3) band(f, 11.27, 11.449, 0.123, block);
  if (w > 5.8)
    for (const x of [0, w - 0.29]) {
      for (let j = 0; j < Math.floor((h - 1.9 - Math.max(z, 6.158)) / 0.633); j++) {
        const t = Math.max(z, 6.158) + j * 0.633;
        f.ledge(
          Math.max(0, x - (x && j % 2 ? 0.134 : 0)),
          Math.min(w, x + 0.29 + (!x && j % 2 ? 0.134 : 0)),
          t,
          t + 0.612,
          -0.052,
          0.134,
          block,
        );
      }
    }
  cornice(f, h, major);
  if (south) segmental(f, w / 2, h);
}

export function fleming(f, z, h, p, id) {
  const mid = f.at(f.width / 2, 0);
  if (id === 138639 && mid.x > 611.66 && mid.y > -275.46 && mid.y < -254.31) return;
  if (id === 138638) {
    // Aerial view shows a solid, vertically seamed metal plant enclosure.
    // The previous façade put a storey of classroom windows above the roof.
    const t = Math.max(z, 19.497);
    if (z < t) f.panel(0, f.width, z, t, 0, mortar);
    f.panel(0, f.width, t, h, 0, metal);
    const count = Math.max(1, Math.round(f.width / 0.607));
    for (let i = 0; i < count; i++) {
      const x = ((i + 0.5) * f.width) / count;
      f.ledge(x - 0.016, x + 0.016, t, h, 0, 0.057, drip);
    }
    band(f, h - 0.067, h + 0.14, 0.172, metal);
    return;
  }
  if (z < 0.3) ground(f, z, Math.min(4.81, h), p);
  if (h > 4.92) level(f, Math.max(4.807, z), h, id);
}
export function flemingRoof() {
  drum();
  plant();
}
