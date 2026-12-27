import {
  buff,
  felt,
  thinCap,
  copingFlashing,
  splitCourses,
  footCourse,
  gymBay,
  balcony,
  roof,
  westReturn,
} from './benson-detail.js';
import {
  foyer,
  group,
  B,
  wall,
  edges,
  rect,
  closed,
  quad,
  v,
  M,
  stone,
  grout,
  sill,
  zinc,
  bronze,
  lamp,
  entry,
  curtain,
  sign,
  reveal,
  rod,
  lid,
} from './cast.js';
import { Z } from '../../../../simulation/campus/coordinates.js';

const shell = new M(0xe9e5dc, 0.0214),
  bronzeCap = new M(0x6e8272, 0.31);
const alloy = new M(0xcececa, 0.53);

// Three thin shell vaults, including the white curved front fascia, not
// individual shop awnings. A single common balcony spans the south doors.
function scallop(x) {
  const node = (i, y, dz) =>
    v(
      x + (1.521 * Math.sin((i * Math.PI) / 18)) / Math.sin(Math.PI / 3),
      y,
      6.175 + 1.38 * (Math.cos((i * Math.PI) / 18) - 0.5) + dz,
    );
  for (let j = -6; j < 6; j++) {
    const a = node(j, 110.68, 0),
      b = node(j + 1, 110.68, 0),
      c = node(j + 1, 113.73, 0),
      d = node(j, 113.73, 0);
    quad(a, b, c, d, shell);
    const lower = (p) => p.sub(Z.scale(0.149));
    quad(lower(a), lower(d), lower(c), lower(b), stone);
    quad(lower(a), lower(b), b, a, shell);
    if (j === -6) quad(lower(d), lower(a), a, d, shell);
    if (j === 5) quad(lower(b), lower(c), c, b, shell);
    rod(a, b, 0.026, alloy, 6);
    rod(lower(a), lower(b), 0.018, bronzeCap, 5);
    if (j % 2 === 0) {
      rod(node(j, 110.692, 0.012), node(j, 113.726, 0.012), 0.019, alloy, 5);
      rod(node(j, 110.85, -0.142), node(j, 113.314, -0.142), 0.034, shell, 6);
    }
    for (const y of [110.88, 112.418, 113.283]) {
      rod(node(j, y, -0.175), node(j + 1, y, -0.175), 0.048, shell, 6);
    }
  }
  for (const u of [-0.62, 0.62]) {
    B(x + u - 0.151, 111.359, 6.364, x + u + 0.151, 111.702, 6.714, bronze);
    B(x + u - 0.126, 111.38, 6.327, x + u + 0.126, 111.67, 6.384, lamp);
  }
  for (const u of [-1.468, 1.468]) {
    rod(v(x + u, 110.701, 6.022), v(x + u, 113.431, 6.022), 0.062, bronzeCap, 7);
    rod(v(x + u, 113.212, 6.012), v(x + u, 113.212, 2.995), 0.049, zinc, 7);
    for (const z of [3.193, 4.793, 5.979]) B(x + u - 0.07, 113.134, z, x + u + 0.07, 113.421, z + 0.053, bronze);
  }
}
function railing(a, b, lo, h) {
  const w = wall(a, b);
  for (const z of [lo + 0.093, h]) rod(w.at(0, z), w.at(w.width, z), 0.033, bronze, 6);
  const n = Math.ceil(w.width / 0.155);
  for (let i = 0; i <= n; i++) {
    const x = (i * w.width) / n,
      r = i % 7 ? 0.012 : 0.026;
    w.ledge(x - r, x + r, lo + (i % 7 ? 0.069 : 0), h, -r, r, bronze);
  }
}

