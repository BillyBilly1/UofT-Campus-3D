// All lengths are metres in a local elevation, +Y into the room. Cut the
// actual stone / brick sheet and its base rather than painting windows on it.
import { M } from '../../../engine/geometry/context.js';
import { V } from '../../../engine/geometry/math.js';
import { B, face, pole, ring } from '../core/geometry.js';
import { X, Y, Z } from '../../../simulation/campus/coordinates.js';
import { Dice, place } from './design.js';
import { glazing, shopPane, upperPane } from './interiors.js';

const shadow = new M(0x333536, 0.22),
  slate = new M(0x414847, 0.24),
  steel = new M(0x787a77, 0.41);
const shell = new M(0x817c70, 0.0214),
  ash = new M(0x946d52, 0.0218);
const paper = new M(0xd6d1bc, 0.16),
  lamp = new M(0xffebb9, 1.492);
const shades = [0xc0af8c, 0xacb2a8, 0x9fa6a1, 0x8e8d80, 0xd5c6a4];
const binders = [0x734337, 0x385363, 0x98815f, 0x5c704e, 0x8b443b, 0xb5b1a2, 0x526f6d, 0xaf8051];

export function cutPanel(a, b, y, low, high, material, openings, thick = 0.114) {
  const cuts = openings.filter(([l, r, z, h]) => r > a && l < b && h > low && z < high);
  let edges = [low, high];
  for (const [, , z, h] of cuts) {
    if (z > low && z < high) edges.push(z);
    if (h > low && h < high) edges.push(h);
  }
  edges.sort((x, y) => x - y);
  cuts.sort(([l], [r]) => l - r);
  for (let i = 1; i < edges.length; i++) {
    const z = edges[i - 1],
      h = edges[i];
    if (h - z < 0.0009) continue;
    let left = a;
    function part(right) {
      if (right - left < 0.001) return;
      if (thick > 0) B(left, y, z, right, y + thick, h, material);
      else face(new V(left, y, z), X.scale(right - left), Z.scale(h - z), material);
    }
    for (const [l, r, u, v] of cuts) {
      if (u >= h || v <= z) continue;
      part(Math.min(l, b));
      left = Math.max(r, left);
    }
    part(b);
  }
}

function perimeter(l, r, y, u, v, d, seed) {
  const wall = [0x646156, 0x514f4a, 0x656661, 0x716960, 0x605b54, 0x3e4445, 0x555d5a];
  const span = X.scale(r - l),
    back = Y.scale(d),
    height = Z.scale(v - u);
  face(new V(l, y + d, u), span, height, new M(wall[seed % wall.length], 0.12));
  face(new V(l, y, u), back, height, shell);
  face(new V(r, y, u), height, back, shell);
  face(new V(l, y, u), span, back, new M(0x898479, 0.12));
  face(new V(l, y, v), back, span, paper);
}

function blind(l, r, y, v, drop, dice) {
  const z = v - drop;
  const mat = new M(dice.pick(shades), 0.18);
  face(new V(l, y, z), X.scale(r - l), Z.scale(drop), mat);
  B(l, y - 0.019, z - 0.024, r, y + 0.026, z + 0.016, steel);
  for (let t = z + 0.113; t < v - 0.07; t += 0.109)
    face(new V(l, y - 0.017, t), X.scale(r - l), new V(0, 0.014, 0.029), new M(0x77736a));
}

