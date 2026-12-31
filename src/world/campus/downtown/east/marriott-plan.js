// 525 Bay Street. Campus metres. Retain the service loop and the
// descent behind 141795. The LiDAR is visibly lower there than the
// central forecourt. MP2562 alone has no useable driving surface.
import {inside,closeTo,within} from './navigation.js';
export const parcel=[[1356,-1141.65],[1436.01,-1141.65],[1436.01,-1105.14],
  [1421.65,-1105.14],[1421.65,-1082.46],[1356,-1082.46]];
export const driveHeight=.132,grassHeight=.218,entranceX=1386.014;
export const forecourt=[
  [1356,-1106.355],[1358.854,-1106.474],[1363.747,-1106.857],[1374.426,-1107.007],
  [1376.147,-1109.282],[1377.432,-1110.873],[1393.772,-1110.779],[1396.347,-1108.677],
  [1404.769,-1108.601],[1408.722,-1106.947],[1413.182,-1102.248],
  [1415.71177,-1099.21088],[1405.99715,-1097.67259],[1404.184,-1096.348],
  [1399.116,-1094.694],[1384.375,-1094.724],[1381.724,-1094.064],[1375.981,-1093.969],
  [1374.625,-1095.493],[1373.724,-1096.984],[1356,-1097.204]
];
export const westFace=[
  [1361.769,-1121.554],[1361.791,-1126.648],[1361.24,-1127.14],[1360.66,-1127.84],
  [1360.22,-1128.56],[1359.83,-1129.57],[1359.64,-1130.61],[1359.63,-1131.62],
  [1359.8,-1132.6],[1360.17,-1133.59],[1360.65,-1134.41],[1361.28,-1135.16],
  [1361.83,-1135.65],[1361.85,-1140.75]
];
export const poolEnd=[
  [1414.25,-1140.52],[1414.204,-1137.191],[1422.55,-1137.165],
  [1422.552,-1135.18],[1415.405,-1128.167],[1421.635,-1125.899],
  [1422.245,-1125.259],[1424.454,-1119.542],
  [1431.437,-1119.52],[1431.435,-1116.502],[1436.389,-1116.473],
 [1436.343,-1105.322],[1421.682,-1105.334],[1421.65,-1104.393],
 [1415.07,-1104.428],[1415.133,-1107.289],[1412.217,-1107.34],
 [1412.236,-1108.831],[1410.735,-1108.896],[1410.76,-1110.355],
 [1409.178,-1110.393],[1409.197,-1111.839],[1407.735,-1111.897],
 [1407.759,-1113.372],[1406.227,-1113.418],[1406.241,-1114.89],
 [1404.742,-1114.941],[1404.759,-1116.38],[1403.259,-1116.444],[1403.263,-1121.334]
];
export const hotelBase=[...westFace,...poolEnd];
export const yardTrees=[
 [1356.421,-1090.027,9.84,4.647],[1356.977,-1136.968,7.81,2.63],[1356.68,-1131.775,6.91,2.36],
 [1371.237,-1085.178,12.15,1.918],
 // Canopy centres of the remaining trees in the 2025 orthophoto;
 // these are not surveyed municipal trunk positions.
 [1362.754,-1086.922,10.339,4.571],[1367.64,-1092.606,11.144,4.982],
 [1379.718,-1087.474,9.693,4.388],[1382.947,-1088.082,8.702,4.086]
];
export const drivewayLights=[[1361.17,-1109.299],[1366.054,-1109.333],[1358.791,-1094.612],
 [1366.529,-1091.858],[1377.559,-1091.915],[1402.295,-1094.348],
 [1416.685,-1094.191],[1415.506,-1088.764],[1412.678,-1084.477]];
export const piers=[
 [1359.107,-1112.61,.426],[1367.841,-1112.593,.38],[1376.689,-1112.571,.374],
 [1390.851,-1112.473,.392],[1397.842,-1112.418,.348],[1404.568,-1112.325,.423],
 [1377.093,-1103.234,.278],[1390.587,-1103.204,.271]
];
export const gates=[[1386.419,-1084.86],[1386.393,-1087.142]];
export const shelters=Array.from({length:6},(_,k)=>[1381.822+4.501*k,-1093.941]);
export const standards=[[1357.713,-1086.528],[1357.743,-1088.882],[1357.778,-1091.286]];
export const benches=[[1362.63,-1120.731],[1372.349,-1120.593],[1395.976,-1120.433]];
// The former extra pedestal at x1359.764 has five ground returns but
// no raised top. The long Marriott wall is the only standing sign here.
export const signs=[[1361.831,-1111.38,1367.451,-1110.387],
  [1392.584,-1111.207,1397.946,-1110.411],[1360.705,-1118.981,1361.029,-1116.548]];
