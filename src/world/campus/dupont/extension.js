import { apron } from '../spadina-north/ground.js';
import {kendal97} from './kendal97.js';
import {yardEdges} from '../spadina-north/annex-yards.js';
import { davenportShops } from './davenport-shops.js';
import { macphersonWest } from './macpherson-west.js';
import { terraceRow,davenportReturn,davenportGarage } from './walmer-crescent.js';
import { northGarage } from './walmer-rings.js';
import { parkFronts,parkTrees } from './park-fronts.js';
import { huronBacks } from './huron-backs.js';
import { davenportHill } from './davenport-hill.js';
import { walmerHill,bankTrees } from './walmer-hill.js';
import { office515 } from './davenport-office.js';
import { davenportEast } from './davenport-east.js';
import { huronCourt } from './huron.js';
import { madisonGables } from './south-hill.js';
import { macphersonCourt } from './macpherson-court.js';
import { roof } from './details.js';
import { westCorner } from './west-corner.js';
import { northReturnBeds } from '../spadina-north/court-entries.js';
import { furnish } from '../spadina-north/room-fittings.js';
import { officeGround, offices, cornerRoom } from './office271.js';
import { gallery, school, schoolReturn, davenport, precast, secondFloor } from './north-infill.js';
import { stock } from './sales-floor.js';
import { returnWork } from './perimeter-detail.js';
import { archiveTower } from './archive-tower.js';
import { connection } from '../spadina-north/walks.js';
import { shrub, species } from '../spadina-north/gardens-detail.js';
import { room, screen, lamp, oak, Z, sill, soil, band as cutStone } from '../spadina-north/parts.js';
import { outerLight, outerWall } from './outer-lights.js';
import { castleFront } from './castle.js';
import { pitched } from '../spadina-north/roofs.js';
import { threshold, firstAndLast } from './storefront.js';
import { residence } from '../spadina-north/houses.js';
import { madison as hcd } from '../spadina-north/madison.js';
import { escarpment, ridgeTrees } from './escarpment.js';
// The two long views from Dupont station and the underpass. Exterior
// survey and 2025 city orthophoto, with inferred window rhythms and trim.
import {
  B,
  M,
  v,
  quad,
  rod,
  group,
  panel,
  plate,
  perimeter,
  span,
  lights,
  door,
  label,
  hip,
  ink,
  ash,
  lead,
  stone,
  iron,
  cream,
  chalk,
  fern,
  zinc,
  clay,
  claret,
  concrete,
  teal,
  glazing,
} from '../buildings/axis-north/fabric.js';
import { edgeLots, anx, northRows } from './edge-lots.js';
import { lightwell, ochre, sandBrick, plum, tar, shale, limestone, turf, stucco } from './details.js';
import { Tree } from '../landscape/grove.js';
import { Norway, Sugar, Linden, Elm, Plane, Oak, Birch } from '../landscape/tree-sites.js';
const chalkstone = new M(0xc8baa7, 0.0216);
function cap(r, h, m = stone) {
  plate(r, h, ash);
  perimeter(r, (w) => B(-0.01, -0.09, h - 0.112, w + 0.01, 0.087, h + 0.051, m));
}
function band(w, z, t, m, count, wide = false) {
  for (let j = 0; j < count; j++) {
    const a = (j * w) / count,
      b = ((j + 1) * w) / count;
    lightwell(
      a,
      b,
      z,
      t,
      m,
      wide ? (b - a) * 0.8 : 1.34,
      z + (t - z) * (wide ? 0.14 : 0.31),
      t - (t - z) * (wide ? 0.105 : 0.19),
      iron,
      wide ? 3 : 1,
      0,
    );
  }
}
function entrance(w, z, t, m, sign) {
  const x = w / 2,
    d = Math.min(0.81, w * 0.33);
  panel(0, x - d, 0, z, t, m);
  panel(x + d, w, 0, z, t, m);
  panel(x - d, x + d, 0, z + 2.24, t, m);
  door(x, 0.04, z, 2 * d, 2.24, ink);
  panel(x - d, x + d, 1.37, z, z + 2.24, lead);
  B(x - d - 0.08, -0.35, z + 2.26, x + d + 0.08, 0.069, z + 2.42, m);
  if (sign) label(sign, x, -0.054, z + 2.55, w * 0.88, 0.27, cream);
}
// Project engineer https://jablonsky.ca/projects/anx confirms 47.9 m,
// 13 occupied floors, nine office levels and a trackside crash barrier.
// The two street ribbons change floor pitch at the gallery entrance.
function tower() {
  group('杜邦街 318–328 · ANX / Teeple Architects');
  const shell = new M(0xd6ccbc, 0.0212);
  const upper = [
    [-77.04, 1594.8],
    [-76.32, 1591.6],
    [-73.89, 1590.1],
    [-70.8, 1589.6],
    [-24.8, 1589.44],
    [-24.8, 1605.04],
    [-72.16, 1604.97],
    [-76.84, 1601.81],
  ];
  const office = [
    [-24.8, 1589.44],
    [-4.7, 1589.59],
    [-1.57, 1590.95],
    [-1.5, 1604.91],
    [-24.8, 1605.04],
  ];
  perimeter(anx, (w, i) => {
    if (i === 8) {
      panel(0, w, 0, 0.07, 12.79, concrete);
      for (let u = 2; u < w; u += 5.4) B(u, -0.35, 0.05, u + 0.4, 0.056, 12.78, stone);
      return;
    }
    if (i === 3 || i === 4) gallery(i, w);
    else lights(0, w, 0.12, 4, Math.ceil(w / 1.68), iron);
    panel(0, w, 0, 3.99, 4.4, shell);
    if (i === 7 || i >= 9)
      for (const z of [4.4, 8.6]) band(w, z, z + 4.2, iron, Math.max(1, Math.round(w / 5)), true);
  });
  plate(anx, 4.4, ash);
  B(-70.74, 1604.05, 4.4, -1.3, 1624.05, 12.75, stone);
  B(-70.84, 1605, 12.75, -1.2, 1624.12, 12.93, tar);
  for (const [ring, n, dh, join] of [
    [upper, 12, 3.205, 4],
    [office, 8, 4.41, 4],
  ]) {
    perimeter(ring, (w, i) => {
      for (let k = 0; k < n; k++) {
        const z = 4.4 + k * dh,
          t = z + dh,
          d = i < 4 && n === 12 && k > 0 ? 0.93 : 0.14;
        if (i === join && k * dh < 34.8) {
          if (n === 12 && t > 39.68) panel(0, w, 0, 39.68, t, shell);
          continue;
        }
        if (!k && ((n === 12 && i === 3) || (n === 8 && i === 0))) secondFloor(w, z, t - 0.37, n === 8);
        else lights(0, w, z, t - 0.37, Math.ceil(w / 1.58), ink, 0, 1.28);
        if (n === 12 && i === 3) {
          precast(w, z, t, shell, k);
          continue;
        }
        B(-0.045, -d, t - 0.39, w + 0.045, 0.13, t, shell);
        if (d > 0.5) {
          panel(0, w, -d + 0.054, z, z + 0.96, glazing(-8));
          panel(0, w, -d, z + 0.96, z + 1.035, ink);
        }
        if (i <= 3 && w > 10)
          for (let x = 2.4; x < w; x += 5.2) B(x, -0.17, z, x + 0.182, 0.09, t - 0.35, iron);
      }
    });
    cap(ring, 4.4 + n * dh, shell);
  }
  B(-61.12, 1594.7, 42.86, -29.7, 1603.72, 47.71, concrete);
  B(-61.32, 1594.5, 47.71, -29.5, 1603.89, 47.9, shell);
  for (let i = 0; i < 8; i++) B(-59 + 3.24 * i, 1594.64, 43.59, -56.32 + 3.24 * i, 1594.72, 46.77, iron);
}
// Indexed street walls and their specific door, bay and shop groupings.
// Earlier side additions retain their own roof plan beneath the main hip.
const houses = [
  [357500, '156–158 Walmer', clay, 5, 'bd', 3, [-4, 1456.35, 11.47, 1474.22, 2.67], 9, 'ds'],
  [357672, '162 Walmer', plum, 11, 'bsd', 2, [-4.1, 1478.49, 9.23, 1488.84, 2.52]],
  [357900, '164 Walmer', ochre, 5, 'b', 2, [0.04, 1491.23, 12.01, 1499.81, 2.26], 7, 'ds'],
  [357818, '166 Walmer', sandBrick, 2, 'sb', 2, [-4.69, 1501.07, 12.28, 1509.14, 2.15], 4, 'd'],
  [357590, '111–113 Kendal', claret, 1, 'sd', 2, [-55.01, 1490.09, -43.06, 1504.79, 2.1], 15, 'db'],
  [357804, '101 Kendal', clay, 0, 'bd', 2, [-56.35, 1481.38, -39.09, 1488.86, 2.54]],
  [357808, '99 Kendal', ochre, 10, 'ds', 2, [-56.54, 1470.03, -43.18, 1478.93, 1.79]],
  [357062, '191 Madison', claret, 2, 'db', 3, [237.61, 1460.09, 259.12, 1470.07, 2.05]],
  [357179, '193 Madison', ochre, 12, 'ssd', 2, [238, 1477.77, 252.41, 1489.14, 2.13]],
  [357426, '195 Madison', plum, 6, 'db', 2, [238.06, 1492.04, 251.37, 1499.31, 2.05], 4, 's'],
  [357141, '197–199 Madison', clay, 7, 'b', 2, [238.56, 1500.58, 249.4, 1515.06, 2.5], 9, 'sdds'],
  [357384, '201 Madison', sandBrick, 3, 'bsd', 3, [238.18, 1516.88, 252.38, 1525.26, 2.33]],
  [357415, '203 Madison', ochre, 0, 'db', 2, [237.86, 1525.98, 247.9, 1533.31, 2.13], 2, 's'],
  [357114, '205–207 Madison', claret, 5, 'sb', 2, [237.83, 1534.75, 249.5, 1549.71, 2.49], 7, 'dd'],
  [359815, '209–215 Madison', clay, 4, 'sdds', 2, [246.09, 1550.92, 253.92, 1564.71, 2.19], 0, 'db'],
  [358469, '361–365 Madison', clay, 0, 'sdbdsds', 3],
  [357649, '115–117 Kendal', claret, 0, 'ds', 2, [-58, 1505.1, -43.83, 1520.23, 2.11], 4, 'sd'],
  [359989, '119 Kendal', sandBrick, 0, 'dsb', 2, [-55.91, 1520.82, -43.36, 1529, 2.1]],
  [357633, '121–123 Kendal', plum, 0, 'bds', 2, [-55.3, 1529.61, -41.46, 1543.36, 2.31], 12, 'd'],
  [357953, '125 Kendal', stucco, 3, 'ds', 2],
  [357562, '118–120 Kendal', ochre, 4, 'sd', 2, [-101.9, 1513.1, -87.8, 1527.28, 2.11], 8, 'ds'],
  [357971, '122 Kendal', clay, 5, 'sdb', 2, [-99.8, 1528.58, -87.67, 1535.96, 2.36]],
  [357787, '124 Kendal', claret, 10, 'sbsws', 2, [-100.53, 1536.48, -87.59, 1545.82, 1.53], 9, 'd'],
  [357998, '168 Walmer', clay, 2, 'sbd', 2, [0.38, 1509.83, 11.94, 1518.6, 2.57]],
  [357980, '170 Walmer', plum, 4, 'dss', 2, [0.03, 1519.48, 11.94, 1527.79, 2.67]],
  [357976, '172 Walmer', ochre, 2, 'bd', 2, [1, 1528.15, 13.16, 1535.8, 2.19]],
  [357731, '174–176 Walmer', claret, 10, 'sd', 2, [2.77, 1536.1, 12.38, 1547.08, 2.53], 12, 'ds'],
  [359987, '178–180 Walmer', clay, 10, 'bddb', 3],
  [357949, '182 Walmer', ochre, 1, 'sdb', 2, null, 2, 'bsbs'],
  [357993, '301–303 Dupont', plum, 5, 'dsd', 2, [-21.06, 1553.84, -13.49, 1562.45, 2.11]],
  [357835, '305 Dupont', clay, 4, 'wsdsw', 2],
  [357789, '354–356 Dupont', ochre, 3, 'dsbd', 2, [-109.9, 1567.61, -100.2, 1578.45, 2.15]],
  [357849, '350–352 Dupont', claret, 1, 'bddb', 3],
  [358885, '346–348 Dupont', clay, 3, 'dbds', 2, [-89.87, 1573.36, -79.67, 1583.49, 2.31]],
  [356021, '263–265 Spadina', stone, 3, 'dbd', 3],
  [356049, '275 Spadina', clay, 5, 'sdss', 2],
  [356047, '513–515 Davenport'],
];
function home([id, name, m, i1, key, n, shape, i2, key2]) {
  const [avg, r] = edgeLots[id],
    // Two residential floors are confirmed on the south and east sides at
    // 305. The massing mean alone leaves no headroom over the central entry.
    h = id === 357835 ? 5.877 : avg - (shape ? shape[4] * 0.49 : id === 357849 ? 0.724 : 0);
  group('杜邦街外围 · ' + name);
  if (id === 356047) return office515(r);
  northReturnBeds(id);
  if (id===357998 || id===357590 || id===357649 || id===357993) yardEdges(id);
  if (hcd[id]) return residence([id, avg, name, r]);
  if (id === 358885) return firstAndLast(r, h, m);
  const numbers = name.split(' ')[0].split('–');
  if ((name.includes('Kendal') && r[0][0] > -70) || (name.includes('Dupont') && r[0][1] > 1562))
    numbers.reverse();
  if (id === 358469) numbers.splice(0, numbers.length, '365', '363', '361');
  perimeter(r, (w, i) => {
    // The Kendal bend exposes narrow returns that face the same street
    // as the main frontage. In particular 124 is seen east-on from Kendal.
    const returns = {
      357787: { 5: 's', 7: 'w' },
      357804: { 2: 's' },
      357808: { 0: 'w' },
      357500: { 3: 'w', 11: 's' },
      357672: { 9: 's', 13: 'w' },
      357590: { 17: 'ss' },
      357649: { 2: 'ws' },
      357633: { 2: 's' },
      357562: { 6: 'w' },
      356049: { 4: 'sws' },
    };
    const s = i === i1 ? key : i === i2 ? key2 : returns[id]?.[i];
    if (!s) {
      if (w < 4.4) panel(0, w, 0, 0.08, h, m);
      else
        for (let j = 0; j < n; j++)
          band(w, (j * h) / n, ((j + 1) * h) / n, m, Math.max(1, Math.round(w / 4.36)));
      return;
    }
    if (id === 357835) {
      // The brown ridge runs parallel to the skewed front, not east/west.
      hip(-0.144, -0.184, w + 0.142, 7.595, h - 0.011, h + 1.612, 3.18, roof);
      B(0.371, -0.151, h - 0.18, w - 0.258, 0.093, h + 0.013, cream);
      B(w - 5.131, 4.113, h, w - 4.408, 4.841, h + 2.239, m);
      B(w - 5.191, 4.036, h + 2.129, w - 4.327, 4.923, h + 2.252, stone);
    }
    if (id === 358469 && i === 0) madisonGables(w, h);
    const pitch = w / s.length,
      dh = (h - 0.18) / n;
    const frame = outerWall(id, r, i, i === i1, w, h, m);
    for (let k = 0; k < s.length; k++) {
      const a = k * pitch,
        b = a + pitch;
      for (let f = 0; f < n; f++) {
        const lo = f ? 0.18 + f * dh : 0.082,
          hi = 0.18 + (f + 1) * dh;
        if (!f && s[k] === 'd') threshold(id, r, i, a, b, m, hi, numbers.shift());
        else outerLight(id, frame, a, b, lo, hi, s[k], m, f, f === n - 1);
      }
    }
  });
  cap(r, h, cream);
  if (id === 357787) {
    // The Kendal entry sits on the shorter of the two east-facing
    // facets. Return the vestibule and its upper landing into the house,
    // leaving the shallow north window and the recessed door intact.
    B(-90.624, 1542.268, 0.113, -90.532, 1545.632, 5.508, stone);
    B(-90.598, 1542.259, 0.113, -87.731, 1542.314, 5.518, cream);
    B(-90.593, 1542.27, 2.994, -87.681, 1545.648, 3.097, stone);
    B(-90.601, 1542.27, 5.457, -87.691, 1545.648, 5.556, cream);
    B(-87.378, 1536.719, 0.11, -86.701, 1538.392, 0.478, cutStone);
    B(-87.336, 1536.776, 0.47, -86.754, 1538.34, 0.516, soil);
    shrub(-87.064, 1537.511, species.Hydrangea, 1.118, 0.844, 0.482);
    shrub(-85.502, 1541.889, species.Hosta, 0.916, 0.598, 0.146);
    shrub(-85.324, 1540.413, species.Spirea, 1.273, 0.77, 0.142);
    B(-106.145, 1538.82, 0.108, -100.73, 1545.98, 0.164, tar);
  }
  if (shape) pitched(id, r, h, shape[4], shale, m, cream);
}
// The dome, red brick piers, portico and arch are interpreted from
// https://acotoronto.ca/building.php?ID=3652 and the City aerial.
function archives() {
  group('多伦多市档案馆 · 255 Spadina Road / Archives');
  for (const id of [358477, 358475]) {
    const [h, r] = edgeLots[id],
      brick = clay;
    perimeter(r, (w, i) => {
      const hidden = id === 358477 ? [1, 2, 3, 4, 5].includes(i) : [3, 4, 5, 6, 7].includes(i);
      if (hidden) {
        if (id === 358475) panel(0, w, 0, 9.52, h, brick);
        return;
      }
      if (id === 358477 && (i === 6 || i === 8 || i === 9 || i === 11)) {
        const n = Math.ceil(w / 4.45);
        for (let k = 0; k < n; k++) {
          const a = (k * w) / n,
            b = ((k + 1) * w) / n;
          B(a - 0.11, -0.24, 0.08, a + 0.4, 0.24, h, brick);
          panel(a + 0.4, b, 0, 0.06, 1.03, brick);
          lights(a + 0.4, b, 1.03, 7.88, 3, teal);
          panel(a + 0.4, b, 0.048, 4.16, 4.58, teal);
          panel(a + 0.4, b, 0, 7.88, h, brick);
          for (const z of [0.394, 0.741, 1.027, 7.934])
            B(a - 0.068, -0.253, z, b + 0.094, 0.089, z + 0.082, stone);
          for (const z of [2.063, 3.153, 5.549, 6.617]) B(a + 0.395, -0.018, z, b, 0.156, z + 0.047, iron);
          for (let j = 0; j < 4; j++) {
            const p = a + 0.4 + ((w / n - 0.4) * j) / 3;
            B(p - 0.029, -0.067, 1.021, p + 0.026, 0.132, 7.883, iron);
          }
        }
      } else {
        panel(0, w, 0, 0.08, h, brick);
        if (id === 358475 && i === 0) {
          for (const z of [0.276, 0.574, 0.97, 1.348, 10.96, 11.398])
            B(0, -0.146, z, w, 0.066, z + 0.099, stone);
          for (let x = 0.16; x < w - 0.16; x += 1.081) B(x, -0.102, 1.455, x + 0.037, 0.048, 10.946, claret);
        }
        if (w > 11) for (let x = 1; x < w; x += 4.32) B(x, -0.08, 0.08, x + 0.21, 0.09, h, claret);
      }
      B(0, -0.101, h - 0.91, w, 0.08, h - 0.69, stone);
    });
    cap(r, h, cream);
  }
  archiveTower();
  for (const x of [163, 167.31, 182.1, 186.45])
    for (const y of [1775.53, 1779.78]) {
      B(x, y, 12.47, x + 2.38, y + 2.38, 12.97, zinc);
      B(x + 0.125, y + 0.125, 12.96, x + 2.255, y + 2.255, 13.08, teal);
    }
  B(132.67, 1766, 0.07, 154.87, 1814.93, 0.155, turf);
}
function rows() {
  const blocks = [
    ['242–246 Spadina', 3, 1],
    ['248–254 Spadina', 4, 1],
    ['256–262 Spadina', 4, 1],
    ['229–235 Walmer', 4, 3],
    ['237 Walmer', 1, 3],
    ['200–204 Walmer', 3, 1],
    ['206–212 Walmer', 4, 1],
    ['214–224 Walmer', 6, 1],
    ['226–236 Walmer', 6, 1],
    ['238–248 Walmer', 6, 1],
  ];
  for (const [k, r] of northRows.entries()) {
    const [name, count, front] = blocks[k];
    group('城堡山联排住宅 · ' + name);
    if(k>=5){terraceRow(k-5,name);continue;}
    perimeter(r, (w, i) => {
      if (i === front) {
        const start = [242, 248, 256, 235, 237, 200, 206, 214, 226, 238][k];
        castleFront(r, i, w, name, start, front === 1 ? 2 : -2, count, 10.03);
      } else {
        if (i === 0 || i === 2) {
          const street = (i === 0 && k === 5) || (i === 2 && [2, 4, 9].includes(k));
          if (street)
            for (let j = 0; j < 3; j++)
              band(w, 0.111 + j * 3.308, 3.419 + j * 3.308, stucco, Math.round(w / 3.287), j === 1);
          else panel(0, w, 0, 0.077, 10.03, stucco);
        } else for (let f = 0; f < 3; f++) band(w, f * 3.343, (f + 1) * 3.343, stucco, count, f === 0);
      }
    });
    cap(r, 10.03, cream);
    const l = r[0][0] + (front === 1 ? 8.75 : 3.4),
      b = r[0][1],
      t = r[2][1];
    B(l, b + 0.93, 10.03, l + 6.42, t - 0.93, 12.78, chalkstone);
    B(l - 0.14, b + 0.84, 12.78, l + 6.56, t - 0.84, 13.05, cream);
    for (let y = b + 1.64; y < t - 1.44; y += 4.7) B(l + 2.94, y, 13.04, l + 4.33, y + 1.11, 13.53, lead);
  }
  apron(62, 74.65, 1768.11, 1828.41, 0.162, tar);
  B(100.09, 1768.15, 0.09, 117.33, 1822.88, 0.16, turf);
  B(101.04, 1767.9, 0.158, 102.86, 1823, 0.177, cream);
}
function bottleShop() {
  group('杜邦街 232 · LCBO');
  const [h, r] = edgeLots[356902];
  perimeter(r, (w, i) => {
    if (i === 1 || i === 2) {
      const x = i === 1 ? 6 : 0;
      panel(0, w, 0, 3.71, h, claret);
      const n = i === 1 ? 6 : 1;
      if (i === 1) {
        const a = v(...r[i]),
          u = v(...r[i + 1])
            .sub(a)
            .unit();
        connection(356902, a, Z.cross(u), w * 0.25, w / 6 - 0.681, -0.085, 0.166, stone);
      }
      for (let j = 0; j < n; j++) {
        const l = (w * j) / n + 0.34,
          b = (w * (j + 1)) / n - 0.34;
        panel(l - 0.34, l, 0, 0.44, 3.71, claret);
        panel(b, b + 0.34, 0, 0.44, 3.71, claret);
        stock(l, b, 3.71, j);
        if (j === 1) {
          door((l + b) / 2, 0.092, 0.16, b - l, 3.55, iron);
          panel(l, b, 3.824, 0.14, 3.71, lead);
          for (const u of [l, b]) B(u - 0.038, 0.078, 0.113, u + 0.038, 3.835, 3.721, claret);
          B(l, 0.082, 0.121, b, 3.84, 0.162, stone);
          B(l, 0.068, 3.68, b, 3.84, 3.729, lead);
        } else {
          lights(l, b, 0.44, 3.71, 3, iron, 0, j >= 2 && j <= 4 ? 2.89 : 1.11);
          panel(l, b, 0, 0.11, 0.44, claret);
        }
        panel(l - 0.34, l, 0, 0.11, 0.44, claret);
        panel(b, b + 0.34, 0, 0.11, 0.44, claret);
        B(l - 0.19, -0.303, 3.71, b + 0.19, 0.009, 3.91, stone);
      }
      B(0, -0.53, 4.03, w, 0.09, 5.62, fern);
      if (i === 1) label('LCBO', x, -0.562, 4.29, 4.41, 0.983, chalk);
    } else panel(0, w, 0, 0.08, h, claret);
    B(0, -0.13, h - 0.67, w, 0.12, h - 0.41, stone);
  });
  cap(r, h, cream);

  B(242.51, 1596.35, h, 247.71, 1602.65, h + 1.18, concrete);
  B(242.34, 1596.21, h + 1.18, 247.83, 1602.81, h + 1.34, lead);
}
// Match the entrance axes of the measured outer blocks, including the
// diagonal walk to Davenport and the cul-de-sac behind Castle Hill.
function outerApron(id, r, i, w, h, amount) {
  const a = v(...r[i]),
    u = v(...r[(i + 1) % r.length])
      .sub(a)
      .unit(),
    k = Z.cross(u);
  if (id !== 358890) {
    connection(id, a, k, 1.2, 2.066, -0.079, 0.18, stone);
  } else {
    // The southern wing is behind 354–356 Dupont, across a private court.
    B(0.069, -3.418, 0.128, 2.431, 0.07, 0.182, stone);
    B(0.037, -3.527, 0.136, 14.737, -2.081, 0.171, concrete);
  }
  if (id === 355651) return;
  const industrial = [357486, 355652].includes(id);
  const cap = industrial ? ink : stone;
  const depth = id === 357486 ? 0.66 : 0.957;
  B(-0.044, -depth, 2.739, 2.484, 0.084, 2.888, cap);
  B(0.103, -depth + 0.051, 2.701, 2.277, -depth + 0.143, 2.761, cream);
  for (const x of [0.174, 2.226]) rod(v(x, -depth + 0.067, 2.831), v(x, 0.007, 3.273), 0.023, iron, 5);
  for (let j = 0; j <= amount; j++) {
    const x = 2.4 + ((w - 2.4) * j) / amount;
    if (industrial) {
      B(x - 0.127, -0.142, 0.151, x + 0.127, 0.147, h - 0.122, claret);
      B(x - 0.163, -0.17, 0.153, x + 0.163, 0.163, 0.447, stone);
    } else if (id === 358493) {
      B(x - 0.082, -0.106, 0.145, x + 0.082, 0.092, h - 0.114, cutStone);
      for (const z of [0.271, h - 0.271]) B(x - 0.13, -0.16, z, x + 0.13, 0.135, z + 0.126, cream);
    }
    if (j === amount) break;
    const end = 2.4 + ((w - 2.4) * (j + 1)) / amount;
    const l = x + 0.341,
      b = end - 0.341;
    B(l, -0.139, 0.398, b, 0.144, 0.542, sill);
    if (!industrial)
      for (const x of [l + 0.174, b - 0.174]) B(x - 0.044, -0.154, 0.116, x + 0.044, 0.078, 0.411, cutStone);
  }
  if ([358493, 358502, 355652].includes(id)) {
    for (let j = 0; j < amount; j++) {
      if ((id === 358493 && j === 2) || (id === 355652 && j > 2)) continue;
      const l = 2.4 + ((w - 2.4) * j) / amount + 0.362,
        b = 2.4 + ((w - 2.4) * (j + 1)) / amount - 0.362;
      B(l, -1.404, 0.129, b, -0.257, 0.331, stone);
      B(l + 0.046, -1.357, 0.329, b - 0.046, -0.319, 0.363, soil);
      if(id===358502){
        const layout=[
          [[.229,.684,species.Hosta,.813],[.694,1.054,species.Spirea,1.114]],
          [[.164,.903,species.Sedge,.664],[.422,.619,species.Lily,.836],[.61,1.026,species.Violet,.581],[.811,.837,species.Hosta,.81]],
          [[.197,1.039,species.Box,.876],[.566,.762,species.Hydrangea,1.153],[.77,1.084,species.Sedge,.669]]
        ][j];
        for(const [fraction,d,type,size]of layout){
          const p=a.add(u.scale(l+fraction*(b-l))).sub(k.scale(d));
          shrub(p.x,p.y,type,size,size,.359,fraction*4.75);
        }
        continue;
      }
      const n = Math.max(1, Math.round((b - l) / 1.048));
      for (let q = 0; q < n; q++) {
        const p = a.add(u.scale(l + ((q + 0.5) * (b - l)) / n)).sub(k.scale(0.911));
        shrub(p.x, p.y, id === 358502 ? species.Yew : species.Box, 0.941, 0.969, 0.35, 0.729 * q);
      }
    }
  }
}
function perimeterBlocks() {
  for (const [id, name, m, n, main, amount] of [
    [357486, '310 Dupont', claret, 3, 0, 4],
    [358890, '344 Dupont', stone, 4, 1, 6],
    [358480, '500 Macpherson', clay, 2, 1, 6],
    [358493, '239–251 Walmer', chalkstone, 3, 0, 7],
    [355652, '250 Madison', ochre, 2, 3, 5],
    [355651, '271 Spadina', sandBrick, 5, 3, 7],
    [358491, '537–551 Davenport', stone, 3, 7, 9],
    [358502, '264–270 Spadina / 519–535 Davenport', chalkstone, 3, 20, 3],
  ]) {
    const [h, r] = edgeLots[id];
    group('杜邦街外围 · ' + name);
    northReturnBeds(id);
    if(id===358491)davenportGarage(northGarage);
    perimeter(r, (w, i) => {
      if (w < 2.42) {
        panel(0, w, 0, 0.07, h, m);
        return;
      }
      const front = i === main;
      if(id===358491&&i===1){davenportReturn(w,h);return;}
      if (id === 358491 && (front || i === 5)) {
        davenport(r, i, w, h);
        return;
      }
      if (i === 0 && id === 358480) {
        schoolReturn(w, h, m);
        return;
      }
      if (front && id === 358480) {
        const o = v(...r[i]),
          u = v(...r[(i + 1) % r.length])
            .sub(o)
            .unit();
        connection(id, o, Z.cross(u), 1.2, 2.066, -0.079, 0.18, stone);
        school(w, h, m);
        return;
      }
      if (front) outerApron(id, r, i, w, h, amount);
      for (let k = 0; k < n; k++) {
        const z = (h * k) / n,
          t = (h * (k + 1)) / n;
        if (front && k === 0) {
          if (id === 355651) {
            officeGround(w, t);
            B(0, -0.113, t - 0.184, w, 0.086, t, cream);
            continue;
          }
          if (id !== 358502) returnWork(id, w, t, amount);
          if (id === 358502) {
            room(0.075, 2.325, 2.64, 3.394, m);
            screen(0.075, 2.325, 2.64, 3, 1, iron, 0.128, 0.29);
            panel(0, 2.4, 0, 2.636, t, m);
            for (const x of [0.069, 2.331]) {
              B(x - 0.069, -0.132, 0.14, x + 0.069, 0.233, 2.762, cutStone);
              B(x - 0.069, -0.195, 1.73, x + 0.069, -0.129, 2.197, lamp);
            }
            B(0.29, 3.016, 0.201, 2.109, 3.266, 2.409, oak);
            for (let row = 0; row < 5; row++)
              for (let col = 0; col < 4; col++) {
                const u = 0.418 + col * 0.378,
                  z = 0.73 + row * 0.26;
                B(u, 2.919, z, u + 0.358, 3.047, z + 0.237, zinc);
                panel(u + 0.072, u + 0.298, 2.913, z + 0.132, z + 0.187, ink);
              }
            B(-0.017, -0.193, 2.466, 2.41, 0.028, 2.742, lead);
            label('264', 1.2, -0.213, 2.51, 0.529, 0.176, cream);
          } else entrance(2.4, 0.15, t, m, name.split(' ')[0].split('–')[0]);
          const a = 2.4;
          for (let j = 0; j < amount; j++)
            lightwell(
              a + ((w - a) * j) / amount,
              a + ((w - a) * (j + 1)) / amount,
              0,
              t,
              m,
              ((w - a) * 0.72) / amount,
              0.55,
              t - 0.51,
              ink,
              2,
              0,
            );
          if(id===358502)for(let j=0;j<amount;j++)
            cornerRoom(a+(w-a)*j/amount,a+(w-a)*(j+1)/amount,t,j);
        } else if (id === 358502 && k === 0 && i >= 21 && i <= 26) {
          const n = Math.max(1, Math.round(w / 3.54));
          for (let j = 0; j < n; j++) {
            const l = (w * j) / n,
              u = l + w / n;
            const room=['NBT','HSL','BTL','SLR','TNR','LRN'][i-21][j%3];
            const dep=Math.min((u-l)*.57,({N:1.73,H:1.351,B:1.86,T:1.663,S:1.48,L:1.311,R:1.391})[room]);
            lightwell(l, u, 0, t, m, (u - l) * 0.684, 0.693, t - 0.532, ink, 3, 2,dep);
            if(dep>=1.17)furnish(room,l+(u-l)*.158,u-(u-l)*.158,0,.693,t-.532,dep);
            B(l, -0.214, 0.122, u, 0.074, 0.498, cutStone);
            B(l, -0.238, 0.491, u, 0.094, 0.558, stone);
            B(l, -0.172, t - 0.387, u, 0.053, t - 0.245, stone);
            B(l, -0.19, 0.431, l + 0.182, 0.087, t - 0.367, cutStone);
          }
        } else if (id === 357486 && k === 2) {
          lights(0, w, z, t - 0.22, Math.ceil(w / 1.45), ink);
          panel(0, w, 0, t - 0.22, t, lead);
        } else band(w, z, t, m, front ? amount : Math.max(1, Math.round(w / 4.28)), front || id === 355651);
        if(front && k>0 && (id===355651 || id===358502))
          for(let j=0;j<amount;j++)offices(id,w,k,j,amount,z,t);
        if (front || id === 358502) B(0, -0.113, t - 0.184, w, 0.086, t, cream);
      }
    });
    cap(r, h, stone);
    if (id === 358480) {
      for (const [x, y, u, t] of [
        [-55.431, 1709.923, -54.044, 1711.224],
        [-44.447, 1711.245, -42.876, 1712.947],
      ]) {
        B(x, y, h - 0.143, u, t, h + 2.275, clay);
        B(x - 0.062, y - 0.064, h + 2.259, u + 0.056, t + 0.052, h + 2.388, stone);
        B(x + 0.122, y + 0.128, h + 2.375, u - 0.172, t - 0.137, h + 2.407, ink);
      }
      B(-57.281, 1704.376, h, -41.185, 1704.567, h + 0.289, clay);
      B(-57.315, 1704.302, h + 0.272, -41.086, 1704.609, h + 0.349, concrete);
    }
    if (id === 355651) {
      const [towerHeight, lift] = edgeLots[358478];
      perimeter(lift, (w) => panel(0, w, 0, 18.24, towerHeight, concrete));
      plate(lift, towerHeight, ash);
      B(146.55, 1831.04, 22.4, 156.14, 1841.23, 22.59, stone);
    }
  }
}
export function dupontEdges() {
  tower();
  for (const site of houses) home(site);
  archives();
  rows();
  perimeterBlocks();
  bottleShop();
  escarpment();
  westCorner();
  macphersonCourt();
  huronCourt();
  davenportEast();
  davenportHill(); walmerHill(); huronBacks(); parkFronts();
  macphersonWest();
  davenportShops();
  group('杜邦街外围 · 97 Kendal');
  kendal97(edgeLots[357797][1]);
}
export function edgeTrees(grove) {
  ridgeTrees(grove);
  bankTrees(grove); parkTrees(grove);
  const trees = [
    [16.68, 1466.2, Elm],
    [17.05, 1477, Linden],
    [17.85, 1488, Oak],
    [17.39, 1498.235, Plane],
    [-26.7, 1481, Norway],
    [-23.72, 1498, Elm],
    [232.27, 1465, Sugar],
    [229.89, 1486, Oak],
    [232.4, 1505.27, Linden],
    [230.39, 1518, Elm],
    [231.58, 1536, Plane],
    [230.83, 1554, Oak],
    [-143.23, 1592.92, Elm],
    [-135.814, 1596.386, Oak],
    [-125.62, 1589.77, Linden],
    [-118.51, 1589.657, Norway],
    [-130.621, 1536.538, Elm],
    [-126.289, 1533.291, Sugar],
    [-117.677, 1535.508, Norway],
    [-109, 1591, Elm],
    [-94.1, 1593, Oak],
    [-80, 1594, Linden],
    [-85.45, 1534.42, Plane],
    [-76.79, 1542.8, Linden],
    [-76.28, 1536.91, Norway],
    [-59, 1538, Elm],
    [-51.9, 1554, Oak],
    [-45.7, 1555, Linden],
    [-35.5, 1538, Norway],
    [-27.5, 1541, Oak],
    [-17.4, 1534, Elm],
    [-10, 1518, Sugar],
    [-4.2, 1561, Norway],
    [17.91, 1559.7, Plane],
    [17.41, 1546, Oak],
    [16.67, 1531, Elm],
    [18.25, 1516, Linden],
    [21.1, 1615, Sugar],
    [26.46, 1612, Oak],
    [31.7, 1618, Norway],
    [33.3, 1766, Plane],
    [34.2, 1778, Elm],
    [34.5, 1792, Sugar],
    [35.8, 1810, Norway],
    [107.9, 1767, Oak],
    [111.6, 1777, Elm],
    [107.8, 1785, Plane],
    [108, 1797, Sugar],
    [108, 1810, Linden],
    [107, 1824, Elm],
    [105.9, 1836, Norway],
    [111.8, 1846, Plane],
    [102.6, 1854, Oak],
    [116.25, 1852, Sugar],
    [136.1, 1754, Plane],
    [135.6, 1769, Sugar],
    [136.1, 1778, Elm],
    [136.9, 1790, Linden],
    [136.1, 1802, Norway],
    [137, 1810, Plane],
    [149.5, 1812, Oak],
    [133.62, 1822, Elm],
    [135.5, 1850, Birch],
    // Davenport at the escarpment and the side garden at Louf.
    // Shift crowns off the street to trunk locations on the lot side.
    [134.039, 1863.486, Linden],
    [153.127, 1883.954, Elm],
    [170.313, 1884.981, Linden],
    [185.979, 1868.814, Norway],
    [214.346, 1869.636, Sugar],
    [215.719, 1856.712, Norway],
    [200.779, 1852.058, Birch],
    [187.164, 1852.746, Plane],
    [175.439, 1849.444, Oak],
    // 2025 orthophotograph along Macpherson and between the south
    // court of the lofts and the row at 361–365 Madison.
    [230.386, 1705.881, Elm],
    [230.812, 1719.448, Linden],
    [231.021, 1729.568, Plane],
    [230.288, 1746.395, Elm],
    [231.224, 1774.918, Oak],
    [239.884, 1745.204, Elm],
    [246.44, 1743.122, Linden],
    [250.439, 1742.654, Elm],
    [261.073, 1751.615, Oak],
    [263.618, 1762.177, Norway],
    [265.512, 1768.02, Elm],
    [253.113, 1699.51, Plane],
    [261.49, 1699.881, Linden],
    [284.634, 1699.3, Elm],
    [298.015, 1699.273, Oak],
    [-62.322, 1709.971, Elm],
    [-62.627, 1717.438, Linden],
    [-62.137, 1728.211, Elm],
    // The crown straddles the walk. Keep the trunk outside its north edge.
    [-75.851, 1740.621, Elm],
    [-75.577, 1748.388, Linden],
    [-61.207, 1762.126, Oak],
    [-23.173, 1752.221, Elm],
    [-37.099, 1761.023, Plane],
    [-44.684, 1699.528, Elm],
    // Crown centres in the 2025 orthophoto near the Brunswick T.
    [-177.137, 1541.64, Elm],
    [-178.532, 1534.182, Norway],
    [-158.908, 1537.612, Sugar],
    [-158.277, 1530.289, Oak],
    [-181.597, 1596.022, Elm],
    [-215.383, 1566.325, Plane],
    [-262.16, 1566.44, Oak],
    [-237.71, 1543.87, Elm],
    [-234.07, 1544.89, Norway],
    [-177.665, 1526.807, Elm],
    [-179.052, 1500.523, Sugar],
    [-156.542, 1526.31, Oak],
    [-158.221, 1504.941, Norway],
    [-179.098, 1493.535, Elm],
    [-158.284, 1481.694, Plane],
    [-175.032, 1474.292, Sugar],
    [-205.162, 1496.681, Oak],
    [-196.94, 1468.901, Norway],
    [-226.24, 1486.721, Elm],
    [-214.16, 1589.796, Plane],
    [-219.941, 1599.761, Norway],
    [-202.24, 1522.461, Oak],
    [311.763, 1552.442, Linden],
    [312.435, 1546.968, Elm],
    [312.845, 1537.202, Oak],
    [312.172, 1524.833, Plane],
    [312.279, 1513.74, Oak],
    [312.42, 1503.16, Plane],
    [310.29, 1492.43, Norway],
    [312.39, 1484.32, Oak],
    [311.21, 1465.76, Elm],
    [329.97, 1497.38, Plane],
    [330.89, 1484.72, Linden],
    [330.71, 1471.53, Elm],
    [329.281, 1547.247, Norway],
    [330.194, 1541.957, Oak],
    [330.328, 1522.313, Elm],
    [329.467, 1511.287, Linden],
    [344.387, 1530.835, Oak],
    [350.622, 1525.89, Elm],
    // Keep the rear access and marked stalls clear at Huron.
    [357.72, 1543.36, Plane],
    [357.48, 1563.51, Sugar],
    [331.137, 1618.76, Linden],
    [340.292, 1618.31, Oak],
    [363.91, 1618.92, Plane],
    [371.177, 1587.622, Norway],
    [375.697, 1560.651, Oak],
    [382.315, 1563.061, Linden],
    [388.27, 1587.151, Plane],
    [402.866, 1564.432, Norway],
    [416.71, 1585.624, Elm],
  ];
  const existing = grove.placements.filter((t) => t.origin.y > 1450 && t.origin.x < 260);
  for (const [x, y, id] of trees) {
    if (existing.some((t) => Math.hypot(t.origin.x - x, t.origin.y - y) < 2.7)) continue;
    const scale = y > 1730 ? 1.03 : 0.88;
    grove.placements.push(
      new Tree(id, v(x, y, 0.11), (x * 0.23 + y * 0.35) % 6.28, scale, scale * 0.95, 31, true),
    );
  }
}
