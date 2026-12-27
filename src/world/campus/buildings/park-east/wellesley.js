import {
  group,
  M,
  faces,
  plate,
  segment,
  shift,
  flat,
  light,
  pale,
  ash,
  metal,
  slate,
  bronze,
  letters,
  shop,
  sash,
  reveal,
} from './common.js';
import { band, hood } from './heritage.js';
const brick = new M(0xab6851, 0.0215),
  salmon = new M(0xc1806c, 0.0215),
  mullion = new M(0x34383b, 0.42),
  spacer = new M(0x6f777c, 0.38);

// The service strip between Ferguson and Whitney belongs to the parking
// approaches. Retain the measured height of the cover and two closed gates.
export function garage(f, z, h) {
  const w = f.width;
  if (Math.abs(f.n.y) > 0.92) {
    for (const [a, b] of [
      [0, 0.53],
      [w * 0.5 - 0.24, w * 0.5 + 0.24],
      [w - 0.53, w],
    ])
      f.ledge(a, b, z, h, -2.4, 0.064, ash);
    for (const [a, b] of [
      [0.53, w * 0.5 - 0.24],
      [w * 0.5 + 0.24, w - 0.53],
    ]) {
      f.ledge(a, b, 3.52, h, -2.34, 0.107, light);
      f.ledge(a, b, 0.048, 0.166, -2.56, 0.32, slate);
      f.panel(a, b, 0.144, 3.59, -2.29, mullion);
      reveal(f, a + 0.05, b - 0.05, 1.32, 2.23, {
        divisions: 4,
        frame: metal,
        plane: -2.17,
        depth: 0.72,
        blind: false,
      });
      for (let y = 0.26; y < 3.47; y += 0.18) if (y < 1.28 || y > 2.26) f.panel(a, b, y, y + 0.058, -2.22, spacer);
      f.ledge(a, b, 2.92, 3.28, -0.21, 0.141, metal);
      letters(f, 'P', 0.5 * (a + b), 2.968, 0.19, 0.248, 0.162, pale);
    }
  } else {
    f.panel(0, w, z, h, 0, ash);
    for (let i = 0; i < 13; i++) {
      const a = (i * w) / 13 + 0.126,
        b = ((i + 1) * w) / 13 - 0.126;
      f.ledge(a, b, 0.29, 2.94, 0, 0.067, light);
      for (let j = 0; j < 6; j++) f.ledge(a, b, 3.12 + j * 0.163, 3.23 + j * 0.163, 0, 0.097, metal);
    }
  }
  flat(f, h, light);
}
export function offices(f, z, h, pts, id) {
  const w = f.width,
    n = Math.max(1, Math.round(w / 2.89)),
    b = w / n;
  if (id === 139189) {
    f.panel(0, w, z, h, 0, spacer);
    for (let j = 0; j < 14; j++) f.ledge(0.22, w - 0.22, z + 0.24 + j * 0.343, z + 0.36 + j * 0.343, 0, 0.121, ash);
    band(f, h - 0.08, 0.133, metal, 0.17);
    return;
  }
  const lobby = shift(f, -2.19);
  const south = f.n.y < -0.96;
  shop(lobby, z, 5.06, south ? [w / 2] : pts, mullion, 1.52);
  f.ledge(0, w, 4.94, 5.45, -2.44, 0.18, ash);
  for (let i = 0; i <= n; i += 2) f.ledge(b * i - 0.313, b * i + 0.313, z, 5.09, -0.883, -0.216, light);
  if (south) {
    f.ledge(w / 2 - 4.15, w / 2 + 4.15, 3.99, 4.53, -2.12, 1.71, metal);
    letters(f, '56 WELLESLEY WEST', w / 2, 4.082, 5.81, 0.319, 1.746, pale);
  }
  const pitch = (h - 5.45) / 16;
  for (let k = 0; k < n; k++) {
    const l = b * k,
      r = l + b;
    f.ledge(l - 0.167, l + 0.167, 5.31, h, -0.26, 0.387, light);
    for (let i = 0; i < 16; i++) {
      const lo = 5.45 + pitch * i;
      sash(f, l, r, lo, lo + pitch, lo + 0.79, lo + pitch - 0.49, ash, null, {
        frame: metal,
        divisions: 1,
        ratio: 0.778,
        transom: 0.82,
        plane: -0.267,
      });
      f.ledge(l + 0.13, r - 0.13, lo + pitch - 0.493, lo + pitch - 0.367, -0.24, 0.143, light);
    }
  }
  flat(f, h, light);
}
export function parkPlace() {
  group('Queen’s Park Place / Wellesley brick and bay windows');
  const plan = [
    [1256.51, 61.03],
    [1269.55, 61.11],
    [1269.52, 66.32],
    [1281.24, 66.39],
    [1281.28, 61.55],
    [1294.69, 61.63],
    [1294.74, 52.98],
    [1296.12, 52.99],
    [1296.16, 46.78],
    [1294.24, 46.77],
    [1294.26, 44.46],
    [1298.03, 44.49],
    [1298.15, 25.68],
    [1299.86, 25.69],
    [1299.88, 22.03],
    [1281.03, 21.91],
    [1280.98, 29.04],
    [1274.89, 29.0],
    [1274.87, 33.81],
    [1269.71, 33.78],
    [1269.69, 37.27],
    [1256.83, 37.2],
    [1256.77, 46.02],
    [1254.93, 46.01],
    [1254.9, 50.83],
    [1256.58, 50.84],
  ];
  const h = 42.95;
  plate(plan, h, slate);
  plate(plan, 4.18, ash, true);
  faces(plan, (f) => {
    const { x, y } = f.o,
      w = f.width,
      front = f.n.y < -0.9;
    const entrance = front && x > 1295 && y < 25;
    const rec = shift(f, -1.89);
    if (w > 2.3) shop(rec, 0.1, 4.17, entrance ? [w * 0.46] : [], bronze, 2.21);
    else rec.panel(0, w, 0.08, 4.17, 0, brick);
    const count = Math.max(1, Math.round(w / 5.29)),
      step = w / count;
    for (let j = 0; j < count; j++) {
      const a = step * j,
        b = a + step;
      f.ledge(a - 0.213, a + 0.213, 0.063, 4.29, -1.56, -0.916, brick);
      const bay = (front || f.n.x < -0.86) && w > 7.5 && (j === 1 || j === count - 1);
      if (bay) {
        const pts = [
          [a, 0],
          [a + 0.96, 0.69],
          [b - 0.96, 0.69],
          [b, 0],
        ];
        for (let i = 0; i < 3; i++) {
          const [u, d] = pts[i],
            [q, k] = pts[i + 1],
            p = f.at(u, 0, d),
            r = f.at(q, 0, k);
          windows(segment([p.x, p.y], [r.x, r.y]), 0, Math.hypot(q - u, d - k), true);
        }
        f.ledge(a, b, 3.98, 4.21, 0, 0.68, brick);
        f.ledge(a, b, h - 0.163, h, 0, 0.71, metal);
      } else windows(f, a, b, false);
    }
    if (entrance) {
      hood(f, w * 0.46, 8.72, 3.57, 2.57, bronze);
      letters(f, '62 WELLESLEY WEST', w * 0.46, 3.594, 4.52, 0.176, 2.584, pale);
    }
    band(f, h - 0.17, 0.183, metal, 0.19);
  });
  function windows(f, a, b, bay) {
    const dh = (h - 4.17) / 13;
    for (let k = 0; k < 13; k++) {
      const lo = 4.17 + k * dh;
      sash(f, a, b, lo, lo + dh, lo + 0.57, lo + dh - 0.389, brick, null, {
        ratio: bay ? 0.93 : 0.837,
        frame: mullion,
        divisions: Math.max(1, Math.round((b - a) / 1.22)),
        transom: 0.32,
      });
      f.ledge(a, b, lo + 0.48, lo + 0.57, 0, 0.087, bronze);
    }
  }
  const sign = segment([1284.74, 18.94], [1276.35, 19.11]);
  sign.ledge(0, sign.width, 0.046, 0.66, -0.59, 0.078, ash);
  sign.ledge(0.16, sign.width - 0.16, 0.65, 1.61, -0.45, 0, bronze);
  letters(sign, 'QUEENS PARK PLACE', 6.04, 1.077, 3.9, 0.306, 0.021, pale);
  letters(sign, '62 WELLESLEY STREET WEST', 2.118, 0.954, 3.38, 0.173, 0.021, pale);
}
export { terraces } from './charles77.js';
