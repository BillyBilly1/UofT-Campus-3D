import { masseyTrees } from '../../park-west/massey-deck.js';
import { innisTrees } from '../../robarts/innis-quad.js';
import { planetarium } from './planetarium.js';
import { transitHouse } from './transit.js';
import { residenceTower } from './residence-tower.js';
import { collegePodium } from './residence-podium.js';
import { residenceHall } from './residence-hall.js';
import { residenceGrounds, residenceTrees } from './residence-grounds.js';
import { academicTower } from './wood-tower.js';
import { workYard } from './devonshire-site.js';
import { goldring } from './goldring.js';
import { expansion } from './academic.js';
import { install } from './fittings.js';
import { lanes } from './lanes.js';
import { bronfman, gardenTrees } from './bronfman.js';
import { baileyHouse } from './bailey.js';
import { harrisHouse } from './harris.js';
import { coreSurveyRoof } from './mask.js';
import { macarthur } from './macarthur.js';
export function buildCore() {
  macarthur(); baileyHouse(); harrisHouse(); bronfman(); expansion(); lanes();
  transitHouse();planetarium();
  goldring(); academicTower(); workYard();
  collegePodium(); residenceTower(); residenceHall(); residenceGrounds();
}
export function finishCore(grove){install(grove); gardenTrees(grove); residenceTrees(grove); innisTrees(grove); masseyTrees(grove);}
export function surveyWall(a,b,z,h,family,fidelity,oid,frontage) {return coreSurveyRoof(oid);}
export function contextWall(f,id,i,base,height,seed) {return false;}
export function contextRoof(p,site,cityscapeRoof) {return false;}
