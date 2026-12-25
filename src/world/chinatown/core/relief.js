import { scene, M } from '../../../engine/geometry/context.js';
import { bespoke } from '../buildings/china-signs.js';
import { Z } from '../../../simulation/chinatown/coordinates.js';
import { label } from '../buildings/letters.js';
import { clamp } from '../../../engine/geometry/math.js';

export class Fascia {
  constructor(bg = 0, fg = 0, lines = []) {
    this.bg = bg;
    this.fg = fg;
    this.lines = lines;
  }
}

let reliefStyles;
export function relief(a, b, c, d, mat) {
  if (
    !mat.tex ||
    mat.size ||
    Math.abs(d.sub(a).z) < 0.073 ||
    b.sub(a).len() < 0.12 ||
    Math.abs(b.sub(a).z) > 0.028 ||
    scene.joint
  ) {
    return;
  }
  if (bespoke(a.clone(), b.clone(), c.clone(), d.clone(), mat)) {
    return;
  }
  let styles = (reliefStyles ??= Object.fromEntries([
    ['rex', new Fascia(0x27b6bd, 0xfcf7e7, ['Rexall', 'DRUGSTORE'])],
    ['pharmacy', new Fascia(0x21acb9, 0xfcf7e7, ['藥 店 PHARMACY'])],
    ['yue', new Fascia(0xb72525, 0xfcf7e7, ['悦 来 自 助 快 餐', 'Yue Lai Buffet • A Y C E'])],
    ['town', new Fascia(0xbe291d, 0xffd060, ['唐 人 街 百 貨 商 場', 'CHINATOWN MART'])],
    ['bbq', new Fascia(0xb72525, 0xffd060, ['满 庭 芳 鲜 烧 腊 粉 面', 'HOUSE OF GOURMET B.B.Q. NOODLE RESTAURANT'])],
    ['full', new Fascia(0xb72525, 0xffd060, ['滿庭芳'])],
    ['stone', new Fascia(0xfcf7e7, 0x24242a, ['福 顺 小 馆', 'FU SHUN STONE POT'])],
    ['spice', new Fascia(0x1e2023, 0xeeeadf, ['张亮麻辣烫 ZHANGLIANG'])],
    ['eyes', new Fascia(0xe1d7c3, 0xb72525, ['光 明 眼 鏡', 'BRIGHT EYES OPTICAL'])],
    ['trade', new Fascia(0xf1dfc4, 0x803e24, ['南 美 參 茸 藥 行', 'NAM MY TRADING CO.'])],
    ['hey', new Fascia(0xffd060, 0x24242a, ['HEY • NOODLES'])],
    ['hair', new Fascia(0x402628, 0xfcf7e7, ['浪 漫 • HAIR'])],
    ['magic', new Fascia(0x24242a, 0xffd060, ['西 域 食 府', 'Magical Taste of China'])],
    ['tai', new Fascia(0xb72525, 0xfcf7e7, ['大 大 公 司', 'TAI TAI IMPORT CO.'])],
    ['bank', new Fascia(0x123165, 0xfcf7e7, ['RBC 皇 家 銀 行'])],
    ['hot', new Fascia(0xb42334, 0xf6efdf, ['小鍋烙餅'])],
    ['gold', new Fascia(0xddbd64, 0x651b11, ['金 龍 珠 寶 金 行'])],
    ['tea', new Fascia(0x0d5948, 0xfcf7e7, ['天 仁 茗 茶', 'TEN REN’S TEA'])],
    ['cibc', new Fascia(0xa21132, 0xfcf7e7, ['CIBC • Banking Centre 銀行中心'])],
    ['cibc2', new Fascia(0xa21132, 0xfcf7e7, ['CIBC •'])],
    ['tim', new Fascia(0x9a2626, 0xfcf7e7, ['Tim Hortons'])],
    ['national', new Fascia(0x243548, 0xfcf7e7, ['• NATIONAL BANK'])],
    ['seoul', new Fascia(0xb72525, 0xfcf7e7, ['비 원 • KOREAN RESTAURANT'])],
    ['culture', new Fascia(0x24242a, 0xfcf7e7, ['HAIR CULTURE'])],
    ['sacred', new Fascia(0xfcf7e7, 0xb72525, ['SACRED LEAF'])],
    ['herb', new Fascia(0xfcf7e7, 0xb72525, ['陳 順 記 國 藥 公 司', 'CHAN SHEUNG KEE HERBS'])],
    ['photo', new Fascia(0xffd060, 0x24242a, ['PHOTO'])],
    ['laon', new Fascia(0x6d2022, 0xfcf7e7, ['CAFE LAON'])],
    ['ups', new Fascia(0x483326, 0xfcf7e7, ['The UPS Store'])],
    ['noodle', new Fascia(0xb72525, 0xfcf7e7, ['金牛 越南粉', 'NOODLE HOUSE'])],
    ['scotia', new Fascia(0xb72525, 0xfcf7e7, ['Scotiabank'])],
    ['dumpling', new Fascia(0xfcf7e7, 0xb72525, ['老 字 號 DUMPLINGS'])],
    ['spadina', new Fascia(0x19559a, 0xfcf7e7, ['Spadina Ave', '士 巴 丹 拿'])],
    ['dundas', new Fascia(0x19559a, 0xfcf7e7, ['Dundas St W', '登 打 士 西 街'])],
    ['huron', new Fascia(0x19559a, 0xfcf7e7, ['Huron St'])],
    ['park', new Fascia(0x0b643c, 0xfcf7e7, ['P'])],
    ['front', new Fascia(0x181716, 0xffd148, ['505 DUNDAS WEST'])],
    ['entry', new Fascia(0x0d5948, 0xfcf7e7, ['P ENTRANCE ↓'])],
    ['open', new Fascia(0x281d27, 0xff614e, ['OPEN'])],
    ['vert', new Fascia(0x135342, 0xfcf7e7, ['天仁茗茶'])],
    ['tc', new Fascia(0xbe291d, 0xffd060, ['唐', '人', '街', '百', '貨', '商', '場'])],
    ['tv', new Fascia(0x0d5948, 0xfcf7e7, ['天', '仁', '茗', '茶'])],
    ['fv', new Fascia(0xb72525, 0xffd060, ['滿', '庭', '芳'])],
    ['pv', new Fascia(0xffd060, 0x24242a, ['P', 'H', 'O', 'T', 'O'])],
    ['kv', new Fascia(0xb72525, 0xfcf7e7, ['비', '원'])],
    ['cv', new Fascia(0xa21132, 0xfcf7e7, ['C', 'I', 'B', 'C'])],
    ['bright', new Fascia(0xe1d7c3, 0xb72525, ['光 明 眼 鏡', 'BRIGHT EYES OPTICAL'])],
    ['nam', new Fascia(0xf1dfc4, 0x803e24, ['南 美 參 茸 藥 行', 'NAM MY TRADING CO.'])],
    ['taitai', new Fascia(0xb72525, 0xfcf7e7, ['大 大 公 司', 'TAI TAI IMPORT CO.'])],
    ['tcBase', new Fascia(0xbe291d, 0xffd060, ['唐 人 街 百 貨 商 場', 'CHINATOWN MART'])],
    ['yueTall', new Fascia(0xa32132, 0xf0e2d2, ['悦', '来', '自', '助', '快', '餐'])],
    ['ayce', new Fascia(0xa5202c, 0xf2d09b, ['AYCE', '悦来自助快餐', 'Yue Lai Buffet'])],
    ['teaSign', new Fascia(0x92282d, 0xe9c88b, ['港式西餐 冷熱飲品 精美小炒 宵夜'])],
    ['fushun', new Fascia(0xfcf7e7, 0x24242a, ['福 顺 小 馆', 'FU SHUN STONE POT'])],
    ['rexSquare', new Fascia(0x27b6bd, 0xfcf7e7, ['Rexall', 'DRUGSTORE'])],
    ['nbDoor', new Fascia(0x243548, 0xfcf7e7, ['• NATIONAL BANK'])],
    ['nbFlag', new Fascia(0x243548, 0xfcf7e7, ['• NATIONAL BANK'])],
    ['seoulSide', new Fascia(0xb72525, 0xfcf7e7, ['비 원 • KOREAN RESTAURANT'])],
    [
      'goodBBQ',
      new Fascia(0xb72525, 0xffd060, ['满 庭 芳 鲜 烧 腊 粉 面', 'HOUSE OF GOURMET B.B.Q. NOODLE RESTAURANT']),
    ],
    ['hotpot', new Fascia(0xb42334, 0xf6efdf, ['小鍋烙餅'])],
    ['milktea', new Fascia(0x0d5948, 0xfcf7e7, ['天 仁 茗 茶', 'TEN REN’S TEA'])],
    ['potOpen', new Fascia(0x281d27, 0xff614e, ['OPEN'])],
    ['coffee', new Fascia(0x8a2528, 0xfcf4da, ['富貴龍門'])],
    ['nostop', new Fascia(0x8a2528, 0xfcf4da, ['NO STOPPING'])],
    ['clinic', new Fascia(0xeee5dc, 0x9b2636, ['MASSAGE', 'UP STAIRS'])],
    ['books', new Fascia(0xe8e0cd, 0x86212a, ['陳湘記圖書公司', 'CHAN SHEUNG KEE BOOK CO.'])],
    ['bookTall', new Fascia(0xe0d9d0, 0x641b28, ['陳', '湘', '記', '圖', '書'])],
    ['gifts', new Fascia(0xeadecb, 0xa21927, ['CANADA GIFTS', 'Canadian Souvenirs'])],
    ['cafe', new Fascia(0xe5d2b7, 0x77212a, ['新香港餐廳', 'HONG KONG BISTRO CAFE', '472 DUNDAS ST. W.'])],
    ['barber', new Fascia(0x8a2528, 0xfcf4da, ['BARBER'])],
    ['spa', new Fascia(0x8a2528, 0xfcf4da, ['SPA'])],
    ['atm', new Fascia(0x8a2528, 0xfcf4da, ['ATM'])],
    ['poster', new Fascia(0x8a2528, 0xfcf4da, ['OPEN'])],
    ['massage', new Fascia(0x8a2528, 0xfcf4da, ['MASSAGE'])],
    ['reflex', new Fascia(0x8a2528, 0xfcf4da, ['REFLEXOLOGY'])],
    ['fish', new Fascia(0x8a2528, 0xfcf4da, ['FISH'])],
    ['food', new Fascia(0x8a2528, 0xfcf4da, ['FOOD'])],
    ['lunch', new Fascia(0x8a2528, 0xfcf4da, ['LUNCH'])],
    ['menu', new Fascia(0x8a2528, 0xfcf4da, ['MENU'])],
    ['brothers', new Fascia(0x961729, 0xf4ecdc, ['东北烤串', 'GOOD BROTHERS BBQ'])],
    ['rosewood', new Fascia(0x8a2528, 0xfcf4da, ['ROSEWOOD'])],
    ['annie', new Fascia(0xf3e5c7, 0x322b34, ['浪 髮廊 Annie Hair'])],
    ['ankang', new Fascia(0x74233a, 0xe3ddd6, ['安康藥房', 'ON CARE PHARMACY'])],
    ['southChina', new Fascia(0x135943, 0xf5efd5, ['華南藥材行', 'SOUTH CHINA HERBS MARKET INC.'])],
    ['lion', new Fascia(0x8a2528, 0xfcf4da, ['LION'])],
    ['price', new Fascia(0x8a2528, 0xfcf4da, ['SALE'])],
    ['late', new Fascia(0x23252d, 0xe9e3d5, ['OPEN', 'LATE'])],
    ['gogo', new Fascia(0xb68250, 0x361c17, ['GOGO SHOES'])],
    ['royal', new Fascia(0xe0ddd5, 0x22222a, ['royaltea 皇茶'])],
    ['westTall', new Fascia(0x24222b, 0xf1ddae, ['西', '域', '食', '府'])],
    ['northTall', new Fascia(0xe6dfdb, 0x1d2230, ['BBQ', '东', '北', '烧', '烤'])],
    ['west', new Fascia(0x1d1c20, 0xeac084, ['西域食府', 'Magical Taste of China', '476 DUNDAS ST.'])],
    ['stoneStrip', new Fascia(0xe8dbbc, 0x2c2324, ['福顺小馆 STONE POT'])],
    ['spiceSeal', new Fascia(0xb71924, 0xf7efdc, ['张'])],
    ['herbal', new Fascia(0x35302b, 0xe8dbc9, ['HERBS & ACUPUNCTURE', '針灸'])],
    ['trouble', new Fascia(0xdcb076, 0x96321f, ['大樓', 'BIG TROUBLE'])],
    ['mat482', new Fascia(0x24222b, 0xf2ede0, ['482'])],
    ['matOpto', new Fascia(0xe7ded3, 0x183966, ['DR. PHONG VO, O.D.', 'OPTOMETRIST'])],
    ['matOptic', new Fascia(0x921a24, 0xf0e4d2, ['EYES', '光明', '眼鏡'])],
    ['matMedicine', new Fascia(0xd9d6c5, 0x201c23, ['中', '藥', '店'])],
    ['matBank', new Fascia(0xdcdcd7, 0x203d64, ['RBC'])],
    ['matSalon', new Fascia(0xdddcd5, 0x243450, ['浪 髮廊', 'ONLY CUT', '15 UP'])],
    ['matNationHan', new Fascia(0x192944, 0xf0ede3, ['加拿大國家銀行'])],
    ['matHair', new Fascia(0x1c1d27, 0xe6e7dd, ['HAIR CULTURE'])],
    ['matIdol', new Fascia(0x5bb9b8, 0x29353d, ['IDOL'])],
    ['matNB', new Fascia(0x191c29, 0xe3e0db, ['N.B. HAIR SALON'])],
    ['nbBlade', new Fascia(0x1e2333, 0xe1ded1, ['N.B. Hair Salon'])],
    ['matMassage', new Fascia(0xece3d6, 0x792020, ['MASSAGE'])],
    ['matEntry', new Fascia(0x173c32, 0xe4edde, ['P ENTRANCE', 'MAX. CLEARANCE 2.0 m'])],
    ['matNoEntry', new Fascia(0xe2dace, 0x791d26, ['DO NOT ENTER'])],
    ['matStopName', new Fascia(0x243a3b, 0xebe3cb, ['Spadina Ave'])],
    ['matAstral', new Fascia(0xbcb7ae, 0x293141, ['astral'])],
    ['matTtc', new Fascia(0xe2dfd6, 0xb53132, ['TTC', '505', '305'])],
    ['matHerbsA', new Fascia(0x614032, 0xe9c687, ['華南', 'HERBS'])],
    ['matHerbsB', new Fascia(0x574236, 0xf0d5a6, ['藥材'])],
    ['matNotice', new Fascia(0xbfd4d2, 0x3e4552, ['OPEN'])],
    ['matTownL', new Fascia(0xd7c5a7, 0x255a49, ['Customer', 'Service'])],
    ['matJade', new Fascia(0x235966, 0xe3e5cd, ['DELIVERY'])],
    ['matRates', new Fascia(0x922832, 0xe9e4d1, ['DINE', 'IN', '悦来'])],
    ['matList', new Fascia(0xd1b08f, 0x5e2020, ['ZHANGLIANG', 'MALATANG'])],
  ]));
  let where = styles[scene.tiles[Math.trunc(mat.tex)]];
  if (where === undefined) {
    return;
  }
  let { bg: bg, fg: fg, lines: lines } = where;
  Object.assign(mat, new M(bg, 0.11));
  let u = b.sub(a).unit(),
    normal = u.cross(Z),
    mid = a.add(b).add(c).add(d).scale(0.25);
  let w = b.sub(a).len(),
    h = d.sub(a).z;
  if (h <= 0 || w > 12 || h > 5 || Math.abs(d.sub(a).x) + Math.abs(d.sub(a).y) > 0.22 || mid.x > 198 || mid.x < -16) {
    return;
  }
  let n = lines.length;
  for (let i = 0; i < n; i++) {
    let height = (h * 0.676) / n;
    let s = lines[i];
    let width = n >= 3 ? w * 0.72 : Math.min(w * 0.885, height * Math.max(1.11, s.length * 0.92));
    let p = mid.add(Z.scale((0.5 - (i + 0.5) / n) * h)).add(normal.scale(0.009));
    label(
      s,
      p.clone(),
      u.clone(),
      width,
      height,
      clamp(h * 0.036, 0.009, 0.045),
      new M(fg, fg == 0xff614e ? -1.422 : 0.14),
    );
  }
}
