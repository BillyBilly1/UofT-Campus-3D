import {
  M,
  B,
  quad,
  v,
  rod,
  block,
  group,
  inscription,
  Dice,
  iron,
  edge,
  granite,
  ash,
  flint,
  bronze,
  low,
  hex,
  band,
  soil,
  tau,
  along,
  turn,
  rim,
  disc,
  path,
  bench,
  lantern,
  island,
} from './grounds.js';
import { beds, bedAxis } from './gardens.js';
import { southPaths } from './plan.js';
import { portrait, throne } from './casting.js';
import { lamp } from '../../buildings/legislature/porch.js';
import { etching } from './memorial.js';

const paving = new M(0xb8aba3, 0.0214),
  rose = new M(0xb68979, 0.0212),
  black = new M(0x49494d, 0.0212);
function monument(x, y, z, h, w, kind, angle = Math.PI) {
  along(x, y, angle, () => {
    for (let i = 0; i < 3; i++) {
      const r = w * (1.42 - i * 0.193);
      B(-r, -r, 0.05 + i * 0.146, r, r, 0.21 + i * 0.146, i ? ash : granite);
    }
    if (kind === 'round') {
      for (const [a, b, r, t, m] of [
        [0.46, 0.73, 1.17, 1.17, granite],
        [0.73, 0.92, 1.086, 0.934, ash],
        [0.92, z - 0.29, 0.909, 0.821, granite],
        [z - 0.29, z - 0.174, 0.94, 1.026, ash],
        [z - 0.174, z, 1.05, 1.05, granite],
      ])
        turn(0, 0, a, b, r * w, t * w, m, 20);
    } else {
      for (const [a, b, r, m] of [
        [0.46, 0.694, 1.073, granite],
        [0.694, 0.812, 1.104, ash],
        [0.812, 1.068, 1, granite],
        [1.066, z - 0.455, 0.846, ash],
        [z - 0.461, z - 0.313, 0.926, granite],
        [z - 0.313, z - 0.189, 1.053, ash],
        [z - 0.189, z, 0.928, granite],
      ]) {
        B(-w * r, -w * r, a, w * r, w * r, b, m);
      }
      if (kind === 'senate') {
        const gold = new M(0xbb9446, 0.411);
        rod(v(0, w * 0.845, 1.389), v(0, w * 0.883, 1.389), 0.442, bronze, 24);
        rod(v(0, w * 0.884, 1.389), v(0, w * 0.896, 1.389), 0.39, gold, 24);
        rod(v(0, w * 0.897, 1.389), v(0, w * 0.908, 1.389), 0.345, low, 24);
        along(0, w * 0.914, Math.PI, () => inscription('ER', -0.219, -0.021, 1.232, 0.438, 0.251, gold));
      } else {
        B(-0.521 * w, 0.841 * w, 1.45, 0.521 * w, 0.873 * w, 2.122, bronze);
        for (let j = 0; j < 5; j++)
          B(-0.39 * w, 0.872 * w, 1.533 + j * 0.107, 0.39 * w, 0.88 * w, 1.554 + j * 0.107, edge);
      }
    }
    turn(0, 0, z, z + 0.088, 0.65 * w, 0.65 * w, low, 9);
  });
  if (kind === 'senate' || kind === 'victoria') throne(x, y, z + 0.083, kind === 'senate');
  else portrait(x, y, z + 0.083, angle, h, kind);
  const r = 1.38 * w;
  block(x - r, y - r, x + r, y + r);
}
function cannon(x, y, a) {
  along(x, y, a, () => {
    B(-1.29, -2.34, 0.04, 1.29, 2.34, 0.202, granite);
    for (const s of [-1, 1]) {
      const p = s * 0.49;
      B(p - 0.124, -0.821, 0.202, p + 0.124, 1.414, 0.648, black);
      B(p - 0.125, -0.821, 0.648, p + 0.125, 0.833, 1.093, iron);
      rod(v(p, -0.733, 0.56), v(p, 1.677, 0.421), 0.193, edge, 6);
      for (const t of [-0.625, 1.13]) {
        rod(v(p, t, 0.498), v(s * 0.899, t, 0.498), 0.308, iron, 16);
        rod(v(s * 0.899, t, 0.498), v(s * 0.921, t, 0.498), 0.106, edge, 10);
      }
    }
    const at = (t) => v(0, t, 1.154 + t * 0.083);
    rod(at(-1.219), at(1.674), 0.439, iron, 18, 0.282);
    rod(at(-1.45), at(-1.194), 0.196, iron, 16, 0.409);
    for (const [t, r] of [
      [-1.2, 0.483],
      [-0.753, 0.463],
      [0.077, 0.424],
      [0.933, 0.339],
      [1.598, 0.367],
    ])
      rod(at(t), at(t + 0.112), r, edge, 16);
    rod(at(1.711), at(1.721), 0.211, new M(0x131518), 16);
  });
  block(x - 1.043, y - 1.754, x + 1.043, y + 1.754);
}

