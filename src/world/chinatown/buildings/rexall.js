import { group, M, choose, block } from '../../../engine/geometry/context.js';
import { B, iron, front, steel, face, silver, pole, cream, rod, quad } from '../core/geometry.js';
import { Room, glazing } from './interiors.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/chinatown/coordinates.js';
import { sea, lionfish, coral } from './rexall-sea.js';
import { Panel } from './china-signs.js';

// Northeast corner of Dundas and Spadina. #164 01:15, 01:52, 02:09–02:35.
// This theatre's long fly wall is blind on Dundas. The windows on Spadina
// belong to the shallower wing. Keep the original surveyed footprint.
const zinc = new M(0x929092, 0.56),
  dark = new M(0x343238, 0.33),
  buff = new M(0x9e7359, 0.0215);
const teal = new M(0x31b3bf, 0.18);
const light = new M(0xf5eee2, -1.413);
const sand = new M(0xb89b7b, 0.0216);

function westWing() {
  // The masonry is split around each sash. A sill and two returns close the
  // recess, with an office partition and drop shades behind the glazing.
  B(15.12, 4.52, 3.132, 16.74, 39, 5.107, buff);
  B(15.12, 4.52, 6.96, 16.74, 39, 8.15, buff);
  B(15.12, 4.52, 10.01, 16.74, 39, 11.1, buff);
  B(16.74, 4.52, 3.132, 48.17, 39, 11.1, buff);
  for (const [z, t] of [
    [5.107, 6.96],
    [8.15, 10.01],
  ]) {
    let cursor = 4.52;
    for (let i = 0; i < 8; i++) {
      const center = 6.1 + 3.1 * i;
      for (const yc of [center - 0.7, center + 0.7]) {
        const a = yc - 0.48,
          b = yc + 0.48;
        B(15.12, cursor, z, 16.74, a, t, buff);
        cursor = b;
        for (const yy of [a + 0.034, yc, b - 0.034]) B(15.185, yy - 0.029, z, 15.281, yy + 0.029, t, dark);
        for (const zz of [z + 0.03, t - 0.033, t - 0.478]) B(15.191, a, zz - 0.03, 15.265, b, zz + 0.03, dark);
        B(14.99, a - 0.094, z - 0.105, 15.24, b + 0.094, z + 0.029, sand);
        B(15.06, a - 0.062, t - 0.023, 15.19, b + 0.062, t + 0.126, new M(0x715445, 0.0215));
        face(new V(15.228, b, z), Y.scale(a - b), Z.scale(t - z), glazing(-7));
        const shade = t - 0.22 - ((i * 13 + Math.floor(yc * 15 + z)) % 9) * 0.154;
        B(15.421, a, shade, 15.439, b, t, new M(i % 2 ? 0x73675f : 0x827668, 0.0218));
        B(15.407, a, shade, 15.446, b, shade + 0.039, dark);
        face(
          new V(16.716, b, z),
          Y.scale(a - b),
          Z.scale(t - z),
          new M(i % 3 ? 0x383637 : 0x443b35, i % 4 ? 0.124 : 0.37928),
        );
        B(15.625, a, z, 15.992, b, z + 0.23, new M(0x5c5349));
      }
    }
    B(15.12, cursor, z, 16.74, 39, t, buff);
  }
  for (let j = 0; j < 7; j++) {
    const y = 6.1 + j * 3.1;
    for (const t of [y - 1.55, y - 0.043, y + 1.455]) B(14.98, t, 0.14, 15.18, t + 0.095, 3.22, new M(iron));
    B(14.98, y - 1.56, 0.14, 15.18, y + 1.54, 0.56, new M(iron));
    for (const v of [y - 0.73, y + 0.73]) face(new V(14.97, v + 0.7, 0.55), Y.scale(-1.4), Z.scale(2.58), glazing());
    B(14.927, y - 1.55, 2.678, 15.132, y + 1.54, 2.734, dark);
    if (j > 1) {
      for (let k = 0; k < 5; k++) {
        const h = 0.655 + k * 0.349;
        B(15.32, y - 1.4, h, 15.759, y + 1.4, h + 0.041, zinc);
        for (let q = 0; q < 12; q++) {
          const start = y - 1.38 + q * 0.226;
          B(
            15.361,
            start,
            h + 0.041,
            15.559,
            start + 0.2,
            h + 0.258 + (q % 3) * 0.018,
            new M([0xe4ded0, 0xd6dfe4, 0xc5b892, 0x5497a4, 0xc2b6a8][(q + 3 * k + j) % 5]),
          );
        }
      }
      B(15.256, y - 1.423, 2.69, 17.735, y + 1.454, 2.721, new M(0x716e66));
      B(15.443, y - 1.251, 2.641, 15.524, y + 1.256, 2.681, new M(0xe8dbbf, 1.71));
    }
  }
}

