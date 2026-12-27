// The two-storey Simcoe infill abuts the Hall at the eastern end of 138632.
// The west elevation module owns the first four bays, including the door.
import { M, block } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { B, face, quad, pole, rod } from '../core/geometry.js';
import { place, Dice } from './design.js';
import { ash, lead, pale, buff, iron, light, skin, sash } from './circle-west-masonry.js';
import { inscription } from '../../chinatown/buildings/dundas-inscriptions.js';
import { polar } from './botany.js';
import { cityscapeRoof } from './context.js';

const brick = new M(0xbfa77e, 0.0215);
const paver = new M(0x888681, 0.0224);

function infillNorth() {
  const start = 584.44,
    width = start - 574.34;
  place(new V(start, -165.71), X.scale(-1), () => {
    const windows = [];
    for (let i = 1; i <= 3; ++i) {
      const x = start - (572.5 + 3.417 * i);
      windows.push(light(x, 1.25, 1.618, 4.596), light(x, 1.318, 6.394, 8.555));
    }
    skin(0, width, 0.041, 12.79, brick, windows);
    for (let i = 0; i < windows.length; ++i)
      sash(windows[i], 138632 + i, undefined, 3, i % 2 ? 4 : 6, 0, buff, i % 2 === 0);
    for (const [z, h, d, paint] of [
      [0.05, 0.702, 0.041, ash],
      [0.687, 0.874, 0.105, buff],
      [0.86, 0.939, 0.114, pale],
      [9.37, 9.506, 0.104, pale],
      [9.491, 10.61, 0.069, buff],
      [10.596, 10.742, 0.17, ash],
      [10.738, 10.914, 0.211, buff],
      [10.909, 11.225, 0.306, lead],
      [11.217, 11.416, 0.394, ash],
      [12.546, 12.738, 0.164, buff],
      [12.725, 12.79, 0.188, lead],
    ])
      B(0, -d, z, width, 0.049, h, paint);
    B(0, 2.438, 0.041, width, 8.691, 12.663, brick);
    B(0, 0.012, 12.642, width, 8.668, 12.768, lead);
    for (const x of [0, width - 0.044]) B(x, 0, 0.04, x + 0.044, 2.538, 12.695, brick);
  });
}

function infillSouth() {
  // The offset brick wall to the west of the small single light is visible
  // across Galbraith Road. Its rear face disappears into the drum.
  B(574.34, -212.57, 0.039, 575.72, -201.016, 12.653, brick);
  B(575.67, -212.571, 0.039, 578.12, -212.24, 12.653, brick);
  B(574.34, -212.607, 0.042, 578.133, -208.737, 1.08, buff);
  B(574.34, -212.674, 1.045, 578.191, -208.747, 1.206, ash);
  B(574.34, -212.682, 12.607, 578.176, -200.896, 12.787, lead);
  B(574.34, -208.736, 0.023, 584.42, -200.93, 12.566, brick);
  B(574.34, -208.824, 12.491, 584.476, -200.923, 12.712, lead);
  place(new V(577.784, -210.967), Y, () => {
    for (let i = 0; i < 2; i++) {
      const z = i ? 7.763 : 4.216;
      // The window return sits over a recessed slit in the masonry strip.
      const w = light(0, 1.104, z, z + 1.876);
      skin(-1.604, 2.291, z - 0.451, z + 2.399, brick, [w], -0.327);
      sash(w, 1804 + i, undefined, 3, 4, -0.327);
    }
    for (const [a, b] of [
      [0.979, 3.774],
      [6.613, 7.327],
      [10.142, 12.654],
    ])
      B(-1.604, -0.327, a, 2.291, 0.085, b, brick);
    B(-1.692, -0.411, 12.588, 2.361, 0.053, 12.787, lead);
  });
}

export function hallJunction() {
  infillNorth();
  infillSouth();
  cityscapeRoof(westernWall(), 19.508, bitumen);
  serviceWalk();
  // The square stack sits outside the western rolled eave beside the
  // glazed roof on Simcoe.
  place(new V(570.517, -197.984), X, () => {
    const soot = new M(0x716c60, 0.0215);
    B(-0.762, -1.366, 12.737, 0.762, 1.366, 23.241, soot);
    for (const [z, r, h, m] of [
      [12.718, 0.094, 0.51, ash],
      [22.798, 0.082, 0.209, buff],
      [23.154, 0.146, 0.222, ash],
    ]) {
      B(-0.762 - r, -1.366 - r, z, 0.762 + r, 1.366 + r, z + h, m);
    }
    for (const s of [-1, 1]) {
      B(-0.395, s * 0.613 - 0.376, 23.36, 0.395, s * 0.613 + 0.376, 23.522, iron);
      B(-0.319, s * 0.613 - 0.319, 23.506, 0.319, s * 0.613 + 0.319, 23.531, lead);
    }
  });
}

