// Hoskin porch. Keep the fired clay carving distinct from the red
// structural brick and the grey, irregularly coursed stone below.
import { scene } from '../../../../engine/geometry/context.js';
import { inscription } from '../../../chinatown/buildings/dundas-inscriptions.js';
import { M, Z, rod, ring, quad, tri, bronze, brass, metal, lamp } from '../park-east/common.js';
import { Dice } from '../design.js';
import { glazing } from '../interiors.js';

const clay = new M(0xb86e4e, 0.0216),
  edge = new M(0xca8361, 0.0214),
  cut = new M(0x894b38, 0.0216),
  terra = new M(0xa55f46, 0.0214),
  bed = new M(0x643829, 0.0216),
  oak = new M(0x473026, 0.0218),
  walnut = new M(0x36241e, 0.0218),
  sandstone = [0x685f56, 0x7b6c5e, 0x756758, 0x8d8071, 0x67574c, 0x7e6d61].map((c) => new M(c, 0.0216));

export function foundation(f, a, b, z, h) {
  const seed = new Dice(Math.floor(f.o.x * 903 + f.o.y * 51 + a * 971));
  for (let j = 0; j < 5; j++) {
    const t = z + ((h - z) * j) / 5;
    for (let x = a; x < b - 0.098; ) {
      let r = x + seed.sample(0.433, 1.13);
      if (r > b - 0.266) r = b;
      const d = seed.sample(0.042, 0.081);
      f.ledge(x + 0.012, r - 0.012, t + 0.012, t + (h - z) / 5 - 0.014, -0.021, d, seed.pick(sandstone));
      x = r;
    }
  }
}
function blossom(f, x, z, d, r, n = 7) {
  const at = (a, r0, h) => f.at(x + Math.cos(a) * r * r0, z + Math.sin(a) * r * r0, d + h * r);
  for (let i = 0; i < n; i++) {
    const a = (i * 2 * Math.PI) / n,
      b = at(a, 0.115, 0.08),
      c = at(a - 0.32, 0.61, 0.066),
      u = at(a, 0.96, 0.11),
      e = at(a + 0.32, 0.61, 0.066),
      m = at(a, 0.53, 0.37);
    for (const [s, t] of [
      [b, c],
      [c, u],
      [u, e],
      [e, b],
    ])
      tri(t, s, m, clay);
  }
  rod(f.at(x, z, d), f.at(x, z, d + r * 0.4), r * 0.197, edge, 7, r * 0.139);
}
function cord(f, c, z, r, d, w, m, n = 24) {
  const p = (i) => f.at(c + Math.cos((Math.PI * i) / n) * r, z + Math.sin((Math.PI * i) / n) * r, d);
  for (let i = 0; i < n; i++) rod(p(i), p(i + 1), w, m, 5);
}
export function roundTrim(f, c, z, r) {
  cord(f, c, z, r + 0.191, 0.106, 0.028, cut, 12);
  cord(f, c, z, r - 0.037, -0.18, 0.038, new M(0xdecfba, 0.296), 10);
  for (const s of [-1, 1]) {
    let u = c + s * (r + 0.194);
    f.ledge(u - 0.042, u + 0.042, z - 0.131, z + 0.021, 0.012, 0.163, terra);
  }
}
function belt(f, l, r, z, h, n) {
  f.ledge(l, r, z, z + h, -0.032, 0.047, cut);
  for (const a of [z, z + h]) f.ledge(l - 0.016, r + 0.016, a - 0.035, a + 0.034, 0.009, 0.091, clay);
  const w = (r - l) / n;
  for (let j = 0; j < n; j++) {
    const c = l + w * (j + 0.5);
    blossom(f, c, z + h / 2, 0.048, Math.min(w, h) * 0.47, 6);
    f.ledge(c - w / 2 - 0.014, c - w / 2 + 0.014, z, z + h, 0.028, 0.082, clay);
  }
}
// Individual hand-set strokes follow the radial axes of the arch.
function name(f, c) {
  const word = 'WYCLIFFE COLLEGE',
    step = 2.64 / word.length;
  for (let i = 0; i < word.length; i++) {
    const a = (i - (word.length - 1) / 2) * step;
    const centre = f.at(c - 1.16 * Math.sin(a), 4.064 + 1.16 * Math.cos(a), 0.236);
    const right = f.u.scale(-Math.cos(a)).sub(Z.scale(Math.sin(a))),
      up = Z.scale(Math.cos(a)).sub(f.u.scale(Math.sin(a)));
    const first = scene.v.length;
    inscription(word[i], -0.087, 0, 0, 0.174, 0.204, edge);
    const vector = (p) => right.scale(p.x).sub(f.n.scale(p.y)).add(up.scale(p.z));
    for (let j = first; j < scene.v.length; j++) {
      const point = scene.v[j];
      point.p = centre.add(vector(point.p));
      point.n = vector(point.n);
    }
  }
}
export function porch(q, c, f, x, h) {
  const p = (i, r, d) => q.at(c - r * Math.cos((i * Math.PI) / 32), 4.064 + r * Math.sin((i * Math.PI) / 32), d);
  for (let i = 0; i < 32; i++)
    quad(p(i + 1, 1.109, 0.209), p(i, 1.109, 0.209), p(i, 1.426, 0.209), p(i + 1, 1.426, 0.209), terra);
  cord(q, c, 4.064, 1.114, 0.215, 0.041, clay, 32);
  cord(q, c, 4.064, 1.428, 0.212, 0.043, clay, 32);
  name(q, c);
  for (const s of [-1, 1]) {
    const u = c + s * 1.43;
    for (let j = 0; j < 5; j++) {
      const t = c + s * (1.421 + j * 0.106);
      rod(q.at(t, 2.275, 0.219), q.at(t, 3.889, 0.219), 0.041, clay, 6);
    }
    for (const t of [1.186, 1.847]) {
      const a = c + s * t;
      rod(q.at(a, 4.097, 0.151), q.at(a, 5.831, 0.151), 0.067, clay, 7);
    }
    for (const [z, b, r, k, m] of [
      [2.124, 2.264, 0.19, 0.14, terra],
      [2.264, 2.33, 0.174, 0.167, edge],
      [2.33, 3.766, 0.137, 0.132, clay],
      [3.766, 3.816, 0.162, 0.162, edge],
      [3.816, 3.984, 0.137, 0.233, clay],
      [3.984, 4.068, 0.239, 0.239, edge],
    ]) {
      const t = c + s * 1.208;
      rod(q.at(t, z, 0.187), q.at(t, b, 0.187), r, m, 10, k);
    }
    for (let j = 0; j < 4; j++) blossom(q, c + s * (1.16 + j * 0.156), 3.937, 0.29, 0.083, 5);
    ring(q.at(u, 5.41, 0.105), q.u, Z, 0.196, 0.032, clay, 14);
    blossom(q, u, 5.41, 0.103, 0.168);
    q.ledge(u - 0.189, u + 0.197, 2.189, 2.291, 0.049, 0.366, edge);
  }
  for (let j = 0; j < 32; j++) {
    const a = (j * q.width) / 32;
    q.ledge(a, a + 0.084, 5.746, 5.876, 0.05, 0.301, clay);
  }
  for (let j = 1; j <= 10; j++) {
    const a = 0.12 + (j * (q.width - 0.24)) / 11;
    for (const [l, r, b, e] of [
      [6.041, 6.148, 0.129, 0.074],
      [6.148, 6.387, 0.087, 0.064],
      [6.387, 6.591, 0.064, 0.136],
    ]) {
      rod(q.at(a, l, 0.16), q.at(a, r, 0.16), b, terra, 8, e);
    }
  }
  for (const s of [-1, 1]) {
    const u = x + s * 0.471;
    f.ledge(u - 0.466, u + 0.466, h, 3.985, 0.006, 0.093, walnut);
    for (const a of [u - 0.356, u + 0.356]) f.ledge(a - 0.054, a + 0.054, h + 0.069, 3.972, 0.076, 0.153, oak);
    for (const t of [h + 0.117, h + 1.341, 3.835])
      f.ledge(u - 0.425, u + 0.425, t - 0.058, t + 0.058, 0.065, 0.165, oak);
    for (let i = 0; i < 4; i++) {
      const a = u - 0.296 + i * 0.148;
      f.ledge(a, a + 0.136, h + 0.197, h + 1.226, 0.089, 0.108, oak);
    }
    f.panel(u - 0.29, u + 0.29, h + 1.432, 3.737, 0.117, glazing(-7));
    for (let i = -2; i <= 2; i++) {
      const a = u + i * 0.106;
      f.ledge(a - 0.008, a + 0.008, h + 1.425, 3.737, 0.109, 0.133, bronze);
    }
    for (let j = 0; j < 6; j++)
      f.ledge(u - 0.296, u + 0.296, 3.058 + j * 0.122, 3.071 + j * 0.122, 0.101, 0.137, bronze);
    const a = x + s * 0.134;
    f.ledge(a - 0.064, a + 0.064, 2.141, 2.656, 0.102, 0.171, brass);
    rod(f.at(a, 2.22, 0.221), f.at(a, 2.554, 0.221), 0.025, brass, 7);
    for (const z of [2.22, 2.554]) rod(f.at(a, z, 0.16), f.at(a, z, 0.223), 0.021, brass, 7);
  }
  f.ledge(x - 1.029, x + 1.029, 3.913, 4.101, 0.02, 0.141, oak);
  for (const s of [-1, 1]) f.ledge(x + s * 0.989 - 0.052, x + s * 0.989 + 0.052, h, 4.079, 0, 0.136, walnut);
  const mount = (z) => q.at(c, z, -0.509);
  rod(mount(4.589), mount(5.14), 0.021, bronze, 5);
  for (const [a, b, r, t, m] of [
    [4.13, 4.239, 0.034, 0.149, bronze],
    [4.239, 4.527, 0.115, 0.154, lamp],
    [4.527, 4.679, 0.195, 0.032, bronze],
  ])
    rod(mount(a), mount(b), r, m, 6, t);
  for (let j = 0; j < 6; j++) {
    const v = (k) =>
      q.at(c + k * Math.cos(j * 1.0472), k === 0.121 ? 4.224 : 4.551, -0.509 + k * Math.sin(j * 1.0472));
    rod(v(0.121), v(0.167), 0.014, metal, 5);
  }
  q.ledge(c + 0.736, c + 0.969, 1.913, 2.283, 0.04, 0.181, bronze);
  q.ledge(c + 0.767, c + 0.939, 2.035, 2.244, 0.169, 0.194, metal);
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++)
      q.ledge(
        c + 0.782 + i * 0.048,
        c + 0.814 + i * 0.048,
        2.073 + j * 0.049,
        2.1 + j * 0.049,
        0.185,
        0.208,
        lightMetal,
      );
}
const lightMetal = new M(0xb5b4a9, 0.41);
export function tracery(t, c) {
  for (const s of [-1, 1]) {
    const a = c + s * 1.961;
    rod(t.at(a, 6.17, 0.154), t.at(a, 14.46, 0.154), 0.225, terra, 12);
    for (const z of [6.843, 9.63, 12.161, 13.683, 14.289]) {
      rod(t.at(a, z, 0.154), t.at(a, z + 0.103, 0.154), 0.26, clay, 12);
      rod(t.at(a, z + 0.105, 0.154), t.at(a, z + 0.138, 0.154), 0.242, cut, 12);
    }
  }
  belt(t, c - 1.037, c + 1.037, 8.915, 0.61, 4);
  for (let i = -2; i <= 2; i++) blossom(t, c + i * 0.42, 12.59 + 0.142 * Math.cos(i * 1.13), 0.051, 0.212);
}
export function frontage(f) {
  for (const [l, r] of [
    [10.24, 14.424],
    [18.922, 22.037],
  ]) {
    for (let a = l; a < r - 0.062; a += 0.162) f.ledge(a, a + 0.081, 12.768, 12.941, 0.013, 0.127, clay);
    f.ledge(l, r, 12.933, 13.126, -0.082, 0.214, bronze);
  }
  for (const a of [3.458, 10.239, 22.016, 29.788]) {
    rod(f.at(a, 0.362, 0.201), f.at(a, 12.876, 0.201), 0.068, bronze, 8);
    rod(f.at(a, 0.413, 0.201), f.at(a, 0.209, 0.552), 0.068, bronze, 7);
    for (const z of [0.771, 3.443, 6.298, 9.34, 12.326])
      rod(f.at(a, z, 0.201), f.at(a, z + 0.081, 0.201), 0.083, metal, 8);
  }
  for (const [a, b, n] of [
    [3.692, 5.517, 4],
    [5.749, 7.923, 5],
    [8.174, 10.097, 4],
    [19.69, 21.218, 3],
  ])
    belt(f, a, b, 9.027, 0.456, n);
  for (let j = -2; j <= 2; j++)
    blossom(f, 6.836 + j * 0.409, 12.142 + 0.123 * Math.cos(j * 1.19), 0.071, 0.244, 8);
  for (const a of [6.836, 26.071]) {
    f.ledge(a - 0.136, a + 0.136, 13.892, 15.227, 0.142, 0.188, cut);
    f.ledge(a - 0.048, a + 0.048, 13.899, 15.123, 0.168, 0.25, a > 9 ? lightMetal : clay);
    f.ledge(a - 1.53, a + 1.53, 15.217, 15.304, 0.109, 0.209, terra);
  }
  for (const [x, r] of [
    [12.378, 0.962],
    [24.055, 0.864],
    [28.049, 0.864],
  ]) {
    for (const side of [-1, 1])
      for (let j = 0; j < 3; j++) {
        const a = x + side * (r + 0.221 + j * 0.106);
        f.ledge(a - 0.026, a + 0.026, 3.143, 4.982, -0.015, 0.063, cut);
      }
  }
}