function parapet() {
  const cap = new M(0x524a47, 0.42);
  B(15.05, 4.41, 11.1, 48.25, 39, 11.26, cap);
  B(15.078, 4.473, 10.926, 21.457, 29.49, 11.648, buff);
  for (const z of [11.169, 11.426, 11.652]) {
    B(14.907, 4.284, z, 21.48, 4.676, z + 0.065, cap);
    B(14.894, 4.679, z, 15.143, 29.539, z + 0.065, cap);
  }
  for (let i = 0; i < 9; i++) B(15.18 + i * 0.71, 4.294, 10.93, 15.46 + i * 0.71, 4.51, 11.24, new M(0x956d55, 0.0215));
  for (let i = 0; i < 34; i++)
    B(14.94, 4.86 + i * 0.71, 10.93, 15.12, 5.141 + i * 0.71, 11.24, new M(0x936851, 0.0215));
  for (let i = 0; i < 3; i++) {
    const a = [15.67, 17.43, 19.08][i];
    pole(a, 5.45, 11.62, 12.65, 0.053, zinc, 7);
    B(a - 0.116, 5.37, 11.942, a + 0.116, 5.52, 12.943, new M(cream));
    rod(new V(a, 5.45, 12.25), new V(a + 0.174, 6.167, 11.659), 0.023, cap, 5);
  }
  // Faded white ad panel, worn stretcher courses and segmented parapet
  // markings. Incomplete tags are interpreted as paint, not guessed lettering.
  const oldPaint = [0xc8a684, 0xc39e7f, 0xc89f80, 0xd0ad91, 0xb99a82, 0xb58c6d];
  for (let i = 0; i < 48; i++) {
    const x = 21.491 + i * 0.553;
    const low = 9.368 + Math.sin(i * 1.07) * 0.051;
    B(x, 4.503, low, x + 0.553, 4.524, 11.093, new M(oldPaint[(i * 17 + i * i) % oldPaint.length], 0.0215));
    if (i % 5 === 3) B(x, 4.504, low - 0.076, x + 0.294, 4.521, low + 0.009, new M(0xb38767, 0.0215));
  }
  const ink = [0x343439, 0x5d554f, 0x394543, 0x755141, 0x987951];
  for (let i = 0; i < 31; i++) {
    const x = 21.628 + i * 0.841,
      z = 10.31 + Math.sin(i * 1.7) * 0.116,
      scale = 0.61 + 0.18 * Math.cos(i * 2.7);
    const stroke = (a, b, c, d) => {
      const p = new V(x + a, 4.488, z + b * scale),
        t = new V(c - a, 0, (d - b) * scale);
      const n = t.cross(Y).unit();
      face(p.sub(n.scale(0.104)), t, n.scale(0.208), new M(ink[Math.trunc(i / 6.5)], 0.0215));
      face(p.sub(n.scale(0.061)).sub(Y.scale(0.005)), t, n.scale(0.122), new M(i < 11 ? 0xd3c9bc : 0xb19881, 0.0215));
    };
    if (i % 11 == 7) continue;
    const tilt = Math.sin(2.33 * i) * 0.18;
    stroke(0.066, 0.144, 0.119 + tilt, 1);
    stroke(0.083 + tilt, 0.92, 0.681, 0.989);
    stroke(0.667, 0.963, 0.483 - tilt, i % 2 ? 0.493 : 0.103);
    if (i % 3) stroke(0.072, 0.143, 0.62, i % 2 ? 0.045 : 0.153);
  }
  for (const [x, z, w] of [
    [35.16, 4.383, 1.126],
    [42.117, 8.432, 1.4],
  ]) {
    B(x, 4.454, z, x + w, 4.525, z + 0.412, dark);
    for (let j = 0; j < 5; j++)
      face(new V(x + 0.034, 4.408, z + 0.043 + j * 0.075), X.scale(w - 0.068), new V(0, 0.069, 0.05), cap);
  }
  // Discolouration follows the pilaster scars and patched courses in #164.
  for (let j = 0; j < 74; j++) {
    const x = 15.217 + j * 0.438;
    const h = 0.244 + Math.pow(Math.cos(3.823 * j), 4) * 1.638;
    for (let i = 0; i < 12; i++) {
      const z = 4.29 + i * 0.425 + 0.037 * Math.sin(x);
      if (i % 3 === 0 || j % 9 === 4 || i === 11) {
        const c = i === 11 && j % 4 ? 0xac8264 : i % 3 === 0 ? 0x986d55 : 0x8d654f;
        const z0 = i === 11 ? 9.35 - h : z;
        face(
          new V(x, 4.512, z0),
          X.scale(0.116 + 0.287 * (0.5 + 0.5 * Math.sin(j * i + 4.673 * i))),
          Z.scale(i === 11 ? h : 0.14),
          new M(c, 0.0215),
        );
      }
    }
  }
  for (const z of [6.12, 8.841, 9.477]) {
    B(15.126, 4.471, z, 48.134, 4.534, z + 0.061, new M(0x815a46, 0.0215));
  }
  for (const a of [15.498, 28.513, 45.742]) {
    pole(a, 4.372, 4.223, 10.782, 0.034, cap, 8);
    for (let z = 4.763; z <= 10.78; z += 1.751) B(a - 0.068, 4.314, z, a + 0.068, 4.527, z + 0.043, zinc);
  }
  // Rooftop exhaust cowls are inferred. The north wall now joins 141317.
  for (const x of [23, 31, 36.1]) {
    B(x, 15.03, 11.26, x + 2.641, 17.071, 12.124, zinc);
    B(x - 0.066, 14.949, 12.116, x + 2.706, 17.149, 12.208, cap);
    pole(x + 1.36, 16.01, 12.193, 12.489, 0.622, zinc, 12);
    for (let k = 0; k < 6; k++) B(x + 0.129, 14.972, 11.358 + k * 0.11, x + 2.536, 15.035, 11.391 + k * 0.11, dark);
  }
}

