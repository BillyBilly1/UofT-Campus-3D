// Manual decisions are in contact-sheet order. Bind each decision to its
// exact image and ID, then reject stale decisions after a second capture.
import fs from 'node:fs';
import { join, relative } from 'node:path';
import { createHash } from 'node:crypto';
const root = 'qa/spadina-adversary';
const dir = process.env.EVIDENCE || join(root, 'before');
const baseline = dir === join(root, 'before');
const images = (process.env.SHOTS || (baseline ? join(root, 'old') : dir)).split(',');
const logs = new Map();
for (const directory of images) {
  const file = join(directory, 'log.jsonl');
  if (!fs.existsSync(file)) continue;
  for (const s of fs.readFileSync(file, 'utf8').trim().split('\n')) {
    if (!s.trim()) continue;
    const info = JSON.parse(s);
    logs.set(info.name, info);
  }
}
const json = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const get = (name) => json(join(dir, name + '.json'));
const unique = (rows) => new Map(rows.map((q) => [q.key, q]));
const buildings = get('inventory'),
  measurements = unique(get('rays')),
  probes = unique(get('doors'));
const landings = Object.groupBy(fs.existsSync(join(dir, 'landings.json')) ? get('landings') : [], (p) => p.key);
const detail = Object.groupBy(
  fs.existsSync(join(dir, 'entrance-rays.json')) ? get('entrance-rays') : [],
  (p) => p.owner,
);
const older = baseline ? new Map() : unique(json(join(root, 'before/review.json')));
const latest = dir.endsWith('/recheck');
const interimDir = process.env.PREVIOUS || join(root, latest ? 'round2' : 'round1');
const interim =
  !baseline && interimDir !== dir && fs.existsSync(join(interimDir, 'review.json'))
    ? unique(json(join(interimDir, 'review.json')))
    : new Map();
const rake = {
  ...(latest ? json(join(interimDir, 'queue.json')).Campus : {}),
  ...(fs.existsSync(join(dir, 'priority.json')) ? get('priority').Campus : {}),
  ...(fs.existsSync(join(dir, 'queue.json')) ? get('queue').Campus : {}),
};
const sixth = join(root, 'final');
const prior5 = latest ? unique(json(join(interimDir, 'rays.json'))) : new Map();
const prior6 = latest ? unique(json(join(sixth, 'rays.json'))) : new Map();
const spot6 = latest ? unique(json(join(sixth, 'spot-review.json'))) : new Map();
const previousIDs = latest ? json(join(interimDir, 'photo-ids.json')) : {};
const photoDelta = latest && fs.existsSync(join(dir, 'photo-delta.json')) ? get('photo-delta') : {};
const area = (v) => (v == null ? '' : '，变化面积 ' + (v * 100).toFixed(2) + '%');
const sixthIDs = latest ? json(join(sixth, 'spot-ids.json')) : {};
const previousLog = latest
  ? new Map(
      fs
        .readFileSync(join(sixth, 'log.jsonl'), 'utf8')
        .trim()
        .split('\n')
        .map((s) => {
          const p = JSON.parse(s);
          return [p.name, p];
        }),
    )
  : new Map();
const comparable = (q) => JSON.stringify({ ...q, groups: null });
function changes(old, now) {
  if (!old) return '缺少投影';
  if (comparable(old) === comparable(now)) return '同段投影读数无变化';
  const notes = [];
  for (const [id, name, limit] of [
    ['glass', '实玻璃占比', 0.005],
    ['clearMedian', '窗后间距 m', 0.015],
    ['trimEdges', '小凹凸', 0.05],
    ['atPlinth', '墙脚覆盖', 0.01],
    ['roofMedian', '顶高 m', 0.08],
    ['colours', '色值种类', 4],
  ]) {
    if (old[id] !== now[id] && (old[id] == null || now[id] == null || Math.abs(old[id] - now[id]) >= limit))
      notes.push(name + ' ' + (old[id] ?? '—') + ' → ' + (now[id] ?? '—'));
  }
  return notes.length ? notes.slice(0, 3).join('，') : '采样读数有变化，主要指标近似';
}
const readVotes = (list, folder) => {
  const out = {};
  for (let start = 0; start < list.length; start += 40) {
    const name = String(start / 40).padStart(2, '0');
    const file = join(dir, folder, name + '.txt');
    const seg = list.slice(start, start + 40);
    if (!fs.existsSync(file)) continue;
    const text = fs.readFileSync(file, 'utf8').replace(/\s/g, '');
    if (text.length !== seg.length) throw Error('Check manual row count ' + file);
    seg.forEach((q, i) => {
      out[q.key] = text[i];
    });
  }
  return out;
};
const slots = buildings.flatMap((x) => x.pieces);
const votes = { ...readVotes(buildings, 'votes'), ...readVotes(slots, 'shop-votes') };
const seen = new Map(),
  rows = [],
  checks = {};
