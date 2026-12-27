// Residential court and St George front of the 1915 Knox College,
// separate from the former college on Spadina Crescent. The cloister is
// open to both courts. Its north and south spring lines are not parallel.
import { V } from '../../../engine/geometry/math.js';
import { M, group } from '../../../engine/geometry/context.js';
import { X, Z } from '../../../simulation/campus/coordinates.js';
import { approach, knoxWest, landing } from '../../../simulation/campus/circle-west.js';
import { B, pole, rod } from '../core/geometry.js';
import { Dice, emitter, place } from './design.js';
import { inscription } from '../../chinatown/buildings/dundas-inscriptions.js';
import {
  along,
  arch,
  ash,
  brass,
  buff,
  copper,
  flint,
  frontOf,
  glass,
  hedge,
  iron,
  lamp,
  lead,
  light,
  pale,
  panel,
  pane,
  room,
  sides,
  skin,
  steps,
  stroke,
  surround,
} from './circle-west-masonry.js';
import {
  base,
  buttress,
  cap,
  dormer,
  downpipe,
  dressed,
  gable,
  gray,
  lights,
  merlons,
  oriel,
  pitched,
  string,
} from './circle-west-gothic.js';

const head = landing(knoxWest);
const dark = new M(0x42413a, 0.0212);
const redOak = new M(0x593929, 0.0218);
const mint = new M(0x63847a, 0.226);

function towerDoor() {
  const gate = light(0, 2.787, head, 3.961, 0.906, true);
  surround(gate, 0.351, buff, -0.452, 0.832, false);
  arch(0, -0.537, gate.z, gate.r + 0.287, 1.149, 0.143, 0.523, pale, true, 16);
  arch(0, -0.588, gate.z, gate.r + 0.429, 1.264, 0.121, 0.538, ash, true, 16);
  arch(0, -0.612, gate.z, gate.r + 0.551, 1.377, 0.097, 0.646, pale, true, 16);
  arch(0, -0.624, gate.z, gate.r + 0.668, 1.478, 0.068, 0.657, buff, true, 16);
  pane(gate, 0.246, glass);
  room(gate, 1538, 0.276, 3.748, 'vestibule');
  for (const s of sides) {
    B(1.681 * s, -0.434, head, 2.093 * s, 0.207, gate.z + 0.025, buff);
    for (const a of [1.691, 1.853, 2.032]) B(a * s, -0.533, head, (a + 0.064) * s, -0.346, gate.z, pale);
    for (const z of [3.809, 3.911]) B(1.469 * s, -0.591, z, 2.145 * s, 0.054, z + 0.073, pale);
    const x = s * 2.429;
    B(x - 0.191, -0.316, 3.114, x + 0.191, -0.067, 3.896, iron);
    panel(x - 0.144, x + 0.144, -0.333, 3.192, 3.783, lamp);
    for (let j = -1; j <= 1; j++)
      B(x + j * 0.12 - 0.018, -0.391, 3.153, x + j * 0.12 + 0.021, -0.314, 3.814, lead);
    B(x - 0.228, -0.399, 3.779, x + 0.228, -0.184, 3.881, lead);
    emitter(new V(x, -0.551, 3.47), 5.779, 14, 0xffcc8e, 5);
    B(0.026 * s, 0.171, head, 0.782 * s, 0.219, head + 0.322, iron);
    B(0.813 * s, 0.174, head, 1.378 * s, 0.219, head + 0.312, lead);
    pole(0.106 * s, 0.082, 2.242, 2.961, 0.024, brass, 6);
    for (const z of [2.271, 2.938]) rod(new V(s * 0.106, 0.079, z), new V(s * 0.106, 0.19, z), 0.019, brass, 5);
  }
  const entry = new M(0x4a4840, 0.415);
  for (let j = -5; j <= 5; j++) {
    const x = j * 0.274;
    B(x - 0.024, 0.148, head, x + 0.024, 0.236, 3.91 + 0.463 * (1 - (x / 1.381) ** 2), entry);
  }
  for (let j = 0; j <= 6; j++)
    B(-1.402, 0.176, head + 0.282 + j * 0.363, 1.4, 0.251, head + 0.329 + j * 0.363, iron);
  arch(0, 0.134, 3.919, 1.354, 0.448, 0.054, 0.108, lead, false, 16);
  arch(0, 0.118, gate.z, 1.36, 0.872, 0.067, 0.117, iron, true, 16);
  // Wrought scrolls of the 59 St George fanlight sit between the
  // segmental transom and the pointed stone head, above the square grid.
  for (let j = -3; j <= 3; j++) {
    const x = j * 0.326;
    const y = 3.919 + 0.448 * Math.sqrt(1 - (x / 1.354) ** 2);
    const q = Math.abs(x / 1.36),
      h = gate.z + 0.872 * Math.sqrt(((1 - q) * (3 + q)) / 3) - y;
    const at = (u, t) => new V(x + 0.154 * u, 0.073, y + t * h);
    rod(at(0, -0.032), at(0, 1.005), 0.018, iron, 6);
    for (const s of sides) {
      const path = [
        [0, 0.971],
        [0.187, 0.789],
        [0.31, 0.548],
        [0.794, 0.422],
        [0.942, 0.222],
        [0.752, 0.063],
        [0.428, 0.067],
        [0.316, 0.214],
        [0.49, 0.274],
      ];
      for (let k = 1; k < path.length; k++) {
        const p = (i) => at(s * path[i][0], path[i][1]);
        rod(p(k - 1), p(k), 0.019, entry, 6);
      }
    }
    rod(at(0, 0.586), at(0, 0.586).sub(new V(0, 0.043, 0)), 0.031, brass, 7);
  }
  for (const s of sides) {
    for (const a of [1.419, 1.626, 1.774]) pole(s * a, -0.547, head + 0.029, 3.944, 0.045, pale, 7);
    for (let j = 1; j <= 6; j++) {
      const z = head + ((3.916 - head) * j) / 7;
      B(1.417 * s, -0.55, z, 2.088 * s, -0.517, z + 0.011, ash);
    }
    for (let j = 0; j < 8; j++) {
      const angle = ((j + 0.33) * Math.PI) / 16,
        p = (r) =>
          new V(
            s * r * Math.cos(angle),
            -0.635,
            gate.z + (r - 0.572) * Math.sin(angle) * (1 - 0.164 * Math.cos(angle)),
          );
      rod(p(1.504), p(2.086), 0.012, ash, 5);
    }
  }
  for (const s of sides) B(s * 0.259, 2.441, head, s * 1.027, 2.738, 3.538, redOak);
  B(-0.182, 2.446, 4.644, 0.179, 2.804, 4.727, lamp);
  B(-2.026, -0.646, 3.306, -1.596, -0.414, 3.732, iron);
  inscription('59', -1.973, -0.661, 3.398, 0.316, 0.228, pale);
  B(-2.021, -0.639, 2.981, -1.614, -0.475, 3.227, lead);
  // The small inscribed stone under the projecting oriel is a shield.
  for (let k = 0; k < 13; k++) {
    const half = 0.041 + 0.283 * Math.sqrt(k / 12);
    B(-half, -1.117, 5.388 + k * 0.047, half, -0.521, 5.44 + k * 0.047, pale);
  }
  for (const s of sides) {
    const p = (i) => new V(s * (0.041 + 0.283 * Math.sqrt(i / 12)), -1.134, 5.397 + i * 0.047);
    for (let i = 0; i < 12; i++) rod(p(i), p(i + 1), 0.019, buff, 5);
  }
  B(-0.36, -1.161, 5.96, 0.36, -0.592, 6.036, ash);
  inscription('KNOX', -0.153, -1.131, 5.784, 0.306, 0.098, dark);
  inscription('COLLEGE', -0.228, -1.131, 5.648, 0.456, 0.086, dark);
}

