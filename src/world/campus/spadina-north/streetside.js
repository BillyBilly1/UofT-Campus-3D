// Local street joinery. Codes are tied to a parcel and its actual bay breaks.
// The 2025 orthophoto supports the projecting/flush massing, not the hardware.
// West Annex report pp. 173–185 for typical porch forms. The exact handrails,
// cutwork, coloured glazing and paint on these returns are interpretations.
import {
  B,
  v,
  panel,
  rod,
  quad,
  tri,
  brass,
  cream,
  timber,
  sill,
  band,
  stone,
  iron,
  white,
  moss,
  bronze,
  shingles,
  lead,
  redbrick,
  copper,
} from './parts.js';
import { railing } from './verandah.js';
const gathering = new Map();
// Brick entrance cheeks on the raised rows; timber verandahs only on the
// portions where we can run a deck across one uninterrupted masonry plane.
for (const [list, kind] of [
  [
    [
      357708, 357680, 357623, 359967, 357609, 357540, 359966, 357575, 359961, 357620, 357601, 357506, 357616,
      357525, 357513, 357534, 357561, 357560, 357595, 357564, 359988, 357712, 359960, 357597, 359991, 357615,
      357596,
    ],
    'shared',
  ],
  [
    [
      357563, 357725, 357986, 357973, 357523, 357728, 359959, 357798, 357855, 357762, 357741, 359985, 357896,
      359986, 359992, 359993, 357786, 357791, 357711, 357806,
    ],
    'west',
  ],
  [
    [357879, 358034, 359990, 357936, 359984, 357965, 357957, 358004, 357982, 357987, 357765, 357763, 357788],
    'single',
  ],
  [[359952, 359953, 357761, 357108, 359855, 357364, 357449, 359852, 358022, 359811], 'cross'],
])
  for (const id of list) gathering.set(id, kind);