function southEnd(brick) {
  const f = wall([308.4, 113.39], [261.67, 112.99]);
  f.panel(0, 2.42, -0.12, 11.42, 0, brick);
  f.panel(11.51, f.width, -0.12, 8.32, 0, brick);
  f.panel(11.51, 16.21, 8.32, 10.19, 0, brick);
  f.panel(38.73, f.width, 8.32, 10.19, 0, brick);
  f.panel(11.51, f.width, 10.19, 11.42, 0, brick);
  for (const [a, b] of [
    [0, 2.42],
    [11.51, f.width],
  ]) {
    splitCourses(f, a, b, 0.461, 6.822);
    footCourse(f, a, b);
  }
  for (const [a, b] of [
    [2.42, 5.45],
    [8.48, 11.51],
  ])
    footCourse(f, a, b);
  f.panel(2.42, 11.51, 6.23, 11.42, 0, brick);
  for (let j = 0; j < 3; j++) {
    const l = 2.42 + j * 3.03;
    if (j === 1) {
      entry(f, l + 1.515, 0.159, 3.03, 2.85);
      foyer(f, l, l + 3.03, 0.159, 2.85, -0.15, 3.41);
    } else {
      f.panel(l, l + 3.03, -0.11, 1.16, 0, brick);
      curtain(f, l, l + 3.03, 1.16, 2.85, 3, -0.09, 1.61, { frame: alloy, split: 0 });
    }
    curtain(f, l, l + 3.03, 2.85, 6.23, 3, -0.19, 2.75, { split: 0.79 });
    scallop(305.98 - 1.515 - j * 3.03);
  }
  B(296.78, 110.97, 2.68, 306.1, 113.55, 2.99, stone);
  B(296.71, 110.92, 2.86, 306.16, 111.06, 3.06, shell);
  railing([296.93, 111.08], [305.95, 111.08], 2.99, 4.04);
  for (const x of [296.93, 305.95]) railing([x, 111.08], [x, 113.29], 2.99, 4.04);
  for (let x = 298.4; x < 306; x += 3.03) B(x - 0.21, 111.82, 2.601, x + 0.21, 112.11, 2.691, lamp);
  // Separate upper gym return along the back of the aquatic centre.
  for (let j = 0; j < 4; j++) {
    const a = 16.21 + j * 5.63,
      b = a + 5.63;
    f.ledge(a, a + 0.253, 8.32, 10.19, -0.522, 0.03, brick);
    curtain(f, a + 0.253, b, 8.32, 10.19, 5, -0.417, 2.461, { split: 0, frame: bronze, light: j % 2 > 0 });
    copingFlashing(f, a + 0.251, b, 8.324, -0.412);
    f.ledge(a, b, 10.19, 10.32, -0.491, 0.053, stone);
  }
  thinCap(f, 11.534);
  for (const y of [111.32, 108.8]) B(295.73, y, 0.081, 308.8, y + 2.48, 0.166, stone);
  for (let x of [295.9, 299.35, 303.5, 307.94]) B(x - 0.018, 108.9, 0.166, x + 0.018, 113.24, 0.173, grout);
}

function upperGym(f) {
  const width = f.width;
  f.panel(0, width, -0.16, 4.84, 0, buff);
  splitCourses(f, 0, width, 0.446, 4.812);
  footCourse(f, 0, width);
  f.ledge(0, width, 10.45, 11.42, -0.1, 0.094, shell);
  // The last four bays have dropped sidelights between broad upper panes.
  for (let i = 0; i < 4; i++) {
    const a = (width * i) / 4,
      b = a + width / 4;
    f.ledge(a, a + 0.143, 4.8, 10.52, -0.23, 0.086, alloy);
    curtain(f, a + 0.143, b, 5.83, 10.49, 6, -0.095, 3.43, {
      split: 0.27,
      frame: alloy,
      light: i % 2 === 0,
      tint: 0x5b6059,
    });
    gymBay(f, a + 0.143, b, 5.83, 10.49, i);
    f.panel(a + 0.859, b - 0.717, 4.84, 5.83, 0, buff);
    copingFlashing(f, a + 0.882, b - 0.74, 5.838, -0.082);
    for (let j = 0; j < 7; j++) {
      const x = a + 0.143 + (j * (b - a - 0.143)) / 6;
      f.ledge(x - 0.021, x + 0.021, 5.831, 10.501, 0.016, 0.097, zinc);
      f.ledge(x - 0.046, x + 0.046, 10.507, 11.288, 0.093, 0.106, sill);
    }
    for (const x of [a + 0.143, b - 0.717])
      reveal(f, x, x + 0.716, 4.84, 5.83, { frame: alloy, depth: 1.9, plane: -0.097, blind: false, sill: false });
    for (let k = 0; k < 4; k++) {
      const x = a + 0.34 + k * 1.75;
      f.ledge(x, x + 0.11, 5.95, 10.41, -2.96, -2.81, stone);
    }
  }
}

