import { rings as returns } from '../src/world/campus/buildings/yonge-returns/plan.js';
import { ramsdenLots } from '../src/world/campus/buildings/yonge-north/ramsden-lots.js';
import {
  east,
  west,
  northOutline,
  high,
  crescent,
  highOutline,
} from '../src/world/campus/buildings/yonge-north/parcels.js';
import { houses, scrivener, james } from '../src/world/campus/buildings/yonge-north/gardens.js';
import {
  temple,
  library,
  station,
  shed,
  northTTC,
  pumps,
} from '../src/world/campus/buildings/yonge-north/plan.js';
import { rings as m, rect } from '../src/world/campus/buildings/yonge-mid/plan.js';
import { rings as p } from '../src/world/campus/buildings/yonge-park/plan.js';
import { blocks } from '../src/world/campus/buildings/yonge-college/plan.js';
import { lowMcGill } from '../src/world/campus/buildings/yonge-college/parks.js';
import { rings as s } from '../src/world/campus/buildings/yonge-square/plan.js';
const n = [
  ...west.concat(east).map(northOutline),
  ...houses.map(([, a, b, x, r]) => rect(x, Math.min(a, b), r, Math.max(a, b))),
  ...scrivener,
  james,
  ...high.filter((a) => !a[7]).map(([id, x, y, r, t]) => highOutline(id, x, y, r, t)),
  rect(crescent[0][0], 1415.47, crescent[1][1], 1424.16),
  temple,
  library,
  station,
  shed,
  northTTC,
  ...pumps.map((a) => rect(...a)),
  rect(1566.14, 960.93, 1653.12, 1049.2),
];
console.log(
  JSON.stringify({
    returns,
    north: [...n, ...ramsdenLots.map((row) => row[2])],
    mid: m.filter((a, i) => ![219, 220].includes(i)),
    park: p.slice(0, 4),
    college: [...Object.values(blocks), ...lowMcGill],
    square: s.slice(0, 43).filter((r, i) => i !== 41),
  }),
);
