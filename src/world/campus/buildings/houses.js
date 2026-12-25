import { parcels, gardens } from '../landscape/house-gardens.js';
import { lots } from './house-lots.js';
import { house } from './house-facades.js';
import { mercantile } from './house-landmarks.js';
import { studio } from './house-studio.js';
import { neighbours, mews, cornerGround } from './house-context.js';
import { services } from './house-mews.js';
import { softEdges } from './house-borders.js';
import { details } from './house-life.js';
import { studioApron, servicesOnWalls } from './house-wear.js';
import { outer } from '../streets/house-spadina.js';

export function housesBuild() {
  parcels();
  for (let p of lots) {
    house(p);
  }
  mercantile();
  studio();
  gardens();
  neighbours();
  mews();
  services();
  cornerGround();
  softEdges();
  details();
  studioApron();
  servicesOnWalls();
  outer();
}
