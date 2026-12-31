import {johnLobby} from './john-loft-entrance.js';
import {johnFront} from './john-loft-walls.js';
import {loftCourt} from './john-loft-court.js';
import {loftGlass} from './john-loft-glass.js';
import {loftPlant} from './john-loft-plant.js';

export function johnLoft(){
  johnLobby();
  johnFront();
  loftCourt();
  loftPlant();
  loftGlass();
}

