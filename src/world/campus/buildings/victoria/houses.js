import { openPot } from '../flues.js';
import { landing } from './landings.js';
import { eastPath } from './lane.js';
// Burwash upper and lower ranges. The projecting oriels, stair bays,
// gabled roofs and two returns to the south are separate masonry runs.
import { v, B, pair, pole, panel, rod, tri, quad, X, Y, span, ink, frame } from './stone.js';
import { field, mid, buff, light, slate, casement, oakDoor, rubble } from './burwash-stone.js';
import { place } from '../design.js';
import { hip } from '../park-east/heritage.js';
import { quarryBand } from '../trail-stone.js';

function corbel(x, z, depth) {
  for (let i = 0; i < 4; i++) {
    const t = z - 0.162 * (i + 1),
      d = depth * (1 - i * 0.216),
      r = 1.221 - 0.135 * i;
    B(x - r, -d, t, x + r, 0.01, t + 0.163, i === 3 ? mid : buff);
  }
}
function hood(x, wide, top) {
  const w = wide ? 1.477 : 1.232;
  for (const s of pair) {
    const y = x + s * w;
    B(y - 0.036, -0.176, top - 0.38, y + 0.035, 0.014, top + 0.04, buff);
    B(y - 0.087, -0.197, top - 0.47, y + 0.088, 0.06, top - 0.334, light);
  }
  B(x - w - 0.064, -0.187, top - 0.031, x + w + 0.064, -0.011, top + 0.074, light);
}
// Three sides of the canted limestone bay. The entrance oriel is
// supported on a stepped corbel above the Tudor arch. Wider paired
// bays land on a continuous band above the basement windows.
function oriel(x, door) {
  const left = x - (door ? 1.289 : 1.569),
    right = 2 * x - left;
  const z = door ? 4.219 : 0.913,
    t = 7.154;
  if (door) {
    oakDoor(x, 1.629, 0.33, 3.334);
    for (const s of pair) rubble(x + (s < 0 ? -1.294 : 0.8145), x + (s < 0 ? -0.8145 : 1.294), -0.09, 3.347);
    rubble(left, right, 3.334, z);
    for (let i = 0; i < 3; i++) B(left, -1.044 + i * 0.328, 0.078, right, 0.219, 0.181 + i * 0.091, mid);
    corbel(x, z - 0.029, 0.952);
    B(left, -0.34, 3.457, right, 0.053, z - 0.5, buff);
    hood(x, false, 3.58);
  } else {
    rubble(left, right, -0.085, z);
    B(left, -0.847, 0.115, right, 0.013, z, buff);
  }
  for (const h of [z, t, 7.371, 7.59]) {
    const q = h === t ? 0.17 : 0.099;
    B(left - 0.101, -1.019, h - q, right + 0.101, 0.021, h + 0.106, light);
  }
  const vertices = [
    [left, 0],
    [left + 0.382, -0.926],
    [right - 0.382, -0.926],
    [right, 0],
  ];
  for (let j = 0; j < 3; j++)
    span(vertices[j], vertices[j + 1], (w) => {
      let last = z;
      const width = w - (j === 1 ? 0.242 : 0.426);
      for (const [bottom, height] of [
        [1.206, 3.288],
        [4.631, 6.647],
      ]) {
        if (bottom < z) continue;
        panel(0, w, 0, last, bottom, buff);
        casement(w * 0.5, width, bottom, height, j === 1 ? (door ? 2 : 3) : 1);
        const k = (w - width) * 0.5;
        panel(0, k, 0, bottom, height, buff);
        panel(w - k, w, 0, bottom, height, buff);
        if (door && j === 1)
          for (const s of pair)
            quarryBand(
              w * 0.5 + s * width * 0.25,
              -0.048,
              height - 0.306,
              width * 0.243,
              0.331,
              0.075,
              0.171,
              light,
              true,
              12,
            );
        last = height;
      }
      panel(0, w, 0, last, 7.602, buff);
      for (let i = 0; i < (j === 1 ? 3 : 1); i++) {
        const u = j === 1 ? (w * (i + 0.5)) / 3 : w * 0.5;
        B(u - 0.158, -0.053, 6.774, u + 0.158, -0.006, 7.057, mid);
        B(u - 0.122, -0.066, 6.801, u + 0.122, -0.051, 7.011, light);
      }
    });
  B(left, -0.855, 7.576, right, 0.014, 7.613, mid);
  const a = x - 0.842,
    b = x + 0.842;
  rubble(left, right, 7.586, 8.048);
  rubble(left, a, 8.048, 10.511);
  rubble(b, right, 8.048, 10.511);
  casement(x, b - a, 8.048, 10.013, 2, false);
  rubble(a, b, 10.013, 10.511);
  rubble(left, right, 10.511, 11.46);
}

