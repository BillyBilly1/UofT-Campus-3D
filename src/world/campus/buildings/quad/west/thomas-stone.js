// Eden Smith's church on Huron. Metric profiles shared by the octagonal
// baptistery, the 1892 nave and the porches. The stone-framed Gothic
// lights of the baptistery differ from the brick-headed lights elsewhere.
import { M, V, X, Y, Z, B, face, quad, line, stroke, arch, pane, room, panel, skin } from '../../robarts/sussex-detail.js';
import { bow } from '../../circle-west-masonry.js';
import { ivory, zinc, iron, cut, brass, warm } from '../../robarts/huron-detail.js';
import { drip, directions } from './fabric.js';
import { faceBrick, roofSlate, splitFace } from '../../../../../engine/materials/masonry.js';

export const plum = new M(0x874b3e, faceBrick);
export const amber = new M(0x995039, faceBrick);
export const warmBrick = new M(0x9c5c44, faceBrick);
export const stone = new M(0xcab79c, 0.0212);
export const slate = new M(0x414249, roofSlate);
export const copper = new M(0x3c3a37, 0.409);
export const lead = new M(0x393537, 0.452);
export const scarlet = new M(0xa53222, 0.0218);
export const crimson = new M(0x761f17, 0.0218);
export const painted = new M(0x371f1e, 0.0218);
export const foundation = new M(0x6f6356, 0.0216);
export const sill = new M(0xa48e77, 0.0212);
export const brick = new M(0x98513b, 0.0212);
export const ochre = new M(0xa76445, 0.0212);
export const dark = new M(0x753e31, 0.0212);
const bed = new M(0x847467, 0.0214);
const rocks = [0x615348, 0x594e46, 0x685749, 0x62554b].map(c => new M(c, splitFace));

// Hand-set bands of dark rubble with staggered ends. Exposed stone
// follows each angled face of the western narthex and both porches.
export function rubble(a, b, floor = 1.267, rows = 5) {
  const pitch = (floor - 0.092) / rows;
  panel(a, b, -0.019, 0.086, floor, bed);
  for (let i = 0; i < rows; i++) {
    const h = 0.102 + pitch * i;
    let l = a;
    for (let j = 0; l < b - 0.048; j++) {
      const w = [0.546, 0.688, 0.407, 0.613, 0.569][(i * 2 + j) % 5] * (!j && i % 2 ? 0.601 : 1);
      const r = l + w > b - 0.199 ? b : l + w;
      const depth = 0.084 + ((j + i * 2) % 3) * 0.009;
      const z = h + pitch - 0.022, m = rocks[(i + j * 3) % 4];
      const p = new V(l + 0.011, -depth, h), q = new V(r - 0.011, -depth, h);
      const u = new V(r - 0.016, -depth + 0.001, z), v = new V(l + 0.022, -depth, z);
      const back = new V(0, depth - 0.012);
      quad(p, q, u, v, m);
      quad(p, v, v.add(back), p.add(back), m);
      quad(q, q.add(back), u.add(back), u, m);
      quad(v, u, u.add(back), v.add(back), m);
      l = r;
    }
  }
  drip(a, b, 0, floor, 0.111, 0.068, sill);
}

