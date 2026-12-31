// Only the northwest wing of MP2562. Keep the volumes separated by
// function so views down Bay don't require all the indoor fixtures.
import {group} from '../geometry.js';
import {court} from './rogers-garden.js';
import {roofWorks} from './rogers-roof.js';
import {upperSchool} from './rogers-facade.js';
import {retailLevels} from './rogers-levels.js';
import {bayGround} from './rogers-doors.js';
import {bigStores} from './rogers-retail.js';
import {schoolLink} from './rogers-link.js';
import {bayParkade} from './rogers-parkade.js';
import {schoolBack} from './rogers-returns.js';
export function rogers(){
  group('泰德·罗杰斯管理学院／七楼庭院 · TRSM / level 7 garden'); court();
  group('泰德·罗杰斯管理学院／屋顶机房 · Ted Rogers / roof plant'); roofWorks();
  group('泰德·罗杰斯管理学院／教学层 · Ted Rogers School of Management'); upperSchool();
  group('伊顿中心／贝街通廊 · CF Toronto Eaton Centre / Bay link'); retailLevels();
  group('贝街 575 号／沿街店面 · 575 Bay Street / storefronts'); bayGround();
  group('登打士西街 65 号 · Canadian Tire, Best Buy and Mark’s'); bigStores();
  group('登打士西街 55 号／学院门厅 · TMU / 55 Dundas Street West'); schoolLink();
  group('贝街／登打士停车楼 · Bay and Dundas / parkade'); bayParkade();
  group('泰德·罗杰斯管理学院／后巷 · Ted Rogers / service lane'); schoolBack();
}