const labels = {
  U: 'UC 南门对照',
  P: '门前落草或台阶与铺装衔接可疑',
  G: '疑有悬空、交叠或贯通开缝，需斜侧实拍',
  C: '近墙、树木、车辆或内景遮挡，需重拍',
  T: '门窗、檐口或陈列组合重复，缺少个体特征',
  S: '门洞、门牌、街面细部不足',
  F: '首层窗面平暗或内部陈设单薄',
  B: '所摄立面未见明确入口，需确认朝向与用途',
  R: '屋脊或檐口接缝可疑，需侧看',
  D: '已有辨识性，需近摄对照门框五金和立面细部',
  L: '有较完整细部，需对应实景和斜侧复核',
  O: '设备、屋面或施工围挡，主入口另查',
  X: '缺少有效照片或未完成手判',
  Y: '正面和斜向照片、门口及街景对照均通过',
};
const explanations = {
  roof: '屋面覆盖偏低',
  height: '顶高与地籍有差异',
  sill: '墙脚缺口',
  elevation: '名义立面覆盖不足',
  'no-pane': '实玻璃极少或未见',
  occluded: '玻璃大部被遮挡',
  camera: '视线受阻风险',
  'back-wall': '玻璃后中位间距小于 21 cm',
  flat: '立面近乎无凹凸',
};
const stateFile = join(dir, 'photo-ids.json');
const locked = fs.existsSync(stateFile) ? json(stateFile) : {};
const notes = fs.existsSync(join(dir, 'notes.json')) ? get('notes') : {};
const doorTurf = Object.groupBy(fs.existsSync(join(dir, 'door-grade.json')) ? get('door-grade') : [], (q) => q.key);
const pct = (x) => (x == null ? '—' : Math.round(x * 1000) / 10 + '%');
const xy = (a) => a?.map((v) => +v.toFixed(2)).join(', ') || '';
for (const q of buildings) {
  const geometry = q.zone + JSON.stringify(q.ring);
  const same = seen.get(geometry);
  if (!same) seen.set(geometry, q.key);
  for (const item of [q, ...q.pieces]) {
    const key = item.key,
      m = measurements.get(key),
      p = probes.get(key);
    if (!m) throw Error('Missing rays for ' + key);
    const unit = item !== q;
    const frame = item.pose;
    const f = unit ? item : q.face;
    const offset = m.pivot.map((x, i) => x - (i ? f.y : f.x));
    const pose = frame.map((v, i) => +(v + (offset[i % 3] || 0)).toFixed(3));
    const path = images.map((d) => join(d, key + '.jpg')).find((s) => fs.existsSync(s));
    const image = path ? relative(dir, path) : null;
    const camera = logs.get(key);
    const verified = !!(
      camera?.view &&
      camera?.eye &&
      camera.zone === (baseline ? q.zone : 'Campus') &&
      camera.view.slice(0, 6).every((v, i) => Math.abs(v - pose[i]) < 0.01) &&
      camera.eye.every((v, i) => Math.abs(v - pose[i]) < 0.01)
    );
    const vote = path ? votes[key] || 'X' : 'X';
    if (!labels[vote]) throw Error('Unknown hand decision ' + key + ' ' + vote);
    const note = notes[key];
    const rakeKey = 'rake-' + key;
    const sidePose = rake[rakeKey];
    const sideCamera = logs.get(rakeKey);
    const sideFile = images.map((d) => join(d, rakeKey + '.jpg')).find((s) => fs.existsSync(s));
    const loggedSide = !!(
      sideFile &&
      sidePose &&
      sideCamera?.view &&
      sideCamera?.eye &&
      sideCamera.zone === 'Campus' &&
      sideCamera.view.slice(0, 6).every((v, i) => Math.abs(v - sidePose[i]) < 0.01) &&
      sideCamera.eye.every((v, i) => Math.abs(v - sidePose[i]) < 0.01)
    );
    const digest = path ? createHash('sha256').update(fs.readFileSync(path)).digest('hex') : null;
    if (vote !== 'X') {
      if (locked[key] && locked[key] !== digest)
        throw Error('New photo, review again before updating photo-ids.json: ' + key);
      checks[key] = digest;
    }
    if (
      vote === 'Y' &&
      !(verified && note?.observations && note?.reference && note?.sideView && fs.existsSync(join(dir, note.sideView)))
    )
      throw Error('Missing visual evidence ' + key);
    const status = q.replaced
      ? '已替换'
      : same && !unit
        ? '同轮廓'
        : vote === 'U'
          ? '对照'
          : vote === 'O' || q.base > 0
            ? '附属另查'
            : vote === 'Y'
              ? '通过'
              : 'CBLDX'.includes(vote) || ('GR'.includes(vote) && !p?.cameraFree)
                ? '待复核'
                : '退回';
    // The bank's west elevation is an advertisement case, not an opening:
    // scotiabank.js places the backing at -.108 and the protective glass at -.143.
    const advert = ['hNcontextw42', 'hNcontextw50', 'hNscotiaw33'].includes(key);
    const flags = m.flags.filter((x) => x !== 'back-wall' || !advert).map((x) => explanations[x]);
    if (advert) flags.push('Scotiabank 的首层有实体海报和保护玻璃，展框内净距约 35 mm，不代表室内净深');
    const turf = doorTurf[key]?.filter((q) => q.turf.length >= 2);
    if (turf?.length) flags.push(turf.length + ' 道门外至少两排样点为草地材质');
    const stairs = landings[key] || [],
      cuts = detail[key] || [];
    const misses = stairs.filter((x) => !x.pass);
    const shifted = stairs.filter((x) => x.pass && x.first);
    const gaps = cuts.filter((x) => x.apronGap > 0.18);
    if (misses.length) flags.push(misses.length + ' 个台阶外找不到可走线');
    if (shifted.length) flags.push(shifted.length + ' 个入口需偏离中线');
    if (gaps.length) flags.push(gaps.length + ' 条铺装可能不连续');
    if (!verified) flags.push('未核实日志机位');
    if (q.replaced) flags.push('现归 ' + q.replaced + '，保留原角度对照');
    if (p && !p.cameraFree) flags.push('拍摄位置不可站立');
    if (p && !p.maxApproachWidth && !stairs.length) flags.push('墙外抽样未找到直达带');
    if (p?.access.some((a) => !a.atEntry)) flags.push('标称门前点受阻');
    if (p?.access.some((a) => a.threshold === false)) flags.push('内凹门槛受阻');
    if (p?.access.some((a) => a.inner)) flags.push('可越过门背');
    const reason = [same && !unit ? '与 ' + same + ' 轮廓相同' : '', labels[vote], note?.observations, ...flags]
      .filter(Boolean)
      .join('。');
    const earlier = (old, location) =>
      old?.image
        ? {
            image: relative(dir, join(location, old.image)),
            status: old.status,
            trim: old.trim,
            glass: old.glass,
            clear: old.clear,
            reason: old.reason,
          }
        : null;
    const row = {
      key,
      owner: q.key,
      source: q.source,
      zone: q.zone,
      role: unit ? '铺位' : q.base > 0 ? '屋面' : '体块',
      label: m.label,
      road: m.road,
      target: xy(m.pivot),
      camera: xy(pose.slice(0, 3)),
      status,
      vote,
      reason,
      image,
      same: same || null,
      focus: q.focus,
      old: earlier(older.get(key), join(root, 'before')),
      interim: earlier(interim.get(key), interimDir),
      side: note?.sideView || (loggedSide ? relative(dir, sideFile) : null),
      reference: note?.reference,
      trim: m.trimEdges ?? null,
      ratio: m.trimRatio ?? null,
      relief: m.reliefEdges ?? null,
      colours: m.colours ?? null,
      finish: m.finish?.[0]?.[0] ?? null,
      glass: m.glass ?? null,
      hidden: m.hiddenGlass ?? null,
      clear: m.clearMedian ?? null,
      clearSupport: m.clearSupport ?? null,
      plinth: m.atPlinth ?? null,
      roof: m.roofCover ?? null,
      roofZ: m.roofMedian ?? null,
      cameraFree: p?.cameraFree ?? null,
      approach: p?.maxApproachWidth ?? null,
      method: p?.where ?? null,
      doors: p?.access.length ?? null,
      blocked: p?.access.filter((a) => !a.atEntry).length ?? null,
      entry: m.portals?.[0]?.depthMedian ?? null,
      groups: m.groups.join(' '),
    };
    Object.assign(row, { verified, backend: camera?.backend, period: camera?.period });
    if (stairs.length) {
      row.method = 'landing';
      row.doors = stairs.length;
      row.blocked = misses.length;
      row.entry = cuts[0]?.portals?.[0]?.depthMedian ?? null;
      row.approach = null;
    }
    row.longestGap = cuts.length ? Math.max(...cuts.map((x) => x.apronGap || 0)) : null;
    if (latest) {
      const s = spot6.get(key),
        log = previousLog.get(key),
        old = interim.get(key);
      const sameView =
        s && log && log.view.slice(0, 6).every((v, i) => Math.abs(v - pose[i]) < 0.01) && log.period === camera?.period;
      row.sixth = sameView
        ? {
            image: relative(dir, join(sixth, s.image)),
            status: s.status,
            reason: s.note,
            trim: prior6.get(key)?.trimEdges,
            glass: prior6.get(key)?.glass,
          }
        : null;
      row.since5 = changes(prior5.get(key), m);
      row.since6 = changes(prior6.get(key), m);
      row.from5 = previousIDs[key] === digest ? '图片一致，复用旧图核查' : '同机位重拍复核';
      row.from6 = sameView ? (sixthIDs[key] === digest ? '图片一致' : '同机位重拍') : '无同机位照片';
      const delta = photoDelta[key];
      if (delta) {
        row.from5 += area(delta.round2);
        if (sameView) row.from6 += area(delta.final);
        if (old?.vote === vote && delta.round2 < 0.01 && comparable(prior5.get(key)) === comparable(m))
          row.from5 += '，复核后沿用原判';
      }
      row.priorDecision = old?.status;
    }
    rows.push(row);
  }
}
if (new Set(rows.map((x) => x.key)).size !== rows.length) throw Error('Duplicate camera ID');
const stats = (q) =>
  Object.fromEntries(Object.entries(Object.groupBy(q, (x) => x.status)).map(([k, v]) => [k, v.length]));
