import { schoolFloor,schoolStop } from '../../../world/campus/downtown/blocks/rogers-walk.js';
import { bankLevel } from '../../../world/chinatown/downtown/bank-plan.js';
import { lumbLevel } from '../../../world/chinatown/downtown/lumb-level.js';
import { east,north } from '../../spadina-origin.js';
import { hydroGrade,hydroBarrier } from '../../../world/campus/downtown/blocks/hydro-plan.js';
import { gradeRings,hotelGrade,hotelBarrier } from '../../../world/campus/downtown/blocks/sheraton-plan.js';
import { inheritedSurface,baldwinLanding } from './tie-ins.js';
import { henryFloor,henryRail } from '../../../world/campus/downtown/blocks/henry-plan.js';
import { gilganPlan } from '../../../world/campus/downtown/blocks/gilgan-plan.js';
import { plantPlan,plantLanding } from '../../../world/campus/downtown/blocks/plant-plan.js';
import { plans } from '../../../world/campus/downtown/blocks/plans.js';
import { patientPlan, patientFloor, patientObstacle } from '../../../world/campus/downtown/blocks/patient-plan.js';
import { sohoFloor } from './soho.js';
import { porticoHeight,porticoRail } from './porticos.js';
import { henryLanding } from './henry-porches.js';
import { retainedWall } from './retained.js';
import { DistrictIndex } from './spatial.js';
import { streetSurface } from './surfaces.js';
import { streetBlocked } from './street-objects.js';
import { jamesCourt } from './fixtures.js';
import { grade as civicFloor, blocked as civicBlock, solids as civicSites, stops as civic } from '../../../world/campus/downtown/east/plan.js';
import { grade as artsFloor, blocked as artsBlock, solids as artsSites, stops as arts } from '../../../world/campus/downtown/west/plan.js';

const onGround=new DistrictIndex();
for (const [code,footprints] of plans) {
  if(code===2499)onGround.polygon([patientPlan],code,.244);
  else if(code===2649)for(const p of gradeRings)onGround.polygon([p],code,.248);
  else if(code===2503)onGround.polygon([gilganPlan],code,.248);
  else if(code===2502)onGround.polygon([plantPlan],code,.244);
  else for(const p of footprints)onGround.polygon(p,code,.244);
}
// RioCan Hall F2380. At the closed end the inclined soffit is at
// 1.879 m and the highest walk beneath it is .215 m. Clip the plan at
// 1.86 m clear height, then use the same swept radius as the wall.
// The rest of the inclined volume stays open below the surveyed slope.
const rioLimit=(1.86+.215-1.879)/19.3;
onGround.polygon([[[550.702,-1548.191],
  [550.702+33.116*rioLimit,-1548.191+.216*rioLimit],
  [550.768+33.116*rioLimit,-1558.391+.216*rioLimit],
  [550.768,-1558.391]]],2913,.244);
for(const p of [...civicSites,...artsSites])onGround.polygon([p],true,.248);
export const closeToDistrict=(x,y)=>y< -455.94 && y> -1560 && x>300.9 && x<1590 ||
  y< -424.378 && y>= -455.94 && x>1261.41 && x<1276.67 ||
  x>836.91 && x<924.26 && y>= -455.94 && y< -410.54 ||
  x>920.53 && x<930.32 && y> -419.23 && y< -409.79;
export function cityFloor(x,y,previous){
  if(!closeToDistrict(x,y))return;
  return schoolFloor(x,y,previous)??henryLanding(x,y)??porticoHeight(x,y)??hydroGrade(x,y,previous)??hotelGrade(x,y,previous)??plantLanding(x,y)??henryFloor(x,y)??patientFloor(x,y)??civicFloor(x,y,previous)??artsFloor(x,y,previous)??lumbLevel(x-east,y-north)??bankLevel(x-east,y-north)??sohoFloor(x,y)??baldwinLanding(x,y)??streetSurface(x,y)??inheritedSurface(x,y);
}
export function cityBarrier(x,y,previous){
  if(schoolStop(x,y,previous))return true;
  if(hydroBarrier(x,y,previous)||hotelBarrier(x,y,previous)||henryRail(x,y)||patientObstacle(x,y)||civicBlock(x,y,previous)||artsBlock(x,y,previous))return true;
  // The James terrace is below the general at-grade band. Test the
  // object's own vertical extent there. The tunnel remains walkable.
  if(previous<-.18||previous>2.71)return jamesCourt(x,y)&&streetBlocked(x,y,previous);
  if(porticoRail(x,y))return true;
  const tread=porticoHeight(x,y);
  if(tread!==undefined){
    if(retainedWall(x,y,tread))return true;
  }else if((previous===undefined||previous>=-.12&&previous<.48)&&retainedWall(x,y))return true;
  return onGround.intersects(x,y,.239)||streetBlocked(x,y,previous);
}
// Append new views after the established public numbers. Doors remain in
// walking order within their own neighbourhood.
const medicine=[
  ['儿童医院支援中心／伊丽莎白街 175 号','SickKids Patient Support Centre / 175 Elizabeth',1210.51,-757.48,17.3,12.9],
  ['儿童医院／玻璃连桥','SickKids / Elizabeth Street bridge',1211.93,-767.67,92,24],
  ['沃尔顿街蒸汽厂','Enwave / Walton Street Steam Plant',1282.62,-720.68,-128.6,18.4],
  ['彼得·吉尔根研究与学习中心','Peter Gilgan Centre for Research and Learning',1353.24,-778.4,169,12.3],
  ['亨利街圣三一东正教堂','Holy Trinity Russian Orthodox Church / 23 Henry',595.942,-603.83,1.3,25.7],
];
const firstArts=15,firstCivic=8;
export const cityStops=[
  ...arts.slice(0,firstArts), ...civic.slice(0,firstCivic),
  ...medicine,...arts.slice(firstArts,21), ...civic.slice(firstCivic,11),
  ['喜来登中心／皇后街入口','Sheraton Centre / Queen Street entrance',1207.44,-1454.651,-89.72,18.7],
  ['市政广场／酒店过街桥下','Queen Street / beneath the hotel bridge',1188.47,-1457.411,16.02,10.8],
  ...arts.slice(21,23),...civic.slice(11,16),
  ...arts.slice(23,36),...civic.slice(16,19),
  ...arts.slice(36),...civic.slice(19),
  ['皇后西街 · 232 号与西侧步道','Queen Street Warehouse · 232',664.0426,-1442.828,26,7],
  ['皇后西街 · 转角面包店','Marvelous by Fred · 224 Queen West',690.9327,-1442.5052,36,8],
  ['泰德·罗杰斯管理学院／登打士西街 55 号','Ted Rogers School of Management / TMU',1455.211,-1005.517,-134.85,16.16],
  ['伊顿中心／贝街转角','CF Toronto Eaton Centre / Bay and Dundas',1353.101,-1005.12,-41.58,22.28]
];
export const cityGroup=i=>i===0?'Grange Park　葛兰公园':
  i===firstArts?'City Hall　市政厅':
  i===firstArts+firstCivic?'Discovery District　探索区':
  i===firstArts+firstCivic+medicine.length?'Downtown　市中心':null;
