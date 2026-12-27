import { finishOrders } from './manufactured.js';
// Only observed trees, using the existing paired campus tree prototypes.
// Ground cuts are made in the site modules before the guide is generated.
import { Tree } from '../../../landscape/grove.js';
import { Elm, Linden } from '../../../landscape/tree-sites.js';
import { v } from '../../park-east/common.js';
export function finishPark(grove) {
  finishOrders(grove);
  grove.placements.push(
    ...[1028.548,1034.422,1040.21,1045.938,1057.367,1062.96,1068.784]
      .map(x=>new Tree(Linden,v(x,-382.358,.221),0,.343,.446,57)),
    new Tree(Elm,v(1149.248,-316.249,.181),1.16,.628,.741,56),
    new Tree(Linden,v(1148.638,-325.004,.171),.23,.491,.629,52),
    new Tree(Elm,v(1148.898,-292.219,.16),2.98,.587,.731,58),
    new Tree(Linden,v(1148.76,-280.494,.151),.973,.625,.731,58),
    new Tree(Elm, v(1171.761,-330.876,.179),.791,.74,.827,54),
    new Tree(Linden, v(1181.657,-329.491,.187),2.409,.457,.531,54),
  );
}
