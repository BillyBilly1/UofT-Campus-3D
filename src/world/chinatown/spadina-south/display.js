// Components for actual counters and display islands. The glass in each
// assembly is in front of the goods but behind its metal or timber frame.
import {
  B,
  v,
  Y,
  Z,
  face,
  quad,
  panel,
  roofPanel,
  pole,
  rod,
  roundel,
  glass,
  cream,
  tin,
  cast,
  zinc,
  oak,
  bronze,
} from './kit.js';
import { paint, gunmetal, brass, black, milk, redOak, mould, surround, springDoor } from './joinery.js';
export const orange = paint(0xdc833c),
  lemon = paint(0xffce49),
  pink = paint(0xc3527c),
  ruby = paint(0xb31e23),
  deep = paint(0x52282d),
  sea = paint(0x037669),
  prussian = paint(0x213752),
  kiwi = paint(0x7d9f40),
  sage = paint(0x547842),
  grape = paint(0x6a4269);
export function bevel(x, y, z, w, h, col, n = 7) {
  const point = (i, dr, dz) =>
    v(x + w * Math.cos((i * 2 * Math.PI) / n) * dr, y + w * Math.sin((i * 2 * Math.PI) / n) * dr, z + h * dz);
  const top = point(0, 0, 0.964);
  for (let i = 0; i < n; i++) {
    const a = point(i, 1, 0.394),
      b = point(i + 1, 1, 0.394),
      c = point(i + 1, 0.755, 0.81),
      d = point(i, 0.755, 0.81);
    quad(point(i, 0.628, 0), point(i + 1, 0.628, 0), b, a, col);
    quad(a, b, c, d, col);
    quad(d, c, top, top, col);
  }
}
export function bottles(l, r, y, z, n, colors, clear = false) {
  const dx = (r - l) / n,
    radius = Math.min(0.083, dx * 0.412);
  for (let j = 0; j < n; j++) {
    const m = colors[j % colors.length],
      x = l + dx * (j + 0.52);
    pole(x, y, z, z + 0.201, radius, m, 5);
    rod(v(x, y, z + 0.201), v(x, y, z + 0.273), radius, m, 5, 0.024);
    pole(x, y, z + 0.273, z + 0.311, 0.026, clear ? brass : milk, 5);
    panel(x - radius * 0.631, x + radius * 0.654, y - radius - 0.004, z + 0.041, z + 0.137, clear ? lemon : milk);
  }
}
export function booth(x, y, z, w, seat, trim) {
  for (let u of [x - w * 0.421, x + w * 0.421]) B(u - 0.041, y + 0.054, z, u + 0.045, y + 0.511, z + 0.422, trim);
  B(x - w / 2, y, z + 0.364, x + w / 2, y + 0.541, z + 0.486, seat);
  B(x - w / 2, y + 0.486, z + 0.479, x + w / 2, y + 0.593, z + 1.021, seat);
  for (let i = 0; i < 4; i++) {
    const u = x - w * 0.417 + i * w * 0.278;
    panel(u - 0.016, u + 0.016, y + 0.475, z + 0.533, z + 0.947, trim);
  }
  B(x - w / 2 - 0.012, y + 0.474, z + 1.011, x + w / 2 + 0.012, y + 0.61, z + 1.056, trim);
}
export function showcase(l, r, y, z, levels, n, goods) {
  const m = goods === 'bun' ? oak : goods === 'cream' ? milk : goods === 'bath' ? black : bronze;
  const colors =
    goods === 'bun'
      ? [orange, lemon, oak, bronze]
      : goods === 'cream'
        ? [pink, prussian, kiwi, lemon, grape]
        : goods === 'bath'
          ? [pink, lemon, sea, ruby, grape, orange]
          : goods === 'jade'
            ? [sea, milk, kiwi]
            : [brass, milk, prussian];
  const step = goods === 'bath' ? 0.232 : 0.297,
    h = z + levels * step + 0.096;
  B(l, y, z - 0.337, r, y + 0.498, z, m);
  if (goods !== 'bath') {
    const end = v(r, y - 0.051, z);
    panel(l, r, y - 0.051, z, h, glass);
    for (let x of [l, r]) B(x - 0.016, y - 0.062, z, x + 0.017, y + 0.465, h, tin);
    face(end, Y.scale(0.55), Z.scale(h - z), glass);
    face(v(l, y + 0.495, z), Y.scale(-0.543), Z.scale(h - z), glass);
    roofPanel(l, r, y - 0.054, y + 0.501, h, glass);
    B(l, y - 0.069, h - 0.023, r, y + 0.497, h + 0.009, m);
  }
  for (let j = 0; j < levels; j++) {
    const b = z + step * j,
      dx = (r - l) / n;
    const d = y + (goods === 'bath' ? j * 0.187 : 0);
    B(l, d, b - 0.014, r, d + 0.431, b + 0.016, m);
    for (let i = 0; i < n; i++) {
      const x = l + dx * (i + 0.5),
        col = colors[(i + 2 * j) % colors.length],
        c = d + 0.151;
      if (goods === 'watch') {
        B(x - 0.143, c, b + 0.018, x + 0.141, c + 0.139, b + 0.102, black);
        B(x - 0.047, c + 0.017, b + 0.104, x + 0.048, c + 0.106, b + 0.231, brass);
        roundel(x, c - 0.011, b + 0.177, 0.058, milk, 10);
        roundel(x, c - 0.018, b + 0.177, 0.048, col, 8);
      } else if (goods === 'jade') {
        pole(x, c, b + 0.018, b + 0.081, 0.119, brass, 7);
        bevel(x, c, b + 0.082, 0.084, 0.133, col, 7);
      } else {
        B(x - dx * 0.442, c - 0.117, b + 0.016, x + dx * 0.442, c + 0.209, b + 0.045, goods === 'bun' ? milk : black);
        bevel(x, c, b + 0.046, Math.min(0.137, 0.349 * dx), goods === 'bun' ? 0.141 : 0.178, col, 6);
        panel(x - 0.048, x + 0.051, d - 0.043, b - 0.034, b + 0.029, milk);
      }
    }
  }
}
export function kettle(x, y, z, dark = false) {
  const col = dark ? prussian : milk;
  bevel(x, y, z, 0.166, 0.261, col, 10);
  pole(x, y, z + 0.247, z + 0.278, 0.109, col, 8);
  pole(x, y, z + 0.278, z + 0.309, 0.029, bronze, 6);
  rod(v(x - 0.082, y, z + 0.097), v(x - 0.249, y, z + 0.251), 0.069, col, 7, 0.027);
  for (let i = 0; i < 9; i++) {
    const p = (q) =>
      v(x + 0.142 + 0.072 * Math.sin((q * Math.PI) / 9), y, z + 0.154 + 0.102 * Math.cos((q * Math.PI) / 9));
    rod(p(i), p(i + 1), 0.012, bronze, 4);
  }
}
export function bowls(x, y, z, n = 1, m = milk) {
  for (let i = 0; i < n; i++) {
    const a = x + i * 0.341;
    rod(v(a, y, z), v(a, y, z + 0.13), 0.061, m, 10, 0.146);
    pole(a, y, z + 0.127, z + 0.132, 0.134, orange, 9);
    for (let j of [-1, 1])
      rod(
        v(a + 0.104 + j * 0.029, y - 0.13, z + 0.132),
        v(a - 0.091 + j * 0.029, y + 0.129, z + 0.142),
        0.008,
        redOak,
        4,
      );
  }
}
export function pennant(l, r, z, h, cloth, stripe = cloth, span = 1.339) {
  const n = Math.ceil((r - l) / 0.211);
  const w = (r - l) / n;
  for (let i = 0; i < n; i++) {
    const a = l + w * i,
      b = a + w,
      mat = i % 2 ? stripe : cloth;
    const p = v(a, -span, z),
      q = v(b, -span, z),
      rear = v(0, span - 0.091, h);
    quad(p, q, q.add(rear), p.add(rear), mat);
    quad(q, p, p.add(rear), q.add(rear), mat);
    panel(a, b, -span, z - 0.167, z + 0.006, mat);
    const mid = (a + b) / 2;
    for (let j = 0; j < 4; j++) {
      const u = (k) =>
        v(mid + w * 0.5 * Math.cos((k * Math.PI) / 4), -span, z - 0.162 - 0.078 * Math.sin((k * Math.PI) / 4));
      quad(v(mid, -span, z - 0.16), u(j + 1), u(j), u(j), mat);
    }
  }
  const y = -span * 0.826;
  quad(
    v(l, y - 0.106, z + h * 0.086 + 0.006),
    v(r, y - 0.106, z + h * 0.086 + 0.006),
    v(r, y - 0.028, z + h * 0.161 + 0.007),
    v(l, y - 0.028, z + h * 0.161 + 0.007),
    milk,
  );
  B(l, -span, z - 0.026, r, -span + 0.027, z + 0.005, gunmetal);
  for (let u of [l + 0.039, r - 0.043]) {
    rod(v(u, -span, z), v(u, -0.054, z + h), 0.024, zinc, 5);
    rod(v(u, -span, z), v(u, -0.057, z - 0.367), 0.019, zinc, 5);
    B(u - 0.057, -0.161, z - 0.459, u + 0.056, 0.01, z - 0.261, black);
  }
}
// A recessed entrance divides two independently sized windows. No full
// wall or dark backing covers the merchandise between the jambs.
export function portal(l, r, b, t, left, right, d, frame, number, base = 0.364) {
  const y = d + 0.419;
  for (const [a, c] of [
    [l, left],
    [right, r],
  ]) {
    if (c <= a + 0.022) continue;
    panel(a, c, d, base, t, glass);
    if (base > b) mould(a, c, -0.039, d + 0.179, b - 0.023, base, frame);
    surround(a + 0.029, c - 0.029, base + 0.029, t - 0.029, d - 0.082, d + 0.026, frame, 0.035);
    mould(a, c, d - 0.083, d + 0.014, t - 0.466, t - 0.413, frame);
    const panes = Math.ceil((c - a) / 1.69);
    for (let i = 1; i < panes; i++) {
      const u = a + ((c - a) * i) / panes;
      mould(u - 0.027, u + 0.027, d - 0.071, d + 0.039, base, t, frame);
    }
  }
  for (const x of [left, right]) {
    B(x - 0.049, d - 0.084, b, x + 0.047, y + 0.018, t, frame);
    B(x - 0.058, d - 0.124, b + 0.028, x + 0.062, y + 0.021, b + 0.114, tin);
  }
  springDoor(left + 0.029, right - 0.026, y, b, t, frame, number, right - left > 1.69);
  B(left + 0.053, d - 0.237, b - 0.021, right - 0.039, y + 0.064, b + 0.019, cast);
  B(left + 0.126, y + 0.129, b + 0.002, right - 0.102, y + 0.843, b + 0.014, black);
}
