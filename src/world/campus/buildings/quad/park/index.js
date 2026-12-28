import { officeOrders } from './bay-office.js';
import { plant56Orders } from './bay-office-roof.js';
import { gardenOrders } from './bay-steps.js';
import { placeCourtOrders } from './place-court.js';
import { placeRoofOrders } from './place-roof.js';
import { legislatureOrders } from '../../legislature/end-carving.js';
import { fergusonOrders } from './ferguson-plant.js';
import { whitneyOrders } from './whitney-stone.js';
import { gardenSeats } from './mac-gardens.js';
import { portalOrders } from './ferguson-lawn.js';
import { courtSeats } from './hearst-court.js';
import { hearstOrders } from './hearst.js';
import { macOrders } from './mac-rails.js';
import { bayYard } from './grosvenor-yard.js';
import { southOrders } from './frost-forecourt.js';
import { frostOrders } from './frost-court.js';
import { buranoOrders } from './burano.js';
import { atHospital, hospitalOrders } from './womens.js';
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
  officeOrders();
  plant56Orders();
  gardenOrders();
  placeCourtOrders();
  placeRoofOrders();
  legislatureOrders();
  whitneyOrders();
  macOrders();
  hearstOrders();
  courtSeats();
  gardenSeats();
  fergusonOrders();
  portalOrders();
  frostOrders();
  southOrders();
  buranoOrders();
  hospitalOrders();
  bayYard();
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
export function contextWall(f,id,i,base,height,seed) { return atSRIC(id)||atHospital(id); }
export function contextRoof(p,site,cityscapeRoof) { return atSRIC(p.id)||atHospital(p.id); }
export { finishPark } from './plantings.js';
