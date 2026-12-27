// Low-contrast engraving study. This is an interpretation of the
// chronological panels, without reproducing archival photographs or text.
import { B, M, v, quad, rod, Dice, iron, granite, flint, inscription } from './grounds.js';
const grey = [0x363639, 0x414246, 0x565658, 0x656567, 0x77767a, 0x878684].map((c) => new M(c, 0.31));
function image(x, z, w, h, ink, offset = 0) {
  const p = (u, t) => v(u, -0.056 - offset, t);
  quad(p(x, z), p(x + w, z), p(x + w, z + h), p(x, z + h), grey[ink]);
}
function line(x, z, u, t, r, ink, offset = 0.018) {
  const d = v(t - z, 0, x - u)
      .unit()
      .scale(r),
    a = v(x, -0.056 - offset, z),
    b = v(u, -0.056 - offset, t);
  quad(a.add(d), b.add(d), b.sub(d), a.sub(d), grey[ink]);
}
function ship(x, z, k, steam) {
  const point = (u, t) => v(x + u * k, -0.086, z + t * k);
  quad(point(-1, 0), point(1, 0), point(1.24, 0.24), point(-1.13, 0.19), grey[0]);
  for (const i of [-1, 0, 1]) {
    const a = x + i * 0.543 * k;
    if (steam) image(a - 0.16 * k, z + 0.175 * k, 0.31 * k, k * (i ? 0.26 : 0.51), 1, 0.032);
    else {
      const h = (i ? 0.91 : 1.17) * k;
      image(a, z + 0.16 * k, 0.031 * k, h, 0, 0.025);
      line(a, z + h, a - 0.42 * k, z + 0.19 * k, 0.012, 1, 0.029);
      for (let j = 0; j < 2; j++) {
        image(a - 0.155 * k, z + h - (0.22 + j * 0.295) * k, 0.341 * k, 0.26 * k, 5, 0.033);
        line(a - 0.15 * k, z + h - (0.06 + j * 0.29) * k, a + 0.18 * k, z + h - (0.21 + j * 0.29) * k, 0.009, 4, 0.038);
      }
    }
  }
}
export function etching() {
  const d = new Dice(1651332);
  for (let i = 0; i < 360; i++) {
    const x = i / 12,
      h = 1.277 + 0.061 * Math.sin(0.71 * x) + 0.05 * Math.sin(3 * x) + 0.085 * d.sample(0, 1);
    image(x, 0.571, 0.084, h - 0.571, i % 3 ? 2 : 1, 0.002);
    image(x, h, 0.084, 2.071 - h, i % 11 === 1 ? 4 : 3);
    for (let j = 0; j < 5; j++)
      image(
        x,
        d.sample(0.64, 1.992),
        d.sample(0.033, 0.315),
        d.sample(0.007, 0.021),
        d.pick([1, 2, 4, 5]),
        0.007 + j * 0.0006,
      );
  }
  for (let j = 0; j < 28; j++) {
    const x = d.sample(0.56, 29.41),
      u = x + d.sample(-0.35, 0.24),
      h = d.sample(1.67, 2.02);
    line(x, 0.74, u, h, 0.016, 1);
    for (let i = 0; i < 4; i++) line(x + (u - x) * 0.71, h - 0.27, u + d.sample(-0.15, 0.19), h - 0.03 * i, 0.008, 1);
  }
  ship(1.63, 0.869, 0.88, false);
  ship(4.13, 1.061, 0.64, false);
  ship(16.98, 0.866, 1.046, true);
  // Earthworks, field pieces, ship silhouettes and aircraft.
  for (const x of [6, 9.67, 12.04, 19.32, 23.46]) {
    for (let i = 0; i < 5; i++)
      line(x - 0.69, 0.803 + 0.046 * i, x + 0.788, 1.24 - 0.067 * i, 0.061, 1, 0.023 + i * 0.001);
    for (const k of [-1, 1]) {
      const a = x + k * 0.43,
        z = 0.887;
      for (let i = 0; i < 14; i++) {
        const t = (i * Math.PI) / 7;
        line(
          a + 0.199 * Math.cos(t),
          z + 0.199 * Math.sin(t),
          a + 0.199 * Math.cos(t + 0.45),
          z + 0.199 * Math.sin(t + 0.45),
          0.032,
          0,
          0.04,
        );
        line(a, z, a + 0.177 * Math.cos(t), z + 0.177 * Math.sin(t), 0.009, 0, 0.041);
      }
    }
    line(x - 0.48, 1.088, x + 1.11, 1.436, 0.052, 0, 0.035);
  }
  for (const [x, z, k] of [
    [11.81, 1.821, 0.85],
    [13.12, 1.68, 0.71],
    [21.51, 1.813, 1.37],
    [26.5, 1.563, 1.21],
    [28.34, 1.822, 0.73],
  ]) {
    line(x - 0.66 * k, z - 0.07, x + 0.61 * k, z + 0.07, 0.056, 0, 0.046);
    line(x - 0.58 * k, z - 0.07, x - 0.71 * k, z + 0.112, 0.026, 0, 0.047);
    line(x - 0.18 * k, z - 0.28, x + 0.225 * k, z + 0.207, 0.039, 1, 0.048);
  }
  for (let j = 1; j < 20; j++) image(j * 1.5 - 0.007, 0.54, 0.014, 1.59, 0, 0.061);
  for (const [x, name] of [
    [1.11, '1812'],
    [8.63, '1914 - 1918'],
    [15.88, '1939 - 1945'],
    [23.09, '1950 - 1953'],
  ]) {
    const [a, b] = name.split(' - ');
    inscription(a, x, -0.124, 0.365, 0.594, 0.089, grey[4]);
    if (b) {
      B(x + 0.649, -0.125, 0.401, x + 0.81, -0.113, 0.413, grey[4]);
      inscription(b, x + 0.866, -0.124, 0.365, 0.594, 0.089, grey[4]);
    }
  }
}
