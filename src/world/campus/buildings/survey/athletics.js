// Warren Stevens Building. The main volume, Spadina projection and low
// canopy have separate survey IDs. The red sheet turns over the edge
// between the first two. Window stations on the service sides, concrete
// tie spacing, the visible rooms and the painted banners are estimates.
import { M, glazing, quad, rod, B, wall, sign, lid, lamp, black, zinc, shade, v } from '../robarts/cast.js';
import { boardForm, exposedAggregate } from '../../../../engine/materials/masonry.js';
import { gallery, pennant } from './athletics-rooms.js';
import { emitter } from '../design.js';
import { cafe, harbordLanding } from './athletics-harbord.js';
import { spadinaEntry } from './athletics-west.js';
import { athleticsRoof } from './athletics-roof.js';

const graphite = new M(0x403f3e, 0.271);
const sand = new M(0xb6ab99, boardForm),
  gravel = new M(0x948a7d, exposedAggregate);
const chalk = new M(0xccc3b2, boardForm),
  cutting = new M(0x746b60, 0.0212);
const coats = [0xb5ab98, 0xb4a996, 0xb9af9d, 0xb4a996, 0xb7ad9d].map((c) => new M(c, boardForm));
const rib = new M(0xa53431, 0.363),
  red = new M(0x972421, 0.37);
const oxide = new M(0x63201e, 0.28),
  wine = new M(0x812527, 0.313);
const paint = new M(0x202c46, 0.291),
  chalkLine = new M(0xe2dacc, 0.341);
const walkway = new M(0xb3afa6, 0.0214),
  grout = new M(0x7d7a74, 0.2);

// Horizontal shutter lines continue through the clipped corner. A bevel
// catches raking light at the top of each lift, with a set-back joint below.
function pour(f, a, b, z, h, d = 0, back = -0.37) {
  if (b - a < 0.006 || h - z < 0.008) return;
  f.ledge(a, b, z, h, back, d, gravel);
  const w = b - a,
    rows = Math.max(1, Math.round((h - z) / 1.131));
  const pitch = (h - z) / rows;
  const seed = Math.floor((Math.abs(f.o.x) + a) * 311);
  const n = Math.max(1, Math.round(w / 3.613));
  for (let j = 0; j < rows; j++) {
    const lo = z + j * pitch,
      hi = lo + pitch;
    const front = d + 0.031 + 0.002 * ((j + seed) % 3);
    f.panel(a, b, lo, lo + 0.017, d + 0.014, cutting);
    quad(
      f.at(b, lo + 0.017, d + 0.011),
      f.at(a, lo + 0.017, d + 0.011),
      f.at(a, lo + 0.036, front),
      f.at(b, lo + 0.036, front),
      sand,
    );
    quad(
      f.at(b, hi - 0.018, front),
      f.at(a, hi - 0.018, front),
      f.at(a, hi, d + 0.009),
      f.at(b, hi, d + 0.009),
      chalk,
    );
    for (let k = 0; k < n; k++) {
      const l = a + (k * w) / n,
        r = l + w / n;
      f.panel(l + 0.003, r - 0.003, lo + 0.035, hi - 0.017, front, coats[(seed + j * 3 + k * 2) % 5]);
      if (j === 0 && k) f.panel(l - 0.005, l + 0.005, z + 0.024, h - 0.039, front + 0.005, cutting);
      if (hi > 10.118 || pitch < 0.568 || w / n < 1.16) continue;
      for (let t = 0; t < 3; t++) {
        const x = l + ((t + 0.5) * (r - l)) / 3,
          e = lo + pitch * 0.54;
        // Short tapered recesses in the lower concrete.
        const q = (i, r, d) => f.at(x + Math.cos((i * Math.PI) / 3) * r, e + Math.sin((i * Math.PI) / 3) * r, d);
        for (let i = 0; i < 6; i++) {
          quad(
            f.at(x, e, front + 0.002),
            q(i, 0.021, front + 0.004),
            q(i + 1, 0.021, front + 0.004),
            f.at(x, e, front + 0.002),
            cutting,
          );
          quad(
            q(i, 0.021, front + 0.004),
            q(i + 1, 0.021, front + 0.004),
            q(i + 1, 0.032, front + 0.008),
            q(i, 0.032, front + 0.008),
            i < 3 ? gravel : chalk,
          );
        }
      }
    }
  }
}

