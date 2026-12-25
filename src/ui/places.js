import { hockey } from '../simulation/campus/site-levels.js';
import { overlap, onDeck } from '../simulation/campus/bridge.js';
import { aboveStand, stackedFlight, upperFloor } from '../simulation/campus/grandstand.js';
import { lineDist } from '../simulation/campus/paths.js';

// Public place names, keyed by the existing M numbers. The longer camera
// notes in simulation/*/locations.js are for the modelling and QA tools.
export const districts = {
  Campus: '多伦多大学 · University of Toronto',
  Chinatown: '唐人街 · Chinatown',
};

const Campus = {
  1: '罗伯特街 · Robert Street',
  2: '哈博德村 · Harbord Village',
  3: '罗伯特街 · Robert Street',
  4: '威尔科克斯街 · Willcocks Street',
  5: '威尔科克斯街 · Willcocks Street',
  6: '士巴丹拿大道 · Spadina Avenue',
  7: '士巴丹拿街车站 · Spadina Streetcar Stop',
  8: '士巴丹拿站台 · Spadina Platform',
  9: '士巴丹拿站台 · Spadina Platform',
  10: '新学院 · New College',
  11: '威尔科克斯街45号 · 45 Willcocks Street',
  12: '新学院三号楼 · New College III',
  13: '威尔逊楼 · Wilson Hall',
  14: '教职员俱乐部 · The Faculty Club',
  15: '威尔科克斯街33号 · 33 Willcocks Street',
  16: '威尔科克斯街 · Willcocks Street',
  17: '艾维图书馆 · D. G. Ivey Library',
  18: '地球科学中心 · Earth Sciences Centre',
  19: '艾维图书馆 · Ivey Library',
  20: '休伦街300号 · 300 Huron Street',
  21: '休伦街 · Huron Street',
  22: '威尔科克斯广场 · Willcocks Common',
  23: '拉什米勒楼 · Lash Miller',
  24: '威尔科克斯广场 · Willcocks Common',
  25: '达文波特翼楼 · Davenport Wing',
  26: '西德尼史密斯楼 · Sidney Smith Hall',
  27: '西德尼史密斯楼门厅 · Sidney Smith Hall Lobby',
  28: '圣乔治街 · St. George Street',
  29: '西德尼史密斯楼 · Sidney Smith Hall',
  30: '圣乔治街 · St. George Street',
  31: '圣乔治街 · St. George Street',
  32: '丹尼尔威尔逊楼 · Sir Daniel Wilson Hall',
  33: '大学学院拱廊 · University College Arcade',
  34: '圣乔治街 · St. George Street',
  35: '莫里森楼 · Morrison Hall',
  36: '菲兰剧场 · Helen Gardiner Phelan Playhouse',
  37: '菲兰剧场 · Phelan Playhouse',
  38: '后校园 · Back Campus',
  39: '后校园步道 · Back Campus Path',
  40: '后校园球场 · Back Campus Fields',
  41: '后校园球场 · Back Campus Fields',
  42: '惠特尼楼 · Whitney Hall',
  43: '后校园球场 · Back Campus Fields',
  44: '惠特尼楼步道 · Whitney Hall Path',
  45: '学院街与士巴丹拿大道 · College & Spadina',
  46: '学院街 · College Street',
  47: '学院街 · College Street',
  48: '休伦街与学院街 · Huron & College',
  49: '学院街214号 · 214 College Street',
  50: '圣乔治街与学院街 · St. George & College',
  51: '亨利街 · Henry Street',
  52: '学院街后巷 · College Street Lane',
  53: '丹尼尔斯建筑学院 · Daniels Faculty',
  54: '士巴丹拿环岛 · Spadina Crescent',
  55: '丹尼尔斯庭院 · Daniels Courtyard',
  56: '厄休拉富兰克林街 · Ursula Franklin Street',
  57: '休伦街 · Huron Street',
  58: '班克罗夫特大道与休伦街 · Bancroft & Huron',
  59: '班克罗夫特大道 · Bancroft Avenue',
  60: '圣乔治街 · St. George Street',
  61: '巴亨中心 · Bahen Centre',
  62: '加尔布雷思路 · Galbraith Road',
  63: '厄休拉富兰克林街与圣乔治街 · Ursula Franklin & St. George',
  64: '惠特尼楼 · Whitney Hall',
  65: '学院街与士巴丹拿大道 · College & Spadina',
  66: '学院街 · College Street',
  67: '学院街街车站 · College Streetcar Stop',
  68: '学院街268号 · 268 College Street',
  69: '士巴丹拿大道484号 · 484 Spadina Avenue',
  70: '学院街250号 · 250 College Street',
  71: '休伦街与学院街 · Huron & College',
  72: '学生中心 · Student Commons',
  73: '科夫勒中心 · Koffler Centre',
  74: '巴亨中心 · Bahen Centre',
  75: '丹尼尔斯建筑学院 · Daniels Faculty',
  76: '丹尼尔斯庭院 · Daniels Courtyard',
  77: '丹尼尔斯新翼 · Daniels New Wing',
  78: '加尔布雷思路 · Galbraith Road',
  79: '迈哈尔中心 · Myhal Centre',
  80: '人类学系 · Anthropology',
  81: '班克罗夫特通道东口 · Bancroft Passage East Entrance',
  82: '班克罗夫特通道 · Bancroft Passage',
  83: '班克罗夫特通道西口 · Bancroft Passage West Entrance',
  84: '班克罗夫特楼 · Bancroft Building',
  85: '北博登楼 · North Borden',
  86: '沃尔伯格楼西门 · Wallberg West Entrance',
  87: '沃尔伯格楼东门 · Wallberg East Entrance',
  88: '卡尔顿街车站 · 506 Carlton Stop',
  89: '麦克伦南物理楼 · McLennan Physics',
  90: '麦克伦南广场 · McLennan Plaza',
  91: '拉什米勒楼 · Lash Miller',
  92: '化学庭院 · Chemistry Courtyard',
  93: '化学楼连廊东口 · Chemistry Passage East Entrance',
  94: '化学楼连廊 · Chemistry Passage',
  95: '化学楼连廊西口 · Chemistry Passage West Entrance',
  96: '地球科学中心 · Earth Sciences Centre',
  97: '林学院 · Forestry',
  98: '圣乔治街连廊 · St. George Passage',
  99: '莱斯利丹药学院 · Leslie Dan Faculty of Pharmacy',
  100: '医学科学楼 · Medical Sciences',
  101: '学生会迎宾步道 · UTSU Welcome Path',
  102: '麦克劳德通道 · Macleod Passage',
  103: '特默蒂广场 · Temerty Plaza',
  104: '大礼堂东侧 · Convocation Hall East',
  105: '大礼堂 · Convocation Hall',
  106: '国王学院环路 · King’s College Circle',
  107: '前校园 · Front Campus',
  108: '大学学院草坪 · University College Lawn',
  109: '大学学院 · University College',
  110: '大学学院 · University College',
  111: '钟塔路 · Tower Road',
  112: '士兵纪念塔 · Soldiers’ Tower',
  113: '后校园 · Back Campus',
  114: '士兵纪念塔拱门 · Soldiers’ Tower Arch',
  115: '士兵纪念塔通道 · Soldiers’ Tower Passage',
  116: '哈特之家 · Hart House',
  117: '哈特之家 · Hart House',
  118: '哈特之家内院 · Hart House Courtyard',
  119: '罗巴茨图书馆 · Robarts Library',
  120: '罗巴茨学习中心 · Robarts Common',
  121: '休伦街 · Huron Street',
  122: '三一学院 · Trinity College',
  123: '三一学院门厅 · Trinity College Hallway',
  124: '三一学院内院 · Trinity College Quad',
  125: '三一学院礼拜堂 · Trinity College Chapel',
  126: '哲学家小径 · Philosopher’s Walk',
  127: '法学院 · Faculty of Law',
  128: '博拉拉斯金法律图书馆 · Bora Laskin Law Library',
  129: '亚历山德拉门 · Alexandra Gates',
  130: '校体育场 · Varsity Stadium',
  131: '校体育场跑道 · Varsity Track',
  132: '校体育场跑道 · Varsity Track',
  133: '维多利亚学院草坪 · Victoria College Lawn',
  134: '维多利亚学院 · Victoria College',
  135: '伯沃什楼 · Burwash Hall',
  136: '伯沃什庭院 · Burwash Quad',
  137: '新学院 · New College',
  138: '西德尼史密斯楼 · Sidney Smith Hall',
  139: '西德尼史密斯楼 · Sidney Smith Hall',
  140: '惠特尼楼内院 · Whitney Hall Courtyard',
  141: '加尔布雷思连廊 · Galbraith Passage',
  142: '加尔布雷思中庭 · Galbraith Quad',
  143: '圣希尔达学院 · St. Hilda’s College',
  144: '拉什米勒楼 · Lash Miller',
  145: '后勤庭院 · Service Court',
  146: '圣巴西尔教堂南门 · St. Basil’s South Entrance',
  147: '圣巴西尔教堂 · St. Basil’s Church',
  148: '圣巴西尔教堂 · St. Basil’s Church',
  149: '奥黛特楼 · Odette Hall',
  150: '圣巴西尔教堂 · St. Basil’s Church',
  151: '布伦南楼中庭 · Brennan Hall Courtyard',
  152: '布伦南楼 · Brennan Hall',
  153: '圣迈克尔学院 · St. Michael’s College',
  154: '巴亨中心 · Bahen Centre',
  155: '厄休拉富兰克林通道 · Ursula Franklin Passage',
  156: '厄休拉富兰克林通道 · Ursula Franklin Passage',
  157: '沃尔伯格楼 · Wallberg',
  158: '拉松德矿业学院 · Lassonde Mining',
  159: '韦尔斯利西街 · Wellesley Street West',
  160: '韦尔斯利西街桥下步道 · Wellesley West Underpass',
  161: '女王公园新月路桥 · Queen’s Park Crescent Bridge',
  162: '迈哈尔中心步道 · Myhal Path',
  163: '迈哈尔中心连桥 · Myhal Skybridge',
  164: '齐比英庭园 · Ziibiing',
  165: '大学学院南门厅 · University College South Lobby',
  166: '校体育场看台 · Varsity Grandstand',
  167: '校体育场看台下廊 · Varsity Undercroft',
  168: '诺娜麦克唐纳访客中心 · Nona Macdonald Visitors Centre',
  169: '安大略省议会大楼 · Ontario Legislative Building',
  170: '安省议会南门 · Ontario Legislature South Entrance',
  171: '省议会图书馆北翼 · Legislative Library North Wing',
  172: '皇家安大略博物馆 · Royal Ontario Museum',
  173: '皇家安大略博物馆石拱门 · ROM Queen’s Park Entrance',
  174: '皇家音乐学院 · Royal Conservatory of Music',
  175: '巴塔鞋博物馆 · Bata Shoe Museum',
  176: '校队冰球馆 · Varsity Arena',
};

