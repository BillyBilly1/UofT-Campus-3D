// Diamond Schmitt, west elevation. Narrow standing seams on the two
// mechanical enclosures, a walk-over on each cable tray and two bright
// circular exhausts. The municipal aerial resolves the planted setbacks.
import { M, B, wall, rect, v, rod, edges, lid, zinc, shade, black } from './cast.js';
import { sedum } from './sedum.js';
import { serviceRun, rainHead, hatch, pipeRun, laps } from './roofscape.js';
import { pole } from '../../core/geometry.js';

const sheet = [0x79716d, 0x736966, 0x716767, 0x79716f, 0x6c6564].map((c) => new M(c, 0.452));
const lock = new M(0x514d4c, 0.29);
const steel = new M(0xadafac, 0.46);
const cap = new M(0xc5c6c3, 0.51);
const blank = new M(0x686a6a, 0.0213);

function plant(outline, north) {
  const z = 23.28,
    h = 28.28;
  lid(outline, h, blank);
  edges(outline, (w, i) => {
    const W = w.width;
    w.panel(0, W, z - 0.068, h + 0.17, 0, lock);
    w.ledge(0, W, z + 0.049, z + 0.251, -0.082, 0.118, lock);
    const n = Math.max(2, Math.round(W / 0.858));
    const west = i === (north ? 1 : 3);
    for (let j = 0; j < n; j++) {
      const l = (W * j) / n,
        r = (W * (j + 1)) / n;
      const opening = !west && W > 6.6 && j >= n * 0.33 && j < n * 0.806;
      if (opening) {
        w.panel(l + 0.013, r - 0.01, z + 0.231, z + 0.828, 0.021, sheet[j % 5]);
        w.panel(l + 0.013, r - 0.01, h - 0.719, h + 0.162, 0.021, sheet[j % 5]);
        w.panel(l, r, z + 0.823, h - 0.714, 0.009, shade);
        for (let k = 0; k < 21; k++) {
          const a = z + 0.853 + k * 0.163;
          w.ledge(l + 0.01, r - 0.01, a, a + 0.049, 0.018, 0.084, sheet[1]);
        }
      } else {
        const mat = sheet[(j * 7 + i) % sheet.length];
        w.panel(l + 0.008, r - 0.007, z + 0.23, h + 0.168, 0.021, mat);
        w.panel(l + 0.008, r - 0.007, z + 2.083, z + 2.098, 0.027, lock);
        w.panel(l + 0.008, r - 0.007, h - 0.871, h - 0.856, 0.027, lock);
      }
      w.ledge(l - 0.009, l + 0.014, z + 0.143, h + 0.151, -0.036, 0.059, sheet[1]);
    }
    w.ledge(-0.052, W + 0.052, h + 0.014, h + 0.258, -0.153, 0.069, lock);
    w.ledge(-0.077, W + 0.077, h + 0.241, h + 0.306, -0.196, 0.093, steel);
    if (west) {
      const d = north ? 3.407 : 15.746;
      w.ledge(d - 0.143, d + 1.271, z + 0.197, z + 2.767, 0.009, 0.157, lock);
      w.ledge(d - 0.023, d + 1.143, z + 0.236, z + 2.649, 0.154, 0.178, sheet[2]);
      w.ledge(d + 0.929, d + 0.978, z + 1.051, z + 1.572, 0.156, 0.266, steel);
      w.ledge(d + 0.222, d + 0.907, z + 2.926, z + 3.085, 0.051, 0.214, steel);
      w.ledge(d + 0.26, d + 0.872, z + 2.906, z + 2.946, 0.086, 0.178, new M(0xffdead, 1.69));
      w.ledge(d - 0.237, d + 1.319, z, z + 0.251, -0.076, 0.643, steel);
    }
  });
  const X = north ? 345.253 : 338.846,
    Y = north ? 310.997 : 273.58;
  sedum(outline, h, 0.926, (x, y, r) => Math.abs(x - X) < 1.39 + r && Math.abs(y - Y) < 1.29 + r);
  B(X - 1.423, Y - 1.219, h + 0.129, X + 1.423, Y + 1.219, h + 0.197, steel);
  hatch(X, Y, h + 0.196);
  for (const [x, y] of north
    ? [
        [339.5, 305.07],
        [344.46, 303.65],
        [340.18, 311.792],
        [341.614, 317.17],
        [345.02, 315.41],
      ]
    : [
        [340.161, 268.462],
        [345.09, 270.497],
        [340.768, 280.486],
        [345.109, 278.794],
        [339.023, 288.289],
        [344.981, 285.548],
      ]) {
    pole(x, y, h + 0.143, h + 0.269, 0.173, lock, 10);
    pole(x, y, h + 0.255, h + 0.318, 0.195, steel, 10);
  }
}

