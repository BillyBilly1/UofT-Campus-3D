import { sussexNorth } from './sussex.js';
import { huronVerge } from './verges.js';
import { huronWest } from './huron.js';
import { georgeEast } from './george.js';
import { libraryGrounds } from './site.js';
import { robartsTower } from './tower.js';
import { fisherLibrary, bissellBuilding } from './wings.js';
import { libraryLinks } from './connections.js';
import { claraBenson } from './benson.js';
import { wrightLabs, wrightTheatre } from './wright.js';

export function robartsBlock() {
  robartsTower();
  fisherLibrary();
  bissellBuilding();
  libraryLinks();
  libraryGrounds();
  claraBenson();
  wrightLabs();
  wrightTheatre();
  georgeEast();
  huronWest();
  sussexNorth();
  huronVerge();
}
