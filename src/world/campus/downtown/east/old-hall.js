// Replaces the original four-box group at its existing position in the
// generator order. Keep the Civic Square entry point separate.
import { clockTower } from './old-clock.js';
import { wings, albert } from './old-facades.js';
import { triplePortal } from './old-portal.js';
import { oldRoof } from './old-roof.js';
import { oldCourt } from './old-court.js';
import { oldSteps } from './old-steps.js';
export function oldCityHall() {
  clockTower();
  wings();
  triplePortal();
  albert();
  oldRoof();
  oldCourt();
  oldSteps();
}
