import { deckTrees } from './place-roof.js';
import { trees as plazaTrees } from './place-court.js';
import { hepburnTrees } from './hepburn-court.js';
import { bridgeTrees } from './surrey-walk.js';
import { whitneyTrees } from './whitney-lawns.js';
import { innerTreeSites,southTreeSites,northTreeSites } from './mac-gardens.js';
import { wellesleyTrees } from './ferguson-lawn.js';
import { mapleBeds,eastTreeRow } from './hearst-court.js';
import { lobbyFace } from './mac-lobby.js';
import { trees as garden } from './burano-pool.js';
import { finishOrders } from './manufactured.js';
// Only observed trees, using the existing paired campus tree prototypes.
// Ground cuts are made in the site modules before the guide is generated.
import { Tree } from '../../../landscape/grove.js';
import { Elm, Linden } from '../../../landscape/tree-sites.js';
import { v } from '../../park-east/common.js';
export function finishPark(grove) {
  finishOrders(grove);
  grove.placements.push(
    ...deckTrees.map(([x,y,h])=>new Tree(Linden,v(x,y,52.546),.426,h*.927,h*1.131,76)),
    ...plazaTrees.map(([x,y,z,h])=>new Tree(Linden,v(x,y,z),.246,h*.786,h,56)),
    ...whitneyTrees.map(([x,y,h])=>new Tree(h>.78?Elm:Linden,v(x,y,.166),.204,h*.872,h*1.193,59)),
    ...bridgeTrees.map(([x,y,h,z=.181])=>new Tree(Linden,v(x,y,z-.009),.131,h*.762,h,47)),
    ...innerTreeSites.map(([x,y,h])=>new Tree(Linden,v(x,y,.391),.151,h*.666,h,47)),
    ...southTreeSites.map(([x,y,h])=>new Tree(Elm,v(x,y,.292),-.276,h*.733,h,52)),
    ...northTreeSites.map(([x,y,h])=>new Tree(Linden,v(x,y,.272),.213,h*.782,h,53)),
    ...hepburnTrees.map(([x,y,h])=>new Tree(x<1170?Linden:Elm,v(x,y,.214),.173,h,h*1.241,49)),
    ...wellesleyTrees.map(([point,h])=>new Tree(Linden,point,.679,h,h*1.26,54)),
    ...mapleBeds.map(([x,y,h])=>new Tree(Elm,v(x,y,.57),.319,h*.759,h*.911,62)),
    ...eastTreeRow.map(([x,y,h])=>new Tree(Linden,v(x,y,.224),2.39,h,h*1.18,54)),
    ...[[-9.501,13.244],[-9.572,17.585],[-9.476,21.616]]
      .map(([x,d])=>new Tree(Linden,lobbyFace.at(x,.94,d),.143,.592,.71,62)),
    new Tree(Linden,v(1307.421,-71.603,.634),.296,.569,.689,62),
    ...garden.map(([x,y,r,h])=>new Tree(Linden,v(x,y,11.512),.375,h*.878,h,57)),
    ...[1028.548,1034.422,1040.21,1045.938,1057.367,1062.96,1068.784]
      .map(x=>new Tree(Linden,v(x,-382.358,.221),0,.343,.446,57)),
    ...[1224.883,1231.632,1239.335,1245.368,1250.602]
      .map(x=>new Tree(Linden,v(x,-305.834,.219),.2,.393,.494,52)),
    ...[1222.47,1225.87,1229.63]
      .map(x=>new Tree(Linden,v(x,-301.891,13.294),0,.224,.29,39)),
    ...[1164.322,1175.124,1183.166].flatMap(x=>[
      new Tree(Linden,v(x,-267.252,.172),.617,.417,.535,46),
      new Tree(Linden,v(x,-258.617,.172),-.689,.463,.574,48),
    ]),
    ...[-304.133,-297.181,-289.251,-281.302,-274.007].flatMap(y=>[
      new Tree(Elm,v(1165.367,y,.211),.672,.683,.731,59),
      new Tree(Linden,v(1174.61,y,.211),.274,.592,.641,56),
      new Tree(Linden,v(1182.806,y,.211),1.37,.568,.647,57),
    ]),
    new Tree(Linden,v(1185.304,-232.119,.184),1.318,.793,.939,53),
    new Tree(Elm,v(1190.424,-237.418,.158),2.716,.863,.911,52),
    new Tree(Linden,v(1202.668,-232.98,.146),-.804,.72,.781,59),
    new Tree(Elm,v(1149.248,-316.249,.181),1.16,.628,.741,56),
    new Tree(Linden,v(1148.638,-325.004,.171),.23,.491,.629,52),
    new Tree(Elm,v(1148.898,-292.219,.16),2.98,.587,.731,58),
    new Tree(Linden,v(1148.76,-280.494,.151),.973,.625,.731,58),
    new Tree(Elm, v(1171.761,-330.876,.179),.791,.74,.827,54),
    new Tree(Linden, v(1181.657,-329.491,.187),2.409,.457,.531,54),
  );
}
