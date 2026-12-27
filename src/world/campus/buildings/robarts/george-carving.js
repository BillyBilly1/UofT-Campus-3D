// Measured in the local plane of a house wall. The two houses have
// different dressings and use different profiles for their stacks.
import { M } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { splitFace } from '../../../../engine/materials/masonry.js';
import { B, quad, rod } from '../../core/geometry.js';
import { Dice } from '../design.js';
import { sides, stroke, arch } from '../circle-west-masonry.js';
import { flue, openPot, flashing } from '../flues.js';

const v = (x, y, z) => new V(x, y, z);
const coal = new M(0x2d2c30, 0.153);
const copper = new M(0x565552, 0.451);
const bead = new M(0x96857a, 0.48);
const terracotta = new M(0xb06448, 0.0212);
const brick = new M(0x93432d, 0.0212);
const russet = new M(0x734132, 0.0212);
const walnut = new M(0x493029, 0.0218);
const sandstone = new M(0x907161, 0.0212);

export function brownstone(a, b, y, z, h, rows, seed) {
  const d = new Dice(19236 + seed);
  const colours = [0x8d7467, 0x805f51, 0x826251, 0x998371, 0x8d6a59, 0x765c50];
  const pitch = (h - z) / rows;
  for (let i = 0; i < rows; i++) {
    const t = z + i * pitch;
    let l = a;
    while (l < b - 0.039) {
      let r = l + d.sample(0.319, 0.79);
      if (r > b - 0.174) r = b;
      const m = new M(d.tint(d.pick(colours), 0.063), splitFace);
      const u = y - d.sample(0.023, 0.062);
      const A = v(l + 0.008, u, t + 0.006),
        C = v(r - 0.009, u + 0.006, t + pitch - 0.008);
      const E = v(r - 0.008, u + 0.012, t + 0.008),
        D = v(l + 0.006, u + 0.009, C.z);
      const p = v(
        l + (r - l) * d.sample(0.188, 0.811),
        u - d.sample(0.017, 0.037),
        t + d.sample(0.29, 0.68) * pitch,
      );
      const f = [A, E, C, D];
      for (let k = 0; k < 4; k++) {
        const a = f[k],
          b = f[(k + 1) % 4];
        quad(a, b, p, p, m);
        quad(b, a, v(a.x, y + 0.01, a.z), v(b.x, y + 0.01, b.z), k === 0 ? coal : m);
      }
      l = r;
    }
  }
}

// Double sash, putty lines and catches. The inner frame follows the
// individual jambs of narrow lights and canted bay windows.
export function joinery(f, back, n, trim, timber, transom, seed) {
  const { x, r, low, z, rise, pointed } = f;
  const a = x - r,
    b = x + r;
  const frame = back - 0.085;
  const w = (b - a) / n;
  const top = z + rise;
  for (const s of sides) {
    const t = x + s * (r + 0.131);
    for (const [dx, dy, l, m] of [
      [0.002, -0.324, 0.031, trim],
      [-0.146, -0.152, 0.019, timber],
    ]) {
      B(t + s * dx, back + dy, low, t + s * (dx + l), back + dy + 0.051, z, m);
    }
  }
  for (let j = 0; j < n; j++) {
    const l = a + j * w + 0.046,
      r = l + w - 0.092;
    for (const t of [l, r - 0.022]) B(t, frame, low + 0.036, t + 0.022, frame + 0.064, z - 0.034, timber);
    for (const t of [low + 0.073, transom - 0.043, transom + 0.049, z - 0.083]) {
      B(l, frame - 0.009, t - 0.011, r, frame + 0.027, t + 0.011, timber);
    }
    if (w > 0.637) {
      const c = (l + r) * 0.5;
      B(c - 0.054, back - 0.127, transom - 0.027, c + 0.055, frame, transom + 0.019, copper);
      B(c - 0.021, back - 0.142, transom + 0.01, c + 0.062, frame, transom + 0.038, bead);
      if ((seed + j) % 3 !== 0) {
        for (const t of [l + 0.094, r - 0.094])
          B(t - 0.009, frame + 0.014, transom + 0.049, t + 0.009, frame + 0.033, z - 0.052, timber);
        B(l, frame + 0.025, z - 0.153, r, frame + 0.043, z - 0.139, timber);
      }
    }
  }
  B(a - 0.149, back - 0.396, low - 0.132, b + 0.149, back - 0.212, low - 0.105, coal);
  B(a - 0.178, back - 0.403, low - 0.113, b + 0.178, back - 0.217, low - 0.067, trim);
  if (rise > 0.031) {
    arch(x, back - 0.335, z, r + 0.115, rise + 0.115, 0.041, 0.104, trim, pointed, 16);
  } else {
    B(a - 0.149, back - 0.326, z + 0.059, b + 0.149, back - 0.189, z + 0.141, trim);
    B(a - 0.186, back - 0.391, z + 0.139, b + 0.186, back - 0.219, z + 0.173, copper);
    for (const side of sides) {
      const t = x + side * (r + 0.067);
      B(t - 0.062, back - 0.364, top - 0.046, t + 0.064, back - 0.263, top + 0.086, trim);
    }
  }
}

