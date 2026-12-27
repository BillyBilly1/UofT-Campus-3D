import { eastOrders, flue } from './college-court-stone.js';
import { sashHood, conductor } from './college-cloister.js';
import { laidlawRoof, chimneyHead } from './college-roofs.js';
import { colouredLight } from './circle-north-glass.js';
import { senateGarden } from './circle-north-senate.js';
import { senateAxis, senateLanding, octLanding } from '../../../simulation/campus/circle-north.js';
// The Senate entrance, octagonal stair and masonry of the long ranges.
// Upper profiles and the west arch follow images 2 and 6-7 of the ERA
// record. The two façades have independent openings and actual reveals.
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { X, Z } from '../../../simulation/campus/coordinates.js';
import { B, quad, rod, pole } from '../core/geometry.js';
import { place } from './design.js';
import { polar, tri } from './botany.js';
import { finial, quarryGable, quarryHip, quarryWindow } from './trail-stone.js';
import {
  masonry,
  arch,
  windowBay,
  shaft,
  sill,
  corbels,
  stripes,
  roofStrip,
  stone,
  salt,
  shadow,
  soot,
  honey,
  cream,
  lead,
  iron,
  slate,
} from './circle-north-stone.js';
import { quadrangle, splitWall } from './circle-north-yard.js';
import { croft } from './circle-north-croft.js';
const pi = Math.PI,
  both = [-1, 1];
const oak = new M(0x714425, 0.0218);

function wall(w, holes, seed, tone = 0x575352, passage = null) {
  if (passage !== null) {
    splitWall(-0.044, w + 0.034, 1.063, 1.412, 14.226, passage);
    sill(-0.041, passage - 1.655, 0.716);
    sill(passage + 1.655, w + 0.044, 0.716);
    masonry(-0.028, w + 0.031, 0, 0.019, 14.203, [...holes, [passage, 0, 2.884, 1.651, 1.587]], seed, tone, 0.246);
  } else {
    B(-0.044, 1.063, 0.007, w + 0.034, 1.412, 14.226, shadow);
    masonry(-0.028, w + 0.031, 0, 0.019, 14.203, holes, seed, tone, 0.278);
    sill(-0.041, w + 0.044, 0.716);
  }
  for (const x of [0, w]) B(x - 0.037, -0.029, 0.031, x + 0.033, 1.148, 14.213, stone);
  for (const [i, row] of holes.entries()) {
    if (row[5] === 'leaded') {
      const west = passage !== null;
      place(new V(0, west ? -0.221 : 0), X, () => {
        windowBay(row, seed + i, west ? 1.136 : 0.981);
        colouredLight(row, west);
      });
    } else windowBay(row, seed + i, 0.981);
  }
  for (const z of [tone === 0x90816d ? 5.363 : seed === 104509 ? 6.418 : 7.637, 14.062])
    sill(-0.041, w + 0.044, z, 0.236);
  corbels(0.081, w - 0.083, 13.481, 13.481, Math.round(w / 0.685), salt, 0.168);
}

