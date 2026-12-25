import { yardDetails } from './furnishings/yards.js';
import { huronSquare } from './furnishings/square.js';
import { dundasLane } from './furnishings/lane.js';
import { sidewalkDetails } from './furnishings/sidewalk.js';
import { streetLighting } from './furnishings/lighting.js';

export function furnishings() {
  streetLighting();
  huronSquare();
  dundasLane();
  sidewalkDetails();
  yardDetails();
}
