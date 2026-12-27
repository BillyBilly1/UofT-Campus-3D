// Sussex Ave. Elevation coordinates are metres from the left jamb looking
// in from the street. The positive depth axis goes into the room.
import { flue, brickwork } from '../flues.js';
import { M, group } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../../simulation/campus/coordinates.js';
import { B, face, quad, rod } from '../../core/geometry.js';
import { light, room, panel, pane, arch, stroke, skin } from '../circle-west-masonry.js';
import { place, emitter, Dice } from '../design.js';
import { inscription } from '../../../chinatown/buildings/dundas-inscriptions.js';
import { sussexFlights } from '../../../../simulation/campus/robarts-sussex.js';

export {
  B,
  V,
  M,
  group,
  X,
  Y,
  Z,
  face,
  quad,
  rod,
  light,
  room,
  panel,
  pane,
  arch,
  stroke,
  skin,
  emitter,
  place,
  Dice,
  inscription,
};
export const ivory = new M(0xe6e0d3, 0.14),
  silver = new M(0xb2b2aa, 0.37),
  slate = new M(0x46444a, 0.13),
  lead = new M(0x45464a, 0.315),
  pitch = new M(0x2c2d31, 0.22),
  coal = new M(0x242626, 0.337),
  stone = new M(0x968174, 0.0216),
  trim = new M(0xc4b5a0, 0.0212),
  concrete = new M(0xb9ad9d, 0.0214),
  glass = new M(0xa6b9c6, -6),
  lightbulb = new M(0xffdd92, 1.61),
  oak = new M(0x734830, 0.0218),
  leaf = new M(0x2e584c, 0.18),
  bronze = new M(0x613733, 0.27);
export const red = (hex) => new M(hex, 0.0215);
export const directions = [X, Y, X.scale(-1), Y.scale(-1)];
export const turn = (x, y, heading, draw) => place(new V(x, y), directions[heading], draw);
export function line(x, y, z, u, v, h, r, m, n = 6, end = -1) {
  rod(new V(x, y, z), new V(u, v, h), r, m, n, end);
}