// Folded and inclined standing seams under a deep concrete head. Narrow
// triangular buttresses separate the north, south and east return spans.
function siding(f, a, b, z, h, toe, bend, face) {
  const r = (x, k, d = 0) => {
    const [e, s] = [
      [z, toe],
      [bend, face],
      [h, face],
    ][k];
    return f.at(x, e, s + d);
  };
  for (let k = 0; k < 2; k++) {
    quad(r(b, k), r(a, k), r(a, k + 1), r(b, k + 1), k ? red : rib);
    const count = Math.round((b - a) / 0.296);
    for (let j = 0; j < count; j++) {
      const x = a + ((b - a) * (j + 0.5)) / count;
      const section = (l, u, dl, du, m) => quad(r(u, k, du), r(l, k, dl), r(l, k + 1, dl), r(u, k + 1, du), m);
      section(x - 0.043, x - 0.012, 0.002, 0.052, oxide);
      section(x - 0.012, x + 0.012, 0.052, 0.052, k ? rib : red);
      section(x + 0.012, x + 0.043, 0.052, 0.002, wine);
    }
  }
  f.ledge(a, b, z - 0.082, z + 0.048, toe - 0.156, toe + 0.079, zinc);
  f.ledge(a, b, z + 0.035, z + 0.064, toe - 0.114, toe + 0.084, chalkLine);
  f.ledge(a, b, bend - 0.058, bend + 0.032, face - 0.053, face + 0.087, wine);
  for (const x of [a, b]) {
    const pts = [r(x, 0), r(x, 1), r(x, 2), f.at(x, h, toe)];
    quad(...(x === a ? pts.reverse() : pts), sand);
    f.ledge(x - 0.077, x + 0.077, bend, h, face - 0.073, face + 0.096, oxide);
  }
}

function hood(f, w, h, d) {
  const soffit = h - 2.942;
  pour(f, -0.041, w + 0.041, soffit, h, d, d - 3.671);
  f.ledge(-0.06, w + 0.06, soffit - 0.073, soffit, d - 3.662, d - 0.023, wine);
  f.ledge(-0.035, w + 0.035, soffit - 0.089, soffit - 0.063, d - 0.21, d + 0.008, oxide);
  f.ledge(-0.06, w + 0.06, h - 0.059, h + 0.061, d - 0.55, d + 0.068, zinc);
  for (let x = 0.77; x < w - 0.16; x += 2.621)
    f.ledge(x - 0.015, x + 0.015, soffit - 0.085, soffit - 0.067, d - 3.45, d - 0.121, oxide);
}

function haunch(f, x, d, h) {
  // Angled shoulders and the dark circular recess in the board form.
  f.ledge(x - 0.654, x + 0.654, 11.836, h, -1.733, -1.211, sand);
  const p = (dx, z, t) => f.at(x + dx, z, t);
  for (const s of [-1, 1]) {
    const t = s * 0.151;
    const q = [p(t, 11.906, d), p(t, 14.669, -1.225), p(t, 11.906, -1.225)];
    if (s < 0) q.reverse();
    quad(...q, q[2], sand);
    rod(p(t, 11.897, d), p(t, 14.657, -1.209), 0.038, zinc, 5);
    rod(p(t, 12.812, -0.548), p(t + 0.009 * s, 12.812, -0.548), 0.289, cutting, 14);
    rod(p(t + 0.009 * s, 12.812, -0.548), p(t + 0.015 * s, 12.812, -0.548), 0.24, shade, 14);
  }
  quad(p(0.151, 11.906, d), p(-0.151, 11.906, d), p(-0.151, 14.669, -1.225), p(0.151, 14.669, -1.225), sand);
}

function louvers(f, a, b, z, h, d) {
  f.ledge(a, b, z, h, d - 0.101, d, oxide);
  f.panel(a + 0.054, b - 0.054, z + 0.071, h - 0.047, d + 0.008, black);
  for (let y = z + 0.146; y < h - 0.061; y += 0.157) {
    quad(
      f.at(b - 0.087, y, d + 0.144),
      f.at(a + 0.087, y, d + 0.144),
      f.at(a + 0.087, y + 0.102, d + 0.033),
      f.at(b - 0.087, y + 0.102, d + 0.033),
      wine,
    );
    f.panel(a + 0.079, b - 0.079, y - 0.021, y, d + 0.147, rib);
  }
  for (let x = a + 0.695; x < b - 0.095; x += 1.392)
    f.ledge(x - 0.017, x + 0.017, z, h, d + 0.011, d + 0.071, graphite);
  for (const x of [a, b]) f.ledge(x - 0.042, x + 0.042, z, h, d - 0.029, 0.069, sand);
  f.ledge(a, b, z - 0.078, z + 0.027, d - 0.043, 0.117, zinc);
  f.ledge(a, b, h - 0.041, h + 0.018, d - 0.043, 0.034, cutting);
}