const Chinatown = {
  1: '福顺小馆 · Fu Shun Stone Pot',
  2: '雷克萨尔药房 · Rexall Pharmacy',
  3: '唐人街百货 · Chinatown Mart',
  4: '嘿小面 · Hey Noodles',
  5: '加拿大皇家银行 · RBC Royal Bank',
  6: '登打士西街 · Dundas Street West',
  7: '满庭芳 · House of Gourmet',
  8: '福顺小馆 · Fu Shun Stone Pot',
  9: '加拿大纪念品店 · Canada Gifts',
  10: '登打士西街 · Dundas Street West',
  11: '登打士街车站 · 505 / 305 Dundas Stop',
  12: '加拿大国民银行 · National Bank',
  13: '华南药材行 · South China Herbs',
  14: '福顺小馆 · Fu Shun Stone Pot',
  15: '嘿小面 · Hey Noodles',
  16: '加拿大纪念品店 · Canada Gifts',
  17: '休伦街茶店 · Huron Street Tea Shop',
  18: '登打士西街 · Dundas Street West',
  19: '登打士西街 · Dundas Street West',
  20: '登打士西街 · Dundas Street West',
  21: '休伦街与登打士西街 · Huron & Dundas West',
  22: '休伦街75号 · 75 Huron Street',
  23: '休伦街与登打士西街 · Huron & Dundas West',
  24: '悦来自助快餐 · Yue Lai Buffet',
  25: '浪漫发廊 · Romantic Hair',
  26: '登打士西街 · Dundas Street West',
  27: '休伦街 · Huron Street',
  28: '休伦街 · Huron Street',
  29: '登打士西街 · Dundas Street West',
  30: '休伦广场 · Huron Square',
  31: '多伦多华人福音堂 · Chinese Gospel Church of Toronto',
  32: '登打士街巷 · Dundas Lane',
  33: '地下车库 · Underground Garage',
  34: '华南药材行 · South China Herbs',
  35: '北后巷 · North Lane',
  36: '休伦广场 · Huron Square',
  37: '南后巷 · South Lane',
  38: '士巴丹拿大道 · Spadina Avenue',
};

