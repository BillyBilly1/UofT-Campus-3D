import { innisStreet } from '../robarts/residence.js';
export { studentCentre } from '../park-east/goldring.js';
import { M, block } from '../../../../engine/geometry/context.js';
import { V } from '../../../../engine/geometry/math.js';
import { rod, quad } from '../../core/geometry.js';
import { place } from '../design.js';
import { quarryBand } from '../trail-stone.js';
import { Front } from '../context-skin.js';
import { aluminium, bronze, limestone, precast, reveal } from '../reveals.js';
import { black, zinc, ashlar, shop, base, masonry, cap, gable } from './components.js';

const terracotta = new M(0x9b4b38, 0.0215),
  red = new M(0x8c4a37, 0.0215);
const cream = new M(0xded3be, 0.0216),
  ochre = new M(0xbe925c, 0.0215);
const grey = new M(0x91877a, 0.0216),
  sandstone = new M(0xbb9c77, 0.0216);
const silver = new M(0xc9c9c4, 0.42),
  blue = new M(0x44616a, 0.37);

// The St George entrance is under the cylindrical bay. Its footprint is
// already present as short chords in the survey. Build the upper oriel on
// those chords, but span the archway and entrance across their full width.
function oriel() {
  const x = 478.93,
    y = 434.23;
  const f = new Front(new V(x, y - 2.17), new V(x, y + 2.17));
  shop(f, -0.1, 3.84, [2.17], bronze);
  for (const u of [-0.03, 3.85]) {
    f.ledge(u, u + 0.51, 0.04, 2.18, -0.41, 0.31, cream);
    f.ledge(u - 0.05, u + 0.56, 2, 2.21, -0.43, 0.43, precast);
  }
  place(f.at(2.17, 0, 0.31), f.u.scale(-1), () => quarryBand(0, 0, 2.18, 1.68, 1.66, 0.51, 0.57, cream, false, 24));
  for (let j = 0; j < 12; j++) {
    const edge = (i) => new V(x - 2.17 * Math.sin((i * Math.PI) / 12), y - 2.17 * Math.cos((i * Math.PI) / 12));
    const g = new Front(edge(j), edge(j + 1));
    for (let k = 0; k < 3; k++) {
      const a = 4.21 + k * 2.88;
      g.ledge(0, g.width, a, a + 0.47, -0.66, 0.062, silver);
      reveal(g, 0, g.width, a + 0.47, a + 2.88, {
        frame: zinc,
        transom: 0.69,
        sill: false,
        plane: -0.021,
        tint: 0x54707b,
        blind: false,
      });
    }
    g.ledge(0, g.width, 12.77, 13.01, -0.86, 0.15, silver);
    const center = new V(x, y, 4.21);
    quad(center, g.at(0, 4.21), g.at(g.width, 4.21), center, grey);
    const roof = new V(x, y, 13.24);
    quad(roof, g.at(g.width, 13), g.at(0, 13), roof, zinc);
  }
}

export function residence(f, z, h, p, id) {
  if (innisStreet(f, z, h, id)) return;
  const w = f.width;
  if (id === 138331 && f.o.x < 479.16 && f.o.y > 432.28 && f.o.y < 435.66) {
    if (f.o.y < 433) oriel();
    return;
  }
  if (w < 1.26 || h - z < 2.1) return f.panel(0, w, z, h, 0, terracotta);
  if (z > 12) {
    if (w > 3 && h - z > 2.2) {
      f.panel(0, w, z, z + 0.61, 0, red);
      f.panel(0, w, h - 0.74, h, 0, red);
      f.panel(0, 0.59, z + 0.61, h - 0.74, 0, red);
      f.panel(w - 0.59, w, z + 0.61, h - 0.74, 0, red);
      reveal(f, 0.59, w - 0.59, z + 0.61, h - 0.74, { frame: black, divisions: Math.ceil(w / 1.31) });
    } else f.panel(0, w, z, h, 0, red);
  } else {
    const n = Math.max(1, Math.round(w / 3.67)),
      levels = Math.max(1, Math.round((h - z) / 3.26));
    const bay = f.o.x < 478.55 && f.n.x < -0.98;
    masonry(f, z, h, p, bay ? red : terracotta, precast, levels, n, bay ? 0.92 : 0.57, zinc);
    for (let j = 1; j < levels; j++) {
      const y = z + ((h - z) * j) / levels;
      f.ledge(0, w, y - 0.09, y + 0.04, -0.064, 0.146, bay ? bronze : terracotta);
    }
    f.ledge(0, w, z, z + 0.48, -0.14, 0.067, grey);
  }
  cap(f, h, zinc);
}

export function tartu(f, z, h, p) {
  const w = f.width;
  if (z > 46 || w < 3.56 || h < 10) return f.panel(0, w, z, h, 0, precast);
  const n = Math.ceil(w / 1.46),
    south = f.n.y < -0.96;
  shop(f, z, 3.74, p.length ? p : south && f.o.x < 247 ? [w * 0.43] : [], bronze);
  const top = Math.min(49.52, h),
    dy = (top - 3.74) / 16;
  for (let j = 0; j < 16; j++) {
    const lo = 3.74 + j * dy;
    f.ledge(0, w, lo, lo + dy * 0.54, -0.19, 0.31, precast);
    reveal(f, 0, w, lo + dy * 0.54, lo + dy, {
      plane: -0.217,
      frame: bronze,
      divisions: n,
      tint: 0x292d37,
      blind: true,
      sill: false,
    });
    f.ledge(0, w, lo + dy * 0.51, lo + dy * 0.54, -0.22, 0.327, ashlar);
  }
  for (const x of [0, w - 0.6]) f.ledge(x, x + 0.61, z, h, -0.23, 0.39, precast);
  if (south && w > 10) f.ledge(0, 1.51, 0.1, h, -0.04, 0.53, ashlar);
  if (h > top) {
    f.panel(0, w, top, h, 0, grey);
    for (let x = 0.33; x < w; x += 0.33) f.ledge(x, x + 0.051, top, h, -0.07, 0.124, precast);
  }
  cap(f, h, precast);
}