function skirt(l, r, y, z, t) {
  if (r - l < 0.38 || z < 0.41) return;
  B(l, y + 0.052, 0.149, r, y + 0.15, z - 0.078, bronze);
  B(l, y - 0.023, z - 0.113, r, 0.027, z - 0.012, t);
  const step = (r - l) / Math.ceil((r - l) / 0.211);
  for (let x = l; x < r - 0.01; x += step) panel(x, x + 0.043, y + 0.034, 0.155, z - 0.086, t);
}
function returnBeam(x, y, b, sign, t) {
  const p = (u, h) => v(x + u * sign, y, b - h);
  for (let i = 0; i < 6; i++) {
    const a = i / 6,
      c = (i + 1) / 6;
    const u = (t) => 0.48 * (1 - Math.cos((t * Math.PI) / 2));
    const d = (t) => 0.47 * (1 - Math.sin((t * Math.PI) / 2));
    tri(p(0, 0), p(u(a), d(a)), p(u(c), d(c)), t);
  }
}
// Open spandrel rather than an applied dark arch over a window.
function timberWork(l, r, y, z, m, paint) {
  if (r - l < 0.91) return;
  const a = l + 0.089,
    b = r - 0.089;
  for (const [x, s] of [
    [a, 1],
    [b, -1],
  ]) {
    returnBeam(x, y, z, s, m);
    B(x - 0.05, y - 0.059, z - 0.28, x + 0.05, y + 0.072, z + 0.042, m);
  }
  const n = Math.floor((b - a) / 0.243);
  for (let j = 1; j < n; j++) {
    const x = a + (j * (b - a)) / n;
    panel(x - 0.024, x + 0.024, y - 0.018, z - 0.163, z, paint);
  }
  B(a, y - 0.044, z - 0.197, b, y + 0.045, z - 0.145, m);
}
function raised(l, r, y, z, t, top) {
  if (r - l < 0.73) return;
  skirt(l, r, y, z, t);
  railing(l + 0.056, r - 0.056, y, z, t);
  const x = l + 0.092;
  B(x - 0.082, y - 0.074, 0.127, x + 0.082, y + 0.072, top, t);
}
// Iron uprights terminate inside the rails. Keep all four side faces,
// saving both buried end caps on every short landing spindle.
function upright(x, y, z, t, r) {
  const pt = (i, h) => v(x + (i === 0 || i === 3 ? -r : r), y + (i < 2 ? -r : r), h);
  for (let a = 0; a < 4; a++) {
    const b = (a + 1) % 4;
    quad(pt(a, z), pt(b, z), pt(b, t), pt(a, t), iron);
  }
}
export function edgeDeck(r, w, h, n, t, m) {
  const kind = gathering.get(r.id),
    code = r.cells.toLowerCase(),
    s = w / code.length;
  if (!kind) {
    if (!code.includes('g') || r.id === 357366) return;
    for (let j = 0; j < code.length; j++) {
      if (code[j] !== 'g') continue;
      const x = (j + 0.5) * s,
        dx = 0.404 * s;
      for (const k of [-1, 1]) {
        const u = x + k * dx * 0.5;
        B(u - dx * 0.44, -0.093, 1.98, u + dx * 0.44, -0.027, 2.47, bronze);
        panel(u - dx * 0.409, u + dx * 0.409, -0.098, 2.022, 2.426, iron);
        for (const q of [-1, 1])
          panel(u + q * dx * 0.15 - 0.018, u + q * dx * 0.15 + 0.018, -0.109, 2.023, 2.426, sill);
        const a = x + k * 0.102;
        B(a - 0.019, -0.091, 0.947, a + 0.019, 0.02, 1.178, brass);
      }
      for (const ax of [x - dx, x, x + dx]) B(ax - 0.039, -0.085, 0.169, ax + 0.039, 0.028, 2.479, band);
    }
    return;
  }
  const pitch = (h - 0.64) / n,
    b = 0.64 + pitch,
    z = r.id === 357523 || r.id === 357506 ? 0.98 : Math.max(0.45, Math.min(0.98, b - 3.14)),
    top = Math.min(b - 0.16, z + 2.53);
  // Row-house dividing walls project beyond the wall plane. Leave the
  // actual width of the stoop open in each section, including paired doors.
  let j = 0;
  while (j < code.length) {
    const c = code[j];
    if ('pd'.includes(c)) {
      const first = j;
      while (j < code.length && 'pd'.includes(code[j])) j++;
      const last = j - 1,
        both = last > first,
        porch = code.slice(first, j).includes('p');
      const x = (first + 0.5) * s,
        u = (last + 0.5) * s;
      const hall = kind === 'west' || kind === 'single' || kind === 'cross',
        long = hall && porch && s >= 2.12;
      const l =
        Math.max(0.01, first * s - (long && first && 'ts'.includes(code[first - 1]) ? s * 0.86 : 0)) + 0.029;
      const end =
        Math.min(w, j * s + (long && j < code.length && 'ts'.includes(code[j]) ? s * 0.86 : 0)) - 0.028;
      const y = porch ? -1.216 : -0.727;
      const paint = t === cream ? white : t;
      if (porch && end - l > 1.75 && ![357680, 359967, 359961, 357615].includes(r.id)) {
        const y0 = y - 0.17;
        B(l, y0, top + 0.023, end, -0.033, top + 0.119, paint);
        B(l - 0.036, y0 - 0.027, top + 0.123, end + 0.036, 0.033, top + 0.181, lead);
        if (long || both) {
          quad(
            v(l - 0.032, y0 - 0.074, top + 0.184),
            v(end + 0.032, y0 - 0.074, top + 0.184),
            v(end - 0.136, 0.063, top + 0.476),
            v(l + 0.136, 0.063, top + 0.476),
            shingles,
          );
          for (const [a, k] of [
            [l, 1],
            [end, -1],
          ])
            tri(
              v(a, y0 - 0.054, top + 0.179),
              v(a + k * 0.136, 0.061, top + 0.476),
              v(a, 0.032, top + 0.17),
              t,
            );
          const left = l + 0.14,
            right = end - 0.14;
          for (const a of [left, right]) {
            B(a - 0.124, y - 0.073, 0.132, a + 0.124, y + 0.166, z + 0.519, m);
            B(a - 0.146, y - 0.092, z + 0.516, a + 0.146, y + 0.171, z + 0.617, sill);
            B(a - 0.077, y - 0.04, z + 0.585, a + 0.077, y + 0.123, top + 0.038, paint);
            B(a - 0.132, y - 0.078, top - 0.18, a + 0.132, y + 0.157, top + 0.028, paint);
          }
          if (x - l > 1.677) raised(l, x - 0.904, y, z, paint, top);
          if (end - u > 1.677) raised(u + 0.904, end, y, z, paint, top);
          if (both && u - x > 2.29) railing(x + 0.912, u - 0.912, y, z, paint);
        }
        if (kind === 'single' || kind === 'west') timberWork(l, end, y - 0.044, top + 0.035, t, cream);
        if (both) {
          const centre = 0.5 * (x + u);
          B(centre - 0.068, y - 0.068, z + 0.019, centre + 0.068, y + 0.123, top, paint);
          for (const k of [-1, 1]) returnBeam(centre, y - 0.045, top + 0.027, k, paint);
          B(centre - 0.13, y - 0.11, 0.131, centre + 0.13, y + 0.143, z + 0.31, m);
        }
      }
      // Anchorage for the paired iron stair rails. Never run masonry across
      // either half of a semi or in front of the existing landing.
      for (let k = first; k <= last; k++) {
        const a = (k + 0.5) * s,
          dx = Math.min((s - 0.08) * 0.5, 0.925),
          d = code[k] === 'p' ? 1.21 : 0.77;
        if (s > 1.665)
          for (const f of [-1, 1]) {
            const u = a + f * (dx - 0.061);
            if (kind === 'shared' || kind === 'cross') {
              B(u - 0.068, -d - 0.033, 0.163, u + 0.068, -0.145, z + 0.17, kind === 'shared' ? m : band);
              B(u - 0.076, -d - 0.074, z + 0.163, u + 0.076, -0.128, z + 0.234, sill);
            }
            for (let i = 0.267; i < d - 0.09; i += 0.171) upright(u, -i, z + 0.117, z + 0.876, 0.014);
          }
      }
      continue;
    }
    const x = (j + 0.5) * s,
      dx = Math.min(s * 0.355, c === 's' ? 0.523 : 1.03);
    if (c === 'b' && dx > 0.54) {
      const cap = b - 0.425;
      B(x - dx * 0.698, -0.621, cap - 0.064, x + dx * 0.698, -0.502, cap + 0.058, t);
      for (const f of [-1, 1]) returnBeam(x + f * dx * 0.603, -0.538, cap + 0.024, -f, t);
    } else if (s > 1.218) {
      const lo = b - 0.752 * pitch,
        high = b - 0.441;
      if (kind === 'shared' || kind === 'west') {
        for (const f of [-1, 1]) {
          const ax = x + f * dx;
          B(ax - 0.046, -0.074, lo, ax + 0.046, 0.163, high, t);
          B(ax - 0.095, -0.11, lo - 0.171, ax + 0.095, 0.021, lo - 0.039, band);
        }
        const count = dx > 0.74 ? 5 : 3,
          z0 = high - (high - lo) * 0.194;
        panel(x - dx, x + dx, 0.019, z0 - 0.04, z0 + 0.013, t);
        for (let i = 1; i < count; i++) {
          const u = x - dx + (2 * dx * i) / count;
          panel(u - 0.015, u + 0.015, 0.021, z0, high, t);
        }
      } else {
        const l = x - dx,
          a = x + dx;
        const y = kind === 'single' ? -0.137 : -0.25;
        B(l - 0.097, y, high + 0.097, a + 0.097, 0.108, high + 0.181, t);
        for (const u of [l, a]) B(u - 0.094, y - 0.044, high + 0.073, u + 0.094, 0.081, high + 0.206, cream);
      }
    }
    j++;
  }
  const z1 = h - 0.198;
  if (w > 1.37) {
    for (const x of [0.091, w - 0.091]) {
      B(x - 0.091, -0.256, z1 - 0.139, x + 0.091, 0.045, z1 + 0.029, t);
      B(x - 0.068, -0.182, z1 - 0.289, x + 0.068, 0.067, z1 - 0.134, t);
    }
    if (kind === 'cross' || kind === 'shared')
      for (let x = 0.319; x < w - 0.149; x += 0.319) panel(x, x + 0.069, -0.156, z1 - 0.083, z1 + 0.009, t);
  }
}
// The gabled sets on the uphill eastern flank of Walmer have very different
// plans: one flat frontage, a common central recess, or split paired fronts.
// The lengths below are fractions of that face only (never across a return).
const streetRuns = {
  // Lowther and Kendal entrances reached from the cross-street.
  357819: [0.04, 0.98, 'round'],
  357367: [0.516, 0.998, 'balcony'],
  357996: [0.027, 0.979, 'shared'],
  359909: [0.009, 0.98, 'low'],
  357802: [0.011, 0.996, 'lean'],
  357145: [0.027, 0.986, 'round'],
  357370: [0.661, 0.997, 'round'],
  357933: [0.012, 0.284, 'lean'],
  358027: [0.314, 0.705, 'round'],
  // Walmer south of and north of Wilcox; the record indices remain stable
  // when the irregular lots are split on the major change of bearing.
  357470: [0.134, 0.781, 'round'],
  357474: [0.004, 0.672, 'low'],
  357643: [0.663, 0.985, 'balcony'],
  357645: [0.653, 0.989, 'round'],
  357641: [0.242, 0.526, 'round'],
  357749: [0.65, 0.976, 'lean'],
  357638: [0.019, 0.978, 'shared'],
  357918: [0.023, 0.633, 'round'],
  357892: [0.013, 0.427, 'lean'],
  359964: [0.013, 0.971, 'balcony'],
  357914: [0.006, 0.361, 'balcony'],
  357817: [0.008, 0.995, 'lean'],
  357516: [0.019, 0.374, 'shared'],
  359973: [0.53, 0.964, 'lean'],
  359972: [0.036, 0.97, 'low'],
  359971: [0.014, 0.43, 'round'],
  359825: [0.014, 0.509, 'shared'],
  357682: [0.468, 0.756, 'round'],
  359824: [0.003, 0.401, 'lean'],
  357675: [0.029, 0.798, 'shared'],
  357512: [0.033, 0.968, 'lean'],
  357497: [0.296, 0.657, 'balcony'],
  357502: [0.034, 0.677, 'lean'],
  359819: [0.334, 0.984, 'shared'],
  357569: [0.049, 0.963, 'round'],
  357610: [0.017, 0.989, 'shared'],
  357602: [0.363, 0.775, 'round'],
  357665: [0.339, 0.986, 'shared'],
  // Spadina's south return, and the apartment conversions either side of
  // Bernard. Keep the previously reconstructed landmark porticos independent.
  357487: [0.389, 0.771, 'shared'],
  359907: [0.458, 0.816, 'lean'],
  359906: [0.015, 0.459, 'round'],
  357405: [0.017, 0.55, 'lean'],
  357380: [0.271, 0.716, 'low'],
  356952: [0.326, 0.686, 'lean'],
  357003: [0.009, 0.989, 'lean'],
  357345: [0.284, 0.739, 'low'],
  356991: [0.018, 0.988, 'balcony'],
  357374: [0.017, 0.429, 'lean'],
  359846: [0.336, 0.605, 'round'],
  357043: [0.296, 0.973, 'shared'],
  356986: [0.033, 0.951, 'lean'],
  356976: [0.027, 0.969, 'low'],
  359977: [0.005, 0.995, 'lean'],
  357404: [0.306, 0.719, 'low'],
  357285: [0.01, 0.982, 'lean'],
  357328: [0.053, 0.436, 'round'],
  356980: [0.018, 0.976, 'balcony'],
  357278: [0.033, 0.334, 'lean'],
  357807: [0.014, 0.989, 'round'],
  357209: [0.017, 0.971, 'round'],
  357311: [0.015, 0.948, 'balcony'],
  357270: [0.019, 0.977, 'lean'],
  357754: [0.298, 0.752, 'low'],
  357313: [0.409, 0.833, 'round'],
  357482: [0.013, 0.975, 'shared'],
  357289: [0.453, 0.757, 'lean'],
  357922: [0.011, 0.361, 'round'],
  357030: [0.013, 0.976, 'lean'],
  357631: [0.009, 0.984, 'shared'],
};
export function eastDeck(id, r, z, step, h, t, m, extent) {
  const run = streetRuns[id];
  if (!run || [357996, 359909, 357502, 357569, 357638, 357610].includes(id)) return;
  const [left, right, kind] = run,
    { w, cells } = r;
  const low = z + step,
    dx = w / cells.length,
    d = Math.min(1.17, extent * 0.333);
  const pitch = kind === 'balcony' || kind === 'lean';
  for (let i = 0; i < cells.length; i++) {
    const c = cells[i],
      x = (i + 0.5) * dx;
    if (c === 'r') continue;
    if (c === 'b' && dx > 1.79) {
      const half = Math.min(dx * 0.445, 1.51),
        y = -Math.min(0.618 * half, 0.91);
      const a = x - 0.61 * half,
        b = x + 0.61 * half;
      B(a - 0.093, y - 0.128, low - 0.177, b + 0.096, y + 0.063, low - 0.061, t);
      for (const u of [a, b]) {
        B(u - 0.049, y - 0.078, z + 0.197 * step, u + 0.049, y + 0.129, low - 0.159 * step, t);
        B(u - 0.096, y - 0.127, z + 0.197 * step - 0.269, u + 0.096, y + 0.102, z + 0.197 * step - 0.131, t);
      }
    } else if ('apd'.includes(c)) {
      const y = -d - 0.004;
      const radius = Math.min(0.645, dx * 0.37),
        top = z + Math.min(step - 0.28, 2.54);
      if (dx > 1.64)
        for (const f of [-1, 1]) {
          const a = x + f * (radius + 0.132);
          if (kind === 'round' || kind === 'low') {
            B(a - 0.121, -0.211, z, a + 0.121, 0.054, top, m);
            for (const q of [z + 0.395, top - 0.163])
              B(a - 0.159, -0.244, q, a + 0.159, 0.079, q + 0.119, sill);
          } else {
            B(a - 0.066, -0.144, z, a + 0.066, 0.052, top, t);
            const u = x + f * (Math.min(dx * 0.45, 1.06) - 0.08);
            for (let k = 0.212; k < d - 0.049; k += 0.144) upright(u, -k, z + 0.17, z + 0.856, 0.012);
          }
        }
      if (c === 'a' && kind === 'round' && dx > 1.764) {
        // Keyed archivolt springs on the piers, not over the rail.
        for (const f of [-1, 1])
          B(
            x + f * (radius + 0.139) - 0.131,
            -0.288,
            top - 0.067,
            x + f * (radius + 0.139) + 0.131,
            0.053,
            top + 0.055,
            band,
          );
      } else if (c === 'd' && kind === 'low') {
        B(x - radius - 0.145, -0.57, top + 0.061, x + radius + 0.145, 0.044, top + 0.188, lead);
        for (const f of [-1, 1])
          rod(v(x + f * radius, -0.532, top + 0.146), v(x + f * radius, 0, top + 0.38), 0.018, iron, 4);
      }
      if ((kind === 'shared' || pitch) && c === 'p' && dx > 1.61 && step > 2.67)
        timberWork(x - 0.445 * Math.min(2.68, dx), x + 0.445 * Math.min(2.68, dx), y, z + 2.432, t, cream);
    } else {
      const half = Math.min(0.406 * dx, c === 's' || c === 'h' ? 0.573 : c === 'w' ? 0.917 : 1.21);
      const base = z + 0.183 * step,
        top = z + step * (c === 't' ? 0.868 : 0.793);
      if (kind === 'shared' || kind === 'round') {
        if (c !== 'h' && half > 0.628) {
          const offset = kind === 'round' ? 0.262 : 0.198,
            base = top - (top - z) * offset;
          panel(x - half, x + half, 0.012, base, base + 0.051, t);
          for (const u of [-0.75, -0.249, 0.249, 0.75])
            panel(x + u * half - 0.015, x + u * half + 0.015, 0.02, base, top, t);
        }
        B(x - half - 0.101, -0.215, base - 0.14, x + half + 0.101, 0.044, base - 0.075, sill);
        for (const f of [-1, 1]) {
          const u = x + f * (half - 0.085);
          B(u - 0.07, -0.165, base - 0.272, u + 0.07, 0.045, base - 0.129, band);
        }
      } else if (dx > 1.53) {
        for (const s of [-1, 1]) {
          const u = x + s * (half + 0.086);
          B(u - 0.047, -0.129, base - 0.118, u + 0.047, 0.026, top + 0.106, t);
        }
        B(x - half - 0.169, -0.159, top + 0.115, x + half + 0.169, 0.044, top + 0.187, t);
      }
    }
  }
  if (/[pad]/.test(cells) && step > 2.72 && w > 1.74) {
    const l = left * w,
      u = right * w;
    if (kind === 'balcony' && u - l > 1.744) {
      const y = -d - 0.156;
      B(l, y, low - 0.251, u, 0.012, low - 0.115, t);
      railing(l + 0.047, u - 0.047, y + 0.077, low - 0.119, t);
      for (const a of [l + 0.105, u - 0.105])
        rod(v(a, y + 0.12, low - 0.229), v(a, 0, low - 0.882), 0.068, t, 4);
    }
    if ((kind === 'lean' || kind === 'shared') && u - l > 1.65) {
      const y = -d - 0.187;
      B(l, y, low - 0.261, u, 0.014, low - 0.151, t);
      quad(
        v(l, y, low - 0.153),
        v(u, y, low - 0.153),
        v(u - 0.141, 0.072, low + 0.252),
        v(l + 0.141, 0.072, low + 0.252),
        shingles,
      );
      for (const a of [l + 0.119, u - 0.119])
        rod(v(a, y + 0.077, low - 0.175), v(a, 0.033, low - 0.736), 0.067, t, 4);
    }
  }
  if (w > 2.1 && kind !== 'low') {
    for (const u of [0.153, w - 0.153]) {
      B(u - 0.097, -0.27, h - 0.382, u + 0.097, 0.034, h - 0.172, t);
      B(u - 0.068, -0.13, h - 0.481, u + 0.068, 0.038, h - 0.377, t);
    }
    if (kind === 'shared' || kind === 'round')
      B(0, -0.139, low - 0.095, w, 0.036, low - 0.018, kind === 'round' ? m : sill);
  }
}