const summary = {
  latest,
  records: buildings.length,
  slots: slots.length,
  images: rows.filter((x) => x.image).length,
  verified: rows.filter((x) => x.verified).length,
  hand: rows.filter((x) => x.vote !== 'X').length,
  decisions: stats(rows),
  byArea: Object.fromEntries(Object.entries(Object.groupBy(rows, (x) => x.source)).map(([k, q]) => [k, stats(q)])),
};
for (const [file, data] of Object.entries({ 'photo-ids': checks, review: rows, summary }))
  fs.writeFileSync(join(dir, file + '.json'), JSON.stringify(data, null, file === 'summary' ? 2 : 0) + '\n');
const columns = Object.keys(rows[0]).filter((k) => !['old', 'interim', 'sixth'].includes(k));
function quote(s) {
  return '"' + String(s ?? '').replaceAll('"', '""') + '"';
}
fs.writeFileSync(
  join(dir, 'review.csv'),
  '\ufeff' + [columns.join(','), ...rows.map((q) => columns.map((k) => quote(q[k])).join(','))].join('\n') + '\n',
);
const table = fs.readFileSync(new URL('./spadina-adversary-report.html', import.meta.url), 'utf8');
const packed = JSON.stringify({ summary, rows }).replaceAll('<', '\\u003c');
fs.writeFileSync(
  join(dir, 'index.html'),
  table.replace('__REVIEW_DATA__', () => packed),
);
console.log(JSON.stringify(summary));
