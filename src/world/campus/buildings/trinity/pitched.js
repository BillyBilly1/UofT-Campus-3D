// Slate pitches around the Trinity quadrangle. Work in a local frame on
// each eave, +Y uphill. Every dormer and its hole share a centre and the
// same fall. This keeps the lower lights clear even on the steep north pitch.
import {
  B,
  v,
  X,
  Y,
  Z,
  place,
  rod,
  quad,
  M,
  windowBay,
  opening,
  slate,
  lead,
  bed,
  copper,
  patina,
  iron,
  ash,
  sides,
} from './stone.js';
import { slatePlane } from './skyline.js';
import { tri } from '../botany.js';

const lightSlate = new M(0x687379, slate.g);
const roofZinc = new M(0x546568, 0.33);
const verdigris = new M(0x558d83, 0.402);
const drip = new M(0x224948, 0.433);
const inset = 0.652;
const halfHole = 0.873;
const throat = 1.748;

function sash(x, fall, i) {
  // The sill is bedded in the slope. Cheek and ridge flashings finish
  // at the separate intersections of the little hip with the main roof.
  const cut = inset * fall;
  place(v(x, inset, cut), X, () => {
    const low = 1.479,
      top = 2.064;
    const eave = low / fall,
      ridge = top / fall;
    B(-0.969, -0.106, -0.053, 0.969, 0.903, 0.131, patina);
    B(-0.908, 0.876, 0.086, 0.908, 1.119, low, lead);
    B(-0.964, 0.038, low - 0.048, 0.964, eave + 0.024, low, drip);
    windowBay(opening(0, 0.785, 0.17, 1.31, 3, 'small'), i + 51, 0.851);
    for (const dx of [-0.52, 0, 0.52]) {
      for (const z of [0.445, 0.739, 1.02]) B(dx - 0.222, 0.122, z, dx + 0.222, 0.143, z + 0.016, lead);
      B(dx - 0.009, 0.121, 0.196, dx + 0.009, 0.142, 1.289, lead);
    }
    // Broad lead apron below the sill, including rolled lip and raised
    // standing seams. Its foot follows the water line on the slates.
    quad(
      v(-0.997, -0.479, -fall * 0.479 + 0.018),
      v(0.997, -0.479, -fall * 0.479 + 0.018),
      v(0.997, -0.101, 0.046),
      v(-0.997, -0.101, 0.046),
      roofZinc,
    );
    for (const dx of [-0.979, -0.32, 0.32, 0.979])
      rod(v(dx, -0.477, -fall * 0.479 + 0.028), v(dx, -0.107, 0.053), 0.013, patina, 5);
    rod(v(-0.997, -0.479, -fall * 0.479 + 0.021), v(0.997, -0.479, -fall * 0.479 + 0.021), 0.017, drip, 5);
    const apex = v(0, 0.479, top),
      last = v(0, ridge + 0.033, top);
    const edge = (s) => v(s * 1.037, -0.149, low);
    tri(edge(-1), edge(1), apex, lightSlate);
    B(-1.037, -0.164, low - 0.041, 1.037, -0.067, low + 0.005, verdigris);
    rod(apex, last, 0.038, patina, 6);
    for (const s of sides) {
      const a = edge(s),
        b = v(s * 1.037, eave + 0.02, low);
      const side = s * 0.94;
      // Three overlapping sheets down each splayed cheek, culminating
      // at the lead valley. The slope cuts the last strip to a triangle.
      for (let j = 0; j < 3; j++) {
        const t = (eave * j) / 3,
          u = (eave * (j + 1)) / 3;
        const l = v(side, t, t * fall - 0.026),
          r = v(side, u, u * fall - 0.026);
        const A = v(side, t, low),
          D = v(side, u, low);
        const m = (j + i) % 3 === 0 ? verdigris : patina;
        if (s > 0) quad(l, r, D, A, m);
        else quad(A, D, r, l, m);
        if (j > 0) rod(l, A, 0.023, verdigris, 5);
      }
      B(s * 0.803, -0.023, 0.125, side, 0.91, low, patina);
      rod(v(side, -0.103, -0.103 * fall + 0.034), v(side, eave, low + 0.034), 0.052, drip, 5);
      rod(v(s * 0.98, -0.133, -0.133 * fall + 0.035), v(s * 0.98, eave, low + 0.023), 0.021, verdigris, 6);
      slatePlane(a, apex, last, b);
      rod(a, b, 0.031, verdigris, 6);
      rod(a, apex, 0.037, patina, 6);
      rod(b, last, 0.052, patina, 5);
    }
  });
}

