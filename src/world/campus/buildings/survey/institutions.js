import { M, block } from '../../../../engine/geometry/context.js';
import { Z } from '../../../../simulation/campus/coordinates.js';
import { B, face, quad, rod } from '../../core/geometry.js';
import { glazing, railPane } from '../interiors.js';
import { aluminium, bronze, precast, limestone, reveal } from '../reveals.js';
import { black, zinc, ashlar, lamp, red, shop, band, base, masonry, cap } from './components.js';

const shale = new M(0x5d5651, 0.0212),
  champagne = new M(0xbcae97, 0.0212);
const sienna = new M(0x8c422e, 0.0215),
  oxblood = new M(0x823527, 0.33);

export function gardiner(f, z, h, p) {
  const w = f.width;
  if (f.n.x < -0.95 && f.o.x < 979 && w > 5) {
    const gallery = f.o.x < 974;
    shop(f, z, 4.26, p, black, 1.22, 0x997755);
    if (gallery) {
      // A deep pale frame passes in front of the darker exhibition volume.
      f.ledge(-0.44, w + 0.44, 4.26, 4.94, -0.24, 1.6, limestone);
      for (const a of [-0.44, w - 0.21]) f.ledge(a, a + 0.65, 4.9, 11.08, -0.34, 1.6, limestone);
      reveal(f, 0.21, w - 0.21, 4.94, 11.08, {
        plane: -0.43,
        divisions: 5,
        frame: bronze,
        depth: 2.8,
        blind: false,
        tint: 0x786043,
      });
      f.ledge(-0.44, w + 0.44, 11.08, 11.71, -0.24, 1.6, limestone);
      f.panel(0.42, w - 0.43, 10.22, 10.44, -1.63, lamp);
      f.panel(0, w, 11.71, h, -0.64, zinc);
      f.panel(-0.32, w + 0.32, 11.78, 12.83, 1.16, glazing(railPane));
      f.ledge(-0.37, w + 0.37, 12.82, 12.878, 1.13, 1.23, bronze);
      for (let j = 0; j < 4; j++) {
        f.ledge(0.36 + 1.5 * j, 1.2 + 1.5 * j, 12.11, 12.22, -0.53, 0.18, precast);
        f.ledge(0.72 + 1.5 * j, 0.81 + 1.5 * j, 11.71, 12.13, -0.19, -0.1, bronze);
      }
      f.ledge(-0.38, w + 0.46, h - 0.24, h + 0.04, -1.03, 1.59, shale);
    } else {
      f.ledge(0, w * 0.66, 4.26, h, -0.25, 0.39, shale);
      for (let i = 1; i < 8; i++) f.panel(0, w * 0.66, 4.26 + 1.16 * i, 4.28 + 1.16 * i, 0.397, bronze);
      reveal(f, w * 0.66, w, 4.26, h, { divisions: 3, frame: zinc, transom: 0.43 });
      cap(f, h, precast, 0.76);
    }
    return;
  }
  if (w < 5) return f.panel(0, w, z, h, 0, shale);
  if (f.n.y > 0.85 && w > 10) {
    band(f, z, 4.3, precast);
    f.panel(0, w, 4.3, 9.82, 0, shale);
    band(f, 9.82, h, precast);
  } else {
    f.panel(0, w, z, h, 0, champagne);
    for (let x = 1.54; x < w; x += 1.54) f.panel(x - 0.015, x + 0.015, z, h, 0.017, shale);
    for (let y = 1.05; y < h; y += 1.05) f.panel(0, w, y, y + 0.022, 0.013, shale);
  }
  cap(f, h, aluminium);
}

