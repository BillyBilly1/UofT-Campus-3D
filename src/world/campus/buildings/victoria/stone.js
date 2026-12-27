// Victoria College, Old Vic. A facade is drawn left to right looking
// towards +Y. Negative Y is the air outside. Masonry ends at each jamb.
import {
  M,
  v,
  B,
  tri,
  quad,
  rod,
  pair,
  X,
  Y,
  Z,
  face,
  glazing,
  upperPane,
  span,
  panel,
  slate,
  lead,
} from '../bloor/detail.js';
import { pole, ring } from '../../core/geometry.js';
import { Dice } from '../design.js';
export { M, v, B, tri, quad, rod, pair, X, Y, Z, face, span, panel, slate, lead, pole, ring };
export const rock = new M(0x875547, 0.0216),
  buff = new M(0xbfac94, 0.0216),
  red = new M(0x835044, 0.0212),
  edge = new M(0xa16d5a, 0.0212),
  shadow = new M(0x533734, 0.0212),
  relief = new M(0xcfb590, 0.0212),
  glass = glazing(upperPane),
  frame = new M(0x473e37, 0.38),
  ink = new M(0x292421, 0.18),
  tile = new M(0xae5438, 0.24),
  patina = new M(0x528375, 0.39);

const field = [0xbba78f, 0xb19d87, 0xc4b39b, 0xbdae93, 0xcdbaa1, 0xbca78e].map((col) => new M(col, 0.0212));
const courses = [0x845246, 0x89584b, 0x8e5c4e, 0x805247, 0x83554b].map((col) => new M(col, 0.0212));
// Broken courses of pale rock-faced masonry and more regular lower
// sandstone. The shallow top and right returns catch the raking light.
export function stone(a, b, low, high, m = buff, detail = true) {
  if (b - a < 0.01 || high - low < 0.01) return;
  panel(a, b, 0, low, high, m);
  if (!detail || b - a < 0.44 || high - low < 0.18) return;
  const warm = m === rock,
    options = warm ? courses : field;
  let state = new Dice((45671 + 31 * Math.round(b * 100) + Math.round(low * 517)) >>> 0);
  const dz = warm ? 0.415 : 0.307;
  for (let z = Math.floor(low / dz) * dz; z < high - 0.009; z += dz) {
    const z0 = Math.max(z, low) + 0.009,
      z1 = Math.min(high, z + dz) - 0.009;
    if (z1 - z0 < 0.059) continue;
    let first = true;
    for (let x = a; x < b - 0.035; ) {
      const end = Math.min(b, x + (first ? state.sample(0.24, 0.95) : state.sample(0.67, 1.29)) * (warm ? 1.19 : 1));
      first = false;
      const l = x + 0.008,
        r = end - 0.008,
        d = state.sample(-0.083, -0.037);
      let p = v(l, d, z0),
        q = v(r, d + 0.008, z0),
        s = v(l, d + 0.01, z1),
        t = v(r, d - 0.005, z1);
      const stone = state.pick(options);
      if (d < -0.067) {
        const mid = v((l + r) * 0.5, d - 0.045, (z0 + z1) * 0.5);
        tri(p, q, mid, stone);
        tri(q, t, mid, stone);
        tri(t, s, mid, stone);
        tri(s, p, mid, stone);
      } else quad(p, q, t, s, stone);
      if (d < -0.043) {
        quad(s, t, v(r, 0.001, z1), v(l, 0.001, z1), m);
        quad(q, v(r, 0.001, z0), v(r, 0.001, z1), t, m);
      }
      x = end;
    }
  }
}

// Each stone is bounded by two radii. The extrados and intrados share
// their edge with the neighboring spandrel and window reveal.
export function arc(x, y, spring, r, rise, width, depth, m = red, n = 18) {
  const point = (i, w, d) =>
    v(x + (r + w) * Math.cos((Math.PI * i) / n), y - d, spring + (rise + w) * Math.sin((Math.PI * i) / n));
  for (let i = 0; i < n; i++) {
    const d = depth + (Math.abs(2 * i + 1 - n) < 2 ? 0.032 : 0);
    if(width>.18){
      const edge=width*.84;
      quad(point(i+.042,edge,d+.021),point(i+.042,width,d+.002),point(i+.966,width,d+.002),point(i+.966,edge,d+.021),m);
      quad(point(i+.042,edge-.024,d+.003),point(i+.042,edge,d+.021),point(i+.966,edge,d+.021),point(i+.966,edge-.024,d+.003),shadow);
    }
    quad(point(i, 0, d), point(i, width, d), point(i + 1, width, d), point(i + 1, 0, d), m);
    quad(point(i, 0, 0), point(i, 0, d), point(i + 1, 0, d), point(i + 1, 0, 0), shadow);
    quad(point(i, width, d), point(i, width, 0), point(i + 1, width, 0), point(i + 1, width, d), m);
    if (width > 0.12)
      quad(
        point(i, 0, d + 0.003),
        point(i, width, d + 0.003),
        point(i + 0.035, width, d + 0.003),
        point(i + 0.035, 0, d + 0.003),
        shadow,
      );
  }
}

