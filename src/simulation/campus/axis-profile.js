// Axis stations in the Campus projection. The separated University Avenue
// carriageways do not share a bearing. Last two columns are estimated outer
// curb distances and median half widths, compared to CBCollective B27–B38.
export const stations = [
  [-1540, 970.2, 20.1, 6.85],
  [-1491, 969.0, 20.23, 6.85],
  [-1447.3, 967.99, 20.43, 6.85],
  [-1392.2, 967.05, 20.35, 6.91],
  [-1275.6, 964.74, 20.37, 7.05],
  [-1184.1, 962.64, 20.13, 7.05],
  [-1084, 961.33, 19.78, 6.64],
  [-1008.8, 959.77, 19.42, 6.12],
  [-984.3, 958.98, 19.19, 5.98],
  [-949, 957.84, 19.22, 5.87],
  [-909.7, 957.15, 18.97, 5.75],
  [-808.4, 956.34, 18.82, 5.52],
  [-738.1, 954.8, 18.37, 5.03],
  [-666.4, 953.5, 17.51, 4.49],
  [-587, 951.5, 17.22, 4.52],
  [-532.9, 950.03, 16.98, 4.31],
  [-470.5, 949.13, 16.89, 3.97],
  [-458, 948.45, 16.7, 3.69],
  [703.56, 938.09, 8.62, 0],
  [730.92, 938.32, 8.97, 0],
  [769.51, 938, 9.07, 0],
  [822.27, 936.46, 9.24, 0],
  [895.62, 934.78, 9.11, 0],
  [998.22, 934.1, 8.95, 0],
  [1024.94, 933.6, 8.84, 0],
  [1092.38, 934.89, 8.96, 0],
  [1110.2, 935.18, 9.22, 0],
  [1166.68, 934.71, 9.08, 0],
  [1197.69, 934.82, 9.19, 0],
  [1242.8, 934.1, 9.17, 0],
  [1263.6, 934.55, 8.98, 0],
  [1306, 934.64, 9.41, 0],
  [1323.53, 933.82, 10.25, 0],
  [1335.73, 933.88, 8.85, 0],
  [1418, 934.08, 9.32, 0],
];
export function profile(y) {
  let lo = 0,
    hi = stations.length - 1;
  while (hi - lo > 1) {
    const m = (hi + lo) >> 1;
    if (stations[m][0] < y) lo = m;
    else hi = m;
  }
  const a = stations[lo],
    b = stations[hi],
    f = Math.max(0, Math.min(1, (y - a[0]) / (b[0] - a[0])));
  return [a[1] + f * (b[1] - a[1]), a[2] + f * (b[2] - a[2]), a[3] + f * (b[3] - a[3])];
}
// [station, sign, west and east extent, half width, western and eastern
// approach slopes, signal, rail]. Zero means T junction or median cut.
export const junctions = [
  [1323.53, 'DAVENPORT RD', 110, 110, 7.67, -0.025, 0.009, 1],
  [1242.8, 'BERNARD AVE', 88, 0, 3.17, -0.005, 0],
  [1197.69, 'WEBSTER AVE', 0, 91, 3.02, 0, -0.01],
  [1166.68, 'TRANBY AVE', 89, 0, 3.24, 0.003, 0],
  [1086.49, 'BOSWELL AVE', 91, 0, 3.37, 0.005, 0, 0, 0, 26.85],
  [1024.94, '', 0, 0, 1.75, 0, 0, 1],
  [998.22, 'ELGIN AVE', 95, 0, 3.56, 0.004, 0],
  [895.62, 'LOWTHER AVE', 95, 0, 3.79, -0.01, 0],
  [822.27, 'YORKVILLE AVE', 0, 107, 3.6, 0, 0.002, 1],
  [769.51, 'PRINCE ARTHUR AVE', 102, 0, 4.17, -0.009, 0],
  [730.92, 'CUMBERLAND ST', 0, 97, 3.13, 0, -0.007],
  [-470.5, '', 0, 0, 4.04, 0, 0],
  [-532.9, 'ORDE ST', 107, 0, 3.59, 0.016, 0],
  [-587.2, '', 0, 0, 4.45, 0, 0],
  [-666.4, 'GERRARD ST W', 0, 115, 5.57, 0, -0.008, 1],
  [-808.4, 'ELM ST', 116, 98, 4.87, -0.042, -0.006, 1],
  [-909.72, 'EDWARD ST', 0, 105, 4.26, 0, 0.003, 1],
  [-984.31, 'DUNDAS ST W', 258, 192, 6.47, 0.011, -0.019, 1, 1],
  [-1184.1, 'ARMOURY ST', 0, 111, 6.25, 0, -0.006, 1],
  [-1275.57, '', 0, 0, 4.24, 0, 0],
  [-1447.34, 'QUEEN ST W', 238, 177, 6.79, 0.009, 0.009, 1, 1],
  [-1535.52, 'RICHMOND ST W', 110, 109, 5.51, 0.005, 0.006],
];
// The second streetcar bend at St Patrick is visible west of Simcoe.
const dundas = [
  [-258, 15.7],
  [-187, 16.09],
  [-181, 15.14],
  [-174, 12.98],
  [-165, 9.33],
  [-159, 6.73],
  [-154, 5.59],
  [-147, 5.01],
  [-122, 5.18],
  [-73, 5.41],
  [-32, 5.61],
  [-23, 5.19],
  [-18, 4.36],
  [-13, 2.94],
  [13, -3.06],
  [24, -5.26],
  [33, -6.09],
  [42, -6.6],
  [192, -6.22],
];
// Elm bends roughly thirteen metres to the north west of Simcoe.
// Orde runs slightly south after its short jog just behind the crosswalk.
const elm = [
  [-119.19, 14.63],
  [-111.21, 14.45],
  [-89.22, 13.99],
  [-84.06, 13.97],
  [-79.24, 12.8],
  [-72.75, 9.6],
  [-67.01, 7.13],
  [-63.02, 5.33],
  [-58.3, 3.82],
  [-51.53, 1.66],
  [-23.35, 0.81],
  [-12.11, 0.26],
  [12.12, -0.28],
  [22.37, -0.38],
  [92.41, -0.43],
  [195, -0.51],
];
const orde = [
  [-119.79, -1.84],
  [-109.86, -1.58],
  [-26, 0.71],
  [-22.72, 0.32],
  [-9.11, 0.01],
  [0, 0],
];
export function crossY(j, d) {
  const turns = j[0] === -984.31 ? dundas : j[0] === -808.4 ? elm : j[0] === -532.9 ? orde : null;
  if (!turns) return j[0] + d * j[d < 0 ? 5 : 6];
  let i = 1;
  while (i < turns.length - 1 && d > turns[i][0]) i++;
  const [a, b] = turns[i - 1],
    [c, e] = turns[i];
  return j[0] + b + ((d - a) * (e - b)) / (c - a);
}
export const islands = [
  ['B', -1528.1, -1459.04],
  ['C', -1434.86, -1282.1],
  ['D', -1268.4, -1195.2],
  ['E', -1173.77, -996.9],
  ['F', -970.84, -918.21],
  ['G', -901.22, -817.41],
  ['H', -799.61, -676.5],
  ['I', -656.33, -594.93],
  ['J', -580.42, -477.15],
  ['K', -463.83, -412.63],
];
export const subway = [
  [933, -954.52, 0, 'ST PATRICK', 1, '480'],
  [932.63, -1019.57, 0, 'ST PATRICK'],
  [1008.21, -1468.37, 0, 'OSGOODE', -1],
  [979.98, -974.61, -1, 'ST PATRICK'],
  [980.88, -1015.55, 1, 'ST PATRICK'],
  [945.02, -1422.9, 1, 'OSGOODE'],
  [943.88, -1463.49, -1, 'OSGOODE'],
  [931.64, -1455.3, 2, 'OSGOODE'],
];
export const stopsTTC = [
  [924.19, 1079.16, -1],
  [926.45, 830.64, -1],
  [950.65, 922.51, 1],
  [929.08, 735.92, -1],
  [946.13, 1069.34, 1],
  [924.03, 1339.5, -1],
  [944.04, 1303.61, 1],
  [931.53, -581.9, -1],
  [977.67, -681.77, 1],
  [937.81, -956.36, -1],
  [979.62, -954.77, 1],
  [945.73, -1431.4, -1],
  [989.22, -1405.92, 1],
];
export function islandWidth(y, width) {
  for (const [id, a, b] of islands)
    if (y >= a && y <= b) {
      const r = Math.min(4.28, width),
        t = Math.max(0, r - Math.min(y - a, b - y));
      return width - r + Math.sqrt(Math.max(0, r * r - t * t));
    }
  return 0;
}
export const axisZone = (x, y) =>
  (y >= 703.56 && y <= 1418 && x > 820 && x < 1060) || (y <= -458 && y >= -1540 && x > 810 && x < 1158);