// The east portal is framed by a dark relieving arch. The iron
// fastenings and fanlight are inferred from the recessed entrance.
function senateFrame(x, y, z, r, base) {
  const bronze = new M(0x927554, 0.421);
  const fan = new M(0x57402d, 0.326);
  const lining = new M(0xb6a181, 0.0212);
  const p = (a, d, v) => new V(x + d * Math.cos(a), v, z + 0.963 * d * Math.sin(a));
  B(x - r, y - 0.138, z - 0.058, x + r, y - 0.061, z + 0.063, fan);
  for (let j = 1; j < 12; j++) {
    const a = (j * pi) / 12;
    rod(p(a, 0.286, y - 0.114), p(a, r - 0.056, y - 0.114), 0.017, fan, 5);
  }
  for (const d of [0.294, 0.814, 1.282]) {
    arch(x, y - 0.143, z, d, 0.963 * d, 0.043, 0.048, fan, 20);
  }
  for (let i = 0; i < 29; i++) {
    const a = ((i + 0.053) * pi) / 29,
      b = ((i + 0.94) * pi) / 29;
    const mat = i === 14 ? cream : i % 3 === 0 ? salt : shadow;
    quad(p(a, 2.063, -0.855), p(a, 2.266, -0.862), p(b, 2.266, -0.862), p(b, 2.063, -0.855), mat);
    const u = p((a + b) * 0.5, 1.806, -0.702);
    rod(u, u.add(new V(0, -0.079, 0.009)), 0.057, lining, 6, 0.025);
  }
  for (const s of both) {
    const a = x + s * 2.207;
    for (let i = 0; i < 10; i++) {
      const h = base + ((z - base) * i) / 10;
      B(
        a - 0.116,
        -0.697,
        h,
        a + 0.117,
        -0.004,
        h + (z - base) / 10 - 0.014,
        i === 0 ? lining : i % 4 ? stone : shadow,
      );
    }
    B(a - 0.161, -0.761, z - 0.152, a + 0.161, -0.012, z + 0.041, salt);
    for (const h of [base + 0.538, z - 0.516]) {
      for (let k = 0; k < 6; k++) {
        const u = x + s * (0.321 + k * 0.183);
        rod(new V(u, y - 0.156, h), new V(u, y - 0.188, h), 0.018, bronze, 6);
      }
      for (const v of [-1, 1]) {
        const pos = (t) => {
          const rad = 0.159 * (1 - 0.814 * t);
          return new V(
            x + s * (0.864 + rad * Math.sin(t * pi * 2.33)),
            y - 0.164,
            h + v * (0.159 - rad * Math.cos(t * pi * 2.33)),
          );
        };
        for (let i = 0; i < 17; i++) rod(pos(i / 17), pos((i + 1) / 17), 0.013, iron, 5);
      }
    }
    B(x + s * 0.068, y - 0.151, base + 0.969, x + s * 0.209, y - 0.113, base + 1.282, iron);
    for (const h of [base + 0.999, base + 1.254]) {
      rod(new V(x + s * 0.147, y - 0.144, h), new V(x + s * 0.147, y - 0.186, h), 0.018, bronze, 6);
    }
    const axis = x + s * 1.461;
    for (let i = 0; i < 3; i++) {
      const pt = (t) =>
        new V(
          axis + 0.122 * Math.cos(4 * pi * t + (2 * pi * i) / 3),
          -0.412 + 0.122 * Math.sin(4 * pi * t + (2 * pi * i) / 3),
          base + 0.226 + (z - base - 0.493) * t,
        );
      for (let j = 0; j < 32; j++) rod(pt(j / 32), pt((j + 1) / 32), 0.031, lining, 5);
    }
  }
}

function portal(x, base, east) {
  const r = east ? 1.386 : 1.649;
  const head = east ? 3.816 : 2.884;
  const y = -0.216;
  if (east) {
    senateFrame(x, y, head, r, base);
    B(x - r, y - 0.024, base, x + r, 0.002, head, soot);
    for (let i = 0; i < 12; i++) {
      const a = x - r + 0.102 + (i * (2 * r - 0.204)) / 12;
      B(a, y - 0.068, base + 0.047, a + (2 * r - 0.204) / 12 - 0.007, y - 0.027, head - 0.077, oak);
    }
    for (const s of both) {
      B(x + s * 0.028, y - 0.121, base + 0.042, x + s * 0.074, y - 0.03, head - 0.034, shadow);
      for (const z of [base + 0.538, head - 0.516]) {
        const a = new V(x + s * 0.274, y - 0.121, z),
          b = new V(x + s * (r - 0.048), y - 0.121, z);
        rod(a, b, 0.043, iron, 6);
      }
      rod(
        new V(x + s * 0.131, y - 0.12, base + 1.153),
        new V(x + s * 0.131, y - 0.211, base + 1.153),
        0.043,
        honey,
        6,
        0.078,
      );
    }
  }
  for (let i = 0; i < 3; i++) {
    const u = r + i * 0.252,
      v = y - 0.196 - i * 0.139;
    for (const s of both) shaft(x + s * (u + 0.089), v, base, head, 0.119, i === 1 ? honey : cream);
    arch(x, v - 0.127, head, u, u * 0.961, 0.258, 0.673, i === 2 ? stone : cream, 19);
  }
  if (east)
    for (let i = 0; i < 18; i++) {
      const pt = (k) => new V(x + r * Math.cos((k * pi) / 18), y - 0.083, head + r * 0.965 * Math.sin((k * pi) / 18));
      tri(new V(x, y - 0.083, head), pt(i), pt(i + 1), soot);
    }
  if (east) B(x - r - 0.812, y - 0.663, base - 0.141, x + r + 0.811, 0.034, base, salt);
}

