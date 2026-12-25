import { group, M } from '../../../engine/geometry/context.js';
import { place, Dice, label, emitter } from './design.js';
import { V, duplicate } from '../../../engine/geometry/math.js';
import { B, face, rod, ring, pole, box, PI, quad } from '../core/geometry.js';
import { soft, deep, quarryTrim } from './trail-stone.js';
import { X, Z, Y } from '../../../simulation/campus/coordinates.js';
import { polar } from './botany.js';
import { cutPanel, labBay } from './lab-bays.js';
import { glazing, shopPane, upperPane } from './interiors.js';
import { tri } from './botany.js';
import { southWing } from './mclennan-wing.js';
import { offcut, put, Leaf } from './debris.js';

function oculus(x, z, wall, paint) {
  // A true circular cut through the 1.48 m square surround. The opaque
  // reveals join the room, with a single transmissive disk inside the rim.
  const center = new V(x, -0.431, z);
  function edge(i, d, r, square) {
    const a = (i * Math.PI) / 16;
    const u = Math.cos(a),
      v = Math.sin(a);
    const f = square ? r / Math.max(Math.abs(u), Math.abs(v)) : r;
    return new V(x + f * u, d, z + f * v);
  }
  for (let i = 0; i < 32; i++) {
    const a = edge(i, -0.431, 0.663),
      b = edge(i + 1, -0.431, 0.663);
    tri(center, a, b, glazing(upperPane));
    quad(edge(i, -0.284, 0.742, true), edge(i + 1, -0.284, 0.742, true), b, a, wall);
    quad(a, b, edge(i + 1, 0.749, 0.663), edge(i, 0.749, 0.663), paint);
    tri(new V(x, 0.749, z), edge(i, 0.749, 0.663), edge(i + 1, 0.749, 0.663), new M(0x66685d, 0.19));
  }
  B(x - 0.539, 0.307, z + 0.243, x + 0.531, 0.352, z + 0.297, new M(0xbab19b, 0.17));
  B(x - 0.362, 0.225, z + 0.32, x + 0.353, 0.307, z + 0.378, new M(0xffe1b8, 1.463));
  B(x - 0.043, -0.358, z - 0.666, x + 0.043, -0.322, z + 0.654, paint);
}

