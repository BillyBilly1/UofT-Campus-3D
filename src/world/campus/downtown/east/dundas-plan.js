// The public gallery from the canopy at 1 Dundas to the northern
// escalators bends east behind the two banks of lifts. All coordinates
// in Campus metres. The portal can be read from CF Suite 2100 and the
// bank centres from the L3 lease drawing, not the postal address point.
import {inside,within,closeTo} from './navigation.js';
export const floor=.215;
export const lobby=[1491.871,-1038.418,1516.217,-1007.52];
export const eastAisle=[1498.968,-1037.739,1544.784,-1033.118];
export const entrances=[1499.749,1506.224];
export const drums=[1497.396,1508.683];
export const northFace=-1012.509;
export const northColumns=[1494.466,1503.586,1512.709];
export const desk=[1500.974,-1017.662,1504.782,-1016.709];
export const lifts=[
 [1491.848,-1029.657,1495.838,-1019.427],
 [1499.821,-1029.617,1504.179,-1019.427],
 [1508.592,-1029.617,1514.275,-1019.427],
];
export const joeyPlan=[
 [1491.871,-1012.511],[1491.871,-1007.943],[1469.681,-1007.752],
 [1469.754,-1035.937],[1471.626,-1037.742],[1476.697,-1042.772],
 [1482.174,-1043.035],[1491.872,-1043.005],
];
export const intakeFan=[
 [1465.28,-1052.832],[1471.994,-1052.816],[1481.713,-1043.036],[1524.202,-1042.909],
 [1524.167,-1052.646],
];
export function entryBlocked(x,y){
 if(y<-1053.28||x<1464.78||x>1545.354)return false;
 if(x>=1515.723&&(within(x,y,1515.954,-1038.321,1544.784,-1037.629,.272)||
    within(x,y,1516.178,-1033.23,1544.784,-1032.972,.273)))return true;
 if(x>1518.866)return false;
 if(x<1492.37&&(inside(x,y,joeyPlan)||closeTo(x,y,joeyPlan,.471)))return true;
 if(x<1492.341){
   if(x>1491.43&&y<northFace+.478)return true;
   if(y< -1042.279&&x>=1471.629&&x>=1471.714+(y+1052.803)*.984)return true;
   if(y< -1030.174&&x>1490.21)return true;
   return false;
 }
 if(within(x,y,...eastAisle,-.363))return false;
 if(y<lobby[1]+.512||x>=lobby[2]-.475&&y<northFace+.396)return true;
 if(x<=lobby[0]+.539&&y<=northFace+.537)return true;
 if(northColumns.some(c=>Math.hypot(x-c,y+1008.806)<.984))return true;
 if(within(x,y,...desk,.472)||lifts.some(c=>within(x,y,...c,.432)))return true;
 if(within(x,y,1499.818,-1019.473,1504.19,-1017.663,.35))return true;
 if(drums.some(c=>Math.hypot(x-c,y+1012.872)<1.578))return true;
 if(Math.abs(y-northFace)<.624)return entrances.every(c=>Math.abs(x-c)>.63);
 if(y<northFace+.284&&y>northFace-2.041)return entrances.some(c=>{
   const u=Math.abs(x-c);
   return u>.575&&u<1.474;
 });
 return false;
}