// Narrow primed timber, brick reveals and hung sashes. A fixed local seed
// controls blinds, rooms and lights without advancing the district RNG.
export const opening = (x, w, a, b, cols = 1, opts = {}) => ({ ...light(x, w, a, b, opts.rise), cols, ...opts });
export function wall(l, r, y, z, h, m, holes = [], seed = 17) {
  skin(l, r, z, h, m, holes, y);
  holes.forEach((f, i) => {
    if (f.void) return;
    const { x, r: w, z: t, low: b, rise, cols, door, depth = 0.18, frame = ivory } = f;
    const a = x - w,
      c = x + w,
      d = y + depth;
    const key = Math.round(x * 1709 + t * 99 + y * 73 + seed * 67 + i * 915);
    const reveal = f.reveal ?? m;
    face(new V(a, y, b), Y.scale(depth + 0.02), Z.scale(t - b), reveal);
    face(new V(c, y, b), Z.scale(t - b), Y.scale(depth + 0.02), reveal);
    if (rise) arch(x, y - 0.029, t, w, rise, 0.112, depth + 0.066, f.head ?? m, false, 16, reveal);
    else {
      face(new V(a, y, t), Y.scale(depth + 0.02), X.scale(2 * w), reveal);
      if (f.head) B(a - 0.075, y - 0.051, t, c + 0.075, y + 0.04, t + 0.158, f.head);
    }
    B(a - 0.071, y - 0.091, b - 0.088, c + 0.071, d + 0.025, b, f.sill ?? trim);
    pane(f, d + 0.011, f.glass ?? new M(key % 3 ? 0x96a7b4 : 0xc2cac8, b > 4 ? -7 : -6));
    const use = door ? 'vestibule' : (f.use ?? (b < 6 && key % 4 !== 1 ? 'study' : 'office'));
    room(f, key, d + 0.028, f.room ?? 1.43, use);
    if (!door && use === 'office' && key % 3 !== 0) {
      const low = t - (t - b) * (0.19 + (key % 5) * 0.086);
      panel(a, c, d + 0.11, low, t + rise, new M(key % 2 ? 0xaaa398 : 0x898885, 0.181));
      B(a, d + 0.085, low - 0.015, c, d + 0.134, low + 0.011, lead);
    }
    const bar = door ? 0.082 : (f.bar ?? 0.058);
    for (let i = 0; i <= cols; i++) {
      const v = a + (2 * w * i) / cols;
      panel(v - bar / 2, v + bar / 2, d - 0.012, b, t, frame);
    }
    for (const u of [b, t - bar]) panel(a, c, d - 0.016, u, u + bar, frame);
    if (rise > 0.058) arch(x, d - 0.024, t, w - 0.05, rise - 0.05, 0.054, 0.038, frame, false, 16, frame);
    if (door) {
      const top = Math.min(b + 2.05, t);
      panel(a, c, d - 0.022, top - 0.084, top, frame);
      if (!f.clear) {
        for (let j = 0; j < cols; j++) {
          const l = a + (2 * w * j) / cols,
            r = l + (2 * w) / cols;
          B(l + 0.022, d - 0.026, b + 0.048, r - 0.022, d + 0.013, b + 0.93, frame);
          B(l + 0.102, d - 0.042, b + 0.171, r - 0.102, d - 0.025, b + 0.812, f.inlay ?? bronze);
          B(l + 0.047, d - 0.023, b + 0.87, l + 0.113, d + 0.011, top, frame);
          B(r - 0.047, d - 0.023, b + 0.87, r - 0.113, d + 0.011, top, frame);
        }
      }
      const hand = cols > 1 ? x - 0.108 : c - 0.151;
      line(hand, d - 0.034, b + 0.913, hand, d - 0.127, b + 0.919, 0.031, silver);
      line(hand, d - 0.115, b + 0.918, hand - 0.116, d - 0.115, b + 0.918, 0.023, silver);
      if (f.clear) line(hand, d - 0.115, b + 0.918, hand, d - 0.115, b + 1.41, 0.016, silver);
    } else if (f.split !== false) {
      const u = b + (t - b) * (f.split ?? 0.49);
      panel(a, c, d - 0.023, u - 0.028, u + 0.028, frame);
      if (f.lights)
        for (let j = 1; j < cols * 3; j++)
          panel(a + (2 * w * j) / (3 * cols) - 0.009, a + (2 * w * j) / (3 * cols) + 0.009, d - 0.029, u, t, frame);
    }
  });
}
export const door = (x, base, w = 1.1, frame = leaf, opts = {}) =>
  opening(x, w, base, base + 2.36, 1, { door: true, frame, ...opts });

export function plinth(a, b, d, z = 0.94, paint = stone) {
  B(a, d - 0.033, -0.23, b, d + 0.22, z, paint);
  B(a - 0.035, d - 0.078, z - 0.124, b + 0.035, d + 0.195, z, trim);
}

export function downpipe(x, y, h) {
  line(x, y - 0.067, 0.34, x, y - 0.067, h, 0.044, lead);
  line(x, y - 0.067, 0.339, x, y - 0.29, 0.21, 0.043, lead);
  for (let z = 0.77; z < h - 0.1; z += 2.37) B(x - 0.067, y - 0.129, z, x + 0.067, y + 0.014, z + 0.033, silver);
}

export function porchLight(x, y, z, power = 3.8) {
  B(x - 0.132, y - 0.104, z - 0.082, x + 0.132, y + 0.091, z + 0.03, lead);
  B(x - 0.092, y - 0.082, z - 0.227, x + 0.092, y + 0.061, z - 0.082, lightbulb);
  if (power) emitter(new V(x, y - 0.156, z - 0.28), 2.88, power, 0xffcb85);
}