// Projection 138818 is a single continuous sloping red return at the top.
// Spadina has deep horizontal intake slots and one double-height glazed bay.
export function athleticsWest(f, id, i, z, h) {
  const w = f.width;
  if (f.n.x > 0.92) return; // Attached edge against the main building.
  if (f.n.x > -0.92 || w < 24) {
    pour(f, 0, w, z, h);
    return;
  }
  const openings = [
    [2.628, 19.433],
    [22.954, 36.274],
    [39.407, 51.312],
    [54.991, w - 2.076],
  ];
  let cursor = 0;
  for (const [j, [a, b]] of openings.entries()) {
    if (j === 1) {
      // The short leg of the projection opens onto a sheltered path.
      pour(f, cursor, a, 3.13, 9.527, 0, -3.316);
      spadinaEntry(f, 15.944, a, pour);
    } else pour(f, cursor, a, z, 9.527);
    if (j === 3) {
      gallery(f, a, b, 0.217, 9.527, -0.844, 2.237, 'lobby');
      pour(f, a, b, z, 0.217);
      f.ledge(a, b, 4.537, 4.976, -0.875, 0.021, wine);
      f.ledge(a, b, 4.488, 4.538, -0.901, 0.046, oxide);
      for (const x of [a, b]) f.ledge(x - 0.061, x + 0.062, z, 9.523, -1.04, 0.04, sand);
    } else {
      if (j !== 0) pour(f, a, b, z, 0.269);
      if (j === 2) {
        pour(f, a, b, 0.269, 6.486);
        pennant(f, (a + b) / 2, 0.523, 0.063, b - a - 0.91, 2.567, false);
      } else {
        const end = j === 0 ? 15.944 : b;
        if (j === 0) {
          pour(f, a, end, z, 0.269);
          pour(f, end, b, 3.131, 6.486, 0, -3.367);
        }
        gallery(f, a, end, 0.269, 3.887, -1.43, j === 0 ? 1.721 : 1.989, 'pool');
        pour(f, a, end, 3.887, 6.486);
        f.ledge(a, end, 3.851, 3.902, -1.526, 0.086, zinc);
      }
      louvers(f, a, b, 6.486, 9.527, -0.87);
    }
    cursor = b;
  }
  pour(f, cursor, w, z, 9.527);
  pour(f, 0, w, 9.527, h);
  f.ledge(0, w, h - 0.094, h + 0.071, -0.897, 0.091, zinc);
}

function harbord(f, z, h) {
  const w = f.width;
  // The corner signs stand on a solid shoulder over the wind lobby.
  pour(f, 0, 7.941, z, 12.289, 0, -2.191);
  pour(f, 7.941, 23.984, z, 6.011, 0.015, -1.326);
  gallery(f, 7.941, 23.984, 6.011, 8.993, -0.94, 4.11, 'sport');
  pour(f, 7.941, 23.984, 8.993, 12.289);
  pour(f, 23.984, w - 8.217, z, 7.771);
  const width = (w - 8.217 - 23.984) / 4;
  for (let i = 0; i < 4; i++) {
    const a = 23.984 + width * i;
    gallery(f, a + 0.264, a + width - 0.254, 7.771, 10.078, -0.604, 3.217, 'sport');
    for (const x of [a, a + width - 0.254]) pour(f, x, x + 0.26, 7.771, 10.078);
  }
  pour(f, 23.984, w - 8.217, 10.078, 12.289);
  pour(f, w - 8.217, w, z, 12.289);
  sign(f, '55 HARBORD ST', 4.02, 10.177, 6.412, 0.417, 0.064, paint);

  for (const x of [6.7, 21.522, 40.361, 59.227, w - 6.215]) {
    haunch(f, x, 1.449, 17.641);
  }
  for (const [a, b] of [
    [6.768, 21.452],
    [21.606, 40.292],
    [40.437, 59.142],
    [59.308, w - 6.287],
  ]) {
    siding(f, a, b, 12.246, 17.638, 0.011, 14.411, -1.389);
  }
  for (const [a, b] of [
    [0, 6.749],
    [w - 6.266, w],
  ]) {
    pour(f, a, b, 12.271, 17.641, -1.321, -1.71);
    f.ledge(a, b, 12.242, 12.298, -1.39, 0.039, zinc);
  }
  hood(f, w, h, 0.263);
}

