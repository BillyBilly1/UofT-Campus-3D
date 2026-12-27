// Holwood, 78 Queen's Park. The cornices, cast capitals, splayed heads
// and east overdoor are taken from the Law School's two exterior views.
import { M, Front, rod, quad, tri, Z, bronze, pale, ash, letters, reveal, metal } from '../park-east/common.js';

const ivory = new M(0xebe3d2, 0.0212);
const gold = new M(0xb89e65, 0.36);
const gilt = new M(0xd6bc89, 0.351);
const sand = new M(0xb9956e, 0.0212);
const buff = new M(0xdabc93, 0.0212);
const umber = new M(0x554c40, 0.294);
const dark = new M(0x302c28, 0.21);
const copper = new M(0x756b58, 0.36);
const doorOak = new M(0x583629, 0.0218);
const cast = new M(0x756958, 0.315);

export function splayedHead(f, x, z, r, rise = 0.254) {
  const count = r > 0.48 ? 5 : 3;
  const at = (k, up, d, h) => f.at(x + ((k * 2) / count - 1) * (r + (up ? 0.244 : 0.077)), z + (up ? h : 0), d);
  for (let i = 0; i < count; ++i) {
    const key = 2 * i + 1 === count;
    const h = rise + (key ? 0.048 : 0),
      depth = key ? 0.151 : 0.108;
    const left = i + 0.024,
      right = i + 0.976;
    const a = at(left, false, depth, h),
      b = at(right, false, depth, h);
    const c = at(right, true, depth, h),
      d = at(left, true, depth, h);
    const back = f.n.scale(-depth - 0.024);
    quad(b, a, d, c, key || i % 2 === 0 ? buff : sand);
    quad(a, b, b.add(back), a.add(back), umber);
    quad(a.add(back), d.add(back), d, a, sand);
    quad(b, c, c.add(back), b.add(back), sand);
    quad(c, d, d.add(back), c.add(back), pale);
  }
}

export function porticoColumn(f, x, bottom, top, setback, square) {
  const p = (z) => f.at(x, z, setback);
  const q = (a, b, low, high, m) => f.ledge(x - a, x + a, low, high, setback - b, setback + b, m);
  if (square) {
    q(0.48, 0.406, bottom, bottom + 0.25, sand);
    q(0.41, 0.365, bottom + 0.227, top - 0.729, ivory);
    q(0.46, 0.41, top - 0.853, top - 0.719, cast);
  } else {
    // On the round columns the lowest torus sits on a broad bronze plate.
    for (const [z, h, a, b, paint] of [
      [bottom, bottom + 0.087, 0.621, 0.624, umber],
      [bottom + 0.086, bottom + 0.123, 0.624, 0.564, copper],
      [bottom + 0.122, bottom + 0.179, 0.558, 0.573, bronze],
      [bottom + 0.179, bottom + 0.248, 0.573, 0.502, cast],
      [bottom + 0.244, bottom + 0.299, 0.504, 0.506, umber],
      [bottom + 0.297, bottom + 0.358, 0.508, 0.477, ivory],
      [bottom + 0.355, bottom + 2.549, 0.476, 0.468, ivory],
      [bottom + 2.548, top - 0.882, 0.468, 0.398, ivory],
      [top - 0.887, top - 0.852, 0.423, 0.424, ivory],
      [top - 0.861, top - 0.822, 0.402, 0.417, umber],
      [top - 0.824, top - 0.783, 0.442, 0.461, copper],
      [top - 0.784, top - 0.717, 0.461, 0.415, cast],
    ])
      rod(p(z), p(h), a, paint, 26, b);
  }
  rod(p(top - 0.743), p(top - 0.428), 0.416, dark, 18, 0.46);
  rod(p(top - 0.434), p(top - 0.122), 0.456, umber, 18, 0.599);
  q(0.599, 0.599, top - 0.131, top - 0.058, cast);
  q(0.643, 0.643, top - 0.063, top + 0.008, copper);
  // Two offset rows of cast leaves. A folded centre and a hooked tip
  // catch light on both the inner and the outer face of the portico.
  for (let row = 0; row < 2; ++row) {
    for (let i = 0; i < 10; ++i) {
      const a = ((i + row * 0.5) * Math.PI) / 5;
      const n = f.n.scale(Math.cos(a)).sub(f.u.scale(Math.sin(a)));
      const u = Z.cross(n);
      const at = (r, dx, dz) =>
        p(top - 0.742 + row * 0.196 + dz)
          .add(n.scale(r + row * 0.044))
          .add(u.scale(dx));
      const root = at(0.402, 0, 0),
        mid = at(0.532, 0, 0.201);
      const ridge = at(0.592, 0, 0.331),
        lip = at(0.642, 0, 0.274);
      for (const sign of [-1, 1]) {
        const wing = at(0.48, 0.115 * sign, 0.163);
        const tip = at(0.532, 0.086 * sign, 0.312);
        const order = (...points) => (sign > 0 ? points : points.reverse());
        tri(...order(root, wing, mid), cast);
        quad(...order(mid, wing, tip, ridge), sign > 0 ? copper : cast);
        tri(...order(ridge, tip, lip), copper);
        tri(...order(mid, lip, tip), umber);
      }
    }
  }
  // Four diagonal scrolls, each carried back to the square abacus.
  for (const side of [-1, 1])
    for (const s of [-1, 1]) {
      const a = p(top - 0.205)
        .add(f.u.scale(0.465 * side))
        .add(f.n.scale(0.467 * s));
      const b = a.add(f.n.scale(0.178 * s));
      rod(a, b, 0.134, umber, 10);
      rod(b, b.add(f.n.scale(0.022 * s)), 0.11, copper, 10);
      rod(b, b.add(f.n.scale(0.036 * s)), 0.062, bronze, 9);
      rod(b, b.add(f.n.scale(0.054 * s)), 0.038, gold, 7);
    }
}

