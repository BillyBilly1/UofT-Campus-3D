import { northGroundMasks } from './exclusions.js';
import { onGrade } from '../../streets/yonge/section.js';
import { mask, outside } from '../../streets/axis/joins.js';
import { rearTrees, woodRise } from './gardens.js';
import { Tree } from '../../landscape/grove.js';
import {
  B,
  M,
  X,
  Y,
  v,
  place,
  group,
  rod,
  panel,
  quad,
  tri,
  perimeter,
  plate,
  grille,
  label,
  brass,
  iron,
  stone,
  lead,
  cream,
  ink,
  lamp,
  bronze,
  clay,
  claret,
  glazing,
  zinc,
  teal,
  concrete,
  linen,
  red,
  pewter,
  emitter,
  pair,
} from '../axis-north/fabric.js';
import { vitrine, glowing, black, cobalt, ruby } from '../bloor-mink/fittings.js';
import { shed, trees, seats } from './plan.js';
import { rise } from '../../../../simulation/campus/yonge-profile.js';
import { sites } from '../../../../simulation/campus/yonge-furniture.js';
const lawn = new M(0x7d8c53, 0.023),
  path = new M(0x8e8b81, 0.0214),
  road = new M(0x4e4f50, 0.0213),
  maple = new M(0x8a5532, 0.0218);