// Short steel seats and planted pockets at the foot of the south return.
function seat(x, y) {
  block(x - 1.083, y - 0.32, x + 1.083, y + 0.316);
  place(new V(x, y, 0.17), X, () => {
    for (const s of [-1, 1]) {
      const a = 0.927 * s;
      for (const b of [-0.224, 0.221]) {
        pole(a, b, -0.021, 0.441, 0.029, iron, 7);
        B(a - 0.052, b - 0.06, -0.016, a + 0.052, b + 0.06, 0.023, lead);
        rod(new V(a, b, 0.45), new V(a, b * 0.85, 0.624), 0.023, iron, 7);
      }
      rod(new V(a, -0.18, 0.624), new V(a, 0.18, 0.624), 0.026, iron, 7);
      B(a - 0.047, -0.297, 0.336, a + 0.047, 0.295, 0.4, iron);
    }
    for (let j = 0; j < 29; ++j) {
      const a = -1.053 + j * 0.074;
      B(a, -0.286, 0.391, a + 0.053, 0.193, 0.428, lead);
      const start = new V(a, 0.173, 0.386),
        w = X.scale(0.053),
        h = new V(0, 0.133, 0.47);
      face(start, w, h, iron);
      face(start.add(w).add(Y.scale(0.017)), w.scale(-1), h, lead);
    }
    for (const p of [
      [-0.266, 0.389],
      [0.163, 0.399],
      [0.306, 0.873],
    ])
      rod(new V(-1.112, ...p), new V(1.112, ...p), 0.027, iron, 7);
  });
}

function shrub(x, y, size, seed, purple) {
  const p = new V(x, y, 0.152);
  const d = new Dice(seed);
  const wood = new M(0x483d34, 0.0218);
  for (let i = 0; i < 13; ++i) {
    const n = polar(i * 2.412);
    const q = p.add(n.scale(size * d.sample(0.08, 0.63))).add(Z.scale(size * d.sample(0.351, 1.198)));
    rod(p, q, 0.019 * size, wood, 4, 0.007);
    for (let j = 0; j < 29; ++j) {
      const u = polar(j * 2.162);
      const k = q.add(u.scale(size * d.sample(0.04, 0.361))).add(Z.scale(size * d.sample(-0.28, 0.242)));
      const w = Z.cross(u).scale(size * d.sample(0.061, 0.145));
      const v = u.scale(size * 0.208).add(Z.scale(d.sample(-0.039, 0.166)));
      const leaf = new M(
        d.tint(
          purple ? d.pick([0x593933, 0x47333a, 0x503f37, 0x3d3927]) : d.pick([0x4b672f, 0x394f27, 0x536e36]),
          0.253,
        ),
        -0.76,
      );
      quad(k, k.add(v).sub(w), k.add(v.scale(1.71)), k.add(v).add(w), leaf);
    }
  }
}

function sign(x, y, axis) {
  block(x - 0.326, y - 0.24, x + 0.326, y + 0.24);
  place(new V(x, y), axis, () => {
    const ink = new M(0x17366b, 0.225),
      paper = new M(0xf5f2e8, 0.215);
    B(-0.635, -0.076, 0.194, 0.635, 0.118, 1.498, ink);
    B(-0.621, -0.086, 0.184, 0.621, 0.138, 0.336, iron);
    B(-0.571, -0.086, 1.107, 0.574, -0.078, 1.121, paper);
    inscription('CONVOCATION HALL', -0.548, -0.089, 0.793, 1.096, 0.109, paper);
    inscription('31 KINGS COLLEGE CIRCLE', -0.526, -0.089, 0.599, 1.05, 0.062, paper);
    for (let i = 0; i < 4; i++) {
      const a = -0.537 + 0.032 * i;
      B(a, -0.087, 1.186, a + 0.02, -0.079, 1.368 + 0.023 * (i % 2), paper);
    }
    B(-0.54, -0.086, 1.176, -0.404, -0.078, 1.204, paper);
  });
}

export function hallForecourt() {
  // Grey paving stops short of the Galbraith curb and the two planted beds.
  B(574.284, -218.186, 0.088, 586.196, -214.159, 0.165, paver);
  B(574.284, -215.151, 0.091, 579.186, -212.522, 0.163, paver);
  B(579.06, -214.192, 0.124, 584.624, -213.927, 0.202, ash);
  for (const x of [580.57, 583.21]) seat(x, -215.264);
  shrub(579.782, -212.529, 1.374, 221, true);
  shrub(583.225, -212.191, 1.494, 331, true);
  shrub(581.434, -212.795, 0.79, 288, false);
  for (let i = 0; i < 6; i++) shrub(575.59 + i * 1.215, -164.759, 0.713, 419 + i, false);
  sign(582.921, -163.227, X.scale(-1));
  sign(616.137, -194.548, Y);
}

