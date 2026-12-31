import {faceRing as atriumFace} from './atrium-plan.js';
import { within,inside,closeTo } from './navigation.js';
import { churchGrade,churchBlocked } from './holy-plan.js';
import { galleryTop,housesGrade,housesBlocked,lodgePosts } from './heritage-plan.js';
import { westEnd,terrazzo,mallGrade,mallBlocked,cellar } from './eaton-plan.js';
export const limits=[[1436.01,-1141.65],[1436.01,-1168.47],[1461.2,-1168.47],[1461.2,-1224.12],[1470.75,-1224.12],[1470.75,-1262.3],[1512.09,-1262.3],[1512.09,-1237.4],[1528.85,-1237.4],[1528.85,-1177],[1568.27,-1177],[1568.27,-1163.52],[1504.85,-1163.52],[1504.85,-1105.14],[1464,-1105.14],[1464,-1082.49],[1457.67,-1082.49],[1457.67,-1105.14],[1436.01,-1105.14]];
export const westPodium=[[1424.454,-1119.542],[1431.401,-1126.383],[1433.651,-1126.337],
 [1433.543,-1119.011],[1439.868,-1118.859],[1439.877,-1121.38],[1459.112,-1121.375],
 [1459.112,-1105.153],[1436.346,-1105.322],[1436.389,-1116.473],
 [1431.435,-1116.502],[1431.437,-1119.52]];
