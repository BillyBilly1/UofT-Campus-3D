// The 2026 MP2562 slab edge still contains pre-2025 Nordstrom recesses.
// Keep the base of the new corner door and the office curtain wall apart.
// Eataly south-west angle follows the two 2025/26 completed-condition
// oblique views. Recess and leaf widths await an on-axis measurement.
import {inside,beside,closeTo}from './navigation.js';
export const corner=[1558.884,-1161.858],market=[1566.827,-1154.701];
export const storefront=[market,[1565.522,-1061.193]];
export const slope=(storefront[1][0]-market[0])/(storefront[1][1]-market[1]);
export const frontageX=y=>market[0]+(y-market[1])*slope;
export const storeDoor=[[1565.991,-1094.899],[1565.902,-1088.491]];
export const bankCorner=[[1565.522,-1061.193],[1565.501,-1059.286],[1564.462,-1059.486],
   [1558.854,-1054.067],[1560.061,-1052.813],[1558.948,-1051.723],[1560.627,-1050.047],
   [1560.604,-1040.602]];
export const eastFront=[[1558.895,-1163.52],corner,market,
  [1566.134,-1104.694],[1565.159,-1104.647],[1565.213,-1094.928],
  [1564.072,-1094.868],[1564.015,-1088.779],[1565.873,-1088.737],storefront[1],
  ...bankCorner.slice(1)];
export const eastWalk=[...eastFront,[1564.887,-1036.894],[1568.43,-1036.894],[1568.43,-1163.53]];
export function yongeApron(x,y){
 if(x<1558.1||y> -1040.583||y< -1163.782)return;
 if(y>=-1050.552&&x<1561.23)return;
 if(!inside(x,y,eastWalk))return;
 if(y< -1162.93&&x<1559.366)return true;
 if(closeTo(x,y,eastFront,.474,false))return true;
 if(y>-1054.788&&y< -1049.753&&x<1561.307)return true;
 if(y>=-1094.97&&y< -1088.428&&x<1565.628)return true;
 if(y> -1104.977&&y< -1094.465&&x<1565.718)return true;
 return false;
}

