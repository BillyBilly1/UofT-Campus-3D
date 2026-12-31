// 252–258 Queen W, 166/168 John. 2026 MP2912. The 2025 features
// labelled separately are the surveyed parts of this stepped complex.
import {groundJohn} from './manor-ground.js';
import {homes168} from './manor-homes.js';
import {topJohn} from './manor-top.js';
import {doors168} from './manor-doors.js';
import {market168} from './manor-market.js';
import {retail168} from './manor-retail.js';

export function manor(){
  groundJohn();
  homes168();
  topJohn();
  doors168();
  market168();
  retail168();
}
