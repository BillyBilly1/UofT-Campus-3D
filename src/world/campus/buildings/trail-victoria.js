import { forecourt, planting } from './victoria/court.js';
import { group } from '../../../engine/geometry/context.js';
import { southTower, eastTower, northDrum } from './victoria/towers.js';
import { lawn, courtFront, parkFront, serviceFront, roof } from './victoria/wings.js';

// Keep the whole footprint together for the independent studio preview.
export function oldVic() {
  group('Victoria College / sandstone voussoirs, spandrels and paired turrets');
  lawn();
  southTower();
  courtFront();
  eastTower();
  serviceFront();
  northDrum();
  parkFront();
  roof();
  forecourt();
  planting();
}
