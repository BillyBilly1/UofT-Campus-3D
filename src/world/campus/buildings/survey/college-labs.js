import { prattEast, prattWest, prattRoof } from './pratt-labs.js';
import { wallbergSurvey } from './wallberg-labs.js';
import { electroLab, electroRoof } from './press-annex.js';
import { mccaulWorks, worksPlant } from './mccaul-works.js';
import { communications, communicationsPlant, pharmacy, institutePlant } from './college-medical.js';
import { house, houseRoof } from './mccaul-house.js';

// The other eight municipal solids and the three overlapping Press surveys
// enter via engineeringEntrances(). The survey owns these nine roof plates.
export const collegeLabProjects = [
  ['D. L. Pratt Building / rounded laboratories and Fleming bridge',prattEast,[138645,138655],prattRoof],
  ['D. L. Pratt Building / west laboratories and plant room',prattWest,[138652]],
  ['Wallberg Memorial / King’s College Road and the east service court',wallbergSurvey,[138646,138648,138656,138657,138658]],
  ['Electro-Metallurgy Lab / rear of Engineering Annex',electroLab,[137799],electroRoof],
  ['256 McCaul Street / former factory and west stair',mccaulWorks,[141207,141208,141209,141210],worksPlant],
  ['Ronald McDonald House / McCaul entrance and family courts',house,[141211],houseRoof],
  ['Communications House / College Medical Centre and McCaul ribbon',communications,[140907],communicationsPlant],
  ['175 and 171 College / former pharmacy institute and recessed pub',pharmacy,[140900],institutePlant],
];

// Three overlapping records describe the same factory. Keep the upper
// municipal polygon and the separate stair penthouse at 19.30 m.
export function supersededMcCaulRoof(a,b,c,z) {
  // These six triangles would float at the height of the four-storey
  // residence above the low playhouse and its porch.
  if(Math.abs(z-11.08)<0.001)
    return [a,b,c].every(p=>p.x>617.65&&p.x<624.96&&p.y> -489.09&&p.y< -485.3);
  if(Math.abs(z-15.6)>0.001 && Math.abs(z-14.56)>0.001)return false;
  return [a,b,c].every(p=>p.x>645.54&&p.x<684.28&&p.y> -479.89&&p.y< -455.74);
}
