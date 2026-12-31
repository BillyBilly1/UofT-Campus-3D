import {wallSlices} from './roads/wall-slices.js';
import {applySurvey, linework, refreshGrades} from './roads/survey.js';
import { walk90 } from '../src/simulation/campus/quad-planetarium.js';
import { collegeRowSolid, designHaus } from '../src/simulation/campus/college-row.js';
import { westSurveyRoof } from '../src/world/campus/buildings/quad/west/mask.js';
import { coreSurveyRoof } from '../src/world/campus/buildings/quad/core/mask.js';
import { footprints } from './bloor-outlines.js';
import { bloorFront } from '../src/world/campus/buildings/bloor/sites.js';
import { westOffset, cols, rows } from '../src/simulation/campus/grid.js';
import { parkPlantings } from '../src/world/campus/landscape/queens/plan.js';
import { yorkvilleLot } from '../src/world/campus/buildings/yorkville/sites.js';
// One metre in both districts. Keep source rings in metres. Quantize only
// at the packet boundary. The guide and terrain have independent resolutions.
import fs from 'node:fs';
import { randomUUID } from 'node:crypto';
import { bloorLot, bloorRoofs, bloorTrees } from './bloor.js';
import { gzipSync } from 'node:zlib';
import { ShapeUtils, Vector2 } from 'three';
import { pathToFileURL } from 'node:url';
import { campusAccess, streetAccess } from './walkable.js';
import { north, siteAxis } from '../src/simulation/campus/site-levels.js';
import { bridgeSurface } from '../src/simulation/campus/bridge.js';
import { approaches } from '../src/simulation/campus/approaches.js';
import { links } from '../src/world/campus/streets/walk-links.js';
// Existing paving in streets/access.js. These map rings connect the
// entrances without adding a duplicate rendered surface.
const entries = [
  { points: walk90, width: 1.94 },
  { points: [[534.11,560.81],[534.281,584.28],[539.147,584.998],[537.384,586.015]], width: .899 },
  { points: [[556.706,616.81],[556.762,611.751],[556.702,604.122]], width: 2.008 },
  { points: [[487.149,617.392],[487.148,609.819]], width: 1.481 },
  { points: [[514.868,617.559],[514.895,609.982]], width: 1.388 },
  { points: [[507.414,617.188],[507.399,610.504]], width: 1.122 },
  { points: [[473.581,580.702],[476.111,580.709],[476.113,571.213],[480.938,571.246]], width: 1.18 },
  { points: [[478.912,560.592],[478.912,571.227]], width: 1.138 },
  { points: [[497.264,560.77],[497.275,566.775],[496.209,566.775],[496.25,578.319],[497.268,581.34],[497.263,586.598]], width: 1.213 },
  { points: [[496.25,578.319],[491.487,578.297]], width: 1.201 },
  { points: [[515.203,560.681],[515.156,589.72],[517.134,589.733]], width: 1.23 },
  { points: [[219.63,-99.496],[219.63,-91.591]], width: 1.591 },
  { points: [[204.918,-99.548],[201.111,-98.429],[192.41,-98.429]], width: 2.516 },
  { points: [[289.58,-99.073],[287.384,-88.368],[282.943,-88.368]], width: 1.51 },
  { points: [[235.38,-99.624],[235.38,-89.915]], width: 4.39 },
  { points: [[270.975,-99.211],[270.975,-89.825]], width: 1.97 },
  { points: [[254.43,-99.236],[254.43,-106.994]], width: 3.35 },
  { points: [[267.661,-99.662],[267.661,-104.524],[258.676,-104.524],[258.676,-106.195],[254.43,-106.195]], width: 1.12 },
  { points: [[438.623,-117.5],[438.623,-107.53],[434.79,-107.48]], width: 4.18 },
  { points: [[453.976,-46.88],[437.242,-47.16],[430.792,-46.947],[425.61,-46.483],[407.482,-46.482]], width: 1.83 },
  { points: [[416.29,-184.14],[416.29,-176.54]], width: 2.72 },
  { points: [[454.69,-163.251],[448.36,-163.251]], width: 2.24 },
  { points: [[360.95,-184.35],[360.95,-157.07]], width: 5.968 },
  { points: [[325.51,-130.47],[364.98,-130.47]], width: 5.95 },
  { points: [[330.92,-126.87],[330.92,-172.84],[361.44,-172.84]], width: 1.69 },
  { points: [[390.02,-184.64],[390.02,-138.933],[394.11,-133.62]], width: 1.88 },
  { points: [[394.05,-183.27],[394.05,-143.18]], width: 4.77 },
  { points: [[311.1,-240.19],[354.67,-240.19],[369.63,-240.19]], width: 4.483 },
  { points: [[346.69,-241.07],[346.69,-197.66]], width: 3.247 },
  { points: [[442.06,-217.299],[454.23,-217.299]], width: 1.66 },
  { points: [[320.91,-196.43],[320.91,-201.9]], width: 3.83 },
  { points: [[335.22,-196.43],[335.22,-201.9]], width: 3.83 },
  { points: [[335.28,-201.26],[345.06,-201.26]], width: 1.42 },
  { points: [[442.29,-383.4],[442.29,-369.13]], width: 6.27 },
  { points: [[399.15,-383.41],[399.15,-368.68]], width: 3.22 },
  { points: [[449.68,-307.21],[457.02,-307.21]], width: 4.62 },
  { points: [[390.12,-382.93],[390.12,-321.02]], width: 2.41 },
  { points: [[253.73,-210.11],[253.73,-198.76]], width: 4.81 },
  { points: [[284.23,-246.5],[298.93,-246.5]], width: 4.62 },
  { points: [[208.48,-375.43],[208.48,-381.68]], width: 2.99 },
  { points: [[248.37,-277.56],[248.12,-284.55],[257.5,-292.82],[257.36,-300.44]], width: 2.13 },
  { points: [[390, 448.2], [445, 448.2]], width: 2.1 }, // Innis north walk
  { points: [[396.03, 191.39], [405.46, 191.39]], width: 3.01 }, // Ramsay Wright
  {
    points: [
      [5.3, 198.93],
      [64.16, 199.38],
      [97.38, 198.95],
      [125.03, 198.46],
      [131.01, 195.72],
    ],
    width: 2.57,
  },
  {
    points: [
      [4.22, 213.92],
      [64.59, 214.32],
      [92.84, 214.02],
      [127.48, 214.32],
      [129.48, 216.08],
    ],
    width: 2.32,
  },
  {
    points: [
      [64.37, 158.35],
      [64.47, 206.64],
      [64.54, 253.95],
      [89.88, 253.59],
      [93.05, 250.83],
      [92.84, 214.02],
      [92.79, 206.18],
    ],
    width: 2.59,
  },
  {
    points: [
      [131.01, 195.72],
      [131.06, 214.54],
      [161.32, 214.39],
      [161.89, 195.57],
      [131.01, 195.72],
    ],
    width: 2.77,
  },
  {
    points: [
      [129.48, 216.08],
      [129.85, 245.75],
    ],
    width: 3.87,
  },
  {
    points: [
      [161.32, 214.39],
      [164.47, 216.32],
      [164.56, 245.91],
      [165.89, 272.29],
    ],
    width: 3.93,
  },
  {
    points: [
      [352.82, -239.4],
      [353.89, -196.48],
    ],
    width: 4.45,
    z: 0.17,
  },
  {
    points: [
      [389.45, -333.04],
      [389.4, -320.87],
      [385.73, -317.84],
      [384.98, -310.13],
      [352.46, -309.55],
    ],
    width: 3.1,
    z: 0.175,
  },
];
const read = (key) => JSON.parse(fs.readFileSync('assets/Campus/survey/' + key + '.json'));
const out = '.cache/survey/';
// An independent preview can be reading a survey at the same time as
// another process regenerates it. Publish only complete files.
function writeSurvey(name, data) {
  const target = out + name;
  const pending = target + '.' + randomUUID() + '.tmp';
  try {
    fs.writeFileSync(pending, data);
    fs.renameSync(pending, target);
  } finally {
    fs.rmSync(pending, { force: true });
  }
}
function triangulate(polygon) {
  const rings = polygon.map((ring) => ring.map(([x, y]) => new Vector2(x, y)));
  const faces = ShapeUtils.triangulateShape(rings[0], rings.slice(1));
  return { faces, points: rings.flat() };
}
function writer(magic) {
  let bytes = Buffer.alloc(65536),
    i = 0;
  function grow(n) {
    if (i + n > bytes.length) {
      const b = Buffer.alloc((i + n) * 2);
      bytes.copy(b);
      bytes = b;
    }
  }
  function append(b) {
    grow(b.length);
    bytes.set(b, i);
    i += b.length;
  }
  append(Buffer.from(magic));
  return {
    u8(n) {
      grow(1);
      bytes.writeUInt8(n, i++);
    },
    u16(n) {
      grow(2);
      i = bytes.writeUInt16LE(n, i);
    },
    int(n) {
      grow(4);
      i = bytes.writeInt32LE(n, i);
    },
    float(n) {
      if (!Number.isFinite(n)) throw Error('Invalid measurement');
      grow(4);
      i = bytes.writeFloatLE(n, i);
    },
    append,
    save(key) {
      writeSurvey(key + '.gz', gzipSync(bytes.subarray(0, i), { level: 6 }));
    },
  };
}
export function campus() {
  const w = writer('UTW4'),
    layers = read('layers'),
    surfaces = read('surfaces');
  applySurvey(surfaces);
  const kinds = ['', '', 'curbs', 'crossings', 'lines', 'steps', 'facades', 'planting', 'bands', 'joints'];
  // The survey roof has no ID. Match its boundary to the same civic walls
  // as the new building, leaving the original survey and map rings intact.
  const walls = read('facades');
  // Keep the civic outlines, while omitting only the former flat caps
  // where a measured replacement roof has been assembled.
  const parkWestRoof = id =>
    (id >= 138533 && id <= 138539) || // St Hilda’s
    (id >= 138544 && id <= 138546) || // Devonshire House
    (id >= 138554 && id <= 138555) || // Varsity Pavilion
    (id >= 138563 && id <= 138570) || // Edward Johnson
    (id >= 359582 && id <= 359584) || // Station canopy and York Club
    [138541, 138572, 137748, 139291, 137699, 138593, 137741, 360520, 360521, 356905].includes(id);
  const replacedRoof = bloorRoofs(id =>
    westSurveyRoof(id) || coreSurveyRoof(id) || bloorFront(id) || bloorLot(id) || [137725,137728,137738].includes(id) || id === 138673 || id === 138671 || yorkvilleLot(id) || parkWestRoof(id),
  );
  const keyXY = (x, y) => x.toFixed(2) + ',' + y.toFixed(2);
  const parliament = new Set(walls.filter(r => r[8] === 137696).map(r => keyXY(r[0],r[1])));
  for (const key of layers) {
    if (typeof key === 'number') {
      const { surface, z, polygons } = surfaces[key];
      let vertices = [],
        indices = [];
      for (const polygon of polygons) {
        if (surface === 9 && replacedRoof(z, polygon[0])) continue;
        if (surface === 9 && polygon[0].length === parliament.size &&
            polygon[0].every(([x,y]) => parliament.has(keyXY(x,y)))) continue;
        const { faces, points } = triangulate(polygon);
        for (const face of faces) for (const id of face) indices.push(id + vertices.length);
        for (const p of points) vertices.push(p);
      }
      if (!indices.length) continue;
      w.u8(1);
      w.int(indices.length / 3);
      w.int(vertices.length);
      // UTW4 layer flag 0x100 selects 0.1 mm coordinates. The old
      // centimetre quantization changed topology *after* triangulation,
      // in particular at short lane wedges and shared curb noses.
      const fine = vertices.some(({x,y})=>Math.abs(x*100-Math.round(x*100))>1e-6 ||
                                         Math.abs(y*100-Math.round(y*100))>1e-6);
      const precision = fine ? 10000 : 100;
      w.int(surface | (fine ? 0x100 : 0));
      w.float(z);
      for (const { x, y } of vertices) {
        w.int(Math.round(x * precision));
        w.int(Math.round(y * precision));
      }
      for (const i of indices) w.int(i);
    } else {
      const kind = kinds.indexOf(key),
        features = key === 'planting' ? parkPlantings(read(key)) : key === 'steps' ? read(key).filter(([x,y]) => Math.hypot(x-242.45,y-289.51)>.05 && Math.hypot(x-293.2,y+176.33)>.05 && Math.hypot(x-441.2,y+112.61)>.05 && Math.hypot(x-360.91,y+182.78)>.05 && Math.hypot(x-450.51,y+274.2)>.05 && Math.hypot(x-928.07,y+373.84)>.05 && Math.hypot(x-951.3,y-441)>.05) :
        key === 'facades' ? walls.filter(r => r[8] !== 137696 && !bloorLot(r[8]) && !bloorFront(r[8])) : read(key);
      if (kind < 2) throw Error('Unknown layer ' + key);
      const segments=linework(key,features);
      w.u8(kind);
      w.int(segments.length);
      for (const row of segments) {
        if (row.length !== [0, 0, 4, 3, 4, 5, 9, 7, 4, 4][kind]) throw Error('Wrong number of columns in ' + key);
        // Surveyed tree trunks coinciding with rebuilt stone or paving
        // are shifted onto the nearest verge, retaining the same specimen.
        if (key === 'planting' && row[0] < 17) {
          const [tag, x, y] = row;
          // The access ramp replaces a generic flight at 7 Glen Morris.
          // Keep the cycle stand and both trees clear of the two approaches.
          if(tag===12&&Math.hypot(x-238.07,y-288.8)<0.05)row.splice(1,3,232.65,288.84,0.166);
          if(tag===1&&Math.hypot(x-223.1,y-289.3)<0.05)row.splice(1,2,227.15,289.36);
          if(tag===1&&Math.hypot(x-219.22,y-289.27)<0.05)row.splice(1,2,218.32,289.64);
          if(tag===11&&Math.hypot(x-188.46,y-216.24)<0.05)row.splice(1,3,191.41,216.22,0.174);
          if(tag===13&&Math.hypot(x-182.41,y-215.93)<0.05)row.splice(1,3,175.24,216.1,0.174);
          // Removal of the former planetarium's east forecourt and
          // the two temporary TTC cages were already visible on May 17.
          // Keep those specimens at the edges of the surviving lawns.
          if(x>907&&x<930&&y>419&&y<459) {
            if(tag===1&&Math.hypot(x-916.58,y-454.15)<.05)row.splice(1,3,916.841,466.197,.176);
            if(tag===4&&Math.hypot(x-909.58,y-427.79)<.05)row.splice(1,3,908.858,420.657,.165);
            if(tag===1&&Math.hypot(x-922.43,y-430.07)<.05)row.splice(1,3,919.189,406.451,.168);
            if(tag===1&&Math.hypot(x-929.38,y-429.29)<.05)row.splice(1,3,909.598,402.559,.168);
            if(tag===1&&Math.hypot(x-929.28,y-437.94)<.05)row.splice(1,3,918.261,471.893,.168);
            if(tag===1&&Math.hypot(x-928.42,y-455.19)<.05)row.splice(1,3,918.148,477.671,.168);
            if(tag===10&&Math.hypot(x-928.94,y-446.64)<.05)row.splice(1,3,920.08,399.164,.168);
          }
          if(tag===10&&Math.hypot(x-196.603,y+100.84)<0.026)row.splice(1,2,198.719,-102.638);
          if(tag===4&&Math.hypot(x-192.92,y+97.21)<0.04)row.splice(1,2,193.599,-94.024);
          // Trees in the Koffler service lane stay together on the west
          // island, leaving room for the loading apron and its approach.
          if(tag===1&&Math.hypot(x-201.09,y+74.08)<0.05)row.splice(1,2,198.598,-73.476);
          if(tag===1&&Math.hypot(x-202.09,y+82.73)<0.05)row.splice(1,2,199.612,-78.862);
          if(tag===1&&Math.hypot(x-204.63,y+60.33)<0.05)row.splice(1,2,196.762,-65.446);
          if(tag===1&&Math.hypot(x-194.39,y+59.58)<0.05)row.splice(1,2,194.064,-64.475);
          if(x>329&&x<365.56&&y> -177.5&&y< -68.16){
            // Clear the two flights and the slatted passage under Burton Tower.
            if(tag===1&&y> -139&&y< -124){
              const side=x<338? -87.56:x<346? -104.9:x<353? -119.3: -158.67;
              row.splice(1,3,328.051,side,0.095);
            }else if(tag===1&&Math.hypot(x-356.93,y+170.07)<0.04)row.splice(1,3,350.29,-181.47,0.095);
            else row[3]=1.635;
          }
          if(tag===2&&Math.hypot(x-327.35,y+124.8)<0.05)row[2]=-121.523;
          if(tag===7&&Math.hypot(x-363.316,y+181.52)<0.05)row[1]=364.91;
          // Central Steam Plant. Keep the original tree on the north verge,
          // clear of the loading aisle and its painted turning envelope.
          if(tag===1&&Math.hypot(x-356.6314,y+243.149)<.025)row.splice(1,3,347.55,-199.78,.095);
          if(tag===1&&Math.hypot(x-348.76,y+241.2)<0.047) row.splice(1,3,309.769,-234.942,0.136);
          // Film 171 at 04:39 shows a low tree behind the hedge beside
          // Flavelle's service stair, beneath the eaves.
          if(tag===1&&Math.hypot(x-871.37,y-370.97)<.035){
            row.splice(1,2,869.582,370.733);
            row[6]=6.767;
          }
          // Former grass strip now occupied by the St George bike docks
          // and the granite wall. Keep the surveyed shrubs in the planted
          // terraces and the crowns on the inner court as in the aerial.
          if(tag===1&&Math.hypot(x-469.64,y-609.26)<.035)row.splice(1,3,510.675,580.582,.207);
          if(tag===2&&Math.hypot(x-473.71,y-568.04)<.035)row.splice(1,3,509.116,570.253,.212);
          if(tag===7&&Math.hypot(x-472.43,y-579.07)<.04)row.splice(1,3,512.431,580.194,.212);
          if(tag===7&&Math.hypot(x-472.52,y-583.4)<.04)row.splice(1,3,512.714,584.273,.212);
          if(tag===4&&Math.hypot(x-472.62,y-588.05)<.04)row.splice(1,3,476.832,588.218,.637);
          if(tag===4&&Math.hypot(x-470.24,y-593.85)<.04)row.splice(1,3,476.428,589.128,.637);
          if(tag===4&&Math.hypot(x-470.58,y-598.27)<.04)row.splice(1,3,476.467,593.427,.637);
          // Retain the two mature Devonshire specimens on the verge.
          // South and north ends of the loading gate, 2025 orthophoto.
          if(tag===1&&Math.hypot(x-579.26,y-467.56)<.04)row.splice(1,2,574.865,464.092);
          if(tag===1&&Math.hypot(x-578.41,y-493.47)<.04)row.splice(1,2,575.189,494.456);
          // The Larkin and Ignatieff approaches separate them in the photos.
          if(tag===1&&Math.hypot(x-596.56,y-358.5)<.04)row.splice(1,2,598.227,364.991);
          if(tag===1&&Math.hypot(x-596.41,y-384.45)<.04)row.splice(1,2,598.24,380.031);
          if(tag===1&&Math.hypot(x-598.81,y-399.26)<.04)row.splice(1,2,598.612,394.715);
          if(tag===1&&Math.hypot(x-597.05,y-419.06)<.04)row.splice(1,2,597.152,422.54);
          // Trinity's new east garden, photographed at completion. The
          // compact nursery stock is substantially lower than in the old
          // planting layer. Preserve counts and species, opening the paths.
          if(tag===1&&x>675&&x<754&&y>364&&y<396){
            row[6]=Math.min(row[6]*.454,5.127);
            if(Math.hypot(x-698.33,y-371.80)<.04)row.splice(1,2,695.46,376.448);
            if(Math.hypot(x-684.17,y-380.16)<.04)row.splice(1,2,685.64,384.749);
            if(Math.hypot(x-678.51,y-377.21)<.04)row.splice(1,2,680.171,381.833);
            if(Math.hypot(x-713.11,y-380.80)<.04)row.splice(1,2,708.743,378.726);
            if(Math.hypot(x-718.88,y-392.44)<.04)row.splice(1,2,722.167,393.178);
            if(Math.hypot(x-703.00,y-380.72)<.04)row.splice(1,2,701.71,381.851);
          }
          // The four lawns at Hart House have open sightlines through
          // the quadrangle, matching the university photo and the 2024
          // orthophoto. Keep those trees on the adjacent Wycliffe lawns.
          if(tag===1&&x>735&&x<766&&y>116&&y<133) {
            if(Math.hypot(x-758.44,y-127.47)<.04)row.splice(1,2,796.92,211.04);
            if(Math.hypot(x-741.15,y-128.31)<.04)row.splice(1,2,702.84,216.47);
            if(Math.hypot(x-760.65,y-121.72)<.04)row.splice(1,2,799.64,169.07);
            if(Math.hypot(x-743.34,y-120.8)<.04)row.splice(1,2,761.45,167.84);
            if(Math.hypot(x-754.89,y-117.91)<.04)row.splice(1,2,780.14,217.033);
          }
          if(tag===5&&Math.hypot(x-724.95,y-213.08)<.04)row.splice(1,2,721.91,215.576);
          if(tag===1&&Math.hypot(x-776.58,y-88.28)<.04)row.splice(1,2,780.643,86.643);
          if(tag===1&&Math.hypot(x-792.54,y-83.55)<.04)row.splice(1,2,785.364,82.54);
          // The restored Koffler doors are in the two end pavilions.
          // Keep the mature trees along the edges of the stair courts.
          if (tag <= 2 && y < -368 && y > -384 && x > 390 && x < 450) {
            if (Math.hypot(x-441.895, y+382.86)<0.04) row.splice(1,3,449.96,-382.59,0.152);
            if (Math.hypot(x-397.504, y+373.13)<0.04) row.splice(1,3,392.35,-373.44,0.149);
            if (Math.hypot(x-398.717, y+382.61)<0.04) row.splice(1,3,393.41,-381.62,0.162);
            if (Math.hypot(x-436.38, y+373.76)<0.04) row.splice(1,3,434.44,-372.85,0.236);
          }
          // Retain every tree, but respect the raised music ramp and the
          // open, planted roof in #171, 04:50–05:40. One tree occupied
          // the library skylight, the others were along the old paved axis.
          if (tag === 1 && x > 817 && x < 852 && y > 341 && y < 371.05) {
            const west = x < 836;
            row[1] = west ? 797.61 + (x - 818) * .646 : 800.11 + (x - 836) * .768;
            row[2] = west ? 355.31 + (y - 342) * .88 : 365.1 + (y - 342) * .78;
          }
          if (tag === 1 && Math.hypot(x - 863.322, y - 399.607) < .03) row.splice(1, 2, 873.21, 412.89);
          // Preserve the stock on the verge beside the station railings.
          if (x>924 && x<930 && y>429 && y<467) row[1]=tag===10?930.46:922.08;
          if (x>948 && x<954 && y>422 && y<450) row[1]=tag===10?949.29:955.02;
          if (x>925 && x<931 && y>-384 && y<-365) row[1]=924.15;
          if (x>936 && x<944 && y>291 && y<306) row[1]=931.9;
          if (x>925 && x<932 && y>358 && y<421 && tag===1) row[1]=922.39;
          if (x>946 && x<950 && y>460 && y<613 && tag<=2) row[1]=950.54;
          if (x>946 && x<951 && y>365 && y<413 && tag<=2) row[1]=954.84;
          // #171, 01:08–01:30. The uninterrupted Ionic stair runs
          // through two of the old evenly spaced boulevard tree pits.
          if (tag===1 && Math.hypot(x-948.19,y-576.13)<.04) row.splice(1,2,956.42,562.28);
          if (tag===1 && Math.hypot(x-947.12,y-584.79)<.04) row.splice(1,2,954.266,590.063);
          // Keep the gate and the open centre of Falconer's lawn clear.
          if (tag===1 && Math.hypot(x-912.325,y-413.155)<.04) row.splice(1,2,912.319,397.63);
          if (tag===1 && Math.hypot(x-916.191,y-404.855)<.04) row.splice(1,2,915.358,400.218);
          if (tag===1 && Math.hypot(x-920.976,y-413.226)<.04) row.splice(1,2,920.29,417.72);
          if (tag === 1 && y > 612 && y < 620 && x > 734 && x < 759) {
            const target = bloorTrees.get(Math.round(x));
            if (target) [row[1], row[2]] = target;
          }
          // The western display window and the prism need a clear apron.
          // Keep all three trees on the adjacent grass strip instead.
          if (tag === 1 && y > 619 && y < 622 && x > 408 && x < 428) {
            row[1] = x > 426 ? 451.97 : x > 415 ? 395.13 : 390.17;
          }
          // The south approach has an open centre lawn. Retain the tree
          // specimens on the flanks, away from the central walk and lamps.
          if ((tag === 1 || tag === 2) && y > -228 && y < -158 && x > 934 && x < 947) {
            row[1] = x < 940 ? 904 + 2.4*Math.cos(y) : 977 + 3.1*Math.sin(y);
            if (y > -167) row[2] = -175.5;
          }
          // The two measured Back Campus pitches supersede the older
          // verge through the middle. Tower Road already has its own row
          // of whips. Replant the large specimens along the grass strips
          // west and north of the fence without changing the random stream.
          if (x > 556.99 && x < 683.419 && y > 98.86 && y < 209.723) {
            if (tag === 1 || tag === 2) {
              if (y > 206.342) row.splice(1, 3, x, 210.89 + 0.384 * Math.sin(x), 0.113);
              else if (x > 675 && y > 125 && y < 126) row.splice(1, 3, 555.752, 127.171, 0.134);
              else if (x > 675) row.splice(1, 3, 555.071 + 0.322 * Math.sin(y), y - 2.113, 0.134);
              else {
                const u = y > 197 ? 616.31 : y > 190 ? 607.712 : y > 180 ? 659.657 : 590.559;
                row.splice(1, 3, u, 211.09 + 0.28 * Math.cos(u), 0.113);
              }
            }
            if (tag === 10 && y < 200) row.splice(1, 3, 555.953, 106.54, 0.137);
            if (tag === 11) row.splice(1, 3, 614.278, 207.809, 0.134);
          }
          if (tag === 1 && Math.abs(x - 704.484) < 0.01 && Math.abs(y + 382.835) < 0.01)
            row.splice(1, 3, 702.1, -386.3, 0.115);
          if (tag === 1 && Math.abs(x - 847.11) < 0.03 && Math.abs(y - 15.3) < 0.03) row.splice(1, 2, 849.81, 17.19);
          if (tag === 1 && Math.abs(x - 453.39) < 0.03 && Math.abs(y + 255.7) < 0.03)
            row.splice(1, 3, 455.24, -255.7, 0.164);
          if (tag === 1 && Math.abs(x - 453.79) < 0.03 && Math.abs(y + 262.1) < 0.03)
            row.splice(1, 3, 455.36, -262.1, 0.164);
          if (tag === 1 && x > 356.267 && x < 369.857 && y > -316.52 && y < -312.78) row[3] = 0.475;
          if (tag === 1 && Math.abs(x - 531.858) < 0.03 && Math.abs(y + 139.645) < 0.03)
            row.splice(1, 3, 531.858, -134.84, 0.105);
          // The tree in the #186 stone forecourt was on the principal
          // doorway axis. Keep it in the retained bed east of the paving.
          if (tag === 1 && Math.abs(x - 539.586426) < 0.016 && Math.abs(y + 134.657089) < 0.016)
            row.splice(1, 3, 543.182, -133.738, 0.095);
          // Preserve the Gerstein lamp and hedge outside the new stairs.
          // The former random scatter overlapped the risers and door axis.
          // Keep the tower threshold, the basement sash and the grass
          // slope at Senate House clear. Retain every crown on its verge.
          if (tag === 1 && Math.hypot(x - 734.51, y + 105.74) < .06) row[2] = -112.31;
          if (tag === 1 && Math.hypot(x - 726.54, y + 108.26) < .06) row[2] = -113.76;
          if (tag === 1 && Math.hypot(x - 755.74, y + 21.8) < .06) row[1] = 745.28;
          if (tag === 1 && Math.hypot(x - 765.46, y + 20.47) < .06) row[1] = 774.62;
          if (tag === 1 && x > 691.8 && x < 693.4 && y > 34 && y < 64) {
            row[1] = y < 45 || y > 60 ? 702.79 : 703.38;
            row[2] += y < 50 ? -3.3 : 2.16;
          }
          if (tag === 10 && Math.hypot(x - 728.02, y + 70.81) < 0.06) row[2] = -77.52;
          if (tag === 4 && Math.hypot(x - 735.07, y + 73.5) < 0.06) row[2] = -79.54;
          if (tag === 5 && Math.hypot(x - 729.61, y + 67.72) < 0.06) row[2] = -65.1;
          if (tag === 10 && Math.hypot(x-551.34375, y+21.43236) < .035) row.splice(1, 2, 549.34, -26.42);
          if (tag === 4 && Math.hypot(x-479.4, y+92.26) < .03) row[2] = -94.75;
          // Keep the Odette entrance lintel clear of the crown at eye level.
          if (tag === 1 && Math.abs(x - 1276.99988) < 0.016 && Math.abs(y - 244.459412) < 0.016) row[1] += 0.55;
          if (tag === 4 && Math.abs(x - 818.869) < 0.03 && Math.abs(y - 15.87) < 0.03)
            row.splice(1, 3, 824.894, 21.341, 0.168);
          if (x > 812 && x < 858 && y > -64 && y < 83) {
            const ground = bridgeSurface(row[1], row[2]);
            if (ground !== null) row[3] = ground;
          }
        }
        row.forEach(w.float);
      }
    }
  }
  w.u8(0);
  w.save('campus');
}
export function college() {
  const { paving, curbs, lines } = read('college');
  let tris = [],
    area = 0;
  for (const { surface, rings } of paving) {
    const { points, faces } = triangulate(rings);
    for (const f of faces) {
      const [a, b, c] = f.map((i) => points[i]);
      area += Math.abs((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x)) / 2;
      tris.push([a.x, a.y, b.x, b.y, c.x, c.y, surface]);
    }
  }
  console.log('College', tris.length, 'triangles', area.toFixed(3), 'm²');
  writeSurvey(
    'ground.dat',
    [tris, curbs, lines].map((a) => a.length + '\n' + a.map((r) => r.join(' ')).join('\n')).join('\n'),
  );
}
// Stroke a centreline at both sample densities. Links carry the surveyed
// surface elevation and width. Buildings still clip routes in Guide.safe.
function stroke(grid, resolution, { points, width }, tag) {
  const scale = resolution / 2,
    w = cols * scale,
    r = (width * resolution) / 2;
  for (let j = 1; j < points.length; j++) {
    const [[x, y], [u, v]] = points
      .slice(j - 1, j + 1)
      .map(([x, y]) => [(x + westOffset) * resolution, (y + 460) * resolution]);
    const dx = u - x,
      dy = v - y,
      l = dx * dx + dy * dy;
    if (!l) continue;
    for (let b = Math.floor(Math.min(y, v) - r); b <= Math.max(y, v) + r; b++)
      for (let a = Math.floor(Math.min(x, u) - r); a <= Math.max(x, u) + r; a++) {
        if (a <= 0 || a >= w - 1 || b <= 0 || b >= rows * scale - 1) throw Error('Walk link outside survey bounds');
        const t = Math.min(1, Math.max(0, ((a - x) * dx + (b - y) * dy) / l));
        if ((x + dx * t - a) ** 2 + (y + dy * t - b) ** 2 <= r * r) grid[b * w + a] = tag;
      }
  }
}
function expand(key, stride) {
  const bands = read(key),
    grid = new Uint8Array(rows * stride / cols * stride);
  const shift = (westOffset - 40) * 2 * stride / cols;
  for (let y = 0; y < bands.length; y++) {
    const row = bands[y];
    for (let i = 0; i < row.length; i += 3) grid.fill(row[i + 2], y * stride + shift + row[i], y * stride + shift + row[i + 1] + 1);
  }
  return grid;
}
function sourceTerrain() {
  const data = expand('terrain', cols * 3);
  for (const link of [...links, ...approaches]) stroke(data, 6, link, Math.round(link.z / 0.005) + 76);
  // Clear the four demolished buildings and make the old gaps solid.
  // Preserve nonzero pavement grades for the final mesh rasterizer.
  for(let j=31;j<300;j++)for(let i=(westOffset+310)*6;i<(westOffset+343)*6;i++){
    const wall=collegeRowSolid(i/6-westOffset,j/6-460), k=j*cols*3+i;
    if(wall!==undefined)data[k]=wall?0:data[k]||106;
  }
  refreshGrades(data,cols*3);
  return data;
}
export function terrain(data = sourceTerrain(), filename = 'paths', trunks=[],walls=[]) {
  const w = writer('WALK'),
    width = cols * 3;
  for (let start = 0; start < data.length; start += width) {
    let runs = [];
    for (let x = 0; x < width; ) {
      let left = x,
        code = data[start + x++];
      while (x < width && data[start + x] === code) x++;
      if (code) runs.push([left, x - 1, code]);
    }
    w.u16(runs.length);
    for (const [l, r, z] of runs) {
      w.u16(l);
      w.u16(r);
      w.u8(z);
    }
  }
  if(trunks.length||walls.length) {
    w.append(Buffer.from('BARK'));
    w.int(trunks.length);
    for(const {left,right,bottom,top} of trunks) {
      w.float(left);w.float(right);w.float(bottom);w.float(top);
    }
  }
  if(walls.length){
    w.append(Buffer.from('FACE'));
    w.int(walls.length);
    for(const segment of walls)for(const value of segment)w.float(value);
  }
  w.save(filename);
}
// Three terrain samples per half-metre node. Check both inner samples
// of each edge, testing both sides of a diagonal through a narrow corner.
function freeEdges(data, free, edges, delta) {
  const width = cols * 3;
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const p = i + j * cols,
        code = data[3 * (i + j * width)];
      if (!code || i < 1 || j < 1 || i >= cols - 1 || j >= rows - 1) free[p] = 0;
      else {
        if (!free[p]) free[p] = 4;
        if (j >= 2150 && j <= 2206 && i > 0) {
          const x = i * 0.5 - westOffset,
            y = j * 0.5 - 460;
          if (north(x, y) && Math.abs(y - siteAxis(x)) < 7.13) free[p] |= 64;
        }
      }
    }
  const along = [1, width, -1, -width, width + 1, width - 1, -width - 1, 1 - width];
  for (let j = 1; j < rows - 1; ++j)
    for (let i = 1; i < cols - 1; ++i) {
      const p = i + j * cols;
      if (!free[p]) continue;
      const k = 3 * (i + j * width);
      let bits = 0;
      for (let m = 0; m < 8; m++) {
        if (!free[p + delta[m]] || !data[k + along[m]] || !data[k + 2 * along[m]]) continue;
        if (m >= 4) {
          const dx = m === 4 || m === 7 ? 1 : -1;
          const dy = m < 6 ? width : -width;
          if (
            !data[k + dx] ||
            !data[k + dy] ||
            !data[k + 2 * dx + dy] ||
            !data[k + dx + 2 * dy] ||
            !data[k + 3 * dx + 2 * dy] ||
            !data[k + 2 * dx + 3 * dy]
          )
            continue;
        }
        bits |= 1 << m;
      }
      edges[p] = bits;
      if (bits !== 255) free[p] = (free[p] & 64) + 1;
    }
}
// A half-metre routing graph can miss a short opening available to
// walking on the finer grid. Avoid exhaustive A* searches into isolated
// cells. This changes only snapping, never the free-walk ground data.
function reachable(free, edges, delta, stops) {
  const queue = new Int32Array(edges.length);
  let read = 0,
    n = 0;
  function visit(i) {
    if (free[i] & 128 || !edges[i]) return;
    free[i] |= 128;
    queue[n++] = i;
  }
  for (const { pose: p } of stops) visit(Math.round((p.y + 460) * 2) * cols + Math.round((p.x + westOffset) * 2));
  while (read < n) {
    const k = queue[read++],
      mask = edges[k];
    for (let d = 0; d < 8; d++) if (mask & (1 << d)) visit(k + delta[d]);
  }
  for (let i = 0; i < free.length; i++) {
    if (free[i] & 128) free[i] &= 127;
    else free[i] = edges[i] = 0;
  }
}
export function guide(data, filename = 'guide', stops = []) {
  const w = writer('NAV2'),
    free = expand('clearance', cols),
    edges = new Uint8Array(cols * rows);
  const delta = [1, cols, -1, -cols, cols + 1, cols - 1, -cols - 1, 1 - cols];
  for (const link of links) stroke(free, 2, link, Math.max(1, Math.min(20, Math.round(link.width * 3))));
  for(let j=11;j<100;j++)for(let i=(westOffset+310)*2;i<(westOffset+343)*2;i++){
    const wall=collegeRowSolid(i/2-westOffset,j/2-460), k=j*cols+i;
    if(wall!==undefined)free[k]=wall?0:free[k]||1;
  }
  if (data) freeEdges(data, free, edges, delta);
  else
    for (let i = 0; i < free.length; i++) {
      if (!free[i]) continue;
      let bits = 0;
      for (let k = 0; k < 8; k++) if (free[i + delta[k]]) bits |= 1 << k;
      edges[i] = bits;
    }
  // Junction survey holds exceptions for steep ledges and narrow corners.
  for (const [x, y, mask] of read('junctions')) edges[y * cols + x + (westOffset - 40) * 2] &= mask;
  if (data && stops.length) reachable(free, edges, delta, stops);
  w.append(free);
  w.append(edges);
  const outlines = read('outlines');
  outlines[1].push(...footprints,designHaus);
  for (const link of [...links, ...entries, ...approaches])
    for (let i = 1; i < link.points.length; i++) {
      const [x, y] = link.points[i - 1],
        [u, v] = link.points[i],
        t = link.width / 2 / Math.hypot(u - x, v - y);
      const a = (v - y) * t,
        b = (x - u) * t;
      outlines[2].push([
        [x - a, y - b],
        [x + a, y + b],
        [u + a, v + b],
        [u - a, v - b],
      ]);
    }
  for (const layer of outlines) {
    w.int(layer.length);
    for (const loop of layer) {
      w.int(loop.length);
      for (const [x, y] of loop) {
        w.u16(Math.round((x + westOffset) * 2));
        w.u16(Math.round((y + 460) * 2));
      }
    }
  }
  w.save(filename);
}
export function walkable(zone, mesh, stops, marketWalls=[]) {
  if (zone !== 'Campus') return streetAccess(mesh, stops);
  const trunks=[];
  const data = campusAccess(mesh, sourceTerrain(), stops,trunks);
  terrain(data, 'live-paths',trunks,[...wallSlices(mesh),...marketWalls]);
  guide(data, 'live-guide', stops);
}
export function survey() {
  fs.mkdirSync(out, { recursive: true });
  campus();
  college();
  terrain();
  guide();
}
if (import.meta.url === pathToFileURL(process.argv[1] ?? '.').href) survey();
