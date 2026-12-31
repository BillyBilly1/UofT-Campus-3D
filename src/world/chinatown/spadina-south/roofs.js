// Positions are registered against the massing footprints, avoiding those
// upper stairs and lift over-runs already modelled as separate roof lots.
// Exact machine dimensions, skylight mullions and ducts are inferred.
import {
  B,
  v,
  quad,
  pole,
  rod,
  panel,
  roofPanel,
  windowGlass,
  cream,
  tin,
  cast,
  slate,
  iron,
  zinc,
  bronze,
} from './kit.js';
import { paint } from './joinery.js';
const brick = paint(0x98543b, 0.0215),
  boarding = paint(0x797571, 0.0214),
  bitumen = paint(0x4c4643),
  alum = paint(0xa3a6a4, 0.421);
function unit(x, y, z, count, long = false) {
  const len = count * 1.511 + 0.341;
  B(x - 0.141, y - 0.107, z - 0.014, x + len + 0.138, y + 1.527, z + 0.164, slate);
  B(x, y, z + 0.16, x + len, y + 1.43, z + 1.014, alum);
  for (let i = 0; i < count; i++) {
    const u = x + 1.511 * i + 0.937;
    panel(u - 0.581, u + 0.58, y - 0.01, z + 0.254, z + 0.886, iron);
    for (let j = 0; j < 5; j++)
      B(u - 0.596, y - 0.064, z + 0.294 + j * 0.124, u + 0.591, y + 0.047, z + 0.337 + j * 0.124, tin);
    pole(u, y + 0.714, z + 1.012, z + 1.087, 0.586, slate, 12);
    pole(u, y + 0.714, z + 1.083, z + 1.111, 0.143, tin, 8);
    for (let j = 0; j < 6; j++) {
      const a = (Math.PI * j) / 3;
      rod(
        v(u, y + 0.714, z + 1.099),
        v(u + 0.563 * Math.cos(a), y + 0.714 + 0.569 * Math.sin(a), z + 1.096),
        0.017,
        zinc,
        4,
      );
    }
  }
  if (long) {
    const u = x + 0.646;
    B(u - 0.346, y - 4.33, z + 0.376, u + 0.347, y + 0.12, z + 0.897, tin);
    B(u - 0.341, y - 4.28, z + 0.06, u + 0.345, y - 3.577, z + 0.898, alum);
    for (let j = 1; j < 5; j++)
      B(u - 0.371, y - 4.333 + j * 0.894, z + 0.364, u + 0.369, y - 4.301 + j * 0.894, z + 0.947, zinc);
  }
}
function stair(x, y, z, w, d, h, skin = brick) {
  B(x, y, z - 0.026, x + w, y + d, z + h, skin);
  B(x - 0.13, y - 0.116, z + h - 0.14, x + w + 0.123, y + d + 0.126, z + h + 0.047, cream);
  roofPanel(x + 0.051, x + w - 0.048, y + 0.051, y + d - 0.047, z + h + 0.051, bitumen);
  B(x + 0.231, y - 0.059, z, x + 1.253, y + 0.026, z + Math.min(2.061, h - 0.316), slate);
  B(x + 0.272, y - 0.081, z + 0.087, x + 1.219, y - 0.051, z + Math.min(1.973, h - 0.428), zinc);
  for (let j = 0; j < 7; j++)
    panel(x + 1.736, x + w - 0.461, y - 0.026, z + 0.632 + j * 0.11, z + 0.693 + j * 0.11, iron);
}
function monitor(x, y, z, w, d, height) {
  B(x - 0.107, y - 0.113, z - 0.021, x + w + 0.1, y + d + 0.122, z + 0.396, cast);
  const at = (i, s) => v(x + (i * w) / 6, y + s * d, z + (s === 0.5 ? height + 0.353 : 0.354));
  for (let i = 0; i < 6; i++) {
    const p = at(i, 0),
      q = at(i + 1, 0),
      a = at(i, 0.5),
      b = at(i + 1, 0.5),
      r = at(i, 1),
      t = at(i + 1, 1);
    quad(p, q, b, a, windowGlass);
    quad(a, b, t, r, windowGlass);
    rod(p, a, 0.042, tin, 4);
    rod(a, r, 0.043, tin, 4);
    rod(a, b, 0.057, zinc, 5);
  }
  for (let i of [0, 6]) {
    const a = at(i, 0.5);
    quad(at(i, 0), at(i, 1), a, a, tin);
  }
}
function chimney(x, y, z, height) {
  B(x - 0.313, y - 0.384, z - 0.021, x + 0.313, y + 0.397, z + height, brick);
  B(x - 0.367, y - 0.436, z + height - 0.131, x + 0.367, y + 0.451, z + height, cast);
  for (let dy of [-0.183, 0.191]) {
    pole(x, y + dy, z + height, z + height + 0.32, 0.128, bronze, 8);
    pole(x, y + dy, z + height + 0.291, z + height + 0.365, 0.177, iron, 8);
  }
}
export function equipment(id, h) {
  switch (id) {
    case 140882:
      stair(43.76, -305.12, h, 5.38, 4.603, 3.275);
      unit(26.81, -318.47, h, 3, true);
      unit(33.61, -317.68, h, 1);
      monitor(23.76, -309.038, h, 7.626, 3.157, 0.94);
      chimney(50.465, -319.113, h, 2.367);
      break;
    case 140939:
      stair(37.21, -363.264, h, 4.677, 3.328, 1.657, boarding);
      unit(33.99, -357.132, h, 2);
      monitor(24.156, -360.371, h, 5.211, 2.885, 0.653);
      chimney(17.416, -354.378, h, 1.573);
      break;
    case 140697:
      unit(-63.881, -334.278, h, 2, true);
      unit(-44.231, -333.59, h, 3, true);
      stair(-37.733, -337.114, h, 4.043, 4.689, 2.314);
      chimney(-83.152, -330.127, h, 2.814);
      break;
    case 140391:
      stair(-39.348, -415.872, h, 5.672, 4.447, 2.748);
      unit(-62.547, -417.544, h, 4, true);
      unit(-74.568, -412.191, h, 3);
      for (let j = 0; j < 4; j++) monitor(-52.319 + j * 3.032, -419.516, h, 2.123, 6.389, 0.742);
      break;
    case 140694:
      unit(-83.568, -244.08, h, 3, true);
      unit(-82.118, -257.03, h, 2);
      for (let i = 0; i < 4; i++) unit(-70.275, -177.854 - 22.673 * i, h, 1);
      break;
    case 140695:
      unit(-49.671, -178.53, h, 2);
      stair(-57.527, -172.248, h, 4.443, 4.165, 2.15, boarding);
      monitor(-38.853, -174.663, h, 7.86, 3.193, 0.947);
      break;
    case 140696:
      unit(-61.133, -235.771, h, 2);
      unit(-58.163, -264.365, h, 3, true);
      monitor(-38.292, -269.537, h, 9.519, 6.758, 1.243);
      break;
    case 141134:
      unit(36.78, -108.886, h, 3, true);
      unit(28.962, -113.438, h, 1);
      stair(20.781, -99.104, h, 4.161, 4.21, 2.642);
      chimney(43.118, -120.136, h, 1.921);
      break;
    case 140838:
      unit(-61.026, -111.316, h, 2);
      unit(-49.017, -110.29, h, 3, true);
      break;
    case 140700:
      unit(-39.647, -139.282, h, 2);
      unit(-47.693, -137.812, h, 1);
      for (let i = 0; i < 3; i++) {
        const x = -29.177 - i * 1.726;
        B(x - 0.241, -140.82, h, x + 0.236, -135.223, h + 0.433, zinc);
        pole(x, -135.571, h + 0.429, h + 1.433, 0.254, tin, 9);
        pole(x, -135.571, h + 1.411, h + 1.539, 0.387, iron, 9);
      }
      break;
    case 141455:
      stair(42.616, -179.116, h, 5.912, 4.631, 2.611);
      unit(29.18, -180.35, h, 2);
      unit(19.101, -160.426, h, 1);
      break;
    case 141462:
      chimney(24.042, -198.153, h, 2.031);
      chimney(33.984, -202.938, h, 1.846);
      unit(45.44, -192.763, h, 2);
      break;
    case 140800:
      chimney(-107.973, -465.376, h, 2.232);
      pole(-99.812, -480.184, h - 0.441, h + 0.457, 0.994, brick, 14);
      pole(-99.812, -480.184, h + 0.453, h + 0.627, 1.146, bronze, 14);
      rod(v(-99.812, -480.184, h + 0.619), v(-99.812, -480.184, h + 1.638), 1.101, bitumen, 14, 0.114);
      pole(-99.812, -480.184, h + 1.523, h + 2.008, 0.039, bronze, 7);
      break;
    case 140793:
      unit(-34.915, -475.532, h, 2, true);
      unit(-30.88, -471.244, h, 1);
      break;
    case 136444:
      stair(-58.641, -558.048, h, 19.842, 8.415, 3.156, boarding);
      unit(-34.948, -543.775, h, 4, true);
      unit(-77.31, -559.014, h, 3);
      break;
    default:
      return false;
  }
  return true;
}
