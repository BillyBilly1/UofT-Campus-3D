// Masonry bays and wooden porches. All dimensions are in metres. Each
// porch landing shares its limits with the player's surface solver.
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { porchFlights } from '../../../../simulation/campus/robarts-huron.js';
import { B, face, quad } from '../../core/geometry.js';
import { place, Dice } from '../design.js';
import { room, panel, stroke } from '../circle-west-masonry.js';
import { ivory, iron, zinc, sill, slate, east, wall, cut, edge } from './huron-detail.js';

export function landing(index, paint, nose, base = paint) {
  const [front, u, w, n, run, rise, back, a, b] = porchFlights[index];
  const z = 0.17 + n * rise;
  B(back - 0.003, a, 0.128, front, b, z - 0.076, base);
  B(back - 0.01, a, z - 0.076, front + 0.04, b, z, paint);
  const boardCount = Math.floor((front - back) / 0.177);
  for (let j = 1; j < boardCount; ++j) {
    const m = front - ((front - back) * j) / boardCount;
    face(new V(m, a + 0.015, z + 0.006), new V(0.008, 0), new V(0, b - a - 0.03), iron);
  }
  for (let j = 0; j < n; ++j) {
    const x = front + j * run,
      top = z - rise * j;
    B(x, u - w / 2, 0.141, x + run, u + w / 2, top - 0.042, paint);
    B(x, u - w / 2, top - 0.045, x + run + 0.021, u + w / 2, top, nose);
  }
  return z;
}

// Square wood handrail on the raking string. The flight is open at the
// top and bottom; no invisible box around the deck or landing.
export function rake(index, colour, h = 0.918) {
  const [front, u, w, n, run, rise] = porchFlights[index];
  const z = 0.17 + n * rise;
  const end = front + run * (n - 0.395);
  for (const y of [u - w * 0.5, u + w * 0.5]) {
    edge(front, y, z + h, end, y, 0.17 + h + rise * 0.422, 0.048, colour);
    for (let j = 0; j <= n; j++) {
      const a = front + ((end - front) * j) / n;
      const t = j === 0 || j === n ? 0.053 : 0.026;
      B(a - t, y - t, 0.174, a + t, y + t, z + h - rise * j + 0.047, colour);
    }
  }
}

export function pier(u, z, brick, w = 0.434, chip = false) {
  const r = w / 2;
  B(u - r, -r, 0.125, u + r, r, z, brick);
  B(u - r - 0.053, -r - 0.047, z - 0.155, u + r + 0.053, r + 0.047, z - 0.054, sill);
  B(u - r - 0.026, -r - 0.023, z - 0.054, u + r + 0.026, r + 0.023, z, ivory);
  if (!chip) return;
  const d = new Dice(Math.round(u * 1139));
  const exposed = new M(0x955948, 0.0215),
    mud = new M(0xa9a69c, 0.0214);
  for (let i = 0; i < 3; i++) {
    const axis = [new V(0, -1), new V(1, 0), new V(0, 1)][i];
    place(new V(u + axis.y * r, -axis.x * r), axis, () => {
      for (let k = 0; k < 16; k++) {
        const h = 0.173 + 0.09 * k;
        if (h + 0.088 >= z - 0.153) break;
        panel(-r, r, -0.006, h, h + 0.009, mud);
        for (let j = 0; j < 3; j++) {
          const a = -r + j * 0.212 - (k % 2) * 0.107,
            b = Math.min(r, a + 0.201);
          if (a > r) continue;
          if (d.sample() < 0.714 - h * 0.32 && b - Math.max(a, -r) > 0.049) {
            const x = d.sample(Math.max(a, -r), b - 0.026);
            const top = h + d.sample(0.044, 0.086);
            quad(
              new V(x, -0.011, h + 0.012),
              new V(b, -0.011, h + 0.017),
              new V(b - 0.006, -0.011, top),
              new V(x + 0.011, -0.011, top - 0.009),
              exposed,
            );
          }
          if (a > -r) panel(a - 0.01, a, -0.008, h + 0.009, h + 0.09, mud);
        }
      }
    });
  }
}

export function spindle(u, z, top, r = 0.117, colour = ivory) {
  edge(u, 0, z + 0.093, u, 0, top - 0.13, r, colour, 10, r * 0.854);
  for (const h of [z, top - 0.125]) {
    B(u - r * 1.37, -r * 1.37, h, u + r * 1.37, r * 1.37, h + 0.053, colour);
    edge(u, 0, h + 0.052, u, 0, h + 0.098, r * 1.252, colour, 10, r * 1.09);
    edge(u, 0, h + 0.098, u, 0, h + 0.13, r * 1.117, colour, 10);
  }
}

