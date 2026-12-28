// 37 Grosvenor and 38 Grenville share their ground apron. Street
// recesses are defined in quad/east/murano-site.js. The two towers,
// retail and pool enter via buildEast for their shared LOD pass.
import { B, v, group, M, rod } from '../charles/parts.js';
import { plate, metal } from '../park-east/common.js';
import { block } from '../../../../engine/geometry/context.js';
import { span } from '../axis-north/fabric.js';
import { bayStreet, doorway37, doorway38 } from '../quad/east/murano-site.js';
import { forecourt } from '../quad/east/bay-interiors.js';
const steel = new M(0x617480, 0.395), grey = new M(0x414e59, 0.41);
export { burano } from '../quad/park/burano.js';
export function murano() {
  group('海湾街穆拉诺双塔 · Murano / Grosvenor and Grenville');
  // This coarse raster limit stays inside all four recessed walls.
  // The old rectangle reached past the 38 Grenville glass to the curb.
  block(1365.25, -300.401, 1390.01, -228.08);
  span(...bayStreet,w=>forecourt(w,2.277,.038,1.284));
  span(...doorway37,w=>forecourt(w,5.648,.088,.997));
  span(...doorway38,w=>forecourt(w,5.723,.096,1.083));
}
// At Grenville the axis of Bay shifts west. Keep the crossing clear at
// Grosvenor, the three-metre break in the west curb and the service drive.
export function bayApproach() {
  group('格罗夫纳街与海湾街 · Bay Street at Grosvenor and Grenville');
  const asphalt = new M(0x606164, 0.0222),
    concrete = new M(0xb2afa4, 0.0214),
    stripe = new M(0xe5e1d5, 0.0214);
  const road = [
    [1332.45, -389.14],
    [1332.62, -328.52],
    [1335.89, -303.14],
    [1339.21, -280.48],
    [1339.28, -219.71],
    [1337.26, 6.34],
    [1354.59, 6.34],
    [1356.29, -219.74],
    [1356.53, -280.51],
    [1352.63, -307.72],
    [1349.36, -327.87],
    [1349.72, -389.14],
  ];
  plate(road, 0.134, asphalt);
  B(1325.47, -388.91, 0.006, 1364.64, 5.71, 0.122, concrete);
  B(1297.44, -309.91, 0.087, 1336.16, -222.47, 0.153, concrete);
  B(1297.4, -305.94, 0.154, 1303.62, -226.27, 0.165, asphalt);
  B(1359.23, -306.04, 0.079, 1395.85, -221.96, 0.149, concrete);
  B(1288.42, -220.71, 0.031, 1415.72, -210.07, 0.142, asphalt);
  B(1299.42, -319.91, 0.036, 1415.83, -310.513, 0.141, asphalt);
  for (const [x, y, w, b] of [
    [1288.09, -226.03, 1338.81, -220.697],
    [1288.45, -210.072, 1338.86, -205.823],
    [1297.53, -310.512, 1334.55, -305.67],
    [1356.5, -310.515, 1393, -305.7],
    [1356.32, -226.34, 1394.87, -220.69],
  ])
    B(x, y, 0.038, w, b, 0.166, concrete);
  for (let j = 0; j < road.length; j++) {
    if (j === 5 || j === 11) continue;
    const [x, y] = road[j],
      [u, t] = road[j + 1];
    let f = (b) => v(x + ((u - x) * (b - y)) / (t - y), b, 0.185);
    for (const [lo, hi] of [
      [-382.67, -326.19],
      [-305.48, -223.8],
      [-206.34, -6.89],
    ]) {
      const a = Math.max(lo, Math.min(t, y)),
        b = Math.min(hi, Math.max(t, y));
      if (b - a > 0.15) rod(f(a), f(b), 0.093, concrete, 6);
    }
  }
  for (const [x, y] of [
    [1347.62, -215.47],
    [1343.14, -315.49],
  ]) {
    for (const d of [-1, 1]) {
      for (let i = 0; i < 10; i++)
        B(
          x - 8.37 + i * 1.709,
          y + 7.543 * d - 1.578,
          0.143,
          x - 7.627 + i * 1.709,
          y + 7.543 * d + 1.578,
          0.158,
          stripe,
        );
      for (let i = 0; i < 7; i++)
        B(
          x + 10.547 * d - 1.39,
          y - 5.361 + i * 1.546,
          0.143,
          x + 10.547 * d + 1.39,
          y - 4.579 + i * 1.546,
          0.159,
          stripe,
        );
      const a = x + 9.38 * d,
        b = y + 9.615 * d;
      rod(v(a, b, 0.132), v(a, b, 5.763), 0.093, steel, 9);
      rod(v(a, b, 5.71), v(a - 3.62 * d, b, 5.734), 0.076, steel, 7);
      B(a - 3.62 * d - 0.253, b - 0.227, 4.153, a - 3.62 * d + 0.253, b + 0.242, 5.69, metal);
      for (let k = 0; k < 3; k++)
        rod(
          v(a - 3.62 * d, b, 5.392 - k * 0.461),
          v(a - 3.62 * d, b + 0.269 * d, 5.392 - k * 0.461),
          0.157,
          k === 0 ? new M(0xd34732, 1.346) : grey,
          8,
        );
    }
  }
  for (let y = -275; y < -10; y += 8.19) {
    if (y > -231 && y < -199) continue;
    const x = y < -219 ? 1347.71 : 1347.77 - 0.009 * (y + 220);
    for (const offset of [-3.981, 3.981]) B(x + offset, y, 0.136, x + offset + 0.122, y + 3.16, 0.149, stripe);
  }
}