// North entrance at the end of the pedestrian spur from Harbord. Keep
// the original two door stations on the chamfer, and the path by the café.
function northLobby(f, z, h) {
  const w = f.width;
  const c = 195.59 - f.o.x;
  pour(f, 0, 1.944, z, h, 0.146, -1.943);
  gallery(f, 1.944, 8.716, 0.178, h, -0.614, 6.072, 'harbord', c);
  cafe(f, 8.716, 13.748, h);
  pour(f, 13.748, 16.114, z, h);
  gallery(f, 16.114, 29.576, 0.391, h, -0.095, 3.967, 'office');
  pour(f, 16.114, 29.576, z, 0.391);
  for (const [l, r] of [
    [29.576, 32.667],
    [43.529, 46.624],
    [57.783, w],
  ]) {
    pour(f, l, r, z, h);
  }
  for (const [a, b] of [
    [32.667, 43.529],
    [46.624, 57.783],
  ]) {
    pour(f, a, b, z, 0.663);
    gallery(f, a, b, 0.663, h, -0.529, 3.841, 'pool');
  }
}

function lower(f, z, h, points) {
  const w = f.width;
  if (f.n.y > 0.999 && w > 35) return northLobby(f, z, h);
  if (f.n.x < -0.2 && f.n.y > 0.2 && w > 10) {
    for (const [a, b] of [
      [0, 2.605],
      [w - 1.431, w],
    ])
      pour(f, a, b, z, h);
    for (const [a, b] of [
      [2.605, 0.56 * w],
      [0.56 * w, w - 1.431],
    ]) {
      gallery(f, a, b, 0.134, h, -0.192, 2.897, 'lobby', w * (a < 3 ? 0.43 : 0.69));
    }
    return;
  }
  if (f.n.y < -0.98 && w > 43) {
    const step = w / 5;
    for (let i = 0; i < 5; i++) {
      const a = step * i;
      pour(f, a, a + 1.777, z, h);
      pour(f, a + 1.777, a + step, z, 0.88);
      gallery(f, a + 1.777, a + step, 0.88, h, -0.517, 3.42, 'pool');
    }
    return;
  }
  // Three pairs of powered doors around the concrete pier on Classic Avenue.
  if (f.n.y < -0.65 && w > 3.67 && w < 6 && f.o.x > 235 && f.o.x < 246) {
    gallery(f, 0, w, 0.168, h, -0.181, 5.313, 'classic', w / 2);
    return;
  }
  if (f.n.x < -0.95 && w > 60) {
    pour(f, 0, 2.44, z, h);
    pour(f, w - 1.818, w, z, h);
    return;
  }
  if (points.length && w > 3.81) {
    gallery(f, 0, w, 0.143, h, -0.178, 2.221, 'lobby', points[0]);
    return;
  }
  if (f.n.x > 0.98 && w > 62) {
    // Shared wall with Benson. The short exposed run faces the north alley.
    pour(f, 0, w, z, h);
    return;
  }
  pour(f, 0, w, z, h);
}

function classic(f, z, h) {
  const w = f.width;
  // Deep pitched ribbon of roof glazing faces the pedestrian lane.
  pour(f, 0, w, z, 10.981);
  const dx = w / 5;
  for (let i = 0; i < 5; i++) {
    const l = i * dx,
      r = l + dx;
    pour(f, l, l + 0.92, 10.981, 13.377);
    const k = Math.max(2, Math.round((dx - 0.92) / 1.243));
    const a = l + 0.92,
      step = (dx - 0.92) / k;
    for (let j = 0; j < k; j++) {
      const x = a + step * j,
        y = x + step;
      const p = (u, v) => f.at(u, 10.981 + 2.396 * v, 0.065 - 1.333 * v);
      quad(p(y, 0), p(x, 0), p(x, 1), p(y, 1), glazing(-7));
      rod(p(x, 0), p(x, 1), 0.061, oxide, 5);
      f.ledge(x, y, 12.867, 12.943, -3.649, -1.592, j % 5 === 2 ? lamp : zinc);
    }
    f.panel(a, r, 10.917, 13.66, -3.651, shade);
    f.ledge(a, r, 10.934, 11.003, -3.661, 0.111, zinc);
    f.ledge(a, r, 13.322, 13.408, -3.708, -1.205, oxide);
    siding(f, l, r, 13.377, 17.638, -1.228, 14.606, -1.653);
  }
  hood(f, w, h, 0.193);
}

