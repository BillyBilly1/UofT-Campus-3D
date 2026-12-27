import { sric, atSRIC } from './sric.js';
import { openOrders } from './manufactured.js';
import { banting } from './banting.js';
import { surreySite } from './surrey-site.js';
import { surreyPlace } from './surrey-place.js';
import { zion } from './zion.js';
import { soundpost } from './soundpost.js';
import { grenville85 } from './grenville85.js';
import { collegeFittings } from './college-fittings.js';
import { physicians } from './physicians.js';
import { bay800 } from "./bay800.js";

import { collegeGround } from './college-ground.js';

export function buildPark() {
  openOrders();
  collegeGround();
  collegeFittings();
  bay800();
  physicians();
  grenville85();
  soundpost();
  zion();
  sric();
  banting();
  surreySite();
  surreyPlace();
}
export function surveyWall(a,b,z,h,family,fidelity,oid,frontage) {return false;}
export function contextWall(f,id,i,base,height,seed) { return atSRIC(id); }
export function contextRoof(p,site,cityscapeRoof) { return atSRIC(p.id); }
export { finishPark } from './plantings.js';