// 166 03:15 to 03:45. Round top lights, framed service doors and the
// long maintenance walk above the limestone elevation facing the lab plaza.
export function scienceFront() {
  group('Earth Sciences Centre / oculi, bronze sash and gantry');
  let stone = new M(0xbaaa8f, 0.0216),
    light = new M(0xc8bda4, 0.0216),
    green = new M(0x34544e, 0.342),
    frame = new M(0x5a615e, 0.343),
    iron = new M(0x424342, 0.29),
    metal = new M(0x939c9c, 0.396);
  place(new V(307.911, -91.917, 0), new V(-0.214, 62.838, 0).unit(), () => {
    const entryCuts = [28.5, 42.748].map((x) => [x - 1.795, x + 1.795, 0.162, 3.574]);
    const openings = entryCuts.slice();
    cutPanel(-0.092, 62.925, -0.527, 0.02, 0.508, soft, entryCuts, 0.815);
    let rng = new Dice(742761);
    for (let i = 0; i < 22; i++) {
      let x = (i + 0.5) * 2.85;
      const cuts = [[x - 0.74, x + 0.74, 13.841, 15.321], ...entryCuts];
      for (let j = 0; j < 3; j++) {
        const z = 1.527 + j * 4.062;
        if (j || ![9, 10, 14, 15].includes(i)) cuts.push([x - 0.691, x + 0.689, z, z + 2.32]);
      }
      openings.push(...cuts.filter((c) => c[2] > 1));
      for (let j = 0; j < 21; j++) {
        let z = 0.474 + 0.791 * j;
        cutPanel(x - 1.422, x + 1.421, -0.287, z, z + 0.783, new M(rng.tint(0xb9a588, 0.044), 0.0212), cuts, 0.089);
        for (let side = 0; side < 2; side++) {
          const l = x - 1.382 + 1.387 * side;
          cutPanel(l, l + 1.361, -0.292, z + 0.006, z + 0.766, new M(rng.tint(0xb5a586, 0.041), 0.0212), cuts, 0);
        }
      }
      cutPanel(x - 1.493, x - 1.366, -0.44, 0.394, 16.721, light, cuts, 0.17);
      for (let j = 0; j < 3; j++) {
        let z = 1.527 + j * 4.062;
        if (!j && ((i >= 9 && i <= 10) || (i >= 14 && i <= 15))) {
          continue;
        }
        for (const s of [-1, 1]) {
          B(x + s * 0.729, -0.437, z - 0.071, x + s * 0.803, -0.266, z + 2.39, light);
          B(x + s * 0.641, -0.438, z, x + s * 0.697, -0.074, z + 2.319, green);
        }
        labBay(
          x - 0.689,
          x + 0.691,
          -0.413,
          z,
          z + 2.317,
          1.416,
          11 + i * 79 + j * 491,
          !j && i % 4 === 2 ? 'shelf' : 'desk',
        );
        for (let h of [0.207, 1.675, 2.232]) {
          B(x - 0.69, -0.446, z + h, x + 0.694, -0.389, z + h + 0.056, duplicate(green));
        }
        B(x - 0.819, -0.509, z - 0.112, x + 0.817, -0.287, z + 0.017, duplicate(soft));
        B(x - 0.832, -0.472, z + 2.319, x + 0.832, -0.266, z + 2.442, duplicate(quarryTrim));
        if (!j) {
          for (let k = -4; k <= 4; k++) {
            B(x + k * 0.124 - 0.011, -0.488, z + 0.119, x + k * 0.124 + 0.01, -0.427, z + 1.668, duplicate(iron));
          }
        }
      }
      let c = new V(x, -0.424, 14.581);
      oculus(x, 14.581, stone, green);
      ring(c.sub(Y.scale(0.045)), X.clone(), Z.clone(), 0.667, 0.049, duplicate(green), 32);
      ring(c.sub(Y.scale(0.137)), X.clone(), Z.clone(), 0.811, 0.103, duplicate(light), 32);
      B(x - 0.677, -0.526, 14.581, x + 0.677, -0.474, 14.629, duplicate(green));
      B(x - 0.525, -0.457, 13.52, x + 0.534, -0.283, 13.66, duplicate(soft));
      B(x - 1.466, -1.597, 17.433, x + 1.466, 0.123, 17.632, duplicate(frame));
      B(x - 1.414, -1.606, 17.521, x - 1.369, -1.553, 18.919, metal);
      for (let z of [17.827, 18.374, 18.869]) {
        B(x - 1.436, -1.62, z, x + 1.432, -1.552, z + 0.044, metal);
      }
      let p = new V(x, -0.25, 16.481);
      rod(p.clone(), p.sub(Y.scale(1.353)).add(Z.scale(0.993)), 0.048, metal, 6);
      if (i % 5 == 1) {
        for (let k = -4; k <= 4; k++) {
          let a = x + 0.433 * k;
          B(a - 0.059, 0.108, 17.491, a + 0.056, 0.192, 21.2, duplicate(iron));
          B(a - 0.034, 0.013, 17.491, a + 0.037, 0.237, 21.243, duplicate(frame));
        }
      }
      if (i % 5 == 1) {
        for (let z of [18.312, 19.862]) {
          B(x - 1.79, 0.045, z, x + 1.809, 0.124, z + 0.074, duplicate(iron));
        }
      }
    }
    cutPanel(0, 62.872, -0.258, -0.176, 17.536, stone, openings, 0.67);
    for (let z of [4.234, 12.783, 16.791]) {
      B(0, -0.474, z, 62.839, 0.003, z + 0.106, duplicate(quarryTrim));
    }
    for (let x of [28.5, 42.748]) {
      labBay(x - 1.799, x + 1.799, -0.482, 0.168, 3.589, 3.18, Math.round(x * 197), 'entry');
      emitter(new V(x, -0.848, 3.451), 4.637, 5.8, 0xffe1bd, 2);
      B(x - 1.806, -1.006, 3.528, x + 1.796, -0.909, 3.601, new M(0xffedc2, 1.794));
      B(x - 2.298, -1.231, 3.582, x + 2.312, -0.174, 3.821, duplicate(frame));
      for (let j = -2; j < 2; j++) {
        let a = x + j * 0.86;
        B(a + 0.033, -0.536, 0.169, a + 0.832, -0.422, 0.394, green);
        B(a - 0.044, -0.571, 0.161, a + 0.043, -0.388, 3.581, metal);
      }
      for (let s of [-1, 1]) {
        B(x + s * 0.137, -0.617, 1.054, x + s * 0.174, -0.532, 1.767, metal);
        B(x + s * 1.813, -0.738, 0.183, x + s * 2.047, -0.171, 3.672, stone);
      }
      B(x - 1.844, -0.54, 2.499, x + 1.849, -0.41, 2.642, duplicate(iron));
      label('Earth Sciences Centre', new V(x, -1.24, 3.708), X.clone(), 3.996, 0.155, 0.014, new M(0xeeead5));
    }
  });
  group('Lash Miller / west court, green spandrels and brick labs');
  place(new V(332.981, -44.134, 0), new V(71.101, 0.69, 0).unit(), () => {
    const entryX = [31.163, 56.087, 65.216];
    const doorCuts = entryX.map((x) => [x - 1.71, x + 1.71, 0.168, 3.386]);
    const cuts = doorCuts.slice();
    for (let i = 0; i < 24; i++) {
      let x = 1.481 + i * 2.961;
      cutPanel(x - 1.493, x - 1.226, -0.358, 0.124, 26.718, new M(0xb4a083, 0.0214), doorCuts, 0.42);
      for (let j = 0; j < 6; j++) {
        let z = 4.211 + j * 3.741;
        const opening = [x - 0.836, x + 0.961, z + 1.143, z + 3.089];
        cuts.push(opening);
        cutPanel(x - 0.902, x + 1.034, -0.267, z, z + 3.155, iron, [opening], 0.179);
        B(x - 0.843, -0.297, z + 0.041, x + 0.955, -0.227, z + 1.092, new M(0x446c63, 0.29));
        labBay(opening[0], opening[1], -0.294, opening[2], opening[3], 1.397, 127 + i * 679 + j * 77);
        for (let t of [0.014, 1.087, 3.064]) {
          B(x - 0.916, -0.377, z + t, x + 1.047, -0.215, z + t + 0.078, metal);
        }
        for (let s of [-1, 1]) {
          B(x + 0.068 + s * 0.919, -0.38, z, x + 0.147 + s * 0.919, -0.147, z + 3.139, metal);
        }
        B(x - 1.425, -0.288, z - 0.377, x + 1.526, -0.162, z - 0.069, stone);
      }
      cutPanel(x - 1.446, x + 1.526, -0.456, 0.055, 0.591, new M(0xaca497, 0.0214), doorCuts, 0.241);
      // Trim neighbouring sidelights to the edge of each entrance.
      let l = x - 1.218,
        r = x + 1.466;
      for (const [a, b] of doorCuts) {
        if (a < r && b > l) {
          if ((a + b) * 0.5 > x) r = a - 0.057;
          else l = b + 0.057;
        }
      }
      if (r - l > 0.311) {
        cuts.push([l, r, 1.064, 3.691]);
        labBay(l, r, -0.251, 1.064, 3.691, 1.428, 1967 + i * 1501, i % 3 === 1 ? 'shelf' : 'desk');
        for (let k = 0; k < 3; k++) {
          const t = l + (k * (r - l)) / 3;
          B(t, -0.342, 0.889, t + 0.074, -0.201, 3.78, frame);
        }
        B(l - 0.014, -0.372, 2.832, r + 0.031, -0.202, 2.935, metal);
      }
      B(x - 1.461, -0.49, 26.399, x + 1.501, 0.171, 26.943, duplicate(light));
      if (i % 5 == 2) {
        for (let j = -4; j <= 4; j++) {
          pole(x + j * 0.285, 0.629, 27.57, 28.654, 0.064, duplicate(frame), 6);
        }
      }
    }
    cutPanel(0, 71.16, -0.17, -0.051, 27.766, new M(0x8f6045, 0.0215), cuts, 0.438);
    for (const x of entryX) {
      labBay(x - 1.71, x + 1.71, -0.465, 0.171, 3.382, 1.681, Math.round(x * 541), 'entry');
      emitter(new V(x, -1.069, 3.071), 4.957, 6.099, 0xffecbd, 2);
      B(x - 1.164, -1.662, 3.167, x + 1.177, -1.489, 3.289, new M(0xffeab7, 1.538));
      B(x - 2.247, -2.058, 3.222, x + 2.166, -0.242, 3.415, duplicate(frame));
      for (let j = -1; j <= 1; j++) {
        let a = x + j * 1.077;
        const door = new M(j === 1 ? 0x69322e : 0x2a4540, 0.312);
        for (const t of [a - 0.504, a + 0.393]) B(t, -0.512, 0.174, t + 0.102, -0.373, 2.748, door);
        for (const [lo, hi] of [
          [0.171, 0.588],
          [2.46, 2.747],
        ])
          B(a - 0.495, -0.517, lo, a + 0.473, -0.39, hi, door);
        B(a - 0.49, -0.572, 0.978, a + 0.487, -0.431, 1.034, metal);
        B(a - 0.385, -0.58, 1.03, a - 0.348, -0.442, 1.645, metal);
      }
    }
  });
}

