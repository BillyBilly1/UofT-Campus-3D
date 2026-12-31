import {
  point,paving,lobby,garage,path1,path2,landing,stairs,doorLines,depth,
} from '../../../src/world/campus/downtown/east/bell-plan.js';
import { links } from '../../../src/world/campus/downtown/east/osm-trinity.js';
import { base } from '../../../src/world/campus/downtown/east/trinity-plan.js';
const p=point;
const bay=[links[350230730][0],p(4.43,3.14),p(4.43,4.814),
  p(7.43,9.21),p(12.716,17.386),p(17.52,18.2),p(17.451,42.109)];
const east=[p(32.46,42.174),p(53.363,42.43),p(56.111,43.21),p(60.94,43.21),
  links[367351235].at(-1),[1446.071,-1287.39],[1453.097,-1293.95]];
const north=[p(6.338,42.137),p(5.114,44.396),p(5.106,depth),p(5.115,depth+3.72)];
const front=[p(4.43,-5.19),...bay];
const steps=[stairs[1][1],stairs[1][0],p(13.066,27.044),p(7.526,27.192),stairs[0][1],stairs[0][0]];
const branch=[p(6.914,16.029),...links[1449893787].slice(1,-1)];
const low=[p(6.914,16.029),p(10.842,15.834),...links[1449893786].slice(0,-1).reverse(),stairs[2][0],p(62.657,32.931)];
const stairStart=p(12.721,17.224);
export const routes=[
  ['bell Bay to James',[...front,...east],paving,paving],
  ['bell James to Trinity',[...east].reverse().concat([bay.at(-1)],north),paving,paving],
  ['bell Bay to Trinity',[...front,...north],paving,paving],
  ['bell from park to Marriott',[[1408.346,-1213.577],[1408.149,-1177.529],[1407.995,-1156.79],[1408.021,-1152.141],[1407.968,-1145.813]],paving,paving],
  ['bell linden approach',[[1437.103,-1170.661],[1437.121,-1176.835],[1437.172,-1184.219],[1437.266,-1196.169]],paving,base+.036],
  ['bell stepped court',[[1437.603,-1196.052],[1437.665,-1206.544]],base+.036,base+.036],
  ['bell west alley',[[1356.724,-1221.671],[1356.69,-1242.747],[1356.731,-1266.527],[1356.791,-1282.755]],paving,paving],
  ['bell crescent entrance',[[1356.451,-1284.666],[1363.533,-1277.897],...front.slice(1,5)],paving,lobby],
  ['bell delivery slope',[[1355.96,-1216.307],[1356.42,-1216.307],[1364.118,-1216.307],[1373.595,-1216.307],[1374.521,-1205.467]],.215,-1.206],
  ['bell garage slope',[[1355.96,-1164.411],[1356.428,-1164.411],[1377.718,-1164.021],[1379.51,-1164.218]],.215,garage],
  ['bell lower return',[stairStart,...steps],lobby,path1],
  ['bell lower PATH full',[stairStart,...steps,...low],lobby,path2],
  ['bell public route to food hall',[stairStart,...steps,...branch,[1394.921,-1177.799]],lobby,path1],
  ['bell lower crossover',[[1394.868,-1177.781],...branch.slice().reverse(),steps.at(-1),...low],path1,path2],
];
for(const [k,[a,b,w,n,z,t]]of stairs.entries())routes.push(['bell stair '+k,[a,b],z,t]);