export function miles(f, z, h, p, id) {
  const w = f.width,
    corner = f.n.y > 0.96 && f.o.x > 100;
  if (w < 1.71 || z > 8 || h < 6) return f.panel(0, w, z, h, 0, silver);
  if (f.n.x > 0.81 || f.n.y > 0.96) {
    const clear = corner || f.n.y > 0.96;
    const n = Math.max(1, Math.round(w / 1.87));
    shop(f, z, 3.69, p.length ? p : corner ? [w * 0.53] : [], aluminium, 1.65, 0x745e42);
    reveal(f, 0, w, 3.69, h - 0.39, {
      divisions: n,
      frame: zinc,
      plane: -0.31,
      transom: 0.48,
      tint: 0x426374,
      blind: false,
    });
    if (clear) {
      for (let y = 3.78; y < h - 0.45; y += 0.542) f.ledge(0, w, y, y + 0.06, -0.07, 0.29, aluminium);
      for (let x = 0.12; x < w; x += 2.23) f.ledge(x, x + 0.084, 3.73, h, -0.27, 0.32, silver);
      f.ledge(-0.08, w + 0.08, 3.45, 3.67, -0.17, 1.26, silver);
    } else {
      for (let x = 0; x < w; x += 3.34) f.ledge(x, Math.min(w, x + 1.27), z, h, -0.33, 0.28, cream);
      f.ledge(0, w, 3.69, 4.16, -0.36, 0.32, cream);
      f.ledge(0, w, h - 1.18, h, -0.36, 0.32, cream);
    }
    if (corner) f.ledge(0.23, 1.43, z, h + 3.23, -1.11, 0.47, zinc);
    cap(f, h, aluminium, 0.61);
  } else {
    masonry(f, z, h, p, limestone, precast, 2, Math.max(1, Math.round(w / 4)), 0.49);
    cap(f, h, zinc);
  }
}

export {flahiff} from '../park-east/flahiff.js';

export function health(f, z, h, p) {
  const w = f.width;
  if (z > 23) {
    f.panel(0, w, z, h, 0, grey);
    for (let y = z + 0.07; y < h; y += 0.21) f.ledge(0, w, y, y + 0.038, -0.12, 0.16, zinc);
    return;
  }
  const n = Math.round(w / 3.26);
  if (p.length) {
    shop(f, z, 5.96, p, zinc, 1.63);
    const x = p[0];
    for (const s of [-1, 1]) {
      const u = x + 4.42 * s;
      f.ledge(u - 0.45, u + 0.45, z, 6.27, -0.37, 0.69, precast);
      f.ledge(u - 0.47, u + 0.47, 3.62, 6.19, 0.68, 0.73, blue);
    }
    f.ledge(x - 5.52, x + 5.52, 5.91, 6.46, -0.26, 1.44, precast);
  } else masonry(f, z, 5.96, [], precast, grey, 1, n, 0.72);
  const pitch = (h - 5.96) / 6;
  for (let j = 0; j < 6; j++) {
    const a = 5.96 + j * pitch;
    f.ledge(0, w, a, a + 1.34, -0.22, 0.39, precast);
    reveal(f, 0, w, a + 1.34, a + pitch, { divisions: 2 * n, frame: bronze, plane: -0.39, blind: false });
    for (let i = 0; i <= n; i++) {
      const x = (w * i) / n;
      f.ledge(x - 0.22, x + 0.22, a + 0.17, a + pitch, -0.42, 0.56, limestone);
      f.ledge(x - 0.083, x + 0.083, a + 0.19, a + pitch, 0.55, 0.61, grey);
    }
  }
  cap(f, h, precast, 0.62);
}

export function humanities(f, z, h, p) {
  const w = f.width;
  if (w < 1.52 || h - z < 2.76 || z > 24) return f.panel(0, w, z, h, 0, sandstone);
  const n = Math.max(1, Math.round(w / 3.01)),
    podium = 5.82;
  if (f.n.x > 0.96 && w > 16) {
    const u = w * 0.46;
    base(f, z, podium, [u], sandstone);
    for (const s of [-1, 1]) {
      const a = u + 2.18 * s,
        foot = f.at(a, 0.16, 0.65);
      rod(foot, f.at(a, 5.13, 0.65), 0.347, cream, 16, 0.306);
      block(foot.x - 0.32, foot.y - 0.32, foot.x + 0.32, foot.y + 0.32);
      f.ledge(a - 0.47, a + 0.47, 4.88, 5.12, 0.17, 1.12, cream);
    }
    f.ledge(u - 2.86, u + 2.86, 5.12, 5.71, -0.31, 1.25, cream);
  } else masonry(f, z, podium, p, sandstone, limestone, 1, n, 0.68);
  const levels = Math.max(1, Math.round((h - podium) / 3.56));
  masonry(f, podium, h, [], sandstone, cream, levels, n, 0.713);
  for (let j = 0; j <= n; j++) {
    const x = (w * j) / n;
    f.ledge(x - 0.193, x + 0.193, podium, h, -0.09, 0.224, sandstone);
    f.ledge(x - 0.247, x + 0.247, h - 0.73, h - 0.21, -0.02, 0.31, cream);
  }
  f.ledge(0, w, podium - 0.16, podium + 0.25, -0.08, 0.46, limestone);
  cap(f, h, limestone, 0.48);
}
