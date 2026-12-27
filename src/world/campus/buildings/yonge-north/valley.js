import {
  M,
  B,
  X,
  v,
  place,
  group,
  perimeter,
  rect,
  quad,
  tri,
  rod,
  lights,
  panel,
  rail,
  terrace,
  plant,
  cream,
  chalk,
  iron,
  stone,
  bronze,
  ash,
  clay,
  oak,
  linen,
  concrete,
  zinc,
  slate,
  lead,
  claret,
  glazing,
  brass,
  pewter,
  ink,
} from '../axis-north/fabric.js';
import { james, houses, scrivener, woodRise } from './gardens.js';
import { rise } from '../../../../simulation/campus/yonge-profile.js';
const roofing = new M(0x464846, 0.0213),
  buff = new M(0xba9672, 0.0216),
  clapboard = new M(0x647465, 0.0214);
const rough = new M(0x62683b, 0.023),
  grass = new M(0x748748, 0.023),
  drive = new M(0x545558, 0.0213),
  pool = new M(0x548780, -8);
const pt = (x, y, z = 0.219) => v(x, y, rise(y) + z + woodRise(x, y));
function turf(x, y, r, t, m = grass, z = 0.219) {
  for (let k = y; k < t; k += 2.5) {
    const q = Math.min(t, k + 2.5);
    quad(pt(x, k, z), pt(r, k, z), pt(r, q, z), pt(x, q, z), m);
  }
}
function valley() {
  group('塞文溪谷 · Severn Creek Park and Crescent Road');
  for (let x = 1627.2; x < 1645.1; x += 2.1) turf(x, 1256, Math.min(x + 2.1, 1645.1), 1396, rough);
  for (const a of [
    [1645.1, 1257, 1662.44, 1349],
    [1662.45, 1261, 1696, 1351],
    [1696, 1287, 1751, 1396],
    [1646, 1351, 1696, 1396],
    [1597.1, 1415, 1632, 1495],
    [1632, 1416, 1742, 1466],
    [1633.18, 1396, 1742, 1402],
    [1601, 1256, 1610, 1323],
  ])
    turf(...a);
  for (const [x, y, r, t] of [
    [1602, 1384, 1629, 1397.61],
    [1631, 1397.7, 1645, 1400],
  ])
    turf(x, y, r, t, stone, 0.224);
  for (let j = 0; j < 28; j++) {
    const y = 1257.2 + j * 5.12,
      z = rise(y);
    B(1626.63, y, z - 0.01, 1627.07, y + 5.17, z + 0.94, concrete);
    B(1626.58, y, z + 0.94, 1627.11, y + 5.21, z + 1.07, stone);
    for (const h of [1.11, 1.94]) B(1626.79, y, z + h, 1626.87, y + 5.19, z + h + 0.077, iron);
    for (let n = 0; n < 8; n++) B(1626.81, y + 0.64 * n, z + 1, 1626.86, y + 0.64 * n + 0.054, z + 1.99, iron);
  }
  // Parked cycles beside the glass drum. No rider or personal belongings.
  for (const [i, x] of [1609.89, 1610.96, 1612.08, 1613.04, 1614.15, 1615.27, 1616.3].entries()) {
    if (i !== 0 && i !== 4) cycle(x, 1395.21, i);
    const f = rise(1395.21);
    B(x + 0.19, 1394.8, f + 0.21, x + 0.25, 1394.88, f + 1.03, zinc);
    B(x + 0.19, 1395.62, f + 0.21, x + 0.25, 1395.71, f + 1.03, zinc);
    B(x + 0.19, 1394.8, f + 1.03, x + 0.25, 1395.71, f + 1.09, zinc);
  }
  // Continue the three side roads beyond the navigable ends.
  for (const [x, y, r, s, h] of [
    [1649, 1405.76, 1771, 0.012, 3.82],
    [1656, 1985.68, 1766, -0.008, 3.64],
    [1639, 2114.02, 1742, -0.037, 3.39],
    [1375, 1925.91, 1460, -0.01, 3.24],
    [1635, 1824.88, 1724, 0.011, 3.71],
  ]) {
    for (const [lo, hi, m, z] of [
      [-h, h, drive, 0.235],
      [-h - 2.11, -h, concrete, 0.262],
      [h, h + 2.11, concrete, 0.262],
    ]) {
      const u = y + (r - x) * s;
      quad(pt(x, y + lo, z), pt(r, u + lo, z), pt(r, u + hi, z), pt(x, y + hi, z), m);
    }
  }
  group('夏山车站花园 · Shaftesbury Avenue');
  for (const a of [
    [1598.1, 1999, 1606.9, 2023],
    [1598.1, 2008, 1630.13, 2040],
    [1630.13, 1995, 1736, 2040],
    [1594, 2040, 1712, 2107.95],
    [1639, 2122, 1712, 2163],
    [1640, 1958.92, 1742, 1978],
    [1380, 1932.08, 1500, 1978],
    [1412, 1896, 1507, 1917],
  ])
    turf(...a);
  turf(1619.58, 2062.22, 1638.27, 2098.98, rough, 0.261);
  for (const x of [1619.58, 1638.21])
    for (let y = 2062.22; y < 2098; y += 3.06) {
      const z = rise(y);
      B(x, y, z + 0.13, x + 0.07, y + 0.067, z + 2.76, iron);
      B(x, y, z + 2.69, x + 0.06, y + 3.09, z + 2.76, iron);
    }
  for (let j = 0; j < 7; j++) {
    const x = 1631.57 + j * 1.48;
    const z = rise(1996.3);
    B(x, 1996.16, z + 0.218, x + 1.19, 1996.77, z + 0.41, stone);
    rod(v(x + 0.59, 1996.43, z + 0.47), v(x + 0.59, 1996.43, z + 0.84), 0.48, rough, 8, 0.38);
  }
  // OSM water outlines in front of the old station.
  group('旧站前庭 · Scrivener Square');
  for (const [x, y, r, t] of [
    [1591.91, 1831.36, 1593.09, 1837.51],
    [1595.84, 1831.29, 1599.57, 1837.61],
    [1607.39, 1830.95, 1613.61, 1839.18],
  ]) {
    const z = rise(y) + 0.19;
    B(x, y, z - 0.146, r, t, z + 0.19, stone);
    B(x + 0.15, y + 0.15, z + 0.19, r - 0.15, t - 0.15, z + 0.207, pool);
    for (let j = y + 0.25; j < t - 0.16; j += 0.78) B(x + 0.016, j, z + 0.191, x + 0.112, j + 0.046, z + 0.21, iron);
  }
  for (const [x, y, r, t] of [
    [1617.16, 1830.27, 1628.36, 1876.02],
    [1410.19, 1827, 1437.77, 1838],
    [1438, 1838, 1488.61, 1846],
    [1489.31, 1895.02, 1515.17, 1913.77],
  ])
    turf(x, y, r, t);
}
function cycle(x, y, i) {
  place(v(x, y, rise(y) + 0.205), v(0.11 * Math.sin(i * 4.13), 1).unit(), () => {
    const line = (a, b, d = 0.024, m = iron) => rod(v(a[0], 0, a[1]), v(b[0], 0, b[1]), d, m, 5);
    for (const c of [-0.544, 0.544]) {
      const p = (j) => [c + 0.337 * Math.cos((Math.PI * j) / 8), 0.34 + 0.337 * Math.sin((Math.PI * j) / 8)];
      for (let j = 0; j < 16; j++) {
        line(p(j), p(j + 1), 0.024, ink);
        if (j % 2 === 0) line([c, 0.34], p(j), 0.006, zinc);
      }
    }
    const m = [iron, ash, claret, brass, clay, slate, pewter][i];
    const a = [-0.544, 0.34],
      b = [-0.05, 0.31],
      c = [0.39, 0.87],
      d = [-0.23, 0.84];
    for (const [s, t] of [
      [a, b],
      [a, d],
      [b, c],
      [b, d],
      [c, d],
      [c, [0.544, 0.34]],
      [c, [0.328, 1.06]],
    ])
      line(s, t, 0.026, m);
    B(-0.39, -0.069, 0.84, -0.132, 0.069, 0.91, ink);
    B(0.31, -0.26, 1.03, 0.35, 0.26, 1.09, ink);
  });
}
function residence([id, y, t, x, r, h, n, north]) {
  group('北段支路住宅 · City ' + id);
  const w = (r - x) / n,
    d = Math.abs(t - y),
    sign = north ? -1 : 1;
  const base = rise(y);
  place(v(north ? r : x, y, base), X.scale(sign), () => {
    for (let i = 0; i < n; i++) {
      const k = id + i;
      const finish = [clay, claret, buff, clay, clapboard, clay, linen][k % 7],
        frame = k % 3 ? cream : bronze;
      const eave = h - (h < 7 ? 1.14 : 1.91),
        floors = h < 6.8 ? 1 : h > 10.9 ? 3 : 2;
      const pitch = (eave - 0.49) / floors,
        left = w * i,
        right = left + w;
      const bay = left + (k % 2 ? 0.685 : 0.315) * w,
        door = left + (k % 2 ? 0.211 : 0.789) * w;
      const a = bay - Math.min(w * 0.212, 1.7),
        b = 2 * bay - a;
      B(left, 0.12, -1.65, right, d, eave, finish);
      B(left, -0.31, eave - 0.19, right, 0.31, eave, frame);
      B(left, d - 0.36, eave - 0.26, right, d + 0.32, eave, frame);
      for (const side of [left, right]) {
        B(side - 0.139, -0.32, eave - 0.23, side + 0.14, d + 0.23, eave, roofing);
      }
      B(left, -0.29, -0.87, right, 0.16, 0.66, stone);
      for (let row = 0; row < floors; row++) {
        const z = 0.56 + row * pitch;
        const depth = row === 1 || k % 3 === 2 ? 0.63 : 0.32;
        B(a, -depth + 0.149, z, b, 0.15, z + pitch - 0.05, finish);
        const c = bay,
          span = b - a - 0.27;
        if (k % 3 === 0)
          for (let a = 0; a < 8; a++) {
            const p = (u) =>
              v(
                c + Math.cos((Math.PI * u) / 8) * span * 0.51,
                -depth - 0.17,
                z + pitch - 0.36 + Math.sin((Math.PI * u) / 8) * 0.232,
              );
            rod(p(a), p(a + 1), 0.062, frame, 4);
          }
        lights(a + 0.14, b - 0.14, z + 0.36, z + pitch - 0.36, 3, iron, -depth - 0.19, 0.27);
        B(a - 0.082, -depth - 0.16, z + 0.24, b + 0.082, 0.12, z + 0.38, frame);
        B(a - 0.07, -depth - 0.1, z + pitch - 0.14, b + 0.07, 0.14, z + pitch, frame);
        if (row) {
          lights(door - 0.57, door + 0.57, z + 0.42, z + pitch - 0.44, 2, bronze, -0.112, 0.28);
          B(door - 0.62, -0.12, z + 0.31, door + 0.62, 0.23, z + 0.43, frame);
        }
      }
      B(door - 0.601, -0.24, 0.63, door + 0.601, 0.17, 2.91, frame);
      B(door - 0.49, -0.258, 0.63, door + 0.49, -0.24, 2.78, oak);
      panel(door - 0.33, door + 0.33, -0.266, 1.61, 2.55, glazing(-7));
      for (let j = 0; j < 4; j++) B(door - 0.81, -1.58 + 0.34 * j, -0.24, door + 0.81, 0.12, 0.325 + 0.11 * j, stone);
      for (const s of [-1, 1]) {
        rod(v(door + 0.76 * s, -1.44, 1.19), v(door + 0.76 * s, -0.06, 1.61), 0.034, iron, 5);
        for (let j = 0; j < 4; j++) {
          const q = v(door + 0.76 * s, -1.44 + 0.433 * j, 0.32 + 0.11 * j);
          rod(q, v(q.x, q.y, 1.19 + 0.132 * j), 0.026, iron, 5);
        }
      }
      const l = v(left, -0.31, eave),
        r = v(right, -0.31, eave),
        ridge = v((left + right) / 2, -0.31, h);
      const l2 = v(left, d + 0.24, eave),
        r2 = v(right, d + 0.24, eave),
        ridge2 = v((left + right) / 2, d + 0.24, h);
      quad(l, ridge, ridge2, l2, roofing);
      quad(ridge, r, r2, ridge2, roofing);
      tri(l, r, ridge, finish);
      tri(r2, l2, ridge2, finish);
      for (const [a, b] of [
        [l, ridge],
        [r, ridge],
        [l2, ridge2],
        [r2, ridge2],
      ])
        rod(a, b, 0.09, frame, 4);
      if (h > 7.2) {
        const c = (left + right) / 2;
        B(c - 0.41, -0.39, eave + 0.11, c + 0.41, 0.11, eave + 1.08, bronze);
        lights(c - 0.32, c + 0.32, eave + 0.17, eave + 1.03, 2, cream, -0.58, 0.17);
      }
      B(left + 0.34, d * 0.28, eave, left + 0.94, d * 0.28 + 0.85, h + 0.33, finish);
      B(left + 0.29, d * 0.28 - 0.05, h + 0.33, left + 1.02, d * 0.28 + 0.91, h + 0.47, stone);
      B(left + 0.17, -0.131, 0.36, left + 0.25, 0.13, eave, zinc);
      for (const c of [left + w * 0.25, left + w * 0.71])
        for (let row = 0; row < floors; row++) {
          const z = 0.56 + row * pitch;
          place(v(c, d + 0.19), X.scale(-1), () =>
            lights(-0.5, 0.5, z + 0.46, z + pitch - 0.49, 2, bronze, -0.06, 0.21),
          );
          B(c - 0.59, d - 0.1, z + 0.35, c + 0.59, d + 0.12, z + 0.46, frame);
        }
    }
    const eave = h - (h < 7 ? 1.14 : 1.91);
    for (const side of [-1, 1]) {
      place(v(side < 0 ? 0 : n * w, side < 0 ? d : 0), v(0, side), () => {
        B(0, -0.133, -0.89, d, 0.13, 0.67, stone);
        for (let l = 1.91; l < d - 2.3; l += 4.06) {
          const rows = Math.max(1, Math.floor(eave / 2.77));
          for (let k = 0; k < rows; k++) {
            const z = 0.59 + ((eave - 0.77) * k) / rows;
            const t = 0.59 + ((eave - 0.77) * (k + 1)) / rows;
            B(l - 0.079, -0.11, z + 0.39, l + 1.41, 0.064, t - 0.35, bronze);
            lights(l, l + 1.32, z + 0.5, t - 0.44, 2, iron, -0.29, 0.16);
            B(l - 0.142, -0.37, z + 0.331, l + 1.46, 0.17, z + 0.49, stone);
            B(l - 0.08, -0.23, t - 0.45, l + 1.413, 0.15, t - 0.31, linen);
          }
        }
        rod(v(0.31, -0.16, 0.34), v(0.31, -0.16, eave - 0.13), 0.068, zinc, 6);
        rod(v(d - 0.41, -0.16, 0.16), v(d - 0.41, -0.16, eave - 0.13), 0.068, zinc, 6);
      });
    }
  });
}

