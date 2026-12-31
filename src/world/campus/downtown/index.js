import { gardenTrees } from './blocks/rogers-garden.js';
import { hydroTrees } from './blocks/hydro.js';
import { hotelTrees } from './blocks/sheraton.js';
import { blocks } from './blocks/index.js';
import { paving } from './streets/pavement.js';
import { markings } from './streets/marks.js';
import { rails } from './streets/rail.js';
import { furniture } from './streets/furniture.js';
import { treePits,streetTrees } from './streets/trees.js';
import { west,westTrees } from './west/index.js';
import { east,eastTrees } from './east/index.js';

export function downtown(){
  paving();
  markings();
  rails();
  furniture();
  treePits();
  west();
  east();
  blocks();
}
export function downtownTrees(grove){
  streetTrees(grove);
  westTrees(grove);
  eastTrees(grove);
  hotelTrees(grove);
  hydroTrees(grove);
  gardenTrees(grove);
}