function westSteps() {
  steps(approach, ash);
  steps(knoxWest, buff);
  frontOf(knoxWest, () => {
    const v = approach.edge;
    const upper = landing(approach);
    const rail = [
      [v + 0.064, 1.229],
      [v + 2.494, upper + 0.921],
      [-1.39, upper + 0.921],
    ];
    for (let i = 0; i < 3; i++) {
      const [y, z] = rail[i];
      pole(0, y, z - 1.013, z, 0.036, iron, 7);
      if (i) rod(new V(0, ...rail[i - 1]), new V(0, y, z), 0.042, iron, 8);
    }
    for (const s of sides) {
      for (let j = 0; j < 7; j++) {
        const y = v + j * 0.408,
          top = 0.491 + j * 0.139;
        B(1.89 * s, y, 0.083, 2.244 * s, y + 0.411, top, buff);
        B(1.865 * s, y - 0.008, top - 0.041, 2.262 * s, y + 0.418, top + 0.053, pale);
      }
      B(s * 1.881, -6.997, 0.158, s * 2.216, -0.109, upper + 0.15, flint);
      B(s * 1.857, -6.982, upper + 0.134, s * 2.233, -0.309, upper + 0.206, buff);
      hedge(s < 0 ? -4.723 : 2.391, s < 0 ? -2.368 : 4.742, -2.194, 111 + s, 0.772);
    }
  });
}

