import {beverleyApron,walkWidth,joinedWalkZ,endBlend} from './spadina-beverley.js';
import {grade51} from './madison-step.js';
import {ramp44} from './walmer-lane.js';
import {onFlowerWalk,pathLevel} from './campus/flower-route.js';
import { hillsideLevel } from './campus/walmer-grade.js';
// Projected © OpenStreetMap contributors, ODbL. Measurements and revisions
// in docs/spadina.md. Each row is station, centre, half carriageway, sidewalk.
// Northing is the station for streets, easting for the cross streets.
export function way(name, north, rows, width, walk, main = false) {
  const points = rows.map(([t, c, r = width, w = walk]) => [t, c, r, w]);
  return { name, north, points, main, start: points[0][0], end: points.at(-1)[0], cuts: [] };
}
export function sectionAt(road, t) {
  const a = road.points;
  if (t <= a[0][0]) return a[0].slice(1);
  for (let i = 1; i < a.length; i++) {
    const [v, c, r, w] = a[i];
    if (t > v) continue;
    const [b, d, s, q] = a[i - 1],
      f = (t - b) / (v - b);
    return [d + f * (c - d), s + f * (r - s), q + f * (w - q)];
  }
  return a.at(-1).slice(1);
}
// Intersect the two surveyed kerb lines, not their centrelines. E.g. the
// mouth of Richmond is several metres farther north on the west of Spadina.
// Each intersection is solved once when the street table is constructed.
function mouth(road, other, t, s) {
  return [-1, 1].map((k) => {
    let station = t;
    for (let i = 0; i < 12; i++) {
      const [c, r] = sectionAt(road, station);
      const [y, b] = sectionAt(other, c + s * r);
      const next = y + k * b;
      if (Math.abs(next - station) < 1e-6) return next;
      station = next;
    }
    return station;
  });
}
export function network(ways) {
  for (const v of ways.filter((r) => r.north))
    for (const h of ways.filter((r) => !r.north)) {
      let x = sectionAt(v, h.points[0][1])[0],
        y;
      for (let n = 0; n < 4; n++) {
        y = sectionAt(h, x)[0];
        x = sectionAt(v, y)[0];
      }
      if (x < h.start - 0.45 || x > h.end + 0.45 || y < v.start - 0.45 || y > v.end + 0.45) continue;
      for (const [road, t, other, q] of [
        [v, y, h, x],
        [h, x, v, y],
      ]) {
        const [, r, w] = sectionAt(other, q);
        const left = q > other.start + 0.8, right = q < other.end - 0.8;
        road.cuts.push({ t, r, w, left, right, name: other.name, profile: other.points,
          low: left && mouth(road, other, t, -1),
          high: right && mouth(road, other, t, 1),
        });
      }
    }
  return ways;
}
// City of Toronto EOR 7358. Keep the two carriageways separate under
// the tracks. Rows are y, west kerb, island west / east, east kerb, walk.
// The slight skew and the real island continue through the overpass.
export const howlandBridge = [
  [1626.35,-287.44,-281.18,-279.98,-273.74,3.22],
  [1633.16,-287.42,-281.09,-279.97,-273.72,3.22],
  [1659.44,-287.33,-281.07,-279.94,-273.63,3.22],
];
export const northRoads = network([
  way(
    'Spadina Rd',
    true,
    [
      [745.76, 124.36, 8.26, 3.16],
      [772.47, 121.74],
      [826.07, 121.89],
      [896.85, 122.2],
      [1049.28, 122.56],
      [1127.23, 123.19],
      [1231.37, 124.3],
      [1266.23, 124.51, 7.94],
      [1380.69, 125.48],
      [1534.09, 124.14],
      [1575.88, 124.37],
      [1631.93, 124.35, 7.4, 3.06],
      [1652.61, 124.28, 7.4, 3.06],
      [1690.89, 124.58, 6.95],
      [1724, 124.66, 4.6],
      [1759.78, 124.69, 4.55],
      [1853.89, 125.26, 4.55],
      [1873.07, 125.07, 4.55],
    ],
    7.4,
    2.82,
    true,
  ),
  way(
    'Madison Ave',
    true,
    [
      [750.66, 219.95, 3.76],
      [895.15, 220.22],
      [1266.81, 221.87],
      [1575.37, 221.23],
    ],
    3.4,
    1.91,
  ),
  way(
    'Madison Ave N',
    true,
    [
      [1693.58, 223.58],
      [1760.59, 223.95],
      [1809.71, 224.15],
      [1880.53, 223.91],
    ],
    3.36,
    1.86,
  ),
  way(
    'Walmer Rd',
    true,
    [
      [1049.65, 24.64],
      [1266.26, 25.44],
      [1576.28, 27.13],
    ],
    3.43,
    1.98,
  ),
  way(
    'Walmer Rd N',
    true,
    [
      [1693.54, 27.16],
      [1744.49, 27.46],
      [1751.2, 24.13],
      [1759.01, 20.73],
      [1767.48, 19.4],
      [1774.86, 21.02],
      [1788.2, 26.85],
      [1794.94, 28.18],
      [1856.59, 27.54],
      [1865.15, 26.97],
    ],
    3.4,
    1.86,
  ),
  way(
    'Walmer Circle',
    true,
    [
      [902.59, 26.77],
      [909.08, 21.34],
      [920.61, 12.06],
      [928.01, 6.54],
      [930.22, 0.74],
      [951.46, 4.04],
      [979.12, 6.55],
      [989.54, 6.21],
      [1013.33, 0],
      [1049.22, -9.22],
    ],
    3.4,
    1.84,
  ),
  way(
    'Walmer Rd S',
    true,
    [
      [741.9, -13.89, 3.76, 1.4],
      [747.14, -11.64],
      [756.85, -7.5],
      [772.68, -1.45],
      [786.8, 0.88],
      [795.51, 0.17],
      [807.04, -2.4],
      [839.78, -12.82],
      [848.85, -15.71],
      [869.46, -18.87],
      [874.22, -21.57],
      [881.04, -22.99],
      [890.72, -23.16],
      [899.61, -21.95],
      [908.33, -17.45],
      [924.31, -7.28],
      [928.88, -3.52],
      [930.22, 0.74],
    ],
    3.4,
    1.84,
  ),
  way(
    'Kendal Ave N',
    true,
    [
      [1048.23, -66.04],
      [1048.75, -67.96],
      [1052.83, -70.67],
      [1057.27, -71.21],
      [1113.8, -71.6],
      [1201.17, -71.25],
      [1266.91, -70.54],
      [1302.78, -70.77],
      [1546.62, -69.17],
      [1561.97, -69.33],
    ],
    3.4,
    1.84,
  ),
  way(
    'Lowther Ave W',
    false,
    [
      [-141, 874.94, 3.52, 1.88],
      [-113.98, 874.78, 3.52, 1.88],
      [-28.21, 874.48, 3.52, 1.88],
      [-21.57, 874.22],
      [-9.54, 873.5],
      [-2.16, 875.94],
      [0.87, 878.62],
      [24.23, 900.02],
      [26.77, 902.59],
    ],
    2.2,
    1.65,
  ),
  way(
    'Lowther Ave',
    false,
    [
      [26.77, 902.59],
      [35.34, 897.44],
      [82.05, 896.7],
      [122.2, 896.85],
      [137.66, 896.1],
      [220.22, 895.15],
      [318.68, 895.01],
    ],
    3.33,
    1.98,
  ),
  way(
    'Kendal Ave',
    false,
    [
      [-66.04, 1048.23],
      [-22.45, 1049.23],
      [-9.22, 1049.22],
      [24.64, 1049.65],
      [122.56, 1049.28],
    ],
    3.32,
    1.94,
  ),
  way(
    'Bernard Ave',
    false,
    [
      [-70.54, 1266.91],
      [18.51, 1266.3],
      [25.44, 1266.26],
      [124.51, 1266.23],
      [213.61, 1267.15],
      [231.89, 1266.1],
      [320.38, 1265.99],
    ],
    3.62,
    1.96,
  ),
  way(
    'Dupont St',
    false,
    [
      // Toronto EOR 7361 / 6784 / 7357. The two offset Howland
      // mouths have different widths on opposite sides of Dupont.
      [-405,1555.62,7.65,2.34],[-395.30,1555.68,7.65,2.34],
      [-295.21,1555.62,7.60,2.47],[-265.10,1555.72,7.55,2.62],
      [-235.14, 1557.02, 6.8],
      [-204.5, 1556.88, 6.8],
      [-190.36, 1556.82, 6.8],
      [-167.71, 1556.73, 6.8],
      [-113.22, 1556.49, 6.8],
      [-91.75, 1556.4, 6.8],
      [-69.33, 1561.97, 6.8],
      [-43.79, 1571.65, 6.8],
      [-16.29, 1576.9, 6.8],
      [27.13, 1576.28, 6.8],
      [42, 1576.24, 6.8],
      [75.81, 1576.16],
      [124.37, 1575.88],
      [175.41, 1575.67],
      [213, 1575.43, 6.8],
      [221.23, 1575.37, 6.8],
      [321.47, 1575.78, 6.8],
      [329.1, 1575.78, 6.26, 2.17],
      [351.23, 1575.78, 6.26, 2.17],
      [369.66, 1575.78, 6.43, 2.36],
      [416.08, 1575.78, 6.61, 2.55],
    ],
    8.1,
    3.12,
  ),
  // Huron, OSM ways 5090553 and 44120422. Dead end at the rail fence.
  way(
    'Huron St N',
    true,
    [
      // City centreline 30128897/98 links the end of the Huron
      // cross section in bloor-central/north to Lowther. Match the
      // built stations at both ties. The playground line is a trail.
      [827.884,318.36,3.85,2.079],
      [854.622,318.494,3.854,1.926],
      [895.01,318.68,3.88,1.882],
      [901.49,318.76,3.88,1.882],
      [960.97,319.49,3.88,1.882],
      [1165.67,320.29,3.88,1.882],
      [1260.34,320.67,3.88,1.882],
      [1265.99,320.38,3.88,1.882],
      [1272.38,320.26,3.88,1.882],
      [1436.29,320.83,3.88,1.882],
      [1459.1, 320.91],
      [1518.18, 321.11],
      [1564.67, 321.27],
      [1575.78, 321.47],
      [1586.2, 321.83],
      [1613.91, 322.29],
      [1617.31, 322.2],
    ],
    4.58,
    2.142,
  ),
  way(
    'MacPherson Ave',
    false,
    [
      [-67.96, 1694.71],
      [-65.14, 1694.71],
      [-59.33, 1693.53],
      [-17.38, 1693.22],
      [27.16, 1693.54],
      [94.54, 1693.14],
      [112.2, 1692.84],
      [124.58, 1690.89],
      [133.53, 1689.06],
      [165.26, 1688.42],
      [188.27, 1693.17],
      [223.58, 1693.58],
      [322, 1692.83],
    ],
    3.51,
    1.86,
  ),
  way(
    'Davenport Rd',
    false,
    [
      [-259.5, 1913.76],
      [-209.09, 1898.92],
      [-178.33, 1889.08],
      [-155.64, 1881.98],
      [-129.07, 1874.33],
      [-108.53, 1869.14],
      [-80.57, 1863.48],
      [-68.5, 1863.03],
      [-37.9, 1861.01],
      [26.97, 1865.15],
      [125.07, 1873.07],
      [223.91, 1880.53],
      [296.26, 1884.52],
      [322, 1879],
    ],
    5.25,
    2.44,
  ),
  // OSM 7912448. The through sidewalk stays on the north of the T.
  way(
    'Brunswick Ave N',
    true,
    [
      [1509.45, -168.21],
      [1541.88, -168.26],
      [1546.74, -168.07],
      [1556.73, -167.71],
    ],
    3.64,
    2.39,
  ),
  // OSM 4951947 bends into MacPherson. The final 2.82 m of the
  // turn is included in the junction so the curb returns join cleanly.
  way('Kendal Ave Campus',true,[
    [1694.71,-67.96],[1697.75,-67.93],[1698.51,-68.01],[1704.56,-68.73],
    [1850.81,-68.35],[1863.03,-68.5],
    // Continuation as divided Walmer, OSM 42705260 and 1423867735.
    [1869.48,-69.04,6.621,1.845],[1870.72,-69.085,6.649,1.845],
    [1893.82,-68.898,6.649,1.845],[1922.03,-68.466,6.649,1.845],
    [1956.38,-67.854,6.649,1.845],[1990.43,-67.253,6.649,1.845],
  ],3.53,1.88),
  // Jean Sibelius Square. Bernard ends at the park on Kendal and
  // resumes a block farther north. Wells and Bernard run along its
  // south and north edges (OSM 7912476/8, 7912455 and 7912448).
  way('Wells St',false,[
    [-227.4,1206.89],[-175.72,1207.04],[-168.13,1207.51],[-159.74,1207.45],
    [-152.62,1207.43],[-145.64,1207.4],[-76.74,1207.18],[-71.28,1206.77],
  ],3.38,1.805),
  way('Bernard Ave Park',false,[
    [-158.36,1295.74],[-150.19,1295.61],[-76,1294.38],[-70.75,1294.33],
  ],3.385,1.832),
  way('Brunswick Ave Park',true,[
    [1207.45,-159.74],[1214.19,-160.06],[1218.61,-160.28],
    [1283.4,-158.85],[1287.55,-158.68],[1295.74,-158.36],[1302.47,-160.31],
    [1304.02,-160.77],[1312.13,-164.79],[1319.72,-167.31],[1365,-167.94],
    // One continuous line to the start of the surveyed Dupont block.
    // The old flat strip overlapped the approach to Bernard by 55 m.
    [1453.45,-168.21,3.64,2.39],[1509.45,-168.21,3.64,2.39],
  ],3.326,1.921),
  // OSM 280539434. Continue to the bend behind the college.
  way('Bridgman Ave',false,[
    // EOR 6712, 6621, 6704 and 6619. Two successive T-junctions,
    // not one all-way crossing, straddle the north railway embankment.
    [-405,1692.59,4.88,1.64],[-397.11,1692.59,4.88,1.64],
    [-317.34,1692.35,4.92,1.64],[-303.61,1692.31,4.94,1.66],
    [-280.32,1692.25,4.94,1.68],[-264.41,1692.19,4.94,1.67],
    [-231.46,1691.96,4.90,1.71],[-220.14,1692.06,4.39,1.71],
    [-213.48,1692.19,4.03,1.71],[-208.94,1690.62],[-203.28,1688.2],[-180.83,1687.98],[-161.10,1687.15],[-154.64,1689.11],
    [-137.62,1702.89],[-126.95,1705.46],[-110.08,1705.09],[-75.74,1704.65],[-68.73,1704.56],
  ],3.16,1.71),
  // Contains information licensed under the Open Government Licence –
  // Toronto. Tie each measured return into its existing kerb alignment.
  // EOR 7486/7422, TCL 60070595. Keep the Bloor profile at y=749.
  way('Dalton Rd',true,[
    [749,-112.63,3.34,2.08],[759,-113.17,3.54,1.91],
    [772,-113.41],[810.11,-113.66],[846,-113.64],[859.54,-113.60],
    [874.78,-113.56],
  ],3.69,1.75),
  // EOR 24537, TCL 14046934. The existing garage aprons at 145 Madison
  // fix the height and width between the two utility-pole rows.
  way('Gwen Egan Lane',true,[
    [1266.05,271.35,2.52],[1269.68,271.35,2.52],[1272.05,270.68,2.04],
    [1277.15,270.68,2.04],[1342.93,270.68,2.04],[1358.39,270.96,1.81],
    [1376.1,271.35,1.96],[1394.49,271.55,2.03],[1405.79,271.40,2.22],
  ],1.8,0),
  // The two legs of EOR 24492 share one real bend, below the houses
  // facing Wells. TCL 14046437 and 14047207.
  way('Ln S Wells W Kendal',false,[
    [-121.89,1114.03,2.03],[-117.81,1114.20,2.2],[-105.76,1113.87,1.55],
    [-81.90,1113.75,1.62],[-71.60,1113.79,1.69],
  ],1.69,.42),
  way('Ln S Wells W Kendal N',true,[
    [1114.03,-121.89],[1117.91,-121.89,2.66],[1130.26,-121.59,2.59],
    [1147.40,-121.19,2.59],[1162.23,-121.46,2.89],
  ],2.69,.42),
  // EOR 24456. The bend is behind the western row of Brunswick houses.
  way('Brunswick rear access',false,[
    [-195.43,1282.17,2.10],[-191.17,1282.2,2.36],[-181.93,1282.56,2.16],
    [-172.87,1283.12,2.45],[-158.85,1283.48,2.64],
  ],2.31,.47),
  way('Brunswick rear access S',true,[
    // Preserve the east wall of City building 3965838.
    // The skewed garage end beyond this last full cross-section is
    // drawn from EOR 24456 by spadina-north/ground.js.
    [1253.75,-194.78,2.86],[1271.41,-194.78,2.86],[1276.60,-195.21,2.42],
    [1282.17,-195.43,2.36],
  ],2.78,.47),
  // EOR 7489/6913, TCL 14661593. Start at the existing edge of the
  // scene. The unmodelled lots to the south have no supporting terrain.
  way('Brunswick Ave at Wells',true,[
    [1147,-178.81,3.66],[1187.16,-178.67],[1200.25,-178.68],[1207.03,-178.63],
  ],3.64,1.83),
  // EOR 6710 and intersection 6592, TCL 14014677/8.
  way('Dartnell Ave',true,[
    [1692.19,-213.48,3.77],[1708.33,-213.14,4.21],[1746.94,-213.11,4.27],
    [1790.47,-212.79,4.26],[1856.06,-212.59,4.29],[1879.21,-212.47,4.30],
    [1899.91,-212.44,4.29],
  ],4.26,1.83),
  // Toronto EOR 6224, TCL 1140984. The segment north of the railway is
  // a separate component of Huron, with no through route across the tracks.
  way('Huron St at MacPherson',true,[
    [1692.83,322,4.18],[1705.33,321.94],[1816,322.50],
    [1858.9,322.72],[1879,322,4.27],
  ],4.29,1.87),
  // EOR 1399, TCL 14047213/14046512. The surveyed lane turns behind
  // the terrace and stays at the existing garage threshold between ramps.
  way('Ln W Spadina N Macpherson',true,[
    // Keep the measured front walk to 490 Macpherson at x=75.85.
    [1693.26,72.94,3.90],[1696.60,72.51,3.12],[1698.98,72.63,3.04],
    [1701.52,72.95,2.78],[1726.92,73.16,2.67],[1768.11,73.29,2.71],
    [1779.36,73.33,2.70],[1785.33,72.95,2.94],[1788.76,71.71,2.57],
    [1795.24,71.66,2.60],[1817.72,71.78,2.62],[1824.29,71.43,3.23],
    [1827.54,69.84,3.75],[1829.24,68.12,3.78],
  ],2.68,0),
  way('Ln S Davenport E Walmer',false,[
    [27.67,1829.64,3.87],[31.70,1829.64,3.87],[33.51,1829.64,3.20],
    [36.88,1829.63,2.80],[61.57,1829.38,2.68],[68.12,1829.24,3.00],
    [70.876,1829.24,2.90],
  ],2.8,0),
  // EOR 1389, TCL 14046919/14046869. Retain the private gravel lane
  // and the two garden beds. Only its public openings cross the footway.
  way('Walmer garage lane S',true,[
    [1693.22,-18.45,3.70],[1696.89,-18.45,3.64],
    [1698.94,-18.36,3.15],[1701.466,-18.36,3.27],
  ],3.27,0),
  way('Walmer garage lane E',false,[
    [18.43,1825.20,2.36],[21.96,1825.20,2.43],
    [24.39,1825.15,2.85],[27.8,1825.15,2.85],
  ],2.52,0),
  // TCL 30017352/53, 1141524, 30068221/22 and 14014665. The two
  // outside cuts meet the actual limit of the existing foreground tiles.
  way('Howland Ave S',true,[
    [1296,-278.72,3.21],[1411,-278.38,3.24],
    [1538.35,-278.03,3.25],[1555.62,-277.96,3.32],
  ],3.24,1.61),
  way('Howland Ave at Dupont',true,[
    [1555.62,-280.85,6.85,2.74],[1571.34,-280.80,6.85,2.74],
    [1587,-280.74,6.85,2.74],[1615,-280.63,6.85,3.15],
    [1626.35,-280.59,6.85,3.22],
  ],6.85,2.75),
  way('Howland Ave underpass W',true,
    howlandBridge.map(([y,l,a])=>[y,(l+a)/2,(a-l)/2]),3.13,0),
  way('Howland Ave underpass E',true,
    howlandBridge.map(([y,,,b,r])=>[y,(b+r)/2,(r-b)/2]),3.12,0),
  way('Howland Ave at Bridgman',true,[
    [1659.44,-280.48,6.85,3.22],[1675.37,-280.42,6.85,3.19],
    [1692.25,-280.32,6.85,3.08],
  ],6.85,3.17),
  way('Howland Ave N',true,[
    [1692.31,-303.61,3.71],[1710.34,-303.53,3.72],[1736,-303.42,3.72],
  ],3.72,1.63),
  // TCL 14046450/51. End the paved lane exactly at the two kerb lines
  // of the street network. Its north spur lies beyond the loaded lots.
  way('Ln N Bridgman E Howland',false,[
    [-303.43,1734.39,1.98],[-299.70,1734.39,1.98],[-273.59,1734.16,2.27],
    [-258.14,1734.62,2.28],[-253.43,1734.85,1.53],
    [-217.35,1735.10,2.04],[-213.13,1735.10,2.04],
  ],1.96,0),
]);
export const southRoads = network([
  way(
    'Spadina Ave',
    true,
    [
      [-714, -1.91, 14.6, 5.95],
      [-678, -1.9, 14.6, 5.95],
      [-630, -2.12, 14.4, 5.8],
      [-595, -3, 14.2, 5.9],
      [-566, -4.02, 14.7, 5.75],
      [-510, -4.44, 14.45, 5.98],
      [-490.95, -4.41, 14.56, 5.84],
      [-466, -4.5, 14.25, 5.95],
      [-431, -4.62, 13.65, 6.68],
      [-413, -4.66, 13.16, 7.2],
      [-339, -4.75, 13.42, 7],
      [-275, -4.74, 13.36, 6.96],
      [-242.83, -4.73, 13.7, 6.64],
      [-231, -4.84, 13.67, 6.57],
      [-194, -5.13, 13.99, 6.24],
      [-135, -5.17, 14.1, 6.25],
      [-111, -5.18, 14.65, 5.9],
      [-95, -4.6, 16.4, 3.95],
      [-75, -4.6, 16.4, 3.95],
    ],
    14,
    6,
    true,
  ),
  way(
    'Cameron St',
    true,
    [
      [-490.69, -91.06],
      [-392.69, -92.22],
      [-289.47, -95.31],
      [-173.4, -96.82],
      [-160.39, -94.98],
      [-145.13, -88.89],
      [-132.81, -80.33],
    ],
    3.48,
    1.92,
  ),
  way(
    'Paul Lane Gdns',
    false,
    [
      [-219, -289.56],
      [-174.33, -289.56],
      [-104.44, -289.48],
      [-95.31, -289.47],
    ],
    3.46,
    1.85,
  ),
  way(
    'Larch St',
    true,
    [
      [-130.8, 82.87],
      [-103.6, 82.65],
      [-85, 82.18],
      // Toronto 35175. The two legacy authoring origins overlap by 18.6 m
      // but the raised court between them covered the last ten metres.
      [-81.14, 82.01, 3.23],
      [-75, 82, 3.23],
    ],
    3.6,
    1.55,
  ),
  way(
    'Huron St',
    true,
    [
      [-338.22, 158.37],
      [-236.33, 156.7],
      [-185.98, 155.88],
      [-129.92, 155.03],
      // Toronto Edge of Road 33778/30881. Transition to the older,
      // wider filmed Huron section only north of the Grange corner.
      [-120.8, 155.11, 3.69, 2.28],
      [-111, 154.59, 4.58, 3.17],
      [-97, 153.4, 6.94, 4.74],
      [-90, 153.25, 7.25, 4.931],
    ],
    3.62,
    1.96,
  ),
  way(
    'Soho St',
    true,
    [
      [-489.68, 243.74],
      [-413.82, 243.67],
      [-354.16, 243.8],
      [-342.14, 243.91],
    ],
    3.28,
    2.06,
  ),
  way(
    'Willison Sq',
    false,
    [
      [-97, -83.9],
      [-80.85, -84.07],
      [-71.5, -82.9],
      [-46.26, -83.32, 3.13, 1.88],
      [-36.31, -83.94, 3.03, 1.78],
      [-28.02, -83.94, 3.03, 1.78],
      [-22, -83.16, 3.18, 1.94],
      [-4.6, -82.54],
    ],
    3.31,
    2.3,
  ),
  way(
    'Grange Ave W',
    false,
    [
      [-80.33, -132.81],
      [-75.09, -129.57],
      [-66.94, -126.43],
      [-61.78, -125.77],
      [-5.16, -125.76],
    ],
    3.45,
    1.9,
  ),
  way(
    'Grange Ave',
    false,
    [
      [-5.17, -134.84],
      [33.33, -135.07],
      [60.48, -133.42],
      [82.87, -130.8],
      [155.03, -129.92],
      // The eastern arm of Grange is a through street. Station 162.311
      // meets the 35176 survey at world x=314.481 and y=-1092.120.
      [158.74,-130.524,3.412,1.905],
      [160.93,-130.89,3.59,1.83],
      [162.311,-131.11,3.705,1.788],
    ],
    3.1,
    2.02,
  ),
  way(
    'Sullivan St',
    false,
    [
      [-4.73, -242.83],
      [79.81, -242.54],
      [156.8, -242.28],
      [246, -241.979],
    ],
    3.46,
    2.18,
  ),
  way(
    'Phoebe St',
    false,
    [
      [-4.75, -338.86],
      [67.02, -338.39],
      [80.57, -338.2],
      [158.37, -338.22],
      [205.05, -337.93],
      [232.42, -337.67],
      [243.91, -342.14],
    ],
    3.42,
    2,
  ),
  way(
    'Bulwer St',
    false,
    [
      [-4.66, -412.06],
      [67.96, -412.47],
      [243.67, -413.82],
    ],
    3.16,
    2.15,
  ),
  way(
    'Queen St W',
    false,
    [
      // The street narrows at Augusta. Centre on the two measured
      // shop walls; carrying the Spadina width west left no footway.
      [-283, -491.467, 6.09, 4.86],
      [-215, -491.636, 6.153, 4.812],
      [-178, -491.471, 6.346, 4.667],
      [-139, -491.057, 6.873, 4.299],
      [-91.06, -490.69],
      [-13.49, -491.02],
      [5.05, -490.81],
      [18, -490.94],
      [224.41, -489.56],
      [243.74, -489.68],
      [267, -489.557],
    ],
    7.44,
    3.97,
  ),
  // Peter is offset by a whole frontage from Soho. Keep both T junctions
  // so that the north side of Queen still has a continuous sidewalk.
  way(
    'Peter St',
    true,
    [
      [-597.23, 223.71],
      [-568.41, 223.804],
      [-543.43, 223.693],
      [-514.9, 223.819],
      [-501.74, 223.91],
      [-489.56, 224.41],
    ],
    6.144,
    3.734,
  ),
  way(
    'Richmond St W',
    false,
    [
      // Toronto 7267. Carry the westbound lanes past both Brant kerbs.
      [-232,-575.563,5.502,2.26],
      [-220.946,-575.596,5.482,2.38],
      [-210.89,-575.65,5.476,2.46],
      [-185, -577.18],
      [-144.52, -576.94],
      [-93.21, -577.31],
      [-58.73, -577.34],
      [-47.26, -579.58],
      [-40.41, -582.22],
      [-20.35, -590.65],
      [-11.79, -593.83],
      [-4.59, -596.31],
      [-1.54, -597.21],
      [5.86, -599.16],
      [59.8, -599.46],
      [168.29, -597.95],
      [215.86, -597.33],
      [223.71, -597.23],
      [230.11, -595.14],
      [243.62, -589.145],
      [254, -585.45],
      [260.23, -583.28],
    ],
    5.4,
    2.75,
  ),
  way(
    'Graffiti Alley',
    false,
    [
      // 43372. Follow the built rear walls west of Mc Dougall. They
      // are 1–2 m south of the municipal plan. The western end beyond
      // the play boundary remains visible from the Queen shops.
      [-276.79,-531.24,2.28],
      [-261.73,-531.87,2.15],
      [-256.34,-533.23,1.93],
      [-237.23,-533.82,1.61],
      [-221.15,-533.87,1.57],
      [-203.53,-533.75,1.59],
      [-177.59,-533.62,1.57],
      [-161.8,-533.66,1.56],
      [-153.23,-533.69,1.63],
      [-150.2,-533.73,1.65],
      [-144.3,-533.76,1.77],
      [-131, -533.6],
      [-92.61, -533.78],
      [-4.25, -534.28],
    ],
    1.94,
    0,
  ),
  way(
    'Lot Street Lane',
    false,
    [
      [-4.28, -538.94],
      [106.16, -549.45],
    ],
    1.81,
    0,
  ),
  // City of Toronto, Edge of Road 43564 / 31786. Keep the 44R–58
  // Huron garage apron and the west wall of the Grange row unobstructed.
  way('Ln E Spadina S Dundas',true,[
    [-134.12,48.91,2.12],[-121.66,48.87,2.25],[-106.18,48.9,2.02],
    [-104.1,49.12,2.38],[-90.52,49.1,2.19],[-80.86,49.035,2.16],[-75,48.918,2.248],
  ],2.1,0),
  way('Ln N Grange E Larch',false,[
    [82.268,-88.478,2.226],[108.928,-88.47,2.27],[111.8,-88.47,2.182],
  ],2.226,0),
  // City 2025 8 cm imagery and Edge of Road 52672 / 40397.
  // Keep the four kerbside bays of the earlier Paul Lane model.
  way('Vanauley St',true,[
    [-491.437,-174.691,4.28,2.24],[-478.72,-174.76,4.239,2.16],
    [-407.51,-175.22,4.188,2.08],[-396.94,-175.24,4.264,2.05],
    [-373.08,-175.58,4.119,1.96],[-362.12,-175.714,4.084,2.07],
    [-343.9,-175.74,4.125,2.04],[-309.54,-175.643,4.033,2.16],
    [-305.634,-174.986,3.35,2.26],[-301.918,-174.957,3.326,2.23],
    [-289.56,-174.33,3.36,2.25],
  ],4.14,2.08),
  // Brant continues beyond the Camden T. The south and west ends
  // of this surveyed lot are visual continuations outside free walk.
  // Edge of Road 44656 / 7267 / 7268 / 44666.
  way('Brant St',true,[
    [-687,-220.17,3.69,2.12],[-658.67,-220.315,3.693,2.13],
    [-647.09,-220.387,3.703,2.15],[-635.95,-220.483,3.705,2.17],
    [-603.59,-220.753,3.733,2.18],[-589.47,-220.946,3.745,2.13],
    [-585.17,-220.946,3.871,2.16],[-583.85,-220.946,4.43,2.17],
    [-582.42,-220.946,5.293,2.2],[-581.12,-220.946,7.027,2.24],
    [-575.59,-220.946,7.027,2.24],
  ],3.73,2.22),
  // 44659 / 7056. The east end is a T at Spadina, not a closure
  // at the edge of the municipal mid-block polygon.
  way('Camden St',false,[
    [-220.387,-647.09,3.704,2.22],[-207.116,-647.084,3.707,2.23],
    [-189.071,-647.166,3.741,2.3],[-153.37,-647.413,3.852,2.41],
    [-66.713,-648.493,3.887,2.41],[-23.68,-648.969,3.677,2.28],
    [-1.99,-649.034,3.68,2.28],
  ],3.7,2.27),
  // The older walls and utility risers bound Mc Dougall on both sides.
  // Preserve its unkerbed crossing with Graffiti Alley.
  way('Mc Dougall Lane',true,[
    [-577,-153.55,1.79],[-565.25,-153.26,1.759],[-552.16,-153.23,1.748],
    [-534.2,-153.32,1.857],[-531.16,-153.42,1.913],
    [-509.04,-153.31,1.96],[-491.22,-153.37,2.008],
  ],1.9,0),
]);
export const dundasLanes = new Set(['Ln E Spadina S Dundas','Ln N Grange E Larch']);
// The filmed Huron kerbs end at the final surveyed south station.
// The north edge of the service block cuts across this same road.
export const southAlleys=new Set([...dundasLanes,'Graffiti Alley','Lot Street Lane','Mc Dougall Lane']);
const [tieY,tieX,tieRadius] = southRoads.find(r=>r.name==='Huron St').points.at(-1);
export const huronSouthTie = { l:tieX-tieRadius, r:tieX+tieRadius, b:tieY, t:-75 };
// End the bend and the dropped footway before the rise. The street
// holds the Huron level until its eastern fillet, then meets the
// adjoining 105 mm carriageway and 215 mm sidewalk.
export const grangeEast=southRoads.find(r=>r.name==='Grange Ave');
export function grangeWalk(t,level) {
  if(t<158.74)return level;
  return .1469+(.215-.1469)*Math.min(1,(t-158.74)/(grangeEast.end-158.74));
}
export function corners(road, t, s) {
  let dist = 100;
  for (const j of road.cuts) {
    const arm = s > 0 ? j.high : j.low;
    if (arm) dist = Math.min(dist, Math.max(arm[0] - t, t - arm[1]));
  }
  return dist;
}
export function roundCorner(d) {
  const radius = 2.1;
  return d >= radius ? 0 : radius - Math.sqrt(Math.max(0, radius * radius - (radius - Math.max(0, d)) ** 2));
}
// A carriageway takes precedence over a crossing sidewalk. Keep this
// rule in sync with the polygon ownership in world/spadina/paving.js.
// West of Spadina the rear access to 186 crosses the south footway.
// Its concrete wings return to the running kerb over 0.62 m.
export const dupontAccess=[74.14,74.76,79.093,79.713];
export function dupontApron(x,d,w,level) {
  const [l,a,b,r]=dupontAccess;
  const drive=Math.max(0,Math.min(1,(x-l)/(a-l),(r-x)/(r-b)));
  return level + drive*(.009+.152*Math.max(0,Math.min(1,d/w))-level);
}
export function pavementHeight(roads,x,y) {
  let top=-Infinity;
  for(const road of roads){
    const t=road.north?y:x;
    if(t<road.start||t>road.end)continue;
    const [c,r,width]=sectionAt(road,t);
    const d=(road.north?x:y)-c,u=Math.abs(d)-r;
    const w=walkWidth(road,t,d,width);
    if(u>Math.max(w,2.36))continue;
    // The continuous raised west garden covers the asphalt apron past
    // the 1.84 m pavement. Keep the two dropped junctions untouched.
    if(road.name==='Walmer Circle'&&d<0&&t>=941.61&&t<=968.07&&u>w)continue;
    const gap = corners(road,t,d);
    const edge = w ? roundCorner(gap) : 0;
    if (u < edge) return (road.north ? .002 : .004)*(1-endBlend(road,t));
    if (!w) {
      // A service court has a raised edge beside its unkerbed lanes.
      if (u <= 2.36) top = Math.max(top, southAlleys.has(road.name) ? .118 : -.009);
      continue;
    }
    if (gap < 0 || u > Math.max(w, edge + .26)) continue;
    const ramp=Math.min(1,Math.max(0,Math.min(gap-1.42,4.75-gap)/.85));
    const lip=.121*ramp*Math.max(0,1-(u-edge)/1.62);
    let deck=(road.north?.145:.1469)-lip;
    if(road.returns)deck=joinedWalkZ(road,t,d<0?-1:1,u,w,deck);
    if(road===grangeEast)deck=grangeWalk(t,deck);
    if(road.name==='Beverley St' && d<0)deck=beverleyApron(y,u,w,deck);
    if(road.name==='Dupont St' && d<0)deck=dupontApron(x,u,w,deck);
    top=Math.max(top,deck);
  }
  return top === -Infinity ? .145 : top;
}
export function asphalt(ways, x, y) {
  for (const road of ways) {
    const t = road.north ? y : x;
    if (t < road.start || t > road.end) continue;
    const [c, r] = sectionAt(road, t);
    if (Math.abs((road.north ? x : y) - c) < r) return true;
  }
  return false;
}
// The old west cut crossed the 539 Brunswick stoop. Restrict the extra
// walk to the T-junction, its forecourts and the measured end of the row.
// Extend the visible carriageways past the temporary works in both views.
export const dupontExtent = [
  [-212.7, 1543.8, -144, 1588],
  [-182.55, 1529.1, -144, 1543.8],
];
const huronNorth = northRoads.find(road => road.name === 'Huron St N');
function onHuronWalk(x,y) {
  if (y < huronNorth.start || y > 1528.28) return false;
  const [centre,half,walk] = sectionAt(huronNorth,y);
  return x <= centre + half + walk;
}
export const annexZone = (x, y) =>
  y >= 745.76 && y <= 1895 &&
  (x <= 325 || onHuronWalk(x,y) || (x <= 368.7 && y >= 1528.28 && y <= 1617.3)) &&
  (x >= -144 || (x >= -212.7 && y >= 1529.1 && y <= 1588 &&
    dupontExtent.some(([l,b,r,t]) => x >= l && y >= b && x <= r && y <= t)));
