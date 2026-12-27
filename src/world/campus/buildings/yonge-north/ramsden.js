// Measured edges matter here. South of Gibson the backs (not the entries)
// face Ramsden Park. Hillsboro and Roxborough have their own setbacks.
import {
  B,
  M,
  X,
  v,
  place,
  group,
  rod,
  quad,
  tri,
  plate,
  perimeter,
  lights,
  panel,
  plant,
  grille,
  cream,
  linen,
  lead,
  clay,
  stone,
  bronze,
  claret,
  iron,
  ink,
  ash,
  concrete,
  zinc,
  oak,
  pewter,
  lamp,
  glazing,
} from '../axis-north/fabric.js';
import { rise } from '../../../../simulation/campus/yonge-profile.js';
import { ramsdenLots } from './ramsden-lots.js';

const soot = new M(0x424343, 0.0214),
  sable = new M(0x773e32, 0.0215),
  siding = new M(0x616358, 0.0214),
  buff = new M(0xb6a17a, 0.0216);
const asphalt = new M(0x525256, 0.0213),
  green = new M(0x738746, 0.023),
  pasture = new M(0x808d54, 0.023),
  cinder = new M(0x998e77, 0.0218);
const fronts = {
  GibsonSouth: [sable, clay, claret, linen, siding, clay, sable, clay],
  GibsonNorth: [buff, clay, sable, sable, clay, claret, siding, clay, claret, clay],
  Hillsboro: [claret, stone, clay, clay, siding, clay, linen, sable, stone, clay, buff],
  Roxborough: [
    buff,
    clay,
    linen,
    stone,
    clay,
    claret,
    sable,
    sable,
    clay,
    linen,
    buff,
    clay,
    sable,
    clay,
    linen,
    sable,
    clay,
    sable,
    sable,
    buff,
    clay,
  ],
};
const point = (x, y, z) => v(x, y, rise(y) + z);
function ground(x, a, r, b, m, h = 0.21) {
  for (let y = a; y < b; y += 3) {
    const t = Math.min(y + 3, b);
    quad(point(x, y, h), point(r, y, h), point(r, t, h), point(x, t, h), m);
  }
}
function road(x, r, y, width) {
  ground(x, y - width, r, y + width, asphalt, 0.251);
  for (const u of [y - width - 1.51, y + width]) {
    ground(x, u, r, u + 1.51, concrete, 0.281);
    ground(x, u, r, u + 0.13, stone, 0.303);
  }
}
function plot() {
  group('拉姆斯登公园西缘 · Hillsboro, Gibson and Roxborough');
  // Extend to the far park boundary behind the rink. No raised landscaping
  // crosses Yonge or its finished curb returns.
  ground(1145, 1242, 1320, 1563, pasture, 0.197);

  ground(1320, 1449.72, 1384, 1460, pasture, 0.196);
  ground(1320, 1423.76, 1505.42, 1449.7, green);
  ground(1443, 1409.08, 1506, 1413.6, pasture);
  ground(1320, 1460, 1505.42, 1543, green);
  ground(1251, 1280, 1466, 1335.58, cinder);
  ground(1318, 1335.56, 1449, 1348.08, asphalt, 0.246);
  ground(1467, 1285, 1537.19, 1320, cinder);
  ground(1385, 1478.96, 1505.61, 1491.11, cinder, 0.235);
  ground(1496.22, 1296, 1529.56, 1314.13, asphalt, 0.23);
  road(1201, 1453, 1551.09, 3.28);
  road(1384.3, 1468.05, 1454.76, 3.11);
  road(1414.41, 1461.68, 1416.94, 2.31);
  road(1178, 1342.6, 1310.8, 2.69);
  ground(1505.6, 1417.01, 1508.1, 1545, asphalt, 0.236);
  ground(1468.6, 1421.14, 1503.87, 1428.31, cinder, 0.231);
  ground(1145.04, 1490.42, 1506, 1492.96, asphalt, 0.265);
  // Park lanes and the short south turn to the Works yard.
  for (const [x, y, r, t] of [
    [1344, 1344, 1455, 1344],
    [1455, 1344, 1484, 1326.1],
    [1285, 1383, 1318, 1355],
    [1318, 1355, 1344, 1344],
  ]) {
    const n = Math.ceil(Math.hypot(t - y, r - x) / 3);
    const dir = v(r - x, t - y).unit();
    for (let j = 0; j < n; j++) {
      const p = (k, s) => point(x + ((r - x) * k) / n + s * dir.y, y + ((t - y) * k) / n - s * dir.x, 0.267);
      quad(p(j, 2.55), p(j + 1, 2.55), p(j + 1, -2.55), p(j, -2.55), asphalt);
    }
  }
  for (const [x, y, r] of [
    [1410, 1421.39, 1504],
    [1354, 1347.24, 1454],
    [1321, 1510.2, 1500],
  ]) {
    const h = rise(y);
    for (let a = x; a < r; a += 2.71) {
      B(a, y, h + 0.14, a + 0.089, y + 0.09, h + 1.59, iron);
      for (const z of [0.48, 1.51]) B(a, y, h + z, a + 2.71, y + 0.06, h + z + 0.057, iron);
      if (y > 1400) {
        for (let j = 0; j < 13; j++)
          B(a + 0.09 + 0.201 * j, y + 0.05, h + 0.33, a + 0.272 + 0.201 * j, y + 0.12, h + 1.47, oak);
      }
    }
  }
  // Service poles along the lane behind the southern houses.
  for (let j = 0; j < 4; j++) {
    const x = 1416.61 + j * 25.7,
      y = 1420.21,
      h = rise(y);
    rod(v(x, y, h + 0.12), v(x, y, h + 8.21), 0.13, oak, 8, 0.093);
    B(x - 0.077, y - 0.71, h + 7.84, x + 0.077, y + 0.71, h + 7.94, iron);
    if (j === 3) break;
    for (const off of [-0.57, 0.57]) {
      const cable = (t) => v(x + 25.7 * t, y + off, h + 8.08 - 1.63 * t * (1 - t));
      for (let k = 0; k < 8; k++) rod(cable(k / 8), cable((k + 1) / 8), 0.016, iron, 4);
    }
  }
}
function stairs(c) {
  B(c - 0.65, -0.077, 0.68, c + 0.65, 0.09, 2.97, cream);
  B(c - 0.54, -0.14, 0.71, c + 0.54, 0.11, 2.87, bronze);
  panel(c - 0.38, c + 0.38, -0.163, 1.73, 2.62, glazing(-7));
  for (let j = 0; j < 4; j++) B(c - 0.78, -1.28 + 0.286 * j, -0.04, c + 0.78, 0.16, 0.36 + j * 0.12, stone);
  for (const s of [-1, 1]) {
    const x = c + 0.73 * s;
    rod(v(x, -1.21, 0.34), v(x, -1.21, 1.24), 0.037, iron, 5);
    rod(v(x, -1.21, 1.24), v(x, -0.08, 1.69), 0.034, iron, 5);
  }
  B(c - 0.81, -0.99, 2.98, c + 0.81, 0.15, 3.11, lead);
}
function sash(c, w, z, h, m, bay) {
  const q = Math.min(bay ? 2.37 : 1.6, w * 0.61),
    l = c - q / 2,
    r = c + q / 2,
    d = bay ? 0.53 : 0.16;
  B(l - 0.074, -d, z - 0.09, r + 0.074, 0.14, h + 0.08, m);
  lights(l + 0.018, r - 0.018, z + 0.011, h - 0.014, bay ? 3 : 2, iron, -d - 0.271, 0.24);
  B(l - 0.099, -d - 0.24, z - 0.13, r + 0.099, 0.09, z + 0.023, stone);
  B(l - 0.087, -d - 0.13, h - 0.02, r + 0.087, 0.12, h + 0.114, m);
  if (bay) for (const x of [l, r]) B(x - 0.053, -d - 0.17, z, x + 0.053, 0.062, h, cream);
}
function home([oid, height, p, site], i, bounds) {
  const [x, y, r, t] = bounds;
  const material = fronts[site][i],
    north = site !== 'GibsonNorth';
  const n = height >= 10.42 ? 3 : 2;
  const roof = Math.min(2.61, Math.max(0.91, height - 3 * n)),
    eave = height - roof;
  const edge = p.map(([a, b], k) => {
    const [c, d] = p[(k + 1) % p.length];
    return [Math.hypot(c - a, d - b), north ? a - c : c - a, Math.abs(b - d)];
  });
  const entry = edge.reduce((j, row, k) => (row[1] > edge[j][1] ? k : j), 0);
  const trim = material === siding ? ink : i % 3 === 0 ? bronze : cream;
  perimeter(p, (w, k) => {
    const [, along, dy] = edge[k];
    const front = along > 1.5,
      side = dy > w * 0.62;
    B(0, 0, -1.38, w, 0.18, 0.62, stone);
    B(0, 0, 0.62, w, 0.23, eave, material);
    B(-0.061, -0.148, eave - 0.193, w + 0.061, 0.3, eave + 0.067, trim);
    if (w < 1.31 || (side && w < 4.93)) return;
    const count = Math.max(1, Math.round(w / (side ? 5.83 : front ? 2.65 : 3.06))),
      pitch = w / count;
    if (material === siding) for (let z = 0.71; z < eave; z += 0.293) panel(0, w, -0.018, z, z + 0.018, lead);
    for (let j = 0; j < count; j++) {
      const c = (j + 0.5) * pitch;
      for (let l = 0; l < n; l++) {
        const step = (eave - 0.49) / n,
          a = 0.51 + l * step;
        if (k === entry && !l && j === (i % 2 ? 0 : count - 1) && pitch > 1.73) {
          stairs(c);
          continue;
        }
        if (side && l === 0 && j % 2 === 1) continue;
        sash(c, pitch, a + 0.55, a + step - 0.422, trim, front && i % 3 !== 0 && pitch > 2.46);
      }
    }
    if (w > 4.47) {
      rod(v(w - 0.19, -0.14, eave - 0.12), v(w - 0.19, -0.14, 0.44), 0.057, zinc, 6);
      rod(v(w - 0.19, -0.14, 0.44), v(w - 0.19, -0.49, 0.29), 0.058, zinc, 5);
    }
  });
  // The roof follows the same outline as the walls. Each opposing
  // street-facing edge gets a gable rising to the shared ridge. Terrace roofs
  // are kept for the broad, deeply indented townhouse blocks.
  const centre = (y + t) / 2;
  const level = (yy) => eave + roof * (1 - Math.abs(yy - centre) / ((t - y) / 2));
  if ([356557, 356556, 356677, 356673, 356603].includes(oid)) {
    plate(p, eave, lead);
    perimeter(p, (w, k) => {
      if (Math.abs(edge[k][1]) < 1.88) return;
      const peak = Math.min(roof, w * 0.41);
      tri(v(0, -0.06, eave), v(w, -0.06, eave), v(w / 2, -0.06, eave + peak), material);
      for (const u of [0, w]) {
        quad(v(u, -0.16, eave), v(w / 2, -0.16, eave + peak), v(w / 2, 3.74, eave + peak), v(u, 3.74, eave), soot);
        rod(v(u, -0.171, eave), v(w / 2, -0.171, eave + peak), 0.112, trim, 4);
      }
    });
    B(x + 0.87, centre - 0.89, eave, x + 1.53, centre + 0.18, height + 0.17, clay);
  } else {
    // Clip each roof half at the ridge, including the two closing gables.
    for (const s of [-1, 1]) {
      const q = [];
      for (let k = 0; k < p.length; k++) {
        const [a, b] = p[k],
          [c, d] = p[(k + 1) % p.length];
        if ((b - centre) * s >= 0) q.push([a, b]);
        if ((b - centre) * (d - centre) < 0) q.push([a + ((c - a) * (centre - b)) / (d - b), centre]);
      }
      // Main cross-ridge. The outer envelope can be concave at bay windows,
      // so close the roof against each wall face individually.
      for (let k = 0; k < q.length; k++) {
        const [a, b] = q[k],
          [c, d] = q[(k + 1) % q.length];
        if (Math.abs(b - centre) < 0.001 && Math.abs(d - centre) < 0.001) continue;
        quad(v(a, b, eave), v(c, d, eave), v(c, d, level(d)), v(a, b, level(b)), material);
      }
      const h0 = s > 0 ? t : y,
        xa = s > 0 ? r + 0.17 : x - 0.17,
        xb = s > 0 ? x - 0.17 : r + 0.17;
      quad(v(xa, h0, eave), v(xb, h0, eave), v(xb, centre, height), v(xa, centre, height), soot);
    }
    rod(v(x - 0.16, centre, height), v(r + 0.16, centre, height), 0.1, lead, 5);
    const a = i % 2 ? x + 0.81 : r - 1.26;
    B(a, centre - 0.49, height - 0.54, a + 0.51, centre + 0.31, height + 0.63, clay);
    B(a - 0.07, centre - 0.58, height + 0.63, a + 0.59, centre + 0.38, height + 0.76, stone);
  }
}
function slab([id, h, p], bounds) {
  const [x, y, r, t] = bounds;
  const floors = 24;
  perimeter(p, (w, k) => {
    if (w < 2.38) {
      B(0, 0, -0.82, w, 0.28, h, linen);
      return;
    }
    const bays = Math.max(1, Math.round(w / 4.42)),
      step = w / bays;
    B(0, 0, -0.71, w, 0.34, 0.33, stone);
    for (let i = 0; i < bays; i++) {
      const a = i * step,
        b = a + step;
      B(a, -0.074, 0, a + 0.37, 0.49, h, linen);
      for (let j = 0; j < floors; j++) {
        const z = (h * j) / floors,
          top = (h * (j + 1)) / floors;
        const balcony = j > 0 && w > 7.69 && (i % 3 !== 1 || bays <= 2);
        B(a + 0.34, -0.03, z, b, 0.41, z + (balcony ? 0.25 : 0.8), ash);
        B(a + 0.34, -0.12, top - 0.24, b, 0.32, top, cream);
        lights(a + 0.37, b, z + (balcony ? 0.25 : 0.8), top - 0.24, 3, bronze, 0);
        if (balcony) {
          B(a, -1.27, z, b, 0.14, z + 0.23, cream);
          B(a, -1.27, z + 0.23, b, -1.14, z + 1.06, stone);
          B(a, -1.29, z + 1.07, b, -1.12, z + 1.13, zinc);
          B(a, -1.27, z + 0.23, a + 0.067, 0.02, z + 1.06, linen);
        }
      }
    }
  });
  plate(p, h, lead);
  plant((x + r) / 2 - 4.13, (y + t) / 2 - 3.28, h + 0.01, 8.23, 6.59, id === 356524 ? 11.19 : 10.47, cream);
}
function works([id, h, p, site]) {
  perimeter(p, (w, k) => {
    const doors = id === 356529 ? k % 2 === 1 : k % 2 === 0;
    const n = Math.max(1, Math.round(w / (doors ? 5.67 : 3.88)));
    B(0, 0, -0.67, w, 0.32, h, site === 'Rink' ? claret : concrete);
    if (w >= 3.6)
      for (let j = 0; j < n; j++) {
        const a = (w * j) / n,
          b = (w * (j + 1)) / n;
        if (doors) grille(a + 0.51, b - 0.51, -0.146, 0.16, h - 0.57, lead);
        else lights(a + 0.33, b - 0.33, h - 1.87, h - 0.59, 4, pewter, -0.243, 0.18);
        B(a, -0.31, 0.09, a + 0.24, 0.21, h, ash);
        B(a + 0.71, -0.36, h - 0.39, b - 0.71, -0.23, h - 0.27, j % 4 ? iron : lamp);
      }
    B(-0.053, -0.42, h - 0.17, w + 0.093, 0.27, h + 0.16, lead);
  });
  plate(p, h, ash);
}
export function ramsden() {
  plot();
  const counters = {};
  for (const row of ramsdenLots) {
    const [oid, , p, site] = row;
    const Xs = p.map(([x]) => x),
      Ys = p.map(([, y]) => y);
    const bounds = [Math.min(...Xs), Math.min(...Ys), Math.max(...Xs), Math.max(...Ys)];
    const i = counters[site] || 0;
    counters[site] = i + 1;
    group('拉姆斯登公园周边 · ' + site + ' ' + oid);
    place(v(0, 0, rise((bounds[1] + bounds[3]) / 2)), X, () => {
      if (site === 'RamsdenPlace') slab(row, bounds);
      else if (site === 'Depot' || site === 'Rink') works(row);
      else home(row, i, bounds);
    });
  }
}