function huronGallery(brick) {
  const f = wall([308.16, 194.35], [308.4, 113.39]);
  const W = f.width;
  const g = wall([308.16, 194.35], [308.25, 165.43]);
  upperGym(g);
  const start = g.width;
  // Central squash courts behind the nearly blank wall. Paired narrow
  // vertical ventilators on two levels and a widened ground-level door.
  f.panel(start, 43.37, -0.11, 4.19, 0, brick);
  f.panel(start, 43.37, 6.17, 7.39, 0, brick);
  f.panel(start, 43.37, 9.37, 11.42, 0, brick);
  footCourse(f, start, 43.37);
  splitCourses(f, start, 43.37, 0.46, 4.19);
  for (const t of [4.19, 7.39]) {
    let left = start;
    f.ledge(start + 0.52, 42.71, t + 1.86, t + 2.22, -0.014, 0.13, shell);
    for (const x of [start + 2.11, start + 6.04, start + 10.03]) {
      f.panel(left, x, t, t + 1.98, 0, brick);
      curtain(f, x, x + 0.86, t, t + 1.98, 2, -0.223, 1.429, { frame: alloy, light: false, split: 0.691 });
      copingFlashing(f, x, x + 0.86, t, -0.213);
      left = x + 0.86;
    }
    f.panel(left, 43.37, t, t + 1.98, 0, brick);
  }
  f.panel(43.37, 46.98, 3.26, 11.42, 0, brick);
  entry(f, 45.175, 0.164, 3.61, 3.26);
  foyer(f, 43.37, 46.98, 0.164, 3.26, -0.15, 3.41);
  f.ledge(43.12, 47.23, 3.26, 3.63, -0.25, 0.961, shell);
  for (const x of [43.631, 46.72]) {
    f.ledge(x - 0.061, x + 0.061, 3.21, 3.252, 0.096, 0.723, bronze);
    f.ledge(x - 0.041, x + 0.041, 3.199, 3.213, 0.119, 0.705, lamp);
  }
  thinCap(wall([309.39, 151.39], [309.39, 147.16]), 3.614);
  f.ledge(42.1, 43.02, 0.94, 1.92, 0, 0.106, alloy);
  sign(f, 'CLARA BENSON', 42.55, 1.561, 0.83, 0.105, 0.117);
  sign(f, 'BUILDING', 42.55, 1.36, 0.67, 0.084, 0.117);
  // Raised covered walk and double-height gallery over a narrow basement
  // ribbon. The room is set back by two metres from the white beam.
  const l = 46.98,
    r = W - 0.26;
  f.ledge(l, r, -0.13, 0.961, -0.2, 0.042, brick);
  f.ledge(l, r, 1.64, 2.94, -0.28, 0.042, brick);
  f.ledge(l, r, 6.344, 7.158, -0.25, 0.119, shell);
  f.ledge(l, r, 7.158, 9.08, -0.16, 0.038, brick);
  f.ledge(l, r, 10.86, 11.42, -0.33, 0.122, shell);
  for (let i = 0; i < 5; i++) {
    const a = l + ((r - l) * i) / 5,
      b = l + ((r - l) * (i + 1)) / 5;
    curtain(f, a, b, 0.961, 1.641, 5, -0.093, 1.82, { split: 0, frame: alloy, light: i % 2 === 1 });
    curtain(f, a, b, 9.08, 10.86, 5, -0.13, 2.01, { split: 0.26, frame: alloy });
    copingFlashing(f, a, b, 9.085, -0.123);
    copingFlashing(f, a, b, 0.965, -0.084);
    splitCourses(f, a, b, 1.694, 2.704, 0.042);
    if (i === 0) {
      f.ledge(a, b, 2.94, 6.345, -0.16, 0.084, brick);
      continue;
    }
    balcony(f, a, b, i);
    f.ledge(a, b, 2.76, 2.99, -2.41, 0.21, stone);
    f.ledge(a, b, 6.29, 6.349, -2.41, 0.09, stone);
    f.ledge(a, a + 0.391, 2.95, 6.42, -0.32, 0.201, shell);
    curtain(f, a + 0.395, b, 2.95, 6.31, 5, -1.99, 2.93, { split: 0.75, frame: bronze });
    for (const z of [3.123, 4.052]) rod(f.at(a, z, 0.104), f.at(b, z, 0.104), 0.041, zinc, 6);
    for (let k = 1; k <= 6; k++) {
      const x = a + ((b - a) * k) / 6;
      f.ledge(x - 0.019, x + 0.019, 2.97, 4.05, 0.074, 0.138, zinc);
    }
  }
  f.ledge(r, W, -0.136, 11.42, -0.39, 0.103, brick);
  thinCap(f, 11.573, 0.052);
  for (let i = 0; i < 6; i++) {
    const x = 311.85 + (i % 2) * 0.77,
      y = 152.51 + Math.floor(i / 2) * 1.47;
    B(x - 0.039, y - 0.039, 0.101, x + 0.039, y + 0.039, 1.142, zinc);
    for (let j = 0; j < 14; j++) {
      const p = (k) => v(x, y + 0.312 * Math.sin((k * Math.PI) / 7), 0.737 + 0.312 * Math.cos((k * Math.PI) / 7));
      rod(p(j), p(j + 1), 0.023, zinc, 5);
    }
  }
}