function reading(l, r, y, z, h, d, dice) {
  const w = r - l;
  B(l + 0.042, y + d * 0.55, z, r - 0.038, y + d * 0.887, z + 0.231, new M(0x795d44, 0.0218));
  B(l + 0.029, y + d * 0.483, z + 0.224, r - 0.019, y + d * 0.868, z + 0.287, ash);
  const m = l + w * dice.sample(0.316, 0.677);
  if (h - z > 0.97 && w > 0.883 && dice.sample() < 0.592) {
    B(m - 0.022, y + d * 0.66, z + 0.287, m + 0.028, y + d * 0.73, z + 0.548, steel);
    B(m - 0.238, y + d * 0.629, z + 0.412, m + 0.247, y + d * 0.705, z + 0.726, shadow);
    face(
      new V(m - 0.204, y + d * 0.626, z + 0.436),
      X.scale(0.413),
      Z.scale(0.269),
      new M(dice.pick([0x55697c, 0x747873, 0x41484d])),
    );
  } else {
    B(l + 0.066, y + d * 0.599, z + 0.292, l + 0.415, y + d * 0.823, z + 0.339, paper);
    B(l + 0.071, y + d * 0.587, z + 0.334, l + 0.429, y + d * 0.811, z + 0.354, new M(dice.pick(binders)));
  }
  if (w < 1.19 || h - z < 0.865) return;
  const end = m < (l + r) * 0.5 ? r - 0.085 : m - 0.326;
  for (let a = Math.max(l + 0.09, end - 0.394); a < end - 0.071; ) {
    const b = a + dice.sample(0.034, 0.071),
      v = z + dice.sample(0.482, 0.721);
    B(a, y + d * 0.549, z + 0.284, b, y + d * 0.765, v, new M(dice.pick(binders), 0.18));
    face(new V(a + 0.006, y + d * 0.54, z + 0.372), X.scale(b - a - 0.012), Z.scale(0.015), paper);
    a = b + 0.009;
  }
}

function cabinet(l, r, y, z, h, d, seed, dice, exhibit) {
  const w = r - l;
  const separation = exhibit ? 0.654 : 0.51;
  const levels = Math.max(1, Math.min(3, Math.floor((h - z - 0.247) / separation)));
  for (let j = 0; j < levels; j++) {
    const sill = z + 0.141 + j * separation;
    B(l + 0.066, y + d * 0.398, sill, r - 0.061, y + d * 0.862, sill + 0.049, exhibit ? ash : steel);
    let i = 0;
    for (let a = l + 0.158; a < r - 0.34; a += dice.sample(0.293, 0.47), i++) {
      const top = sill + dice.sample(0.177, 0.426);
      const paint = new M(dice.pick(binders), 0.184);
      if (exhibit && (seed + i + j) % 4 === 2) {
        const p = new V(a + 0.103, y + d * 0.591, sill + 0.231);
        B(a + 0.014, y + d * 0.534, sill + 0.041, a + 0.188, y + d * 0.719, sill + 0.107, slate);
        ring(p, X, Z, 0.118, 0.012, paint, 10);
        ring(p, new V(0.586, 0.811, 0), Z, 0.145, 0.009, steel, 11);
      } else if ((seed + i) % 4 === 1) {
        pole(a + 0.087, y + d * 0.651, sill + 0.048, top, 0.087, paint, 7);
        pole(a + 0.087, y + d * 0.651, top, top + 0.035, 0.066, steel, 7);
        B(a + 0.037, y + d * 0.641 - 0.088, top - 0.104, a + 0.138, y + d * 0.623, top - 0.048, paper);
      } else {
        B(a, y + d * 0.538, sill + 0.047, a + 0.181, y + d * 0.758, top, paint);
        B(a + 0.03, y + d * 0.528, top - 0.071, a + 0.14, y + d * 0.563, top - 0.029, paper);
      }
    }
  }
  for (const x of [l + 0.067, r - 0.107])
    B(x, y + d * 0.409, z, x + 0.045, y + d * 0.847, z + levels * separation, slate);
  if (exhibit && h - z > 1.538) {
    const above = z + levels * separation + 0.079;
    const board = new M(seed % 3 === 1 ? 0x354f48 : 0x3f525c, 0.13);
    if (above < h - 0.269) {
      B(l + 0.122, y + d * 0.826, above, r - 0.119, y + d * 0.933, h - 0.093, board);
      B(l + 0.131, y + d * 0.806, above, r - 0.124, y + d * 0.841, above + 0.043, ash);
      for (let k = 0; k < 7; k++) {
        const x = l + 0.18 + (w * (k + 1)) / 9.52;
        const a = above + 0.07 + (h - above - 0.214) * Math.abs(Math.sin(k * 0.71 + seed));
        face(
          new V(x, y + d * 0.816, above + 0.054),
          X.scale(0.076),
          Z.scale(a - above - 0.054),
          new M(k % 2 ? 0xc5b17d : 0xb3cac4),
        );
      }
    }
  }
}

