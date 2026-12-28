// Harbord Street. The square pier, recessed glass doors and angled
// window of the café share one soffit. Fit the west edge of the display
// to the existing double-door station. The printed graphics and café
// furniture are reconstructions, separate from the real glass panes.
import { M, B, glazing, zinc, black, lamp, wall, rod, sign, v, lid } from '../robarts/cast.js';
import { hosta } from '../botany.js';
import { Dice } from '../design.js';
import { exposedAggregate } from '../../../../engine/materials/masonry.js';
import { pennant } from './athletics-rooms.js';
const frame = new M(0x8d4335, 0.342);
const seal = new M(0x342628, 0.191);
const cast = new M(0x96908b, exposedAggregate);
const oak = new M(0xb58452, 0.0218);
const umber = new M(0x684331, 0.0218);
const grout = new M(0x604f4d, 0.0214);
const paper = new M(0xe8e2d8, 0.151);
const blue = new M(0x1c304d, 0.245);
const tiles = [0x957166, 0x94756c, 0x8c6e61, 0x82675f, 0x745a52, 0x866964, 0x88665b].map((c) => new M(c, 0.0214));

function display(s, n) {
  const w = s.width;
  s.ledge(0, w, 0.125, 0.443, -0.179, 0.021, cast);
  s.ledge(0, w, 0.387, 0.538, -0.152, 0.084, frame);
  for (let j = 0; j < n; j++) {
    const a = (w * j) / n,
      b = (w * (j + 1)) / n;
    for (const [z, h] of [
      [0.498, 2.949],
      [2.949, 4.112],
      [4.112, 4.723],
    ]) {
      s.panel(a, b, z, h, 0, glazing(-7));
      s.ledge(a, b, h - 0.055, h + 0.056, -0.106, 0.087, frame);
      s.ledge(a, b, h - 0.079, h - 0.048, -0.065, 0.008, seal);
    }
    if (j === 0 && n > 1) {
      // Only the lower part of this light is backed by a printed board.
      pennant(s, (a + b) / 2, 0.634, -0.234, b - a - 0.092, 2.14, true);
    } else {
      s.panel(a + 0.117, b - 0.117, 1.887, 2.432, -0.027, paper);
      sign(
        s,
        n === 1 ? 'U OF T' : j === 1 ? 'YOUR' : 'FIND',
        (a + b) / 2,
        2.021,
        b - a - 0.415,
        0.273,
        -0.019,
        blue,
      );
    }
  }
  for (let j = 0; j <= n; j++) {
    const u = (w * j) / n;
    s.ledge(u - 0.088, u + 0.088, 0.339, 4.729, -0.166, 0.068, frame);
    s.ledge(u - 0.067, u + 0.067, 0.396, 4.753, 0.049, 0.104, frame);
    s.ledge(u - 0.112, u + 0.112, 0.435, 0.478, 0.076, 0.111, zinc);
  }
}

export function cafe(f, a, b, h) {
  const p = (u, d) => {
    const q = f.at(u, 0, d);
    return [q.x, q.y];
  };
  const A = p(a, -0.614),
    B = p(a + 1.113, 0.627),
    C = p(b, 0.627),
    D = p(b, 0);
  // One undivided room behind the splayed glass. The slabs wrap the
  // corner instead of cutting off the view diagonally into the shop.
  const shape = [A, B, C, D, p(b, -4.279), p(a, -4.279)];
  lid(shape, 0.176, grout);
  lid(shape, h - 0.057, seal, true);
  display(wall(A, B), 1);
  display(wall(B, C), 3);
  const returning = wall(C, D);
  returning.ledge(0, returning.width, 0.093, h, -0.135, 0.031, frame);
  for (const s of [-1, 1]) {
    const x = s > 0 ? b : a;
    const q = wall(p(x, s > 0 ? 0 : -4.279), p(x, s > 0 ? -4.279 : -0.614));
    q.panel(0, q.width, 0.136, h - 0.053, 0, paper);
    q.ledge(0, q.width, 0.142, 1.473, -0.114, 0.083, oak);
  }
  f.panel(a, b, 0.147, h, -4.276, umber);
  f.ledge(a + 0.344, b - 0.277, 0.143, 1.143, -3.092, -2.451, oak);
  f.ledge(a + 0.302, b - 0.232, 1.106, 1.214, -3.189, -2.326, paper);
  for (let j = 0; j < 16; j++) {
    const x = a + 0.389 + j * 0.239;
    f.ledge(x, x + 0.022, 0.228, 1.094, -2.452, -2.423, umber);
  }
  for (let j = 0; j < 3; j++) {
    const u = a + 0.942 + j * 1.325;
    f.ledge(u - 0.58, u + 0.59, 1.803, 2.873, -4.275, -4.161, blue);
    for (let i = 0; i < 5; i++) {
      const y = 1.925 + 0.167 * i;
      f.panel(u - 0.442, u + 0.26 + (i % 3) * 0.083, y, y + 0.038, -4.151, paper);
    }
    rod(f.at(u, 3.213, -1.441), f.at(u, h - 0.068, -1.441), 0.013, black, 5);
    rod(f.at(u, 3.067, -1.441), f.at(u, 3.293, -1.441), 0.202, frame, 12, 0.052);
    rod(f.at(u, 3.046, -1.441), f.at(u, 3.083, -1.441), 0.163, lamp, 12);
    const x = u + 0.173;
    rod(f.at(x, 0.157, -0.876), f.at(x, 0.227, -0.876), 0.252, black, 10);
    rod(f.at(x, 0.223, -0.876), f.at(x, 0.896, -0.876), 0.037, zinc, 7);
    rod(f.at(x, 0.863, -0.876), f.at(x, 0.932, -0.876), 0.417, oak, 14);
    for (const d of [-1.424, -0.338]) {
      rod(f.at(x, 0.144, d), f.at(x, 0.649, d), 0.031, zinc, 7);
      rod(f.at(x, 0.626, d), f.at(x, 0.681, d), 0.18, frame, 9);
    }
  }
}

