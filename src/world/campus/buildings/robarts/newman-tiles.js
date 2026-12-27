// The two red caps have different silhouettes. Cut each tile to a
// shrinking circular bed with a visible lower lip and a staggered bond.
// The cone keeps its pitch. The belvedere is curved in section.
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { B, quad, rod, ring } from '../../core/geometry.js';
import { Dice } from '../design.js';
import { sides, stroke } from '../circle-west-masonry.js';
const v = (x, y, z) => new V(x, y, z);
const fired = [0x954237, 0x994b40, 0xa15246, 0xa55641, 0xa85a4e, 0x8f493f, 0x984738, 0xb66849];
const patina = new M(0x66a38e, 0.419);
const copper = new M(0x477565, 0.472);
const edge = new M(0x6f4139, 0.227);
const carved = new M(0x9f5139, 0.0212);
const warm = new M(0xb06143, 0.0212);
const shadow = new M(0x332933, 0.187);
const cedar = new M(0x543729, 0.0218);
const bronze = new M(0x886244, 0.541);
const ash = new M(0xa58670, 0.0212);
const tau = 2 * Math.PI;

export function turretTiles(x, y, dome = false) {
  const n = dome ? 16 : 24;
  const z = dome ? 10.611 : 12.08;
  const height = dome ? 2.14 : 3.84;
  const radius = (t) => (dome ? 2.134 * Math.cos(1.32 * t) : 2.689 - 2.064 * t);
  const d = new Dice(dome ? 58417 : 91213);
  const p = (t, a, dr = 0, dz = 0) =>
    v(x + (radius(t) + dr) * Math.cos(a), y + (radius(t) + dr) * Math.sin(a), z + height * t + dz);
  for (let j = 0; j < n; j++) {
    const a = j / n,
      b = (j + 1) / n;
    const count = Math.ceil((tau * radius(a)) / (dome ? 0.197 : 0.23));
    const shift = (j % 2) * 0.5;
    const pitch = tau / count;
    for (let k = 0; k < count; k++) {
      const t = (k + shift) * pitch;
      const l = t + pitch * 0.014,
        r = t + pitch * 0.986;
      const m = new M(d.pick(fired), dome ? 0.394 : 0.239);
      const dr = d.sample(0.031, 0.048);
      const A = p(a, l, dr),
        B = p(a, r, dr),
        C = p(b, r, 0.023),
        D = p(b, l, 0.023);
      const E = p(a, t + pitch * 0.5, dr + 0.012, -0.031);
      quad(A, B, C, D, m);
      quad(A, E, B, B, m);
      quad(B, E, p(a, t + pitch * 0.5, 0.012, -0.034), p(a, r, 0.013, -0.009), edge);
      quad(E, A, p(a, l, 0.013, -0.009), p(a, t + pitch * 0.5, 0.012, -0.034), edge);
      if (k % 2 === 1) quad(A, D, p(b, l, 0.006), p(a, l, 0.002), edge);
    }
  }
  // Folded copper at the neck with a separate ball and staff.
  const base = z + height - 0.021;
  const r = radius(1) + 0.081;
  const top = base + (dome ? 0.791 : 1.218);
  for (let j = 0; j < 12; j++) {
    const a = (j * tau) / 12;
    const point = (r, z) => v(x + r * Math.cos(a), y + r * Math.sin(a), z);
    rod(point(r, base), point(0.107, top), 0.017, copper, 4);
    rod(point(r, base), point(r, base + 0.108), 0.026, patina, 5);
  }
  rod(v(x, y, base), v(x, y, base + 0.082), r, patina, 24, r - 0.047);
  for (const [a, b, w, R, m] of [
    [0, 0.062, 0.149, 0.127, patina],
    [0.061, 0.169, 0.097, 0.073, copper],
    [0.167, 0.246, 0.074, 0.176, patina],
    [0.245, 0.33, 0.177, 0.143, patina],
    [0.33, 0.416, 0.148, 0.058, copper],
    [0.413, 0.719, 0.057, 0.014, patina],
  ]) {
    rod(v(x, y, top + a), v(x, y, top + b), w, m, 12, R);
  }
}
export function drumCourse(x, y, z, r) {
  const n = 52;
  const p = (a, h, d = 0) => v(x + (r + d) * Math.cos(a), y + (r + d) * Math.sin(a), z + h);
  for (let j = 0; j < n; j++) {
    const a = (j * tau) / n,
      b = ((j + 1) * tau) / n,
      c = (a + b) / 2;
    const d = 0.022;
    quad(
      p(a + 0.004, 0.034),
      p(b - 0.004, 0.034),
      p(b - 0.004, 0.301),
      p(a + 0.004, 0.301),
      j % 4 === 0 ? carved : warm,
    );
    for (const q of [a + 0.007, b - 0.007]) {
      rod(p(c, 0.031, d), p(q, 0.164, d), 0.022, edge, 4);
      rod(p(q, 0.164, d), p(c, 0.302, d), 0.022, carved, 4);
    }
    rod(p(c, 0.164, 0.004), p(c, 0.164, 0.066), 0.062, carved, 7, 0.036);
    rod(p(a, 0.32, d), p(b, 0.32, d), 0.021, edge, 4);
  }
}
export function gableTile(x, r, y, z, top, opening) {
  const d = new Dice(22823 + Math.round(x * 57));
  const n = Math.ceil((top - z) / 0.198);
  const height = (top - z) / n;
  const width = 0.224;
  for (let i = 0; i < n; i++) {
    const h = z + i * height;
    const radius = (r * (top - h - height)) / (top - z);
    for (let a = x - radius + (i % 2) * width * 0.5; a + width < x + radius; a += width) {
      if (
        opening &&
        a < opening.x + opening.r + 0.136 &&
        a + width > opening.x - opening.r - 0.136 &&
        h + height > opening.low - 0.117 &&
        h < opening.z + 0.189
      )
        continue;
      const m = d.pick([warm, carved, carved, carved, edge]);
      const p = (u, t, v0) => v(a + width * u, y - v0, h + height * t);
      const l = p(0.021, 0.049, 0.04),
        b = p(0.979, 0.049, 0.04),
        tip = p(0.5, -0.227, 0.048);
      quad(l, b, p(0.979, 1.081, 0.017), p(0.021, 1.081, 0.017), m);
      quad(l, tip, b, b, m);
      quad(l, p(0.019, 0.06, 0.006), p(0.498, -0.216, 0.009), tip, edge);
      quad(tip, p(0.498, -0.216, 0.009), p(0.981, 0.055, 0.009), b, edge);
    }
  }
}

