import { royalOntarioMuseum } from './buildings/bloor/rom.js';
import { royalConservatory } from './buildings/bloor/conservatory.js';
import { varsityArena } from './buildings/bloor/arena.js';
import { bataMuseum } from './buildings/bloor/bata.js';
import { legislature } from './buildings/legislature.js';
import { visitorsCentre } from './buildings/nona.js';
import { collegeGarden } from './landscape/college-garden.js';
import { temertyPlanting } from './landscape/temerty.js';
import { access } from './streets/access.js';
import { furnishings } from './streets/furnishings.js';

// Keep the same order in isolated previews and full district builds.
export function additions() {
  access();
  furnishings();
  temertyPlanting();
  collegeGarden();
  visitorsCentre();
  legislature();
  royalOntarioMuseum();
  royalConservatory();
  bataMuseum();
  varsityArena();
}

export { groundTrees } from './landscape/tree-openings.js';