function tower(w, street) {
  const h = w * 0.5;
  const bay1 = light(0, 3.851, 6.449, 9.467);
  const bay2 = light(0, 3.85, 10.601, 13.847);
  const top = light(0, 1.962, 14.415, 15.694);
  const open = light(0, 2.79, head, 3.96, 0.909, true);
  const slots = [];
  for (const s of sides) {
    for (const [a, b] of [
      [2.254, 4.559],
      [10.837, 12.857],
      [14.398, 15.618],
    ]) {
      if (a < 6 && !street) continue;
      slots.push(light(4.43 * s, 0.382, a, b));
    }
  }
  dressed(
    -h,
    h,
    street ? -0.159 : 7.231,
    18.466,
    [...(street ? [open, bay1] : []), bay2, top, ...slots],
    342,
    0.899,
  );
  for (const f of slots) lights(f, 1, 319, { upper: f.low > 5, roomDepth: 1.172, grille: false });
  lights(top, 3, 478, { upper: true, cusps: true, roomDepth: 2.941 });
  oriel(bay2, 4, 328, 'tower');
  if (street) {
    oriel(bay1, 4, 376, 'tower');
    towerDoor();
    B(-1.281, -0.761, 5.741, 1.281, 0.031, 6.407, buff);
    for (let j = 0; j < 5; j++) {
      const u = 1.044 + 0.132 * j;
      B(-u, -0.721 - 0.083 * j, 5.648 + 0.103 * j, u, 0.041, 5.729 + 0.103 * j, pale);
    }
    B(-1.634, -0.994, 9.418, 1.634, 0.021, 10.649, buff);
    B(-0.371, -1.049, 9.767, 0.371, -0.981, 10.37, ash);
    for (const s of sides) {
      stroke(0, -1.11, 9.694, 0.389 * s, 9.952, 0.069, pale, 0.121);
      stroke(0.389 * s, -1.11, 9.954, 0.39 * s, 10.418, 0.067, pale, 0.121);
    }
  }
  for (const s of sides) {
    const x = (h - 0.393) * s;
    const v = street ? 0.054 : 7.489;
    for (const a of [x, 3.411 * s]) {
      buttress(a, v, 19.343, 0.714, 0.718);
      B(a - 0.239, -0.816, 15.69, a + 0.239, -0.579, 18.813, buff);
      arch(a, -0.852, 18.298, 0.121, 0.281, 0.057, 0.068, pale, true, 8);
    }
    if (street) {
      const l = Math.min(x + 0.428 * s, 2.931 * s),
        r = Math.max(x + 0.428 * s, 2.931 * s);
      base(l, r, 1.255);
      B(l, -0.817, 1.342, r, 0.073, 1.803, buff);
    }
    B(3.051 * s, -0.053, 18.397, (h + 0.077) * s, 0.591, 19.221, gray);
    B(3.006 * s, -0.088, 19.191, (h + 0.093) * s, 0.616, 19.301, ash);
  }
  string(-h, h, 16.638);
  merlons(w, 18.443, 4, 0.548);
}

function dormitory(w, n, seed, settings = {}) {
  const h = w / 2,
    pitch = w / n,
    holes = [];
  const { bay = -1, first = 0.14, top = 11.596, gate = -1 } = settings;
  const lower = first < 1;
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) * 0.5) * pitch;
    if (lower)
      holes.push(
        i === gate ? light(x, 1.421, 0.17, 2.739) : light(x, Math.min(1.961, pitch * 0.611), 1.217, 3.318),
      );
    for (const z of [4.724, 8.216])
      holes.push(light(x, Math.min(pitch * (i === bay ? 0.753 : 0.551), i === bay ? 3.119 : 1.935), z, z + 2.053));
  }
  dressed(-h, h, lower ? -0.11 : first, top, holes, seed, 0.482);
  if (lower) {
    if (gate < 0) base(-h, h, 0.772);
    else {
      const x = (gate - (n - 1) * 0.5) * pitch;
      base(-h, x - 0.758, 0.781);
      base(x + 0.758, h, 0.781);
    }
  }
  string(-h, h, top - 0.812, -0.187);
  B(-h - 0.018, -0.103, top - 0.184, h + 0.018, 0.091, top + 0.012, copper);
  for (let i = 0; i < holes.length; i++) {
    const f = holes[i],
      j = Math.floor(i / (lower ? 3 : 2));
    if (j === bay && f.low > 4) oriel(f, 2, seed + i, 'residence');
    else if (f.low < 1) {
      surround(f, 0.131, buff, 0, 0.316, false);
      panel(f.x - f.r, f.x + f.r, 0.217, 0.128, 2.776, lead);
      for (const s of sides) {
        B(f.x + 0.036 * s, 0.138, 0.211, f.x + 0.638 * s, 0.252, 2.526, buff);
        panel(f.x + 0.348 * s - 0.221, f.x + 0.348 * s + 0.221, 0.125, 1.372, 2.287, dark);
      }
      B(f.x - 0.783, -0.327, 2.587, f.x + 0.783, 0.123, 2.785, buff);
    } else lights(f, j % 3 === 1 ? 2 : 3, seed + i, { upper: f.low > 4, roomDepth: 1.648 });
  }
  if (n >= 3 && !settings.flat) {
    for (let i = 1; i < n; i += 3) dormer((i - (n - 1) * 0.5) * pitch, top + 0.486);
    for (const x of [-h + 0.214, h - 0.223]) downpipe(x, top);
  }
}

