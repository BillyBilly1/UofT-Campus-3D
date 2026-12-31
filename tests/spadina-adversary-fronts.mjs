// Limited rematch. Keep the complete seventh build intact. A front
// can be a shop within a larger holding or the streetward face of a
// building with overlapping survey volumes.
import fs from 'node:fs';
import { join, basename } from 'node:path';
import { createHash } from 'node:crypto';
import { local } from '../tools/collect.js';
const base = 'qa/spadina-adversary';
const prior = join(base, 'recheck'),
  d = process.env.EVIDENCE || join(base, 'facades8');
const ninth = basename(d) === 'facades9';
const twentieth = basename(d) === 'facades20';
const nineteenth = twentieth || basename(d) === 'facades19';
const eighteenth = nineteenth || basename(d) === 'facades18';
const seventeenth = eighteenth || basename(d) === 'facades17';
const sixteenth = seventeenth || basename(d) === 'facades16';
const fifteenth = sixteenth || basename(d) === 'facades15';
const fourteenth = fifteenth || basename(d) === 'facades14';
const thirteenth = fourteenth || basename(d) === 'facades13';
const twelfth = thirteenth || basename(d) === 'facades12';
const eleventh = twelfth || basename(d) === 'facades11';
const tenth = eleventh || basename(d) === 'facades10';
const expanded = ninth || tenth;
const version = twentieth ? '20' : nineteenth ? '19' : eighteenth ? '18' : seventeenth ? '17' : sixteenth ? '16' : fifteenth ? '15' : fourteenth ? '14' : thirteenth ? '13' : twelfth ? '12' : eleventh ? '11' : tenth ? '10' : ninth ? '9' : '8';
const anchor = twentieth ? join(base,'facades19') : nineteenth ? join(base,'facades18') : eighteenth ? join(base,'facades17') : seventeenth ? join(base,'facades16') : sixteenth ? join(base, 'facades15') : fifteenth ? join(base, 'facades14') : fourteenth ? join(base, 'facades13') : thirteenth ? join(base, 'facades12') : twelfth ? join(base, 'facades11') : eleventh ? join(base, 'facades10') : tenth ? join(base, 'facades9') : ninth ? join(base, 'facades8') : prior;
const read = (n, dir = d) => JSON.parse(fs.readFileSync(join(dir, n + '.json')));
const save = (n, v) => fs.writeFileSync(join(d, n + '.json'), JSON.stringify(v, null, 2) + '\n');
const has = (n) => fs.existsSync(join(d, n));
const keyed = (v) => new Map(v.map((q) => [q.key, q]));
const same = (v, w) => !!v && !!w && v.slice(0, 6).every((q, i) => Math.abs(q - w[i]) < 0.01);
const old = keyed(read('review', prior));
const previous = expanded ? keyed(read('review', anchor)) : old;
const set = read('sightlines'),
  keys = new Set(set.map((q) => q.key));
const targets = set.map((q) => old.get(q.key)),
  owners = new Set(targets.map((q) => q.owner));
const poses = read('views').Campus;
if (ninth) Object.assign(poses, read('extra').Campus);
const extras = tenth ? [...read('extra'), ...read('more')] : [];
for (const q of extras) poses[q.id] = q.view;
if (
  keys.size !== set.length ||
  (tenth && (targets.length !== 541 || targets.filter((q) => previous.has(q.key)).length !== (eleventh ? 541 : 137))) ||
  targets.some((q) => q.status !== '退回' || (!tenth && !q.road.startsWith('Spadina')))
)
  throw Error('Invalid target list');