function eastRange(w, north) {
  const openings = [];
  if (north) {
    for (const [x, n] of [
      [2.237, 2],
      [6.304, 1],
      [10.171, 1],
      [14.156, 1],
      [18.187, 1],
      [23.726, 3],
    ]) {
      for (let j = 0; j < n; j++) {
        const u = x + (j - (n - 1) / 2) * 2.114;
        openings.push([u, 8.855, 11.419, 0.721, 0.833, 'grand']);
        if (n > 1) openings.push([u, 3.165, 5.463, 0.714, n === 3 ? 0.281 : 0.724, 'plain']);
      }
    }
    for (const x of [5.921, 10.117, 13.341, 15.578, 18.113]) openings.push([x, 3.145, 5.485, 0.683, 0.736, 'grand']);
  } else {
    for (const [x, n] of [
      [4.145, 3],
      [10.935, 2],
      [15.716, 2],
      [20.035, 1],
      [23.671, 2],
    ]) {
      for (let j = 0; j < n; j++) {
        const u = x + (j - (n - 1) / 2) * 1.794;
        openings.push([u, 8.681, 11.064, 0.624, 0.722, 'grand']);
        openings.push([u, 2.975, 5.156, 0.621, n === 3 ? 0.218 : 0.599, 'plain']);
      }
    }
  }
  for (const x of north ? [5.962, 10.133, 14.12, 18.216, 21.68, 25.82] : [3.731, 8.6, 13.071, 16.144, 20.181, 24.41]) {
    openings.push([x, 1.102, 1.614, 0.573, 0.237, 'grid']);
  }
  wall(w, openings, north ? 171659 : 171686);
  eastOrders(openings);
  sill(0, w, 2.452);
  if (!north) {
    quarryGable(4.016, -0.21, 8.011, 6.99, 14.145, 17.994, stone);
    for (let j = -1; j < 2; j++)
      quarryWindow(4.016 + j * 1.122, -0.273, 14.394, 14.974 + (j === 0 ? 0.661 : 0), 0.348, 0.414, 0.121);
  }
  for (const x of north ? [4.448, 20.203] : [8.241, 18.269]) {
    B(x - 0.347, -0.441, 0.116, x + 0.347, 0.089, 7.184, stone);
    masonry(x - 0.347, x + 0.347, -0.446, 0.159, 7.144, [], 5295 + Math.floor(x), 0x464344);
    B(x - 0.414, -0.468, 6.566, x + 0.411, 0.009, 6.841, salt);
    const left = new V(x - 0.374, -0.489, 7.014);
    const v = X.scale(0.749),
      up = new V(0, 0.559, 0.576);
    quad(left, left.add(v), left.add(v).add(up), left.add(up), lead);
    pole(x + 0.446, -0.094, 0.413, 14.172, 0.064, lead, 7);
    if (!north) {
      B(x - 0.429, -0.201, 10.233, x + 0.431, 0.728, 17.954, stone);
      B(x - 0.516, -0.241, 17.836, x + 0.484, 0.813, 18.101, shadow);
      flue(x);
    }
  }
}