export function leaders(x, y, h, low = 0.28) {
  const p = (t, b = 0) => v(x, y + b, t);
  rod(p(low), p(h - 0.29), 0.062, copper, 8);
  rod(p(h - 0.292), p(h, -0.129), 0.073, copper, 8);
  rod(p(low + 0.019), p(low - 0.123, -0.182), 0.064, copper, 8);
  rod(p(low - 0.109, -0.171), p(low - 0.132, -0.194), 0.056, coal, 8);
  for (let z = h - 0.479; z > low; z -= 1.776) {
    rod(p(z - 0.021), p(z + 0.061), 0.077, bead, 8);
    B(x - 0.086, y - 0.017, z - 0.008, x + 0.086, 0.051, z + 0.037, copper);
  }
  B(x - 0.143, y - 0.202, h - 0.148, x + 0.143, 0.043, h + 0.061, copper);
  B(x - 0.155, y - 0.213, h + 0.027, x + 0.155, 0.056, h + 0.078, bead);
}

export function modillions(a, b, y, z, n, m = walnut) {
  const step = (b - a) / n;
  B(a, y - 0.063, z - 0.056, b, y + 0.238, z + 0.058, m);
  B(a - 0.029, y - 0.094, z + 0.045, b + 0.029, y + 0.225, z + 0.093, copper);
  for (let j = 0; j < n; j++) {
    const x = a + (j + 0.5) * step,
      r = Math.min(step * 0.22, 0.094);
    B(x - r, y - 0.035, z - 0.157, x + r, y + 0.141, z - 0.044, m);
    B(x - r * 0.68, y + 0.027, z - 0.203, x + r * 0.68, y + 0.193, z - 0.137, m);
    if (j % 3 === 1) {
      const p = (u, t) => v(x, y + u, z + t);
      rod(p(0.143, -0.343), p(-0.025, -0.171), 0.063, m, 5);
      rod(p(0.141, -0.351), p(0.288, -0.349), 0.068, walnut, 5);
    }
  }
}

export function foldedSlate(cx, r, a, b, h, peak, hip = 0) {
  const rise = peak - h;
  const length = b - hip - a;
  const count = Math.max(1, Math.ceil(length / 0.483));
  // Short overlapping saddle ridge pieces with a cap at either end.
  for (let i = 0; i < count; i++) {
    const z = peak + 0.082;
    const y = a + (i * length) / count;
    const end = a + ((i + 1) * length) / count - 0.008;
    const p = (s, t) => v(cx + s * 0.172, t, z - Math.abs(s) * 0.122);
    for (const s of sides) {
      const points = [p(0, y), p(s, y), p(s, end), p(0, end)];
      quad(...(s < 0 ? points.reverse() : points), i % 4 === 1 ? bead : copper);
      if (i === 0 || i === count - 1) {
        const t = i === 0 ? y : end;
        rod(p(s, t), p(0, t), 0.038, coal, 4);
      }
    }
  }
  for (const s of sides) {
    const x = cx + s * r;
    const point = (u, d) => v(x - s * r * u, a - 0.014, h + rise * u + d);
    rod(point(0, -0.047), point(1, -0.047), 0.056, copper, 5);
    for (let j = 0; j < Math.ceil(r / 0.43); j++) {
      const t = (j + 0.424) / Math.ceil(r / 0.43);
      rod(point(t, -0.156), point(t, 0.037), 0.014, bead, 4);
    }
    B(x - 0.11, a, h - 0.136, x + 0.11, b, h - 0.079, copper);
    B(x - 0.136, a - 0.043, h - 0.107, x + 0.136, b + 0.025, h - 0.066, coal);
    B(x - 0.145, a - 0.045, h - 0.066, x + 0.145, b + 0.031, h - 0.032, copper);
    for (let u = a + 0.221; u < b; u += 1.089) B(x - 0.153, u, h - 0.143, x + 0.153, u + 0.041, h - 0.017, bead);
  }
}

