import { entranceDoors } from './eaton-doors.js';
import { galleryFloors } from './eaton-floors.js';
import { westWalls } from './eaton-west.js';
import { plant } from './eaton-plant.js';
import { roofGlass } from './eaton-vault.js';
import { retailHead } from './eaton-shops.js';
import { returnFronts } from './eaton-return.js';

export function eaton(){
  galleryFloors();
  entranceDoors();
  westWalls();
  plant();
  roofGlass();
  retailHead();
  returnFronts();
}
