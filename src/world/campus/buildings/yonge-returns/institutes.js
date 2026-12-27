// Two public buildings whose upper storeys do not follow the residential
// window pattern. Survey records are separate even where the cores touch.
// Sources and which dimensions are inferred: docs/yonge-returns.md.
import {
  v,
  X,
  Y,
  B,
  M,
  rod,
  panel,
  quad,
  face,
  place,
  zinc,
  ash,
  chalk,
  stone,
  iron,
  ironstone,
  lead,
  oak,
  concrete,
  linen,
  pane,
} from '../axis-north/fabric.js';
const running = new M(0x8e7062, 0.0215);
const green = [0x617638, 0x869341, 0x566c36, 0x768846, 0x59643c, 0x88965b].map((c) => new M(c, 0.023));
const bloom = [0xe3ac30, 0x9c75b9, 0xffd456, 0x9c993d].map((c) => new M(c, 0.25));
const copper = new M(0xb67e6b, 0.0216);
const sheet = new M(0xced6d3, 0.43);
const screen = [0xd3afcc, 0x9475a5, 0x9c85b4, 0xa779a1].map((c) => new M(c, 1.64));
const ice = new M(0xb5c8ce, -8);
function beds(x, y, w, d) {
  B(x, y, 0.073, x + w, y + d, 0.292, iron);
  B(x + 0.068, y + 0.068, 0.288, x + w - 0.068, y + d - 0.068, 0.348, green[2]);
  for (let a = x + 0.22; a < x + w - 0.12; a += 0.36) {
    for (let b = y + 0.25; b < y + d - 0.13; b += 0.396) {
      const t = Math.cos(a * 0.72 + b * 0.85) + Math.sin(a * 2.04 - b * 1.01);
      const z = 0.573 + t * 0.106,
        i = Math.floor(31 * a + 14 * b);
      const p = v(a, b, 0.338);
      const u = v(a + 0.067 * Math.cos(i), b + 0.074 * Math.sin(i), z);
      const m = green[(i + Math.round(2 + t)) % green.length];
      for (const k of [X, Y]) {
        const side = k.scale(0.156);
        quad(p.sub(side), p.add(side), u.add(side.scale(0.433)), u.sub(side.scale(0.433)), m);
        quad(
          p.add(side),
          p.sub(side),
          u.sub(side.scale(0.433)),
          u.add(side.scale(0.433)),
          green[(i + 1) % 6],
        );
      }
      if (t > 0.48 && i % 2)
        B(u.x - 0.063, u.y - 0.068, z - 0.04, u.x + 0.061, u.y + 0.058, z + 0.05, bloom[(i >> 1) & 3]);
    }
  }
}
export function terraceGarden() {
  // Local origin at the SW of the recess between the gym, round hall and
  // east range. The long axis, exposed wall and running circuit face south.
  B(0.1, 0.2, 0.018, 24.9, 35.9, 0.113, running);
  B(2.2, 2.35, 0.11, 22.73, 33.55, 0.19, concrete);
  for (let s of [0.82, 1.83]) {
    for (let x of [s, 25 - s]) B(x - 0.034, 2, 0.113, x + 0.034, 34, 0.127, linen);
    for (let y of [s, 36 - s]) B(2, y - 0.034, 0.113, 23, y + 0.034, 0.127, linen);
    for (let x of [2, 23])
      for (let y of [2, 34]) {
        const arc = (t) =>
          v(
            x + Math.sign(x - 12) * (2 - s) * Math.cos(t),
            y + Math.sign(y - 18) * (2 - s) * Math.sin(t),
            0.121,
          );
        for (let j = 0; j < 8; j++)
          rod(arc((j * Math.PI) / 16), arc(((j + 1) * Math.PI) / 16), 0.031, linen, 4);
      }
  }
  // Bench court, small reflecting trough, outward paths and open deck.
  for (let [x, y, w, d] of [
    [2.3, 2.48, 3.47, 11.18],
    [19.78, 2.48, 2.8, 11.18],
    [2.3, 15.09, 5.28, 6.6],
    [2.3, 23.17, 9.42, 5.81],
    [2.3, 28.91, 3.3, 4.27],
    [7, 29.1, 4.7, 4.08],
    [16.44, 15.09, 6.08, 6.6],
    [13.44, 23.22, 4.63, 4.21],
    [19.22, 23.22, 3.3, 4.21],
    [13.44, 28.9, 9.13, 4.29],
  ])
    beds(x, y, w, d);
  B(6.07, 2.57, 0.19, 19.45, 13.55, 0.284, lead);
  for (let x = 6.08; x < 19.31; x += 0.163) B(x, 2.6, 0.28, x + 0.148, 13.51, 0.32, oak);
  for (let y of [2.7, 13.35]) {
    for (let x of [6.3, 8.6, 10.9, 14.62, 16.92, 19.22]) B(x, y, 0.29, x + 0.087, y + 0.11, 1.95, iron);
    for (let j = 0; j < 9; j++)
      for (let [a, b] of [
        [6.27, 11.05],
        [14.61, 19.33],
      ])
        B(a, y, 0.52 + j * 0.16, b, y + 0.053, 0.634 + j * 0.16, oak);
  }
  B(9.11, 17.25, 0.2, 15.02, 18.49, 0.59, ash);
  B(9.23, 17.35, 0.59, 14.91, 18.38, 0.637, ice);
  for (let x of [10.1, 12, 13.96]) rod(v(x, 17.88, 0.6), v(x, 17.88, 0.94), 0.04, zinc, 7);
  for (let [x, y] of [
    [9.4, 15.63],
    [9.4, 19.61],
    [13.18, 19.61],
    [13.18, 15.63],
    [6.8, 22.06],
    [16.1, 22.06],
  ]) {
    for (let a of [x + 0.2, x + 1.63]) B(a, y, 0.18, a + 0.18, y + 0.42, 0.61, lead);
    for (let n = 0; n < 4; n++) B(x, y + n * 0.116, 0.6, x + 2.03, y + n * 0.116 + 0.097, 0.68, oak);
  }
  // North parapet and long strip windows cut into the return. The sloping
  // glazed bank on the west is visible across the court in the roof photo.
  B(-0.14, 35.77, -0.06, 25.1, 36.18, 1.26, copper);
  B(-0.19, 35.72, 1.26, 25.16, 36.23, 1.342, sheet);
  for (let x of [0, 24.8]) {
    B(x, 0, -0.05, x + 0.19, 35.8, 0.94, copper);
    B(x, 0, 2.18, x + 0.19, 35.8, 2.66, copper);
    for (let i = 0; i < 14; i++) {
      const y = i * 2.55;
      B(x, y, 0.94, x + 0.19, y + 0.28, 2.18, copper);
      if (x === 0) {
        const a = v(0.21, y, 2.57),
          b = v(1.26, y, 1.56);
        quad(a, b, b.add(Y.scale(2.539)), a.add(Y.scale(2.539)), ice);
        rod(a, b, 0.048, zinc, 6);
        rod(b, b.add(Y.scale(2.55)), 0.05, zinc, 6);
      }
    }
  }
}
function lantern(w, h, sill) {
  // Laminated glass and point supports, held off the smooth back wall
  // by 17 inches. The light motif is original and has no image textures.
  const a = Math.max(5.12, sill);
  if (sill === 0) {
    const n = Math.max(1, Math.round(w / 3.36));
    for (let j = 0; j < n; j++) {
      const x = (w * j) / n,
        t = (w * (j + 1)) / n;
      pane(x + 0.062, t - 0.062, 0.36, 4.81, 2, iron, 0, j, 1.54);
      B(x - 0.057, -0.092, 0.25, x + 0.062, 0.11, 4.91, iron);
    }
    B(0, -0.12, -1, w, 0.36, 0.36, concrete);
    B(0, -0.17, 4.81, w, 0.23, a, slate);
  } else panel(0, w, 0.007, -0.9, a, stone);
  if (h <= a + 0.26) return;
  const n = Math.ceil(w / 2.14),
    rows = Math.ceil((h - a) / 1.52);
  for (let j = 0; j < rows; j++) {
    const z = a + ((h - a) * j) / rows,
      t = a + ((h - a) * (j + 1)) / rows;
    panel(0, w, 0, z, t, j % 4 === 1 ? sheet : chalk);
    B(0, -0.255, z, w, -0.161, z + 0.071, ironstone);
    panel(0, w, -0.29, z + 0.072, t - 0.016, screen[j % 4]);
    for (let k = 0; k < n; k++) {
      const l = (k * w) / n,
        r = ((k + 1) * w) / n;
      panel(l + 0.012, r - 0.012, -0.432, z + 0.014, t - 0.009, ice);
      B(l, -0.365, z, l + 0.032, -0.106, t, zinc);
      for (const x of [l + 0.094, r - 0.094]) {
        B(x - 0.022, -0.469, z + 0.052, x + 0.022, -0.22, z + 0.1, zinc);
        B(x - 0.054, -0.483, z + 0.039, x + 0.054, -0.464, z + 0.119, iron);
      }
    }
  }
  B(0, -0.45, h - 0.088, w, 0, h, chalk);
}
const slate = new M(0x333d43, 0.43);
export function instituteWall(w, q, sill, i) {
  const { oid, h } = q;
  if ([173530, 173533, 173528, 173532].includes(oid) && sill >= 0 && w > 2.34) {
    if (oid === 173532 && i === 6) return false;
    lantern(w, h, sill);
    return true;
  }
  if (oid === 139497) {
    panel(0, w, 0, -2, h, copper);
    B(0, -0.116, h - 0.93, w, 0.12, h - 0.8, stone);
    B(0, -0.157, h - 0.34, w, 0.14, h - 0.15, sheet);
    return true;
  }
  return false;
}
export function instituteRoof(q) {
  if (q.oid === 139483) {
    place(v(1465.86, -153.88, q.h), X, terraceGarden);
    return true;
  }
  if (q.oid === 139497) {
    // Central skylight collar.
    const [x, y] = q.roof;
    rod(v(x, y, q.h), v(x, y, q.h + 0.22), 7.7, concrete, 32);
    rod(v(x, y, q.h + 0.22), v(x, y, q.h + 0.49), 4.69, zinc, 32);
    rod(v(x, y, q.h + 0.49), v(x, y, q.h + 0.568), 4.28, ice, 32);
    for (let j = 0; j < 12; j++) {
      const a = (j * Math.PI) / 6;
      rod(v(x, y, q.h + 0.66), v(x + 4.4 * Math.cos(a), y + 4.4 * Math.sin(a), q.h + 0.584), 0.059, zinc, 5);
    }
    return true;
  }
  return false;
}
