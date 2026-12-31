import {mask} from '../../streets/axis/joins.js';
import {railFootprints} from './rail.js';

// Build once in the scenery generator. The playable grade needs none of
// these masks, which already took effect when its geometry was emitted.
export function tramMasks(){
  const pieces=[];
  railFootprints(p=>pieces.push(mask(p)));
  return pieces;
}
