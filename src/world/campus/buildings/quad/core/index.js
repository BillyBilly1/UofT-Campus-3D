import { academicTower } from './wood-tower.js';
import { workYard } from './devonshire-site.js';
import { goldring } from './goldring.js';
import { expansion } from './academic.js';
import { beginFittings, install } from './fittings.js';
import { lanes } from './lanes.js';
import { bronfman, gardenTrees } from './bronfman.js';
import { baileyHouse } from './bailey.js';
import { harrisHouse } from './harris.js';
import { coreSurveyRoof } from './mask.js';
import { macarthur } from './macarthur.js';
export function buildCore() {
  beginFittings();
  macarthur(); baileyHouse(); harrisHouse(); bronfman(); expansion(); lanes();
  goldring(); academicTower(); workYard();
}
export function finishCore(grove){install(grove); gardenTrees(grove);}
export function surveyWall(a,b,z,h,family,fidelity,oid,frontage) {return coreSurveyRoof(oid);}
export function contextWall(f,id,i,base,height,seed) {return false;}
export function contextRoof(p,site,cityscapeRoof) {return false;}
