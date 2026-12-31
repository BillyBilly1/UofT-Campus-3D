import { wings, courtTrees } from './kerr-plan.js';
import { lots } from './lots.js';
import { rearTrees } from '../yonge-north/gardens.js';
import { trees, wood, city as surveyed } from './streets.js';
import { yardTrees } from '../quad/east/yard-site.js';
// Keep the Irwin frontage trunk, including its collision, on the
// planting strip beside the recut road. Retain the municipal source ID.
// Grenville's 3 recorded honey locusts fall inside EOR 18410 after
// survey registration. Preserve their frontage and spacing. The inset
// within municipal sidewalk 12497 is inferred, not a tree measurement.
const planting = new Map([
  ['08160994',[1457.1,233.02]],
  ['08446561',[1498.87,-321.55]], ['08446563',[1491.93,-321.56]],
  ['08446565',[1484.92,-321.57]],
]);
export const city = surveyed.map(row=>planting.has(row[4])?[...planting.get(row[4]),...row.slice(2)]:row);
export const rings = [...lots.filter(([oid])=>![141795,141970,142186,142187,142188,142189,142190,142192,142193,142194,142195,142198,142199,142200,142201,142202,142203,142204,142205,142206,142429,142436,142441,142447,142448,142449,142452,142455,142456,142457,142458,142460,142464,142471,142472,142474,142478,142480,142481,142482,142483,142484,142486,142491,142496,142502,142503,142504,142508,142510,142512,142513,142514,142515,142516].includes(oid)).map(([, p]) => p), ...wings,
  // Retail footprints, replacing the former individual balcony projections.
  // City of Toronto 3D Massing, Open Government Licence – Toronto.
  [[1277.91,-490.71],[1323.83,-489.9],[1323.29,-454.53],[1318.55,-454.72],
  [1318.54,-454.17],[1307.63,-454.36],[1307.64,-454.75],[1306.63,-454.78],[1277.27,-455.33]],
  [[1354.76,-509.41],[1392.56,-508.82],[1391.92,-478.6],[1388.64,-478.7],
  [1388.41,-474.94],[1386.16,-474.98],[1386.08,-472.58],[1354.09,-473.13]],
  [[1359.52,-583.44],[1385.52,-583.23],[1385.44,-574.42],[1393.76,-574.27],
  [1392.98,-538.7],[1355.24,-539.42],[1355.86,-571.58],[1359.11,-571.51]],
  [[1277.7,-499.7],[1307.7,-498.9],[1308.7,-535.8],[1278.7,-536.6]],
  [
  [1279.2,-544.6],[1291.5,-544.4],[1291.5,-547],[1297,-546.99],
  [1312.62,-546.77],[1312.53,-540.82],[1324.67,-540.64],
  [1325.1,-574.7],[1315.5,-574.8],[1279.6,-575.3],
],
  [[1416.2,-484.5],[1420.7,-489],[1463,-488.7],[1463.4,-491.6],[1471.4,-491.6],[1471.5,-489],[1475.3,-489.1],[1475.3,-484.3]],
  [[1497.4,-477.3],[1497.5,-488.9],[1514.02,-489],[1514,-477.3]],
];
// Existing ravine trees and the mapped woodland overlap. Do not place
// a second trunk at the same position as a previously surveyed tree.
// Paired Bay rows share a 4 m footway. Keep the five eastern curb
// trunks and their grates in the frontage, clear of the gutter.
export const extra = [...trees, ...wood, ...courtTrees].map(([x,y,n])=>
  x>1354.75&&x<1354.92&&y>=-54.44&&y<=-31.71 ? [x+1.06,y,n] : [x,y,n]
).filter(
  ([x, y]) => !([1453.18,1463.22,1473.26,1483.30].includes(x) && Math.abs(y+900.64)<.012) && !rearTrees.some(([u, t]) => Math.abs(x - u) < 2.6 && Math.abs(y - t) < 2.6),
);
export const trunks = [...extra, ...city, ...yardTrees].map(([x, y]) =>
  [
    [-0.13, -0.13],
    [0.13, -0.13],
    [0.13, 0.13],
    [-0.13, 0.13],
  ].map(([u, v]) => [x + u, y + v]),
);
