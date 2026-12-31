// The common district subgrade is below the roadway. These blocks meet
// the curb slab underneath its outside edge and leave the asphalt open.
import { M, B, v, quad, group, rod, stone, cream, bronze } from '../buildings/axis-north/fabric.js';
import { verge } from '../spadina-north/ground.js';
import { turf } from './details.js';
import { northRoads, sectionAt } from '../../../simulation/spadina.js';
const creamPave = new M(0xb2a794, 0.0214),
  greyPave = new M(0x9a9387, 0.0214),
  pinkPave = new M(0xad8a77, 0.0214),
  laneway = new M(0x877c6b, 0.0213),
  weeds = new M(0x757841, 0.0217);
const road = Object.fromEntries(northRoads.map((r) => [r.name, r]));
const edge = (way, s, t) => {
  if (typeof way === 'number') return way;
  const [c, r, w] = sectionAt(road[way], t);
  return c + s * (r + w * 0.59);
};
function site(l, b, r, t, m) {
  const middle = (edge(b, 1, 124) + edge(t, -1, 124)) * 0.5;
  const x0 = edge(l, 1, middle),
    x1 = edge(r, -1, middle);
  const breaks = [x0, x1];
  for (const row of [b, t])
    if (road[row]) for (const [x] of road[row].points) if (x > x0 + 0.5 && x < x1 - 0.5) breaks.push(x);
  for (let x = x0 + 28; x < x1 - 8; x += 28) if (breaks.every((v) => Math.abs(v - x) > 2)) breaks.push(x);
  breaks.sort((a, b) => a - b);
  const cuts = [0, 1];
  for (const col of [l, r])
    if (road[col]) {
      const dy = edge(t, -1, 124) - edge(b, 1, 124);
      for (const [y] of road[col].points) {
        const f = (y - edge(b, 1, 124)) / dy;
        if (f > 0.02 && f < 0.98 && cuts.every((a) => Math.abs(f - a) > 0.004)) cuts.push(f);
      }
    }
  const pitch = t === 'Davenport Rd' ? 0.18 : 0.31;
  for (let h = pitch - 0.005; h < 1; h += pitch) if (cuts.every((v) => Math.abs(h - v) > 0.038)) cuts.push(h);
  cuts.sort((a, b) => a - b);
  const at = (x, g) => {
    const u = (x - x0) / (x1 - x0);
    let v0 = 0;
    for (let k = 0; k < 3; k++) {
      v0 = edge(b, 1, x) * (1 - g) + edge(t, -1, x) * g;
      x = edge(l, 1, v0) * (1 - u) + edge(r, -1, v0) * u;
    }
    return [x,v0];
  };
  for (let i = 1; i < breaks.length; i++)
    for (let j = 1; j < cuts.length; j++)
      verge([
        at(breaks[i - 1], cuts[j - 1]),
        at(breaks[i], cuts[j - 1]),
        at(breaks[i], cuts[j]),
        at(breaks[i - 1], cuts[j]),
      ], 0.128, m,
      );
}
function arcPlaza() {
  group('地铁入口石铺广场 · Dupont entrance courts');
  const pads = [
    [95.28, 1586.32, 114.4, 1604.12],
    [134.32, 1550.28, 156.39, 1565.927],
  ];
  for (const [l, b, r, t] of pads) {
    const n = Math.ceil((r - l) / 2.055),
      k = Math.ceil((t - b) / 1.87);
    B(l, b, 0.112, r, t, 0.151, greyPave);
    for (let i = 0; i < n; i++)
      for (let j = 0; j < k; j++) {
        const x = l + ((r - l) * i) / n,
          y = b + ((t - b) * j) / k;
        const w = (r - l) / n - 0.021,
          h = (t - b) / k - 0.021;
        quad(
          v(x, y, 0.159),
          v(x + w, y, 0.159),
          v(x + w, y + h, 0.159),
          v(x, y + h, 0.159),
          j === 1 || j === k - 2 || i === 1 || i === n - 2 ? pinkPave : creamPave,
        );
      }
  }
  // Pavement datum of the former expressway proposal near the west vault.
  rod(v(111.97, 1597.17, 0.158), v(111.97, 1597.17, 0.179), 1.28, cream, 32);
  rod(v(111.97, 1597.17, 0.179), v(111.97, 1597.17, 0.186), 0.96, bronze, 32);
  rod(v(111.97, 1597.17, 0.186), v(111.97, 1597.17, 0.189), 0.886, stone, 32);
  for (let j = 0; j < 5; j++)
    B(111.45, 1596.93 + j * 0.092, 0.189, 112.47, 1596.96 + j * 0.092, 0.193, bronze);
}
export function sites() {
  group('杜邦住宅宅地 · Annex lots south of Dupont');
  site(-17, 1459.1, 'Walmer Rd', 'Dupont St', turf);
  site('Walmer Rd', 1459.1, 'Spadina Rd', 'Dupont St', turf);
  site('Spadina Rd', 1459.1, 'Madison Ave', 'Dupont St', turf);
  site('Madison Ave', 1459.1, 265, 'Dupont St', turf);
  group('杜邦站街坊 · Dupont and rail lands');
  for (const [l, r] of [
    [-17, 'Spadina Rd'],
    ['Spadina Rd', 265],
  ]) {
    site(l, 'Dupont St', r, 1626.28, laneway);
    site(l, 1657.77, r, 'MacPherson Ave', weeds);
  }
  group('麦克弗森大道庭院 · Macpherson lots');
  site(-204, 1657.76, -67.96, 1679.125, weeds);
  site(-67.96, 1657.76, -17, 'MacPherson Ave', weeds);
  site(265, 1657.76, 325, 'MacPherson Ave', weeds);
  site(-17, 'MacPherson Ave', 'Walmer Rd N', 'Davenport Rd', turf);
  site('Walmer Rd N', 'MacPherson Ave', 'Spadina Rd', 'Davenport Rd', turf);
  site('Spadina Rd', 'MacPherson Ave', 'Madison Ave N', 1776, turf);
  site('Madison Ave N', 'MacPherson Ave', 265, 1776, turf);
  site('Kendal Ave Campus', 'MacPherson Ave', -17, 'Davenport Rd', turf);
  site(-204, 'Bridgman Ave', 'Kendal Ave Campus', 'Davenport Rd', turf);
  site(-204, 1678.9, 'Kendal Ave Campus', 'Bridgman Ave', weeds);
  site(265, 'MacPherson Ave', 325, 1776, turf);
  site('Madison Ave N', 1776, 325, 1816, turf);
  group('杜邦街铺前路面 · Dupont retail forecourts');
  // Paved thresholds along the northwest retail strip.
  B(16.89, 1586.68, 0.111, 95.23, 1594.31, 0.148, greyPave);
  B(134.21, 1586.19, 0.11, 234.04, 1592.01, 0.149, greyPave);
  B(113.62, 1595.62, 0.11, 115.26, 1626.86, 0.151, creamPave);
  B(133.91, 1590.15, 0.108, 134.882, 1625.1, 0.151, greyPave);
  arcPlaza();
}

export { sites as previewSelection };