export function archHead(x, r, spring, rise, h, mat, back = 0.265, n = 18) {
  const point = (i, y) => v(x + r * Math.cos((i * Math.PI) / n), y, spring + rise * Math.sin((i * Math.PI) / n));
  for (let i = 0; i < n; i++) {
    const a = point(i, 0),
      b = point(i + 1, 0);
    quad(b, a, v(a.x, 0, h), v(b.x, 0, h), mat);
    quad(a, b, point(i + 1, back), point(i, back), shadow);
  }
}

function shutter(x, z, t, r, n, fan, leaded, margin) {
  const a = x - r,
    b = x + r,
    d = 0.252;
  const pitch = (2 * r) / n;
  // Dark room and plaster reveals are separate from the glazing.
  panel(a, b, 1.45, z, t + fan + 0.01, new M(0x414142, 0.19));
  face(v(a, 0, z), Y.scale(1.45), Z.scale(t + fan - z), shadow);
  face(v(b, 0, z), Z.scale(t + fan - z), Y.scale(1.45), shadow);
  face(v(a, 0, z), X.scale(2 * r), Y.scale(1.45), red);
  face(v(a, 0, t + fan), Y.scale(1.45), X.scale(2 * r), shadow);
  panel(a, b, d, z, t, glass);
  if (fan) {
    const p = (i) => v(x + r * Math.cos((i * Math.PI) / 18), d, t + fan * Math.sin((i * Math.PI) / 18));
    for (let i = 0; i < 18; i++) tri(v(x, d, t), p(i), p(i + 1), glass);
    arc(x, 0.258, t, r, fan, margin, 0.395);
    arc(x, 0.172, t, r - 0.047, fan - 0.05, 0.055, 0.2, edge);
    if (n === 3 && r > 3) {
      // The middle light on the southeast gable rises through the
      // transom. Its rectangular head sits inside the semicircle.
      for (const s of pair) B(x + s * r, -0.094, t - 0.048, x + (s * r) / 3, 0.218, t + 0.042, frame);
      B(x - r / 3, -0.128, t + fan * 0.434, x + r / 3, 0.234, t + fan * 0.683, red);
      B(x - r / 3 - 0.043, -0.162, t + fan * 0.641, x + r / 3 + 0.043, 0.18, t + fan * 0.714, edge);
    } else B(a - 0.12, -0.106, t - 0.115, b + 0.12, 0.25, t + 0.045, red);
  }
  if (!fan || t - z > 2.43) {
    const cross = t - (t - z) * (leaded ? 0.43 : 0.29);
    B(a, 0.161, cross - 0.048, b, 0.263, cross + 0.039, frame);
    if (leaded) {
      for (let j = 1; j < 5; j++)
        panel(a, b, 0.21, cross + ((t - cross) * j) / 5 - 0.013, cross + ((t - cross) * j) / 5 + 0.013, frame);
      for (let j = 1; j < 5 * n; j++)
        if (j % 5) panel(a + (j * pitch) / 5 - 0.013, a + (j * pitch) / 5 + 0.013, 0.206, cross, t, frame);
    }
  }
  for (let j = 0; j <= n; j++) {
    const u = a + j * pitch;
    const jamb = j === 0 || j === n;
    const w = jamb ? 0.137 : Math.min(0.161, pitch * 0.125);
    const top = t + (fan && n >= 3 && !jamb ? fan * Math.sqrt(1 - ((u - x) / r) ** 2) - 0.04 : 0);
    B(u - w, -0.096, z - 0.06, u + w, d + 0.04, top, red);
    B(u - 0.035, -0.123, z + 0.036, u + 0.035, -0.094, top - 0.06, edge);
    if (!jamb) {
      B(u - w - 0.05, -0.17, z - 0.01, u + w + 0.05, 0.18, z + 0.13, edge);
      B(u - w - 0.04, -0.15, t - 0.18, u + w + 0.04, 0.14, t - 0.04, red);
    }
  }
  if (fan && n === 2)
    for (const i of pair) B(x + i * 0.51 * r - 0.038, 0.15, t, x + i * 0.51 * r + 0.038, 0.258, t + fan * 0.855, frame);
  if (!fan) B(a - 0.28, -0.151, t - 0.043, b + 0.28, 0.181, t + 0.244, red);
  B(a - 0.22, -0.187, z - 0.147, b + 0.22, 0.29, z + 0.026, edge);
  if (n > 1 || r > 0.58) {
    for (const side of pair)
      for (let j = 0; j < Math.floor((t - z) / 0.69); j++) {
        const u = x + side * r;
        B(u + side * 0.127, -0.084, z + j * 0.69 + 0.148, u + side * 0.281, 0.109, z + j * 0.69 + 0.465, red);
      }
  }
  if (z < 10 && t - z > 1.57) {
    panel(a + 0.05, b - 0.05, 0.67, t - 0.39 - 0.38 * (Math.floor(x * 2) % 3), t, new M(0x887e70, 0.18));
    B(a + 0.18, 0.73, z + 0.25, b - 0.13, 1.41, z + 0.341, new M(0x745645, 0.23));
  }
}