function eastStairTower() {
  const x = 685.822,
    y = 15.743,
    r = 3.193;
  const wallTop = 19.826;
  pole(x, y, 0.027, wallTop, r, stone, 16);
  for (let j = 0; j < 8; j++) {
    const u = polar((pi * j) / 4),
      normal = u.cross(Z);
    place(new V(x, y, 0).add(normal.scale(r + 0.121)), u, () => {
      const w = (r + 0.121) * Math.tan(pi / 8);
      masonry(-w, w, 0, 0.054, wallTop, [], 32199 + j, 0x514c4b, 0.242);
      for (const z of [1.055, 7.639, 15.334, 19.461]) sill(-w - 0.081, w + 0.076, z, 0.123);
      for (const s of both) {
        quarryWindow(s * 0.501, -0.042, 16.032, 17.225, 0.256, 0.328, 0.142);
      }
      shaft(0, -0.281, 15.987, 17.224, 0.092, cream);
      corbels(-w, w, 18.951, 18.951, 6, honey, 0.186);
      if (j === 4) {
        // The north door follows node 703096144. Its long approach
        // turns at the foot of the wall, facing the lawn.
        const dx = -0.295;
        B(dx - 0.724, -0.056, octLanding, dx + 0.721, 0.051, 3.142, shadow);
        for (let i = 0; i < 11; i++) {
          const u = dx - 0.676 + i * 0.123;
          B(u, -0.106, octLanding + 0.026, u + 0.117, -0.051, 3.077, oak);
        }
        B(dx - 0.523, -0.126, 1.825, dx + 0.526, -0.093, 2.922, soot);
        for (let x = -1; x <= 1; x++)
          B(dx + x * 0.259 - 0.015, -0.15, 1.806, dx + x * 0.259 + 0.015, -0.123, 2.925, oak);
        for (const z of [1.792, 2.313, 2.871]) B(dx - 0.541, -0.161, z, dx + 0.538, -0.104, z + 0.057, oak);
        for (const s of both) shaft(dx + 0.741 * s, -0.196, octLanding, 3.077, 0.082, salt);
        arch(dx, -0.234, 3.051, 0.72, 0.256, 0.175, 0.269, honey);
        B(dx + 0.352, -0.177, 1.548, dx + 0.517, -0.093, 1.796, iron);
        rod(new V(dx + 0.434, -0.171, 1.673), new V(dx + 0.434, -0.248, 1.673), 0.046, honey, 7, 0.075);
      }
      if (j === 1 || j === 2 || j === 3) {
        const z = 9.669 + (j - 1) * 1.009;
        quarryWindow(0, -0.03, z, z + 1.061, 0.318, 0.129, 0.125);
      }
      stripes(
        new V(-w - 0.126, -0.298, wallTop),
        new V(w + 0.126, -0.298, wallTop),
        new V(0.021, r + 0.121, 27.315),
        new V(-0.021, r + 0.121, 27.315),
        32,
        false,
      );
    });
  }
  place(new V(x, y, 0), polar(pi / 8), () => pole(0, 0, wallTop - 0.117, wallTop + 0.034, r + 0.685, lead, 8));
  finial(x, y, 27.301, 1.854);
}

