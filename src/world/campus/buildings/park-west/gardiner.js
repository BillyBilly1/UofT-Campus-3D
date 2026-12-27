// 111 Queen's Park. The projecting square and the glazed top floor are
// offset from each other. The west gallery spans the actual entry below.
import {
  B,
  M,
  rod,
  pair,
  segment,
  shift,
  plate,
  reveal,
  ash,
  light,
  aluminium,
  bronze,
  metal,
  pale,
  lamp,
  emitter,
} from '../park-east/common.js';
import { glazing, railPane } from '../interiors.js';
import { plazaTop as floor } from '../../../../simulation/campus/park-west.js';
import { gardinerPlaza, parasol, diningSet } from './plaza.js';

const frame = new M(0xd8cfc0, 0.0216),
  white = new M(0xe0d6c7, 0.0212),
  stone = new M(0xaca397, 0.0216),
  screen = new M(0x706b64, 0.393),
  seal = new M(0x242525, 0.349),
  honey = new M(0x886b48, 0.0218),
  tile = new M(0x514d4b, 0.0212),
  green = new M(0x68898b, 0.357),
  shade = new M(0x887761, 0.291);

function glass(f, l, r, z, t, n, interior = false, depth = interior ? 3.267 : 1.972) {
  reveal(f, l, r, z, t, {
    plane: -0.211,
    depth,
    frame: seal,
    blind: false,
    sill: false,
    divisions: n,
    glass: glazing(interior ? -6 : -7),
    tint: interior ? 0x886847 : 0x373839,
  });
  for (let j = 0; j <= n; j++) {
    const a = l + ((r - l) * j) / n;
    f.ledge(a - 0.027, a + 0.028, z, t, -0.229, -0.112, metal);
    f.ledge(a-.019,a+.019,z,t,-.111,-.081,aluminium);
    for(const h of [z+.18,t-.18])f.ledge(a-.045,a+.045,h-.065,h+.065,-.142,-.057,seal);
  }
  f.ledge(l, r, z, z + 0.076, -0.243, 0.033, seal);
  f.ledge(l, r, t - 0.077, t, -0.219, 0.031, seal);
  if (interior) {
    f.ledge(l + 0.336, r - 0.336, t - 0.187, t - 0.133, -2.842, -2.692, lamp);
    f.ledge(l + 0.53, r - 0.52, z + 0.05, z + 0.655, -2.937, -2.263, honey);
    f.ledge(l + 0.493, r - 0.474, z + 0.647, z + 0.699, -3.014, -2.147, pale);
    for (let j = 1; j < n; j += 2) {
      const x = l + ((r - l) * j) / n;
      rod(f.at(x, z + 0.698, -2.547), f.at(x, z + 0.903, -2.547), 0.114, green, 8, 0.177);
      rod(f.at(x, z + 0.887, -2.547), f.at(x, z + 1.08, -2.547), 0.177, green, 8, 0.064);
    }
  }
}
function slats(f, a, b, z, h, d) {
  f.ledge(a, b, z, h, d - 0.351, d - 0.139, tile);
  for (let x = a + 0.34; x < b; x += 1.41) f.ledge(x - 0.024, x + 0.024, z, h, d - 0.148, d - 0.034, bronze);
  for (let y = z + 0.026; y < h - 0.02; y += 0.143) {
    f.ledge(a, b, y, y + 0.039, d - 0.106, d, screen);
  }
}
function box(f, l, r, z, t, depth, w) {
  f.ledge(l, r, z, z + w, -0.763, depth, frame);
  f.ledge(l, r, t - w, t, -0.765, depth, frame);
  for (const x of [l, r - w]) f.ledge(x, x + w, z + w, t - w, -0.793, depth, frame);
  const n = Math.ceil((r - l) / 1.125);
  for (let i = 1; i < n; i++) {
    const x = l + ((r - l) * i) / n;
    for (const y of [z, t - w]) f.panel(x - 0.006, x + 0.006, y, y + w, depth + 0.011, ash);
  }
  for (let y = z + 0.855; y < t - 0.513; y += 0.821)
    for (const x of [l, r - w]) f.panel(x, x + w, y, y + 0.013, depth + 0.008, ash);
}
function railing(f, l, r, z) {
  f.panel(l, r, z, z + 1.158, 0.018, glazing(railPane));
  f.ledge(l, r, z + 1.144, z + 1.19, -0.034, 0.055, aluminium);
  for (let u = l + 0.027; u < r; u += 1.284) f.ledge(u - 0.021, u + 0.021, z, z + 1.15, -0.012, 0.039, aluminium);
}
function gallery(f, p) {
  const w = f.width,
    x = p[0] ?? 3.049,
    r = 1.427;
  const front = shift(f, -2.807);
  front.panel(0, w, -0.146, floor, 0, stone);
  glass(front, 0, x - r, floor, 5.14, 1);
  glass(front, x + r, w, floor, 5.14, 1);
  glass(front, x - r, x + r, floor, 5.14, 2);
  front.ledge(x - r, x + r, floor + 2.407, floor + 2.484, -0.229, -0.078, seal);
  for (const t of pair) {
    rod(
      front.at(x + t * 0.141, floor + 0.938, -0.036),
      front.at(x + t * 0.141, floor + 1.688, -0.036),
      0.026,
      aluminium,
      7,
    );
    for (const y of [floor + 0.983, floor + 1.666])
      rod(front.at(x + t * 0.141, y, -0.208), front.at(x + t * 0.141, y, -0.029), 0.018, metal, 6);
  }
  for (const u of [0.371, w - 0.374]) f.ledge(u - 0.353, u + 0.343, 0.038, 5.227, -2.817, 0.107, tile);
  f.ledge(-0.211, w + 0.281, 5.132, 5.256, -2.927, 0.677, frame);
  for (let i = 1; i < 4; i++)
    for (const y of [-1.986, -0.349]) {
      const a = (i * w) / 4;
      f.ledge(a - 0.094, a + 0.091, 5.086, 5.154, y - 0.086, y + 0.084, lamp);
    }
  // The recessed exhibition hall keeps a deeper reveal than the side windows.
  glass(shift(f, -0.474), 0.182, w - 0.178, 5.621, 9.998, 6, false, 2.82);
  box(f, -0.49, w + 0.482, 5.179, 10.473, 1.096, 0.486);
  f.ledge(0.189, w - 0.175, 5.594, 5.832, -0.267, 0.053, seal);
  f.ledge(0.516, w - 0.513, 9.732, 9.826, -1.655, -1.593, lamp);
  railing(shift(f, 0.771), -0.235, w + 0.21, 10.474);
  for (const i of [1, 4]) {
    const k = f.at(i + 0.732, 0, -1.719);
    parasol(k.x, k.y, 10.482, 1.711, shade);
    diningSet(k.x, k.y + 0.252, 10.482);
  }
}
function leftWing(f, w) {
  const c = 6.239;
  glass(f, 0.283, c - 0.19, floor, 5.102, 5, true);
  for (const x of [0.142, c - 0.035, w - 0.123]) f.ledge(x - 0.141, x + 0.137, 0.021, 5.24, -0.271, 0.156, tile);
  glass(f, c + 0.097, w - 0.207, floor, 5.017, 4, true);
  f.ledge(0.024, w - 0.022, 5.014, 5.339, -0.344, 0.231, frame);
  slats(f, 0, c, 5.307, 14.037, 1.17);
  glass(f, c, w, 5.353, 12.044, 5);
  f.ledge(c, w, 8.376, 8.528, -0.23, 0.018, bronze);
  f.ledge(c, w, 12.031, 13.948, -0.311, 0.027, green);
  for (let x = c; x <= w; x += 1.227) f.ledge(x - 0.027, x + 0.029, 12.035, 13.982, -0.065, 0.098, metal);
  box(f, c + 0.053, w - 0.07, 5.171, 12.341, 0.859, 0.291);
  f.ledge(-6.047, c + 0.035, 14.03, 14.38, -0.207, 1.47, white);
  f.ledge(c, w, 13.97, 14.126, -0.133, 0.151, metal);
  const cafe = shift(f, 4.275);
  for (const x of [1.054, c - 0.627, w - 0.587]) cafe.ledge(x - 0.098, x + 0.096, 0.193, 5.126, -0.137, 0.145, stone);
  cafe.ledge(0.216, w - 0.458, 4.992, 5.238, -4.376, 0.342, frame);
  cafe.ledge(0.344, w - 0.584, 4.925, 4.979, -3.492, -3.188, lamp);
  emitter(cafe.at(5.746, 4.284, -1.227), 5.297, 8.341, 0xffd9c1, 2);
}
function sideCourt(f, w, top) {
  // Wall facing the adjacent heritage buildings. Preserve the vertical
  // joints and the clear strip at the top of the older exhibition wing.
  const n = Math.max(1, Math.round(w / 1.165));
  f.panel(0, w, -0.161, 1.259, 0, tile);
  f.panel(0, w, 1.258, top, 0, stone);
  for (let i = 0; i < n; i++) {
    const u = (w * i) / n;
    f.panel(u, u + 0.018, 1.255, top, 0.011, ash);
  }
  for (let t = 1.28; t < top; t += 0.833) f.panel(0, w, t, t + 0.016, 0.012, ash);
  f.ledge(0, w, top - 0.117, top + 0.052, -0.146, 0.067, frame);
}
export function gardiner(f, z, h, p) {
  const w = f.width;
  if (f.n.x < -0.98 && f.o.x < 973) return gallery(f, p);
  if (f.n.x < -0.98 && f.o.x < 979) return leftWing(f, w);
  if (f.n.y > 0.984 && f.o.x < 973) {
    sideCourt(f, w, 10.474);
    railing(f, 0, w, 10.484);
    return;
  }
  if (f.n.y < -0.99 && w > 40) {
    const d = w - 6.579;
    const west = shift(f, 0, d, w);
    sideCourt(west, west.width, 10.487);
    railing(f, d, w, 10.487);
    const south = shift(f, 0, 0, d);
    sideCourt(south, d, 11.243);
    glass(south, 0, d, 11.252, 13.964, Math.round(d / 1.348));
    south.ledge(0, d, 13.947, 14.137, -0.33, 0.193, metal);
    return;
  }
  if (f.n.x > 0.98 && w > 10) {
    const cut = Math.min(4.743, w * 0.317);
    sideCourt(f, w, 9.777);
    slats(f, 0.19, cut, 0.461, 4.364, 0.137);
    glass(f, 0, w, 9.774, 13.859, Math.round(w / 1.236));
    f.ledge(0, w, 13.839, 14.111, -0.142, 0.214, aluminium);
    return;
  }
  if (w < 3.4) return f.panel(0, w, z, h, 0, stone);
  sideCourt(f, w, 11.331);
  glass(f, 0, w, 11.332, h, Math.round(w / 1.221));
  f.ledge(0, w, 13.988, 14.126, -0.174, 0.188, metal);
}
export function gardinerRoof() {
  const pts = [
    [977.92, 536.05],
    [977.79, 547.9],
    [990.16, 548.03],
    [990.13, 550.64],
    [993.76, 550.68],
    [993.67, 559.36],
    [996.88, 559.4],
    [996.81, 566.17],
    [1015.5, 566.36],
    [1015.76, 542.39],
    [1016.96, 542.4],
    [1017.08, 531.36],
    [1015.73, 531.34],
    [1015.75, 529.78],
    [978.097, 529.381],
  ];
  plate(pts, 14.064, screen);
  plate(
    [
      [971.52, 529.32],
      [971.45, 535.98],
      [977.92, 536.05],
      [978.097, 529.381],
    ],
    10.475,
    light,
  );
  const rear = segment([978.097, 529.381], [977.92, 536.05]);
  glass(rear, 0, rear.width, 10.475, 14.055, 5, true);
  B(975.978, 529.279, 13.917, 978.016, 536.037, 14.212, white);
  B(994.133, 535.626, 14.042, 1008.308, 556.039, 14.366, stone);
  B(994.004, 535.516, 14.333, 1008.439, 556.163, 14.463, screen);
  gardinerPlaza();
}