// Tall red stacks on the Hoskin roof have paired shafts below a narrow
// corbel table. The east annex has a longer, square-sided breast. The
// chimney over the School of Missions is a plain tall parapet stack.
export function houseStack(x, y, z, h, width, paint, pots = 2, kind = 'paired') {
  const rx = width * 0.5,
    ry = 0.367;
  const edge = (a, b, r, m) => B(x - rx - r, y - ry - r, a, x + rx + r, y + ry + r, b, m);
  const crook = z + (h - z) * (kind === 'annex' ? 0.442 : 0.42);
  const paired = kind === 'paired';
  const mission = kind === 'mission';
  edge(z, h, 0, paint);
  edge(z, crook, 0.093, paint);
  edge(crook - 0.162, crook - 0.093, 0.119, paint);
  edge(crook - 0.095, crook - 0.032, 0.15, mission ? sandstone : terracotta);
  edge(crook - 0.039, crook + 0.027, 0.113, paint);
  if (!mission)
    flashing(x, y, kind === 'annex' ? 5.16 : Math.min(crook - 0.327, z + (h - z) * 0.28), rx + 0.093, ry + 0.093);
  const z0 = Math.min(h - 1.654, crook + 0.03);
  const corners = paired ? [x - rx + 0.044, x, x + rx - 0.044] : [x - rx + 0.056, x + rx - 0.056];
  for (const s of sides) {
    for (const u of corners) {
      B(u - 0.047, y + s * (ry - 0.064), z0, u + 0.047, y + s * (ry + 0.062), h - 0.411, paint);
      B(u - 0.063, y + s * (ry - 0.062), h - 0.609, u + 0.063, y + s * (ry + 0.077), h - 0.441, paint);
    }
    if (paired) {
      const c = x + s * rx * 0.503;
      const left = c - rx * 0.383,
        right = c + rx * 0.383;
      for (const j of sides) {
        const t = y + j * (ry + 0.018);
        B(left, t - 0.009, h - 1.032, right, t + 0.009, h - 0.721, brick);
        for (const k of sides) {
          const p = (x, z) => v(c + k * x, t + j * 0.019, z);
          rod(p(0, h - 0.733), p(rx * 0.312, h - 0.866), 0.022, terracotta, 4);
          rod(p(rx * 0.312, h - 0.866), p(0, h - 1.006), 0.022, terracotta, 4);
        }
      }
    }
    const a = x + s * rx;
    B(a - 0.037, y - 0.066, z0, a + 0.037, y + 0.066, h - 0.488, paint);
  }
  if (paired) {
    for (const [lo, hi, m, t] of [
      [1.374, 1.323, brick, 0.086],
      [1.323, 1.26, terracotta, 0.126],
      [1.261, 1.173, paint, 0.071],
      [1.172, 1.132, russet, 0.089],
      [0.677, 0.638, brick, 0.067],
    ])
      edge(h - lo, h - hi, t, m);
    for (const s of sides) {
      for (let j = 0; j < 5; j++) {
        const u = x + ((j - 2) * width) / 5;
        B(u - 0.057, y + s * 0.31, h - 0.531, u + 0.057, y + s * 0.484, h - 0.357, terracotta);
      }
    }
  }
  for (const [a, b, t, m] of [
    [0.423, 0.358, 0.079, paint],
    [0.358, 0.292, 0.12, paint],
    [0.292, 0.246, 0.128, mission ? sandstone : brick],
    [0.248, 0.135, 0.109, paint],
    [0.135, 0.092, 0.148, russet],
    [0.092, 0.033, 0.165, mission ? sandstone : terracotta],
    [0.035, 0.001, 0.131, copper],
  ])
    edge(h - a, h - b, t, m);
  if (mission) {
    for (const u of [-0.186, 0.186]) openPot(x + u, y, h - 0.009, 0.127, 0.148, 0.221, paint, sandstone);
  } else {
    for (let i = 0; i < pots; i++) {
      const at = x - rx + ((i + 0.5) * width) / pots;
      if (kind === 'rear')
        flue(at, y, h - 0.018, 0.389, Math.min(0.146, rx * 0.323), { material: brick, rim: terracotta });
      else
        openPot(
          at,
          y,
          h - 0.011,
          kind === 'annex' ? 0.372 : 0.211,
          Math.min(0.153, (0.347 * width) / pots),
          0.171,
          paired ? russet : leadPot,
          paired ? terracotta : bead,
        );
    }
  }
}
const leadPot = new M(0x66625d, 0.481);
