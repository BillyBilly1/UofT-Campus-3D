// Recessed bays and returns identified by projecting the static cell
// geometry along both street axes. Bounds are rounded out to half metres.
// Values are min XYZ and max XYZ, in Campus metres, grouped by the source
// elevation (a survey id can span several independent setbacks).
//
// These are measurement windows, never render or collision geometry.
// A new opening in the original model stays open at every distance.
// The interval includes both jambs and the sill / head of adjacent panes.
const measured = new Map([
  ["250 Yonge • Bay of offices and meeting rooms", [
    [1566.5,-1188,72.5,1567.5,-1187.5,144.5],
  ]],
  ["391–363 Yonge • Concord Sky construction and retained masonry", [
    [1595.5,-761,65,1603,-755,96],
    [1597.5,-691.5,73.5,1603,-689.5,96],
    [1609.5,-761,65,1617,-689.5,98],
  ]],
  ["423 Yonge • McGill Parkette apartments", [
    [1583.5,-537,14,1584.5,-516.5,58],
  ]],
  ["444 Yonge / College Park, Eaton’s and the Carlu", [
    [1513.5,-414.5,18,1521.5,-413,21],
  ]],
  ["7 Carlton • College Station southeast and The Ellington", [
    [1579.5,-476.5,14,1583.5,-476,16],
  ]],
  ["Annex / 50 Spadina Road · 360449", [
    [91,948,21,92.5,948.5,25],
  ]],
  ["Bahen Centre / photovoltaic arrays, atrium and vents", [
    [355,-315,38,395,-302.5,40],
  ]],
  ["Bloor / side street return 169767", [
    [1732.5,584,58.5,1751,589.5,64.5],
  ]],
  ["Bloor north / 55 Prince Arthur 359580", [
    [599.5,753,18.5,600,755.5,32],
  ]],
  ["Burton Tower / paired rooftop observatories", [
    [336,-160,59.5,343.5,-143,62.5],
  ]],
  ["Donnelly Centre / interrupted glass tower", [
    [760,-338.5,60,774,-325,62.5],
  ]],
  ["Hearst Block / Bay Street return", [
    [1269,-75,38.5,1270,-69.5,43.5],
  ]],
  ["Horizon / Toronto municipal massing", [
    [86,494,44,86.5,496.5,52],
    [100,494,45,110.5,497.5,52.5],
    [208.5,-413.5,10.5,215.5,-409.5,29.5],
  ]],
  ["Leslie Dan / hanging classrooms and five-storey glazed hall", [
    [830,-378,8.5,831,-377.5,20.5],
    [871.5,-378,8.5,872.5,-377,20.5],
  ]],
  ["Mowat Block / tall slab and setback plant", [
    [1270.5,-99,44,1275,-98.5,46.5],
    [1289,-99,44,1294,-98,46.5],
    [1319,-116,42,1320,-111,46.5],
  ]],
  ["Queen West • 180 Federal Court and Mackenzie", [
    [886,-1410.5,10.5,894.5,-1410,12],
    [889.5,-1431,9.5,894.5,-1430,12],
  ]],
  ["Queen West • 219 to 231 • retail and apartments", [
    [846.5,-1483.5,16,847.5,-1462.5,17],
    [846.5,-1483.5,40.5,851.5,-1483,42],
    [847.5,-1483.5,22,848,-1462,23],
  ]],
  ["U Condominiums / glass towers above St Mary and Bay", [
    [1231,324.5,14,1232.5,331.5,139],
    [1231,325.5,116,1233,348,139],
    [1234.5,314.5,15,1253.5,316.5,139],
  ]],
  ["Yonge / Alexander St / City Park Co-op 2 • 170730-193", [
    [1754.5,-282,39.5,1761.5,-269,45],
  ]],
  ["Yonge / Asquith Ave / Asquith Park • 176391-195", [
    [1709.5,768.5,41.5,1719.5,775.5,43],
  ]],
  ["Yonge / Asquith Ave / Asquith Park • 176391-196", [
    [1750.5,768,41.5,1763,774.5,43],
  ]],
  ["Yonge / Asquith Ave / Asquith Park • 176395-172", [
    [1725,766.5,42,1736.5,775,49],
  ]],
  ["Yonge / Carlton St / Encore at The Met Condos • 173578-61", [
    [1684.5,-480.5,84.5,1689,-451.5,94],
  ]],
  ["Yonge / Carlton St / Holiday Inn • 170753-117", [
    [1727.5,-413.5,63,1732.5,-406.5,67.5],
  ]],
  ["Yonge / Carlton St / Holiday Inn • 170754-130", [
    [1710.5,-424,41.5,1721.5,-405.5,61],
  ]],
  ["Yonge / Carlton St / Lexington Condominiums • 172212-155", [
    [1779.5,-473,10,1810,-471,11],
  ]],
  ["Yonge / Carlton St / The Maples South • 170756-169", [
    [1685,-420.5,42.5,1692.5,-411.5,51],
  ]],
  ["Yonge / Carlton St / The Maples South • 170775-166", [
    [1686.5,-412,42,1689.5,-409,50],
  ]],
  ["Yonge / Carlton St / Toronto Hydro • 170743-285", [
    [1622,-408,8.5,1630,-398,27],
  ]],
  ["Yonge / Charles St E / Casa II • 170117-9", [
    [1729.5,483.5,186,1731,488.5,187.5],
  ]],
  ["Yonge / Charles St E / Chaz • 171479-11", [
    [1717,410,151,1734,421.5,153],
  ]],
  ["Yonge / Charles St E / lintel • 171141-415", [
    [1707,455.5,9.5,1709.5,459,14],
  ]],
  ["Yonge / Charles St E / tower • 171138-175", [
    [1707,469.5,13,1709.5,476.5,48.5],
  ]],
  ["Yonge / Charles St E / tower • 171145-38", [
    [1703,477,49,1708,509,117],
  ]],
  ["Yonge / Church St / Twenty Collier • 177488-259", [
    [1596.5,884,24,1597.5,887.5,31.5],
    [1599.5,888,27.5,1604.5,890,32],
    [1606.5,890,8.5,1607.5,890.5,31.5],
  ]],
  ["Yonge / Church St / flats • 176387-190", [
    [1711,866.5,42.5,1740.5,883,46],
  ]],
  ["Yonge / Church St / flats • 176389-212", [
    [1720.5,858,36,1721.5,859.5,40.5],
    [1730,858,8.5,1734.5,859,41],
  ]],
  ["Yonge / College St / office • 141862-36", [
    [1435,-448,119,1435.5,-437.5,120],
  ]],
  ["Yonge / Cumberland St / tower • 360305-25", [
    [1396,773.5,134.5,1399.5,779.5,141.5],
  ]],
  ["Yonge / Davenport Rd / 40 Scollard • 359435-202", [
    [1419.5,931.5,9,1426.5,940,42.5],
  ]],
  ["Yonge / Davenport Rd / flats • 359418-236", [
    [1352.5,976.5,28.5,1357,983.5,36],
  ]],
  ["Yonge / Dundas St W / Atrium • 142136-226", [
    [1418.5,-932,10,1433,-927,39],
    [1419,-967.5,10,1420.5,-963.5,37.5],
  ]],
  ["Yonge / Dundas St W / Marriott • 142206-134", [
    [1420.5,-1118,53,1436.5,-1106.5,60],
    [1421,-1120.5,53,1428,-1112.5,60],
  ]],
  ["Yonge / Dundonald St / flats • 170398-138", [
    [1668.5,92,56.5,1677.5,97.5,58.5],
  ]],
  ["Yonge / Dundonald St / flats • 170407-125", [
    [1669.5,86,64,1678,92.5,65],
  ]],
  ["Yonge / Dundonald St / masonry • 169801-332", [
    [1690.5,72,11,1691.5,73.5,19.5],
  ]],
  ["Yonge / Dundonald St / masonry • 170404-323", [
    [1686.5,73.5,11,1687.5,75.5,20],
  ]],
  ["Yonge / Edward St / flats • 142151-107", [
    [1369.5,-888.5,10.5,1374.5,-886,73.5],
  ]],
  ["Yonge / Edward St / flats • 142151-109", [
    [1394.5,-891.5,16.5,1427.5,-889,74],
  ]],
  ["Yonge / Edward St / flats • 142155-87", [
    [1386.5,-887.5,73.5,1418,-875.5,81.5],
  ]],
  ["Yonge / Elm St / International Business University • 142119-56", [
    [1437.5,-764.5,95.5,1438,-760,96],
  ]],
  ["Yonge / Elm St / International Business University • 142120-50", [
    [1413,-776.5,96,1419.5,-770.5,100],
    [1413,-754,96,1419.5,-747.5,100],
    [1428.5,-765.5,96,1434,-747,101],
  ]],
  ["Yonge / Elm St / flats • 142529-147", [
    [1447,-838.5,39,1449,-836.5,56.5],
  ]],
  ["Yonge / Frichot Ave / flats • 359189-281", [
    [1380.5,1185.5,22,1386,1190,27.5],
  ]],
  ["Yonge / Gerrard St E / tower • 173523-66", [
    [1729,-643.5,91,1739.5,-643,92],
    [1729,-619,91,1739,-618.5,92],
  ]],
  ["Yonge / Gerrard St E / tower • 173525-60", [
    [1727.5,-633,92,1738,-623.5,95],
  ]],
  ["Yonge / Gerrard St W / The Livmore • 141887-26", [
    [1358,-683,85,1362,-681.5,137],
  ]],
  ["Yonge / Gerrard St W / The Livmore • 141889-27", [
    [1396,-682.5,84,1397.5,-681.5,138],
  ]],
  ["Yonge / Grenville St / Toronto Police Headquarters • 139535-143", [
    [1361,-347,48,1370,-333.5,58],
  ]],
  ["Yonge / Grenville St / Toronto Police Headquarters • 139538-222", [
    [1395,-357.5,37.5,1406,-333,40],
  ]],
  ["Yonge / Grenville St / Toronto Police Headquarters • 139565-184", [
    [1389.5,-357,38.5,1393.5,-346.5,49],
    [1395,-347.5,38.5,1405.5,-338,48],
  ]],
  ["Yonge / Hayden St / flats • 171131-173", [
    [1665.5,511,12.5,1710.5,515,49],
    [1708,503,13,1710,504,48.5],
  ]],
  ["Yonge / Hayden St / flats • 171147-158", [
    [1666.5,504,48.5,1670.5,506,52],
    [1667,507.5,48.5,1671.5,509,53],
  ]],
  ["Yonge / Isabella St / 33 Isabella Street • 170363-94", [
    [1709.5,275.5,74.5,1726.5,281.5,79],
  ]],
  ["Yonge / Isabella St / Isabella Apartments • 170319-245", [
    [1748.5,337.5,29.5,1759,345.5,34],
  ]],
  ["Yonge / Isabella St / Isabella Apartments • 170320-249", [
    [1751,345.5,29.5,1759.5,352.5,33],
  ]],
  ["Yonge / Maitland St / Village Green 3 • 171326-150", [
    [1760.5,-147.5,52,1770,-140,56.5],
  ]],
  ["Yonge / Queen St E / Queen Victoria Building • 362293-157", [
    [1702,-1476.5,49.5,1708,-1468,53],
  ]],
  ["Yonge / Queen St E / flats • 172868-99", [
    [1720.5,-1411,50.5,1721,-1410.5,72],
  ]],
  ["Yonge / Queen St E / flats • 172871-112", [
    [1696,-1376,71.5,1704.5,-1375.5,72],
  ]],
  ["Yonge / Queen St E / flats • 172872-85", [
    [1703.5,-1388.5,77.5,1718,-1375.5,81],
  ]],
  ["Yonge / Queen St E / flats • 172874-97", [
    [1697,-1388.5,72,1704.5,-1384,78],
    [1705,-1401.5,75,1716,-1398.5,78],
  ]],
  ["Yonge / Queen St E / flats • 172875-102", [
    [1706.5,-1404.5,71.5,1715,-1401.5,77],
    [1714.5,-1411,50.5,1716,-1408.5,74],
    [1714.5,-1404,50,1715,-1401.5,68.5],
  ]],
  ["Yonge / Scollard St / Four Seasons • 360632-233", [
    [1386.5,901.5,26.5,1392,902.5,28.5],
  ]],
  ["Yonge / Shuter St / flats • 172876-141", [
    [1743.5,-1312.5,57.5,1756.5,-1306,59.5],
  ]],
  ["Yonge / St Joseph St / flats • 137701-232", [
    [1454.5,102,14.5,1457.5,132,37],
  ]],
  ["Yonge / St Joseph St / masonry • 139420-356", [
    [1516.5,109,8.5,1524.5,131,17],
  ]],
  ["Yonge / St Joseph St / masonry • 139421-317", [
    [1489,111,17.5,1492.5,114.5,22],
  ]],
  ["Yonge / Wellesley St E / 50 at Wellesley Station • 171321-40", [
    [1744,25,10,1744.5,26.5,17.5],
  ]],
  ["Yonge / Wellesley St E / flats • 170418-367", [
    [1717.5,24.5,8.5,1719,26.5,16.5],
  ]],
  ["Yonge / Wellesley St E / tower • 170422-39", [
    [1694,42,109,1711.5,48,117],
  ]],
  ["Yonge / Wellesley St E / tower • 170424-47", [
    [1694.5,51,66.5,1695,54.5,105],
  ]],
  ["Yonge / Wellesley St E / tower • 170425-43", [
    [1694.5,47,108.5,1711.5,52,109.5],
  ]],
  ["Yonge / Wood St / Carlton Court Apartments • 170749-78", [
    [1744.5,-351.5,74.5,1746.5,-349,85],
  ]],
  ["Yonge / Wood St / Carlton Court Apartments • 170772-104", [
    [1710,-356.5,65,1713.5,-346.5,74],
    [1710,-343,66,1713.5,-336.5,74],
  ]],
  ["Yonge / Wood St / City Park Co-op • 170726-194", [
    [1683.5,-296,41,1686.5,-281.5,43],
  ]],
  ["Yonge / Wood St / City Park Co-op • 170727-191", [
    [1680.5,-281,43,1681,-270.5,45],
  ]],
  ["Yonge / Wood St / The Maples North • 170771-96", [
    [1676.5,-355,76,1682,-346.5,79],
  ]],
  ["Yonge / Yorkville Ave / Four Seasons • 360637-3", [
    [1355.5,862,201,1369.5,865.5,208],
  ]],
  ["Yonge / Yorkville Ave / masonry • 360302-283", [
    [1429.5,812,8.5,1431,813,27],
  ]],
  ["Yonge / Yorkville Ave / office • 359482-265", [
    [1341.5,804.5,8.5,1343,814,31],
  ]],
  ["Yonge / Yorkville Ave / tower • 360308-6", [
    [1406.5,770.5,135,1408.5,786.5,147],
    [1409.5,766.5,73,1410,767.5,147],
    [1427,766.5,76,1428.5,779.5,140],
  ]],
  ["一百零三号公寓与花池 · 103 Avenue Road", [
    [951,1084,11,951.5,1093.5,11.5],
    [965.5,1084,10,1011,1105.5,12.5],
  ]],
  ["儿童医院中庭 · SickKids / Elizabeth atrium and clinical links", [
    [1151,-761,46,1158.5,-730,49],
  ]],
  ["八十九号外架 · 89 Avenue construction", [
    [947,1036,34,992.5,1036.5,36],
  ]],
  ["公园公寓层叠露台与裙楼住房 · Wellesley on the Park setbacks and lower suites", [
    [1498,-67.5,18,1505,-49,32],
  ]],
  ["多伦多参考图书馆 · Toronto Reference Library, 789 Yonge", [
    [1566.5,815,8.5,1567,828,10],
  ]],
  ["央街北段 · Yonge 826 / 828 / 830 / 832 / 834 · 360373", [
    [1544,740,8.5,1545,758,10.5],
  ]],
  ["央街北段 · Yonge 869 / 871 / 873 / 877 / 879 / 881 · 176380", [
    [1572,1057,9.5,1596,1058,12],
    [1601,1074,9,1601.5,1076,12],
    [1601,1084,9,1601.5,1090.5,12],
  ]],
  ["惠特尼石塔、雕花窗带与铜顶 · Whitney limestone tower and copper stack hood", [
    [1099.5,-110,38,1101,-105.5,41.5],
    [1099.5,-96.5,35.5,1101,-94.5,41.5],
    [1102.5,-110.5,35.5,1105,-109.5,41.5],
    [1102.5,-92.5,34.5,1105,-90.5,41.5],
    [1107.5,-110,41.5,1111,-109,53.5],
    [1107.5,-93,41.5,1111,-92,53.5],
    [1113.5,-110.5,35.5,1118,-109.5,41.5],
    [1113.5,-92.5,35,1118,-90.5,41.5],
    [1118,-96.5,34.5,1119.5,-94.5,39],
  ]],
  ["杰克曼人文楼与墨丘里餐厅 · Medical Arts Building / 262–270 Bloor", [
    [441.5,646,32.5,442.5,648.5,35],
  ]],
  ["格伦维尔街合作住宅 · Peregrine Co-operative, corner solaria", [
    [1508.5,-298.5,34,1510,-296,46],
  ]],
  ["温莎纹章酒店 · Windsor Arms Hotel and Residences", [
    [1148,566.5,10,1148.5,569,15],
  ]],
  ["玛嘉烈公主癌症中心 · Princess Margaret Cancer Centre / 610 & 620 University", [
    [917,-573,50.5,917.5,-564,52.5],
  ]],
  ["皇后西街外侧 136423 · Queen West surrounding block 136423", [
    [96,-1549,8.5,96.5,-1547,36],
  ]],
  ["皇后西街外侧 136466 · Queen West surrounding block 136466", [
    [26.5,-1512.5,16,29,-1512,22],
  ]],
  ["皇后西街外侧 136872 · Queen West surrounding block 136872", [
    [28,-1498,16.5,29,-1497.5,22],
  ]],
  ["约克维尔一三八号施工现场 · 138 Yorkville / March 2026", [
    [1014.5,864,27,1025,865,29],
    [1017.5,842,31,1018,861.5,33],
    [1018,841.5,31,1043,842,33],
    [1018,861,31,1030,861.5,33],
    [1035,835,27,1043,835.5,29],
    [1075,833.5,10,1076,840,11.5],
  ]],
  ["约克维尔村 · 77 and 87 Avenue / Whole Foods Market", [
    [948.5,988.5,10,951.5,1011,12],
    [949,1015.5,9.5,958,1032,13],
  ]],
  ["铜色柱廊 · 155 Avenue Road", [
    [949,1239,16,960.5,1240,18],
  ]],
  ["黑泽尔顿长者公寓 · 111 Avenue Road / Hazelton Place", [
    [960.5,1119,11,961.5,1153.5,12],
    [969,1155.5,11,985.5,1156.5,12],
    [999,1116,11,999.5,1155.5,12],
  ]],
]);

// Independent checks can compare every interval to its authoring group
// after the market origin has been converted into Campus coordinates.
export function* measuredBays() {
  for(const [name,runs] of measured)
    for(const bounds of runs)yield {name,bounds:bounds.slice()};
}

export function exposedBays(name) {
  const runs=measured.get(name);
  if(!runs)return null;
  return (x,y,z,u,v,w,r,s,t)=>{
    const l=Math.min(x,u,r)-.38, a=Math.max(x,u,r)+.38;
    const b=Math.min(y,v,s)-.38, d=Math.max(y,v,s)+.38;
    const low=Math.min(z,w,t)-1.65, top=Math.max(z,w,t)+1.65;
    for(const p of runs)
      if(p[0]<=a && p[3]>=l && p[1]<=d && p[4]>=b && p[2]<=top && p[5]>=low)return true;
    return false;
  };
}
