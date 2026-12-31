import { sites } from './sites.js';
import { station } from './station.js';
import { railway } from './railway.js';
import { shops } from './shops.js';
import { houses } from './houses.js';
import { macpherson } from './macpherson.js';

export function dupont() {
  sites();
  station();
  railway();
  shops();
  houses();
  macpherson();
}
export { dupontTrees } from './canopy.js';
