import { M } from '../../../../engine/geometry/context.js';
import { face, pole, quad, rod } from '../../core/geometry.js';
import { glazing } from '../interiors.js';
import { aluminium, bronze, precast, limestone, reveal } from '../reveals.js';
import { black, zinc, ashlar, lamp, red, shop, band, base, cap } from './components.js';

const pearl = new M(0xd8dad5, 0.29),
  graphite = new M(0x38393d, 0.41);
const ink = new M(0x1d303a, 0.39),
  muted = new M(0x74969e, 0.41);

// Donnelly's long elevations differ: the lab benches face a screened plane,
// while the short College front is a patchwork of glass and fritted panels.
export function donnelly(f, z, h, p, id) {
  const w = f.width,
    south = f.n.y < -0.95,
    east = f.n.x > 0.95;
  if (w < 2) return f.panel(0, w, z, h, 0, zinc);
  const colours = [0x8dacb4, 0xb8cbce, 0x526571, 0x71939f, 0xa9bcb9, 0x354959].map((c) => new M(c, 0.32));
  if (z < 0.3) {
    shop(f, z, 5.27, p, aluminium, 1.52, 0x4b4d43);
    f.ledge(0, w, 5.27, 5.72, -0.11, 0.47, aluminium);
    if (south) {
      f.ledge(0, w, 3.89, 4.14, -0.22, 2.24, ink);
      for (let x = 1; x < w; x += 3.04) f.ledge(x, x + 0.057, 4.14, 4.235, 0, 2.21, aluminium);
      for (let x = 1.42; x < w; x += 6.13) poleAt(f, x, 0.12, 5.28, 0.24, 0.16, pearl);
    }
    z = 5.72;
  }
  for (let j = 0; j < 12; j++) {
    const a = Math.max(z, 5.72 + j * 4.25),
      b = 5.72 + (j + 1) * 4.25;
    if (b <= a + 0.01) continue;
    if (j === 4) {
      f.ledge(0, w, a, b, -0.08, 0.061, ink);
      for (let y = a + 0.17; y < b; y += 0.24) f.ledge(0, w, y, y + 0.044, 0, 0.24, graphite);
      continue;
    }
    const n = Math.max(1, Math.round(w / (south ? 1.79 : 1.63)));
    reveal(f, 0, w, a, b, {
      frame: aluminium,
      divisions: n,
      transom: 0.63,
      tint: east ? 0x5b696c : 0x284e57,
      sill: false,
    });
    f.panel(0, w, a, a + 0.63, -0.013, muted);
    for (let i = 0; i < n; i++) {
      const x = (i * w) / n,
        right = x + w / n,
        hash = (i * 179 + j * 91 + (i + 17) * (j + 3) * 41) % 107;
      if (south || f.n.y > 0.8) {
        const bottom = hash % 4 ? a : a + 1.15;
        const height = hash % 5 < 2 ? b : a + 1.24;
        f.panel(x + 0.025, right - 0.025, bottom, height, 0.025, colours[hash % 6]);
        if (hash % 5 === 3) f.panel(x + 0.034, right - 0.035, b - 0.91, b, 0.029, pearl);
      } else if (east) {
        const hue = [0x98802d, 0x679885, 0x987782, 0x7285a5, 0x8b9e4c][(j + Math.floor(i / 4)) % 5];
        f.panel(x, right, a + 0.36, a + 1.07, -0.345, new M(hue, -1.29));
      }
    }
    f.ledge(0, w, b - 0.096, b, -0.114, 0.14, aluminium);
  }
  if (east || f.n.x < -0.95) {
    for (let x = 0.24; x < w; x += 2.85) f.ledge(x, x + 0.059, z, 56.73, 0.026, 0.51, zinc);
    if (f.n.x < 0) for (let y = z + 0.22; y < 56.66; y += 0.48) f.panel(0, w, y, y + 0.167, 0.49, pearl);
  }
  f.ledge(0, w, 56.72, h, -0.25, 0.23, pearl);
  cap(f, h, aluminium);
  if (south) {
    for (let j = 0; j < 12; j++) {
      const radius = 6.8 * Math.sqrt(1 - (j / 12) ** 2);
      pole(766.9, -331.72, h + j * 0.22, h + (j + 1) * 0.22, radius, pearl, 36);
    }
  }
}