// Rail pickets follow the ramp or lintel. The sloping top rail is round
// wrought iron on the laneway and painted wood on the Huron verandas.
export function railing(x, y, z, u, v, h, m = coal, height = 0.86, pitch = 0.144, r = 0.016, noFirst = false) {
  const count = Math.max(1, Math.round(Math.hypot(u - x, v - y) / pitch));
  for (let j = noFirst ? 1 : 0; j <= count; j++) {
    const q = j / count,
      a = x + (u - x) * q,
      b = y + (v - y) * q,
      c = z + (h - z) * q;
    const d = j === 0 || j === count ? r * 1.56 : r;
    B(a - d, b - d, c - 0.012, a + d, b + d, c + height, m);
  }
  line(x, y, z + height, u, v, h + height, r * 1.76, m);
  if (pitch < 0.23) line(x, y, z + 0.105, u, v, h + 0.105, r * 1.27, m, 5);
}

export function stairs(name, rail = ivory, paint = concrete, runout = 1.24) {
  const f = sussexFlights[name];
  place(new V(f.x, f.y), new V(f.c, f.s), () => {
    const l = f.shift - f.across / 2,
      r = f.shift + f.across / 2,
      w = f.width / 2;
    const edge = -f.deck - f.run * f.count;
    B(l, -f.deck, 0.088, r, 0, f.top, paint);
    for (let i = 0; i < f.count; i++) {
      const d = edge + i * f.run,
        z = 0.178 + (i + 1) * f.rise;
      B(-w, d, 0.113, w, d + f.run, z, paint);
      B(-w - 0.01, d - 0.022, z - 0.042, w + 0.01, d + 0.077, z + 0.005, trim);
    }
    if (runout > 0) B(-w, edge - runout, 0.061, w, edge, 0.178, concrete);
    if (!rail) return;
    for (const s of [-1, 1]) {
      const at = s * (w - 0.038),
        a = s < 0 ? l + 0.039 : r - 0.039;
      const hasReturn = Math.abs(a - at) > 0.32;
      if (hasReturn) railing(a, -f.deck, f.top, at, -f.deck, f.top, rail);
      railing(a, -f.deck, f.top, a, -0.066, f.top, rail, 0.86, 0.144, 0.016, hasReturn);
      railing(at, edge + 0.088, 0.178 + f.rise, at, -f.deck, f.top, rail, 0.834, 0.31, rail === coal ? 0.014 : 0.029);
    }
  });
}

export function chimney(x, y, z, h, m) {
  B(x - 0.317, y - 0.233, z, x + 0.317, y + 0.233, h, brickwork(m));
  B(x - 0.357, y - 0.282, h - 0.232, x + 0.357, y + 0.282, h - 0.143, m);
  B(x - 0.386, y - 0.317, h - 0.108, x + 0.386, y + 0.317, h, stone);
  for (const s of [-1, 1]) {
    flue(x + s * 0.16, y, h - 0.005, 0.278, 0.103, { metal: true, material: bronze, rim: lead, sides: 8 });
  }
}

// Side-gabled slate roof with returns and metal ridges. hip=0 leaves
// a full gable. The front gables below penetrate the main roof.
export function roof(a, b, y, e, z, h, m, hip = 0, finish = slate) {
  const mid = (y + e) / 2,
    l = a - 0.212,
    r = b + 0.212,
    front = y - 0.231,
    back = e + 0.236;
  const p = new V(l, front, z),
    q = new V(r, front, z),
    u = new V(r, back, z),
    v = new V(l, back, z);
  const s = new V(a + hip, mid, h),
    t = new V(b - hip, mid, h);
  quad(p, q, t, s, finish);
  quad(v, s, t, u, finish);
  quad(v, p, s, s, hip ? finish : m);
  quad(q, u, t, t, hip ? finish : m);
  B(l, front, z - 0.171, r, back, z, finish);
  for (const edge of [front, back]) {
    B(l, edge - 0.038, z - 0.149, r, edge + 0.038, z + 0.027, lead);
    line(l, edge, z + 0.024, r, edge, z + 0.024, 0.051, pitch, 5);
    for (let k = 1; k < 10; k++) {
      const f = k / 10,
        d = edge + (mid - edge) * f,
        top = z + (h - z) * f;
      const x = l + (s.x - l) * f,
        w = r + (t.x - r) * f;
      face(new V(x, d, top + 0.007), X.scale(w - x), new V(0, (mid - edge) * 0.006, (h - z) * 0.006), lead);
    }
  }
  line(a + hip - 0.07, mid, h, b - hip + 0.07, mid, h, 0.079, lead);
}

