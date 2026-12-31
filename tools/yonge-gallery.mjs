// Collect only in-game images and local camera metadata. Do not redistribute
// the private timecode samples, storefront photographs or mapping imagery.
import fs from 'node:fs';
import { yongeStops as stops } from '../src/simulation/campus/yonge.js';
import { list, yongeBase } from '../src/simulation/campus/locations.js';
import { shopNames } from '../src/ui/yonge-search.js';
const root = 'qa/yonge/';
const data = (p) => JSON.parse(fs.readFileSync(root + p, 'utf8'));
const items = [];
function shot(section, path, title, id, caption = '', search = '', before = '') {
  if (!fs.existsSync(root + path)) throw Error(path);
  if (before && !fs.existsSync(root + before)) throw Error(before);
  items.push({ section, path, title, id, caption, search, before });
}
const labels = list.slice(yongeBase).map((q) => q.title.replace(/^\d+\s+/, ''));
const change = {
  481: 'Crescent 两家店与独立路牌',
  482: '公园后排与坡地住宅',
  493: '旧商铺雨棚与灯箱',
  496: '地铁站雨棚和设施',
  498: '橱窗分格、挑檐与店招',
  502: '街车位置、旗帜与工程防护',
  504: '商场转角与黄色门框',
  506: '拱门后的花池、树木和住宅',
  509: 'Walton 尽头与 Chelsea Hotel',
  512: '楼板裁切与台阶扶手',
  513: '市场椅架、挑檐及商品',
  518: '玻璃入口及商场名称',
  523: '施工围挡与取景点',
};
const focus = {
  torch: [476, '旧站钟楼 · 暮色'],
  books: [487, '参考图书馆 · 暮色'],
  brick: [497, '旧砖商铺 · 暮色'],
  tmuroof: [511, '校园街角 · 空中'],
  night: [516, '广场 · 夜间广告'],
  rain: [516, '广场 · 雨夜'],
  rain2: [516, '广场 · 下一组画面'],
  elgin: [522, '剧院灯箱 · 夜间'],
  sam: [515, '双唱片 · 夜间'],
  eaton: [520, 'Shuter 街口 · 雨夜'],
  mall: [518, '伊顿中心 · 夜间'],
  fpv: [516, '广场上空'],
  fly: [475, '铁路桥上空'],
  queen: [523, '皇后街 · 夜间'],
  'rain-queen': [523, '皇后街 · 雨夜'],
  'close-after': [479, 'Rosedale 橱窗'],
  'market-after': [513, '市场长椅 · 夜间'],
};
for (const [key, [id, title]] of Object.entries(focus)) shot('light', 'views/' + key + '.jpg', title, id);
for (const [key, id, title, caption] of [
  ['eastward', 496, '韦尔斯利街东望', '对照片 25 第 1217 秒，沿北侧人行道向东'],
  ['station', 496, '站前共道标记', '自行车、双箭头和双排路缘砖'],
  ['westbound', 496, '站前西望', '弧檐底部的彩色圆斑和对街银行'],
  ['banh', 514, '329 号楼梯入口', '窄门和星牌，二层为餐厅'],
  ['hallBridge', 523, '皇后西街施工走廊', '沿围挡北侧看伊顿中心'],
  ['clock', 523, '旧市政厅钟楼', '从皇后街南侧人行道看向西北'],
])
  shot('light', 'angles/' + key + '.jpg', title, id, caption);
for (const [i, caption] of labels.entries()) {
  const id = yongeBase + i + 1,
    [en, zh] = caption.split(' · ');
  shot('stops', 'day/M' + id + '.jpg', zh || en, id, en, shopNames[i].join(' '));
  if (change[id])
    shot(
      'compare',
      'day/M' + id + '.jpg',
      change[id],
      id,
      '首轮与返工版对看，部分机位重选',
      '',
      'before/M' + id + '.jpg',
    );
}
for (const [key, id, title] of [
  ['UC', 107, 'University College · 校园尺度'],
  ['door', 109, 'University College · 门洞近景'],
])
  shot('compare', 'day/' + key + '.jpg', title, id, '正立面实机标尺');
// The college camera centres on the block. A block can have several shopfronts.
function rows(section) {
  return fs
    .readFileSync('docs/yonge-' + section + '.csv', 'utf8')
    .trim()
    .split(/\r?\n/)
    .slice(1)
    .map((s) => {
      if (s.includes('"')) throw Error('Quoted CSV row requires updated parser');
      return s.split(',');
    });
}
const college = rows('college-units'),
  square = rows('square').slice(2, 25);