function entrance() {
  // Recessed automatic sliders, transparent returns and downlights.
  B(15.04, 4.129, 0.126, 15.46, 5.15, 3.14, dark);
  B(15.46, 4.089, 0.119, 18.91, 4.977, 0.159, zinc);
  for (const x of [15.46, 18.91]) {
    B(x - 0.048, 4.088, 0.131, x + 0.047, 4.195, 3.13, zinc);
    face(new V(x, 4.148, 0.192), Y.scale(0.767), Z.scale(2.861), glazing());
    B(x - 0.051, 4.062, 2.992, x + 0.052, 4.945, 3.154, zinc);
    B(x - 0.051, 4.062, 0.152, x + 0.052, 4.949, 0.243, zinc);
  }
  for (let i = 0; i < 4; i++) {
    const x = 15.46 + i * 0.8625,
      y = i === 1 || i === 2 ? 4.849 : 4.926;
    for (const u of [x + 0.023, x + 0.837]) B(u - 0.026, y - 0.062, 0.15, u + 0.026, y + 0.043, 3.155, zinc);
    for (const z of [0.156, 1.112, 2.488, 3.068]) B(x, y - 0.058, z, x + 0.8625, y + 0.042, z + 0.084, zinc);
    front(x + 0.431, y, 0.164, 0.838, 2.984, glazing());
    if (i === 3 || i === 0) {
      const p = new Panel(new V(x + 0.37, y, 1.469), X.scale(0.37), Z.scale(0.531));
      p.slab(0.5, 0.5, 1, 1, new M(0xe8e6da), 0.004, 0.018);
      p.slab(0.5, 0.878, 0.84, 0.119, teal, 0.004, 0.023);
      for (let k = 0; k < 5; k++) p.slab(0.49, 0.17 + 0.114 * k, k % 2 ? 0.64 : 0.86, 0.019, dark, 0.004, 0.023);
    } else {
      const p = new Panel(new V(x + 0.43, y, 1.347), X, Z);
      p.disc(0.5, 0.5, 0.22, 0.22, teal, 0.012, 16);
      p.disc(0.5, 0.5, 0.185, 0.185, new M(cream), 0.019, 16);
      const a = p.pt(0.44, 0.469, 0.024),
        b = p.pt(0.56, 0.469, 0.024),
        c = p.pt(0.5, 0.566, 0.024);
      quad(a, b, c, c, dark);
    }
  }
  B(16.91, 4.713, 2.562, 17.45, 4.936, 2.655, dark);
  B(15.04, 4.043, 3.064, 19.156, 5.02, 3.156, teal);
  for (const x of [15.811, 17.18, 18.483]) {
    pole(x, 4.528, 3.047, 3.069, 0.143, zinc, 16);
    pole(x, 4.528, 3.032, 3.049, 0.096, new M(0xffdfa8, 1.935), 16);
  }
}