// Short side connections. The Simcoe segments stop at the Ontario Line
// compounds. The stretch below Elm turns sharply past the hospital.
export const branches = [
  [
    'ST PATRICK ST',
    3.48,
    [
      [793.23, -934.99],
      [793.73, -974.98],
      [795.78, -1079.56],
      [798.46, -1242.24],
    ],
  ],
  [
    'SIMCOE ST',
    3.33,
    [
      [883, -819],
      [884.37, -890.28],
      [885.72, -978.9],
      [886.77, -1076.12],
      [887.91, -1145.1],
      [890.29, -1241.06],
      [890.53, -1280.07],
    ],
  ],
  [
    'SIMCOE ST',
    3.33,
    [
      [883, -819],
      [883.45, -816.2],
      [888.74, -811.16],
      [904.81, -806.74],
    ],
  ],
  [
    'SIMCOE ST',
    3.27,
    [
      [892.51, -1403.65],
      [892.77, -1447.9],
    ],
  ],
  [
    'SIMCOE ST',
    3.74,
    [
      [899.24, -1493.77],
      [900.27, -1536.23],
      [901.52, -1681.71],
    ],
  ],
  [
    'MICHAEL SWEET AVE',
    3.09,
    [
      [798.46, -1242.24],
      [890.29, -1241.06],
    ],
  ],
  [
    'CENTRE AVE',
    4.15,
    [
      [1057.83, -908.53],
      [1057.35, -990.73],
      [1058.63, -1025],
      [1060.77, -1184.1],
    ],
  ],
  [
    'ARMOURY ST',
    6.22,
    [
      [1073, -1183.28],
      [1080.24, -1181.94],
      [1128.04, -1164.43],
      [1153.4, -1158.34],
    ],
  ],
  [
    'AVENUE RD',
    9.32,
    [
      [934.08, 1418],
      [933, 1515.8],
    ],
  ],
  [
    'UNIVERSITY AVE',
    20.1,
    [
      [970.2, -1540],
      [972.35, -1642.8],
    ],
  ],
];
export function branchStreet(x, y, margin = 0) {
  for (const [, w, points] of branches)
    for (let i = 1; i < points.length; i++) {
      const [a, b] = points[i - 1],
        [c, d] = points[i],
        vx = c - a,
        vy = d - b;
      const f = ((x - a) * vx + (y - b) * vy) / (vx * vx + vy * vy);
      if (f >= 0 && f <= 1 && (x - a - f * vx) ** 2 + (y - b - f * vy) ** 2 < (w + margin) ** 2) return true;
    }
  return false;
}
// Parked positions are illustrative, with direction from the adjacent lane.
export const parked = [
  ['BERNARD', -63, 1, 0x394652],
  ['BERNARD', -54, 1, 0xd9d8ce],
  ['BERNARD', -31, 1, 0x35262a],
  ['WEBSTER', 33, -1, 0xb9b9b6],
  ['WEBSTER', 41, -1, 0x474b54],
  ['WEBSTER', 69, -1, 0x355260],
  ['TRANBY', -78, 1, 0x682529],
  ['TRANBY', -51, 1, 0x474b54],
  ['TRANBY', -42, 1, 0xb9b9b6],
  ['BOSWELL', -45, 1, 0xe1e2db],
  ['BOSWELL', -59, 1, 0x355260],
  ['ELGIN', -66, -1, 0x355260],
  ['ELGIN', -38, -1, 0x394652],
  ['LOWTHER', -57, 1, 0xd9d8ce],
  ['LOWTHER', -44, 1, 0x682529],
  ['LOWTHER', -32, 1, 0x474b54],
  ['PRINCE', -76, -1, 0x35262a],
  ['PRINCE', -52, -1, 0xd9d8ce],
  ['CUMBERLAND', 34, 1, 0x474b54],
  ['CUMBERLAND', 49, 1, 0x394652],
  ['CUMBERLAND', 69, 1, 0xb9b9b6],
  ['ELM', -62, 1, 0x474b54],
  ['EDWARD', 41, -1, 0x355260],
  ['EDWARD', 52, -1, 0xd9d8ce],
  ['ARMOURY', 63, 1, 0x474b54],
  ['ARMOURY', 76, 1, 0x394652],
].map(([name, d, s, paint]) => {
  const j = junctions.find((q) => q[1].startsWith(name));
  return [profile(j[0])[0] + d, crossY(j, d) + s * (j[4] - 1.19), s, paint, j[d < 0 ? 5 : 6]];
});
// The drive meshes stop at the public right of way. Flare each mouth
// across the sidewalk and lower the outside edge to the bicycle track.
export const hospitalAccess = [
  [-520.87, 2.145, 973.8],
  [-565.97, 2.81, 973.8],
  [-706.55, 2.505, 975.2],
  [-772.76, 2.505, 974.25],
];
export const cutAt = (y) => hospitalAccess.find(([centre, r]) => Math.abs(y - centre) < r + 1.01);
export function axisHeight(x, y) {
  const [c, w, m] = profile(y),
    d = x - c,
    u = Math.abs(d);
  if (y < 0 && u < islandWidth(y, m)) return 0.228;
  if (u <= w) return 0.105 + 0.064 * Math.max(0, 1 - Math.min(Math.abs(y - 703.56), Math.abs(y + 458)) / 3);
  for (const j of junctions) {
    if (Math.abs(y - j[0]) >= 24) continue;
    const along = x - profile(j[0])[0],
      span = Math.abs(along);
    if (span < j[along < 0 ? 2 : 3] && span >= (j[9] || 0) && Math.abs(y - crossY(j, along)) < j[4]) return 0.112;
  }
  if (d > w && d - w < 1.38 && cutAt(y)) return 0.116 + (0.074 * (d - w)) / 1.38;
  if (y < 0 && branchStreet(x, y)) return 0.109;
  return 0.19;
}