export function northTrees(g) {
  for (const [i, [x, y]] of rearTrees.entries()) {
    const model = [15, 3, 2, 0, 7, 5, 8, 17, 16][i % 9],
      f = 0.78 + 0.22 * Math.sin(i * 4.36);
    if (sites.some(([u, t, , k]) => k === 'tree' && Math.hypot(u - x, t - y) < 2.4)) continue;
    const h = woodRise(x, y);
    g.placements.push(new Tree(model, v(x, y, rise(y) + h + 0.11), i * 1.76, f, f ** 0.52, 48, false));
  }
  for (const [i, [x, y]] of trees.entries()) {
    if (sites.some(([a, b, , k]) => k === 'tree' && Math.hypot(x - a, y - b) < 1.5)) continue;
    const scale = [0.79, 1.1, 0.95, 1.25, 1.44, 0.83, 1, 0.82, 1.17][i % 9];
    g.placements.push(
      new Tree([3, 7, 0, 3][i % 4], v(x, y, rise(y) + 0.198), i * 1.28, scale, scale * 0.97, 74, true),
    );
  }
}
function bench(x, y, orientation) {
  place(v(x, y, rise(y) + 0.203), orientation, () => {
    for (const x of [-0.79, 0.79]) {
      for (const y of [-0.24, 0.24]) B(x - 0.038, y - 0.03, 0, x + 0.037, y + 0.03, 0.43, iron);
      B(x - 0.047, -0.31, 0.392, x + 0.047, 0.31, 0.451, iron);
      rod(v(x, 0.229, 0.409), v(x, 0.336, 0.886), 0.033, iron, 5);
      rod(v(x, -0.204, 0.452), v(x, -0.204, 0.639), 0.027, iron, 5);
      rod(v(x, -0.204, 0.642), v(x, 0.261, 0.646), 0.027, iron, 5);
    }
    for (let j = 0; j < 6; j++) B(-0.98, -0.311 + j * 0.099, 0.454, 0.98, -0.22 + j * 0.099, 0.499, maple);
    for (let j = 0; j < 3; j++)
      B(-0.98, 0.231 + j * 0.028, 0.566 + j * 0.112, 0.98, 0.284 + j * 0.028, 0.666 + j * 0.112, maple);
  });
}
const point = (x, y, h = 0.207) => v(x, y, rise(y) + h);
function band(x, a, r, t, h, m, cuts=northGroundMasks) {
  for (let b = a; b < t; b += 2) {
    const e = Math.min(b + 2, t);
    outside([point(x, b, h), point(r, b, h), point(r, e, h), point(x, e, h)], m, cuts);
  }
}
function walk(points, half, m, h = 0.224, cuts=[...northGroundMasks]) {
  let last;
  for (let i = 0; i < points.length; i++) {
    const a = points[Math.max(0, i - 1)],
      b = points[Math.min(points.length - 1, i + 1)],
      c = points[i];
    const d = v(b[0] - a[0], b[1] - a[1]).unit();
    const p = point(c[0] + d.y * half, c[1] - d.x * half, h),
      q = point(c[0] - d.y * half, c[1] + d.x * half, h);
    if (last) {
      const slab=[last[0],p,q,last[1]];
      onGrade(slab,piece=>outside(piece,m,cuts));
      cuts.push(mask(slab));
    }
    last = [p, q];
  }
}
function gardens() {
  group('拉姆斯登公园东门 · Ramsden Park');
  band(1453, 1333.2, 1539.16, 1409.02, 0.205, lawn);
  band(1449.14, 1395.3, 1539.19, 1398.61, 0.221, path);
  band(1321.14, 1398.89, 1451.44, 1401.52, 0.222, path);
  band(1449.12, 1353.82, 1451.55, 1400.68, 0.232, path);
  band(1325.65, 1354.96, 1450.57, 1357.08, 0.231, path);
  walk(
    [
      [1450.26, 1366.36],
      [1453, 1367],
      [1470, 1370],
      [1492, 1372],
      [1506, 1374],
      [1518, 1378],
      [1524, 1384.9],
      [1528.6, 1390],
      [1534.33, 1394],
      [1539.16, 1395.37],
    ],
    1.38,
    path,
  );
  walk(
    [
      [1524.6, 1334],
      [1524, 1342],
      [1518, 1354],
      [1505, 1365],
      [1492, 1372],
      [1474, 1380],
      [1454, 1389],
      [1450.46, 1391.57],
    ],
    1.25,
    path,
    0.231,
  );
  walk(
    [
      [1539, 1360],
      [1531, 1359],
      [1521, 1357],
      [1518, 1354],
    ],
    1.09,
    path,
    0.224,
  );
  for (const x of [1528.92, 1531.81, 1534.71])
    B(x, 1396.12, rise(1396) + 0.203, x + 1.7, 1396.86, rise(1396) + 0.68, clay);
  for (const x of [1530.7, 1536.2]) rod(point(x, 1394.5), point(x, 1394.5, 1.15), 0.067, iron, 8);
  place(point(1538.98, 1401.49), Y, () => {
    B(-1.19, -0.04, 0, 1.19, 0.168, 1.46, ink);
    panel(-1.15, 1.15, -0.06, 0.57, 1.43, cobalt);
    label('RAMSDEN PARK', 0, -0.08, 0.97, 2.08, 0.206, glowing);
  });
  group('巴德苏格曼公园 · Budd Sugarman Park and Rosedale loop');
  const loop = [
    [1592.64, 1401.12],
    [1592.64, 1385.78],
    [1584.68, 1371.2],
    [1574.97, 1349.2],
    [1567.03, 1331.06],
    [1565.23, 1323.87],
    [1565.65, 1319.1],
    [1567.35, 1314.33],
    [1569.91, 1311.29],
    [1573.94, 1309.21],
    [1578.05, 1308.08],
    [1582.75, 1308.75],
    [1586.71, 1310.47],
    [1589.73, 1313.91],
    [1591.6, 1318.64],
    [1592.6, 1323.34],
    [1592.63, 1345],
    [1592.64, 1385.78],
  ];
  // Rosedale Station is an actual turning loop. Cut the converging
  // return against the outbound lane. The narrower carriageway owns the
  // centre and the concrete survives only along the two outside edges.
  const loopCuts=[...northGroundMasks];
  walk(loop, 2.91, road, 0.243,loopCuts);
  walk(loop, 3.09, concrete, 0.231,loopCuts);
  band(1561.34, 1258.09, 1600.73, 1333.72, 0.205, lawn, loopCuts);
  band(1560.22, 1333.72, 1597.49, 1393.28, 0.205, lawn, loopCuts);
  walk(
    [
      [1561.44, 1285],
      [1566.25, 1285],
      [1571.22, 1288.62],
      [1575.46, 1295.5],
      [1579.87, 1301.69],
    ],
    0.96,
    path,
    0.221, [...loopCuts],
  );
  walk(
    [
      [1560.5, 1326.5],
      [1563.15, 1332],
      [1569.3, 1346],
      [1576.52, 1361],
      [1581.4, 1373],
      [1587.56, 1385.43],
      [1584.4, 1397],
    ],
    1.1,
    path,
    0.219, [...loopCuts],
  );
  for (const [x, y] of seats) bench(x, y, x < 1540 ? Y : Y.scale(-1));
  for (let y = 1325; y < 1381; y += 2.5) {
    const x = 1560.72 + (y - 1325) * 0.44;
    rod(point(x, y), point(x, y, 1.42), 0.031, zinc, 6);
    rod(point(x, y, 1.43), point(x + 1.1, y + 2.5, 1.43), 0.032, zinc, 5);
    for (let i = 0; i < 8; i++) {
      const a = x + 0.132 * i,
        b = y + 0.3 * i;
      for (const s of pair) rod(point(a, b, 0.816), point(a + 0.132, b + 0.3, 0.816 + s * 0.58), 0.008, iron, 3);
    }
  }
}
function summer() {
  group('夏山站 · Summerhill Station on Shaftesbury');
  place(v(0, 0, rise(1997)), X, () => {
    perimeter(shed, (w, i) => {
      if (i !== 2) {
        B(0, 0, -0.53, w, 0.26, 3.24, claret);
        B(0, -0.097, 3.14, w, 0.29, 3.49, bronze);
        if (i === 0) grille(1.44, 5.68, -0.046, 0.6, 2.92, bronze);
        return;
      }
      const split = w - 4.07;
      B(0, -0.079, -0.59, split, 0.36, 0.55, stone);
      panel(0, split, 3.73, 0.42, 3.44, ink);
      for (let j = 0; j < 6; j++) {
        const x = (split * j) / 6,
          r = (split * (j + 1)) / 6;
        quad(v(x, 0.12, 0.55), v(r, 0.12, 0.55), v(r, 0.69, 3.89), v(x, 0.69, 3.89), glazing(-8));
        rod(v(x, 0.035, 0.32), v(x, 0.61, 3.99), 0.106, bronze, 4);
      }
      B(0, 0.46, 3.246, split, 0.93, 3.51, bronze);
      B(0, 0.54, 3.88, split, 1.03, 4.09, bronze);
      vitrine(split, w, 3.43, 3, [1, 2], pewter, 5.24, claret);
      B(split, -0.31, 2.62, w, 0.27, 3.21, black);
      label('SUMMERHILL', split + 2.06, -0.341, 2.791, 3.18, 0.262, glowing);
      B(split - 0.08, -0.49, 3.217, w + 0.13, 0.53, 3.51, bronze);
    });
    plate(shed, 3.25, lead);
    for (let j = 0; j < 29; j++) B(1616.35 + j * 0.282, 1998.31, 3.51, 1616.49 + j * 0.282, 2001.94, 3.87, iron);
    rod(v(1623.11, 1996.2, 0.09), v(1623.11, 1996.2, 4.52), 0.065, zinc, 9);
    B(1620.88, 1996.26, 3.3, 1623.08, 1996.39, 4.47, cream);
    place(v(1621.95, 1996.15, 3.93), X, () => {
      for (const s of pair) {
        const wing = [
          [0, -0.35],
          [0.29, -0.19],
          [0.71, -0.09],
          [0.91, 0.165],
          [0.33, 0.145],
          [0.36, 0.36],
          [0, 0.36],
        ].map(([x, z]) => v(s * x, 0, z));
        for (let j = 0; j < wing.length - 1; j++) {
          const [a, b] = s < 0 ? [wing[j + 1], wing[j]] : [wing[j], wing[j + 1]];
          tri(v(0, 0), a, b, ruby);
          rod(a, b, 0.022, glowing, 5);
        }
      }
      label('TTC', 0, -0.037, -0.081, 0.61, 0.215, glowing);
    });
    for (let i = 0; i < 3; i++) {
      const x = 1621.4 + 0.83 * i,
        m = [red, cobalt, teal][i];
      B(x, 1996.81, -0.05, x + 0.71, 1997.47, 1.09, m);
      B(x - 0.03, 1996.75, 1.09, x + 0.74, 1997.49, 1.21, m);
      panel(x + 0.08, x + 0.62, 1996.768, 0.79, 0.96, ink);
    }
    for (const x of [1617.85, 1627.6]) emitter(v(x, 1998.31, 2.68), 5.8, 39, 0xffeaba, 2);
  });
}
function rosedale() {
  group('玫瑰谷站 · Rosedale entrance and open platforms');
  place(v(0, 0, rise(1393)), X, () => {
    // North-west facing TTC escutcheon above the glazed curve.
    place(v(1602.43, 1394.19, 5.06), v(-0.57, -0.82).unit(), () => {
      for (const x of [-0.69, 0.69]) rod(v(x, 0, -1.32), v(x, 0, 0.53), 0.047, zinc, 8);
      B(-1.19, -0.11, -0.51, 1.19, 0.16, 0.54, cream);
      for (const s of pair) {
        const pts = [
          [0, -0.36],
          [0.27, -0.17],
          [0.92, 0.238],
          [0.31, 0.165],
          [0.31, 0.321],
          [0, 0.321],
        ];
        for (let j = 0; j < pts.length - 1; j++) {
          const at = (i) => v(pts[i][0] * s, -0.135, pts[i][1]);
          tri(v(0, -0.135, 0), at(s < 0 ? j + 1 : j), at(s < 0 ? j : j + 1), ruby);
        }
      }
      label('TTC', 0, -0.17, -0.08, 0.51, 0.21, glowing);
    });
    const arc = [...Array(14)].map((_, i) => {
      const a = 0.14 + Math.PI * 0.095 * i;
      return [1603.83 + 5.46 * Math.cos(a), 1391.48 + 5.46 * Math.sin(a)];
    });
    const ring = [...arc, [1609.23, 1384.72]];
    perimeter(ring, (w, i) => {
      if (i >= 13) {
        B(0, 0, -0.38, w, 0.41, 3.77, linen);
        return;
      }
      if (i === 5 || i === 6) vitrine(0.05, w - 0.05, 3.45, 1, 0, zinc, 3.12, clay);
      else {
        B(0, 0, -0.31, w, 0.31, 0.56, stone);
        panel(0, w, 0, 0.56, 3.66, glazing(-8));
        B(-0.041, -0.137, 0.44, 0.041, 0.19, 3.66, pewter);
        B(0, -0.116, 2.45, w, 0.12, 2.55, pewter);
      }
      if (i === 6) {
        B(-0.71, -0.143, 2.51, w + 0.7, 0.22, 3.18, ink);
        label('ROSEDALE', w * 0.5, -0.17, 2.69, 2.14, 0.231, glowing);
      }
      B(-0.09, -0.57, 3.41, w + 0.09, 0.87, 3.68, linen);
      B(-0.096, -0.61, 3.67, w + 0.096, -0.42, 4.04, bronze);
      if (i % 3 === 1) rod(v(0.57, -0.35, 3.396), v(0.57, -0.35, 3.43), 0.138, lamp, 9);
    });
    plate(ring, 3.86, lead);
    B(1601.46, 1387.1, 0.19, 1606.73, 1388.31, 2.32, iron);
    for (let j = 0; j < 5; j++) B(1602.03 + j, 1390.17, 0.19, 1602.27 + j, 1392.21, 1.17, pewter);
    B(1600.46, 1341.41, -0.81, 1615.07, 1386.91, 3.52, claret);
    B(1598.12, 1340.8, 3.49, 1615.47, 1388.15, 3.76, cream);
    B(1598.01, 1340.72, 3.73, 1615.55, 1388.16, 4.04, bronze);
    for (let j = 0; j < 8; j++) {
      const y = 1343.2 + j * 5.4;
      rod(v(1598.64, y, -0.53), v(1598.64, y, 3.61), 0.168, pewter, 10);
      B(1598.84, y + 0.46, 3.428, 1599.09, y + 3.14, 3.51, lamp);
    }
    place(v(1600.35, 1387.61), Y.scale(-1), () => {
      B(0, -0.397, -0.54, 5.89, 0.178, 4.033, linen);
      B(5.87, -0.36, 2.44, 40.36, 0.14, 3.46, iron);
      label('ROSEDALE', 2.98, -0.425, 2.51, 4.45, 0.54, ruby);
      vitrine(7.23, 14.37, 2.45, 5, [1, 2, 3], pewter, 2.71, bronze, 0.185, -0.278);
    });
    emitter(v(1603.95, 1393.51, 3.14), 6.72, 62, 0xffebc1, 2);
  });
  for (let y = 1260.88; y < 1393.98; y += 3.06) {
    const b = Math.min(y + 3.06, 1394.12);
    band(1610.4, y, 1626.34, b, 0.213, road);
    for (const x of [1610.46, 1622.22]) {
      band(x, y, x + 4.08, b, 0.255, concrete);
      B(x, y, rise(y) + 2.83, x + 4.08, b, rise(y) + 3.02, iron);
      B(x + 0.41, y + 0.87, rise(y) + 0.18, x + 0.57, y + 1.04, rise(y) + 2.88, zinc);
      B(x + 3.61, y + 0.87, rise(y) + 0.18, x + 3.77, y + 1.04, rise(y) + 2.88, zinc);
      band(x + 1.67, y, x + 1.87, b, 0.271, brass);
    }
    for (const x of [1615.66, 1617.095, 1619.62, 1621.055]) band(x, y, x + 0.087, b, 0.299, zinc);
  }
}
export function parks() {
  courts();
  summer();
  rosedale();
  gardens();
}

