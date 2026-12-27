// South portico and east steps. Do not close the arch with a backing
// wall. The first solid surface across the entry is the recessed door.
import { vicPorch as p, vicEast as t } from '../../../../simulation/campus/park-steps.js';
import {
  B,
  v,
  tri,
  quad,
  rod,
  pair,
  X,
  Y,
  M,
  pole,
  rock,
  edge,
  red,
  ink,
  glass,
  frame,
  stone,
  row,
  panel,
  arc,
  archHead,
  shadow,
  relief,
} from './stone.js';
import { place, inscription, emitter, lamp } from '../bloor/detail.js';
const tread = new M(0x996759, 0.0212),
  bronze = new M(0x986951, 0.45),
  oak = new M(0x643a24, 0.0218),
  panelWood = new M(0x7b4728, 0.0218);
export const portalWidth = 2 * p.half;
const height = p.base + p.rise * (p.lower + p.upper);
export const spring = height + 1.003;
const radius = 3.035;
export const crown = 7.215;
function flight(y, z, n, level) {
  const end = y + n * p.tread;
  for (let j = 0; j < n; j++) {
    const a = y + j * p.tread,
      b = a + p.tread,
      h = z + (j + 1) * p.rise;
    B(-p.half, a, 0.076, p.half, b, h, tread);
    B(-p.half, a - 0.018, h - 0.038, p.half, a + 0.059, h + 0.006, edge);
  }
  const H = z + n * p.rise;
  B(-p.half, end, 0.079, p.half, end + level, H, tread);
  for (const s of pair) {
    const x = s * (p.half + 0.188),
      rail = s * 0.082;
    quad(v(x - 0.205, y, z), v(x + 0.205, y, z), v(x + 0.205, end, H), v(x - 0.205, end, H), red);
    for (const dx of [-0.205, 0.205]) {
      const a = x + dx;
      const l = v(a, y, 0.062),
        r = v(a, end, 0.062),
        u = v(a, end, H),
        t = v(a, y, z);
      if (dx < 0) quad(r, l, t, u, red);
      else quad(l, r, u, t, red);
    }
    B(x - 0.2, end, 0.055, x + 0.2, end + level, H + 0.071, red);
    rod(v(x, y, z + 0.057), v(x, end, H + 0.07), 0.226, edge, 12);
    rod(v(x, end, H + 0.07), v(x, end + level, H + 0.07), 0.226, edge, 12);
    const hand = (y, z) => v(rail, y, z + 0.912);
    rod(hand(y, z), hand(end, H), 0.028, bronze, 8);
    rod(hand(end, H), hand(end + Math.min(level, 0.955), H), 0.028, bronze, 8);
    for (let i = 0; i <= n; i += n > 6 ? 2 : 1) {
      const a = y + i * p.tread;
      rod(v(rail, a, z + i * p.rise - 0.026), hand(a, z + i * p.rise), 0.017, bronze, 6);
    }
  }
}
function leaf(x, y, z, width, h) {
  const l = x - width * 0.5,
    r = x + width * 0.5;
  B(l, y, z, r, y + 0.132, z + h, oak);
  for (const j of [-1, 1])
    for (let i = 0; i < 4; i++) {
      const a = x + j * width * 0.233,
        b = z + 0.116 + (i * (h - 0.164)) / 4,
        r = width * 0.187;
      B(a - r, y - 0.025, b, a + r, y, b + (h - 0.164) / 4 - 0.081, panelWood);
      B(a - r + 0.042, y - 0.031, b + 0.053, a + r - 0.042, y - 0.018, b + (h - 0.164) / 4 - 0.143, oak);
    }
  const u = x - Math.sign(x) * width * 0.345;
  rod(v(u, y - 0.093, z + 0.894), v(u, y - 0.093, z + 1.386), 0.024, bronze, 7);
  for (const j of [0.894, 1.386]) rod(v(u, y, z + j), v(u, y - 0.093, z + j), 0.032, bronze, 7);
}
function pendant(y, z) {
  const mid = z - 0.78;
  pole(0, y, mid + 0.201, z, 0.016, frame, 6);
  rod(v(0, y, mid - 0.206), v(0, y, mid + 0.235), 0.121, lamp, 6, 0.203);
  rod(v(0, y, mid + 0.234), v(0, y, mid + 0.354), 0.244, frame, 6, 0.047);
  pole(0, y, mid - 0.247, mid - 0.204, 0.143, frame, 6);
  for (let i = 0; i < 6; i++) {
    const c = Math.cos((i * Math.PI) / 3),
      s = Math.sin((i * Math.PI) / 3);
    rod(v(c * 0.121, y + s * 0.121, mid - 0.206), v(c * 0.205, y + s * 0.205, mid + 0.235), 0.014, frame, 5);
  }
  emitter(v(0, y, mid - 0.25), 5.53, 10.8, 0xffd197, 3);
}
function insetDoor(y) {
  const z = height;
  B(-radius - 0.3, y + 1.799, z - 0.03, radius + 0.3, y + 1.911, crown, ink);
  B(-radius, y, z - 0.123, radius, y + 1.834, z, oak);
  panel(-radius, radius, y, z, crown, glass);
  for (const s of pair) {
    leaf(0.539 * s, y - 0.119, z, 1.056, 2.614);
    B(s * 1.069, y - 0.174, z, s * 1.188, y + 0.114, z + 3.65, frame);
    B(s * 1.189, y - 0.082, z, s * 3.07, y + 0.33, z + 0.528, oak);
    B(s * 1.998, y - 0.133, z + 0.511, s * 2.091, y + 0.2, z + 3.67, frame);
    B(s * radius, 0.019, z, s * (radius + 0.171), y + 1.91, crown, rock);
    for (const j of [0.89, 1.49, 2.15])
      B(s * 1.216, y + 0.67, z + j, s * 2.91, y + 0.96, z + j + 0.077, panelWood);
  }
  for (const j of [1.093, 2.61, 3.684]) {
    const gap = j < 2.5 ? 1.126 : 0;
    for (const s of pair) B(s * gap, y - 0.156, z + j, s * radius, y + 0.111, z + j + 0.132, frame);
  }
  B(-radius, 0, crown - 0.588, radius, y + 0.24, crown, shadow);
  pendant(0.96, crown - 0.596);
}
// Red sandstone petals in a pale inset, with alternating diagonal
// stone chevrons below. Keep the inlay flush with the spandrel.
function mosaic(s) {
  const p = (x, z, d = 0.203) => v(x * s, -d, spring + z);
  const tile = (a, b, c, d, m) => (s > 0 ? quad(a, b, c, d, m) : quad(d, c, b, a, m));
  for (let j = 0; j < 12; j++)
    for (let i = 0; i < 11; i++) {
      const x = 4.283 - i * 0.139,
        z = 0.141 + j * 0.235;
      if (x * x + z * z < 15.253 || Math.hypot(x - 3.73, z - 2.129) < 0.494) continue;
      const k = j % 2 ? 0.074 : -0.074;
      tile(
        p(x - 0.067 - k * 0.5, z - 0.115),
        p(x + 0.067 - k * 0.5, z - 0.115),
        p(x + 0.067 + k * 0.5, z + 0.115),
        p(x - 0.067 + k * 0.5, z + 0.115),
        i % 2 ? red : relief,
      );
    }
  const on = (a, r, d) => p(3.73 + r * Math.sin(a), 2.129 + r * Math.cos(a), d);
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4,
      b = a + (s * Math.PI) / 8;
    quad(
      on(a, 0.012, 0.224),
      on(b, 0.542, 0.224),
      on(a, 0.543, 0.224),
      on(a - (s * Math.PI) / 8, 0.542, 0.224),
      relief,
    );
    const centre = on(a, 0.284, 0.251);
    const border = [
      on(a, 0.065, 0.232),
      on(a + s * 0.351, 0.246, 0.232),
      on(a + s * 0.216, 0.405, 0.232),
      on(a, 0.498, 0.232),
      on(a - s * 0.216, 0.405, 0.232),
      on(a - s * 0.351, 0.246, 0.232),
    ];
    for (let k = 0; k < 6; k++) tri(border[k], border[(k + 1) % 6], centre, red);
  }
  rod(p(3.73, 2.129, 0.224), p(3.73, 2.129, 0.267), 0.106, relief, 10, 0.086);
}

