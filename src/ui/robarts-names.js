import { robartsStops } from '../simulation/campus/robarts-views.js';

// The full model names stay stable even when the world index is rebuilt.
export const robartsModels = [
  [
    'Innis College / retained brick house and green timber bay on Sussex',
    '英尼斯学院 / 萨塞克斯大道老砖宅与绿木凸窗',
    'townhall',
  ],
  [
    'Innis Town Hall / two glass atria and Sussex entrance colonnade',
    '英尼斯大礼堂 / 玻璃中庭与萨塞克斯大道入口柱廊',
    'townhall',
  ],
  ['Innis College / bpNichol Lane west wing, north link and Green', '英尼斯学院 / 尼科尔巷西翼、北廊与庭院', 'green'],
  ['Huron Street / grass verges, service lines and timber poles', '休伦街 / 树带、架空线与木电杆', 'porches'],
  [
    '21 Sussex / Sussex Court, stone portal, sage oriels and Huron arch',
    '萨塞克斯大道21号 / 石门、浅绿凸窗与休伦街拱门',
    'court',
  ],
  ['Newman Centre / Matthews House at 89 St George', '纽曼中心 / 圣乔治街89号马修斯宅邸', 'newman'],
  ['Newman Chapel / Hoskin tracery and east portal', '纽曼礼拜堂 / 霍斯金大道花饰窗与东门', 'chapel'],
  ['John Downey House / 97 St George and School of Missions', '约翰唐尼故居 / 圣乔治街97号与传教学校', 'downey'],
  ['Rotman South / tiered auditorium and covered drop-off', '罗特曼南楼 / 阶梯讲堂与有盖落客区', 'auditorium'],
  [
    'Rotman South / fifth-floor terrace and projecting glass tower',
    '罗特曼南楼 / 五层平台与悬挑玻璃塔楼',
    'auditorium',
  ],
  ['Rotman North / zinc and brick wings on St George', '罗特曼北楼 / 面向圣乔治街的锌板与砖墙翼楼', 'rotman'],
  ['Rotman North / lantern and folded roof over the east court', '罗特曼北楼 / 东庭采光亭与折面屋顶', 'rotman'],
  [
    'Innis College / St George entrance, paired study windows and roof plant',
    '英尼斯学院 / 圣乔治街入口、双联窗与屋顶机房',
    'innis',
  ],
  [
    'Robarts Library / triangular stacks, suspended carrels and east doors',
    '罗巴茨图书馆 / 三角书库、悬挑阅览间与东门',
    'stacks',
  ],
  [
    'Thomas Fisher Rare Book Library / vault, flared gallery and exhaust stack',
    '托马斯费舍尔珍本图书馆 / 书库、外挑展廊与排气塔',
    'fisher',
  ],
  [
    'Claude T. Bissell Building / Sussex reading bays and south lobby',
    '比塞尔楼 / 萨塞克斯阅览窗与南门厅',
    'bissell',
  ],
  [
    'Robarts Library / glazed galleries and three entrance terraces',
    '罗巴茨图书馆 / 玻璃连廊与三座入口平台',
    'steps',
  ],
  [
    'Robarts Library / St George forecourt and time capsule pergola',
    '罗巴茨图书馆 / 圣乔治街前庭与时间胶囊六角亭',
    'pergola',
  ],
  [
    'Clara Benson Building / gymnasium, Huron balcony and scalloped canopy',
    '克拉拉本森楼 / 体育馆、休伦街外廊与三瓣薄壳雨棚',
    'benson',
  ],
  [
    'Ramsay Wright Laboratories / teaching wing and Biological Timing centre',
    '拉姆齐赖特实验室 / 教学楼与生物钟中心',
    'wright',
  ],
  [
    'Ramsay Wright / Harbord lecture theatre and raised west entrance',
    '拉姆齐赖特楼 / 哈博德街讲堂与西侧高台入口',
    'lecture',
  ],
  [
    '36 Harbord / Wolfond Centre, copper canopy, oculus and screened terrace',
    '哈博德街36号 / 沃尔丰德中心、铜棚、圆窗与围屏露台',
    'wolfond',
  ],
  [
    '350 Huron / Sigma Chi, T lights, recessed south entrance and chapter wing',
    '休伦街350号 / 兄弟会楼、丁字窗与内凹南门',
    'sigma',
  ],
  [
    'Huron and Glen Morris / community garden, shed, trellises and mesh gate',
    '休伦街与格伦莫里斯街 / 社区花园、棚屋与网门',
    'garden',
  ],
  [
    'Huron south of Glen Morris / painted brick porch and 356 metal infill',
    '格伦莫里斯街以南 / 漆砖门廊与356号金属立面',
    'sigma',
  ],
  [
    '364 Huron / Glen Morris food hall, street doors and roof terraces',
    '休伦街364号 / 餐厅、临街店门与屋顶露台',
    'food',
  ],
  [
    '366 and 368 Huron / stepped ash infill, twin laneway houses and nursery garden',
    '休伦街366与368号 / 退台住宅、两栋巷屋与幼儿园',
    'lane',
  ],
  [
    '370 Huron / Campus Co-op Day Care, south stair, bay and slate mansard',
    '休伦街370号 / 日托中心、南阶、凸窗与折坡石板顶',
    'porches',
  ],
  [
    '372 to 378 Huron / brown porch, paired bays and brick end porch',
    '休伦街372至378号 / 棕色门廊、双凸窗与端头砖廊',
    'porches',
  ],
  [
    '386 Huron Street / Chelsea Shop corner display and adjoining red house',
    '休伦街386号 / 切尔西街角店橱窗与相邻红砖房',
    'shop',
  ],
  [
    'Sussex Avenue / detached gable west of the Chelsea Shop',
    '萨塞克斯大道 / 切尔西街角店西侧的独栋山墙住宅',
    'shop',
  ],
  [
    'Sussex Avenue / twin recessed arches and white timber gable at Huron',
    '萨塞克斯大道 / 休伦街角双拱门与白木山墙',
    'row',
  ],
  ['Sussex Avenue / paired red houses and bpNichol Lane returns', '萨塞克斯大道 / 双拼红砖房与尼科尔巷侧墙', 'row'],
  [
    'Huron west / black balcony, curved white arcade and cedar veranda',
    '休伦街西侧 / 黑色阳台、白色拱廊与雪松木门廊',
    'gable',
  ],
  ['Huron west / tall segmental fanlights and dark timber transom', '休伦街西侧 / 高弧形气窗与深色木横梁', 'gable'],
  [
    'Huron east / paired gables, enclosed veranda and upper gallery',
    '休伦街东侧 / 双山墙、封闭门廊与二层外廊',
    'gable',
  ],
];

export const robartsNames = Object.fromEntries(robartsModels.map(([name, zh]) => [name, zh]));
export const robartsStreetViews = [
  ...robartsModels.map(([name, , key]) => [name, robartsStops.get(key)]),
  ['Robarts Common /', 119],
  ['Innis Residence /', robartsStops.get('residence')],
];