function lecture(w) {
  const h = w / 2,
    pitch = w / 5;
  const holes = [];
  for (let i = -2; i <= 2; i++) {
    const x = i * pitch;
    holes.push(light(x, 1.989, 0.413, 1.779));
    holes.push(light(x, 1.791, 2.634, 4.189));
    holes.push(light(x, 2.464, 5.849, 10.479, 1.148, true));
  }
  dressed(-h, h, -0.132, 12.488, holes, 81, 0.836);
  for (const [i, f] of holes.entries())
    lights(f, f.low < 2 ? 3 : 2, 71 + i, { upper: f.low > 4, cusps: !!f.rise });
  for (let i = 0; i <= 5; i++) buttress(-h + i * pitch, 4.78, 12.729, 0.555, 0.449, true);
  for (const z of [2.014, 5.028, 11.947]) string(-h, h, z);
  B(-h, -0.156, 12.341, h, 0.176, 12.502, mint);
}

function cloister(w, north) {
  const h = w / 2,
    holes = [];
  const pitch = w / 7;
  for (let i = -3; i <= 3; i++)
    holes.push(
      light(i * pitch, Math.abs(i) === 3 ? 2.178 : 3.116, Math.abs(i) === 3 ? 0.121 : 0.654, 3.047, 0.962, true),
    );
  dressed(-h, h, -0.139, 4.787, holes, 19, 0.813);
  string(-h, h, 4.167);
  B(-h, -0.143, 4.692, h, 0.094, 4.831, buff);
  for (const [i, f] of holes.entries()) {
    const gate = i === 0 || i === 6;
    surround(f, 0.178, buff, 0, 0.371, !gate);
    arch(f.x, -0.124, f.z, f.r + 0.104, f.rise + 0.094, 0.116, 0.197, pale, true, 16);
    if (!gate) {
      for (let j = -2; j <= 2; j++) {
        const m = f.x + j * 0.623;
        if (j !== 2) B(m + 0.264, 0.031, f.low, m + 0.361, 0.299, f.z + 0.394, buff);
        const high = f.z + f.rise - 0.3 - 0.158 * Math.abs(j);
        arch(m, 0.027, high, 0.261, 0.223, 0.047, 0.169, buff, true, 8);
        for (const s of sides)
          stroke(m + 0.236 * s, 0.018, high + 0.121, m + 0.137 * s, high + 0.041, 0.043, pale, 0.116);
      }
    }
    if (i < 6) buttress(f.x + pitch * 0.5, 0.097, 4.217, 0.386, 0.287);
    const u = f.x - f.r - 0.239;
    panel(u, f.x - f.r, 0.361, 0.139, 4.589, ash);
  }
  // A second, inward-facing lining makes the arcade read from within.
  const rev = holes.map((f) => ({ ...f, x: -f.x }));
  place(new V(0, 0.381), X.scale(-1), () => skin(-h, h, -0.129, 4.594, gray, rev));
  if (north) {
    for (let j = -3; j <= 3; j++) {
      const x = j * pitch;
      B(x - 0.059, 0.388, 4.141, x + 0.059, 4.063, 4.398, buff);
      if (j % 2) {
        pole(x, 2.192, 3.667, 4.38, 0.019, iron, 6);
        pole(x, 2.192, 3.498, 3.744, 0.081, lamp, 8);
        emitter(new V(x, 2.19, 3.433), 5.02, 17, 0xffd8a1, 3);
      }
    }
  }
}