// Physics has an exposed concrete frame, a galleried drum at the entrance
// and brown masonry spandrels. The long south alley has a planted median.
export function physics() {
  group('McLennan / glazed drum, concrete frame and crosswalk');
  let slab = new M(0xaaa59c, 0.0214),
    silver = new M(0xa7a7a0, 0.351),
    cement = new M(0xaaa294, 0.0214),
    mull = new M(0x636562, 0.293),
    bronze = new M(0x514941, 0.216),
    milk = new M(0x93988e, 0.264),
    black = new M(0x252523, 0.24),
    spandrel = new M(0x503939, 0.0215);
  let wing = (n, levels, L, H) => {
    let rng = new Dice((L * 442) >>> 0);
    const openings = [];
    for (let i = 0; i < n; i++) {
      let x = (L * i) / n,
        r = (L * (i + 1)) / n;
      B(x - 0.149, -0.624, 0.214, x + 0.219, 0.194, H + 0.124, duplicate(slab));
      for (let j = 0; j < levels; j++) {
        let z = (j * H) / levels,
          top = ((j + 1) * H) / levels;
        B(x, -0.447, z - 0.132, r, 0.121, z + 0.911, duplicate(slab));
        B(x, -0.466, z + 0.806, r, -0.267, z + 0.957, duplicate(cement));
        const q = j === 0 ? 2.986 : 2.459,
          h = top - 0.572;
        const l = x + 0.241,
          r1 = r - 0.229;
        const opening = [l, r1, z + q, h];
        openings.push(opening);
        cutPanel(
          x + 0.067,
          r - 0.129,
          -0.368,
          z + 0.922,
          top - 0.249,
          new M(rng.tint(0x483431, 0.087), 0.0215),
          [opening],
          0.243,
        );
        cutPanel(x + 0.193, r - 0.147, -0.448, z + q, h, bronze, [opening], 0.201);
        labBay(l, r1, -0.487, z + q, h, 1.59, 1147 + i * 349 + j * 79 + n, 'desk');
        const cols = Math.max(3, Math.trunc((r - x) / 1.027));
        for (let k = 0; k < cols; k++) {
          const a = l + ((r1 - l) * k) / cols;
          B(a, -0.532, z + q, a + 0.046, -0.366, h, duplicate(silver));
        }
        for (let zz of [z + q, h - 0.043, (h + z + q) * 0.5]) {
          B(x + 0.133, -0.557, zz, r - 0.102, -0.395, zz + 0.044, duplicate(silver));
        }
        B(x, -0.453, top - 0.595, r, 0.04, top + 0.057, duplicate(cement));
      }
    }
    cutPanel(0, L, -0.14, -0.059, H, spandrel, openings, 0.204);
    B(-0.145, -0.286, -0.032, -0.015, 0.679, H, cement);
    B(L - 0.087, -0.547, -0.031, L + 0.103, 0.853, H, cement);
    B(0, -0.14, H - 0.164, L, 1.67, H - 0.011, cement);
    B(0, -0.521, H - 0.274, L + 0.154, 0.088, H + 0.123, duplicate(mull));
  };
  place(new V(382.797, -124.48, 0), Y.clone(), () => {
    wing(9, 3, 56.34, 13.283);
  });
  place(new V(382.845, -67.741, 0), X.scale(-1), () => {
    wing(8, 3, 45.136, 13.297);
  });
  // #166 73–97 s. The narrow windows turn the right-hand corner to
  // face the entrance. Opposite is brown brick with a single stair tower.
  place(new V(374.118, -124.417, 0), X.clone(), () => wing(1, 3, 8.751, 13.283));
  B(376.911, -140.011, 0.012, 387.831, -139.635, 9.697, spandrel);
  southWing(spandrel);
  B(377.019, -143.592, 9.612, 387.82, -139.639, 9.751, slab);
  B(385.641, -179.066, 0.029, 387.849, -178.67, 9.744, spandrel);
  B(385.659, -178.857, 9.569, 387.872, -143.475, 9.71, slab);

  B(375.836, -139.712, 0.136, 377.758, -139.584, 9.556, spandrel);
  B(375.868, -128.447, 0.136, 377.852, -128.243, 9.566, spandrel);
  place(new V(396.863, -144.431, 0), Y.scale(-1), () => {
    const cuts = [];
    for (let j = 0; j < 8; j++) {
      let x = 1.922 + j * 3.977;
      B(x - 1.871, -0.235, 0.101, x + 1.904, 0.243, 0.802, duplicate(cement));
      cuts.push([x - 1.239, x + 1.243, 0.845, 1.59]);
      labBay(x - 1.239, x + 1.243, -0.347, 0.845, 1.59, 1.283, 337 + j * 683);
      for (let k = -2; k < 2; k++) {
        const t = x + 0.51 * k + 0.24;
        B(t, -0.366, 0.817, t + 0.046, -0.181, 1.644, mull);
      }
      B(x - 1.457, -0.429, 0.636, x + 1.436, -0.259, 0.801, duplicate(slab));
      if (j == 1 || j == 5) {
        const light = [x - 0.546, x + 0.546, 2.531, 8.819];
        cuts.push(light);
        cutPanel(x - 0.681, x + 0.686, -0.433, 1.761, 9.666, cement, [light], 0.324);
        labBay(x - 0.546, x + 0.546, -0.466, 2.531, 8.819, 1.863, 565 + j * 19);
        for (const s of [-1, 1]) B(x + s * 0.199 - 0.023, -0.497, 2.519, x + s * 0.199 + 0.023, -0.363, 8.832, mull);
        B(x - 0.548, -0.499, 5.164, x + 0.547, -0.353, 5.269, mull);
      }
    }
    cutPanel(0, 31.992, -0.193, 0.017, 9.86, new M(0x844f3b, 0.0215), cuts, 0.522);
    B(0, -0.197, 0.013, 0.123, 1.981, 9.851, cement);
    B(0, -0.202, 9.741, 31.986, 1.949, 9.853, cement);
  });
  place(new V(377.414, -133.958, 0), Y.clone(), () => {
    for (let j = -2; j <= 2; j++) {
      let angle = j * 0.132;
      let u = new V(Math.cos(angle), Math.sin(angle), 0),
        c = new V(17.97 * Math.sin(angle), 17.97 * (1 - Math.cos(angle)), 0);
      place(c.clone(), u.clone(), () => {
        // The entrance itself is glazed only once, at the door line.
        if (Math.abs(j) === 2) face(new V(-1.198, -0.171, 0.152), X.scale(2.396), Z.scale(3.933), glazing(shopPane));
        if (Math.abs(j) === 1) {
          const a = j < 0 ? -1.198 : 0.443;
          face(new V(a, -0.171, 0.152), X.scale(0.755), Z.scale(3.933), glazing(shopPane));
        }
        face(new V(-1.198, -0.171, 4.705), X.scale(2.396), Z.scale(3.976), glazing(upperPane));
        B(-1.285, -0.653, 0.13, -1.059, 0.416, 9.616, duplicate(slab));
        B(-1.27, -0.433, 4.063, 1.245, 0.541, 4.788, duplicate(cement));
        B(-1.28, -0.51, 8.646, 1.296, 0.213, 9.571, duplicate(cement));
        B(-1.256, -0.607, 9.39, 1.206, 0.196, 9.705, duplicate(mull));
        for (let i = -1; i <= 1; i++) {
          const base = Math.abs(j) === 2 ? 0.21 : 3.389;
          B(i * 0.714 - 0.027, -0.306, base, i * 0.714 + 0.032, -0.116, 8.662, silver);
        }
        for (let z of [0.239, 2.713, 3.542, 4.746, 5.121, 5.847, 6.578, 7.298, 8.062, 8.64]) {
          if (z < 3 && Math.abs(j) < 2) continue;
          B(-1.192, -0.352, z, 1.22, -0.109, z + 0.073, silver);
        }
        if (j % 2) {
          B(-0.666, 0.454, 6.691, 1.081, 0.488, 8.607, milk);
        }
        if (j == -2) {
          B(-1.198, -0.68, 0.091, -0.987, -0.155, 9.612, duplicate(slab));
        }
      });
    }
    // Each landing continues back to the masonry line at x=374.
    for (const z of [0.163, 4.141, 8.684]) {
      B(-5.916, 0.556, z - 0.163, 5.916, 3.604, z, cement);
      B(-3.63, -0.199, z - 0.143, 3.624, 0.558, z, slab);
    }
    B(-2.875, -1.738, 0.056, 2.878, 0.577, 0.178, slab);
    for (const s of [-1, 1]) {
      B(s * 5.77 - 0.1, 0.638, 0.106, s * 5.77 + 0.1, 3.939, 9.566, spandrel);
      const x = s * 2.845;
      face(new V(x, -1.704, 0.156), Y.scale(1.855), Z.scale(2.738), glazing(shopPane));
      for (let j = 0; j < 3; j++) B(x - 0.039, -1.717 + j * 0.921, 0.168, x + 0.043, -1.631 + j * 0.921, 2.918, silver);
      B(x - 0.051, -1.712, 1.124, x + 0.045, 0.093, 1.265, bronze);
      B(s * 2.96 - 0.134, 1.268, 0.168, s * 2.96 + 0.128, 1.661, 8.836, slab);
      B(s * 2.93 - 1.357, 1.854, 0.182, s * 2.93 + 1.349, 2.678, 1.102, spandrel);
      B(s * 2.93 - 1.382, 1.841, 1.102, s * 2.93 + 1.386, 2.779, 1.179, slab);
      for (const z of [3.932, 8.483]) {
        B(s * 2.418 - 1.562, 1.153, z, s * 2.418 + 1.557, 1.294, z + 0.061, new M(0xffecc1, 1.527));
        emitter(new V(s * 2.417, 1.184, z - 0.078), 5.12, 5.881, 0xffe7c0, 2);
      }
    }
    B(-5.897, 3.151, 0.087, 5.891, 3.292, 8.753, new M(0x786b58, -1.42));
    for (let i = -12; i <= 12; i++)
      B(i * 0.454, 2.987, 4.189, i * 0.454 + 0.114, 3.168, 8.583, new M(0x956847, 0.0218));
    B(-3.356, -2.187, 2.863, 3.348, 0.273, 3.512, new M(0x857164, 0.0214));
    B(-3.416, -2.255, 3.495, 3.411, 0.231, 3.598, duplicate(mull));
    label(
      'McLENNAN PHYSICAL LABORATORIES',
      new V(0, -2.219, 3.204),
      X.clone(),
      6.182,
      0.208,
      0.032,
      new M(0xd3c7ad, 0.269),
    );
    // Four moving leaves (closed) separated by three fixed sidelights.
    const stops = [-2.847, -1.866, -1.304, -0.323, 0.323, 1.304, 1.866, 2.847];
    for (const t of stops) B(t - 0.046, -1.817, 0.158, t + 0.047, -1.638, 2.924, silver);
    for (let j = 0; j < 7; j++) {
      const x = stops[j],
        right = stops[j + 1];
      face(new V(x + 0.042, -1.741, 0.219), X.scale(right - x - 0.084), Z.scale(2.654), glazing(shopPane));
      for (const z of [0.188, 2.708]) B(x, -1.837, z, right, -1.618, z + 0.153, silver);
      if (j % 2) continue;
      B(x + 0.017, -1.837, 1.057, right - 0.012, -1.67, 1.413, mull);
      const a = x + (j > 3 ? 0.14 : 0.817);
      B(a - 0.027, -1.928, 1.046, a + 0.027, -1.823, 1.473, duplicate(silver));
      for (let z of [1.096, 1.457]) {
        B(a - 0.026, -1.921, z, a + 0.026, -1.71, z + 0.045, duplicate(bronze));
      }
      if (j !== 2) continue;
      B(-0.173, -1.77, 1.736, 0.183, -1.746, 2.206, new M(0xd9d9d4, 0.142));
      for (let i = 0; i < 5; i++)
        B(-0.143, -1.779, 1.764 + i * 0.038, 0.154 - i * 0.019, -1.766, 1.778 + i * 0.038, mull);
      rod(new V(0, -1.786, 2.089), new V(0, -1.766, 2.089), 0.073, new M(0x517589), 14);
      for (let u of [-0.161, 0, 0.161]) {
        let c = new V(u, -1.838, 1.574);
        rod(c.clone(), c.sub(Y.scale(0.014)), 0.067, new M(0xede3dc), 16);
        ring(c.sub(Y.scale(0.016)), X.clone(), Z.clone(), 0.066, 0.009, new M(0xaa3224), 16);
        rod(
          c.sub(X.scale(0.047)).sub(Z.scale(0.047)).sub(Y.scale(0.023)),
          c.add(X.scale(0.047)).add(Z.scale(0.047)).sub(Y.scale(0.023)),
          0.009,
          new M(0xb33829),
          5,
        );
      }
    }
    B(2.949, -2.799, 0.139, 3.121, -2.638, 1.194, silver);
    B(2.941, -2.834, 1.183, 3.137, -2.604, 1.267, mull);
    rod(new V(2.864, -2.717, 1.091), new V(2.946, -2.717, 1.091), 0.069, silver, 13);
    for (let x of [-2.171, 0, 2.17]) {
      pole(x, -0.862, 2.724, 2.876, 0.144, new M(0xffe8c5, 1.561), 11);
    }
  });
  group('Lash Miller / sunken garden and fume hood flank');
  place(new V(407.332, -48.595, 0), Y.scale(-1), () => {
    const openings = [];
    for (let j = 0; j < 9; j++) {
      let x = j * 6.29;
      B(x - 0.127, -0.478, 0.131, x + 0.113, 0.265, 19.394, duplicate(slab));
      B(x, -0.424, 0.117, x + 6.279, 0.117, 0.742, duplicate(cement));
      for (let z of [3.415, 6.991, 11.182, 15.212]) {
        let h = z + (z < 4 ? 1.265 : 3.617);
        const opening = [x + 0.077, x + 6.178, z + 0.045, h - 0.055];
        openings.push(opening);
        cutPanel(x, x + 6.253, -0.329, z, h, mull, [opening], 0.352);
        labBay(
          opening[0],
          opening[1],
          -0.371,
          opening[2],
          opening[3],
          1.527,
          4711 + j * 79 + Math.round(z * 412),
          z > 6 && j % 4 === 2 ? 'shelf' : 'desk',
        );
        for (let i = 0; i < 6; i++) {
          let a = x + i * 1.034;
          B(a, -0.527, z, a + 0.054, -0.26, h, duplicate(silver));
          if (z > 9) {
            B(a, -0.83, z, a + 0.047, -0.318, h, new M(0xb2c0c2, 0.361));
          }
        }
        B(x, -0.512, z - 0.052, x + 6.301, -0.231, z + 0.024, duplicate(silver));
        if (z > 9) {
          for (let p of [h - 1.749, h - 0.074]) {
            B(x, -0.617, p, x + 6.301, -0.232, p + 0.088, duplicate(silver));
          }
        }
      }
    }
    cutPanel(0, 56.61, -0.22, 0.125, 19.43, new M(0x795240, 0.0215), openings, 0.592);
    for (const x of [0.005, 56.544]) B(x, -0.217, 0.129, x + 0.062, 1.517, 19.408, cement);
    B(0, -0.744, 18.831, 56.754, 0.067, 19.394, duplicate(mull));
    for (let k = 0; k < 23; k++) {
      let x = 12.24 + k * 1.714;
      for (let side of [0, 1]) {
        let a = side ? -6.437 : -2.961,
          w = side ? 0.683 : 1.421;
        let zinc = new M(0xb6c0c4, 0.579),
          lip = new M(0xd6d8ce, 0.61);
        B(x, a, -0.141, x + 1.714, a + w, -0.041, new M(0x373a3c));
        for (let y of [a, a + w]) {
          B(x, y - 0.018, -0.146, x + 1.714, y + 0.018, 0.161, new M(0x55595a));
          B(x, y - 0.028, 0.14, x + 1.714, y + 0.028, 0.198, duplicate(zinc));
        }
        B(x, a, -0.151, x + 0.046, a + w, 0.181, new M(0x666764));
        B(x, a, 0.176, x + 0.046, a + w, 0.199, duplicate(lip));
        if (k == 22) {
          B(x + 1.681, a, -0.149, x + 1.714, a + w, 0.194, duplicate(zinc));
        }
        for (let i = 1; i < 20; ++i) {
          let t = x + i * 0.0857;
          B(t, a, 0.135, t + 0.014, a + w, 0.188, duplicate(zinc));
          face(new V(t, a, 0.188), new V(0.006, 0, 0.006), Y.scale(w), duplicate(lip));
          face(new V(t + 0.006, a, 0.194), new V(0.008, 0, -0.006), Y.scale(w), duplicate(zinc));
        }
        for (let u = 0.074; u < w; u += 0.122) {
          B(x, a + u, 0.15, x + 1.711, a + u + 0.014, 0.187, duplicate(zinc));
        }
      }
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 7; j++) {
          let u = x + i * 0.4285,
            t = -5.71 + j * 0.39;
          face(
            new V(u, t, 0.174),
            X.scale(0.422),
            Y.scale(0.383),
            new M((j + i + 2 * k) % 7 ? 0xa98879 : 0xa18c7f, 0.0221),
          );
        }
      }
      B(x, -1.537, 0.04, x + 1.714, -0.612, 0.156, new M(0x8b8880, 0.0214));
      B(x, -1.631, 0.196, x + 0.057, -1.562, 1.227, duplicate(silver));
      for (let j = 0; j < 12; j++) {
        let z = 0.275 + j * 0.082;
        B(x, -1.624, z, x + 1.714, -1.582, z + 0.028, duplicate(j == 11 ? silver : mull));
      }
      for (let j = 1; j <= 5; j++) {
        B(x + j * 0.286, -1.646, 0.302, x + j * 0.286 + 0.013, -1.614, 1.156, duplicate(mull));
      }
      B(x, -1.624, 0.19, x + 1.714, -1.281, 0.296, duplicate(silver));
    }
    for (let x of [8.23, 22.13, 37.427, 49.342]) {
      pole(x, -1.632, 0.184, 4.012, 0.042, duplicate(silver), 8);
      B(x - 0.131, -2.579, 3.953, x + 0.128, -1.594, 4.03, duplicate(silver));
      let lens = new V(x, -2.274, 3.909);
      box(lens.sub(new V(0.109, 0.256, 0)), lens.add(new V(0.114, 0.256, 0.054)), new M(0xffefcf, 1.53));
      emitter(lens.sub(Z.scale(0.053)), 11.4, 46, 0xffce91, 1);
    }
  });
  let centre = new V(394.408, -68.781, 0.128);
  pole(centre.x, centre.y, 0.125, 0.232, 4.76, new M(0xbcbcb5, 0.0214), 44);
  for (let i = 0; i < 52; i++) {
    let p = (j, r, z) => {
      return centre.add(polar((j * PI) / 26).scale(r)).add(Z.scale(z));
    };
    let rim = (a, b, u, v, m) => {
      quad(p(i, a, u), p(i + 1, a, u), p(i + 1, b, v), p(i, b, v), m);
    };
    rim(4.823, 4.823, 0, 0.357, duplicate(cement));
    rim(4.823, 4.512, 0.357, 0.364, duplicate(soft));
    rim(4.512, 4.512, 0.364, 0.075, duplicate(slab));
    if (i % 8 == 0) {
      rod(p(i, 4.526, 0.184), p(i, 4.488, 0.184), 0.055, duplicate(bronze), 8);
    }
  }
  B(391.791, -70.847, 0.211, 396.646, -68.144, 0.809, duplicate(slab));
  B(391.649, -70.941, 0.75, 396.802, -68.032, 0.897, duplicate(mull));
  for (let j = 0; j < 9; j++) {
    pole(392.23 + j * 0.49, -69.418, 0.887, 1.012, 0.06, duplicate(bronze), 7);
  }
  for (let k = 0; k < 3; k++) {
    let x = 394.411 + k * 1.491;
    B(390.514, -63.477 + k * 0.46, 0.141, 398.717, -63.947 + k * 0.46, 0.245 + k * 0.094, duplicate(slab));
    B(x, -68.1, 0.23, x + 0.167, -67.98, 0.27, duplicate(black));
  }
}