export const launch=[[1357.395,-1107.795],[1369.919,-1107.762],[1383.971,-1107.611]];
export const entryRidges=[
 [[1358.553,-1112.055],[1369.943,-1111.961]],[[1370.052,-1111.961],[1376.706,-1111.926]],
 [[1390.956,-1111.882],[1397.86,-1111.84]],[[1397.921,-1111.84],[1404.926,-1111.801]]
];
// Station crossfalls sampled near 9 and 91 percent of the paving
// width. The coefficient of the straight is 0.161624 from 2023
// ground returns. Blend under the canopy at the foot of the ramp.
const bearings=[[-2.142,-2.062],[-2.042,-1.712],[-1.962,-1.452],[-1.842,-1.242],
 [-1.702,-1.092],[-1.552,-.942],[-1.302,-.802],[-1.062,-.672],[-.762,-.502],
 [-.472,-.312],[-.202,-.072],[.138,.168],[.35,.35]];
export const cuts=[];
for(const x of [entranceX,1388.36,1391.91,1395.387,1400.783]){
 const h=.161624*(x-1403.61)-2.36;
 cuts.push([[x,-1088.427,h],[x,-1083.449,h+.024]]);
}
for(let j=0;j<bearings.length;j++){
 const a=j*Math.PI/20,[l,r]=bearings[j];
 cuts.push([[1403.61+2.51*Math.sin(a),-1095.49+7.063*Math.cos(a),l-.218],
    [1403.61+12.725*Math.sin(a),-1095.49+12.041*Math.cos(a),r-.218]]);
}
forecourt[11]=cuts.at(-1)[1].slice(0,2);
forecourt[12]=cuts.at(-1)[0].slice(0,2);
export const rampOutline=[...cuts.map(c=>c[1].slice(0,2)),...cuts.map(c=>c[0].slice(0,2)).reverse()];
export const rampLedges=rampOutline.slice(cuts.length).concat(rampOutline.slice(0,cuts.length));
export const hotelMarks=[
 ['多伦多市中心万豪酒店','Marriott Downtown · 525 Bay',1383.875,-1100.922,180,24],
];
export const portalRoute=[...cuts.map(([a,b])=>[(a[0]+b[0])*.5,(a[1]+b[1])*.5])];
function elevation(x,y,a,b,c){
 const u=b[0]-a[0],w=c[0]-a[0],p=b[1]-a[1],q=c[1]-a[1],det=u*q-p*w;
 const s=((x-a[0])*q-(y-a[1])*w)/det;
 const t=(u*(y-a[1])-p*(x-a[0]))/det;
 if(s<-.0001||t<-.0001||s+t>1.0001)return;
 return a[2]+s*(b[2]-a[2])+t*(c[2]-a[2]);
}
export function rampHeight(x,y){
 if(!within(x,y,1385.97,-1099.318,1416.372,-1083.402))return;
 for(let i=0;i<cuts.length-1;i++){
   const [a,b]=cuts[i],[c,d]=cuts[i+1];
   const h=elevation(x,y,a,b,d)??elevation(x,y,a,d,c);
   if(h!=null)return h;
 }
}
export function marriottGrade(x,y){
 if(!within(x,y,1356,-1141.65,1436.01,-1082.46)||!inside(x,y,parcel))return;
 return rampHeight(x,y)??(inside(x,y,forecourt)?driveHeight:grassHeight);
}
export function marriottBlocked(x,y){
 if(!within(x,y,1355.714,-1141.649,1436.21,-1082.479))return false;
 if(inside(x,y,hotelBase)||closeTo(x,y,hotelBase,.436))return true;
 if(closeTo(x,y,rampLedges,.473,false))return true;
 if(piers.some(([a,b,r],i)=>i===0||i===3||i===5?
    Math.hypot(Math.max(0,Math.abs(x-a)-r),Math.max(0,Math.abs(y-b)-r))<.292:
    Math.hypot(x-a,y-b)<r+.393))return true;
 if(drivewayLights.some(([a,b])=>Math.hypot(x-a,y-b)<.49))return true;
 if(y> -1097.5&&y< -1086&&x>=1380.98&&x<=1404.855){
   if(shelters.some(([a,b])=>Math.abs(x-a)<.443&&(Math.abs(y-b)<.428||Math.abs(y-b-5.173)<.434)))return true;
 }
 if(signs.some((r,i)=>within(x,y,...r,i===2?.561:.427)))return true;
 if(benches.some(([a,b])=>Math.abs(x-a)<1.131&&Math.abs(y-b)<.573))return true;
 if(standards.some(([a,b])=>Math.hypot(x-a,y-b)<.446))return true;
 if(within(x,y,1360.811,-1117.398,1361.721,-1110.982,.397))return true;
 if(gates.some(([a,b])=>Math.hypot(x-a,y-b)<.574))return true;
 return yardTrees.some(([a,b])=>Math.hypot(x-a,y-b)<.639);
}