// Carved timber board with a recessed sawtooth, alternating leaf
// bosses and carved brackets under the ends of the gable.
export function barge(x, r, y, z, peak) {
  const n = Math.max(6, Math.floor(Math.hypot(r, peak - z) / 0.273));
  for (const s of sides) {
    const u = x + r * s;
    const p = (t, h, d) => v(u + (x - u) * t, y - d, z + (peak - z) * t + h);
    for (const [h, d, w, m] of [
      [0.109, 0.053, 0.061, shadow],
      [-0.092, 0.047, 0.041, bronze],
      [-0.17, 0.06, 0.026, cedar],
    ]) {
      rod(p(0, h, d), p(1, h, d), w, m, 5);
    }
    for (let i = 0; i < n; i++) {
      const t = i / n,
        k = (i + 0.5) / n;
      const a = p(t, -0.161, 0.068),
        b = p(k, 0.067, 0.068),
        c = p(t + 1 / n, -0.161, 0.068);
      rod(a, b, 0.031, cedar, 5);
      rod(b, c, 0.032, cedar, 5);
      rod(p(k, -0.047, 0.052), p(k, -0.047, 0.092), 0.054, i % 4 === 2 ? bronze : shadow, 8, 0.033);
    }
    for (let k = 0; k < 4; k++) {
      const w = 0.201 - 0.024 * k;
      B(u - w, y + 0.063, z - 0.194 - k * 0.123, u + w, y + 0.593, z - 0.063 - k * 0.123, k % 2 ? cedar : shadow);
    }
    const b = u - 0.214 * s;
    ring(v(b, y + 0.052, z - 0.406), v(1, 0, 0), v(0, 0, 1), 0.143, 0.036, cedar, 12);
    stroke(u, y + 0.076, z - 0.694, u - s * 0.587, z - 0.092, 0.139, cedar, 0.333);
  }
}

export function porchArch(x, z, r, h) {
  const n = 25;
  const p = (u, j, y) => v(x + (r + u) * Math.cos((j * Math.PI) / n), y, z + (h + u) * Math.sin((j * Math.PI) / n));
  for (let j = 0; j < n; j++) {
    const m = [ash, carved, carved, edge, carved][j % 5];
    const a = j + 0.028,
      b = j + 0.972;
    const t = j === 12 ? 0.338 : 0.237;
    const d = j === 12 ? -0.22 : -0.158;
    quad(p(0.011, a, d), p(t, a, d), p(t, b, d), p(0.011, b, d), m);
    quad(p(0.011, b, d), p(0.011, a, d), p(0.011, a, 0.042), p(0.011, b, 0.042), edge);
    rod(p(0.268, a, -0.212), p(0.268, b, -0.212), 0.034, edge, 5);
  }
  for (const s of sides) {
    const u = x + s * (r + 0.141);
    for (let k = 0; k < 8; k++) {
      const a = Math.PI * (k / 7 + 1);
      const p = (d, z) => v(u + d * Math.cos(a), -0.247 + d * Math.sin(a), z);
      rod(p(0.138, 1.457), p(0.138, 2.762), 0.022, ash, 6);
    }
    for (const h of [1.382, 1.48, 2.751, 2.864])
      rod(v(u, -0.247, h), v(u, -0.247, h + 0.077), 0.175, edge, 12, 0.159);
  }
}