// At the back the circular plan gives way to three flat wall planes.
// In the city massing these are the short, orthogonal segments of 138629.
// The high roof covers the brick turn, not the full Simcoe light-well.
const bitumen = new M(0x726f69, 0.0214);
const zinc = new M(0x9a9c98, 0.296);
const rubbed = new M(0x666460, 0.243);

function westernWall() {
  const x = 590.22;
  const y = -189.55;
  const corners = [];
  const sweep = (from, to) => {
    for (let j = 0; j <= 16; j++) {
      const t = from + ((to - from) * j) / 16;
      corners.push(new V(x + 20.23 * Math.cos(t), y + 20.23 * Math.sin(t)));
    }
  };
  sweep(Math.PI / 2, 2.213);
  corners.push(
    new V(577.99, -174.42),
    new V(574.32, -174.48),
    new V(574.39, -181.21),
    new V(570.21, -181.06),
    new V(570.32, -198.72),
    new V(574.58, -198.8),
    new V(574.66, -205.69),
    new V(578.37, -205.75),
  );
  sweep(4.098, 1.5 * Math.PI);
  const wall = new M(0x9e8a6e, 0.0215);
  for (let i = 0; i + 1 < corners.length; i++) {
    const p = corners[i],
      q = corners[i + 1];
    const low = i < 17 || i >= 24 ? 0.031 : 12.746;
    const axis = q.sub(p);
    const reach = axis.unit().cross(Z);
    face(p.add(Z.scale(low)), axis, Z.scale(19.506 - low), wall);
    for (const [z, h, d, material] of [
      [19.294, 19.393, 0.071, rubbed],
      [19.392, 19.549, 0.11, lead],
    ]) {
      const r = p.add(reach.scale(d)).add(Z.scale(z));
      face(r, axis, Z.scale(h - z), material);
      face(r.add(Z.scale(h - z)), axis, reach.scale(-d - 0.103), zinc);
      face(r, reach.scale(-d - 0.106), axis, lead);
    }
  }
  // A broad rear wall with a pair of smaller side returns. The roof
  // access door, vents and pipe runs follow the ERA rooftop photograph.
  place(new V(570.21, -181.06), new V(0.11, -17.66).unit(), () => {
    const door = new M(0x514039, 0.215);
    B(1.702, -0.063, 12.771, 3.149, 0.016, 15.618, door);
    B(1.746, -0.086, 12.821, 3.109, -0.052, 15.546, new M(0x674e3d, 0.214));
    for (let i = 0; i < 9; ++i) {
      const u = 1.883 + i * 0.137;
      B(u, -0.093, 12.873, u + 0.011, -0.08, 15.499, door);
    }
    B(1.581, -0.294, 15.589, 3.265, 0.076, 15.706, zinc);
    B(1.641, -0.53, 12.767, 3.23, -0.053, 12.883, ash);
    B(1.824, -0.118, 13.71, 1.906, -0.085, 13.983, iron);
    rod(new V(1.868, -0.113, 13.84), new V(1.868, -0.233, 13.84), 0.035, zinc, 6);
    for (const [x0, w, z] of [
      [4.74, 1.365, 14.543],
      [15.857, 1.178, 13.388],
    ]) {
      B(x0, -0.059, z, x0 + w, 0.029, z + 0.865, iron);
      for (let i = 0; i < 7; i++) {
        const p = new V(x0 + 0.019, -0.174, z + 0.063 + i * 0.112);
        face(p, X.scale(w - 0.038), new V(0, 0.105, 0.068), zinc);
      }
      B(x0 - 0.067, -0.203, z + 0.844, x0 + w + 0.067, 0.016, z + 0.93, zinc);
    }
    for (const u of [0.438, 7.007, 13.829, 17.336]) {
      pole(u, -0.145, 12.831, 19.358, 0.079, lead, 7);
      for (let k = 0; k < 5; ++k) B(u - 0.104, -0.238, 13.128 + k * 1.393, u + 0.104, 0.019, 13.169 + k * 1.393, zinc);
      B(u - 0.172, -0.249, 19.039, u + 0.172, 0.089, 19.368, lead);
    }
    // Duct jacket alongside, and set back from, the square flue.
    B(8.861, -0.346, 15.894, 13.701, -0.091, 19.381, iron);
    for (let j = 0; j < 6; ++j) {
      const u = 8.881 + 0.803 * j;
      B(u, -0.362, 15.907, u + 0.781, -0.254, 19.336, j % 2 ? rubbed : lead);
    }
    for (const u of [9.193, 13.02]) {
      B(u, -0.196, 13.134, u + 0.071, 0.015, 15.933, zinc);
      B(u, -0.476, 15.756, u + 0.071, 0.014, 15.913, lead);
    }
  });
  return corners;
}