function crest(f, x, z, d) {
  const center = (a, r, h) => f.at(x + r * Math.cos(a), z + r * 1.147 * Math.sin(a), d + h);
  for (let i = 0; i < 18; ++i) {
    const a = (Math.PI * i) / 9,
      b = (Math.PI * (i + 1)) / 9;
    tri(f.at(x, z, d + 0.09), center(b, 0.199, 0.066), center(a, 0.199, 0.066), sand);
    quad(center(b, 0.19, 0.087), center(b, 0.246, 0.12), center(a, 0.246, 0.12), center(a, 0.19, 0.087), buff);
  }
  for (const s of [-1, 1]) {
    const u = x + s * 0.418;
    let prev;
    for (let j = 0; j <= 14; j++) {
      const a = (3.25 * Math.PI * j) / 14;
      const r = 0.163 * (1 - j / 16);
      const p = f.at(u + s * Math.cos(a) * r, z + 0.055 + Math.sin(a) * r, d + 0.079 + 0.002 * j);
      if (prev) rod(prev, p, 0.044, j < 6 ? buff : sand, 5);
      prev = p;
    }
    for (let j = 0; j < 4; j++) {
      const a = f.at(x + s * (0.159 + j * 0.051), z - 0.195 + j * 0.046, d + 0.033);
      const b = f.at(x + s * (0.283 + j * 0.101), z - 0.234 + j * 0.057, d + 0.115);
      rod(a, b, 0.046, buff, 5, 0.017);
    }
  }
  for (const s of [-1, 0, 1]) {
    rod(f.at(x + s * 0.077, z + 0.228, d + 0.088), f.at(x + s * 0.119, z + 0.346, d + 0.125), 0.042, buff, 6, 0.016);
  }
}

export function entrance(f, x, floor) {
  // A single dark leaf between two sidelights. The old solid back panel
  // crossed the glass plane and left the sightline only 45 mm deep.
  f.ledge(x - 0.427, x + 0.427, floor + 0.023, 2.673, -0.262, -0.109, doorOak);
  for (const s of [-1, 1]) {
    const c = x + s * 0.573;
    reveal(f, c - 0.106, c + 0.106, floor + 0.127, 2.673, {
      plane: -0.137,
      depth: 1.42,
      frame: ivory,
      blind: false,
      sill: false,
    });
    for (let j = 0; j <= 7; j++) {
      const z = floor + 0.128 + (j * (2.546 - floor)) / 7;
      f.ledge(c - 0.105, c + 0.105, z - 0.017, z + 0.017, -0.166, -0.061, ivory);
    }
    for (const t of [0.442, 0.729]) f.ledge(x + s * t - 0.039, x + s * t + 0.039, floor, 2.721, -0.168, -0.031, ivory);
    for (const z of [0.52, 1.379]) {
      const h = z > 1 ? 1.048 : 0.685;
      const u = x + s * 0.203;
      f.ledge(u - 0.161, u + 0.161, z, z + h, -0.129, -0.092, dark);
      f.ledge(u - 0.142, u + 0.142, z + 0.021, z + h - 0.021, -0.117, -0.079, doorOak);
    }
  }
  for (const z of [1.164, 1.422]) rod(f.at(x + 0.359, z, -0.118), f.at(x + 0.359, z, 0.048), 0.022, gold, 6);
  rod(f.at(x + 0.359, 1.141, 0.042), f.at(x + 0.359, 1.448, 0.042), 0.019, gilt, 7);
  f.ledge(x - 0.447, x + 0.447, floor + 0.025, floor + 0.098, -0.132, -0.081, copper);
  f.ledge(x - 0.734, x + 0.734, floor - 0.008, floor + 0.028, -0.244, 0.099, ash);
  f.ledge(x - 0.723, x + 0.723, 2.662, 2.717, -0.151, 0.031, ivory);
  f.ledge(x - 0.721, x + 0.721, 2.711, 3.093, -0.166, -0.009, bronze);
  letters(f, 'FLAVELLE HOUSE', x, 2.751, 1.174, 0.106, 0.017, gilt);
  // Segmental cap with two projecting returns and a central cartouche.
  for (let i = 0; i < 24; i++) {
    const arc = (j, r, d) =>
      f.at(x + 1.004 * r * Math.cos((j * Math.PI) / 24), 3.301 + 0.547 * r * Math.sin((j * Math.PI) / 24), d);
    tri(f.at(x, 3.302, 0.114), arc(i + 1, 1, 0.114), arc(i, 1, 0.114), sand);
    for (const [r, d, w, m] of [
      [0.907, 0.203, 0.062, umber],
      [1, 0.243, 0.092, buff],
      [1.066, 0.291, 0.039, ivory],
    ]) {
      rod(arc(i, r, d), arc(i + 1, r, d), w, m, 5);
    }
  }
  crest(f, x, 3.461, 0.238);
  for (const s of [-1, 1]) {
    f.ledge(x + s * 1.179 - 0.228, x + s * 1.179 + 0.228, 3.227, 3.341, -0.018, 0.277, buff);
    f.ledge(x + s * 1.205 - 0.228, x + s * 1.205 + 0.228, 3.317, 3.374, -0.031, 0.313, ivory);
    const u = x + 1.474 * s;
    for (const z of [2.227, 2.632]) f.ledge(u - 0.129, u + 0.129, z, z + 0.071, 0.049, 0.336, bronze);
    for (const t of [-1, 1])
      rod(f.at(u + t * 0.085, 2.272, 0.301), f.at(u + t * 0.085, 2.654, 0.301), 0.013, bronze, 5);
  }
}

