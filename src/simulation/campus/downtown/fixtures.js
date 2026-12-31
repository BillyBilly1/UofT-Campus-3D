import {westX,eastX,nw,sw,patioSurface} from '../../../world/campus/downtown/east/patio-grade.js';
import {sohoFloor} from './soho.js';
import {streetSurface} from './surfaces.js';

// The three surveyed standards along the east and south of James sit
// on the sunken public terrace. Do not take the road behind its stairs
// (or the roof of the underground concourse) as their footing.
export function jamesCourt(x,y) {
  return x>=westX&&x<=eastX&&y>=sw&&y<=nw;
}
export function fixtureFoot(x,y){
  if(jamesCourt(x,y))return patioSurface(x,y);
  return sohoFloor(x,y)??streetSurface(x,y)??.193;
}
