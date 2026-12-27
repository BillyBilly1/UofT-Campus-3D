// 110 Charles West. Walk 201, 880–892 s and the architect's entrance,
// model, hand sketch and garden views. A low bronze and rubble stone
// pavilion joins the tall smooth stone wing, with a red door recessed
// into the return. Off the street the two long blocks form a second court.
import { M, B, v, rod, pole, quad, reveal, base, ash, light, bronze, metal, pale, lamp, letters } from './common.js';
import { Dice } from '../design.js';
import { landing } from '../victoria/landings.js';
import { block } from '../../../../engine/geometry/context.js';
const grey = new M(0xa99f91, 0.0216),
  stone = new M(0xbfb8a9, 0.0216),
  blockSet = [0xbdb8ad, 0xc7c1b4, 0xbab3a8, 0xc2beb9].map((c) => new M(c, 0.0216)),
  buff = new M(0xd1c7b9, 0.0216),
  rough = new M(0xaaa391, 0.0216),
  steel = new M(0x4c4c4c, 0.37),
  brass = new M(0x704532, 0.349),
  vermilion = new M(0x96432c, 0.33),
  oak = new M(0x80593b, 0.229),
  soil = new M(0x59402f, 0.0218),
  curb = new M(0xb8afa3, 0.0214);

