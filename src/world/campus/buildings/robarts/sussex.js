import { sussexWest, sussexChelsea } from './sussex-shop.js';
import { sussexTerrace, sussexLaneHouses } from './sussex-row.js';
import { sussexVerandas, sussexArches, sussexHuronEast } from './sussex-huron.js';
import { sussexInnisHouse } from './sussex-innis-house.js';
import { sussexInnisHall } from './sussex-innis-hall.js';
import { sussexInnisEast } from './sussex-innis-east.js';
import { sussexInnisGreen } from './sussex-innis-green.js';

export { sussexIds } from './sussex-mask.js';

export function sussexNorth() {
  sussexWest();
  sussexChelsea();
  sussexVerandas();
  sussexArches();
  sussexHuronEast();
  sussexTerrace();
  sussexLaneHouses();
  sussexInnisHouse();
  sussexInnisHall();
  sussexInnisEast();
  sussexInnisGreen();
}