// One row of non-overlapping openings, dimensions in metres. Each tuple
// is [centre, clear width, sill, spring/head, lights, arch rise, leaded].
export function row(w, lo, h, list, m = buff, detail = true) {
  let last = 0;
  for (const [x, width, z, t, n = 1, rise = 0, leaded = false, trim = 0.277] of list) {
    const r = width * 0.5;
    if (x - r < last - 0.001 || x + r > w + 0.001 || t + rise > h + 0.01 || z < lo - 0.01)
      throw Error('Old Vic opening outside span ' + [w, lo, h, x, width, z, t, rise]);
    stone(last, x - r, lo, h, m, detail);
    stone(x - r, x + r, lo, z, m, detail);
    if (rise) archHead(x, r, t, rise, h, m);
    else stone(x - r, x + r, t, h, m, detail);
    shutter(x, z, t, r, n, rise, leaded, trim);
    last = x + r;
  }
  stone(last, w, lo, h, m, detail);
}

export function frieze(x, width, z, light = relief) {
  const a = x - width / 2,
    b = x + width / 2;
  B(a, -0.11, z, b, 0.06, z + 0.69, red);
  B(a + 0.095, -0.137, z + 0.091, b - 0.095, -0.108, z + 0.587, light);
  const count = Math.max(1, Math.round((width - 0.34) / 0.415)),
    u = (width - 0.34) / count;
  for (let j = 0; j < count; j++) {
    const l = a + 0.17 + j * u;
    const tip = v(l + u * 0.5, -0.19, z + 0.344);
    for (const s of pair) {
      const a = v(l, -0.139, z + 0.347),
        b = v(l + u, -0.139, z + 0.347),
        p = v(l + u * 0.47, -0.142, z + 0.344 + s * 0.173);
      if (s > 0) {
        tri(a, tip, p, buff);
        tri(p, tip, b, rock);
      } else {
        tri(a, p, tip, rock);
        tri(p, b, tip, buff);
      }
    }
  }
}
export function belt(w, z, depth = 0.241) {
  B(-0.031, -depth + 0.034, z - 0.184, w + 0.031, 0.057, z + 0.065, red);
  B(-0.068, -depth, z + 0.065, w + 0.068, 0.065, z + 0.153, edge);
}

export function gable(x, width, eave, peak, depth, vents = 0, finial = false) {
  const l = x - width / 2,
    r = x + width / 2;
  tri(v(l, 0, eave), v(r, 0, eave), v(x, 0, peak), buff);
  const tip = v(x, -0.167, peak);
  for (const s of pair) {
    const e = x + (s * width) / 2;
    const end = v(e, -0.167, eave);
    const a = s < 0 ? end : tip,
      b = s < 0 ? tip : end;
    quad(a, b, b.add(Y.scale(depth + 0.172)), a.add(Y.scale(depth + 0.172)), slate);
    rod(a, b, 0.133, red, 6);
    rod(a.sub(Z.scale(0.151)), b.sub(Z.scale(0.151)), 0.083, edge, 6);
    // Short stepped returns where pale stone meets the sandstone rake.
    const count = Math.round(width * 0.48);
    for (let i = 1; i < count; i++) {
      const p = tip.add(end.sub(tip).scale(i / count));
      B(p.x - 0.086, -0.073, p.z - 0.216, p.x + 0.086, 0.071, p.z - 0.083, red);
    }
  }
  if (vents)
    for (let i = 0; i < vents; i++) {
      const u = x + (i - 0.5 * (vents - 1)) * 0.658;
      B(u - 0.273, -0.095, eave + 0.383, u + 0.273, 0.013, eave + 1.761, red);
      panel(u - 0.17, u + 0.17, -0.108, eave + 0.449, eave + 1.62, ink);
      for (let j = 0; j < 3; j++)
        panel(u - 0.14, u + 0.15, -0.12, eave + 0.55 + j * 0.34, eave + 0.591 + j * 0.34, lead);
    }
  if (finial) {
    rod(tip, tip.add(Z.scale(0.41)), 0.156, red, 7);
    ring(tip.add(Z.scale(0.61)), X, Z, 0.309, 0.091, red, 14);
  }
}
