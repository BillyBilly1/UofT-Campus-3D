import {
  B,
  X,
  Y,
  M,
  face,
  group,
  rod,
  v,
  place,
  quad,
  panel,
  pair,
  inscription,
  Dice,
  span,
  graphite,
  steel,
  nickel,
  pale,
  ash,
  stone,
  smooth,
  plaster,
  seam,
  lead,
  readingRoom,
  frame,
  courses,
  coping,
  queenston,
  ink,
  door,
} from './gerstein-detail.js';
import { upperWorks } from './gerstein-roofs.js';
import { heritage } from './gerstein-hall.js';
import { libraryGarden } from '../landscape/gerstein-garden.js';
import { entrance } from './gerstein-door.js';
import { vestibule, vestibuleAxis, apron } from '../../../simulation/campus/gerstein.js';
import { oldLibrary } from './gerstein-old.js';
import { morrison } from './gerstein-east.js';
import { gallery } from './gerstein-gallery.js';

function forecourt() {
  const dice = new Dice(1954);
  const l = -9.24,
    r = 6.74;
  B(l, -13.9, 0.025, r, 0.038, apron - 0.009, seam);
  for (let row = 0; row < 25; row++) {
    const d = -13.9 + row * 0.556;
    for (let x = l; x < r - 0.01; ) {
      let b = x + dice.pick([0.593, 0.852, 0.852, 1.112]);
      if (b > r - 0.33) b = r;
      const col = new M(dice.tint(dice.pick([0x928d87, 0x787677, 0xa4a09c, 0x837f7d]), 0.063), 0.0214);
      face(v(x, d, apron), X.scale(b - x - 0.006), Y.scale(0.55), col);
      x = b;
    }
  }
  for (let i = -5; i <= 5; i++) {
    B(4.865, -6.35 + i * 0.123, apron, 5.23, -6.29 + i * 0.123, apron + 0.005, steel);
  }
  // Low visitor sign and metal top rail, clear of the straight approach.
  place(v(-6.59, -10.61, apron), v(0.995, -0.102).unit(), () => {
    for (const s of pair) B(s * 0.547, -0.047, 0, s * 0.59, 0.072, 1.645, graphite);
    B(-0.545, -0.029, 0.201, 0.545, 0.047, 1.657, ink);
    B(-0.53, -0.048, 1.366, 0.53, 0.066, 1.384, nickel);
    inscription('UNIVERSITY OF TORONTO', -0.485, -0.042, 1.475, 0.955, 0.081, pale);
    for (const [i, word] of ['GERSTEIN', 'SCIENCE', 'INFORMATION', 'CENTRE'].entries())
      inscription(word, -0.458, -0.044, 1.115 - 0.147 * i, word.length * 0.077, 0.098, pale);
    inscription('9', -0.451, -0.043, 0.298, 0.117, 0.125, pale);
  });
}

function awning(x) {
  const at = (x, t) => v(x, -0.081 - 1.278 * Math.sin(t), 2.206 + 0.841 * Math.cos(t));
  const canvas = new M(0x437ea7, 0.0219),
    pipe = new M(0x789abb, 0.28);
  for (let i = 0; i < 15; i++) {
    const a = (i * Math.PI) / 30,
      b = ((i + 1) * Math.PI) / 30;
    quad(at(x - 1.25, b), at(x + 1.25, b), at(x + 1.25, a), at(x - 1.25, a), canvas);
    for (const s of pair) {
      const t = x + 1.25 * s;
      const center = v(t, -0.081, 2.206);
      quad(center, at(t, s < 0 ? b : a), at(t, s < 0 ? a : b), center, canvas);
    }
    for (let j = -2; j <= 2; j++) rod(at(x + 0.625 * j, a), at(x + 0.625 * j, b), 0.014, pipe, 5);
  }
  for (let k = 0; k < 13; k++) {
    const a = x - 1.25 + (2.5 * k) / 13;
    quad(
      v(a + 0.023, -1.36, 2.102),
      v(a + 0.169, -1.36, 2.102),
      v(a + 0.192, -1.356, 2.21),
      v(a, -1.356, 2.21),
      canvas,
    );
  }
}

