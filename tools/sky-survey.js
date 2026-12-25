// Extract only the distant skyline from the Toronto open-data 2025 PolygonZ
// layer. No external module is needed. Both districts use their own local
// tangent planes. Render positions are decimetres, heights rounded to 0.1 m.
// node tools/sky-survey.js /path/to/3DMassingShapefile_2025_WGS84.shp
import fs from 'node:fs';
import { local } from './collect.js';
const path = process.argv[2]?.replace(/\.shp$/i, '');
if (!path) throw Error('Supply the Toronto 2025 3D Massing shapefile path');
const shp = fs.readFileSync(path + '.shp'),
  db = fs.readFileSync(path + '.dbf');
if (!fs.readFileSync(path + '.prj', 'utf8').includes('Mercator_Auxiliary_Sphere') || shp.readInt32LE(32) !== 15)
  throw Error('Expected Mercator PolygonZ');
const header = db.readUInt16LE(8),
  stride = db.readUInt16LE(10),
  total = db.readUInt32LE(4),
  fields = {};
for (let offset = 32, cursor = 1; offset < header - 1; offset += 32) {
  const key = db.toString('ascii', offset, offset + 11).replace(/\0/g, '');
  const n = db[offset + 16];
  fields[key] = [cursor, n];
  cursor += n;
}
function number(i, name) {
  const [index, length] = fields[name],
    base = header + i * stride + index;
  return +db.toString('ascii', base, base + length);
}

const R = 6378137,
  degrees = 180 / Math.PI;
function coordinate(x, y) {
  return [(x / R) * degrees, Math.atan(Math.sinh(y / R)) * degrees];
}
function dundas(lon, lat) {
  const cv = Math.PI / 180,
    origin = 43.653 * cv;
  const x = (lon + 79.398) * cv * R * Math.cos(origin);
  const y = (Math.asinh(Math.tan(lat * cv)) - Math.asinh(Math.tan(origin))) * R * Math.cos(origin);
  const a = 16 * cv;
  return [x * Math.cos(a) + y * Math.sin(a), y * Math.cos(a) - x * Math.sin(a)];
}
const districts = [
  ['Campus', local],
  ['Chinatown', dundas],
];
const survey = {};
for (const [zone, project] of districts) {
  const rows = [],
    siteLevels = [];
  let cursor = 100;
  for (let i = 0; i < total; i++) {
    const base = cursor + 8;
    cursor = base + shp.readInt32BE(cursor + 4) * 2;
    if (shp.readInt32LE(base) !== 15 || db[header + i * stride] === 42) continue;
    const h = number(i, 'AVG_HEIGHT');
    if (h < 10) continue;
    const center = [number(i, 'LONGITUDE'), number(i, 'LATITUDE')];
    const [x, y] = project(...center);
    const elevation = number(i, 'SURF_ELEV');
    if (Math.abs(x) < 130 && Math.abs(y) < 130 && elevation > 55 && elevation < 170) siteLevels.push(elevation);
    const dx = zone === 'Campus' ? Math.max(0, Math.abs(x - 667) - 730) : Math.max(0, Math.abs(x - 108) - 178);
    const dy = zone === 'Campus' ? Math.max(0, Math.abs(y - 114) - 606) : Math.max(0, Math.abs(y) - 108);
    const dist = Math.hypot(dx, dy);
    if (dist > 4800 || h < Math.max(17, dist * 0.036) || h > 670) continue;
    if (i === 137580) {
      survey[zone] = { tower: [...project(...center), elevation].map((v) => Math.round(v * 10)) };
      continue;
    }
    const parts = shp.readInt32LE(base + 36),
      points = shp.readInt32LE(base + 40);
    const offset = base + 44 + parts * 4;
    if (points < 4 || offset + points * 16 > cursor) throw Error('Malformed shape ' + i);
    let shell = [],
      largest = 0;
    for (let j = 0; j < parts; j++) {
      const ring = [],
        start = shp.readInt32LE(base + 44 + j * 4);
      const end = j === parts - 1 ? points : shp.readInt32LE(base + 48 + j * 4);
      for (let k = start; k < end - 1; k++) {
        const q = offset + k * 16;
        const p = project(...coordinate(shp.readDoubleLE(q), shp.readDoubleLE(q + 8))).map((v) => Math.round(v * 10));
        if (ring.length && (p[0] - ring.at(-1)[0]) ** 2 + (p[1] - ring.at(-1)[1]) ** 2 < 25) continue;
        ring.push(p);
      }
      const area =
        Math.abs(
          ring.reduce(
            (sum, [x, y], k) =>
              sum + x * ring[k - 1 < 0 ? ring.length - 1 : k - 1][1] - y * ring[k - 1 < 0 ? ring.length - 1 : k - 1][0],
            0,
          ),
        ) * 0.005;
      if (area > largest) {
        shell = ring;
        largest = area;
      }
    }
    if (largest < Math.max(23, dist * 0.035)) continue;
    rows.push([i, Math.round(h * 10), Math.round(elevation * 10), ...shell.flat()]);
  }
  if (!survey[zone] || !siteLevels.length) throw Error('No local ground reference or tower');
  rows.sort((a, b) => a[0] - b[0]);
  const ground = Math.round(siteLevels.sort((a, b) => a - b)[siteLevels.length >> 1] * 10);
  // Some survey rows lack ground elevation. Estimate those with nearby
  // valid samples. Do not place missing observations at sea level.
  const heights = rows.filter((a) => a[2] >= 710 && a[2] <= 1950);
  let estimated = 0;
  for (let row of rows) {
    if (row[2] >= 710 && row[2] <= 1950) continue;
    let sum = 0,
      weight = 0;
    for (const sample of heights) {
      const dist2 = (row[3] - sample[3]) ** 2 + (row[4] - sample[4]) ** 2;
      if (dist2 > 4800 ** 2) continue;
      const w = 1 / (dist2 + 220 ** 2);
      sum += sample[2] * w;
      weight += w;
    }
    row[2] = weight ? Math.round(sum / weight) : ground;
    estimated++;
  }
  console.log(zone, estimated, 'estimated grade records');
  Object.assign(survey[zone], { ground, rows });
  console.log(
    zone,
    ground,
    survey[zone].tower,
    rows.length,
    rows.reduce((n, row) => n + (row.length - 3) / 2, 0),
    'edges',
  );
}
fs.writeFileSync('assets/skyline.json', JSON.stringify(survey) + '\n');
