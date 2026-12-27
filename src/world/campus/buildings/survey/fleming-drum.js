// Measured arc of OID 138639 at King's College Road. The 1907 photograph
// and ACO views 1–4 show two low oak doors, a rusticated drum and pairs
// of Ionic columns in front of the high windows.
import { Front } from '../context-skin.js';
import { V } from '../../../../engine/geometry/math.js';
import { B, quad, rod } from '../../core/geometry.js';
import { tri } from '../botany.js';
import { brown, block, smooth, trim, chalk, metal, drip, sash, oakDoor, quarry } from './fleming-stone.js';

const pi = Math.PI;
const to = (a, r, z = 0) => new V(612.14 + r * Math.cos(a), -264.89 + r * Math.sin(a), z);
const end = pi / 2 + 0.047;
const chord = (a, b, r) => new Front(to(b, r), to(a, r));
const order = pi * 0.174;

function course(lo, hi, r, d, z, h, paint, n = 64) {
  for (let k = 0; k < n; k++) {
    const a = lo + ((hi - lo) * k) / n,
      b = lo + ((hi - lo) * (k + 1)) / n;
    const A = to(a, d, z),
      B = to(b, d, z),
      C = to(b, d, h),
      D = to(a, d, h);
    quad(A, B, C, D, paint);
    if (r !== d) {
      quad(D, C, to(b, r, h), to(a, r, h), paint);
      quad(B, A, to(a, r, z), to(b, r, z), paint);
    }
  }
}

// Recess a rectangular opening into a curved face, using a chord only
// across the reveal. The sill and the side jambs cover the chord ends.
function ring(z, h, r, openings, mat, low) {
  const cuts = low ? [-0.132, 0.313, 0.827, 1.352, 1.884, 2.411, 2.984, 3.571, 4.165, 4.744, 5.35, 5.836] : [z, h];
  for (let k = 0; k < cuts.length - 1; k++) {
    const L = cuts[k],
      H = cuts[k + 1];
    const draw = (a, b, u, v) => {
      if (b <= a || v - u < 0.004) return;
      const n = Math.ceil(21 * (b - a));
      course(a, b, r, r, u, v, mat, n);
      if (!low || v - u < 0.032) return;
      if (k >= 5) {
        course(a, b, r - 0.014, r + 0.04, u + 0.013, v - 0.009, block, n);
        return;
      }
      // Staggered, rock-faced base. Return each stone at its two ends
      // and leave mortar in the joints, including at the doorway cuts.
      const count = Math.max(1, Math.round((b - a) * 11.2));
      let left = a;
      for (let j = 0; j < count; j++) {
        const right = j + 1 === count ? b : a + ((b - a) * (j + (k % 2 ? 1.24 : 0.82))) / count;
        const f = chord(left + 0.0009, right - 0.0009, r);
        const seed = (j * 7 + k * 11 + Math.abs(Math.floor(a * 20))) % 13;
        const d = 0.087 + 0.003 * seed;
        const rock = quarry[seed % quarry.length];
        f.ledge(0, f.width, u + 0.009, v - 0.012, -0.062, d, rock);
        const p = f.at(f.width * (0.43 + seed / 90), (u + v) / 2, d + 0.034);
        const corners = [
          f.at(0, v - 0.012, d),
          f.at(f.width, v - 0.012, d),
          f.at(f.width, u + 0.009, d),
          f.at(0, u + 0.009, d),
        ];
        for (let l = 0; l < 4; l++) tri(corners[l], corners[(l + 1) % 4], p, rock);
        left = right;
      }
    };
    let t = -end;
    for (const [a, s, u, v] of openings) {
      draw(t, a - s, L, H);
      draw(a - s, a + s, L, Math.min(H, u));
      draw(a - s, a + s, Math.max(L, v), H);
      t = a + s;
    }
    draw(t, end, L, H);
  }
}

function column(a) {
  const p = (z) => to(a, 10.574, z);
  const f = chord(a - 0.065, a + 0.065, 10.574),
    c = f.width / 2;
  f.ledge(c - 0.594, c + 0.594, 6.072, 6.315, -0.549, 0.581, block);
  for (const [z, h, r, R, m] of [
    [6.272, 6.413, 0.567, 0.566, trim],
    [6.41, 6.518, 0.544, 0.482, chalk],
    [6.51, 6.706, 0.452, 0.454, block],
    [6.694, 6.785, 0.49, 0.452, trim],
    [6.77, 15.988, 0.443, 0.383, trim],
    [15.978, 16.058, 0.409, 0.433, block],
    [16.047, 16.141, 0.438, 0.439, chalk],
    [16.13, 16.303, 0.399, 0.493, trim],
    [16.295, 16.401, 0.49, 0.566, smooth],
    [16.392, 16.581, 0.572, 0.584, chalk],
  ])
    rod(p(z), p(h), r, m, 18, R);
  for (let i = 1; i < 9; i++) {
    const z = 6.781 + i * 1.02,
      r = 0.447 - i * 0.0066;
    rod(p(z), p(z + 0.012), r, block, 18);
  }
  f.ledge(c - 0.596, c + 0.596, 16.575, 16.716, -0.624, 0.616, trim);
  for (const s of [-1, 1]) {
    const x = c + s * 0.432;
    rod(f.at(x, 16.376, -0.402), f.at(x, 16.376, 0.516), 0.213, block, 12);
    const at = (t) =>
      f.at(x + s * Math.sin(t) * (0.198 - t * 0.014), 16.376 + Math.cos(t) * (0.198 - t * 0.014), 0.519);
    for (let j = 0; j < 19; j++) rod(at(j * 0.56), at((j + 1) * 0.56), 0.027, chalk, 5);
    rod(f.at(x, 16.376, 0.505), f.at(x, 16.376, 0.573), 0.056, smooth, 8);
  }
}

