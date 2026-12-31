// Read actual dispatch output. Only the optional --review mode uses these
// probes. Avoid classifying a whole site from an OSM material or a red roof.
import { scene } from '../src/engine/geometry/context.js';
import { tones } from '../src/world/campus/buildings/trail-facades.js';
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { placesFor } from '../src/ui/places.js';

function capture(row, first) {
  const materials = new Set();
  for (let j = first; j < scene.v.length; j += 3) {
    const v = scene.v[j];
    const layer = scene.tiles[v.layer];
    if (layer === 'wine' || layer === 'terracotta' || layer === 'buff') materials.add(layer);
    if (Math.abs(v.gloss + 0.508) < 1e-5) materials.add('distant');
    if (Math.abs(v.gloss - 0.0215) < 1e-5 && v.rgb === 0x773e32) materials.add('shop');
  }
  if (materials.size === 0) materials.add('other');
  for (const mat of materials) row[mat] = (row[mat] || 0) + 1;
}

export function contextTrace(row) {
  let first = 0,
    skin = false;
  return (key) => {
    if (key === 'exposed' || key === 'end') {
      if (skin) capture(row, first);
      first = scene.v.length;
      skin = false;
    }
    if (key === 'skinStyle') skin = true;
    if (key === 'nearby') capture(row, first);
  };
}

export function surveyTrace(row, r, panels) {
  const [x, y, u, v, z, h, family] = r;
  const bays = panels.reduce((n, b) => n + b.count * b.levels, 0);
  // Exclude reserved lots, individually rendered elevations and the
  // underlying solids retained behind the carved masonry of older schools.
  if (!bays) return;
  (row.walls ??= []).push([x, y, u, v, z, h, family, bays].map((n) => +n.toFixed(2)));
  row['panes' + family] = (row['panes' + family] || 0) + bays;
  const area = Math.hypot(x - u, y - v) * (h - z);
  if (area > (row.largest || 0)) {
    row.largest = area;
    row.wall = [x, y, u, v, z, h].map((n) => +n.toFixed(2));
  }
}

export function report(buildings, china, osm, folder, rings, lanes, features) {
  const paint = JSON.parse(execFileSync(process.execPath, ['tools/template-lanes.js'], { encoding: 'utf8' }));
  const rows = [];
  const stops = Object.fromEntries(
    ['Campus', 'Chinatown'].map((zone) => {
      const meta = JSON.parse(readFileSync('.cache/' + zone + '.json'));
      return [zone, placesFor(zone, meta.stops)];
    }),
  );
  const palette = ['红砖', '黄砖', '石窗', '深红砖', '玻璃', '浅墙'];
  const context = {
    terracotta: '陶红砖',
    wine: '酒红砖',
    buff: '黄砖',
    distant: '远景墙',
    shop: '红砖店墙',
    other: '其他外墙',
  };
  function add(zone, r, types, red, n, segments, extra, poly = rings.get(r.id)) {
    const [x, y, u, v] = r.bounds;
    const a = (x + u) / 2,
      b = (y + v) / 2;
    const nearest = stops[zone].map((p) => [Math.hypot(p.x - a, p.y - b), p]).sort((a, b) => a[0] - b[0])[0];
    const labels = [...new Set(r.names || [])];
    const corridor = zone === 'Campus' && x < 865 && u > 733 && v > 250 && y < 706;
    rows.push({
      zone,
      id: r.id,
      names: labels,
      types,
      red,
      n,
      segments,
      extra,
      corridor,
      bounds: r.bounds,
      poly: poly?.map(([x, y]) => [+x.toFixed(2), +y.toFixed(2)]),
      walls: r.walls,
      wall: r.wall,
      stop: nearest[1].code,
      near: nearest[1].title.split(' · ')[0],
      distance: Math.round(nearest[0]),
    });
  }
  for (const r of buildings) {
    if (!(r.moduleWindows || r.nearby || r.skinStyle)) continue;
    const types = [];
    for (let i = 0; i < tones.length; i++) if (r['panes' + i]) types.push(palette[i] + ' × ' + r['panes' + i] + ' 格');
    for (const [k, name] of Object.entries(context)) if (r[k]) types.push(name + ' × ' + r[k] + ' 段');
    const extra = [];
    if (r.moduleWindows) extra.push('通用窗格');
    if (r.skinStyle) extra.push('通用外墙');
    if (r.nearby) extra.push('近街立面');
    if (r.project || r.replaced || r.collegeFront) extra.push('混合');
    add(
      'Campus',
      r,
      types,
      Boolean(r.panes0 || r.panes3 || r.wine || r.terracotta || r.shop),
      r.moduleWindows,
      r.modularSegments + r.skinStyle + r.nearby,
      extra,
    );
  }
  if (china.length !== paint.length) throw Error('Chinatown inventory mismatch');
  for (const [i, r] of china.entries()) {
    const p = paint[i];
    if (r.id !== p.id) throw Error('Out-of-order parcel ' + r.id);
    // The McCaul return is modelled before any laneway treatment.
    if (r.source === 'mccaul-193') continue;
    const tags = [];
    if (r.upper) tags.push('后巷楼层 × ' + r.upper + ' 段');
    if (r.loading) tags.push('装卸面 × ' + r.loading + ' 段');
    if (r.vent) tags.push('通风面 × ' + r.vent + ' 段');
    if (r.short) tags.push('短墙 × ' + r.short + ' 段');
    if (!tags.length) continue;
    tags.unshift(p.name);
    add(
      'Chinatown',
      r,
      tags,
      p.red,
      0,
      r.segments - r.dragon,
      [r.source === 'extension' ? '店后增补' : '背景体块', ...(r.dragon ? ['混合'] : [])],
      lanes[i],
    );
  }
  rows.sort(
    (a, b) =>
      Number(b.corridor) - Number(a.corridor) ||
      Number(b.red) - Number(a.red) ||
      b.n - a.n ||
      b.segments - a.segments ||
      a.id - b.id,
  );
  const ids = new Map();
  for (const r of rows) {
    const k = r.zone + '-' + r.id;
    const n = (ids.get(k) ?? 0) + 1;
    ids.set(k, n);
    r.key = r.id + (n > 1 ? '-' + n : '');
  }
  for (const r of rows) if (ids.get(r.zone + '-' + r.id) > 1 && r.key == r.id) r.key += '-1';
  const roads = features
    .filter(([, t, p]) => t.highway && p.length >= 2 && !['steps', 'crossing'].includes(t.highway))
    .map(([, t, p]) => [t.name || '', /^(footway|path|pedestrian|cycleway|service)$/.test(t.highway) ? 1 : 0, p]);
  const markers = Object.fromEntries(
    Object.entries(stops).map(([zone, list]) => [zone, list.map((p) => [p.x, p.y, p.code])]),
  );
  const data = { rows, osm: osm.filter((o) => o.name).map((o) => [o.osmId, o.name, o.ids]) };
  writeFileSync(folder + '/records.json', JSON.stringify(data));
  namedIndex(data);
  const html = readFileSync('tools/template-review.html', 'utf8');
  const payload = JSON.stringify({ rows, roads, markers, background: [...rings.values()] }).replaceAll('<', '\\u003c');
  writeFileSync(
    'docs/template-review.html',
    html.replace('/*__DATA__*/null', () => payload),
  );
  const csv = [
    [
      '街区',
      '编号',
      '可能楼名',
      '含红砖',
      '生成方式',
      '命中材料',
      '窗格数',
      '墙段数',
      '最近地点',
      '距离米',
      '外接框',
      '最大窗墙起点与终点及高程',
    ],
  ];
  for (const r of rows)
    csv.push([
      r.zone,
      r.key,
      r.names.join(' / '),
      r.red ? '是' : '否',
      r.extra.join(' / '),
      r.types.join(' / '),
      r.n,
      r.segments,
      r.stop + ' ' + r.near,
      r.distance,
      r.bounds.join(' '),
      r.wall?.join(' ') || '',
    ]);
  writeFileSync(
    'docs/template-review.csv',
    '\ufeff' +
      csv.map((line) => line.map((s) => '"' + String(s).replaceAll('"', '""') + '"').join(',')).join('\r\n') +
      '\r\n',
  );
  console.log(
    'Review',
    rows.length,
    'rows',
    rows.filter((r) => r.red).length,
    'red',
    rows.filter((r) => !r.poly).length,
    'missing rings',
  );
}

