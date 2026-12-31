import { cityStops, cityGroup } from './downtown/streets.js';
import {linkStops} from '../spadina-corridor.js';
import {list as downtown,stillAt as marketTimes} from '../chinatown/locations.js';
import {east,north,marketBase} from '../spadina-origin.js';
import { northStops } from '../spadina.js';
import { yongeStops } from './yonge.js';
import { collegeViews } from './college-views.js';
import { bloorFirst, bloorViews } from './bloor-views.js';
import { axisStops } from './axis.js';
import { queensFirst, queensViews } from './queens-views.js';
import { robartsFirst, robartsViews } from './robarts-views.js';
import { parkFirst, parkViews } from './park-east.js';
import { platformView, concourseView } from './museum-guide.js';
import { gallery } from './grandstand.js';
import { Spawn } from './coordinates.js';
import { blocked } from './scene.js';
import { clamp, duplicate } from '../../engine/geometry/math.js';
import { surface } from './grade.js';

export class Stop {
  constructor(pose = new Spawn(), eye = 0, title = null, group = null) {
    this.pose = pose;
    this.eye = eye;
    this.title = title;
    this.group = group;
  }
}

export const list = [
  new Stop(new Spawn(10.54, -8.12, 33, 6), 1.59, '01   Robert Street  ·  住宅区的西入口', 'Robert Street　西段住宅'),
  new Stop(new Spawn(24.53, -8.72, 44, 4), 1.617, '02   Harbord Village  ·  前院与门廊'),
  new Stop(new Spawn(48.21, 2.981, 73, 10), 1.51, '03   Robert Street 东侧  ·  砖拱窗和斜屋顶'),
  new Stop(new Spawn(82.56, 9.36, -105, 9), 1.69, '04   Willcocks 西段  ·  凸窗与草坪'),
  new Stop(new Spawn(107.26, -7.52, 37, 12), 1.655, '05   Spadina 以西  ·  看向商业街角'),
  new Stop(new Spawn(127.2, -7.05, 34, 2), 1.655, '06   Spadina Avenue  ·  横过街车轨道', 'Spadina Avenue　街车站'),
  new Stop(new Spawn(139.16, 13.56, 56, 2), 1.55, '07   510 Spadina  ·  南行电车进站方向'),
  new Stop(new Spawn(140.31, 24.331, 32, 2), 1.54, '08   TTC 站台  ·  第二扇门与踏板'),
  new Stop(new Spawn(140.274, 18.42, -36, 2), 1.615, '09   驾驶室侧窗  ·  侧窗玻璃、门封与车号'),
  new Stop(new Spawn(168.72, -7.18, 34, 6), 1.655, '10   New College  ·  北向看宿舍', 'New College　门廊和林荫道'),
  new Stop(new Spawn(179.26, -13.09, -88, 3), 1.655, '11   45 Willcocks  ·  折线灯和入口雨棚'),
  new Stop(new Spawn(179.741, -21.301, -89, 6), 1.655, '12   New College III  ·  入口台阶与玻璃门'),
  new Stop(new Spawn(188.44, -7.57, 7, 2), 1.655, '13   Wilson Hall  ·  东行林荫道'),
  new Stop(new Spawn(202.872, -6.337, -65, 12), 1.655, '14   The Faculty Club  ·  前廊与铜质雨棚'),
  new Stop(new Spawn(218.599, -8.15, 3, -6), 1.645, '15   33 Willcocks  ·  地下停车场入口'),
  new Stop(new Spawn(236.67, -8.19, 44, -14), 0.965, '16   消防栓  ·  草坪和人行道边界'),
  new Stop(
    new Spawn(252.5, 15.36, 109, 4),
    1.65,
    '17   D. G. Ivey Library  ·  玻璃入口',
    'Ivey Library 至 Huron Street',
  ),
  new Stop(new Spawn(254.42, -8.34, 7, -1), 1.655, '18   Earth Sciences Centre  ·  低窗与花岗岩'),
  new Stop(new Spawn(284.4, -8.8, 152, 3), 1.655, '19   Ivey Library  ·  向西回望'),
  new Stop(new Spawn(306.31, -8.36, 53, 8), 1.655, '20   300 Huron  ·  宿舍街角'),
  new Stop(new Spawn(317.63, -5.34, 33, 4), 1.655, '21   Huron Street  ·  步行区入口'),
  new Stop(
    new Spawn(332.427, 1.47, 13, 7),
    1.641,
    '22   Willcocks Common  ·  旧路面和石块',
    'Willcocks Common　步行区',
  ),
  new Stop(new Spawn(345.67, 2.08, -57, 9), 1.655, '23   Lash Miller  ·  围挡与脚手架'),
  new Stop(new Spawn(373.8, 1.84, 15, -4), 1.655, '24   Willcocks Common  ·  锁车环与下沉步道'),
  new Stop(new Spawn(408.413, 2.37, -54, 10), 1.645, '25   Davenport Wing  ·  施工中的转角'),
  new Stop(new Spawn(431.42, 10.785, 91, 9), 1.655, '26   Sidney Smith Hall  ·  南入口与步道'),
  new Stop(new Spawn(431.26, 24.46, 88, 4), 1.655, '27   Sidney Smith Hall  ·  长廊与楼梯'),
  new Stop(
    new Spawn(451.89, 22.14, -171, 9),
    1.655,
    '28   St George 西侧  ·  窗沿与绿篱',
    'St George Street　学院与宿舍',
  ),
  new Stop(new Spawn(445.75, 75.74, 125, 12), 1.625, '29   Sidney Smith Hall  ·  东侧柱廊'),
  new Stop(new Spawn(454.8, 2.22, 177, 3), 1.655, '30   St George Street  ·  从路口向西望'),
  new Stop(new Spawn(471.316, 3.771, -133, 9), 1.655, '31   St George 东侧  ·  过街信号灯'),
  new Stop(new Spawn(471.38, 43.8, 0, 12), 1.655, '32   Sir Daniel Wilson  ·  塔楼门洞'),
  new Stop(new Spawn(481, 43.803, 0, 0), 1.655, '33   University College  ·  黄砖拱廊'),
  new Stop(new Spawn(471.24, 69.605, 89, -3), 1.645, '34   St George 北段  ·  宿舍的围栏'),
  new Stop(new Spawn(471.227, 97.615, 52, 8), 1.655, '35   Morrison Hall  ·  咖啡馆与前院'),
  new Stop(
    new Spawn(479.765, 121.51, 12, 8),
    1.655,
    '36   Helen Gardiner Phelan Playhouse  ·  砖砌门廊',
    'Back Campus　剧场与球场',
  ),
  new Stop(new Spawn(491.76, 121.453, -9, 3), 1.655, '37   剧场东窗  ·  低窗与斜格栅'),
  new Stop(new Spawn(508.13, 121.703, -7, -9), 1.65, '38   Back Campus  ·  林下小径'),
  new Stop(new Spawn(532.302, 120.96, -6, -9), 1.655, '39   林荫道出口  ·  通往球场的砖径'),
  new Stop(new Spawn(541.718, 120.523, -22, -13), 1.65, '40   球场路口  ·  消火栓与紧急呼叫柱'),
  new Stop(new Spawn(547.117, 120.94, -2, 5), 1.655, '41   Soldiers’ Tower  ·  越过球场看钟塔'),
  new Stop(new Spawn(547.26, 129.711, 105, 7), 1.655, '42   Whitney Hall  ·  宿舍与球场之间'),
  new Stop(new Spawn(547.795, 168.61, 105, 2), 1.655, '43   Back Campus 北段  ·  围网与树下长椅'),
  new Stop(new Spawn(547.23, 185.07, 142, 2), 1.655, '44   北端岔路  ·  通往宿舍的短巷'),
  new Stop(
    new Spawn(161.44, -373.84, 111, 5),
    1.635,
    '45   College × Spadina  ·  北望环岛',
    'College Street　大学南缘',
  ),
  new Stop(new Spawn(178.44, -382.01, 19, 5), 1.66, '46   College 东行  ·  街角商铺'),
  new Stop(new Spawn(273.9, -383.01, 102, 16), 1.66, '47   College  ·  塔楼与裙房'),
  new Stop(new Spawn(291.25, -383.21, 22, 4), 1.62, '48   Huron × College'),
  new Stop(new Spawn(419.69, -385.14, 87, 9), 1.63, '49   214 College Street'),
  new Stop(new Spawn(482, -388.1, 31, 5), 1.66, '50   St George × College'),
  new Stop(new Spawn(585, -389.9, 177, 4), 1.66, '51   Henry Street  ·  向西'),
  new Stop(new Spawn(162.51, -341.49, 5, 3), 1.66, '52   College 北侧后巷', 'Spadina Crescent　建筑学院'),
  new Stop(new Spawn(145.55, -252, 90, 20), 1.65, '53   Daniels  ·  南立面'),
  new Stop(new Spawn(216.49, -186.93, 186, 5), 1.66, '54   环岛东侧  ·  Ursula Franklin'),
  new Stop(new Spawn(145, -128, -90, 11), 1.65, '55   Daniels  ·  北侧庭院'),
  new Stop(new Spawn(266.45, -186.2, -14, 4), 1.65, '56   Ursula Franklin  ·  东望', 'Huron Street　科研楼群'),
  new Stop(new Spawn(294.49, -254.1, 92, 4), 1.65, '57   Huron 南段'),
  new Stop(new Spawn(313.06, -114.22, 114, 5), 1.65, '58   Bancroft × Huron'),
  new Stop(new Spawn(261.16, -94.93, 174, 4), 1.65, '59   Bancroft Avenue'),
  new Stop(new Spawn(458.06, -319, 107, 7), 1.65, '60   St George  ·  北行', 'St George　工程学院'),
  new Stop(new Spawn(469.765, -255.49, 196, 18), 1.65, '61   Bahen Centre'),
  new Stop(new Spawn(456.21, -223.21, 119, 6), 1.65, '62   Galbraith Road'),
  new Stop(new Spawn(411, -196.57, 7, 6), 1.65, '63   Ursula Franklin × St George'),
  new Stop(new Spawn(533.42, 168.1, 103, 6), 1.65, '64   Whitney Hall  ·  贴楼小径'),
  new Stop(new Spawn(162.35, -378.04, 29, 8), 1.625, '65   便利店转角', 'College　街角近看'),
  new Stop(new Spawn(174.47, -381.14, 45, 3), 1.625, '66   货架与灯箱'),
  new Stop(new Spawn(192.91, -383.95, 160, -6), 1.625, '67   自行车道与候车亭'),
  new Stop(new Spawn(139.62, -379.51, 133, 9), 1.625, '68   268 College · 西北角'),
  new Stop(new Spawn(159.38, -349.03, 158, 22), 1.625, '69   484 Spadina · 住宅退台'),
  new Stop(new Spawn(243.92, -382.354, 104, 8), 1.625, '70   250 College · CAMH 正门'),
  new Stop(new Spawn(303.05, -385.72, 66, -19), 1.625, '71   过街坡道与盲道板'),
  new Stop(new Spawn(324.61, -388.15, 69, 12), 1.625, '72   230 College · Student Commons', '校园　建筑入口'),
  new Stop(new Spawn(440.51, -381.61, 81, 22), 1.625, '73   Koffler · 石阶与门厅'),
  new Stop(new Spawn(458, -271, 150, 20), 1.625, '74   Bahen · 玻璃雨棚'),
  new Stop(new Spawn(145.43, -235.67, 90, 12), 1.625, '75   Daniels · 南门石雕'),
  new Stop(new Spawn(144.38, -148.52, -89, 13), 1.625, '76   Daniels · 北庭院'),
  new Stop(new Spawn(204.43, -183.55, 179, 16), 1.625, '77   Daniels · 东侧新翼'),
  new Stop(new Spawn(449.43, -219.383, 172, 15), 1.625, '78   查德威克旧宅 · 门廊'),
  new Stop(new Spawn(477.41, -166.4, 12, 8), 1.625, '79   Myhal · 柱廊'),
  new Stop(new Spawn(325.08, -195.93, -77, 5), 1.625, '80   Anthropology · 门厅'),
  new Stop(new Spawn(314.37, -99.44, 179, 4), 1.625, '81   东侧入口', 'Bancroft　穿楼街道'),
  new Stop(new Spawn(300.85, -99.44, 1, 3), 1.625, '82   通道内部'),
  new Stop(new Spawn(279.35, -99.44, 1, 4), 1.625, '83   西侧入口'),
  new Stop(new Spawn(264.17, -102.59, 98, 8), 1.625, '84   Bancroft Building'),
  new Stop(new Spawn(198.993, -135.271, 48, 14), 1.625, '85   North Borden · 绿门'),
  new Stop(new Spawn(523.69, -388.6, 90, 19), 1.625, '86   Wallberg · 西门', 'College　工程楼与街车'),
  new Stop(new Spawn(590.22, -388.58, 90, 19), 1.625, '87   Wallberg · 东门'),
  new Stop(new Spawn(236.97, -383.5, -47, 3), 1.625, '88   506 Carlton · 西行电车'),
  new Stop(new Spawn(390.0, -176.0, 91.0, 5.0), 1.625, '89   McLennan · 车道旁步桥', '理学院　穿行实验楼'),
  new Stop(new Spawn(393.0, -133.0, 151.0, 6.0), 1.625, '90   物理楼入口与圆形广场'),
  new Stop(new Spawn(403.0, -91.0, 95.0, 6.0), 1.625, '91   Lash Miller · 格栅与水池'),
  new Stop(new Spawn(401.0, -56.0, 166.0, 5.0), 1.625, '92   化学庭院 · 遮阳伞与花架'),
  new Stop(new Spawn(389.0, -54.8, 180.0, 3.0), 1.625, '93   三孔天窗 · 东口'),
  new Stop(new Spawn(382.4, -54.8, 180.0, 8.0), 1.625, '94   三孔天窗 · 廊内'),
  new Stop(new Spawn(374.0, -54.43, 174.0, 4.0), 1.625, '95   穿廊西望 Huron'),
  new Stop(new Spawn(341.0, -54.0, 175.0, 13.0), 1.625, '96   Earth Sciences · 圆窗'),
  new Stop(new Spawn(290.0, -44.0, -88.0, 2.0), 1.625, '97   Forestry · 柱廊'),
  new Stop(new Spawn(440.0, -46.0, 180.0, 3.0), 1.625, '98   St George · 连廊'),
  new Stop(new Spawn(856.7, -387.7, 105.0, 19.0), 1.625, '99   Leslie Dan · 悬挑外廊', '校园南侧　药学院到大礼堂'),
  new Stop(new Spawn(774.6, -220.0, 92.0, 9.0), 1.625, '100   Medical Sciences · 南侧入口'),
  new Stop(new Spawn(768.0, -197.0, 176.0, 6.0), 1.625, '101   UTSU Welcome Path · 东端'),
  new Stop(new Spawn(745.0, -194.0, 157.0, 6.0), 1.625, '102   Macleod · 楼下通道'),
  new Stop(new Spawn(705.0, -176.0, 177.0, 3.0), 1.625, '103   Temerty Plaza · 石碑'),
  new Stop(new Spawn(638.0, -175.0, 194.0, 10.0), 1.625, '104   Convocation Hall · 东侧'),
  new Stop(new Spawn(629.0, -167.0, 211.0, 12.0), 1.625, '105   大礼堂 · 门廊与穹顶'),
  new Stop(new Spawn(599.0, -158.0, 84.0, 7.0), 1.625, '106   King’s College Circle · 西南侧'),
  new Stop(new Spawn(642.0, -89.0, 90.0, 9.0), 1.625, '107   Front Campus · 向北', '大学学院　草坪与钟楼'),
  new Stop(new Spawn(638.0, -47.0, 84.0, 14.0), 1.625, '108   University College · 全景'),
  new Stop(new Spawn(642.0, -15.0, 90.0, 27.0), 1.625, '109   University College · 门楼'),
  new Stop(new Spawn(676.0, -21.0, 145.0, 17.0), 1.625, '110   UC · 西望正立面'),
  new Stop(new Spawn(694.0, 74.8, -119.0, 6.0), 1.625, '111   Tower Road · 依墙南行'),
  new Stop(new Spawn(693.0, 79.0, 90.0, 22.0), 1.625, '112   Soldiers’ Tower · 南侧'),
  new Stop(new Spawn(693.0, 138.0, -89.0, 22.0), 1.625, '113   Back Campus · 从球场望钟楼'),
  new Stop(new Spawn(694.0, 115.0, -93.0, 12.0), 1.625, '114   钟楼 · 北侧石拱'),
  new Stop(new Spawn(693.4, 99.7, 87.0, 4.0), 1.625, '115   钟楼 · 内拱'),
  new Stop(new Spawn(730.0, 82.0, 25.0, 14.0), 1.625, '116   Hart House · 南立面'),
  new Stop(new Spawn(750.0, 81.5, 105.0, 13.0), 1.625, '117   Hart House · 铅窗与烟囱'),
  new Stop(new Spawn(736.0, 125.0, 62.0, 5.0), 1.625, '118   Hart House · 内院'),
  new Stop(new Spawn(326.79, 244.89, 58.0, 22.0), 1.625, '119   Robarts Common · 玻璃折面', '北校区　图书馆与书院'),
  new Stop(new Spawn(336.34, 253.22, 76.0, 19.0), 1.625, '120   Robarts Common · 门厅'),
  new Stop(new Spawn(331.4, 283.0, 88.0, 6.0), 1.625, '121   Huron · 自行车廊'),
  new Stop(new Spawn(716.03, 241.34, 90.0, 19.0), 1.625, '122   Trinity College · 正门'),
  new Stop(new Spawn(715.9, 274.51, 92.0, 5.0), 1.625, '123   Trinity · 穿楼门厅'),
  new Stop(new Spawn(717.2, 328.8, 267.0, 20.0), 1.625, '124   Trinity · 内院'),
  new Stop(new Spawn(680.0, 232.0, 70.0, 15.0), 1.625, '125   Trinity · 礼拜堂'),
  new Stop(new Spawn(791.2, 267.65, -72.0, 2.0), 1.625, '126   Philosopher’s Walk · 南门'),
  new Stop(new Spawn(796.51, 321.43, -36.0, 9.0), 1.625, '127   法学院 · 林下花床'),
  new Stop(new Spawn(799.1, 347.07, 0.0, 1.0), 1.625, '128   Bora Laskin · 石阶'),
  new Stop(new Spawn(797.05, 616.06, -90.0, 15.0), 1.625, '129   Alexandra Gates · 北端'),
  new Stop(new Spawn(613.0, 551.0, 17.0, 9.0), 1.625, '130   Varsity Stadium · 看台全景', '体育场与东侧学院'),
  new Stop(new Spawn(686.0, 473.0, 48.0, 6.0), 1.625, '131   Varsity · 跑道与东看台'),
  new Stop(new Spawn(644.1, 598.0, -90.0, 5.0), 1.625, '132   Varsity · 北弯道'),
  new Stop(new Spawn(1050.32, 344.1, 78.0, 19.0), 1.625, '133   Old Vic · 草坪与塔楼'),
  new Stop(new Spawn(1049.8, 363.9, 98.0, 17.0), 1.625, '134   Old Vic · 拱门与台阶'),
  new Stop(new Spawn(1098.0, 366.5, 3.0, 16.0), 1.625, '135   Burwash Hall · 过楼门洞'),
  new Stop(new Spawn(1086.4, 394.3, 88.0, 12.0), 1.625, '136   Burwash · 书院草坪'),
  new Stop(new Spawn(254.0, 72.13, -132.0, 2.0), 1.625, '137   New College · 弧形院落', '北区　学院庭院与林下台阶'),
  new Stop(new Spawn(444.84, 54.85, 157.0, 7.0), 1.625, '138   Sidney Smith · 东阶'),
  new Stop(new Spawn(431.72, 54.85, 141.0, 3.0), 1.625, '139   Sidney Smith · 格栅下'),
  new Stop(new Spawn(513.1, 186.33, 175.0, 5.0), 1.625, '140   Whitney Hall · 内院'),
  new Stop(new Spawn(527.56, -229.0, 270.0, 5.0), 1.625, '141   Galbraith · 中庭模拟连廊', '小路　庭院与廊道'),
  new Stop(new Spawn(527.55, -263.94, 88.0, 16.0), 1.625, '142   Galbraith Quad · 中庭'),
  new Stop(new Spawn(551.0, 338.38, 1.0, 3.0), 1.625, '143   St. Hilda’s · 沿墙通道'),
  new Stop(new Spawn(326.3, -27.97, -5.0, 7.0), 1.625, '144   Lash Miller · Huron 踏步'),
  new Stop(new Spawn(425.03, 118.35, 3.0, 1.0), 1.625, '145   服务庭院 · 南侧步道'),
  new Stop(
    new Spawn(1235.8, 235.95, 23.0, 24.0),
    1.625,
    '146   St. Basil’s · 南门',
    'St. Michael’s College　教堂与庭院',
  ),
  new Stop(new Spawn(1236.0, 229.0, 31.0, 39.0), 1.625, '147   St. Basil’s · 尖塔'),
  new Stop(new Spawn(1245.1, 234.3, 64.0, 24.0), 1.625, '148   St. Basil’s · 玫瑰窗'),
  new Stop(new Spawn(1273.11, 244.72, 69.0, 17.0), 1.625, '149   Odette Hall · 临街一侧'),
  new Stop(new Spawn(1234.0, 268.54, 0.0, 12.0), 1.625, '150   St. Basil’s · 西立面'),
  new Stop(new Spawn(1190.56, 245.79, 88.0, 19.0), 1.625, '151   Brennan Hall · 中庭'),
  new Stop(new Spawn(1180.3, 244.58, 50.0, 12.0), 1.625, '152   Brennan Hall · 西侧'),
  new Stop(new Spawn(1230.7, 254.76, 157.0, 10.0), 1.625, '153   St. Michael’s · 庭院'),
  new Stop(new Spawn(384.91, -315.36, 109, 8), 1.655, '154   Bahen Centre · 弧形悬挑门廊', '教学区　近路与后勤通道'),
  new Stop(new Spawn(352.82, -239.4, 88.6, 4), 1.655, '155   Ursula Franklin · 架空通道南口'),
  new Stop(new Spawn(353.477, -214.197, 88.6, 3), 1.655, '156   Ursula Franklin · 设备廊'),
  new Stop(new Spawn(523.107, -384.48, 84, 10), 1.655, '157   Wallberg · 西入口石阶'),
  new Stop(new Spawn(707.01, -385.819, 95, 17), 1.655, '158   Lassonde · 采矿学院石阶'),
  new Stop(new Spawn(815.7, 16.34, -20, 2), 1.655, '159   Wellesley West · 西桥口', '女王公园　桥上与桥下'),
  new Stop(new Spawn(837.71, 13.538, -9.22, 1), 1.655, '160   Wellesley West · 桥下人行道'),
  new Stop(new Spawn(830.71, 20.689, -88, -7), 1.655, '161   Queen’s Park Crescent · 桥上步道'),
  new Stop(new Spawn(519.48, -137.53, 180, 3), 1.655, '162   Myhal · 北侧步道', '教学区　沿路细节'),
  new Stop(new Spawn(537.32, -137.32, -157, -4), 1.655, '163   Myhal · 玻璃连桥与侧门台阶', '教学区　沿路细节'),
  new Stop(new Spawn(778.54, 20.81, 163.51, 3), 1.655, '164   Ziibiing · 青铜亭与石水渠', '景亭与庭园'),
  new Stop(new Spawn(641.72, 11.4, -90, -3), 1.655, '165   University College · 南门厅内', '入口与室内'),
  new Stop(
    Object.assign(new Spawn(692.36, 531.125, 173, -4), { floor: gallery }),
    1.655,
    '166   Varsity · 前排双梯平台',
    '体育场与东侧学院',
  ),
  new Stop(new Spawn(702.55, 499.73, 86, 4), 1.655, '167   Varsity · 架空看台下廊', '体育场与东侧学院'),
  new Stop(new Spawn(538.254, -135.25, 91.023, 9), 1.655, '168   Nona Macdonald · 访客中心南门', '入口与室内'),
  new Stop(new Spawn(940.38, -196.33, 90.87, 15), 1.655, '169   Queen’s Park · 安大略省议会大楼', '女王公园　省议会'),
  new Stop(new Spawn(939.66, -156.5, 90.84, 16), 1.655, '170   Ontario Legislature · 南门三拱廊'),
  new Stop(new Spawn(937.5, 18.5, -89.28, 17), 1.655, '171   Legislative Library · 北翼入口'),
  new Stop(new Spawn(849,637,-91,19), 1.655, '172   Royal Ontario Museum · 水晶馆', '布洛尔街　博物馆与音乐学院'),
  new Stop(new Spawn(939,531,180,20), 1.655, '173   ROM · 女王公园石拱门'),
  new Stop(new Spawn(750,638,-92,16), 1.655, '174   Royal Conservatory · 皇家音乐学院'),
  new Stop(new Spawn(430,634,-95,17), 1.655, '175   Bata Shoe Museum · 巴塔鞋博物馆'),
  new Stop(new Spawn(724.3,431,90,14), 1.655, '176   Varsity Arena · 冰球馆南门'),
  new Stop(new Spawn(720.3, -72.42, 1, 13), 1.655, '177   Gerstein Science Information Centre · 西门', '国王学院环路　科学图书馆'),
  new Stop(new Spawn(723.4, -143.6, 39, 16), 1.655, '178   Gerstein · 老馆与西塔'),
  new Stop(new Spawn(759.2, -17.81, -89, 11), 1.655, '179   Gerstein · 北阅览室'),
  new Stop(new Spawn(807.8, -96.3, 133, 17), 1.655, '180   Gerstein · 莫里森翼'),
  new Stop(new Spawn(562.62, -90.81, 179, 14), 1.655, '181   Knox College · 环路东门', '国王学院环路　西侧'),
  new Stop(new Spawn(569.68, -148.85, -136, 18), 1.655, '182   Simcoe Hall · 环路入口'),
  new Stop(new Spawn(558.6, -20.82, 173, 14), 1.655, '183   Prichard Alumni House · 校友楼'),
  new Stop(new Spawn(464.1, -91.04, -1, 19), 1.655, '184   Knox College · 圣乔治街'),
  new Stop(new Spawn(842.7, -125.07, 178, 12), 1.655, '185   Canadiana Gallery · 女王公园东门'),
  new Stop(new Spawn(822, -214, 180, 13), 1.655, '186   McMurrich · 东门', '国王学院环路　南侧'),
  new Stop(new Spawn(716, -164, -57, 11), 1.655, '187   Medical Sciences · 北入口'),
  new Stop(new Spawn(577, -226, 64, 13), 1.655, '188   Convocation Hall · 南院'),
  new Stop(new Spawn(562, -17, 44, 17), 1.625, '189   Croft Chapter House · 圆厅', '大学学院　两翼'),
  new Stop(new Spawn(675, 94, -150, 21), 1.625, '190   Laidlaw Wing · 北墙'),
  new Stop(new Spawn(796.34, -94.66, -92, 19), 1.655, '191   Gerstein · 老书库铅窗', '科学图书馆　老馆细部'),
  new Stop(new Spawn(730.46, -104.42, -1, 26), 1.655, '192   Gerstein · 西塔门廊'),
  new Stop(new Spawn(687.02, -88.65, 0, 9), 1.625, '193   Gerstein · 草坪全景'),
  new Stop(new Spawn(810.61, -110.83, -90, 14), 1.625, '194   Canadiana · 书库拱道'),
  new Stop(new Spawn(847, -225, -125, 15), 1.625, '195   Medical Sciences · 东塔', '医学科学楼　东侧与通道'),
  new Stop(new Spawn(779, -204, 134, 10), 1.625, '196   Macleod · 立面与连廊'),
  new Stop(new Spawn(800, -152, -90, 21), 1.625, '197   McMurrich · 北翼'),
  new Stop(new Spawn(632, -189, 180, 18), 1.625, '198   Convocation Hall · 东半圆窗', '大礼堂与纪念塔'),
  new Stop(new Spawn(697, 61, 95.36, 21), 1.625, '199   Soldiers’ Tower · 塔尖与金钟'),
  new Stop(new Spawn(756.53, -115.94, 90, 15), 1.625, '200   Gerstein · 老阅览室', '科学图书馆　室内'),
  new Stop(new Spawn(756.53, -96.74, -90, 14), 1.625, '201   Gerstein · 老阅览室三连拱'),
  new Stop(new Spawn(587, 35, 0, 8), 1.625, '202   University College · 西拱', '大学学院　内院'),
  new Stop(new Spawn(650, 43, 119, 14), 1.625, '203   Laidlaw · 内院'),
  new Stop(new Spawn(815, -230, -158, 10), 1.625, '204   UTSU Welcome Path · 坡道', '医学科学楼　迎宾坡道'),
  new Stop(new Spawn(796, -228, -6, 7), 1.625, '205   UTSU Welcome Path · 东出口'),
  new Stop(new Spawn(792.31, -1.91, -115, 8), 1.625, '206   Gerstein · 莫里森悬窗', '科学图书馆　北侧草地'),
  new Stop(new Spawn(784.03, 411.4, -109, -4), 1.625, '207   Philosopher’s Walk · 露天剧场', '哲学家小径'),
  new Stop(new Spawn(796.1, 401.61, 178, -3), 1.625, '208   Edward Johnson · 步行桥'),
  new Stop(new Spawn(790.34, 534.31, 72, 2), 1.625, '209   Philosopher’s Walk · 博物馆林荫道'),
  new Stop(new Spawn(928, -383, 90, 0), 1.655, '210   Queen’s Park Station · 女王公园地铁站', '大学大道　地铁与布洛尔街'),
  new Stop(new Spawn(940, 284, 90, -3), 1.655, '211   Museum Station Park Entrance · 博物馆站公园入口'),
  new Stop(new Spawn(927.74, 473, -90, -5), 1.655, '212   Museum Station West · 博物馆站西口'),
  new Stop(new Spawn(951.3, 435, 90, -5), 1.655, '213   Museum Station East · 博物馆站东口'),
  new Stop(new Spawn(925.84, 548, 86, 2), 1.655, '214   Queen’s Park at the ROM · 女王公园大道'),
  new Stop(new Spawn(923.12, 617.88, 49, 12), 1.655, '215   Bloor and Avenue Road · 布洛尔街与大道路'),
  new Stop(new Spawn(938.8, 616.44, 139, 17), 1.655, '216   Park Hyatt Toronto · 多伦多柏悦酒店'),
  new Stop(new Spawn(951.47, 619, 72, 17), 1.655, '217   Church of the Redeemer · 救赎主教堂'),
  new Stop(new Spawn(979, 635.51, 35, 6), 1.655, '218   Louis Vuitton and Tiffany · 路易威登与蒂芙尼'),
  new Stop(new Spawn(1062, 636.25, 58, 8), 1.655, '219   Gucci on Bloor · 古驰与约克维尔商街'),
  new Stop(new Spawn(1087, 636.4, -82, 9), 1.655, '220   The Colonnade · 柱廊商场'),
  new Stop(new Spawn(1108.61, 637.33, 90, 0), 1.655, '221   Bay Station at 110 Bloor · 贝街站布洛尔街入口'),
  new Stop(new Spawn(1195, 636.6, 88, 6), 1.655, '222   Hermès and Burberry · 爱马仕与博柏利'),
  new Stop(new Spawn(842, 618, 76, 17), 1.655, '223   Exhibit Residences · 博物馆对街公寓'),
  new Stop(Object.assign(new Spawn(0, 0, 78, 0), platformView), 1.655, '224   Museum Station · 岛式站台'),
  new Stop(Object.assign(new Spawn(0, 0, -23, 0), concourseView), 1.655, '225   Museum Station · 地下站厅'),
  ...parkViews.map(([, x, y, yaw, pitch, zh, en], i) =>
    new Stop(new Spawn(x, y, yaw, pitch), 1.625, (parkFirst + i) + '   ' + en + ' · ' + zh,
      i === 0 ? 'Queen’s Park East　女王公园东侧' : null)),
  ...robartsViews.map(([, x, y, yaw, pitch, zh, en], i) =>
    new Stop(new Spawn(x, y, yaw, pitch), 1.625, (robartsFirst + i) + '   ' + en + ' · ' + zh,
      i === 0 ? 'Robarts Library　罗巴茨图书馆周边' : null)),
  ...queensViews.map(([, x, y, yaw, pitch, zh, en], i) =>
    new Stop(new Spawn(x,y,yaw,pitch),1.625,(queensFirst+i)+'   '+en+' · '+zh,
      i===0?'Queen’s Park　女王公园':i===10?'St Thomas and Bloor　圣托马斯街与布洛尔街':i===27?'Bay Street　海湾街':i===35?'Trinity College　圣三一学院':null)),
  new Stop(new Spawn(582.6, 271.06, 180, 25), 1.625, '395   Massey College · 梅西学院门楼', 'Devonshire and Hoskin　书院与庭院'),
  new Stop(new Spawn(594, 282, 16, 9), 1.625, '396   Munk School · 蒙克学院庭院'),
  new Stop(new Spawn(726.2, 219.92, -90, 23), 1.625, '397   Wycliffe College · 威克利夫学院门廊'),
  new Stop(new Spawn(471.2, -18, 0, 15), 1.625, '398   School of Graduate Studies · 研究生院'),
  new Stop(new Spawn(471.28, -54.02, 29, 14), 1.625, '399   SGS Student Services · 研究生院学生服务'),
  new Stop(new Spawn(893.6, 365.46, 241.6, 14), 1.625, '400   Flavelle House · 弗拉维尔楼', 'Queen’s Park　法学院庭院'),
  new Stop(new Spawn(872, 403.31, 179, 13), 1.625, '401   Edward Johnson Building · 音乐学院'),
  new Stop(new Spawn(638, -264.87, 180, 18), 1.625, '402   Sandford Fleming Building · 弗莱明楼', 'King’s College Road　工程楼'),
  ...bloorViews.map(([x,y,yaw,pitch,zh,en],i) =>
    new Stop(new Spawn(x,y,yaw,pitch),1.655,(bloorFirst+i)+'   '+en+' · '+zh,i===0?'Bloor Street　布洛尔街':null)),
];