function lobby(l, r, y, z, h, d, seed) {
  B(l + 0.095, y + d * 0.347, z + 0.022, r - 0.103, y + d * 0.799, z + 0.037, new M(0x383a3a, 0.176));
  const mid = (l + r) * 0.5;
  for (const x of [l + 0.191, mid, r - 0.318]) B(x, y + d * 0.88, z, x + 0.095, y + d * 0.93, h, ash);
  for (const x of [l + 0.239, mid + 0.107]) {
    const w = (r - l) * 0.5 - 0.389;
    if (w < 0.128) continue;
    B(x, y + d * 0.807, z + 0.951, x + w, y + d * 0.882, z + 1.96, slate);
    for (let i = 0; i < 3; i++) {
      const w2 = w * 0.21;
      const t = x + 0.054 + i * w * 0.291;
      B(t, y + d * 0.802, z + 1.221, t + w2, y + d * 0.826, z + 1.764, paper);
      B(t, y + d * 0.798, z + 1.551, t + w2, y + d * 0.816, z + 1.691, new M(binders[(seed + i) % binders.length]));
    }
  }
}

// Configure the room depth independently of its sheet position. Optional
// reverse builds opposing corridor walls from the same measured limits.
export function labBay(l, r, y, z, h, d, seed, style = 'desk', reverse = false) {
  if (reverse) {
    place(new V(l + r, 2 * y, 0), X.scale(-1), () => labBay(l, r, y, z, h, d, seed, style));
    return;
  }
  const dice = new Dice(((seed + 7801) * 2654435761) >>> 0);
  const ground = z < 3.6;
  const clear = style === 'entry' || style === 'display';
  perimeter(l, r, y, z, h, d, seed);
  face(new V(l, y, z), X.scale(r - l), Z.scale(h - z), glazing(ground ? shopPane : upperPane));
  for (const x of [l, r]) B(x - 0.032, y - 0.051, z, x + 0.032, y + 0.052, h, slate);
  for (const t of [z, h - 0.063]) B(l, y - 0.052, t, r, y + 0.067, t + 0.064, steel);
  if (style === 'entry') lobby(l, r, y, z, h, d, seed);
  else if (style === 'display' || style === 'shelf') cabinet(l, r, y, z, h, d, seed, dice, style === 'display');
  else if (h - z > 0.414 && r - l > 1.011) reading(l, r, y, z, h, d, dice);
  if ((seed % 5 !== 0 || clear) && h - z > 0.559) {
    const width = r - l;
    const length = width * (clear ? 0.738 : 0.514);
    const start = (r + l - length) * 0.5;
    B(start, y + d * 0.367, h - 0.105, start + length, y + d * 0.464, h - 0.031, steel);
    B(start + 0.037, y + d * 0.381, h - 0.122, start + length - 0.031, y + d * 0.452, h - 0.095, lamp);
  }
  if (!clear && h - z > 0.638) {
    const n = Math.max(1, Math.round((r - l) / 1.301));
    for (let i = 0; i < n; i++)
      if (dice.sample() < (ground ? 0.219 : 0.425)) {
        blind(
          l + (i * (r - l)) / n + 0.019,
          l + ((i + 1) * (r - l)) / n - 0.02,
          y + 0.126,
          h,
          dice.sample(0.119, 0.721) * (h - z),
          dice,
        );
      }
  }
}
