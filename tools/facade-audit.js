import { buriedLots } from '../src/world/campus/buildings/survey/sussex-west.js';
import { linkClaims } from '../src/world/campus/spadina-link/plan.js';
import { collegeLaneLots, henryLot, southReplacement } from '../src/world/campus/buildings/survey/college-south-mask.js';
import { bloorFront } from '../src/world/campus/buildings/bloor/sites.js';
import { charlesLot, museumLot, bloorEastLot, universityLot } from '../src/world/campus/buildings/charles/sites.js';
import { robartsLot } from '../src/world/campus/buildings/robarts/mask.js';
import { coreSurveyRoof } from '../src/world/campus/buildings/quad/core/mask.js';
import { westSurveyRoof } from '../src/world/campus/buildings/quad/west/mask.js';
// Enumerate sources and exercise the actual dispatch. OIDs are parts of
// municipal solids, not building counts. A street frontage may join many.
// Run in its own Node process after building both zones.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { scene } from '../src/engine/geometry/context.js';
import { V } from '../src/engine/geometry/math.js';
import { supply } from '../src/engine/geometry/input.js';
import { beginDistrict } from '../src/world/campus/core/district.js';
import { activePlans, site, survey, mass } from '../src/world/campus/buildings/context.js';
import { Exposure } from '../src/world/campus/buildings/context-skin.js';
import { selectProject } from '../src/world/campus/buildings/survey/buildings.js';
import { districtProjects } from '../src/world/campus/buildings/survey/streets.js';
import { frontageIndex } from '../src/world/campus/buildings/trail-frontage.js';
import { trailsPanels, trailsWall } from '../src/world/campus/buildings/trail-facades.js';
import { footprint, addExtensions, frontage } from '../src/world/chinatown/buildings/laneway-envelope.js';
import { yorkvilleLot } from '../src/world/campus/buildings/yorkville/sites.js';
import { parkCivic } from '../src/world/campus/buildings/park-east/mask.js';
import { bloorLot } from './bloor.js';
import { inputs } from './source.js';

const queens = process.argv.includes('--queens');
const review = queens || process.argv.includes('--review');
const folder = review ? 'qa/template-review' : 'qa/facades';
const audit = review ? await import('./template-review.js') : null;
mkdirSync(folder, { recursive: true });
const read = (path) => JSON.parse(readFileSync(path));
const dataset = (key) => JSON.parse(gunzipSync(readFileSync('assets/Campus/' + key + '.json.gz')));
const coords = (points) => points.map((p) => [p.x, p.y]);
function bounds(poly) {
  const x = poly.map((p) => p[0]),
    y = poly.map((p) => p[1]);
  return [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)].map((v) => +v.toFixed(2));
}
function contains(poly, x, y) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [a, b] = poly[i],
      [c, d] = poly[j];
    if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) inside = !inside;
  }
  return inside;
}
const csv = (key, rows) => {
  const quote = (v) => '"' + String(v ?? '').replaceAll('"', '""') + '"';
  const header = [...new Set(rows.flatMap((o) => Object.keys(o)))];
  const lines = rows.map((o) => header.map((k) => quote(o[k])).join(','));
  writeFileSync(folder + '/' + key + '.csv', '\uFEFF' + [header.join(','), ...lines].join('\n') + '\n');
};
for (const [file, data] of inputs('Campus')) supply(file, file.endsWith('.gz') ? gunzipSync(data) : data);
beginDistrict();
survey();
const campus = new Map();
function solid(id) {
  if (!campus.has(id))
    campus.set(id, {
      id,
      lot: 0,
      context: 0,
      active: 0,
      exposed: 0,
      collegeFront: 0,
      nearby: 0,
      skinStyle: 0,
      survey: 0,
      replaced: 0,
      modularSegments: 0,
      moduleWindows: 0,
      project: '',
      names: [],
    });
  return campus.get(id);
}
const lots = dataset('lots').lots.map(([id, height, poly]) => {
  const row = solid(id);
  row.lot++;
  row.bounds = bounds(poly);
  row.h = height;
  return { id, poly, box: row.bounds };
});
for (const plan of site) {
  const row = solid(plan.id);
  row.context++;
  row.bounds ??= bounds(coords(plan.p));
  row.h ??= plan.height;
}
const active = activePlans(),
  sun = new Exposure(active);
