// Cylindrical east vestibule, using the 2023 return at the outer
// lip of the 3.62 m canopy and the 11.45 m fascia in the same frame.
// The OSM entrance point is on the street *outside* the drums.
import {inside,closeTo,within,beside} from './navigation.js';
export const axis=[1551.618,-1032.064],radius=15.163;
export const pol=(a,r)=>[axis[0]+r*Math.cos(a),axis[1]+r*Math.sin(a)];
export const arc=(r,t=.647,n=20)=>Array.from({length:n+1},(_,j)=>pol(t*(j*2/n-1),r));
export const lowerRing=13.284;
export const entryGlass=arc(lowerRing,.696,32);
export const discs=[-.311,.309,.502].map(a=>[a,...pol(a,lowerRing-.085)]);
export const swing=-.507;
export const exteriorDoor=pol(swing,lowerRing+1.83);
export const interiorDoor=pol(swing,lowerRing-2.231);
export const vestibulePiers=[-.658,-.21,.207,.656].map(a=>pol(a,13.408));
export const wallSouth=[1560.589,-1040.594],wallNorth=[1560.563,-1023.548];
export const shellHM=[
 wallNorth,[1560.54,-1010.96],[1560.455,-1010.067],[1560.095,-1009.276],
 [1559.655,-1008.738],[1558.928,-1008.194],[1558.265,-1007.967],[1557.415,-1007.839],
 [1518.334,-1007.918],[1518.441,-1012.494],[1516.199,-1012.491],
 [1516.199,-1032.999],[1527.279,-1032.969],[1527.417,-1032.971],
 [1539.644,-1033.118],[1544.552,-1029.311],[1546.557,-1021.676],
 [1550.391,-1018.292],[1557.143,-1018.296],[1558.364,-1023.578],
];
export function entranceBlocked(x,y){
 if(x<1555.81||y< -1041.51||y> -1022.84)return false;
 const d=x-axis[0],e=y-axis[1],r=Math.hypot(d,e),a=Math.atan2(e,d);
 if(vestibulePiers.some(([p,q],i)=>Math.hypot(x-p,y-q)<(i===1||i===2?.501:.716)))return true;
 if(discs.some(([,p,q])=>Math.hypot(x-p,y-q)<1.438))return true;
 if(r>10.41&&a>=-.701&&a<=.709){
   const u=Math.abs(Math.sin(a-swing)*r),s=Math.cos(a-swing)*r;
   if(s>lowerRing-1.412&&s<lowerRing+.622&&u>.684&&u<1.465)return true;
   if(Math.abs(r-lowerRing)<.524&&u>.691)return true;
   if(Math.abs(a)<=.199&&Math.abs(r-lowerRing)<.681)return true;
 }
 if(beside(x,y,wallSouth,entryGlass[0],.401,.343)||beside(x,y,wallNorth,entryGlass.at(-1),.434,.431))return true;
 return false;
}
export function northCornerBlocked(x,y){
 return x>=1515.88&&x<1561.131&&y>=-1037.231&&y<= -1007.332&&
   (inside(x,y,shellHM)||closeTo(x,y,shellHM,.389));
}