// Nine west and fourteen north reading bays from the two winter elevations.
// The continuous tall panes, horizontal vent band and split lower lights
// share a single limestone frame. The lower service door has a blue awning.
function range(a, b, n, north) {
  const step = (b - a) / n;
  // A flatter path in the survey makes the exposed basement especially
  // important here. At the NW corner the two sills change height.
  const sill = north ? 4.989 : 3.225,
    base = north ? 3.058 : 0.489,
    head = north ? 4.131 : 2.135;
  if (north) {
    B(a, 0, -0.214, b, 0.501, 0.984, queenston);
    B(a, 0, 1.841, b, 0.439, base, queenston);
    B(a, -0.097, base - 0.188, b, 0.527, base, stone);
    B(a, -0.166, base - 0.078, b, 0.396, base + 0.021, smooth);
    for (const z of [0.362, 0.71, 2.116, 2.514]) B(a, -0.011, z, b, 0.031, z + 0.012, seam);
    readingRoom(a, b, 0.825, 1.912, 2.579, n, true);
  } else {
    B(a, 0, -0.204, b, 0.55, 0.392, queenston);
    B(a, -0.081, 0.392, b, 0.493, 0.489, stone);
  }
  readingRoom(a, b, base - 0.034, head + 0.023, 3.314, n, true);
  B(a, -0.016, head - 0.015, b, 0.729, sill + 0.035, stone);
  B(a, 0, 8.11, b, 0.48, 9.68, queenston);
  B(a, -0.115, 8.11, b, 0.39, 8.448, stone);
  B(a, -0.134, 8.431, b, 0.39, 8.499, nickel);
  readingRoom(a, b, sill - 0.562, 8.331, 5.939, n);
  for (let j = 0; j <= n; j++) {
    const x = a + j * step;
    B(x - 0.166, -0.083, base - 0.101, x + 0.166, 0.477, 8.432, stone);
    B(x - 0.17, -0.103, base - 0.104, x + 0.175, -0.082, base + 0.014, smooth);
    for (const q of [head - 0.05, sill - 0.041, north ? 6.238 : 5.39, north ? 7.395 : 7.02])
      B(x - 0.166, -0.088, q, x + 0.166, 0.032, q + 0.011, seam);
    if (j === n) break;
    const l = x + 0.166,
      r = x + step - 0.166,
      c = (l + r) * 0.5;
    frame(l, r, 0.198, sill, 8.108, 3, north ? [6.238, 6.655] : [5.117, 5.574], nickel, 0.052, -7);
    B(l, -0.079, sill - 0.062, r, 0.23, sill + 0.016, smooth);
    for (const s of pair)
      B(c + s * 0.006, -0.029, head + 0.049, c + s * (step * 0.5 - 0.173), 0.039, sill - 0.05, stone);
    if (!north && j === n - 3) {
      B(l, -0.224, 0, r, 0.48, 0.216, ash);
      door(c, -0.019, 0.216, 1.75, 1.921, nickel);
      for (const s of pair) B(c + 0.879 * s, -0.01, 0.167, c + s * (step * 0.5 - 0.161), 0.312, 2.137, queenston);
      awning(c);
    } else {
      for (const s of pair) {
        const t = c + s * step * 0.249;
        if (!north && j === n - 1) {
          B(t - 0.468, 0.112, 0.49, t + 0.468, 0.21, 2.117, steel);
          for (let k = 0; k < 13; k++)
            B(t - 0.466, 0.021, 0.51 + k * 0.123, t + 0.466, 0.13, 0.558 + k * 0.123, nickel);
        } else if (north) {
          const left = t - step * 0.25,
            right = t + step * 0.25;
          const service = j === 0 && s < 0;
          frame(t - 0.473, t + 0.473, 0.161, base, head, 1, [3.419], nickel, 0.043);
          if (service) {
            B(left + 0.111, -0.055, 0.082, right - 0.098, 0.089, 2.53, steel);
            B(left + 0.166, -0.075, 0.118, right - 0.161, 0.053, 2.468, pale);
            B(left + 0.212, -0.126, 0.924, left + 0.237, -0.051, 1.192, nickel);
          } else {
            frame(t - 0.311, t + 0.311, 0.163, 0.967, 1.872, 2, [1.272, 1.565], steel, 0.038);
            B(t - 0.381, -0.091, 0.911, t + 0.381, 0.221, 0.983, stone);
          }
          for (const sign of pair) {
            B(
              t + sign * (service ? 0.489 : 0.311),
              0,
              0.945,
              t + sign * (step * 0.25 + 0.008),
              0.421,
              1.912,
              queenston,
            );
            B(t + sign * 0.469, 0.002, base, t + sign * (step * 0.25 + 0.004), 0.263, head + 0.017, stone);
          }
        } else frame(t - 0.474, t + 0.474, 0.176, 0.489, 2.135, 1, [1.101], nickel, 0.048);
      }
      B(c - 0.111, -0.026, base - 0.027, c + 0.111, 0.192, head + 0.031, stone);
      B(l, -0.135, base - 0.063, r, 0.215, base + 0.052, smooth);
    }
    if (j % 4 === 1) {
      const end = 8.127 - (j % 5) * 0.537;
      panel(l + 0.009, r - 0.009, 0.342, end, 8.144, new M(0xbab6a6, 0.211));
      B(l, 0.311, end, r, 0.338, end + 0.034, nickel);
    }
  }
}