export const northWalk=[1457.67,-1105.14,1464,-1082.49];
export const through=[1459.112,-1121.877,1463.997,-1105.14];
export const chapelTerrace=[1493.364,-1157.55,1504.849,-1134.553];
export const landing=[1490.819,-1136.21,1493.417,-1134.559];
export const terraceStep=.308,half=.3775;
export const rails=[
  [[1493.121,-1141.562],[1494.196,-1141.562]],
  [[1493.086,-1150.916],[1494.2,-1150.916]],
  [[1493.084,-1137.549],[1494.202,-1137.549]],
  [[1494.808,-1157.768],[1494.808,-1156.733]],
];
export const square=.218,lowerLip=-1177.302;
export const slopeStart=1492.618;
export const slope=x=>Math.max(0,Math.min(1,(x-slopeStart)/(westEnd-slopeStart)));
export const alongNorth=y=>Math.max(0,Math.min(1,(-1164.25-y)/3.075));
export const rampGrade=(x,y)=>square+(terrazzo-square)*Math.min(slope(x),alongNorth(y));
// OSM n9457194807..11, n12902782420..33, w1025733248. First crown
// omitted at a tower footprint. Heights use high 2023 unclassified
// returns near each trunk. The modest replacement at x1458 is estimated.
export const precinctTrees=[
 [1458.356,-1159.113,7.69,2.06],[1443.821,-1158.556,13.62,3.202],
 [1449.881,-1159.41,13.09,3.599],[1465.485,-1160.739,15.17,3.415],
 [1453.242,-1125.761,13.49,3.1],[1447.143,-1126.203,14.06,3.362],
 [1441.681,-1125.604,13.69,3.22],[1437.752,-1125.483,14.17,3.193],
 [1492.481,-1135.977,14.61,2.766],[1484.86,-1132.369,17.18,3.202],
 [1501.203,-1141.061,17.94,3.439],[1467.716,-1131.078,14.65,2.611],
 [1464.584,-1133.537,13.91,2.682],[1460.602,-1132.499,13.76,3.14],
 [1456.143,-1131.368,13.112,3.105],[1495.277,-1153.537,14.61,2.631],
 [1500.794,-1167.942,13.94,2.791],[1495.461,-1167.68,12.19,2.519],
 [1468.99,-1200.137,11.174,2.781],[1469.221,-1206.932,12.014,2.451],
 [1469.435,-1213.257,10.528,2.456],[1469.71,-1220.341,11.073,2.656],
];
export const whiteStandards=Array.from({length:12},(_,i)=>[1477.282+2.148*i,-1174.871+.024*i]);
export const pots=whiteStandards.map(([x,y])=>[x-.655,y-.379,x+.666,y+.394]);
export const chairs=[[1444.634,-1125.766],[1450.255,-1125.775],[1460.351,-1130.271],[1480.849,-1131.193]];
export const jamesAxis=y=>1472.009+(-1177.322-y)*.013496;
export const cutoff=x=>-1177.322+(x-1472.009)*.012487;
export const precinctStops=[
 ['圣三一教堂 · 西门','Church of the Holy Trinity · west door',1437.364,-1146.925,-90,18],
 ['三一广场 · 旧牧师楼','Old Rectory · Trinity Square',1497.99,-1143.16,0,11],
 ['斯卡丁故居','Scadding House',1492.432,-1168.631,-44,17],
 ['伊顿中心 · 三一广场','Eaton Centre · Trinity Square entrance',1491.859,-1170.113,-90,11],
 ['伊顿中心 · 央街廊道','Eaton Centre · Yonge gallery',1531.579,-1169.625,90,10],
];
const has=(x,y)=>within(x,y,1436.01,-1262.3,1568.27,-1082.49)&&inside(x,y,limits);
function terrace(x,y){
  if(y< -1158||y> -1134.54||x<1490.331)return;
  for(const p of [chapelTerrace,landing])if(within(x,y,...p))return galleryTop;
  for(const [l,b,r,t]of [chapelTerrace,landing])if(within(x,y,l-terraceStep,b-terraceStep,r,t))return half;
}
export function courtGrade(x,y) {
  if(y<=-1163.52&&y>=-1177.33&&x>=slopeStart)return rampGrade(x,y);
  return terrace(x,y)??square;
}
export function precinctGrade(x,y,previous) {
  if(!has(x,y))return;
  return mallGrade(x,y,previous)??housesGrade(x,y)??churchGrade(x,y)??courtGrade(x,y);
}
export function precinctBlocked(x,y,previous) {
  if(x>1415.04&&x<1435.712&&y< -1119.17&&y> -1139.201&&(inside(x,y,atriumFace)||closeTo(x,y,atriumFace,.451)))return true;
  if(x<1420.94||x>1568.69||y< -1262.58||y> -1082.147)return false;
  if(y> -1126.69&&x<1436.217&&(inside(x,y,westPodium)||closeTo(x,y,westPodium,.224)))return true;
  if(y> -1122.398){
    if(y < -1121.946&&x>1458.689&&x<1464.861&&(x<1459.659||x>1463.439))return true;
    if(y> -1105.295&&x>=1421.299&&x<1458.397)return true;
    if(y< -1104.037&&x<1459.412&&x>1458.041)return true;
    if(within(x,y,1436.014,-1122.108,1505.112,-1105.126))return x<through[0]+.553||x>through[2]-.532;
    if(x>=1463.574&&x<1505.361&&y> -1105.25)return true;
  }
  if(x>=1504.652&&x<1505.35&&y>-1163.55&&y<-1105.028)return true;
  if(within(x,y,1502.66,-1165.887,1504.781,-1155.151,.291))return true;
  if(mallBlocked(x,y,previous))return true;
  if(x>westEnd&&y>-1177&&y< -1163.52&&x<1568.267)return false;
  if(y<-1176.511&&x<=1509.649&&x>jamesAxis(y)-.566&&y<cutoff(x)+.457)return true;
  if(y< -1224.173&&x<1470.731)return false;
  if(!has(x,y))return false;
  if(churchBlocked(x,y)||housesBlocked(x,y))return true;
  if(y>-1158.212&&x>1492&&rails.some(p=>closeTo(x,y,p,.31,false)))return true;
  if(y>-1175.626&&y<-1173.694&&x>1476.157&&x<1501.812)return true;
  if(y>-1177.689&&y<-1175.201&&x>1476.157&&x<1501.274)return true;
  if(Math.abs(x-1481.416)<.31&&Math.hypot(x-1481.416,y+1161.521)<.308)return true;
  if(y>-1131.963&&y<-1124.971&&chairs.some(([a,b])=>Math.abs(x-a)<1.223&&Math.abs(y-b)<.656))return true;
  if(precinctTrees.some(([a,b])=>Math.abs(x-a)<.415&&Math.hypot(x-a,y-b)<.417))return true;
  return false;
}

