import { ramsden } from './ramsden.js';
import { valleyBacks } from './valley.js';
import { frontages } from './windows.js';
import { railway } from './railway.js';
import { parks } from './parks.js';
import { library } from './library.js';
import { davenport } from './davenport.js';
export function yongeNorth() {
  frontages();
  railway();
  parks();
  library();
  davenport();
  valleyBacks();
  ramsden();
}
