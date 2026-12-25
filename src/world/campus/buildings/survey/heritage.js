import { M, block } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { pole, quad, rod } from '../../core/geometry.js';
import { place } from '../design.js';
import { quarryBand, quarryHip, quarryChimney } from '../trail-stone.js';
import { bronze, limestone } from '../reveals.js';
import { black, ashlar, masonry, base, cap, gable, portico } from './components.js';

const ivory = new M(0xd9cfb9, 0.0212),
  slate = new M(0x474b53, 0.21);
const clay = new M(0x9f4931, 0.0215),
  russet = new M(0x744236, 0.0215);
const umber = new M(0x59483f, 0.0215),
  gilt = new M(0xb59661, 0.54);
const green = new M(0x486d64, 0.37);

function colonnade(f, x, r, h, material, tympanum) {
  portico(f, x, r, 0.11, h, material, tympanum);
  for (const t of [-0.86, -0.32, 0.32, 0.86]) {
    const p = f.at(x + r * t, 0.13, 0.69);
    block(p.x - 0.41, p.y - 0.41, p.x + 0.41, p.y + 0.41);
    for (let i = 0; i < 12; i++) {
      const dx = Math.cos((i * Math.PI) / 6),
        dy = Math.sin((i * Math.PI) / 6);
      rod(
        p.add(new V(0.38 * dx, 0.38 * dy, 0.43)),
        new V(p.x + 0.32 * dx, p.y + 0.32 * dy, h - 0.48),
        0.026,
        material,
        5,
      );
    }
  }
}

export function massey(f, z, h, p) {
  const w = f.width;
  if (f.n.x < -0.98 && f.o.x < 953 && w > 10) {
    const x = w / 2;
    base(f, z, 5.38, p.length ? p : [x], limestone);
    masonry(f, 5.38, 10.55, [], limestone, ivory, 1, 3, 0.57);
    f.panel(0, w, 10.55, h, 0, limestone);
    colonnade(f, x, w * 0.5, 10.53, ivory, limestone);
    for (let j = 0; j < 23; j++) f.ledge((j * w) / 23, (j * w) / 23 + 0.18, 11.08, 11.25, 1.25, 1.42, ivory);
  } else if (w > 1.82) {
    const count = Math.max(1, Math.round(w / 4.04));
    masonry(f, z, 10.67, [], limestone, ivory, 2, count, 0.638);
    masonry(f, 10.67, h, [], limestone, ivory, 1, count, 0.48);
    f.ledge(0, w, 10.32, 10.75, -0.02, 0.52, ivory);
    f.ledge(0, w, 9.97, 10.21, -0.02, 0.35, limestone);
    if (w > 5) {
      for (let j = 0; j <= count; j++) {
        const x = (w * j) / count;
        f.ledge(x - 0.193, x + 0.193, 0.27, 10.07, -0.046, 0.16, ivory);
        f.ledge(x - 0.312, x + 0.312, 9.52, 9.91, 0.06, 0.267, ivory);
      }
      for (let a = 0.21; a < w - 0.16; a += 0.442) f.ledge(a, a + 0.195, 10.2, 10.34, 0.28, 0.42, ivory);
    }
    f.ledge(0, w, 0.02, 0.79, 0, 0.19, ashlar);
  } else f.panel(0, w, z, h, 0, limestone);
  cap(f, h, ivory, 0.38);
}

export function flavelle(f, z, h, p) {
  const w = f.width;
  if (w < 2.15) return f.panel(0, w, z, h, 0, russet);
  const front = f.n.x > 0.4 && f.n.y < -0.4 && z < 0.2 && w > 10 && f.o.x > 881;
  const low = Math.max(0, z);
  masonry(f, z, h, p, russet, ivory, z > 1 ? 2 : 3, Math.max(1, Math.round(w / 3.56)), 0.51, ivory);
  f.ledge(0, w, h - 1.26, h - 0.78, -0.1, 0.41, limestone);
  cap(f, h, ivory, 0.44);
  if (front) {
    const x = w * 0.5;
    const r = Math.min(w * 0.42, x - 0.15, w - x - 0.15);
    if (r > 3) colonnade(f, x, r, 12.65, ivory, russet);
  }
  for (const a of [0.14, w - 0.51]) f.ledge(a, a + 0.38, low, h - 0.78, -0.018, 0.135, limestone);
}

