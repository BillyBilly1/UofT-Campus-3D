import { matthewsHouse } from './george-newman.js';
import { newmanChapel } from './george-chapel.js';
import { downeyHouse } from './george-downey.js';
import { rotmanSouth, rotmanTower } from './george-expansion.js';
import { rotmanNorth } from './george-north.js';

export { georgeIds } from './george-mask.js';

export function georgeEast() {
  matthewsHouse();
  newmanChapel();
  downeyHouse();
  rotmanSouth();
  rotmanTower();
  rotmanNorth();
}