export function rails(a, b, d, z, h, finish, pitch = 0.223, turned = false) {
  const count = Math.round((b - a) / pitch);
  for (const u of [z + 0.104, z + h]) B(a, d - 0.059, u - 0.045, b, d + 0.059, u + 0.046, finish);
  B(a - 0.022, d - 0.071, z + h + 0.041, b + 0.022, d + 0.071, z + h + 0.069, finish);
  const shape = turned
    ? [
        [0.137, 0.96],
        [0.26, 0.757],
        [0.52, 1.31],
        [0.75, 0.756],
        [0.89, 1.07],
        [0.975, 1.07],
      ]
    : [
        [0.137, 1],
        [0.847, 1],
        [0.887, 1.3],
        [0.943, 1.3],
        [0.974, 1.585],
      ];
  for (let i = 0; i < count; i++) {
    const x = a + ((i + 0.5) * (b - a)) / count;
    for (let j = 1; j < shape.length; j++) {
      const [f, p] = shape[j - 1],
        [g, q] = shape[j];
      const r = p * pitch * 0.249,
        s = q * pitch * 0.249;
      const l = z + f * h,
        t = z + g * h;
      quad(
        new V(x - r, d - 0.027, l),
        new V(x + r, d - 0.027, l),
        new V(x + s, d - 0.027, t),
        new V(x - s, d - 0.027, t),
        finish,
      );
      for (const dir of [-1, 1])
        face(new V(x + dir * r, d - 0.027, l), new V(0, 0.054), new V(dir * (s - r), 0, t - l), finish);
      quad(
        new V(x - r, d + 0.027, l),
        new V(x + r, d + 0.027, l),
        new V(x + s, d + 0.027, t),
        new V(x - s, d + 0.027, t),
        finish,
      );
    }
  }
}

// A single three-sided sunroom has one deep interior behind all three
// windows. The wall behind it is cut away, including the shallow cheeks.
export function oriel(u, d, w, centre, base, top, levels, paint, trim, seed, options = {}) {
  const { rise = 0, hood = zinc, shade = sill, relief = false, vertical = 1 } = options;
  const plan = [
    [-w / 2, 0],
    [-centre / 2, -d],
    [centre / 2, -d],
    [w / 2, 0],
  ];
  for (const [k, [lo, hi]] of levels.entries()) {
    const f = cut(u, w - 0.08, lo, hi, { rise });
    room(f, seed * 83 + k * 119, 0.002, 1.512, 'office');
  }
  const seal = (z, material) => {
    const p = plan.map(([a, y]) => new V(u + a, y, z));
    if (z === base) quad(p[3], p[2], p[1], p[0], material);
    else quad(...p, material);
    face(new V(u - w / 2, 0, z), new V(w, 0), new V(0, 0.178), material);
  };
  for (const [lo] of levels) seal(Math.max(base + 0.063, lo - 0.673), shade);
  seal(base, shade);
  seal(top + 0.131, hood);
  for (let i = 0; i < 3; i++) {
    const [x, y] = plan[i],
      [x1, y1] = plan[i + 1];
    const span = Math.hypot(x1 - x, y1 - y);
    place(new V(u + x, y), new V(x1 - x, y1 - y).unit(), () => {
      const holes = levels.map(([lo, hi]) =>
        cut(span / 2, span - (i === 1 ? 0.296 : 0.259), lo, hi, {
          rise,
          trim,
          sill: shade,
          count: i === 1 ? vertical : 1,
          depth: 0.091,
          arch: shade,
          fine: hi < 8,
          backed: false,
        }),
      );
      wall(0, span, base, top, paint, holes, seed + i);
      B(-0.035, -0.088, top - 0.173, span + 0.034, 0.086, top - 0.107, shade);
      B(-0.057, -0.125, top - 0.098, span + 0.057, 0.097, top + 0.14, hood);
      if (relief) {
        for (const [lo] of levels) {
          const h = lo - 0.721;
          B(0.087, -0.047, h, span - 0.087, 0.061, h + 0.422, trim);
          panel(0.142, span - 0.142, -0.052, h + 0.047, h + 0.373, paint);
        }
        B(-0.031, -0.068, base + 0.063, 0.074, 0.044, top - 0.12, shade);
      }
    });
  }
  if (relief)
    for (const [x, y] of plan) {
      edge(u + x, y, base - 0.097, u + x, y, top, 0.052, trim, 6);
      edge(u + x, y, base - 0.294, u + x, y, base + 0.11, 0.021, trim, 8, 0.114);
    }
}

