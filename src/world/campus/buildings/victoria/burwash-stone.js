// Grey fieldstone, pale carved dressings and leaded casements at
// Burwash. All points are local to one wall facing south.
import { v, M, X, Y, Z, B, quad, tri, rod, ring, pair, panel, glass, ink, frame } from './stone.js';
import { segment, reveal } from '../park-east/common.js';
import { quarryBand } from '../trail-stone.js';
import { Dice } from '../design.js';

export const field = new M(0x766f66, 0.0216),
  buff = new M(0xbcb19c, 0.0212),
  light = new M(0xccc2ac, 0.0212),
  mid = new M(0x978a79, 0.0212),
  slate = new M(0x56585d, 0.187),
  oak = new M(0x493325, 0.0218);
const mortar = new M(0x8e877f, 0.0212),
  tones = [0x625b55, 0x726b62, 0x72685d, 0x544f49, 0x807568, 0x716a62, 0x766d5c, 0x655e5b].map((c) => new M(c, 0.0212));
export function rubble(a, b, z, h, rough = true, broken = false) {
  if (a >= b - 0.01 || z >= h - 0.01) return;
  panel(a, b, 0, z, h, rough ? mortar : field);
  if (!rough) return;
  const d = new Dice((42711 + Math.round(a * 112 + b * 311 + z * 782)) >>> 0);
  const pitch = broken ? 0.169 : 0.224;
  for (let y = Math.floor(z / pitch) * pitch; y < h - 0.012; y += pitch) {
    const low = Math.max(z, y) + 0.009,
      high = Math.min(y + pitch, h) - 0.009;
    if (high - low < 0.061) continue;
    for (let x = a; x < b - 0.025; ) {
      let r = Math.min(b, x + (broken ? d.sample(0.237, 0.574) : d.sample(0.343, 0.837)));
      if (b - r < 0.24) r = b;
      const p = d.sample(0.018, 0.056);
      const A = v(x + 0.008, -p, low),
        D = v(x + 0.013, -p - 0.011, high);
      const C = v(r - 0.013, -p + 0.008, high - 0.004),
        E = v(r - 0.012, -p - 0.003, low + 0.006);
      if (broken) {
        const mat = d.pick(tones),
          m = (r + x) * 0.5;
        A.z += d.sample(-0.006, 0.014);
        D.x += d.sample(0, 0.026);
        C.z -= d.sample(-0.009, 0.009);
        E.x -= d.sample(0, 0.041);
        const J = v(m, d.sample(-0.08, -0.041), low + d.sample(-0.007, 0.018));
        const K = v(m + 0.024, d.sample(-0.067, -0.021), high + d.sample(-0.009, 0.011));
        quad(A, J, K, D, mat);
        quad(J, E, C, K, mat);
      } else quad(A, E, C, D, d.pick(tones));
      if (p > 0.047) quad(D, C, v(C.x, 0, high), v(D.x, 0, high), mid);
      x = r;
    }
  }
}