export function johnson(f, z, h, p, id) {
  const w = f.width;
  // The city supplied partial-height outlines coincident with the full shell.
  if (id !== 138568 && id !== 138563) return;
  if (id === 138563) {
    if (f.n.y < -0.9) f.panel(0, w, z, h, 0, red);
    else {
      base(f, z, 3.93, p, precast);
      f.panel(0, w, 3.93, h, 0, red);
      for (const y of [4.27, 8.52, 12.82, 17]) f.ledge(0, w, y, y + 0.18, -0.05, 0.21, precast);
    }
    cap(f, h, precast, 0.45);
    return;
  }
  if (w < 3.1) return f.panel(0, w, z, h, 0, precast);
  if (f.n.x < -0.98 && f.o.x < 816.9) {
    shop(f, z, 5.03, p, aluminium);
    f.ledge(0, w, 5.03, 5.97, -0.13, 0.84, precast);
    reveal(f, 0, w, 5.97, 10.75, { frame: zinc, divisions: 10, transom: 0.83, depth: 2.63 });
    f.ledge(0, w, 10.75, 12.11, -0.24, 1.21, precast);
    reveal(f, 0, w, 12.11, 13.45, { frame: bronze, divisions: 8, sill: false });
    f.ledge(0, w, 13.45, h, -0.09, 0.41, red);
    for (let j = 0; j <= 5; j++) {
      const x = 0.27 + ((w - 0.54) * j) / 5;
      const line = f.at(x, 0.16, 0.49);
      rod(line, f.at(x, 10.83, 0.49), 0.288, precast, 16);
      block(line.x - 0.227, line.y - 0.227, line.x + 0.227, line.y + 0.227);
    }
    f.ledge(w * 0.34, w * 0.66, 4.02, 4.23, -0.21, 1.82, zinc);
  } else {
    base(f, z, 3.93, p, precast);
    f.panel(0, w, 3.93, h, 0, red);
    for (let y of [4.27, 8.52, 12.82, 17]) f.ledge(0, w, y, y + 0.18, -0.05, 0.21, precast);
    if (f.n.y < 0.8)
      for (let j = 0; j < 3; j++) {
        const y = 5.04 + 4.25 * j;
        f.panel(0.26, w - 0.26, y, y + 2.45, 0.016, black);
        f.panel(0.26, w - 0.26, y, y + 2.45, 0.33, glazing());
        for (let x = 0.26; x < w - 0.28; x += 1.85) f.ledge(x, x + 0.094, y, y + 2.46, 0.03, 0.375, aluminium);
      }
  }
  cap(f, h, precast, 0.47);
}

export function pratt(f, z, h, p) {
  const w = f.width;
  // The stack room is almost entirely blind, above a recessed reading floor.
  const front = f.n.y > 0.96;
  if (front || p.length) {
    base(f, z, 4.07, p, limestone, (a, b) => {
      if (b - a < 0.7) return f.panel(a, b, z, 4.07, 0, limestone);
      f.panel(a, b, z, 0.98, 0, limestone);
      reveal(f, a, b, 0.98, 4.07, { frame: bronze, divisions: Math.ceil((b - a) / 2), plane: -0.55, blind: false });
    });
    for (const x of p) f.ledge(x - 2.08, x + 2.08, 3.4, 3.68, -0.39, 1.09, bronze);
  } else {
    f.panel(0, w, z, 1.68, 0, champagne);
    reveal(f, 0, w, 1.68, 4.07, { divisions: Math.round(w / 2.15), frame: bronze, plane: -0.29 });
  }
  f.ledge(0, w, 4.07, h - 1.62, -0.47, 0.25, limestone);
  for (let a = 0.85; a < w; a += 0.85) f.panel(a, a + 0.018, 4.08, h - 1.62, 0.256, champagne);
  reveal(f, 0, w, h - 1.62, h - 0.42, { divisions: Math.round(w / 1.45), frame: bronze, plane: -0.53 });
  f.ledge(-0.49, w + 0.49, h - 0.42, h, -0.54, 0.91, precast);
  if (front) {
    B(1071, 294, h, 1098, 325, h + 0.41, shale);
    B(1070.6, 293.5, h + 0.39, 1098.4, 325.5, h + 0.63, limestone);
  }
}

export function kelly(f, z, h, p, id) {
  const w = f.width;
  if (id === 139183 && z > 5) {
    f.panel(0, w, z, h, 0, champagne);
    for (let x = 0.11; x < w; x += 0.54) f.ledge(x, x + 0.11, z, h, -0.06, 0.147, precast);
  } else {
    if (z > 5 || w < 2) return f.panel(0, w, z, h, 0, champagne);
    if (p.length) shop(f, z, 3.2, p, bronze, 1.54);
    else {
      f.ledge(0, w, z, 2.11, -0.16, 0.18, shale);
      reveal(f, 0, w, 2.11, 3.2, { frame: bronze, divisions: Math.ceil(w / 1.41) });
    }
    const top = Math.min(13.06, h),
      dy = (top - 3.2) / 3,
      n = Math.max(1, Math.round(w / 1.66)),
      pitch = w / n;
    for (let j = 0; j < 3; j++) {
      const a = 3.2 + j * dy;
      f.ledge(0, w, a, a + 0.38, -0.47, 0.26, precast);
      reveal(f, 0, w, a + 0.38, a + dy, { frame: bronze, divisions: n, plane: -0.44, tint: 0x443e35, blind: false });
      for (let i = 0; i < n; i++) {
        const x = i * pitch;
        f.ledge(x, x + 0.256, a, a + dy, -0.46, 0.53, champagne);
        for (const s of [1, -1]) {
          const u = s > 0 ? x + 0.26 : x + pitch;
          const pt = f.at(u, a + dy - 0.63, 0.53);
          quad(pt, f.at(u + 0.38 * s, a + dy, 0.53), f.at(u, a + dy, 0.53), pt, champagne);
          face(pt, f.u.scale(0.38 * s).add(Z.scale(0.63)), f.n.scale(-0.96), precast);
        }
      }
    }
    if (h > top) f.panel(0, w, top, h, 0, champagne);
    for (const x of p) f.ledge(x - 1.56, x + 1.56, 3, 3.18, -0.28, 1.3, black);
  }
  cap(f, h, precast, 0.57);
}

