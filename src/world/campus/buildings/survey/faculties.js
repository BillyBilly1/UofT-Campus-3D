// Campus photographs and game camera poses in docs/facade-sources.json.
import { M } from '../../../../engine/geometry/context.js';
import { Front } from '../context-skin.js';
import { rod } from '../../core/geometry.js';
import { bronze, precast, aluminium, reveal, limestone } from '../reveals.js';
import { ashlar, black, cap, masonry, shop, zinc } from './components.js';

const slate = new M(0x40454a, 0.32),
  white = new M(0xe1ddd1, 0.0216),
  cream = new M(0xcbb6a0, 0.0216);
const tan = new M(0xad8e65, 0.0215),
  brown = new M(0x935848, 0.0215);

export function continuing(f, z, h, points) {
  const w = f.width;
  // The east end is a double-height glass lantern at 158 St George.
  if (f.n.x > 0.97 && w > 8) {
    shop(f, z, 3.79, [w * 0.72], zinc, 1.51, 0x445651);
    reveal(f, 0, w, 3.79, h - 0.48, {
      frame: aluminium,
      divisions: 6,
      plane: -0.05,
      blind: false,
      transom: 0.45,
      depth: 3.6,
      tint: 0x52706c,
    });
    f.ledge(0, w, h - 0.48, h, -0.16, 0.14, precast);
    f.ledge(w * 0.82, w + 0.06, 0.1, h - 0.15, -0.3, 0.29, ashlar);
    for (const k of [3.8, 5.07, 7.47, 9.96]) f.ledge(0.03, w * 0.82, k, k + 0.095, -0.16, 0.18, aluminium);
    for (let i = 0; i <= 4; i++) {
      const x = (w * i) / 4;
      f.ledge(x - 0.059, x + 0.059, h - 0.48, h - 0.26, -0.18, 2.81, zinc);
    }
    for (let j = 0; j < 17; j++) f.ledge(-0.47, w + 0.46, h - 0.29, h - 0.14, 0.17 * j, 0.17 * j + 0.068, aluminium);
    f.ledge(-0.47, w + 0.46, h - 0.44, h - 0.19, 2.78, 2.91, slate);
    return;
  }
  if (w < 3) return f.panel(0, w, z, h, 0, ashlar);
  masonry(f, z, h, points, ashlar, limestone, 3, Math.round(w / 3.22), 0.64, zinc);
  cap(f, h, precast);
}

export {addison} from '../victoria/addison.js';

export function naylor(f, z, h, points, id) {
  const w = f.width;
  if (id !== 138328 || z > 1 || w < 2) return f.panel(0, w, z, h, 0, ashlar);
  const corner = f.n.x > 0.52 && f.n.y > 0.52;
  const mid = w / 2;
  masonry(
    f,
    z,
    h,
    corner ? [mid] : points,
    ashlar,
    limestone,
    3,
    corner ? 5 : Math.max(1, Math.round(w / 3.23)),
    0.48,
    black,
  );
  for (const k of [0.84, 4.87, 13.96]) f.ledge(0, w, k, k + 0.162, -0.095, 0.156, limestone);
  if (corner) {
    // Dark entrance on the diagonal, with its stone balcony and curved hood.
    for (const s of [-1, 1]) {
      const x = mid + s * 1.49;
      f.ledge(x - 0.24, x + 0.24, 0.18, 4.68, -0.2, 0.38, cream);
      f.ledge(x - 0.31, x + 0.31, 4.19, 4.61, -0.27, 0.54, limestone);
      rod(f.at(x, 4.79, 0.19), f.at(x, 8.72, 0.19), 0.219, limestone, 12);
      f.ledge(x - 0.31, x + 0.31, 8.69, 8.98, -0.21, 0.52, cream);
    }
    f.ledge(mid - 1.99, mid + 1.99, 4.47, 4.83, -0.21, 1.17, limestone);
    for (let i = -7; i <= 7; i++) {
      const u = mid + i * 0.238;
      rod(f.at(u, 4.83, 0.925), f.at(u, 5.53, 0.925), 0.066, cream, 7);
    }
    f.ledge(mid - 1.89, mid + 1.89, 5.53, 5.68, 0.77, 1.11, white);
    f.ledge(mid - 1.92, mid + 1.92, 8.96, 9.23, -0.17, 0.57, limestone);
    const arc = (i) => f.at(mid - 1.9 * Math.cos((i * Math.PI) / 22), 9.21 + 1.04 * Math.sin((i * Math.PI) / 22), 0.42);
    for (let j = 0; j < 22; j++) rod(arc(j), arc(j + 1), 0.116, limestone, 8);
    f.ledge(mid - 0.29, mid + 0.29, 9.46, 10.41, -0.05, 0.6, cream);
  }
  cap(f, h, limestone, 0.35);
}