const titles = { Campus, Chinatown };
const aliases = {
  Campus: { 7: '510 Spadina', 8: 'TTC', 45: 'Spadina × College', 70: 'CAMH', 72: '230 College', 109: 'UC', 134: 'Old Vic', 169: 'Queen’s Park 女王公园 安省议会 Parliament Ontario Legislature',
    172: 'ROM 水晶馆 皇家安省博物馆 Michael Lee-Chin Crystal',
    174: 'RCM Koerner Hall McMaster Hall Ihnatowycz Mazzoleni',
    175: '贝塔鞋履博物馆 鞋子博物馆', 176: '冰场 冰球场 体育馆 Hockey' },
  Chinatown: { 3: '唐人街百貨商場', 5: 'RBC Bank RBC银行', 38: '龙城商场 Dragon City Mall' },
};
export function placesFor(zone, stops) {
  return stops.map(([x, y], index) => ({
    x, y, index, code: 'M' + (index + 1), title: titles[zone][index + 1], alias: aliases[zone][index + 1],
  }));
}

// Label centres are distinct from the public entrances. A number links a
// label to its stop. Labels without a stop use the pedestrian network.
const landmarks = {
  Campus: [
    [643, -70, 107],
    [764, 25, 164],
    [622, 41, 109],
    [373, 255, 120, Campus[119]],
    [138, -194, 75],
    [730, 129, 116],
    [681, 308, 122],
    [939, -95, 169],
    [854, 566, 172],
    [748, 586, 174],
    [428, 607, 175],
    [733, 493, 176],
    [960, 96, null, '女王公园 · Queen’s Park'],
    [1121, 371, 134],
    [255, 52, 137],
    [596, -198, 105],
    [1131, 190, 153],
    [643, 534, 130],
    [399, -282, 154],
    [382, 66, 26],
    [502, -111, null, '诺克斯学院 · Knox College'],
    [766, -249, 100],
    [612, 155, 113],
    [382, -32, 91],
    [491, 186, 140, Campus[42]],
    [815, 462, 126],
    [796, 332, 127],
    [561, -358, 86, Campus[157]],
    [452, 409, null, '罗特曼管理学院 · Rotman School'],
    [819, 556, null, '音乐学院 · Faculty of Music'],
    [716, 73, 112],
    [98, -394, 45],
    [344, 208, null, '哈博德街 · Harbord Street'],
    [392, -140, 90, Campus[89]],
    [526, -166, 79],
    [133, -6, null, Campus[4]],
    [775, 630, null, '布洛尔西街 · Bloor Street West'],
  ],
  Chinatown: [
    [152.8, 16, 30],
    [31, 13, 2],
    [20, -23, 12],
    [74, 13, 14],
    [107, 14, 5],
    [181, 16, 31, '华人福音堂 · Chinese Gospel Church'],
    [78, 51, 35],
    [84, -51, 37],
    [42, -21, 13],
    [157, -27, 28],
    [-29, 14, null, '丰业银行 · Scotiabank', -23, 3],
    [-29, -28, 38, '龙城商场 · Dragon City Mall'],
  ],
};
export function labelsFor(zone, places) {
  return landmarks[zone].map(([cx, cy, number, text, x = cx, y = cy]) => {
    const stop = number ? places[number - 1] : null;
    return { ...(stop ?? { x, y }), cx, cy, title: text ?? stop.title };
  });
}