// Matching footprints for the interruptible rows of planters, seats and
// ventilation grilles. The gaps matter to pedestrians crossing an island.
export const beds = [],
  seats = [],
  vents = [
    [-1505, 1.96],
    [-1051, 1.824],
    [-892.1, 2.292],
    [-454.54, 1.47],
  ];
for (const [id, a, b] of islands) {
  const bed = (y, s, r, h, n, skew = 0, offset = 1.289, width = 0.816) => {
    const [x, , m] = profile(y);
    beds.push([id, x + s * (m - offset), y, width, r, h, n, skew]);
  };
  if (id === 'G') {
    beds.push([id, profile(-859.6)[0], -859.6, 0.951, 19.39, 0.598, 2, -0.011]);
    for (let i = 0; i < 4; i++)
      for (const s of [-1, 1]) {
        const y = -878.1 + 12.07 * i;
        beds.push([id, profile(y)[0] + s * 2.69, y, 1.744, 1.297, 0.598, i, 0]);
      }
  }
  if (id === 'J')
    for (let i = 0; i < 4; i++) {
      const y = -569.8 + i * 25.94,
        x = profile(y)[0];
      for (const d of [-1, 1]) bed(y + d * 6.56, -1, 1.06, 0.894, i + 1);
      seats.push([id, x + 2.19, y, -1, false]);
    }
  for (const s of [-1, 1]) {
    if (id === 'B') {
      for (let k = 0; k < 3; k++) bed(-1517 + k * 9.51, s, 3.91, 0.22, k, 0, 2.14, 1.08);
      bed(-1474, s, 9.2, 0.91, 3, 0.026 * s);
    }
    if (id === 'D') for (let k = 0; k < 7; k++) bed(-1257 + k * 8.92, s, 3.45, k % 2 ? 0.45 : 0.65, k, 0, 2.52, 1.06);
    if (id === 'E')
      for (let k = 0; k < 6; k++)
        bed(-1157.41 + k * 18 + s * 1.72, s, 7.28, k % 2 ? 0.6 : 0.9, k, -0.052 * s, 2.55, 1.15);
    if (id === 'F') bed(-944.5 + 8.48 * s, s, 15.32, s < 0 ? 0.6 : 0.9, 4, 0, 2.72, 1.08);
    if (id === 'H')
      for (let k = 0; k < 5; k++) {
        const y = -785.93 + k * 23.47;
        bed(y, s, 9.15, 0.58, k);
        bed(y + 10.45, s, 0.956, 0.88, k + 1);
        if (k % 2 === 0) seats.push([id, profile(y)[0] + s * 2.07, y, -s, false]);
      }
    if (id === 'I') for (let k = 0; k < 3; k++) bed(-639.71 + k * 15.31, s, 5.9, 0.45 + k * 0.22, k + 2, s * 0.055);
    if (id === 'D' || id === 'E' || id === 'I')
      for (let y = a + 16.32; y < b - 8; y += id === 'E' ? 35.44 : 19.27) {
        const [x, , m] = profile(y);
        seats.push([id, x + s * (m - (id === 'I' ? 2.82 : 4.42)), y, -s, id !== 'D']);
      }
  }
}

