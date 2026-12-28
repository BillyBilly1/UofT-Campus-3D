// The two end walls follow different addresses and setbacks. Tower
// stations increase east along each 31.09 m slab. A positive d points
// toward the sunroom in the middle of the double lot. City massing
// 139893–139918. Heights describe the top of each return or guard.
const phase=.006525,ca=Math.cos(phase),sa=Math.sin(phase);
function faceLine(x0,y0,sign){
  return (x,d)=>[x0+x*ca-sign*d*sa,y0+x*sa+sign*d*ca];
}
export const grosvenor={
  point:faceLine(1362.97,-226.05,-1),north:true,
  ledge:98.69,glass:100.7,shoulder:101.2,crown:107.4,plant:110.7,
  back:98.4,upper:7,
};
export const grenville={
  point:faceLine(1363.47,-302,1),north:false,
  ledge:129,glass:132.6,shoulder:131.5,crown:139.8,plant:143.5,
  back:128.8,upper:17,
};
export const podium=12.792;
export function contour(t,outline){
  const p=outline.map(([x,d])=>t.point(x,d));
  return t.north?p.reverse():p;
}
export function station(t,a,b){
  const p=[t.point(...a),t.point(...b)];
  return t.north?p.reverse():p;
}
export const floorPlate=[[0,0],[31.094,0],[31.094,19.269],[27.963,19.269],[27.963,22.356],
  [28.165,22.356],[28.165,23.522],[2.97,23.522],[2.97,22.356],[3.166,22.356],
  [3.166,19.269],[0,19.269]];
export const highRoof=[[0,0],[31.094,0],[31.094,19.269],[0,19.269]];
export const headhouse=[[6.514,4.302],[28.091,4.302],[28.091,15.245],[6.514,15.245]];
export const clerestory=[[3.049,2.458],[28.089,2.458],[28.089,17.569],[3.049,17.569]];
export const bayStreet=[[1364.11,-222.55],[1364.66,-305.71]];
export const doorway37=[[1392.011,-227.263],[1371.477,-227.397]];
export const doorway38=[[1372.16,-300.666],[1392.499,-300.537]];
export const eastLane=[[1394.56,-301.79],[1394.44,-282.53],[1391.28,-281.09],
  [1391.05,-246.59],[1394.19,-245.11],[1394.06,-225.85]];
export const canopy37=[[1381.65,-223.7],[1375.35,-223.74]];
export const canopy38=[[1375.88,-304.15],[1382.19,-304.11]];

import { jambPoint } from './kitchen-site.js';
export const lobbyDoors={north:[12.164,14.875,-1.208],south:[5.484,8.231,-1.137]};
export const shopDoors={hakim:[6.015,8.083,.319],sleep:[17.332,19.578,.247],
  platis:[49.883,51.314,.38],salon:[61.915,63.022,.141],sport:[73.184,75.361,.357]};
export const westColumns=[4.715,10.71,13.495,16.312,21.862,61.263,66.364,69.25,72.176,78.333];
export const laneSouth=eastLane.slice(0,2),laneMiddle=eastLane.slice(2,4),laneNorth=eastLane.slice(4);
export const garageGates={south:[9.744,16.016,1.186],north:[3.249,10.467,1.29]};
export const entranceCanes=[[1376.161,-223.783,.429],[1380.849,-223.738,.432],
  [1376.643,-304.253,.47],[1381.413,-304.215,.47]];
export const lowBeds=[[1371.646,-227.416,1375.497,-224.037],[1381.796,-227.304,1391.927,-224.094],
  [1372.211,-303.482,1376.022,-300.543],[1382.266,-303.383,1392.393,-300.445]];
export const northPiers=[.323,5.175,11.061,15.971],southPiers=[4.61,9.141,14.901,20.039];
const edge=(ends,openings)=>[ends[0],...openings.flatMap(([l,r,d])=>
  [[l,0],[l,d],[r,d],[r,0]].map(([u,y])=>jambPoint(ends,u,y))),ends[1]];
export const podiumFoot=[...edge(bayStreet,Object.values(shopDoors)),[1372.2,-305.66],
  ...edge(doorway38,[lobbyDoors.south]),[1392.506,-301.801],...edge(laneSouth,[garageGates.south]),
  ...laneMiddle,...edge(laneNorth,[garageGates.north]),[1392.037,-225.872],
  ...edge(doorway37,[lobbyDoors.north]),[1371.49,-224.4]];
export const atriumNorth=[[1392.011,-227.263],[1392.037,-225.872],eastLane.at(-1)];
export const atriumSouth=[eastLane[0],[1392.506,-301.801],[1392.499,-300.537]];
