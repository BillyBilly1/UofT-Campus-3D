import { forecourt, hospital, archives } from './grenville.js';
import { parkPlace } from './wellesley.js';
import { frostSouth, frostNorth } from './frost.js';
import { whitney, skybridge } from './whitney.js';
import { macdonald, hepburn, ferguson, mowat, hearst } from './macdonald.js';
import { crescent, gardens, precinct, clover } from './crescent.js';
export function parkEast() {
  crescent();
  gardens();
  precinct();
  frostSouth();
  frostNorth();
  whitney();
  skybridge();
  macdonald();
  hepburn();
  ferguson();
  hearst();
  mowat();
  parkPlace();
  clover();
  forecourt();
  hospital();
  archives();
}
