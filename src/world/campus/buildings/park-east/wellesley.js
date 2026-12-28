import { bayGarage } from '../quad/park/bay-drive.js';
import { orient } from '../quad/park/bay-office.js';
import { officeRoof } from '../quad/park/bay-office-roof.js';
import { terrace } from '../quad/park/bay-steps.js';
import { shopfronts } from '../quad/park/bay-retail.js';
export { offices } from '../quad/park/bay-office.js';
export { parkPlace } from '../quad/park/queen-place.js';
export { terraces } from './charles77.js';

// Called once for the two original massing parts, in the same group
// as the tower so independent previews retain the court and all walls.
export function bayFinish(){
  orient(()=>{
    terrace();
    bayGarage();
    shopfronts();
    officeRoof();
  });
}
