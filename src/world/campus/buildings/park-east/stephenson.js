// Stephenson and Law Houses at 63–65 Charles St West. The paired doors
// are visible in walk 201/950–956. The outer bays are unequal: two slim
// lights to the east, a single broad one to the west. Wikimedia 2022 and
// the city's roof photo show the returned mansard and low, flat rear wing.
import {
  B,
  M,
  v,
  rod,
  pole,
  tri,
  quad,
  place,
  slate,
  segment,
  shift,
  reveal,
  ash,
  bronze,
  light,
  letters,
  lamp,
} from './common.js';
import { arc, archHead, glass, frame } from '../victoria/stone.js';
import { rooms, band, eaves } from './heritage.js';
const clay = new M(0x914532, 0.0215),
  buff = new M(0xcaa578, 0.0216),
  cream = new M(0xdbcbae, 0.0214),
  stone = new M(0xa79074, 0.0216),
  paint = new M(0xdddbc8, 0.211),
  dark = new M(0x3e312c, 0.259),
  iron = new M(0x2a2627, 0.31),
  lead = new M(0x71645c, 0.395),
  roof = new M(0x555258, 0.28),
  brick = new M(0x795040, 0.0215);

function opening(f, x, r, sill, spring, rise, top, isDoor = false, material = clay) {
  const a = x - r,
    b = x + r;
  place(f.at(x, 0), f.u.scale(-1), () => {
    archHead(0, r, spring, rise, top, material, 0.199, 16);
    arc(0, 0.033, spring, r, rise, 0.184, 0.124, buff, 16);
    arc(0, 0.069, spring, r + 0.181, rise + 0.187, 0.069, 0.156, cream, 16);
    arc(0, 0.167, spring, r - 0.052, rise - 0.037, 0.055, 0.078, paint, 16);
    const p = (i) => v(r * Math.cos((Math.PI * i) / 16), 0.199, spring + rise * Math.sin((Math.PI * i) / 16));
    for (let i = 0; i < 16; i++) tri(v(0, 0.199, spring), p(i), p(i + 1), isDoor ? paint : glass);
    B(-r, 0.321, spring, r, 0.337, spring + rise + 0.011, frame);
    B(-0.091, -0.163, spring + rise + 0.047, 0.089, -0.087, spring + rise + 0.349, cream);
  });
  if (isDoor) {
    f.ledge(a, b, sill, spring, -0.373, -0.185, paint);
    for (const s of [-1, 1]) {
      const u = x + s * r * 0.464;
      for (const [z, h] of [
        [sill + 0.183, sill + 1.209],
        [sill + 1.356, spring - 0.235],
      ]) {
        f.ledge(u - 0.254, u + 0.254, z, h, -0.21, -0.148, cream);
        if (z > sill + 1) {
          f.ledge(u - 0.203, u + 0.203, z + 0.055, h - 0.053, -0.152, -0.106, bronze);
          f.panel(u - 0.177, u + 0.177, z + 0.084, h - 0.081, -0.074, glass);
        } else f.ledge(u - 0.208, u + 0.209, z + 0.068, h - 0.072, -0.147, -0.077, paint);
      }
    }
    f.ledge(x - 0.182, x + 0.141, 1.437, 1.492, -0.112, -0.034, bronze);
    rod(f.at(x + r * 0.696, 1.253, -0.018), f.at(x + r * 0.696, 1.522, -0.018), 0.024, bronze, 6);
    f.ledge(a, b, spring - 0.105, spring + 0.035, -0.212, 0.032, cream);
    letters(f, x < f.width * 0.5 ? '65' : '63', x, spring + 0.32, 0.312, 0.153, -0.142, iron);
    rod(f.at(x, spring + rise + 0.446, 0.073), f.at(x, spring + rise + 0.446, 0.572), 0.024, iron, 6);
    const q = f.at(x, 0, 0.512);
    pole(q.x, q.y, spring + rise + 0.078, spring + rise + 0.364, 0.076, lamp, 6);
    pole(q.x, q.y, spring + rise + 0.354, spring + rise + 0.442, 0.116, iron, 6);
  } else {
    reveal(f, a, b, sill, spring, { frame: paint, transom: 0.529, plane: -0.185, depth: 1.226, blind: false });
    f.ledge(a - 0.143, b + 0.139, sill - 0.143, sill, -0.122, 0.164, cream);
  }
  for (const u of [a, b]) {
    f.ledge(u - 0.058, u + 0.061, sill, spring, -0.224, 0.057, paint);
    f.ledge(u - 0.136, u + 0.134, spring - 0.336, spring + 0.008, -0.093, 0.109, buff);
    for (const t of [spring - 0.282, spring - 0.124]) f.ledge(u - 0.138, u + 0.14, t, t + 0.033, 0.047, 0.124, cream);
  }
}
function bow(f, a, b, double) {
  const p = [
    [a, 0],
    [a + 0.821, 0.891],
    [b - 0.809, 0.891],
    [b, 0],
  ];
  for (let j = 0; j < 3; j++) {
    const pt = (k) => {
      const q = f.at(p[k][0], 0, p[k][1]);
      return [q.x, q.y];
    };
    const s = segment(pt(j), pt(j + 1)),
      w = s.width,
      n = j === 1 && double ? 2 : 1,
      d = w / n;
    s.panel(0, w, -0.11, 0.863, 0, brick);
    s.ledge(-0.037, w + 0.034, 0.124, 0.331, -0.075, 0.069, stone);
    for (let k = 0; k < n; k++) {
      const u = d * (k + 0.5),
        r = j === 1 && !double ? 0.605 : 0.331;
      s.panel(d * k, u - r, 0.861, 3.921, 0, clay);
      s.panel(u + r, d * (k + 1), 0.861, 3.921, 0, clay);
      opening(s, u, r, 0.861, 2.859, j === 1 && !double ? 0.621 : 0.408, 3.919);
    }
    band(s, 3.831, 0.151, buff, 0.099);
    band(s, 3.967, 0.111, cream, 0.184);
    s.ledge(-0.042, w + 0.04, 4.053, 4.214, -0.167, 0.057, lead);
    s.ledge(-0.053, w + 0.058, 4.212, 4.274, -0.314, 0.139, cream);
  }
  f.ledge(a + 0.711, b - 0.692, 4.17, 4.269, -0.19, 0.905, roof);
}
function dormer(f, x, eave, wide = false) {
  const r = wide ? 0.494 : 0.301;
  const g = shift(f, -0.048, x - r - 0.211, x + r + 0.211),
    w = g.width;
  for (const u of [0.053, w - 0.057]) g.ledge(u - 0.092, u + 0.093, eave + 0.055, eave + 1.983, -1.29, 0.044, cream);
  opening(g, w * 0.5, r, eave + 0.151, eave + 1.593, 0.391, eave + 2.07, false, lead);
  g.ledge(-0.055, w + 0.064, eave + 0.021, eave + 0.177, -1.148, 0.116, paint);
  g.ledge(-0.122, w + 0.125, eave + 1.943, eave + 2.083, -1.276, 0.124, buff);
  g.ledge(-0.152, w + 0.151, eave + 2.081, eave + 2.138, -1.324, 0.167, slate);
}
function street(f, z, h) {
  const w = f.width,
    c = w / 2;
  const bottom = 0.298,
    spring = 2.897,
    eave = 7.406;
  const a = c - 1.779,
    b = c + 1.779;
  f.panel(a, b, z, bottom, 0, stone);
  for (const x of [c - 0.879, c + 0.879]) {
    const r = 0.643;
    f.panel(x - 0.884, x - r, bottom, 4.176, 0, clay);
    f.panel(x + r, x + 0.884, bottom, 4.176, 0, clay);
    opening(f, x, r, bottom, spring, 0.716, 4.176, true);
  }
  f.ledge(a, b, bottom - 0.167, bottom, -0.064, 1.279, stone);
  for (const u of [a + 0.106, c, b - 0.11]) rod(f.at(u, bottom, 1.144), f.at(u, 1.249, 1.144), 0.029, iron, 6);
  for (let x = a + 0.161; x < b - 0.052; x += 0.165) rod(f.at(x, bottom, 1.14), f.at(x, 1.154, 1.14), 0.014, iron, 5);
  rod(f.at(a + 0.082, 1.162, 1.14), f.at(b - 0.096, 1.162, 1.14), 0.025, iron, 5);
  bow(f, 0, a, false);
  bow(f, b, w, true);
  const centers = [a * 0.534, c - 0.88, c + 0.88, w - a * 0.529];
  let left = 0;
  for (let j = 0; j < 4; j++) {
    const x = centers[j],
      r = j === 0 || j === 3 ? 0.472 : 0.441;
    f.panel(left, x - r, 4.17, eave, 0, clay);
    f.panel(x - r, x + r, 4.17, 4.682, 0, clay);
    opening(f, x, r, 4.681, 6.349, 0.477, eave);
    left = x + r;
    dormer(f, x, eave, j === 0 || j === 3);
  }
  f.panel(left, w, 4.17, eave, 0, clay);
  for (const u of [a, b]) {
    f.ledge(u - 0.083, u + 0.078, 0.316, eave, -0.019, 0.098, buff);
    for (let j = 0; j < 18; j++)
      f.ledge(u - 0.126, u + 0.125, 0.411 + j * 0.376, 0.562 + j * 0.376, 0.025, 0.143, cream);
  }
  for (let j = 0; j <= 13; j++) {
    const x = (w * j) / 13;
    f.ledge(x - 0.091, x + 0.089, eave - 0.533, eave - 0.093, -0.13, 0.246, dark);
    f.ledge(x - 0.075, x + 0.076, eave - 0.49, eave - 0.118, 0.13, 0.297, cream);
  }
  band(f, eave - 0.213, 0.139, buff, 0.261);
  band(f, eave - 0.048, 0.129, paint, 0.346);
  band(f, eave + 0.067, 0.08, lead, 0.378);
  for (let i = 0; i < 5; i++) {
    const z0 = eave + 0.093 + i * 0.47;
    quad(
      f.at(w, z0, 0.061 - i * 0.219),
      f.at(0, z0, 0.061 - i * 0.219),
      f.at(0, z0 + 0.482, -0.161 - i * 0.219),
      f.at(w, z0 + 0.482, -0.161 - i * 0.219),
      roof,
    );
    f.ledge(0, w, z0 + 0.383, z0 + 0.449, -0.194 - i * 0.219, -0.094 - i * 0.219, lead);
  }
  f.ledge(-0.076, w + 0.084, 9.785, 9.979, -1.329, -0.809, cream);
}
export function stephenson(f, z, h, p) {
  if (f.n.y > 0.957 && f.width > 10) return street(f, z, h);
  const wing = f.o.y < 436.47 && f.at(f.width, 0).y < 436.47;
  const top = wing ? h : 7.433;
  rooms(
    f,
    z,
    top,
    p,
    clay,
    [
      [4.12, 1.032, 3.122, 3.63, 0.311, 1, 1],
      [0, 4.574, 6.53, 3.526, 0.327, 1, 1],
    ],
    cream,
    paint,
  );
  eaves(f, top, paint, 0.267);
  if (!wing) {
    const w = f.width;
    quad(f.at(w, top, 0.024), f.at(0, top, 0.024), f.at(0, 9.923, -1.037), f.at(w, 9.923, -1.037), roof);
    f.ledge(-0.05, w + 0.067, 9.814, 9.979, -1.314, -0.882, cream);
  }
}
export function houseRoof() {
  // Rear service volume and main roof are both flat at their centres.
  B(1233.113, 429.951, 8.322, 1248.17, 436.182, 8.408, lead);
  B(1235.941, 436.044, 9.846, 1245.528, 443.832, 9.931, roof);
  B(1235.969, 435.99, 8.328, 1245.593, 436.141, 9.858, brick);
  B(1235.387, 436.201, 8.37, 1235.628, 438.721, 9.387, clay);
  B(1245.81, 436.361, 8.413, 1246.079, 438.663, 9.438, clay);
  B(1231.72, 435.961, 0.064, 1252.531, 446.542, 0.187, new M(0x5a493e, 0.0218));
  // Concrete sidewalk outside the private planting, 201 at 952–958.
  B(1231.785, 446.522, 0.137, 1258.266, 448.361, 0.218, new M(0xbeb7ac, 0.0214));
  for (let x = 1232.362; x < 1258.189; x += 1.767) B(x, 446.561, 0.213, x + 0.016, 448.342, 0.223, ash);
  for (const x of [1238.413, 1242.298]) {
    B(x - 0.413, 445.087, 0.127, x + 0.464, 446.594, 0.226, light);
    B(x - 0.408, 445.894, 0.219, x + 0.463, 445.911, 0.232, ash);
  }
  const signal = new M(0x9f2c2f, 0.343);
  for (const [x, y] of [
    [1234.143, 445.669],
    [1243.327, 446.167],
  ]) {
    const poleFace = segment([x - 0.178, y - 0.177], [x + 0.176, y + 0.173]),
      c = poleFace.width * 0.5;
    pole(x + 0.053, y - 0.064, 0.122, 2.153, 0.027, metalPost, 6);
    poleFace.ledge(0, poleFace.width, 1.486, 2.188, -0.047, 0.021, paint);
    letters(poleFace, 'PRIVATE PROPERTY', c, 2.063, 0.413, 0.052, 0.039, dark);
    letters(poleFace, 'NO DOGS', c, 1.606, 0.317, 0.073, 0.042, iron);
    letters(poleFace, 'ALLOWED', c, 1.522, 0.336, 0.068, 0.043, iron);
    const point = (i) =>
      poleFace.at(c + 0.123 * Math.cos((i * Math.PI) / 8), 1.861 + 0.123 * Math.sin((i * Math.PI) / 8), 0.054);
    for (let j = 0; j < 16; j++) rod(point(j), point(j + 1), 0.014, signal, 5);
    rod(point(2), point(10), 0.014, signal, 5);
    poleFace.panel(c - 0.073, c + 0.063, 1.843, 1.901, 0.036, iron);
    poleFace.panel(c + 0.046, c + 0.088, 1.883, 1.932, 0.041, iron);
    for (const a of [-0.06, 0.043]) poleFace.panel(c + a, c + a + 0.021, 1.804, 1.853, 0.039, iron);
  }
}
const metalPost = new M(0x585f63, 0.431);