const district = [...districtProjects, ['Bahen Centre', null, [138719, 138723, 138724, 138725]]];
for (const plan of active) {
  const row = solid(plan.id);
  row.active++;
  if (plan.id === 138611 && plan.p.length === 24) continue;
  scene.v.length = 0;
  const trace = audit?.contextTrace(row);
  mass(plan, active, sun, (key) => {
    row[key]++;
    trace?.(key);
  });
  trace?.('end');
  if (row.exposed) row.project = district.find(([, fn, ids]) => ids.includes(plan.id))?.[0] ?? '';
}
// Match the exemptions in the survey input, trails and trailsWall. An old
// survey panel under a replacement building is not a visible template.
function replacement(id) {
  if (buriedLots.has(id)) return 'Within measured envelope ' + buriedLots.get(id);
  if (coreSurveyRoof(id)) return 'University precinct / St George to Queen’s Park';
  if (westSurveyRoof(id)) return 'University precinct / Spadina to St George';
  if (linkClaims.has(id)) return 'Spadina and College';
  if (id === 138549) return 'Trinity Chapel';
  if (henryLot(id)) return 'Henry and College';
  if (collegeLaneLots(id)) return 'College / Huron, Ross, Beverley & Henry';
  if (southReplacement(id)) return id === 141748 ? 'Stewart Building' : 'Orde Street Public School';
  if (id >= 138616 && id <= 138618) return 'Macdonald-Mowat House';
  if (id >= 138540 && id <= 138542) return 'Massey College';
  if (robartsLot(id)) return 'Robarts';
  if (id === 137696) return 'Legislature';
  if (bloorLot(id) || bloorFront(id)) return 'Bloor';
  if (universityLot(id)) return id===141666?'Queen’s Park Station / College St':id<141799?'Intact Centre / 700 University':'MaRS / College & University';
  if (charlesLot(id)) return 'St Thomas, Sultan and Charles West';
  if (museumLot(id)) return 'Bloor, Bedford and Avenue Road';
  if (bloorEastLot(id)) return 'Bloor and Bellair';
  if (yorkvilleLot(id)) return 'Yorkville';
  if (parkCivic(id)) return 'Queen’s Park';
}
const walls = read('assets/Campus/survey/facades.json').map((r) => r.map(Math.fround)),
  front = frontageIndex(walls.filter(r => !replacement(r[8])));
for (const r of walls) {
  const [x, y, u, v, z, h, family, fidelity, id] = r,
    row = solid(id);
  row.survey++;
  if (replacement(id)) {
    row.separate = replacement(id);
    continue;
  }
  const project = selectProject(r);
  if (project) {
    row.project = project[0].split(' /')[0];
    row.replaced++;
    continue;
  }
  scene.v.length = 0;
  trailsPanels.length = 0;
  const draw = (a, b, c, d, entry) => trailsWall(new V(a, b), new V(c, d), z, h, family, fidelity, id, entry);
  if (id === 138689 && y < -188 && v < -188) {
    draw(x, y, 735.09, -188.18);
    draw(745.32, -188.35, u, v);
  } else draw(x, y, u, v, front(r));
  audit?.surveyTrace(row, r, trailsPanels);
  if (trailsPanels.length) row.modularSegments++;
  for (const b of trailsPanels) row.moduleWindows += b.count * b.levels;
}
// Approximate name matching only. Keep all matches and all unmatched OSM
// rings. Never infer that an entire site is covered from one matched wing.
const osm = [];
for (const [osmId, t, poly] of dataset('walks').features) {
  if (!t.building || !poly.length) continue;
  const box = bounds(poly),
    [x1, y1, x2, y2] = box;
  const candidates = lots.filter(({ box: [a, b, c, d] }) => a < x2 && b < y2 && c > x1 && d > y1);
  const hits = new Map();
  for (let x = x1 + 0.5; x < x2; x++)
    for (let y = y1 + 0.5; y < y2; y++)
      if (contains(poly, x, y)) {
        for (const q of candidates) if (contains(q.poly, x, y)) hits.set(q.id, 1 + (hits.get(q.id) ?? 0));
      }
  const ids = [...hits]
    .filter(([, n]) => n >= 9)
    .sort((a, b) => b[1] - a[1])
    .map(([id]) => id);
  const rows = ids.map(solid);
  if (t.name) for (const row of rows) row.names.push(t.name);
  const sum = (key) => rows.reduce((s, r) => s + r[key], 0);
  const project = [...new Set(rows.map((r) => r.project).filter(Boolean))];
  osm.push({
    osmId,
    name: t.name,
    type: t.building,
    levels: t['building:levels'],
    finish: t['building:material'],
    colour: t['building:colour'],
    bounds: box,
    ids,
    project,
    check: !ids.length ? '未匹配体块' : project.length ? '与本轮改动相交，仍需核对其余各面' : '本轮未逐面核图',
    moduleWindows: sum('moduleWindows'),
    skinStyle: sum('skinStyle'),
    nearby: sum('nearby'),
    collegeFront: sum('collegeFront'),
  });
}
csv('campus-osm', osm);
// Count actual modular windows for triage. A high count can also be a
// podium or a neighbouring wing overlapping a bespoke landmark.
const byWindows = (a, b) => b.moduleWindows - a.moduleWindows || b.skinStyle - a.skinStyle || a.osmId - b.osmId;
const named = osm.filter((r) => r.name).sort(byWindows);
csv('campus-named', named);
writeFileSync(folder + '/campus-named.json', JSON.stringify(named));
const buildings = [...campus.values()].sort((a, b) => a.id - b.id);
for (const row of buildings) row.check = row.project ? '有本轮专门建模，部分立面核图' : '本轮未逐面核图';
csv('campus', buildings);
const sites = readFileSync('assets/Chinatown/context.txt', 'utf8')
  .trim()
  .split('\n')
  .map((line) => {
    const [id, h, n, ...v] = line.trim().split(/\s+/).map(Number);
    return footprint(
      id,
      h,
      Array.from({ length: n }, (_, i) => new V(v[2 * i], v[2 * i + 1])),
      true,
    );
  });
