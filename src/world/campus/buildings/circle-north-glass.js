// The stairwell light at the west portal survived the 1890 fire. ERA's
// image 15 shows two border colours and a mesh of leaded diamonds.
// Image 14 shows three much taller lights in East Hall. Reconstruct the
// leading, colours and tracery, leaving the actual picture glass abstract.
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Z } from '../../../simulation/campus/coordinates.js';
import { B, rod, quad, ring } from '../core/geometry.js';
import { Dice } from './design.js';
const pi = Math.PI;
const frame = new M(0x2f2a29, 0.383);
const red = new M(0x8f2834, 0.415),
  sapphire = new M(0x2d4777, 0.391);
const cyan = new M(0x729697, 0.391),
  gold = new M(0xb2965d, 0.361);

// Fill the border with short alternating stained pieces, retaining
// uninterrupted clear optical glass between the lead cames.
export function colouredLight([x, z, h, r, rise], west = false) {
  const w = r - 0.039,
    bottom = z + 0.091,
    crown = rise - 0.042;
  const d = new Dice(76022 + Math.round(x * 101));
  const bow = (t, f = 0) => new V(x + (w - f) * Math.cos(t), 0.06, h + (crown - f) * Math.sin(t));
  const margin = west ? 0.071 : r * 0.123;
  const n = west ? 15 : 19;
  for (let i = 0; i < n; i++) {
    const a = (i * pi) / n,
      b = ((i + 1) * pi) / n;
    const ma = i % 3 === 1 ? red : i % 2 === 0 ? sapphire : cyan;
    quad(bow(a, margin), bow(a), bow(b), bow(b, margin), ma);
    for (const f of [0, margin]) rod(bow(a, f), bow(b, f), 0.011, frame, 4);
    rod(bow(a, margin), bow(a), 0.006, frame, 4);
  }
  for (const sign of [-1, 1]) {
    const side = x + sign * w,
      inside = side - sign * margin;
    const cells = west ? 15 : 21;
    for (let i = 0; i < cells; i++) {
      const a = bottom + ((h - bottom) * i) / cells,
        b = bottom + ((h - bottom) * (i + 1)) / cells;
      B(side, 0.049, a, inside, 0.068, b - 0.005, i % 3 === 0 ? red : i % 2 === 0 ? sapphire : cyan);
    }
    for (const a of [inside, side]) B(a - 0.009, 0.037, bottom, a + 0.009, 0.078, h, frame);
  }
  for (let i = 0; i < 9; i++) {
    const a = x - w + margin + (2 * (w - margin) * i) / 9;
    B(a, 0.047, bottom, a + (2 * (w - margin)) / 9 - 0.003, 0.073, bottom + margin, i % 2 ? cyan : red);
  }
  const base = bottom + margin;
  const radius = w - margin,
    roof = crown - margin;
  const top = (u) => h + roof * Math.sqrt(Math.max(0, 1 - (u / radius) ** 2));
  const dx = (2 * radius) / (west ? 8 : 13);
  const dz = west ? 0.173 : 0.259;
  const point = (i, j, depth = 0.037) => new V(x - radius + dx * i, depth, base + j * dz);
  for (let j = 0; base + j * dz < h + roof; j++) {
    const z0 = base + j * dz;
    for (let i = (j % 2) * 0.5; i < (2 * radius) / dx + 0.001; i++) {
      const a = point(i, j);
      if (a.z > top(a.x - x)) continue;
      const tint = d.pick([sapphire, cyan, red, gold]);
      const w = 0.016;
      if (i > 0 && i < (2 * radius) / dx - 0.25 && j) {
        quad(a.add(X.scale(w)), a.add(Z.scale(w * 1.77)), a.sub(X.scale(w)), a.sub(Z.scale(w * 1.77)), tint);
      }
      for (const s of [-1, 1]) {
        const u = i + s * 0.5;
        if (u < -0.001 || u > (2 * radius) / dx + 0.001) continue;
        const b = point(u, j + 1);
        if (b.z > top(b.x - x) + 0.022) {
          const v = (top(a.x - x) - z0) / (dz + top(a.x - x) - top(b.x - x));
          if (v < 0.042) continue;
          const end = a.add(b.sub(a).scale(Math.min(1, v)));
          rod(a, end, 0.0048, frame, 4);
        } else rod(a, b, 0.0048, frame, 4);
      }
    }
  }
  for (let i = 0; i < 4; i++) {
    const height = base + ((h - base) * i) / 3;
    B(x - radius, 0.016, height - 0.009, x + radius, 0.035, height + 0.012, frame);
  }
  if (!west) {
    const q = new V(x, 0.017, h - 0.152 * r);
    ring(q, X, Z, r * 0.56, 0.025, frame, 18);
    ring(q, X, Z, r * 0.424, 0.016, gold, 18);
    for (let i = 0; i < 6; i++) {
      const u = new V(Math.cos((i * pi) / 3), 0, Math.sin((i * pi) / 3));
      const a = q.add(u.scale(r * 0.244));
      ring(a, X, Z, r * 0.127, 0.017, i % 2 ? red : sapphire, 9);
    }
    for (const s of [-1, 1]) {
      const a = x + s * r * 0.626;
      B(a - 0.042, 0.025, base + 0.338, a + 0.042, 0.051, h - 0.176, gold);
      B(a - 0.031, 0.018, base + 0.506, a + 0.031, 0.041, h - 0.325, frame);
    }
  }
}
