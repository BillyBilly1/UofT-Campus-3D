// UTSU Welcome Path. The east approach, formerly OSM steps 8033739, was
// rebuilt as a ramp. College photographs from 2021 show the east-facing
// vestibule, soffit lights and the path continuing under this connector.
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { welcomePath } from '../../../simulation/campus/circle-south.js';
import { Z } from '../../../simulation/campus/coordinates.js';
import { B, face, quad } from '../core/geometry.js';
import { Front } from './context-skin.js';
import { Dice, emitter } from './design.js';
import { reveal } from './reveals.js';
import { glazing } from './interiors.js';
import { shop, cap, door } from './survey/components.js';

const concrete = new M(0xb8b4ab, 0.0214);
const pale = new M(0xc4c1b9, 0.0214);
const seam = new M(0x908b81, 0.0212);
const bronze = new M(0x282929, 0.38);
const inset = new M(0x504e49, 0.196);
const trim = new M(0x949590, 0.46);
const lamp = new M(0xffe1ae, 1.626);
const edge = (a, b) => new Front(new V(...a), new V(...b));

// The lowered portal follows the surveyed centreline, with a level turn at
// the top. Keep both ends under 0.31 m to use the shared ground raster.
function welcomePaving() {
  const d = new Dice(8033739);
  function path(a, b, left, right) {
    const u = b.sub(a);
    const n = Z.cross(u).unit();
    const count = Math.ceil(u.len() / 0.89);
    const at = (i, r) => a.add(u.scale(i / count)).add(n.scale(r));
    for (let i = 0; i < count; i++) {
      for (let j = 0; j < 6; ++j) {
        const l = left + ((right - left) * j) / 6;
        const r = left + ((right - left) * (j + 1)) / 6;
        const stone = new M(d.tint(j === 0 || j === 5 ? 0x858480 : 0x9c9a95, 0.061), 0.0224);
        quad(at(i, l), at(i + 1, l), at(i + 1, r), at(i, r), stone);
      }
      for (const v of [left, right]) {
        const p = at(i, v),
          q = at(i + 1, v);
        const base = Z.scale(0.197);
        const sides = [p, q, q.sub(base), p.sub(base)];
        if (v === left) sides.reverse();
        quad(...sides, seam);
      }
    }
  }
  for (const [a, b, l, r] of welcomePath) path(new V(...a), new V(...b), l, r);
  const underpass = new M(0x82817d, 0.0224);
  B(796.58, -240.63, 0.079, 804.97, -229.61, 0.169, underpass);
  B(789.026, -229.85, 0.065, 805.013, -224.658, 0.168, underpass);
  B(794.02, -232.46, 0.071, 796.877, -229.815, 0.173, underpass);
}