export function claraBenson() {
  group('Clara Benson Building / gymnasium, Huron balcony and scalloped canopy');
  const brick = buff;
  southEnd(brick);
  huronGallery(brick);
  const n = wall([261.57, 194.2], [308.16, 194.35]);
  n.panel(0, 31.47, -0.152, 4.05, 0, brick);
  splitCourses(n, 0, 31.47, 0.466, 4.021);
  splitCourses(n, 0, 31.47, 7.514, 10.69);
  splitCourses(n, 31.47, n.width, 2.448, 10.19);
  footCourse(n, 0, n.width);
  n.panel(0, 31.47, 6.58, 9.57, 0, brick);
  for (let j = 0; j < 4; j++) {
    const x = j * 7.8675;
    n.ledge(x, x + 0.346, 4.03, 6.76, -0.16, 0.211, shell);
    curtain(n, x + 0.346, x + 7.8675, 4.05, 6.58, 7, -0.624, 3.71, { frame: alloy, split: 0.8 });
    copingFlashing(n, x + 0.346, x + 7.8675, 4.053, -0.611);
    for (let i = 0; i < 5; i++) {
      const a = x + 0.396 + i * 1.493;
      n.ledge(a, a + 1.462, 5.55 + 0.715 * Math.sin(a * 9.78) ** 2, 6.488, -0.828, -0.793, new M(0x938d7d, 0.19));
    }
  }
  n.ledge(0, 31.47, 6.54, 7.45, -0.321, 0.19, shell);
  n.panel(31.47, n.width, -0.139, 1.561, 0, brick);
  n.panel(31.47, n.width, 2.349, 11.42, 0, brick);
  n.panel(31.47, 33.91, 1.56, 2.35, 0, brick);
  n.panel(45.52, n.width, 1.56, 2.35, 0, brick);
  curtain(n, 33.91, 45.52, 1.56, 2.35, 12, -0.144, 1.7, { frame: alloy, split: 0 });
  n.ledge(33.86, 45.56, 2.339, 2.535, -0.237, 0.114, sill);
  copingFlashing(n, 33.91, 45.52, 1.56, -0.139);
  thinCap(wall([293.04, 194.301], [308.16, 194.35]), 11.575);
  const p = [
    [261.57, 194.2],
    [293.04, 194.3],
    [293, 187.99],
    [296.79, 187.87],
    [296.9, 175.18],
    [293.06, 175.34],
    [293.06, 135.05],
    [268.34, 135.01],
    [268.4, 136.52],
    [261.88, 136.92],
    [261.76, 134.89],
    [256.57, 134.92],
    [256.48, 168.55],
    [261.37, 168.26],
  ];
  edges(p, (f, i) => {
    const W = f.width;
    if (i === 0 || i === 6) {
      const z = i === 0 ? 9.57 : 11.32;
      f.panel(0, W, z, 11.69, 0, brick);
      const k = Math.max(1, Math.round(W / 5.36));
      for (let j = 0; j < k; j++) {
        const a = (j * W) / k,
          b = ((j + 1) * W) / k;
        f.ledge(a, a + 0.413, 11.64, 13.738, -1.12, 0.027, brick);
        curtain(f, a + 0.413, b, 11.69, 13.644, 5, -0.958, 2.16, { frame: bronze, light: false, split: 0 });
        copingFlashing(f, a + 0.413, b, 11.711, -0.945);
        f.ledge(a, b, 13.63, 13.948, -1.067, 0.026, brick);
        for (let j = 0; j <= 5; j++) {
          const x = a + 0.413 + (j * (b - a - 0.413)) / 5;
          f.ledge(x - 0.039, x + 0.039, 11.704, 13.663, -0.88, -0.786, bronzeCap);
        }
      }
    } else if (i === 3) {
      f.panel(0, W, 11.37, 11.973, 0, brick);
      f.panel(0, W, 13.461, 13.936, 0, brick);
      f.panel(0, 1.341, 11.973, 13.461, 0, brick);
      f.panel(W - 1.341, W, 11.973, 13.461, 0, brick);
      for (const a of [1.341, W / 2 + 0.392]) {
        const b = a + W / 2 - 1.733;
        curtain(f, a, b, 11.973, 13.461, 4, -0.331, 2.16, { frame: bronze, split: 0, light: false });
        copingFlashing(f, a, b, 11.976, -0.326);
      }
      f.panel(W / 2 - 0.392, W / 2 + 0.392, 11.973, 13.461, 0, brick);
    } else {
      f.panel(0, W, 11.37, 13.936, 0, brick);
      splitCourses(f, 0, W, 11.455, 13.739);
    }
  });
  lid(p, 13.91, felt);
  const low = [
    [261.57, 194.2],
    [308.16, 194.35],
    [308.4, 113.39],
    [261.67, 112.99],
    [261.62, 120.06],
    [256.62, 119.87],
    [256.48, 168.55],
    [261.37, 168.26],
  ];
  lid(low, 11.42, felt);
  roof(p, low);
  edges(low, (f, i) => {
    if (i >= 3) westReturn(f, i);
  });
  closed(
    [
      [261.88, 136.92],
      [268.4, 136.52],
      [268.25, 133],
      [261.67, 133.36],
    ],
    11.4,
    15.16,
    stone,
  );
  closed(rect(256.44, 168.26, 261.54, 182.89), -0.127, 12.1, brick);
  edges(rect(256.44, 168.26, 261.54, 182.89), (f) => thinCap(f, 12.191));
  const shaft = wall([268.25, 133], [261.67, 133.36]);
  shaft.ledge(0.836, 5.721, 12.224, 14.39, 0.006, 0.086, bronze);
  for (let i = 0; i < 13; i++) {
    const h = 12.283 + i * 0.159;
    quad(
      shaft.at(5.659, h, 0.186),
      shaft.at(0.898, h, 0.186),
      shaft.at(0.898, h + 0.144, 0.089),
      shaft.at(5.659, h + 0.144, 0.089),
      zinc,
    );
  }
  thinCap(shaft, 15.218);
}
