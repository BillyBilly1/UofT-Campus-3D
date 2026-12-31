// Exterior at -Y. Following the springline all the way through the wall
// keeps the arch legible from the sidewalk, even in a very oblique view.
import {
  B,
  v,
  quad,
  tri,
  panel,
  rod,
  face,
  X,
  Y,
  Z,
  glazing,
  stone,
  iron,
  brass,
  bronze,
  ash,
  oak,
} from '../buildings/bloor-central/fittings.js';

export function fanlight(x, r, z, rise, ceiling, wall, trim, depth = 0.53, spokes = 5) {
  const count = Math.max(12, spokes * 3),
    head = z + rise;
  const point = (i, y, inset = 0) => {
    const t = (i * Math.PI) / count;
    return v(x - (r - inset) * Math.cos(t), y, z + (rise - inset) * Math.sin(t));
  };
  const centre = v(x, depth + 0.026, z - 0.012);
  for (let i = 0; i < count; i++) {
    const a = point(i, 0),
      b = point(i + 1, 0),
      c = point(i, depth),
      d = point(i + 1, depth);
    quad(a, b, v(b.x, 0, ceiling), v(a.x, 0, ceiling), wall);
    // The closed back is 310 mm behind the glazing rebate. Taking the
    // curved reveal only to the front of the glass exposed sky above it
    // when looking up from the steps. Keep the trim facing the street.
    quad(a, point(i, depth + 0.311), point(i + 1, depth + 0.311), b, stone);
    quad(d, c, point(i, depth, 0.045), point(i + 1, depth, 0.045), trim);
    tri(centre, point(i + 1, depth + 0.026), point(i, depth + 0.026), glazing(-7));
  }
  panel(x - r, x + r, depth + 0.31, z - 0.066, head + 0.01, iron);
  B(x - r - 0.028, depth - 0.055, z - 0.053, x + r + 0.028, depth + 0.316, z + 0.024, trim);
  for (let i = 1; i < spokes; i++)
    rod(v(x, depth - 0.018, z), point((i * count) / spokes, depth - 0.018, 0.027), 0.017, trim, 4);
}
// A rolled stone moulding around a round-headed field. Adjacent faces
// share each half ellipse without the end caps of a chain of cylinders.
export function hood(x, y, z, r, rise, sections, n = 16) {
  const q = (i, d) =>
    v(
      x + (r + d[0]) * Math.cos((i * Math.PI) / n),
      y - d[1],
      z + (rise + d[0]) * Math.sin((i * Math.PI) / n),
    );
  for (let i = 0; i < n; i++)
    for (let j = 1; j < sections.length; j++) {
      const a = sections[j - 1],
        b = sections[j];
      quad(q(i, a), q(i, b), q(i + 1, b), q(i + 1, a), b[2]);
    }
}
export function quoin(a, b, y, z, h, m, rows, relief = 0.105) {
  const step = (h - z) / rows;
  for (let i = 0; i < rows; i++) {
    const c = z + step * i,
      d = c + step - 0.012;
    B(a, y - relief, c, b, y + 0.055, d, m);
    panel(a + 0.013, b - 0.013, y - relief - 0.009, c + 0.019, d - 0.018, m);
  }
}
// Two wood leaves with raised lower panel pairs, transoms, a centre stop
// and jamb returns. The space behind the glass is separate from the doors.
export function pairDoors(x, w, z, h, y, paint, trim, hardware = brass, clear = false) {
  const l = x - w / 2,
    r = x + w / 2;
  for (const a of [l, r]) {
    if (a === l) face(v(l, 0, z), Y.scale(y + 1.74), Z.scale(h), stone);
    else face(v(r, 0, z), Z.scale(h), Y.scale(y + 1.74), stone);
    B(a - 0.051, y - 0.092, z, a + 0.051, y + 0.078, z + h, trim);
  }
  face(v(l, 0, z), X.scale(w), Y.scale(y + 1.74), ash);
  face(v(l, 0, z + h), Y.scale(y + 1.74), X.scale(w), iron);
  panel(l, r, y + 1.74, z, z + h, bronze);
  if(!clear) B(l, y + 1.15, z + 0.712, r, y + 1.62, z + 0.853, oak);
  for (const i of [-1, 1]) {
    const a = x + i * w * 0.25,
      s = w * 0.25 - 0.032;
    B(a - s, y - 0.004, z, a + s, y + 0.054, z + 0.835, paint);
    for (const j of [-1, 1]) {
      const p = a + j * s * 0.426;
      B(p - 0.354 * s, y - 0.019, z + 0.166, p + 0.354 * s, y - 0.001, z + 0.714, trim);
      B(p - 0.306 * s, y - 0.032, z + 0.201, p + 0.306 * s, y - 0.017, z + 0.679, paint);
    }
    const end = a + i * s;
    B(end - 0.047, y - 0.033, z + 0.774, end + 0.047, y + 0.068, z + h, paint);
    for (const b of [z + 0.78, z + h * 0.805, z + h - 0.073])
      B(a - s, y - 0.039, b, a + s, y + 0.058, b + 0.078, paint);
    panel(a - s, a + s, y + 0.033, z + 0.82, z + h - 0.06, glazing(-7));
    panel(a - 0.019, a + 0.019, y - 0.005, z + 0.819, z + h - 0.051, trim);
    const u = x + i * 0.146;
    for (const t of [0.874, 1.194])
      B(u - 0.029, y - 0.138, z + t, u + 0.029, y - 0.003, z + t + 0.029, hardware);
    rod(v(u, y - 0.129, z + 0.86), v(u, y - 0.129, z + 1.241), 0.022, hardware, 6);
    B(a - s + 0.071, y - 0.027, z + 0.032, a + s - 0.071, y - 0.012, z + 0.112, hardware);
  }
  // Close the 64 mm gap between the kick panels. A full-height
  // meeting stile also replaces the two overlapping transom jambs.
  B(x - 0.072, y - 0.038, z + 0.016, x + 0.072, y + 0.069, z + h, paint);
  B(x - 0.018, y - 0.055, z + 0.026, x + 0.018, y - 0.027, z + h - 0.017, trim);
  B(l, y - 0.103, z - 0.018, r, y + 0.102, z + 0.028, bronze);
}
export function coursedPlinth(l, r, y, z, h, m, rows = 3, pitch = 0.96) {
  const dy = (h - z) / rows;
  for (let j = 0; j < rows; j++) {
    const start = l - (j % 2) * pitch * 0.5,
      t = z + j * dy,
      top = t + dy - 0.013;
    for (let a = start; a < r; a += pitch) {
      const left = Math.max(l, a + 0.01),
        right = Math.min(r, a + pitch - 0.007);
      if (right - left < 0.057) continue;
      const f = y - 0.024 - (j % 2 ? 0.014 : 0);
      panel(left, right, f, t, top, m);
      face(v(left, f, top), X.scale(right - left), Y.scale(y - f + 0.02), m);
      face(v(right, f, t), Y.scale(y - f + 0.02), Z.scale(top - t), m);
    }
  }
}
export function bracket(x, y, h, w, d, m) {
  const profile = [
    [0.016, 0.036],
    [d, 0.036],
    [d, -0.046],
    [d * 0.71, -0.098],
    [d * 0.47, -0.221],
    [d * 0.27, -0.278],
    [0, -0.278],
  ];
  const pt = (i, s) => v(x + (s * w) / 2, y - profile[i][0], h + profile[i][1]);
  for (let j = 1; j < profile.length; j++) {
    quad(pt(j - 1, -1), pt(j, -1), pt(j, 1), pt(j - 1, 1), m);
    if (j > 1) for (const s of [-1, 1]) tri(pt(0, s), pt(j - 1, s), pt(j, s), m);
  }
}
// Continuous apron under a glazed canted bay. Use the same arrises as
// the three faces in Charles Street's oriel. Returns run down to the sill.
export function apron(x, r, depth, lo, hi, m, trim) {
  if (hi - lo < 0.055) return;
  const q = [
    [-r, 0],
    [-r * 0.69, -depth],
    [r * 0.69, -depth],
    [r, 0],
  ];
  for (let i = 0; i < 3; i++) {
    const p = (n, h, dy = 0) => v(x + q[n][0], q[n][1] + dy, h);
    quad(p(i, lo), p(i + 1, lo), p(i + 1, hi), p(i, hi), m);
    quad(
      p(i, hi - 0.043, -0.037),
      p(i + 1, hi - 0.043, -0.037),
      p(i + 1, hi, -0.037),
      p(i, hi, -0.037),
      trim,
    );
    quad(p(i, hi, -0.037), p(i + 1, hi, -0.037), p(i + 1, hi), p(i, hi), trim);
  }
  if (hi - lo > 0.379) {
    const a = x - r * 0.587,
      b = x + r * 0.587;
    for (const y of [lo + 0.081, hi - 0.118]) panel(a, b, -depth - 0.019, y, y + 0.044, trim);
    for (const t of [a, b - 0.043]) panel(t, t + 0.043, -depth - 0.019, lo + 0.083, hi - 0.102, trim);
  }
}
