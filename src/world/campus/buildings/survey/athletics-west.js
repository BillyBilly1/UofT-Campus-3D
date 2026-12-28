// Recess off Spadina. Between the two air intakes a pair of glass doors
// turns towards the splayed end of the path. An independent service leaf
// faces the arcade. Keep the full west ledge above the soffit.
import { M, rod, quad, glazing, zinc, black, lamp, sign, wall, lid } from '../robarts/cast.js';
import { exposedAggregate } from '../../../../engine/materials/masonry.js';
import { doors } from './athletics-rooms.js';
import { emitter, Dice } from '../design.js';

const brown = new M(0x683b32, 0.298);
const paper = new M(0xf0ebde, 0.213);
const blue = new M(0x233d65, 0.246);
const steel = new M(0x36383b, 0.437);
const plaster = new M(0xcac0b2, 0.0214);
const dado = new M(0x84644f, 0.0218);
const oak = new M(0xb69066, 0.0218);
const hearth = new M(0x967868, 0.0214);
const tiles = [0xa19a8f, 0x98948c, 0x8c887f, 0xaaa49c, 0xafa99e].map((c) => new M(c, exposedAggregate));

export function spadinaEntry(f, a, b, pour) {
  const point = (x, d) => {
    const p = f.at(x, 0, d);
    return [p.x, p.y];
  };
  const edge = (l, m) => wall(point(...l), point(...m));
  const z = 0.157,
    h = 3.128;
  // West-face dimensions are offsets from the SW corner of survey 138818.
  const A = [a, 0],
    C = [a, -2.135],
    D = [18.963, -2.135],
    E = [21.016, -0.791],
    G = [b, -0.791],
    H = [b, 0];
  for (const [l, r] of [
    [A, C],
    [C, D],
    [E, G],
    [G, H],
  ]) {
    const side = edge(l, r);
    pour(side, 0, side.width, 0.013, h, 0, -0.176);
    side.ledge(0, side.width, 0.142, 0.269, -0.026, 0.038, steel);
    if (l === C) {
      const u = side.width * 0.604;
      side.ledge(u - 0.642, u + 0.643, z, 2.534, 0.021, 0.092, brown);
      side.panel(u - 0.539, u + 0.54, z + 0.022, 2.442, 0.099, steel);
      side.panel(u - 0.501, u + 0.502, z + 0.059, 2.416, 0.106, brown);
      side.ledge(u + 0.262, u + 0.465, 1.052, 1.093, 0.107, 0.199, zinc);
      side.ledge(u - 0.51, u + 0.511, z + 0.038, z + 0.229, 0.112, 0.127, zinc);
    }
  }
  const gate = edge(D, E);
  const w = gate.width,
    s = w / 2;
  for (const [l, r] of [
    [0, s],
    [s, w],
  ]) {
    gate.panel(l, r, z, z + 2.316, -0.029, glazing(-6));
    gate.panel(l, r, z + 2.316, h, -0.029, glazing(-6));
    const m = (l + r) / 2;
    gate.ledge(m - 0.314, m + 0.314, 1.186, 1.602, -0.028, -0.008, paper);
    gate.panel(m - 0.314, m + 0.314, 1.502, 1.602, -0.004, blue);
    for (let i = 0; i < 4; i++) {
      const a = 1.246 + i * 0.063;
      gate.panel(m - 0.209, m + 0.203 - 0.158 * (i % 2), a, a + 0.017, -0.002, steel);
    }
  }
  doors(gate, s, w, h, -0.019, z);
  for (const x of [0.034, s, w - 0.034]) gate.ledge(x - 0.033, x + 0.033, z, h, -0.073, 0.059, brown);
  gate.ledge(0, w, h - 0.094, h, -0.119, 0.099, brown);
  gate.ledge(s - 0.733, s + 0.733, 2.617, 2.884, -0.041, 0.066, blue);
  sign(gate, 'ATHLETIC CENTRE', s, 2.689, 1.287, 0.099, 0.071, paper);

  // A low wood dado, recessed check-in window and a glazed inner screen.
  // Return entirely inside the 3.3 m survey strip, clear of the pool.
  const inside = edge([a, -3.18], [b, -3.18]);
  inside.panel(0, b - a, z, h, 0, plaster);
  inside.ledge(0, b - a, z, 1.014, -0.041, 0.031, dado);
  inside.ledge(0, b - a, 0.994, 1.053, 0.023, 0.116, oak);
  inside.ledge(1.016, 3.773, 1.04, 2.475, 0.021, 0.169, brown);
  inside.panel(1.093, 3.691, 1.154, 2.397, 0.173, steel);
  for (let i = 0; i < 6; i++) {
    const x = 1.116 + i * 0.429;
    inside.panel(x, x + 0.413, 1.229, 2.28, 0.181, i % 2 ? blue : plaster);
  }
  inside.ledge(1.027, 3.723, 1.079, 1.149, 0.047, 0.388, oak);
  for (const u of [1.071, 2.416, 3.697]) inside.ledge(u - 0.029, u + 0.029, 1.141, 2.382, 0.189, 0.227, brown);
  const screen = edge([21.67, -3.173], [21.67, -0.896]);
  screen.panel(0, screen.width, z, h, 0, glazing(-7));
  for (const u of [0.04, screen.width * 0.5, screen.width - 0.04])
    screen.ledge(u - 0.035, u + 0.035, z, h, -0.055, 0.055, brown);
  screen.ledge(0, screen.width, 2.441, 2.528, -0.041, 0.051, brown);
  for (const [l, r] of [
    [
      [a, -2.021],
      [a, -3.179],
    ],
    [
      [b, -3.179],
      [b, -0.677],
    ],
  ]) {
    const wall = edge(l, r);
    wall.panel(0, wall.width, z, h, 0, plaster);
  }
  f.ledge(a, b, 0.079, 0.154, -3.233, 0.019, hearth);
  // Dark metal pans span the recess. A central row of inset luminaires
  // follows the diagonal glass and returns over the service door.
  f.ledge(a, b, h, 3.214, -3.268, 0.019, steel);
  for (let i = 0; i < 25; i++) {
    const l = a + (i * (b - a)) / 25;
    f.ledge(l + 0.006, l + (b - a) / 25 - 0.006, h - 0.031, h + 0.017, -3.251, -0.029, brown);
  }
  for (const u of [a + 1.061, 18.394, 20.136, 21.813]) {
    const d = u < 20 ? -0.773 : -0.44;
    f.ledge(u - 0.316, u + 0.316, h - 0.117, h - 0.019, d - 0.131, d + 0.131, steel);
    f.ledge(u - 0.292, u + 0.292, h - 0.134, h - 0.101, d - 0.113, d + 0.113, lamp);
    if (u === 20.136) emitter(f.at(u, h - 0.191, d), 4.004, 28, 0xfde7d1);
  }
  f.ledge(18.397, 21.714, 2.947, 3.066, -2.713, -2.369, lamp);
  // Splayed sidewalk in the 2022 and 2025 orthophotos. Keep a level
  // landing across the entire arcade and both leaves of the glass door.
  const walk = [
    [a, -2.098],
    [b, -2.098],
    [b, 1.327],
    [b + 1.619, 4.832],
    [b + 1.371, 5.861],
    [a - 2.204, 5.771],
    [a - 2.117, 4.926],
    [a, 1.523],
  ];
  lid(
    walk.map((p) => point(...p)),
    0.139,
    steel,
  );
  const dice = new Dice(543712);
  for (let i = 0; i < 12; i++) {
    const l = a + ((b - a) * i) / 12,
      r = a + ((b - a) * (i + 1)) / 12;
    for (let k = 0; k < 12; k++) {
      const d = -2.19 + k * 0.652;
      f.ledge(l + 0.004, r - 0.004, 0.127, 0.159, d + 0.004, d + 0.648, dice.pick(tiles));
    }
  }
  for (const [x, s] of [
    [a, -1],
    [b, 1],
  ]) {
    const at = (t, p) => f.at(x + s * p, 0.157, t);
    const extent = (t) => (t - 1.273) * (s > 0 ? 0.376 : 0.498);
    for (let i = 0; i < 7; i++) {
      const y = 1.329 + i * 0.603,
        t = y + 0.59;
      const ring = [at(y, 0.003), at(y, extent(y)), at(t, extent(t)), at(t, 0.003)];
      if (s < 0) ring.reverse();
      quad(...ring, dice.pick(tiles));
      rod(at(y, extent(y)), at(t, extent(t)), 0.029, tiles[0], 5);
    }
  }
}