export const normalize = (text) => text.normalize('NFKC').toLowerCase()
  .replace(/[‘’'\s.·&×/-]+/g, '')
  .replaceAll('華', '华').replaceAll('藥', '药').replaceAll('順', '顺').replaceAll('館', '馆')
  .replaceAll('倫', '伦').replaceAll('龍', '龙').replaceAll('場', '场').replaceAll('廣', '广');

export function matches(places, query) {
  const input = normalize(query);
  const id = input.match(/^m?(\d+)$/);
  if (id) return places.filter((item) => item.index === Number(id[1]) - 1);
  const results = places.filter(({ title, alias }) => normalize(title).includes(input) || (alias && normalize(alias).includes(input)));
  if (!input) return results;
  const exact = (item) => item.title.split(' · ').some((part) => normalize(part) === input);
  return results.sort((a, b) => Number(exact(b)) - Number(exact(a)));
}

// Use the same levels as walking. The closest camera can be on a different
// floor, or on the far side of a street from the player.
export function currentPlace(zone, streets, { x, y, floor }, nearest, squaredDistance) {
  const stop = titles[zone][nearest + 1];
  for (const [cx, cy, number, text, px = cx, py = cy] of landmarks[zone]) {
    if (!number && Math.hypot(x - px, y - py) < (zone === 'Campus' ? 10 : 3) && squaredDistance > 4) return text;
  }
  if (zone === 'Chinatown') {
    if (squaredDistance < 3 ** 2) return stop;
    if (x > -26 && x < 15) return Chinatown[38];
    if (y >= -15 && y <= 4) return Chinatown[6];
    if (x > 145 && x < 163) return y > 0 && y < 28 ? Chinatown[30] : Chinatown[27];
    if (y > 45 && y < 56) return Chinatown[35];
    if (y < -37 && y > -57) return Chinatown[37];
    return squaredDistance < 10 ** 2 ? stop : districts.Chinatown;
  }
  if (overlap(x, y)) return onDeck(x, y, floor) ? Campus[161] : Campus[160];
  if (aboveStand(x, y) || stackedFlight(x, y)) return upperFloor(x, y, floor) ? Campus[166] : Campus[167];
  if (squaredDistance < 6 ** 2) return stop;
  if (hockey(x, y)) return Campus[40];
  if (Math.hypot(x - 642, y + 93) < 62) return Campus[107];
  let closest, best = Infinity;
  for (const [title, radius, points] of streets ?? []) {
    for (let i = 1; i < points.length; i++) {
      const [a, b] = points[i - 1], [u, v] = points[i];
      if (x < Math.min(a, u) - radius || x > Math.max(a, u) + radius ||
          y < Math.min(b, v) - radius || y > Math.max(b, v) + radius) continue;
      const distance = lineDist(x, y, [a, b, u, v]);
      if (distance <= radius && distance < best) {
        closest = title;
        best = distance;
      }
    }
  }
  return closest ?? (squaredDistance < 30 ** 2 ? stop : districts.Campus);
}