function senateTower() {
  const p = new V(680.71, 48.948, 0);
  B(p.x - 3.36, p.y - 3.61, 0.162, p.x + 3.363, p.y + 3.613, 23.796, stone);
  for (let i = 0; i < 4; i++) {
    const u = polar((i * pi) / 2);
    const depth = i % 2 ? 3.421 : 3.678;
    const width = i % 2 ? 3.678 : 3.421;
    place(p.add(u.cross(Z).scale(depth)), u, () => {
      const low = i === 1 || i === 2 ? 0.07 : 13.37;
      masonry(-width - 0.031, width + 0.031, 0, low, 23.857, [], 49091 + i, 0x575251);
      corbels(-width + 0.04, width - 0.04, 23.16, 23.16, 11, honey, 0.168);
      for (const z of i === 1 ? [0.781, 7.576, 18.764, 23.674] : [18.764, 23.674])
        sill(-width - 0.046, width + 0.046, z);
      for (let j = -1; j < 2; j++) {
        const x = j * 1.241;
        arch(x, -0.247, 21.724, 0.493, 0.581, 0.134, 0.312, cream);
        B(x - 0.461, -0.094, 19.813, x + 0.461, 0.039, 21.818, soot);
        for (let k = 0; k < 9; k++)
          B(x - 0.455, -0.165, 19.967 + k * 0.213, x + 0.456, -0.071, 20.044 + k * 0.213, salt);
        for (const s of both) shaft(x + s * 0.542, -0.207, 20.391, 21.705, 0.087, honey);
      }
      for (const z of i === 1 ? [9.843, 15.301] : [15.301]) quarryWindow(0, -0.038, z, z + 1.643, 0.419, 0.512, 0.174);
      if (i === 1) {
        portal(senateAxis - p.y, senateLanding, true);
        masonry(-3.489, -2.439, -0.045, 0.084, 7.383, [], 78932, 0x464347, 0.242, 0x827667);
        masonry(2.891, 3.486, -0.079, 0.084, 7.352, [], 78731, 0x464347, 0.242, 0x827667);
      }
      stripes(
        new V(-width - 0.326, -0.326, 23.818),
        new V(width + 0.326, -0.326, 23.818),
        new V(0.021, depth, 32.46),
        new V(-0.021, depth, 32.46),
        36,
        false,
      );
    });
  }
  // Semicircular projection tucked into the north return of the senate door.
  const c = new V(681.581, 54.445, 0);
  pole(c.x, c.y, 0.029, 6.751, 2.193, stone, 14);
  const w = 2.241 * Math.tan(pi / 14);
  for (let j = 0; j < 14; j++) {
    const u = polar(((j - 3) * pi) / 7 + pi / 2);
    place(c.add(u.cross(Z).scale(2.241)), u, () => {
      if (j < 7) {
        masonry(-w - 0.003, w + 0.003, 0, 0.039, 6.712, [], 3376 + j, 0x70665b, 0.219, 0x9f9587);
        if (j % 2 === 1) quarryWindow(0, -0.067, 3.012, 4.279, 0.351, 0.496, 0.112, false, 1);
        corbels(-w, w, 5.948, 5.948, 3, honey, 0.142);
        for (const z of [2.343, 6.318]) sill(-w - 0.023, w + 0.023, z, 0.117);
      }
      stripes(
        new V(-w - 0.066, -0.283, 6.668),
        new V(w + 0.066, -0.283, 6.668),
        new V(0.004, 2.241, 9.341),
        new V(-0.004, 2.241, 9.341),
        15,
        false,
      );
    });
  }
  pole(c.x, c.y, 6.558, 6.712, 2.552, lead, 14);
  finial(c.x, c.y, 9.335, 0.683);
  finial(p.x, p.y, 32.442, 1.383);
}

function westRange(w, north) {
  const openings = [];
  const stations = north ? [2.203, 6.236, 10.109] : [1.724, 5.327, 9.531, 13.483, 17.438, 21.012, 29.637];
  for (const x of stations) {
    openings.push([x, 6.065, 8.065, 0.729, 0.811, 'grid']);
    openings.push([x, 1.79, 3.815, 0.656, 0.322, 'grid']);
    openings.push([x, 11.172, 12.521, 0.579, 0.292, 'grid']);
  }
  const staircase = [25.54, 6.19, 8.015, 0.554, 0.569, 'leaded'];
  if (!north) openings.push(staircase);
  wall(w, openings, north ? 402343 : 402332, 0x90816d, north ? null : 25.54);
  for (const x of north ? [4.13, 8.154] : [3.62, 11.55, 19.33, 27.945]) conductor(x, 14.21);
  for (const x of stations) {
    B(x - 1.032, -0.166, 13.011, x + 1.045, 0.573, 14.271, salt);
    masonry(x - 1.021, x + 1.034, -0.17, 13.071, 14.183, [], 17453 + Math.floor(x), 0x8e816a, 0.188);
    sashHood(x, 6.065, 8.065, 0.729);
    sashHood(x, 11.172, 12.521, 0.579, true);
    for (const s of both) B(x + s * 0.867, -0.184, 10.791, x + s * 0.976, 0.19, 14.265, salt);
  }
  if (!north) {
    const x = 25.54;
    for (const s of both) B(x + s * 2.172, -0.181, 0.11, x + s * 2.271, 0.036, 14.205, salt);
    masonry(
      x - 2.167,
      x + 2.176,
      -0.176,
      0.143,
      14.13,
      [[x, 0, 2.884, 1.651, 1.587], staircase],
      5417,
      0x897962,
      0.222,
    );
    portal(x, 0.172, false);
    quarryGable(x, -0.243, 5.441, 5.478, 14.094, 16.888, salt);
    quarryWindow(x, -0.233, 10.422, 12.247, 0.509, 0.45, 0.217, false, 1);
    B(x - 0.286, -0.362, 4.809, x + 0.286, -0.114, 5.242, honey);
    arch(x, -0.364, 5.229, 0.276, 0.211, 0.097, 0.233, cream, 11);
    pole(x + 2.222, -0.32, 0.616, 14.279, 0.048, iron, 8);
    for (const x of [4.231, 8.976, 17.327, 28.911]) chimneyHead(x);
  }
}

