import { laneGrowth } from './landscape/lawn-verges.js';
import { access } from './streets/access.js';
import { furnishings } from './streets/furnishings.js';

// Keep the same order in isolated previews and full district builds.
export function additions() {
  access();
  furnishings();
  laneGrowth();
}
