// Weston Heritage entrance. The two standards are original geometric
// exhibition designs. Motifs on the carved stonework are interpretations.
import { queensPark, threshold } from '../../../../simulation/campus/bloor.js';
import {
  B,
  M,
  v,
  quad,
  tri,
  Y,
  Z,
  rod,
  place,
  panel,
  glazing,
  inscription,
  emitter,
  arch,
  pair,
  brass,
  lead,
  slate,
  lamp,
} from './detail.js';
import { masonry, cut, honey, chalk, bronze, shadow, ledge, granite } from './rom-stone.js';

const sky = new M(0x26384a, 0.28),
  ink = new M(0x222128, 0.31),
  brassLight = new M(0xe8c891, 0.43),
  highlight = new M(0xf6eee1, 0.26);
const jade = new M(0x3c887b, 0.31),
  umber = new M(0xb86c41, 0.26);
function blossom(x, y, z, r, stone, tip) {
  const centre = v(x, y, z);
  const pt = (a, s) => centre.add(v(Math.cos(a) * r * s, -0.035, Math.sin(a) * r * s));
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    quad(centre, pt(a - 0.312, 0.51), pt(a, 1), pt(a + 0.312, 0.51), i % 2 ? stone : tip);
  }
  rod(centre, centre.add(v(0, -0.067)), r * 0.209, tip, 8);
}
function standard(x, s) {
  const z = 5.961,
    top = 18.867,
    w = 1.683;
  B(x - w, -0.411, z, x + w, -0.354, top, s === 1 ? sky : ink);
  for (const k of [z - 0.073, top]) {
    B(x - 1.823, -0.485, k, x + 1.823, -0.32, k + 0.098, lead);
    for (const t of pair)
      B(x + t * 1.678 - 0.046, -0.496, k - 0.037, x + t * 1.678 + 0.046, 0.03, k + 0.146, bronze);
  }
  B(x - w, -0.421, z + 0.03, x + w, -0.412, z + 2.796, highlight);
  // Tall, bold ROM wordmark on the light lower hem.
  for (const i of [-1, 0, 1]) {
    const a = x + i * 1.031;
    const bar = (l, b, r, t) => B(a + l, -0.443, z + b, a + r, -0.42, z + t, ink);
    const stroke = (u, w, m, n) => {
      const p = v(a + u, -0.442, z + w),
        q = v(a + m, -0.442, z + n);
      const t = q.sub(p).unit(),
        d = v(t.z * 0.096, 0, -t.x * 0.096);
      quad(p.add(d), q.add(d), q.sub(d), p.sub(d), ink);
    };
    bar(-0.414, 0.271, -0.212, 2.562);
    if (i < 1) {
      bar(-0.323, 2.368, 0.317, 2.562);
      bar(0.21, i ? 1.417 : 0.318, 0.414, 2.49);
      bar(-0.333, i ? 1.287 : 0.27, 0.339, i ? 1.471 : 0.473);
      if (i < 0) stroke(-0.096, 1.375, 0.34, 0.281);
    } else {
      bar(0.214, 0.271, 0.414, 2.562);
      for (const side of pair) stroke(0.31 * side, 2.515, 0, 0.7);
    }
  }
  inscription(s === 1 ? 'NATURE' : 'FOSSILS', x - 1.286, -0.438, 17.221, 2.572, 0.476, highlight);
  for (const h of [16.912, 18.049]) B(x - 1.276, -0.435, h, x + 1.276, -0.41, h + 0.022, brassLight);
  if (s < 0) {
    // A logarithmic ammonite, with successive raised chambers.
    const p = (t, a) =>
      v(
        x + 0.814 * Math.exp(0.115 * t) * Math.cos(t) * a,
        -0.437,
        12.752 + 1.668 * Math.exp(0.115 * t) * Math.sin(t) * a,
      );
    for (let j = 0; j < 86; j++) {
      const t = -12 + j * 0.195;
      quad(
        p(t, 0.505),
        p(t, 1),
        p(t + 0.184, 1),
        p(t + 0.184, 0.505),
        j % 7 === 0 ? brassLight : j % 3 === 0 ? brass : umber,
      );
    }
  } else {
    const stem = (j) => v(x + 0.25 * Math.sin(j * 0.41), -0.446, 9.186 + 0.326 * j);
    for (let j = 0; j < 21; j++) {
      rod(stem(j), stem(j + 1), 0.023, brassLight, 4);
      const side = j % 2 ? 1 : -1;
      const dx = side * (1.361 - 0.0028 * (j - 9) ** 2);
      const a = stem(j),
        b = v(x + dx, -0.451, a.z + 0.823);
      quad(a, a.add(v(dx * 0.503, 0, 0.065)), b, a.add(v(dx * 0.394, 0, 0.545)), j % 3 ? jade : brassLight);
    }
  }
  B(x - 2.109, -0.142, 3.827, x + 2.109, -0.048, 5.061, cut);
  inscription('WESTON FAMILY WING', x - 1.818, -0.167, 4.529, 3.636, 0.203, bronze);
  inscription('AILE DE LA FAMILLE WESTON', x - 1.856, -0.167, 4.114, 3.712, 0.18, bronze);
  ledge(x - 2.132, x + 2.132, 5.119);
}
function westonSteps() {
  const f = queensPark,
    r = f.width / 2,
    edge = -f.landing - f.n * f.run,
    h = threshold(f);
  for (let i = 0; i < f.n; i++) {
    const a = edge + f.run * i,
      t = 0.175 + (i + 1) * f.rise;
    B(-r, a, 0.028, r, a + f.run, t, granite);
    B(-r, a - 0.014, t - 0.063, r, a + f.run - 0.002, t + 0.002, cut);
    B(-r + 0.032, a + 0.029, t + 0.002, r - 0.032, a + 0.051, t + 0.005, shadow);
    for (let x = -9.42; x < r; x += 1.57) B(x, a, t + 0.002, x + 0.008, a + f.run, t + 0.004, honey);
  }
  B(-r, -f.landing, 0.09, r, f.recess, h, cut);
  for (const s of pair) {
    for (const t of [1.168, 4.723, r - 0.167]) {
      const x = s * t;
      for (const [y, z] of [
        [edge, 0.175],
        [-f.landing, h],
        [-0.243, h],
      ]) {
        rod(v(x, y, z), v(x, y, z + 0.941), 0.036, bronze, 8);
        rod(v(x, y, z), v(x, y, z + 0.082), 0.082, brass, 8);
      }
      for (const z of [0.689, 0.937]) {
        const a = v(x, edge, 0.175 + z),
          b = v(x, -f.landing, h + z);
        rod(a, b, 0.039, bronze, 9);
        rod(b, v(x, -0.244, h + z), 0.039, bronze, 9);
        rod(a, a.sub(Y.scale(0.26)), 0.039, bronze, 9);
      }
    }
  }
}
function doors() {
  const h = threshold(queensPark);
  const rear = 3.741; // Shared back wall behind the doors and recessed fanlight.
  panel(-3.48, 3.48, rear, h, 14.78, slate);
  B(-3.482, 0.541, h - 0.124, 3.482, rear + 0.032, h, granite);
  for (const s of pair) {
    B(2.62 * s, 2.45, h, 3.23 * s, 3.22, 3.486, bronze);
    for (let j = 0; j < 9; j++)
      B(2.71 * s, 2.403, h + 0.155 + j * 0.253, 3.149 * s, 2.466, h + 0.217 + j * 0.253, brass);
    B(0.73 * s, 1.81, 3.58, 2.34 * s, 2.14, 3.657, lamp);
    emitter(v(s * 1.64, 1.626, 3.434), 4.03, 9.1, 0xffe1ae, 2);
  }
  for (const s of pair) B(s * 3.36, -0.1, h, s * 3.454, rear + 0.157, 14.551, cut);
  panel(-3.397, 3.397, 0.913, 5.18, 14.526, glazing(-7));
  for (const i of [-1, 0, 1]) {
    const x = i * 2.253;
    B(x - 1.105, 0.544, 3.674, x + 1.105, rear + 0.012, 4.09, shadow);
    for (const s of pair) {
      const a = x + 0.472 * s;
      panel(a - 0.431, a + 0.431, 0.134, h + 0.34, 3.61, glazing(-6));
      B(a - 0.462, 0.035, h, a + 0.462, 0.164, h + 0.37, bronze);
      for (const edge of pair)
        B(a + 0.434 * edge - 0.043, 0.017, h + 0.02, a + 0.434 * edge + 0.043, 0.167, 3.74, brass);
      for (const z of [h + 0.328, h + 1.01, 3.581]) B(a - 0.457, 0.01, z, a + 0.457, 0.176, z + 0.101, bronze);
      B(a - 0.344, 0.004, h + 0.063, a + 0.344, 0.032, h + 0.274, brass);
      rod(v(x + s * 0.143, -0.089, h + 0.84), v(x + s * 0.143, -0.089, h + 1.607), 0.031, brassLight, 8);
      for (const z of [h + 0.86, h + 1.59])
        rod(v(x + s * 0.143, -0.089, z), v(x + s * 0.143, 0.131, z), 0.024, brass, 7);
    }
    B(x - 1.104, -0.188, 3.672, x + 1.104, 0.466, 5.219, cut);
    for (let j = -3; j <= 3; j++) {
      B(x + 0.256 * j - 0.098, -0.241, 3.817, x + 0.256 * j + 0.097, -0.169, 4.739, chalk);
      blossom(x + 0.256 * j, -0.249, 4.45, 0.101, honey, cut);
    }
    for (const z of [3.797, 4.974, 5.22]) ledge(x - 1.128, x + 1.128, z, 0.357);
    // Lattice in front of the high glazing, deep piers between the three lights.
    for (let j = 0; j < 7; j++) {
      const z = 5.283 + j * 1.303;
      B(x - 0.952, 0.549, z, x + 0.952, 0.747, z + 0.055, bronze);
      for (const side of pair)
        for (let k = 0; k < 4; k++) {
          const a = x + side * (0.124 + k * 0.209);
          B(a - 0.014, 0.611, z, a + 0.014, 0.698, z + 1.317, bronze);
        }
      const p = (k) =>
        v(x + 0.563 * Math.cos((k * Math.PI) / 4), 0.471, z + 0.656 + 0.563 * Math.sin((k * Math.PI) / 4));
      for (let k = 0; k < 8; k++) {
        rod(p(k), p(k + 1), 0.023, brass, 5);
        rod(p(k), p(k + 3), 0.013, bronze, 4);
      }
      blossom(x, 0.441, z + 0.656, 0.239, brass, umber);
    }
    B(x - 0.683, 0.228, 3.609, x + 0.687, 0.376, 3.679, lamp);
    emitter(v(x, -0.343, 3.512), 5.4, 15, 0xffdda8, 2);
  }
  for (const j of [-1.5, -0.5, 0.5, 1.5]) {
    const x = j * 2.253;
    B(x - 0.156, -0.268, h, x + 0.156, 0.992, 14.655, honey);
    B(x - 0.119, -0.337, h, x + 0.119, -0.233, 14.455, cut);
    for (const z of [1.062, 3.593, 4.865, 5.246, 13.74, 14.02, 14.43])
      B(x - 0.244, -0.391, z, x + 0.244, 0.53, z + 0.128, chalk);
    for (let k = 0; k < 16; k++)
      B(x - 0.103, -0.345, 5.461 + k * 0.512, x + 0.104, -0.313, 5.485 + k * 0.512, honey);
  }
}
function archway() {
  const h = 14.53,
    r = 3.398;
  const p = (i, d, y) => v(d * Math.cos((i * Math.PI) / 36), y, h + d * Math.sin((i * Math.PI) / 36));
  for (let i = 0; i < 36; i++) {
    const a = p(i, r, -0.19),
      b = p(i + 1, r, -0.19);
    quad(b, a, v(a.x, -0.19, 19.024), v(b.x, -0.19, 19.024), cut);
    quad(a, b, p(i + 1, r, 0.69), p(i, r, 0.69), shadow);
    tri(v(0, 0.684, h), p(i, r, 0.684), p(i + 1, r, 0.684), chalk);
    if (i % 2 === 0) blossom(p(i + 1, 3.048, 0).x, 0.433, p(i + 1, 3.048, 0).z, 0.172, honey, cut);
  }
  for (const [a, b, d, m] of [
    [2.83, 0.16, 0.156, cut],
    [2.99, 0.36, 0.229, honey],
    [3.346, 0.157, 0.277, chalk],
    [3.5, 0.227, 0.346, honey],
    [3.72, 0.159, 0.43, cut],
    [3.873, 0.13, 0.476, chalk],
  ])
    arch(0, -0.215, h, a, b, d, m, 35);
  for (let j = 0; j < 31; j++) {
    const a = p(((j + 0.5) * 36) / 31, 3.619, -0.591);
    blossom(a.x, a.y, a.z, 0.116, cut, chalk);
  }
  // Carved tree, two stylised creatures, shield and a frieze at the spring line.
  for (const s of pair) {
    const a = v(0, 0.435, h + 1.816);
    rod(v(0, 0.532, h), a, 0.116, honey, 9);
    for (let i = 0; i < 4; i++) {
      const b = v(s * (0.65 - i * 0.116), 0.408, h + 1.653 + i * 0.264);
      rod(a.sub(Z.scale(0.48 - 0.153 * i)), b, 0.052, honey, 7, 0.028);
      blossom(b.x, b.y, b.z, 0.183, cut, honey);
    }
    const t = (x, z) => v(s * x, 0.409, h + z);
    rod(t(1.673, 0.733), t(0.956, 0.723), 0.39, honey, 9, 0.288);
    rod(t(1.086, 0.734), t(0.872, 1.288), 0.152, honey, 8);
    rod(t(0.881, 1.33), t(0.618, 1.258), 0.177, cut, 8, 0.101);
    for (const x of [1.032, 1.623]) rod(t(x, 0.67), t(x + 0.136, 0.053), 0.089, honey, 6, 0.061);
    for (let j = 0; j < 5; j++)
      rod(t(1.633, 0.75), t(2.339 - 0.15 * j, 1.184 + 0.181 * j), 0.138, honey, 7, 0.046);
  }
  ledge(-3.46, 3.46, 14.539, 0.428);
  for (let j = -12; j <= 12; j++) B(j * 0.266 - 0.08, -0.367, 14.207, j * 0.266 + 0.08, 0.66, 14.401, cut);
}
export function weston() {
  westonSteps();
  for (const s of pair) {
    const x = s * 6.47,
      l = x - 3.11,
      r = x + 3.11;
    B(l, 0, -0.124, r, 5.84, 22.46, honey);
    masonry(l, r, -0.094, 2.34, s + 4, true, -0.028);
    masonry(l, r, 2.34, 22.46, s + 12, false, -0.028);
    // A full return, including the rusticated corner and its high windows.
    place(v(s * 9.58, 0), Y.scale(s), () => {
      const a = s > 0 ? 0 : -4.52,
        b = a + 4.52;
      masonry(a, b, 0.04, 2.396, 68, true, -0.038);
      masonry(a, b, 2.396, 22.394, 72, false, -0.038);
      ledge(a, b, 2.41);
      ledge(a, b, 22.449);
    });
    for (const a of [l + 0.116, r - 0.294]) B(a, -0.187, 0.18, a + 0.187, 0.095, 22.462, cut);
    for (const z of [2.416, 19.484, 22.458]) ledge(l - 0.05, r + 0.05, z, 0.257);
    for (let j = 0; j < 9; j++) {
      const a = l + 0.367 + j * 0.686;
      B(a - 0.207, -0.145, 20.139, a + 0.207, -0.073, 21.07, honey);
      blossom(a, -0.173, 20.566, 0.179, chalk, cut);
      B(a - 0.21, -0.185, 22.114, a + 0.21, -0.043, 22.318, cut);
    }
    B(x - 1.998, -0.221, 1.669, x + 1.998, -0.092, 3.338, honey);
    for (const j of [-1, 0, 1]) blossom(x + 1.148 * j, -0.241, 2.518, 0.469, cut, chalk);
    standard(x, s);
    // Slim side brackets carry the banner wash and the arch lights.
    B(x - 0.786, -0.81, 5.42, x + 0.786, -0.068, 5.523, bronze);
    B(x - 0.717, -0.784, 5.523, x + 0.717, -0.601, 5.559, lamp);
    emitter(v(x, -1.19, 5.876), 9.38, 31, 0xffddac);
    emitter(v(3.264 * s, -1.09, 12.48), 8.46, 21, 0xffdfa9);
    for (const [a, t] of [
      [3.691, 0.177],
      [3.984, 0.122],
    ]) {
      rod(v(a * s, -0.318, 5.143), v(a * s, -0.318, 14.384), t, cut, 12);
      for (const h of [5.235, 5.438, 13.973, 14.172, 14.386])
        rod(v(a * s, -0.318, h), v(a * s, -0.318, h + 0.136), t + 0.082, chalk, 12);
    }
    B(s * 3.227, -0.607, 14.197, s * 4.311, 0.326, 14.601, cut);
    blossom(s * 3.833, -0.629, 14.37, 0.232, honey, chalk);
  }
  doors();
  archway();
  B(-4.898, 0.02, 18.736, 4.898, 5.526, 23.29, honey);
  B(-9.65, 0.01, 22.31, 9.65, 5.37, 22.49, cut);
  masonry(-4.897, 4.897, 18.887, 23.29, 75, false, -0.228);
  B(-4.287, -0.354, 19.861, 4.287, -0.285, 21.073, honey);
  inscription('ROYAL ONTARIO', -3.495, -0.376, 20.528, 6.99, 0.362, bronze);
  inscription('MUSEUM', -1.983, -0.376, 20.043, 3.966, 0.347, bronze);
  for (const s of pair) blossom(s * 3.807, -0.386, 20.484, 0.32, cut, chalk);
  for (let i = -12; i <= 12; i++) B(i * 0.386 - 0.134, -0.387, 22.84, i * 0.386 + 0.134, 0.055, 23.141, cut);
  ledge(-5.001, 5.001, 23.362, 0.476);
  B(-3.986, -0.082, 23.291, 3.986, 4.125, 23.849, honey);
  ledge(-4.029, 4.029, 23.871, 0.239);
}
