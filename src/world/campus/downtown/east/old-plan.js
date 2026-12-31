// 60 Queen Street West. Datum for the surrounding sidewalk. Survey
// centre lines are the OSM entrance nodes and the municipal 2025 trace.
// The Queen entrance is set into the masonry behind the triple porch.
import { footprints } from './plans-2025.js';
import { within, inside, closeTo, ring, tread, beside } from './navigation.js';

export const level=.215;
export const clock=[1388.70,-1403.048];
export const round=[1411.83,-1405.065];
export const cenotaph=[1401.105,-1422.229];
export const gateLamps=[[1388.991,-1414.482],[1413.006,-1414.354]];
export const stairLamps=[[1392.496,-1410.047],[1409.426,-1409.829]];
export const western=[1355.844,-1363.412];
export const eastern=[1442.245,-1362.73];
export const northCourt=[[1382.917,-1339.392],[1414.37,-1339.202],[1415.122,-1377.714],[1383.342,-1378.027]];
export const mainDoor=[1400.976,-1403.556];
export const hallOutline=footprints[141973];
export const firstStep=level+.152;
export const midway=level+.911;
export const podium=midway+1.901;
export const flights=[
  [[1400.972,-1417.304],[1400.972,-1415.144],23.097,6,level,midway],
  [[1400.972,-1413.492],[1400.972,-1409.587],15.453,12,midway,podium],
];
export const precinct=[
 [1387.302,-1417.304,1414.642,-1413.492,midway],
 [1392.097,-1413.492,1409.837,-1408.513,podium],
 [1393.811,-1408.513,1408.605,-1403.648,podium],
];
export const openings=[
 [1394.733,1397.481],[1399.207,1402.751],[1404.486,1407.228],
];
export const railX=[[1393.509,1408.415],[1396.747,1405.196]];
export const plinth=[1397.728,-1425.438,1404.483,-1419.025];
export const guards=[
 [1357.69,-1417.214,1387.39,-1416.748],
 [1414.596,-1417.058,1440.35,-1416.596],
];
export const oldStops=[
 ['旧市政厅 · 三拱门','Old City Hall · triple portal',1395.985,-1423.09,74,15],
 ['旧市政厅 · 西侧法院入口','Old City Hall · west courts',1351.276,-1365.93,23,13],
];
export const oldSolids=[ring(plinth),ring([1396.769,-1423.538,1405.459,-1420.238]),
  ring([1399.528,-1431.623,1402.697,-1425.614])];
// Northern lobby and western group vestibule are visible on two
// independent surveys. The short ramps' rise is estimated.
export const albertEntries=[
  {x:1398.59,y:-1319.765,half:2.893,run:-1315.61,landing:-1318.063,rise:.097},
  {x:1373.17,y:-1323.365,half:1.984,run:-1315.547,landing:-1321.276,rise:.346},
];
export function albertSupport(y,p) {
  return level+.013+p.rise*Math.max(0,Math.min(1,(p.run-y)/(p.run-p.landing)));
}
const ports=[...gateLamps,...stairLamps];
export function oldGrade(x,y,previous) {
  if(!within(x,y,1347.4,-1427.21,1450.35,-1313.5))return;
  if(y> -1324.122){
    for(const p of albertEntries){
      if(within(x,y,p.x-p.half,p.y-.58,p.x+p.half,p.run))return albertSupport(y,p);
    }
  }
  if(y< -1403&&x>1386&&x<1416){
    for(const stair of flights){
      const q=tread(x,y,stair,.007);
      if(q)return q[0];
    }
    for(const [l,b,r,t,z] of precinct)if(within(x,y,l,b,r,t))return z;
  }
  if(within(x,y,1354.858,-1366.003,1356.921,-1360.843)||
    within(x,y,1441.58,-1364.344,1443.103,-1360.726))return level+.096;
  if(within(x,y,1382.81,-1378.39,1415.22,-1339.05)&&inside(x,y,northCourt))return level+.079;
  if(within(x,y,1351.207,-1426.941,1445.604,-1318.55))return level;
}
export function oldBlocked(x,y) {
  if(!within(x,y,1352.018,-1431.734,1445.581,-1315.176))return false;
  if(within(x,y,1399.434,-1431.691,1402.781,-1425.328))return true;
  if(y> -1324.29&&y< -1315.15){
    for(const [i,p]of albertEntries.entries()){
      const dx=Math.abs(x-p.x);
      if(y<p.y-.601||y>p.run+.121||dx>p.half+.164)continue;
      if(i&&dx>p.half-.419)return true;
      if(y<p.y+.436){
        if(dx>(i?.832:1.374))return true;
        return y<p.y-.247;
      }
    }
  }
  if(y< -1403.12){
    for(const [u,t] of ports)if((x-u)**2+(y-t)**2<.147)return true;
    for(const p of guards)if(within(x,y,...p,.183))return true;
    for(const [i,row] of railX.entries()){
      const [[,start],[,finish]]=flights[i];
      if(y<start-.476||y>finish+.552)continue;
      for(const u of row)if(Math.abs(u-x)<.281)return true;
    }
    if(within(x,y,1387.013,-1417.422,1414.85,-1413.405)){
      if(x<1389.853||x>1412.098)return true;

    }
    if(within(x,y,1391.921,-1413.58,1410.101,-1408.382)){
      if(x<1393.771||x>1408.162)return true;
    }
    if(within(x,y,1393.62,-1409.822,1408.563,-1403.27)){
      if(y>=-1409.822&&y< -1407.416)for(const [l,r] of openings){
        if(Math.abs(x-(l+.091))<.276||Math.abs(x-(r-.091))<.276)return true;
      }
      if(y> -1404.047)return true;
      if(y> -1409.456)return !openings.some(([l,r])=>x>l+.259&&x<r-.259);
      return x<1394.465||x>1407.986;
    }
    if(x>=1397.623&&x<=1404.612&&y<=-1418.918&&y>=-1425.531)return true;
  }
  if(within(x,y,1354.308,-1367.504,1356.862,-1359.335)){
    const t=Math.abs(y+1363.423);
    if(x<1355.167)return false;
    if(t>2.081)return true;
    if(x>1356.272)return t>1.567||x>1356.375;
    return false;
  }
  if(within(x,y,1441.439,-1363.866,1443.358,-1361.576))return x<1441.814;
  if(inside(x,y,northCourt)&&!closeTo(x,y,northCourt,.247)){
    return [footprints[141974],footprints[141975]].some(p=>inside(x,y,p)||closeTo(x,y,p,.228));
  }
  return inside(x,y,hallOutline)||closeTo(x,y,hallOutline,.321);
}
