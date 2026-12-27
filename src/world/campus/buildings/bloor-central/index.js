import { northBackdrop } from './north.js';
import { spadina } from './spadina.js';
import { school, observatory } from './schools.js';
import { college, cielo } from './madison.js';
import { hotel, centre, medicalArts } from './huron.js';
import { croll, east } from './south.js';
import { displays } from './exhibit.js';

export function central() {
  spadina();
  school();
  college();
  cielo();
  centre();
  hotel();
  croll();
  medicalArts();
  east();
  observatory();
  displays();
  northBackdrop();
}
