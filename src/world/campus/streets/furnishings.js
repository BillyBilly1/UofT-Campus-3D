import { ziibiing } from './furnishings/ziibiing.js';
import { physicsCourt } from './furnishings/physics.js';
import { bridgeDetails } from './furnishings/bridge.js';
import { whitney } from './furnishings/gardens.js';
import { towerGate, burwashGate } from './furnishings/gates.js';
import { myhalWalk } from './furnishings/myhal.js';
import { myhalEast } from './furnishings/myhal-east.js';

export function furnishings() {
  bridgeDetails();
  burwashGate();
  myhalWalk();
  myhalEast();
  physicsCourt();
  ziibiing();
  whitney();
  towerGate();
}
