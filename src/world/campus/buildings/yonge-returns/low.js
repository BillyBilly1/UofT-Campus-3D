import { bayPitch, samPorches } from './sam-tile.js';
import {
  B,
  v,
  X,
  Y,
  Z,
  quad,
  tri,
  face,
  panel,
  pane,
  door,
  arch,
  oriel,
  rod,
  canopy,
  glazing,
  grille,
  stone,
  iron,
  zinc,
  slate,
  lead,
  brass,
  bronze,
  oak,
  chalk,
  cream,
  linen,
  concrete,
  lamp,
  wine,
  fern,
} from '../axis-north/fabric.js';
function stoop(l, r, t, wood, cap) {
  const x = (l + r) / 2,
    d = 0.46;
  B(l, -0.08, 0.13, r, d + 0.04, 0.41, stone);
  B(l, -0.56, 0.16, r, 0.08, 0.27, concrete);
  for (const u of [l, r]) B(u - 0.065, -0.103, 0.38, u + 0.065, d, t, cap);
  B(l, d, 0.37, r, d + 0.2, t, wood);
  for (const s of [-1, 1]) {
    const u = x + s * (r - l) * 0.22;
    B(u - 0.132, d - 0.04, 0.59, u + 0.132, d, 0.98, wood);
    panel(u - 0.127, u + 0.127, d - 0.036, 1.18, t - 0.23, glazing());
  }
  B(x + 0.22, d - 0.111, 1.08, x + 0.257, d, 1.31, brass);
  B(l - 0.15, -0.23, t - 0.126, r + 0.15, 0.27, t + 0.052, cap);
  if (r - l > 1.06) B(l - 0.115, -0.104, 1.68, l - 0.021, 0.031, 1.94, lamp);
}
function garage(l, r, t, fire) {
  const m = fire ? wine : zinc;
  B(l, 0.24, 0.12, r, 0.36, t, lead);
  for (let z = 0.18; z < t - 0.19; z += 0.248) B(l + 0.07, 0.155, z, r - 0.07, 0.24, z + 0.226, m);
  for (let x = l + 0.14; x < r - 0.53; x += 0.562) {
    B(x, 0.101, 1.54, x + 0.49, 0.15, 1.82, iron);
    panel(x + 0.037, x + 0.449, 0.085, 1.57, 1.79, glazing());
  }
  for (const x of [l, r]) B(x - 0.1, -0.12, 0.15, x + 0.1, 0.29, t + 0.04, concrete);
  B(l, -0.18, t - 0.09, r, 0.28, t + 0.14, concrete);
}
function gable(a, b, z, w, m, trim) {
  const x = (a + b) / 2,
    h = Math.min((b - a) * 0.65, 2.36),
    d = Math.min(3.6, w);
  tri(v(a, -0.14, z), v(b, -0.14, z), v(x, -0.14, z + h), m);
  tri(v(b, d, z), v(a, d, z), v(x, d, z + h), m);
  for (const l of [a, b]) {
    quad(
      v(l, -0.325, z - 0.02),
      v(l, d, z - 0.02),
      v(x, d, z + h + 0.063),
      v(x, -0.325, z + h + 0.063),
      slate,
    );
    rod(v(l, -0.328, z), v(x, -0.328, z + h + 0.035), 0.084, trim, 5);
  }
  rod(v(x, -0.326, z + h + 0.035), v(x, d, z + h + 0.035), 0.064, lead, 5);
  if (h > 1.13) {
    B(x - 0.31, -0.17, z + 0.125, x + 0.31, -0.09, z + 0.83, trim);
    panel(x - 0.25, x + 0.25, -0.198, z + 0.163, z + 0.77, glazing());
    B(x - 0.026, -0.226, z + 0.15, x + 0.026, -0.187, z + 0.77, oak);
  }
}
// On narrow terraces a returned canopy covers just the entrance. The
// broad semi-detached plots have a shared verandah and a second stair.
function verandah(l, r, h, cap, trim, deep, graded = false) {
  const d = deep ? 1.62 : 0.96;
  B(l, -d, graded ? 0.074 : 0.18, r, 0, 0.387, stone);
  // On a walkable deck the shallow board joints meet the nosing.
  const bed = graded ? 0.462 : 0.444;
  B(l - 0.028, -d - 0.047, 0.365, r + 0.028, 0.02, bed, cap);
  for (let x = l + 0.07; x < r; x += 0.145) B(x, -d, bed, x + 0.127, -0.034, 0.466, oak);
  for (const x of [l + 0.13, r - 0.13]) {
    B(x - 0.123, -d, 0.41, x + 0.123, -d + 0.267, 0.935, cap);
    B(x - 0.077, -d + 0.049, 0.94, x + 0.077, -d + 0.219, h, trim);
    B(x - 0.146, -d - 0.013, h - 0.132, x + 0.146, -d + 0.277, h + 0.028, cap);
    rod(v(x, -d + 0.114, h - 0.541), v(x, -d + 0.587, h), 0.045, trim, 6);
  }
  B(l - 0.115, -d - 0.158, h - 0.12, r + 0.115, 0.065, h + 0.012, trim);
  quad(
    v(l - 0.149, -d - 0.181, h),
    v(r + 0.149, -d - 0.181, h),
    v(r + 0.149, 0.06, h + 0.464),
    v(l - 0.149, 0.06, h + 0.464),
    slate,
  );
  for (let x = l - 0.08; x < r; x += 0.359)
    rod(v(x, -d - 0.18, h + 0.017), v(x, 0.039, h + 0.478), 0.016, lead, 5);
  for (const x of [l + 0.1, r - 0.1]) {
    tri(v(x, -d - 0.178, h), v(x, 0.027, h), v(x, 0.027, h + 0.455), cap);
  }
  if (deep) {
    for (let step = 0; step < 2; step++)
      B(l + 0.296, -d - 0.56 + 0.273 * step, 0.141, l + 1.57, -d + 0.02, 0.25 + 0.098 * step, stone);
    if (r - l > 2.46) {
      B(l + 1.67, -d, 0.998, r - 0.13, -d + 0.078, 1.077, trim);
      for (let x = l + 1.72; x < r - 0.174; x += 0.163) B(x, -d, 0.456, x + 0.034, -d + 0.045, 1.005, trim);
    }
  }
}
export function low(w, q, sill, front, j) {
  const { wall: m, kind: k, name, h, oid, levels, roof } = q;
  const twin = k === 'gables' || k === 'bay',
    fire = name.includes('Fire Station'),
    library = name.includes('Public Library'),
    kerr = name.includes('Kerr Hall'),
    shop = k === 'lintel',
    ironwork = k === 'lane',
    industrial = k === 'works' || k === 'service';
  const cap = kerr ? cream : library ? stone : fire ? chalk : [stone, cream, linen, concrete][oid % 4],
    joinery = [iron, oak, fern, bronze, wine][oid % 5];
  const n =
    levels || Math.max(1, Math.round((h - (fire ? 0.97 : 0.35)) / (twin ? 2.96 : industrial ? 4.4 : 3.36)));
  const pitch = fire || kerr || industrial || shop
    ? w / Math.max(1, Math.round(w / (fire ? 4.56 : kerr ? 3.64 : industrial ? 4.8 : 3.43)))
    : bayPitch(w, oid);
  const bays = Math.round(w / pitch),
    entrance = twin ? (oid % 2 ? 0 : bays - 1) : Math.floor((bays - 1) / 2);
  const base = n === 1 ? h - 0.31 : Math.min(h * 0.56, (h - 0.3) / n + (fire ? 0.93 : shop ? 0.64 : 0.22)),
    dy = (h - 0.3 - base) / Math.max(1, n - 1);
  panel(0, w, 0, -2, 0.25, m);
  const trim = w > 3.4 && front;
  for (let f = 0; f < n; f++) {
    const z = f ? base + (f - 1) * dy : 0.24,
      t = f ? base + f * dy : base;
    if (t < sill + 0.6 || t - z < 1.52) {
      panel(0, w, 0, z, t, m);
      continue;
    }
    const foot = !f && front,
      large = foot && (shop || kerr || industrial),
      u = z + (large ? 0.18 : twin ? 0.64 : 0.55),
      top = t - (large ? 0.4 : 0.42);
    for (let i = 0; i < bays; i++) {
      const a = i * pitch,
        b = a + pitch,
        x = (a + b) * 0.5;
      const d = Math.min(
          pitch * (large ? 0.082 : kerr ? 0.112 : industrial ? 0.22 : twin ? 0.191 : 0.173),
          0.634,
        ),
        l = a + d,
        r = b - d;
      const entry = foot && i === entrance && pitch > 1.42;
      panel(a, l, 0, z, t, m);
      panel(r, b, 0, z, t, m);
      panel(l, r, 0, top, t, m);
      if (trim && f === 0 && t > 2.94 && (fire || (industrial && i === 0))) {
        garage(l, r, top, fire);
        continue;
      }
      if (entry && top > 2.35) {
        if (twin || ironwork) stoop(l, r, top, joinery, cap);
        else {
          panel(l, r, 1.79, 0.19, top, bronze);
          for (const X of [l, r]) face(v(X, 0, 0.19), Y.scale(1.78), Z.scale(top - 0.19), m);
          door(x, 0.242, 0.21, r - l, Math.min(2.42, top - 0.21), joinery);
          if (top > 2.64) panel(l, r, 0.242, 2.63, top, glazing());
          if (top > 2.86) canopy(l - 0.13, r + 0.13, 0.11, 2.77, 1.06, iron);
        }
        continue;
      }
      panel(l, r, 0, z, u, m);
      if (industrial && i % 3 === 2 && t - z > 2.1) {
        grille(l, r, 0.013, u, top);
        continue;
      }
      const bow = front && twin && i !== entrance && pitch > 2.1 && f < 2 && i === (entrance ? 0 : bays - 1);
      if (bow) oriel(x, 0.02, u, top, (r - l) * 0.5, 0.52, cap);
      else if (front && f < 2)
        pane(
          l,
          r,
          u,
          top,
          kerr ? 3 : shop || library ? 2 : twin ? 1 : 2,
          joinery,
          0,
          oid + i,
          1.28,
          twin ? 0.55 : 0.71,
        );
      else {
        panel(l, r, 0.916, u, top, lead);
        panel(l, r, 0.156, u, top, glazing());
        for (const a of [l, r]) face(v(a, 0, u), Y.scale(0.92), Z.scale(top - u), m);
        face(v(l, 0, u), X.scale(r - l), Y.scale(0.92), cap);
        face(v(l, 0, top), Y.scale(0.92), X.scale(r - l), m);
        panel(x - 0.033, x + 0.033, 0.081, u, top, joinery);
        panel(l, r, 0.073, u + (top - u) * 0.64, u + (top - u) * 0.64 + 0.057, joinery);
      }
      if (front || w > 3.7) B(l - 0.068, -0.117, u - 0.097, r + 0.068, 0.085, u + 0.01, cap);
      if (front && library && top - u > 1.3)
        arch(x, -0.097, top - (r - l) * 0.45, (r - l) * 0.485, 0.147, 0.13, cap, 11);
      else if (front && (!shop || f)) B(l - 0.061, -0.096, top, r + 0.061, 0.063, top + 0.158, cap);
      if (foot && large && !industrial) B(l + 0.09, 0.49, 0.53, r - 0.095, 1.1, 0.83, oak);
    }
    if (kerr || trim || (!f && n > 1)) B(0, -0.077, t - 0.13, w, 0.025, t - 0.017, cap);
  }
  panel(0, w, 0, h - 0.3, h, m);
  if (trim) {
    B(0, -0.245, h - 0.269, w, 0.074, h - 0.13, cap);
    if (twin || k === 'civic') {
      for (let x = 0.21; x < w - 0.14; x += 0.538)
        B(x - 0.061, -0.214, h - 0.448, x + 0.061, 0.025, h - 0.23, cap);
      if (k === 'gables') {
        const double = w > 8.4,
          end = Math.min(w - 0.11, double ? w * 0.481 : Math.max(2.73, w * 0.65));
        if (entrance === 0 && !double) gable(w - end, w - 0.11, h - 0.055, roof[2], m, cap);
        else gable(0.11, end, h - 0.055, roof[2], m, cap);
        if (double) gable(w - end, w - 0.11, h - 0.055, roof[2], m, cap);
        if (base > 3.025 && w > 3.6) {
          const wide = roof[2] > 2.65,
            run = Math.min(w - 0.16, wide ? pitch * 1.82 : pitch);
          verandah(
            entrance === 0 ? 0.08 : w - 0.08 - run,
            entrance === 0 ? 0.08 + run : w - 0.08,
            base - 0.223,
            cap,
            joinery,
            wide,
            samPorches.has(oid),
          );
        }
      }
      if (k === 'bay' && base > 3.12)
        verandah(pitch * entrance + 0.045, pitch * (entrance + 1) - 0.045, base - 0.28, cap, joinery, false);
    }
  } else if (w > 4.4 && sill <= 0.3) {
    const x = 0.11;
    rod(v(x, -0.087, 0.43), v(x, -0.087, h - 0.18), 0.057, zinc, 6);
    rod(v(x, -0.087, 0.43), v(x, -0.37, 0.254), 0.055, lead, 6);
    for (let z = 1.56; z < h - 0.42; z += 3.17) B(0.038, -0.168, z, 0.179, 0.016, z + 0.069, iron);
    if (ironwork && w > 6 && n > 1) {
      for (let f = 1; f < n; f++) {
        const t = base + (f - 1) * dy;
        B(0.47, -0.89, t - 0.116, 3.23, 0.08, t, iron);
        B(0.47, -0.907, t + 0.938, 3.23, -0.863, t + 1.01, lead);
        for (let x = 0.53; x < 3.24; x += 0.249) B(x, -0.89, t, x + 0.027, -0.865, t + 1, iron);
        for (const x of [0.51, 1.19]) B(x, -1.009, t - dy, x + 0.04, -0.95, t + 1, lead);
        for (let z = t - dy; z < t; z += 0.279) B(0.51, -1.009, z, 1.23, -0.96, z + 0.039, iron);
      }
    }
  }
}
