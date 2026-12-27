// 15 Price Street, TPA lot 195. Outline, garden and aisle from OSM
// 22480677, 1208341616 and 205300312. Stripe layout and occupancy inferred.
import { scene } from '../../../../engine/geometry/context.js';
import { car } from '../../../../modeling/vehicles/campus/vehicle.js';
import { rise } from '../../../../simulation/campus/yonge-profile.js';
import {
  v,
  X,
  place,
  group,
  rod,
  M,
  quad,
  tri,
  B,
  zinc,
  iron,
  ash,
  stone,
  cream,
  label,
  chalk,
} from '../axis-north/fabric.js';
const blacktop = new M(0x444345, 0.0219),
  green = new M(0x13774b, 0.38),
  soil = new M(0x59443c, 0.023);
const leaves = [0x637137, 0x445e3e, 0x567243, 0x748548].map((c) => new M(c, 0.023));
const paint = [0xd9d8ce, 0x874441, 0xc3c0bf, 0x474b54, 0x355260, 0x29272a, 0x7c8184, 0x394652, 0xe5e4e1];
const aisle = [1606, 1618.09, 1624.12, 1636.71];
const at = (x, y, d = 0) => v(x, y, rise(y) + 0.288 + d);
export const priceName = 'Price St / Green P 195 and Rowanwood garden';
export function price() {
  group(priceName);
  const course = (x, y, u, t, m, d = 0) => quad(at(x, y, d), at(u, y, d), at(u, t, d), at(x, t, d), m);
  course(1602.81, 1678.08, 1639.61, 1723.12, blacktop);
  course(1610.16, 1673.24, 1634.22, 1678.08, blacktop);
  course(1615.46, 1723.12, 1628.88, 1728.62, blacktop);
  // Tie the east aisle into the mapped driveway on Price. The approach
  // narrows between the public sidewalks, outside the five end stalls.
  quad(at(1628.88, 1723.12), at(1634.11, 1723.12), at(1633.7, 1728), at(1629.82, 1728), blacktop);
  quad(
    at(1629.82, 1728),
    at(1633.7, 1728),
    at(1633.79, 1735.87, -0.087),
    at(1629.91, 1735.94, -0.087),
    blacktop,
  );
  // Four rows of fifteen, two shorter runs at the ends. Leave the
  // northern entrance from Price open and no vehicle exit onto Rowanwood.
  for (const [k, x] of aisle.entries()) {
    const s = k % 2 ? 1 : -1;
    for (let j = 0; j <= 15; j++) {
      const y = 1681.02 + j * 2.444;
      course(x - 2.505, y, x + 2.505, y + 0.076, chalk, 0.018);
      if (j === 15) continue;
      const b = y + 1.22;
      place(at(x, b), X, () => {
        const a = s * 2.069;
        B(a - 0.083, -0.81, -0.022, a + 0.084, 0.82, 0.13, stone);
        if ([1, 2, 8, 12].includes((11 * j + 7 * k) % 15)) {
          place(v(0, 0, -0.005), X.scale((k + j) % 5 ? s : -s), () => {
            car(0, 0, paint[(k * 5 + j * j + 3 * j + k * j) % paint.length], true);
            scene.obstacles.pop();
          });
        }
      });
    }
  }
  for (const [x, y, n] of [
    [1614, 1673.33, 6],
    [1616.08, 1723.67, 5],
  ]) {
    for (let j = 0; j <= n; j++) course(x + 2.506 * j, y, x + 2.506 * j + 0.081, y + 4.679, chalk, 0.019);
  }
  for (const [x, y] of [
    [1603.45, 1680],
    [1639.17, 1717],
    [1639.11, 1682],
    [1603.23, 1716],
  ]) {
    place(at(x, y), X, () => {
      B(-0.233, -0.23, -0.039, 0.23, 0.23, 0.671, ash);
      rod(v(0, 0, 0.576), v(0, 0, 6.11), 0.079, iron, 7);
      for (const s of [-1, 1]) {
        B(-0.153, Math.min(0, s * 0.73), 6, 0.153, Math.max(0, s * 0.73), 6.179, iron);
        B(-0.123, s * 0.425 - 0.224, 5.98, 0.123, s * 0.425 + 0.224, 6.004, cream);
      }
    });
  }
  // Low garden, curb, cedar screen and signs on the south side.
  course(1610.16, 1668.13, 1634.22, 1673.23, soil, 0.087);
  for (const y of [1668.14, 1673.11]) {
    B(1610.1, y, rise(y) + 0.257, 1634.21, y + 0.139, rise(y) + 0.49, stone);
  }
  for (let i = 0; i < 31; i++) {
    const x = 1610.63 + 0.762 * i,
      y = 1671.45 + 0.46 * Math.sin(i * 0.75);
    const z = rise(y) + 0.31;
    for (let k = 0; k < 3; k++) {
      const a = x + 0.138 * k,
        t = y - k * 0.51,
        h = 0.47 + 1.07 * (1 - k / 3) + 0.201 * Math.cos(i * 6.73 + k);
      for (let j = 0; j < 8; j++) {
        const pt = (l) =>
          v(a + 0.57 * Math.cos((Math.PI * l) / 4), t + 0.669 * Math.sin((Math.PI * l) / 4), z + 0.055);
        tri(pt(j), pt(j + 1), v(a - 0.034, t + 0.018, z + h), leaves[(i + k + j) % 4]);
      }
    }
  }
  for (const [x, y] of [
    [1629.29, 1728.73],
    [1633.05, 1672.35],
  ]) {
    place(at(x, y), X, () => {
      B(-0.05, -0.052, -0.094, 0.05, 0.052, 3.21, zinc);
      rod(v(0, -0.079, 2.941), v(0, 0.079, 2.941), 0.495, green, 24);
      B(-0.455, -0.075, 1.895, 0.455, 0.081, 2.397, green);
      for (const s of [-1, 1])
        place(v(0, 0, 0), X.scale(s), () => {
          label('P', 0, -0.087, 2.677, 0.44, 0.57, chalk);
          label('195', 0, -0.085, 2.011, 0.702, 0.249, chalk);
        });
    });
  }
}
