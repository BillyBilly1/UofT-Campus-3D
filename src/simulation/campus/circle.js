import { northSteps } from './circle-north.js';
import { temertyLevel, welcomeLevel } from './circle-south.js';
import { circleWestSteps } from './circle-west.js';
import { gersteinLevel } from './gerstein.js';

// Keep the collision raster and the interactive camera on the same flights.
export function circleLevel(x, y) {
  if (x > 788 && x < 817 && y > -242 && y < -225) return welcomeLevel(x, y) ?? null;
  if (x < 471 || x > 836 || y < -190 || y > 81) return null;
  if (x < 567) return circleWestSteps(x, y);
  if (x < 707) return northSteps(x, y);
  if (x < 748 && y < -157) return temertyLevel(x, y) ?? null;
  return gersteinLevel(x, y);
}