// A narrow carved vine on the outer order. The broad band below it
// consists of separately dressed, rough-faced radial blocks.
function archivolt() {
  const cut = [0x8a5142, 0x894e43, 0x945647, 0x874e40, 0x7e443a].map((c) => new M(c, 0.0212));
  const arcPoint = (t, r, d) => v((radius + r) * Math.cos(t), -d, spring + (radius + r) * Math.sin(t));
  for (let i = 0; i < 34; i++) {
    const p = (u, r, d) => arcPoint((Math.PI * (i + u)) / 34, r, d + (i === 16 || i === 17 ? 0.032 : 0));
    const rim = [
      p(0.03, 0.264, 0.288),
      p(0.026, 0.641, 0.292),
      p(0.458, 0.662, 0.307),
      p(0.974, 0.65, 0.289),
      p(0.969, 0.272, 0.289),
      p(0.469, 0.269, 0.303),
    ];
    const top = rim.map((_, j) =>
      p(
        [0.09, 0.104, 0.514, 0.896, 0.93, 0.46][j],
        [0.314, 0.609, 0.621, 0.617, 0.307, 0.305][j],
        0.33 + 0.013 * Math.sin(i * 14 + 7 * j),
      ),
    );
    const centre = p(0.487, 0.479, 0.343 + 0.009 * Math.cos(i));
    for (let j = 0; j < rim.length; j++) {
      const k = (j + 1) % rim.length;
      quad(rim[j], rim[k], top[k], top[j], cut[(i + 1) % 5]);
      tri(top[j], top[k], centre, cut[(7 * i + (j === 2 ? 1 : 0)) % 5]);
    }
  }
  for (let i = 0; i < 68; i++) {
    const t = ((i + 0.5) * Math.PI) / 68,
      r = 0.739;
    const p = (u, h, d) => arcPoint(t + u / (radius + r), r + h, d);
    for (const s of pair) {
      const a = p(-0.086, 0, 0.354),
        b = p(0.014, s * 0.055, 0.358),
        c = p(0.083, 0.003, 0.382),
        d = p(0.011, s * 0.019, 0.412);
      tri(a, b, d, cut[2]);
      tri(b, c, d, red);
      tri(c, a, d, edge);
    }
    rod(p(-0.067, 0, 0.352), p(-0.044, 0, 0.411), 0.028, edge, 6, 0.019);
  }
  // Continuous spiral roll over the soffit. Two strands with a dark joint.
  for (let j = 0; j < 512; j++) {
    const p = (k, phase) => {
      const a = (k * Math.PI) / 256,
        b = (k * Math.PI) / 2 + phase;
      return arcPoint(a, 0.058 + 0.049 * Math.sin(b), 0.427 + 0.037 * Math.cos(b));
    };
    for (const a of [0, Math.PI]) rod(p(j, a), p(j + 1, a), 0.031, a ? red : edge, 5);
  }
}
function capital(x) {
  for (const z of [spring - 0.214, spring + 0.037]) pole(x, -0.079, z, z + 0.047, 0.501, edge, 18);
  for (let i = 0; i < 11; i++) {
    const p = (u, r, z) => {
      const t = (Math.PI * (i + u + 0.5)) / 11;
      return v(x + r * Math.cos(t), -0.079 - r * Math.sin(t), spring + z);
    };
    const a = p(0, 0.407, -0.251),
      b = p(0, 0.526, 0.011),
      mid = p(0, 0.558, -0.066);
    for (const s of pair) {
      const e = p(0.441 * s, 0.514, -0.039);
      tri(a, e, mid, red);
      tri(e, b, mid, edge);
    }
    rod(a, mid, 0.015, edge, 5);
  }
}
export function entrance() {
  // The arcade projects below the square stair tower, continuing for
  // another pair of windows to the right of the carved motto.
  place(v(p.x, p.y), X, () => {
    flight(0, p.base, p.lower, p.landing);
    flight(
      p.lower * p.tread + p.landing,
      p.base + p.lower * p.rise,
      p.upper,
      p.door - p.y - (p.lower + p.upper) * p.tread - p.landing,
    );
  });
  place(v(p.x, 371.97), X, () => {
    const a = -4.83,
      b = 11.54;
    stone(a, -radius, -0.12, crown, rock);
    stone(radius, 4.733, -0.12, crown, rock);
    place(v(4.733, 0), X, () => row(b - 4.733, -0.12, crown, [[3.37, 3.52, 2.07, 5.21, 2]], rock));
    archHead(0, radius, spring, radius, crown, rock, p.door - 371.97, 34);
    insetDoor(p.door - 371.97);
    for (const s of pair) {
      const x = s * (radius + 0.093);
      pole(x, -0.079, height - 0.12, spring - 0.091, 0.381, edge, 14);
      pole(x, -0.079, height - 0.033, height + 0.178, 0.463, red, 14);
      B(x - 0.604, -0.428, spring - 0.171, x + 0.601, 0.174, spring + 0.058, red);
      for (const j of [-0.36, -0.18, 0, 0.18, 0.36])
        rod(v(x + j, -0.446, spring - 0.044), v(x + j, -0.479, spring - 0.044), 0.064, edge, 7);
      for (let j = 0; j < 5; j++) pole(s * (4.36 + j * 0.077), -0.164, spring + 0.054, 5.93, 0.039, edge, 6);
      mosaic(s);
      capital(x);
    }
    for (const [r, w, d, m] of [
      [radius, 0.113, 0.401, edge],
      [radius + 0.117, 0.133, 0.314, shadow],
      [radius + 0.25, 0.43, 0.287, red],
      [radius + 0.68, 0.108, 0.331, edge],
      [radius + 0.788, 0.095, 0.203, red],
    ])
      arc(0, 0, spring, r, r, w, d, m, 34);
    archivolt();
    B(a - 0.093, -0.205, crown - 0.189, b + 0.089, 0.76, crown + 0.191, red);
    B(a - 0.151, -0.318, crown + 0.163, b + 0.144, 2.46, crown + 0.277, edge);
    inscription('THE TRUTH SHALL MAKE YOU FREE', -3.951, -0.214, crown - 0.111, 7.902, 0.231, shadow);
    for (const end of [a, b]) B(end - 0.071, 0, -0.11, end + 0.071, 2.16, crown + 0.15, rock);
  });
}
export function eastStairs() {
  const z = t.base + t.count * t.rise;
  for (let i = 0; i < t.count; i++) {
    const x = t.x - i * t.tread,
      h = t.base + (i + 1) * t.rise;
    B(x - t.tread, t.y - t.half, 0.057, x, t.y + t.half, h, tread);
    B(x - 0.063, t.y - t.half, h - 0.029, x + 0.02, t.y + t.half, h + 0.004, edge);
  }
  B(t.door - 0.08, t.y - t.half, 0.052, t.x - t.tread * t.count, t.y + t.half, z, tread);
  place(v(t.door, t.y), Y, () => {
    for (const s of pair) {
      leaf(0.54 * s, -0.12, z, 1.056, 2.528);
      B(s * 1.086, -0.081, z, s * 3.61, 0.04, 6.31, shadow);
    }
    panel(-1.39, 1.39, 0.15, z, 6.31, ink);
    B(-3.53, -3.372, 5.389, 3.53, 0.07, 6.34, rock);
    pendant(-1.527, 5.388);
  });
}
