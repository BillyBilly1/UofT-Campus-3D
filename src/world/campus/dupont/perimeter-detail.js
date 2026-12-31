// Northern returns. Inferred joinery uses a wall’s actual projection, step
// and pitch. Keep the through-views to the room and the stair centre.
import {
  B,
  v,
  rod,
  quad,
  tri,
  panel,
  iron,
  white,
  cream,
  stone,
  band,
  sill,
  timber,
  bronze,
  lead,
  shingles,
  brass,
  lamp,
  oak,
  glazing,
} from '../spadina-north/parts.js';
import { railing } from '../spadina-north/verandah.js';
import { bracket } from '../spadina-north/joinery.js';
const tallRow = [357500, 357672, 357900, 357818, 357998, 357980, 357976, 357731, 359987, 357949];
const kendal = [357590, 357804, 357808, 357649, 359989, 357633, 357953, 357562, 357971, 357787];
export function doorCase(id, l, r, x, d, z, top, slab, w, t, arch) {
  const walmer = tallRow.includes(id),
    west = kendal.includes(id);
  const dark = [357953, 357949, 358469, 356049].includes(id);
  const frame = walmer ? t : west ? cream : dark ? iron : stone;
  const b = top + (arch ? 0.414 : 0.075);
  if (w > 1.41)
    for (const f of [-1, 1]) {
      const a = x + f * (d + 0.085);
      B(a - 0.062, -0.136, z, a + 0.062, 0.022, top, frame);
      B(a - 0.102, -0.184, z, a + 0.102, 0.041, z + 0.241, stone);
      B(a - 0.107, -0.158, top - 0.124, a + 0.107, 0.049, top + 0.02, frame);
      const rail = x + f * (w * 0.5 - 0.08);
      for (let y = 0.21; y < slab - 0.03; y += 0.169)
        B(rail - 0.012, -y - 0.013, z + 0.053, rail + 0.012, -y + 0.013, z + 0.874, iron);
    }
  const deep = slab + 0.169;
  if (walmer && r - l > 2.058) {
    const a = x - w * 0.58,
      u = x + w * 0.58;
    B(a, -deep, b - 0.059, u, 0.033, b + 0.087, t);
    const peak = v(x, -deep - 0.051, b + 0.612),
      A = v(a, -deep - 0.051, b + 0.093),
      C = v(u, -deep - 0.051, b + 0.093);
    tri(A, C, peak, frame);
    for (const q of [A, C]) {
      const v1 = v(q.x, 0.03, q.z),
        p = v(x, 0.03, b + 0.621);
      quad(q, v1, p, peak, shingles);
      rod(q, peak, 0.054, cream, 4);
    }
    for (let i = -2; i <= 2; i++) {
      const u = x + i * 0.245;
      B(u - 0.023, -deep - 0.087, b + 0.118, u + 0.023, -deep - 0.05, b + 0.572 - 0.114 * Math.abs(i), t);
    }
  } else if (west && r - l > 2.18) {
    B(l + 0.14, -deep, b + 0.013, r - 0.14, 0.036, b + 0.129, frame);
    quad(
      v(l + 0.079, -deep - 0.117, b + 0.138),
      v(r - 0.079, -deep - 0.117, b + 0.138),
      v(r - 0.194, 0.016, b + 0.391),
      v(l + 0.194, 0.016, b + 0.391),
      shingles,
    );
    for (const a of [l + 0.268, r - 0.268]) bracket(a, -0.054, b + 0.033, 0.132, deep - 0.116, frame);
    if (id === 357590 || id === 357804 || id === 357649 || id === 357808 || id === 357633) {
      for (const a of [l + 0.223, r - 0.223])
        B(a - 0.071, -slab, z - 0.169, a + 0.071, -slab + 0.13, b + 0.034, frame);
      B(l + 0.093, -slab, 0.139, r - 0.084, 0.031, z - 0.01, stone);
      railing(l + 0.239, x - w * 0.491, -slab + 0.043, z, frame);
      railing(x + w * 0.491, r - 0.236, -slab + 0.043, z, frame);
    }
  } else if (dark) {
    for (const p of [x - 0.091, x + 0.091]) B(p - 0.019, -0.081, z + 0.642, p + 0.019, 0.046, z + 1.288, brass);
    B(x - 0.242, -0.32, b - 0.081, x + 0.242, -0.21, b + 0.051, lamp);
  } else {
    for (const a of [x - d - 0.267, x + d + 0.267]) {
      B(a - 0.061, -0.079, z + 1.314, a + 0.061, 0.017, z + 1.816, iron);
      B(a - 0.048, -0.207, z + 1.401, a + 0.048, -0.074, z + 1.706, lamp);
      B(a - 0.084, -0.242, z + 1.719, a + 0.084, 0.012, z + 1.776, bronze);
    }
  }
}
export function roomLight(id, l, r, b, t, m, j, projecting, depth) {
  const x = 0.5 * (l + r),
    w = r - l;
  if (projecting) {
    if (j) return;
    const y = -depth - 0.062;
    for (const a of [x - w * 0.314, x + w * 0.314]) {
      B(a - 0.04, y, b - 0.121, a + 0.04, y + 0.098, t + 0.033, m);
      B(a - 0.093, y - 0.049, b - 0.253, a + 0.093, y + 0.148, b - 0.119, band);
    }
    B(x - w * 0.33, y - 0.098, t + 0.082, x + w * 0.33, y + 0.103, t + 0.176, m);
    return;
  }
  const factory = [357835, 357953, 357949, 358469].includes(id);
  if (factory) {
    for (const a of [l, r]) B(a - 0.065, -0.146, b - 0.137, a + 0.065, 0.031, t + 0.084, iron);
    B(l - 0.123, -0.18, b - 0.182, r + 0.123, -0.009, b - 0.081, stone);
    if (!j && id!==357949&&id!==357953) {
      const z = b + 0.387;
      B(l + 0.067, 0.581, z, r - 0.059, 0.897, z + 0.084, oak);
      for (const a of [l + 0.139, r - 0.139]) B(a - 0.027, 0.642, b, a + 0.027, 0.811, z, iron);
      B(x - 0.182, 0.689, z + 0.079, x + 0.182, 0.717, z + 0.319, iron);
      B(l + 0.158, 0.632, t - 0.189, r - 0.158, 0.763, t - 0.143, lamp);
    }
  } else if (!j) {
    const high = t - Math.min(0.398, (t - b) * 0.26);
    panel(l, r, 0.011, high - 0.029, high + 0.026, m);
    for (const f of [-0.3, -0.1, 0.1, 0.3]) panel(x + w * f - 0.016, x + w * f + 0.016, 0.014, high, t, m);
    if (tallRow.includes(id)) {
      for (const a of [l - 0.068, r + 0.068]) B(a - 0.053, -0.141, b - 0.073, a + 0.053, 0.065, t + 0.038, m);
    } else if (kendal.includes(id)) {
      for (const u of [l + 0.099, r - 0.099]) bracket(u, 0, b - 0.105, 0.139, 0.184, m);
    }
  }
}
export function dualFront(id, i, w, code, z, dh, t, m) {
  const arched = [357783, 357737, 357805, 357903, 357724, 357718, 359818].includes(id);
  if (!arched && ![357056, 357101, 358474, 356326].includes(id)) return;
  const pitch = w / code.length,
    b = z + dh;
  const split = code.includes('dd') || code.includes('pp');
  if (split) {
    const x = pitch * (Math.max(code.indexOf('dd'), code.indexOf('pp')) + 1);
    B(x - 0.117, -0.304, 0.105, x + 0.117, 0.039, b - 0.121, m);
    B(x - 0.172, -0.34, b - 0.387, x + 0.172, 0.042, b - 0.214, stone);
    B(x - 0.16, -0.334, z - 0.117, x + 0.16, 0.087, z + 0.113, band);
    const d = code.includes('pp') ? 1.129 : 0.783;
    B(0.023, -d, b - 0.204, w - 0.026, 0.093, b - 0.079, t);
    quad(
      v(0.023, -d - 0.058, b - 0.08),
      v(w - 0.026, -d - 0.058, b - 0.08),
      v(w - 0.197, 0.018, b + 0.239),
      v(0.19, 0.018, b + 0.239),
      shingles,
    );
    for (const u of [0.217, w - 0.217]) bracket(u, -0.033, b - 0.162, 0.151, d - 0.085, t);
  }
  for (let j = 0; j < code.length; j++) {
    const c = code[j],
      x = (j + 0.5) * pitch;
    if ('pd'.includes(c)) {
      const dx = Math.min(0.674, pitch * 0.372) + 0.23;
      for (const u of [x - dx, x + dx]) {
        B(u - 0.074, -0.17, z, u + 0.074, 0.018, z + 2.23, t);
        B(u - 0.116, -0.186, z, u + 0.116, 0.039, z + 0.304, band);
        if (arched) B(u - 0.062, -0.219, z + 1.427, u + 0.062, -0.166, z + 1.792, lamp);
      }
    } else if (c !== 'b') {
      const r = Math.min(c === 't' ? 1.06 : c === 's' ? 0.565 : 0.707, pitch * 0.425);
      roomLight(id, x - r, x + r, z + dh * 0.198, b - dh * 0.203, t, 0, false);
    }
  }
  if (arched && w > 1.21) {
    B(-0.01, -0.151, b - 0.129, w + 0.02, 0.038, b - 0.007, band);
    for (let a = 0.132; a < w - 0.084; a += 0.302) panel(a - 0.041, a + 0.041, -0.109, b - 0.251, b - 0.117, m);
  }
}
// Continuous glazed commercial frontages, ground-floor desks, modesty
// panels and lighting. The count follows the individual survey wall.
export function returnWork(id, w, t, n) {
  const brick = id === 358480 || id === 357486,
    office = id === 358491 || id === 355652;
  const c = brick ? bronze : office ? iron : lead,
    dx = (w - 2.4) / n;
  const d = brick ? 1.208 : office ? 0.962 : 0.537;
  B(0.039, -d, 2.621, 2.36, 0.098, 2.777, c);
  for (const x of [0.257, 2.139])
    rod(v(x, -d + 0.123, 2.735), v(x, 0.019, Math.min(t - 0.144, 3.297)), 0.027, iron, 5);
  B(0.798, -d + 0.139, 2.582, 1.602, -d + 0.223, 2.636, lamp);
  for (let j = 0; j < n; j++) {
    const x = 2.4 + (j + 0.5) * dx,
      r = dx * 0.36,
      l = x - r,
      a = x + r;
    for (const u of [l - 0.081, a + 0.081]) B(u - 0.063, -0.174, 0.136, u + 0.063, 0.038, t - 0.324, c);
    B(l - 0.197, -0.219, 0.371, a + 0.197, 0.173, 0.554, brick ? band : stone);
    B(l - 0.132, -0.182, t - 0.513, a + 0.132, 0.055, t - 0.386, c);
    const z = office ? 0.904 : 0.781;
    if (office || brick) {
      B(l + 0.121, 0.531, z, a - 0.12, 0.909, z + 0.081, oak);
      for (const u of [l + 0.235, a - 0.235]) B(u - 0.032, 0.576, 0.552, u + 0.032, 0.799, z, iron);
      if (office) {
        B(x - 0.288, 0.694, z + 0.246, x + 0.288, 0.771, z + 0.651, c);
        B(x - 0.057, 0.721, z + 0.068, x + 0.057, 0.754, z + 0.262, c);
      } else
        for (const u of [l + 0.151, l + 0.314, l + 0.477, r + x - 0.127])
          B(u - 0.044, 0.378, 0.59, u + 0.044, 0.442, t - 0.522, cream);
    }
    if (brick) panel(l, a, 0.027, t - 0.946, t - 0.876, c);
  }
}
