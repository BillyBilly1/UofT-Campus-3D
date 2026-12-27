import { M } from '../../../../engine/geometry/context.js';
import { face, pole, quad, rod } from '../../core/geometry.js';
import { glazing } from '../interiors.js';
import { aluminium, bronze, reveal } from '../reveals.js';
import { Front } from '../context-skin.js';
import { black, zinc, lamp, red, shop, band, base, cap } from './components.js';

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

export function woodsworth(f, z, h, p, id) {
  const w = f.width;
  if (w < 1.35) return f.panel(0, w, z, h, 0, zinc);
  if (id === 138508) {
    const baseStone = new M(0xb8a58d, 0.0216);
    const cafe = w > 49 && f.n.y > 0.99;
    // The café glazing, doors and interior are built in bloor-central/south.
    // Keep the surveyed door stations on either side in their local frames.
    const left = 495.81 - f.o.x, right = 510.21 - f.o.x;
    if (cafe) {
      for (const [a, b] of [[0, left], [right, w]]) {
        const edge = new Front(f.at(a, 0), f.at(b, 0));
        shop(edge, z, 3.92, p.filter((x) => x > a && x < b).map((x) => x - a), black, 1.72);
      }
    } else shop(f, z, 3.92, p, black, 1.72);
    const count = Math.max(2, Math.round(w / 2.73));
    reveal(f, 0, w, 3.92, h - 0.43, { divisions: count * 2, transom: 0.49, frame: bronze });
    f.panel(0, w, 7.61, 8.35, 0.01, zinc);
    for (let j = 0; j < count; j++) {
      const a = (j * w) / count;
      const topOnly = cafe && a >= left - 1.6 && a < right;
      f.ledge(a, a + (w / count) * (j % 4 === 2 ? 0.58 : 0.37), topOnly ? 3.92 : z, h, -0.14, 0.234, baseStone);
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

export { medicalSurvey as medical } from '../circle-south-concrete.js';