const cameras = data('fronts/fronts.json');
for (const r of cameras) {
  if (!r.file) continue;
  let name = r.name,
    search = name;
  let address = r.id ? (/^\d+[AB]?$/.test(r.id) ? r.id + ' Yonge' : r.id) : '';
  if (!r.id) {
    const units = college.filter((row) => row[2] === r.name);
    const street = [...new Set(units.map((a) => a[0]))];
    const names = units.map((a) => a[4]).filter(Boolean);
    name = names.slice(0, 2).join(' / ') + (names.length > 2 ? ' 等' : '');
    address = street.length > 1 ? street[0] + ' 周边' : street[0] || '榆树街转角';
    search = street.concat(names).join(' ');
  } else if (r.y < -1050) {
    const row = square.find(([, a]) => {
      const [low, high = low] = a.split(' ')[0].split('–').map(Number);
      return low <= Number(r.id) && high >= Number(r.id);
    });
    if (row) {
      name = row[3] || row[2];
      address = row[1];
      search = row.slice(1, 4).join(' ');
    }
  }
  if (r.id === '762') search += ' 762A Oklahoma Burgers';
  let nearest = 0,
    dy = Infinity;
  for (let i = 0; i < labels.length; i++) {
    const d = Math.abs(stops[i][3] - r.y);
    if (d < dy) {
      nearest = i;
      dy = d;
    }
  }

  const id = yongeBase + nearest + 1;
  shot(
    'fronts',
    'fronts/' + r.file,
    [address, name].filter(Boolean).join(' · ') || '未署名门面',
    id,
    (r.side < 0 ? '西' : '东') + '侧  /  附近导览点',
    search,
  );
}
for (const r of data('trip/trip.json').frames) {
  const section = r.file.includes('south') ? 'south' : 'north';
  const period = { Day: '白天', Sunset: '黄昏', Dusk: '黄昏', Night: '夜晚' }[r.period] || r.period;
  shot(
    section,
    'trip/' + r.file,
    (r.distance / 1000).toFixed(2) + ' km · ' + period,
    r.id,
    (r.done ? '抵达' : '前往') + ' ' + labels[r.id - yongeBase - 1],
  );
}
for (const r of data('flight/flight.json'))
  if (r.file)
    shot(
      'flight',
      'flight/' + r.file,
      (r.dir > 0 ? '北行' : '南行') + '  /  Y ' + Math.round(r.location[1]) + ' m',
      null,
      '飞行高度 Z ' + r.location[2].toFixed(1) + ' m',
    );
for (const [a, b, id, t] of [
  ['329', '329', 514, '329 号 · 红色楼梯与竖排招牌'],
  ['tmu', 'tmu', 516, '地铁入口 · 梯井和棚柱'],
]) {
  if (fs.existsSync(root + 'views/' + a + '.jpg'))
    shot('compare', 'views/' + a + '.jpg', t, id, '独立审查员复拍', '', 'before/' + b + '.jpg');
}
// Only link out when the user explicitly opens a reference. All images
// rendered by the gallery remain local even when the network is available.
const sources = {
  473: ['夏山站外观', 'https://ttcmapper.ca/summerhill/'],
  475: ['桥梁档案', 'https://historicbridges.org/bridges/browser/?bridgebrowser=ontario%2Fyongestreet%2F'],
  476: [
    '旧车站南立面',
    'https://commons.wikimedia.org/wiki/File:View_of_south_facade_of_Summerhill_North_Toronto_CPR_station.jpg',
  ],
  481: ['玫瑰谷站', 'https://ttcmapper.ca/rosedale/'],
  487: ['图书馆外观', 'https://commons.wikimedia.org/wiki/File:Toronto_Reference_Library,_exterior.jpg'],
  496: ['地铁站实拍', 'https://ttcmapper.ca/wellesley/'],
  502: [
    '学院公园沿街外观',
    'https://res.cloudinary.com/jll-global-property-3-0/image/upload/v1703784007/p/us/11482260.jpg',
  ],
  504: ['宜家沿街入口', 'https://torontolife.mblycdn.com/tl/resized/2022/05/w1280/IKEA-Downtown-6.jpg'],
  509: [
    'Chelsea 酒店外观',
    'https://www.chelseatoronto.com/content/dam/chelsea-toronto/dynamic-media/hotel/cstor-chelsea-exterior-1839.jpg',
  ],
  511: [
    '学习中心建筑档案',
    'https://torontosocietyofarchitects.ca/buildings/sheldon-tracy-levy-student-learning-centre-ryerson-university/',
  ],
  513: ['市场实拍', 'https://www.torontourbangems.com/post/toronto-walk-around-world-food-market'],
  515: ['双碟招牌资料', 'https://www.torontomu.ca/news-events/news/2018/01/play-it-again-sam-the-record-man/'],
  516: ['广场设计', 'https://www.brownandstorey.com/project/yonge-dundas-square/'],
  518: ['商场改造记录', 'https://www.gensler.com/blog/rethinking-the-mall-simons-eataly-eaton-centre'],
  521: ['梅西塔建筑档案', 'https://www.hariripontarini.com/projects/massey-tower'],
  522: ['剧院修复记录', 'https://designworkshop.ca/work/elgin-and-winter-garden-theatre'],
};
for (const item of items)
  if (['light', 'stops', 'compare'].includes(item.section) && !item.path.startsWith('angles/'))
    item.source = sources[item.id];
// A civic point can sit in a side wing or a deep lot. An image near its
// latitude is a navigation aid. Never attach a tenant to it by proximity.
const nearby = {};
for (const line of fs.readFileSync('docs/yonge-coverage.csv', 'utf8').trim().split(/\r?\n/).slice(1)) {
  const [, address, side, , y, state] = line.split(',', 6);
  if (!['待逐址对应', '原布洛尔模块交界待核', '仅有地址段'].includes(state)) continue;
  const nearest = cameras
    .filter((c) => c.file && c.side === (side === 'W' ? -1 : 1))
    .sort((a, b) => Math.abs(a.y - y) - Math.abs(b.y - y))[0];
  if (!nearest || Math.abs(y - nearest.y) > 40) continue;
  const r = items.find((i) => i.path === 'fronts/' + nearest.file);
  nearby[address.split(' ')[0].toLowerCase()] = {
    ...r,
    title: address + ' 周边 · ' + state,
    caption: '同侧附近的取景点，未确认该门牌。原图位置为 ' + r.title,
  };
}
fs.writeFileSync(
  root + 'frames.js',
  'window.framesYonge=' + JSON.stringify(items) + ';\nwindow.yongeNearby=' + JSON.stringify(nearby) + ';\n',
);
console.log(items.length, 'review entries');