function forecourt() {
  // Broad shallow drive under the two forecourt standards. Projected city
  // edge samples follow the asymmetric curve past the Grosvenor crossing.
  const road = new M(0x918d8b, 0.0213);
  const roadLine = [
    [861.97, -190.7],
    [873.92, -182.07],
    [889.09, -174.36],
    [901.59, -170],
    [918.05, -166.86],
    [939.9, -165.96],
    [965.17, -166.74],
    [985.04, -168.05],
    [999.29, -170.11],
    [1014.79, -175.35],
    [1029.52, -183.79],
    [1040.79, -191.88],
  ];
  path(roadLine, 14.56, 0.165, road, 0.262);
  for (const [i, [w, ...points]] of southPaths.entries())
    path(
      points,
      w,
      0.178 + 0.0019 * i,
      i === 3 ? new M(0xc3b09f, 0.0226) : i >= 5 ? road : paving,
      i === 3 ? 0.175 : 0,
    );
  for (const s of [-1, 1]) {
    const p = v(939.89, -173.9, 0.179);
    if (s < 0) quad(p.add(v(-8.86, 0)), p.add(v(0, -9.86)), p.add(v(8.86, 0)), p.add(v(0, 0.68)), paving);
    for (const y of [-185.81, -211.42, -236.39, -258.1, -284.41]) lamp(bedAxis(y) + 2.462 * s, y, 0.099);
    const u = 939.41 + 30.58 * s;
    disc(u, -188.83 + 0.383 * s, 4.69, 4.69, 0.113, new M(0x645245, 0.0217));
    path(
      [
        [u, -193.44 + 0.383 * s],
        [u, -184.22 + 0.383 * s],
      ],
      0.891,
      0.154,
      granite,
    );
    for (const k of [-1, 1])
      rod(v(u + k * 0.086, -188.83 + 0.383 * s, 19.99), v(u + k * 3.8, -188.83 + 0.383 * s, 0.286), 0.024, edge, 4);
    for (let j = 0; j < 6; j++) {
      const t = 939.53 + s * (2.66 + j * 4.57);
      turn(t, -157.05, 0.156, 1.117, 0.447, 0.508, granite);
      turn(t, -157.05, 1.117, 1.162, 0.53, 0.548, ash);
      turn(t, -157.05, 1.162, 1.172, 0.432, 0.432, soil);
      block(t - 0.446, -157.49, t + 0.446, -156.612);
    }
    for (const y of [-215.18, -221.11]) {
      const a = 1032.62 + (y + 218) * 0.14;
      turn(a, y, 0.12, 1.048, 0.14, 0.14, iron, 9);
      turn(a, y, 0.926, 1.015, 0.146, 0.146, ash, 9);
    }
  }
  B(919.893, -158.01, 0.069, 959.47, -141.17, 0.169, new M(0xac9e92, 0.0224));
  B(926.9, -145.52, 0.152, 951.83, -139.97, 0.175, rose);
  for (const s of [-1, 1]) {
    const a = 939.47 + s * 23.56;
    disc(a, -150.17, 7.59, 7.76, 0.175, road);
    rim(a, -150.17, 7.85, 8.02, 0.179, 7.56, 7.76, 0.179, ash);
    B(a - 6, -158.033, 0.086, a + 6, -142.21, 0.176, road);
    for (const k of [-1, 1]) {
      const x = 939.45 + 30.27 * s + 1.437 * k;
      turn(x, -150.17, 0.087, 0.911, 0.089, 0.089, iron);
    }
    cannon(a + 3.22 * s, -150.46, (s * Math.PI) / 2);
  }
  // The monuments are off the centre line and below the west/east gables.
  monument(924.58, -179.14, 3.18, 2.973, 1.157, 'round', Math.PI - 0.267);
  monument(955.19, -178.68, 3.38, 3.164, 1.217, 'coat', Math.PI + 0.301);
  monument(941.82, -296.38, 3.86, 3.13, 1.649, 'coat');
  monument(1037.06, -211.44, 3.76, 3.262, 1.383, 'open', -1.791);
  monument(986.16, -152.02, 2.343, 2.53, 1.825, 'victoria');
  monument(907.477, -131.863, 2.348, 2.561, 1.081, 'senate');
  // West entrance below the Queen's Court roof. Leave the three-metre
  // passage open along the eastern low wall, to the right of the statue.
  block(896.55, -122.337, 917.201, -112.079);
  block(917.324, -114.26, 922.16, -112.004);
  B(917.334, -141.694, 0.074, 921.778, -113.753, 0.174, paving);
  for (const y of [-121.989, -117.415, -113.02]) {
    for (const x of [917.329, 921.941]) block(x - 0.234, y - 0.234, x + 0.234, y + 0.234);
  }
  for (let j = 0; j <= 18; j++) {
    const y = -137.641 + j * 0.864;
    rod(v(917.346, y, 0.172), v(917.346, y, 0.969), 0.029, black, 6);
    block(917.299, y - 0.432, 917.392, y + 0.432);
  }
  rod(v(917.346, -137.641, 0.975), v(917.346, -122.083, 0.975), 0.042, black, 7);
  bench(904.334, -140.323, 0.021, 0.181);
  for (const y of [-138.125, -125.166]) lamp(917.322, y, 0.169);
  const muted = new M(0x99af6a, 0.291);
  for (const x of [909.672, 910.481]) {
    rod(v(x, -139.812, 0.125), v(x, -139.812, 1.281), 0.041, iron, 6);
    block(x - 0.076, -139.873, x + 0.076, -139.761);
  }
  B(909.582, -139.876, 0.673, 910.558, -139.711, 1.697, ash);
  B(909.647, -139.893, 1.119, 910.493, -139.873, 1.632, muted);
  for (let j = 0; j < 4; j++) B(909.753, -139.896, 0.747 + 0.074 * j, 910.381, -139.878, 0.765 + 0.074 * j, iron);
  monument(971.11, -131.81, 2.482, 2.636, 0.823, 'coat');
  monument(883.28, -160.72, 3.04, 2.88, 1.223, 'coat', 2.424);
  monument(1031.17, -165.06, 3.26, 2.845, 1.293, 'open', -1.68);
  // Circular foundation in the lower lawn, seen from above only.
  turn(965.85, -265.23, 0.08, 0.257, 2.81, 2.809, granite, 34);
  turn(965.85, -265.23, 0.26, 0.495, 2.17, 2.119, flint, 32);
  turn(965.85, -265.23, 0.491, 0.5, 1.896, 1.896, soil, 32);
  island(965.85, -265.23, 2.128, 2.128);
  for (let j = 0; j < 24; j++) {
    const a = 0.219 + (2.706 * j) / 24,
      b = 0.219 + (2.706 * (j + 1)) / 24;
    const pt = (t) => [941.8 + 15.71 * Math.cos(t), -299.84 + 11.74 * Math.sin(t)];
    path([pt(a), pt(b)], 2.43, 0.187, paving);
  }
  for (const [x, y] of [
    [1017.2, -216.23],
    [987.39, -225.17],
    [976.74, -228.34],
    [968.45, -223.31],
    [910.03, -245.47],
    [891.51, -245.38],
  ]) {
    turn(x, y, 0.082, 1.131, 0.146, 0.133, iron, 8);
    turn(x, y, 1.131, 1.204, 0.154, 0.139, edge, 8);
    block(x - 0.115, y - 0.115, x + 0.115, y + 0.115);
  }
  for (const q of [
    [1001.68, -221.93, -3.041],
    [996.81, -222.69, -3.041],
    [898, -243.35, 0.339],
    [879.1, -144.74, -0.013],
  ])
    bench(...q);
}

