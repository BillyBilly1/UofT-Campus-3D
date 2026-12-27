// The west front has two stone projections and *three* tall windows
// between them. The court front has a stepped parapet. The third door
// is in the low south projection on the way to Northrop Frye.
import { leaves, head, libraryWindow, court } from './emmanuel-doors.js';
import { v, M, B, Y, pole, rod, place, quad, bronze, metal, pale, letters, segment, fence } from './common.js';
import { pointed, field, mid, light, buff, rubble, casement, lancet, oakDoor } from '../victoria/burwash-stone.js';
import { landing } from '../victoria/landings.js';
import { quarryBand } from '../trail-stone.js';
import { trainIvy } from '../trail-ivy.js';
const verdigris = new M(0x587d76, 0.414);
function tallBay(x, width, z, top, heads = 4) {
  casement(x, width, z, top, heads, true);
  const a = x - width / 2;
  for (const n of [1, 2])
    B(a - 0.083, -0.101, z + ((top - z) * n) / 3, a + width + 0.082, 0.116, z + ((top - z) * n) / 3 + 0.103, buff);
}
function parapet(w, h) {
  B(-0.047, -0.114, h - 0.142, w + 0.053, 0.257, h + 0.037, buff);
  B(-0.051, -0.141, h + 0.023, w + 0.076, 0.247, h + 0.087, metal);
}
function tower(w, h, east, north, south) {
  const c = w * 0.5,
    r = south ? 0.911 : north ? 1.181 : 1.388;
  const floor = south ? 0.729 : north ? 0.185 : east ? 0.898 : 0.72;
  const spring = south ? 2.663 : 3.021;
  const rise = south ? 0.974 : 1.42;
  const high = south ? 4.181 : 5.013;
  const a = c - r,
    b = c + r;
  rubble(0, a, -0.106, high);
  rubble(b, w, -0.106, high);
  pointed(c, r, spring, rise, high, 0.873);
  for (let k = 0; k < 3; k++) {
    const d = 0.074 * k;
    quarryBand(c, -0.248 + d, spring, r + k * 0.144, rise + k * 0.141, 0.168, 0.924 - d, buff, true, 18, mid);
    for (const s of [-1, 1]) {
      const p = c + s * (r + 0.073 + k * 0.144);
      B(p - 0.087, -0.243 + d, 0.14, p + 0.086, 0.879, spring + 0.01, buff);
      B(p - 0.091, -0.269 + d, 0.076, p + 0.092, 0.761, floor + 0.23, light);
    }
  }
  B(a - 0.11, -0.019, 0.114, b + 0.112, 1.067, floor, mid);
  leaves(c, r, floor, spring, rise, w, east, !east && !north && !south);
  if (east || south) {
    const k = w * 0.5;
    for (const s of [-1, 1]) {
      const p = v(k + s * w * 0.464, -0.551, high - 0.237),
        q = v(k, -0.551, high + 0.26);
      rod(p, q, 0.107, verdigris, 6);
      const l = p.add(Y.scale(0.687)),
        t = q.add(Y.scale(0.687));
      if (s < 0) quad(p, q, t, l, verdigris);
      else quad(q, p, l, t, verdigris);
    }
  }
  if (south) {
    for (const [z, top, hi] of [
      [4.962, 7.174, 8.019],
      [8.231, 10.631, h],
    ]) {
      rubble(0, c - 0.999, z - 0.795, hi);
      rubble(c + 0.999, w, z - 0.795, hi);
      rubble(c - 0.999, c + 0.999, z - 0.795, z);
      casement(c, 1.998, z, top, 3);
      rubble(c - 0.999, c + 0.999, top, hi);
    }
    B(0, -0.188, 4.084, w, 0.033, 4.31, buff);
    parapet(w, h);
    return;
  }
  if (!east && !north) {
    libraryWindow(c, w, h);
    B(-0.03, -0.224, 4.97, w + 0.03, 0.219, 5.223, light);
    parapet(w, h);
    return;
  }
  const width = north ? 2.6 : 3.227;
  rubble(0, c - width / 2, high, h);
  rubble(c + width / 2, w, high, h);
  rubble(c - width / 2, c + width / 2, high, 5.256);
  lancet(c, width, 5.256, 9.402, 1.919, h, east ? 6 : 3);
  if (east) head(c, width / 2, 9.402, h);
  B(-0.087, -0.211, 4.976, w + 0.087, 0.199, 5.219, light);
  for (const t of [0.232, w - 0.232]) {
    B(t - 0.178, -0.231, 0.077, t + 0.153, 0.22, h + 0.097, field);
    for (const z of [0.811, 4.868, h - 0.28]) B(t - 0.293, -0.274, z, t + 0.241, 0.314, z + 0.181, buff);
  }
  if (east) {
    for (let i = 0; i < 3; i++) {
      const p = i * 0.748;
      B(p, -0.18, h + i * 0.391, w - p, 0.131, h + 0.396 + i * 0.391, field);
      B(p - 0.067, -0.224, h + 0.306 + i * 0.391, w - p + 0.067, 0.148, h + 0.424 + i * 0.391, buff);
    }
  } else {
    parapet(w, h);
    for (const x of [0.256, w - 0.256]) {
      pole(x, -0.067, h - 0.251, h + 1.316, 0.398, field, 8);
      pole(x, -0.073, h + 1.204, h + 1.398, 0.446, buff, 8);
      pole(x, -0.112, h + 1.387, h + 1.779, 0.174, mid, 8);
    }
  }
}
function window(w, x, width, high, kind, h) {
  const l = x - width * 0.5,
    u = x + width * 0.5;
  if (kind === 'hall' || kind === 'slit') {
    const n = kind === 'hall' ? 4 : 2;
    rubble(l, u, -0.078, 1.038);
    tallBay(x, width, 1.038, 6.238, n);
    rubble(l, u, 6.238, 7.194);
    lancet(x, width, 7.194, 9.473, 1.591, h, n === 4 ? 3 : n);
    return;
  }
  const panes = kind === 'big' ? 5 : kind === 'pair' ? 2 : 3;
  const levels = high
    ? [
        [1.188, 3.429],
        [4.448, 6.719],
        [8.167, 10.764],
      ]
    : [
        [1.184, 5.248],
        [6.973, 10.799],
      ];
  let b = -0.073;
  for (const [z, t] of levels) {
    rubble(l, u, b, z);
    if (!high) tallBay(x, width, z, t, panes);
    else casement(x, width, z, t, panes, z < 7);
    b = t;
  }
  rubble(l, u, b, h);
}
function range(w, h, bays, pier = false) {
  let a = 0;
  for (const [x, r, kind] of bays) {
    rubble(a, x - r * 0.5, -0.094, h);
    if (kind === 'door') {
      oakDoor(x, r, 0.171, 2.693);
      rubble(x - r / 2, x + r / 2, 2.693, 5.321);
      casement(x, r, 5.321, 7.21);
      rubble(x - r / 2, x + r / 2, 7.21, h);
    } else window(w, x, r, kind !== 'big', kind, h);
    a = x + r * 0.5;
  }
  rubble(a, w, -0.094, h);
  if (pier)
    for (const x of [0, w]) {
      B(x - 0.135, -0.29, 0.094, x + 0.144, 0.104, h - 0.15, mid);
      for (const y of [0.616, 5.091, 11.451]) B(x - 0.203, -0.317, y, x + 0.207, 0.098, y + 0.137, buff);
    }
  parapet(w, h);
}

