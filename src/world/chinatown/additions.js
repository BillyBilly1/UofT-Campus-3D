import { queenEdges } from './spadina-south/edge.js';
import { southRoads } from '../../simulation/spadina.js';
import { paving } from '../spadina/paving.js';
import { furnishings as spadinaFixtures } from '../spadina/furniture.js';
import { southRails } from '../spadina/rail.js';
import { treePits } from '../spadina/trees.js';
import { spadinaSouth } from './spadina-south/index.js';
import { laneGrowth } from './landscape/lawn-verges.js';
import { access } from './streets/access.js';
import { furnishings } from './streets/furnishings.js';

// Keep the same order in isolated previews and full district builds.
export function additions() {
  access();
  furnishings();
  laneGrowth();
  paving(southRoads,false);
  spadinaFixtures(southRoads,false);
  southRails();
  treePits();
  spadinaSouth();
  queenEdges();
}