// Field clip 53, particularly 1200 and 1380 s. Temporary bike-lane
// markings and work-zone drums on the east side of Avenue Road.
export const worksLane = (y) => (y >= 821.7 && y < 880.3) || (y >= 1018.2 && y <= 1061.2);
export const drums = [830.9, 835.19, 839.8, 848.58, 862.1, 872.31].map((y, i) => {
  const [c, w] = profile(y);
  return [c + w + 0.21, y, i === 1];
});

// Geometry and static street furniture share these cut lines.
export function* roadSegments() {
  for (const [a, b, title] of [
    [703.56, 1418, 'Avenue Road'],
    [-1540, -458, 'University Avenue'],
  ]) {
    const ys = [a, b, ...stations.map((q) => q[0]).filter((y) => y > a && y < b)];
    for (const j of junctions)
      if (j[0] > a && j[0] < b)
        for (const s of [-1, 1]) for (const t of [-1, 1]) ys.push(crossY(j, s * profile(j[0])[1]) + t * j[4]);
    ys.sort((x, y) => x - y);
    let index = 0;
    for (let i = 1; i < ys.length; i++) {
      const lo = Math.max(a, ys[i - 1]),
        hi = Math.min(b, ys[i]);
      if (hi - lo < 0.001) continue;
      const n = Math.ceil((hi - lo) / 1.82);
      for (let m = 0; m < n; m++) {
        const start = lo + ((hi - lo) * m) / n;
        yield [start, lo + ((hi - lo) * (m + 1)) / n, index++, title, b];
      }
    }
  }
}
export const nearJunction = (mid) => junctions.find((j) => Math.abs(j[0] - mid) < j[4] + (j[8] ? 9 : 4.6) && !j[9]);

// Clip 184, 480–504 s. An empty eastbound car waiting west of University.
export const queenCar = { x: 940.24, y: -1447.34 + (940.24 - 967.99) * 0.009 - 1.57, slope: 0.009 };