export function gable(x, y, z, w, rise, length, m, paint = ivory, detail = 0) {
  const h = z + rise;
  const a = new V(x - w, y, z - 0.034),
    b = new V(x + w, y, z - 0.034),
    c = new V(x, y, h);
  quad(a, b, c, c, m);
  const deep = Y.scale(length);
  quad(b.add(deep), a.add(deep), c.add(deep), c.add(deep), slate);
  for (const s of [-1, 1]) {
    const p = new V(x + s * (w + 0.141), y - 0.195, z - 0.113),
      q = new V(x, y - 0.195, h + 0.101);
    if (s > 0) quad(p, p.add(deep), q.add(deep), q, slate);
    else quad(q, q.add(deep), p.add(deep), p, slate);
    stroke(p.x, p.y, p.z, q.x, q.z, 0.141, paint, 0.199);
    stroke(p.x + s * 0.012, p.y - 0.031, p.z + 0.069, q.x, q.z + 0.087, 0.05, lead, 0.217);
    if (detail) {
      stroke(x + s * w * 0.62, y - 0.074, z + 0.11, x, rise * 0.74 + z, 0.064, paint, 0.059);
      for (let i = 0; i < 4; i++) {
        const u = x + s * w * (0.135 + i * 0.12);
        B(u - 0.031, y - 0.097, z + 0.085, u + 0.031, y - 0.035, z + rise * (0.584 - i * 0.139), paint);
      }
    }
  }
  if (detail) B(x - w + 0.17, y - 0.111, z + 0.031, x + w - 0.17, y + 0.074, z + 0.13, paint);
}

// The two-storey bays on Sussex and Huron have masonry on all three
// facets. Narrow side lights sit in their own short, splayed reveals.
export function oriel(x, y, width, depth, h, m, frame, seed, head = null) {
  const w = width / 2,
    c = w * 0.49;
  const points = [
    [x - w, y],
    [x - c, y - depth],
    [x + c, y - depth],
    [x + w, y],
  ];
  for (let i = 0; i < 3; i++) {
    const [a, b] = points[i],
      [u, v] = points[i + 1],
      dir = new V(u - a, v - b);
    place(new V(a, b), dir.unit(), () => {
      const length = dir.len(),
        mid = length * 0.5,
        front = i === 1;
      const span = length - (front ? 0.48 : 0.39);
      const holes = [
        opening(mid, span, 1.704, 3.757, front && span > 1.18 && seed !== 52 ? 2 : 1, {
          frame,
          head,
          bar: seed === 52 ? 0.087 : 0.057,
          split: 0.722,
          room: 0.81,
        }),
        opening(mid, span, 4.867, 6.678, front && span > 1.18 && seed !== 52 ? 2 : 1, {
          frame,
          head,
          bar: seed === 52 ? 0.087 : 0.057,
          room: 0.83,
        }),
      ];
      plinth(0, length, 0, 1.135);
      wall(0, length, 0, 1.135, h, m, holes, seed + i);
      B(0, -0.036, 4.062, length, 0.042, 4.119, m);
      B(-0.03, -0.084, h - 0.254, length + 0.03, 0.084, h - 0.131, frame);
      if (head) B(-0.033, -0.08, 3.756, length + 0.033, 0.015, 3.966, head);
    });
  }
  const p = points.map(([u, v]) => new V(u, v, h));
  quad(...p, lead);
  for (const s of [-1, 1])
    B(x + s * c - 0.041, y - depth - 0.042, 1.156, x + s * c + 0.041, y - depth + 0.08, h - 0.165, m);
}