function poleAt(f, x, z, h, r, d, m) {
  rod(f.at(x, z, d), f.at(x, h, d), r, m, 12);
}

// Consolidate the coincident podium and upper survey edges before glazing.
// Devonshire has a long diagonal reveal. Across the playing field the brick
// wall is punctured by a single projecting band.
export function goldring(f, z, h, p, id) {
  const w = f.width;
  const west = f.n.x < -0.98,
    east = f.n.x > 0.98;
  if (id === 139681 && (w > 25 || (east && w > 14))) return;
  if (z > 16 || w < 3) return f.panel(0, w, z, h, 0, graphite);
  if (west && w > 18) {
    const height = 16.98;
    const start = f.o.y - 496.9;
    const point = (x, y, d) => f.at(x, y, d);
    const cut = (x) => Math.min(11.96, Math.max(1.33, 1.33 + Math.abs(x + start - 34) * 0.31));
    const n = Math.ceil(w / 1.45);
    shop(f, z, 3.4, p, zinc, 1.47);
    f.panel(0, w, 3.4, height, -1.4, new M(0x625f52, -1.29));
    for (let j = 0; j < n; j++) {
      const a = (j * w) / n,
        b = ((j + 1) * w) / n;
      const low = (x) => Math.max(3.4, cut(x));
      const depth = (x) => 0.14 + 0.038 * (12 - low(x));
      if (low(b) > 3.4 || low(a) > 3.4)
        quad(point(b, 3.4, 0.03), point(a, 3.4, 0.03), point(a, low(a), 0.03), point(b, low(b), 0.03), glazing());
      quad(
        point(b, low(b), depth(b)),
        point(a, low(a), depth(a)),
        point(a, 12.35, 0.88),
        point(b, 12.35, 0.88),
        glazing(),
      );
      rod(point(a, low(a), depth(a)), point(b, low(b), depth(b)), 0.11, black, 5);
      rod(point(a, low(a), depth(a)), point(a, 12.35, 0.89), 0.034, zinc, 4);
      f.panel(a, b, 12.35, height, 0.862, black);
      f.ledge(a, a + 0.066, 12.35, height, 0.88, 1.02, graphite);
    }
    for (let y = 4.12; y < 12.35; y += 0.87) {
      const dx = (y - 1.33) / 0.31,
        mid = 34 - start;
      const a = Math.max(0, mid - dx),
        b = Math.min(w, mid + dx);
      if (b - a > 0.04) {
        const d = (x) => {
          const low = Math.max(3.4, cut(x)),
            rear = 0.14 + 0.038 * (12 - low);
          return rear + ((0.88 - rear) * (y - low)) / (12.35 - low) + 0.031;
        };
        const count = Math.ceil((b - a) / 1.45);
        for (let i = 0; i < count; i++) {
          const l = a + ((b - a) * i) / count,
            r = a + ((b - a) * (i + 1)) / count;
          rod(point(l, y, d(l)), point(r, y, d(r)), 0.04, aluminium, 4);
        }
      }
      if (y < 10) f.panel(0, w, y + 0.19, y + 0.31, -0.37, lamp);
    }
    f.panel(0, w, 13.51, 14.44, 0.88, new M(0x536272, 0.43));
    if (h > height) f.ledge(0, w, height, h, -0.24, 0.86, black);
    cap(f, h, black, 0.96);
    return;
  }
  if (east && w > 15) {
    base(f, z, 5.54, id === 139687 && !p.length ? [w - 7.24] : p, red);
    f.ledge(0, w, 5.54, 6.09, -0.12, 0.63, black);
    reveal(f, 0, w, 6.09, 10.84, { frame: black, divisions: Math.round(w / 1.6), plane: 0.42, transom: 0.44 });
    f.ledge(0, w, 10.84, 11.23, -0.07, 0.66, black);
    f.panel(0, w, 11.23, h, 0, red);
  } else if (f.n.y < -0.98 && w > 25) {
    shop(f, z, 5.93, p, black);
    f.ledge(0, w, 5.93, h, -0.03, 0.24, black);
    for (let i = 0; i < w; i += 0.48) f.ledge(i, i + 0.047, 5.93, h, 0.24, 0.32, graphite);
    f.line(0.24, 1.21, 10, 14.1, 0.35, 0.41, zinc);
  } else {
    f.panel(0, w, z, h, 0, red);
    if (w > 5) f.ledge(0, w, h - 0.6, h - 0.47, 0, 0.22, black);
  }
  cap(f, h, graphite);
}