// Tapered headers meet at the apex. Preserve the full soffit depth on
// each setback. Set a thin mortar field below discrete brick ends.
export function ring(x, z, y, r, rise, width, depth, pointed = false, n = 22, hue = brick) {
  const point = (i, t) => new V(x + (r + t) * Math.cos(i * Math.PI / n), y,
    z + (rise + t) * bow(i / n, pointed));
  arch(x, y + 0.012, z, r, rise, width, depth, sill, pointed, n, hue);
  for (let i = 0; i < n; ++i) {
    const f = i === 0 ? 0 : i + 0.043, g = i === n - 1 ? n : i + 0.957;
    quad(point(f, 0), point(f, width), point(g, width), point(g, 0),
      hue === brick ? [dark, brick, brick, ochre, brick, dark, brick][i % 7] : hue);
  }
}
const ochreGlass = new M(0xe2b167, -1.19);
const colours = [0x7a322f, 0x44577a, 0x617569, 0x7a5141].map(c => new M(c, -1.157));
const paleGlass = new M(0x9fa7ad, -7);
const frame = new M(0x645847, 0.417);
export const lancet = (x, w, bottom, spring, rise, a = {}) => cut(x, w, bottom, spring, { rise, ...a });
function mosaic(x, y, low, high, r, colour, flower) {
  // Thin, clipped diagonal cames. Coloured glass fragments sit behind
  // the exterior weather glass and in front of the chapel interior.
  const step = Math.min(0.28, r * 0.783);
  for (const k of directions) for (let z = low - r * 1.7; z < high + 1.7 * r; z += 2 * step) {
    const a = Math.max(-r, (low - z) / 1.701), b = Math.min(r, (high - z) / 1.701);
    if (b - a < 0.008) continue;
    stroke(x + a * k, y, z + a * 1.701, x + b * k, z + b * 1.701, 0.014, frame);
  }
  if (colour === undefined) return;
  const radius = Math.min(r * 0.671, 0.282), m = colours[colour];
  for (let z = low + 0.371; z < high - 0.163; z += 0.693) {
    const width = 0.33 * radius;
    for (const k of directions) {
      const u = x + k * r * 0.655;
      quad(new V(u, y + 0.019, z - 0.135), new V(u + width, y + 0.019, z),
        new V(u, y + 0.019, z + 0.135), new V(u - width, y + 0.019, z), m);
    }
  }
  if (!flower) return;
  const p = new V(x, y + 0.017, 0.497 * low + 0.503 * high);
  for (let j = 0; j < 8; ++j) {
    const axis = n => new V(Math.cos(n * Math.PI / 4), 0, Math.sin(n * Math.PI / 4));
    quad(p, p.add(axis(j - 0.5).scale(radius * 0.677)), p.add(axis(j).scale(radius * 1.17)),
      p.add(axis(j + 0.5).scale(radius * 0.677)), j % 2 ? m : ochreGlass);
  }
  line(p.x, p.y + 0.013, p.z, p.x, p.y - 0.009, p.z, radius * 0.285, ochreGlass, 8);
}
function lightWell(f, seed) {
  const { x, r, z, rise, low, pointed = false, colour, fine = false } = f;
  const depth = f.depth ?? 0.264;
  const l = x - r, u = x + r;
  const a = new V(l, 0, low), b = new V(u, 0, low);
  const v = Y.scale(depth + 0.042), h = Z.scale(z - low);
  if (pointed) {
    B(l - 0.109, -0.047, low - 0.083, l, depth + 0.084, z, stone);
    B(u, -0.047, low - 0.083, u + 0.112, depth + 0.084, z, stone);
    arch(x, -0.053, z, r, rise, 0.121, depth + 0.092, stone, true, 16, stone);
    B(l - 0.129, -0.079, low - 0.116, u + 0.13, depth + 0.006, low + 0.017, stone);
    for (const k of directions) {
      const v = x + k * r * 0.497;
      arch(v, 0.004, z - 0.089, r * 0.407, rise * 0.421, 0.06, 0.132, stone, true, 12, stone);
      for (const s of directions) {
        arch(v + s * r * 0.203, 0.016, z - 0.178, r * 0.171, rise * 0.185,
          0.039, 0.107, stone, true, 8, stone);
        stroke(v + s * r * 0.021, 0.032, z - 0.093, v, z + rise * 0.294, 0.044, stone);
      }
      mosaic(v, depth + 0.036, low + 0.031, z - 0.079, r * 0.396, colour, true);
      const b = v + k * r * 0.244;
      B(b - 0.036, -0.068, z - 0.128, b + 0.046, 0.15, z + 0.017, stone);
      for (const q of [low + 0.585, low + 1.217, low + 1.844]) {
        if (q > z) continue;
        B(v - r * 0.414, depth - 0.044, q, v + r * 0.414, depth + 0.011, q + 0.018, lead);
      }
    }
    B(x - 0.049, -0.019, low, x + 0.049, depth + 0.024, z + rise - 0.049, stone);
  } else {
    face(a, v, h, warmBrick);
    face(b, h, v, warmBrick);
    B(l - 0.041, -0.059, low - 0.068, u + 0.044, depth + 0.058, low, f.stone ? stone : dark);
    ring(x, z, -0.024, r, rise, f.width ?? 0.179, depth + 0.084, false, fine ? 18 : 14);
    if (fine) mosaic(x, depth + 0.036, low + 0.036, z, r - 0.043, colour, true);
    for (let q = low + 0.347; q < z; q += 0.396)
      panel(l + 0.006, u - 0.006, depth - 0.018, q, q + 0.019, lead);
    if (r > 0.273) panel(x - 0.012, x + 0.012, depth - 0.03, low, z + rise, lead);
  }
  for (const k of directions) {
    const u = x + k * (r - 0.027);
    B(u - 0.031, depth - 0.038, low, u + 0.031, depth + 0.02, z, lead);
  }
  arch(x, depth - 0.041, z, r - 0.049, rise - 0.044, 0.051, 0.064, lead, pointed, 14, lead);
  pane(f, depth, paleGlass);
  room(f, seed, depth + 0.056, f.room ?? 1.62, 'chapel');
}
export function churchWall(l, r, base, height, paint, openings, key, bottom = false) {
  skin(l, r, base, height, paint, openings);
  for (const [i, f] of openings.entries()) lightWell(f, key + 613 * i);
  if (bottom) rubble(l, r, bottom);
}
export function rake(x, y, z, radius, top, m = lead) {
  for (const k of directions) {
    stroke(x + k * radius, y, z, x, top, 0.192, m, 0.277);
    stroke(x + k * radius, y - 0.028, z + 0.089, x, top + 0.083, 0.061, zinc, 0.342);
  }
}
export function cross(x, y, z, h, m = stone) {
  line(x, y, z - h * 0.117, x, y, z + h, 0.061 * h, m, 6, 0.049 * h);
  line(x - 0.243 * h, y, z + h * 0.71, x + 0.243 * h, y, z + h * 0.71, 0.054 * h, m, 5);
  line(x, y, z + 0.013, x, y, z + 0.127, h * 0.163, m, 6, h * 0.087);
}