// Polygonal drum set into the corner of Newman House. Above the cornice it
// becomes a separate lantern with a conical roof and a copper finial.
function turret(x, y, z, r, stone, roof) {
  pole(x, y, z, z + 3.11, r, stone, 28);
  for (const h of [z + 0.11, z + 0.56, z + 2.72, z + 3.12]) pole(x, y, h, h + 0.18, r + 0.16, bronze, 28);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    const point = (u, h) => new V(x + (r + 0.016) * Math.cos(u), y + (r + 0.016) * Math.sin(u), h);
    quad(
      point(a - 0.107, z + 0.81),
      point(a + 0.107, z + 0.81),
      point(a + 0.107, z + 2.61),
      point(a - 0.107, z + 2.61),
      black,
    );
  }
  rod(new V(x, y, z + 3.29), new V(x, y, z + 7.32), r + 0.29, roof, 28, 0.098);
  pole(x, y, z + 7.29, z + 8.15, 0.052, gilt);
}

export function newman(f, z, h, p) {
  const w = f.width;
  if (w < 1.58) return f.panel(0, w, z, h, 0, clay);
  masonry(f, z, h, p, clay, ashlar, 3, Math.max(1, Math.round(w / 3.12)), 0.52, bronze);
  for (const y of [0.26, 3.93, 7.46, h - 0.25]) f.ledge(0, w, y, y + 0.18, -0.02, 0.21, ashlar);
  if (f.n.x < -0.96 && w > 8) {
    gable(f, 0, w, h, 4.57, 11.2, clay, slate);
    f.panel(w * 0.38, w * 0.62, h + 0.47, h + 1.75, 0.101, bronze);
    turret(481.69, 266.96, h - 0.12, 2.31, clay, new M(0x954734, 0.21));
    for (const y of [253.4, 261.8]) quarryChimney(499.46, y, h - 1.2, h + 5.65, 2);
    quarryHip(496.67, 260.13, 22, 13.44, h, h + 4.34, 4.18, slate);
  }
  if (f.n.y > 0.96 && w > 13) {
    gable(f, 1.42, 9.61, h, 3.97, 8.82, clay, slate);
    f.ledge(1.41, 9.64, 3.56, 3.84, -0.06, 0.87, green);
  }
}

export function falconer(f, z, h, p) {
  const w = f.width;
  if (w < 1.5) return f.panel(0, w, z, h, 0, umber);
  masonry(f, z, h, p, umber, ashlar, 2, Math.max(1, Math.round(w / 4.32)), 0.674, limestone);
  cap(f, h, slate);
  if (f.n.x > 0.87 && w > 4.1) {
    gable(f, -0.08, w + 0.08, h, w * 0.51, 7.68, umber, slate);
    f.panel(w * 0.34, w * 0.66, h + 0.43, h + 1.71, 0.11, limestone);
    f.panel(w * 0.38, w * 0.62, h + 0.56, h + 1.58, 0.141, bronze);
    f.ledge(w * 0.23, w * 0.77, 3.92, 4.22, -0.03, 0.62, ashlar);
  }
  if (f.n.y > 0.97 && w > 20) {
    quarryHip(892.54, 412.21, 23.41, 21.76, h, h + 5.19, 8.16, slate);
    for (const [x, y] of [
      [882, 418],
      [892, 416],
      [900, 403.6],
      [898, 420.8],
    ])
      quarryChimney(x, y, h - 0.27, h + 6.2, 3);
    gable(f, 1, 10.08, h, 4.66, 9.18, umber, slate);
    gable(f, 14, 20.28, h, 3.11, 6.91, umber, slate);
  }
}

export function annesley(f, z, h, p, id) {
  const w = f.width;
  if (w < 1.44 || h - z < 2.78) return f.panel(0, w, z, h, 0, clay);
  const count = Math.max(1, Math.round(w / 3.38));
  masonry(f, z, h, p, clay, limestone, 3, count, 0.655, ivory);
  cap(f, h, clay, 0.33);
  if (f.n.x < -0.95 && w > 5) {
    for (let i = 0; i < count; i++) {
      const x = ((i + 0.5) * w) / count;
      f.ledge(x - 0.95, x + 0.95, h - 0.72, h + 1.07, -1.58, 0.16, clay);
      f.panel(x - 0.61, x + 0.61, h - 0.29, h + 0.83, 0.19, ivory);
      f.panel(x - 0.52, x + 0.52, h - 0.19, h + 0.72, 0.22, slate);
      gable(f, x - 1.04, x + 1.04, h + 1.05, 1.09, 2, clay, slate);
    }
    for (let y = 0; y < 3; y++) f.ledge(0, w, 1.04 + y * 3.91, 1.22 + y * 3.91, -0.09, 0.144, limestone);
    if (w > 12) {
      quarryHip(1000.12, 503.69, 19.9, 29.63, h, h + 4.27, 5.82, slate);
      for (const y of [496.06, 504.21, 515.1]) quarryChimney(995, y, h - 0.3, h + 5.64, 2);
      gable(f, 0, 5.39, h, 3.24, 6.9, clay, slate);
    }
  }
}

