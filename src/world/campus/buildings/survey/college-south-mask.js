import { beverleyLots, beverleyRoof } from './beverley.js';
import { rossSouthLots, rossSouthRoof } from './ross-south.js';
import { henrySouthLots, henrySouthRoof } from './henry-south.js';
import { collegeRowLots, collegeRowRoof } from './college-row.js';
import { eastCollegeRoof } from './east-college.js';
import { supersededRossRoof } from './gage.js';
export const collegeLaneLots = id => beverleyLots.has(id) || rossSouthLots.has(id) || henrySouthLots.has(id) || collegeRowLots.has(id);
const henry = new Set([141204,140982,140980,141003,141192,140976,141202,141191]);
export const henryLot = id => henry.has(id);
// The lower gym return is entirely contained by the school's taller survey.
export const southReplacement = id => collegeLaneLots(id) || henryLot(id) || id===141748 || id===141673 || id===141674 || id===141676;
export function replacedSouthRoof(a,b,c,z) {
  if (a.y < -400 && (beverleyRoof(a,b,c,z) || rossSouthRoof(a,b,c,z) || henrySouthRoof(a,b,c,z) || collegeRowRoof(a,b,c,z))) return true;
  if(eastCollegeRoof(a,b,c,z) || supersededRossRoof(a,b,c,z))return true;
  if(Math.abs(z-5.9)<.001)
    return [a,b,c].every(p=>p.x>=791.45&&p.x<=823.53&&p.y>=-455.76&&p.y<=-413.53);
  if(Math.abs(z-15.81)<.001 || Math.abs(z-14.76)<.001 || Math.abs(z-14.03)<.001)
    return [a,b,c].every(p=>p.x>=750.9&&p.x<=802.65&&p.y>=-527.23&&p.y<=-483.32);
  if(Math.abs(z-10.07)<.001)
    return [a,b,c].every(p=>p.x>=666.6&&p.x<=672.23&&p.y>=249.33&&p.y<=258);
  return false;
}