export function chapelHall(f, z, h) {
  const w = f.width,
    a = f.at(w, 0),
    top = h - 0.067;
  // Return the roof coping into the deck. The stepped wall of the
  // quadrangle entrance is taller than the roof behind it.
  if (w > 0.19 && h > 10.5) {
    f.ledge(0, w, h - 0.072, h + 0.179, -0.279, -0.048, field);
    f.ledge(-0.015, w + 0.015, h + 0.167, h + 0.228, -0.308, 0.039, mid);
    for (let x = 0.031; x < w - 0.063; x += 1.253)
      f.ledge(x, Math.min(w, x + 1.238), h + 0.228, h + 0.26, -0.321, 0.045, buff);
  }
  const west = f.n.x < -0.96,
    east = f.n.x > 0.96,
    south = f.n.y < -0.95;
  const southDoor = south && a.y < 357;
  const eastDoor = east && Math.abs(a.y - 384.4) < 0.116;
  const westDoor = west && Math.abs(a.y - 390.29) < 0.081;
  const westRear = west && Math.abs(a.y - 415.61) < 0.112;
  if (southDoor || westDoor || eastDoor)
    landing(southDoor ? 'chapelSouth' : westDoor ? 'chapelWest' : 'chapelEast', southDoor || westDoor);
  place(a, f.u.scale(-1), () => {
    if (w < 3.49) {
      rubble(0, w, z, h);
      parapet(w, h);
      return;
    }
    if (southDoor || eastDoor || westDoor || westRear) return tower(w, top, eastDoor, westRear, southDoor);
    if (west && w > 20.5)
      return range(
        w,
        top,
        [
          [1.921, 1.486, 'pair'],
          [5.828, 2.819],
          [10.07, 2.836],
          [14.292, 2.899],
          [18.491, 2.701],
          [22.834, 1.681, 'pair'],
        ],
        true,
      );
    if (west && w > 19)
      return range(w, top, [
        [2.491, 2.718, 'hall'],
        [7.461, 2.734, 'hall'],
        [12.593, 2.877, 'hall'],
        [17.633, 2.699, 'hall'],
      ]);
    if (west && w > 12)
      return range(w, top, [
        [1.891, 1.64, 'pair'],
        [6.373, 3.257, 'big'],
        [10.778, 2.539],
      ]);
    if (east && a.y > 409 && w > 12)
      return range(
        w,
        top,
        [
          [1.957, 2.134],
          [5.344, 2.227],
          [9.691, 1.362, 'door'],
          [12.78, 1.831, 'pair'],
        ],
        true,
      );
    if (east && w > 18)
      return range(w, top, [
        [2.262, 2.606, 'hall'],
        [7.231, 2.658, 'hall'],
        [12.265, 2.649, 'hall'],
        [17.339, 2.627, 'hall'],
      ]);
    if (east && w > 14)
      return range(w, top, [
        [1.824, 1.609, 'pair'],
        [5.671, 1.548, 'door'],
        [9.884, 2.134],
        [13.639, 1.599, 'pair'],
      ]);
    if (east && w > 8)
      return range(
        w,
        top,
        [
          [2.393, 3.543, 'big'],
          [7.125, 3.544, 'big'],
        ],
        true,
      );
    if (south && w > 16)
      return range(
        w,
        top,
        [
          [2.236, 3.014, 'big'],
          [6.519, 3.191, 'big'],
          [10.954, 3.096, 'big'],
          [15.336, 3.265, 'big'],
        ],
        true,
      );
    if (!south && w > 14)
      return range(w, top, [
        [2.219, 2.843],
        [5.985, 2.571],
        [9.763, 2.588],
        [13.027, 1.376, 'door'],
      ]);
    range(w, top, [[w * 0.5, Math.min(w * 0.697, 3.517), w < 4.6 ? 'pair' : 'big']]);
  });
}

