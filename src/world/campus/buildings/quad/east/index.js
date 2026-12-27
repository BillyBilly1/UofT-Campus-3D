import { centralYMCA } from './ymca.js';
import { gardenRooms } from './garden-rooms.js';
import { fireHall } from './fire-314.js';
import { centuryPlaza } from './century.js';
import { operaPlace } from './opera-place.js';
import { startEast, assemble } from './assembly.js';
import { bayClubAndAllegro } from './bay-club.js';
export function buildEast() {
  startEast();
  bayClubAndAllegro();
  operaPlace();
  centuryPlaza();
  fireHall();
  centralYMCA();
  gardenRooms();
}
export function surveyWall(a,b,z,h,family,fidelity,oid,frontage) {return false;}
export function contextWall(f,id,i,base,height,seed) {return false;}
export function contextRoof(p,site,cityscapeRoof) {return false;}
export function finishEast(grove) {
  assemble(grove);
}