function apartments() {
  // Five connected red brick volumes at 5 Scrivener Square. The municipal
  // model here predates the tower, use COBE's 23-storey height.
  group('施工中的詹姆斯公寓 · The James at Scrivener Square');
  place(v(0, 0, rise(1798)), X, () => {
    for (const [ring, a, h, n] of [
      [james, 0, 17.43, 4],
      [rect(1592.15, 1781.07, 1627.67, 1814.96), 17.43, 35.13, 5],
      [rect(1595.41, 1783.12, 1627.49, 1811.22), 35.13, 56.79, 6],
      [rect(1598.19, 1785.58, 1626.85, 1808.98), 56.79, 74.49, 5],
      [rect(1601.52, 1787.93, 1622.91, 1806.27), 74.49, 85.17, 3],
    ]) {
      perimeter(ring, (w, i) => {
        const count = Math.round(w / 4.132),
          step = w / count;
        for (let k = 0; k < count; k++) {
          const x = step * k,
            r = x + step;
          B(x, -0.17, a - 0.11, x + 0.35, 0.51, h, clay);
          if (a === 0) B(x, -0.27, -0.4, x + 0.29, 1.07, 4.69, stone);
          B(x - 0.05, -0.284, a - 0.078, x + 0.27, 0.13, h, claret);
          for (let row = 0; row < n; row++) {
            const z = a + ((h - a) * row) / n,
              t = a + ((h - a) * (row + 1)) / n;
            B(x + 0.29, -0.09, z - 0.02, r, 0.91, z + 0.37, clay);
            B(x + 0.29, -0.16, t - 0.18, r, 0.47, t, claret);
            lights(x + 0.34, r, z + 0.37, t - 0.18, 2, bronze, 0.086, 2.41);
            if (a > 0 && (i === 2 || i === 3) && k % 3 === 1) rail(x + 0.33, r, -0.168, z + 0.29, 1.11, bronze, true);
          }
        }
        B(w - 0.21, -0.184, a, w + 0.03, 0.64, h, clay);
        B(0, -0.31, h - 0.23, w, 0.87, h + 0.17, claret);
      });
      terrace(ring, h, slate);
    }
    plant(1607.54, 1792.49, 85.18, 12.41, 10.41, 3.03, bronze);
    // Hoarding along the two visible sides. A second station entrance in
    // Scrivener Square was still a work zone in the target season.
    for (let j = 0; j < 19; j++) {
      const x = 1588.11 + j * 2.05;
      B(x, 1817.51, -0.23, x + 2.03, 1817.74, 2.73, j % 4 === 1 ? zinc : lead);
      B(x, 1817.754, -0.31, x + 0.119, 1817.79, 2.91, iron);
      if (j % 5 === 1) B(x + 0.27, 1817.751, 1.53, x + 1.82, 1817.78, 1.81, brass);
    }
    for (let j = 0; j < 16; j++) {
      const y = 1780 + j * 2.34;
      B(1588.03, y, -0.16, 1588.17, y + 2.32, 2.73, j % 3 ? lead : ash);
    }
  });
  for (const [index, ring] of scrivener.entries()) {
    group('斯克里文纳广场住宅 · ' + (index ? 25 : 20) + ' Scrivener Square');
    place(v(0, 0, rise(index ? 1800 : 1859)), X, () => {
      const h = index ? 36.48 : 22.49,
        n = index ? 10 : 6;
      perimeter(ring, (w, i) => {
        const bays = Math.max(1, Math.round(w / 5.12));
        for (let j = 0; j < bays; j++) {
          const a = (w * j) / bays,
            b = (w * (j + 1)) / bays;
          B(a, -0.058, -0.49, a + 0.41, 0.76, h, cream);
          for (let k = 0; k < n; k++) {
            const z = (h * k) / n,
              t = (h * (k + 1)) / n;
            const balcony = k > 0 && w > 12.94 && (j % 3 !== 2 || i === 3);
            B(a + 0.41, -0.02, z - 0.06, b, 0.89, z + (balcony ? 0.32 : 0.97), linen);
            B(a + 0.41, -0.13, t - 0.46, b, 0.89, t, stone);
            lights(a + 0.41, b, z + (balcony ? 0.32 : 0.97), t - 0.46, 3, iron, 0);
            if (!balcony) continue;
            B(a, -1.86, z, b, 0.33, z + 0.24, cream);
            rail(a + 0.06, b, -1.8, z + 0.24, 1.08, iron, true);
            B(a, -1.83, z + 0.24, a + 0.046, 0, z + 1.33, glazing(-8));
          }
        }
        B(-0.13, -0.59, h - 0.34, w + 0.14, 0.85, h + 0.13, chalk);
      });
      terrace(ring, h, iron);
      plant(1655, index ? 1797 : 1850, h + 0.019, 18.91, 8.37, 2.12, concrete);
    });
  }
}
export function valleyBacks() {
  valley();
  houses.forEach(residence);
  apartments();
}
