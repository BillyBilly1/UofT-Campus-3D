// Ground-level lot lines only. The Tenor turns southeast with Dundas.
// The theatre lobbies sit on Yonge, the auditoria face Victoria.
export function rect(x, y, u, t) {
  return [
    [x, y],
    [u, y],
    [u, t],
    [x, t],
  ];
}
export const shops = [
  // Municipal address, north edge, south edge, front, eaves, parapet
  [279, -1067.5, -1086, 1590.6, 14.55, 0.61],
  [275, -1086, -1095, 1591, 9.62, 0.6],
  [273, -1095, -1101.2, 1591.4, 8.3, 0.35],
  [271, -1101.2, -1106, 1591.44, 8.66, 0.4],
  [267, -1106, -1116, 1591.7, 11.91, 0.5],
  [263, -1116, -1123.1, 1591.7, 12.31, 0.41],
  [261, -1123.1, -1131.42, 1591.9, 11.7, 0.34],
  [257, -1131.42, -1138.34, 1592.28, 7.87, 0.44],
  [253, -1138.34, -1146.63, 1592.38, 9.02, 0.21],
  [247, -1146.63, -1161.6, 1592.64, 9.54, 0.56],
  [245, -1161.6, -1169.3, 1592.53, 10.25, 0.42],
  [243, -1169.3, -1177.23, 1592.9, 10.7, 0.43],
  [241, -1177.23, -1183.4, 1593.03, 16.73, 0.34],
  [239, -1183.4, -1192.1, 1593.27, 11.58, 0.46],
  [237, -1192.1, -1201.48, 1593.6, 12.11, 0.33],
  [235, -1201.48, -1241.82, 1594.08, 22.74, 0.57],
  [221, -1261.78, -1275.9, 1593.94, 10.99, 0.39],
  [211, -1275.9, -1302.23, 1594.06, 24.03, 0.58],
  [207, -1302.23, -1314.96, 1594.41, 41.51, 0.3],
  [205, -1314.96, -1327.86, 1594.33, 19.31, 0.32],
  [199, -1327.86, -1339.13, 1594.09, 11.1, 0.46],
  [197, -1339.13, -1353.04, 1594.09, 16.09, 0.36],
  [195, -1353.04, -1372.81, 1594.75, 35.97, 0.32],
  [189, -1372.81, -1383.97, 1595.9, 32.69, 0.28],
];
export const jets = [
  [1596.16, -1039.31],
  [1597.97, -1044.01],
  [1600.92, -1039.31],
  [1602.54, -1044.04],
  [1605.23, -1039.21],
  [1607.02, -1043.88],
  [1609.68, -1039.38],
  [1611.57, -1043.97],
  [1614.36, -1039.16],
  [1615.97, -1043.73],
  [1619.22, -1039.11],
  [1620.61, -1043.84],
  [1623.73, -1039.08],
  [1625.09, -1043.74],
  [1627.82, -1039.36],
  [1629.98, -1043.58],
  [1632.33, -1038.99],
  [1634.34, -1043.27],
  [1637.05, -1039],
  [1639.04, -1043.4],
];
export const masts = [1606, 1621, 1636];
export const canopyPosts = Array.from({ length: 9 }, (_, i) =>
  i === 0 ? [1608.71, -1004.93] : [1606 + 7.75 * i, -1004 - 2.96 * i],
);
export const tenor = [
  [1588.55, -920],
  [1588.55, -972],
  [1589.38, -975.8],
  [1592, -977.78],
  [1594, -978.17],
  [1630, -978.17],
  [1661, -995],
  [1666, -995],
  [1671, -991.6],
  [1671, -920],
];
export const citytv = [
  [1692, -1084],
  [1728, -1084],
  [1727, -1064],
  [1710, -1061],
  [1701, -1050],
  [1699, -1046],
  [1695, -1045],
  [1692, -1046],
];
// The podium lines do not include the projecting piers and glazing at
// the Shuter corners. Keep the recessed bays between the actual feet open.
function projectingBases(){
  const list=[];
  for(const [id,top,b,x] of shops){
    if(id===235){
      // redStore() on Yonge and Shuter, including the limestone plinth.
      for(let i=0;i<8;i++){
        const y=top-(top-b)*i/8;
        list.push(rect(x-.185,y-.35,x+.73,y+.31));
      }
      for(let i=0;i<7;i++){
        const u=x+(1630-x)*i/7;
        list.push(rect(u-.31,b-.295,u+.35,b+.62));
      }
    }
    if(id===221){
      // North glazing, curtain() at elevation(1630, top+.19, 2).
      list.push(rect(1614,top,1630,top+.15));
      for(let j=0;j<=8;j++){
        const u=1630-2*j;
        list.push(rect(u-.054,top,u+.054,top+.266));
      }
    }
    if(id===189){
      // Elgin ticket entrance. Keep the eight central leaves clear.
      for(const y of [top-.713,b+.713]){
        list.push(rect(x-.38,y-.72,x+.14,y+.72));
        for(const u of [y-.53,y+.53])list.push(rect(x-.504,u-.167,x,u+.167));
      }
    }
  }
  // 2 Queen East has two independent colonnades at street level.
  for(const off of [.36,.83]){
    for(let i=0;i<6;i++){
      const x=1596+i*33.28/6+off;
      list.push(rect(x-.27,-1434.35,x+.29,-1433.60));
    }
    for(let i=0;i<3;i++){
      const y=-1415.61-i*18.38/3-off;
      list.push(rect(1595.65,y-.29,1596.4,y+.27));
    }
  }
  return list;
}
export const rings = [
  ...projectingBases(),
  rect(1691, -1015.4, 1726, -986.4),
  rect(1693, -986.35, 1724, -938),
  citytv,
  rect(1462, -980, 1566.4, -920),
  rect(1566.4, -977.1, 1568.27, -948.4),
  tenor,
  // Lower tower frontage, clear of the public cross-aisle.
  [
    [1528.85, -1177],
    [1572.15, -1177],
    [1572.15, -1191.77],
    [1570.749, -1191.77],
    [1570.749, -1211.46],
    [1572.15, -1211.46],
    [1572.15, -1224.89],
    [1573.06, -1240.96],
    // Shuter vehicle portal. Give the legacy elevation a true reveal:
    // gate arms, reader and sills are handled by east/tower-steps.
    [1573.08453,-1242.65142],
    [1557.09621,-1242.88328],
    [1557.26717,-1254.67205],
    [1573.25549,-1254.44018],
    [1573.28, -1256.13],
    [1573.69, -1290.32],
    [1573.813, -1296.61],
    [1533.08, -1296.61],
    [1533.08, -1237.4],
    [1528.85, -1237.4],
  ],
  [
    [1533.08, -1308.31],
    [1574.072, -1308.31],
    [1574.12, -1310.56],
    [1574.84, -1360.89],
    [1575.6, -1403.01],
    [1575.6, -1430],
    [1571.6, -1434],
    [1533.08, -1434],
  ],
  rect(1596, -1434, 1673, -1384),
  rect(1597, -1518, 1656, -1453.8),
  rect(1478, -1520, 1577, -1466.2),
  rect(1478, -1466.2, 1514.8, -1453.7),
  rect(1520.3, -1466.2, 1577, -1453.7),
  ...shops.map(([, top, b, x]) => rect(x, b, 1630, top)),
  rect(1630, -1167, 1673, -1111),
  rect(1630, -1384, 1675, -1324),
  rect(1637, -1309, 1674, -1261),
  rect(1636, -1085, 1673, -1067),
  rect(1636, -1198, 1671, -1173),
  rect(1637, -1242, 1674, -1207),
  rect(1401, -1519, 1478, -1454),
  rect(1610.5, -1008, 1628, -998.64),
  // South-facing stairwell. The first flight is open down to the turn.
  rect(1602.28, -1007.89, 1602.61, -1003.44),
  rect(1607.48, -1007.89, 1607.84, -1003.44),
  rect(1604.9, -1008.15, 1605.12, -1003.44),
  rect(1602.3, -1004.28, 1607.8, -1003.41),
  rect(1599, -1052.1, 1602, -1049.8),
  rect(1645.7, -1047.9, 1666, -1034.7),
  rect(1641, -1053.5, 1647.8, -1048),
  ...[...canopyPosts, ...masts.map((x) => [x, -1049]), [1594.4, -1008], [1596, -1008], [1597, -1008]].map(([x, y]) =>
    rect(x - 0.26, y - 0.26, x + 0.26, y + 0.26),
  ),
  ...masts.map((x) => rect(x - 2.8, -1050.3, x + 2.8, -1049.49)),
  rect(1593.39, -1379.43, 1595.09, -1377.35),
];
export const stops = [
  ['唱片霓虹双碟', 'Sam the Record Man', 1602, -1028, 0.21, 0.38],
  ['桑科法广场', 'Sankofa Square', 1604.67, -1026.7, 1.41, 0.33],
  ['多伦多都会大学地铁站（原登打士）', 'TMU Station (formerly Dundas)', 1586.16, -1000.64, 2.05, 0.38],
  ['伊顿中心北门', 'CF Toronto Eaton Centre • Dundas', 1587.93, -1004.62, -2.77, 0.266],
  ['央街剧院入口', 'CAA Ed Mirvish Theatre', 1572.32, -1127.16, 0.392, 0.267],
  ['舒特街与伊顿中心', 'Shuter Street at Eaton Centre', 1590.91, -1243.07, -3, 0.26],
  ['梅西塔与旧银行', 'Massey Tower and Bank of Toronto', 1575.89, -1343.85, 0.433, 0.373],
  ['埃尔金与冬季花园剧院', 'Elgin and Winter Garden Theatre', 1580.62, -1378.6, 0, 0.253],
  ['央街与皇后街', 'Yonge and Queen', 1595.21, -1431.77, 3.1, 0.389],
];
// Brown + Storey's bowed slab. Ramp back to the public walk at both ends.
// Eight equal treads interpolate to the south lane. Kiosks remain closed.
export const edge = (x) => -1010 - Math.max(0, x - 1606) * 0.37;
export function crest(x) {
  return 0.211 + 1.5 * Math.max(0, 1 - ((x - 1630) / 40) ** 2);
}
export function floor(x, y) {
  return (
    0.211 +
    (crest(x) - 0.211) *
      Math.min(1, Math.max(0, (edge(x) - y) / 9)) *
      Math.min(1, Math.max(0, Math.ceil((y + 1054) / 0.39) / 8))
  );
}
export const stair = [1602.48, 1607.61, -1007.87, -1003.59];
export const stairZ = (k) => 0.19 - 0.156 * Math.min(11, Math.max(0, k));
export function level(x, y) {
  if (x >= stair[0] && x <= stair[1] && y >= stair[2] && y <= stair[3])
    return stairZ(1 + Math.floor((y - stair[2]) / 0.308));
  if (x >= 1590 && x <= 1670 && y >= -1054 && y <= edge(x)) return floor(x, y);
  return null;
}