// OID 138707. The side abutting McMurrich belongs to the masonry building.
// The east and west elevations return above the clear passage only.
export function welcomeCourt() {
  welcomePaving();
  const east = edge([804.88, -224.65], [805.37, -240.86]);
  const west = edge([789.1, -229.87], [789.0, -224.72]);
  for (const f of [east, west]) {
    const w = f.width;
    f.ledge(0, w, 4.763, 5.929, -0.115, 0.066, concrete);
    f.ledge(0, w, 4.773, 4.882, -0.18, 0.084, trim);
    f.ledge(0, w, 5.92, 11.27, -0.744, -0.084, concrete);
    f.panel(0, w, 5.91, 6.046, -0.072, inset);
    for (let j = 0; j < w; j += 1.308) {
      const a = j + 0.016,
        b = Math.min(j + 1.294, w);
      f.panel(a, b, 6.118, 10.958, -0.062, pale);
      for (let i = 0; i < 4; i++) {
        const x = j + i * 0.327;
        if (x + 0.146 > w) continue;
        f.ledge(x + 0.023, x + 0.132, 6.235 + 0.237 * (i % 2), 10.789 - 0.389 * (i % 3), -0.099, 0.047, concrete);
      }
    }
    cap(f, 11.28, concrete, 0.11);
  }
  B(789.092, -229.862, 4.695, 805.012, -224.668, 4.861, concrete);
  B(793.982, -240.89, 4.694, 805.103, -229.865, 4.847, concrete);
  // A tapered strip closes the offset between the soffit and east fascia.
  quad(
    new V(805.366, -240.882, 4.716),
    new V(805.029, -240.885, 4.716),
    new V(804.829, -224.657, 4.716),
    new V(804.893, -224.657, 4.716),
    concrete,
  );
  B(804.425, -225.453, -0.083, 804.922, -224.694, 4.793, concrete);
  B(804.993, -240.902, -0.138, 805.398, -240.325, 4.776, concrete);
  // The glass entry on OSM node 7578199802 is south of the through walk.
  const lobby = edge([796.794, -231.942], [796.855, -241.027]);
  const side = edge([794.017, -231.97], [796.794, -231.942]);
  const w = lobby.width;
  lobby.panel(0, w, 3.736, 4.742, 0, concrete);
  reveal(lobby, 0, 2.879, 0.211, 3.736, {
    divisions: 2,
    plane: -0.171,
    frame: bronze,
    transom: 0.747,
    glass: glazing(),
  });
  door(lobby, 4.288, 0.207, 3.736, 1.409, bronze);
  reveal(lobby, 5.697, w, 0.189, 3.736, {
    divisions: 3,
    plane: -0.171,
    frame: bronze,
    transom: 0.747,
    glass: glazing(),
  });
  lobby.ledge(2.768, 5.801, 3.018, 3.239, -0.176, 0.236, bronze);
  lobby.ledge(2.824, 5.749, 2.987, 3.022, -0.01, 0.179, lamp);
  shop(side, -0.129, 3.74, [], bronze, 1.32);
  side.ledge(0, side.width, 3.74, 4.784, -0.152, 0.041, concrete);
  for (const y of [-227.227, -232.447, -237.621]) {
    for (const x of [797.918, 801.141, 804.179]) {
      B(x - 0.149, y - 0.162, 4.544, x + 0.149, y + 0.161, 4.744, bronze);
      B(x - 0.137, y - 0.148, 4.504, x + 0.137, y + 0.148, 4.554, lamp);
      if (x === 801.141) emitter(new V(x, y, 4.317), 7.61, 29, 0xffdfb4, 5);
    }
  }
  B(793.898, -240.869, 0.128, 796.879, -231.899, 0.204, pale);
  B(794.089, -237.298, 0.167, 794.643, -235.063, 0.805, inset);
  B(794.079, -237.309, 0.767, 794.662, -235.072, 0.846, trim);
  B(794.133, -237.284, 0.909, 794.257, -235.083, 1.117, bronze);
  for (const y of [-238.255, -235.276, -232.682]) {
    B(795.166, y - 0.037, 3.679, 796.597, y + 0.037, 3.724, bronze);
  }
  for (const y of [-233.101, -235.262, -237.774, -239.933]) {
    B(795.3, y - 0.21, 3.436, 796.386, y + 0.21, 3.513, lamp);
  }
}

// The two mechanical upstands on top of the high wing have surveyed
// footprints and heights. Louver spacing and ventilation trim are estimates.
export function medicalPlant() {
  const penthouses = [
    [
      [
        [778.6, -247.33],
        [772.38, -247.37],
        [772.13, -254.83],
        [778.59, -254.69],
      ],
      39.63,
    ],
    [
      [
        [752.01, -237.64],
        [743.71, -237.76],
        [743.85, -245.21],
        [752.15, -245.33],
      ],
      46,
    ],
  ];
  for (const [points, top] of penthouses) {
    for (let i = 0; i < 4; i++) {
      const f = edge(points[(i + 1) % 4], points[i]);
      const w = f.width;
      f.panel(0, w, 35.84, top, 0, seam);
      const n = Math.ceil(w / 1.61);
      for (let j = 0; j < n; j++) {
        const a = (j * w) / n + 0.016,
          b = ((j + 1) * w) / n - 0.016;
        f.panel(a, b, 35.887, top - 1.868, 0.016, concrete);
      }
      f.panel(0, w, top - 1.863, top - 0.509, 0.012, inset);
      for (let k = 0; k < 10; ++k) {
        const a = f.at(w, top - 1.771 + k * 0.128, 0.122);
        face(a, f.u.scale(-w), Z.scale(0.049).sub(f.n.scale(0.095)), trim);
      }
      for (let j = 0; j <= 4; ++j) {
        const a = (w * j) / 4;
        f.ledge(Math.max(0, a - 0.077), Math.min(w, a + 0.077), top - 1.882, top - 0.482, -0.124, 0.127, trim);
      }
      f.ledge(0, w, top - 0.507, top, -0.174, 0.067, concrete);
      cap(f, top, concrete, 0.125);
    }
  }
}