function eaves(w, z, plain = false) {
  B(-0.072, -0.217, z - 0.316, w + 0.072, 0.219, z - 0.056, mid);
  B(-0.2, -0.341, z - 0.15, w + 0.213, 0.238, z + 0.042, buff);
  if (!plain) {
    const N = Math.round(w / 0.911);
    for (let i = 0; i < N; i++) {
      const x = (w * (i + 0.5)) / N;
      B(x - 0.135, -0.266, z - 0.576, x + 0.132, 0.051, z - 0.265, light);
    }
  }
  B(-0.162, -0.368, z, w + 0.162, 0.111, z + 0.094, frame);
}
function downPipe(x, z) {
  pole(x, -0.298, 0.281, z, 0.057, frame, 6);
  for (const h of [0.612, 3.849, 7.678, 10.125]) B(x - 0.081, -0.371, h - 0.042, x + 0.081, 0.035, h + 0.054, mid);
}
function stack(x, y, top) {
  B(x - 0.907, y - 0.374, 11.217, x + 0.907, y + 0.374, top, field);
  for (const t of [top - 1.879, top - 0.201]) B(x - 0.958, y - 0.419, t, x + 0.958, y + 0.419, t + 0.155, buff);
  B(x - 0.987, y - 0.412, top - 0.065, x + 0.987, y + 0.412, top + 0.096, mid);
  for (let i = 0; i < 3; i++) {
    const a = x + (i - 1) * 0.606;
    openPot(a, y, top + 0.091, 0.139, 0.271, 0.257, mid, buff);
  }
  for (const s of pair) {
    for (let z = 11.519; z < top - 0.25; z += 0.277) {
      B(x - 0.918, y + s * 0.368, z, x + 0.918, y + s * 0.391, z + 0.026, mid);
    }
    B(x - 0.948, y + s * 0.287, top + 0.082, x + 0.957, y + s * 0.369, top + 0.132, buff);
    for (const a of [x - 0.628, x, x + 0.628])
      B(a - 0.087, y + s * 0.352, top - 0.448, a + 0.087, y + s * 0.424, top - 0.182, buff);
  }
}
// The 1913 range, three storeys. D = door and oriel, O = two-storey
// bay. Standalone triplets at the stairwells differ from paired rooms.
function upper(a, b, axes, pipes = [], z = 11.443) {
  span(a, b, (w) => {
    let start = 0;
    for (const [x, kind = 2] of axes) {
      const door = kind === 'D',
        bay = kind === 'O';
      const r = door ? 1.289 : bay ? 1.569 : kind === 1 ? 0.441 : kind === 3 ? 1.172 : 0.828;
      const l = x - r,
        u = x + r;
      rubble(start, l, -0.099, z);
      if (door || bay) oriel(x, door);
      else {
        let low = -0.085;
        for (const [p, q] of [
          [1.219, 3.247],
          [4.722, 6.645],
          [8.049, 10.048],
        ]) {
          rubble(l, u, low, p);
          casement(x, 2 * r, p, q, kind, p < 8);
          low = q;
        }
        rubble(l, u, low, z);
      }
      start = u;
    }
    rubble(start, w, -0.099, z);
    for (const x of pipes) downPipe(x, z);
    B(0, -0.146, 0.139, w, 0.136, 0.559, mid);
    B(0, -0.136, 7.394, w, 0.079, 7.532, buff);
    eaves(w, z);
  });
}
function joint(a, b, z = 11.446) {
  span(a, b, (w) => {
    rubble(0, w, -0.089, z);
    eaves(w, z, true);
  });
}
export function upperHouses() {
  upper([1121.33, 390.44], [1121.467, 371.521], [[2.078], [5.922, 'D'], [10.173], [14.097], [17.552, 1]], [8.073]);
  joint([1121.012, 390.44], [1121.33, 390.44]);
  upper(
    [1120.552, 418.13],
    [1121.012, 390.44],
    [[2.184], [5.849], [9.524, 'D'], [13.527], [17.314, 'O'], [21.342], [25.11, 'D']],
    [3.981, 22.924],
  );
  joint([1121.53, 418.146], [1120.55, 418.13]);
  upper(
    [1121.195, 437.789],
    [1121.53, 418.146],
    [[2.139], [6.018, 'O'], [10.443], [14.174, 'D'], [17.864, 1]],
    [12.368],
  );
  upper(
    [1121.33, 363.988],
    [1121.302, 344.41],
    [[1.497], [5.321], [8.552, 'D'], [12.467], [16.819, 'O']],
    [3.38, 10.513],
  );
  joint([1121.302, 344.41], [1119.06, 344.399]);
  upper(
    [1119.06, 344.399],
    [1118.969, 335.27],
    [
      [2.479, 3],
      [6.638, 3],
    ],
    [4.542],
  );
  joint([1118.969, 335.27], [1121.721, 335.232]);
  // Tall stacks occupy the party walls. No spires on the gate.
  hip(1127.465, 403.851, 12.971, 68.157, 11.391, 13.767, 4.797, slate);
  hip(1127.419, 350.978, 12.927, 32.217, 11.391, 13.767, 4.32, slate);
  hip(1122.861, 339.852, 8.24, 9.624, 11.383, 14.107, 3.11, slate);
  for (const y of [345.31, 359.727, 389.933, 418.566]) stack(1127.413, y, 16.133);
  for (const [y, x] of [
    [390.642, 1121.036],
    [418.072, 1120.73],
  ]) {
    B(x - 0.21, y - 0.23, 0.04, x + 0.87, y + 0.29, 11.547, field);
    B(x - 0.297, y - 0.362, 11.544, x + 0.959, y + 0.426, 11.669, buff);
  }
}

