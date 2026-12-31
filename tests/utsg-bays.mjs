// First static near-field contacts from independent projections along
// both street axes. Check actual triangles even beyond the flight limit.
// The last field marks exterior approaches with a clear start at 5 and 20 m.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {measuredBays,exposedBays} from '../tools/outline-bays.js';
import {survey} from '../src/world/campus/buildings/axis-medical/survey.js';
import {Box3,Triangle,Vector3} from 'three/webgpu';
import {outlinePacket} from '../tools/skyline-ownership.js';
import {indexedOutline} from '../src/engine/renderer/horizon-data.js';
import {Airspace,Flight,handoff} from '../src/simulation/flight.js';

const stations=[
  [1371.9,-886.32,42,0,-1,1],  // 142151-107
  [1243.9,315.43,71.33,-1,0,1],  // U Condominiums / glass towers above St Mary and Bay
  [1394.62,-890.44,45.33,-1,0,1],  // 142151-109
  [1362.43,-340.27,52.67,-1,0,1],  // 139535-143
  [1362.43,-340.03,53,-1,0,1],  // 139535-143
  [1421.37,938.94,31,0,1,1],  // 359435-202
  [1400.63,-340.95,42.99,0,1,1],  // 139565-184
  [1704.8,507.24,69.67,0,1,1],  // 171145-38
  [1231.93,331.29,71.34,0,-1,1],  // U Condominiums / glass towers above St Mary and Bay
  [1419.96,-928.9,24.34,-1,0,1],  // 142136-226
  [1420.04,-965.5,23.67,-1,0,1],  // 142136-226
  [211.77,-410.01,18.34,0,1,1],  // Horizon / Toronto municipal massing
  [1501.6,-54.53,27.66,0,-1,1],  // 公园公寓层叠露台与裙楼住房 · Wellesley on the Park setbacks and lower suites
  [1665.75,513.07,31,-1,0,1],  // 171131-173
  [1425.04,936.53,26.33,0,1,1],  // 359435-202
  [1622.54,-403.1,24.66,-1,0,1],  // 170743-285
  [1694.66,52.8,71.66,-1,0],  // 170424-47
  [966.47,1036.23,35,0,-1,1],  // 八十九号外架 · 89 Avenue construction
  [1521.67,126.44,12.67,0,1],  // 139420-356
  [1715.46,-422.22,60,0,-1,1],  // 170754-130
  [1612.97,-760.82,71,0,-1],  // Concord Sky construction and retained masonry
  [1455.84,103.19,25.66,0,1],  // 137701-232
  [1030.36,841.99,32,0,-1,1],  // 约克维尔一三八号施工现场 · 138 Yorkville / March 2026
  [1712.61,-415.46,52.99,-1,0],  // 170754-130
  [1715.92,-1409.6,61.67,1,0],  // 172875-102
  [1599.06,-760.82,71,0,-1],  // Concord Sky construction and retained masonry
  [1584.04,1057.62,10.67,0,-1,1],  // 央街北段 · Yonge 869 / 871 / 873 / 877 / 879 / 881 · 176380
  [1500.73,-60.82,21,0,-1,1],  // 公园公寓层叠露台与裙楼住房 · Wellesley on the Park setbacks and lower suites
  [1500.67,-60.84,21,0,-1,1],  // 公园公寓层叠露台与裙楼住房 · Wellesley on the Park setbacks and lower suites
  [1500.63,-60.85,21,0,-1,1],  // 公园公寓层叠露台与裙楼住房 · Wellesley on the Park setbacks and lower suites
  [1760.08,-274.8,42.01,1,0],  // 170730-193
  [1760.08,-275.03,42,1,0],  // 170730-193
  [1500.5,-60.89,21,0,-1,1],  // 公园公寓层叠露台与裙楼住房 · Wellesley on the Park setbacks and lower suites
  [1032.57,841.99,32,0,-1,1],  // 约克维尔一三八号施工现场 · 138 Yorkville / March 2026
  [1726.12,771.94,45.66,-1,0],  // 176395-172
  [1032.93,841.99,32,0,-1,1],  // 约克维尔一三八号施工现场 · 138 Yorkville / March 2026
  [1700.1,-1375.93,71.66,0,1],  // 172871-112
  [1694.67,52.07,71.66,-1,0],  // 170424-47
  [1714.74,-1402.66,59,1,0],  // 172875-102
  [1500.77,-60.81,21,0,-1,1],  // 公园公寓层叠露台与裙楼住房 · Wellesley on the Park setbacks and lower suites
  [1708.76,456.18,11.66,0,-1,1],  // 171141-415
  [1694.81,52.2,71.67,-1,0,1],  // 170424-47
  [1794.63,-471.19,10.34,0,-1],  // 172212-155
  [1694.65,53.2,71.66,-1,0],  // 170424-47
  [951.11,999.33,11,-1,0,1],  // 约克维尔村 · 77 and 87 Avenue / Whole Foods Market
  [1724.76,879.35,44,0,1,1],  // 176387-190
  [1424.7,-1110.13,56.34,0,1,1],  // 142206-134
  [1724.73,879.36,44,0,1,1],  // 176387-190
  [999.42,1135.8,11.67,1,0],  // 黑泽尔顿长者公寓 · 111 Avenue Road / Hazelton Place
  [1749.8,340.93,31.66,-1,0],  // 170319-245
  [1353.75,979.21,32.33,-1,0],  // 359418-236
  [1712.05,875.93,44,-1,0],  // 176387-190
  [1391.63,-354.14,44.33,0,-1,1],  // 139565-184
  [96.2,-1547.5,22.33,1,0,1],  // 皇后西街外侧 136423 · Queen West surrounding block 136423
  [1739.47,873.17,44,1,0],  // 176387-190
  [1712.19,876.17,44,-1,0,1],  // 176387-190
  [1739.39,872.93,44,1,0],  // 176387-190
  [1711.46,-411.91,50.66,0,-1],  // 170754-130
  [981.93,1036.08,35,0,-1],  // 八十九号外架 · 89 Avenue construction
  [1544.6,748.77,9.33,1,0,1],  // 央街北段 · Yonge 826 / 828 / 830 / 832 / 834 · 360373
  [1765.24,-145.91,54,0,-1],  // 171326-150
  [1765.24,-141.55,54,0,1],  // 171326-150
  [965.94,1084.83,11.33,1,0,1],  // 一百零三号公寓与花池 · 103 Avenue Road
  [961.2,1137.47,11.67,-1,0],  // 黑泽尔顿长者公寓 · 111 Avenue Road / Hazelton Place
  [1423.37,-1120.47,56.01,0,-1],  // 142206-134
  [1735.88,770.94,45.66,1,0],  // 176395-172
  [1687.03,74.4,15.33,-1,0,1],  // 170404-323
  [1583.7,-516.86,36,0,-1,1],  // McGill Parkette apartments
  [999.16,1135.66,11.67,1,0],  // 黑泽尔顿长者公寓 · 111 Avenue Road / Hazelton Place
  [961.2,1134.33,11.67,-1,0],  // 黑泽尔顿长者公寓 · 111 Avenue Road / Hazelton Place
  [847.98,-1472.9,22.67,-1,0,1],  // retail and apartments
  [847.05,-1473.07,16.34,-1,0,1],  // retail and apartments
  [1708.7,514.69,40.33,0,1,1],  // 171131-173
  [1023.7,861.32,32,0,1,1],  // 约克维尔一三八号施工现场 · 138 Yorkville / March 2026
  [1710.02,512.74,43.67,1,0],  // 171131-173
  [599.87,754.29,25.33,-1,0,1],  // Bloor north / 55 Prince Arthur 359580
  [1269.91,-72.33,40.67,-1,0,1],  // Hearst Block / Bay Street return
  [766.9,-338.13,60.67,0,-1],  // Donnelly Centre / interrupted glass tower
  [766.9,-325.31,60.67,0,1],  // Donnelly Centre / interrupted glass tower
  [773.29,-331.97,60.67,1,0],  // Donnelly Centre / interrupted glass tower
  [760.51,-331.97,60.67,-1,0],  // Donnelly Centre / interrupted glass tower
  [949.55,1026.66,11.34,-1,0,1],  // 约克维尔村 · 77 and 87 Avenue / Whole Foods Market
  [1719.46,-422.17,60,0,-1,1],  // 170754-130
  [1383.3,1189.36,24.66,0,1,1],  // 359189-281
  [1319.64,-113.46,44,1,0],  // Mowat Block / tall slab and setback plant
  [1447.97,-836.99,48,0,-1,1],  // 142529-147
  [1430,812.44,19,0,1,1],  // 360302-283
  [1429.4,-1108.5,57.67,-1,0,1],  // 142206-134
  [1342.2,813.41,19.67,0,1,1],  // 359482-265
  [86.28,495.1,48,-1,0,1],  // Horizon / Toronto municipal massing
  [1154.73,-760.88,46.66,0,-1],  // 儿童医院中庭 · SickKids / Elizabeth atrium and clinical links
  [1711.83,-350.8,69.67,0,-1,1],  // 170772-104
  [1729.02,-409.74,65.67,-1,0],  // 170753-117
  [1544.34,753.33,9.33,1,0,1],  // 央街北段 · Yonge 826 / 828 / 830 / 832 / 834 · 360373
  [1685.86,-288.9,42,1,0,1],  // 170726-194
  [1680.76,-278.9,44,-1,0,1],  // 170727-191
  [1680.76,-278.87,44,-1,0,1],  // 170727-191
  [1601.25,1087.26,10.66,1,0,1],  // 央街北段 · Yonge 869 / 871 / 873 / 877 / 879 / 881 · 176380
  [954.6,1239.6,17,0,-1,1],  // 铜色柱廊 · 155 Avenue Road
  [1597.17,885.73,29.33,-1,0,1],  // 177488-259
  [954.77,1239.61,17,0,-1,1],  // 铜色柱廊 · 155 Avenue Road
  [1436.22,-1108.84,56.01,1,0],  // 142206-134
  [1515.54,-413.21,19.33,0,1],  // 444 Yonge / College Park, Eaton’s and the Carlu
  [1566.73,821.46,9,-1,0],  // 多伦多参考图书馆 · Toronto Reference Library, 789 Yonge
  [1025.9,861.32,32,0,1,1],  // 约克维尔一三八号施工现场 · 138 Yorkville / March 2026
  [1017.85,860.13,32,-1,0,1],  // 约克维尔一三八号施工现场 · 138 Yorkville / March 2026
  [1733.94,858.4,24.66,1,0],  // 176389-212
  [1019.7,864.36,28,0,1,1],  // 约克维尔一三八号施工现场 · 138 Yorkville / March 2026
  [977.04,1155.77,11.67,0,1,1],  // 黑泽尔顿长者公寓 · 111 Avenue Road / Hazelton Place
  [977,1155.77,11.66,0,1,1],  // 黑泽尔顿长者公寓 · 111 Avenue Road / Hazelton Place
  [1508.93,-296.77,40,0,1],  // 格伦维尔街合作住宅 · Peregrine Co-operative, corner solaria
  [1597.18,885.54,29,-1,0,1],  // 177488-259
  [1711.83,-342.67,70,0,1],  // 170772-104
  [1669.03,508.62,50.33,0,1,1],  // 171147-158
  [917.09,-568.33,51.66,1,0,1],  // 玛嘉烈公主癌症中心 · Princess Margaret Cancer Centre / 610 & 620 University
  [1026.27,861.32,32,0,1,1],  // 约克维尔一三八号施工现场 · 138 Yorkville / March 2026
  [890.1,-1410.26,11.33,0,1],  // 180 Federal Court and Mackenzie
  [1717.73,25.44,12.33,1,0],  // 170418-367
  [1114.9,-91.62,38,0,1,1],  // 惠特尼石塔、雕花窗带与铜顶 · Whitney limestone tower and copper stack hood
  [339.77,-143.48,61,0,1],  // Burton Tower / paired rooftop observatories
  [339.94,-143.46,61.01,0,1],  // Burton Tower / paired rooftop observatories
  [1490.54,113.97,19.66,0,1,1],  // 139421-317
  [892.1,-1430.59,10.66,0,-1],  // 180 Federal Court and Mackenzie
  [27.1,-1512.29,19,0,1,1],  // 皇后西街外侧 136466 · Queen West surrounding block 136466
  [339.44,-159.69,61,0,-1],  // Burton Tower / paired rooftop observatories
  [1709.37,503.37,30.66,0,-1],  // 171131-173
  [341.27,-159.52,61.01,0,-1],  // Burton Tower / paired rooftop observatories
  [1039.03,835.4,28,0,-1,1],  // 约克维尔一三八号施工现场 · 138 Yorkville / March 2026
  [1759.03,-280.51,42,0,-1],  // 170730-193
  [1704.7,-1476.04,51.33,0,-1,1],  // 362293-157
  [1114.9,-110.33,38,0,-1,1],  // 惠特尼石塔、雕花窗带与铜顶 · Whitney limestone tower and copper stack hood
  [1714.75,-1403.16,71.67,1,0],  // 172875-102
  [1731.93,877.2,44,0,1],  // 176387-190
  [872.01,-377.63,14.34,1,0,1],  // Leslie Dan / hanging classrooms and five-storey glazed hall
  [390.1,-308.5,38.67,-1,0,1],  // Bahen Centre / photovoltaic arrays, atrium and vents
  [1756.03,-281.58,41.66,0,-1],  // 170730-193
  [1668.37,505.54,50.33,0,-1,1],  // 171147-158
  [1705.27,-1476.04,51.66,0,-1,1],  // 362293-157
  [1291.63,-98.18,45.34,0,1],  // Mowat Block / tall slab and setback plant
  [1109.23,-109.5,45.34,0,-1],  // 惠特尼石塔、雕花窗带与铜顶 · Whitney limestone tower and copper stack hood
  [1109.23,-92.45,45.34,0,1],  // 惠特尼石塔、雕花窗带与铜顶 · Whitney limestone tower and copper stack hood
  [1389.33,901.77,27.33,0,1,1],  // 360632-233
  [1017.85,850.63,32.66,-1,0,1],  // 约克维尔一三八号施工现场 · 138 Yorkville / March 2026
  [1672.94,96.96,57.66,0,1,1],  // 170398-138
  [1272.77,-98.93,45.34,0,1,1],  // Mowat Block / tall slab and setback plant
  [110.05,495.76,49.67,1,0,1],  // Horizon / Toronto municipal massing
  [1103.57,-91.62,38,0,1,1],  // 惠特尼石塔、雕花窗带与铜顶 · Whitney limestone tower and copper stack hood
  [1732.93,584.77,63.67,1,0],  // Bloor / side street return 169767
  [1075.51,836.96,10.67,1,0],  // 约克维尔一三八号施工现场 · 138 Yorkville / March 2026
  [830.33,-377.99,14.34,0,-1,1],  // Leslie Dan / hanging classrooms and five-storey glazed hall
  [1606.82,890.39,20,1,0,1],  // 177488-259
  [1118.57,-95.3,36.66,1,0,1],  // 惠特尼石塔、雕花窗带与铜顶 · Whitney limestone tower and copper stack hood
  [1103.57,-110.33,38,0,-1,1],  // 惠特尼石塔、雕花窗带与铜顶 · Whitney limestone tower and copper stack hood
  [441.95,647.16,33.66,1,0],  // 杰克曼人文楼与墨丘里餐厅 · Medical Arts Building / 262–270 Bloor
  [1100.18,-108.97,40,-1,0,1],  // 惠特尼石塔、雕花窗带与铜顶 · Whitney limestone tower and copper stack hood
  [1148.2,567.6,12.33,-1,0,1],  // 温莎纹章酒店 · Windsor Arms Hotel and Residences
  [1099.86,-95.3,38,-1,0,1],  // 惠特尼石塔、雕花窗带与铜顶 · Whitney limestone tower and copper stack hood
  [849.7,-1483.2,41,0,-1,1],  // retail and apartments
  [849.87,-1483.2,41,0,-1,1],  // retail and apartments
  [951.18,1088.5,11,-1,0,1],  // 一百零三号公寓与花池 · 103 Avenue Road
  [1581.44,-476.13,15,0,-1,1],  // College Station southeast and The Ellington
  [1744.6,-1309.11,58.66,1,0],  // 172876-141
  [1599.91,889.06,29.66,-1,0],  // 177488-259
  [1721.08,859.07,38.33,-1,0,1],  // 176389-212
  [91.77,948.4,23,0,-1],  // Annex / 50 Spadina Road · 360449
  [1673.9,92.23,64.33,0,1],  // 170407-125
  [1601.11,1074.93,10.66,1,0,1],  // 央街北段 · Yonge 869 / 871 / 873 / 877 / 879 / 881 · 176380
];
// Use the merged market groups: their standalone bounds are in a different datum.
// Changing a group name must not silently discard a set of measured elevations.
const box=b=>new Box3(new Vector3().fromArray(b),new Vector3().fromArray(b,3));
const groups=new Map();
for(const region of ['Campus','Campus-market']){
  for(const {name,bounds} of JSON.parse(readFileSync('.cache/'+region+'-groups.json','utf8'))){
    if(!exposedBays(name))continue;
    if(!groups.has(name))groups.set(name,[]);
    groups.get(name).push(box(bounds));
  }
}
const intervals=[...measuredBays()];
for(const {name,bounds} of intervals){
  const b=box(bounds);
  assert(!b.isEmpty() && groups.get(name)?.some(g=>g.intersectsBox(b)),'orphaned elevation '+name+' '+bounds);
}
const packet=outlinePacket();
const outline=indexedOutline(packet.buffer.slice(packet.byteOffset,packet.byteOffset+packet.byteLength));
const air=new Airspace({campus:true,w:{sim:{boxes:[]}},outline},outline.xyz);
const p=outline.xyz, ids=outline.blocks.indices, tri=new Triangle(),closest=new Vector3();
const bins=new Map(),missing=new Set(), failures=[];
const key=(x,y)=>(x>>4)+65536*(y>>4);
const ranges=new Map(),uncovered=new Map();
for(const {name,bounds} of intervals){
  const b=box(bounds).expandByScalar(.03);
  uncovered.set(b,[name,bounds]);
  for(let x=b.min.x>>4;x<=b.max.x>>4;x++)for(let y=b.min.y>>4;y<=b.max.y>>4;y++){
    const k=x+65536*y;
    if(!ranges.has(k))ranges.set(k,[]);
    ranges.get(k).push(b);
  }
}
// Both elliptical SickKids barrel lights. Probe every facet half way
// through its chord at three depths, independent of the emitted packet.
// A flat ward roof about six metres below the crown must not pass.
const vaults=[];
for(const [x,y,u,v,h] of [[1183.34,-719.23,1183.75,-738.9,42.6],[1183.84,-743.14,1184.24,-762.81,42.4]]){
  const w=Math.hypot(u-x,v-y);
  for(const d of [1,16,31])for(let k=0;k<16;k++){
    const a=k*Math.PI/16,b=(k+1)*Math.PI/16;
    const f=.5+.25*(Math.cos(a)+Math.cos(b));
    vaults.push([x+(u-x)*f+(v-y)*d/w,y+(v-y)*f-(u-x)*d/w,
      h+.654*w*(Math.sin(a)+Math.sin(b))/4]);
  }
}
// Near-mesh centroids of upward skylights whose glass was formerly
// skipped. Include the complete Equinox and College Park arc samples.
const skylights=[
  // 士巴丹拿南段 220至222号 华埠中心南门 · 220–222 Spadina / Chinatown Centre, south entrance
  [120.79,-1209.33,18.566],[118.03,-1206.46,18.566],
  // 士巴丹拿南段 215号 罗伯逊大厦与唱片店 · 215 Spadina / Robertson Building, Sonic Boom and Dark Horse
  [195.837,-1237.877,23.066],[193.773,-1237.073,23.066],
  // Horizon / Toronto municipal massing
  [276.51,-124.354,21.318],[275.866,-126.852,21.098],
  // Simcoe Hall / pediment, fanlight and west wing
  [556.384,-193.067,16.047],[557.852,-187.681,16.047],
  // 皇家索内斯塔酒店 · Royal Sonesta Yorkville
  [743.667,687,27.463],
  // Royal Ontario Museum · 皇家安大略博物馆 / five interlocking crystals and stone galleries
  [859.294,601.53,23.964],[856.891,595.669,23.537],
  // 约克维尔村南楼 · 55 Avenue / Equinox
  [981.37,886.553,12.717],[981.37,895.173,12.717],[985.67,886.553,12.717],
  [985.67,895.173,12.717],[989.97,886.553,12.717],[989.97,895.173,12.717],
  [994.27,886.553,12.717],[994.27,895.173,12.717],[998.57,886.553,12.717],
  [998.57,895.173,12.717],[1002.87,886.553,12.717],[1002.87,895.173,12.717],
  [1007.17,886.553,12.717],[1007.17,895.173,12.717],[1011.47,886.553,12.717],
  [1011.47,895.173,12.717],[981.37,903.793,12.717],[985.67,903.793,12.717],
  [989.97,903.793,12.717],[981.37,912.413,12.717],[985.67,912.413,12.717],
  [989.97,912.413,12.717],[994.27,903.793,12.717],[998.57,903.793,12.717],
  [1002.87,903.793,12.717],[1007.17,903.793,12.717],[994.27,912.413,12.717],
  [998.57,912.413,12.717],[1002.87,912.413,12.717],[1007.17,912.413,12.717],
  [1011.47,903.793,12.717],[1011.47,912.413,12.717],
  // 777 Bay / College Park south terraces • 141852 + 141853, east return of 141845
  [1432.985,-466.527,38.493],[1433.845,-464.183,38.493],[1436.02,-466.527,38.493],
  [1436.88,-464.183,38.493],[1439.055,-466.527,38.493],[1439.915,-464.183,38.493],
  [1442.09,-466.527,38.493],[1442.95,-464.183,38.493],[1445.125,-466.527,38.493],
  [1445.985,-464.183,38.493],[1448.16,-466.527,38.493],[1449.02,-464.183,38.493],
  [1451.195,-466.527,38.493],[1452.055,-464.183,38.493],[1454.23,-466.527,38.493],
  [1455.09,-464.183,38.493],
  // 中央青年会圆厅及四向天窗 · YMCA rotunda and four roof lights
  [1476.927,-156.785,10.8],[1490.186,-167.704,13.827],
];
// Elizabeth service door, recessed 22 cm behind the brick face.
const door=[];
for(const [x,y] of [[1202.11,-720.749],[1201.71,-720.756],[1201.311,-720.762],[1200.911,-720.769]]){
  for(const z of [1,1.38,1.76,2.14])door.push([x,y+.22,z]);
}
const lowWalls=[[1135.81,-687.501,1.77],[1108.48,-796.908,1.77],[1109.401,-779.24,1.77],
  [1075.19,-766.758,1.26],[1098.966,-796.79,1.26]];