export function athletics(f, z, h, points, id) {
  if (id === 138821) {
    pour(f, 0, f.width, z, h);
    f.ledge(-0.013, f.width + 0.013, h - 0.036, h + 0.062, -0.253, 0.107, zinc);
    return;
  }
  if (h < 6) return lower(f, z, h, points);
  const w = f.width;
  if (f.n.y > 0.98) return harbord(f, z, h);
  if (f.n.x < -0.98) {
    const a = 2.396,
      b = w - 2.377;
    for (const [l, r] of [
      [0, a],
      [b, w],
    ]) {
      pour(f, l, r, z, 17.638);
      f.ledge(l, r, 13.58, 17.615, -0.069, 3.431, sand);
    }
    // The metal fold starts on the 13.62 m western projection. There
    // is no upper red backing at its base, and no duplicate west wall.
    siding(f, a, b, 13.656, 17.636, 2.677, 15.143, -0.142);
    hood(f, w, h, 1.364);
    return;
  }
  if (f.n.y < -0.98 && w > 50) return classic(f, z, h);
  if (w < 4) return pour(f, 0, w, z, h);
  pour(f, 0, w, z, 14.266);
  for (let j = 0; j < 5; j++) {
    const a = (w * j) / 5,
      b = (w * (j + 1)) / 5;
    pour(f, a, a + 0.536, 14.266, 17.638);
    siding(f, a + 0.526, b, 14.266, 17.638, 0.014, 15.233, -0.824);
  }
  hood(f, w, h, 0.204);
}

function forecourt() {
  // Maintain the full-width access from both marked pedestrian paths.
  // Keep the angled walk clear of the narrow service pier on Classic.
  const path = [
    [168.487, 171.148],
    [167.557, 173.243],
    [174.115, 184.023],
    [194.171, 190.922],
    [193.985, 195.693],
    [196.817, 195.725],
    [196.862, 190.951],
    [201.161, 190.981],
    [201.461, 187.562],
    [253.496, 187.861],
    [253.847, 183.971],
    [188.906, 183.985],
    [176.829, 180.298],
  ];
  lid(path, 0.129, walkway);
  for (const y of [191.887, 193.411, 194.86]) B(194.16, y, 0.125, 196.726, y + 0.018, 0.134, grout);
  for (let i = 1; i <= 8; i++) {
    const a = 176.302 + i * 1.544,
      y = 181.272 + (a - 176.302) * 0.297;
    rod(v(a, y, 0.128), v(a - 1.058, y + 3.601, 0.128), 0.012, grout, 4);
  }
  for (let i = 0; i < 27; i++) {
    const x = 189.597 + i * 2.336;
    B(x, 184.703, 0.121, x + 0.021, 187.427, 0.135, grout);
  }
  for (const y of [185.873, 187.224, 188.834, 190.14]) B(194.316, y, 0.126, 200.467, y + 0.017, 0.136, grout);
  const south = [
    [229.69, 113.106],
    [229.761, 117.782],
    [235.369, 122.106],
    [241.477, 123.114],
    [246.113, 121.027],
    [248.756, 114.296],
    [246.764, 113.983],
    [244.293, 117.923],
    [236.513, 117.596],
    [232.815, 114.823],
  ];
  lid(south, 0.131, walkway);
  // The campus paving follows the actual bend 166 mm above datum.
  // Set the nosing and the lines of drainage slots on that surface.
  const arc = [
    [
      [236.08, 121.6],
      [231.28, 118.78],
    ],
    [
      [241.15, 122.57],
      [236.18, 121.64],
    ],
    [
      [245.61, 120.77],
      [241.33, 122.55],
    ],
  ];
  for (const [a, b] of arc) {
    const f = wall(a, b),
      w = f.width / 2;
    f.ledge(w - 1.429, w + 1.429, 0.124, 0.171, -0.192, 0.334, cutting);
    f.ledge(w - 1.324, w + 1.324, 0.163, 0.176, 0.337, 0.462, graphite);
    for (let i = -26; i <= 26; i++)
      f.ledge(w + i * 0.049 - 0.009, w + i * 0.049 + 0.009, 0.174, 0.181, 0.338, 0.462, zinc);
    for (const dx of [-1.58, 1.58]) {
      const u = w + dx;
      f.ledge(u - 0.065, u + 0.065, 0.334, 0.731, -0.089, 0.085, graphite);
      f.ledge(u - 0.086, u + 0.086, 0.243, 0.335, -0.089, 0.122, zinc);
    }
  }
  // The pier is solid on the street side. Use the actual clipped faces
  // to carry its low rubbing course, joints and the lid of the plinth.
  const pier = [
    [235.77, 117.54],
    [237.31, 118.45],
    [240.88, 119.12],
    [243.45, 118.05],
    [243.76, 117.57],
    [235.77, 117.54],
  ];
  for (let i = 1; i < pier.length; i++) {
    const f = wall(pier[i - 1], pier[i]),
      w = f.width;
    f.ledge(0, w, 0.091, 0.32, -0.038, 0.086, gravel);
    f.ledge(0, w, 0.319, 0.349, 0.031, 0.103, cutting);
    f.ledge(0, w, 4.53, 4.672, -0.049, 0.067, sand);
    for (let j = 0; j < 5; j++) {
      const u = ((j + 0.5) * w) / 5;
      for (const h of [0.619, 1.844, 3.019, 4.157]) {
        const p = f.at(u, h, 0.029);
        rod(p, p.add(f.n.scale(0.012)), 0.021, grout, 8, 0.015);
      }
    }
    if (w > 3 && i !== pier.length - 1) {
      // Tactile plate and two powered-entry switches set into the pier.
      for (const x of [0.417, w - 0.417]) {
        f.ledge(x - 0.109, x + 0.109, 0.841, 1.241, 0.012, 0.07, zinc);
        f.ledge(x - 0.094, x + 0.094, 0.887, 1.196, 0.061, 0.077, paint);
        rod(f.at(x, 1.028, 0.073), f.at(x, 1.028, 0.091), 0.062, zinc, 16, 0.057);
      }
    }
  }
  B(230.616, 117.577, 4.675, 247.851, 122.588, 4.797, gravel);
  for (let j = 0; j < 8; j++) {
    const x = 231.507 + j * 2.067;
    B(x, 117.704, 4.652, x + 0.053, 122.479, 4.683, graphite);
  }
  for (const x of [233.614, 238.916, 244.232]) {
    for (const dx of [-0.429, 0.429]) B(x + dx - 0.038, 119.454, 4.536, x + dx + 0.038, 119.594, 4.695, graphite);
    B(x - 0.533, 119.413, 4.551, x + 0.533, 119.642, 4.668, black);
    B(x - 0.496, 119.433, 4.536, x + 0.496, 119.623, 4.571, lamp);
  }
}