function masonry(f, a, b, z, h, rubble = false) {
  if (b - a < 0.011 || h - z < 0.054) return;
  const d = new Dice(Math.round(f.o.x * 73 + f.o.y * 11 + a * 337 + z * 19));
  const step = rubble ? 0.148 : 0.361;
  f.panel(a, b, z, h, -0.009, grey);
  for (let j = Math.floor(z / step); j * step < h - 0.011; j++) {
    const lo = Math.max(j * step, z),
      hi = Math.min((j + 1) * step, h);
    if (hi - lo < 0.027) continue;
    for (let x = a; x < b - 0.021; ) {
      const width = rubble ? d.sample(0.303, 0.792) : d.sample(1.025, 1.604);
      const r = Math.min(b, x + (x === a ? width * 0.668 : width));
      const depth = rubble ? d.sample(0.012, 0.053) : 0.013;
      f.panel(x + 0.006, r - 0.008, lo + 0.006, hi - 0.008, depth, d.pick(blockSet));
      if (rubble && depth > 0.037)
        quad(
          f.at(r - 0.008, hi - 0.008, depth),
          f.at(x + 0.006, hi - 0.008, depth),
          f.at(x + 0.006, hi - 0.008, -0.009),
          f.at(r - 0.008, hi - 0.008, -0.009),
          stone,
        );
      x = r;
    }
  }
}
function casework(f, a, b, z, h, lites, depth = -0.186, frame = bronze) {
  reveal(f, a, b, z, h, {
    frame,
    plane: depth,
    depth: 2.99,
    divisions: lites,
    sill: false,
    blind: false,
    tint: 0x665954,
  });
  for (let j = 0; j <= lites; j++) {
    const x = a + (j * (b - a)) / lites;
    f.ledge(x - 0.047, x + 0.043, z, h, depth - 0.035, depth + 0.099, frame);
  }
  for (const t of [z, h - 0.076]) f.ledge(a, b, t, t + 0.081, depth - 0.022, 0.031, frame);
}
function entry(f, z, h) {
  const w = f.width,
    u = w - 7.689,
    lo = landing('charles');
  masonry(f, 0, w, z, lo);
  masonry(f, 0, u - 1.04, lo, 3.692);
  masonry(f, u + 1.04, u + 1.974, lo, 3.697);
  casework(f, u - 1.04, u + 1.04, lo, 3.673, 1, -0.623, bronze);
  const a = u - 0.681,
    b = u + 0.581;
  for (const t of [a, b]) f.ledge(t - 0.091, t + 0.091, lo, 3.373, -0.654, -0.503, vermilion);
  for (const t of [lo, 3.211]) f.ledge(a, b, t, t + 0.154, -0.642, -0.493, vermilion);
  rod(f.at(a + 0.219, 1.317, -0.454), f.at(a + 0.219, 2.192, -0.454), 0.027, brass, 7);
  f.ledge(u - 1.522, u - 1.093, 1.433, 1.59, -0.04, 0.048, bronze);
  casework(f, u + 1.974, w, lo, 3.692, 2, -0.241);
  f.ledge(0, w, 3.568, 3.756, -0.418, 0.196, steel);
  masonry(f, 0, w, 3.737, 4.535, true);
  f.ledge(-0.022, w + 0.011, 4.488, 4.617, -0.312, 0.114, bronze);
  // Low east-west metal lid with an inset louvre among the clerestory.
  casework(f, 0, w * 0.537, 4.583, h - 0.35, 3, -0.154);
  f.ledge(w * 0.537, w * 0.627, 4.568, h - 0.358, -0.191, 0.014, brass);
  for (let j = 0; j < 7; j++) f.ledge(w * 0.539, w * 0.626, 4.61 + j * 0.153, 4.658 + j * 0.153, 0.012, 0.089, metal);
  casework(f, w * 0.628, w, 4.58, h - 0.351, 2, -0.155);
  f.ledge(-0.137, w + 0.121, h - 0.357, h + 0.063, -0.416, 0.182, steel);
}
function pavilion(f, z, h) {
  const w = f.width;
  if (f.n.y < -0.97) return entry(f, z, h);
  if (f.n.y > 0.97) {
    f.panel(0, w, z, 0.596, 0, stone);
    casework(f, 0.408, w - 0.431, 0.596, 3.56, 5, -0.321);
    for (const a of [0, w - 0.428]) masonry(f, a, a + 0.429, 0.596, 3.571, true);
    masonry(f, 0, w, 3.567, 4.568, true);
    casework(f, 0, w, 4.564, h - 0.336, 5);
  } else {
    masonry(f, 0, w, z, 4.603, true);
    f.panel(0, w, 4.603, h - 0.291, 0, steel);
    f.ledge(1.074, 3.214, 2.193, 2.803, 0.031, 0.107, metal);
    letters(f, '110', 2.136, 2.467, 1.013, 0.252, 0.132, buff);
  }
  f.ledge(-0.069, w + 0.055, h - 0.353, h + 0.053, -0.376, 0.173, steel);
}
function street(f, z, h) {
  const w = f.width;
  if (f.n.y < -0.951 && w > 11.7) {
    // The pair of horizontal picture windows turn red at the sliding bays.
    const r = w - 3.211;
    f.panel(0, w, z, 0.616, 0, rough);
    masonry(f, 0, 1.189, 0.613, 3.725, true);
    casework(f, 1.193, 3.472, 0.619, 3.731, 2, -0.181, brass);
    masonry(f, 3.473, 5.686, 0.616, 3.727, true);
    casework(f, 5.682, w, 0.616, 3.725, 3, -0.431, bronze);
    // Low reception desk and lamp behind a real return.
    f.ledge(6.62, w - 0.307, 0.711, 1.308, -2.25, -1.638, oak);
    f.ledge(6.536, w - 0.221, 1.299, 1.389, -2.366, -1.581, ash);
    f.ledge(w - 2.293, w - 1.714, 1.39, 1.797, -1.731, -1.643, metal);
    masonry(f, 0, w, 3.713, 4.446, true);
    f.ledge(-0.037, w + 0.151, 4.379, 4.513, -0.178, 0.145, bronze);
    for (const [bottom, lo, hi, top] of [
      [4.471, 4.824, 6.795, 7.383],
      [7.382, 7.673, 9.493, h],
    ]) {
      masonry(f, 0, r, bottom, lo);
      masonry(f, 0, r, hi, top);
      masonry(f, r, w, bottom, top);
      casework(f, 0, r, lo, hi, 5, -0.211, steel);
      for (const s of [r * 0.181, r * 0.449, r * 0.678]) {
        f.ledge(s - 0.133, s + 0.137, lo, hi, -0.211, -0.055, brass);
        for (const t of [lo + 0.339, hi - 0.332]) f.panel(s - 0.042, s + 0.042, t, t + 0.072, -0.039, light);
      }
    }
  } else if (f.n.y < -0.927 && w > 6) {
    masonry(f, 0, w, z, h);
    f.ledge(0, w, 3.494, 4.539, -0.221, 1.032, steel);
    pole(f.o.x - 1.243, f.o.y - 0.391, 0.071, 3.834, 0.312, buff, 12);
  } else if (z > 1 || w < 4.042) masonry(f, 0, w, z, h);
  else {
    masonry(f, 0, w, z, 4.721, true);
    casework(f, 0.861, w - 0.726, 4.722, 9.178, 3, -0.191);
    masonry(f, 0, 0.861, 4.722, 9.178);
    masonry(f, w - 0.726, w, 4.722, 9.178);
    f.ledge(0.859, w - 0.722, 6.741, 7.167, -0.221, 0.084, steel);
    masonry(f, 0, w, 9.174, h);
  }
  f.ledge(-0.063, w + 0.047, h - 0.109, h + 0.058, -0.156, 0.107, steel);
}
function workroom(f, a, b, z, h, windows, roughBand = true) {
  // A two-storey opening has a dark spandrel across its middle.
  // The upper levels are grouped between load-bearing stone blades.
  const floor = 4.694,
    head = h - 1.023;
  const split = windows.length > 0;
  if (z < 0 && split) {
    const left = a + 0.37,
      right = b - 0.36;
    f.panel(a, b, z, 0.674, 0, grey);
    casework(f, left, right, 0.671, 3.76, Math.max(1, Math.round((right - left) / 1.91)), -0.428);
    for (const [x, u] of [
      [a, left],
      [right, b],
    ])
      masonry(f, x, u, 0.672, 3.76, roughBand);
    masonry(f, a, b, 3.759, floor, roughBand);
  } else if (z < floor) masonry(f, a, b, z, floor, roughBand);
  const lo = Math.max(floor, z);
  if (head < lo + 0.97) return masonry(f, a, b, lo, h);
  let last = a;
  for (const [start, end, n] of windows) {
    const l = a + (b - a) * start,
      r = a + (b - a) * end;
    masonry(f, last, l, lo, h);
    casework(f, l, r, lo, head, n, -0.217);
    if (z < 5) {
      const t = (lo + head) * 0.5;
      f.ledge(l, r, t - 0.648, t + 0.623, -0.236, -0.053, steel);
      f.ledge(l, r, t - 0.612, t + 0.546, -0.049, -0.024, bronze);
    }
    f.ledge(l - 0.074, r + 0.087, lo - 0.113, lo, -0.263, 0.135, metal);
    masonry(f, l, r, head, h);
    last = r;
  }
  masonry(f, last, b, lo, h);
}
function courtFront(f, z, h) {
  const w = f.width;
  if (w > 10)
    workroom(f, 0, w, z, h, [
      [0.093, 0.628, 4],
      [0.791, 0.874, 1],
    ]);
  else if (w > 7) workroom(f, 0, w, z, h, [[0.057, 0.529, 2]]);
  else if (w > 5 && f.n.y < -0.94) {
    masonry(f, 0, w, z, h, true);
    f.ledge(0.317, 1.654, 0.721, 3.991, -0.106, 0.137, bronze);
  } else masonry(f, 0, w, z, h);
  f.ledge(-0.062, w + 0.072, h - 0.101, h + 0.049, -0.177, 0.099, bronze);
}
export function charles(f, z, h, pts, id) {
  const w = f.width;
  if (id === 139327) return pavilion(f, z, h);
  if (id === 139326) return street(f, z, h);
  if (id === 139328) return courtFront(f, z, h);
  if (id === 139325) {
    // The surveyed east door belongs to the small service tower.
    if (pts.length && z < 0) {
      base(f, z, 3.693, pts, rough);
      masonry(f, 0, w, 3.693, h, true);
    } else masonry(f, 0, w, z, h);
    return;
  }
  if (w < 1.18 || h - z < 2.065) return masonry(f, 0, w, z, h);
  if (id === 139329) {
    if (z > 1 || w < 8.7) {
      if (w > 26) {
        masonry(f, 0, w, z, h);
        for (let j = 0; j < 15; j++)
          f.ledge(4.181, 16.927, z + 0.57 + j * 0.191, z + 0.643 + j * 0.191, 0, 0.118, steel);
      } else masonry(f, 0, w, z, h);
    } else if (f.n.x > 0.956) {
      // The narrow east service side faces the neighbouring building.
      const count = 6;
      for (let i = 0; i < count; i++) {
        const a = (i * w) / count,
          b = ((i + 1) * w) / count;
        workroom(f, a, b, z, 13.812, i === 1 || i === 4 ? [] : [[0.273, 0.724, 2]], false);
      }
      masonry(f, 0, w, 13.812, h);
    } else {
      workroom(
        f,
        0,
        w,
        z,
        13.87,
        [
          [0.137, 0.449, 2],
          [0.723, 0.816, 1],
        ],
        false,
      );
      masonry(f, 0, w, 13.875, h);
    }
  } else if (f.n.x < -0.93 && w > 40) {
    const faces = [
      [[0.07, 0.694, 3]],
      [
        [0.138, 0.262, 1],
        [0.551, 0.965, 2],
      ],
      [[0.22, 0.879, 3]],
      [
        [0.369, 0.497, 1],
        [0.688, 0.926, 1],
      ],
    ];
    for (let j = 0; j < 4; j++) workroom(f, (w * j) / 4, (w * (j + 1)) / 4, z, h, faces[j], false);
  } else if (f.n.x < -0.93 && w > 29) {
    masonry(f, 0, 7.827, z, h);
    workroom(
      f,
      7.827,
      19.334,
      z,
      h,
      [
        [0.109, 0.386, 2],
        [0.544, 0.667, 1],
      ],
      false,
    );
    workroom(f, 19.334, w, z, h, [[0.031, 0.836, 6]], false);
  } else if (z > 1) {
    masonry(f, 0, w, z, h);
  } else {
    workroom(
      f,
      0,
      w,
      z,
      h,
      w > 8
        ? [
            [0.097, 0.356, 2],
            [0.735, 0.815, 1],
          ]
        : [],
      false,
    );
  }
  f.ledge(-0.028, w + 0.044, h - 0.113, h + 0.062, -0.241, 0.119, steel);
}
export function mcKinseyYard() {
  B(1121.639, 464.682, 0.068, 1132.497, 469.534, 0.198, curb);
  B(1132.119, 464.667, 0.098, 1145.614, 466.056, 0.191, curb);
  // Thin break-metal canopy and a shallow row of flush downlights.
  B(1126.485, 464.368, 3.338, 1142.489, 469.699, 3.656, steel);
  B(1126.531, 464.312, 3.485, 1142.549, 464.381, 3.719, bronze);
  for (let x = 1127.436; x < 1142; x += 2.113) pole(x, 465.302, 3.318, 3.348, 0.124, lamp, 8);
  for (const x of [1128.726, 1130.024]) {
    for (const y of [467.451, 468.183]) rod(v(x, y, 0.363), v(x, y, 1.239 + (y - 467.451) * 0.455), 0.021, steel, 6);
    rod(v(x, 467.429, 1.228), v(x, 468.238, 1.609), 0.019, steel, 6);
  }
  B(1131.473, 465.364, 0.113, 1142.775, 466.013, 0.493, stone);
  B(1131.567, 465.448, 0.478, 1142.695, 465.92, 0.538, soil);
  for (const x of [1132.114, 1134.693, 1136.876, 1139.101]) B(x, 464.705, 0.186, x + 0.212, 465.199, 0.451, rough);
  B(1131.827, 464.684, 0.416, 1139.476, 465.244, 0.593, buff);
  B(1121.481, 466.724, 0.108, 1127.171, 469.459, 0.937, stone);
  B(1121.568, 466.814, 0.929, 1127.082, 469.332, 0.998, soil);
  B(1126.719, 466.513, 0.113, 1127.187, 468.131, 1.143, pale);
  B(1131.626, 470.228, 6.07, 1132.483, 471.072, 10.269, rough);
  for (const t of [1131.846, 1132.179]) B(t, 470.367, 10.261, t + 0.228, 470.862, 10.583, metal);
  // Long strip of limestone bench and the gravel walk in the inner court.
  B(1118.628, 480.348, 0.083, 1138.501, 502.732, 0.184, curb);
  B(1122.112, 481.482, 0.177, 1131.693, 498.053, 0.217, new M(0x607439, 0.0217));
  B(1121.842, 481.751, 0.208, 1122.091, 498.27, 0.475, stone);
  B(1122.027, 498.061, 0.144, 1133.731, 498.44, 0.462, stone);
  B(1120.796, 481.677, 0.189, 1121.819, 498.094, 0.253, rough);
  B(1119.678, 481.671, 0.154, 1120.74, 498.012, 0.402, ash);
  B(1119.688, 481.724, 0.383, 1120.201, 497.912, 1.124, light);
  B(1119.671, 481.599, 1.107, 1120.274, 497.951, 1.212, pale);
  block(1119.697, 481.673, 1120.22, 497.88);
  B(1134.103, 480.302, 0.162, 1136.454, 498.103, 0.557, rough);
  B(1134.133, 480.387, 0.551, 1136.351, 497.973, 0.581, soil);
  // Curved atrium skylight on the roof, visible on the city ortho.
  const point = (j, k) =>
    v(1130.023 + (10.102 - k) * Math.cos(0.41 + j * 0.162), 508.17 + (7.596 - k) * Math.sin(0.41 + j * 0.162), 14.21);
  for (let j = 0; j < 13; j++) {
    const a = point(j, 0),
      b = point(j + 1, 0),
      p = point(j, 1.871),
      q = point(j + 1, 1.871);
    quad(a, b, q, p, new M(0x688182, 0.42));
    rod(a, p, 0.063, light, 5);
    rod(a, b, 0.088, light, 5);
    rod(p, q, 0.087, light, 5);
  }
  B(1141.06, 524.713, 18.452, 1144.229, 531.464, 19.216, light);
  for (let j = 0; j < 8; j++)
    pole(1141.808 + 1.319 * (j % 2), 525.474 + Math.floor(j / 2) * 1.597, 19.202, 19.344, 0.531, metal, 11);
}
