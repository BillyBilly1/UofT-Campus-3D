// The two stage houses face Victoria. The Shuter front of Massey Hall
// has three red door pairs, three main arches and lower, recessed wings.
import {
  B,
  v,
  M,
  rod,
  rodZ,
  span,
  quad,
  arch,
  rail,
  glazing,
  door,
  grid,
  curtain,
  coping,
  lintel,
  panel,
  vent,
  hip,
  group,
  board,
  text,
  emitter,
  sashRow,
  elevation,
  tube,
  pediment,
  brass,
  zinc,
  stone,
  slate,
  lead,
  ash,
  iron,
  brickRed,
  clay,
  coal,
  cream,
  ice,
  ivory,
  amber,
  red,
  ruby,
  bronze,
  lamp,
  pair,
} from './parts.js';
const brown = new M(0x8c5242, 0.0212),
  sienna = new M(0x804134, 0.0215),
  terra = new M(0xa66c57, 0.0216),
  wine = new M(0x6c1d31, 0.29),
  gold = new M(0xe6ae6f, 1.39),
  shade = new M(0x28252c, 0.41);
function jambs(x, y, w, z, t, m) {
  for (const s of pair) {
    let u = x + s * w * 0.5;
    B(u - 0.166, y, z, u + 0.166, y + 0.51, t, m);
    B(u - 0.267, y - 0.041, z, u + 0.267, y + 0.576, z + 0.297, terra);
    B(u - 0.266, y - 0.071, t - 0.274, u + 0.266, y + 0.631, t, terra);
  }
}
function performanceDoors(l, r, y, z, t, n, m) {
  for (let j = 0; j < n; j++) {
    const a = l + (j * (r - l)) / n,
      b = l + ((j + 1) * (r - l)) / n,
      x = (a + b) / 2;
    B(a + 0.009, y + 0.03, z, b - 0.009, y + 0.31, t, m);
    panel(a + 0.104, b - 0.104, y + 0.011, z + 1.098, t - 0.18, glazing());
    for (const h of [z + 0.15, z + 0.944, t - 0.147]) B(a, -0.018 + y, h, b, y + 0.083, h + 0.079, bronze);
    B(a + 0.07, y + 0.006, z + 0.316, b - 0.07, y + 0.049, z + 0.797, wine);
    rodZ(x + (j % 2 ? -1 : 1) * 0.224, y - 0.044, z + 0.92, z + 1.454, 0.027, brass, 7);
  }
}
function neon(x) {
  for (const z of [4.83, 6.82]) tube(v(x, -0.524, z), v(x, -3.29, z), 0.062, iron);
  for (const s of pair)
    span(
      ...(s > 0
        ? [
            [x + 0.131, -3.28],
            [x + 0.131, -0.678],
          ]
        : [
            [x - 0.131, -0.678],
            [x - 0.131, -3.28],
          ]),
      (w) => {
        B(0.01, 0.002, 4.381, w - 0.01, 0.196, 6.454, wine);
        for (const z of [4.39, 6.44]) {
          const pt = (i) => v((i * w) / 20, -0.037, z + (z < 5 ? -0.13 : 0.104) * Math.sin(Math.PI * i * 0.05));
          for (let i = 0; i < 20; i++) tube(pt(i), pt(i + 1), 0.028, red);
        }
        for (const a of [0, w]) rodZ(a, -0.029, 4.393, 6.458, 0.027, lamp, 6);
        rod(v(w / 2, 0.01, 6.692), v(w / 2, -0.119, 6.692), 0.382, wine, 18);
        text('94', w / 2, -0.132, 6.732, 0.49, 0.292, lamp);
        for (const [t, z] of [
          ['MASSEY', 5.824],
          ['HALL', 4.951],
        ]) {
          text(t, w / 2, -0.032, z, t.length * 0.369, 0.505, red);
          text(t, w / 2, -0.054, z, t.length * 0.357, 0.477, lamp);
        }
      },
    );
  emitter(v(x, -1.46, 4.69), 6.41, 3.41, 0xff4831);
}
export function masseyHall() {
  group('Massey Hall • Shuter Street');
  // Pull the room block back far enough to clear every reveal. Brick
  // returns join the more shallow wings to the raised central pavilion.
  B(1639.3, -1309, 0.09, 1671.7, -1263.82, 19.137, brickRed);
  elevation(1674, -1260.86, 2, () => {
    for (const l of [0, 27.052]) {
      const r = l + 9.948;
      B(l, 0.46, 0.173, r, 3.32, 6.34, sienna);
      for (let j = 0; j < 4; j++) B(l, 0.246, 0.222 + j * 0.293, r, 1.13, 0.501 + j * 0.293, brown);
      jambs(l + 2.364, 0.144, 2.578, 0.215, 4.22, brown);
      B(l + 1.21, 0.171, 0.228, l + 3.492, 0.492, 3.919, iron);
      panel(l + 1.349, l + 3.335, 0.152, 1.061, 3.38, glazing());
      B(l + 1.03, -0.17, 3.389, l + 3.7, 0.364, 3.534, bronze);
      performanceDoors(l + 5.131, l + 6.982, 0.19, 0.223, 2.813, 2, ruby);
      for (const x of [l + 4.471, l + 7.884]) {
        B(x - 0.41, 0.087, 1.378, x + 0.41, 0.591, 3.244, coal);
        for (let k = 0; k < 5; k++)
          panel(x - 0.291, x + 0.26, 0.064, 1.687 + 0.189 * k, 1.737 + 0.189 * k, k === 3 ? amber : ivory);
      }
      lintel(l, r, 6.32, brown, 0.282, 0.389);
      sashRow(l, r, 0.531, 6.417, 11.662, 3, sienna, terra, false, 0.54, 2, 2, iron);
      sashRow(l, r, 0.531, 11.662, 16.911, 3, brickRed, brown, true, 0.57, 2, 2, iron);
      for (const x of [l + 0.13, l + 3.293, l + 6.634, r - 0.16])
        B(x - 0.141, 0.324, 6.45, x + 0.14, 0.728, 16.711, brickRed);
      lintel(l, r, 17.106, terra, 0.623, 0.409, true);
      B(l, 0.487, 17.2, r, 3.14, 17.383, ash);
      quad(v(l, 0.48, 17.38), v(r, 0.48, 17.38), v(r, 3.03, 19.2), v(l, 3.03, 19.2), slate);
    }
    B(9.948, 0.017, 0.173, 27.052, 3.42, 8.998, brickRed);
    for (const x of [9.948, 26.474]) B(x, -0.106, 0.21, x + 0.578, 1.251, 19.14, sienna);
    for (let j = 0; j < 4; j++)
      for (const x of [9.996, 22.892])
        B(x, -0.174, 0.191 + j * 0.367, x + 4.106, 0.137, 0.536 + j * 0.367, brown);
    for (let k = 0; k < 3; k++) {
      const x = 15.642 + k * 2.863;
      B(x - 1.29, -0.096, 0.22, x + 1.29, 0.201, 4.589, coal);
      performanceDoors(x - 1.131, x + 1.131, -0.148, 0.234, 3.108, 2, ruby);
      jambs(x, -0.45, 2.633, 0.217, 4.593, brown);
      panel(x - 1.027, x + 1.027, -0.127, 3.193, 4.371, glazing());
      for (const s of pair)
        for (let j = 0; j < 3; j++) {
          const a = x - 0.678 + j * 0.682;
          tube(v(a - 0.334 * s, -0.16, 3.178), v(a + 0.334 * s, -0.16, 4.312), 0.038, bronze);
        }
    }
    B(13.82, -0.467, 4.536, 23.21, 0.21, 5.614, terra);
    lintel(13.49, 23.52, 5.63, brown, 0.781, 0, true);
    B(10.38, -0.568, 7.617, 26.59, 0.24, 8.879, terra);
    text('MASSEY MUSIC HALL', 18.482, -0.594, 8.234, 13.099, 0.619, brown);
    lintel(10.18, 26.896, 9.037, terra, 0.739);
    for (let i = 0; i < 3; i++) {
      const x = 13.246 + i * 5.252;
      B(x - 2.629, 0.016, 9.087, x + 2.624, 2.91, 13.388, sienna);
      jambs(x, -0.121, 3.043, 9.104, 13.172, brown);
      B(x - 1.29, -0.045, 9.139, x + 1.29, 0.225, 12.43, brickRed);
      B(x - 1.69, -0.258, 12.44, x + 1.69, 0.18, 12.983, terra);
      B(x - 2.627, -0.227, 9.139, x - 2.182, 0.578, 19.601, sienna);
    }
    sashRow(10.611, 26.392, 0.017, 13.192, 19.543, 3, brickRed, terra, true, 0.51, 2, 3, iron);
    lintel(9.838, 27.16, 19.661, terra, 0.674, 0, true);
    pediment(18.5, -0.436, 19.734, 9.173, 3.774, brickRed, terra);
    pediment(18.5, -0.575, 20.138, 7.344, 2.884, brown, stone);
    neon(18.5);
  });
  for (const [x, y, dir] of [
    [1674, -1309, 1],
    [1637, -1261, 3],
  ]) {
    elevation(x, y, dir, () => {
      const a = dir === 1 ? 38 : 0,
        b = a + 9.612;
      B(a, 0.013, 0.177, b, 2.84, 6.319, brickRed);
      sashRow(a, b, 0.041, 6.32, 11.66, 3, brickRed, terra, false, 0.532, 2, 2, iron);
      sashRow(a, b, 0.041, 11.66, 16.829, 3, sienna, brown, true, 0.55, 2, 2, iron);
      lintel(a, b, 17.133, terra, 0.412, 0, true);
      const l = dir === 1 ? 0 : b,
        r = dir === 1 ? a : 48;
      B(l, 0.267, 0.194, r, 3.07, 4.251, lead);
      grid(l, r, 0.089, 4.231, 17.476, 19, 3, iron, 0.077, 0.293, { trim: iron, pane: glazing(-7) });
      for (const z of [4.857, 9.132, 13.495]) B(l, -0.142, z, r, 0.211, z + 0.272, iron);
      for (let i = 0; i < 8; i++)
        tube(v(l + (i * (r - l)) / 8, -0.07, 4.36), v(l + ((i + 1) * (r - l)) / 8, -0.07, 17.409), 0.066, zinc);
      B(0, 0.051, 17.39, 48, 3.077, 19.169, slate);
    });
  }
  hip(1637, 1674, -1309, -1261, 19.163, 23.781, 5.16, 2.37);
}
function flyLoft(x, y, u, t, h, main) {
  const wall = main ? sienna : brickRed;
  B(x, y, 0.137, u - 3.21, t, h, wall);
  B(u - 3.23, y, 9.099, main ? u - 2.014 : u, t, h, wall);
  if (main) {
    B(u - 2.15, y, 9.099, u, t, 23.47, cream);
    B(u - 2.16, y, 23.46, u, t, h, stone);
  }
  coping(x, y, u, t, h);
  B(x + 4, y + 0.33, h, u - 2, t - 21, h + 6.94, lead);
  for (let z of [h + 0.218, h + 5.917, h + 6.891])
    B(x + 3.938, y + 0.283, z, u - 1.925, t - 20.94, z + 0.164, zinc);
  vent(x + 19, y + 5, h + 6.94, 6, 4, 3.44);
  for (let a = x + 4.21; a < u - 2.3; a += 2.482) B(a, y + 0.28, h, a + 0.072, y + 0.35, h + 6.973, zinc);
  for (let i = 0; i < 8; i++) {
    const a = x + 4.122 + i * 3.976;
    B(a, y + 14, h + 6.951, a + 2.314, y + 17.826, h + 7.316, zinc);
    panel(a + 0.198, a + 2.135, y + 13.964, h + 7.026, h + 7.261, iron);
  }
  for (const q of [x + 2, x + 7, x + 12, x + 17]) {
    rodZ(q, t - 6, h, h + 4.78, 0.411, slate, 8);
    rodZ(q, t - 6, h + 4.71, h + 4.88, 0.531, ash, 9);
    rodZ(q, t - 6, h + 4.87, h + 5.026, 0.345, iron, 9);
  }
  // Looking from above Yonge the west wall is exposed above the shops.
  elevation(x - 0.071, t, 3, () => {
    for (let q = 0.414; q < t - y; q += 4.933) {
      B(q, -0.11, 10.129, q + 0.451, 0.163, h - 0.416, sienna);
      for (const z of [12.95, 16.715, h - 1.283]) B(q - 0.083, -0.182, z, q + 0.542, 0.249, z + 0.131, terra);
    }
    for (const a of [6.36, 14.75, t - y - 10.5]) {
      rodZ(a, -0.197, 11.083, h - 0.13, 0.091, zinc, 7);
      tube(v(a, -0.197, h - 0.145), v(a, 1.719, h + 0.593), 0.102, iron);
      for (let z = 12.38; z < h - 0.22; z += 2.91) B(a - 0.132, -0.31, z, a + 0.132, 0.123, z + 0.116, ash);
    }
    B(0.128, -0.085, h - 1.232, t - y - 0.123, 0.126, h - 1.034, terra);
    for (const a of [2.34, 18.48, 31.04, t - y - 5.8]) {
      B(a, -0.125, h - 5.432, a + 2.131, 0.051, h - 2.16, iron);
      for (let j = 0; j < 16; j++)
        B(a + 0.09, -0.183, h - 5.284 + j * 0.19, a + 2.051, -0.104, h - 5.209 + j * 0.19, ash);
    }
  });
}
export function victorianStages() {
  flyLoft(1630, -1166.8, 1673, -1111.44, 23.76, true);
  flyLoft(1630, -1383.92, 1675, -1323.99, 29.83, false);
  elevation(1673.09, -1166.8, 1, () => {
    const w = 55.36;
    B(0, 0.461, 0.187, w, 3.398, 9.236, cream);
    for (let x = 0.096; x < w; x += 2.37) B(x, -0.097, 9.213, x + 0.026, 0.173, 23.541, terra);
    B(0.03, 0.189, 0.188, w, 0.681, 0.961, lead);
    for (const x of [1.724, 11.34, 21.19, 29.15, 43.49, 53.51]) {
      B(x - 1.029, 0.181, 6.737, x + 1.029, 0.637, 9.211, lead);
      panel(x - 0.941, x + 0.941, 0.154, 6.814, 9.133, glazing());
      for (let k = -1; k <= 1; k++)
        B(x + k * 0.482 - 0.027, 0.123, 6.746, x + k * 0.482 + 0.027, 0.209, 9.152, ice);
      for (let z = 7.1; z < 9.13; z += 0.424) B(x - 0.97, 0.113, z, x + 0.97, 0.198, z + 0.063, ice);
    }
    for (const [a, b] of [
      [3.31, 9.54],
      [32.94, 42.494],
    ]) {
      sashRow(a, b, -0.427, 5.261, 16.443, 1, cream, ivory, true, 0.61, 3, 3, bronze);
      for (const x of [a + 0.46, b - 0.46]) {
        B(x - 0.349, -0.413, 5.416, x + 0.349, 0.831, 16.422, ivory);
        for (const z of [5.447, 5.884, 15.611, 15.893])
          B(x - 0.547, -0.521, z, x + 0.547, 0.829, z + 0.207, stone);
      }
      lintel(a, b, 16.621, ivory, 0.598, 0, true);
      arch((a + b) / 2, -0.349, 16.59, (b - a) * 0.456, 0.192, 0.132, cream);
      performanceDoors(a + 0.567, b - 0.567, 0.058, 0.212, 3.483, a < 10 ? 6 : 10, bronze);
    }
    for (const x of [14, 18.401, 22.811, 27.227]) {
      B(x - 1.493, 0.124, 1.037, x + 1.493, 0.689, 2.997, bronze);
      panel(x - 1.317, x + 1.317, 0.06, 1.222, 2.793, glazing());
      text('BOX OFFICE', x, 0.024, 2.592, 1.871, 0.196, gold);
    }
    B(2.373, -2.146, 3.912, 43.18, 0.719, 4.366, blackIron);
    board(2.49, 43.131, -2.273, 4.312, 0.901, 'CAA ED MIRVISH THEATRE   244 VICTORIA', wine, gold, 0.547);
    for (let x = 2.6; x < 43; x += 0.28) rodZ(x, -2.113, 3.791, 3.941, 0.061, lamp, 6);
    for (let x = 2.87; x < 43; x += 3.17) tube(v(x, -2.119, 5.131), v(x, 0.123, 7.963), 0.041, iron);
    lintel(0, w, 23.614, stone, 0.449, 0.069, true);
    B(44.23, 0.213, 0.24, 54.77, 1.33, 6.06, lead);
    for (let i = 0; i < 23; i++) B(44.42, 0.162, 0.346 + i * 0.241, 54.643, 0.244, 0.381 + i * 0.241, zinc);
  });
  elevation(1675.12, -1383.92, 1, () => {
    const w = 59.93;
    grid(0, w, 0, 0.191, 4.812, 17, 1, clay, 0.34, 0.37);
    sashRow(0, w, 0, 4.812, 9.121, 11, clay, cream, true, 0.42, 1, 2);
    for (let i = 0; i < 7; i++) {
      const a = 0.83 + i * 8.467;
      B(a, -0.21, 8.851, a + 0.517, 0.281, 29.711, sienna);
      for (const z of [10.189, 14.829, 19.469, 24.109]) {
        B(a + 0.36, -0.41, z, a + 4.741, 0.312, z + 0.139, iron);
        rail(a + 0.37, a + 4.739, -0.369, z + 0.123);
        for (const t of [0.561, 4.556])
          tube(v(a + t, 0.061, z - 0.537), v(a + t, -0.369, z + 0.025), 0.039, lead);
        B(a + 0.86, -0.161, z + 0.14, a + 2.637, 0.15, z + 2.696, bronze);
        panel(a + 0.987, a + 2.499, -0.173, z + 0.421, z + 2.407, glazing());
        if (z < 24 && (i === 1 || i === 4)) {
          tube(v(a + 1, -0.724, z + 0.927), v(a + 4.457, -0.724, z + 5.562), 0.031, iron);
          for (let j = 0; j < 18; j++)
            B(
              a + 0.976 + j * 0.191,
              -0.79,
              z + j * 0.2577,
              a + 1.176 + j * 0.191,
              -0.164,
              z + j * 0.2577 + 0.078,
              iron,
            );
          for (const u of [-0.789, -0.186]) tube(v(a + 0.941, u, z), v(a + 4.417, u, z + 4.64), 0.053, lead);
        }
      }
    }
  });
}
const blackIron = new M(0x232424, 0.39);
// Service alleys between the Yonge row, HNR, Opus and Pantages. A back
// door and the loading grilles occupy the solid half of each return.
function dock(w, h, kind, doorway) {
  B(0, -0.083, 0.123, w, 0.147, 0.621, stone);
  const width = doorway ? 3.72 : 1.391,
    top = doorway ? 3.543 : 2.531;
  const x = Math.min(w - 0.98 - width / 2, Math.max(width / 2 + 0.453, w * 0.324));
  B(x - width / 2, -0.146, 0.195, x + width / 2, 0.098, top, kind === 'club' ? wine : lead);
  jambs(x, -0.199, width, 0.231, top, ash);
  B(x - width / 2 - 0.16, -0.316, top, x + width / 2 + 0.16, 0.081, top + 0.242, stone);
  if (doorway) {
    for (let j = 0; j < 18; j++)
      B(
        x - width / 2 + 0.188,
        -0.191,
        0.344 + j * 0.173,
        x + width / 2 - 0.188,
        -0.139,
        0.41 + j * 0.173,
        zinc,
      );
    for (const s of pair) rodZ(x + s * 1.97, -0.527, 0.175, 1.036, 0.074, amber, 7);
  } else {
    B(x + 0.299, -0.23, 1.078, x + 0.449, -0.12, 1.157, brass);
    panel(x - 0.386, x + 0.38, -0.161, 1.404, 2.192, glazing());
  }
  B(x - 0.31, -0.305, top + 0.33, x + 0.31, -0.097, top + 0.521, coal);
  B(x - 0.24, -0.318, top + 0.351, x + 0.24, -0.221, top + 0.44, lamp);
  if (w > 6.13) {
    const r = w - 1.134;
    for (const s of [0, 0.396]) {
      rodZ(r + s, -0.132, 0.348, h - 0.41, 0.067, zinc, 7);
      for (let z = 1.164; z < h - 0.43; z += 3.121)
        B(r + s - 0.111, -0.233, z, r + s + 0.111, 0.034, z + 0.094, iron);
      tube(v(r + s, -0.136, h - 0.43), v(r + s, 0.394, h + 0.124), 0.059, zinc);
    }
    B(r - 1.19, -0.32, 0.69, r - 0.18, 0.123, 1.992, ash);
    for (let j = 0; j < 4; j++)
      B(r - 1.117, -0.36, 0.98 + j * 0.217, r - 0.365, -0.284, 1.071 + j * 0.217, iron);
  }
}
export function serviceFace(id, w, h, d) {
  if ([199, 197].includes(id)) return;
  // Facing east. The two auditoria sit flush with the shop backs.
  if (![267, 263, 261, 257, 253, 247, 195, 189].includes(id))
    span([w, d], [0, d], () => {
      dock(w, h, id === 235 || id === 211 ? 'club' : 'works', w > 12.45);
      for (let z = 4.218; z < h - 1.06; z += id === 211 ? 3.291 : 3.973) {
        const n = Math.max(1, Math.floor(w / 3.357));
        for (let j = 0; j < n; j++) {
          const x = ((j + 0.5) * w) / n,
            r = Math.min(0.82, (w / n) * 0.28),
            t = Math.min(h - 0.286, z + 2.351);
          if (x > w - 1.23) continue;
          B(x - r - 0.122, -0.096, z - 0.133, x + r + 0.122, 0.032, t + 0.124, bronze);
          panel(x - r, x + r, -0.121, z, t, glazing());
          B(x - 0.035, -0.194, z, x + 0.037, -0.088, t, iron);
          B(x - r, -0.177, z + 0.511, x + r, -0.116, z + 0.561, iron);
          B(x - r - 0.179, -0.278, z - 0.201, x + r + 0.167, 0.108, z - 0.036, stone);
        }
      }
    });
  if ([211, 235, 207, 195].includes(id)) {
    const start = id === 195 ? 14.167 : 11.166,
      end = d - 2.1;
    for (let y = start; y < end; y += 1.896) B(0.629, y, h + 0.012, w - 0.731, y + 0.047, h + 0.066, zinc);
    for (const x of [w * 0.657, w * 0.792]) vent(x, start + 4.09, h + 0.02, 1.613, 2.076, 1.036);
  }
}
export function towerBase(x, y, u, t, n, h) {
  const blue = n === 40 ? ice : n === 21 ? brickRed : stone;
  for (const [a, b, i] of [
    [[u, y], [u, t], 1],
    [[x, t], [x, y], 3],
    [[u, t], [x, t], 2],
    [[x, y], [u, y], 0],
  ]) {
    span(a, b, (w) => {
      if (i === 3) {
        B(0, -0.097, 0.22, w, 0.18, 6.44, blue);
        dock(w, 6.41, 'works', true);
        for (let k = 0; k < 4; k++) {
          const t = w * 0.553 + k * 1.48;
          B(t, -0.309, 1.446, t + 1.306, -0.08, 3.853, lead);
          for (let j = 0; j < 12; j++)
            B(t + 0.07, -0.354, 1.531 + j * 0.176, t + 1.223, -0.29, 1.612 + j * 0.176, ash);
        }
      } else if (i === 1) {
        curtain(0.042, w - 0.042, -0.051, 0.179, 6.26, Math.ceil(w / 2.42), 1, [2, 3, 4], 2.78);
        B(3.14, -1.338, 3.273, 11.31, 0.13, 3.491, iron);
        for (let x = 3.6; x < 11.27; x += 1.608) tube(v(x, -1.294, 3.456), v(x, 0.124, 4.424), 0.044, bronze);
        board(
          3.21,
          11.211,
          -0.153,
          3.71,
          0.839,
          n === 40 ? 'PANTAGES' : n === 21 ? 'OPUS' : '21 DUNDAS SQ',
          iron,
          cream,
          0.53,
        );
      } else
        grid(0.11, w - 0.11, 0.028, 0.19, 6.296, Math.ceil(w / 2.537), 2, blue, 0.217, 0.49, { trim: iron });
      B(0, -0.14, 6.267, w, 0.788, 6.52, blue);
      for (let a = 0.067; a < w - 0.32; a += n === 40 ? 5.91 : n === 21 ? 4.732 : 3.581)
        B(a, -0.213, 0.212, a + 0.329, 0.533, 6.27, blue);
      if (n === 21 && i !== 0) {
        for (let k = 1; k < 20; k++) {
          const z = 6.44 + ((h - 6.44) * k) / 21;
          B(3, -0.968, z, w * 0.419, 0.056, z + 0.217, stone);
          panel(3, w * 0.419, -0.933, z + 0.238, z + 1.21, glazing(-8));
          B(3, -0.981, z + 1.164, w * 0.419, -0.922, z + 1.223, lead);
        }
      }
      if (n === 40 && i === 1)
        for (let j = 0; j < 7; j++) B((j * w) / 7, -0.214, 6.413, (j * w) / 7 + 0.294, 0.152, h, ice);
    });
  }
  coping(x, y, u, t, h);
}
export function plantRoom(x, y, z, a, b, m = ash) {
  B(x, y, z, x + a, y + b, z + 0.273, lead);
  B(x + 0.226, y + 0.196, z + 0.17, x + a - 0.227, y + b - 0.242, z + 2.04, m);
  B(x + 0.163, y + 0.09, z + 2.04, x + a - 0.142, y + b - 0.082, z + 2.151, stone);
  for (let j = 0; j < 7; j++)
    B(x + 0.438, y + 0.136, z + 0.496 + j * 0.186, x + a - 0.412, y + 0.271, z + 0.572 + j * 0.186, iron);
  for (let i = 1; i < a / 1.55; i++)
    B(x + i * 1.479, y + 0.11, z + 0.361, x + i * 1.479 + 0.048, y + 0.273, z + 1.929, zinc);
  for (let t = x + 1.234; t < x + a - 0.698; t += 2.592) {
    const q = y + b / 2;
    rodZ(t, q, z + 2.159, z + 2.236, 0.844, ash, 11);
    rodZ(t, q, z + 2.236, z + 2.262, 0.723, iron, 11);
    for (let n = 0; n < 6; n++)
      tube(
        v(t, q, z + 2.286),
        v(t + 0.687 * Math.cos(n * 1.047), q + 0.687 * Math.sin(n * 1.047), z + 2.286),
        0.038,
        zinc,
      );
  }
}
export function glassRoof() {
  // Along the mall's galleria. Access strips and drain joints on either side
  // leave the barrel vault and the existing office tower unobstructed.
  for (const [a, b] of [
    [1469.4, 1505.751],
    [1530.273, 1564.8],
  ]) {
    for (let y = -1401.36; y < -1241; y += 4.173) B(a, y, 24.866, b, y + 0.048, 24.934, ash);
    for (let u = a + 1.63; u < b; u += 4.76) B(u, -1402.81, 24.861, u + 0.041, -1240.64, 24.912, ash);
    const c = a < 1500 ? b - 2.67 : a + 0.791;
    B(c, -1398.77, 24.882, c + 1.416, -1240.86, 24.991, stone);
    for (let y = -1398.11; y < -1242; y += 5.414) B(c, y, 24.981, c + 1.411, y + 0.051, 25.048, ash);
  }
  for (const [x, y, a, b] of [
    [1477, -1377, 11, 6],
    [1477, -1361, 9.4, 4.5],
    [1492, -1321, 7.28, 4.42],
    [1548, -1297, 9.412, 6],
    [1546, -1264, 6.48, 4.326],
  ]) {
    plantRoom(x, y, 24.892, a, b);
    B(x + a * 0.462, y + b - 0.213, 24.901, x + a * 0.53, y + b + 6.112, 25.421, zinc);
  }
  for (let j = 1; j < 14; j++)
    tube(
      v(1518 - 12.16 * Math.cos((j * Math.PI) / 14), -1403, 24.733 + 10.84 * Math.sin((j * Math.PI) / 14)),
      v(1518 - 12.16 * Math.cos((j * Math.PI) / 14), -1226, 24.733 + 10.84 * Math.sin((j * Math.PI) / 14)),
      0.047,
      ice,
    );
  for (let x = 1466; x < 1562; x += 5.42) B(x, -1157.47, 33.223, x + 0.049, -1014.27, 33.311, ash);
  for (let y = -1157; y < -1015; y += 4.631) B(1464.91, y, 33.226, 1561.88, y + 0.046, 33.289, ash);
  for (let x = 1472; x < 1550; x += 24) plantRoom(x, -1127, 33.244, 12.773, 5.13, zinc);
  for (let x = 1486; x < 1540; x += 18) plantRoom(x, -1037, 33.162, 7.631, 3.441, zinc);
  for (let y = -1153; y < -1056; y += 27.51) B(1469.7, y, 33.23, 1557.42, y + 0.897, 33.784, ice);
}