export function athleticsFinish() {
  forecourt();
  harbordLanding();
  athleticsRoof();
  const visor = [
    [176.59, 184.62],
    [181.88, 188.2],
    [250.52, 188.75],
    [254.45, 185.12],
    [255.04, 185.09],
  ];
  lid(visor, 5.793, gravel);
  lid(visor, 4.753, sand, true);
  const ceiling = wall([181.88, 188.2], [250.52, 188.75]);
  for (let j = 0; j < 41; j++) {
    const x = 0.335 + j * 1.702;
    ceiling.ledge(x, x + 0.053, 4.69, 4.762, -3.63, -0.039, cutting);
    if (j % 3 !== 1 || (x > 9.26 && x < 16.589)) continue;
    ceiling.ledge(x - 0.639, x + 0.641, 4.617, 4.731, -2.386, -2.114, graphite);
    ceiling.ledge(x - 0.603, x + 0.613, 4.596, 4.619, -2.356, -2.144, j % 4 ? lamp : zinc);
    if (j === 7 || j === 19 || j === 31) emitter(ceiling.at(x, 4.412, -2.3), 4.989, 65, 0xffedd1);
  }
  const rim = wall([176.59, 184.62], [181.88, 188.2]);
  pour(rim, 0, rim.width, 5.773, 10.756, -0.143, -0.581);
  pennant(rim, rim.width * 0.532, 4.797, 0.092, 2.67, 5.753);
  const returnWall = wall([181.824, 188.174], [184.549, 184.623]);
  pour(returnWall, 0, returnWall.width, 5.782, 10.747);
  sign(returnWall, '55 HARBORD ST', returnWall.width / 2, 9.334, 3.654, 0.319, 0.06, paint);
  const shoulder = [
    [176.596, 184.564],
    [181.785, 188.063],
    [184.558, 184.627],
  ];
  lid(shoulder, 10.775, zinc);
}