export function flanks() {
  croft();
  // These are ground-plane segments, not an assumed straight rectangle.
  for (const [a, b, c, d, fn] of [
    [
      687.171,
      1.878,
      687.316,
      12.692,
      (w) =>
        wall(
          w,
          [
            [2.235, 2.118, 4.596, 0.616, 0.697],
            [5.375, 2.118, 4.596, 0.616, 0.697],
            [8.519, 2.118, 4.596, 0.616, 0.697],
            [5.375, 7.007, 11.837, 1.033, 1.198, 'leaded'],
            [2.514, 7.429, 9.395, 0.646, 0.752, 'leaded'],
            [8.169, 7.429, 9.395, 0.646, 0.752, 'leaded'],
          ],
          104509,
        ),
    ],
    [684.66, 19.31, 684.17, 45.519, (w) => eastRange(w, false)],
    [682.291, 51.868, 681.784, 80.22, (w) => eastRange(w, true)],
    [592.013, 60.619, 592.052, 27.271, (w) => westRange(w, false)],
    [589.872, 73.129, 590.004, 60.578, (w) => westRange(w, true)],
  ]) {
    const axis = new V(c - a, d - b);
    place(new V(a, b), axis.unit(), () => fn(axis.len()));
  }
  westReturn();
  quadrangle();
  senateTower();
  senateGarden();
  eastStairTower();
  // Each range steps in at its tower. The eave must follow the jog in
  // the measured wall or it overhangs the path by nearly three metres.
  place(new V(684.66, 19.31), new V(-0.49, 26.209).unit(), () =>
    roofStrip(-4.848, 29.394, -0.263, 17.439, 14.254, 20.224, 'chevron'),
  );
  place(new V(682.291, 51.868), new V(-0.507, 28.352).unit(), () =>
    roofStrip(-3.929, 28.611, -0.228, 14.953, 14.246, 20.224, 'chevron'),
  );
  place(new V(592.013, 60.619), new V(0.039, -33.348).unit(), () =>
    roofStrip(-0.07, 33.431, -0.25, 12.277, 14.251, 19.717, false),
  );
  place(new V(593.937, 27.259), new V(0.15, -11.09).unit(), () =>
    roofStrip(-0.29, 11.121, -0.265, 12.372, 14.243, 19.717, false),
  );
  place(new V(589.872, 73.129), new V(0.132, -12.551).unit(), () =>
    roofStrip(-0.109, 12.644, -0.242, 14.404, 14.264, 19.717, false),
  );
  place(new V(660.946, 88.193), new V(-58.19, -1.03).unit(), laidlawRoof);
}

