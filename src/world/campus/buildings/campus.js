import { southPavement, streetwork, furnish } from '../streets/college.js';
import { campusWilson } from './college.js';
import { residence } from './residence.js';
import { clubBuild } from './faculty.js';
import { earthBuild } from './earth.js';
import { iveyBuild } from './ivey.js';
import { wetmoreBuild } from './wetmore.js';
import { sidneyBuild } from './sidney.js';
import { lashBuild } from './lash.js';
import { southBuilding } from './lab.js';
import { danielBuild } from './daniel.js';
import { morrisonBuild } from './morrison.js';
import { playhouseBuild } from './playhouse.js';
import { belfryTower, college } from './clock.js';
import { campusLawn } from '../landscape/turf.js';
import { B } from '../core/geometry.js';
import { M } from '../../../engine/geometry/context.js';
import { axis } from '../../../simulation/campus/plan.js';

import { engineeringEntrances } from './engineering.js';
import { library239 } from './library.js';
import { researchEntrances, stairBay, gabledBay } from './campusdoors.js';
import { myhal } from './myhal.js';
import { collegeEntrance } from './approaches.js';
import { passage } from './arcade.js';
import { shops264 } from './corner.js';
import { studentCommons } from './commons.js';
import { daniels, koffler, southNorth, southDetails, sideWings } from './landmarks.js';
import { bahen } from './bahen.js';

export function replaced(id) {
  if (id >= 139716 && id <= 139726) {
    return true;
  }
  switch (id) {
    case 138587:
    case 138610:
    case 138614:
    case 138613:
    case 138612:
      return true;
    case 139711:
    case 139712:
    case 139708:
    case 139709:
      return true;
    case 139707:
    case 139710:
    case 139713:
    case 139714:
    case 139715:
    case 138835:
    case 139727:
    case 139728:
    case 139729:
    case 139730:
    case 139732:
    case 138764:
    case 138768:
    case 138831:
    case 138832:
    case 138838:
    case 138839:
    case 138857:
    case 138858:
    case 137742:
    case 138827:
    case 138829:
    case 138822:
    case 138823:
    case 138834:
      return true;
    default:
      return false;
  }
}

export function campusBuild() {
  campusWilson();
  residence();
  clubBuild();
  earthBuild();
  iveyBuild();
  wetmoreBuild();
  sidneyBuild();
  lashBuild();
  southBuilding();
  danielBuild();
  morrisonBuild();
  playhouseBuild();
  belfryTower();
  college();
  for (let [l, r] of [
    [195.52, 208.11],
    [210.97, 216.695],
    [218.756, 223.93],
    [235.52, 247.23],
    [252.26, 291.08],
  ]) {
    campusLawn(l, r, l < 230 ? -14.64 : l < 250 ? -15.72 : -15.02, -9.62, 0.133);
  }
  for (let s of [-1, 1]) {
    B(161, s * 9.35, -0.295, 314.48, s * 68, 0.084, new M(0x665a4b));
    for (let x = 161; x < 314; x++) {
      let y = axis(x) + s * 9.62;
      B(x, y, -0.03, x + 1, y + s * 16, 0.124, new M(0x68783e, -0.693));
    }
  }
}

export function southBuild() {
  B(441, -240, -0.087, 455, -198, 0.123, new M(0xa19e98, 0.0214));
  for (let i = 0; i < 21; i++) {
    B(441, -239.583 + i * 2, 0.118, 455, -239.563 + i * 2, 0.126, new M(0x7a746c));
  }
  B(218.67, -379.16, -0.071, 284.55, -359.112, 0.19, new M(0x657245, 0.0217));
  B(279.821, -359.53, -0.071, 285.136, -330.12, 0.105, new M(0x707a54, 0.0217));
  engineeringEntrances();
  library239();
  researchEntrances();
  stairBay();
  gabledBay();
  myhal();
  collegeEntrance();
  passage();
  shops264();
  studentCommons();
  southPavement();
  streetwork();
  furnish();
  daniels();
  bahen();
  koffler();
  southNorth();
  southDetails();
  sideWings();
}

export { southPlant } from '../landscape/south-campus.js';

export { southStrip, southPavement, southMast, southCrossing, streetwork, furnish } from '../streets/college.js';