export function scienceGarden() {
  group('Physics / green cast seats, tree wells, low bollards and fixtures');

  let enamel = new M(0x2f695c, 0.303),
    iron = new M(0x2f3939, 0.223),
    silver = new M(0xb7b8b2, 0.293),
    bark = new M(0x513d2e, 0.0217);
  let bench = (root, v, w) => {
    place(root.clone(), v.clone(), () => {
      let r = w * 0.5;
      for (let s of [-1, 1]) {
        let p = new V(r * s, 0, 0.315);
        ring(p.clone(), Y.clone(), Z.clone(), 0.291, 0.029, duplicate(enamel), 18);
        ring(p.add(Z.scale(0.454)).add(Y.scale(0.113)), Y.clone(), Z.clone(), 0.205, 0.023, duplicate(enamel), 15);
        rod(
          p.sub(Y.scale(0.238)).sub(Z.scale(0.283)),
          p.add(Y.scale(0.219)).add(Z.scale(0.612)),
          0.032,
          duplicate(enamel),
          8,
        );
        B(r * s - 0.065, -0.297, -0.019, r * s + 0.065, 0.291, 0.057, duplicate(iron));
      }
      for (let j = 0; j < 21; j++) {
        let a = (j / 20) * 2.11 - 0.586;
        let q = new V(0, 0.091 + 0.31 * Math.sin(a), 0.759 - 0.344 * Math.cos(a));
        if (j < 3) {
          q.y -= 0.137 - j * 0.041;
        }
        rod(q.sub(X.scale(r)), q.add(X.scale(r)), 0.0154, duplicate(enamel), 6);
      }
      for (let q of [-0.217, 0.257]) {
        rod(new V(-r, q, 0.331), new V(r, q, 0.331), 0.03, duplicate(enamel), 6);
      }
    });
  };
  bench(new V(398.914, -139.376, 0.155), X.scale(-1), 2.72);
  bench(new V(391.924, -124.74, 0.155), X.clone(), 2.577);
  bench(new V(394.063, -168.179, 0.154), Y.clone(), 2.386);
  bench(new V(393.548, -144.274, 0.166), Y.clone(), 2.479);
  bench(new V(383.816, -182.734, 0.155), X.clone(), 2.81);
  for (let x of [392.232, 395.716]) {
    B(x - 0.092, -175.918, 0.17, x + 0.074, -141.456, 0.214, duplicate(soft));
  }
  B(392.289, -175.941, 0.166, 395.721, -141.471, 0.196, duplicate(bark));
  for (let i = 0; i < 5; i++) {
    let y = -170.296 + i * 6.41;
    B(392.549, y, 0.192, 395.48, y + 0.577, 0.217, new M(0xb1a399, 0.0214));
    for (let j = 0; j < 3; j++) {
      B(393.23 + j * 0.97, y - 0.004, 0.211, 393.254 + j * 0.97, y + 0.577, 0.221, duplicate(bark));
    }
    for (let x of [389.103, 395.833]) {
      pole(x, y, 0.206, 0.931, 0.064, duplicate(silver), 9);
      pole(x, y, 0.898, 1.127, 0.072, new M(0xbbc2bb, 1.381), 9);
      for (let h = 0; h < 3; h++) {
        pole(x, y, 0.939 + h * 0.081, 0.967 + h * 0.081, 0.077, duplicate(iron), 9);
      }
    }
  }
  for (let x of [389.281, 391.847]) {
    pole(x, -178.134, 0.161, 1.214, 0.075, duplicate(iron), 9);
    for (let z of [0.212, 0.927, 1.089]) {
      pole(x, -178.134, z, z + 0.057, 0.079, duplicate(silver), 9);
    }
  }
  B(386.041, -176.347, 0.157, 388.125, -176.017, 2.681, new M(0x1e2c44, 0.18));
  for (let [z, t] of [
    [2.327, 'McLennan'],
    [1.848, 'Physics'],
    [1.575, 'Chemistry'],
  ]) {
    label(
      t,
      new V(387.08, -176.377, z),
      X.clone(),
      z > 2 ? 1.62 : 1.063,
      z > 2 ? 0.208 : 0.146,
      0.013,
      new M(0xd9dedb, 0.233),
    );
  }
  B(328.342, -50.353, 0.094, 345.023, -49.917, 0.737, duplicate(soft));
  B(328.32, -50.378, 0.718, 345.077, -49.885, 0.791, duplicate(quarryTrim));
  B(329.994, -51.242, 0.149, 331.878, -50.711, 0.974, new M(0x276a57, 0.277));
  B(329.909, -51.257, 0.493, 331.94, -50.697, 0.567, new M(0xd0bb4e));
  for (let i = 0; i < 12; i++) {
    let a = (i * 2 * PI) / 12;
    let u = new V(Math.cos(a), Math.sin(a), 0),
      p = new V(331.111, -51.048, 0.986).add(u.scale(0.231));
    rod(p.clone(), p.add(Z.scale(0.363)), 0.024, duplicate(silver), 5);
  }
  let d = new Dice(177943);
  for (let x of [340.331, 368.017]) {
    for (let k = 0; k < 19; k++) {
      offcut(
        new V(x + d.sample(-5.741, 4.684), k & 1 ? d.sample(-60.178, -58.634) : d.sample(-49.663, -48.918), 0.1685),
        d.next(),
      );
    }
  }
  for (let i = 0; i < 51; i++) {
    put(new V(d.sample(392.394, 395.549), d.sample(-175.632, -141.656), 0.199), (3441 + (i >>> 0)) >>> 0, Leaf);
  }
}
