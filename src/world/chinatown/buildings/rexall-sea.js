// #164, 02:09–02:35. Geometric interpretation of the ocean mural on the
// Rexall dado. Keep these elements optically separate from the clear bays.
// No text glyph or image stands in for the fish.
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Z } from '../../../simulation/chinatown/coordinates.js';
import { B, quad } from '../core/geometry.js';
import { Panel } from './china-signs.js';

const blue = [0x133251, 0x163b6c, 0x195189, 0x286998, 0x3282ac, 0x509abd, 0x80b9d0, 0xbdd9db];
const point = (x, y, z) => new V(x, y, z);
function strip(p, a, b, c, d, pigment) {
  quad(p(...a), p(...b), p(...c), p(...d), new M(pigment, 0.18));
}

// The painted tile joints run through the wave fields. The fins and stripes
// have different depths so their edges stay continuous when seen obliquely.
export function sea(a, b, y, z, top) {
  B(a, y + 0.006, z, b, y + 0.177, top, new M(0x244d6d, 0.16));
  const cols = Math.ceil((b - a) / 0.215),
    rows = Math.ceil((top - z) / 0.158);
  const wave = (i, k) => {
    const x = a + ((b - a) * i) / cols;
    const u = k / rows;
    const pitch = 0.36 * Math.sin(x * 2.33 + u * 5) + 0.26 * Math.cos(x * 3.9 - u * 2.7);
    return point(x, y, z + (top - z) * (u + 0.51 * pitch * u * (1 - u)));
  };
  for (let i = 0; i < cols; ++i) {
    for (let k = 0; k < rows; ++k) {
      const x = a + ((b - a) * (i + 0.5)) / cols;
      const swash = Math.sin(x * 1.93 + k * 0.35) + 0.5 * Math.cos(x * 4.2 - k * 0.44);
      const index = Math.max(0, Math.min(7, Math.round(0.98 + (4.6 * k) / rows + swash)));
      quad(wave(i, k), wave(i + 1, k), wave(i + 1, k + 1), wave(i, k + 1), new M(blue[index], 0.21));
      if (swash > 1.22 && k > 0) {
        const t = new V(0, -0.004, 0);
        const u = wave(i, k).add(t),
          v = wave(i + 1, k).add(t);
        quad(u, v, v.add(Z.scale(0.037)), u.add(Z.scale(0.011)), new M(0xb8dfeb, 0.19));
      }
    }
  }
  for (let h = z + 0.257; h < top; h += 0.278) {
    B(a, y - 0.006, h, b, y + 0.002, h + 0.007, new M(0x34536e));
  }
  for (let i = 0; i < cols / 4; i++) {
    const px = a + 0.178 + i * 0.69,
      py = 0.3 + 0.3 * Math.cos(px * 2.7);
    const p = new Panel(new V(px, y, z + (top - z) * (0.27 + py)), X, Z);
    const r = 0.013 + 0.016 * (i % 3);
    p.disc(0.5, 0.5, r, r, new M(0xabc9db), 0.012, 8);
    p.disc(0.498, 0.498, r * 0.72, r * 0.72, new M(0x5187a5), 0.015, 8);
  }
}

export function lionfish(x, y, z, w, h, red) {
  const p = (u, v, d = 0) => point(x + w * u, y - 0.018 - d, z + h * v);
  const pigment = red ? 0x8b4239 : 0x242a42;
  const ivory = red ? 0xf0c5ac : 0xced0d1;
  const copper = red ? 0xca7d5a : 0x7e8ea3;
  for (let i = 0; i < 12; i++) {
    let a = (-0.61 + i * 0.109) * Math.PI;
    const edge = (a, r) => [0.16 + 0.315 * r * Math.cos(a), 0.02 + 0.43 * r * Math.sin(a)];
    const tip = edge(a, i % 3 ? 0.945 : 1.08),
      root = edge(a + 0.116, 0.44);
    strip(p, [0.09, 0], edge(a, 0.56), tip, root, copper);
    strip(
      p,
      [0.09, 0, 0.003],
      [...edge(a - 0.06, 0.69), 0.003],
      [...tip, 0.003],
      [...edge(a + 0.062, 0.67), 0.003],
      ivory,
    );
  }
  for (let i = 0; i < 9; i++) {
    let s = i / 8;
    const a = -0.29 + 0.37 * s;
    const u = a + 0.08 * s;
    const t = 0.375 + 0.094 * Math.sin(s * 3);
    strip(
      p,
      [a, 0.15, 0.002],
      [a + 0.07, 0.139, 0.002],
      [u + 0.04, t * 0.8, 0.002],
      [u, t, 0.002],
      i % 2 ? pigment : copper,
    );
  }
  const flank = (i, v) => {
    const u = i / 23;
    const r = Math.sqrt(Math.max(0, 1 - (2 * u - 1) ** 2));
    return [-0.442 + u * 0.723 + v * (0.025 + u * 0.016) * r, 0.019 + v * r * (0.329 - u * 0.127), 0.01];
  };
  for (let i = 0; i < 23; i++) {
    const x0 = flank(i, 1),
      x1 = flank(i + 1, 1),
      b0 = flank(i, -1),
      b1 = flank(i + 1, -1);
    const m0 = flank(i, 0),
      m1 = flank(i + 1, 0);
    strip(p, b0, b1, m1, m0, i % 3 ? copper : ivory);
    strip(p, m0, m1, x1, x0, i % 3 ? pigment : ivory);
  }
  const gills = new Panel(p(-0.25, 0.112, 0.014), X.scale(w), Z.scale(h));
  gills.disc(0.5, 0.5, 0.107, 0.16, new M(ivory), 0.002, 14);
  gills.disc(0.5, 0.5, 0.075, 0.135, new M(0x253245), 0.006, 14);
  gills.disc(0.489, 0.53, 0.023, 0.047, new M(0xb6e5eb), 0.009, 10);
  for (let i = 0; i < 9; i++) {
    const a = (i - 4) * 0.213;
    const q = (t, r) => [0.001 + 0.313 * r * Math.cos(t), -0.089 + 0.413 * r * Math.sin(t), 0.032 + i * 0.0006];
    strip(p, q(a, 0), q(a - 0.117, 0.819), q(a, 1), q(a + 0.094, 0.81), i % 2 ? ivory : pigment);
  }
}

export function coral(x, y, z, scale) {
  for (let i = 0; i < 15; i++) {
    const a = (i - 7) * 0.151;
    const r = scale * (0.32 + 0.126 * Math.cos(i * 2.47));
    const p = (t, h) => point(x + scale * t, y - 0.019 - i * 0.0018, z + h * scale);
    const stem = (drift, l) => [drift + l * r * Math.sin(a), l * r * Math.cos(a)];
    strip(p, stem(-0.04, 0), stem(0.049, 0), stem(0.019, 1), stem(-0.01, 1.06), i % 2 ? 0xbc4864 : 0xe26b84);
    strip(p, stem(-0.014, 0.65), stem(0.063, 0.796), stem(0.084, 0.869), stem(0.029, 0.771), 0xf2a698);
  }
}
