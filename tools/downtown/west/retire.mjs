// Full plan transfer. The same local-axis calculations drive collision,
// so the receiver need not infer ownership from overlapping bounding boxes.
import {writeFileSync} from 'node:fs';
import {rebuiltSolids,dormerEnds,rebuiltAt} from '../../../src/world/campus/downtown/west/queen-276-plan.js';
import {storeRoof,storeSolids} from '../../../src/world/campus/downtown/west/queen-272-plan.js';
import {queenSolids,tavern,inn,arcShop,tealShop,slateShop,lowRear,annex,friendship} from '../../../src/world/campus/downtown/west/soho-plan.js';
import {manorCaps,manorSolids} from '../../../src/world/campus/downtown/west/manor-plan.js';
import {can260,pharmacySolids} from '../../../src/world/campus/downtown/west/queen-260-plan.js';
const round=p=>p.map(point=>point.map(a=>+a.toFixed(4)));
const out=(oid,mp,labels,rings,solids,stage)=>({oid,mp,labels,stage,roofs:rings.map(round),collision:solids.map(round)});
import {roofPlan,settlementSolids} from '../../../src/world/campus/downtown/west/settlement-plan.js';
import {roofForm,formSolids} from '../../../src/world/campus/downtown/west/form-plan.js';
import {rowCaps,pairCaps,rowSolids,pairSolids} from '../../../src/world/campus/downtown/west/brown-plan.js';
import {loftSolids,loftCaps} from '../../../src/world/campus/downtown/west/john-loft-plan.js';
import {degreeCaps,degreeSolids} from '../../../src/world/campus/downtown/west/degree-plan.js';
import {aptCaps,aptSolids} from '../../../src/world/campus/downtown/west/190-plan.js';
import {q224Caps,q224Solids} from '../../../src/world/campus/downtown/west/queen-224-plan.js';
import {millCap,millWalls} from '../../../src/world/campus/downtown/west/mill-plan.js';
import {sqCaps,sqWalls} from '../../../src/world/campus/downtown/west/square-plan.js';
import {mc22Caps,mc22Walls} from '../../../src/world/campus/downtown/west/mc22-plan.js';
import {jqWestCaps,jqEastCaps,nkSolids,gdkSolids,cornerSolids,bmvRoof,bmvSolids,jqRing} from '../../../src/world/campus/downtown/west/john-queen-plan.js';
// A real mid-block building with no 2025 OID. Keep its footprint
// separate so the two adjoining city records are never counted twice.
writeFileSync('qa/downtown/west/244.json',JSON.stringify({
 id:'SUP244',address:'244 Queen St W',cityAddress:3948812,source:'2023 LAS 37018 and 37019 overlapping outer buffers | #184 246–252 | 2026-11-04 Excalibur',
 roof:round(jqRing(bmvRoof)),collision:bmvSolids.map(round)
},null,1)+'\n');
const transfer=[
  out(141396,37018,'240 and 242 Queen St W',jqEastCaps,nkSolids,'R7'),
  out(141397,37019,'246–250 Queen St W and 155–163 John St',jqWestCaps,[...gdkSolids,...cornerSolids],'R7'),
  out([141392,141393,141394,141395],37000,'9–23 St Patricks Square and 22 McCaul St',[...sqCaps,...mc22Caps],[...sqWalls,...mc22Walls],'R7'),
  out(140903,3712,'14 McCaul St', [millCap],millWalls,'R7'),
  out(140878,3665,'224, 226, 228, 230 and 232 Queen St West, 2 McCaul',q224Caps,q224Solids,'R7'),
  out(140898,2956,'190 John St and Stephanie garden',aptCaps,aptSolids,'R7'),
  out(141381,2691,'12 Degrees · 15–27 Beverley St and 17R',degreeCaps,degreeSolids,'R7'),
  out([140879,141383],36999,'172, 176 and 180 John St, 29 Cayley Lane',loftCaps,loftSolids,'R6'),
  out(141382,[4231284,4231286,4231287,4231288,4231289,4231290],'29–39 Beverley St · six attached houses',rowCaps,rowSolids,'R6'),
  out(141050,3963575,'45–47 Stephanie St · two dwellings with rear addition',pairCaps,pairSolids,'R6'),
  out([141738,141739,141740,141741,141742,141743,141744,141745],2693,'FORM · 50 McCaul, 10 Stephanie',roofForm,formSolids,'R6'),
  out([141377,141378,141379],37020,'University Settlement · 15/23 Grange Road',roofPlan,settlementSolids,'R5'),
  out(141408,128,'298–280 Queen St W and 1–3 Soho',
    [tavern,inn,arcShop,tealShop,slateShop,...lowRear,friendship,annex],queenSolids,'R3 unchanged'),
  out(141407,128,'278B, 278A and 276 Queen St W',
    [[[0,-.152],[12.774,-.152],...dormerEnds.toReversed(),[.5014,1.6357],[.456,1.6357]].map(p=>rebuiltAt(...p))],
    rebuiltSolids,'R4'),
  out(141406,127,'274, 272½ and 272 Queen St W',[storeRoof],storeSolids,'R4'),
  out(141402,2953,'260 Queen St W and 11 Beverley St',[can260],pharmacySolids,'R5'),
  out([141398,141399,141400,141401,141403,141404,141405],2912,'252–258 Queen St W and 166/168 John St',manorCaps,manorSolids,'R5'),
];
writeFileSync('qa/downtown/west/retire.json',JSON.stringify(transfer,null,1)+'\n');
