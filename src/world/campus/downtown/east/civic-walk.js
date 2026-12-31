import {
  plaza, square, terrace, concourse, pylon, lower, portico, drum, ramp, rampPoint,
  rampRun, rampLevel, rampLine, circleBed, flag, archer, pool, gallery, galleryStairs,
  deckSlots, posts, liftBridge, hotelBridge, hotelLevel, rental, concession, penthouse, skateWell, sedum,
  stage, backstage, stageTop, stageStairs, northStairs, northBallast, northLanding, northBalcony, northRail, northWall, northRise, hagermanRails, galleryPiers,
  bridgeLevel, underpassStairs, holes, signBounds, pathHall,
} from './civic-plan.js';
import { footprints } from './plans-2025.js';
import { within, ring, inside, beside, closeTo, tread, onFlight, flightBlock } from './navigation.js';
import { civicPlanting, crown, flags, lowerSeats, bubblers, info, bikeRacks, bins } from './sites.js';
import { benches, lawns } from './osm-civic.js';
import {inset,disk} from './lines.js';
const lowLawns=[198501629,198501630,198502996,198502999,198503000].map(key=>{
  const p=lawns[key];return [p,inset(p,.037,true),inset(p,-.057,true)];
});
const treeStones=civicPlanting.filter(([u,t])=>u>=1212&&u<=1279&&t<=-1403).map(([u,t])=>{
  const p=disk(u,t,.831,23);
  return [u,t,inset(p,.017,true),inset(p,-.074,true)];
});
// The retaining edges are offset 37 and 57 mm on opposite sides of
// each polyline. Preserve the bisectors at concave and acute corners.
function lawnGrade(x,y) {
  if(x<1209.302||y<-1424.32||(y>-1399&&x<1321.106))return;
  for(const [p,a,b]of lowLawns)
    if(inside(x,y,a)!==inside(x,y,b))return plaza+.141;
  if(x>1210.99&&x<1280.03&&y< -1401.9)
    for(const [u,t,a,b]of treeStones)
      if(Math.abs(x-u)<.929&&Math.abs(y-t)<.929&&inside(x,y,b))
        return plaza+(inside(x,y,a)?.12:.138);
  for(const [p]of lowLawns)if(inside(x,y,p))return plaza+.096;
}
const steps=[...galleryStairs,...northStairs,...stageStairs,...underpassStairs];
const stageBench=stageStairs[1].slice();
stageBench[3]=stageBench[3]/2;
export const civicSolids=[ring(pool),ring(signBounds)];
export const civicStops=[
  ['多伦多市政厅 · 正门','Toronto City Hall · main entrance',1254.12,-1289.17,66,8],
  ['内森·菲利普斯广场 · 倒影池','Nathan Phillips Square · reflecting pool',1240.03,-1391.09,85,8],
  ['市政厅 · 弧形坡道','City Hall · ceremonial ramp',1306.91,-1351.13,91,6],
  ['内森·菲利普斯广场 · 舞台','Nathan Phillips Square · theatre',1232.12,-1321.31,157,7],
];
const towerHulls=[footprints[142184],footprints[142185]];
const chairs=Object.entries(benches).filter(([k])=>k.startsWith('304975')).map(([,v])=>v);
function inNorth(x,y) {
  return y> -1143.22 && x>1202.6 && x<1213.26 && inside(x,y,northBalcony);
}
function plazaRim(x,y) {
  return x>=1147.98&&x<=1325.08&&y>=-1433.33&&y<=-1162.97&&inside(x,y,square);
}
function approach(x,y,z) {
  if(x<1275.9||x>1311.72||y<ramp.start-.009||y>-1274.79)return;
  const [a,d]=rampPoint(x,y);
  if(a<-.008||a>rampRun+.801||Math.abs(d)>ramp.width*.5)return;
  const h=rampLevel(a);
  if(Math.abs(h-z)<.723)return h;
}
function under(x,y,z) {
  if(z< -1.4&&within(x,y,...pathHall,.019))return underpassStairs[0][4];
  for(let i=0;i<holes.length;i++){
    const [l,b,r,t]=holes[i];
    if(!within(x,y,l,b,r,t))continue;
    if(i===0&&x<1220.266&&z> -1.67)return plaza;
    const stair=underpassStairs[i],p=tread(x,y,stair,.073);
    if(p)return p[0];
    if(i===0 && x>1228.35 || i>0 && y>t-.054)return plaza;
    return stair[4];
  }
}
export function civicGrade(x,y,previous) {
  if(!within(x,y,1147.96,-1458.31,1325.11,-1071.65))return;
  const z=Number.isFinite(previous)?previous:plaza;
  if(y< -1289&&x>1207.9){
    const h=under(x,y,z);
    if(h!==undefined)return h;
  }
  if(within(x,y,1203.239,-1319.154,1207.822,-1308.901)){
    const h=onFlight(x,y,stageBench,z);
    if(h!==undefined)return h;
  }
  for(const stair of steps){
    if(stair[4]<0)continue;
    const h=onFlight(x,y,stair,z);
    if(h!==undefined)return h;
  }
  const h=approach(x,y,z);
  if(h!==undefined)return h;
  if(z>4.226&&y> -1166.444&&x<1217.81&&x>1205.27) {
    if(inside(x,y,northBallast[0]))return northRise(y);
    if(inside(x,y,northBallast[1])||inNorth(x,y))return bridgeLevel;
  }
  if(z>5.59){
    if(y<-1423.91&&inside(x,y,hotelBridge))return hotelLevel;
    if(y> -1304&&inside(x,y,pylon))return terrace;
    if(inside(x,y,northBallast[2]))return northLanding[2];
  }
  if(z>3.42 && !within(x,y,...skateWell) && (inside(x,y,liftBridge)||inside(x,y,gallery)))return concourse;
  if(z>.98 && inside(x,y,stage))return stageTop;
  if(plazaRim(x,y))return lawnGrade(x,y)??plaza;
}
function podiumRail(x,y) {
  if(within(x,y,1275.74,-1284.47,1277.94,-1275.87) ||
     within(x,y,1310.48,-1256.95,1312.73,-1255.96) ||
     within(x,y,1196.74,-1248.49,1197.86,-1245.13) ||
     within(x,y,1208.19,-1167.26,1213.38,-1165.78))return false;
  return closeTo(x,y,pylon,.421);
}
function galleryRail(x,y) {
  if(within(x,y,1315.41,-1270.35,1316.75,-1266.93) ||
     within(x,y,1195.48,-1418.46,1198.15,-1417.37) ||
     within(x,y,1202.72,-1320.21,1203.81,-1307.87) ||
     within(x,y,1187.72,-1310.08,1188.77,-1306.35))return false;
  return closeTo(x,y,gallery,.312);
}
function groundObstacle(x,y,old) {
  if(y> -1294.14&&x>1198.61&&x<1310.92&&(inside(x,y,lower)||closeTo(x,y,lower,.384)))return true;
  if(y> -1283)for(const [u,t] of portico)if((x-u)**2+(y-t)**2<.383)return true;
  if(y> -1382.96&&y< -1356&&x>1202&&x<1222){
    for(const p of [rental,concession])if(inside(x,y,p)||closeTo(x,y,p,.21))return true;
  }
  if(within(x,y,1191.63,-1323.71,1203.53,-1307.33)&&(inside(x,y,backstage)||closeTo(x,y,backstage,.21)))return true;
  if(within(x,y,1195.54,-1323.61,1218.75,-1304.37)&&inside(x,y,stage))return true;
  if(y< -1255&&y> -1401)for(const [u,t,across] of posts){
    if(across?within(x,y,u-.451,t-.767,u+.451,t+.767):within(x,y,u-.767,t-.451,u+.767,t+.451))return true;
  }
  if((x-1196.78)**2+(y+1417.53)**2<.284)return true;
  if(within(x,y,1195.33,-1425.43,1198.19,-1424.35)&&Math.abs(x-1196.78)>.409)return true;
  if(y> -1147&&y< -1078&&x>1207&&x<1218)for(const [u,t] of galleryPiers)
    if((x-u)**2+(y-t)**2<.337)return true;
  if(y>-1348&&y< -1274&&x>1276&&x<1312){
    for(const i of [14,21,30]){
      const [u,t,h]=rampLine[i];
      if(h>3.25&&(x-u)**2+(y-t)**2<.346)return true;
    }
  }
  if(within(x,y,1267.34,-1389.07,1286.47,-1349.64)){
    for(const u of [1268.286,1276.771,1285.163]){
      if(within(x,y,u-.934,-1352.94,u+.87,-1349.88)||within(x,y,u-.84,-1388.97,u+1.067,-1385.89))return true;
    }
  }
  if(within(x,y,1216.71,-1288.16,1217.92,-1286.89)||within(x,y,1227.24,-1293.99,1231.78,-1289.81))return true;
  if(within(x,y,1233.57,-1428.54,1290.68,-1427.25))return true;
  for(const [u,t] of civicPlanting)if(Math.abs(x-u)<.411&&(x-u)**2+(y-t)**2<.151)return true;
  for(const [u,t,z,a,w] of lowerSeats) {
    if(Math.abs(x-u)>1.43||Math.abs(y-t)>1.43)continue;
    const vertical=Math.abs(Math.cos(a))<.3;
    if((vertical?Math.abs(x-u):Math.abs(y-t))<.445&&(vertical?Math.abs(y-t):Math.abs(x-u))<w*.5+.14)return true;
  }
  for(const [u,t,a,n] of bikeRacks){
    const dx=Math.abs(x-u),dy=Math.abs(y-t);
    if((a?dx:dy)<.458&&(a?dy:dx)<(n===1?.436:n*.563))return true;
  }
  if(beside(x,y,info[0],info[1],.435,.269))return true;
  for(const [u,t] of [...bubblers,...bins])if((x-u)**2+(y-t)**2<.212)return true;
  return false;
}
function undergroundBlock(x,y,z) {
  if(z< -1.46&&within(x,y,...pathHall,.568)){
    const [l,b,r,t]=pathHall;
    if(y>b-.127)return x<l+.326||x>r-.326||y>t-.734;
    if(x>=l+.344&&x<=r-.345)return false;
  }
  for(let i=0;i<holes.length;i++){
    const [l,b,r,t]=holes[i];
    if(!within(x,y,l,b,r,t,.417))continue;
    if(i===0){
      if(z> -1.46&&x<1220.05)return false;
      if(z> -1.46&&x<1220.43)return true;
      if(x<l+.842||y<b+.31||y>t-.31)return x<r+.077;
      if(z< -1.45&&x<1219.114)return y<b+.384||y>t-.384;
    } else {
      if(y<b+.466||x<l+.341||x>r-.341)return y<t+.171;
      if(z>-.15&&y<b+2.207)return true;
      if(z<-.17&&y<b+2.11)return false;
    }
    return flightBlock(x,y,underpassStairs[i],z);
  }
  return false;
}
export function civicBlocked(x,y,previous) {
  if(!within(x,y,1147.47,-1458.63,1330.77,-1071.39))return false;
  const z=Number.isFinite(previous)?previous:plaza;
  if(y< -1281&&y> -1377&&x>1306)for(const [u,t,name,h] of flags){
    if(u>1314&&u<1317)continue;
    if(Math.abs(z-h)<.5&&(x-u)**2+(y-t)**2<.139)return true;
  }
  if(x>1325.15)return false;
  if(y< -1288&&x>1207.49){
    if(undergroundBlock(x,y,z))return true;
    if(z>-.238&&x>1220.01&&x<1228.58&&y>-1433.47&&y< -1427.34&&(y< -1430.73||y> -1428.26))return true;
  }
  if(z<-0.103)return false;
  if(x>1275.7&&x<1311.93&&y>=ramp.start&&y< -1274.29){
    const [s,d]=rampPoint(x,y);
    if(s>=0&&s<rampRun+.097&&Math.abs(d)<ramp.width*.5+.169){
      const delta=rampLevel(s)-z;
      if(delta<2.953&&delta>-.574){
        if(Math.abs(d)>ramp.width*.5-.465||delta>.46)return true;
      }
    }
  }
  for(const stair of steps){
    if(stair[4]>=0&&flightBlock(x,y,stair,z))return true;
  }
  if(z>4.18&&y> -1166.47&&y< -1073&&x>1204.93&&x<1218.28){
    if(closeTo(x,y,northRail,.478,false)||closeTo(x,y,northWall,.305,false))return true;
    if(hagermanRails.some(([a,b])=>beside(x,y,a,b,.392,.363)))return true;
    if(beside(x,y,northBallast[1][0],northBallast[1][3],.344,.355))return true;
  }
  if(z>5.5){
    if(y< -1424.04&&x>1194.7&&x<1198.87)return x<1195.562||x>1198.021;
    if(inside(x,y,pylon)){
      if(podiumRail(x,y))return true;
      if(Math.hypot(x-drum[0],y-drum[1])<12.51)return true;
      for(const p of towerHulls)if(inside(x,y,p)||closeTo(x,y,p,.25))return true;
      const [u,t,r]=circleBed;
      if(Math.hypot(x-u,y-t)<r+.207)return true;
      for(const [u,t] of chairs)if(Math.abs(x-u)<2.97&&Math.abs(y-t)<.445)return true;
    }
    return false;
  }
  if(z>3.63) {
    if(inside(x,y,gallery)&&galleryRail(x,y))return true;
    if(within(x,y,...penthouse,.377)||within(x,y,...skateWell,.403))return true;
    if(y< -1365.61&&y> -1382.26&&x>1203.14&&x<1217.152&&(inside(x,y,sedum)||closeTo(x,y,sedum,.287)))return true;
  }
  if(z>1.08&&within(x,y,1195.4,-1323.77,1221.64,-1304.24)) {
    if(x<1218.48&&(y< -1322.99||y> -1304.95))return true;
    if(Math.abs(x-1212.43)<3.24&&(y< -1322.18||y> -1305.59))return true;
    return false;
  }
  if(z<1.023){
    // The uphill edge of a stair is walkable. Its solid landing is
    // checked only after the tread has ended.
    for(const stair of [...stageStairs,...northStairs,...galleryStairs]) {
      const h=onFlight(x,y,stair,z);
      if(h!==undefined)return false;
    }
    return groundObstacle(x,y,z);
  }
  return false;
}
