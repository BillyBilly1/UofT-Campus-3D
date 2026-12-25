// Reusable construction details. Front runs right-to-left as seen from outside.
import { M } from '../../../../engine/geometry/context.js';
import { Z } from '../../../../simulation/campus/coordinates.js';
import { rod, quad, face } from '../../core/geometry.js';
import { glazing, shopPane } from '../interiors.js';
import { aluminium, bronze, precast, reveal } from '../reveals.js';

export const black = new M(0x242932, 0.39);
export const zinc = new M(0x636b70, 0.42);
export const red = new M(0x9c4f38, 0.0215);
export const ashlar = new M(0x938979, 0.0216);
export const lamp = new M(0xffe3b6, 1.46);

export function cap(f, z, material, projection = 0.24) {
  f.ledge(0, f.width, z - 0.24, z + 0.045, -0.13, projection, material);
  f.ledge(0, f.width, z + 0.045, z + 0.119, -0.2, projection + 0.043, zinc);
}

export function door(f, x, z, top, r, frame = bronze) {
  const l = x - r,
    b = x + r;
  reveal(f, l, b, z, top, {
    frame,
    glass: glazing(shopPane),
    depth: 2.9,
    plane: -0.27,
    divisions: 2,
    blind: false,
    sill: false,
    tint: 0x765e47,
  });
  f.ledge(l, b, 2.58, 2.71, -0.31, 0.035, frame);
  for (const u of [l, x, b]) f.ledge(u - 0.052, u + 0.052, z, top, -0.28, -0.119, frame);
  for (const s of [-1, 1]) {
    const a = x + s * 0.14;
    rod(f.at(a, 0.86, -0.036), f.at(a, 1.57, -0.036), 0.026, aluminium, 7);
    for (const y of [0.89, 1.54]) rod(f.at(a, y, -0.26), f.at(a, y, -0.035), 0.018, frame, 6);
  }
  f.ledge(l, b, z, 0.23, -0.33, 0.026, frame);
  f.panel(l + 0.19, b - 0.19, top - 0.36, top - 0.22, -1.64, lamp);
  f.ledge(l + 0.19, b - 0.16, 0.78, 0.92, -2.79, -2.24, precast);
}

// Split the wall before building the vestibule. Keep all survey entrance
// stations, including close pairs at Donnelly and the Kelly Library.
export function base(f, z, top, entries, wall, span, frame = bronze) {
  const run = span ?? ((a, b) => f.panel(a, b, z, top, 0, wall));
  const points = entries.filter((x) => x > 0.45 && x < f.width - 0.45);
  let start = 0;
  for (let i = 0; i < points.length; i++) {
    let x = points[i],
      r = 1.24;
    while (i + 1 < points.length && points[i + 1] - x < 2.68) {
      const next = points[++i];
      r += (next - x) / 2;
      x = (x + next) / 2;
    }
    r = Math.min(r, x - start - 0.035, f.width - x - 0.035);
    if (r <= 0.12) continue;
    run(start, x - r);
    door(f, x, z, top, r, frame);
    start = x + r;
  }
  run(start, f.width);
}

export function shop(f, z, top, points, frame = bronze, spacing = 1.55, tint = 0x5c5248) {
  base(
    f,
    z,
    top,
    points,
    frame,
    (l, r) => {
      f.panel(l, r, z, 0.39, 0, frame);
      reveal(f, l, r, 0.39, top, {
        frame,
        divisions: Math.max(1, Math.round((r - l) / spacing)),
        transom: 0.71,
        blind: false,
        depth: 2.62,
        tint,
      });
      if (r - l < 1.7) return;
      f.ledge(l + 0.13, r - 0.13, 0.91, 1.045, -2.12, -1.41, precast);
      for (let x = l + 0.5; x < r - 0.7; x += 2.6) {
        f.ledge(x, x + 0.56, 0.41, 1.33, -2.48, -2.16, bronze);
        f.panel(x - 0.12, x + 0.64, top - 0.43, top - 0.32, -1.28, lamp);
      }
    },
    frame,
  );
}