function prepare() {
  const selected = read('inventory', prior)
    .filter((r) => r.key === 'auc' || owners.has(r.key))
    .map((q) => ({ ...q, pieces: q.pieces.filter((t) => keys.has(t.key)) }));
  const landings = read('landings', prior);
  const all = read('paths', prior);
  const paths = all.filter((p, i) => owners.has(landings[i].key));
  const jobs = set.map(({ key, label }, i) => ({
    key,
    label,
    index: i + 1,
    side: 'rake-' + key,
    extra: poses['clear-' + key] ? 'clear-' + key : null,
  }));
  if (
    jobs.length * 2 + jobs.filter((o) => o.extra).length !==
    Object.keys(poses).length - (tenth ? 2 + extras.length : 0)
  )
    throw Error('Missing queued camera');
  save('inventory', selected);
  if (tenth) {
    const ids = new Set(paths.map((t) => String(t.id)));
    const updates = process.argv.slice(3).flatMap((file) => {
      const entries = JSON.parse(fs.readFileSync(file));
      return Array.isArray(entries) ? entries : entries.paths;
    });
    if (updates.length) {
      const refreshed = updates.filter((q) => ids.has(String(q.id)));
      if (
        refreshed.length !== paths.length ||
        !paths.every((q) => refreshed.some((p) => String(p.id) === String(q.id)))
      )
        throw Error('North portal coverage changed');
      const old = paths
        .map((q, i) => ({ i, id: q.id, old: q.entry, next: refreshed[i].entry }))
        .filter((q) => Math.hypot(q.old.x - q.next.x, q.old.y - q.next.y) > 0.03);
      console.log('moved', old.length);
      save('changed-entrances', old);
      save('paths', refreshed);
    } else if (!has('paths.json')) throw Error('Supply the latest portal records');
  } else save('paths', paths);
  save('jobs', jobs);
  console.log(
    selected.length - 1,
    'holdings',
    paths.length,
    'paths',
    jobs.length,
    'records',
    Object.keys(poses).length,
    'cameras',
  );
}
const tags = {
  L: '可见较完整细部',
  D: '可辨个体特点',
  T: '构件或陈列仍重复',
  S: '局部细部不足',
  F: '首层平暗、室内单薄',
  B: '未见主门',
  C: '遮挡或偏离目标',
  P: '地面或门口断差',
  G: '疑有接缝穿插',
};
// Invert the existing City/GPS transform, including its rotation. These
// links are navigation aids. No remote image is fetched or embedded.
function geographic(x, y) {
  const a = 444.1188778580719,
    b = 128.71377430210822,
    r = Math.hypot(a, b);
  const lon = (a * x - b * y) / r / 80660.77906857332 - 79.4031284576122;
  const lat = (b * x + a * y) / r / 111105.63493802775 + 43.6609264355332;
  const point = [+lon.toFixed(7), +lat.toFixed(7)];
  const [u, v] = local(...point);
  if (Math.hypot(x - u, y - v) > 0.02) throw Error('Incorrect geographic point');
  return point;
}
function mapLinks([x, y, z, u, v]) {
  const [lon, lat] = geographic(u, v),
    [east, north] = geographic(x, y);
  const heading =
    Math.round((Math.atan2((lon - east) * 80660.779, (lat - north) * 111105.635) * 180) / Math.PI + 360) % 360;
  const bounds = [lon - 24 / 80660.779, lat - 24 / 111105.635, lon + 24 / 80660.779, lat + 24 / 111105.635]
    .map((q) => q.toFixed(7))
    .join(',');
  return {
    map: 'https://www.google.com/maps/search/?api=1&query=' + lat + ',' + lon,
    panorama:
      'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=' +
      north +
      ',' +
      east +
      '&heading=' +
      heading +
      '&pitch=2&fov=75',
    city:
      'https://gis.toronto.ca/arcgis/rest/services/basemap/cot_ortho_2025_color_8cm/MapServer/export?bbox=' +
      bounds +
      '&bboxSR=4326&imageSR=3857&size=600,600&format=jpg&f=image',
  };
}
function report() {
  const retargeted = twelfth ? read('retargeted') : {};
  const originalGroups = twentieth ? keyed(read('facades16',join(base,'west10')).items) : null;
  const visits = twentieth ? read('visits',join(base,'west10')) : {};
  const plans = twentieth ? read('plans',join(base,'west10')) : {};
  const visitKind = {number:'页面门牌相符，未核准具体铺面', near:'邻近地段或同楼群', place:'商户、室内或第三方全景'};
  const logs = new Map(
    fs
      .readFileSync(join(d, 'log.jsonl'), 'utf8')
      .trim()
      .split('\n')
      .map((r) => JSON.parse(r))
      .map((q) => [q.name, q]),
  );
  const verify = has('photo-ids.json') ? read('photo-ids') : {};
  const locks = {};
  const decisions = fs
    .readFileSync(join(d, 'judgements.txt'), 'utf8')
    .trim()
    .split('\n')
    .map((line) => {
      const [key, decision, views, ...note] = line.trim().split(/\s+/);
      if (!tags[decision] || !note.length || note.join(' ').length < 8)
        throw Error('Need decision and observation ' + line);
      return { key, decision, views, note: note.join(' ') };
    });
  const votes = keyed(decisions);
  if (votes.size !== decisions.length || votes.size !== set.length) throw Error('Mismatched manual records');
  const paths = Object.groupBy(read('landings'), (q) => q.key),
    scans = Object.groupBy(read('entrance-rays'), (q) => q.owner);
  const doors = keyed(read('doors'));
  const surface = keyed(read('rays')),
    ref = surface.get('auc');
  const survey = keyed(read('inventory'));
  const pairKey = (p) => [p.a.key, p.b.key].sort().join('+');
  const paired = new Map(read('near-neighbours').map((p) => [pairKey(p), p]));
  const comparison = [
    ...(tenth ? read('near-neighbours', prior).filter((p) => !previous.has(p.a.key) || !previous.has(p.b.key)) : []),
    ...read('near-neighbours', anchor),
  ]
    .filter((q) => keys.has(q.a.key) && keys.has(q.b.key))
    .map((q) => ({ a: q.a.key, b: q.b.key, prior: q.overlap, latest: paired.get(pairKey(q))?.overlap ?? null }));
  save('pair-check', comparison);
  const was = keyed([...(tenth ? read('rays', prior) : []), ...read('rays', anchor)]);
  const equal = (a, b) => JSON.stringify({ ...a, groups: null }) === JSON.stringify({ ...b, groups: null });
  const changes = (a, b) => {
    const pairs = [
      ['trimEdges', '细部边线 m/m²'],
      ['glass', '玻璃占比'],
      ['clearMedian', '窗后 m'],
      ['atPlinth', '墙脚覆盖'],
      ['colours', '色值种类'],
      ['roofMedian', '顶高 m'],
    ];
    return pairs.map(([k, label]) => [label, a[k], b[k]]).filter(([, a, b]) => a != null || b != null);
  };
  const shade = has('photo-delta.json') ? read('photo-delta') : {};
  const sight = has('as-built-sightlines.json') ? keyed(read('as-built-sightlines')) : new Map();
  const supplementalSight = new Map(eleventh ? read('supplement-sightlines').map(t=>[t.id,t]) : []);
  const extra = expanded ? read('special') : {};
  const local = expanded ? read('approach-' + version) : null;
  const city = expanded ? new Map(read('massing').rows.map((t) => [t.owner, t])) : null;
  const contacts = expanded ? Object.groupBy([
    ...read('contact-' + version).rows,
    ...(eleventh ? read('yard-contact').rows.map(q=>({...q,key:q.owner||q.key})) : []),
  ], (q) => q.key) : {};
  const localCourts = eleventh ? read('courts').routes : [];
  const north = tenth ? keyed(read('evidence', join(base, 'north10'))) : new Map();
  const south = tenth ? read('locations', join(base, 'south10')) : {};
  function references(key) {
    const record = north.get(key),
      locator = south[key];
    if (record) return { support: record.support, sources: record.sources };
    if (locator && fs.existsSync(join(base, 'south10', locator.tile)))
      return { tile: '../south10/' + locator.tile, xy: locator.px };
    return undefined;
  }
  function capture(id, tag, note, visibility) {
    const pose = poses[id],
      q = logs.get(id),
      path = id + '.jpg';
    if (!tags[tag]) throw Error('Unknown image label ' + id);
    if (!q || !same(q.view, pose) || !q.eye.every((v, k) => Math.abs(v - pose[k]) < 0.01) || q.zone !== 'Campus')
      throw Error('Bad view ' + id);
    const dx = pose[3] - pose[0],
      dy = pose[4] - pose[1],
      dz = pose[5] - pose[2];
    const yaw = (Math.atan2(dy, dx) * 180) / Math.PI;
    const pitch = (Math.atan2(dz, Math.hypot(dx, dy)) * 180) / Math.PI;
    if (
      !q.actual?.every(Number.isFinite) ||
      Math.abs(((q.actual[3] - yaw + 540) % 360) - 180) > 0.1 ||
      Math.abs(q.actual[4] - pitch) > 0.1
    )
      throw Error('Actual camera angle differs for ' + id);
    const digest = createHash('sha256')
      .update(fs.readFileSync(join(d, path)))
      .digest('hex');
    if (verify[id] && verify[id] !== digest) throw Error('Different source photo ' + id);
    locks[id] = digest;

    return {
      id,
      tag,
      note: note ? tags[tag] + '。' + note : tags[tag],
      path,
      pose,
      period: q.period,
      backend: q.backend,
      visible: visibility ? 12 - visibility.blocked : null,
      free: visibility?.free,
    };
  }
  const more = [];
  if (tenth) {
    for (const q of extras) {
      if (extra[q.id]?.key !== q.key || !extra[q.id]?.note || extra[q.id].note.length < 8)
        throw Error('Missing judgement ' + q.id);
    }
    for (const id of ['auc', 'reference-uc-rake']) more.push(capture(id, 'L', 'University College 南门'));
    for (const [id, meta] of Object.entries(extra)) {
      if (!keys.has(meta.key)) more.push({ ...capture(id, meta.tag, meta.note, supplementalSight.get(id)), key: meta.key });
    }
    save('supplement', more);
  }
  const rows = set.map((s, i) => {
    const key = s.key,
      ob = old.get(key),
      prev = previous.get(key) || ob,
      priorVersion = twentieth ? 19 : nineteenth ? 18 : eighteenth ? 17 : seventeenth ? 16 : sixteenth ? 15 : fifteenth ? 14 : fourteenth ? 13 : thirteenth ? 12 : twelfth ? 11 : eleventh ? 10 : tenth && previous.has(key) ? 9 : ninth ? 8 : 7,
      vote = votes.get(key),
      labels = [key, 'rake-' + key, ...(s.replacement ? ['clear-' + key] : [])];
    if (vote.views.length !== labels.length) throw Error('Need all shot judgements for ' + key);
    const primary = labels.length;
    const supplements = Object.entries(extra).filter(([, t]) => t.key === key);
    for (const [k] of supplements) labels.push(k);
    const views = labels.map((id, j) =>
      capture(
        id,
        j < primary ? vote.views[j] : extra[id]?.tag,
        j < primary ? '' : extra[id]?.note,
        sight.get(key)?.[['base', 'rake', 'replacement'][j]] ?? supplementalSight.get(id),
      ),
    );
    const before = was.get(key),
      after = surface.get(key);
    const steps = paths[key] || [],
      road = doors.get(key),
      entry = road.access || [],
      cuts = scans[key] || [];
    const footnotes = [];
    const revised = retargeted[key];
    if (revised) footnotes.push(revised.reason);
    if (thirteenth) {
      const verified={
        a357806:'One Address 879479 对应 154 Walmer，点位在本轮廓。156 对应 879481，在此楼北面约 13 米',
        a360369:'One Address 的 420 Macpherson 点 30101227 关联 200 Madison 的 7986348，二者都在 360369 东翼',
        a357255:'按北区查阅的市府 2023-075 重做西墙，原两条入户轴线改一条。另见 north13 机位',
        a357778:'前门沿墙向北约 3.94 米，另见 north13 机位',
        a357894:'按北区查阅的市府 2023-176 本轮改成单门，另见 north13 机位',
        alink141245s0u1:'351 Spadina 的 10513340 号地址点落在后段 141252，现看 141245 主街铺面',
        alink140654s2u1:'352 号实体门轴沿墙南移 1.807 米，本轮按新中线及真实拉手重测',
        hNcontextw67:'526 的 7807882 号地址点在共用后部 140629，前体 140632 只覆盖临街浅段',
      }[key];
      if(verified)footnotes.push(verified);
    }
    if (eleventh) {
      if (vote.note === prev.note) footnotes.push('两张主图与原判对照，保留原观察');
      const yards = localCourts.filter((item) => (item.owner || item.key) === key);
      for (const yard of yards) footnotes.push((yard.owner?yard.key+' ':'')+'从门前沿实测轴线，五线中 ' + yard.runs.filter((r) => r.free).length + ' 条可达门外 0.46 m，中心线停止于距墙面 ' + yard.runs[2].stop + ' m');
      if(twelfth && key==='a139599')footnotes.push('街面可见 658、660、662 属底层 139591，不能把下座视作 139599 独立进门');
      if(twelfth && !thirteenth && key==='hNcontextw67')footnotes.push('市政 140632 浅体块整段向北对齐相邻路缘，中心偏差 2.81 m');
      if (key === 'a358053') footnotes.push('west-14 朝向前栋 359917，院门另见 new-a358053-yard');
    }
    if (tenth) {
      const detail = {
        a138827: '据东区组 B 27、34 秒和 F 31、36 秒记录，西端实砖墙、浅框高窗及格栅，低翼另有玻璃',
        a138813: '据东区组 C 197–218 秒记录，入口可核雨棚、门牌、坡道与扶手，后方高体块另辨',
        a139601: '据东区组 B 510–522 秒记录，北角为实砖墙与单车架，725 入口另见 a139600',
        a139600: '据东区组 B 493–513 秒记录，725 号有浅石立框、低窗、窗机与入口',
        a137816: '666 号与 a139105 近似同机位，门面在 a137816 轮廓',
        a139105: '与 a137816 同一片 666 门面，避免重复计为两个独立入口',
      }[key];
      if (detail) footnotes.push(detail);
      if (key === 'a139091') footnotes.push('市政 139091 平面完全包含在更高的 139095 内，不能将外围门当作内层独立入口');
      if (key === 'a141689')
        footnotes.push('255 College 裙房 141690 北面约 21.2 m 上可见上部退台，不能把裙房门当作塔身独立入口');
      if (ob.owner === 'alink141256') footnotes.push('315 Spadina 按后续 13 层建设方案，市政原 5.626 m 低层不代表新楼');
      if (['h141433', 'h140801', 'h141303'].includes(ob.owner))
        footnotes.push('仅属市政体量一段，中心距离非整楼定位误差');
      if (!eleventh && s.moved) footnotes.push('首张机位有变，未进行像素比较');
      if (s.proxy) footnotes.push(s.proxy.sameDirection ? '选择同向另段墙面' : '改拍另一朝向的外露面，主门需另证');
      const coincident = set.filter((u) => s.sameAim.includes(u.key) || u.sameAim.includes(key)).map((u) => u.key);
      if (coincident.length) footnotes.push('与 ' + coincident.join('、') + ' 首张瞄准点间距小于 0.5 m');
      const a = sight.get(key);
      for (const [item, title] of [
        [a.base, '首张'],
        [a.rake, '斜视'],
      ]) {
        if (item.centre || item.blocked > 2)
          footnotes.push(title + '前景有遮挡，最近 ' + (item.first?.owner || '物体未识别'));
      }
    }
    if (city) {
      const m = city.get(ob.owner);
      if (m.basis === 'inferred')
        footnotes.push(
          ob.owner.startsWith('acastle')
            ? '无单一市政记录号，暂按成组联宅核对'
            : '调查清单缺直接市政记录号，暂按模型分块复核',
        );
      else {
        const ref = m.combined || m;
        const id = m.combined ? m.combined.oids.join(m.combined.operation === 'union' ? ' + ' : ' − ') : String(m.oid);
        footnotes.push(
          '市政 2025 体量 ' +
            id +
            ' 与调查平面的交并比 ' +
            (100 * ref.iou).toFixed(2) +
            '%，中心相差 ' +
            ref.centreOffset +
            ' m',
        );
      }
    }
    const height = survey.get(ob.owner).h;
    if (expanded && key === 'a360449')
      footnotes.push(
        '据 modern.js 及 2025 Massing，360449 是 5.60 m 低区外缘，360455 上部主体为 25.10 m。上部模型 25.12 m。红砖四层基座 13.22 m 据业主图集估高',
      );
    else if (after.roofMedian != null && Math.abs(after.roofMedian - height) > 3)
      footnotes.push('目标体块标高 ' + height + ' m，实际顶面中位 ' + after.roofMedian + ' m，需分辨上层及重合轮廓');
    const near = comparison.find((q) => q.a === key || q.b === key);
    if (steps.length) footnotes.push(steps.length + ' 条台阶进路中 ' + steps.filter((t) => t.pass).length + ' 条可达');
    if (entry.length)
      footnotes.push(
        entry.length +
          ' 个门前站位中 ' +
          entry.filter((q) => q.atEntry).length +
          ' 个可站' +
          (road.where === 'fraction' ? '，门位按分格估算' : ''),
      );
    const target = local?.entries.find((t) => t.key === key);
    if (target) {
      footnotes.push(
        '另按门框实际中线 (' +
          target.x +
          ', ' +
          target.y +
          ') 左中右三条进路探测，距玻璃 ' +
          target.points.map((q) => q.stop ?? '未阻').join(' / ') +
          ' m 处停止',
      );
    } else if (local && key === 'a138452') {
      footnotes.push(
        'JCC 五条台阶进路中 ' +
          local.jcc.filter((t) => t.rise === 0.58 && t.stopOffset <= -0.55).length +
          ' 条到达 0.58 m 平台，三条绕扶手坡道中 ' +
          local.ramp.filter((q) => q.free).length +
          ' 条连通',
      );
    } else if (!entry.length && !steps.length && !(thirteenth && localCourts.some(item=>(item.owner || item.key)===key))) footnotes.push('仅测直达带，缺独立门心坐标');
    const gaps = cuts.filter((t) => t.apronGap > 0.18);
    if (gaps.length) footnotes.push(gaps.length + ' 处门前铺装可能不连续');
    if (entry.some((t) => t.inner || (!tenth && t.threshold === false))) footnotes.push('门内外阻挡异常');
    if (tenth && entry.some((t) => t.threshold === false)) {
      const c = contacts[key].filter((q) => entry[q.index??0]?.threshold === false);
      footnotes.push(
        '门心在实体外 1.5 cm 试探时已停止，实测较网格提前 ' +
          c.map((g) => (g.tests[3].gap * 100).toFixed(2)).join(' / ') +
          ' cm',
      );
    }
    if (tenth && key === 'a356902')
      footnotes.push('路缘标记距门面仅 15.1 cm，位于半径 24 cm 的玩家碰撞区，外侧 36.5 cm 起可通行');
    const contact = contacts[key]?.flatMap((q) => q.tests.map((t) => t.gap));
    if (contact) {
      const deltas = contact.filter((v) => v != null);
      const min = Math.min(...deltas);
      const max = Math.max(...deltas);
      if (deltas.length < contact.length) footnotes.push('门扇包络证据不全');
      if (max > 0.15) footnotes.push('门扇前提前停止至多 ' + Math.round(max * 100) + ' cm');
      if (min < -0.15) footnotes.push('门把等凸出件与玩家圆盘重合至多 ' + Math.round(-min * 100) + ' cm');
    }
    const historical=sixteenth&&key==='h141068';
    if(historical){
      const parcel=read('darcy106');
      footnotes.splice(0,footnotes.length,'原 141068 轮廓用于定位。多伦多 16 204093 DEM 拆除记录于 2017 年 5 月 2 日结案，改作空地。旧楼的门牌点仍在。', '原范围 '+parcel.oldMaskPoints+' 个网格点，其中高过 6 米的点 '+parcel.overSixMetres+' 个。路外不可达点需分辨保留的实体树木和花坛。');
    }
    if(sixteenth&&['a138454','a138456','a138457'].includes(key)){
      const run=read('patio'+version);
      footnotes.push('另测露台栏板，异常长线面片 '+run.sections.reduce((a,b)=>a+b.outliers,0)+' 片。沿街 '+run.sidewalk.filter(q=>!q.fail.length).length+'/7 线无阻，横向 '+run.gates.filter(q=>!q.fail.length).length+'/10 线无阻。');
    }
    if(seventeenth&&key==='a139599'){
      for(const r of read('sussex-contact').rows){
        const g=r.tests.map(t=>t.radial).filter(Number.isFinite);
        if(g.length)footnotes.push('下座 '+r.no+' 双门接触余量，最小 '+(1000*Math.min(...g)).toFixed(1)+' 毫米，最大 '+(1000*Math.max(...g)).toFixed(1)+' 毫米，负值为重合。');
      }
    }
    const changed = !equal(before, after);
    const priorViews =
      priorVersion > 7
        ? prev.views.map((v) => '../facades' + priorVersion + '/' + v.path)
        : ['../recheck/' + ob.image, ...(ob.side ? ['../recheck/' + ob.side] : [])];
    const surveyRow = twentieth && city.get(ob.owner);
    const visit = visits[key];
    const originalGroup = originalGroups?.get(key)?.group;
    if(twentieth){
      if (!originalGroup || (originalGroup==='待实景复核' && !visitKind[visit?.match])) throw Error('Missing cohort data '+key);
      if(visit)footnotes.push('此前街景记录 '+visit.date+' · '+visitKind[visit.match]+'，仅作定位依据');
    }
    const status = 'STFPG'.includes(vote.decision) ? '退回' : 'BC'.includes(vote.decision) ? '需补证' : '待实景复核';
    return {
      key,
      index: i + 1,
      label: revised?.label || ob.label,
      ...(twentieth ? {
        originalGroup, cityBasis: surveyRow.basis, cityOid: surveyRow.oid,
        streetView: visit?.match ? visitKind[visit.match] : '无逐门记录',
        addressPoints: plans[ob.owner].points.map(q=>q[2]),
      } : {}),
      road: historical?"D’Arcy St":ob.road,
      role: historical?"已拆除地块":ob.role,
      owner: ob.owner,
      neighbour: near ? { ...near, key: near.a === key ? near.b : near.a } : null,
      height:historical?0:height,
      source: ob.source,
      ...mapLinks(revised ? [...(s.replacement || s.rake).view.slice(0,3),...revised.target] : (s.replacement || s.rake).view),
      target: revised ? revised.target.map(n=>n.toFixed(2)).join(', ') : ob.target,
      status,
      decision: tags[vote.decision],
      note: vote.note,
      views,
      priorViews,
      ...(tenth ? { priorVersion, evidence: references(key) } : {}),
      previous: priorVersion > 7 ? prev.status + ' · ' + prev.note : ob.reason,
      ...(expanded ? { priorStatus: prev.status, original: ob.reason } : {}),
      changed,
      delta: !eleventh && tenth && s.moved ? undefined : shade[key]?.[priorVersion === 7 ? 'recheck' : basename(anchor)],
      metrics: historical ? [
        ['原屋顶网格点（>6m）',read(twentieth?'darcy106-r19':nineteenth?'darcy106-r18':eighteenth?'darcy106-r17':seventeenth?'darcy106-r16':'darcy106-before').overSixMetres,read('darcy106').overSixMetres],
        ['原地块连通点',read(twentieth?'darcy106-r19':nineteenth?'darcy106-r18':eighteenth?'darcy106-r17':seventeenth?'darcy106-r16':'darcy106-before').walkReachable,read('darcy106').walkReachable],
      ] : changes(before, after),
      approach: historical ? 0 : road.maxApproachWidth,
      footnotes,
      steps: steps.length,
      entrances: entry.length,
      blocked:
        steps.filter((t) => !t.pass).length +
        entry.filter((t) => !t.atEntry || t.inner || (!tenth && t.threshold === false)).length,
      ...(tenth ? { closeProbe: entry.filter((t) => t.threshold === false).length } : {}),
      ...(contact ? { contact } : {}),
    };
  });
  if (Object.keys(locks).length !== Object.keys(poses).length) throw Error('Unreviewed cameras');
  const stats = (v) =>
    Object.fromEntries(Object.entries(Object.groupBy(v, (q) => q.status)).map(([k, g]) => [k, g.length]));
  const summary = {
    records: rows.length,
    holdings: owners.size,
    shops: rows.filter((q) => q.role === '铺位').length,
    images: Object.keys(locks).length,
    ...(twentieth ? {distinctViews:new Set([...logs.values()].map(q=>q.captureId)).size} : {}),
    verified: Object.keys(locks).length,
    decisions: stats(rows),
    byArea: Object.fromEntries(Object.entries(Object.groupBy(rows, (q) => q.source)).map(([k, v]) => [k, stats(v)])),
    changed: rows.filter((q) => q.changed).length,
    steps: rows.reduce((n, q) => n + q.steps, 0),
    entrances: rows.reduce((n, q) => n + q.entrances, 0),
    blocked: rows.reduce((n, q) => n + q.blocked, 0),
    ref: ref.trimEdges,
    ...(tenth ? { more, closeProbe: rows.reduce((n, q) => n + q.closeProbe, 0) } : {}),
    ...(expanded
      ? {
          clearance: rows.filter((q) => q.contact?.some((g) => g > 0.15)).length,
          nearDoor: rows.filter((q) => q.contact?.some((g) => g < -0.15)).length,
          changes: Object.fromEntries(
            Object.entries(Object.groupBy(rows, (q) => q.priorStatus)).map(([k, v]) => [k, stats(v)]),
          ),
        }
      : {}),
  };
  save('summary', summary);
  save('review', rows);
  save('photo-ids', locks);
  const columns = [
    'key',
    'owner',
    'role',
    'source',
    'road',
    'label',
    'target',
    'height',
    'map',
    'panorama',
    'city',
    ...(twentieth ? ['originalGroup','cityBasis','cityOid','streetView','addressPoints'] : []),
    'status',
    'decision',
    'note',
    'previous',
    ...(expanded ? ['priorStatus', 'original'] : []),
    'changed',
    'delta',
    'approach',
    'steps',
    'entrances',
    'blocked',
    'footnotes',
    'views',
    'metrics',
  ];
  const cell = (q) => '"' + String(q ?? '').replaceAll('"', '""') + '"';
  const csv = [
    '\ufeff' + columns.join(','),
    ...rows.map((q) =>
      columns
        .map((k) =>
          cell(
            k === 'metrics'
              ? q.metrics.map((a) => a.join(' ')).join(' / ')
              : k === 'views'
                ? q.views.map((t) => t.id + ' ' + t.note).join(' / ')
                : q[k],
          ),
        )
        .join(','),
    ),
  ].join('\n');
  fs.writeFileSync(join(d, 'review.csv'), csv + '\n');
  const tpl = fs.readFileSync(new URL('./spadina-adversary-fronts.html', import.meta.url), 'utf8');
  fs.writeFileSync(
    join(d, 'index.html'),
    tpl
      .replaceAll('__LATEST__', version)
      .replaceAll('__PREVIOUS__', twentieth ? '19' : nineteenth ? '18' : eighteenth ? '17' : seventeenth ? '16' : sixteenth ? '15' : fifteenth ? '14' : fourteenth ? '13' : thirteenth ? '12' : twelfth ? '11' : eleventh ? '10' : ninth ? '8' : '7')
      .replace('__EXTRA__', (twentieth ? '<a href="beverley/index.html">Beverley 与 Peter 72 门</a> · <a href="sidewalks.json">人行道断面</a> · <a href="market/lower44.html">44 号下层铺</a> · <a href="walmer-split.json">Walmer 坡面</a> · ' : '') + (nineteenth ? '<a href="market/index.html">25 栋 73 门</a> · <a href="east/index.html">东侧与 Queen 13 门窗</a> · <a href="dundas/index.html">Dundas 延伸</a> · ' : seventeenth ? '<a href="market/index.html">22 栋 '+(eighteenth?67:65)+' 门</a> · ' : '') + (sixteenth ? '<a href="strata.json">原分组复查</a> · <a href="huron/index.html">75–81 Huron 八门</a> · <a href="darcy106.json">106 原地块</a> · <a href="patio' + version + '.json">720 露台</a> · <a href="dense-contact.json">密测 154 门</a> · ' : '') + (fifteenth ? '<a href="verge/index.html">西界外八栋</a> · <a href="shop-contact.json">新店入口</a> · <a href="repeated' + (twentieth ? 19 : nineteenth ? 18 : eighteenth ? 17 : seventeenth ? 16 : sixteenth ? 15 : 14) + '.json">上一轮同点反查</a> · ' : '') + (fourteenth ? '<a href="screen.html">玻璃后射线</a> · <a href="green.json">车库通路</a> · <a href="sky.json">透天测线</a> · ' : '') + (thirteenth ? '<a href="dupont/index.html">Dupont 西口'+(fourteenth?'十五栋':'四栋')+'</a> · <a href="sections.json">窄门及边界</a> · ' : '') + (eleventh ? '<a href="../facades' + (twentieth ? 19 : nineteenth ? 18 : eighteenth ? 17 : seventeenth ? 16 : sixteenth ? 15 : fifteenth ? 14 : fourteenth ? 13 : thirteenth ? 12 : twelfth ? 11 : 10) + '/index.html">第 ' + (twentieth ? 19 : nineteenth ? 18 : eighteenth ? 17 : seventeenth ? 16 : sixteenth ? 15 : fifteenth ? 14 : fourteenth ? 13 : thirteenth ? 12 : twelfth ? 11 : 10) + ' 包原判</a> · <a href="courts.json">院门实走</a> · <a href="yard-grade.json">院门铺装</a> · <a href="yard-contact.json">院门接触</a> · ' : ''))
      .replaceAll('__N__', version)
      .replaceAll('__REF__', tenth ? '' : '../recheck/')
      .replace(
        '__SCOPE__',
        eleventh
          ? '第 ' + (twentieth ? 19 : nineteenth ? 18 : eighteenth ? 17 : seventeenth ? 16 : sixteenth ? 15 : fifteenth ? 14 : fourteenth ? 13 : thirteenth ? 12 : twelfth ? 11 : 10) + ' 包 541 条原记录逐项再查，137 项主街和 404 项侧街，每项正斜视与原图并列。'
          : tenth
          ? '第 9 包 137 项主街及第 7 包另 404 项侧街退回记录。每项首图与斜视各一张，另设有补拍。'
          : '范围为第 7 包街名以 Spadina 开头且判定退回的轮廓及店面。',
      )
      .replace('__DATA__', () => JSON.stringify({ summary, rows }).replaceAll('<', '\\u003c')),
  );
  console.log(summary);
}
if (process.argv[2] === 'prepare') prepare();
else report();
