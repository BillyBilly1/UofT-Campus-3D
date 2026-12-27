import { M, group, block } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { Z } from '../../../simulation/campus/coordinates.js';
import {
  bridgeStart,
  bridgeEnd,
  bridgeY,
  bridgeTop,
  seatX,
  seating,
  theatreY,
  riser,
} from '../../../simulation/campus/philosophers.js';
import { B, rod, quad } from '../core/geometry.js';
import { Dice, place } from '../buildings/design.js';
import { groundAt } from '../../../simulation/campus/corridor.js';
import { emergencyPost } from '../streets/callbox.js';
import { bikeRing } from '../streets/equipment.js';
import { sedge, chips } from '../buildings/botany.js';
import { cycle } from './gerstein-garden.js';

const rail = new M(0x232426, 0.34);
const joint = new M(0x574f44, 0.12);
const cap = new M(0xbfb6a7, 0.0214);
const v = (x, y, z) => new V(x, y, z);

// The seats are cut from separate quarry blocks. Keep the broken vertical
// face behind the arris and leave a flat walking surface behind each row.
function amphitheatre() {
  const dice = new Dice(154061);
  const point = (r, t, z) => v(seatX(r, t), theatreY + t, z);
  const top = (a, b, s, t, z, paint) => quad(point(a, s, z), point(a, t, z), point(b, t, z), point(b, s, z), paint);
  const wall = (a, b, h, k, paint) =>
    quad(a.add(Z.scale(h)), b.add(Z.scale(h)), b.add(Z.scale(k)), a.add(Z.scale(k)), paint);
  const base = 0.18;
  for (let i = 0; i < 28; i++) {
    const s = -6.54 + (13.08 * i) / 28,
      t = s + 13.08 / 28;
    const edge = (y) => v(782.65, theatreY + y, base - 0.005);
    quad(
      edge(s),
      edge(t),
      point(seating[0], t, base),
      point(seating[0], s, base),
      new M(dice.tint(0xa9a49b, 0.049), 0.0224),
    );
  }
  for (const [row, radius] of seating.entries()) {
    const h = base + (row + 1) * 3 * riser;
    const back = seating[row + 1] ?? radius + 0.64;
    for (let y = -5.1; y < 5.099; ) {
      let end = Math.min(5.1, y + dice.sample(1.02, 1.82));
      if (end > 4.46) end = 5.1;
      const a = y + 0.006,
        b = end - 0.006;
      const stone = dice.pick([0xafa597, 0xbeb3a4, 0xb4a99e, 0xc5bcae, 0xbbafa2]);
      const z = h + dice.sample(-0.006, 0.006);
      const edge = (j, level) => {
        const t = a + ((b - a) * j) / 9;
        const r = radius + (level === 0 ? 0.026 : level === 3 ? 0 : dice.sample(-0.024, 0.039));
        return point(r, t, z - [0.42, 0.26, 0.044, 0][level] + (level === 1 ? dice.sample(-0.046, 0.046) : 0));
      };
      let prev;
      for (let j = 0; j <= 9; j++) {
        const now = [0, 1, 2, 3].map((k) => edge(j, k));
        if (j) {
          for (let k = 0; k < 3; k++)
            quad(prev[k], now[k], now[k + 1], prev[k + 1], new M(dice.tint(stone, k === 2 ? 0.05 : 0.14), 0.0214));
          top(radius, radius + 0.64, prev[3].y - theatreY, now[3].y - theatreY, z, new M(stone, 0.0214));
        }
        prev = now;
      }
      for (const s of [a, b]) wall(point(radius, s, 0), point(radius + 0.64, s, 0), base - 0.1, z, joint);
      if (row === 2) wall(point(back, b, 0), point(back, a, 0), 0.04, z, new M(0x928577, 0.0214));
      else
        for (let j = 0; j < 5; j++) {
          const d = y + ((end - y) * j) / 5;
          top(radius + 0.635, back + 0.04, d, d + (end - y) / 5, h - 0.016, new M(dice.tint(0x9e998e, 0.047), 0.0224));
        }
      y = end;
    }
    for (const sign of [-1, 1]) {
      const lo = sign < 0 ? -6.54 : 5.1,
        hi = lo + 1.44;
      for (let i = 0; i < 3; i++) {
        const r = radius + i * 0.31,
          next = i === 2 ? back : r + 0.31,
          z = h - (2 - i) * riser;
        wall(point(r, lo, 0), point(r, hi, 0), z - riser - 0.015, z, new M(0x8c8477, 0.0214));
        top(r, next, lo, hi, z, cap);
        top(r, r + 0.052, lo, hi, z + 0.003, new M(0xd4cdbf, 0.11));
        const t = sign * 6.54;
        wall(point(r, t, 0), point(next, t, 0), 0.05, z, new M(0x9b8e7c, 0.0214));
      }
    }
  }
  // Small interpretive marker at the southern end, no invented inscription.
  place(v(781.78, 394.19, 0.11), v(0.12, 0.993, 0).unit(), () => {
    B(-0.21, -0.04, 0, 0.21, 0.04, 1.33, new M(0x979991, 0.28));
    B(-0.214, -0.066, 0.57, 0.214, 0.052, 1.44, new M(0xdedcd3, 0.14));
    for (let j = 0; j < 13; j++) {
      if (j === 2 || j === 10) continue;
      B(-0.148, -0.068, 1.36 - j * 0.044, dice.sample(0.04, 0.148), -0.066, 1.369 - j * 0.044, joint);
    }
  });
}