function overflow(x, y, z) {
  B(x - 1.368, y - 1.291, z, x + 1.334, y + 1.316, z + 0.288, lock);
  B(x - 1.212, y - 1.213, z + 0.229, x + 1.213, y + 1.203, z + 0.548, zinc);
  const rings = [
    [0.43, 0.841],
    [0.61, 0.822],
    [0.672, 0.971],
    [0.973, 1.076],
    [1.044, 1.076],
    [1.084, 0.909],
    [1.206, 0.911],
    [1.253, 0.731],
    [1.305, 0.492],
  ];
  for (let i = 1; i < rings.length; i++) {
    const [a, b] = rings[i - 1],
      [c, d] = rings[i];
    rod(v(x, y, z + a), v(x, y, z + c), b, i === 3 ? black : i % 2 ? steel : cap, 20, d);
  }
  for (let j = 0; j < 12; j++) {
    const a = (j * Math.PI) / 6;
    const p = (r, h) => v(x + Math.cos(a) * r, y + Math.sin(a) * r, z + h);
    rod(p(0.996, 0.978), p(0.873, 0.623), 0.023, steel, 5);
  }
}

function crossover(y, z) {
  const x = 333.319;
  B(x - 0.73, y - 1.216, z + 0.858, x + 0.736, y + 1.219, z + 0.973, steel);
  for (const sign of [-1, 1]) {
    for (let k = 0; k < 5; k++) {
      const s = y + sign * (1.217 + 0.292 * k),
        t = z + 0.813 - 0.161 * k;
      B(x - 0.717, s, t - 0.094, x + 0.714, s + sign * 0.313, t, steel);
      B(x - 0.718, s + sign * 0.282, t - 0.052, x + 0.715, s + sign * 0.324, t + 0.007, lock);
    }
    const a = x + sign * 0.669;
    for (const s of [-1, 1]) {
      rod(v(a, y + s * 1.191, z + 0.891), v(a, y + s * 2.73, z + 0.023), 0.069, zinc, 4);
      for (const [u, h] of [
        [1.18, 0.911],
        [2.658, 0.077],
      ])
        rod(v(a, y + s * u, z + h - 0.039), v(a, y + s * u, z + h + 0.996), 0.032, steel, 6);
      for (const t of [0.51, 0.951])
        rod(v(a, y + s * 1.179, z + t + 0.934), v(a, y + s * 2.673, z + t + 0.089), 0.029, steel, 6);
    }
    for (const t of [1.444, 1.885]) rod(v(a, y - 1.19, z + t), v(a, y + 1.19, z + t), 0.033, steel, 6);
  }
  pipeRun([331.029, y], [335.303, y], z);
}

export function commonRoof(outline) {
  const z = 23.28;
  const south = [
    [347.83, 293.24],
    [347.85, 263.7],
    [337.15, 266.56],
    [336.12, 270.41],
    [336.11, 290.1],
  ];
  const north = [
    [347.83, 299.62],
    [336.2, 302.73],
    [336.1, 311.05],
    [338.6, 320.4],
    [347.82, 317.94],
  ];
  plant(south, false);
  plant(north, true);
  // Both penthouses abut the east wall. Fit seams over the clear west strip.
  laps(rect(330.691, 266.127, 335.992, 319.924), z, 0, 1, 1.103);
  edges(outline, (f) => {
    f.ledge(-0.056, f.width + 0.056, z - 0.159, z + 0.227, -0.189, 0.059, lock);
    f.ledge(-0.075, f.width + 0.075, z + 0.223, z + 0.289, -0.208, 0.077, cap);
    for (let x = 1.102; x < f.width; x += 1.382)
      f.ledge(x - 0.021, x + 0.021, z + 0.281, z + 0.308, -0.213, 0.083, zinc);
  });
  serviceRun([333.314, 264.117], [333.314, 319.87], z, 1.316);
  serviceRun([334.182, 294.112], [347.397, 294.112], z, 1.223);
  serviceRun([335.734, 314.174], [333.943, 314.174], z, 0.903);
  sedum(
    [
      [336.792, 295.131],
      [336.792, 299.79],
      [342.33, 298.325],
      [342.33, 296.784],
    ],
    z,
    0.264,
  );
  crossover(281.47, z);
  crossover(308.236, z);
  for (const y of [296.632, 322.103]) overflow(y > 320 ? 334.275 : 332.045, y, z);
  for (const [x, y] of [
    [335.392, 261.28],
    [343.247, 260.531],
    [345.829, 295.117],
    [342.27, 321.068],
    [331.979, 287.449],
  ])
    rainHead(x, y, z, 1.197);
}