function serviceWalk() {
  // Rectangular return at the 1947 addition. Two flights lead from the
  // existing low Simcoe surface to the roof door and its pipe platform.
  B(574.288, -205.727, 12.646, 577.84, -174.29, 12.775, bitumen);
  for (const [x, y0, y1] of [
    [569.244, -204.3, -185.205],
    [567.683, -200.341, -174.654],
  ]) {
    for (const dx of [-0.159, 0.159]) {
      rod(new V(x + dx, y0, 13.363), new V(x + dx, y1, 13.363), 0.121, zinc, 8);
      for (const y of [y0, y1]) {
        rod(new V(x + dx, y, 13.363), new V(x + dx, y, 12.778), 0.121, zinc, 8);
        pole(x + dx, y, 12.826, 12.922, 0.154, lead, 8);
      }
    }
    for (const y of [y0, y1]) B(x - 0.381, y - 0.199, 12.769, x + 0.38, y + 0.199, 12.864, rubbed);
    const count = Math.ceil((y1 - y0) / 1.972);
    for (let i = 0; i < count; ++i) {
      const y = y0 + (i * (y1 - y0)) / count;
      B(x - 0.351, y, 12.771, x + 0.351, y + 0.094, 13.258, lead);
      B(x - 0.316, y + 0.005, 13.413, x + 0.316, y + 0.072, 13.506, rubbed);
    }
  }
  // The larger silver return wraps around the end of the wall facing
  // Galbraith Road. Separate seam strips describe the fitted elbows.
  for (const [x0, y0, x1, y1] of [
    [570.069, -202.873, 574.647, -202.087],
    [570.069, -207.665, 570.882, -202.873],
  ]) {
    B(x0, y0, 13.282, x1, y1, 14.063, zinc);
    const alongX = x1 - x0 > y1 - y0;
    for (let j = 0; j < 4; ++j) {
      const u = j * 1.125;
      const a = alongX ? x0 + u : x0,
        b = alongX ? y0 : y0 + u;
      const c = alongX ? a + 0.087 : x1,
        d = alongX ? y1 : b + 0.087;
      B(a - 0.009, b - 0.009, 13.232, c + 0.009, d + 0.009, 14.087, rubbed);
      B(a, b, 12.768, c, d, 13.271, lead);
    }
  }
  B(570.069, -207.665, 12.773, 570.882, -206.771, 13.345, zinc);
  B(569.871, -207.825, 12.765, 571.069, -206.602, 12.963, lead);
  // Masonry at the base of the flue is protected by an upstand, with
  // the horizontal collector sitting just below the cap of the wall.
  B(569.57, -199.463, 19.341, 571.481, -196.519, 19.654, lead);
  B(569.694, -199.413, 19.615, 571.343, -196.568, 19.84, rubbed);
  B(570.46, -196.721, 19.486, 571.222, -191.938, 19.804, rubbed);
  for (let j = 0; j < 7; j++) {
    const y = -196.63 + j * 0.664;
    B(570.433, y, 19.529, 571.255, y + 0.048, 19.836, zinc);
  }
  // A short stair over the insulated pipework, aligned with the door.
  for (let i = 0; i < 5; ++i) {
    const x = 565.117 + i * 0.304,
      z = 12.79 + 0.172 * (i + 1);
    for (const side of [-1, 1]) {
      const x0 = side === 1 ? x : 1135.54 - x - 0.317;
      B(x0, -184.081, z - 0.068, x0 + 0.317, -182.837, z, zinc);
    }
  }
  B(566.622, -184.081, 13.541, 568.932, -182.837, 13.654, rubbed);
  for (const y of [-184.023, -182.898]) {
    for (const x of [565.27, 566.738, 568.805, 570.254])
      pole(x, y, 12.765, x > 566 && x < 569 ? 14.661 : 13.977, 0.038, iron, 6);
    for (const dz of [0, -0.538, -1.039]) {
      const points = [
        [565.27, 13.972],
        [566.738, 14.66],
        [568.805, 14.66],
        [570.254, 13.972],
      ];
      for (let j = 1; j < points.length; ++j) {
        const p = (i) => new V(points[i][0], y, points[i][1] + dz);
        rod(p(j - 1), p(j), 0.036, iron, 6);
      }
    }
  }
}