// Append after all existing public numbers, including the Bloor project.
export const axisBase = list.length;
for(const [i,[zh,en,x,y,yaw,pitch]] of axisStops.entries()) {
  list.push(new Stop(new Spawn(x,y,yaw*180/Math.PI,pitch*180/Math.PI),1.635,
    (axisBase+i+1)+'   '+en+' · '+zh, i===0?'Avenue Road　大道路':i===13?'University Avenue　大学大道':null));
}

export const yongeBase=list.length;
for(const [i,[zh,en,x,y,yaw,pitch]] of yongeStops.entries()){
  list.push(new Stop(new Spawn(x,y,yaw*180/Math.PI,pitch*180/Math.PI),1.635,
    (yongeBase+i+1)+'   '+en+' · '+zh, i===0?'Yonge Street　央街':null));
}

export const collegeBase = list.length;
for (const [i,[en,zh,x,y,yaw,pitch]] of collegeViews.entries()) {
  list.push(new Stop(new Spawn(x,y,yaw,pitch),1.625,
    (collegeBase+i+1)+'   '+en+' · '+zh, i===0?'Athletic Centre & University College　体育中心与大学学院':null));
}

export const spadinaBase = list.length;
for(const [i,[zh,en,x,y,yaw,pitch]] of northStops.entries()) {
  list.push(new Stop(new Spawn(x,y,yaw,pitch),1.635,
    (spadinaBase+i+1)+'   '+en+' · '+zh,i===0?'Spadina Road　士巴丹拿路':null));
}

