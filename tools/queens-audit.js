// Used by node tools/facade-audit.js --queens after both district builds.
// City massing IDs, OSM footprints, draw groups and the skyline are distinct
// populations. Use a spatial join only for candidates, never to certify a wall.
import { readFileSync, writeFileSync } from 'node:fs';
import { projects } from '../src/world/campus/buildings/survey/buildings.js';
import { parkEnvelope } from '../src/world/campus/buildings/park-east/mask.js';
import { libraryLot } from '../src/world/campus/buildings/gerstein-mask.js';
const assigned = new Map(projects.flatMap(([name, , parts]) => parts.map((id) => [id, name])));
const load = (path) => JSON.parse(readFileSync(path, 'utf8'));
const { initial, addresses } = load('docs/queens-survey.json');
const key = (zone, k) => (zone === 'Campus' ? 'A' : 'H') + k;
const before = new Map(initial.map(([z, k, count, n]) => [z + k, { count, n }]));
const extent = (p) => [
  Math.min(...p.map((q) => q[0])),
  Math.min(...p.map((q) => q[1])),
  Math.max(...p.map((q) => q[0])),
  Math.max(...p.map((q) => q[1])),
];
const sky = load('assets/skyline.json');
const skyId = new Set(sky.Campus.rows.map((r) => r[0]));
function region([x, y, u, v], id) {
  if (u >= 714 && x < 1343 && y < 700 && v >= -381) return '园区与沿街';
  if (u >= 1343 && x < 1462 && y < 700 && v >= -381) return '海湾街对面与东侧';
  if (u >= 658 && x < 714 && v >= -381 && y < -270) return '工程楼群';
  if (u >= 665 && x < 714 && v > 15 && y < 237) return '哈特之家西侧';
  if (u >= 536 && x < 714 && v >= 614 && y < 709) return '贝德福德路与布洛尔西街';
  if ([141666, 141746, 141747, 141799, 141801].includes(id) || (id >= 141802 && id <= 141809))
    return '学院街南侧与大学大道';
  if (id >= 138596 && id <= 138609) return '大学学院内院与西翼';
  if ((id >= 138533 && id <= 138539) || (id >= 138544 && id <= 138548) || [138554, 138555].includes(id))
    return '德文郡与三一学院';
  if ([360520, 360521, 359582, 359583, 359584, 360515, 360517, 360518, 359577, 359579].includes(id))
    return '圣乔治与招生处';
  return '';
}
function dispatch(r, active, replacement) {
  const id = r.id;
  if (active) return r.project ? r.project + '（局部仍有通用段）' : '通用路径';
  if (r.project) return r.project;
  if (id >= 139269 && id <= 139273) return 'Old Vic / victoria';
  if (id >= 139261 && id <= 139268) return 'Burwash / victoria';
  if (id === 139259 || id === 139260) return 'E. J. Pratt 叠合体块 / 近景 137702';
  if (id >= 139197 && id <= 139199) return 'St Basil / park-east';
  if (id >= 139774 && id <= 139776) return 'ROM / rom-roof + crystal';
  if (id === 139744 || id === 139745) return '90 Queen’s Park / 工地时相';
  if (id >= 138596 && id <= 138609) return 'University College / quad-east, quad-west, circle-north';
  if (id >= 138550 && id <= 138553) return 'Trinity / trail-trinity';
  if (id >= 138579 && id <= 138586) return '法学院叠合轮廓 / 近景 138571–578';
  if (id === 138587) return 'Soldiers’ Tower';
  if ((id >= 138687 && id <= 138694) || [138701, 138702, 138705, 138707].includes(id))
    return 'Front Campus / circle-south';
  if (libraryLot(id)) return 'Gerstein / libraryLot';
  if (id === 139176) return 'Regis / 低翼顶板';
  if (id >= 139311 && id <= 139323) return 'Windsor Arms / charles';
  if (id >= 139880 && id <= 139892) return 'Burano / McLaughlin Motor Car Showroom';
  if (id >= 139893 && id <= 139918) return 'Murano / 双塔及裙房范围';
  if (id >= 140028 && id <= 140052) return 'Manulife Centre / 裙房及塔楼范围';
  if (id >= 139854 && id <= 139879) return 'The Britt / 塔楼范围';
  if (id === 137705 || id === 139310) return '101 Bloor W / boutiques';
  if (assigned.has(id)) return assigned.get(id) + '（体块归属）';
  if (r.separate || replacement(id)) return r.separate || replacement(id) + '（范围归属）';
  if (parkEnvelope(id)) return 'Queen’s Park East / 实体包络';
  if (r.collegeFront) return '学院街专段';
  if (r.survey) return '测绘轮廓，未生成通用窗格，需核对实墙';
  if (r.context) return '背景分派中合并或剔除，需核对可见面';
  return '底图轮廓，未分派独立近景墙';
}
const noIntersection = {
  62003382: 'St George 地铁站出入口和车站前庭，见 bedford-station.js',
  110122087: 'Queen’s Park 站东北入口，按站方和南北向照片复建筒拱顶及玻璃端部，见 college-station.js',
  204487086: '111 Bloor W，两层橱窗及后退楼层，见 boutiques.js',
  204496654: 'ROM 南侧窄顶棚，附属范围待确认',
  240453482: 'Gardiner 附属小顶，未单独验证',
  960958887: '省议会主入口阶梯，见 legislature/porch.js',
  1026901988: '矿业楼北侧连桥位置，接缝待现场核定',
  1370724361: 'The Pavilion，已检查场景机位 pavilion',
  1474023660: 'Haultain 二层连桥，见 engineering-court.js',
  1545519650: 'Lawson Centre，见 park-west/lawson.js',
};
function write(name, cols, rows) {
  const esc = (x) => '"' + String(x ?? '').replaceAll('"', '""') + '"';
  writeFileSync(
    'docs/' + name + '.csv',
    '\ufeff' + [cols, ...rows].map((r) => r.map(esc).join(',')).join('\r\n') + '\r\n',
  );
}
const bbox = (box) => box.map((x) => Math.round(x * 100) / 100).join(' ');
const nonempty = (a) => [...new Set(a.filter(Boolean))].join(' / ');
const dataKey = (r) => key(r.zone, r.key);
const nearName = (r) => nonempty([...r.names, ...(addresses[r.id] ?? [])]);
export function report(buildings, osm, groups, rings, folder, replacement) {
  const current = load(folder + '/records.json').rows;
  const now = new Map(current.map((r) => [dataKey(r), r]));
  if (now.size !== current.length || before.size !== initial.length) throw Error('Duplicate survey row key');
  const candidates = new Map();
  for (const site of osm)
    for (const id of site.ids) {
      if (!candidates.has(id)) candidates.set(id, []);
      candidates.get(id).push(site);
    }
  const rows = [],
    census = [],
    summary = {},
    byId = new Map();
  for (const r of buildings) {
    if (!r.bounds) continue;
    const k = key('Campus', r.id),
      area = region(r.bounds, r.id),
      ring = rings.get(r.id) ?? [],
      active = now.get(k),
      initial = before.get(k),
      sites = candidates.get(r.id) ?? [],
      levels = nonempty(sites.map((a) => a.levels)),
      storeys = Number(levels);
    const flags = [];
    if (active) flags.push(...active.extra);
    if (ring.length === 4) {
      const [a, b, c, d] = ring;
      const right = (a, b, c) =>
        Math.abs((a[0] - b[0]) * (c[0] - b[0]) + (a[1] - b[1]) * (c[1] - b[1])) <
        0.03 * Math.hypot(a[0] - b[0], a[1] - b[1]) * Math.hypot(c[0] - b[0], c[1] - b[1]);
      if (right(a, b, c) && right(b, c, d) && right(c, d, a)) flags.push('矩形平面');
    }
    if (active?.n >= 100) flags.push('百格以上');
    if (
      storeys > 0 &&
      sites.length === 1 &&
      sites[0].ids.length === 1 &&
      r.h > 0 &&
      (r.h / storeys < 2.45 || r.h / storeys > 6.3)
    )
      flags.push('层高复核');
    const route = dispatch(r, active, replacement);
    const status = active ? '仍有通用段' : initial ? '已退出通用路径' : '初始未命中';
    const detail = [
      r.id,
      nonempty(r.names),
      nonempty(addresses[r.id] ?? []),
      bbox(r.bounds),
      r.h,
      ring.length,
      sites.map((s) => s.osmId).join(' '),
      levels,
      nonempty(sites.map((s) => s.finish)),
      route,
      status,
      initial?.count ?? 0,
      active?.n ?? 0,
      active?.segments ?? 0,
      nonempty(flags),
      r.survey,
      r.context,
      skyId.has(r.id) ? 1 : 0,
    ];
    byId.set(k, { r, area, status, route });
    census.push([area, ...detail]);
    if (area) rows.push([area, ...detail]);
  }
  const headers = [
    '范围',
    '市府体块',
    '相交楼名',
    '市府候选门牌',
    '平面外接框 m',
    '体块高 m',
    '轮廓点',
    '相交 OSM',
    '标注层数',
    '标注材质',
    '生成分组或路径',
    '模板状态',
    '原通用窗格',
    '现通用窗格',
    '现通用墙段',
    '检查线索',
    '测绘墙段数',
    '背景平面数',
    '有同号天际线原始记录',
  ];
  write('queens-buildings', headers, rows);
  writeFileSync(folder + '/campus-checks.json', JSON.stringify({ headers, census }));
  const changes = [];
  for (const k of new Set([...before.keys(), ...now.keys()])) {
    const a = before.get(k),
      b = now.get(k),
      info = byId.get(k);
    const result = !a
      ? '新命中'
      : !b
        ? '已退出通用路径'
        : b.n !== a.count || b.segments !== a.n
          ? '通用段数量变化'
          : '保留通用段';
    const area = info?.area || '范围外';
    const bucket = area + ' / ' + result;
    summary[bucket] = (summary[bucket] ?? 0) + 1;
    changes.push([
      k.startsWith('A') ? 'Campus' : 'Chinatown',
      k.slice(1),
      area,
      info ? nearName(info.r) : b?.names.join(' / '),
      a?.count ?? 0,
      b?.n ?? 0,
      a?.n ?? 0,
      b?.segments ?? 0,
      result,
      info?.route || b?.extra.join(' / '),
      b?.types.join(' / '),
      b?.stop,
      info ? bbox(info.r.bounds) : bbox(b?.bounds ?? []),
    ]);
  }
  write(
    'queens-template-changes',
    [
      '街区',
      '体块键',
      '范围',
      '相交楼名与候选门牌',
      '原窗格',
      '现窗格',
      '原通用段',
      '现通用段',
      '比较结果',
      '生成路径',
      '仍用材料',
      '附近地点',
      '外接框 m',
    ],
    changes,
  );
  const groupRows = [];
  const draws = load('docs/world.json');
  const occurrences = new Map();
  for (const d of draws) {
    const k =
      d.zone +
      '/' +
      d.triangles +
      '/' +
      d.bounds
        .slice(3)
        .map((v, j) => (v - d.bounds[j]).toFixed(1))
        .join('/');
    (occurrences.get(k) ?? occurrences.set(k, []).get(k)).push(d);
  }
  for (const g of groups) {
    if (g.zone !== 'Campus') continue;
    const [x, y, z, u, v, t] = g.bounds,
      area =
        region([x, y, u, v]) ||
        (/MaRS|Intact Centre|St Hilda|Devonshire|Varsity Pavilion|Larkin|Ignatieff|Trinity|University College|Bissell|Enrolment|York Club|St George Station/i.test(
          g.name,
        )
          ? '校园衔接'
          : '');
    if (!area) continue;
    groupRows.push([
      area,
      g.id,
      g.name,
      g.stop ? 'M' + g.stop : '',
      g.file,
      g.fn,
      bbox([x, y, u, v]),
      +z.toFixed(2),
      +t.toFixed(2),
    ]);
  }
  write(
    'queens-groups',
    ['相交范围', '分组', '名称', '机位', '源码', '函数', '平面外接框 m', '最低 m', '最高 m'],
    groupRows,
  );
  const repeated = [...occurrences.values()].filter((list) => list.length > 1 && list[0].triangles > 0);
  writeFileSync(folder + '/similar-groups.json', JSON.stringify(repeated));
  const distant = [];
  for (const [zone, { rows }] of Object.entries(sky))
    for (const [id, h, , ...xy] of rows) {
      if (zone !== 'Campus') continue;
      const box = extent(Array.from({ length: xy.length / 2 }, (_, i) => [xy[2 * i] / 10, xy[2 * i + 1] / 10]));
      const area = region(box, id);
      if (area) distant.push([area, id, h / 10, bbox(box), byId.get('A' + id)?.route || '未匹配近景体块，另查分组']);
    }
  write('queens-skyline', ['范围', '天际线体块', '高 m', '平面外接框 m', '同号近景记录'], distant);
  const unmatched = osm.filter((r) => region(r.bounds) && !r.ids.length);
  write(
    'queens-unmatched',
    ['OSM', '名称', '类别', '层数', '外接框 m', '重合阈值外的复核记录'],
    unmatched.map((r) => [r.osmId, r.name, r.type, r.levels, bbox(r.bounds), noIntersection[r.osmId] ?? '未确认']),
  );
  console.log({
    inventory: rows.length,
    draws: groupRows.length,
    sky: distant.length,
    unmatched: unmatched.length,
    similar: repeated.length,
    before: before.size,
    now: now.size,
    summary,
  });
}
