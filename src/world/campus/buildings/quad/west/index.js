import { parishHall } from './bp-fifty.js';
import { stThomas } from './thomas.js';
import { coachHouse } from './coach.js';
import { hundred } from './bp-hundred.js';
import { huronCourtyards } from './courts.js';
import { kwong } from './kwong.js';
import { uHouse } from './uhouse.js';
import { cooperative } from './coop.js';
import { westSurveyRoof } from './mask.js';

export function buildWest() {
  cooperative();
  uHouse();
  kwong();
  huronCourtyards();
  hundred();
  coachHouse();
  stThomas();
  parishHall();
}
export function surveyWall(a, b, z, h, family, fidelity, oid, frontage) {
  return westSurveyRoof(oid);
}
export function contextWall(f, id, i, base, height, seed) { return false; }
export function contextRoof(p, site, cityscapeRoof) { return false; }
