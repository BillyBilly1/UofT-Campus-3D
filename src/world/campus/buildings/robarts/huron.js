import { wolfond } from './huron-wolfond.js';
import { sigmaChi, communityGarden } from './huron-south.js';
import { gardenPair, dayCare, northPorches } from './huron-houses.js';
import { foodHall } from './huron-food.js';
import { ashHouses } from './huron-lane.js';
import { sussexCourt } from './huron-court.js';

export { huronIds } from './huron-mask.js';

export function huronWest() {
  wolfond();
  sigmaChi();
  gardenPair();
  communityGarden();
  foodHall();
  ashHouses();
  dayCare();
  northPorches();
  sussexCourt();
}
