import { knoxCollege } from './circle-west-knox.js';
import { knoxResidence } from './circle-west-residence.js';
import { prichard } from './circle-west-alumni.js';
import { simcoeHall } from './circle-west-simcoe.js';

export function circleWest() {
  knoxCollege();
  knoxResidence();
  prichard();
  simcoeHall();
}

// Only the legacy surface-9 polygons. The campus survey also has low
// roofs at precisely the same elevation in the Myhal and Galbraith blocks.
const knoxLevels = new Set([481, 818, 1035, 1311, 1445, 1921]);
const knoxPlan = ({ x, y }) => x >= 481.2 && x <= 545.9 && y >= -132.12 && y <= -48.91;
const simcoePlan = ({ x, y }) => x >= 529.3 && x <= 574.38 && y >= -217.11 && y <= -142.21;
export function circleWestRoof(a, b, c, z) {
  const cm = Math.round(100 * z);
  if (cm === 1506) return simcoePlan(a) && simcoePlan(b) && simcoePlan(c);
  return knoxLevels.has(cm) && knoxPlan(a) && knoxPlan(b) && knoxPlan(c);
}
