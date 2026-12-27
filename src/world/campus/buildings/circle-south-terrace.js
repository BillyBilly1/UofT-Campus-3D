// Heritage Planning 2025 figs 8, 10, 12. The seven risers and two landings
// follow the diagonal campus walk. No axis-aligned collider across the stair.
import { M, block } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { Z } from '../../../simulation/campus/coordinates.js';
import { temerty, terraceEnd, terraceProfile } from '../../../simulation/campus/circle-south.js';
import { B, face, rod, quad, pole, ring } from '../core/geometry.js';
import { Dice, place } from './design.js';

const granite = new M(0xb1aba5, 0.0214),
  edge = new M(0xd6d0c9, 0.0212),
  steel = new M(0xbcc0bf, 0.51),
  joint = new M(0x68686a, 0.0212),
  curb = new M(0x817e7b, 0.0212),
  warm = new M(0xffe5ac, 1.36);
const p = (u, s, z) => new V(u, -s, z);

export function terraceStair() {
  const { x, y, sx, sy, half, length, rise, steps, base, landing, foot } = temerty;
  const deck = terraceProfile(landing),
    tread = length / steps;

  // The low granite seat and tubular rails are both below the threshold
  // for dependable raster collision. Use short boxes along the diagonal.
  function barrier(u0, s, u1, t) {
    const count = Math.ceil(Math.hypot(u1 - u0, t - s) / 0.322);
    let ax = x - sy * u0 + sx * s,
      ay = y + sx * u0 + sy * s;
    for (let k = 1; k <= count; ++k) {
      const u = u0 + ((u1 - u0) * k) / count;
      const d = s + ((t - s) * k) / count;
      const bx = x - sy * u + sx * d,
        by = y + sx * u + sy * d;
      block(Math.min(ax, bx) - 0.022, Math.min(ay, by) - 0.022, Math.max(ax, bx) + 0.022, Math.max(ay, by) + 0.022);
      ax = bx;
      ay = by;
    }
  }
  for (let i = -2; i <= 2; ++i) barrier(i * 2.531, -0.35, i * 2.531, length + 0.33);
  for (const sign of [-1, 1]) {
    const inner = sign * half;
    const end = sign * (half + 1.66 * (sign < 0 ? 3 : 4) - 0.01);
    barrier(inner, length, inner, terraceEnd(inner));
    barrier(inner, -0.09, end, -0.09);
    barrier(end, -0.09, end, 1.03);
  }
  place(new V(x, y), new V(-sy, sx), () => {
    const dice = new Dice(63049289);
    for (let i = 0; i < steps; ++i) {
      const h = base + rise * (i + 1);
      const d = tread * i;
      B(-half, -d - tread, base - 0.042, half, -d, h, i % 2 ? granite : curb);
      B(-half, -d - 0.05, h - 0.03, half, -d + 0.014, h + 0.002, edge);
      B(-half, -d - 0.01, h - 0.05, half, -d + 0.004, h - 0.032, joint);
      for (let j = 1; j < 8; ++j) {
        const u = half * (j / 4 - 1);
        face(p(u, d + tread, h + 0.002), new V(0.008, 0), new V(0, tread), joint);
      }
    }
    // Large granite seats each side of the flight. A shadow joint and tiny
    // recess under the front edge keep the light away from the nosing above.
    for (const side of [-1, 1]) {
      for (let k = 0; k < 3; ++k) {
        const h = base + ((k + 1) * (deck - base)) / 3,
          d = -0.09 + k * 0.93;
        const count = side < 0 ? 3 : 4;
        for (let j = 0; j < count; ++j) {
          const a = side * (half + j * 1.66),
            b = a + side * 1.65;
          B(a, -length, 0.08, b, -d, h - 0.05, new M(dice.tint(0x98938c, 0.055), 0.0212));
          B(a, -length, h - 0.05, b, -d + 0.02, h, granite);
          B(a, -d - 0.017, h - 0.092, b, -d + 0.005, h - 0.055, joint);
          if (j === 0 || (k === 1 && j === 2))
            B(a + side * 0.48, -d - 0.015, h - 0.082, a + side * 1.16, -d + 0.011, h - 0.059, warm);
        }
      }
    }
    for (let j = -2; j <= 2; ++j) {
      const u = j * 2.531;
      const front = p(u, -0.18, base + rise + 0.91);
      const end = p(u, length - 0.18, deck + 0.91);
      for (const t of [0, 0.5, 1]) {
        const at = front.add(end.sub(front).scale(t));
        const d = -at.y + 0.36;
        const top = front.add(end.sub(front).scale((d + 0.18) / length));
        const h = terraceProfile(d);
        pole(u, -d, h, h + 0.037, 0.075, joint, 9);
        pole(u, -d, h + 0.024, t === 1 ? deck + 0.91 : top.z, 0.025, steel, 8);
      }
      rod(front, end, 0.027, steel, 9);
      for (const [a, shift] of [
        [front, 0.19],
        [end, -0.51],
      ]) {
        const q = a.add(new V(0, shift));
        rod(a, q, 0.027, steel, 9);
        rod(q, q.sub(Z.scale(0.13)), 0.027, steel, 9);
      }
    }
    // The slope below the landing meets the existing at-grade Macleod
    // doors, whose swing and collision must remain completely independent.
    const run = (a, b, s, t, mat) => {
      const stone = (u, d) => {
        const span = Math.max(0, d - landing) / (foot - landing);
        const q = d - span * (foot - terraceEnd(u));
        return p(u, q, terraceProfile(q, u));
      };
      quad(stone(a, t), stone(b, t), stone(b, s), stone(a, s), mat);
    };
    for (const [s, t] of [
      [length, landing],
      [landing, foot],
    ]) {
      for (let j = 0; j < 18; ++j) {
        const u = half * (j / 9 - 1),
          w = half / 9;
        const rows = Math.round((t - s) / 0.467);
        for (let k = 0; k < rows; ++k) {
          const start = s + ((t - s) * k) / rows;
          run(u, u + w, start, s + ((t - s) * (k + 1)) / rows, new M(dice.tint(0x928f89, 0.11), 0.0224));
        }
      }
      for (const side of [-1, 1]) {
        const u = side * half;
        const end = Math.min(t, terraceEnd(u));
        const a = p(u, s, terraceProfile(s, u)),
          b = p(u, end, terraceProfile(end, u));
        const v = [a, b, p(u, t, 0.047), p(u, s, 0.047)];
        if (side > 0) v.reverse();
        quad(...v, curb);
        for (const h of [0.42, 0.97]) rod(a.add(Z.scale(h)), b.add(Z.scale(h)), 0.022, steel, 7);
        const n = Math.ceil((t - s) / 1.6);
        for (let k = Number(s === landing); k <= n; ++k) {
          const point = a.add(b.sub(a).scale(k / n));
          rod(point, point.add(Z.scale(0.97)), 0.024, steel, 8);
        }
      }
    }
  });
}

export function bicycleRings() {
  const frame = new M(0x8c938f, 0.53),
    cap = new M(0xd6d5cf, 0.47);
  // Leave both the diagonal stair and the turning area at the head clear.
  for (const [x, y, dx, dy, count] of [
    [733.98, -171.3, 0.91, -0.22, 9],
    [741.39, -181.37, 0.21, 0.97, 8],
  ]) {
    const axis = new V(dy, -dx).unit();
    for (let i = 0; i < count; ++i) {
      const point = new V(x + i * dx, y + i * dy, 0.11);
      rod(point, point.add(Z.scale(1.03)), 0.04, frame, 9);
      rod(point.add(Z.scale(1.015)), point.add(Z.scale(1.072)), 0.046, cap, 9);
      ring(point.add(Z.scale(0.588)), axis, Z, 0.27, 0.022, frame, 16);
      rod(point, point.add(Z.scale(0.076)), 0.078, joint, 9);
    }
  }
}