// Only off-line stills start at a chosen instant. The in-game menu
// preserves the live clock and avoids occupied camera marks.
if(list.length!==marketBase)throw Error('Spadina index changed');
for (const [i,s] of downtown.entries()) {
  const {x,y,yaw,pitch}=s.pose;
  list.push(new Stop(new Spawn(x+east,y+north,yaw,pitch),s.eye,
    (marketBase+i+1)+'   '+s.title.replace(/^\d+\s+/,''),i===0?'Chinatown　唐人街':s.group));
}
for (const [i,[zh,en,x,y,yaw,pitch]] of linkStops.entries()) {
  list.push(new Stop(new Spawn(x,y,yaw,pitch),1.63,(list.length+1)+'   '+en+' · '+zh,i===0?'Kensington Market　肯辛顿市场':null));
}
export const cityBase=list.length;
for (const [i,[zh,en,x,y,yaw,pitch]] of cityStops.entries()) {
  list.push(new Stop(new Spawn(x,y,yaw,pitch),1.63,(list.length+1)+'   '+en+' · '+zh,cityGroup(i)));
}
export const stillAt = [
  1.04, 1.5, 3.18, 4.53, 2.1, 2.15, 2.445, 2.22, 1.5, 3.221, 2.33, 1.1, 3.3, 2.5, 2.116, 1.1, 0.41, 0.5, 0.25, 1.613,
  1.16, 2.46, 2.82, 3.214, 3.03, 1.1, 1.6, 2.1, 1.23, 0.1, 0.88, 4.54, 4.96, 0.91, 4.16, 1.15, 3.61, 3.91, 3.486, 1.61,
  0.53, 2.338, 2.81, 3.87, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3,
  1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3,
  1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3,
  1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3,
  1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3,
  1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3,
  1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3,
  1.3, 1.3, 1.3, 1.3,
  1.3, 1.3, 1.3, 1.3,
  1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3,
  1.3, 1.3, 1.3, 1.3, 1.3, 1.3,
  1.3, 1.3, 1.3,
  1.3, 1.3, 1.3, 1.3, 1.3,
  1.3, 1.3, 1.3,
  1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3,
  1.3, 1.3,
  ...parkViews.map(() => 1.3),
  ...robartsViews.map(() => 1.3),
  ...queensViews.map(() => 1.3),
  1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3,
  ...bloorViews.map(() => 1.3),
  ...axisStops.map(()=>1.3),
  ...yongeStops.map(()=>1.3),
  ...collegeViews.map(()=>1.3),
  ...northStops.map(()=>1.3),
  ...marketTimes,
  ...linkStops.map(()=>1.3),
  ...cityStops.map(()=>1.4),
];

