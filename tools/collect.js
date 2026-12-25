// Local .osm XML and City 3D Massing JSON. This tool writes a review dataset,
// preserving separate sources. Updating the walk network is an explicit edit.
import fs from 'node:fs';
import { gzipSync, gunzipSync } from 'node:zlib';
import { pathToFileURL } from 'node:url';
export function local(lon, lat) {
  const x = (lon + 79.4031284576122) * 80660.77906857332,
    y = (lat - 43.6609264355332) * 111105.63493802775;
  const a = 444.1188778580719,
    b = 128.71377430210822,
    r = Math.hypot(a, b);
  return [(x * a + y * b) / r, (y * a - x * b) / r].map((x) => Math.round(x * 100) / 100);
}
const keep = new Set(
  'name highway area building building:levels building:material roof:shape building:colour amenity footway access foot service width covered tunnel bridge natural genus species diameter_crown circumference height surface level layer indoor crossing leisure landuse historic tourism barrier man_made railway entrance incline handrail steps step_count ramp smoothness'.split(
    ' ',
  ),
);
const attrs = (s) =>
  Object.fromEntries(
    [...s.matchAll(/([\w:]+)\s*=\s*(["'])(.*?)\2/g)].map(([, name, , value]) => [
      name,
      value
        .replaceAll('&quot;', '"')
        .replaceAll('&apos;', "'")
        .replaceAll('&lt;', '<')
        .replaceAll('&gt;', '>')
        .replaceAll('&amp;', '&'),
    ]),
  );
export function extract(xml) {
  const nodes = new Map(),
    features = [],
    courtyards = {};
  const nearby = ([x, y]) => x >= -136 && x <= 1496 && y >= -556 && y <= 806;
  for (const kind of ['node', 'way']) {
    const re = kind === 'node' ? /<node\b([^>]*?)(?:\/>|>([\s\S]*?)<\/node>)/g : /<way\b([^>]+)>([\s\S]*?)<\/way>/g;
    for (const [, header, body = ''] of xml.matchAll(re)) {
      const { id, lon, lat } = attrs(header),
        point = kind === 'node';
      if (point) nodes.set(id, local(+lon, +lat));
      const route = point
        ? [nodes.get(id)]
        : [...body.matchAll(/<nd\s+([^>]+)>/g)].map((m) => nodes.get(attrs(m[1]).ref));
      if (route.some((p) => !p) || !route.some(nearby)) continue;
      if (!point && [8166915, 8169055, 8170670, 10334993, 920166370, 20898049, 27991229, 1108859023].includes(+id))
        courtyards[id] = route;
      const tags = {};
      for (const [, tag] of body.matchAll(/<tag\s+([^>]+)>/g)) {
        const { k, v } = attrs(tag);
        if (keep.has(k)) tags[k] = v;
      }
      if (
        ![
          'highway',
          'building',
          'natural',
          'leisure',
          'landuse',
          'amenity',
          'man_made',
          'barrier',
          'entrance',
          'historic',
        ].some((k) => k in tags)
      )
        continue;
      features.push([point ? -Number(id) : Number(id), tags, route]);
    }
  }
  return {
    courtyards,
    features,
    attribution: '© OpenStreetMap contributors. ODbL 1.0. https://www.openstreetmap.org/copyright',
  };
}
export function collectLots(records) {
  const lots = [];
  for (const [oid, height, points] of records) {
    if (!points?.length || !Number.isFinite(height)) continue;
    const [x, y] = points[0];
    if (x <= -8 || x >= 1450 || y <= -535 || y >= 736) continue;
    const p = points.map((v) => v.slice(0, 2).map((n) => +n.toFixed(2)));
    if (p[0].join() === p.at(-1).join()) p.pop();
    const area =
      p.reduce((a, [x, y], i) => {
        const b = p[(i + 1) % p.length];
        return a + x * b[1] - y * b[0];
      }, 0) / 2;
    if (Math.abs(area) >= 0.85) lots.push([oid, height, p]);
  }
  return {
    attribution: 'Contains information licensed under the Open Government Licence – Toronto. 3D Massing 2025.',
    lots,
  };
}
if (import.meta.url === pathToFileURL(process.argv[1] ?? '.').href) {
  const [, , osm, city, dest = '.cache/collection'] = process.argv;
  if (!osm || !city) throw Error('node tools/collect.js source.osm footprints.json [output]');
  const read = (f) => (f.endsWith('.gz') ? gunzipSync(fs.readFileSync(f)).toString() : fs.readFileSync(f, 'utf8'));
  fs.mkdirSync(dest, { recursive: true });
  const store = (key, data) =>
    fs.writeFileSync(dest + '/' + key + '.json.gz', gzipSync(JSON.stringify(data), { level: 9 }));
  store('walks', extract(read(osm)));
  store('lots', collectLots(JSON.parse(read(city))));
}