// Both sides of Queen continue west to the last doorway of 507–531,
// opposite 442–458. Keep this separate from the Paul Lane courtyard.
// South walk to 365 Queen West, ending inside the surveyed road at x=267.
export const queenEastLimit=266;
export const queenEast=(x,y)=>x>259 && x<=queenEastLimit && y>=-501.12 && y<=-496.83;
export const queenLimit=-272.4;
export const queenWest=(x,y)=>x>=queenLimit && x< -224 && y>=-504.1 && y<=-479;
export const paulLane = (x,y) => (x>=-285 && x< -224 && y>=-371.2 && y<=-283)
  || (x>=-289 && x<=-264 && y>=-387 && y<=-329.5);
// The final retail frontage crosses the old survey limit. Carry the two
// sidewalks and tracks past the whole building to the temporary barriers.
export const garmentEnd=-697.6;
// Recessed west entrance at 116 Spadina crosses the end of the broad street footprint.
export const garmentZone = (x, y) => y< -680
  ? y>=garmentEnd && x>=(y>=-682.34?-23.48:-22.26) && x<=18.36
  : queenEast(x,y) || y<=-75 && (x>=-224 || (x>=-253.5 && y>=-91.7) || paulLane(x,y) || queenWest(x,y)) && x<=259;
const garageGrades = new Map([
  // Station at the gutter, station at the driveway, total rise.
  ['Ln N Cecil E Huron',[309,316.5,.112]],
  ['Ln W Spadina N Macpherson',[1698.98,1701.52,.161]],
  ['Ln S Davenport E Walmer',[33.51,36.88,.159]],
  ['Walmer garage lane S',[1698.94,1701.466,.150]],
  ['Walmer garage lane E',[21.96,18.43,.151]],
]);
const garageLanes=northRoads.filter(road=>garageGrades.has(road.name));
export function joinHeight(road, t) {
  if(road===grangeEast)return (.105-.004)/.183*Math.max(0,Math.min(1,(t-160.93)/(road.end-160.93)));
  const ramp=garageGrades.get(road.name);
  if (ramp) {
    const [a,b,dz]=ramp;
    return dz/.183 * Math.max(0,Math.min(1,(t-a)/(b-a)));
  }
  // The west side of Bloor meets the 133 mm road datum. The Madison
  // and Spadina approaches are 53 mm higher.
  if (road.name==='Dalton Rd' || road.name==='Walmer Rd S')
    return (.133-.002)/.183 * Math.max(0,1-(t-road.start)/15);
  if (road.name==='Gwen Egan Lane')
    return (.164-.002)/.183 * Math.max(0, Math.min(1,(t-1272.05)/(1277.15-1272.05)));
  if(road.name==='Huron St N')return Math.max(0,1-(t-road.start)/15);
  return road.north && (road.main || road.name === 'Madison Ave' || road.name === 'Walmer Rd S') && t > 700
    ? Math.max(0, 1 - (t - road.start) / 15)
    : 0;
}
// Landing-to-pavement connections use the same dimensions as the drawn
// strip, right through the small overlap over the municipal sidewalk.
// The carriage walk ends on the service court, without a public curb.
export const annexAprons = {
  357560: {width:(Math.hypot(.02,2.59)/2-.08)*.86, z:.173, road:northRoads.find(r=>r.name==='Walmer Rd')},
  359972: {width:Math.hypot(.06,8.76)*.18*.942, z:.182, road:northRoads.find(r=>r.name==='Walmer Rd')},
  359908: {width: 2.408, z: .182, road: northRoads.find(r=>r.name==='Walmer Circle')},
  357788: {width: 1.52, z: .173, road: northRoads.find(r=>r.name==='Kendal Ave N')},
  357797: {width: 1.609, z: .173, road: northRoads.find(r=>r.name==='Kendal Ave N')},
  357762: {width: 1.52, z: .173, road: northRoads.find(r=>r.name==='Walmer Rd')},
  359990: {width: 1.52, z: .173, road: northRoads.find(r=>r.name==='Kendal Ave N')},
  357366: {width: 1.52, z: .173, length: 10.27},
};
function onApron({width,road,length},x,y,along,out){
  if(Math.abs(along)>width*.5||out<0)return false;
  if(!road)return out<=length;
  const [c,r,w]=sectionAt(road,y);
  return x>=c+r+w-.034;
}
// Surveyed door axes in Campus metres. Coordinates are the wall centre
// of each opening and the actual tangent of that lot's front wall.
// 84 Madison has one deeper tread. At 6A Kendal use the short run
// of the projecting wing, independent of the main path.
const stoneFlights=[
  [234.49,865.805,.02,-10.97,2.12,1.28,7],
  [234.5225,1127.8225,-.07,-7.23,2.12,1.28,7],
  [207.28,1123.995,-0.08,9.25,2.12,1.28,7],
  [38.42625,1175.84,-0.01,-8.56,1.926001314251876,1.28,7],
  [39.5275,1169.165,-0.01,-5.3,2.12,1.28,7],
  [38.123,1246.333,0.03,-8.97,1.6146090300750877,1.28,7],
  [38.129,1244.539,0.03,-8.97,1.6146090300750877,1.28,7],
  [44.425,1315.371666666667,0.03,-8.63,2.12,1.23,7],
  [45.24,1317.79,0.0,-1.96,1.7640000000000329,1.23,7],
  [42.275833333333,1335.946666666667,-0.17,-11.2,1.6801935156403927,1.28,7],
  [42.1625,1328.48,-0.17,-11.2,1.6801935156403927,1.28,7],
  [197.5775,1343.12,0.03,5.56,2.12,1.28,7],
  [196.205,1358.3725,0.02,4.03,1.8135223323687872,1.28,7],
  [235.05625,917.50625,-0.25,-13.05,2.12,1.26755,7],
  [42.5125,884.5225,-6.25,-0.01,2.12,1.28,7],
  [39.6,885.195,-1.8,0.05,1.6206248794832185,1.28,7],
  [167.025,904.925,5.22,-0.1,2.12,1.1378903579855568,6],
  [209.08,984.73,0.0,2.7,2.12,1.28,7],
  [209.415,1003.1975,0.02,7.45,2.12,1.28,7],
  [207.5025,1006.4275,0.01,5.43,2.12,1.28,7],
  [39.7,1073.79375,0.08,-7.83,1.7618419516233408,1.1322350000000005,6],
  [39.515,1080.398333333334,-0.03,-7.55,2.12,1.28,7],
  [39.715,1108.206666666667,-0.03,-7.52,2.12,1.263185,7],
  [39.705,1105.7,-0.03,-7.52,2.12,1.263185,7],
  [207.255,846.92,-.03,4.86,2.691,1.28,6],
  [206.0525,921.755,.01,7.7,2.12,1.28,7],
  [204.5325,933.795,.01,4.74,2.12,1.2433333333333334,7],
  [206.5425,944.0125,.02,10.66,2.12,1.2433333333333334,7],
  [68.85,1040.515,-3.16,.01,2.12,.75,4],
  [55.94,1038.5775,-5.92,.05,2.12,1.28,7],
  [53.0475,1041.0725,-5.73,.05,2.12,.91361022964725,5,1.0779506072721574],
  [206.425,1033.385,.01,1.69,1.521026626985915,1.28,7],
  [207.04166666666666,1035.445,.07,7.05,2.115104252749718,1.28,7],
  [39.652,1096.593,-.06,-12.09,2.12,1.28,7],
  [39.628,1091.757,-.06,-12.09,2.12,1.28,7],
  [207.37333333333333,1101.1,-.02,9.6,2.12,1.28,7,1.17,.843],
].map(([x,y,u,v,width,top,count,landing=1.17,extra=0])=>{
  const length=Math.hypot(u,v),name=x>225?'Madison Ave':Math.abs(v)<.2?(y<1000?'Lowther Ave':'Kendal Ave'):v<0?'Walmer Rd':'Madison Ave';
  const road=northRoads.find(q=>q.name===name);
  return {x,y,dx:u/length,dy:v/length,width,top,count,landing,extra,road};
});
const lowtherWest=northRoads.find(q=>q.name==='Lowther Ave W');
const westEntries=[
  [-90.97,865.405,-6.64,.07,.7266666666666667,.77,3,.925,.76,.173],
  [-96.11-1.9315*8.33/Math.hypot(8.33,.1),863.69-1.9315*.1/Math.hypot(8.33,.1),-8.33,-.1,.986,1.132,5,.976,.806,.181],
].map(([x,y,u,v,h,t,n,r,w,z])=>({x,y,u:u/Math.hypot(u,v),v:v/Math.hypot(u,v),h,t,n,r,w,z}));
const madisonAvenue=northRoads.find(q=>q.name==='Madison Ave');
export function northGrade(x, y) {
  if (x>=74.76 && x<=79.093 && y>=1460 && y<=1565.1) return .162;
  if(y>863&&y<870&&x> -100&&x< -89){
    for(const q of westEntries){
      const a=x-q.x,b=y-q.y,d=q.v*a-q.u*b,u=Math.abs(q.u*a+q.v*b);
      if(d<0||u>q.r)continue;
      const step=Math.max(0,Math.ceil((d-q.t-1e-9)/.288)-1);
      if(step<q.n)return q.h-step*(q.h-.16)/q.n;
      if(u<=q.w){
        const [c,r,w]=sectionAt(lowtherWest,x);
        if(y<=c-r-w+.034)return q.z;
      }
    }
  }
  if(x>225&&x<236&&y>958&&y<966){
    const [c,r,w]=sectionAt(madisonAvenue,y),z=grade51(x,y,c+r+w-.034);
    if(z!==undefined)return z;
  }
  if((x>203&&x<217&&y>845&&y<1126)||(x>29&&x<71&&y>1038&&y<1110)||
    (x>38&&x<44&&y>884&&y<893)||(x>165&&x<169&&y>900&&y<906)||
    (x>30&&x<46&&y>1168&&y<1337)||(x>195&&x<217&&y>1341&&y<1360)||
    (x>225&&x<236&&((y>864&&y<867)||(y>916&&y<919)||(y>1125&&y<1129)))){
    for(const q of stoneFlights){
      const a=x-q.x,b=y-q.y;
      if(Math.abs(a)>21||Math.abs(b)>8)continue;
      const out=a*q.dy-b*q.dx,offset=Math.abs(a*q.dx+b*q.dy);
      if(out<0||offset>q.width*.5)continue;
      const run=out-q.landing;
      if(run<=q.count*.288+q.extra){
        const j=q.extra&&run>.864?Math.max(3,Math.ceil((run-q.extra)/.288)-1):Math.max(0,Math.ceil(run/.288)-1);
        return q.top-(q.top-.16)*j/q.count;
      }
      if(offset<=q.width*.471){
        const [c,r,w]=sectionAt(q.road,q.road.north?y:x);
        const lateral=q.road.north?(x-c)*Math.sign(q.dy):(y-c)*Math.sign(-q.dx);
        if(lateral<=-r-w+.034)return .182;
      }
    }
  }
  if(x<0&&x>-18&&y>943&&y<950){
    const h=ramp44(x,y);
    if(h!==undefined)return h;
  }
  if(onFlowerWalk(x,y))return pathLevel;
  // Two different pairs opposite each other on Walmer. The short pair
  // share the recessed wall. The longer pair have a transverse link
  // just beyond the foot of the seven risers.
  if((x>=10.65&&x<=20.1&&y>=1201.7&&y<=1204.6)||
     (x>=30.32&&x<=38.17&&y>=1226.51&&y<=1235.45)){
    const west=x<24,dx=west?-.02:-.06,dy=west?2.59:-8.76,w=Math.hypot(dx,dy),
      a=x-(west?10.72:38.14), b=y-(west?1201.79:1235.34),
      u=(a*dx+b*dy)/w, out=(a*dy-b*dx)/w,
      side=u<w*.5?1:-1,offset=west?.25:.4,
      lateral=u-w*(.5-offset*side),
      apron=annexAprons[west?357560:359972],
      landing=west?1.21:1.17,steps=west?5:7,top=west?.98:1.28;
    if(out>=0&&out<=landing+steps*.288&&Math.abs(lateral)<(west?w*.25-.04:w*.09)){
      const j=Math.max(0,Math.ceil((out-landing)/.288)-1);
      return top-(top-.16)*j/steps;
    }
    if(!west&&u>=w*.1-.016&&u<=w*.9+.016&&out>=3.312&&out<=4.33)return .187;
    if(out>=0&&Math.abs(lateral)<=apron.width*.5){
      const [c,r,s]=sectionAt(apron.road,y);
      if(west?x<=c-r-s+.034:x>=c+r+s-.034)return apron.z;
    }
  }
  // A common flight serves both openings on the bent 53 Walmer wall.
  if(x>2&&x<19.72&&y>1020.55&&y<1023.37){
    const w=Math.hypot(.01,4.48),a=x-19.59,b=y-1026.33,
      lateral=(-.01*a-4.48*b)/w-(w*5/6+.628),out=(-4.48*a+.01*b)/w;
    if(Math.abs(lateral)<=1.37&&out>=0&&out<=3.186){
      const j=Math.max(0,Math.ceil((out-1.17)/.288)-1);
      return 1.28-.16*j;
    }
    const apron=annexAprons[359908];
    if(onApron(apron,x,y,lateral,out))return apron.z;
  }
  // Porch flights on three independently surveyed walls. The street is
  // east of 114 Walmer and west of both Kendal entrances. Leave unpaved
  // lawn on each side of the path, including the lane between 95 and 97.
  if((x> -65.1&&x< -57.7&&y>1455.78&&y<1469.24)||
     (x>10.41&&x<20.4&&y>1235.2&&y<1237.81)){
    const east=x>0,corner=y>1462,dx=east?-.07:corner?-.026:-.04,dy=east?9.31:corner?-5.797:-8.37,
      w=Math.hypot(dx,dy),a=x-(east?10.59:corner?-57.995:-58.56),b=y-(east?1235.06:corner?1469.244:1458.37),
      along=(a*dx+b*dy)/w-(corner?1.287:w/6),out=(a*dy-b*dx)/w,
      landing=corner?1.38:1.21,n=corner||east?5:4,rise=corner?1.07:east?.98:.88;
    if(out>=0&&Math.abs(along)<(corner?.972:.925)&&out<=landing+n*.288){
      const j=Math.max(0,Math.ceil((out-landing)/.288)-1);
      return rise-(rise-.16)*j/n;
    }
    const apron=annexAprons[east?357762:corner?357797:357788];
    if(out>=0&&Math.abs(along)<=apron.width*.5){
      if(east){
        const [c,r,w]=sectionAt(apron.road,y);
        if(x<=c-r-w+.034)return apron.z;
      }else if(onApron(apron,x,y,along,out))return apron.z;
    }
  }
  // 51 Kendal, five treads on the skew return.
  if(x> -65.59&&x< -57.48&&y>1280.4&&y<1282.51){
    const a=x+57.585,b=y-1281.45,w=Math.hypot(.01,2.38),
      along=(-.01*a-2.38*b)/w,out=(-2.38*a+.01*b)/w;
    if(Math.abs(along)<.925&&out>=0&&out<=2.21){
      const j=Math.max(0,Math.ceil((out-.77)/.288)-1);
      return .98-.164*j;
    }
    const apron=annexAprons[359990];
    if(onApron(apron,x,y,along,out))return apron.z;
  }
  // 357366, bay four of six along the west wall. Same local axes,
  // landing, five risers and 288 mm run as the built service stair.
  if(x>259&&x<269.48&&y>813.82&&y<815.91){
    const a=x-269.36,b=y-814.8783333333,w=Math.hypot(.24,14.78),
      along=(-.24*a-14.78*b)/w,out=(-14.78*a+.24*b)/w;
    if(Math.abs(along)<.925&&out>=0&&out<=2.21){
      const j=Math.max(0,Math.ceil((out-.77)/.288)-1);
      return .98-.164*j;
    }
    const apron=annexAprons[357366];
    if(onApron(apron,x,y,along,out))return apron.z;
  }
  // The old Bloor road sits 18.3 cm above the Annex asphalt.
  if(y>=766 && y<huronNorth.start+15 && x>=312.364 && x<=324.51){
    const [c,r,w]=sectionAt(huronNorth,y),d=Math.abs(x-c);
    if(d<=r+w){
      const f=y<huronNorth.start?1:joinHeight(huronNorth,y);
      return d<r?.002+.183*f:.145+.054*f;
    }
  }
  // Keep the surveyed garage ramp and western Bloor joins in step with
  // the rendered profile. The terminal asphalt heights differ by street.
  if ((x>267 && x<275 && y>1272.05 && y<=1405.79) ||
      (x> -120 && x< -104 && y>=749 && y<766)) {
    const lane = northRoads.find(r => r.name===(x>0 ? 'Gwen Egan Lane' : 'Dalton Rd'));
    const [c,r,w] = sectionAt(lane,y);
    if (Math.abs(c-x)<r) return .002 + .183*joinHeight(lane,y);
    if (Math.abs(c-x)<=r+w) return .145 + .054*joinHeight(lane,y);
  }
  if(y>=1693 && y<1834 && x>=-23 && x<=78) {
    for(const lane of garageLanes) {
      const t=lane.north?y:x;
      if(t<lane.start || t>lane.end)continue;
      const [c,r]=sectionAt(lane,t);
      if(Math.abs(c-(lane.north?x:y))<r)
        return (lane.north?.002:.004)+.183*joinHeight(lane,t);
    }
  }
  if(y>=1879.3)return hillsideLevel(x,y,pavementHeight(northRoads,x,y));
  if(y>=766)return pavementHeight(northRoads,x,y);
  const fade =
    x < 10 && y < 765
      ? joinHeight(
          northRoads.find((r) => r.name === 'Walmer Rd S'),
          y,
        )
      : x > 200
        ? joinHeight(northRoads[1], Math.max(y, 750.66))
        : joinHeight(northRoads[0], y);
  return asphalt(northRoads, x, y) ? 0.003 + 0.183 * fade : 0.145 + 0.054 * fade;
}

