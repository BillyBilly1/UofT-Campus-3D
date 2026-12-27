// Knox's academic wing. Across King's College Circle the chapel is
// on the LEFT, Caven Library on the RIGHT. The great north window is
// not the three-bay entrance. OIDs 138619, 138620, 138622 and 138624.
import { V } from '../../../engine/geometry/math.js';
import { M, group } from '../../../engine/geometry/context.js';
import { X, Z } from '../../../simulation/campus/coordinates.js';
import { knoxEast, landing } from '../../../simulation/campus/circle-west.js';
import { B, face, quad, pole, rod } from '../core/geometry.js';
import { Dice, emitter } from './design.js';
import { inscription } from '../../chinatown/buildings/dundas-inscriptions.js';
import {
  address,
  along,
  arch,
  ash,
  brass,
  buff,
  copper,
  cream,
  flint,
  frontOf,
  hedge,
  iron,
  lamp,
  lead,
  light,
  oak,
  pale,
  panel,
  pane,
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

const purple = new M(0x593c6a, 0.202);
const mahogany = new M(0x492821, 0.0218);
const floor = landing(knoxEast);
const brassPlate = new M(0xbbae8b, 0.353);

function chapterBanner(x) {
  const l = x - 0.638,
    r = x + 0.638;
  rod(new V(l - 0.071, -0.923, 6.993), new V(r + 0.071, -0.923, 6.993), 0.031, lead, 8);
  rod(new V(l - 0.071, -0.923, 3.228), new V(r + 0.071, -0.923, 3.228), 0.031, lead, 8);
  B(l, -0.943, 3.229, r, -0.911, 6.991, purple);
  const m = new M(0x7b4a67, 0.218);
  quad(new V(l, -0.952, 3.315), new V(r, -0.952, 3.315), new V(r, -0.952, 6.098), new V(l, -0.952, 5.09), m);
  inscription('KNOX COLLEGE', l + 0.119, -0.96, 6.641, 1.039, 0.114, cream);
  for (const z of [6.455, 3.557]) panel(l + 0.093, r - 0.093, -0.959, z, z + 0.023, brassPlate);
  for (const s of sides) {
    const u = x + s * 0.394;
    stroke(x, -0.976, 4.321, u, 4.083, 0.054, cream);
    stroke(u, -0.976, 4.083, u, 5.092, 0.053, cream);
    stroke(x, -0.976, 5.285, u, 5.092, 0.052, cream);
    stroke(x, -0.976, 4.586, x + 0.269 * s, 4.448, 0.027, cream);
  }
  B(x - 0.026, -0.977, 4.303, x + 0.026, -0.951, 5.603, brass);
  B(x - 0.267, -0.977, 5.334, x + 0.267, -0.951, 5.398, brass);
  inscription('TORONTO', l + 0.257, -0.967, 3.329, 0.764, 0.114, cream);
}

function shield(x, z) {
  B(x - 1.276, -0.177, z - 0.541, x + 1.276, 0.21, z + 0.576, buff);
  B(x - 1.31, -0.262, z + 0.531, x + 1.31, 0.249, z + 0.636, pale);
  for (const s of sides) {
    B(x + s * 1.138, -0.222, z - 0.484, x + s * 1.267, 0.144, z + 0.529, pale);
    stroke(x, -0.369, z - 0.271, x + s * 0.371, z - 0.203, 0.073, pale, 0.131);
    stroke(x + s * 0.371, -0.369, z - 0.203, x + s * 0.361, z + 0.208, 0.053, pale, 0.128);
    stroke(x, -0.367, z + 0.16, x + s * 0.347, z + 0.219, 0.067, pale, 0.12);
    for (let j = 0; j < 4; j++)
      stroke(x + s * 0.049, -0.313, z - 0.131 + j * 0.077, x + s * 0.277, z - 0.087 + j * 0.077, 0.014, ash);
    for (let i = 0; i < 11; i++) {
      const t = i * 0.197 - 1.184;
      const p = new V(x + s * 0.611 * Math.cos(t), -0.257, z + 0.448 * Math.sin(t));
      rod(p, p.add(new V(s * 0.118, -0.089, 0.063)), 0.055, ash, 5, 0.027);
    }
    arch(x + s * 0.857, -0.286, z - 0.059, 0.137, 0.231, 0.035, 0.108, pale, true, 6);
  }
  B(x - 0.039, -0.381, z - 0.296, x + 0.039, -0.19, z + 0.203, ash);
}

function eastDoor() {
  // Recessed double leaf, ten oak panels and a pair of small hanging lamps.
  const head = floor + 2.294,
    r = 1.021;
  const opening = light(0, 2 * r, floor, head, 0.421, true);
  pane(opening, 0.214, mahogany);
  surround(opening, 0.133, pale, -0.229, 0.465, false);
  arch(0, -0.291, head, r + 0.123, 0.529, 0.093, 0.356, ash, true, 16);
  for (let i = 0; i < 10; i++) {
    const x = (i - 4.5) * 0.199;
    const top = head + 0.281 * (1 - Math.abs(x));
    B(x - 0.093, 0.156, floor + 0.081, x + 0.093, 0.214, top, oak);
    B(x - 0.073, 0.116, floor + 0.213, x + 0.073, 0.166, top - 0.213, mahogany);
    arch(x, 0.121, top - 0.229, 0.079, 0.101, 0.019, 0.042, mahogany, true, 6);
    for (const z of [floor + 0.226, floor + 1.103]) {
      B(x - 0.099, 0.086, z, x + 0.098, 0.136, z + 0.129, mahogany);
      rod(new V(x, 0.092, z + 0.073), new V(x, 0.058, z + 0.073), 0.023, brass, 6);
    }
  }
  B(-0.026, 0.09, floor, 0.026, 0.207, head + 0.371, mahogany);
  for (let i = -4; i <= 4; i++) {
    if (!i) continue;
    const x = i * 0.195 + 0.014;
    for (const s of sides) {
      stroke(x - 0.067, 0.067, 2.424 - 0.049 * s, x - 0.018, 2.42, 0.021, lead, 0.051);
      stroke(x - 0.018, 0.067, 2.42, x + 0.07, 2.424 + 0.049 * s, 0.021, lead, 0.051);
    }
    pole(x - 0.079, 0.085, 1.383, 2.297, 0.017, oak, 5);
  }
  rod(new V(0.139, 0.136, 2.37), new V(0.139, -0.017, 2.37), 0.057, brass, 8);
  const ring = (i) =>
    new V(0.139 + 0.057 * Math.cos((i * Math.PI) / 6), -0.014, 2.317 + 0.066 * Math.sin((i * Math.PI) / 6));
  for (let i = 0; i < 12; i++) rod(ring(i), ring(i + 1), 0.013, brass, 5);
  for (const s of sides) {
    B(s * 1.121, -0.173, floor, s * 2.141, 0.382, 4.467, buff);
    B(s * 1.192, -0.246, floor + 0.337, s * 2.086, -0.154, 4.319, pale);
    for (const a of [1.203, 1.991]) {
      const x = s * a;
      B(x - 0.126, -0.388, floor, x + 0.126, -0.088, 4.786, buff);
      for (const z of [floor + 0.556, floor + 0.69, 3.857, 4.289, 4.758])
        B(x - 0.168, -0.414, z, x + 0.168, -0.157, z + 0.071, pale);
      arch(x, -0.437, 4.832, 0.102, 0.147, 0.041, 0.193, pale, true, 8);
      B(x - 0.039, -0.413, 4.659, x + 0.039, -0.29, 5.171, ash);
    }
    for (const z of [floor + 0.529, floor + 0.691, 3.853, 4.351])
      B(s * 1.126, -0.318, z, s * 2.148, 0.066, z + 0.078, pale);
    const x = 1.607 * s;
    for (const i of [-1, 1]) {
      arch(x + 0.121 * i, -0.299, 3.51, 0.071, 0.156, 0.023, 0.059, ash, true, 8);
      for (const t of sides)
        B(x + 0.121 * i + t * 0.079 - 0.013, -0.299, 3.024, x + 0.121 * i + t * 0.079 + 0.013, -0.235, 3.513, ash);
    }
    arch(x, -0.314, 3.034, 0.191, 0.238, 0.041, 0.073, ash, true, 8);
    B(x - 0.08, -0.381, 2.46, x + 0.08, -0.289, 2.896, iron);
    rod(new V(x, -0.331, 2.561), new V(x, -0.647, 2.608), 0.038, iron, 6);
    pole(x, -0.564, 2.562, 2.691, 0.073, iron, 7);
    pole(x, -0.564, 2.684, 2.927, 0.094, lamp, 7);
    for (let i = 0; i < 6; i++)
      pole(
        x + 0.096 * Math.sin((Math.PI * i) / 3),
        -0.564 + 0.096 * Math.cos((Math.PI * i) / 3),
        2.673,
        2.93,
        0.009,
        lead,
        4,
      );
    rod(new V(x, -0.564, 2.917), new V(x, -0.564, 3.043), 0.137, iron, 8, 0.027);
    emitter(new V(x, -0.718, 2.81), 4.86, 12, 0xffdfad, 5);
  }
  B(-1.174, -0.219, 4.011, 1.174, 0.167, 4.517, ash);
  B(-1.15, -0.324, 4.047, 1.15, -0.171, 4.423, buff);
  for (const z of [4.009, 4.436]) B(-1.343, -0.373, z, 1.343, 0.177, z + 0.078, pale);
  for (let j = -13; j <= 13; j++) B(j * 0.159 - 0.036, -0.331, 4.514, j * 0.159 + 0.036, -0.104, 4.618, buff);
  eastLegend();
  // Splayed side stones beneath the fan and the thin intermediate mullions.
  for (const s of sides) {
    quad(
      new V(0, -0.038, head + 0.414),
      new V(1.137 * s, -0.038, head - 0.047),
      new V(1.137 * s, -0.038, 4.113),
      new V(0, -0.038, 4.113),
      buff,
    );
    B(2.093 * s, -0.149, floor, 2.231 * s, 0.079, 4.421, buff);
  }
}

function eastPortal() {
  const portal = light(0, 4.446, floor, 5.939, 1.677, true);
  const windows = sides.map((s) => light(s * 6.784, 3.551, 1.727, 5.769, 1.626, true));
  dressed(-9.954, 9.048, -0.14, 8.676, [portal, ...windows], 261, 0.993);
  string(-9.966, 9.048, 7.919, -0.202);
  B(-10.016, -0.151, 8.589, 9.094, 0.336, 8.739, buff);
  B(-10.034, -0.181, 8.733, 9.116, 0.361, 8.797, lead);
  for (const s of sides) {
    const end = s > 0 ? 9.041 : 9.939;
    base(Math.min(2.201 * s, end * s), Math.max(2.201 * s, end * s), 1.02);
    for (const q of [2.768, 3.796]) buttress(s * q, 0, 9.282, 0.512, 0.694, true);
    B(s * 2.869, -0.391, 0.051, s * 3.829, 0.013, 9.098, gray);
    B(s * 3.028, -0.584, 5.148, s * 3.531, -0.304, 9.093, buff);
    arch(s * 3.28, -0.671, 8.507, 0.156, 0.291, 0.043, 0.113, ash, true, 8);
    chapterBanner(s * 3.272);
    for (const i of [0, 1]) {
      const x = (5.159 + i * 2.331) * s;
      B(x - 0.117, -0.314, 7.863, x + 0.117, -0.035, 8.144, ash);
      rod(new V(x, -0.341, 7.903), new V(x, -0.457, 7.983), 0.068, buff, 6, 0.101);
    }
  }
  windows.forEach(vestibuleLights);
  surround(portal, 0.197, buff, -0.114, 0.514, false);
  arch(0, -0.201, portal.z, portal.r + 0.173, portal.rise + 0.157, 0.128, 0.401, pale, true, 16);
  arch(0, -0.243, portal.z, portal.r + 0.307, portal.rise + 0.274, 0.052, 0.221, ash, true, 16);
  const fan = light(0, 4.412, 4.4, portal.z, portal.rise, true);
  lights(fan, 5, 130, { y: 0.229, cusps: false, roomDepth: 3.694, type: 'vestibule' });
  eastTracery();
  emitter(new V(0, 1.344, 5.67), 6.55, 21, 0xffe6b7, 3);
  eastDoor();
  shield(0, 8.789);
  const y = knoxEast.edge;
  for (const v of [y + 0.078, y + 1.064, -0.426]) {
    const z = Math.min(floor, 0.17 + knoxEast.rise * (1 + (v - y) / knoxEast.run));
    pole(0, v, z - 0.084, z + 0.914, 0.029, iron, 7);
  }
  rod(new V(0, y + 0.05, 1.246), new V(0, -0.812, floor + 0.929), 0.034, iron, 7);
  rod(new V(0, -0.831, floor + 0.929), new V(0, -0.33, floor + 0.929), 0.034, iron, 7);
  for (const s of sides) {
    const x = 2.617 * s;
    for (let j = 0; j < 7; j++) {
      const v = y + j * 0.312;
      const h = 0.466 + j * 0.147;
      B(x, v, 0.077, x + 0.411 * s, v + 0.327, h, gray);
      B(x - 0.024 * s, v - 0.01, h - 0.014, x + 0.452 * s, v + 0.339, h + 0.101, buff);
    }
    B(x, -0.536, 0.083, x + 0.411 * s, 0.207, 1.432, buff);
    hedge(s < 0 ? -9.023 : 3.226, s < 0 ? -3.247 : 8.721, -1.102, 309 + s, 0.962);
  }
}

function library(w) {
  const h = w / 2,
    pitch = w / 5;
  const lower = [],
    upper = [];
  for (let i = -2; i <= 2; i++) {
    const x = i * pitch;
    lower.push(light(x, 3.054, 1.142, 3.961));
    upper.push(light(x, i === 0 ? 3.121 : 3.229, i === 0 ? 5.241 : 4.973, i === 0 ? 10.706 : 10.274));
  }
  dressed(-h, h, -0.153, 11.529, [...lower, ...upper], 237, 0.729);
  base(-h, h, 0.719);
  for (const [i, f] of lower.entries()) lights(f, 4, 313 + i, { roomDepth: 2.863 });
  for (const [i, f] of upper.entries()) {
    if (i === 2) oriel(f, 3, 678, 'library');
    else {
      lights(f, 4, 331 + i, { upper: true, type: 'library', cusps: true, roomDepth: 3.441, transom: 8.003 });
      B(f.x - 1.877, -0.241, 10.466, f.x + 1.877, 0.192, 10.591, buff);
      for (let j = -3; j <= 3; j++)
        B(f.x + j * 0.531 - 0.059, -0.197, 10.392, f.x + j * 0.531 + 0.059, 0.087, 10.512, ash);
    }
  }
  string(-h, h, 11.131);
  B(-h, -0.111, 11.444, h, 0.11, 11.593, copper);
  for (let j = 0; j <= 5; j++) {
    const x = -h + j * pitch;
    buttress(x, 0.076, j === 0 || j === 5 ? 12.324 : 11.883, 0.673, 0.526, true);
    if (j === 1 || j === 4) downpipe(x + 0.433, 11.578);
  }
  address(0.643, -1.693, 0.084, 23, 'KNOX COLLEGE', purple);
  for (const x of [-7.1, 7.154]) {
    B(x - 0.25, -3.215, 0.101, x + 0.25, -2.894, 0.264, lead);
    B(x - 0.179, -3.185, 0.218, x + 0.179, -3.045, 0.338, lamp);
  }
}

function northWindow(w) {
  const h = w / 2;
  const window = light(0, 6.308, 5.054, 9.999, 2.331, true);
  const side = light(-4.252, 1.106, 1.226, 3.58, 0.219, true);
  const door = light(4.242, 1.031, 0.171, 2.391);
  const upper = light(4.248, 1.069, 2.494, 3.583, 0.211, true);
  dressed(-h, h, -0.11, 12.951, [window, side, door, upper], 317, 0.915);
  gable(w, 12.951, 2.123);
  for (const s of sides) {
    B(3.328 * s, -0.163, 1.109, 3.594 * s, 0.334, 10.056, buff);
    B(4.842 * s, -0.181, 1.091, 5.176 * s, 0.357, 9.489, buff);
    B(3.569 * s, -0.083, 3.943, 4.931 * s, 0.219, 9.519, buff);
    arch(4.236 * s, -0.184, 9.105, 0.582, 1.036, 0.104, 0.292, pale, true, 12);
    for (const r of [h - 0.381, h - 1.054]) buttress(r * s, 0.123, 13.201, 0.536, 0.508, true);
    B(5.043 * s, -0.211, 9.727, h * s, 0.216, 10.063, buff);
  }
  B(4.834, -0.145, 0.011, h, 0.18, 1.116, gray);
  B(-h, -0.135, 0.029, 3.578, 0.176, 1.124, gray);
  lights(side, 2, 131, { cusps: true });
  lights(upper, 2, 132, { roomDepth: 1.71 });
  surround(door, 0.124, buff, 0, 0.251, false);
  panel(3.697, 4.78, 0.157, 0.129, 2.474, oak);
  for (let i = -4; i <= 4; i++) panel(4.237 + i * 0.106, 4.245 + i * 0.106, 0.143, 0.137, 2.431, mahogany);
  arch(0, -0.181, 9.712, 4.889, 2.926, 0.222, 0.378, pale, true, 22);
  lights(window, 7, 195, { upper: true, type: 'library', roomDepth: 4.032, cusps: true, transom: 8.388 });
  const dice = new Dice(137591);
  // A few climbing stems from below the central light. Keep the side
  // openings and a majority of the tracery clear.
  northTracery();
  northIvy(dice);
  for (let j = 0; j < 12; j++) {
    let p = new V(dice.sample(-1.9, 2.331), -0.219, 0.243);
    const finish = j % 4 === 0 ? 10.61 : dice.sample(3.104, 5.228);
    for (let i = 0; i < 45; i++) {
      const goal = finish > 7 ? (j === 4 ? -3.23 : 3.223) : p.x;
      const q = new V(
        p.x + 0.078 * (goal - p.x) + dice.sample(-0.169, 0.184),
        -0.274,
        p.z + (finish - 0.243) / 45,
      );
      rod(p, q, 0.016, new M(0x534e36, 0.0218), 4);
      for (let k = 0; k < 3; k++) {
        const a = q.add(new V(dice.sample(-0.133, 0.133), -0.046, dice.sample(-0.088, 0.095)));
        const b = a.add(new V(0.095, -0.012, 0.113)),
          c = a.add(new V(0.236, 0.037, -0.017)),
          d = a.add(new V(0.097, -0.026, -0.172));
        quad(a, d, c, b, new M(dice.pick([0x3d572e, 0x526830, 0x344a29]), -0.76));
      }
      p = q;
    }
  }
}

function chapelWall(w, court) {
  const h = w / 2,
    lightsAbove = [],
    lower = [];
  for (let i = 0; i < 3; i++) {
    const x = w * ((i + 0.5) / 3 - 0.5);
    lightsAbove.push(light(x, 3.026, 5.437, 9.321, 1.576, true));
    lower.push(light(x, 2.431, 1.161, 3.637));
  }
  dressed(
    -h,
    h,
    court ? 7.425 : -0.125,
    12.287,
    court ? lightsAbove.map((f) => ({ ...f, low: 7.426 })) : [...lightsAbove, ...lower],
    221,
    0.843,
  );
  if (!court) {
    base(-h, h, 0.822);
    lower.forEach((f, i) => lights(f, 3, 218 + i));
  }
  lightsAbove.forEach((f, i) =>
    lights(court ? { ...f, low: 7.426 } : f, 4, 284 + i, {
      type: 'chapel',
      upper: true,
      cusps: true,
      roomDepth: 3.545,
    }),
  );
  string(-h, h, 11.238);
  for (let j = 0; j <= 3; j++) {
    const x = -h + (j * w) / 3;
    buttress(x, court ? 7.359 : 0.138, 12.521, 0.568, 0.459, true);
    if (!court && j === 2) downpipe(x + 0.422, 12.318);
  }
}

function bellTower() {
  const p = [
    [545.86, -126.65],
    [545.72, -118.67],
    [536.284, -118.791],
    [536.402, -126.803],
  ];
  for (let i = 0; i < 4; i++)
    along(p[i], p[(i + 1) % 4], (w) => {
      const h = w / 2,
        air = sides.map((s) => light(1.29 * s, 1.971, 14.363, 17.559, 1.017, true));
      const baseZ = i === 0 ? -0.132 : 11.42;
      const low = i === 0 ? [light(0, 2.264, 1.123, 3.651)] : [];
      dressed(-h, h, baseZ, 19.896, [...air, ...low], 2211 + i, 0.647);
      if (i === 0) {
        lights(low[0], 3, 731);
        base(-h, h, 0.793);
        const lancet = light(0, 1.663, 6.283, 10.753, 0.872, true);
        surround(lancet, 0.179, buff, -0.175, 0.341);
        panel(-0.802, 0.802, -0.077, 6.247, 10.762, ash);
        arch(0, -0.147, 10.381, 0.653, 0.699, 0.116, 0.172, pale, true, 14);
        for (const a of [-0.45, 0, 0.45]) B(a - 0.062, -0.191, 6.368, a + 0.062, 0.083, 10.463, buff);
      }
      for (const f of air) {
        surround(f, 0.259, pale, -0.114, 0.696);
        pane(f, 0.383, iron);
        for (let a = 0; a < 10; a++) {
          const z = 14.387 + a * 0.326;
          face(new V(f.x - f.r, -0.065, z), X.scale(2 * f.r), new V(0, 0.274, 0.157), lead);
          B(f.x - f.r, -0.092, z - 0.037, f.x + f.r, -0.061, z + 0.01, ash);
        }
        B(f.x - 0.098, -0.056, 14.358, f.x + 0.098, 0.331, 17.926, buff);
        for (const s of sides) arch(f.x + 0.488 * s, -0.141, 17.225, 0.427, 0.674, 0.073, 0.186, pale, true, 10);
      }
      for (const s of sides) buttress((h - 0.482) * s, baseZ, 20.127, 0.799, 0.57);
      string(-h, h, 13.976, -0.255);
      string(-h, h, 18.942, -0.239);
      merlons(w, 19.864, 4, 0.587);
    });
  B(536.254, -126.738, 19.642, 545.763, -118.674, 19.892, cap);
  B(543.754, -119.043, -0.116, 545.626, -118.761, 11.987, gray);
  B(544.092, -127.148, 11.419, 545.386, -118.923, 12.296, cap);
  B(544.134, -130.183, 12.172, 545.452, -126.717, 12.45, cap);
}

function gableEnd(w, south) {
  const h = w * 0.5,
    z = south ? 11.499 : 12.293;
  const f = light(0, 5.46, 5.042, 9.431, 1.673, true);
  dressed(-h, h, -0.123, z, [f], 438 + Number(south), 0.814);
  gable(w, z, 3.296);
  lights(f, 6, 441, {
    type: south ? 'library' : 'chapel',
    upper: true,
    cusps: true,
    transom: 8.067,
    roomDepth: 2.944,
  });
  for (const s of sides) {
    for (const x of [h - 0.39, h - 1.299]) buttress(x * s, 0.127, z + 0.542, 0.599, 0.448, true);
    if (s * (south ? 1 : -1) > 0) {
      B((h - 1.236) * s, -0.263, z - 3.192, (h - 0.532) * s, 0.141, z + 0.194, buff);
      for (let i = 0; i < 9; i++)
        B((h - 1.193) * s, -0.348, z - 2.243 + i * 0.193, (h - 0.63) * s, -0.273, z - 2.171 + i * 0.193, lead);
    }
  }
}

function westAnnex(w, n, court) {
  const h = w / 2,
    holes = [];
  for (let j = 0; j < n; j++) {
    const x = w * ((j + 0.5) / n - 0.5);
    if (!court) holes.push(light(x, 1.772, 1.297, 3.667));
    else holes.push(light(x, 2.681, 1.117, 3.674, 0.793, true));
    holes.push(light(x, court ? 2.024 : 1.713, 5.213, 7.081));
    if (!court) holes.push(light(x, 1.94, 8.715, 10.629));
  }
  const z = court ? 7.782 : 11.439;
  dressed(-h, h, -0.134, z, holes, court ? 913 : 919, 0.543);
  for (const [i, f] of holes.entries())
    lights(f, court && !(i % 2) ? 4 : 3, 85 + i, { upper: f.low > 4, cusps: !!f.rise, roomDepth: 1.373 });
  string(-h, h, z - 0.477);
  B(-h, -0.131, z - 0.081, h, 0.138, z + 0.08, lead);
  for (let j = 0; j <= n; j++) buttress(-h + (j * w) / n, 0.139, z - 0.726, 0.475, 0.345);
}

export function knoxCollege() {
  group('Knox College / Caven Library, chapel and east portal');
  steps(knoxEast);
  frontOf(knoxEast, eastPortal);
  // Full-depth foyer. The shallow street entrance spans the two tall
  // gable ends. Rear offices step down toward the cloister on both sides.
  B(525.149, -101.986, 7.732, 543.197, -81.447, 8.215, cap);
  B(541.673, -100.612, 8.198, 543.131, -81.51, 8.564, flint);
  // The southern cheek and northern return at the stepped entrance.
  along([543.795, -101.935], [543.396, -100.505], (w) => panel(-w * 0.5, w * 0.5, 0, -0.149, 8.657, flint));
  along([544.109, -81.448], [543.049, -81.489], (w) => panel(-w * 0.5, w * 0.5, 0, -0.147, 8.716, flint));
  along([544.121, -77.884], [543.624, -53.46], library);
  along([544.934, -49.083], [531.661, -49.205], northWindow);
  along([531.661, -81.451], [544.106, -81.452], (w) => gableEnd(w, true));
  along([544.106, -81.451], [544.121, -77.884], (w) => {
    dressed(-w / 2, w / 2, -0.147, 12.341, [], 135, 0.967);
    for (const s of sides) buttress(s * (w * 0.5 - 0.348), 0.06, 12.47, 0.62, 0.517, true);
    downpipe(0, 11.819);
  });
  along([543.624, -53.46], [544.933, -53.623], (w) => panel(-w / 2, w / 2, 0, -0.129, 12.369, gray));
  along([544.933, -53.623], [544.934, -49.083], (w) => {
    dressed(-w / 2, w / 2, -0.142, 12.952, [], 681, 0.819);
    for (const s of sides) buttress((w / 2 - 0.44) * s, 0.139, 13.26, 0.591, 0.508, true);
    arch(0, -0.214, 10.867, 0.71, 0.971, 0.147, 0.245, pale, true);
  });
  along([531.661, -49.205], [521.75, -49.36], (w) => westAnnex(w, 3, false));
  along([521.75, -49.36], [522.01, -63.99], (w) => westAnnex(w, 4, false));
  along([522.01, -63.99], [525.012, -63.961], (w) => westAnnex(w, 1, false));
  along([525.012, -63.961], [524.886, -89.721], (w) => westAnnex(w, 5, true));
  along([525.012, -63.961], [531.661, -63.88], (w) => {
    const holes = sides.map((s) => light(s * 1.587, 1.787, 8.436, 10.531));
    dressed(-w / 2, w / 2, 7.653, 11.463, holes, 813, 0.614);
    for (const f of holes) lights(f, 3, 177, { upper: true });
    string(-w / 2, w / 2, 10.895);
  });
  along([531.661, -63.88], [531.661, -81.451], (w) => {
    const holes = [];
    for (let i = -2; i <= 2; i++) holes.push(light(i * 3.345, 2.181, 7.773, 10.269, 0.741, true));
    skin(-w / 2, w / 2, 7.548, 11.533, gray, holes);
    holes.forEach((f, i) => lights(f, 3, 131 + i, { type: 'library', upper: true, cusps: true }));
  });
  B(521.73, -64.028, 11.268, 531.816, -49.224, 11.462, cap);
  B(524.993, -89.868, 7.578, 531.773, -63.927, 7.877, cap);
  B(531.642, -81.509, 11.342, 544.061, -49.203, 11.536, lead);
  pitched([537.89, -81.5], [538.241, -49.127], 12.594, 11.523, 3.351, true);
  // At the north end the wider window rises above the main eave.
  B(531.588, -53.543, 11.467, 544.816, -49.294, 12.906, gray);
  along([544.934, -49.083], [531.661, -49.205], (w) => {
    for (const s of sides) stroke(s * w * 0.5, -0.032, 12.863, 0, 15.002, 0.254, gray, 1.276);
  });
  along([543.971, -118.695], [543.79, -101.932], (w) => chapelWall(w, false));
  along([543.794, -101.933], [531.321, -102.119], (w) => gableEnd(w, false));
  along([531.321, -102.119], [531.23, -118.689], (w) => chapelWall(w, true));
  along([545.72, -118.67], [543.971, -118.695], (w) => panel(-w / 2, w / 2, 0, -0.11, 12.34, gray));
  along([545.323, -130.135], [545.86, -126.65], (w) => {
    dressed(-w / 2, w / 2, -0.127, 12.489, [], 332, 0.793);
    buttress(0.281, 0.164, 12.704, 0.744, 0.617, true);
  });
  along([544.329, -131.585], [545.323, -130.135], (w) => panel(-w / 2, w / 2, 0, -0.164, 12.711, gray));
  B(531.221, -131.574, 12.099, 544.27, -101.987, 12.309, lead);
  pitched([537.559, -131.489], [537.559, -102.016], 12.791, 12.301, 3.326, true);
  bellTower();
}

// The stone to the right of the name is dated 1912. The college moved
// into the building in 1915. Use angular, individually cut letter strokes
// matching the character of the lettering above the recessed oak doors.
function eastLegend() {
  const letters = {
    K: [
      [
        [0.13, 0.02],
        [0.13, 0.96],
      ],
      [
        [0.13, 0.44],
        [0.86, 0.97],
      ],
      [
        [0.292, 0.569],
        [0.961, 0.048],
      ],
    ],
    N: [
      [
        [0.116, 0.047],
        [0.116, 0.892],
        [0.441, 0.952],
        [0.839, 0.697],
        [0.839, 0.049],
      ],
      [
        [0.393, 0.826],
        [0.727, 0.576],
      ],
    ],
    O: [
      [
        [0.098, 0.838],
        [0.477, 0.987],
        [0.893, 0.832],
        [0.893, 0.162],
        [0.527, 0.037],
        [0.098, 0.199],
        [0.098, 0.838],
      ],
    ],
    X: [
      [
        [0.079, 0.043],
        [0.921, 0.96],
      ],
      [
        [0.029, 0.961],
        [0.947, 0.046],
      ],
    ],
    C: [
      [
        [0.911, 0.792],
        [0.53, 0.971],
        [0.148, 0.754],
        [0.093, 0.356],
        [0.267, 0.121],
        [0.596, 0.044],
        [0.92, 0.126],
      ],
    ],
    L: [
      [
        [0.149, 0.982],
        [0.149, 0.138],
        [0.246, 0.042],
        [0.908, 0.042],
      ],
      [
        [0.867, 0.021],
        [0.921, 0.132],
      ],
    ],
    E: [
      [
        [0.886, 0.821],
        [0.631, 0.983],
        [0.301, 0.866],
        [0.111, 0.522],
        [0.17, 0.267],
        [0.364, 0.053],
        [0.907, 0.055],
      ],
      [
        [0.108, 0.47],
        [0.688, 0.512],
      ],
    ],
    G: [
      [
        [0.86, 0.776],
        [0.617, 0.964],
        [0.294, 0.83],
        [0.086, 0.511],
        [0.206, 0.169],
        [0.542, 0.046],
        [0.864, 0.089],
        [0.902, 0.491],
        [0.639, 0.465],
      ],
    ],
  };
  const text = 'KNOX COLLEGE';
  for (let i = 0; i < text.length; i++) {
    const strokes = letters[text[i]];
    if (!strokes) continue;
    for (const path of strokes) {
      const pts = path.map(([x, z]) => [i * 0.17 - 1.011 + x * 0.137, 4.142 + z * 0.197]);
      for (let j = 1; j < pts.length; j++) {
        const [x, z] = pts[j - 1],
          [r, h] = pts[j];
        stroke(x, -0.368, z, r, h, 0.027, iron, 0.051);
        if (j === 1) stroke(x - 0.024, -0.371, z - 0.012, x + 0.016, z + 0.019, 0.022, lead, 0.035);
      }
    }
  }
  // Small recessed date panels and Gothic finials at the four stile heads.
  for (const s of sides) {
    const x = 1.609 * s;
    B(x - 0.215, -0.341, 4.038, x + 0.215, -0.214, 4.441, buff);
    B(x - 0.193, -0.357, 4.065, x + 0.193, -0.33, 4.412, ash);
    B(x - 0.186, -0.367, 4.078, x + 0.186, -0.354, 4.396, buff);
    inscription(s === 1 ? '1912' : '1 44', x - 0.154, -0.38, 4.127, 0.308, 0.212, ash);
    if (s < 0)
      for (const z of [4.181, 4.284]) {
        const digit = (i) => [
          x - 0.039 + 0.023 * Math.cos((i * Math.PI) / 5),
          z + 0.049 * Math.sin((i * Math.PI) / 5),
        ];
        for (let i = 0; i < 10; i++) {
          const [a, b] = digit(i),
            [c, e] = digit(i + 1);
          stroke(a, -0.382, b, c, e, 0.01, ash, 0.018);
        }
      }
    for (const a of [1.201, 1.992]) {
      const k = s * a;
      const p = new V(k, -0.486, 4.786);
      quad(p.add(X.scale(-0.138)), p.add(X.scale(0.138)), p.add(Z.scale(0.293)), p.add(Z.scale(0.293)), buff);
      B(k - 0.052, -0.503, 4.814, k + 0.052, -0.474, 4.895, ash);
      arch(k, -0.504, 4.878, 0.076, 0.139, 0.026, 0.084, buff, true, 8);
      for (const sign of sides) stroke(k + 0.181 * sign, -0.498, 4.776, k, 5.083, 0.044, ash, 0.197);
    }
    // The carved panels include transverse joints and narrow clustered shafts.
    for (let j = 0; j < 8; j++) {
      const low = 1.523 + j * 0.347;
      B(1.353 * s, -0.259, low, 1.832 * s, -0.147, low + 0.01, ash);
    }
    for (const j of [1.114, 1.267, 1.971, 2.074]) {
      const r = j * s;
      pole(r, -0.391, 1.912, 4.285, 0.026, pale, 6);
      for (const z of [1.923, 3.811, 4.176]) pole(r, -0.396, z, z + 0.071, 0.044, ash, 7);
    }
  }
  B(-0.836, -0.395, floor + 0.003, 0.836, -0.016, floor + 0.023, new M(0x343333, 0.304));
  // Five separated corbels under the crest. Stone rosettes use a
  // compact, lobed relief in place of the very small carved figurative work.
  for (let i = -2; i <= 2; i++) {
    const a = i * 1.029;
    B(a - 0.121, -0.357, 7.897, a + 0.121, 0.096, 8.098, ash);
    for (let k = 0; k < 6; k++) {
      const t = (k * Math.PI) / 3;
      const p = new V(a + 0.091 * Math.cos(t), -0.32, 7.961 + 0.084 * Math.sin(t));
      rod(p, p.add(new V(0.013, -0.117, -0.022)), 0.069, buff, 6, 0.038);
    }
    rod(new V(a, -0.34, 7.955), new V(a, -0.461, 7.951), 0.081, ash, 7, 0.046);
  }
}

// The centre pane and the two adjoining lights are crowned by a row of
// small lancets and roundels under a second, darker moulding.
function eastTracery() {
  const trim = new M(0x75695e, 0.0212);
  const spandrel = new M(0x534a40, 0.0212);
  const spans = [
    [-1.767, 5.827, 0.192],
    [-0.871, 6.096, 0.374],
    [0, 6.236, 0.386],
    [0.871, 6.096, 0.374],
    [1.767, 5.827, 0.192],
  ];
  for (const [x, z, r] of spans) {
    arch(x, 0.013, z, r, 0.353, 0.063, 0.141, trim, true, 12);
    arch(x, -0.002, z + 0.039, r + 0.063, 0.372, 0.041, 0.087, spandrel, true, 12);
    for (const s of sides) {
      B(x + r * s - 0.036, 0.018, 4.481, x + r * s + 0.036, 0.418, z + 0.091, trim);
      const p = x + s * r;
      stroke(p, 0.007, z + 0.054, p - s * 0.112, z + 0.104, 0.041, trim, 0.086);
      stroke(p - s * 0.112, 0.006, z + 0.104, p - s * 0.173, z + 0.049, 0.042, trim, 0.092);
    }
  }
  for (const s of sides) {
    for (const [a, z, r] of [
      [0.211, 7.066, 0.124],
      [0.633, 6.846, 0.132],
      [1.073, 6.544, 0.124],
      [1.753, 6.228, 0.092],
    ]) {
      const x = a * s;
      arch(x, 0.023, z, r, 0.167, 0.047, 0.107, trim, true, 10);
      for (const j of sides) B(x + j * r - 0.022, 0.046, z - 0.427, x + j * r + 0.022, 0.256, z + 0.028, trim);
      rod(new V(x, -0.018, z + 0.253), new V(x, 0.078, z + 0.253), 0.092, spandrel, 11);
      for (let i = 0; i < 10; i++) {
        const p = (i) =>
          new V(x + 0.105 * Math.cos((i * Math.PI) / 5), -0.027, z + 0.253 + 0.105 * Math.sin((i * Math.PI) / 5));
        rod(p(i), p(i + 1), 0.022, trim, 4);
      }
    }
    stroke(s * 1.631, 0.049, 6.024, s * 1.222, 6.878, 0.076, trim, 0.147);
  }
  arch(0, -0.068, 5.949, 2.029, 1.486, 0.063, 0.338, ash, true, 24);
  arch(0, -0.107, 5.948, 2.092, 1.552, 0.074, 0.312, buff, true, 24);
  for (const s of sides) B(2.04 * s, -0.092, 4.473, 2.178 * s, 0.367, 5.952, buff);
  for (const i of [0, 1, 2]) {
    const r = 1.069 + i * 0.068;
    arch(0, -0.312 - 0.026 * i, 3.496, r, 0.448 + i * 0.044, 0.043, 0.114, i === 1 ? buff : ash, true, 16);
  }
  const flame = new M(0xffdf95, 1.176);
  pole(0, 1.343, 5.764, 6.812, 0.026, lead, 7);
  rod(new V(0, 1.343, 5.397), new V(0, 1.343, 5.573), 0.086, flame, 10, 0.171);
  pole(0, 1.343, 5.57, 5.79, 0.17, flame, 10);
  pole(0, 1.343, 5.79, 5.832, 0.198, iron, 10);
}

function northTracery() {
  // Two short upper lights flank a taller central one. The outermost
  // pairs of shafts run down over blank stone rather than a glazed nave.
  for (const s of sides) {
    for (const u of [3.689, 4.211, 4.747]) {
      B(u * s, -0.227, 3.807, (u + 0.074) * s, 0.093, 9.098, buff);
      B(u * s, -0.182, s === 1 ? 2.482 : 1.205, (u + 0.051) * s, 0.013, 3.621, ash);
    }
    for (const x of [3.97, 4.511]) {
      arch(s * x, -0.211, 8.781, 0.221, 0.413, 0.052, 0.093, ash, true, 12);
      arch(s * x, -0.214, 9.021, 0.211, 0.596, 0.079, 0.112, pale, true, 12);
    }
    stroke(3.167 * s, -0.197, 9.916, 2.342 * s, 11.836, 0.123, pale, 0.265);
    stroke(2.316 * s, -0.181, 11.78, 1.452 * s, 12.277, 0.162, pale, 0.234);
    for (const x of [1.814, 2.686]) {
      const p = x * s;
      arch(p, -0.115, 8.892, 0.359, 0.712, 0.065, 0.153, pale, true, 12);
      for (const j of sides) {
        stroke(p + 0.347 * j, -0.13, 9.005, p + 0.158 * j, 9.167, 0.056, buff, 0.141);
        stroke(p + 0.164 * j, -0.131, 9.163, p + 0.148 * j, 9.108, 0.041, ash, 0.111);
        stroke(p + 0.349 * j, -0.171, 9.572, p, 9.906, 0.071, pale, 0.193);
      }
    }
    for (const x of [0.897, 2.511]) {
      const p = x * s,
        z = x > 1 ? 8.244 : 9.781;
      pole(p, 1.951, z, 10.163, 0.022, brass, 6);
      for (let j = 0; j < 6; j++) {
        const a = (Math.PI * j) / 3;
        const q = new V(p + 0.251 * Math.cos(a), 1.951 + 0.251 * Math.sin(a), z);
        rod(new V(p, 1.951, z - 0.131), q, 0.021, brass, 5);
        rod(q, q.add(Z.scale(0.159)), 0.081, new M(0xffc162, 1.333), 7, 0.057);
      }
    }
  }
  for (const z of [9.611, 10.957]) {
    B(-1.424, -0.055, z, 1.424, 0.196, z + 0.091, buff);
    for (let j = -1; j <= 1; j++) arch(j * 0.897, -0.117, z - 0.412, 0.395, 0.411, 0.059, 0.181, buff, true, 12);
  }
}

function northIvy(d) {
  // Two spreading fans rooted in the same woody stem, plus a long
  // diagonal runner. The leaf clusters grow across the masonry joints.
  const trail = (t, dz) => {
    let p = new V(0.13, -0.204, 0.143);
    for (let i = 0; i < 34; i++) {
      const z = (i + 1) / 34;
      const q = new V(t * z * z + d.sample(-0.168, 0.167) * z, -0.328, dz * z + 0.163);
      rod(p, q, 0.026, new M(0x503528, 0.0218), 5, 0.022);
      if (q.z > 1.885) sprig(q.x, q.z, 0.462, 4);
      p = q;
    }
  };
  function sprig(x, z, width, n) {
    for (let k = 0; k < n; k++) {
      const h = d.sample(0.061, 0.141);
      const m = new M(d.pick([0x243e22, 0x35562a, 0x47622a, 0x4f752f, 0x344e26]), -0.76);
      const a = new V(x + d.sample(-width, width), d.sample(-0.49, -0.325), z + d.sample(-width, width));
      const b = a.add(new V(-h, -0.037, d.sample(-h, h * 0.182)));
      const c = a.add(new V(0.143 * h, -0.033, -h * 1.672));
      const e = a.add(new V(0.928 * h, -0.039, -h * 0.345));
      quad(a, b, c, e, m);
    }
  }
  for (let j = 0; j < 14; j++) trail(d.sample(-2.621, 2.581), d.sample(3.176, 5.534));
  for (let j = 0; j < 18; j++) {
    const t = j / 17;
    sprig(3.274 - t * 1.238, 9.315 + t * 2.876, 0.423, 21);
    sprig(2.447 - t * 1.693, 10.498 + t * 1.941, 0.321, 15);
    sprig(-1.289 + t * 2.658, 3.81 + 0.524 * Math.sin(t * 4), 0.712, 31);
  }
}

// Four lights on each side of the east vestibule. Two forks rise into
// each head. Preserve the central rib and the sightline to the inner doors.
function vestibuleLights(f, i) {
  const { x, r, low, z, rise } = f,
    pitch = r / 2;
  lights(f, 4, 119 + i, { type: 'vestibule', roomDepth: 3.049 });
  arch(x, -0.183, z, r + 0.137, rise + 0.138, 0.064, 0.254, ash, true, 20);
  for (const s of sides) {
    const jamb = x + s * (r + 0.168);
    pole(jamb, -0.164, low - 0.023, z, 0.048, pale, 7);
    B(jamb - 0.131, -0.196, z - 0.11, jamb + 0.132, 0.057, z + 0.043, ash);
    const fork = x + s * pitch;
    for (const t of sides) {
      const c = fork + t * pitch * 0.5;
      arch(c, -0.116, z - 0.421, 0.388, 0.483, 0.065, 0.211, buff, true, 12);
      for (const d of sides) {
        const u = c + d * 0.371;
        pole(u, -0.042, low, z - 0.417, 0.026, pale, 6);
        arch(c + d * 0.226, -0.109, z - 0.47, 0.141, 0.168, 0.043, 0.178, pale, true, 8);
        // Curved branch with a light arris along the edge.
        const point = (k) => {
          const q = k / 8;
          return new V(c + d * (0.354 * (1 - q * q)), -0.087, z - 0.53 + 0.717 * q);
        };
        for (let j = 0; j < 8; j++) rod(point(j), point(j + 1), 0.041, buff, 6);
      }
      const end = s * t > 0 ? 0.548 : 1.184;
      for (const d of sides) {
        const point = (k) => {
          const q = k / 9;
          return new V(c + d * 0.137 * Math.sin(Math.PI * q) - s * 0.179 * q, -0.083, z + 0.049 + end * q);
        };
        for (let k = 0; k < 9; k++) rod(point(k), point(k + 1), 0.035, ash, 6);
      }
      // Bronze saddle bars, with narrow amber margin panes behind the lead.
      for (let j = 1; j < 5; j++) {
        const level = low + ((z - low - 0.392) * j) / 5;
        B(c - 0.39, 0.149, level - 0.012, c + 0.39, 0.236, level + 0.016, lead);
      }
      for (const d of sides) {
        const u = c + d * 0.337;
        for (let j = 0; j < 14; j++) {
          const h = low + j * 0.254;
          panel(u - 0.038, u + 0.038, 0.282, h + 0.008, h + 0.248, new M(j % 3 ? 0x885f37 : 0x604533, 0.26));
        }
      }
    }
    B(fork - 0.044, -0.127, z - 0.492, fork + 0.044, 0.223, z + 0.813, buff);
    pole(fork, -0.128, z - 0.62, z + 0.826, 0.028, pale, 6);
    for (const d of sides) {
      const u = fork + d * 0.217;
      arch(u, -0.113, z + 0.209, 0.173, 0.327, 0.052, 0.207, pale, true, 10);
      rod(new V(fork, -0.126, z + 0.569), new V(u, -0.126, z + 0.274), 0.038, buff, 6);
    }
  }
  for (const h of [low - 0.183, low - 0.092]) B(x - r - 0.238, -0.246, h, x + r + 0.238, 0.183, h + 0.082, ash);
  // The fixture is suspended behind the glass, below the springing.
  pole(x, 1.721, 5.042, 7.432, 0.022, iron, 6);
  pole(x, 1.721, 4.756, 5.091, 0.155, lamp, 8);
  for (const h of [4.732, 5.082]) pole(x, 1.721, h, h + 0.059, 0.19, brass, 8);
}
