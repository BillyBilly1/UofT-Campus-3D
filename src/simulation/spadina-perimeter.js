// Last survey strips. The former backing stopped at x = 254 and -222,
// leaving the exposed -9 mm subgrade inside the pedestrian boundary.
// Join only the bare intervals. Keep the Atkinson, Paul Lane and Soho
// courtyard foundations and let courtPanels cut the downtown decks.
import {southRoads, sectionAt} from './spadina.js';
let cached;
export function perimeterCells() {
  if (cached) return cached;
  const parts = [];
  const profile = name => southRoads.find(road => road.name === name);
  const sidewalk = (road, side) => x => {
    const [centre, half, path] = sectionAt(road, x);
    return centre + side * (half + path);
  };
  const add = (left, right, start, end) => {
    const at = (edge, x) => typeof edge === 'number' ? edge : edge(x);
    let low = [at(start, left), at(start, right)];
    const last = [at(end, left), at(end, right)];
    while (low[0] < last[0]) {
      const stop = Math.min(low[0] + 40, last[0]);
      const high = stop === last[0] ? last : [stop, stop];
      parts.push([[left,low[0]], [right,low[1]], [right,high[1]], [left,high[0]]]);
      low = high;
    }
  };
  const richmond = profile('Richmond St W'), queen = profile('Queen St W');
  add(254, 259, -687, sidewalk(richmond, -1));
  // The full-depth shop and entrance of 365 Queen in market-returns.js
  // run between the two edges of OID 137098.
  const k = .019 / 13.335;
  const shop = x => -501.092 + (x - 265.889) * k;
  add(254, 259, sidewalk(richmond, 1), x => shop(x) - 33.248 * Math.hypot(1,k));
  add(254, 259, shop, sidewalk(queen, -1));
  add(254, 259, sidewalk(queen, 1), -430.472);
  add(254, 259, -354.973, -75);
  add(-224, -222, -448, -373);
  // 170 Vanauley Walk. Stop at the south wall of OID 140670,
  // leaving the recessed ground floor and its posts in charge.
  add(-224, -222, -225, -91.7);
  add(-223.97, -222, -91.7, x => -91.68 + (x + 224.86) * .44 / 46.29);
  cached = parts;
  return parts;
}

export function perimeterHeight(x,y) {
  if (!(x >= 254 && x <= 259 || x >= -224 && x <= -222)) return;
  for (const [[l,b],[r,u],[,v],[,t]] of perimeterCells()) {
    if (x < l || x > r) continue;
    const f = (x-l)/(r-l);
    if (y >= b+f*(u-b) && y <= t+f*(v-t)) return .118;
  }
}