// Cross gables along the later south range. In the ortho the ridges
// stop short of the main ridge on the long east side.
function dormer(x, z, w, d) {
  place(v(x, -0.056), X, () => {
    const r = w * 0.5;
    const a = v(-r, 0, z),
      b = v(r, 0, z),
      t = v(0, 0, z + 2.924),
      q = t.add(Y.scale(d));
    tri(a, b, t, field);
    quad(a, t, q, a.add(Y.scale(d)), slate);
    quad(t, b, b.add(Y.scale(d)), q, slate);
    for (const s of pair) {
      const p = v(s * r, -0.082, z);
      rod(p, t, 0.087, buff, 6);
      rod(p, p.add(Y.scale(d)), 0.067, mid, 5);
    }
    B(-0.427, -0.103, z + 0.246, 0.427, -0.005, z + 1.411, mid);
    B(-0.339, -0.114, z + 0.321, 0.339, -0.096, z + 1.306, ink);
    for (let i = 0; i < 6; i++)
      B(-0.313, -0.167, z + 0.352 + i * 0.149, 0.313, -0.106, z + 0.384 + i * 0.149, frame);
  });
}
function lower(w, bays, gables = [], z = 11.305) {
  let last = 0;
  for (const [x, kind = 2] of bays) {
    const door = kind === 'D',
      n = door ? 2 : kind;
    const r = door ? 0.826 : n === 1 ? 0.426 : n === 3 ? 1.077 : 0.788;
    const l = x - r,
      u = x + r;
    rubble(last, l, -0.072, z);
    if (door) {
      oakDoor(x, 1.652, 0.156, 3.225);
      hood(x, false, 3.416);
      rubble(l, u, 3.225, 4.32);
      B(x - 1.098, -0.478, 0.074, x + 1.098, 0.299, 0.176, buff);
    } else {
      rubble(l, u, -0.086, 0.919);
      casement(x, u - l, 0.919, 3.117, n, false);
      rubble(l, u, 3.117, 4.32);
    }
    casement(x, u - l, 4.32, 6.619, n);
    rubble(l, u, 6.619, 7.837);
    casement(x, u - l, 7.837, 10.097, n, false);
    rubble(l, u, 10.097, z);
    last = u;
  }
  rubble(last, w, -0.072, z);
  B(0, -0.114, 0.216, w, 0.171, 0.463, mid);
  B(0, -0.142, 7.212, w, 0.126, 7.349, buff);
  eaves(w, z, true);
  for (const [x, width] of gables) {
    dormer(x, z - 0.056, width, 5.33);
    for (const s of pair) {
      const u = x + s * width * 0.5;
      B(u - 0.136, -0.231, 0.146, u + 0.134, 0.083, z, buff);
    }
  }
}
// The lower range and the ground floor overlay share edges. Only the
// full-height municipal rows drive these eight facades.
export function burwash(f, z, h, doors, id) {
  if (id !== 139262 || z > 0) return;
  const a = f.at(f.width, 0);
  place(a, f.u.scale(-1), () => {
    const w = f.width;
    if (a.x < 1107 && f.n.y < -0.8) lower(w, [[1.891], [5.256], [9.289, 3], [13.021], [16.392]], [[9.289, 5.901]]);
    else if (a.x < 1107 && f.n.x < -0.8)
      lower(
        w,
        [
          [2.266, 3],
          [6.912, 3],
        ],
        [[4.725, 9.614]],
      );
    else if (f.n.y > 0.93 && w > 15)
      lower(
        w,
        [[1.266, 1], [3.77, 'D'], [7.186], [10.739], [14.258]],
        [
          [3.77, 5.013],
          [12.541, 5.731],
        ],
      );
    else if (f.n.x < -0.93 && w > 50)
      lower(
        w,
        [
          [2.196],
          [6.077],
          [9.728, 'D'],
          [13.427],
          [17.042, 3],
          [21.038],
          [24.821],
          [28.213, 'D'],
          [31.763],
          [35.526, 3],
          [39.219],
          [42.624, 'D'],
          [46.098],
          [49.754, 1],
        ],
        [
          [9.727, 5.872],
          [28.217, 5.912],
          [42.624, 5.083],
        ],
      );
    else if (f.n.x > 0.93 && w > 50)
      lower(
        w,
        [
          [1.666],
          [5.462],
          [9.324],
          [12.625, 3],
          [16.397],
          [20.23],
          [23.961],
          [27.651],
          [31.379, 3],
          [35.191],
          [39.06],
          [42.907],
          [46.869, 3],
          [50.434],
          [53.663],
          [57.438],
        ],
        [
          [12.626, 5.743],
          [31.379, 5.726],
          [46.869, 5.747],
        ],
      );
    else if (w > 5) lower(w, [[w * 0.5, 3]], [[w * 0.5, w + 0.075]]);
    else {
      rubble(0, w, z, h);
      eaves(w, h, true);
    }
  });
}
function stairEntry(a, b) {
  landing(a[1] < 400 ? 'houseSouth' : 'houseNorth');
  span(a, b, (w) => {
    const x = w / 2;
    rubble(0, x - 1.217, -0.09, 11.42);
    rubble(x + 1.217, w, -0.09, 11.42);
    oakDoor(x, 1.697, 0.694, 3.421);
    for (const s of pair) {
      const t = x + s * 0.993;
      B(t - 0.181, -0.011, 0.041, t + 0.181, 0.483, 3.448, mid);
      B(t - 0.22, -0.179, 0.436, t + 0.219, 0.064, 3.142, buff);
      for (let j = 0; j < 3; j++) B(t - 0.187, -0.239, 1.009 + j * 0.76, t + 0.18, -0.136, 1.318 + j * 0.76, buff);
    }
    quarryBand(x, -0.18, 3.066, 0.876, 0.436, 0.211, 0.481, buff, true, 18);
    rubble(x - 1.217, x + 1.217, 3.412, 4.399);
    for (const [z, t, h] of [
      [4.399, 6.995, 8.178],
      [8.178, 10.224, 11.438],
    ]) {
      casement(x, 2.434, z, t, 3, true);
      rubble(x - 1.217, x + 1.217, t, h);
    }

    eaves(w, 11.436);
  });
}
export function burwashRoof() {
  eastPath();
  hip(1118.743, 278.836, 24.845, 10.907, 11.289, 14.797, 3.837, slate);
  hip(1127.076, 304.74, 10.95, 60.885, 11.305, 14.86, 4.519, slate);
  for (const y of [285.371, 302.452, 321.091, 334.663]) stack(1127.218, y, 16.386);
  // East path. The two shallow projections belong to stair landings
  // rather than to regular room bays. Preserve the surveyed returns.
  upper(
    [1132.89, 334.96],
    [1133.69, 362.58],
    [[1.899], [5.884], [9.691, 3], [13.549], [17.486], [21.579, 3], [25.396]],
    [7.795, 19.46],
  );
  joint([1133.69, 362.58], [1134.272, 365.024]);
  joint([1134.272, 371.408], [1133.498, 371.71]);
  upper([1133.498, 371.71], [1133.19, 390.66], [[2.118], [6.172], [9.674, 3], [13.589], [17.338]], [7.913]);
  joint([1133.19, 390.66], [1133.699, 393.629]);
  joint([1133.699, 393.629], [1134.518, 393.65]);
  stairEntry([1134.518, 393.65], [1134.44, 398.62]);
  joint([1134.44, 398.62], [1133.898, 398.61]);
  upper([1133.898, 398.61], [1133.688, 410.86], [[2.23], [6.103, 3], [10.231]], [4.068]);
  joint([1133.688, 410.86], [1134.87, 410.877]);
  stairEntry([1134.87, 410.877], [1134.8, 415.37]);
  joint([1134.8, 415.37], [1133.78, 415.35]);
  joint([1133.78, 415.35], [1133.171, 418.35]);
  upper([1133.171, 418.35], [1132.85, 437.79], [[2.07], [5.859, 3], [9.757], [13.677], [17.517, 3]], [7.727]);
  for (const [y, x] of [
    [393.579, 1134.647],
    [410.777, 1134.974],
  ]) {
    B(x - 2.863, y, 11.331, x, y + 5.099, 11.473, mid);
    place(v(x, y), Y, () => dormer(2.457, 11.367, 5.226, 5.142));
  }
  B(1121.195, 437.744, 8.673, 1132.867, 438.077, 11.547, field);
}