export function locationsLanding(wanted, boxes, fixed, traffic) {
  let clear = (p) => {
    if (blocked(p.x, p.y, boxes, p.floor)) {
      return false;
    }
    for (let j = fixed; j < boxes.length; ++j) {
      let b = boxes[j];
      if (Math.hypot(p.x - clamp(p.x, b.left, b.right), p.y - clamp(p.y, b.bottom, b.top)) < 0.52) {
        return false;
      }
    }
    if (traffic.started) {
      for (let w of traffic.roots) {
        if (Math.hypot(w.x - p.x, w.y - p.y) < 0.64) {
          return false;
        }
      }
    }
    return true;
  };
  if (clear(duplicate(wanted))) {
    return wanted;
  }
  let walls = boxes.slice(0, fixed).map((b) => ({ ...b }));
  for (let r of walls) {
    r.left -= 0.05;
    r.bottom -= 0.05;
    r.right += 0.05;
    r.top += 0.05;
  }
  // A turning coach can leave no clear landing within 1.8 m. Extend
  // only for targets inside the moving body. Keep clearance, ground
  // and intervening wall checks unchanged, including for saved stops.
  const aboard = boxes.slice(fixed).some(b =>
    wanted.x >= b.left && wanted.x <= b.right && wanted.y >= b.bottom && wanted.y <= b.top);
  const rings = aboard ? 15 : 10;
  for (let k = 1; k <= rings; k++) {
    for (let j = 0; j < 16; j++) {
      let a = j * 0.392699082,
        r = 0.18 * k;
      let p = duplicate(wanted);
      p.x += r * Math.cos(a);
      p.y += r * Math.sin(a);
      if (!clear(duplicate(p)) || Math.abs(surface(p.x, p.y) - surface(wanted.x, wanted.y)) > 0.15) {
        continue;
      }
      let path = true;
      for (let s = 1; s <= k && path; s++) {
        let x = wanted.x + ((p.x - wanted.x) * s) / k,
          y = wanted.y + ((p.y - wanted.y) * s) / k;
        path = !blocked(x, y, walls);
      }
      if (path) {
        return p;
      }
    }
  }
  return null;
}
