// 10 Walker Avenue. One stepped city polygon may contain four to nine
// separate townhouse titles. Source views and limitations in yonge-returns.md.
// Keep the old section IDs for camera comparisons.
import {
  v,
  B,
  M,
  X,
  Y,
  Z,
  panel,
  face,
  quad,
  rod,
  place,
  pane,
  slate,
  zinc,
  lead,
  iron,
  oak,
  stone,
  lamp,
  clay,
} from '../axis-north/fabric.js';

const rows = new Map([
  [355244, [101, 105, 19, 15]],
  [355315, [106, 109, 5, 3]],
  [355318, [110, 113, 16, 14]],
  [355317, [114, 117, 5, 3]],
  [358637, [118, 125, -1, -1]],
  [355203, [126, 134, -1, -1]],
]);
const brick = new M(0xb17156, 0.0215),
  rose = new M(0xa9654f, 0.0215),
  coal = new M(0x392f2e, 0.31);
const moss = new M(0x506032, 0.023),
  laurel = new M(0x697b40, 0.023);
export function walker(oid) {
  return rows.has(oid);
}
function brickCore(w, h, m) {
  const r = Math.min(1.12, w * 0.213),
    x = w - r - 0.35;
  const pt = (angle, z) => v(x + r * Math.sin(angle), 0.113 - r * 0.81 * Math.cos(angle), z);
  for (let i = 0; i < 24; i++) {
    const a = (i * Math.PI) / 12,
      b = ((i + 1) * Math.PI) / 12;
    quad(pt(a, 0.095), pt(b, 0.095), pt(b, h + 0.342), pt(a, h + 0.342), m);
    quad(pt(a, h + 0.31), pt(b, h + 0.31), pt(b, h + 0.46), pt(a, h + 0.46), coal);
    const center = v(x, 0.113, h + 0.453);
    quad(center, pt(a, h + 0.453), pt(b, h + 0.453), center, lead);
  }
}
function glass(l, r, z, t, num, depth = 0.12, divider = 0) {
  pane(l, r, z, t, num, coal, depth, Math.floor(l * 31 + t), 1.9, divider);
  for (const x of [l, r]) B(x - 0.049, -0.062, z - 0.029, x + 0.049, depth + 0.1, t + 0.061, coal);
  B(l - 0.089, -0.105, z - 0.061, r + 0.075, depth + 0.07, z + 0.016, zinc);
  B(l - 0.035, -0.051, t - 0.029, r + 0.035, depth + 0.125, t + 0.084, coal);
}
function recess(a, b, h) {
  const d = 0.892;
  face(v(a, -0.06, 0.283), X.scale(b - a), Y.scale(d + 0.1), stone);
  face(v(a, -0.053, h), Y.scale(d + 0.1), X.scale(b - a), oak);
  for (const x of [a, b]) face(v(x, -0.019, 0.269), Y.scale(d + 0.057), Z.scale(h - 0.269), brick);
  panel(a, b, d, 0.239, h, coal);
  const c = (a + b) * 0.5;
  B(c - 0.477, d - 0.061, 0.298, c + 0.477, d, 2.493, oak);
  for (let j = 0; j < 12; j++)
    B(c - 0.452, d - 0.078, 0.38 + j * 0.169, c + 0.452, d - 0.052, 0.394 + j * 0.169, coal);
  rod(v(c + 0.367, d - 0.136, 1.136), v(c + 0.367, d - 0.136, 1.611), 0.027, zinc, 6);
  for (const x of [a + 0.13, b - 0.13]) {
    B(x - 0.065, d - 0.121, 1.976, x + 0.065, d, 2.291, iron);
    B(x - 0.049, d - 0.142, 2.02, x + 0.049, d - 0.116, 2.199, lamp);
  }
}
function south(w, h, m) {
  // Deep narrow light next to a wide, low steel framed opening.
  const a = w * 0.31,
    b = w * 0.89,
    edge = 0.196,
    slit = 0.914;
  panel(0, edge, 0, -1.7, h, m);
  panel(edge, slit, 0, -1.7, 0.543, m);
  glass(edge, slit, 0.543, h - 0.463, 1, 0.079, 0.505);
  panel(edge, slit, 0, h - 0.463, h, m);
  panel(slit, a, 0, -1.7, h, m);
  panel(b, w, 0, -1.7, h, m);
  panel(a, b, 0, -1.7, 0.74, m);
  glass(a, b, 0.74, h * 0.42, 3, 0.242);
  panel(a, b, 0, h * 0.42, h * 0.598, m);
  glass(a, b, h * 0.598, h - 0.646, 4, 0.216, 0.4);
  panel(a, b, 0, h - 0.646, h, m);
  // Lean-to below the ribbon light, with flashing and a separate drip edge.
  quad(v(a, -0.868, h * 0.446), v(b, -0.868, h * 0.446), v(b, 0, h * 0.574), v(a, 0, h * 0.574), slate);
  B(a, -0.901, h * 0.446 - 0.086, b, -0.814, h * 0.446 + 0.029, coal);
  for (let x = a; x < b; x += 0.387) rod(v(x, -0.873, h * 0.446), v(x, 0, h * 0.574), 0.023, lead, 5);
  B(a, -1.01, 0.21, b, -0.43, 0.526, m);
  const n = Math.ceil((b - a) / 0.38);
  for (let i = 0; i < n; i++) {
    const left = a + ((b - a) * i) / n;
    B(
      left,
      -0.962,
      0.499,
      left + (b - a) / n - 0.004,
      -0.487,
      1.13 + 0.11 * Math.sin(i * 8.06),
      i % 3 ? moss : laurel,
    );
  }
}
function parapet(w, h, m) {
  // The rising edge is confined to the brick end wall. Keep the recessed
  // membrane, rather than putting another gable over the whole block.
  const low = h + 0.187,
    high = h + 1.96;
  for (const y of [-0.015, 0.298])
    quad(v(0, y, h - 0.099), v(w, y, h - 0.099), v(w, y, high), v(0, y, low), m);
  for (const [x, t] of [
    [0, low],
    [w, high],
  ])
    face(v(x, -0.015, h - 0.05), Y.scale(0.313), Z.scale(t - h + 0.05), m);
  quad(v(-0.04, -0.09, low), v(w + 0.04, -0.09, high), v(w + 0.04, 0.356, high), v(-0.04, 0.356, low), lead);
  rod(v(0, -0.087, low), v(w, -0.087, high), 0.052, coal, 5);
}
export function walkerWall(oid, w, i, h, u) {
  const [first, last, front, end] = rows.get(oid);
  const m = first === 101 || first === 126 ? brick : rose;
  if (w < 1.98 || u < 0) {
    panel(0, w, 0, -1.7, h, m);
    return;
  }
  if (i === front) {
    south(w, h, m);
    return;
  }
  if (i === end) parapet(w, h, m);
  const rear = last > 117;
  if (w > 14) {
    const n = Math.max(2, Math.floor(w / 5));
    for (let j = 0; j < n; j++) place(v((w * j) / n, 0, 0), X, () => bay(w / n, h, j === 1, m, false));
  } else if (rear && w > 5.46) {
    bay(w, h, true, m, true);
  } else bay(w, h, i === end || w > 5.79, m, false);
}
function bay(w, h, entry, m, core) {
  const a = Math.min(w * 0.19, 0.92),
    b = core ? w * 0.61 : w - a;
  const base = h * 0.452;
  panel(0, w, 0, -1.7, 0.269, m);
  panel(0, a, 0, 0.269, h, m);
  panel(b, w, 0, 0.269, h, m);
  if (entry && b - a > 1.36) recess(a, b, base);
  else {
    panel(a, b, 0, 0.269, 1.036, m);
    glass(a, b, 1.036, base - 0.12, w > 4 ? 3 : 2, 0.088);
    panel(a, b, 0, base - 0.12, base, m);
  }
  const sill = core ? h * 0.679 : h * 0.591;
  panel(a, b, 0, base, sill, m);
  glass(a, b, sill, h - 0.634, Math.ceil((b - a) / 1.322), 0.098, core ? 0 : 0.43);
  panel(a, b, 0, h - 0.634, h, m);
  if (core) brickCore(w, h, m);
}
export function walkerRoof(q) {
  const [x, y, r] = q.roof,
    h = q.h;
  const d = Math.min(r * 0.6, 2.81);
  place(v(x, y, h), v(0.974, -0.226), () => {
    B(-d, -d, 0.012, d, d, 0.076, lead);
    for (let j = 0; j < 3; j++) {
      const x = -d + 0.27 + j * 0.434;
      B(x, -d + 0.4, 0.071, x + 0.411, d - 0.2, 0.116, stone);
    }
    B(0.256, -0.887, 0.055, 0.93, -0.314, 0.977, brick);
    B(0.194, -0.928, 0.962, 0.989, -0.255, 1.11, stone);
    for (const x of [0.434, 0.754]) rod(v(x, -0.59, 1.06), v(x, -0.59, 1.45), 0.105, clay, 7);
    B(0.12, 0.224, 0.074, 0.86 * d, 0.712 * d, 0.29, coal);
    B(0.15, 0.24, 0.291, 0.86 * d - 0.04, 0.712 * d - 0.04, 0.323, zinc);
  });
}