for(const [x,y,z] of [...stations,...vaults,...skylights,...door,...lowWalls]){
  const point=new Vector3(x,y,z);
  missing.add(point);
  const k=key(x,y);
  if(!bins.has(k))bins.set(k,[]);
  bins.get(k).push(point);
}
for(let i=0;i<ids.length;i+=3){
  tri.a.fromArray(p,3*ids[i]);
  tri.b.fromArray(p,3*ids[i+1]);
  tri.c.fromArray(p,3*ids[i+2]);
  const {a,b,c}=tri;
  const lx=Math.min(a.x,b.x,c.x)-.21, ly=Math.min(a.y,b.y,c.y)-.21;
  const ux=Math.max(a.x,b.x,c.x)+.21, uy=Math.max(a.y,b.y,c.y)+.21;
  for(let x=lx>>4;x<=ux>>4;x++)for(let y=ly>>4;y<=uy>>4;y++){
    const k=x+65536*y;
    const spans=ranges.get(k);
    if(spans)for(const box of spans)
      if(uncovered.has(box) && box.intersectsTriangle(tri))uncovered.delete(box);
    const probes=bins.get(k);
    if(!probes)continue;
    for(const q of probes){
      if(q.x<lx||q.x>ux||q.y<ly||q.y>uy||!missing.has(q))continue;
      if(tri.closestPointToPoint(q,closest).distanceTo(q)<=.21)missing.delete(q);
    }
  }
}
let checks=0;
for(const [x,y,z,dx,dy,approach] of stations){
  if(!approach)continue;
  for(const distance of [5,20]){
    const a=x+dx*distance,b=y+dy*distance;
    const flight=new Flight(air,{pad:new Vector3(a,b,0),yaw:Math.atan2(-dy,-dx)*180/Math.PI});
    flight.lift(handoff);
    flight.position.set(a,b,z);
    assert(!air.obstruction(flight.position),'start became obstructed '+[a,b,z]);
    for(let k=0;k<Math.ceil(50+(distance-5)*30/24.44);k++){
      flight.update(1/30,257);
      if(flight.warning)break;
    }
    checks++;
    const over=(x-flight.position.x)*dx+(y-flight.position.y)*dy;
    if(over>.3)failures.push([x,y,z,distance,over]);
  }
}
// Do not rely on the pedestrian polygon or on a box at the doorway.
for(const [x,y,z] of door){
  const flight=new Flight(air,{pad:new Vector3(x,y-5.22,0),yaw:90});
  flight.lift(handoff);
  flight.position.set(x,y-5.22,z);
  assert(!air.obstruction(flight.position),'obstructed door approach');
  for(let k=0;k<50&&!flight.warning;k++)flight.update(1/30,257);
  assert.equal(flight.warning,'obstacle');
  assert(flight.position.y<=y+.02,'crossed service door at '+[x,y,z]);
}
// These panes and masonry piers cross the 3.16 m height threshold.
// Approach perpendicular to the measured ground line, allowing 22 cm
// for recessed glass. Include the narrow returns of the metal court.
let lowerChecks=0;
for(const [id,sides] of [['m2290',[1,2,3,4,13,15]],['w8004',[4,5,7,8]]]){
  const ring=survey[id][1];
  for(const side of sides){
    const [x,y]=ring[side], [u,v]=ring[(side+1)%ring.length];
    const length=Math.hypot(u-x,v-y);
    const dx=(v-y)/length,dy=(x-u)/length;
    const along=side===15?1.21:.21;
    const sx=x-along*dy,sy=y+along*dx;
    for(const z of [1.65,2.09,3.04]){
      const start=new Vector3(sx-4*dx,sy-4*dy,z);
      const flight=new Flight(air,{pad:start.clone().setZ(0),yaw:Math.atan2(dy,dx)*180/Math.PI});
      flight.lift(handoff);
      flight.position.copy(start);
      assert(!air.obstruction(start),'obstructed ward approach '+[id,side,z]);
      for(let k=0;k<52&&!flight.warning;k++)flight.update(1/30,257);
      const over=(flight.position.x-sx)*dx+(flight.position.y-sy)*dy;
      if(flight.warning!=='obstacle'||over>.3)failures.push([id,side,z,over]);
      lowerChecks++;
    }
  }
}
assert.equal(lowerChecks,30);
console.log(lowerChecks,'approaches to the Elm wing and metal court');
console.log(door.length,'low flights at the Elizabeth entrance');
assert.deepEqual([...uncovered.values()],[]);
assert.equal(skylights.length,61);
console.log(skylights.length,'upward skylight probes');
console.log(vaults.length,'hospital roof probes');
console.log(intervals.length,'measured sections in',groups.size,'source groups');
assert.equal(checks,202);
assert.deepEqual(failures,[]);
assert.deepEqual([...missing].map(q=>q.toArray()),[]);
console.log(stations.length,'measured elevations,',checks,'flight approaches with no extra collision hulls');
