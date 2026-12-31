import { bellTowers } from './bell-walls.js';
import { bellRoofs } from './bell-roofs.js';
import { bellGlass } from './bell-glass.js';
import { bellLobby } from './bell-lobby.js';
import { bellGround } from './bell-ground.js';
import { bellFronts } from './bell-fronts.js';
import { bellBays } from './bell-bays.js';
import { bellPath } from './bell-path.js';
import { trinitySquare } from './trinity.js';
export function bell(){
  bellGround();
  bellBays();
  bellPath();
  bellFronts();
  bellLobby();
  bellGlass();
  bellTowers();
  bellRoofs();
  trinitySquare();
}

