import {yardEdges} from './annex-yards.js';
import { madison } from './madison.js';
import { foundations } from './ground.js';
import { group } from '../../../engine/geometry/context.js';
import { parcels } from './plan.js';
import { elevations } from './elevations.js';
import { residence } from './houses.js';
import { historic } from './heritage.js';
import { modern } from './modern.js';
import { gardens } from './gardens.js';
export { annexTrees } from './gardens.js';

export function spadinaNorth(selection = '') {
  for (const row of parcels) {
    const [id, , name, p] = row;
    const label = 'Annex / ' + name + ' · ' + id;
    if (selection && selection !== label) continue;
    group(label);
    if (elevations[id] || madison[id]) residence(row);
    else if (historic[id]) historic[id](p);
    else modern(row);
    yardEdges(id);
  }
  foundations(selection);
  const court = 'Annex / 19 Spadina Road and neighbourhood gardens';
  if (!selection || selection === court) {
    group(court);
    gardens();
  }
}
export { spadinaNorth as previewSelection };