// Group only at review time. IDs shared by overlapping named sites must
// stay visible under every possible match.
function namedIndex({ rows, osm }) {
  const campus = new Map(rows.filter((r) => r.zone === 'Campus').map((r) => [r.id, r]));
  const groups = osm
    .map(([id, name, ids]) => {
      const parts = ids.map((k) => campus.get(k)).filter(Boolean);
      const total = parts.reduce((n, r) => n + r.n, 0);
      return { id, name, parts, total, red: parts.some((r) => r.red) };
    })
    .filter((g) => g.parts.length)
    .sort((a, b) => Number(b.red) - Number(a.red) || b.total - a.total || a.id - b.id);
  const lines = [
    '# 校园及周边 · 按楼名找通用立面',
    '',
    '[体块清单与局部地图](template-review.html) · [判读方法和小径附近重点](template-review.md) · [全部体块 CSV](template-review.csv)',
    '',
    '校园有 ' +
      groups.length +
      ' 个有名称的地图轮廓与候选体块相交，其中 ' +
      groups.filter((g) => g.red).length +
      ' 个涉及红砖。点击名称可查对应的体块和位置。粗体编号表示含红砖，星号表示编号对应多个楼名。同一编号可能在多行出现，请勿跨行加总。窗格只统计通用窗格模块，外墙和近街立面按段计。未匹配楼名的体块和唐人街后巷请查完整清单。',
    '',
  ];
  for (const red of [true, false]) {
    lines.push(
      '## ' + (red ? '含红砖' : '其他材质'),
      '',
      '可能楼名 | 窗格 | 通用墙段合计 | 生成材质或类型 | 体块编号',
      '---|---:|---:|---|---',
    );
    for (const { name, parts, total } of groups.filter((g) => g.red === red)) {
      const list = parts
        .map((r) => (r.red ? '**' + r.key + '**' : r.key) + (r.names.length > 1 ? '\\*' : ''))
        .join('、');
      const types = [...new Set(parts.flatMap((r) => r.types.map((t) => t.split(' × ')[0])))];
      const link =
        '[' +
        name.replaceAll('|', '\\|') +
        '](template-review.html?q=' +
        encodeURIComponent(name).replaceAll('(', '%28').replaceAll(')', '%29') +
        ')';
      lines.push([link, total, parts.reduce((n, r) => n + r.segments, 0), types.join('、'), list].join(' | '));
    }
    lines.push('');
  }
  lines.push(
    '楼名来源于 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)。体块以 City of Toronto 开放数据和当前游戏分区为准。',
    '',
  );
  writeFileSync('docs/template-names.md', lines.join('\n'));
}