// The two long faces are turned in opposite directions. X is the
// distance along the eave. The optional hip lengths may be zero.
export function pitch(w, r, h, hipL, hipR, centres, lined = false) {
  const fall = h / r;
  const left = (y) => (hipL * y) / r,
    right = (y) => w - (hipR * y) / r;
  const p = (x, y, z = 0) => v(x, y, fall * y + z);
  const centresInOrder = [...centres].sort((a, b) => a - b);
  const boundary = [0, inset - 0.065, throat, r];
  if (lined) for (let j = 1; j < 26; j++) boundary.push((j * r) / 26);
  boundary.sort((a, b) => a - b);
  for (let i = 1; i < boundary.length; i++) {
    const y = boundary[i - 1],
      t = boundary[i];
    const m = lined && Math.round((y / r) * 26) % 4 === 1 ? lightSlate : slate;
    // Leave a window-sized hole just under each sill. Divide the stone
    // courses at the same jambs, including the thin exposed butt ends.
    function strip(a, b, c, d) {
      if (b - a < 0.002 || d - c < 0.002) throw new Error('Trinity dormer crosses a hip or another light');
      quad(p(a, y), p(b, y), p(d, t), p(c, t), m);
      if (lined && Math.abs((y / r) * 26 - Math.round((y / r) * 26)) < 0.0001)
        rod(p(a, y), p(b, y), 0.014, lead, 4);
    }
    let a = left(y),
      c = left(t);
    if (y >= inset - 0.065 && t <= throat) {
      for (const x of centresInOrder) {
        strip(a, x - halfHole, c, x - halfHole);
        a = c = x + halfHole;
      }
    }
    strip(a, right(y), c, right(t));
  }
  for (const [i, x] of centresInOrder.entries()) sash(x, fall, Math.round(w * 211) + i * 13);
  // Fold the apron back under the eave. At the court the copper rain
  // channels are visible from both the ground and the opposite roofs.
  B(0, -0.083, -0.182, w, 0.286, -0.036, drip);
  B(0, -0.126, -0.096, w, 0.177, -0.018, patina);
  rod(v(0, -0.094, -0.004), v(w, -0.094, -0.004), 0.042, copper, 7);
  for (let j = 0.641; j < w - 0.16; j += 1.625) B(j - 0.021, -0.159, -0.164, j + 0.021, 0.043, 0.013, lead);
}

export function hip(cx, cy, axis, w, d, z, top, end, near = [], far = []) {
  const r = d / 2,
    h = top - z;
  const u = axis.x === 1 ? cx : cy;
  place(v(cx, cy, z), axis, () => {
    const half = w / 2;
    place(v(-half, -r), X, () =>
      pitch(
        w,
        r,
        h,
        end,
        end,
        near.map((x) => x - u + half),
      ),
    );
    place(v(half, r), X.scale(-1), () =>
      pitch(
        w,
        r,
        h,
        end,
        end,
        far.map((x) => u + half - x),
      ),
    );
    B(-half, -r, -0.197, half, r, -0.003, lead);
    for (const s of sides) {
      const a = v(s * half, -r),
        b = v(s * half, r),
        head = v(s * (half - end), 0, h);
      if (end > 0) {
        if (s > 0) tri(a, b, head, slate);
        else tri(b, a, head, slate);
      } else {
        // Vertical verges of the hall are stone backed.
        if (s > 0) tri(a, b, head, bed);
        else tri(b, a, head, bed);
      }
      for (const p of [a, b]) rod(p, head, 0.073, patina, 6);
      rod(a, b, 0.071, copper, 6);
    }
    const l = half - end;
    rod(v(-l, 0, h), v(l, 0, h), 0.105, patina, 8);
    for (let j = -l + 0.392; j < l - 0.117; j += 1.027) rod(v(j, 0, h), v(j + 0.043, 0, h), 0.117, verdigris, 7);
  });
}