const count = sites.length;
addExtensions(sites);
const china = sites.map((s, i) => {
  const row = {
    id: s.id,
    height: s.height,
    source: i < count ? 'context' : 'extension',
    check: '本轮仅核生成路径，临街商铺另列',
    bounds: bounds(coords(s.ring)),
    segments: s.ring.length,
    dragon: 0,
    loading: 0,
    vent: 0,
    upper: 0,
    short: 0,
  };
  // See laneway.js. These five survey parts form a single stepped
  // McCaul frontage, built before the loading / upper-floor dispatcher.
  if (s.id >= 141764 && s.id <= 141768) {
    row.source = 'mccaul-193';
    row.check = '麦考尔街193–195号退台与底商，后侧分窗推定';
    return row;
  }
  s.ring.forEach((a, j) => {
    const b = s.ring[(j + 1) % s.ring.length],
      w = b.sub(a).len();
    if (w < 1.57 || s.height < 2.664) {
      row.short++;
      return;
    }
    const k = frontage(s, sites, a, b);
    if (s.id === 140671 && k.normal.x > 0.98 && k.midpoint.x > -26) row.dragon++;
    else if (k.distance < 16 && w > 2.148 && s.height < 32) row.loading++;
    else if (k.distance < 16 && w <= 2.148 && k.covered(0.5) < 0.27) row.vent++;
    else row.upper++;
  });
  return row;
});
csv('chinatown', china);
const groups = read('docs/world.json').map(({ zone, id, title, name, parcel, file, fn, bounds, stop }) => ({
  zone,
  id,
  title,
  name,
  parcel,
  file,
  fn,
  bounds,
  stop,
}));
csv('groups', groups);
const sky = Object.entries(read('assets/skyline.json')).flatMap(([zone, { rows }]) =>
  rows.map(([id, heightDm, elevationDm, ...xy], index) => ({
    zone,
    index,
    id,
    heightDm,
    elevationDm,
    points: xy.length / 2,
  })),
);
csv('skyline', sky);
const stats = {
  campus: {
    lots: lots.length,
    context: site.length,
    active: active.length,
    ids: buildings.length,
    wallSegments: walls.length,
    dispatched: buildings.reduce((s, r) => s + r.replaced, 0),
    modules: buildings.filter((r) => r.moduleWindows).length,
    generic: buildings.filter((r) => r.skinStyle).length,
    near: buildings.filter((r) => r.nearby).length,
    namedProjects: [...new Set(buildings.map((r) => r.project).filter(Boolean))].sort(),
    osm: osm.length,
    names: osm.filter((r) => r.name).length,
    matchedNames: osm.filter((r) => r.name && r.ids.length).length,
    namedWithModules: named.filter((r) => r.moduleWindows).length,
    namedIntersecting: named.filter((r) => r.project.length).length,
  },
  chinatown: {
    context: count,
    extensions: sites.length - count,
    street: groups.filter((g) => g.zone === 'Chinatown' && g.fn === 'shop').length,
  },
  groups: groups.length,
  parcels: groups.filter((g) => g.parcel).length,
  skyline: sky.length,
};
console.log(JSON.stringify(stats, null, 2));
writeFileSync(folder + '/stats.json', JSON.stringify(stats, null, 2) + '\n');

if (review) {
  const rings = new Map(lots.map(({id,poly})=>[id,poly]));
  for (const plan of site) if(!rings.has(plan.id)) rings.set(plan.id,coords(plan.p));
  audit.report(buildings, china, osm, folder, rings, sites.map(s=>coords(s.ring)), dataset('walks').features);
  if (queens) (await import('./queens-audit.js')).report(buildings, osm, groups, rings, folder, replacement);
}
