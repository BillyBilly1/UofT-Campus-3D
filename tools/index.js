import { replaced } from '../src/world/campus/downtown/ownership.js';
import { linkClaims } from '../src/world/campus/spadina-link/plan.js';
import { annexRings } from '../src/simulation/campus/annex.js';
import { lots, southClaims, southRings } from '../src/world/chinatown/spadina-south/plan.js';
import { edgeRings as queenEdges } from '../src/world/chinatown/spadina-south/edge-plan.js';
import { fronts } from '../src/world/chinatown/spadina-south/frontages.js';
import { queensStops } from '../src/simulation/campus/queens-views.js';
import { robartsStreetViews } from '../src/ui/robarts-names.js';
import { parkStreetViews } from '../src/ui/park-names.js';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { bundle } from './web.js';
import { modelNames } from '../src/ui/model-names.js';
import { placesFor } from '../src/ui/places.js';
export const zones = ['Campus', 'Chinatown'];
const load = (file) => JSON.parse(fs.readFileSync('.cache/' + file + '.json'));
// Street signs, including common simplified spellings used to search photos.
// Use the parcel key rather than a group number, which changes on insertion.
const signs = {
  stone: '福顺小馆 · Fu Shun Stone Pot',
  yue: '悦来自助快餐 · Yue Lai Buffet',
  town: '唐人街百货 · 唐人街百貨商場 · Chinatown Mart',
  bbq: '满庭芳鲜烧腊粉面 · House of Gourmet',
  spice: '张亮麻辣烫 · Zhangliang',
  eyes: '光明眼镜 · Bright Eyes Optical',
  trade: '南美參茸藥行 · Nam My Trading',
  hey: 'Hey Noodles',
  hair: '浪漫 Hair',
  brothers: '东北烤串 · Good Brothers BBQ',
  bank: 'RBC 银行',
  gifts: '纪念品店 · Canada Gifts',
  books: '陳湘記圖書公司 · Chan Sheung Kee',
  matNB: 'N.B. Hair Salon',
  laon: 'Cafe Laon',
  ups: 'The UPS Store',
  noodle: '金牛越南粉 · Noodle House',
  ankang: '安康藥房 · On Care Pharmacy',
  sacred: 'Sacred Leaf',
};
// Use the observed external entrance, which can be a long way from the
// centre of an L-shaped shell or an elevated rear service bridge.
const campusViews = [
  ...[
    ['安省消防员纪念园','fire'],['安达保险中心','hydro'],['马尔斯中心西塔','mars'],
    ['马尔斯中心医院旧翼','collegewing'],['多伦多医学探索塔','tmdt'],['布洛尔西街一一一号','bloor111'],
    ['Queen’s Park South / legislative','forecourt'],['Queen’s Park South / Veterans','memorial'],
    ['Queen’s Park North / King','oval'],['Queen’s Park North / 48th','highlanders'],
    ['Queen’s Park North / fountain','fountain'],['Queen’s Park North / Hoskin','hoskin'],
    ['贝德福德一号','bedford'],['二百周年纪念馆','stewart'],['Lassonde Mining','mining'],['机械工程楼','mechanical'],
    ['海湾街九五五号','britt'],['海湾街一〇〇一号','mirror'],['马球会二期','polo2'],['马球会一期','polo1'],
    ['海湾街一〇七五号','office'],['海湾街一一〇一号','arcade'],['海湾街一一二一号','eleven'],['宏利中心','manulife'],['Lawson Centre for Sustainability /','academic'],['Gerald Larkin Building /','larkin'],
    ['圣托马斯街七号','sultan'],['温莎纹章酒店','windsor'],['苏丹公寓','two'],
    ['苏丹街与圣托马斯街','eight'],['查尔斯街与海湾街','row'],['皇家索内斯塔酒店','sonesta'],
    ['贝德福德路以东','shops'],['柏悦酒店北楼','hyatt'],['布洛尔西街一〇一号','strata'],['贝莱尔街转角','bellair'],
  ].map(([prefix,key])=>[prefix,queensStops.get(key)]),
  ...parkStreetViews,
  ...robartsStreetViews,
  ['Sandford Fleming /', 402],
  ['Edward Johnson Building /', 401], ['Royal Conservatory of Music', 174],
  ['Flavelle House /', 400], ['Bora Laskin Law Library /', 128],
  ['Gerstein / Sigmund Samuel', 177], ['Gerstein / Old Library', 178], ['Gerstein / Morrison', 180],
  ['Gerstein / heritage reading room', 200], ['Canadiana Gallery /', 185], ['Knox College / Caven', 181], ['Knox College / residence', 184],
  ['Simcoe Hall /', 182], ['Prichard Alumni House /', 183], ['Convocation Hall /', 105],
  ['Medical Sciences / vertically', 187], ['McMurrich /', 186], ['Temerty / ring', 103],
  ['University College / paired', 109], ['University College / west rotunda', 189],
  ['Massey College /', 395], ['Devonshire House /', 396], ['Wycliffe College /', 397], ['65 St George /', 398], ['63 St George /', 399],
  ["Soldiers' Tower / archivolts", 112],
];
// Index the individual signs even where several shops occupy one shell.
// The bilingual display name remains available in both language modes.
const southTitles = new Map();
for(const [face,shops] of Object.entries(fronts)){
  const id=Number(face.split('/')[0]), name=lots.find(q=>q[0]===id)?.[4];
  if(!name)continue;
  if(!southTitles.has(name))southTitles.set(name,new Set());
  for(const [,no,title,second] of shops){
    if(title!==no)southTitles.get(name).add(no+' '+title+(second?' '+second:''));
  }
}
export function entries(zone) {
  const root = 'src/world/' + zone.toLowerCase() + '/buildings/';
  const stops = load(zone).stops;
  return load(zone + '-groups').map((g, i) => {
    const id = zone[1].toUpperCase() + (i + 1).toString().padStart(3, '0');
    let parcel;
    let match = g.name.match(/^(Robert|Willcocks|Spadina) \/ (\d+)$/);
    if (match) parcel = match[1].toLowerCase() + '-' + match[2];
    match = g.name.match(/^[NS] \/ (\w+) (\d+)$/);
    if (match) parcel = match[1] + '-' + match[2];
    if (match && signs[match[1]]) g.title = signs[match[1]];
    if (southTitles.has(g.name)) g.title=[...southTitles.get(g.name)].join(' / ');
    if (g.name.includes('South China Herbs')) g.title = '華南藥材行 · 华南药材行';
    if (g.name.includes('Spadina - Rexall')) g.title = 'Rexall 药房';
    const file = root + 'parcels/' + parcel + '.js';
    if (parcel && fs.existsSync(file)) g.parcel = file;
    if (g.name.startsWith('Huron / east crossing')) g.detail = root + 'huron-corner.js';
    const [x, y, , r, t] = g.bounds;
    if (x != null) {
      const distances = stops.map(([a, b]) => Math.hypot(a - (x + r) / 2, b - (y + t) / 2));
      g.stop = distances.indexOf(Math.min(...distances)) + 1;
    }
    if (zone === 'Campus') {
      const view = campusViews.find(([key]) => g.name.startsWith(key));
      if (view && stops[view[1]-1]) {
        g.stop = view[1];
        g.title = modelNames(g.name)[0];
      }
    }
    return { ...g, id, zone };
  });
}
export async function index() {
  const records = zones.flatMap(entries);
  let text =
    '# UofT Campus 3D 世界索引\n\nA 为 Campus，H 为 Chinatown。编号对应当前构建的生成顺序，修改分组顺序后用名称重新查找。点击推荐机位进入完整游戏，构件预览用 `node tools/preview.js A001`。坐标为米。\n';
  const link = (file, title, line) => '[' + title + '](../' + file + (line ? '#L' + line : '') + ')';
  for (const zone of zones) {
    text += '\n## ' + zone + '\n\n编号 | 组名 | 源码 | 三角面 | 推荐机位\n---|---|---|---:|---\n';
    for (const r of records.filter((r) => r.zone === zone)) {
      const labels = [
        r.parcel && link(r.parcel, '参数'),
        r.detail && link(r.detail, '细模'),
        link(r.file, r.fn || r.file.split('/').at(-1), r.line),
      ].filter(Boolean);
      text +=
        [
          r.id,
          (r.title && !r.name.startsWith(r.title + ' · ') ? r.title + ' · ' : '') + r.name.replaceAll('|', '/'),
          labels.join(' · '),
          r.triangles,
          r.stop ? '[M' + r.stop + '](../UofT%20Campus%203D.html?zone=' + zone + '&stop=' + r.stop + ')' : '动态',
        ].join(' | ') + '\n';
    }
  }
  fs.writeFileSync('docs/world.md', text);
  const compact = records.map(({ spans, start, end, snapshot, ...rest }) => rest);
  fs.writeFileSync('docs/world.json', JSON.stringify(compact, null, 2));
  // Keep the map self-contained. Browsers typically disallow file: fetch.
  const data = {
    models: compact.map(g => ({ ...g, names: modelNames(g.name) })),
    stops: {},
    outlines: JSON.parse(fs.readFileSync('assets/Campus/survey/outlines.json')),
    footprints: {},
  };
  for (const zone of zones) {
    const stops = load(zone).stops;
    data.stops[zone] = placesFor(zone, stops).map(({ x, y, index, title }) => [x, y, stops[index][2], title]);
    data.footprints[zone] = fs
      .readFileSync('assets/' + zone + '/context.txt', 'utf8')
      .trim()
      .split('\n')
      .filter(line => zone!=='Chinatown' || (!southClaims.has(parseInt(line,10)) && !linkClaims.has(parseInt(line,10)) && !replaced.has(parseInt(line,10))))
      .map((line) => {
        const [, , n, ...xy] = line.trim().split(/\s+/).map(Number);
        return Array.from({ length: n }, (_, i) => xy.slice(i * 2, i * 2 + 2));
      });
  }
  data.footprints.Campus.push(...annexRings);
  data.footprints.Chinatown.push(...southRings,...queenEdges);
  const code = await bundle('src/ui/atlas.js');
  const template = fs.readFileSync('tools/atlas.html', 'utf8').replace('/* atlas.js */', () => code);
  fs.writeFileSync(
    'docs/atlas.html',
    template.replace(
      /<script id="atlas" type="application\/json">\s*\{\}\s*<\/script>/,
      () =>
        '<script id="atlas" type="application/json">' + JSON.stringify(data).replaceAll('<', '\\u003c') + '</script>',
    ),
  );
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const key = process.argv.slice(2).join(' ').toLowerCase();
  if (!key) await index();
  else {
    const [x, y] = key.split(',').map(Number);
    const ranked = zones
      .flatMap(entries)
      .map((g) => {
        const [a, b, , c, d] = g.bounds;
        const score =
          Number.isFinite(y) && a != null
            ? Math.hypot(Math.max(a - x, x - c, 0), Math.max(b - y, y - d, 0)) + Math.hypot(c - a, d - b) * 0.015
            : [g.id, g.name, g.title, g.file, g.parcel, g.fn].join(' ').toLowerCase().includes(key)
              ? 0
              : Infinity;
        return { g, score };
      })
      .filter((o) => Number.isFinite(o.score))
      .sort((a, b) => a.score - b.score);
    for (const { g } of ranked.slice(0, 24))
      console.log(g.id, g.name, g.parcel || g.detail || '', g.file + ':' + g.line, g.fn, g.stop ? 'M' + g.stop : '');
    for (const z of zones)
      load(z).stops.forEach(([a, b, title], i) => {
        if (title.toLowerCase().includes(key)) console.log(z, 'M' + (i + 1), title, [a, b]);
      });
  }
}