export function stairBalcony(f, x, z) {
  const iron = new M(0x2d2a26, 0.33);
  f.ledge(x - 1.822, x + 1.822, z - 0.226, z - 0.083, -0.093, 0.877, sand);
  f.ledge(x - 1.869, x + 1.869, z - 0.101, z - 0.01, -0.075, 0.933, buff);
  for (const s of [-1, 1]) {
    const a = x + s * 1.227;
    f.ledge(a - 0.124, a + 0.124, z - 0.462, z - 0.201, -0.068, 0.691, sand);
    for (const h of [0.057, 0.807, 0.904])
      rod(f.at(x + 1.762 * s, z + h, 0.027), f.at(x + 1.762 * s, z + h, 0.826), 0.029, iron, 5);
    for (let j = 0; j < 6; j++) {
      const d = 0.04 + j * 0.151;
      rod(f.at(x + 1.762 * s, z - 0.012, d), f.at(x + 1.762 * s, z + 0.904, d), 0.018, iron, 5);
    }
  }
  for (const h of [0.057, 0.807, 0.904])
    rod(f.at(x - 1.762, z + h, 0.824), f.at(x + 1.762, z + h, 0.824), 0.029, iron, 5);
  for (let j = 0; j <= 24; j++) {
    const a = x - 1.762 + (3.524 * j) / 24;
    rod(f.at(a, z - 0.009, 0.824), f.at(a, z + 0.92, 0.824), j % 6 ? 0.014 : 0.027, iron, 5);
    if (j % 6 === 0) rod(f.at(a, z + 0.895, 0.824), f.at(a, z + 1.009, 0.824), 0.061, iron, 6, 0.012);
  }
  crest(f, x, 11.417, 0.194);
}

// Original canted white bay immediately behind the south portico post.
export function upperOriel(f) {
  const x = 4.467;
  const turns = [
    [x - 0.895, 0],
    [x - 0.575, 0.477],
    [x + 0.575, 0.477],
    [x + 0.895, 0],
  ];
  for (let j = 1; j < turns.length; j++) {
    const [a, d] = turns[j - 1],
      [b, t] = turns[j];
    const a0 = f.at(a, 0, d),
      a1 = f.at(b, 0, t);
    const g = new Front(a0, a1);
    g.ledge(0, g.width, 5.444, 6.316, -0.057, 0.069, ivory);
    g.ledge(0, g.width, 6.291, 6.434, -0.061, 0.124, buff);
    reveal(g, 0.049, g.width - 0.049, 6.419, 8.735, {
      plane: -0.041,
      depth: 0.481,
      frame: ivory,
      divisions: j === 2 ? 3 : 1,
      transom: 0.794,
      blind: false,
    });
    for (const u of [0, g.width]) g.ledge(u - 0.071, u + 0.071, 6.391, 8.839, -0.043, 0.092, ivory);
    g.ledge(0, g.width, 8.732, 8.864, -0.053, 0.141, ivory);
    g.ledge(0, g.width, 8.856, 8.953, -0.044, 0.177, metal);
  }
  f.ledge(x - 0.82, x + 0.82, 5.383, 5.467, -0.106, 0.481, ivory);
  f.ledge(x - 0.82, x + 0.82, 8.892, 8.957, -0.106, 0.525, metal);
}
