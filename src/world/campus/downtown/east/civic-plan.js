// Shared dimensions in Campus metres. Civil elevations are measured from
// the same datum as Queen Street. No modelling or renderer imports here.
import { footprints } from './plans-2025.js';
export const plaza = .218, terrace = 8.24, concourse = plaza + 4.05;
export const drum = [1254.67,-1224.34];
export const square = [
  [1168.97,-1429.08],[1207.95,-1429.08],[1207.95,-1431.47],[1220.26,-1431.47],[1220.26,-1433.33],[1228.42,-1433.33],[1228.42,-1431.47],[1228.69,-1431.47],[1228.69,-1429.08],[1325.08,-1429.08],[1325.08,-1162.97],[1168.97,-1162.97],
  [1168.97,-1250.98],[1147.98,-1250.98],[1147.98,-1380.12],[1164.8,-1380.12],[1164.8,-1393.25],[1168.97,-1393.25],
];
export const pylon = footprints[142182];
// Glass line below the cantilever. A shallow, three-part vestibule steps
// out on the centre line of the ceremonial hall. The slab is larger.
export const lower = [
  [1199.36,-1262.35],[1238.04,-1271.69],[1242.55,-1271.69],
  [1242.55,-1272.87],[1250.69,-1272.87],[1250.69,-1273.75],
  [1258.81,-1273.75],[1258.81,-1274.52],[1266.99,-1274.52],
  [1266.99,-1272.75],[1276.07,-1272.75],
  [1281.69,-1273.53],[1286.31,-1274.85],[1291.26,-1277.17],
  [1296.1,-1279.94],[1300.3,-1283.38],[1304.39,-1287.56],
  [1308.96,-1293.3],[1308.55,-1253.51],[1310.27,-1253.5],
  [1309.77,-1168.41],[1199.02,-1168.89],
];
export const portico = [
  ...Array.from({length:10},(_,i)=>[1201.59+i*8.07,-1264.05-i*1.936]),
  ...Array.from({length:11},(_,i)=>[1198.41-i*.05,-1256.87+i*8.17]),
  ...Array.from({length:14},(_,i)=>[1201.21+i*8.08,-1167.89+i*.036]),
  ...Array.from({length:11},(_,i)=>[1311.14-i*.057,-1251.73+i*7.83]),
];
// Straight leg and concentric rails of the ceremonial ramp. End slope
// is eased at both landings to avoid a kink at the garden kerb.
export const ramp = {
  x:1270.01, y:-1316.82, start:-1347.68, radius:37.30, angle:1.386, width:8.11,
};
const {x,y,start,radius,angle}=ramp;
const run = y-start+radius*angle;
export function rampLevel(t) {
  const a=Math.min(run,Math.max(0,t)), ease=2.77;
  const travel=a<ease?a*a/(2*ease):a>run-ease?run-ease-(run-a)**2/(2*ease):a-ease/2;
  return plaza+(terrace-plaza)*travel/(run-ease);
}
export const rampLine=[
  ...Array.from({length:13},(_,i)=>[x+radius,start+(y-start)*i/13,rampLevel((y-start)*i/13)]),
  ...Array.from({length:41},(_,i)=>[x+radius*Math.cos(angle*i/40),y+radius*Math.sin(angle*i/40),rampLevel(y-start+radius*angle*i/40)]),
];
export function rampPoint(px,py) {
  const u=px-x,v=py-y;
  if(v<0) return [py-start,u-radius];
  const a=Math.atan2(v,u);
  if(a>angle) return [run+v*Math.cos(angle)-u*Math.sin(angle),v*Math.sin(angle)+u*Math.cos(angle)-radius];
  return [y-start+radius*a,Math.hypot(u,v)-radius];
}
export const rampRun=run;
export const circleBed=[1289.17,-1266.82,6.95];
export const flag=[1217.32,-1287.52];
export const archer=[1229.47,-1291.87];
export const pool=[1236.49,-1384.76,1291.62,-1354.68];
export const arcs=[1268.4,1276.96,1285.51];
// 2026 City Planning multipatch 2935. Strip repeated coincident sheets
// before tracing the top slab. OSM supplies the minor stair positions.
// Corners are adjusted locally to retain the cast-in stair openings.
export const gallery=[
 [1188.10,-1285.38],[1194.20,-1285.36],[1194.28,-1307.65],
 [1203.22,-1307.63],[1203.25,-1320.43],[1194.35,-1320.46],
 [1194.45,-1356.33],[1221.39,-1356.26],[1221.46,-1382.56],[1202.46,-1382.61],
 [1202.40,-1361.11],[1194.47,-1361.13],[1194.59,-1396.05],[1316.53,-1395.62],
 [1316.10,-1273.93],[1316.12,-1259.04],[1322.62,-1259.01],[1323.13,-1402.30],
 [1198.22,-1402.74],[1198.28,-1417.97],[1195.22,-1417.98],[1195.17,-1402.75],
 [1188.52,-1402.78],
];
export const galleryStairs=[
  [[1193.06,-1346.82],[1193.06,-1337.96],2.12,26,plaza,concourse],
  [[1192.97,-1304.19],[1192.97,-1296.43],2.12,26,plaza,concourse],
  [[1321.32,-1346.91],[1321.32,-1338.22],2.24,26,plaza,concourse],
  [[1207.47,-1397.41],[1217.84,-1397.41],2.16,26,plaza,concourse],
  [[1303.77,-1396.97],[1295.6,-1396.97],2.16,26,plaza,concourse],
  [[1311.94,-1281.12],[1311.72,-1270.38],2.92,26,plaza,concourse],
  [[1311.70,-1266.89],[1311.62,-1256.47],2.92,25,concourse,terrace],
  [[1196.75,-1417.96],[1196.78,-1424.09],2.85,20,concourse,plaza+7.8],
];
export const deckSlots=galleryStairs.slice(0,5).map(([[x,y],[X,Y],w])=>{
  const u=x===X?w*.5+.006:0, t=y===Y?w*.5+.006:0;
  const l=Math.min(x,X)-u,r=Math.max(x,X)+u,b=Math.min(y,Y)-t,h=Math.max(y,Y)+t;
  return [[l,b],[r,b],[r,h],[l,h]];
});
export const posts=[
  ...Array.from({length:14},(_,i)=>[1191.069+i*.023,-1288.37-i*8.534,0]),
  ...Array.from({length:15},(_,i)=>[1199.901+i*8.535,-1399.287+i*.023,1]),
  ...Array.from({length:16},(_,i)=>[1319.39-i*.029,-1390.44+i*8.534,0]),
];
export const liftBridge=[[1310.27,-1270.38],[1316.11,-1270.38],[1316.11,-1266.89],[1310.23,-1266.89]];
export const rinkPassage=[1202.4,-1371.37,1221.44,-1365.51];
export const rental=[[1218.83,-1382.56],[1202.46,-1382.61],[1202.43,-1371.41],
 [1214.43,-1371.37],[1214.44,-1373.78],[1217.64,-1373.77],[1217.64,-1375.97],
 [1221.44,-1375.96],[1221.46,-1382.56]];