export function pointed(x, r, z, rise, h, back = 0.212, pane = false) {
  const N = 18;
  const at = (i) => {
    const t = Math.cos((i * Math.PI) / N);
    return v(x + t * r, 0, z + rise * Math.sqrt(Math.max(0, 1 - Math.abs(t))) * (1 + 0.233 * Math.abs(t)));
  };
  for (let j = 0; j < N; j++) {
    const a = at(j),
      b = at(j + 1),
      t = Y.scale(back);
    quad(b, a, v(a.x, 0, h), v(b.x, 0, h), field);
    quad(a, b, b.add(t), a.add(t), mid);
    if (pane) tri(v(x, back, z), a.add(t), b.add(t), glass);
  }
}
export function casement(x, width, z, h, n = 2, leaded = true, arched = false) {
  const a = x - width / 2,
    b = x + width / 2;
  const f = segment([b, 0], [a, 0]);
  reveal(f, 0, width, z, h, {
    divisions: n,
    frame,
    plane: -0.212,
    transom: arched ? 0.516 : 0.719,
    depth: 1.298,
    sill: false,
    tint: 0x4f5054,
  });
  for (let i = 0; i <= n; i++) {
    const t = a + (i * width) / n;
    if (i > 0 && i < n) B(t - 0.052, -0.025, z, t + 0.052, 0.246, h + 0.006, buff);
    else {
      const l = i === 0 ? -1 : 1;
      B(t, -0.132, z - 0.137, t + l * 0.137, 0.246, h + 0.117, buff);
      for (let j = 0; j < Math.floor((h - z) / 0.73); j++)
        B(t + l * 0.097, -0.137, z + 0.071 + j * 0.73, t + l * 0.238, 0.098, z + 0.361 + j * 0.73, buff);
    }
  }
  if (leaded) {
    for (let i = 1; i < n * 3; i++)
      if (i % 3) {
        const t = a + (i * width) / (n * 3);
        panel(t - 0.011, t + 0.011, 0.157, z, h, frame);
      }
    for (let i = 1; i < 6; i++) {
      const t = z + ((h - z) * i) / 6;
      panel(a, b, 0.151, t - 0.013, t + 0.013, frame);
    }
  }
  B(a - 0.19, -0.186, z - 0.137, b + 0.19, 0.219, z + 0.016, buff);
  if (!arched) B(a - 0.194, -0.128, h - 0.017, b + 0.19, 0.227, h + 0.151, buff);
}
export function lancet(x, w, z, spring, rise, h, lights = 2) {
  const r = w * 0.5;
  pointed(x, r, spring, rise, h, 0.212, true);
  panel(x - r, x + r, 1.391, spring - 0.041, spring + rise, ink);
  casement(x, w, z, spring, lights, true, true);
  quarryBand(x, -0.159, spring, r, rise, 0.157, 0.387, buff, true);
  quarryBand(x, -0.229, spring, r + 0.172, rise + 0.147, 0.091, 0.318, light, true);
  for (let i = 0; i < lights; i++) {
    const p = x - r + ((i + 0.5) * w) / lights;
    quarryBand(p, -0.087, spring - 0.049, r / lights - 0.045, rise * 0.574, 0.064, 0.264, buff, true, 12);
    B(p - 0.021, 0.123, spring - 0.178, p + 0.021, 0.223, spring + rise * 0.49, frame);
    if (i)
      B(p - r / lights - 0.058, -0.103, spring - 0.171, p - r / lights + 0.058, 0.219, spring + rise * 0.753, light);
  }
  if (lights === 2) ring(v(x, -0.117, spring + rise * 0.644), X, Z, 0.188, 0.049, buff, 12);
  if (spring - z > 3.2) {
    const h = z + (spring - z) * 0.512;
    B(x - r - 0.114, -0.113, h - 0.17, x + r + 0.114, 0.187, h + 0.147, buff);
    for (let i = 0; i < lights; i++) {
      const p = x - r + ((i + 0.5) * w) / lights;
      quarryBand(p, -0.082, h - 0.481, r / lights - 0.043, 0.273, 0.087, 0.252, buff, true, 10);
    }
  }
}
export function oakDoor(x, width, z, h) {
  const a = x - width * 0.5,
    b = x + width * 0.5;
  panel(a, b, 0.39, z, h, ink);
  for (let i = 0; i < 8; i++) {
    const t = a + (i * width) / 8;
    B(t + 0.006, 0.251, z + 0.029, t + width / 8 - 0.006, 0.343, h - 0.078, oak);
  }
  B(a - 0.143, -0.24, z - 0.136, b + 0.142, 0.445, z + 0.028, mid);
  for (const s of pair) {
    const t = x + s * (width * 0.5 + 0.105);
    B(t - 0.126, -0.168, z, t + 0.126, 0.472, h + 0.131, buff);
    B(t - 0.163, -0.194, z, t + 0.163, 0.389, z + 0.363, light);
    B(t - 0.154, -0.211, h - 0.166, t + 0.154, 0.281, h + 0.038, light);
  }
  B(a - 0.256, -0.187, h - 0.11, b + 0.256, 0.439, h + 0.128, buff);
  quarryBand(x, -0.176, h - 0.283, width * 0.497, 0.231, 0.127, 0.431, buff, true);
  rod(v(a + 0.161, 0.178, z + 0.906), v(a + 0.161, 0.178, z + 1.29), 0.028, frame, 6);
}