export function hood(x, a, b, back, z, rise, edgeColour, underside, roof = slate) {
  const p = new V(x, a, z),
    axis = new V(0, b - a),
    grade = new V(back - x, 0, rise),
    gauge = new V(0, 0, 0.11);
  face(p, grade, axis, underside);
  const lines = Math.max(3, Math.round((b - a) / 0.166));
  for (let i = 1; i < lines; i++) face(p.add(new V(0, ((b - a) * i) / lines, -0.005)), grade, new V(0, 0.009), slate);
  face(p.add(gauge), axis, grade, roof);
  face(p, axis, gauge, edgeColour);
  face(p, gauge, grade, edgeColour);
  face(p.add(axis), grade, gauge, edgeColour);
  B(x - 0.039, a, z + 0.062, x + 0.02, b, z + 0.156, roof);
  B(x - 0.058, a - 0.015, z - 0.037, x + 0.022, b + 0.021, z + 0.053, edgeColour);
  B(x - 0.361, a, z - 0.172, x - 0.226, b, z + 0.077, edgeColour);
  for (const y of [a + 0.187, b - 0.187]) B(back, y - 0.069, z - 0.164, x - 0.243, y + 0.067, z, edgeColour);
}

// Parallel-to-street roof. The dormer boards terminate in the pitch and
// the cheek does not pass through the sash. Heights describe eaves and ridge.
export function gable(x0, x1, a, b, z, h, paint, verge, roof = slate, ridge = (x0 + x1) / 2) {
  for (const y of [a, b]) {
    const p = new V(x0, y, z),
      q = new V(x1, y, z),
      r = new V(ridge, y, h);
    if (y === a) quad(p, q, r, r, paint);
    else quad(q, p, r, r, paint);
    southBarge(y, p, q, r, verge);
  }
  for (const [x, s] of [
    [x0, -1],
    [x1, 1],
  ]) {
    const rise = (0.121 * (h - z)) / Math.abs(x - ridge);
    const p = new V(x + 0.121 * s, a - 0.106, z - rise),
      v = new V(0, b - a + 0.212);
    const slope = new V(ridge - p.x, 0, h - z + rise);
    if (s > 0) face(p, v, slope, roof);
    else face(p, slope, v, roof);
    for (const u of [p, p.add(v)]) {
      const e = u === p ? 0.194 : -0.194;
      if (e * s > 0) face(u, slope, new V(0, e, 0), verge);
      else face(u, new V(0, e, 0), slope, verge);
    }
    B(p.x - 0.048, a - 0.128, p.z - 0.179, p.x + 0.048, b + 0.128, p.z + 0.012, verge);
    edge(p.x + s * 0.068, a - 0.162, p.z - 0.021, p.x + s * 0.068, b + 0.164, p.z - 0.021, 0.069, zinc, 8);
  }
  edge(ridge, a - 0.171, h, ridge, b + 0.197, h, 0.086, roof, 8);
}
function southBarge(y, p, q, r, paint) {
  for (const v of [p, q]) stroke(v.x, y - 0.123, v.z - 0.031, r.x, r.z - 0.027, 0.133, paint, 0.246);
}

export function dormer(x, u, width, z, t, back, trim, paint, paired = false) {
  const a = u - width / 2,
    b = u + width / 2;
  east(x, () => {
    wall(a, b, z, t, paint, [
      cut(u, width - 0.382, z + 0.164, t - 0.177, {
        count: paired ? 2 : 1,
        trim,
        split: (t + z) / 2,
        room: 0.63,
        depth: 0.076,
        bar: 0.055,
      }),
    ]);
    quad(new V(a, 0, t), new V(b, 0, t), new V(u, 0, t + 0.424), new V(u, 0, t + 0.424), paint);
    for (const x0 of [a, b]) {
      const p = new V(x0, 0, z),
        side = new V(0, back),
        height = new V(0, 0, t - z);
      const leading = new V(x0, -0.163, t),
        barge = new V(u - x0, 0, 0.435),
        depth = new V(0, back + 0.163);
      if (x0 === a) {
        face(p, height, side, slate);
        face(leading, barge, depth, iron);
      } else {
        face(p, side, height, slate);
        face(leading, depth, barge, iron);
      }
      stroke(x0, -0.171, t, u, t + 0.434, 0.106, trim, 0.218);
    }
    B(a - 0.042, -0.137, t - 0.089, b + 0.042, 0.015, t + 0.036, trim);
    B(a - 0.091, -0.094, z - 0.093, b + 0.091, 0.058, z + 0.077, sill);
  });
}