export function drum() {
  const lower = [];
  for (const s of [-1, 1]) {
    for (const door of [true, false]) {
      const t = s * (door ? 0.301 : 0.924),
        width = door ? 1.06 : 0.645;
      const a = Math.asin(width / 10.81);
      const f = chord(t - a, t + a, 10.81),
        x = f.width / 2;
      const z = door ? 0.187 : 1.185,
        h = door ? 3.693 : 2.937;
      lower.push([t, a, z, h]);
      if (door) {
        oakDoor(f, x, width, z, h, false);
        f.ledge(x - width - 0.366, x + width + 0.366, 4.163, 4.279, -0.138, 0.497, trim);
        for (let j = -2; j <= 2; j++) {
          const k = x + j * 0.494;
          f.ledge(k - 0.238, k + 0.238, 3.737, 4.149, 0.171, 0.258 + 0.019 * (2 - Math.abs(j)), block);
        }
      } else sash(f, x, width, z, h, false, true);
    }
  }
  ring(
    -0.132,
    5.836,
    10.81,
    lower.sort((a, b) => a[0] - b[0]),
    smooth,
    true,
  );
  const high = [];
  for (let j = -2; j <= 2; j++) {
    const t = j * order,
      a = Math.asin(1.033 / 10.045),
      z = 9.204,
      h = 14.312;
    const f = chord(t - a, t + a, 10.045),
      x = f.width / 2;
    high.push([t, a, z, h]);
    sash(f, x, 1.033, z, h, true);
    f.ledge(x - 0.313, x + 0.313, 7.972, 8.512, -0.048, 0.092, trim);
    f.ledge(x - 0.226, x + 0.226, 8.051, 8.414, 0.091, 0.153, smooth);
    f.ledge(x - 0.927, x + 0.927, 8.767, 9.092, -0.01, 0.162, block);
  }
  ring(5.81, 17.348, 10.045, high, brown, false);
  // The surveyed wall ends at the tangent to the *lower* radius. Close
  // the inset returns of the upper storey under the two end columns.
  for (const s of [-1, 1]) {
    const y = -264.89 + s * 10.279;
    B(611.405, y - 0.372, 5.787, s > 0 ? 611.746 : 611.96, y + 0.372, 17.37, brown);
  }
  for (const s of [-1, 1]) {
    for (const [a, b] of [
      [0, 0.189],
      [0.414, 0.85],
      [0.996, end],
    ]) {
      const lo = s > 0 ? a : -b,
        hi = s > 0 ? b : -a;
      course(lo, hi, 10.748, 11.048, 2.351, 2.497, trim, Math.ceil((b - a) * 25));
    }
  }
  for (let j = -2.5; j <= 2.5; j++) for (const s of [-1, 1]) column(j * order + s * 0.061);
  for (const [z, h, r, d, m] of [
    [5.492, 5.737, 10.49, 10.988, block],
    [5.73, 5.833, 10.58, 11.083, drip],
    [5.825, 6.109, 9.97, 11.193, trim],
    [6.084, 6.184, 9.94, 11.26, chalk],
    [16.709, 16.894, 9.99, 11.22, trim],
    [16.888, 17.129, 10.01, 11.179, block],
    [17.119, 17.246, 10.03, 11.263, chalk],
    [17.242, 17.731, 10.01, 11.205, trim],
    [17.721, 17.829, 10.49, 11.436, block],
    [17.819, 18.073, 10.06, 11.748, chalk],
    [18.062, 18.199, 10.39, 11.815, trim],
    [18.195, 18.287, 10.83, 11.61, metal],
    [18.274, 19.667, 10.328, 11.059, brown],
    [19.633, 19.877, 10.419, 11.219, trim],
    [19.87, 19.934, 10.444, 11.261, metal],
  ])
    course(-end, end, r, d, z, h, m);
  for (let i = 0; i < 55; i++) {
    const t = end * ((2 * i + 1) / 55 - 1);
    course(t - 0.012, t + 0.012, 11.13, 11.573, 17.483, 17.839, trim, 1);
    if (i % 9 === 0) course(t - 0.006, t + 0.006, 11.047, 11.133, 18.237, 19.661, metal, 1);
  }
  // Seal the inner face above the roof deck and the underside of the
  // cornice. Historical display slots are not traversable entrances.
  for (let i = 0; i < 64; i++) {
    const a = -end + (2 * end * i) / 64,
      b = a + (2 * end) / 64;
    quad(to(b, 10.443, 19.525), to(a, 10.443, 19.525), to(a, 10.443, 19.889), to(b, 10.443, 19.889), metal);
    tri(to(0, 0, 19.538), to(a, 10.769, 19.538), to(b, 10.769, 19.538), drip);
  }
  // Continue the laps from the rectangular roof over the rounded end.
  // Cut the runs at the inside radius, with a short flashing at the curb.
  for (let x = 0.31; x < 10.344; x += 1.311) {
    const reach = Math.sqrt(10.386 ** 2 - x * x);
    B(612.12 + x, -264.89 - reach, 19.536, 612.16 + x, -264.89 + reach, 19.558, metal);
  }
  course(-end, end, 10.167, 10.476, 19.536, 19.619, metal);
  for (let i = 0; i < 21; i++) {
    const t = end * ((2 * i + 1) / 21 - 1);
    course(t - 0.003, t + 0.003, 10.398, 11.27, 19.924, 19.958, drip, 1);
  }
}