export function bader(f, z, h, p) {
  const w = f.width;
  if (f.n.x < -0.9 && w > 14) {
    const cut = w * 0.57;
    const doors = [cut + 1.78, cut + 4.46];
    shop(f, z, 3.72, doors, oxblood);
    reveal(f, 0, cut, 3.72, h - 0.57, { divisions: 8, transom: 0.53, frame: bronze, depth: 2.36, tint: 0x364752 });
    for (let i = 0; i < 5; i++) f.ledge((cut * i) / 4, (cut * i) / 4 + 0.21, 3.69, h, -0.21, 0.61, limestone);
    f.ledge(cut, w, 3.72, h, -0.26, 0.27, champagne);
    f.ledge(cut - 0.15, w + 0.08, 3.32, 3.61, -0.23, 1.81, oxblood);
    f.ledge(0, w, h - 0.57, h, -0.19, 0.52, precast);
    f.ledge(w - 2.01, w, z, h + 2.32, -0.32, 0.28, ashlar);
    f.ledge(w - 2.01, w, h + 2.32, h + 2.48, -0.44, 0.42, zinc);
  } else if (f.n.y > 0.96 && w > 9) {
    f.panel(0, w, z, h, 0, bronze);
    for (let i = 0.14; i < w; i += 0.31) f.ledge(i, i + 0.062, z, h, -0.04, 0.28, ashlar);
  } else {
    f.panel(0, w, z, h, 0, champagne);
    if (w > 4) for (let y = 0.54; y < h; y += 0.39) f.panel(0, w, y, y + 0.016, 0.018, ashlar);
  }
  cap(f, h, zinc);
}

export function innis(f, z, h, p, id) {
  const w = f.width;
  if (w < 2 || h - z < 2.3) return f.panel(0, w, z, h, 0, sienna);
  if (id === 138484 && f.n.x > 0.98 && w > 30) {
    const x = p[0] ?? w * 0.66;
    shop(f, z, 3.98, [x], black, 2.37);
    for (let i = 0; i <= 11; i++) {
      const a = (i * w) / 11;
      if (Math.abs(a - x) > 1.41) f.ledge(a - 0.28, a + 0.28, z, 3.99, -0.13, 0.16, sienna);
    }
    f.ledge(0, w, 3.98, 4.58, -0.18, 0.26, sienna);
    for (const [a, b] of [
      [0, x - 3.12],
      [x + 3.12, w],
    ]) {
      f.panel(a, b, 4.58, 5.46, 0, sienna);
      reveal(f, a, b, 5.46, h - 0.95, {
        divisions: Math.max(2, Math.round((b - a) / 1.88)),
        frame: bronze,
        transom: 0.48,
      });
      f.panel(a, b, h - 0.95, h, 0, sienna);
      for (let u = a; u < b; u += 4.6) f.ledge(u, u + 0.35, 5.46, h, -0.14, 0.15, sienna);
    }
    f.ledge(x - 3.12, x + 3.12, 4.58, h, -0.21, 0.092, sienna);
    for (let j = 0; j < 3; j++)
      for (let k = 0; k < 15; k++) {
        const a = x - 2.42 + k * 0.326;
        f.ledge(a, a + 0.21, 7.41 + 0.37 * j, 7.59 + 0.37 * j, 0.09, 0.16, red);
      }
  } else
    masonry(
      f,
      z,
      h,
      p,
      sienna,
      precast,
      Math.max(1, Math.round((h - z) / 3.83)),
      Math.max(1, Math.round(w / 3.71)),
      0.64,
      black,
    );
  cap(f, h, bronze);
}