// West return and the two exposed elevations of the former kitchen.
// The lower group of three and the offset plank door follow ERA 6–7.
function westReturn() {
  place(new V(592.048, 27.349), new V(1.899, -1.47).unit(), () => {
    B(-0.063, 0.019, 0.045, 2.481, 0.484, 14.214, salt);
    masonry(-0.077, 2.477, -0.003, 0.022, 14.118, [], 94189, 0x897962, 0.181);
    B(0.142, -0.264, 0.14, 2.254, -0.039, 2.395, shadow);
    for (let j = 0; j < 11; j++) B(0.219, -0.327, 0.207 + j * 0.182, 2.144, -0.21, 0.303 + j * 0.182, lead);
    B(0.091, -0.389, 2.333, 2.299, 0.153, 2.432, salt);
  });
  place(new V(593.897, 25.918), new V(0.144, -9.81).unit(), () => {
    const openings = [];
    for (let j = -1; j <= 1; j++) openings.push([5.66 + j * 1.668, 1.139, 3.845, 0.609, 0.647, 'grid']);
    for (const x of [1.564, 4.638, 7.224]) {
      openings.push([x, 6.758, 8.622, 0.576, 0.539, 'grid'], [x, 11.37, 12.791, 0.527, 0.291, 'grid']);
    }
    wall(9.842, openings, 126119, 0x90816d);
    quarryGable(5.82, -0.233, 7.739, 6.19, 14.095, 17.815, salt);
    for (const x of [1.271, 8.66]) {
      pole(x, -0.303, 0.111, 14.155, 0.059, lead, 6);
      B(x - 0.466, 3.256, 16.796, x + 0.491, 4.753, 21.491, salt);
      B(x - 0.546, 3.169, 21.377, x + 0.574, 4.847, 21.659, honey);
    }
    B(0.756, -0.139, 0.137, 2.541, 0.161, 3.474, shadow);
    for (let j = 0; j < 10; j++) B(0.928 + j * 0.146, -0.187, 0.348, 1.061 + j * 0.146, -0.116, 3.171, oak);
    arch(1.659, -0.234, 3.091, 0.773, 0.217, 0.165, 0.217, honey);
    B(0.708, -0.845, 0.046, 2.641, -0.038, 0.239, salt);
    B(0.741, -0.477, 0.123, 2.609, -0.048, 0.353, salt);
  });
  function kitchen(w, n) {
    const openings = [];
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) * w) / n;
      openings.push([x, 4.753, 5.711, 0.519, 0.516, 'grid']);
      if (n > 2) openings.push([x, 1.172, 2.717, 0.673, 0.714, 'plain']);
    }
    masonry(-0.039, w + 0.034, 0, 0.073, 9.077, openings, 9628 + n, 0x897962, 0.211);
    B(0.147, 1.019, 0.023, w - 0.18, 1.279, 9.093, salt);
    for (const [j, row] of openings.entries()) windowBay(row, j + 462, 0.947);
    for (const x of [0, w]) B(x - 0.078, -0.088, 0.056, x + 0.079, 0.216, 9.164, honey);
    sill(0, w, 3.987);
    corbels(0.06, w - 0.065, 8.148, 8.148, Math.floor(w / 0.706), honey, 0.244);
  }
  place(new V(593.986, 16.231), new V(-15.82, -0.333).unit(), () => kitchen(15.893, 6));
  place(new V(578.135, 15.948), new V(0.072, -4.646).unit(), () => kitchen(4.766, 2));
  // The survey breaks the west wall here into an eave and an isolated
  // half-course. Tie that return to the kitchen and gable below.
  B(592.978, 12.429, 8.516, 596.088, 16.269, 14.224, salt);
  place(new V(592.932, 16.238), new V(-0.073, -3.884).unit(), () => {
    masonry(0, 3.932, 0, 8.74, 14.259, [], 9325, 0x897962, 0.206);
    quarryWindow(1.101, -0.047, 10.816, 12.312, 0.438, 0.233, 0.146);
    corbels(0.081, 3.878, 13.688, 13.688, 7, salt);
  });
  quarryHip(594.563, 14.385, 3.852, 4.317, 14.255, 15.706, 1.419, slate);
  quarryHip(586.164, 11.498, 16.967, 10.374, 9.137, 13.446, 3.416, slate);
}
