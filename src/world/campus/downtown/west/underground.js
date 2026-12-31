// Below -18 cm the city walker leaves the above-ground collision index.
// Keep basement edges, rails and vehicles active at their walking level.
// The fifth well has a landing under a second one. Its walls and guard
// are selected by serviceBarrier, not a single-valued XY projection.
import {DistrictIndex} from '../../../../simulation/campus/downtown/spatial.js';
import {ramp50,parkadeSolids} from './tower50-plan.js';
import {manorSolids} from './manor-plan.js';
import {pharmacySolids} from './queen-260-plan.js';
import {settlementSolids} from './settlement-plan.js';
import {bev11Ramp,marketRamp,poolCut} from './beverley-cut.js';

const below=new DistrictIndex();
for(const ring of [
  ...parkadeSolids.slice(0,3),
  ...pharmacySolids,
  manorSolids[0],
  ...settlementSolids
])below.polygon([ring],true,.265);
const spaces=[ramp50,bev11Ramp,marketRamp,poolCut];

export function belowGradeBarrier(x,y,previous){
  // On the entry side of the cut apply the same .257 m swept radius
  // as at depth. Switching to it only after crossing -18 cm admitted
  // a thin strip at the south edge of the 11 Beverley drive.
  if(previous>2.71||x<bev11Ramp[0]-.35||x>poolCut[2]+.35||y<marketRamp[1]-.35||y>poolCut[3]+.35)return false;
  for(let i=0;i<spaces.length;i++){
    const p=spaces[i];
    if(x<p[0]-.35||y<p[1]-.35||x>p[2]+.35||y>p[3]+.35)continue;
    return below.intersects(x,y,.257);
  }
  return false;
}
