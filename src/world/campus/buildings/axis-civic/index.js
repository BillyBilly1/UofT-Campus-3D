import { grange } from './grange.js';
// Built in street order from Dundas to the south side of Queen West.
import { airMiles, institute, tata, rexall } from './west.js';
import { offices } from './east.js';
import { canada } from './life.js';
import { courts, westLow } from './civic.js';
import { osgoode } from './osgoode.js';
import { construction, opera } from './opera.js';
import { dundas, queen } from './lease.js';
import { skyline } from './skyline.js';
export function axisCivic() {
  airMiles();
  dundas();
  institute();
  offices();
  tata();
  westLow();
  courts();
  canada();
  osgoode();
  queen();
  construction();
  rexall();
  opera();
  skyline();
  grange();
}