function insideCourt() {
  along([524.878, -89.699], [497.977, -90.173], (w) => cloister(w, true));
  along([498.18, -94.28], [525.424, -94.091], (w) => cloister(w, false));
  B(497.921, -94.154, 4.383, 525.509, -89.939, 4.726, cap);
  B(497.923, -94.183, 0.071, 525.561, -89.923, 0.176, buff);
  for (let i = 0; i < 18; i++) B(498.067 + i * 1.552, -94.133, 0.168, 498.084 + i * 1.552, -90.133, 0.181, ash);
  for (const y of [-90.723, -92.123, -93.523]) B(498.017, y, 0.173, 525.49, y + 0.021, 0.182, ash);
  for (const [x, s] of [
    [498.069, 1],
    [525.251, -1],
  ]) {
    const y = -91.923;
    along([x, y - s * 2.422], [x, y + s * 2.422], (w) => {
      const f = light(0, 2.174, 0.161, 2.492, 0.587, true);
      skin(-w / 2, w / 2, -0.139, 4.702, gray, [f]);
      surround(f, 0.189, buff, -0.076, 0.337, false);
      pane(f, 0.137, redOak);
      for (let i = -5; i <= 5; i++) B(i * 0.181 - 0.021, 0.078, 0.189, i * 0.181 + 0.021, 0.158, 2.431, iron);
      arch(0, 0.011, 2.488, 0.973, 0.543, 0.05, 0.211, ash, true, 12);
    });
  }
  westCloisterEnd();
  along([497.977, -90.173], [498.048, -67.919], (w) => {
    const holes = [];
    for (let i = -2; i <= 2; i++) {
      const x = (i * w) / 5;
      holes.push(light(x, 1.733, 1.226, 3.471), light(x, 2.631, 4.934, 7.014));
    }
    dressed(-w / 2, w / 2, -0.122, 7.779, holes, 183, 0.549);
    holes.forEach((f, i) => lights(f, i % 2 ? 3 : 2, 176 + i));
    for (let i = 0; i <= 5; i++) buttress(-w / 2 + (i * w) / 5, 0.074, 7.651, 0.474, 0.342);
    string(-w / 2, w / 2, 7.394);
  });
  along([494.381, -86.132], [494.224, -67.917], (w) => {
    const holes = [];
    for (let i = -2; i <= 2; i++) holes.push(light((i * w) / 5, 2.157, 7.742, 10.429, 1.199, true));
    skin(-w / 2, w / 2, 7.458, 12.401, gray, holes);
    for (const f of holes) lights(f, 2, 446, { upper: true, cusps: true });
    string(-w / 2, w / 2, 11.948);
  });
  along([498.048, -67.919], [494.224, -67.917], (w) => panel(-w / 2, w / 2, 0, -0.147, 7.784, flint));
  along([525.424, -94.091], [525.598, -119.317], (w) => {
    const holes = [];
    for (let i = -2; i <= 2; i++) {
      const x = (i * w) / 5;
      holes.push(light(x, 3.004, 1.186, 3.628, 0.767, true), light(x, 2.014, 5.239, 7.024));
    }
    dressed(-w / 2, w / 2, -0.139, 7.892, holes, 86, 0.733);
    for (const [i, f] of holes.entries())
      lights(f, i % 2 ? 3 : 4, 335 + i, { upper: f.low > 4, cusps: i % 2 === 0 });
    for (let j = 0; j <= 5; j++) buttress(-w / 2 + (j * w) / 5, 0.129, 7.393, 0.587, 0.622);
    string(-w / 2, w / 2, 7.462);
  });
  B(494.112, -97.401, 7.603, 498.166, -67.936, 7.832, cap);
  B(525.38, -119.373, 7.578, 531.452, -94.173, 7.924, cap);
  B(494.627, -95.65, 4.583, 496.19, -90.125, 7.789, gray);
  B(494.317, -97.949, -0.148, 494.937, -97.238, 11.548, flint);
  B(494.891, -97.781, 0.11, 495.026, -97.303, 7.831, gray);
  // The south range meets the west face of the chapel here, over the
  // one-storey-deep return of the cloister. The eaves have different heights.
  along([531.332, -119.281], [525.592, -119.318], (w) => {
    const f = light(0, 2.731, 8.255, 10.384);
    dressed(-w / 2, w / 2, 7.603, 11.622, [f], 438, 0.689);
    lights(f, 3, 463, { upper: true });
    string(-w / 2, w / 2, 10.913);
  });
  B(531.167, -124.128, 7.363, 531.486, -118.536, 12.339, gray);
  southCourt();
  along([495.023, -119.488], [494.912, -97.785], (w) => dormitory(w, 5, 117, { bay: 3 }));
  fountain();
}

function fountain() {
  const d = new Dice(1218),
    x = 510.253,
    y = -106.79;
  const water = new M(0x718e90, 0.417);
  pole(x, y, 0.047, 0.183, 1.533, new M(0x625041, 0.0218), 34);
  pole(x, y, 0.175, 0.281, 0.711, buff, 16);
  for (const [z, r] of [
    [0.324, 0.557],
    [0.893, 0.364],
    [1.307, 0.228],
  ]) {
    rod(new V(x, y, z - 0.053), new V(x, y, z + 0.071), r * 0.827, buff, 16, r);
    pole(x, y, z + 0.066, z + 0.111, r + 0.029, pale, 16);
    pole(x, y, z + 0.112, z + 0.122, r - 0.026, water, 16);
    rod(new V(x, y, z + 0.121), new V(x, y, z + 0.411), r * 0.359, buff, 12, r * 0.247);
    rod(new V(x, y, z + 0.393), new V(x, y, z + 0.507), r * 0.236, buff, 12, r * 0.719);
  }
  for (let j = 0; j < 139; j++) {
    const t = j * 2.39996;
    const r = d.sample(0.617, 1.53);
    const p = new V(x + r * Math.cos(t), y + r * Math.sin(t), 0.161);
    const q = p.add(new V(0.057, -0.021, d.sample(0.112, 0.301)));
    rod(p, q, 0.131, new M(d.pick([0x43572c, 0x446234, 0x38452c]), 0.0217), 4, 0.072);
    const colour = new M(d.pick([0xd7c777, 0xd2c8b6, 0xbb6b62, 0xd4ccc3]), 0.312);
    rod(q, q.add(Z.scale(0.051)), 0.038, colour, 5, 0.081);
  }
}

