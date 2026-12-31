import { filterEqual } from './region-equal.js';
import { cutRegional } from './region-cut.js';
import { filterBuried } from './region-buried.js';
// Resolve overlaps before bundling. The worker, synchronous fallback and photo
// renderer must all see the same list. The original PolygonZ survey remains
// available to authoring tools. An OID can identify only a setback or roof.
import { ShapeUtils, Vector2 } from 'three';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { bloorLot } from './bloor.js';
import { robartsLot } from '../src/world/campus/buildings/robarts/mask.js';
import { yorkvilleLot } from '../src/world/campus/buildings/yorkville/sites.js';
import { bloorFront } from '../src/world/campus/buildings/bloor/sites.js';
import { backs } from '../src/world/campus/buildings/bloor/backs.js';
import { lots as returns } from '../src/world/campus/buildings/yonge-returns/lots.js';
import { inside } from '../src/simulation/campus/axis.js';
import { yongeRings } from '../src/simulation/campus/yonge.js';
import { excludedSurvey, indexedOutline, outlineBytes } from '../src/engine/renderer/horizon-data.js';
import { alignSurveySites } from './sky-sites.js';
import { alignRoofs } from './sky-datum.js';

// Scan the actual shipped outline, not the building index AABBs. Boxes include
// courtyards, boulevards and whole groups of adjacent buildings. Project
// positive roof triangles onto a metre grid, retaining the highest crossing.
export function heightMap(packet) {
  const a = new Int16Array(packet.buffer, packet.byteOffset, packet.byteLength / 2);
  if (a[0] !== -32768 || a[1] !== 2 || (a.length - 2) % 11) throw Error('Expected Campus outline v2');
  const pages = new Map();
  function page(x, y, add) {
    const key = (x >> 7) + 65536 * (y >> 7);
    let data = pages.get(key);
    if (!data && add) pages.set(key, (data = new Float32Array(128 * 128)));
    return data;
  }
  const index = (x, y) => (x & 127) + 128 * (y & 127);
  for (let k = 2; k < a.length; k += 11) {
    const ux = a[k + 3] - a[k], uy = a[k + 4] - a[k + 1];
    const vx = a[k + 6] - a[k], vy = a[k + 7] - a[k + 1];
    const det = ux * vy - uy * vx;
    if (det <= 0) continue;
    const sector = a[k + 10];
    const x0 = ((sector << 24) >> 24) * 1024 + a[k] / 40;
    const y0 = (sector >> 8) * 1024 + a[k + 1] / 40;
    const x1 = x0 + Math.max(0, ux, vx) / 40, y1 = y0 + Math.max(0, uy, vy) / 40;
    const first = Math.floor(x0 + Math.min(0, ux, vx) / 40);
    for (let y = Math.floor(y0 + Math.min(0, uy, vy) / 40); y + .5 <= y1; y++) {
      const dy = (y + .5 - y0) * 40;
      for (let x = first; x + .5 <= x1; x++) {
        const dx = (x + .5 - x0) * 40;
        const u = dx * vy - dy * vx, v = ux * dy - uy * dx;
        if (u < 0 || v < 0 || u + v > det) continue;
        const z = (a[k + 2] + (u * (a[k + 5] - a[k + 2]) + v * (a[k + 8] - a[k + 2])) / det) / 40;
        if (z < 3.5) continue;
        const data = page(x, y, true), i = index(x, y);
        if (z > data[i]) data[i] = z;
      }
    }
  }
  return (x, y) => page(x, y, false)?.[index(x, y)] || 0;
}

export function outlinePacket() {
  const js = readFileSync('data/Campus/outline.js', 'utf8');
  return gunzipSync(Buffer.from(js.split('"')[1], 'base64'));
}

// These narrow city polygons are the successive traces of SRIC's sloping
// wall, including the overhang beyond the crown. A vertical ray need not
// meet a flat roof. The building itself is authored by quad/park/sric.js.
const battered = id => id >= 139607 && id <= 139615;
// Small end walls, stairs and podium returns cross the edge of the roof
// above them. Bind these to the same project as their adjacent walls.
const setbacks = new Set([
  138401, 139431, 141495, 141599, 141605, 141615, 141766, 171299, 177371,
]);
const returnsById = new Set([...backs, ...returns].map(row => row[0]));
// OIDs are not unique buildings. The same exterior may be stored with a
// different first vertex, winding or explicit closing vertex. The source
// coordinates are integer decimetres. Do not snap nearby distinct parcels.
export function ringKey(row) {
  const points=[];
  for(let k=3;k<row.length;k+=2) {
    const key=row[k]+','+row[k+1];
    if (points.at(-1)!==key) points.push(key);
  }
  if(points.length>1 && points.at(-1)===points[0])points.pop();
  if(points.length<3)throw Error('Invalid regional ring '+row[0]);
  let first=points[0],best;
  for(const p of points)if(p<first)first=p;
  for(let j=0;j<points.length;j++) {
    if(points[j]!==first)continue;
    const loop=points.slice(j).concat(points.slice(0,j));
    const reversed=[loop[0], ...loop.slice(1).reverse()].join('/');
    const forward=loop.join('/');
    const key=forward<reversed?forward:reversed;
    if(!best || key<best)best=key;
  }
  return best;
}
// Every regional solid runs down to the terrain. If two use exactly the
// same ring, the entire lower solid lies inside the taller one. Local
// ownership always wins, independent of GIS height or iteration order.
function uniqueRings(rows, records) {
  const winners=new Map();
  const keys=rows.map(ringKey);
  rows.forEach((row,i)=>{
    const key=keys[i], prev=winners.get(key);
    if(records && records[i].owner!=='regional')winners.set(key,null);
    else if(prev===undefined || (prev!==null && row[1]+row[2]>prev[1]+prev[2]))winners.set(key,row);
  });
  return rows.filter((row,i)=>{
    const owner=winners.get(keys[i]);
    if (row===owner)return true;
    if(records?.[i].owner==='regional')records[i].owner='duplicate';
    return false;
  });
}

