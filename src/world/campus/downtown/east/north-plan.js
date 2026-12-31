import {fitGrade,fitBlocked}from './north-fit-plan.js';
import {yongeApron}from './north-front-plan.js';
import {within,inside,closeTo,beside}from './navigation.js';
import {entranceBlocked,northCornerBlocked}from './dundas-entry-plan.js';
import {entryBlocked,joeyPlan}from './dundas-plan.js';
export const limits=[[1457.72,-1007.52],[1568.27,-1007.52],[1568.27,-1163.52],[1504.85,-1163.52],[1504.85,-1105.14],[1464,-1105.14],[1464,-1082.49],[1457.72,-1082.49]];
// Handled independently above the subterranean connection to 575 Bay.
const clamp=t=>Math.max(0,Math.min(1,t));
export function northHeight(x,y) {
  if(x<1469.63)return .198+.017*clamp((y+1015)/7.48)+.020*clamp((-1076.412-y)/6.078);
  return .215-.025*clamp((x-1551.526)/.564);
}
export function upperBlocked(x,y){
  if(x<1457.139||x>1568.729||y> -1007.217||y< -1163.653)return false;
  if(entryBlocked(x,y)||northCornerBlocked(x,y)||entranceBlocked(x,y))return true;
  if(inside(x,y,[[1476.683,-1042.736],[1471.994,-1052.816],[1482.277,-1043.038]])||
      beside(x,y,[1476.683,-1042.736],[1471.994,-1052.816],.397,.296))return true;
  return false;
}


import {linkBlocked,linkGrade}from './north-links.js';
import {galleryHeight}from './eaton-plan.js';
export const simonsWest=[
 [1531.354,-1163.52],[1531.354,-1158.13],[1529.327,-1156.532],
 [1529.321,-1128.731],[1525.498,-1125.939],[1525.501,-1114.11],
 [1525.171,-1112.519],[1525.11,-1094.716],[1520.986,-1085.988],
];
export const simonsEast=[
 [1536.392,-1163.52],[1536.392,-1158.117],[1541.989,-1155.613],
 [1541.989,-1150.171],[1545.29,-1149.376],[1545.29,-1134.832],
 [1543.073,-1133.104],[1543.059,-1092.674],[1541.291,-1090.542],[1541.291,-1085.988],
];
export const uniqloEdge=[
 [1520.986,-1085.988],[1520.991,-1080.857],[1523.308,-1077.899],
 [1535.887,-1048.134],[1535.887,-1041.348],[1533.837,-1037.819],
];
export const bmoEdge=[
 [1541.291,-1085.988],[1541.292,-1081.134],[1542.376,-1062.117],
 [1547.812,-1048.971],[1557.943,-1048.971],[1559.688,-1050.176],
 [1560.599,-1050.046],[1560.589,-1040.594],
];
export const northInterior=[...simonsWest,...uniqloEdge.slice(1),[1544.735,-1037.82],
 [1545.067,-1026.048],[1552.974,-1014.628],[1558.489,-1017.011],
 [1561.211,-1023.498],[1564.779,-1027.271],[1565.044,-1033.771],[1562.966,-1038.815],
 ...bmoEdge.slice(1).reverse(),...simonsEast.slice().reverse()];
export const supply=[[1465.214,-1052.824],[1465.376,-1060.971],[1464.919,-1071.328],
 [1464.919,-1083.731],[1464.262,-1084.105],[1464.262,-1105.14]];
export const riseOnMall=(x,y)=>{
 if(x<1469.63)return northHeight(x,y);
 if(x<1504.85&&y< -1043.106)return .218;
 const g=clamp((-1043.106-y)/55.213);
 return (1-g)*northHeight(x,y)+g*galleryHeight(x);
};
const isMall=(x,y)=>x>=1457.72&&x<=1568.27&&y>=-1163.52&&y<= -1007.52&&
  (y>=-1082.49||y>=-1105.14&&x>=1464||x>=1504.85);
export function northGrade(x,y,previous){
 const sales=fitGrade(x,y,previous);
 if(sales!==undefined)return sales;
 const z=linkGrade(x,y,previous);
 if(z!==undefined)return z;
 if(isMall(x,y))return riseOnMall(x,y);
}
export function northBlocked(x,y,previous){
 const sales=fitBlocked(x,y,previous);
 if(sales!==undefined)return sales;
 const z=linkBlocked(x,y,previous);
 if(z!==undefined)return z;
 if(!isMall(x,y))return;
 if(upperBlocked(x,y))return true;
 const street=yongeApron(x,y);
 if(street!==undefined)return street;
 if(y> -1037.821)return false;
 if(x>=1556.713&&x<=1560.993&&y< -1040.148&&y>=-1050.268)return true;
 if(x<=1472.414){
   if(beside(x,y,[1465.214,-1052.824],[1472.215,-1052.824],.589,.52))return true;
   if(y>=-1052.824)return x>=1472.214+(y+1052.824)*.459;
   return x>=1465.24||beside(x,y,[1465.214,-1052.824],[1472.215,-1052.824],.589,.52)||
     inside(x,y,[...supply,[1472.786,-1105.14],[1472.786,-1052.824]])||closeTo(x,y,supply,.461,false);
 }
 if(x>1559.576){
   if(closeTo(x,y,bmoEdge,.601,false))return true;
   if(x>=1561.065&&y>=-1041.319)return false;
 }
 if(!inside(x,y,northInterior))return true;
 if(y< -1085.158)
    return closeTo(x,y,simonsWest,.586,false)||closeTo(x,y,simonsEast,.582,false);
 return closeTo(x,y,bmoEdge,.569,false)||closeTo(x,y,uniqloEdge,.537,false);
}
