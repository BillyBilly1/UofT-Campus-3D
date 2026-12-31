import {atrium} from './atrium.js';
import { northernWalk } from './precinct-north.js';
import { court } from './court.js';
import { holyTrinity } from './holy.js';
import { oldRectory } from './rectory.js';
import { scaddingHouse } from './scadding.js';
import { eaton } from './eaton.js';
export function sanctuary(){
  northernWalk();
  atrium();
  court();
  holyTrinity();
  oldRectory();
  scaddingHouse();
  eaton();
}