// Coordinates in the respective local frames, camera angles in degrees.
export const northStops = [
  ['布鲁尔北口', 'Spadina Road at Bloor', 133.1, 753, 104, 5, 'Spadina Rd 北段'],
  ['原住民文化中心', 'Native Canadian Centre', 112.7, 811, 158, 8, '16 Spadina Road 多伦多'],
  ['洛瑟大道', 'Lowther Avenue', 131.4, 887, 122, 6, 'Spadina Gardens 41 Spadina Road'],
  ['麦迪逊大道', 'Madison Avenue', 215.6, 923, -102, 7],
  ['士巴丹拿站北入口', 'Spadina Station at Kendal', 131.5, 1043, 44, 11, '85 Spadina Road Gash House'],
  ['沃尔默路', 'Walmer Road', 29.95, 1127, 68, 7],
  ['百号公寓', '100 Spadina Road', 115.3, 1258, -126, 13],
  ['伯纳德大道', 'Bernard Avenue', 134.13, 1273, 144, 6],
  ['安尼斯住宅街', 'The Annex', 115.86, 1383, 64, 8, 'Spadina Rd'],
  ['杜邦街南口', 'Dupont Street', 133.23, 1565.82, -26, 7, 'Dupont Station Southeast TTC'],
  ['杜邦站西北入口', 'Dupont Station', 112.9, 1586.1, 146, 5, 'Dupont Subway TTC 地铁站 橙色拱顶'],
  ['铁路桥南口', 'Spadina rail bridge', 115.32, 1616.9, 66, 5, '下穿道 CPR'],
  ['桥下通道', 'Dupont underpass', 133.03, 1641.1, 97, 1],
  ['铁路桥北口', 'North of the rail bridge', 127.85, 1676, -97, 4, 'CPR 巴士'],
  ['麦克弗森大道', 'Macpherson Avenue', 132.17, 1695, 36, 5, 'Madison View'],
  ['城堡山住宅街', 'Castle Hill', 130.69, 1750, -101, 5, 'Spadina Road north'],
  ['沃尔默路浸信会教堂', 'Walmer Road Baptist Church', -15.06, 883.04, 153, 14, '38 Walmer Road'],
  ['士巴丹拿路图书馆', 'Spadina Road Library', 113.52, 757.15, 185, 6, '10 Spadina Road 多伦多公共图书馆'],
  ['士巴丹拿花园公寓', 'Spadina Gardens', 113.4, 857.74, -8, 10, '41 Spadina Road'],
];
export const southStops = [
  ['威利森广场', 'Willison Square', -23.03, -93, -78, 6, 'Spadina Avenue 士巴丹拿南段'],
  ['格兰奇大道西口', 'Grange Avenue West', -22.4, -119, -135, 5],
  ['格兰奇大道东口', 'Grange Avenue', 12.97, -141, 38, 5],
  ['唐人街中心', 'Chinatown Centre', 12.43, -175, -162, 10, '222 Spadina Avenue'],
  ['沙利文站', 'Sullivan streetcar stop', -22.18, -205.3, -26, 3, '510 路 有轨电车'],
  ['沙利文街', 'Sullivan Street', 12.22, -251, 117, 5],
  ['卡梅伦街', 'Cameron Street', -90.65, -300, 88, 6],
  ['士巴丹拿大道商铺', 'Spadina Avenue shops', -22.26, -312, -109, 8],
  ['菲比街', 'Phoebe Street', 12.08, -346, 53, 7],
  ['服装区', 'Fashion District', -21.44, -367, -25, 13, 'Spadina Avenue'],
  ['布尔沃街', 'Bulwer Street', 12.83, -406, -61, 8],
  ['皇后街站', 'Queen streetcar stop', -21.82, -458, -56, 5, '510 TTC'],
  ['皇后西街交叉口', 'Queen Street West', -23.13, -475.45, -29, 6, 'Queen and Spadina 双线交汇'],
  ['皇后街东站台', 'Queen at Spadina', 41.15, -481.65, -161, 4, '501 TTC'],
  ['皇后街南口', 'South of Queen', 14.32, -509.34, 142, 8, 'Spadina Avenue'],
  ['涂鸦巷', 'Graffiti Alley', -33.8, -534, 7, 5, 'Rush Lane'],
  ['华隆超级市场', 'Kai Wei Supermarket', 11.77, -114.82, 53, 12, '253 Spadina Avenue 華隆超級市場'],
  ['音爆唱片店', 'Sonic Boom', 10.57, -265.54, 39, 8, '215 Spadina Avenue Dark Horse'],
  ['奥乔旅馆', 'Hotel Ocho', 10.98, -367.36, 46, 14, '195 Spadina Avenue'],
  ['马蹄酒馆', 'Horseshoe Tavern', 37.39, -481.84, 58, 7, '370 Queen Street West'],
  ['合作住宅篮球场', 'Atkinson basketball courts', -101.3, -261.9, 148, 5, 'Cameron Street Napanee Court Paul Lane Gardens'],
];
