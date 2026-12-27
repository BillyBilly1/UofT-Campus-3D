import { lettering } from '../yonge-letters.js';
export const text = lettering(fallbackRun,true);
import {
  B,
  M,
  face,
  v,
  X,
  Y,
  Z,
  span,
  tri,
  rod,
  rodZ,
  quad,
  panel,
  glazing,
  door,
  text as fallbackRun,
  emitter,
  iron,
  lamp,
  lumen,
  ice,
  zinc,
  ash,
  oak,
  brass,
  stone,
  lead,
  ivory,
} from '../axis-civic/detail.js';
import { led } from '../../streets/yonge/led.js';
export * from '../axis-civic/detail.js';
export const white = new M(0xf9f7ef, 1.66),
  ruby = new M(0xaa1830, 0.38),
  red = new M(0xff3134, 1.66),
  amber = new M(0xffb94f, 1.66),
  mint = new M(0x48f885, 1.66),
  marine = new M(0x1477ac, 0.33),
  violet = new M(0xb2afff, 1.67),
  forest = new M(0x145949, 0.36),
  coal = new M(0x171820, 0.34),
  brickRed = new M(0x8f4a3e, 0.0215);
export function display(x, y, z, w, h, id, frame = iron) {
  const a = x - w / 2,
    b = x + w / 2,
    c = z - h / 2,
    t = z + h / 2;
  B(a - 0.17, y, c - 0.17, b + 0.17, y + 0.41, t + 0.17, frame);
  for (let s of [c, t]) B(a - 0.25, y - 0.043, s - 0.078, b + 0.25, y + 0.06, s + 0.078, zinc);
  for (let k = a + 0.3; k < b; k += 2.5) B(k - 0.05, y + 0.4, c, k + 0.05, y + 0.66, t, lead);
  led(x, y - 0.064, z, w, h, id);
}
export function board(a, b, y, z, h, name, base, ink = white, size = 0.59) {
  B(a, y, z, b, y + 0.22, z + h, base);
  B(a - 0.02, y - 0.023, z + h, b + 0.02, y + 0.25, z + h + 0.052, lead);
  text(
    name,
    (a + b) / 2,
    y - 0.022,
    z + h * 0.49,
    Math.min(b - a - 0.24, h * size * name.length * 0.94),
    h * size,
    ink,
  );
}
export function flagSign(x, y, z, w, h, msg, base, ink = white) {
  for (let t of [z + 0.19, z + h - 0.19]) B(x - 0.041, y - w - 0.18, t, x + 0.041, y + 0.14, t + 0.065, iron);
  B(x - 0.097, y - w - 0.2, z, x + 0.097, y - 0.2, z + h, base);
  for (let i of [-1, 1])
    span([x + i * 0.108, y - 0.2 - (i > 0 ? w : 0)], [x + i * 0.108, y - 0.2 - (i < 0 ? w : 0)], (u) =>
      text(msg, u / 2, 0, z + h / 2, u - 0.13, h * 0.53, ink),
    );
}
// A vertical pane has its own transom, shoe, stop and returns. Deep door
// pockets and stage boxes are authored separately from the pane layout.
export function shop(a, b, h, posts, d, trim = iron, gap = 0.58, back = lead) {
  B(a, 0, 0.08, b, 5, 0.214, stone);
  B(a, 0, h - 0.12, b, 5, h, trim);
  panel(a, b, 4.96, 0.21, h - 0.12, back);
  for (const i of [a, b]) B(i - 0.069, 0.02, 0.2, i + 0.069, 5, h, trim);
  for (let i = 0; i < posts.length - 1; i++) {
    const l = a + (b - a) * posts[i],
      r = a + (b - a) * posts[i + 1],
      entry = d.includes(i),
      y = entry ? gap : 0.108;
    if (entry) {
      door((l + r) * 0.5, y, 0.221, r - l, 2.42, trim);
      for (let k of [l, r]) {
        face(v(k, 0.093, 0.215), Y.scale(gap - 0.093), Z.scale(2.43), glazing());
        B(k - 0.04, 0.03, 2.61, k + 0.04, gap, 2.69, trim);
      }
      B(l, 0, 2.643, r, gap, 2.711, trim);
      text('PUSH', (l + r) / 2 + 0.21, y - 0.12, 1.735, 0.22, 0.049, ivory);
    } else {
      B(l, 0.022, 0.2, r, 0.207, 0.373, trim);
      panel(l, r, 0.109, 0.373, 2.69, glazing());
      B(l, 0.058, 0.363, r, 0.19, 0.398, ice);
    }
    panel(l, r, 0.112, 2.691, h - 0.11, glazing());
    B(l - 0.042, -0.014, 0.188, l + 0.042, 0.22, h, trim);
    B(l, 0.025, 2.642, r, 0.172, 2.734, trim);
    if (i % 2 === 0) B(l + 0.13, 1.47, h - 0.193, r - 0.13, 1.61, h - 0.111, trim === brass ? lamp : lumen);
  }
  B(b - 0.052, -0.014, 0.19, b + 0.052, 0.22, h, trim);
  emitter(
    v((a + b) / 2, 1.38, h - 0.48),
    Math.min(7, (b - a) * 0.73),
    1.17,
    trim === brass ? 0xffc690 : 0xffe6d7,
  );
}
export function shelving(a, b, y, rows, paint, items, h = 0.37) {
  for (let t of [a, b]) B(t - 0.03, y, 0.23, t + 0.03, y + 0.41, 0.37 + rows * h, paint);
  for (let k = 0; k < rows; k++) {
    let z = 0.31 + h * k;
    B(a, y, z, b, y + 0.46, z + 0.053, paint);
    for (let i = 0; i < items.length; i++) {
      const x = a + ((b - a) * i) / items.length,
        dx = (b - a) / items.length;
      B(
        x + 0.027,
        y + 0.048,
        z + 0.053,
        x + dx - 0.02,
        y + 0.41,
        z + h * (0.68 + ((i + k) % 3) * 0.08),
        items[(k + i) % items.length],
      );
      panel(x + 0.041, x + dx - 0.03, y + 0.039, z + 0.163, z + 0.19, ivory);
    }
  }
}
export function cafe(a, b, y, n, paint) {
  for (let i = 0; i < n; i++) {
    let x = a + ((b - a) * (i + 0.5)) / n;
    rodZ(x, y, 0.21, 0.96, 0.052, iron, 7);
    B(x - 0.43, y - 0.34, 0.946, x + 0.43, y + 0.34, 1, paint);
    for (let s of [-0.62, 0.62]) {
      rodZ(x + s, y, 0.21, 0.63, 0.041, lead, 6);
      B(x + s - 0.21, y - 0.23, 0.611, x + s + 0.21, y + 0.23, 0.67, oak);
      B(x + s * 1.29, y - 0.23, 0.64, x + s * 1.36, y + 0.23, 1.08, paint);
    }
    rodZ(x, y, 1, 1.18, 0.063, ivory, 7, 0.078);
  }
}
export function counter(a, b, y, base, accent) {
  B(a, y, 0.214, b, y + 0.65, 1.22, base);
  B(a - 0.05, y - 0.05, 1.22, b + 0.05, y + 0.71, 1.29, accent);
  for (let z of [0.29, 1.15]) B(a, y - 0.041, z, b, y + 0.05, z + 0.04, accent);
  for (let i = 0; i < 3; i++) {
    let x = a + 0.3 + ((b - a - 0.6) * (i + 0.5)) / 3;
    B(x - 0.063, y + 0.22, 1.29, x + 0.063, y + 0.34, 1.52, lead);
    B(x - 0.2, y + 0.21, 1.46, x + 0.2, y + 0.32, 1.73, iron);
    panel(x - 0.155, x + 0.16, y + 0.19, 1.49, 1.702, new M(0x9cc9bf, 1.29));
  }
}
export function menu(a, b, y, z, h, base, ink) {
  B(a, y, z, b, y + 0.12, z + h, base);
  for (let i = 0; i < 7; i++)
    panel(
      a + 0.08,
      b - 0.1 - ((i * 3) % 5) * (b - a) * 0.067,
      y - 0.011,
      z + h * (0.14 + 0.115 * i),
      z + h * (0.17 + 0.115 * i),
      i === 6 ? amber : ink,
    );
}
export function tube(a, b, r = 0.05, mat = zinc) {
  rod(a, b, r, mat, 5);
}
// Window ribbon turns around each surveyed footprint. The back plane, blinds,
// fins and sill are independent of the outer glass. No per-window meshes.
export function ribbon(ps, base, h, n, step, frame, pane, band = 0.71, trim = lead) {
  const dz = (h - base) / n;
  for (let i = 0; i < ps.length; i++) {
    const a = ps[i],
      b = ps[(i + 1) % ps.length];
    span(a, b, (w) => {
      const m = Math.ceil(w / step);
      for (let j = 0; j < n; j++) {
        let z = base + j * dz,
          lo = z + band,
          t = z + dz;
        panel(0, w, 0, z, lo, frame);
        panel(0, w, 0.11, lo, t, pane);
        panel(
          0,
          w,
          1.05,
          lo,
          t,
          new M([0x344451, 0x4d5255, 0x4c515a, 0x373d3e][(j * 5 + i) % 4], 0.3791 + ((i + j) % 16) * 0.00002),
        );
        face(v(0, 0, lo), X.scale(w), Y.scale(1.06), trim);
        face(v(0, 0, t), Y.scale(1.06), X.scale(w), trim);
        for (let u = 0; u < m; u++) {
          let l = (w * u) / m,
            r = (w * (u + 1)) / m,
            s = (u * 7 + i * 5 + j * 19 + u * j * 3) % 37;
          if (s % 4 === 1) panel(l + 0.03, r - 0.03, 0.57, t - (t - lo) * (0.18 + s * 0.017), t, zinc);
          if (s % 13 === 0) panel(l + 0.24, r - 0.24, 0.98, t - 0.29, t - 0.22, lumen);
        }
      }
      for (let u = 0; u < m; u++) {
        let x = (w * u) / m;
        B(x - 0.046, -0.03, base, x + 0.046, 0.16, h, trim);
      }
    });
    tri(
      v(...a, h),
      v(...b, h),
      v((ps[0][0] + ps[ps.length >> 1][0]) * 0.5, (ps[0][1] + ps[ps.length >> 1][1]) * 0.5, h),
      ash,
    );
  }
}
