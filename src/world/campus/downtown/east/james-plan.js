// OSM 964837794 / 791 at shop level. The set-back upper ledge follows
// 142457 instead, including the kink at the westernmost column.
import {patioBlock} from './patio-plan.js';
import {parts} from './south-survey.js';
import {inside,within,closeTo,beside} from './navigation.js';
import {cross,westDoor,westApron,pavement} from './south-plan.js';
export const indigo=parts[964837794].slice(8,17).reverse();
indigo[0]=[1473.546,-1262.3];
export const yoga=[parts[964837791][0],...parts[964837791].slice(9).reverse()];
export const southReturn=parts[964837791].slice(0,10);
export const northInside=[...indigo,[1508.82,-1297.38],[1508.82,-1262.3]];
export const southInside=[...yoga,[1478.995,-1324.584],[1479.43,-1318.704],[1508.82,-1318.704],[1508.82,-1306.624]];
// Two bowed concrete beds are offset, as in the 2025 orthophoto. Keep
// the open diagonal in the centre usable with a 24 cm player radius.
import {petals,patioSurface,patioRail} from './patio-grade.js';
export {petals};
export const seats=[[1477.926,-1292.126],[1477.879,-1296.243],
 [1477.222,-1308.173],[1479.137,-1307.209],[1481.237,-1307.69]];
export const patioLights=[petals[0].at(-1),petals[0][0],petals[1][0],petals[1].at(-1)];
export const pots=[[1486.72,-1310.234],[1485.537,-1311.921],[1483.585,-1313.935]];
export const postBox=[1473.023,-1305.356];
export const channel=[1470.75,-1318.707,1488.687,-1262.3];
export function jamesGrade(x,y,previous){
  if(!within(x,y,...channel)||previous< -2.25)return;
  return patioSurface(x,y);
}
export function jamesBlocked(x,y,previous){
  if(x<1470.32||x>1513.051||y< -1324.894||y> -1261.938)return false;
  if(previous< -2.234)return false;
  if(patioRail(x,y)||patioBlock(x,y,previous))return true;
  if(x>1508.82){
    if(x<1510.542&&(y>=cross[3]-.454&&y< -1293.581||y<=cross[1]+.443&&y> -1310.889))return true;
    if(previous>3.6)return x<1510.452&&y<cross[1]+.354||Math.abs(x-1512.511)<.407&&Math.abs(Math.abs(y+1302.002)-4.622)<.406;
    return x<1510.571&&y>=cross[1]-.174&&y<=cross[3]+.174&&(y<=cross[1]+.423||y>=cross[3]-.417);
  }
  if(inside(x,y,northInside)||inside(x,y,southInside))return true;
  if(closeTo(x,y,indigo,.651,false)||closeTo(x,y,yoga,.649,false))return true;
  if(x>=1489.411&&x<1508.82-.189&&(y<=cross[1]+.432||y>=cross[3]-.432))return true;
  if(pots.some(([a,b])=>Math.hypot(x-a,y-b)<.693))return true;
  if(y> -1289.77||y< -1309.889)return false;
  if(within(x,y,postBox[0]-.438,postBox[1]-.491,postBox[0]+.442,postBox[1]+.497,.256))return true;
  if(seats.some(([a,b])=>Math.hypot(x-a,y-b)<1.394))return true;
  if(patioLights.some(([a,b])=>Math.hypot(x-a,y-b)<1.062))return true;
  return petals.some(p=>closeTo(x,y,p,1.084,false));
}