export function woodsworth(f, z, h, p, id) {
  const w = f.width;
  if (w < 1.35) return f.panel(0, w, z, h, 0, zinc);
  if (id === 138508) {
    const baseStone = new M(0xb8a58d, 0.0216);
    shop(f, z, 3.92, p, black, 1.72);
    const count = Math.max(2, Math.round(w / 2.73));
    reveal(f, 0, w, 3.92, h - 0.43, { divisions: count * 2, transom: 0.49, frame: bronze });
    f.panel(0, w, 7.61, 8.35, 0.01, zinc);
    for (let j = 0; j < count; j++) {
      const a = (j * w) / count;
      f.ledge(a, a + (w / count) * (j % 4 === 2 ? 0.58 : 0.37), z, h, -0.14, 0.234, baseStone);
    }
    f.ledge(0, w, h - 0.43, h, -0.15, 0.28, baseStone);
  } else {
    const n = Math.max(2, Math.round(w / 1.47));
    if (z < 1) shop(f, z, 12.83, p, zinc);
    for (let j = 0; j < 13; j++) {
      const lo = 12.83 + 2.99 * j;
      reveal(f, 0, w, lo, lo + 2.99, { frame: pearl, divisions: n, transom: 0.68, sill: false, tint: 0x617c86 });
      f.panel(0, w, lo, lo + 0.86, 0.01, new M(0x8fa8ad, 0.4));
      f.ledge(0, w, lo + 0.82, lo + 0.907, -0.14, 0.126, pearl);
      for (let i = 0; i < n; i++)
        if ((i + 2 * j) % 5 === 2)
          f.panel((i * w) / n + 0.064, ((i + 1) * w) / n - 0.068, lo + 0.96, lo + 2.02, 0.015, zinc);
    }
    for (let x = 0.04; x < w - 0.1; x += (w / n) * 2) f.ledge(x, x + 0.095, 12.8, h, -0.13, 0.166, aluminium);
    f.panel(0, w, 51.7, h, 0, pearl);
  }
  cap(f, h, pearl);
}

export function jackman(f, z, h, p, id) {
  const w = f.width;
  if (id === 138578 || w < 1.55 || z > 8) {
    f.panel(0, w, z, h, 0, zinc);
    if (w > 2) for (let y = z + 0.23; y < h; y += 0.34) f.panel(0, w, y, y + 0.071, 0.04, aluminium);
    return;
  }
  const l = id === 138576 ? 3.55 : 4.59;
  shop(f, z, l, p, black, 1.88);
  f.ledge(0, w, l - 0.24, l + 0.17, -0.25, 0.82, precast);
  const count = Math.max(1, Math.round(w / 1.81));
  reveal(f, 0, w, l + 0.17, h - 0.31, {
    frame: zinc,
    divisions: 2 * count,
    transom: 0.5,
    plane: -0.28,
    tint: 0x334759,
  });
  f.panel(0, w, (l + h) / 2 - 0.39, (l + h) / 2 + 0.28, -0.213, ink);
  for (let j = 0; j < count; j++) {
    const a = (w * j) / count,
      r = a + Math.min(0.87, (w / count) * 0.45);
    f.ledge(a, r, l + 0.09, h, -0.32, 0.7, limestone);
    f.ledge(r - 0.115, r, l + 0.09, h, 0.69, 0.91, pearl);
    for (let i = 1; i < 5; i++)
      f.panel(a, r - 0.105, l + ((h - l) * i) / 5, l + ((h - l) * i) / 5 + 0.029, 0.706, zinc);
  }
  cap(f, h, pearl, 0.74);
}

