// Additional street, side and aisle views. Index by source CSV line,
// not by tenant name (some storefronts have no verified public label).
import fs from 'node:fs';
import { blocks, booths } from '../src/world/campus/buildings/yonge-college/plan.js';

export async function shopViews(snap) {
  // The four fields read here are numbers or simple unquoted identifiers.
  const rows = fs.readFileSync('docs/yonge-college-units.csv', 'utf8').trim().split('\n').slice(1);
  let count = 0;
  async function take(k, x, y, yaw, dist = 7, pitch = 8) {
    const r = (yaw * Math.PI) / 180,
      c = Math.cos(r),
      s = Math.sin(r),
      probes = [];
    for (const d of [dist, dist * 0.81, dist * 1.2, dist * 0.53, dist * 1.33, dist * 1.65]) {
      for (const u of [0, 0.41, -0.41, 1, -1, 1.76, -1.76, 3.1, -3.1, 5, -5, 8, -8]) {
        probes.push([x - c * d - s * u, y - s * d + c * u, yaw - (Math.atan2(u, d) * 180) / Math.PI, pitch]);
      }
    }
    await snap(k, k, probes);
    count++;
  }
  // Parameterise the same counterclockwise edges as the building meshes.
  function corner(id, e, offset, dist, pitch) {
    const p = blocks[id],
      [x, y] = p[e],
      [a, b] = p[(e + 1) % p.length],
      len = Math.hypot(a - x, b - y);
    const t = (offset < 0 ? len + offset : offset) / len;
    return [x + (a - x) * t, y + (b - y) * t, (Math.atan2(a - x, y - b) * 180) / Math.PI, dist, pitch];
  }
  const lateral = [
    corner('ellington', 5, 9.41),
    corner('ellington', 5, 2.93),
    corner('office', 3, 5.305),
    corner('walton', 0, -3, 4.8),
    corner('walton', 0, -8.5, 4.8),
    corner('salad', 2, -4.7, 6),
    corner('books', 2, 5.78, 7.9),
    corner('bmv', 0, 6.61),
    corner('bmv', 0, 15.84),
    corner('slc', 0, 6.03, 9.6, 14),
    corner('slc', 2, 15.31, 9.9, 11),
  ];
  if (!process.env.YONGE_CORNERS) {
    let base = 0,
      previous = '';
    for (const [i, line] of rows.entries()) {
      const k = 'C' + String(i + 2).padStart(3, '0');
      const [, side, id, width] = line.split(',');
      if (i < 60) {
        if (previous !== id) base = 0;
        const edge = side === 'W' ? 1 : ['bbq', 'spirit', 'shaw', 'pita'].includes(id) ? 3 : 0;
        const w = Number(width);
        await take(k, ...corner(id, edge, base + w / 2, Math.min(9.6, 4.6 + w * 0.35), 10));
        base += w;
        previous = id;
      } else if (i < 71) await take(k, ...lateral[i - 60]);
      else if (id === 'market') {
        const [x, y, w] = booths[i - 71],
          north = y > -885;
        await take(k, x + w / 2, y - (north ? 4.47 : 0), north ? 90 : -90, 4.34, 8);
      } else if (id === 'montreal') await take(k, ...corner(id, 1, 3.92, 10.2, 15));
      else if (id === 'shawarma') await take(k, ...corner(id, 1, 5.15, 4.4));
      else throw Error(line);
    }
    const park = [
      [1551, -419.5, 180],
      [1551, -441, 180],
      [1551, -442, 180, 15, 31],
      [1546, -413.8, -90, 11, 17],
      [1551, -452.65, 180],
      [1551, -461.48, 180],
      [1551.9, -481.4, 180],
      [1552.5, -501.8, 180, 11],
      [1552.8, -540.18, 180, 12],
      [1553.1, -558.7, 180],
      [1552.4, -524.5, 180, 10],
      [1553.15, -655.27, 135, 14, 17],
      [1556, -640.16, 180, 11.6],
      [1555.42, -614.94, 180, 10.3],
      [1548.16, -594.5, -90, 6.9],
      [1534.23, -594.4, -90, 6.9],
      [1518.2, -594.3, -90, 7.8],
      [1504.67, -594.3, -90, 7.6],
      [1555.75, -646.17, 180, 14.5, 36],
    ];
    for (const [i, t] of park.entries()) await take('K' + String(i + 2).padStart(3, '0'), ...t);
  }
  // Three-dimensional landmarks require oblique views across Victoria,
  // Queen and Dundas. Preserve the existing F series for east Yonge.
  for (const [k, x, y, yaw, pitch] of [
    ['N092', 1562.44, 1409.47, 90, 8],
    ['N093', 1567.18, 1410.11, 90, 8],
    ['YS01', 1581, -957, 180, 11],
    ['YS02', 1586.16, -1000.64, 57, 23],
    ['YS26', 1650, -1054, -90, 18],
    ['YS27', 1685, -1186, 180, 22],
    ['YS28', 1685, -1224, 180, 22],
    ['YS29', 1656, -1250, -90, 19],
    ['YS30', 1587.93, -1004.62, -159, 14],
    ['YS31', 1591, -1243, 159, 37],
    ['YS32', 1591.6, -1433, 154, 19],
    ['YS33', 1559, -1437, 134, 43],
    ['YS34', 1584, -1434, -132, 22],
    ['YS35', 1490, -1435, -135, 32],
    ['YS36', 1582, -1434, 24, 12],
    ['YS37', 1587, -1435, -46, 16],
    ['YS38', 1490, -1435, 161, 21],
    ['YS39', 1617, -1032, 16, 22],
    ['YS40', 1682, -977, 26, 29],
    ['YS41', 1640, -1051, -11, 23],
    ['P01', 1604.67, -1026.7, 81, 18],
  ]) {
    const probes = [];
    for (const d of [0, 1, -1, 2, -2, 3, -3, 5, -5, 8, -8])
      for (const f of [0, 1, -1, 3, -3, 5, -5, 8, -8]) probes.push([x + d, y + f, yaw, pitch]);
    await snap(k, k, probes);
    count++;
  }
  console.log('Supplementary views', count);
}