// OSM ways 96992617, 1098515581, 22688889, 1098515582.
function courts() {
  group('拉姆斯登公园球场 · Ramsden Park courts');
  band(1318.01, 1335.62, 1453.01, 1423.77, 0.205, lawn);
  band(1326.67, 1358.7, 1382.13, 1396.31, 0.227, path);
  band(1385.13, 1362.61, 1400.71, 1388.64, 0.229, road);
  const grit = new M(0xb37d55, 0.0213);
  const cx = 1444.7,
    cy = 1394.03;
  for (let j = 0; j < 22; j++) {
    const p = (u) =>
      point(cx - 18.18 * Math.cos((u * Math.PI) / 44), cy - 18.18 * Math.sin((u * Math.PI) / 44), 0.254);
    tri(point(cx, cy, 0.254), p(j), p(j + 1), grit);
  }
  for (const [x, y] of [
    [1444.7, 1394.03],
    [1433.08, 1394.03],
    [1444.7, 1382.41],
    [1433.08, 1382.41],
  ])
    B(x - 0.24, y - 0.24, rise(y) + 0.245, x + 0.23, y + 0.23, rise(y) + 0.311, cream);
  for (const [x, y, r, t] of [
    [1326.67, 1358.7, 1382.13, 1396.31],
    [1385.13, 1362.61, 1400.71, 1388.64],
    [1437.01, 1397.28, 1447.32, 1397.28],
    [1447.32, 1387.62, 1447.32, 1397.28],
  ]) {
    for (const [a, b, c, d] of r === x || y === t
      ? [[x, y, r, t]]
      : [
          [x, y, r, y],
          [r, y, r, t],
          [r, t, x, t],
          [x, t, x, y],
        ]) {
      const n = Math.ceil(Math.hypot(c - a, d - b) / 3.17);
      for (let j = 0; j < n; j++) {
        const pt = (u, z) => point(a + ((c - a) * u) / n, b + ((d - b) * u) / n, z);
        rod(pt(j, 0.184), pt(j, 3.64), 0.041, zinc, 5);
        for (let h = 0.35; h < 3.65; h += 0.46) rod(pt(j, h), pt(j + 1, h), 0.016, iron, 4);
        for (let k = 0; k < 5; k++) rod(pt(j + k * 0.2, 0.35), pt(j + k * 0.2, 3.61), 0.013, iron, 4);
      }
    }
  }
  for (const y of [1364.46, 1386.79]) {
    const z = rise(y);
    rod(point(1393, y), point(1393, y, 4.14), 0.091, iron, 8);
    B(1392.1, y - 0.073, z + 3.04, 1393.97, y + 0.064, z + 4.17, cream);
    const s = y > 1375 ? -1 : 1;
    const p = (j) =>
      point(1393 + 0.273 * Math.cos((j * Math.PI) / 6), y + s * (0.33 + 0.273 * Math.sin((j * Math.PI) / 6)), 3.25);
    for (let j = 0; j < 12; j++) rod(p(j), p(j + 1), 0.018, red, 4);
  }
  for (let i = 0; i < 4; i++) {
    const x = 1326.67 + 13.85 * (i + 0.5);
    band(x - 0.047, 1359.05, x + 0.047, 1372.78, 0.265, cream);
    for (const y of [1359.04, 1372.71]) band(x - 4.29, y, x + 4.29, y + 0.09, 0.264, cream);
  }
}