export function alignPeter(survey) {
  const levels = new Map([[137131,1225],[137132,215],[137133,1170],
                          [137137,1225],[137138,215],[137139,1170]]);
  for (const {ground, rows} of [survey.Campus,survey.Chinatown]) {
    for (const row of rows) {
      if (row[2] === 1301 && row[1] === levels.get(row[0])) row[2] = ground;
    }
  }
}

export function resolveSkyline(sky, packet = outlinePacket(), inspect) {
  // Enforce the old GPU cost at build time as well as in the full tests.
  // A face limit alone ignores how many corners can share a vertex.
  const mesh = indexedOutline(packet.buffer.slice(packet.byteOffset,packet.byteOffset+packet.byteLength));
  const bytes = outlineBytes(mesh);
  console.log('Campus outline GPU bytes', bytes, 'packet bytes', packet.byteLength);
  if (bytes > 1_460_000 * 3 * 24) throw Error('Campus outline exceeds GPU buffer budget: ' + bytes);
  const roof = heightMap(packet);
  const lots = new Set(JSON.parse(gunzipSync(readFileSync('assets/Campus/lots.json.gz'))).lots.map(row => row[0]));
  // Peter at Richmond, south-east tower. The City polygon rings all
  // report zero vertex Z and the same 130.069049 SURF_ELEV used on the
  // unrelated QRC block. It is not the local grade. Keep each measured
  // AVG_HEIGHT and the roof step between the outer and inner rings.
  // Include the identically surveyed second set before choosing winners.
  alignSurveySites(sky);
  alignPeter(sky);
  alignRoofs(sky);
  const records = sky.Campus.rows.map(row => {
    const [id,h,s] = row;
    const points = [], xs = [], ys = [];
    let cx = 0, cy = 0;
    for (let i = 3; i < row.length; i += 2) {
      const x = row[i] / 10, y = row[i+1] / 10;
      points.push([x,y]);
      xs.push(x); ys.push(y);
      cx += x; cy += y;
    }
    cx /= points.length; cy /= points.length;
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    let covered = 0, total = 0, peak = 0;
    for (let y = Math.floor(y0); y + .5 < y1; y++)
      for (let x = Math.floor(x0); x + .5 < x1; x++) {
        if (!inside(x+.5, y+.5, points, 0)) continue;
        total++;
        const z = roof(x, y);
        if (z) covered++;
        peak = Math.max(peak, z);
      }
    // A lot in lots.json alone is not an owner. In particular, the block
    // south of College at Bay includes unmodelled regional context.
    const ratio = total ? covered / total : 0;
    const named = robartsLot(id) || yorkvilleLot(id) || bloorLot(id) || bloorFront(id) || id === 173836 || id === 173842 ||
      (row[3] >= 14200 && row[3] <= 17700 && yongeRings.some(r => inside(cx,cy,r,0)));
    // 141372 is the projection of a low canopy at 50 Stephanie. The full
    // 27.6 m survey extrusion blocks both the entrance and the portico.
    // Roof sample density is intentionally low in the open forecourt.
    const galleryCanopy=id===141372 && peak>55 && peak<74 && covered>0;
    const owner = excludedSurvey('Campus', id) || named || galleryCanopy ? 'reserved' :
      battered(id) ? 'sric' :
      (returnsById.has(id) || setbacks.has(id)) && covered ? 'return' :
      lots.has(id) && ratio >= .5 ? 'parcel' :
      ratio >= .8 ? 'roof' : 'regional';
    return {id, x:cx, y:cy, z:(h+s-sky.Campus.ground)/10, peak, covered, total, owner};
  });
  sky.Campus.rows=filterBuried(cutRegional(uniqueRings(sky.Campus.rows,records)),records);
  sky.Campus.rows=filterEqual(sky.Campus.rows,records);
  if(inspect)records.forEach(inspect);
  // Unclaimed city parcels have no second representation. Close the
  // surveyed ring itself for overhead cameras, including concave courts.
  // Triangulate at build time so the worker needs no modelling library.
  sky.Campus.caps = sky.Campus.rows.map(row => {
    const points = [];
    for(let i=3;i<row.length;i+=2)points.push(new Vector2(row[i],row[i+1]));
    return ShapeUtils.triangulateShape(points,[]).flat();
  });
  sky.Chinatown.rows = uniqueRings(sky.Chinatown.rows.filter(([id]) => !excludedSurvey('Chinatown', id)));
  return sky;
}
