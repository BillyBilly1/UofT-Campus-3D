import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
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
    return { ...g, id, zone };
  });
}
export function index() {
  const records = zones.flatMap(entries);
  let text =
    '# Toronto Walk 世界索引\n\nA 为 Campus，H 为 Chinatown。编号对应当前构建的生成顺序，修改分组顺序后用名称重新查找。点击最近机位进入完整游戏，构件预览用 `node tools/preview.js A001`。坐标为米。\n';
  const link = (file, title, line) => '[' + title + '](../' + file + (line ? '#L' + line : '') + ')';
  for (const zone of zones) {
    text += '\n## ' + zone + '\n\n编号 | 组名 | 源码 | 三角面 | 最近机位\n---|---|---|---:|---\n';
    for (const r of records.filter((r) => r.zone === zone)) {
      const labels = [
        r.parcel && link(r.parcel, '参数'),
        r.detail && link(r.detail, '细模'),
        link(r.file, r.fn || r.file.split('/').at(-1), r.line),
      ].filter(Boolean);
      text +=
        [
          r.id,
          (r.title ? r.title + ' · ' : '') + r.name.replaceAll('|', '/'),
          labels.join(' · '),
          r.triangles,
          r.stop ? '[M' + r.stop + '](../Toronto%20Walk.html?zone=' + zone + '&stop=' + r.stop + ')' : '动态',
        ].join(' | ') + '\n';
    }
  }
  fs.writeFileSync('docs/world.md', text);
  const compact = records.map(({ spans, start, end, snapshot, ...rest }) => rest);
  fs.writeFileSync('docs/world.json', JSON.stringify(compact, null, 2));
  // Keep the map self-contained. Browsers typically disallow file: fetch.
  const data = {
    models: compact,
    stops: {},
    outlines: JSON.parse(fs.readFileSync('assets/Campus/survey/outlines.json')),
    footprints: {},
  };
  for (const zone of zones) {
    data.stops[zone] = load(zone).stops;
    data.footprints[zone] = fs
      .readFileSync('assets/' + zone + '/context.txt', 'utf8')
      .trim()
      .split('\n')
      .map((line) => {
        const [, , n, ...xy] = line.trim().split(/\s+/).map(Number);
        return Array.from({ length: n }, (_, i) => xy.slice(i * 2, i * 2 + 2));
      });
  }
  const template = fs.readFileSync('tools/atlas.html', 'utf8');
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
  if (!key) index();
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
