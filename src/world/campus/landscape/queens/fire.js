// Ontario Fire Fighters Memorial on the northeast corner of College.
// Static bronze group and polished granite. No names are invented on the
// tablets. Ground positions follow the April 2024 orthophoto, not shadows.
import {
  B,
  M,
  v,
  rod,
  block,
  along,
  cast,
  bead,
  cord,
  group,
  granite,
  ash,
  path,
  disc,
  soil,
  rim,
  tau,
  lantern,
  bronze,
  low,
} from './grounds.js';
import { hedge } from '../../buildings/design.js';
const black = new M(0x272831, 0.553),
  engraved = new M(0x868589, 0.344),
  relief = new M(0x897b67, 0.462),
  copper = new M(0x685a4c, 0.452),
  inset = new M(0x493f39, 0.395),
  beds = new M(0x4b6438, 0.0217),
  brick = new M(0xa67c6a, 0.0223);
function casting() {
  // Two courses lift the monolith. The lead boot crosses the upper edge.
  B(-1.886, -0.918, 0.173, 1.92, 2.667, 0.342, ash);
  B(-1.716, -0.844, 0.334, 1.739, 2.167, 0.479, granite);
  B(-1.411, -0.108, 0.465, 1.411, 0.414, 5.518, black);
  B(-1.41, -0.122, 3.883, 1.41, -0.114, 3.897, inset);
  for (const s of [-1, 1]) {
    B(1.409 * s, -0.126, 0.477, 1.421 * s, 0.429, 5.511, inset);
  }
  // Position in the frame of the wall, looking away from it.
  const left = [-0.114, 2.221, 0.476],
    right = [0.468, 0.671, 0.579];
  for (const [a, b, c] of [left, right]) {
    const dx = a > 0 ? 0.184 : -0.151;
    bead(a, b, c, 0.136, 0.188, 0.133, copper, 10);
    bead(a, b + 0.099, c - 0.072, 0.139, 0.227, 0.042, inset, 10);
    const knee = a > 0 ? v(0.274, 1.153, 1.058) : v(-0.166, 2.07, 1.048);
    rod(v(a, b, c), knee, 0.12, copper, 10, 0.141);
    rod(knee, v(dx, 1.556, 1.48), 0.157, copper, 10, 0.176);
    bead(knee.x, knee.y, knee.z, 0.168, 0.186, 0.152, relief);
    bead(a, b, c + 0.139, 0.144, 0.178, 0.065, inset);
  }
  cast(
    [
      [0, 1.46, 1.226, 0.393, 0.266],
      [-0.012, 1.505, 1.488, 0.346, 0.227],
      [-0.047, 1.632, 1.741, 0.331, 0.247],
      [-0.062, 1.696, 1.968, 0.409, 0.259],
      [-0.058, 1.716, 2.101, 0.298, 0.185],
      [-0.064, 1.728, 2.165, 0.188, 0.157],
    ],
    copper,
    14,
  );
  bead(-0.061, 1.768, 2.138, 0.167, 0.171, 0.196, inset);
  bead(-0.057, 1.814, 2.268, 0.168, 0.183, 0.222, relief);
  bead(-0.06, 1.973, 2.241, 0.041, 0.076, 0.062, copper);
  bead(-0.063, 1.803, 2.416, 0.216, 0.239, 0.154, copper);
  bead(-0.063, 1.846, 2.395, 0.282, 0.339, 0.028, relief);
  for (const s of [-1, 1]) {
    bead(-0.063 + s * 0.075, 1.978, 2.298, 0.053, 0.012, 0.013, inset);
    bead(-0.064 + s * 0.157, 1.751, 2.217, 0.033, 0.059, 0.084, copper);
    cord(
      [
        [-0.061 + s * 0.188, 1.84, 2.388],
        [-0.062 + s * 0.084, 1.944, 2.135],
        [-0.054, 1.938, 2.106],
      ],
      inset,
      0.014,
    );
    const x = s * 0.261;
    B(x - 0.081, 1.653, 1.259, x + 0.105, 1.792, 1.492, copper);
    B(x - 0.096, 1.688, 1.454, x + 0.106, 1.813, 1.513, relief);
    bead(x, 1.807, 1.477, 0.016, 0.026, 0.021, inset);
  }
  const out = v(0.486, 2.177, 1.412),
    hold = v(-0.267, 2.064, 1.848);
  for (const [a, b, c] of [
    [v(0.281, 1.675, 1.998), v(0.442, 1.821, 1.631), out],
    [v(-0.421, 1.669, 1.97), v(-0.58, 1.859, 1.63), hold],
  ]) {
    rod(a, b, 0.149, copper, 10, 0.132);
    rod(b, c, 0.137, copper, 10, 0.111);
    bead(a.x, a.y, a.z, 0.129, 0.146, 0.136, copper);
    bead(b.x, b.y, b.z, 0.148, 0.14, 0.139, copper);
    bead(c.x, c.y, c.z, 0.106, 0.115, 0.08, relief);
    for (let i = -2; i <= 2; i++)
      rod(v(c.x + 0.032 * i, c.y + 0.061, c.z), v(c.x + 0.029 * i, c.y + 0.153, c.z - 0.105), 0.017, relief, 5);
  }
  // The small rescued figure is part of the same static memorial.
  bead(-0.443, 1.979, 1.843, 0.126, 0.11, 0.187, copper);
  bead(-0.575, 2.014, 2.055, 0.117, 0.122, 0.128, relief);
  bead(-0.601, 1.996, 2.105, 0.102, 0.11, 0.097, copper);
  cord(
    [
      [-0.44, 1.984, 1.935],
      [-0.25, 2.014, 1.991],
      [-0.164, 1.954, 2.119],
    ],
    relief,
    0.042,
  );
  for (const s of [-1, 1])
    cord(
      [
        [-0.43 + s * 0.071, 1.959, 1.809],
        [-0.437 + s * 0.092, 2.005, 1.573],
        [-0.43 + s * 0.076, 2.048, 1.433],
      ],
      copper,
      0.054,
    );
}
function tablet(x, y, a, b) {
  const d = Math.hypot(a - x, b - y);
  along(x, y, Math.atan2(b - y, a - x), () => {
    B(-0.04, -0.134, 0.148, d + 0.032, 0.137, 1.436, black);
    B(-0.057, -0.155, 1.395, d + 0.054, 0.156, 1.51, inset);
    for (const s of [-1, 1]) {
      for (let i = 0; i < 5; i++) {
        const k = ((i + 0.21) * d) / 5;
        for (let j = 0; j < 16; j++) {
          const h = 0.657 + j * 0.043;
          B(k, s * 0.135, h, k + ((0.56 + 0.04 * ((j * 5 + i * 3) % 5)) * d) / 5, s * 0.14, h + 0.012, engraved);
        }
      }
    }
  });
  for (let i = 0; i <= 10; i++) {
    const u = x + ((a - x) * i) / 10,
      w = y + ((b - y) * i) / 10;
    block(u - 0.211, w - 0.206, u + 0.211, w + 0.206);
  }
}
export function firefighters() {
  group('安省消防员纪念园 · Ontario Fire Fighters Memorial');
  const x = 1004.32,
    y = -359.117;
  disc(x, y, 7.57, 7.52, 0.181, brick, 48);
  rim(x, y, 8.04, 8.03, 0.177, 7.56, 7.52, 0.182, ash, 0, tau, 48);
  path(
    [
      [964.003, -356.145],
      [979.861, -347.044],
      [998.812, -355.887],
    ],
    3.917,
    0.168,
    ash,
    0.083,
  );
  path(
    [
      [972.2, -380.59],
      [980.8, -349.289],
      [990.461, -322.739],
      [1007.34, -301.88],
    ],
    3.131,
    0.164,
    ash,
    0.116,
  );
  path(
    [
      [1006.91, -353.423],
      [1015.432, -335.421],
      [1018.453, -325.22],
      [1027.131, -315.681],
    ],
    2.545,
    0.166,
    granite,
    0.082,
  );
  path(
    [
      [994.23, -378.091],
      [997.826, -375.944],
      [1001.673, -365.059],
    ],
    2.229,
    0.165,
    granite,
    0.092,
  );
  path(
    [
      [1009.873, -361.831],
      [1014.134, -363.52],
      [1016.263, -351.48],
      [1023.99, -345.7],
    ],
    1.484,
    0.173,
    ash,
    0.065,
  );
  for (const [a, b, l, m] of [
    [1002.23, -352.34, 1003.274, -355.455],
    [997.87, -362.835, 1000.301, -361.7],
    [1007.162, -363.901, 1008.11, -366.54],
    [1009.414, -357.566, 1011.442, -356.559],
  ])
    tablet(a, b, l, m);
  along(1004.872, -359, 1.328, casting);
  block(1002.068, -360.625, 1005.453, -357.33);
  for (const t of [0, 0.37, 1.451, 2.008, 3.051, 4.342, 5.33]) {
    const a = x + 8.427 * Math.cos(t),
      b = y + 8.427 * Math.sin(t);
    disc(a, b, 1.744, 1.274, 0.193, soil, 18);
    hedge(v(a - 0.807, b, 0.183), v(a + 0.714, b, 0.183), 1.324, 0.716, 0x4a6a32, 8);
  }
}