function southCourt() {
  // Three projecting bays, with a castellated parapet over the central
  // one. Their exact locations are preserved in the inner survey ring.
  const p = [
    [525.598, -119.317],
    [521, -119.38],
    [520.99, -118.49],
    [518.38, -118.51],
    [518.39, -119.3],
    [512.67, -119.34],
    [512.66, -118.52],
    [506.8, -118.57],
    [506.8, -119.55],
    [502.22, -119.58],
    [502.21, -118.57],
    [499.57, -118.59],
    [499.58, -119.47],
    [495.023, -119.488],
  ];
  for (let i = 0; i < p.length - 1; i++)
    along(p[i], p[i + 1], (w) => {
      const h = w / 2;
      if (i % 2) {
        panel(-h, h, 0, -0.147, i === 5 || i === 7 ? 13.326 : 11.649, gray);
        string(-h, h, 10.984);
      } else if (i === 6) {
        const holes = [
          light(0, 2.856, 1.207, 3.364),
          light(0, 3.016, 4.73, 6.977),
          light(0, 3.027, 8.226, 10.462),
          light(0, 1.716, 11.44, 12.273),
        ];
        dressed(-h, h, -0.145, 13.324, holes, 527, 0.908);
        lights(holes[0], 3, 547);
        oriel(holes[1], 2, 546, 'residence');
        oriel(holes[2], 2, 548, 'residence');
        lights(holes[3], 2, 549, { upper: true });
        for (const z of [7.164, 10.695]) {
          B(-1.18, -0.762, z, 1.18, 0.071, z + 0.738, gray);
          B(-1.226, -0.781, z + 0.65, 1.226, 0.122, z + 0.727, buff);
        }
        for (const s of sides) {
          stroke(0, -0.831, 10.759, 0.31 * s, 10.918, 0.067, buff, 0.118);
          stroke(0.31 * s, -0.831, 10.918, 0.31 * s, 11.249, 0.067, buff, 0.118);
          downpipe(s * 2.713, 13.276);
        }
        B(-h, -0.106, 13.159, h, 2.96, 13.289, cap);
        B(-h, -0.092, 11.594, -h + 0.084, 3.112, 13.215, gray);
        B(h - 0.084, -0.092, 11.594, h, 3.112, 13.215, gray);
        string(-h, h, 12.747);
        merlons(w, 13.312, 3, 0.659);
      } else {
        const projecting = i === 2 || i === 10;
        const n = projecting ? 1 : 2;
        dormitory(w, n, 217 + i, { bay: projecting ? 0 : -1, gate: i === 4 ? 0 : i === 8 ? 1 : -1, flat: true });
        if (projecting) {
          B(-h, -0.134, 11.401, h, 1.267, 11.631, cap);
          dormer(0, 12.058);
        }
      }
    });
  // One high glazed light at the junction of the two courts. The
  // inner face of the east cloister terminates against a closed door.
  along([524.878, -89.699], [525.424, -94.091], (w) => {
    const f = light(0, 2.554, 4.674, 6.139, 1.137, true);
    skin(-w / 2, w / 2, 4.483, 8.337, gray, [f]);
    lights(f, 3, 282, { upper: true, cusps: true });
    for (const s of sides) buttress(s * (w / 2 - 0.282), 0.096, 8.912, 0.558, 0.635, true);
    string(-w / 2, w / 2, 7.771);
  });
  B(524.868, -94.601, 8.119, 526.112, -89.391, 8.346, cap);
  B(496.143, -94.289, 4.386, 496.313, -89.947, 7.829, gray);
}

function towerSides() {
  // The sandstone cap projects from each pair of corner piers. Sight
  // lines through the north and south slates hide the lantern bases.
  for (const [a, b] of [
    [
      [494.762, -86.304],
      [482.046, -85.385],
    ],
    [
      [482.246, -96.834],
      [494.921, -97.941],
    ],
  ])
    along(a, b, (w) => {
      const h = w / 2;
      const holes = sides.map((s) => light(s * 2.552, 1.519, 14.364, 15.832));
      dressed(-h, h, 11.524, 18.451, holes, 31, 0.522);
      for (const f of holes) lights(f, 2, 325, { upper: true });
      for (const s of sides) {
        const x = (h - 0.413) * s;
        buttress(x, 11.487, 19.286, 0.846, 0.452);
        B(x - 0.236, -0.506, 15.69, x + 0.236, -0.394, 18.912, buff);
        arch(x, -0.572, 18.32, 0.123, 0.262, 0.064, 0.151, pale, true, 8);
        B(s * (h - 1.933), -0.029, 18.416, s * h, 0.593, 19.138, gray);
        B(s * (h - 1.987), -0.074, 19.104, s * (h + 0.042), 0.617, 19.256, ash);
      }
      string(-h, h, 16.628);
      merlons(w, 18.444, 4, 0.561);
    });
  B(482.316, -96.928, 18.147, 494.668, -86.173, 18.408, cap);
  B(482.184, -86.193, 18.147, 489.491, -85.768, 18.401, cap);
  B(486.364, -97.397, 18.231, 494.492, -96.814, 18.402, cap);
  B(489.217, -95.831, 18.394, 492.008, -93.062, 18.91, lead);
  for (let i = 0; i < 4; i++)
    B(489.33 + i * 0.691, -95.689, 18.896, 489.854 + i * 0.691, -93.183, 18.956, new M(0x94a7ad, 0.413));
}