// The red pavers turn into the recess at the curb. A narrow yellow
// strip follows the approach to the powered door. The low fence ends
// before the east-west promenade and leaves the whole doorway clear.
export function harbordLanding() {
  const dice = new Dice(39127);
  const x0 = 193.996,
    x1 = 197.438,
    y0 = 184.198;
  // The existing campus walk is at +0.166. Bring both the mortar bed
  // and the clay pavers above it, all the way up to the sill.
  B(x0, y0, 0.09, x1, 191.089, 0.174, grout);
  for (let j = 0; j < 46; j++) {
    const y = y0 + j * 0.149;
    for (let i = 0; i <= 12; i++) {
      const x = x0 + (i - 0.5 * (j % 2)) * 0.287;
      if (x >= x1 - 0.012) continue;
      B(Math.max(x0, x) + 0.004, y + 0.004, 0.171, Math.min(x1, x + 0.282), y + 0.146, 0.181, dice.pick(tiles));
    }
  }
  B(196.901, 184.391, 0.178, 197.011, 190.921, 0.185, new M(0xcfaa46, 0.244));
  B(197.03, 185.517, 4.58, 197.661, 188.13, 4.659, seal);
  for (let j = 0; j < 34; j++) {
    const x = 191.302 + j * 0.204;
    B(x, 184.031, 4.573, x + 0.201, 188.245, 4.697, seal);
    B(x + 0.002, 184.027, 4.534, x + 0.199, 188.211, 4.576, j % 3 ? frame : umber);
  }
  for (const x of [192.417, 195.336, 197.421]) {
    B(x - 0.119, 186.732, 4.467, x + 0.119, 186.964, 4.546, black);
    B(x - 0.098, 186.737, 4.458, x + 0.098, 186.961, 4.47, lamp);
  }
  const rail = (a, b) => {
    const dir = b.sub(a),
      len = dir.len(),
      n = Math.round(len / 0.126);
    for (const z of [0.223, 0.921]) rod(a.add(v(0, 0, z)), b.add(v(0, 0, z)), 0.023, black, 6);
    for (let j = 0; j <= n; j++) {
      const p = a.add(dir.scale(j / n));
      const post = j % 9 === 0 || j === n;
      rod(
        p.add(v(0, 0, post ? 0.088 : 0.219)),
        p.add(v(0, 0, post ? 0.978 : 0.921)),
        post ? 0.026 : 0.013,
        black,
        5,
      );
    }
  };
  const soil = new M(0x514237, 0.0213);
  B(197.721, 188.968, 0.125, 201.044, 190.626, 0.231, cast);
  B(197.812, 189.061, 0.23, 200.975, 190.529, 0.236, soil);
  for (let j = 0; j < 14; j++) {
    const x = 198.003 + (j % 7) * 0.456 + dice.sample(-0.047, 0.067);
    const y = (j < 7 ? 189.374 : 190.038) + dice.sample(-0.096, 0.064);
    hosta(v(x, y, 0.234), dice, dice.sample(0.62, 0.977), true, j);
  }
  const p = v(197.753, 190.617);
  rail(v(197.753, 188.98), p);
  rail(p, v(201.044, 190.617));
}