function shopfront() {
  // Preserve the district random stream and use its tints on the partitions.
  const finish = Array.from({ length: 16 }, () => choose([0xdef3fe, 0xf0ffff, 0xfffbff]));
  sea(18.91, 48.17, 4.201, 0.132, 0.952);
  const panels = [
    [18.91, 20.67, 0],
    [20.67, 22.13, 1],
    [22.13, 24.83, 2],
    [24.83, 25.77, 1],
    [25.77, 27.49, 0],
    [27.49, 28.82, 1],
    [28.82, 30.64, 0],
    [30.64, 32.96, 1],
    [32.96, 36.43, 0],
    [36.43, 38.931, 0],
    [38.931, 40.426, 1],
    [40.426, 43.863, 2],
    [43.863, 44.65, 1],
    [44.65, 45.94, 2],
    [45.94, 46.68, 1],
    [46.68, 48.17, 0],
  ];
  panels.forEach(([a, b, kind], i) => {
    if (kind === 1) {
      sea(a, b, 4.201, 0.952, 3.142);
      return;
    }
    for (const x of [a, b - 0.054]) B(x, 4.156, 0.92, x + 0.057, 4.386, 3.155, zinc);
    for (const z of [0.928, 3.021]) B(a, 4.152, z, b, 4.456, z + 0.087, zinc);
    if (kind === 2) {
      B(a + 0.034, 4.215, 0.942, b - 0.024, 4.349, 3.127, new M(0x282831, 0.18));
      if (b - a > 2.1) B((a + b) * 0.5 - 0.025, 4.17, 0.963, (a + b) * 0.5 + 0.024, 4.292, 3.081, zinc);
      return;
    }
    front((a + b) * 0.5, 4.234, 0.997, b - a - 0.064, 2.067, glazing());
    B(a, 4.215, 0.969, b, 4.963, 1.008, new M(finish[i], 0.27));
    B(b - 0.038, 4.232, 1.006, b, 4.925, 3.096, new M(0x878080));
    if (i === 15) {
      const p = new Panel(new V((a + b) * 0.5, 4.234, 2.02), X.scale(b - a), Z.scale(2));
      for (let k = 1; k < 9; k++)
        for (let j = 1; j < 11; j++) p.disc(j / 11, k / 9, 0.027, 0.021, new M(0xa09b94), 0.01, 7);
    }
  });
  lionfish(21.404, 4.201, 2.077, 1.409, 1.611, true);
  lionfish(31.833, 4.201, 1.969, 2.195, 1.942, true);
  lionfish(41.561, 4.201, 0.557, 1.807, 0.727, false);
  for (const x of [24.63, 33.12, 38.721, 43.686]) coral(x, 4.201, 0.194, 1.11);
  B(14.82, 4.07, 3.12, 48.16, 4.52, 4.23, teal);
  B(14.81, 4.07, 3.12, 15.12, 29, 4.23, teal);
  for (const z of [3.105, 4.197]) {
    B(14.792, 4.031, z, 48.176, 4.147, z + 0.044, new M(0x297d8f, 0.42));
    B(14.788, 4.038, z, 14.88, 29, z + 0.044, new M(0x297d8f, 0.42));
  }
  for (let x = 19.081; x < 48.04; x += 2.033) B(x, 4.061, 3.161, x + 0.016, 4.079, 4.197, new M(0x309ba9));
  for (const p of [
    new Panel(new V(17.256, 4.05, 4.216), X.scale(3.449), Z),
    new Panel(new V(14.809, 6.238, 4.216), Y.scale(-3.449), Z),
  ]) {
    p.print('Rexall', 0.5, 0.935, 1, 1.039, light, 0.039, 0.111);
    p.print('DRUGSTORE', 0.584, 0.218, 0.521, 0.257, light, 0.048, 0.091);
    for (const x of [0.14, 0.44, 0.78]) p.slab(x, 0.803, 0.027, 0.782, dark, 0.051, -0.037);
  }
  const p = new Panel(new V(26.681, 4.064, 3.68), X.scale(2.118), Z);
  p.print('藥', 0.239, 0.5, 0.417, 0.952, light, 0.041, 0.084);
  p.print('店', 0.752, 0.5, 0.417, 0.952, light, 0.041, 0.084);
  const late = new Panel(new V(31.213, 4.061, 3.681), X.scale(1.013), Z.scale(1.037));
  late.slab(0.5, 0.5, 1, 1, dark, 0.063);
  late.print('OPEN', 0.5, 0.711, 0.735, 0.219, light, 0.071, 0.013);
  late.print('LATE', 0.5, 0.299, 0.687, 0.236, light, 0.071, 0.013);
  B(15.925, 4.132, 8.413, 17.734, 4.53, 10.207, teal);
  const sign = new Panel(new V(16.826, 4.132, 9.314), X.scale(1.77), Z.scale(1.74));
  sign.print('Rexall', 0.5, 0.548, 0.814, 0.25, light, 0.02, 0.043);
  sign.print('DRUGSTORE', 0.654, 0.352, 0.498, 0.086, light, 0.019, 0.026);
}

export function rexall() {
  group('N / 285 Spadina - Rexall');
  B(18.12, 10.62, 0, 48.17, 39, 3.14, buff);
  B(15.12, 26.49, 0, 18.12, 39, 3.14, new M(iron));
  for (let i = 0; i < 6; i++) B(15.09, 10.72 + i * 2.62, 0.146, 18.15, 10.81 + i * 2.62, 3.14, new M(0xb4b0aa));
  new Room(15.12, 48.17, 4.17, 1, 0.15).furnish('rex');
  westWing();
  parapet();
  entrance();
  shopfront();
  block(14.97, 4.13, 15.509, 39);
  block(15.509, 4.79, 18.865, 39);
  block(18.865, 4.155, 48.18, 39);
}