function bridge() {
  const random = new Dice(54402);
  const at = (x, offset, dz = 0) => v(x, bridgeY(x) + offset, bridgeTop(x) + dz);
  const strip = (a, b, w, z, material) => {
    const p = a.add(v(0, -w / 2, 0)),
      q = b.add(v(0, -w / 2, 0)),
      width = v(0, w, 0),
      down = v(0, 0, -z);
    quad(p, q, q.add(width), p.add(width), material);
    quad(p.add(down), q.add(down), q, p, material);
    quad(q.add(width).add(down), p.add(width).add(down), p.add(width), q.add(width), material);
    quad(p.add(down), p.add(width).add(down), q.add(width).add(down), q.add(down), material);
  };
  const bay = (bridgeEnd - bridgeStart) / 20;
  for (let j = 0; j < 20; j++) {
    const a = bridgeStart + bay * j,
      b = a + bay;
    strip(at(a, 0, -0.041), at(b, 0, -0.041), 2.92, 0.12, joint);
    for (let i = 0; i < 10; i++) {
      const x = a + (bay * i) / 10;
      strip(at(x + 0.002, 0), at(x + bay / 10 - 0.002, 0), 2.91, 0.048, new M(random.tint(0x94867a, 0.068), 0.0218));
    }
    for (const s of [-1, 1]) {
      const side = s * 1.39;
      strip(at(a, side, -0.02), at(b, side, -0.02), 0.16, 0.25, new M(0x736e65, 0.0214));
      if (j % 3 === 2) {
        const p = at(a, side * 0.84, -0.15);
        B(p.x - 0.14, p.y - 0.14, 0.06, p.x + 0.14, p.y + 0.14, p.z, new M(0x8b8071, 0.0214));
      }
      if (j === 0) continue;
      const p = at(a, side),
        q = at(b, side);
      rod(p.sub(Z.scale(0.19)), p.add(Z.scale(1.06)), 0.039, rail, 8);
      for (const z of [0.14, 0.32, 0.5, 0.68, 0.86, 1.06]) {
        if (j < 19) rod(p.add(Z.scale(z)), q.add(Z.scale(z)), z > 1 ? 0.038 : 0.014, rail, 6);
      }
      if (j === 1 || j === 19) {
        let prev = p.add(Z.scale(1.06));
        for (let i = 1; i <= 12; i++) {
          const a = (i * Math.PI) / 12;
          const next = p.add(v((j === 1 ? -1 : 1) * 0.32 * Math.sin(a), 0, 0.6 + 0.46 * Math.cos(a)));
          rod(prev, next, 0.035, rail, 7);
          prev = next;
        }
      }
    }
  }
}

// The March approach looks across parked cycles to the Trinity ironwork.
function westFence() {
  for (const [ax, ay, bx, by] of [
    [768.1, 349, 774.1, 384.5],
    [774.1, 384.5, 772.1, 416],
    [772.1, 416, 770.6, 452],
  ]) {
    const count = Math.ceil((by - ay) / 2.16);
    const point = (i) => {
      const x = ax + ((bx - ax) * i) / count,
        y = ay + ((by - ay) * i) / count;
      return v(x, y, groundAt(x, y) - 0.04);
    };
    for (let i = 0; i < count; i++) {
      const a = point(i),
        b = point(i + 1);
      for (const z of [0.22, 1.45, 1.58]) rod(a.add(Z.scale(z)), b.add(Z.scale(z)), 0.023, rail, 5);
      for (let k = 0; k < 15; k++) {
        const p = a.add(b.sub(a).scale(k / 15));
        rod(p.add(Z.scale(k ? 0.17 : 0)), p.add(Z.scale(k ? 1.69 : 1.77)), k ? 0.012 : 0.038, rail, 4);
      }
    }
  }
}

export function theatre() {
  group("Philosopher's Walk / Wiarton limestone amphitheatre and Trinity fence");
  amphitheatre();
  westFence();
  group("Philosopher's Walk / Edward Johnson footbridge and cycle parking");
  bridge();
  emergencyPost(785.49, 399.64);
  const d = new Dice(54051);
  for (let i = 0; i < 57; i++) {
    const y = 408.62 + i * 0.245,
      x = 781.598 + i * 0.0172;
    const w = d.sample(0.58, 0.84);
    quad(
      v(x + 0.42, y, 0.114),
      v(x + 0.44, y + 0.245, 0.114),
      v(x - w, y + 0.245, 0.114),
      v(x - w, y, 0.114),
      new M(d.tint(0x70563e, 0.069), 0.0217),
    );
    for (let j = 0; j < 12; j++) chips(v(x + d.sample(-w, 0.36), y + d.sample(0, 0.25), 0.119), d, 1.34);
    sedge(v(x - w, y, 0.111), d, 0.133, d.sample(0.06, 0.18), 7, true);
  }
  for (let i = 0; i < 7; i++) {
    const y = 409.35 + i * 1.99,
      x = 781.64 + i * 0.14;
    bikeRing(x, y, 0.125, 1.48, false);
    if (i === 0 || i === 3 || i === 5) {
      cycle(x - 0.17, y, i === 3 ? 4.65 : 1.43);
      block(x - 0.28, y - 0.78, x - 0.06, y + 0.78);
    }
  }
}