export function emmanuelRoof() {
  court();
  // Flat deck and stepped ducts visible on the 2024 aerial. Keep the
  // underlying survey cap and the north Birge roof independent.
  const silver = new M(0xb4b3a9, 0.472);
  for (const [x, y, w, d] of [
    [978.244, 359.47, 12.657, 49.693],
    [991.181, 359.327, 14.98, 8.602],
  ]) {
    for (let j = 0; j < w; j += 1.061) B(x + j, y, 11.957, x + j + 0.027, y + d, 11.979, mid);
  }
  for (const [x, y] of [
    [982.439, 399.193],
    [983.826, 399.193],
    [990.114, 383.136],
    [983.274, 363.937],
  ]) {
    B(x - 0.378, y - 0.479, 11.907, x + 0.392, y + 0.486, 12.076, metal);
    pole(x, y, 12.061, 12.661, 0.204, silver, 9);
    pole(x, y, 12.612, 12.702, 0.312, metal, 9);
  }
  B(982.55, 383.97, 11.88, 988.627, 385.413, 12.625, silver);
  B(987.247, 373.921, 11.89, 988.556, 384.719, 12.567, silver);
  B(985.981, 372.76, 11.89, 988.592, 374.025, 12.536, silver);
  B(985.933, 365.881, 11.89, 987.394, 373.08, 12.441, silver);
  B(986.246, 364.81, 11.895, 999.449, 366.167, 12.442, silver);
  for (const y of [366.688, 377.648, 384.304]) B(986.291, y, 12.341, 988.914, y + 0.148, 12.728, metal);
  for (const [x, y, u, w, h] of [
    [975.091, 414.943, 975.123, 411.167, 10.744],
    [976.56, 402.447, 976.518, 401.173, 8.833],
    [976.441, 396.423, 976.424, 394.843, 10.111],
    [974.163, 389.521, 974.104, 388.737, 8.217],
    [974.079, 385.468, 974.067, 384.244, 11.274],
    [976.904, 380.292, 976.869, 377.231, 9.295],
    [976.772, 369.436, 976.716, 365.021, 6.633],
    [992.231, 393.734, 992.278, 395.995, 4.306],
    [992.37, 402.391, 992.398, 404.373, 7.121],
  ])
    trainIvy(v(x, y), v(u, w), 0.906, h, Math.round(x * y));
  for (const x of [970.867, 991.739]) {
    const y = x < 980 ? 379.81 : 360.636;
    const f = segment([x + 0.76, y], [x - 0.76, y]);
    for (const u of [0.102, 1.419]) f.ledge(u - 0.038, u + 0.038, 0.099, 2.077, -0.061, 0.091, bronze);
    f.ledge(0.124, 1.369, 0.619, 2.026, -0.072, 0.072, pale);
    f.ledge(0.099, 1.419, 0.482, 0.588, -0.061, 0.073, pale);
    for (const [label, t, p, q] of [
      ['VICTORIA UNIVERSITY', 1.816, 0.983, 0.076],
      ['EMMANUEL', 1.524, 0.733, 0.123],
      ['COLLEGE', 1.338, 0.626, 0.118],
    ])
      letters(f, label, 0.741, t, p, q, 0.097, metal);
  }
  // Broad court apron and the small west approach.
  for (const [l, r, y, b] of [
    [965.613, 974.361, 385.261, 388.946],
    [994.826, 1003.383, 384.087, 390.954],
  ]) {
    B(l, y, 0.076, r, b, 0.179, mid);
    for (let x = l; x < r - 0.089; x += 1.178)
      for (let j = y; j < b - 0.089; j += 1.169)
        B(x + 0.007, j + 0.007, 0.176, Math.min(x + 1.164, r), Math.min(j + 1.156, b), 0.188, light);
  }
  const barrier = segment([1006.916, 357.25], [994.06, 357.286]);
  fence(barrier, 0, barrier.width, 0.112, 1.367, 0.012);
  for (let x = 0.1; x < barrier.width; x += 0.133) barrier.ledge(x, x + 0.017, 0.101, 1.329, -0.011, 0.023, metal);
}
