import { gallerySolids, galleryGrade } from './gallery-plan.js';
import { onLot } from './block-plan.js';
import { frontage,houseGrade } from './grange-plan.js';
import { worksSolids } from './works-plan.js';
import { sharpSolids,collegeGrade } from './sharp-plan.js';
import {reidSolids,reidGrade} from './reid-plan.js';
import {tower50Solids,parkadeSolids,tower50Grade} from './tower50-plan.js';
import {parkSolids,parkGrade} from './park-plan.js';
import {playSolids} from './play-plan.js';
import {shopSolids,shopGrade} from './artshop-plan.js';
import {towerSolids,towerGrade,georgeSolids} from './george-plan.js';
import {dockSolids,johnSolids} from './bev-dock-plan.js';
import {settlementSolids,settlementGrade} from './settlement-plan.js';
import {manorSolids,manorGrade} from './manor-plan.js';
import {pharmacyGrade,pharmacySolids} from './queen-260-plan.js';
import {storeSolids,storeGrade} from './queen-272-plan.js';
import {rebuiltSolids,rebuiltGrade} from './queen-276-plan.js';
import {queenSolids,queenGrade} from './soho-plan.js';
import {stair50Walls,serviceFloor,serviceBarrier} from './office-plan.js';
import {belowGradeBarrier} from './underground.js';
import {formSolids} from './form-plan.js';
import {brownSolids,brownGrade} from './brown-plan.js';
import {loftSolids,loftGrade} from './john-loft-plan.js';
import {degreeSolids,degreeGrade} from './degree-plan.js';
import {aptSolids,aptBase,aptRampBlock} from './190-plan.js';
import {q224Solids,q224Grade} from './queen-224-plan.js';
import {sqWalls,sqGrade} from './square-plan.js';
import {millWalls,millGrade} from './mill-plan.js';
import {mc22Walls,grade22} from './mc22-plan.js';
import {jqSolids,jqGrade} from './john-queen-plan.js';
export const solids=[...jqSolids,...mc22Walls,...millWalls,...sqWalls,...q224Solids,...aptSolids,...degreeSolids,...loftSolids,...brownSolids,...formSolids,...stair50Walls,...manorSolids,...settlementSolids,...pharmacySolids,...storeSolids,...dockSolids,...johnSolids,...rebuiltSolids,...queenSolids,...tower50Solids,...parkadeSolids,...georgeSolids,...towerSolids,...shopSolids,...playSolids,...parkSolids,...reidSolids,...gallerySolids,...frontage,...worksSolids,...sharpSolids];
export const stops=[
  ['安大略美术馆 · 杜打士街','Art Gallery of Ontario · Dundas Street',573.83,-957.05,-71,15],
  ['安大略美术馆 · 正门','AGO · main entrance',582.48,-981.34,-89,3],
  ['安大略美术馆 · 西翼','AGO · Beverley glass wing',510.91,-978.12,-19,26],
  ['安大略美术馆 · 东翼','AGO · McCaul canopy',693.11,-980.02,-155,18],
  ['葛兰庄园 · 门廊','The Grange · portico',589.14,-1087.21,90,13],
  ['葛兰公园 · 南馆','Grange Park · AGO titanium facade',589.21,-1107.73,100,17],
  ['安大略艺术设计大学 · 设计中心','OCAD · Sharp Centre for Design',669.43,-1175.73,76,36],
  ['安大略艺术设计大学 · 架空层','OCAD · Butterfield Park',674.18,-1153.45,98,27],
  ['安大略艺术设计大学 · 麦考街','OCAD · 100 McCaul',697.57,-1095.49,178,9],
  ['安大略艺术设计大学 · 里德楼','OCAD · George Reid Wing',628.975,-1094.137,84,13],
  ['葛兰公园 · 喷泉','Grange Park · splash pad',612.417,-1117.583,5,3],
  ['葛兰公园 · 木栈道','Grange Park · boardwalk',645.854,-1126.322,133,7],
  ['美术用品店 · 麦考街 74 号','Above Ground Art Supplies · 74 McCaul',695.191,-1171.642,180,18],
  ['圣乔治教堂 · 遗存钟楼','St George the Martyr · bell tower',592.231,-1275.645,20,29],
  ['杰克曼厅','Jackman Hall',690.27,-997.132,145,7],
  ['圣乔治教堂 · 庭院','St George by the Grange · garden court',624.186,-1274.281,39,9],
  ['画廊公寓 · 斯蒂芬妮街 50 号','Gallery Towers · 50 Stephanie',553.416,-1289.875,99,32],
  ['葛兰公园 · 西侧水景','Grange Park · Aquaverde',554.942,-1105.098,61,-5],
  ['皇后西街 · 旧黑牛旅馆','Queen West · Black Bull Hotel',408.134,-1436.019,29,12],
  ['皇后西街 · 商铺','Queen West · 292 to 282',434.188,-1436.814,25,7],
  ['皇后西街 · 转角商楼','Queen West · Friendship House',455.651,-1437.703,-5,19],
  ['皇后西街 · 276 至 278 号','Queen West · 276 to 278',474.019,-1454.396,80,20],
  ['皇后西街 · 毕佛利街转角','Queen West · LCBO and Beverley',497.642,-1444.167,152,13],
  ['皇后西街 · 260 号转角','Queen West · Soho Centre',508.541,-1444.675,38,22],
  ['毕佛利街 · 11 号车库','11 Beverley · public parking',510.965,-1414.031,2,6],
  ['皇后西街 · 地下古着店','Queen West · Black Market',552.671,-1442.154,139,4],
  ['皇后西街 · 眼镜店与咖啡馆','Queen West · 256',557.833,-1442.138,78,12],
  ['约翰街 · 共享单车站','Queen West and John · Bike Share',585.103,-1426.819,-155,-7],
  ['约翰街 · 毕佛利公寓','John Street · Beverley Manor',585.154,-1393.048,-166,13],
  ['毕佛利街 · 后巷','Beverley · north lane',524.66,-1375.17,-73,18],
  ['葛兰路 23 号 · 社区中心','University Settlement · main entrance',627.6545,-1194.6422,-89,9],
  ['葛兰路 · 泳池折板屋顶','University Settlement · pool',649.2503,-1193.9733,-93,23],
  ['麦考尔街 50 号 · 公寓门厅','FORM · 50 McCaul',698.571,-1257.52,-179,5],
  ['斯蒂芬妮街 10 号 · 悬挑立面','FORM · 10 Stephanie',687.65,-1286.49,113,18],
  ['毕佛利街 · 六联排砖宅','Beverley · 29 to 39',510.305,-1316.169,-15,17],
  ['斯蒂芬妮街 · 双拼砖宅','Stephanie · 45 and 47',539.863,-1301.152,-96,24],
  ['毕佛利街 · 转角公寓','12 Degrees · Beverley',511.805,-1369.074,39,27],
  ['约翰街 · 190 号与内院','190 John · garden apartments',582.92,-1324.136,180,14],
];
export function grade(x,y,previous) {
  return jqGrade(x,y) ?? grade22(x,y) ?? millGrade(x,y) ?? sqGrade(x,y) ?? q224Grade(x,y) ?? aptBase(x,y) ?? degreeGrade(x,y) ?? loftGrade(x,y) ?? brownGrade(x,y) ?? serviceFloor(x,y,previous) ?? settlementGrade(x,y) ?? manorGrade(x,y) ?? pharmacyGrade(x,y) ?? storeGrade(x,y) ?? rebuiltGrade(x,y) ?? queenGrade(x,y) ?? tower50Grade(x,y) ?? towerGrade(x,y) ?? shopGrade(x,y) ?? parkGrade(x,y) ?? reidGrade(x,y) ?? collegeGrade(x,y) ?? galleryGrade(x,y) ?? houseGrade(x,y) ?? (onLot(x,y)?.211:undefined);
}
export function blocked(x,y,previous) {
  return aptRampBlock(x,y,previous)||serviceBarrier(x,y,previous)||belowGradeBarrier(x,y,previous);
}