function lectureEnd() {
  along([483.09, -68.39], [483.389, -85.476], lecture);
  along([483.389, -85.476], [482.046, -85.385], (w) => panel(-w / 2, w / 2, 0, -0.137, 12.494, flint));
  along([481.92, -68.41], [483.09, -68.39], (w) => panel(-w / 2, w / 2, 0, -0.144, 12.514, flint));
  along([481.85, -64.2], [481.92, -68.41], (w) => {
    const f = light(0, 1.794, 2.373, 4.131);
    dressed(-w / 2, w / 2, -0.134, 12.501, [f], 73, 0.878);
    lights(f, 2, 233);
    for (const s of sides) buttress(s * (w / 2 - 0.461), 0.131, 12.936, 0.811, 0.576, true);
    for (const z of [2.11, 5, 11.948]) string(-w / 2, w / 2, z);
  });
  along([495.011, -63.97], [481.85, -64.2], (w) => {
    const h = w / 2,
      holes = [light(0, 5.149, 5.273, 9.434, 1.695, true)];
    for (let j = -1; j <= 1; j++) holes.push(light(j * 3.039, 1.729, 1.424, 3.762));
    dressed(-h, h, -0.126, 12.409, holes, 873, 0.667);
    for (const [i, f] of holes.entries())
      lights(f, i ? 2 : 5, 970 + i, { upper: !i, cusps: !i, transom: i ? 0 : 8.338 });
    for (const s of sides) {
      buttress((h - 0.464) * s, 0.11, 12.968, 0.628, 0.516, true);
      buttress(4.115 * s, 0.127, 12.611, 0.731, 0.498, true);
    }
    string(-h, h, 4.531);
    gable(w, 12.4, 3.09);
  });
  along([495.081, -67.96], [495.011, -63.97], (w) => dormitory(w, 1, 512, { top: 12.411 }));
  B(481.924, -68.401, 12.292, 495.012, -64.113, 12.442, cap);
  B(483.29, -85.89, 12.237, 494.363, -67.971, 12.442, cap);
  pitched([488.772, -86.314], [488.487, -64.061], 11.681, 12.411, 3.083, true);
  B(494.169, -86.521, 7.453, 494.853, -85.914, 12.399, gray);
  B(493.98, -68.129, 7.451, 495.143, -67.93, 12.408, gray);
}

