// A second photo (Dillan Payne, 6 Jan 2026) locates four banks of
// steel swing doors and the separate side access beside a tiled return.
// The exact wall survey is unavailable. Align the middle opening on
// the extrapolated public centreline of the station connection.
import {inside,beside,within}from './navigation.js';
import {lower,basement}from './eaton-plan.js';
export const west=1554.2,east=1565.55,south=-1007.52,north=-1002.5;
export const stationY=-1004.376;
export const doorPairs=Array.from({length:4},(_,i)=>[1554.396+i*2.249,1556.242+i*2.249]);
export const openDoor=doorPairs[2],transferX=(openDoor[0]+openDoor[1])*.5;
export const belowStation=[
 [1555.082,south],[1561.576,south],[east,-1006.514],[east,north],[west,north],[west,-1006.873],
];
// End conditions for this release only. The real TTC interchange
// extends further north. Remove the appropriate closure after wiring
// its corresponding station floor and ceiling in the adjacent scene.
// The game barrier, tests and full-height infill use the same line.
export const northClosures=[
 {id:'CF-L2',active:true,l:west,r:east,y:north,floor:lower,ceiling:-1.15,modules:9},
 {id:'CF-L1',active:true,l:1560.295,r:1563.371,y:south,floor:basement,ceiling:lower-.406,modules:3},
];
export function atClosedEnd(x,y,z){
 if(x<1553.7||x>1566.05||y<south-.55||y>north+.41||!Number.isFinite(z))return false;
 for(const cut of northClosures){
   if(cut.active&&Math.abs(z-cut.floor)<.55&&x>cut.l-.301&&x<cut.r+.301&&y>=cut.y-.453&&y<cut.y+.404)return true;
 }
 return false;
}
export function atStation(x,y,previous){
 if(previous==null||Math.abs(previous-lower)>.529||!within(x,y,west,south,east,north))return;
 if(!inside(x,y,belowStation)&&y<north-.0001)return true;
 const u=Math.abs(x-transferX),d=y-stationY;
 if(Math.abs(d)<.512&&u>.525)return true;
 if(d>-.374&&d<1.324&&u>.542&&u<1.403)return true;
 return beside(x,y,belowStation[1],belowStation[2],.407,.322)||
    beside(x,y,belowStation[4],belowStation[5],.447,.394)||
    beside(x,y,belowStation[0],belowStation[5],.409,.412)||x>east-.422||x<west+.418;
}