function link(w) {
  const bay = w / 7;
  B(0, 0, -0.069, w, 0.359, 0.525, stone);
  B(0, 0.028, 2.409, w, 0.338, 3.384, plaster);
  B(0, 0, 6.619, w, 0.495, 7.202, stone);
  coping(0, w, 7.201);
  readingRoom(0, w, 0.51, 2.408, 3.89, 7, true);
  readingRoom(0, w, 3.38, 6.704, 4.08, 7);
  for (let j = 0; j < 7; j++) {
    const x = j * bay;
    frame(x, x + bay, 0.102, 3.353, 6.674, 3, [3.967, 6.237], nickel, 0.058);
    if (j !== 6) frame(x, x + bay, 0.131, 0.522, 2.45, 3, [1.806], nickel, 0.058);
    else {
      B(x, 0, 0.076, w, 0.301, 2.45, plaster);
      B(x + 0.57, -0.076, 0.138, x + 1.73, 0.075, 2.451, pale);
      panel(x + 0.66, x + 1.643, -0.086, 1.337, 2.362, steel);
      B(x + 0.676, -0.158, 0.944, x + 0.782, -0.044, 1.015, nickel);
      for (let k = 0; k < 15; k++) B(x + 1.81, -0.012, 0.641 + 0.117 * k, w - 0.104, 0.112, 0.688 + 0.117 * k, nickel);
    }
    B(x - 0.05, -0.154, 0.38, x + 0.062, 0.264, 6.74, nickel);
    B(x, -0.081, 2.375, x + bay, 0.144, 2.47, nickel);
  }
  // The recessed arcade exposes the top storey of the earlier building.
  B(0, 0.176, 7.023, w, 5.043, 7.14, lead);
  B(0, 3.153, 7.129, w, 3.586, 7.86, queenston);
  B(0, 3.153, 9.621, w, 3.586, 10.817, queenston);
  place(v(0, 3.104, 0), X, () => readingRoom(0, w, 7.856, 9.645, 2.435, 10, true));
  B(0, 3.153, 10.617, w, 5.461, 10.817, lead);
  for (let j = 0; j < 10; j++) {
    const x = ((j + 0.5) * w) / 10;
    for (const s of pair) B(x + 0.59 * s, 3.156, 7.852, x + (w / 20) * s, 3.586, 9.632, queenston);
    frame(x - 0.59, x + 0.59, 3.121, 7.86, 9.627, 2, [8.571], pale, 0.052, -7);
  }
  coping(0, w, 10.841, 3.119);
}

export function gerstein() {
  group('Gerstein / Sigmund Samuel Library entrance and reading rooms');
  place(vestibule, vestibuleAxis, () => {
    forecourt();
    B(-34.465, 0, -0.166, -31.319, 0.456, 9.678, queenston);
    courses(-34.462, -31.309, 0.127, 9.468, 0, 63404);
    range(-31.319, -6.278, 9, false);
    coping(-34.465, -6.021, 9.694);
    entrance();
  });
  span([781.81, -37.44], [737.69, -37.61], (w) => {
    B(0, 0, -0.175, 2.804, 0.481, 9.68, queenston);
    B(w - 2.94, 0, -0.175, w, 0.481, 9.68, queenston);
    for (const [a, b] of [
      [0, 2.8],
      [w - 2.94, w],
    ])
      courses(a, b, 0.078, 9.504, 0, 6013 + Math.round(a));
    range(2.804, w - 2.94, 14, true);
    coping(0, w, 9.695);
  });
  span([736.786, -79.827], [744.535, -79.98], (w) => {
    courses(0, w, 0.139, 9.542, -0.018, 36679);
    B(0, -0.013, -0.113, w, 0.462, 9.681, queenston);
    coping(0, w, 9.698);
  });
  span([744.53, -79.98], [744.07, -101.21], link);
  upperWorks();
  libraryGarden();
  oldLibrary();
  morrison();
  gallery();
  heritage();
}