export const concession=[[1202.4,-1359.51],[1202.39,-1356.31],[1219.59,-1356.26],[1219.61,-1365.46],[1202.41,-1365.51]];
// The original unioned multipatch closed the gap between the two
// kiosks. Independent 2023 returns show pavement below the roof there.
export const skateWell=[1205.818,-1371.393,1214.098,-1366.164];
export const skateSlot=[[skateWell[0],skateWell[1]],[skateWell[2],skateWell[1]],
 [skateWell[2],skateWell[3]],[skateWell[0],skateWell[3]]];
export const penthouse=[1205.23,-1376.90,1216.64,-1371.472];
export const sedum=[ [1203.509,-1365.922],[1205.457,-1365.922],[1205.457,-1371.053],
 [1204.958,-1371.572],[1204.962,-1377.527],[1216.779,-1377.51],
 [1216.783,-1381.876],[1203.55,-1381.905] ];
export const stageTop=plaza+1.4;
export const stage=[[1200.38,-1323.22],[1200.38,-1320.44],[1203.25,-1320.43],
 [1203.22,-1307.63],[1195.74,-1307.65],[1195.73,-1304.71],
 [1218.43,-1304.65],[1218.48,-1323.32],[1200.38,-1323.37]];
export const stageStairs=[
  [[1221.24,-1313.98],[1218.46,-1313.98],18.63,8,plaza,stageTop],
  [[1207.82,-1313.99],[1203.24,-1313.99],12.79,18,stageTop,concourse],
];
export const hotelBridge=[[1195.37,-1458.25],[1195.24,-1424.068],[1198.30,-1424.061],[1198.42,-1458.24]];
export const hotelLevel=plaza+7.8;
// The 2010 city route and the 2025 aerial show an offset pair of
// stairs, with a narrower gallery built against 89 Chestnut. TRCA 2023
// walking surfaces near the north rail and over the lane were about
// 95.77 and 98.19 m. The city grid flattens the road beneath the link.
// Apply its grade correction gradually across the last 14.4 m. There
// is no third flight at the municipal roof in the measured profile.
export const bridgeLevel=4.835, bridgeCrown=7.27;
export const northStairs=[
  [[1215.65,-1131.26],[1215.65,-1142.0625],3.71,28,.215,bridgeLevel],
  [[1211.589,-1146.71],[1211.589,-1152],3.736,15,bridgeLevel,bridgeCrown],
  [[1195.91,-1234.844],[1196.03,-1246.08],1.82,46,plaza,terrace],
];
const chestnut=footprints[142156],poolSide=chestnut.slice(chestnut.findIndex(p=>p[0]===1203.041));
const wallAt=y=>1208.921-(y+1121.238)*.559/25.93;
const cityEnd=x=>-1166.419+(x-1206.456)*.028/7.324;
export const northBallast=[
  [[1208.41,cityEnd(1208.41)],[1213.403,cityEnd(1213.403)],[1213.457,-1152],[1209.721,-1152]],
  [[wallAt(-1146.71),-1146.71],[1217.71,-1146.71],[1217.66,-1142.0625],[wallAt(-1142.0625),-1142.0625]],
  [[1194.99,-1248.47],[1197.39,-1248.47],[1197.41,-1246.07],[1194.99,-1246.07]],
];
export const northLanding=[bridgeCrown,bridgeLevel,terrace];
export const northRise=y=>bridgeCrown+(terrace-bridgeCrown)*Math.max(0,Math.min(1,(-1152-y)/14.401));
export const northRail=[
 [1210.931,-1142.0625],[1210.91,-1141],[1210.65,-1129],[1210.47,-1120],
 [1210.34,-1113],[1210.09,-1101],[1209.9,-1093],[1209.79,-1082],[1209.63,-1075],
 [1209.615,-1074.594],[1205.769,-1074.642],
];
export const northWall=[...poolSide.slice(1,poolSide.findIndex(p=>p[0]===1209.48)),northBallast[1][3]];
export const northBalcony=[...northRail.slice(0,-1),...northWall];
// Audit path along the centre of the narrow stretches. Each kink is
// taken from the east parapet and the surveyed wall on the opposite side.
export const northGallery=[
 [1210.059,-1144.218],[1210.06,-1141],[1209.811,-1129],[1209.64,-1120],
 [1209.389,-1113],[1209.124,-1101],[1208.892,-1095.49],[1208.102,-1093],
 [1208.037,-1083.231],[1207.76,-1075.568],
];
export const galleryPiers=[
 [1210.084,-1145.01],[1216.78,-1145.01],[1210.013,-1135.62],[1209.81,-1125.1],
 [1209.474,-1116.3],[1209.307,-1107.7],[1209.073,-1098.61],[1208.48,-1089.302],[1208.02,-1079.937],
];
export const hagermanRails=[
 [northBallast[0][0],northBallast[0][3]],[northBallast[0][2],northBallast[0][1]],
 [northBallast[1][1],northBallast[1][2]],[[1213.457,-1146.71],northBallast[1][1]],
 [[1210.931,-1142.0625],[1213.795,-1142.0625]],
];
export const underpassStairs=[
  [[1219.11,-1429.52],[1228.40,-1429.52],3.04,25,-3.77,plaza],
  [[1282.10,-1293.84],[1282.01,-1289.16],2.02,13,-1.96,plaza],
  [[1297.51,-1372.91],[1297.5,-1366.19],2.13,20,-3.16,plaza],
];
export const programLevels=[plaza,concourse,terrace];
// Excavations. A short roof covers the west end of each perpendicular
// stairwell. There is no second cap at street level inside the openings.
export const holes=[
  [1208.11,-1431.27,1228.45,-1427.77],
  [1280.79,-1296.17,1283.29,-1289.12],
  [1296.16,-1375.03,1298.83,-1366.17],
];
export const signBounds=[1233.64,-1351.98,1266.62,-1350.13];
export const dryJets=[
  [1268.28,-1330.07],[1276.92,-1321.90],[1268.12,-1338.48],
  [1285.22,-1321.72],[1276.97,-1338.54],[1285.47,-1338.36],
  [1276.66,-1329.94],[1268.35,-1321.39],[1285.20,-1330.07],
];
// The south edge of this envelope follows the City Planning underside,
// not the theatre canopy above. Keep the clear route under the west walk.
export const backstage=[
 [1194.20,-1307.65],[1203.23,-1307.64],[1203.25,-1320.43],[1200.38,-1320.44],
 [1200.38,-1323.37],[1191.885,-1323.396],[1191.86,-1313.85],[1194.20,-1313.84],
];
// OSM w178583109, n13278060634 and n13295755930. Visitor egress from
// Queen reaches the two lower doors. The connecting interiors beyond the
// doors are outside the open-air street scene.
export const pathHall=[1208.11,-1427.77,1210.16,-1417.23];
