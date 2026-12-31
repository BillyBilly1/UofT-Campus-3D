import { replacedBeds,sohoFloor,westOak } from './soho.js';
import { streetSurface,fabric } from './surfaces.js';

// Return the actual cast planter, not the crown bounds. Raised beds, flush
// grates, the SoHo terraces and uncovered lawn have different clearances.
export function treeBed(x,y,dbh,env){
  if(replacedBeds.some(([u,v])=>Math.hypot(u-x,v-y)<.028))return;
  const kind=x===westOak[0]?'walk':fabric(x,y);
  if(!kind || ['lawn','bed','verge'].includes(kind))return;
  const z=sohoFloor(x,y)??streetSurface(x,y);
  if(z===undefined)return;
  const r=Math.max(.115,Math.min(.49,dbh*.005+.065));
  const planter=env==='Tree Container';
  // McCaul west side by 224–226 Queen. Tree 08350887, approximate
  // outside 1.50 by 1.20 from Navona's oblique street photograph.
  const queen=planter&&x===701.198&&y===-1407.286;
  const w=queen?.562:Math.max(.671,r+.286);
  const l=queen?.715:planter?w:Math.max(.979,w+.163);
  return {z,r,w,l,t:z+(planter?.434:.025),planter,queen};
}