export function emmanuel(f, z, h, p) {
  const w = f.width;
  if (w < 1.55) return f.panel(0, w, z, h, 0, ashlar);
  const count = Math.max(1, Math.round(w / 3.54));
  masonry(f, z, h, p, ashlar, limestone, 2, count, 0.63, bronze);
  cap(f, h, ashlar);
  for (let j = 0; j < count; j++) {
    const x = ((j + 0.5) * w) / count,
      r = (0.315 * w) / count;
    place(f.at(x, 0, 0.152), f.u.scale(-1), () => {
      quarryBand(0, 0, h - 1.13, r, 1.26, 0.145, 0.26, limestone, true, 12);
    });
    if (j % 2 === 0) f.ledge(x - (w / count) * 0.5, x - (w / count) * 0.5 + 0.244, 0.13, h + 0.3, -0.06, 0.27, ashlar);
  }
  if (f.n.x < -0.96 && w > 17) {
    gable(f, 0, Math.min(12, w), h, 4.21, 11, ashlar, slate);
    for (let x = 0.21; x < w - 0.31; x += 1.53) f.ledge(x, x + 0.71, h, h + 0.53, -0.36, 0.19, ashlar);
  }
}

export function fitzgerald(f, z, h, p) {
  const w = f.width;
  if (w < 1.36 || h - z < 3) return f.panel(0, w, z, h, 0, russet);
  const n = Math.max(1, Math.round(w / 3.8));
  const baseHeight = Math.min(h, 3.57);
  if (z < 0.35) {
    masonry(f, z, baseHeight, p, limestone, ashlar, 1, n, 0.54);
    f.ledge(0, w, baseHeight - 0.25, baseHeight + 0.15, -0.12, 0.31, ivory);
    z = baseHeight;
  }
  if (h - z > 2) {
    const levels = Math.max(1, Math.round((h - z) / 4.2));
    masonry(f, z, h, p, russet, ivory, levels, n, 0.69, ivory);
    for (let i = 0; i <= n; i++) {
      const x = (w * i) / n;
      f.ledge(x - 0.232, x + 0.232, z, h, -0.07, 0.218, limestone);
      f.ledge(x - 0.301, x + 0.301, h - 0.76, h - 0.35, 0.021, 0.276, ivory);
    }
    for (let j = 1; j < levels; j++)
      f.ledge(0, w, z + ((h - z) * j) / levels - 0.143, z + ((h - z) * j) / levels + 0.15, 0, 0.163, limestone);
  } else f.panel(0, w, z, h, 0, russet);
  cap(f, h, limestone, 0.37);
}

export function fleming(f, z, h, p) {
  const w = f.width;
  if (w < 1.5 || h - z < 2.69) return f.panel(0, w, z, h, 0, limestone);
  const levels = Math.max(1, Math.round((h - z) / 4.83)),
    n = Math.max(1, Math.round(w / 3.63));
  const stone = new M(0xb9a17f, 0.0216);
  masonry(f, z, h, p, stone, ivory, levels, n, 0.64, bronze);
  for (let i = 0; i < n; i++) {
    const x = (i * w) / n;
    f.ledge(x - 0.22, x + 0.22, z, h, -0.04, 0.17, limestone);
  }
  for (const x of p) {
    const r = Math.min(1.83, x - 0.07, w - x - 0.07);
    if (r < 0.6) continue;
    for (const a of [x - r, x + r - 0.33]) f.ledge(a, a + 0.33, z, 3.8, -0.04, 0.19, ivory);
    f.ledge(x - r, x + r, 3.79, 4.15, -0.04, 0.26, limestone);
    f.ledge(x - 0.97, x + 0.97, 3.17, 3.72, -0.03, 0.064, bronze);
    for (const s of [-1, 1]) f.ledge(x + s * 0.47 - 0.39, x + s * 0.47 + 0.39, 0.19, 0.71, -0.19, -0.066, russet);
  }
  cap(f, h, limestone);
}