export function alumni(f, z, h, points, id) {
  const w = f.width;
  // A low connector and two surveys of the same west return overlap.
  // Keep the full-height return and the short segments with doors.
  if ((id === 139167 && w > 3) || (id === 139168 && w > 18 && f.n.x < -0.96)) return;
  if (id === 139170 || w < 2.3) return f.panel(0, w, z, h, 0, precast);
  const bays = Math.max(1, Math.round(w / 4.47));
  masonry(f, z, h, points, white, limestone, 3, bays, 0.49, black);
  for (const k of [1.1, 5.26, h - 0.9]) f.ledge(0, w, k, k + 0.207, -0.23, 0.147, precast);
  for (let i = 1; i < 7; i++) f.panel(0, w, 0.45 + i * 0.68, 0.48 + i * 0.68, 0.012, precast);
  for (const x of [0.21, w - 0.21]) f.ledge(x - 0.17, x + 0.17, 5.4, h - 0.66, -0.12, 0.152, limestone);
  if (w > 8 && h > 14) {
    for (let j = 0; j < bays; j++) {
      const l = (j * w) / bays,
        b = ((j + 1) * w) / bays;
      f.ledge(l, l + 0.42, h, h + 0.66, -0.26, 0.04, white);
      for (let x = l + 0.58; x < b - 0.045; x += 0.23) f.ledge(x, x + 0.065, h, h + 0.61, -0.2, -0.059, limestone);
    }
    f.ledge(0, w, h + 0.54, h + 0.71, -0.3, 0.135, white);
  }
  cap(f, h, limestone);
}

export function exams(f, z, h, points, id) {
  const w = f.width;
  if (id !== 140865 || w < 2.6) return f.panel(0, w, z, h, 0, tan);
  if (f.n.x > -0.94) {
    masonry(f, z, h, points, tan, cream, 3, Math.max(1, Math.round(w / 3)), 0.59, black);
    return cap(f, h, tan);
  }
  // The old factory on McCaul has a deliberately wide entrance bay and
  // uninterrupted vertical strips to either side of the metal canopy.
  const x = points[0];
  function factory(a, b) {
    let count = Math.max(1, Math.round((b - a) / 2.61)),
      p = (b - a) / count;
    for (let i = 0; i < count; i++) {
      const u = a + i * p;
      f.ledge(u, u + 0.34 * p, z, h + 0.12, -0.38, 0.18, tan);
      f.ledge(u, u + 0.34 * p, 0.59, 0.82, -0.21, 0.25, cream);
      const l = u + 0.34 * p,
        r = u + p;
      f.panel(l, r, z, 1.06, 0, tan);
      for (const [s, t] of [
        [1.06, 5.33],
        [6.09, 8.57],
        [9.29, 11.9],
      ]) {
        reveal(f, l, r, s, t, { frame: slate, transom: 0.74, plane: -0.165, tint: 0x274059 });
        f.panel(l, r, t, t === 11.9 ? h : t === 8.57 ? 9.29 : 6.09, 0, tan);
      }
    }
  }
  if (x !== undefined) {
    const a = x - 3.38,
      b = x + 3.38;
    factory(0, a);
    factory(b, w);
    for (const [lo, hi] of [
      [4.38, 5.88],
      [8.41, 9.24],
      [11.77, h],
    ])
      f.panel(a + 0.49, b - 0.49, lo, hi, 0, tan);
    // The entry occupies the gap between the two piers.
    f.ledge(a, a + 0.49, z, h, -0.28, 0.24, tan);
    f.ledge(b - 0.49, b, z, h, -0.28, 0.24, tan);
    shop(new Front(f.at(a + 0.49, 0), f.at(b - 0.49, 0)), z, 4.38, [2.89], slate, 1.27);
    f.ledge(a + 0.38, b - 0.38, 4.16, 4.48, -0.21, 1.53, black);
    for (const k of [5.88, 9.24])
      reveal(f, a + 0.49, b - 0.49, k, k + 2.53, { frame: slate, divisions: 5, transom: 0.74, tint: 0x244660 });
  } else factory(0, w);
  cap(f, h, tan);
}