export function rotman(f, z, h, p, id) {
  const w = f.width;
  if (w < 1.45 || z > 20 || h < 3.8) return f.panel(0, w, z, h, 0, graphite);
  if (z < 1) shop(f, z, 4.16, p, black, 1.68, 0x53432d);
  const west = f.n.x < -0.95 && w > 10;
  let lo = Math.max(4.16, z);
  if (west && h > 14) {
    // Bronze box over the entrance with a recessed luminous lining.
    f.ledge(0, w, 4.16, 4.68, -0.14, 1.38, black);
    reveal(f, 0, w, 4.68, 10.36, {
      frame: black,
      plane: 0.72,
      divisions: Math.round(w / 1.43),
      tint: 0x756347,
      transom: 0.27,
    });
    f.ledge(0, w, 10.36, 10.85, -0.13, 1.39, black);
    for (const a of [0, w - 0.24]) f.ledge(a, a + 0.24, 4.67, 10.37, -0.02, 1.42, black);
    f.panel(0.22, w - 0.22, 9.87, 10.04, 0.57, lamp);
    lo = 10.85;
  }
  if (h > lo) {
    const n = Math.max(1, Math.round(w / 1.38));
    reveal(f, 0, w, lo, h, { divisions: n, frame: zinc, blind: false, tint: 0x526272, depth: 1.45 });
    for (let i = 1; i < n; i++) f.ledge((i * w) / n - 0.034, (i * w) / n + 0.034, lo, h, -0.116, 0.175, black);
    for (let y = lo; y < h - 0.17; y += 3.72) f.panel(0, w, y, y + 0.14, -0.027, graphite);
  }
  cap(f, h, graphite);
}

export function medical(f, z, h, p, id) {
  const w = f.width;
  if (w < 2 || z > h - 2) return f.panel(0, w, z, h, 0, precast);
  if (z < 0.3) {
    if (id === 138699 && f.n.x < -0.97) {
      base(f, z, 4.05, p, precast);
      for (const a of [4.05, 9.11]) {
        f.ledge(0, w, a, a + 1.59, -0.04, 0.34, precast);
        reveal(f, 0, w, a + 1.59, a + 5.06, { divisions: Math.round(w / 1.74), frame: zinc, transom: 0.83 });
      }
      f.ledge(0, w, 14.17, h, -0.12, 0.37, precast);
      for (let x = 0; x < w; x += 3.46) f.ledge(x, x + 0.24, 4.05, h, -0.16, 0.67, precast);
      cap(f, h, precast);
      return;
    }
    shop(f, z, 4.6, p, zinc, 2.15);
    z = 4.6;
  }
  const floors = Math.max(1, Math.round((h - z) / 4.28)),
    pitch = (h - z) / floors;
  const n = Math.max(1, Math.round(w / 1.67));
  for (let j = 0; j < floors; j++) {
    const lo = z + j * pitch;
    f.ledge(0, w, lo, lo + pitch * 0.41, -0.21, 0.12, precast);
    reveal(f, 0, w, lo + pitch * 0.41, lo + pitch, { divisions: n, frame: zinc, transom: 0.72, tint: 0x475256 });
    for (let k = 0; k < n; k++) {
      const a = (k * w) / n;
      f.ledge(a, a + 0.22, lo + pitch * 0.27, lo + pitch, -0.147, 0.49, precast);
      f.panel(a + 0.047, a + 0.092, lo + pitch * 0.28, lo + pitch, 0.498, ashlar);
    }
  }
  cap(f, h, precast, 0.54);
}