export function band(f, lo, hi, wall, pitch = 1.6, frame = aluminium, tint = 0x405361) {
  const w = f.width;
  f.panel(0, w, lo, lo + 0.22, 0, wall);
  f.panel(0, w, hi - 0.21, hi, 0, wall);
  reveal(f, 0, w, lo + 0.22, hi - 0.21, { frame, divisions: Math.max(1, Math.round(w / pitch)), transom: 0.72, tint });
}

export function masonry(f, z, h, points, wall, trim, levels, bays, ratio = 0.55, frame = bronze) {
  const pitch = f.width / bays,
    dy = (h - z) / levels;
  for (let j = 0; j < levels; j++) {
    const lo = z + j * dy,
      hi = lo + dy;
    const lights = (l, r) => {
      const count = Math.max(1, Math.round((r - l) / pitch));
      const step = (r - l) / count;
      if (step < 1.26 || dy < 2.3) return f.panel(l, r, lo, hi, 0, wall);
      const a = lo + 0.211 * dy,
        b = hi - 0.179 * dy;
      f.panel(l, r, lo, a, 0, wall);
      f.panel(l, r, b, hi, 0, wall);
      for (let i = 0; i < count; i++) {
        const t = l + i * step,
          x = t + step * 0.5,
          half = step * ratio * 0.5;
        f.panel(t, x - half, a, b, 0, wall);
        f.panel(x + half, t + step, a, b, 0, wall);
        reveal(f, x - half, x + half, a, b, { frame, divisions: half > 1.25 ? 3 : 2, transom: 0.69, sill: false });
        f.ledge(x - half - 0.115, x + half + 0.115, a - 0.135, a + 0.016, -0.17, 0.163, trim);
        f.ledge(x - half - 0.07, x + half + 0.07, b - 0.021, b + 0.096, -0.16, 0.055, trim);
      }
    };
    if (!j && z < 0.2 && dy > 2.87) base(f, z, hi, points, wall, lights, frame);
    else lights(0, f.width);
  }
}

export function gable(f, a, b, z, height, depth, wall, roof) {
  const x = (a + b) / 2;
  const top = f.at(x, z + height, 0.08);
  for (const d of [0.08, -depth]) {
    const tip = f.at(x, z + height, d);
    quad(f.at(b, z, d), f.at(a, z, d), tip, tip, wall);
  }
  for (const end of [a, b]) {
    const pt = f.at(end, z, 0.08);
    quad(pt, top, f.at(x, z + height, -depth), f.at(end, z, -depth), roof);
    rod(pt, top, 0.119, wall, 6);
  }
}

export function portico(f, x, r, z, h, stone, back) {
  const a = x - r,
    b = x + r;
  for (const t of [-0.86, -0.32, 0.32, 0.86]) {
    const u = x + r * t;
    const axis = f.at(u, z, 0.69);
    rod(axis, f.at(u, h, 0.69), 0.38, stone, 16, 0.322);
    for (const [lift, width] of [
      [z, 0.54],
      [z + 0.26, 0.46],
      [h - 0.5, 0.43],
      [h - 0.26, 0.57],
    ]) {
      f.ledge(u - width, u + width, lift, lift + 0.25, 0.69 - width, 0.69 + width, stone);
    }
  }
  f.ledge(a, b, h, h + 0.71, -0.08, 1.32, stone);
  f.ledge(a - 0.22, b + 0.22, h + 0.71, h + 0.96, -0.13, 1.56, stone);
  const peak = h + 0.96 + r * 0.43,
    mid = f.at(x, peak, 1.35);
  quad(f.at(b, h + 0.96, 1.35), f.at(a, h + 0.96, 1.35), mid, mid, back);
  for (const end of [a, b]) {
    const foot = f.at(end, h + 0.96, 1.35);
    face(foot, mid.sub(foot), f.n.scale(-1.48), stone);
    rod(foot, mid, 0.18, stone, 6);
    rod(foot.add(Z.scale(0.21)), mid.add(Z.scale(0.21)), 0.086, stone, 6);
  }
}