function residenceSouth() {
  along([482.246, -96.834], [483.11, -119.85], (w) => dormitory(w, 5, 101, { bay: 3 }));
  along([483.11, -119.85], [481.23, -119.88], (w) => panel(-w / 2, w / 2, 0, -0.156, 11.662, gray));
  along([481.23, -119.88], [481.41, -129.72], (w) => {
    dormitory(w, 2, 141, { bay: 0, top: 12.663 });
    merlons(w, 12.655, 4, 0.512);
    for (const s of sides) buttress((w / 2 - 0.451) * s, 0.139, 12.86, 0.624, 0.571, true);
  });
  along([481.41, -129.72], [483.69, -129.68], (w) => panel(-w / 2, w / 2, 0, -0.143, 12.658, flint));
  along([483.69, -129.68], [483.74, -132.09], (w) => panel(-w / 2, w / 2, 0, -0.142, 12.639, flint));
  along([483.74, -132.09], [493.62, -131.92], (w) => {
    dormitory(w, 2, 152, { bay: 1, top: 12.564 });
    gable(w, 12.563, 2.187);
    for (const s of sides) buttress((w / 2 - 0.419) * s, 0.126, 12.982, 0.638, 0.519, true);
  });
  along([493.62, -131.92], [493.601, -130.67], (w) => panel(-w / 2, w / 2, 0, -0.11, 12.591, gray));
  along([493.6, -130.67], [507.06, -130.44], (w) => dormitory(w, 3, 262, { bay: 1 }));
  along([507.06, -130.44], [507.08, -131.11], (w) => panel(-w / 2, w / 2, 0, -0.11, 12.763, flint));
  along([507.08, -131.11], [512.73, -131.01], (w) => {
    dormitory(w, 1, 273, { bay: 0, top: 12.778 });
    merlons(w, 12.749, 3, 0.55);
  });
  along([512.73, -131.01], [512.73, -130.66], (w) => panel(-w / 2, w / 2, 0, -0.11, 12.819, flint));
  along([512.73, -130.66], [532, -130.32], (w) => dormitory(w, 5, 289, { bay: 3, gate: 0 }));
  along([532, -130.32], [532.03, -131.8], (w) => panel(-w / 2, w / 2, 0, -0.11, 12.372, gray));
  // Ground floor continues in nona.js. Its accessible doors and reception
  // sit under the chapel's south gable, and are owned by the original module.
  along([532.03, -131.8], [544.35, -131.58], (w) => {
    const h = w / 2,
      f = light(0, 5.378, 6.493, 9.424, 1.629, true);
    dressed(-h, h, 6.014, 12.311, [f], 291, 0.822);
    lights(f, 5, 94, { type: 'chapel', upper: true, cusps: true, transom: 8.42 });
    for (const s of sides) {
      buttress((h - 0.649) * s, 6.026, 12.808, 0.788, 0.519, true);
      string(3.967 * s, s * h, 10.879);
    }
    string(-h, h, 6.102);
    gable(w, 12.299, 3.316);
  });
  B(481.326, -129.699, 11.373, 494.936, -119.86, 11.683, cap);
  B(483.74, -131.984, 11.475, 493.621, -129.636, 11.661, cap);
  B(482.501, -119.893, 11.355, 494.929, -97.317, 11.591, cap);
  B(493.428, -130.377, 11.418, 531.419, -119.424, 11.584, cap);
  B(507.083, -131.047, 12.634, 512.717, -127.976, 12.768, cap);
  for (const x of [507.105, 512.626]) B(x - 0.051, -130.623, 11.498, x + 0.081, -127.971, 12.665, gray);
  B(481.256, -129.717, 12.486, 483.831, -119.872, 12.623, cap);
  B(481.243, -120.076, 11.233, 483.723, -119.867, 12.603, gray);
  B(483.74, -129.718, 11.425, 483.872, -119.871, 12.564, gray);
  pitched([488.642, -129.633], [488.852, -96.697], 12.412, 11.578, 3.197);
  pitched([488.651, -132.037], [488.651, -127.814], 9.917, 12.547, 2.219);
  B(483.707, -132.011, 11.471, 483.918, -129.387, 12.549, gray);
  B(493.463, -132.001, 11.436, 493.651, -129.499, 12.544, gray);
  pitched([488.657, -125.136], [537.601, -124.779], 11.389, 11.576, 3.165);
  for (const [x, y] of [
    [488.54, -114.029],
    [488.736, -102.978],
    [504.257, -124.825],
    [518.049, -124.728],
    [528.223, -124.621],
  ]) {
    B(x - 0.706, y - 0.368, 13.731, x + 0.706, y + 0.367, 15.806, gray);
    for (const z of [15.331, 15.796]) B(x - 0.763, y - 0.441, z, x + 0.761, y + 0.447, z + 0.102, ash);
    for (const s of sides) pole(x + 0.339 * s, y, 15.872, 16.088, 0.169, lead, 7);
  }
}

export function knoxResidence() {
  group('Knox College / residence, tower and cloister');
  frontOf(knoxWest, () => tower(11.45, true));
  westSteps();
  along([494.921, -97.941], [494.762, -86.304], (w) => tower(w, false));
  towerSides();
  lectureEnd();
  residenceSouth();
  insideCourt();
}

function westCloisterEnd() {
  along([498.214, -97.411], [498.18, -94.28], (w) => {
    const h = w / 2,
      holes = [light(0.18, 0.382, 1.361, 2.664, 0.184, true), light(0.18, 0.426, 4.698, 6.125, 0.193, true)];
    dressed(-h, h, -0.157, 7.931, holes, 733, 0.833);
    for (const [i, f] of holes.entries()) lights(f, 1, 331 + i, { upper: i > 0, roomDepth: 1.335, grille: false });
    for (const s of sides) buttress((h - 0.244) * s, 0.126, 7.797, 0.521, 0.581, true);
    string(-h, h, 7.463);
  });
  along([494.89, -97.414], [498.21, -97.411], (w) => {
    const h = w / 2,
      holes = [light(0, 1.314, 1.302, 2.634), light(0, 0.431, 4.815, 6.171, 0.203, true)];
    dressed(-h, h, -0.148, 7.941, holes, 746, 0.865);
    lights(holes[0], 2, 348, { roomDepth: 1.288 });
    lights(holes[1], 1, 344, { upper: true, roomDepth: 1.421, grille: false });
    for (const s of sides) buttress((h - 0.357) * s, 0.142, 7.542, 0.592, 0.464, true);
    string(-h, h, 7.459);
    base(-h, h, 0.861);
  });
  along([498.18, -94.28], [497.977, -90.173], (w) => {
    const f = light(0, 3.101, 4.934, 7.092);
    dressed(-w / 2, w / 2, 4.428, 7.877, [f], 749, 0.871);
    lights(f, 5, 744, { upper: true, roomDepth: 1.217, transom: 6.27 });
    B(-w / 2, -0.14, 7.77, w / 2, 0.138, 7.894, copper);
    string(-w / 2, w / 2, 7.437);
  });
}