function veterans() {
  // #165 1314–1350 s, view to the west. The black granite face and low
  // opposite bench are separated by a paved court. No photograph is mapped.
  const x = 889.61,
    y = -201.16,
    a = -0.338;
  const dir = (u, d) => [x + u * Math.cos(a) - d * Math.sin(a), y + u * Math.sin(a) + d * Math.cos(a)];
  along(x, y, a, () => {
    B(-0.62, -4.36, 0.049, 30.55, 0.8, 0.192, new M(0x928e8b, 0.0221));
    B(0, 0.0, 0.192, 30, 0.612, 2.476, black);
    B(-0.019, -0.047, 2.476, 30.019, 0.653, 2.694, flint);
    const polished = new M(0x4b4a4d, 0.32),
      gold = new M(0xa27245, 0.37);

    for (let j = 0; j < 20; j++) {
      const u = j * 1.5;
      B(u + 0.008, -0.032, 0.194, u + 1.494, 0.017, 0.529, flint);
      B(u + 0.008, -0.035, 0.53, u + 1.494, 0.017, 2.124, polished);
      B(u + 0.008, -0.041, 2.144, u + 1.494, 0.017, 2.294, ash);
    }
    etching();
    for (const t of [0, 14.79, 29.47]) B(t, -0.131, 0.192, t + 0.53, 0.679, 2.714, gold);
    // The seat and the wall diverge towards the east. The apron widens
    // from 4.4 m to 11.6 m, following the photographed paving joints.
    const p = (u, d, z = 0.193) => v(u, d, z);
    const end = (x) => -4.46 - 0.252 * x;
    quad(p(-0.21, end(-0.21)), p(30.54, end(30.54)), p(30.54, 0), p(-0.21, 0), new M(0xaba5a4, 0.0214));
    for (let i = 1; i < 14; i++) {
      const d = -0.879 * i,
        from = Math.max(0, (-4.46 - d) / 0.252);
      if (from > 30.44) continue;
      B(from, d, 0.193, 30.52, d + 0.013, 0.195, flint);
      for (let x = 0.52 * (i % 2); x < 30.45; x += 1.43) {
        if (end(x) > d + 0.83) continue;
        B(x, Math.max(end(x), d), 0.193, x + 0.012, d + 0.874, 0.195, flint);
      }
    }
  });
  for (let i = 0; i <= 50; i++) {
    const [u, w] = dir(i * 0.6, 0.31);
    block(u - 0.342, w - 0.321, u + 0.342, w + 0.321);
  }
  // The extension and the opposite seat are on a second axis. OLA and
  // Infrastructure Ontario photos show a folded bronze ribbon in front
  // of the low granite, not a fence on top of the original wall.
  const bx = 888.54,
    by = -205.27,
    angle = -0.596;
  along(bx, by, angle, () => {
    const graniteBlack = new M(0x303439, 0.35);
    B(-1.82, -3.42, 0.05, 7.56, 0.8, 0.201, granite);
    B(0, -0.51, 0.068, 23.12, 0.5, 0.58, graniteBlack);
    B(0, -0.523, 0.571, 23.12, 0.542, 0.627, black);
    for (let i = 0; i < 16; i++) B(1.445 * i, -0.516, 0.627, 1.445 * i + 1.439, 0.526, 0.659, flint);
    B(-0.03, -0.54, 0.6, 4.45, 0.35, 1.003, graniteBlack);
    B(0.08, -0.549, 0.659, 4.34, -0.535, 0.94, flint);
    // A single strip with narrow crests and broad feet. The final shallow
    // fold terminates on the ground. Individual widths estimated in the photo.
    const sheet = new M(0x8b653d, 0.44),
      back = new M(0x55412f, 0.37),
      rim = new M(0xb89261, 0.4);
    const path = [
      [0, 0.206],
      [0.197, 2.56],
      [0.41, 2.41],
      [0.69, 0.211],
      [1.23, 0.211],
      [1.41, 1.96],
      [1.68, 1.91],
      [1.94, 0.21],
      [2.43, 0.21],
      [2.64, 1.52],
      [2.89, 1.46],
      [3.09, 0.21],
      [3.43, 0.21],
      [3.62, 1.72],
      [3.87, 1.64],
      [4.14, 0.21],
      [4.69, 0.21],
      [4.91, 1.19],
      [5.14, 1.13],
      [5.37, 0.21],
      [5.85, 0.21],
      [6.08, 0.86],
      [6.32, 0.79],
      [6.57, 0.21],
      [6.96, 0.21],
      [7.14, 1.04],
      [7.39, 0.99],
      [7.51, 0.21],
    ];
    const side = (i, k) => {
      const [x, z] = path[i];
      return v(x, -2.462 + k * (0.304 - 0.055 * z), z);
    };
    for (let i = 1; i < path.length; i++) {
      const a = side(i - 1, -1),
        b = side(i, -1),
        c = side(i, 1),
        d = side(i - 1, 1);
      quad(a, b, c, d, sheet);
      quad(d, c, b, a, back);
      rod(a, b, 0.017, rim, 4);
      rod(c, d, 0.017, rim, 4);
      if (Math.abs(a.z - b.z) > 0.48) {
        for (let t = 0.13; t < 0.97; t += 0.123) {
          const s = a.add(b.sub(a).scale(t)),
            r = d.add(c.sub(d).scale(t));
          rod(s, r, 0.0065, flint, 4);
        }
      }
    }
    const rock = new M(0x867d72, 0.0216);
    rod(v(-0.82, -2.16, 0.21), v(-0.91, -2.2, 0.64), 0.36, rock, 6, 0.266);
    rod(v(-0.91, -2.2, 0.64), v(-0.86, -2.26, 0.78), 0.266, rock, 6, 0.092);
  });
  for (const [end, d] of [
    [23.09, 0],
    [7.45, -2.46],
  ])
    for (let i = d ? -0.85 : 0; i <= end + 0.11; i += 0.49) {
      const u = bx + i * Math.cos(angle) - d * Math.sin(angle),
        w = by + i * Math.sin(angle) + d * Math.cos(angle);
      const r = d ? 0.29 : 0.49;
      block(u - r, w - r, u + r, w + r);
    }
}
function roseGarden() {
  // City 2024 ortho. The west carriage lane actually passes under the
  // stone canopy. The clipped survey used to put four beds on its centreline.
  const lane = new M(0x8a817d, 0.0214);
  path(
    [
      [868.39, -144.51],
      [868.47, -128.43],
      [867.88, -97.83],
      [866.07, -49.27],
      [866.29, -30.23],
      [870.46, -20.81],
    ],
    6.311,
    0.164,
    lane,
    0.194,
  );
  path(
    [
      [864.817, -98.912],
      [872.619, -98.674],
    ],
    9.913,
    0.169,
    paving,
  );
  path(
    [
      [851.463, -54.744],
      [854.21, -52.72],
      [859.78, -50.611],
      [869.849, -50.587],
    ],
    1.43,
    0.181,
    paving,
  );
  path(
    [
      [861.95, -68.74],
      [862.52, -72.06],
      [862.53, -75.98],
    ],
    1.116,
    0.18,
    paving,
  );
  for (const [x, y] of [
    [855.02, -75.2],
    [856.23, -85.21],
  ]) {
    disc(x, y, 3.821, 4.258, 0.19, paving);
    disc(x, y, 2.981, 3.421, 0.227, soil);
    rim(x, y, 2.97, 3.41, 0.177, 2.97, 3.41, 0.23, granite);
    disc(x, y, 1.651, 2.21, 0.243, new M(0x62703f, 0.0217));
  }
  for (const s of [-1, 1])
    path(
      [
        [857.816, -91.13],
        [857.865 + 3.414 * s, -95.41],
        [857.868, -99.517],
      ],
      1.181,
      0.175 + s * 0.002,
      paving,
    );
  path(
    [
      [859.36, -97.722],
      [866.42, -98],
    ],
    1.298,
    0.178,
    paving,
  );
  path(
    [
      [854.94, -80.811],
      [855.187, -79.039],
    ],
    1.398,
    0.198,
    paving,
  );
  path(
    [
      [860.04, -89.39],
      [856.341, -88.78],
    ],
    1.25,
    0.19,
    paving,
  );
  B(849.143, -67.391, 0.097, 855.118, -55.39, 0.18, paving);
  B(850.711, -66.67, 0.18, 853.81, -56.39, 0.203, new M(0x827772, 0.0214));
  for (const [x, y] of [
    [862.97, -53.65],
    [862.96, -77.62],
    [863.64, -107.78],
    [1017.74, -109.46],
  ])
    lantern(x, y);
  for (const x of [864.06, 871.91])
    for (const y of [-109.07, -88.17]) {
      turn(x, y, 0.16, 0.981, 0.147, 0.118, iron, 8);
      turn(x, y, 0.876, 0.947, 0.151, 0.144, ash, 8);
    }
}

export function southPark() {
  group('Queen’s Park South / legislative forecourt, statues and radial drive');
  forecourt();
  group('Queen’s Park South / Veterans’ Memorial and May tulip beds');
  beds();
  veterans();
  roseGarden();
}