// Flat-roofed back additions vary in depth. Put the service door and
// upstairs windows into the return itself, leaving the yard walk clear.
export function backWing(a, b, y, d, h, m, seed, frame = ivory, openLeft = false) {
  const w = b - a;
  turn(b, d, 2, () => {
    const holes = [opening(w * 0.28, 1.01, 1.237, 2.82, 1, { frame }), door(w * 0.73, 0.208, 1.04, lead)];
    if (h > 4.81) {
      holes.push(opening(w * 0.281, 1.08, 4.186, Math.min(h - 0.312, 5.69), 1, { frame }));
      if (w > 4.11) holes.push(opening(w * 0.734, 0.85, 4.184, Math.min(h - 0.326, 5.72), 1, { frame }));
    }
    wall(0, w, 0, -0.15, h, m, holes, seed);
    B(w * 0.731 - 0.792, -0.76, 0.099, w * 0.731 + 0.79, 0, 0.209, concrete);
    B(w * 0.73 - 0.824, -0.68, 2.702, w * 0.73 + 0.811, 0.017, 2.794, lead);
    downpipe(0.203, 0, h);
    for (const x of [0.22, 0.42]) {
      B(x, -0.064, 0.381, x + 0.118, 0.051, 0.602, lead);
      line(x + 0.058, -0.087, 0.593, x + 0.058, -0.087, 1.752, 0.02, lead, 5);
    }
  });
  if (!openLeft) B(a, y, -0.18, a + 0.122, d, h, m);
  B(b - 0.122, y, -0.18, b, d, h, m);
  B(a - 0.056, y, h - 0.099, b + 0.056, d + 0.087, h + 0.035, lead);
  B(a + 0.232, y + 0.189, h + 0.035, b - 0.232, d - 0.151, h + 0.065, slate);
  if (seed % 2) {
    line(b - 0.831, d - 0.842, h, b - 0.831, d - 0.842, h + 0.495, 0.101, lead);
    line(b - 0.831, d - 0.842, h + 0.495, b - 0.831, d - 0.842, h + 0.551, 0.166, silver);
  }
}

export function border(x, y, w, d, seed, scale = 1) {
  const rng = new Dice(seed * 317449 + 555);
  B(x, y, 0.078, x + w, y + d, 0.146, new M(0x665445, 0.0217));
  // Small, faceted perennials in the beds, leaving gaps between plants.
  const count = Math.round(w * d * 3.14);
  for (let i = 0; i < count; i++) {
    const u = x + rng.sample(0.12, w - 0.12),
      v = y + rng.sample(0.12, d - 0.12);
    const height = rng.sample(0.211, 0.537) * scale;
    const color = new M(rng.pick([0x66783b, 0x789449, 0x415431, 0x3c562b, 0x526b49, 0x4c733d]), -0.76);
    for (let j = 0; j < 6; j++) {
      const angle = rng.sample(-0.31, 0.31) + j * 1.047,
        dir = new V(Math.cos(angle), Math.sin(angle));
      const base = new V(u, v, 0.14),
        tip = base.add(dir.scale(height * rng.sample(0.44, 0.97))).add(Z.scale(height * rng.sample(0.52, 1)));
      const mid = base
          .add(tip)
          .scale(0.5)
          .add(Z.scale(height * 0.407)),
        offset = Z.cross(dir).scale(height * rng.sample(0.106, 0.236));
      quad(base, mid.sub(offset), tip, mid.add(offset), color);
      if (j === 0 && i % 9 === 3) {
        const top = new V(tip.x, tip.y, 0.201 + height);
        line(u, v, 0.152, top.x, top.y, top.z, 0.008, color, 4);
        line(
          top.x,
          top.y,
          top.z - 0.009,
          top.x + 0.019,
          top.y,
          top.z + 0.041,
          0.044,
          new M(i % 2 ? 0xd9cda3 : 0xd99b50, -0.76),
          5,
          0.067,
        );
      }
    }
  }
}
